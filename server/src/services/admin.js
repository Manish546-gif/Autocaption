import {
  Activity,
  Announcement,
  AuditLog,
  Coupon,
  FeatureFlag,
  Job,
  Order,
  Pack,
  Project,
  Session,
  Template,
  Ticket,
  User,
  Workspace,
  EmailLog,
  TokenLedger,
} from "@subscript/shared/models";
import { ORDER_STATUS, JOB_STATUS, TOKEN_KINDS } from "@subscript/shared/constants";
import { badRequest, conflict, forbidden, notFound } from "../errors.js";
import { creditTokens, getBalanceSeconds } from "./ledger.js";
import { recordAudit, adminAuditList } from "./audit.js";
import { serializeOrder, adminOrders as listOrdersService } from "./billing.js";
import { setSetting, listSettings } from "./settings.js";
import { dispatchJob } from "./queue-dispatch.js";
import { emailTemplates, sendEmail } from "./email.js";
import { config } from "../config.js";

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function adminOverview() {
  const since = new Date(Date.now() - 13 * 24 * 3600 * 1000);
  since.setHours(0, 0, 0, 0);
  const [
    users,
    editors,
    projects,
    jobsQueued,
    jobsFailed,
    jobsTotal,
    orders,
    paidOrders,
    revenueRow,
    workspaces,
    ticketsOpen,
    processingRow,
  ] = await Promise.all([
    User.countDocuments({ deletedAt: null }),
    User.countDocuments({ role: "editor", status: "active", deletedAt: null }),
    Project.countDocuments({ deletedAt: null }),
    Job.countDocuments({ status: { $in: [JOB_STATUS.QUEUED, JOB_STATUS.PROCESSING] } }),
    Job.countDocuments({ status: JOB_STATUS.FAILED }),
    Job.countDocuments({}),
    Order.countDocuments({}),
    Order.countDocuments({ status: ORDER_STATUS.PAID }),
    Order.aggregate([
      { $match: { status: ORDER_STATUS.PAID } },
      { $group: { _id: null, total: { $sum: "$totalPaise" } } },
    ]),
    Workspace.countDocuments({ deletedAt: null }),
    Ticket.countDocuments({ status: { $in: ["open", "pending"] } }),
    // Processing cost is the time actually billed to workspaces: every charged
    // ledger entry is one completed transcription/export minute.
    TokenLedger.aggregate([
      { $match: { kind: TOKEN_KINDS.CHARGE } },
      { $group: { _id: null, seconds: { $sum: "$deltaSeconds" } } },
    ]),
  ]);
  const [signupSeries, orderSeries, projectSeries] = await Promise.all([
    seriesFor(User, "createdAt", since),
    seriesFor(Order, "createdAt", since, { status: ORDER_STATUS.PAID }, "$totalPaise"),
    seriesFor(Project, "createdAt", since),
  ]);
  const [recentAudit, recentOrders, failedJobs] = await Promise.all([
    AuditLog.find().sort({ createdAt: -1 }).limit(10).lean(),
    Order.find().sort({ createdAt: -1 }).limit(8).lean(),
    Job.find({ status: JOB_STATUS.FAILED }).sort({ updatedAt: -1 }).limit(6).lean(),
  ]);
  const jobsSucceeded = Math.max(0, jobsTotal - jobsFailed);
  return {
    counts: {
      users,
      editors,
      workspaces,
      projects,
      jobsQueued,
      jobsFailed,
      jobsTotal,
      jobsSucceeded,
      failureRate: jobsTotal ? Number(((jobsFailed / jobsTotal) * 100).toFixed(1)) : 0,
      orders,
      paidOrders,
      revenuePaise: Number(revenueRow[0]?.total || 0),
      ticketsOpen,
      processingSeconds: Number(processingRow[0]?.seconds || 0),
    },
    series: { signups: signupSeries, orders: orderSeries, projects: projectSeries },
    recentAudit,
    recentOrders: recentOrders.map(serializeOrder),
    failedJobs: failedJobs.map(serializeJob),
  };
}

