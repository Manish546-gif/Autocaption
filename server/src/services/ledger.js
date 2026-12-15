import { withTransaction, lockLedger } from "@subscript/shared/db";
import { TokenLedger, TokenReservation, Workspace } from "@subscript/shared/models";
import { TOKEN_KINDS } from "@subscript/shared/constants";
import { paymentRequired } from "../errors.js";

export async function getBalanceSeconds(workspaceId, session = null) {
  const query = TokenLedger.aggregate([
    { $match: { workspaceId } },
    { $group: { _id: null, total: { $sum: "$deltaSeconds" } } },
  ]);
  if (session) query.session(session);
  const [row] = await query.exec();
  return Math.max(0, Number(row?.total || 0));
}

export async function getReservedSeconds(workspaceId) {
  const [row] = await TokenReservation.aggregate([
    { $match: { workspaceId, status: "reserved" } },
    { $group: { _id: null, total: { $sum: "$seconds" } } },
  ]);
  return Number(row?.total || 0);
}

export async function ledgerHistory(workspaceId, { limit = 50, before } = {}) {
  const query = { workspaceId, ...(before ? { createdAt: { $lt: new Date(before) } } : {}) };
  const entries = await TokenLedger.find(query).sort({ createdAt: -1 }).limit(Math.min(200, limit)).lean();
  return entries;
}

async function ensureUniqueEntry(existing) {
  return existing;
}

export async function creditTokens({
  workspaceId,
  deltaSeconds,
  kind,
  reason = "",
  idempotencyKey,
  jobId = null,
  orderId = null,
  giftId = null,
  referralId = null,
  adminId = null,
  metadata = {},
}) {
  if (!Number.isInteger(deltaSeconds) || deltaSeconds === 0) {
    throw new Error("creditTokens requires a non-zero integer deltaSeconds");
  }
  const existing = await TokenLedger.findOne({ idempotencyKey }).lean();
  if (existing) return existing;

  try {
    return await withTransaction(async (session) => {
      await lockLedger(session, Workspace, workspaceId);
      if (deltaSeconds < 0) {
        const balance = await getBalanceSeconds(workspaceId, session);
        if (balance + deltaSeconds < 0) {
          const error = new Error("Adjustment would make the balance negative");
          error.status = 400;
          error.code = "TOKENS_INSUFFICIENT";
          throw error;
        }
      }
      const [entry] = await TokenLedger.create(
        [
          {
            workspaceId,
            deltaSeconds,
            kind,
            reason,
            idempotencyKey,
            jobId,
            orderId,
            giftId,
            referralId,
            adminId,
            metadata,
          },
        ],
        { session }
      );
      return entry.toObject();
    });
  } catch (error) {
    if (error?.code === 11000) {
      return ensureUniqueEntry(await TokenLedger.findOne({ idempotencyKey }).lean());
    }
    throw error;
  }
}

export async function creditWelcome(workspaceId) {
  return creditTokens({
    workspaceId,
    deltaSeconds: 20 * 60,
    kind: TOKEN_KINDS.WELCOME,
    reason: "Welcome minutes",
    idempotencyKey: `welcome:${workspaceId}`,
  });
}

export async function reserveForJob({ workspaceId, jobId, seconds }) {
  if (!Number.isInteger(seconds) || seconds < 1) throw new Error("Invalid reservation size");
  const existing = await TokenReservation.findOne({ jobId }).lean();
  if (existing) return existing;

  try {
    return await withTransaction(async (session) => {
      await lockLedger(session, Workspace, workspaceId);
      const balance = await getBalanceSeconds(workspaceId, session);
      if (balance < seconds) {
        throw paymentRequired(
          `This job needs ${Math.ceil(seconds / 60)} minutes and your balance is ${Math.floor(balance / 60)} minutes.`,
          "TOKENS_INSUFFICIENT"
        );
      }
      const [reservation] = await TokenReservation.create(
        [{ jobId, workspaceId, seconds, status: "reserved", expiresAt: new Date(Date.now() + 24 * 3600 * 1000) }],
        { session }
      );
      const [entry] = await TokenLedger.create(
        [
          {
            workspaceId,
            deltaSeconds: -seconds,
            kind: TOKEN_KINDS.RESERVE,
            reason: "Reserved for transcription",
            jobId,
            idempotencyKey: `reserve:${jobId}`,
          },
        ],
        { session }
      );
      reservation.reserveEntryId = entry._id;
      await reservation.save({ session });
      return reservation.toObject();
    });
  } catch (error) {
    if (error?.code === 11000) {
      const reservation = await TokenReservation.findOne({ jobId }).lean();
      if (reservation) return reservation;
    }
    throw error;
  }
}

export { chargeReservation, releaseReservation } from "@subscript/shared/backend/ledger";

export async function refundOrderTokens({ workspaceId, orderId, seconds }) {
  return creditTokens({
    workspaceId,
    deltaSeconds: seconds,
    kind: TOKEN_KINDS.REFUND,
    reason: "Order refunded",
    orderId,
    idempotencyKey: `refund:${orderId}`,
  });
}
