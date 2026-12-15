import crypto from "node:crypto";
import { withTransaction, lockLedger } from "@subscript/shared/db";
import { Gift, TokenLedger, User, Workspace } from "@subscript/shared/models";
import { GIFT_STATUS, TOKEN_KINDS, LIMITS } from "@subscript/shared/constants";
import { badRequest, conflict, forbidden, notFound } from "../errors.js";
import { getBalanceSeconds } from "./ledger.js";
import { logActivity } from "./audit.js";
import { notifyUser } from "./notify.js";
import { emailTemplates, sendEmail } from "./email.js";
import { config } from "../config.js";
import { getSetting } from "./settings.js";

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export const hashGiftCode = (code) => crypto.createHash("sha256").update(code).digest("hex");

function normaliseCode(code) {
  return String(code || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
}

export function generateGiftCode() {
  const pick = () => Array.from({ length: 4 }, () => CODE_ALPHABET[crypto.randomInt(CODE_ALPHABET.length)]).join("");
  return `SUB${pick()}${pick()}`;
}

export function formatGiftCode(raw) {
  const clean = normaliseCode(raw);
  if (clean.length !== 11) return clean;
  return `${clean.slice(0, 3)}-${clean.slice(3, 7)}-${clean.slice(7, 11)}`;
}

export function giftUrl(code) {
  return `${config.publicSiteUrl}/app/gifts?code=${encodeURIComponent(code)}`;
}

/**
 * The effective status of a gift. A gift whose expiry has passed is reported
 * as `expired` even though the stored status is still `sent` — nothing writes
 * that transition, and showing "Sent" for a dead code is misleading.
 */
export function giftStatus(gift) {
  if (gift.status === GIFT_STATUS.SENT && gift.expiresAt && gift.expiresAt.getTime() < Date.now()) {
    return GIFT_STATUS.EXPIRED;
  }
  return gift.status;
}

export function serializeGift(gift) {
  return {
    id: gift._id || gift.id,
    minutes: gift.minutes,
    status: giftStatus(gift),
    recipientEmail: gift.recipientEmail,
    recipientName: gift.recipientName || "",
    message: gift.message || "",
    expiresAt: gift.expiresAt,
    redeemedAt: gift.redeemedAt,
    createdAt: gift.createdAt,
    adminGift: Boolean(gift.adminGift),
    codeLast4: gift.codeLast4,
  };
}

async function issueGift({ senderUserId, workspaceId, recipientEmail, recipientName, minutes, message, orderId, createdBy, adminGift = false, reason = null }) {
  let lastError = null;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const code = generateGiftCode();
    try {
      const gift = await Gift.create({
        codeHash: hashGiftCode(code),
        codeLast4: code.slice(-4),
        senderUserId,
        workspaceId,
        recipientEmail,
        recipientName: recipientName || "",
        minutes,
        message: message || "",
        status: GIFT_STATUS.SENT,
        expiresAt: new Date(Date.now() + 30 * 24 * 3600 * 1000),
        orderId,
        createdBy,
        adminGift,
        reason,
      });
      return { gift, code: formatGiftCode(code) };
    } catch (error) {
      lastError = error;
      if (error.code !== 11000) throw error;
    }
  }
  throw lastError || new Error("Could not allocate a gift code");
}

async function emailGift({ gift, code, sender }) {
  if (!gift.recipientEmail) return "not_sent";
  const result = await sendEmail({
    to: gift.recipientEmail,
    ...emailTemplates.gift({
      recipientName: gift.recipientName || gift.recipientEmail.split("@")[0],
      senderName: sender?.name || "A friend",
      minutes: gift.minutes,
      message: gift.message,
      code,
      link: giftUrl(code),
    }),
  });
  return result.status;
}