async function seriesFor(model, field, since, match = {}, sumField = null) {
  const group = { _id: { $dateToString: { format: "%Y-%m-%d", date: `$${field}` } }, count: { $sum: 1 } };
  if (sumField) group.value = { $sum: sumField };
  const rows = await model.aggregate([{ $match: { ...match, [field]: { $gte: since } } }, { $group: group }, { $sort: { _id: 1 } }]);
  const map = new Map(rows.map((row) => [row._id, row]));
  const out = [];
  for (let index = 0; index < 14; index += 1) {
    const date = new Date(since.getTime() + index * 24 * 3600 * 1000);
    const key = date.toISOString().slice(0, 10);
    const row = map.get(key);
    out.push({ date: key, count: row?.count || 0, value: row?.value || 0 });
  }
  return out;
}

export async function adminUsers({ page = 1, limit = 20, q, role, status }) {
  const query = {};
  if (q) {
    const regex = { $regex: escapeRegex(q), $options: "i" };
    query.$or = [{ email: regex }, { name: regex }, { referralCode: regex }];
  }
  if (role) query.role = role;
  if (status) query.status = status;
  const [items, total] = await Promise.all([
    User.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    User.countDocuments(query),
  ]);
  const workspaces = await Workspace.find({ ownerId: { $in: items.map((user) => user._id) } }).lean();
  const workspaceMap = new Map(workspaces.map((workspace) => [String(workspace.ownerId), workspace]));
  const balances = await Promise.all(
    workspaces.map(async (workspace) => [String(workspace.ownerId), await getBalanceSeconds(workspace._id)])
  );
  const balanceMap = new Map(balances);
  return {
    items: items.map((user) => ({
      id: user._id || user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      status: user.status,
      createdAt: user.createdAt,
      lastLoginAt: user.lastLoginAt,
      referralCode: user.referralCode,
      workspaceId: workspaceMap.get(String(user._id))?._id || null,
      workspaceName: workspaceMap.get(String(user._id))?.name || null,
      balanceSeconds: balanceMap.get(String(user._id)) || 0,
    })),
    total,
    page,
    limit,
  };
}

export async function adminUserDetail(userId) {
  const user = await User.findById(userId).lean();
  if (!user) throw notFound("User not found", "USER_NOT_FOUND");
  const workspace = await Workspace.findOne({ ownerId: user._id }).lean();
  const [orders, projects, sessions] = await Promise.all([
    Order.find({ userId: user._id }).sort({ createdAt: -1 }).limit(20).lean(),
    Project.countDocuments({ workspaceId: workspace?._id, deletedAt: null }),
    Session.find({ userId: user._id || user.id, revokedAt: null }).sort({ lastUsedAt: -1 }).limit(10).lean(),
  ]);
  return {
    user: {
      id: user._id || user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      status: user.status,
      createdAt: user.createdAt,
      lastLoginAt: user.lastLoginAt,
      referralCode: user.referralCode,
      referredBy: user.referredBy,
      suspendedReason: user.suspendedReason,
    },
    workspace: workspace ? { id: workspace._id || workspace.id, name: workspace.name, plan: workspace.plan } : null,
    balanceSeconds: workspace ? await getBalanceSeconds(workspace._id) : 0,
    projects,
    orders: orders.map(serializeOrder),
    sessions: sessions.map((session) => ({
      id: session._id || session.id,
      userAgent: session.userAgent,
      lastUsedAt: session.lastUsedAt,
      expiresAt: session.expiresAt,
    })),
  };
}

export async function adminUpdateUser(admin, userId, input, req) {
  const user = await User.findById(userId);
  if (!user) throw notFound("User not found", "USER_NOT_FOUND");
  if (input.role && admin.role !== "super_admin") throw forbidden("Only super admins can change roles");
  if (input.role === "super_admin" && admin._id === user._id) throw forbidden("You cannot change your own super admin role");
  if (input.status === "suspended" && admin._id === user._id) throw forbidden("You cannot suspend your own account");
  if (user.role === "super_admin" && admin.role !== "super_admin") throw forbidden();
  const update = {};
  if (input.name !== undefined) update.name = input.name;
  if (input.role !== undefined) update.role = input.role;
  if (input.status !== undefined) {
    update.status = input.status;
    if (input.status === "suspended") {
      update.suspendedReason = input.reason || "Suspended by admin";
      update.tokenVersion = (user.tokenVersion || 0) + 1;
      await Session.updateMany({ userId: user._id || user.id, revokedAt: null }, { $set: { revokedAt: new Date() } });
    } else {
      update.suspendedReason = null;
    }
  }
  const updated = await User.findByIdAndUpdate(user._id, { $set: update }, { returnDocument: "after" }).lean();
  await recordAudit({
    actor: admin,
    action: input.status ? `user.${input.status}` : "user.updated",
    entityType: "user",
    entityId: user._id || user.id,
    reason: input.reason || null,
    metadata: { changes: update },
    req,
  });
  return updated;
}

