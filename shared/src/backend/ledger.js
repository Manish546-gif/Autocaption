import { withTransaction, lockLedger } from "../db.js";
import { TokenLedger, TokenReservation, Workspace } from "../models/index.js";
import { TOKEN_KINDS } from "../constants.js";

/**
 * Worker-facing ledger transitions. The server owns reservation creation
 * (it needs request-level error mapping); charging and releasing are shared so
 * the API and the worker cannot drift apart.
 */

export async function chargeReservation(jobId, { reason = "Transcription completed" } = {}) {
  const existing = await TokenReservation.findOne({ jobId }).lean();
  if (!existing) return null;
  if (existing.status !== "reserved") return existing;

  try {
    return await withTransaction(async (session) => {
      await lockLedger(session, Workspace, existing.workspaceId);
      const reservation = await TokenReservation.findOneAndUpdate(
        { jobId, status: "reserved" },
        { $set: { status: "charged" } },
        { session, returnDocument: "after" }
      );
      if (!reservation) {
        return TokenReservation.findOne({ jobId }).session(session).lean();
      }
      const [entry] = await TokenLedger.create(
        [
          {
            workspaceId: existing.workspaceId,
            deltaSeconds: 0,
            kind: TOKEN_KINDS.CHARGE,
            reason,
            jobId,
            idempotencyKey: `charge:${jobId}`,
          },
        ],
        { session }
      );
      reservation.chargeEntryId = entry._id;
      await reservation.save({ session });
      return reservation.toObject();
    });
  } catch (error) {
    if (error?.code === 11000) {
      return TokenReservation.findOne({ jobId, status: "charged" }).lean();
    }
    throw error;
  }
}

export async function releaseReservation(jobId, { reason = "Job failed", kind = TOKEN_KINDS.RELEASE } = {}) {
  const existing = await TokenReservation.findOne({ jobId }).lean();
  if (!existing || existing.status !== "reserved") return existing || null;
  try {
    return await withTransaction(async (session) => {
      await lockLedger(session, Workspace, existing.workspaceId);
      const reservation = await TokenReservation.findOneAndUpdate(
        { jobId, status: "reserved" },
        { $set: { status: "released", releasedReason: reason } },
        { session, returnDocument: "after" }
      );
      if (!reservation) {
        return TokenReservation.findOne({ jobId }).session(session).lean();
      }
      const [entry] = await TokenLedger.create(
        [
          {
            workspaceId: existing.workspaceId,
            deltaSeconds: existing.seconds,
            kind,
            reason,
            jobId,
            idempotencyKey: `${kind}:${jobId}`,
          },
        ],
        { session }
      );
      reservation.releaseEntryId = entry._id;
      await reservation.save({ session });
      return reservation.toObject();
    });
  } catch (error) {
    if (error?.code === 11000) {
      return TokenReservation.findOne({ jobId }).lean();
    }
    throw error;
  }
}