export async function sendGift(user, workspace, input) {
  const recipient = String(input.recipientEmail || "").trim().toLowerCase();
  if (!recipient || !recipient.includes("@")) throw badRequest("Recipient email is required", undefined, "GIFT_RECIPIENT");
  if (recipient === user.email) throw badRequest("You cannot send a gift to yourself", undefined, "GIFT_SELF");
  const minutes = Math.max(1, Math.min(600, Math.round(Number(input.minutes) || 0)));
  const seconds = minutes * 60;
  const balance = await getBalanceSeconds(workspace._id);
  if (balance < seconds) {
    throw badRequest(
      `Sending ${minutes} minutes needs ${minutes} minutes in your balance. You have ${Math.floor(balance / 60)}.`,
      undefined,
      "TOKENS_INSUFFICIENT"
    );
  }

  const rawCode = generateGiftCode();
  let issued;
  try {
    issued = await withTransaction(async (session) => {
      await lockLedger(session, Workspace, workspace._id);
      const fresh = await getBalanceSeconds(workspace._id, session);
      if (fresh < seconds) {
        throw badRequest("Not enough minutes to send this gift", undefined, "TOKENS_INSUFFICIENT");
      }
      const [gift] = await Gift.create(
        [
          {
            codeHash: hashGiftCode(rawCode),
            codeLast4: rawCode.slice(-4),
            senderUserId: user._id || user.id,
            workspaceId: workspace._id || workspace.id,
            recipientEmail: recipient,
            recipientName: input.recipientName || "",
            minutes,
            message: input.message || "",
            status: GIFT_STATUS.SENT,
            expiresAt: new Date(Date.now() + 30 * 24 * 3600 * 1000),
            createdBy: user._id,
          },
        ],
        { session }
      );
      await TokenLedger.create(
        [
          {
            workspaceId: workspace._id || workspace.id,
            deltaSeconds: -seconds,
            kind: TOKEN_KINDS.GIFT_SENT,
            reason: `Gift sent to ${recipient}`,
            giftId: gift._id || gift.id,
            idempotencyKey: `gift-sent:${gift._id}`,
          },
        ],
        { session }
      );
      return { gift, code: formatGiftCode(rawCode) };
    });
  } catch (error) {
    if (error.code === 11000) throw conflict("Could not allocate a gift code. Try again.", "GIFT_CODE");
    throw error;
  }

  const emailStatus = await emailGift({ gift: issued.gift, code: issued.code, sender: user });
  await logActivity({
    workspaceId: workspace._id || workspace.id,
    userId: user._id || user.id,
    type: "gift.sent",
    message: `Sent ${minutes} minutes to ${recipient}`,
    entityType: "gift",
    entityId: issued.gift._id,
  });
  await notifyUser({
    userId: user._id || user.id,
    workspaceId: workspace._id || workspace.id,
    type: "gift.sent",
    title: `Gift sent to ${recipient}`,
    body: `${minutes} minutes were deducted from your balance. Delivery: ${emailStatus}.`,
    link: "/app/gifts",
  });
  return {
    gift: serializeGift(issued.gift),
    code: issued.code,
    emailStatus,
    balanceSeconds: await getBalanceSeconds(workspace._id),
  };
}

export async function createGiftForOrder(order, buyer) {
  const existing = await Gift.findOne({ orderId: order._id }).lean();
  if (existing) {
    return { gift: existing, code: null, duplicate: true };
  }
  const issued = await issueGift({
    senderUserId: order.userId,
    workspaceId: order.workspaceId,
    recipientEmail: order.metadata?.gift?.recipientEmail || buyer?.email || "",
    recipientName: order.metadata?.gift?.recipientName || "",
    minutes: order.minutes,
    message: order.metadata?.gift?.message || "",
    orderId: order._id || order.id,
    createdBy: order.userId,
  });
  const emailStatus = await emailGift({ gift: issued.gift, code: issued.code, sender: buyer });
  return { gift: issued.gift, code: issued.code, emailStatus, duplicate: false };
}

export async function listSentGifts(user, workspace) {
  const gifts = await Gift.find({ senderUserId: user._id || user.id, workspaceId: workspace._id })
    .sort({ createdAt: -1 })
    .limit(100)
    .lean();
  return gifts.map(serializeGift);
}

export async function listReceivedGifts(user) {
  const gifts = await Gift.find({
    $or: [{ recipientUserId: user._id }, { recipientEmail: user.email }],
    status: { $in: [GIFT_STATUS.SENT, GIFT_STATUS.REDEEMED, GIFT_STATUS.EXPIRED] },
  })
    .sort({ createdAt: -1 })
    .limit(100)
    .lean();

  const senderIds = [...new Set(gifts.map((gift) => gift.senderUserId).filter(Boolean))];
  const senders = senderIds.length
    ? await User.find({ _id: { $in: senderIds } }).select("name").lean()
    : [];
  const senderNames = new Map(senders.map((sender) => [sender._id, sender.name]));

  return gifts.map((gift) => ({
    ...serializeGift(gift),
    senderName: gift.adminGift ? "SUBSCRIPT" : senderNames.get(gift.senderUserId) || null,
  }));
}

function assertGiftRedeemableState(gift) {
  if (gift.status === GIFT_STATUS.REDEEMED) throw conflict("This gift was already redeemed", "GIFT_ALREADY_REDEEMED");
  if (gift.status === GIFT_STATUS.REVOKED) throw conflict("This gift was revoked", "GIFT_REVOKED");
  if (gift.expiresAt.getTime() < Date.now()) throw conflict("This gift has expired", "GIFT_EXPIRED");
}

