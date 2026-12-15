import { connectDatabase, disconnectDatabase } from "@subscript/shared/db";
import { JOB_TYPES } from "@subscript/shared/constants";
import { config } from "./config.js";
import { claimJobById, claimNextJob, startHeartbeat } from "./lib/jobs.js";
import { runTranscribeJob } from "./jobs/transcribe.js";
import { runExportJob } from "./jobs/export.js";
import { runCleanupJob } from "./jobs/cleanup.js";
import { warmBundle } from "./renderer/render.js";

let running = true;
let activeJob = null;

function wait(ms) {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    timer.unref?.();
  });
}

async function processJob(job) {
  activeJob = job._id;
  const stopHeartbeat = startHeartbeat(job._id);
  const startedAt = Date.now();
  try {
    switch (job.type) {
      case JOB_TYPES.TRANSCRIBE:
        return await runTranscribeJob(job);
      case JOB_TYPES.EXPORT:
        return await runExportJob(job);
      case JOB_TYPES.CLEANUP:
        return await runCleanupJob(job);
      default:
        throw Object.assign(new Error(`Unknown job type ${job.type}`), { code: "JOB_TYPE_UNKNOWN" });
    }
  } catch (error) {
    console.error(`[worker] unhandled job error ${job._id}: ${error.message}`);
    return { ok: false, error: error.message };
  } finally {
    stopHeartbeat();
    activeJob = null;
    console.log(`[worker] ${job.type} ${job._id} finished in ${Math.round((Date.now() - startedAt) / 1000)}s`);
  }
}

async function pollLoop() {
  console.log(`[worker] polling every ${config.workerPollMs}ms`);
  while (running) {
    let job;
    try {
      job = await claimNextJob();
    } catch (error) {
      console.error("[worker] claim failed", error.message);
      await wait(Math.max(3000, config.workerPollMs));
      continue;
    }
    if (!job) {
      await wait(config.workerPollMs);
      continue;
    }
    await processJob(job);
  }
}

async function startBullWorker() {
  const { Worker } = await import("bullmq");
  const { redisConnectionOptions, queueName } = await import("@subscript/shared/backend/queue");
  const worker = new Worker(
    queueName(),
    async (bullJob) => {
      const job = await claimJobById(bullJob.data.jobId);
      if (!job) return { skipped: true };
      return processJob(job);
    },
    { connection: redisConnectionOptions(config), concurrency: 1 }
  );
  worker.on("failed", (bullJob, error) => {
    console.error(`[worker] bull job failed ${bullJob?.id}: ${error.message}`);
  });
  worker.on("error", (error) => console.error("[worker] bull connection error", error.message));
  console.log("[worker] BullMQ worker started");
  return worker;
}

async function main() {
  await connectDatabase({ uri: config.mongoUri, dbName: config.mongoDb, retrySeconds: 30 });
  console.log(`[worker] connected db=${config.mongoDb} queue=${config.queueDriver} stt=${config.sttProvider} storage=${config.storageProvider}`);

  if (config.queueDriver === "bullmq") {
    await startBullWorker();
  } else if (config.queueDriver === "local") {
    pollLoop().catch((error) => {
      console.error("[worker] poll loop crashed", error);
      process.exitCode = 1;
    });
  } else {
    throw new Error(`Unsupported QUEUE_DRIVER: ${config.queueDriver}`);
  }

  warmBundle().catch((error) => console.warn("[worker] renderer bundle warm-up failed", error.message));
}

async function shutdown(signal) {
  if (!running) return;
  console.log(`[worker] ${signal} received${activeJob ? `, waiting for ${activeJob}` : ""}`);
  running = false;
  const startedAt = Date.now();
  while (activeJob && Date.now() - startedAt < 120000) {
    await wait(500);
  }
  await disconnectDatabase().catch(() => null);
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

// A rejected promise that nobody handled must not stop the worker: the job
// that caused it has already been marked failed. Log it and keep polling.
process.on("unhandledRejection", (reason) => {
  console.error(`[worker] unhandled rejection: ${reason?.message || String(reason)}`);
  if (reason?.stack) console.error(reason.stack);
});

main().catch((error) => {
  console.error("[worker] failed to start", error);
  process.exit(1);
});
