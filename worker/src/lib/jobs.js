import os from "node:os";
import { Job } from "@subscript/shared/models";
import { JOB_STATUS } from "@subscript/shared/constants";

export const WORKER_ID = `worker_${os.hostname()}_${process.pid}`;
const STALE_LOCK_MS = 3 * 60 * 1000;

function claimFilter() {
  const now = new Date();
  const staleBefore = new Date(now.getTime() - STALE_LOCK_MS);
  return {
    $or: [
      {
        status: JOB_STATUS.QUEUED,
        runAfter: { $lte: now },
        $or: [{ lockedAt: null }, { lockedAt: { $lt: staleBefore } }],
      },
      {
        status: JOB_STATUS.PROCESSING,
        $or: [{ lockedAt: null }, { lockedAt: { $lt: staleBefore } }],
      },
    ],
  };
}

function claimUpdate() {
  const now = new Date();
  return {
    $set: {
      status: JOB_STATUS.PROCESSING,
      stage: "starting",
      lockedBy: WORKER_ID,
      lockedAt: now,
      startedAt: now,
      error: { code: null, message: null, detail: null },
    },
    $inc: { attempts: 1 },
  };
}

/** Atomically claim the next queued job. Stale locks from crashed workers are reclaimed. */
export async function claimNextJob() {
  return Job.findOneAndUpdate(claimFilter(), claimUpdate(), {
    sort: { priority: -1, queuedAt: 1 },
    returnDocument: "after",
  });
}

/** BullMQ delivers a specific job id; claim it if it is still runnable. */
export async function claimJobById(jobId) {
  return Job.findOneAndUpdate({ ...claimFilter(), _id: jobId }, claimUpdate(), {
    returnDocument: "after",
  });
}

export function startHeartbeat(jobId) {
  const timer = setInterval(() => {
    Job.updateOne(
      { _id: jobId, status: JOB_STATUS.PROCESSING, lockedBy: WORKER_ID },
      { $set: { lockedAt: new Date() } }
    ).catch((error) => console.error("[worker] heartbeat failed", error.message));
  }, 60 * 1000);
  timer.unref();
  return () => clearInterval(timer);
}

export async function assertNotCancelled(jobId) {
  const current = await Job.findById(jobId).select("status").lean();
  if (!current) {
    const error = new Error("Job was deleted");
    error.code = "JOB_DELETED";
    throw error;
  }
  if (current.status === JOB_STATUS.CANCELLED) {
    const error = new Error("Job cancelled");
    error.code = "JOB_CANCELLED";
    throw error;
  }
}

export async function setJobStage(jobId, stage, progress) {
  await Job.updateOne(
    { _id: jobId, status: JOB_STATUS.PROCESSING },
    { $set: { stage, progress: Math.max(0, Math.min(100, Math.round(progress))) } }
  );
}

export async function completeJob(jobId, { stage = "ready", progress = 100 } = {}) {
  await Job.updateOne(
    { _id: jobId },
    {
      $set: {
        status: JOB_STATUS.READY,
        stage,
        progress,
        completedAt: new Date(),
        lockedBy: null,
        lockedAt: null,
        error: { code: null, message: null, detail: null },
      },
    }
  );
}

/**
 * Failures that will never succeed on a retry: the input itself is the
 * problem, so re-running the job only burns time and STT provider calls.
 */
const TERMINAL_CODES = new Set([
  "JOB_CANCELLED",
  "PROJECT_NOT_FOUND",
  "VIDEO_MISSING",
  "VIDEO_UNREADABLE",
  "VIDEO_NO_AUDIO",
  "STT_EMPTY",
  "CAPTIONS_EMPTY",
]);

export async function failJob(job, error, { runAfterMs = 0, finalStatus = JOB_STATUS.FAILED } = {}) {
  const current = await Job.findById(job._id).lean();
  if (!current) return { requeued: false };
  if (current.status === JOB_STATUS.CANCELLED) {
    return { requeued: false, cancelled: true };
  }

  const code = error.code || "JOB_FAILED";
  const message = String(error.message || "Job failed").slice(0, 500);
  const attempts = Number(current.attempts || job.attempts || 1);
  const maxAttempts = Number(current.maxAttempts || 3);
  const retryable =
    !TERMINAL_CODES.has(code) && attempts < maxAttempts && finalStatus === JOB_STATUS.FAILED;

  if (retryable) {
    const delay = runAfterMs || Math.min(5 * 60 * 1000, 15 * 1000 * 2 ** (attempts - 1));
    await Job.updateOne(
      { _id: job._id, status: JOB_STATUS.PROCESSING },
      {
        $set: {
          status: JOB_STATUS.QUEUED,
          stage: "retrying",
          progress: 0,
          runAfter: new Date(Date.now() + delay),
          lockedBy: null,
          lockedAt: null,
          error: { code, message, detail: null },
        },
      }
    );
    return { requeued: true, attempts, maxAttempts, delay };
  }

  await Job.updateOne(
    { _id: job._id },
    {
      $set: {
        status: finalStatus,
        stage: "failed",
        error: { code, message, detail: null },
        completedAt: new Date(),
        lockedBy: null,
        lockedAt: null,
      },
    }
  );
  return { requeued: false, attempts, maxAttempts, code, message };
}
