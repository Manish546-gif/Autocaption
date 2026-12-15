import { withTransaction, lockLedger } from "@subscript/shared/db";
import { Order, Referral, TokenLedger, User, Workspace } from "@subscript/shared/models";
import { LIMITS, ORDER_STATUS, TOKEN_KINDS } from "@subscript/shared/constants";
import { badRequest, conflict, notFound } from "../errors.js";
import { getBalanceSeconds } from "./ledger.js";
import { getSetting } from "./settings.js";
import { logActivity } from "./audit.js";
import { notifyUser } from "./notify.js";

async function rewardSeconds() {
  return Number(await getSetting("referralRewardSeconds", LIMITS.REFERRAL_REWARD_SECONDS));
}

async function workspaceForUser(userId) {
  const workspace = await Workspace.findOne({ ownerId: userId, deletedAt: null }).lean();
  if (!workspace) throw notFound("Workspace not found", "WORKSPACE_NOT_FOUND");
  return workspace;
}

/**
 * Grants both sides of a referral their reward exactly once.
 *
 * The referral row is flipped to `rewarded` with a conditional update and the
 * two ledger entries carry deterministic idempotency keys, so calling this
 * twice (or racing it against the automatic payout in `qualifyReferral`) can
 * never mint extra minutes.
 */
async function awardReferral(referral, { reason, adminId = null, qualifyingOrderId = null } = {}) {
  const seconds = await rewardSeconds();
  const [referrer, referred] = await Promise.all([
    User.findById(referral.referrerUserId).lean(),
    User.findById(referral.referredUserId).lean(),
  ]);
  if (!referrer || !referred) throw notFound("Referral participants not found", "REFERRAL_NOT_FOUND");
  const [referrerWorkspace, referredWorkspace] = await Promise.all([
    workspaceForUser(referrer._id),
    workspaceForUser(referred._id),
  ]);

  const result = await withTransaction(async (session) => {
    const updated = await Referral.findOneAndUpdate(
      { _id: referral._id, status: { $in: ["pending", "qualified"] } },
      {
        $set: {
          status: "rewarded",
          ...(qualifyingOrderId ? { qualifyingOrderId } : {}),
          rewardSecondsReferrer: seconds,
          rewardSecondsReferred: seconds,
          rewardedAt: new Date(),
          rewardedBy: adminId,
          rewardReason: reason || "Admin referral reward",
        },
      },
      { session, returnDocument: "after" }
    );
    if (!updated) return null;
    // Deterministic lock order prevents deadlocks between simultaneous payouts.
    const workspaceIds = [String(referrerWorkspace._id), String(referredWorkspace._id)].sort();
    for (const workspaceId of workspaceIds) {
      await lockLedger(session, Workspace, workspaceId);
    }
    const entries = await TokenLedger.create(
      [
        {
          workspaceId: referrerWorkspace._id,
          deltaSeconds: seconds,
          kind: TOKEN_KINDS.REFERRAL,
          reason: reason || "Referral reward — friend purchased minutes",
          referralId: updated._id,
          idempotencyKey: `referral-referrer:${updated._id}`,
        },
        {
          workspaceId: referredWorkspace._id,
          deltaSeconds: seconds,
          kind: TOKEN_KINDS.REFERRAL,
          reason: reason || "Referral bonus — welcome to the studio",
          referralId: updated._id,
          idempotencyKey: `referral-referred:${updated._id}`,
        },
      ],
      { session, ordered: true }
    );
    return { referral: updated, entries };
  });

  if (!result) return null;

  await notifyUser({
    userId: referrer._id,
    type: "referral.rewarded",
    title: "Referral reward added",
    body: `${referred.name} joined with your code. ${Math.round(seconds / 60)} minutes were added to your balance.`,
    link: "/app/billing",
  });
  await notifyUser({
    userId: referred._id,
    workspaceId: referredWorkspace._id,
    type: "referral.bonus",
    title: "Referral bonus added",
    body: `${Math.round(seconds / 60)} bonus minutes were added because you joined with a friend's code.`,
    link: "/app/billing",
  });
  return result.referral;
}

/**
 * Called from the payment service after an order is marked paid. The first
 * paid token order from a referred account converts the referral into two
 * ledger credits. Conditional update + unique ledger keys keep it idempotent.
 */
export async function qualifyReferral({ buyer, order }) {
  if (!buyer || !order) return null;
  if (order.kind === "gift") return null;
  if (order.status !== ORDER_STATUS.PAID) return null;
  const referral = await Referral.findOne({ referredUserId: buyer._id }).lean();
  if (!referral || referral.status === "rewarded" || referral.status === "rejected") return null;

  const referrer = await User.findById(referral.referrerUserId).lean();
  if (!referrer || referrer.deletedAt || referrer.status !== "active") {
    await Referral.updateOne({ _id: referral._id, status: { $in: ["pending", "qualified"] } }, { $set: { status: "rejected" } });
    return null;
  }

  const awarded = await awardReferral(referral, {
    reason: "Referral reward — friend purchased minutes",
    qualifyingOrderId: order._id,
  });
  if (!awarded) return null;
  if (order.workspaceId) {
    await logActivity({
      workspaceId: order.workspaceId,
      userId: buyer._id,
      type: "referral.rewarded",
      message: `Referral reward of ${Math.round((await rewardSeconds()) / 60)} minutes applied`,
      entityType: "referral",
      entityId: awarded._id,
    });
  }
  return awarded;
}

/**
 * Admin action: pay out a referral that has not been paid out yet.
 */