export async function adminAdjustTokens(admin, userId, input, req) {
  const user = await User.findById(userId).lean();
  if (!user) throw notFound("User not found", "USER_NOT_FOUND");
  const workspace = await Workspace.findOne({ ownerId: user._id || user.id, deletedAt: null }).lean();
  if (!workspace) throw notFound("Workspace not found", "WORKSPACE_NOT_FOUND");
  if (input.deltaSeconds < 0) {
    const balance = await getBalanceSeconds(workspace._id);
    if (balance + input.deltaSeconds < 0) throw badRequest("Adjustment exceeds the current balance", undefined, "TOKENS_INSUFFICIENT");
  }
  const entry = await creditTokens({
    workspaceId: workspace._id || workspace.id,
    deltaSeconds: input.deltaSeconds,
    kind: TOKEN_KINDS.ADMIN_ADJUSTMENT,
    reason: input.reason,
    adminId: admin._id || admin.id,
    idempotencyKey: `admin:${admin._id}:${Date.now()}:${user._id}`,
  });
  await recordAudit({
    actor: admin,
    action: "tokens.adjusted",
    entityType: "workspace",
    entityId: workspace._id || workspace.id,
    reason: input.reason,
    metadata: { deltaSeconds: input.deltaSeconds, targetUser: user._id },
    req,
  });
  return { entry, balanceSeconds: await getBalanceSeconds(workspace._id) };
}

export function serializeJob(job) {
  return {
    id: job._id || job.id,
    type: job.type,
    status: job.status,
    stage: job.stage,
    progress: job.progress,
    attempts: job.attempts || 0,
    projectId: job.projectId,
    workspaceId: job.workspaceId,
    error: job.error || null,
    createdAt: job.createdAt,
    updatedAt: job.updatedAt,
    finishedAt: job.finishedAt || null,
  };
}

export async function adminJobs({ page = 1, limit = 20, status, type, q }) {
  const query = {};
  if (status) query.status = status;
  if (type) query.type = type;
  if (q) query.projectId = { $regex: escapeRegex(q), $options: "i" };
  const [items, total] = await Promise.all([
    Job.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Job.countDocuments(query),
  ]);
  return { items: items.map(serializeJob), total, page, limit };
}

export async function adminRetryJob(admin, jobId, input, req) {
  const job = await Job.findById(jobId);
  if (!job) throw notFound("Job not found", "JOB_NOT_FOUND");
  if (![JOB_STATUS.FAILED, JOB_STATUS.CANCELLED].includes(job.status)) {
    throw conflict("Only failed or cancelled jobs can be retried", "JOB_STATE");
  }
  job.status = JOB_STATUS.QUEUED;
  job.stage = "queued";
  job.progress = 1;
  job.error = null;
  job.attempts = 0;
  job.nextAttemptAt = null;
  job.lockedAt = null;
  job.lockedBy = null;
  await job.save();
  await dispatchJob(job);
  await recordAudit({
    actor: admin,
    action: "job.retried",
    entityType: "job",
    entityId: job._id || job.id,
    reason: input.reason || null,
    req,
  });
  return serializeJob(job.toObject());
}

export async function adminCancelJob(admin, jobId, input, req) {
  const job = await Job.findById(jobId);
  if (!job) throw notFound("Job not found", "JOB_NOT_FOUND");
  if (![JOB_STATUS.QUEUED, JOB_STATUS.PROCESSING].includes(job.status)) {
    throw conflict("Only queued or processing jobs can be cancelled", "JOB_STATE");
  }
  job.status = JOB_STATUS.CANCELLED;
  job.error = { code: "JOB_CANCELLED", message: input.reason || "Cancelled by admin" };
  job.finishedAt = new Date();
  await job.save();
  await recordAudit({
    actor: admin,
    action: "job.cancelled",
    entityType: "job",
    entityId: job._id || job.id,
    reason: input.reason || null,
    req,
  });
  return serializeJob(job.toObject());
}