/**
 * Credits a gift to the recipient's workspace.
 *
 * The gift is flipped to `redeemed` and the ledger entry is written in the
 * same transaction, so a gift can never be credited twice and a credit can
 * never land without the gift being consumed.
 */
async function redeemGiftRecord({ user, workspace, filter }) {
  const result = await withTransaction(async (session) => {
    const claimed = await Gift.findOneAndUpdate(
      { ...filter, status: GIFT_STATUS.SENT, expiresAt: { $gt: new Date() } },
      {
        $set: {
          status: GIFT_STATUS.REDEEMED,
          redeemedBy: user._id || user.id,
          redeemedAt: new Date(),
          recipientUserId: user._id || user.id,
        },
      },
      { session, returnDocument: "after" }
    );
    if (!claimed) {
      const current = await Gift.findOne(filter).session(session).lean();
      if (current?.status === GIFT_STATUS.REDEEMED) throw conflict("This gift was already redeemed", "GIFT_ALREADY_REDEEMED");
      if (current?.status === GIFT_STATUS.REVOKED) throw conflict("This gift was revoked", "GIFT_REVOKED");
      throw conflict("This gift has expired", "GIFT_EXPIRED");
    }
    await lockLedger(session, Workspace, workspace._id);
    const [entry] = await TokenLedger.create(
      [
        {
          workspaceId: workspace._id || workspace.id,
          deltaSeconds: claimed.minutes * 60,
          kind: TOKEN_KINDS.GIFT_RECEIVED,
          reason: `Gift received from ${claimed.adminGift ? "SUBSCRIPT" : "a friend"}`,
          giftId: claimed._id || claimed.id,
          idempotencyKey: `gift-redeem:${claimed._id}`,
        },
      ],
      { session }
    );
    return { gift: claimed, entry };
  });

  await logActivity({
    workspaceId: workspace._id || workspace.id,
    userId: user._id || user.id,
    type: "gift.redeemed",
    message: `Redeemed ${result.gift.minutes} minutes`,
    entityType: "gift",
    entityId: result.gift._id,
  });
  return {
    gift: serializeGift(result.gift),
    balanceSeconds: await getBalanceSeconds(workspace._id),
  };
}

export async function redeemGift(user, input) {
  const clean = normaliseCode(input.code);
  if (clean.length !== 11) throw badRequest("Gift codes look like SUB-XXXX-XXXX", undefined, "GIFT_CODE_INVALID");
  const codeHash = hashGiftCode(clean);
  const workspace = await Workspace.findOne({ ownerId: user._id || user.id, deletedAt: null }).lean();
  if (!workspace) throw notFound("Workspace not found", "WORKSPACE_NOT_FOUND");

  const preview = await Gift.findOne({ codeHash }).lean();
  if (!preview) throw notFound("That gift code does not exist", "GIFT_NOT_FOUND");
  assertGiftRedeemableState(preview);
  if (preview.recipientEmail && preview.recipientEmail !== user.email) {
    throw forbidden("Sign in with the email this gift was sent to", "GIFT_RECIPIENT_MISMATCH");
  }

  return redeemGiftRecord({ user, workspace, filter: { codeHash } });
}

/**
 * Redeem a gift that is already sitting in the recipient's "Gifts received"
 * list, so the code never has to be copied out of the email. Only the
 * addressed recipient can redeem it — the check is on the server.
 */
export async function redeemGiftById(user, giftId) {
  const workspace = await Workspace.findOne({ ownerId: user._id || user.id, deletedAt: null }).lean();
  if (!workspace) throw notFound("Workspace not found", "WORKSPACE_NOT_FOUND");

  const gift = await Gift.findOne({ _id: giftId }).lean();
  if (!gift) throw notFound("Gift not found", "GIFT_NOT_FOUND");
  const owned =
    gift.recipientUserId === (user._id || user.id) ||
    (Boolean(gift.recipientEmail) && gift.recipientEmail === user.email);
  if (!owned) throw forbidden("This gift was sent to someone else", "GIFT_RECIPIENT_MISMATCH");
  assertGiftRedeemableState(gift);

  return redeemGiftRecord({ user, workspace, filter: { _id: gift._id } });
}

