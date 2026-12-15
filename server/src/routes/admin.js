import { Router } from "express";
import {
  adminUserUpdateSchema,
  adminTokenAdjustSchema,
  adminJobActionSchema,
  adminOrderRefundSchema,
  adminGiftSchema,
  adminTicketReplySchema,
  packSchema,
  couponSchema,
  templateSchema,
  announcementSchema,
  featureFlagSchema,
  paginationSchema,
} from "@subscript/shared";
import { User, Order } from "@subscript/shared/models";
import { requireAdmin, requireSuperAdmin } from "../security.js";
import { validate, body, query } from "../middleware/validate.js";
import {
  adminOverview,
  adminUsers,
  adminUserDetail,
  adminUpdateUser,
  adminAdjustTokens,
  adminJobs,
  adminRetryJob,
  adminCancelJob,
  adminOrderList,
  adminPackList,
  adminSavePack,
  adminDeletePack,
  adminCouponList,
  adminSaveCoupon,
  adminDeactivateCoupon,
  adminTemplateList,
  adminSaveTemplate,
  adminDeleteTemplate,
  adminTicketList,
  adminReplyTicket,
  adminAnnouncementList,
  adminSaveAnnouncement,
  adminDeleteAnnouncement,
  adminFlagList,
  adminSaveFlag,
  adminDeleteFlag,
  adminSettings,
  adminUpdateSettings,
  adminAudit,
  adminEmailList,
  adminActivity,
} from "../services/admin.js";
import { refundOrder, serializeOrder, adminInvoiceForOrder } from "../services/billing.js";
import { adminGifts, adminCreateGift } from "../services/gifts.js";
import { adminReferrals, adminRewardReferral, adminRejectReferral } from "../services/referrals.js";
import { recordAudit } from "../services/audit.js";
import { requireAuth } from "../security.js";

const router = Router();
router.use(requireAuth, requireAdmin);

router.get("/overview", async (_req, res) => {
  res.json(await adminOverview());
});

router.get("/users", validate(paginationSchema, "query"), async (req, res) => {
  const params = query(req);
  res.json(
    await adminUsers({
      page: params.page,
      limit: params.limit,
      q: params.q,
      role: req.query.role,
      status: req.query.status,
    })
  );
});

router.get("/users/:id", async (req, res) => {
  res.json(await adminUserDetail(req.params.id));
});

router.patch("/users/:id", validate(adminUserUpdateSchema), async (req, res) => {
  const user = await adminUpdateUser(req.user, req.params.id, body(req), req);
  res.json({ user: { id: user._id, email: user.email, name: user.name, role: user.role, status: user.status } });
});

router.post("/users/:id/suspend", validate(adminUserUpdateSchema), async (req, res) => {
  const user = await adminUpdateUser(req.user, req.params.id, { status: "suspended", reason: body(req).reason }, req);
  res.json({ user: { id: user._id, status: user.status } });
});

router.post("/users/:id/restore", async (req, res) => {
  const user = await adminUpdateUser(req.user, req.params.id, { status: "active" }, req);
  res.json({ user: { id: user._id, status: user.status } });
});

router.post("/users/:id/tokens", validate(adminTokenAdjustSchema), async (req, res) => {
  res.json(await adminAdjustTokens(req.user, req.params.id, body(req), req));
});

router.get("/jobs", validate(paginationSchema, "query"), async (req, res) => {
  const params = query(req);
  res.json(await adminJobs({ page: params.page, limit: params.limit, status: req.query.status, type: req.query.type, q: params.q }));
});

router.post("/jobs/:id/retry", validate(adminJobActionSchema), async (req, res) => {
  res.json({ job: await adminRetryJob(req.user, req.params.id, body(req), req) });
});

router.post("/jobs/:id/cancel", validate(adminJobActionSchema), async (req, res) => {
  res.json({ job: await adminCancelJob(req.user, req.params.id, body(req), req) });
});

router.get("/orders", validate(paginationSchema, "query"), async (req, res) => {
  const params = query(req);
  res.json(await adminOrderList({ page: params.page, limit: params.limit, status: req.query.status, q: params.q }));
});

router.get("/orders/:id", async (req, res) => {
  const order = await Order.findById(req.params.id).lean();
  if (!order) return res.status(404).json({ error: { code: "ORDER_NOT_FOUND", message: "Order not found" } });
  res.json({ order: serializeOrder(order) });
});

router.get("/orders/:id/invoice", async (req, res) => {
  res.json(await adminInvoiceForOrder(req.params.id));
});

router.post("/orders/:id/refund", requireSuperAdmin, validate(adminOrderRefundSchema), async (req, res) => {
  res.json({ order: await refundOrder(req.user, req.params.id, body(req).reason) });
});

router.get("/packs", async (_req, res) => {
  res.json({ items: await adminPackList() });
});

router.post("/packs", requireSuperAdmin, validate(packSchema), async (req, res) => {
  res.status(201).json({ pack: await adminSavePack(req.user, body(req), null, req) });
});

router.patch("/packs/:id", requireSuperAdmin, validate(packSchema.partial()), async (req, res) => {
  res.json({ pack: await adminSavePack(req.user, body(req), req.params.id, req) });
});

router.delete("/packs/:id", requireSuperAdmin, async (req, res) => {
  res.json({ pack: await adminDeletePack(req.user, req.params.id, req) });
});

router.get("/coupons", validate(paginationSchema, "query"), async (req, res) => {
  const params = query(req);
  res.json(await adminCouponList({ page: params.page, limit: params.limit, q: params.q }));
});

router.post("/coupons", requireSuperAdmin, validate(couponSchema), async (req, res) => {
  res.status(201).json({ coupon: await adminSaveCoupon(req.user, body(req), null, req) });
});

