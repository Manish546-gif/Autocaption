import { dispatchSegment, processSegment } from "./segment";
import "dotenv/config";
import { dispatchRender, processRender } from "./render";
import { Queue, Worker } from "bullmq";
import { connect } from "../../../packages/db";
import { run, processInspection } from "./worker";
import { dispatchSpeech, processSpeech } from "./speech";
async function main() {
  await connect();
  const url = new URL(process.env.REDIS_URL!);
  const connection = {
    host: url.hostname,
    port: Number(url.port || 6379),
    password: decodeURIComponent(url.password),
    username: decodeURIComponent(url.username) || undefined,
    ...(url.protocol === "rediss:" ? { tls: {} } : {}),
  };
  const segments = new Queue("segment", { connection });
  const segmenter = new Worker(
    "segment",
    (job) => processSegment(job.data.id),
    {
      connection,
      concurrency: 1,
    },
  );
  segmenter.on("error", () => console.error("Segment worker unavailable"));
  setInterval(
    () =>
      dispatchSegment(async (id) => {
        await segments.add(
          "mask",
          { id },
          { jobId: id, removeOnComplete: true, removeOnFail: true },
        );
      }).catch(() => console.error("Segment dispatch failed")),
    1000,
  );
  const renders = new Queue("render", { connection });
  const renderer = new Worker("render", (job) => processRender(job.data.id), {
    connection,
    concurrency: 1,
  });
  renderer.on("error", () => console.error("Render worker unavailable"));
  setInterval(
    () =>
      dispatchRender(async (id) => {
        await renders.add(
          "mp4",
          { id },
          { jobId: id, removeOnComplete: true, removeOnFail: true },
        );
      }).catch(() => console.error("Render dispatch failed")),
    1000,
  );
  const queue = new Queue("inspection", { connection });
  const worker = new Worker(
    "inspection",
    (job) => processInspection(job.data.id),
    { connection, concurrency: 2 },
  );
  worker.on("error", () => console.error("Worker unavailable"));
  const speech = new Queue("speech", { connection });
  const recognizer = new Worker("speech", (job) => processSpeech(job.data.id), {
    connection,
    concurrency: 1,
  });
  recognizer.on("error", () => console.error("Speech worker unavailable"));
  setInterval(
    () =>
      dispatchSpeech(async (id) => {
        await speech.add(
          "transcribe",
          { id },
          { jobId: id, removeOnComplete: true, removeOnFail: true },
        );
      }).catch(() => console.error("Speech dispatch failed")),
    1000,
  );
  setInterval(
    () =>
      run(async (id) => {
        await queue.add(
          "inspect",
          { id },
          { jobId: id, removeOnComplete: true, removeOnFail: true },
        );
      }).catch(() => console.error("Dispatch failed")),
    1000,
  );
}
main();
