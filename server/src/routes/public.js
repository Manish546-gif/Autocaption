import { Router } from "express";
import { Announcement, FeatureFlag, User, Project, Order } from "@subscript/shared/models";
import { LIMITS } from "@subscript/shared/constants";
import { config } from "../config.js";
import { listPacks, serializePack } from "../services/billing.js";
import { listTemplates } from "../services/styles.js";
import { listSettings } from "../services/settings.js";
import { emailTemplates, sendEmail } from "../services/email.js";
import { contactSchema } from "@subscript/shared";
import { validate, body } from "../middleware/validate.js";
import { contactLimiter } from "../security.js";
import { Ticket } from "@subscript/shared/models";

const router = Router();

router.get("/public/config", async (_req, res) => {
  const settings = await listSettings();
  res.json({
    appName: "SUBSCRIPT",
    siteUrl: config.publicSiteUrl,
    supportEmail: "support@subscript.app",
    providers: {
      payments: config.paymentsProvider,
      stt: config.sttProvider,
      google: config.googleAuthProvider,
      storage: config.storageProvider,
      email: config.emailProvider,
      mockMode: !config.isProduction,
    },
    googleClientId: config.googleAuthProvider === "google" ? config.googleClientId : null,
    limits: {
      maxUploadBytes: LIMITS.MAX_UPLOAD_BYTES,
      reviewLinkDays: settings.reviewLinkDays || LIMITS.REVIEW_LINK_DAYS,
      welcomeSeconds: settings.welcomeSeconds || LIMITS.WELCOME_SECONDS,
    },
    razorpayKeyId: config.paymentsProvider === "razorpay" ? config.razorpay.keyId : null,
  });
});

router.get("/public/packs", async (_req, res) => {
  res.json({ items: (await listPacks()).map(serializePack) });
});

router.get("/public/templates", async (_req, res) => {
  res.json({ items: await listTemplates() });
});

router.get("/public/announcements", async (_req, res) => {
  const now = new Date();
  const items = await Announcement.find({
    active: true,
    $and: [
      { $or: [{ startsAt: null }, { startsAt: { $lte: now } }] },
      { $or: [{ endsAt: null }, { endsAt: { $gt: now } }] },
    ],
  })
    .sort({ createdAt: -1 })
    .limit(5)
    .lean();
  res.json({
    items: items.map((item) => ({
      id: item._id,
      title: item.title,
      body: item.body,
      level: item.level,
      createdAt: item.createdAt,
    })),
  });
});

router.get("/public/flags", async (_req, res) => {
  const flags = await FeatureFlag.find().lean();
  res.json({ flags: Object.fromEntries(flags.map((flag) => [flag.key, Boolean(flag.enabled)])) });
});

router.get("/public/stats", async (_req, res) => {
  const [editors, projects, orders] = await Promise.all([
    User.countDocuments({ role: "editor", status: "active", deletedAt: null }),
    Project.countDocuments({ deletedAt: null }),
    Order.countDocuments({ status: "paid" }),
  ]);
  res.json({
    editors,
    projects,
    paidOrders: orders,
    wedges: [
      { key: "captions", label: "Word-timed captions", value: "Hinglish + 7 languages" },
      { key: "exports", label: "Exports", value: "MP4, ProRes 4444, SRT" },
      { key: "review", label: "Client review", value: "Private expiring links" },
    ],
  });
});

router.post("/contact", contactLimiter, validate(contactSchema), async (req, res) => {
  const input = body(req);
  await Ticket.create({
    email: input.email,
    name: input.name,
    subject: `${input.topic === "sales" ? "Sales" : "Contact"}: ${input.name}`,
    message: input.message,
    category: input.topic === "sales" ? "billing" : "other",
  });
  const result = await sendEmail({
    to: input.email,
    ...emailTemplates.contact({ name: input.name, siteUrl: config.publicSiteUrl }),
  });
  res.status(201).json({ ok: true, received: true, acknowledgement: result.status });
});

export default router;