router.patch("/coupons/:id", requireSuperAdmin, validate(couponSchema.partial()), async (req, res) => {
  res.json({ coupon: await adminSaveCoupon(req.user, body(req), req.params.id, req) });
});

router.delete("/coupons/:id", requireSuperAdmin, async (req, res) => {
  res.json({ coupon: await adminDeactivateCoupon(req.user, req.params.id, req) });
});

router.get("/gifts", validate(paginationSchema, "query"), async (req, res) => {
  const params = query(req);
  res.json(await adminGifts({ page: params.page, limit: params.limit, status: req.query.status, q: params.q }));
});

router.post("/gifts", validate(adminGiftSchema), async (req, res) => {
  const input = body(req);
  if (input.recipientUserIds?.length) {
    const users = await User.find({ _id: { $in: input.recipientUserIds } }).select("email name").lean();
    const gifts = [];
    for (const user of users) {
      const result = await adminCreateGift(
        req.user,
        { ...input, recipientEmail: user.email, recipientName: user.name, minutes: Math.max(1, Math.floor(input.minutes / users.length)) },
        req
      );
      gifts.push(result);
    }
    return res.status(201).json({ gifts });
  }
  return res.status(201).json(await adminCreateGift(req.user, input, req));
});

router.get("/referrals", validate(paginationSchema, "query"), async (req, res) => {
  const params = query(req);
  res.json(await adminReferrals({ page: params.page, limit: params.limit, status: req.query.status }));
});

router.post("/referrals/:id/reward", validate(adminOrderRefundSchema), async (req, res) => {
  const result = await adminRewardReferral(req.user, req.params.id, body(req).reason);
  await recordAudit({
    actor: req.user,
    action: "referral.reward",
    entityType: "referral",
    entityId: req.params.id,
    reason: body(req).reason,
    request: req,
  });
  res.json(result);
});

router.post("/referrals/:id/reject", validate(adminOrderRefundSchema), async (req, res) => {
  const result = await adminRejectReferral(req.user, req.params.id, body(req).reason);
  await recordAudit({
    actor: req.user,
    action: "referral.reject",
    entityType: "referral",
    entityId: req.params.id,
    reason: body(req).reason,
    request: req,
  });
  res.json(result);
});

router.get("/templates", async (_req, res) => {
  res.json({ items: await adminTemplateList() });
});

router.post("/templates", requireSuperAdmin, validate(templateSchema), async (req, res) => {
  res.status(201).json({ template: await adminSaveTemplate(req.user, body(req), null, req) });
});

router.patch("/templates/:id", requireSuperAdmin, validate(templateSchema.partial()), async (req, res) => {
  res.json({ template: await adminSaveTemplate(req.user, body(req), req.params.id, req) });
});

router.delete("/templates/:id", requireSuperAdmin, async (req, res) => {
  res.json(await adminDeleteTemplate(req.user, req.params.id, req));
});

router.get("/tickets", validate(paginationSchema, "query"), async (req, res) => {
  const params = query(req);
  res.json(await adminTicketList({ page: params.page, limit: params.limit, status: req.query.status, q: params.q }));
});

router.post("/tickets/:id/reply", validate(adminTicketReplySchema), async (req, res) => {
  const result = await adminReplyTicket(req.user, req.params.id, body(req), req, {
    close: body(req).status === "resolved" || body(req).status === "closed",
  });
  res.status(201).json(result);
});

router.get("/announcements", async (_req, res) => {
  res.json({ items: await adminAnnouncementList() });
});

router.post("/announcements", requireSuperAdmin, validate(announcementSchema), async (req, res) => {
  res.status(201).json({ announcement: await adminSaveAnnouncement(req.user, body(req), null, req) });
});

router.patch("/announcements/:id", requireSuperAdmin, validate(announcementSchema.partial()), async (req, res) => {
  res.json({ announcement: await adminSaveAnnouncement(req.user, body(req), req.params.id, req) });
});

router.delete("/announcements/:id", requireSuperAdmin, async (req, res) => {
  res.json(await adminDeleteAnnouncement(req.user, req.params.id, req));
});

router.get("/flags", async (_req, res) => {
  res.json({ items: await adminFlagList() });
});

router.post("/flags", requireSuperAdmin, validate(featureFlagSchema), async (req, res) => {
  res.status(201).json({ flag: await adminSaveFlag(req.user, body(req), null, req) });
});

router.patch("/flags/:id", requireSuperAdmin, validate(featureFlagSchema.partial()), async (req, res) => {
  res.json({ flag: await adminSaveFlag(req.user, body(req), req.params.id, req) });
});

router.delete("/flags/:id", requireSuperAdmin, async (req, res) => {
  res.json(await adminDeleteFlag(req.user, req.params.id, req));
});

router.get("/settings", requireSuperAdmin, async (_req, res) => {
  res.json({ settings: await adminSettings() });
});

router.patch("/settings", requireSuperAdmin, async (req, res) => {
  res.json({ settings: await adminUpdateSettings(req.user, req.body || {}, req) });
});

router.get("/audit-logs", requireSuperAdmin, validate(paginationSchema, "query"), async (req, res) => {
  const params = query(req);
  res.json(
    await adminAudit({
      page: params.page,
      limit: params.limit,
      action: req.query.action,
      actorId: req.query.actorId,
      entityType: req.query.entityType,
    })
  );
});

router.get("/emails", requireSuperAdmin, validate(paginationSchema, "query"), async (req, res) => {
  const params = query(req);
  res.json(await adminEmailList({ page: params.page, limit: params.limit }));
});

router.get("/activity", requireSuperAdmin, validate(paginationSchema, "query"), async (req, res) => {
  const params = query(req);
  res.json(await adminActivity({ page: params.page, limit: params.limit }));
});

export default router;