export async function adminOrderList(params) {
  return listOrdersService(params);
}

export async function adminPackList() {
  return Pack.find().sort({ kind: 1, sort: 1 }).lean();
}

export async function adminSavePack(admin, input, packId = null, req) {
  const payload = { ...input, updatedBy: admin._id };
  const pack = packId
    ? await Pack.findOneAndUpdate({ _id: packId }, { $set: payload }, { returnDocument: "after" }).lean()
    : await Pack.create(payload);
  if (!pack) throw notFound("Pack not found", "PACK_NOT_FOUND");
  await recordAudit({
    actor: admin,
    action: packId ? "pack.updated" : "pack.created",
    entityType: "pack",
    entityId: pack._id || pack.id,
    reason: req?.body?.reason || null,
    metadata: input,
    req,
  });
  return pack;
}

export async function adminDeletePack(admin, packId, req) {
  const pack = await Pack.findOneAndUpdate({ _id: packId }, { $set: { active: false } }, { returnDocument: "after" }).lean();
  if (!pack) throw notFound("Pack not found", "PACK_NOT_FOUND");
  await recordAudit({ actor: admin, action: "pack.deactivated", entityType: "pack", entityId: pack._id || pack.id, req });
  return pack;
}

export async function adminCouponList({ page = 1, limit = 20, q }) {
  const query = {};
  if (q) query.code = { $regex: escapeRegex(q), $options: "i" };
  const [items, total] = await Promise.all([
    Coupon.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Coupon.countDocuments(query),
  ]);
  return { items, total, page, limit };
}

export async function adminSaveCoupon(admin, input, couponId = null, req) {
  const payload = { ...input, code: input.code.toUpperCase(), createdBy: admin._id };
  const coupon = couponId
    ? await Coupon.findOneAndUpdate({ _id: couponId }, { $set: payload }, { returnDocument: "after" }).lean()
    : await Coupon.create(payload);
  if (!coupon) throw notFound("Coupon not found", "COUPON_NOT_FOUND");
  await recordAudit({
    actor: admin,
    action: couponId ? "coupon.updated" : "coupon.created",
    entityType: "coupon",
    entityId: coupon._id || coupon.id,
    metadata: { code: coupon.code },
    req,
  });
  return coupon;
}

export async function adminDeactivateCoupon(admin, couponId, req) {
  const coupon = await Coupon.findOneAndUpdate({ _id: couponId }, { $set: { active: false } }, { returnDocument: "after" }).lean();
  if (!coupon) throw notFound("Coupon not found", "COUPON_NOT_FOUND");
  await recordAudit({ actor: admin, action: "coupon.deactivated", entityType: "coupon", entityId: coupon._id || coupon.id, req });
  return coupon;
}

export async function adminTemplateList() {
  return Template.find().sort({ sort: 1 }).lean();
}

export async function adminSaveTemplate(admin, input, templateId = null, req) {
  const payload = { ...input };
  const template = templateId
    ? await Template.findOneAndUpdate({ _id: templateId }, { $set: payload }, { returnDocument: "after" }).lean()
    : await Template.create(payload);
  if (!template) throw notFound("Template not found", "TEMPLATE_NOT_FOUND");
  await recordAudit({
    actor: admin,
    action: templateId ? "template.updated" : "template.created",
    entityType: "template",
    entityId: template._id || template.id,
    req,
  });
  return template;
}

export async function adminDeleteTemplate(admin, templateId, req) {
  const template = await Template.findByIdAndDelete(templateId).lean();
  if (!template) throw notFound("Template not found", "TEMPLATE_NOT_FOUND");
  await recordAudit({ actor: admin, action: "template.deleted", entityType: "template", entityId: templateId, req });
  return { ok: true };
}

export async function adminTicketList({ page = 1, limit = 20, status, q }) {
  const query = {};
  if (status) query.status = status;
  if (q) query.$or = [{ subject: { $regex: escapeRegex(q), $options: "i" } }, { email: { $regex: escapeRegex(q), $options: "i" } }];
  const [items, total] = await Promise.all([
    Ticket.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Ticket.countDocuments(query),
  ]);
  return { items, total, page, limit };
}

