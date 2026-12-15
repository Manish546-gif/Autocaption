import { redisConnectionOptions, queueName } from "@subscript/shared/backend/queue";
import { config } from "./config.js";

let queuePromise = null;

export function getRedisOptions() {
  return redisConnectionOptions(config);
}

export async function getQueue() {
  if (!queuePromise) {
    queuePromise = (async () => {
      const { Queue } = await import("bullmq");
      return new Queue(queueName(), { connection: getRedisOptions() });
    })();
  }
  return queuePromise;
}

export async function enqueueBullJob(job) {
  if (config.queueDriver !== "bullmq") return null;
  const queue = await getQueue();
  await queue.add(job.type, { jobId: job._id }, { jobId: job._id, removeOnComplete: 200, removeOnFail: 1000 });
  return true;
}
