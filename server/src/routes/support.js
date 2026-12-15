import { Router } from "express";
import { notificationReadSchema, ticketCreateSchema, ticketReplySchema, paginationSchema } from "@subscript/shared";
import { Notification, Ticket, Activity } from "@subscript/shared/models";
import { requireAuth } from "../security.js";
import { validate, body, query } from "../middleware/validate.js";
import { getWorkspaceContext } from "../services/access.js";
import { notFound } from "../errors.js";
import { unreadCount } from "../services/notify.js";
import { sendEmail } from "../services/email.js";
import { config } from "../config.js";

const router = Router();
router.use(requireAuth);

router.get("/notifications", validate(paginationSchema, "query"), async (req, res) => {
  const limit = Math.min(50, query(req).limit);
  const [items, unread] = await Promise.all([
    Notification.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(limit).lean(),
    unreadCount(req.user._id),
  ]);
  res.json({
    unread,
    items: items.map((item) => ({
      id: item._id || item.id,
      type: item.type,
      title: item.title,
      body: item.body,
      link: item.link,
      readAt: item.readAt,
      createdAt: item.createdAt,
    })),
  });
});

router.post("/notifications/read", validate(notificationReadSchema), async (req, res) => {
  const input = body(req);
  const filter = { userId: req.user._id, readAt: null };
  if (!input.all) {
    if (!input.ids.length) return res.json({ ok: true, updated: 0 });
    filter._id = { $in: input.ids };
  }
  const result = await Notification.updateMany(filter, { $set: { readAt: new Date() } });
  res.json({ ok: true, updated: result.modifiedCount });
});

router.get("/activity", async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  const items = await Activity.find({ workspaceId: workspace._id }).sort({ createdAt: -1 }).limit(30).lean();
  res.json({
    items: items.map((item) => ({
      id: item._id || item.id,
      type: item.type,
      message: item.message,
      entityType: item.entityType,
      entityId: item.entityId,
      createdAt: item.createdAt,
    })),
  });
});

router.get("/tickets", async (req, res) => {
  const items = await Ticket.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(50).lean();
  res.json({ items: items.map(serializeTicket) });
});

router.post("/tickets", validate(ticketCreateSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  const input = body(req);
  const ticket = await Ticket.create({
    userId: req.user._id,
    workspaceId: workspace._id || workspace.id,
    email: input.email || req.user.email,
    name: input.name || req.user.name,
    subject: input.subject,
    message: input.message,
    category: input.category,
  });
  await sendEmail({
    to: config.emailFrom.includes("<") ? config.emailFrom : req.user.email,
    subject: `[SUBSCRIPT] ${ticket.subject}`,
    template: "ticket_received",
    html: `<p>Ticket ${ticket._id} from ${ticket.name} &lt;${ticket.email}&gt;</p><p>${ticket.message}</p>`,
    text: `Ticket ${ticket._id}: ${ticket.message}`,
  });
  res.status(201).json({ ticket: serializeTicket(ticket.toObject()) });
});

router.get("/tickets/:id", async (req, res) => {
  const ticket = await Ticket.findOne({ _id: req.params.id, userId: req.user._id }).lean();
  if (!ticket) throw notFound("Ticket not found", "TICKET_NOT_FOUND");
  res.json({ ticket: serializeTicket(ticket) });
});

router.post("/tickets/:id/replies", validate(ticketReplySchema), async (req, res) => {
  const ticket = await Ticket.findOne({ _id: req.params.id, userId: req.user._id });
  if (!ticket) throw notFound("Ticket not found", "TICKET_NOT_FOUND");
  ticket.replies.push({
    authorId: req.user._id,
    authorRole: "user",
    body: body(req).body,
  });
  ticket.status = "pending";
  await ticket.save();
  res.status(201).json({ ticket: serializeTicket(ticket.toObject()) });
});

export function serializeTicket(ticket) {
  return {
    id: ticket._id || ticket.id,
    subject: ticket.subject,
    message: ticket.message,
    category: ticket.category,
    status: ticket.status,
    priority: ticket.priority,
    createdAt: ticket.createdAt,
    updatedAt: ticket.updatedAt,
    replies: (ticket.replies || []).map((reply) => ({
      id: reply._id || reply.id,
      authorRole: reply.authorRole,
      body: reply.body,
      createdAt: reply.createdAt,
    })),
  };
}

export default router;
