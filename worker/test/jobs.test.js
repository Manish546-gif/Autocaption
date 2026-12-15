import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import {
  Job,
  TokenLedger,
  TokenReservation,
  Workspace,
} from "@subscript/shared/models";
import { disconnectDatabase, startMemoryDatabase } from "@subscript/shared/db";
import { JOB_STATUS, JOB_TYPES, TOKEN_KINDS } from "@subscript/shared/constants";
import { claimJobById, claimNextJob, failJob } from "../src/lib/jobs.js";
import { chargeReservation, releaseReservation } from "../src/lib/ledger.js";

let database;

async function seedWorkspace() {
  return Workspace.create({ ownerId: `user_${Math.random().toString(36).slice(2)}`, name: "Worker test" });
}

async function seedReservation(workspaceId, jobId, seconds) {
  await TokenLedger.create({
    workspaceId,
    deltaSeconds: -seconds,
    kind: TOKEN_KINDS.RESERVE,
    reason: "Reserved for test",
    jobId,
    idempotencyKey: `reserve:${jobId}`,
  });
  return TokenReservation.create({ jobId, workspaceId, seconds, status: "reserved" });
}

async function balance(workspaceId) {
  const [row] = await TokenLedger.aggregate([
    { $match: { workspaceId } },
    { $group: { _id: null, total: { $sum: "$deltaSeconds" } } },
  ]);
  return row?.total || 0;
}

function makeJob(workspaceId, overrides = {}) {
  return Job.create({
    workspaceId,
    type: JOB_TYPES.TRANSCRIBE,
    status: JOB_STATUS.QUEUED,
    stage: "queued",
    progress: 1,
    attempts: 0,
    maxAttempts: 3,
    payload: {},
    ...overrides,
  });
}

beforeAll(async () => {
  database = await startMemoryDatabase("subscript_worker_test");
});

afterAll(async () => {
  await disconnectDatabase();
  await database.stop();
});

beforeEach(async () => {
  await Promise.all([Job.deleteMany({}), TokenReservation.deleteMany({}), Workspace.deleteMany({})]);
});

describe("job claiming", () => {
  it("claims one queued job exactly once", async () => {
    const workspace = await seedWorkspace();
    const job = await makeJob(workspace._id);

    const first = await claimNextJob();
    expect(first._id).toBe(job._id);
    expect(first.status).toBe(JOB_STATUS.PROCESSING);
    expect(first.attempts).toBe(1);
    expect(first.lockedBy).toBeTruthy();

    const second = await claimNextJob();
    expect(second).toBeNull();
  });

  it("does not claim jobs scheduled in the future", async () => {
    const workspace = await seedWorkspace();
    await makeJob(workspace._id, { runAfter: new Date(Date.now() + 60_000) });
    expect(await claimNextJob()).toBeNull();
  });

  it("reclaims stale processing jobs but leaves fresh locks alone", async () => {
    const workspace = await seedWorkspace();
    const fresh = await makeJob(workspace._id, {
      status: JOB_STATUS.PROCESSING,
      lockedBy: "worker_alive",
      lockedAt: new Date(Date.now() - 60_000),
    });
    const stale = await makeJob(workspace._id, {
      status: JOB_STATUS.PROCESSING,
      lockedBy: "worker_gone",
      lockedAt: new Date(Date.now() - 4 * 60_000),
      attempts: 1,
    });

    const reclaimed = await claimNextJob();

    expect(reclaimed._id).toBe(stale._id);
    expect(reclaimed.status).toBe(JOB_STATUS.PROCESSING);
    expect(reclaimed.attempts).toBe(2);
    expect(reclaimed.lockedBy).not.toBe("worker_gone");
    expect(await Job.findById(fresh._id).select("lockedBy").lean()).toMatchObject({
      lockedBy: "worker_alive",
    });
  });

  it("claims a specific id for BullMQ and ignores unknown ids", async () => {
    const workspace = await seedWorkspace();
    const job = await makeJob(workspace._id);
    expect(await claimJobById("missing")).toBeNull();
    const claimed = await claimJobById(job._id);
    expect(claimed._id).toBe(job._id);
    expect(await claimJobById(job._id)).toBeNull();
  });
});

describe("job failure handling", () => {
  it("requeues a failed attempt with backoff", async () => {
    const workspace = await seedWorkspace();
    const job = await makeJob(workspace._id);
    const claimed = await claimNextJob();
    const result = await failJob(claimed, Object.assign(new Error("ffmpeg died"), { code: "FFMPEG" }));
    expect(result.requeued).toBe(true);
    const stored = await Job.findById(job._id).lean();
    expect(stored.status).toBe(JOB_STATUS.QUEUED);
    expect(stored.error.code).toBe("FFMPEG");
    expect(stored.runAfter.getTime()).toBeGreaterThan(Date.now());
  });

  it("marks the final failure and never resurrects a cancelled job", async () => {
    const workspace = await seedWorkspace();
    const job = await makeJob(workspace._id, { attempts: 2 });
    const claimed = await claimNextJob();
    const result = await failJob(claimed, new Error("last try"));
    expect(result.requeued).toBe(false);
    const stored = await Job.findById(job._id).lean();
    expect(stored.status).toBe(JOB_STATUS.FAILED);

    const cancelled = await makeJob(workspace._id, { status: JOB_STATUS.CANCELLED });
    const outcome = await failJob(cancelled, new Error("should not change"));
    expect(outcome.cancelled).toBe(true);
    expect((await Job.findById(cancelled._id).lean()).status).toBe(JOB_STATUS.CANCELLED);
  });

  it("does not retry failures that the input itself caused", async () => {
    const workspace = await seedWorkspace();
    const job = await makeJob(workspace._id);
    const claimed = await claimNextJob();
    const result = await failJob(
      claimed,
      Object.assign(new Error("No speech was detected in this video"), { code: "STT_EMPTY" })
    );
    expect(result.requeued).toBe(false);
    const stored = await Job.findById(job._id).lean();
    expect(stored.status).toBe(JOB_STATUS.FAILED);
    expect(stored.error.code).toBe("STT_EMPTY");
  });
});

describe("ledger transitions", () => {
  it("charges a reservation without changing the balance", async () => {
    const workspace = await seedWorkspace();
    const job = await makeJob(workspace._id);
    await seedReservation(workspace._id, job._id, 60);
    expect(await balance(workspace._id)).toBe(-60);

    const charged = await chargeReservation(job._id);
    expect(charged.status).toBe("charged");
    expect(await balance(workspace._id)).toBe(-60);

    const again = await chargeReservation(job._id);
    expect(again.status).toBe("charged");
    const entries = await TokenLedger.find({ jobId: job._id, kind: TOKEN_KINDS.CHARGE }).lean();
    expect(entries).toHaveLength(1);
  });

  it("releases reserved minutes on failure exactly once", async () => {
    const workspace = await seedWorkspace();
    const job = await makeJob(workspace._id);
    await seedReservation(workspace._id, job._id, 90);
    expect(await balance(workspace._id)).toBe(-90);

    const released = await releaseReservation(job._id, { reason: "Transcription failed" });
    expect(released.status).toBe("released");
    expect(await balance(workspace._id)).toBe(0);

    await releaseReservation(job._id, { reason: "duplicate worker" });
    expect(await balance(workspace._id)).toBe(0);
    const entries = await TokenLedger.find({ jobId: job._id, kind: TOKEN_KINDS.RELEASE }).lean();
    expect(entries).toHaveLength(1);
  });
});
