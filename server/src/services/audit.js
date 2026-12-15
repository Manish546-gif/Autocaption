import { AuditLog, Activity } from "@subscript/shared/models";

export async function recordAudit({
  actor,
  action,
  entityType,
  entityId = null,
  reason = null,
  metadata = {},
  req = null,
}) {
  if (!actor?.id && !actor?._id) throw new Error("Audit entries require an actor");
  return AuditLog.create({
    actorId: actor.id || actor._id,
    actorRole: actor.role || null,
    action,
    entityType,
    entityId,
    reason,
    metadata,
    ipHash: req ? req.ip : null,
    userAgent: req ? String(req.get("user-agent") || "").slice(0, 300) : "",
  });
}

export async function logActivity({ workspaceId, userId, type, message, entityType, entityId }) {
  return Activity.create({ workspaceId, userId, type, message, entityType, entityId });
}

export async function adminAuditList({ page = 1, limit = 20, action, actorId, entityType } = {}) {
  const query = {};
  if (action) query.action = action;
  if (actorId) query.actorId = actorId;
  if (entityType) query.entityType = entityType;
  const [items, total] = await Promise.all([
    AuditLog.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    AuditLog.countDocuments(query),
  ]);
  return { items, total, page, limit };
}