export async function revokeGift(user, workspace, giftId) {
  const gift = await Gift.findOne({ _id: giftId, senderUserId: user._id || user.id, workspaceId: workspace._id });
  if (!gift) throw notFound("Gift not found", "GIFT_NOT_FOUND");
  if (gift.status !== GIFT_STATUS.SENT) {
    throw conflict("Only unredeemed gifts can be revoked", "GIFT_STATE");
  }
  const result = await withTransaction(async (session) => {
    const updated = await Gift.findOneAndUpdate(
      { _id: gift._id || gift.id, status: GIFT_STATUS.SENT, expiresAt: { $gt: new Date() } },
      { $set: { status: GIFT_STATUS.REVOKED } },
      { session, returnDocument: "after" }
    );
    if (!updated) throw conflict("This gift can no longer be revoked", "GIFT_STATE");
    // Only balance-funded gifts were debited from the sender. A gift bought with
    // money was never credited to this workspace, so revoking it must not mint
    // tokens — the money is returned through the order refund flow instead.
    const fundedFromBalance = await TokenLedger.exists({
      workspaceId: workspace._id,
      giftId: gift._id || gift.id,
      kind: TOKEN_KINDS.GIFT_SENT,
      deltaSeconds: { $lt: 0 },
    }).session(session);
    if (fundedFromBalance) {
      await lockLedger(session, Workspace, workspace._id);
      await TokenLedger.create(
        [
          {
            workspaceId: workspace._id || workspace.id,
            deltaSeconds: gift.minutes * 60,
            kind: TOKEN_KINDS.RELEASE,
            reason: `Gift revoked (${gift.recipientEmail})`,
            giftId: gift._id || gift.id,
            idempotencyKey: `gift-revoke:${gift._id}`,
          },
        ],
        { session }
      );
    }
    return { gift: updated, refundedToBalance: Boolean(fundedFromBalance) };
  });

  await logActivity({
    workspaceId: workspace._id || workspace.id,
    userId: user._id || user.id,
    type: "gift.revoked",
    message: `Revoked gift to ${gift.recipientEmail}`,
    entityType: "gift",
    entityId: gift._id,
  });
  return {
    ok: true,
    refundedToBalance: result.refundedToBalance,
    gift: serializeGift(result.gift),
  };
}

export async function adminCreateGift(admin, input, _req) {
  const cap = Number(await getSetting("supportGiftLimitSeconds", LIMITS.SUPPORT_GIFT_LIMIT_SECONDS));
  const minutes = Math.max(1, Math.round(Number(input.minutes) || 0));
  if (!adminGiftWithinCap(admin, minutes * 60, cap)) {
    throw forbidden(`Support gifts are capped at ${Math.floor(cap / 60)} minutes`);
  }
  const recipient = String(input.recipientEmail || "").trim().toLowerCase();
  if (!recipient.includes("@")) throw badRequest("Recipient email is required", undefined, "GIFT_RECIPIENT");
  const issued = await issueGift({
    senderUserId: admin._id || admin.id,
    workspaceId: null,
    recipientEmail: recipient,
    recipientName: input.recipientName || "",
    minutes,
    message: input.message || "A little something from SUBSCRIPT support.",
    orderId: null,
    createdBy: admin._id,
    adminGift: true,
    reason: input.reason || null,
  });
  await emailGift({ gift: issued.gift, code: issued.code, sender: admin });
  return { gift: serializeGift(issued.gift), code: issued.code };
}

function adminGiftWithinCap(admin, seconds, cap) {
  if (admin.role === "super_admin") return true;
  return seconds <= cap;
}

/**
 * Attach gifts that were addressed to this email but not yet redeemed to the
 * account, so "Gifts received" keeps working after the recipient signs up.
 */
export async function claimGiftForUser(user) {
  const pending = await Gift.find({
    recipientEmail: String(user.email || "").toLowerCase(),
    recipientUserId: null,
    status: GIFT_STATUS.SENT,
  }).lean();
  if (!pending.length) return 0;
  await Gift.updateMany(
    { _id: { $in: pending.map((item) => item._id) } },
    { $set: { recipientUserId: user._id || user.id } }
  );
  return pending.length;
}

export async function adminGifts({ page = 1, limit = 20, status, q }) {
  const query = {};
  if (status) query.status = status;
  if (q) query.recipientEmail = { $regex: String(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
  const [items, total] = await Promise.all([
    Gift.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Gift.countDocuments(query),
  ]);
  return { items: items.map(serializeGift), total, page, limit };
}

export async function giftByCodePreview(code) {
  const clean = normaliseCode(code);
  if (clean.length !== 11) return null;
  const gift = await Gift.findOne({ codeHash: hashGiftCode(clean) }).lean();
  if (!gift) return null;
  const sender = gift.senderUserId ? await User.findById(gift.senderUserId).lean() : null;
  return {
    minutes: gift.minutes,
    message: gift.message,
    senderName: sender?.name || null,
    recipientName: gift.recipientName,
    status: gift.status,
    expiresAt: gift.expiresAt,
  };
}
