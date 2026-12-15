import { config } from "../config.js";
import { enqueueBullJob } from "../queue.js";

/**
 * Local mode uses the Mongo `jobs` collection as the queue; the worker polls.
 * Production adds the same job document id to BullMQ. The DB document remains
 * the source of truth for status and retries.
 */
export async function dispatchJob(job) {
  if (config.queueDriver === "bullmq") {
    await enqueueBullJob(job);
  }
  return job;
}