export async function adminRewardReferral(admin, referralId, reason) {
  const referral = await Referral.findById(referralId).lean();
  if (!referral) throw notFound("Referral not found", "REFERRAL_NOT_FOUND");
  if (referral.status === "rewarded") return { referral, alreadyRewarded: true };
  if (referral.status === "rejected") throw conflict("Rejected referrals cannot be rewarded", "REFERRAL_STATE");
  const awarded = await awardReferral(referral, {
    reason: reason || "Admin referral reward",
    adminId: admin._id,
  });
  if (!awarded) {
    throw conflict("This referral was already rewarded", "REFERRAL_STATE");
  }
  return { referral: awarded, alreadyRewarded: false };
}

/**
 * Admin action: reject a referral without paying it out.
 */
export async function adminRejectReferral(admin, referralId, reason) {
  const referral = await Referral.findById(referralId).lean();
  if (!referral) throw notFound("Referral not found", "REFERRAL_NOT_FOUND");
  if (referral.status === "rewarded") throw conflict("Rewarded referrals cannot be rejected", "REFERRAL_STATE");
  const updated = await Referral.findOneAndUpdate(
    { _id: referral._id, status: { $ne: "rejected" } },
    {
      $set: {
        status: "rejected",
        rejectedAt: new Date(),
        rewardedBy: admin._id,
        rewardReason: reason || "Rejected by admin",
      },
    },
    { returnDocument: "after" }
  ).lean();
  if (!updated) throw conflict("This referral was already rejected", "REFERRAL_STATE");
  return { referral: updated };
}

export async function applyReferralCode(user, code) {
  const clean = String(code || "").trim().toUpperCase();
  if (!clean) throw badRequest("Referral code is required", undefined, "REFERRAL_INVALID");
  const existing = await Referral.findOne({ referredUserId: user._id }).lean();
  if (existing) throw badRequest("A referral code was already applied to this account", undefined, "REFERRAL_ALREADY");
  const paid = await Order.findOne({ userId: user._id, status: ORDER_STATUS.PAID }).lean();
  if (paid) throw badRequest("Referral codes must be applied before your first purchase", undefined, "REFERRAL_TOO_LATE");
  const referrer = await User.findOne({ referralCode: clean, status: "active", deletedAt: null }).lean();
  if (!referrer) throw notFound("Referral code not found", "REFERRAL_INVALID");
  if (referrer._id === user._id) throw badRequest("You cannot use your own code", undefined, "REFERRAL_SELF");
  try {
    const referral = await Referral.create({
      referrerUserId: referrer._id,
      referredUserId: user._id,
      code: clean,
      status: "pending",
    });
    await User.updateOne({ _id: user._id }, { $set: { referredBy: referrer._id } });
    await notifyUser({
      userId: referrer._id,
      type: "referral.joined",
      title: "A friend joined with your code",
      body: `${user.name} signed up. You both earn minutes after their first purchase.`,
      link: "/app/referrals",
    });
    return { ok: true, referral: { id: referral._id, status: referral.status } };
  } catch (error) {
    if (error.code === 11000) throw badRequest("A referral code was already applied", undefined, "REFERRAL_ALREADY");
    throw error;
  }
}

export async function referralConfig(user) {
  const seconds = await rewardSeconds();
  const [referrals, workspace] = await Promise.all([
    Referral.find({ referrerUserId: user._id }).sort({ createdAt: -1 }).limit(100).lean(),
    Workspace.findOne({ ownerId: user._id, deletedAt: null }).lean(),
  ]);
  const names = await User.find({ _id: { $in: referrals.map((item) => item.referredUserId) } })
    .select("name")
    .lean();
  const nameMap = new Map(names.map((item) => [String(item._id), item.name]));
  const rewarded = referrals.filter((item) => item.status === "rewarded");
  const baseUrl = process.env.PUBLIC_SITE_URL || "";
  return {
    code: user.referralCode,
    link: `${baseUrl}/signup?ref=${user.referralCode}`,
    rewardSeconds: seconds,
    total: referrals.length,
    pending: referrals.filter((item) => item.status === "pending").length,
    rewarded: rewarded.length,
    secondsEarned: rewarded.reduce((sum, item) => sum + Number(item.rewardSecondsReferrer || 0), 0),
    balanceSeconds: workspace ? await getBalanceSeconds(workspace._id) : 0,
    referrals: referrals.map((item) => ({
      id: item._id,
      name: nameMap.get(String(item.referredUserId)) || "Friend",
      status: item.status,
      createdAt: item.createdAt,
      rewardedAt: item.rewardedAt,
    })),
  };
}

export async function adminReferrals({ page = 1, limit = 20, status }) {
  const query = status ? { status } : {};
  const [items, total] = await Promise.all([
    Referral.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Referral.countDocuments(query),
  ]);
  const userIds = [...new Set(items.flatMap((item) => [item.referrerUserId, item.referredUserId]))];
  const users = await User.find({ _id: { $in: userIds } }).select("name email").lean();
  const map = new Map(users.map((user) => [String(user._id), user]));
  return {
    items: items.map((item) => ({
      id: item._id,
      code: item.code,
      status: item.status,
      referrer: map.get(String(item.referrerUserId)) || null,
      referred: map.get(String(item.referredUserId)) || null,
      rewardSecondsReferrer: item.rewardSecondsReferrer,
      rewardSecondsReferred: item.rewardSecondsReferred,
      createdAt: item.createdAt,
      rewardedAt: item.rewardedAt,
    })),
    total,
    page,
    limit,
  };
}
