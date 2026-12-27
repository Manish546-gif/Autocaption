import { depthPreview } from "./depthPreview";
import { veed } from "./veed";
import { computeMask } from "./matte";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { claim, finish } from "../../../packages/services/billing";
import { db, ensure, Problem } from "../../../packages/db";
import {
  bounded,
  download,
  save,
  remove,
} from "../../../packages/infrastructure/storage";
export async function processSegment(id: string, transport = fetch) {
  const j = await claim(id, "segment");
  if (!j) return;
  const filter = { _id: id, attempt: j.attempt, state: "running" as const };
  const hosted = j.maskProvider === "veed",
    controller = new AbortController();
  let stage = hosted ? "Preparing VEED" : "Separating speaker";
  let cancelled = false;
  const cancel = () => {
    controller.abort();
    cancelled = true;
  };
  const key =
    "private/" + j.owner + "/" + j.project + "/masks/" + id + "/" + j.attempt;
  let folder = "",
    progress = 1,
    committed = false,
    uploaded = false;
  async function update(stage: string) {
    const result = await db.jobs.updateOne(filter, {
      $set: { stage, progress, lease: new Date(Date.now() + 180000) },
    });
    if (!result.matchedCount) cancel();
  }
  const heartbeat = setInterval(
    () => update(progress >= 96 ? "Saving mask" : stage).catch(() => {}),
    1500,
  );
  const deadline = setTimeout(cancel, 2 * 3600000);
  try {
    await update("Preparing video");
    folder = await mkdtemp(join(tmpdir(), "caption-"));
    const file = join(folder, "source"),
      out = join(folder, "alpha");
    const p = await db.projects.findOne({
      _id: j.project,
      owner: j.owner,
      state: "ready",
      hash: j.sourceHash,
    });
    ensure(p?.source && p.duration, 422, "Source unavailable");

    await bounded(await download(p.source), file, p.size);
    const remote = hosted
      ? await veed(
          file,
          folder,
          {
            signal: controller.signal,
            requestId: j.externalId,
            stage: (label, n) => {
              stage = label;
              progress = n;
            },
            beforeSubmit: async () => {
              const r = await db.jobs.updateOne(
                { ...filter, submitted: { $ne: true } },
                { $set: { submitted: true } },
              );
              ensure(r.matchedCount, 409, "Stale job");
            },
            remember: async (externalId) => {
              const r = await db.jobs.updateOne(filter, {
                $set: { externalId },
              });
              ensure(r.matchedCount, 409, "Stale job");
            },
          },
          transport,
        )
      : undefined;
    if (hosted) stage = "Building VEED mask";
    const matte = await computeMask(
      file,
      p.duration,
      out,
      (n) => {
        if (cancelled) throw Error("Expired");
        progress = hosted ? 58 + Math.floor(n * 0.4) : n;
      },
      remote,
    );
    const preview = join(folder, "preview.mp4");
    stage = "Synchronizing preview";
    await update(stage);
    const previewBytes = await depthPreview(
      file,
      preview,
      p.duration,
      controller.signal,
    );
    await update("Saving mask");
    uploaded = true;
    await save(key, out, "application/octet-stream");
    await save(key + "-preview", preview, "video/mp4");
    committed = await finish(j, {
      publish: async (session) => {
        await db.jobs.updateOne(
          filter,
          {
            $set: {
              asset: key,
              matte: { ...matte, previewBytes },
              progress: 100,
              stage: "Ready",
            },
          },
          { session },
        );
      },
    });
  } catch (e) {
    console.error(
      "Segment failed",
      id,
      hosted
        ? "VEED unavailable"
        : e instanceof Error
          ? e.message.slice(0, 400)
          : "Unknown",
    );
    await finish(j, {
      error: hosted
        ? "VEED failed. Switching to free MODNet."
        : e instanceof Problem
          ? e.message
          : "Could not generate the person mask.",
      retry: !hosted && !(e instanceof Problem),
    });
  } finally {
    clearInterval(heartbeat);
    clearTimeout(deadline);
    if (folder)
      await rm(folder, { recursive: true, force: true, maxRetries: 3 });
    if (
      uploaded &&
      !committed &&
      !(await db.jobs.findOne({ _id: id, asset: key }))
    )
      await Promise.allSettled([remove(key), remove(key + "-preview")]);
  }
}
let busy = false;
export async function dispatchSegment(schedule = processSegment) {
  if (busy) return;
  busy = true;
  try {
    const j = await db.jobs.findOne(
      {
        kind: "segment",
        $or: [
          { state: "queued" },
          { state: "running", lease: { $lte: new Date() } },
        ],
      },
      { sort: { created: 1 } },
    );
    if (j) await schedule(j._id);
  } finally {
    busy = false;
  }
}