export async function adminReplyTicket(admin, ticketId, input, req, { close = false } = {}) {
  const ticket = await Ticket.findById(ticketId);
  if (!ticket) throw notFound("Ticket not found", "TICKET_NOT_FOUND");
  ticket.replies.push({
    authorId: admin._id || admin.id,
    authorRole: admin.role,
    body: input.body,
  });
  ticket.status = close ? "resolved" : "pending";
  await ticket.save();
  const result = await sendEmail({
    to: ticket.email,
    ...emailTemplates.ticketReply({
      name: ticket.name,
      subject: ticket.subject,
      body: input.body,
      siteUrl: config.publicSiteUrl,
    }),
  });
  await recordAudit({
    actor: admin,
    action: "ticket.replied",
    entityType: "ticket",
    entityId: ticket._id || ticket.id,
    req,
  });
  return { ticket, emailStatus: result.status };
}

export async function adminAnnouncementList() {
  return Announcement.find().sort({ createdAt: -1 }).lean();
}

export async function adminSaveAnnouncement(admin, input, announcementId = null, req) {
  const payload = { ...input, createdBy: admin._id };
  const announcement = announcementId
    ? await Announcement.findOneAndUpdate({ _id: announcementId }, { $set: payload }, { returnDocument: "after" }).lean()
    : await Announcement.create(payload);
  if (!announcement) throw notFound("Announcement not found", "ANNOUNCEMENT_NOT_FOUND");
  await recordAudit({
    actor: admin,
    action: announcementId ? "announcement.updated" : "announcement.created",
    entityType: "announcement",
    entityId: announcement._id || announcement.id,
    req,
  });
  return announcement;
}

export async function adminDeleteAnnouncement(admin, announcementId, req) {
  const announcement = await Announcement.findByIdAndDelete(announcementId).lean();
  if (!announcement) throw notFound("Announcement not found", "ANNOUNCEMENT_NOT_FOUND");
  await recordAudit({ actor: admin, action: "announcement.deleted", entityType: "announcement", entityId: announcementId, req });
  return { ok: true };
}

export async function adminFlagList() {
  return FeatureFlag.find().sort({ key: 1 }).lean();
}

export async function adminSaveFlag(admin, input, flagId = null, req) {
  const payload = { ...input, updatedBy: admin._id };
  const flag = flagId
    ? await FeatureFlag.findOneAndUpdate({ _id: flagId }, { $set: payload }, { returnDocument: "after" }).lean()
    : await FeatureFlag.create(payload);
  if (!flag) throw notFound("Flag not found", "FLAG_NOT_FOUND");
  await recordAudit({ actor: admin, action: "flag.updated", entityType: "feature_flag", entityId: flag._id || flag.id, req });
  return flag;
}

export async function adminDeleteFlag(admin, flagId, req) {
  const flag = await FeatureFlag.findByIdAndDelete(flagId).lean();
  if (!flag) throw notFound("Flag not found", "FLAG_NOT_FOUND");
  await recordAudit({ actor: admin, action: "flag.deleted", entityType: "feature_flag", entityId: flagId, req });
  return { ok: true };
}

export async function adminSettings() {
  return listSettings();
}

export async function adminUpdateSettings(admin, input, req) {
  const allowed = ["supportGiftLimitSeconds", "referralRewardSeconds", "videoRetentionDays", "reviewLinkDays", "welcomeSeconds"];
  const updated = {};
  for (const key of allowed) {
    if (input[key] !== undefined) {
      updated[key] = await setSetting(key, input[key], admin._id);
    }
  }
  await recordAudit({ actor: admin, action: "settings.updated", entityType: "settings", metadata: input, req });
  return updated;
}

export async function adminAudit(params) {
  return adminAuditList(params);
}

export async function adminEmailList({ page = 1, limit = 20 }) {
  const [items, total] = await Promise.all([
    EmailLog.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    EmailLog.countDocuments(),
  ]);
  return { items, total, page, limit };
}

export async function adminActivity({ page = 1, limit = 20 }) {
  const [items, total] = await Promise.all([
    Activity.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Activity.countDocuments(),
  ]);
  return { items, total, page, limit };
}
