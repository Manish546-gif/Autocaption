import { bundle } from "@remotion/bundler";
import { requiresMask } from "../../../packages/composition/library";
import {
  renderMedia,
  selectComposition,
  makeCancelSignal,
} from "@remotion/renderer";
import { mkdtemp, rm } from "node:fs/promises";
import { createReadStream, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve, join } from "node:path";
import { randomUUID } from "node:crypto";
import express from "express";
import { once } from "node:events";
import { claim, finish } from "../../../packages/services/billing";
import { snapshot } from "../../../packages/services/snapshot";
import { db, ensure, Problem, Render } from "../../../packages/db";
import { dimensions } from "../../../packages/composition/output";
import {
  bounded,
  download,
  save,
  remove,
} from "../../../packages/infrastructure/storage";
let bundled: Promise<string> | undefined;
function build() {
  if (process.env.RENDER_BUNDLE) return Promise.resolve(process.env.RENDER_BUNDLE);
  return (bundled ??= bundle({
    entryPoint: resolve("packages/composition/entry.tsx"),
    enableCaching: false,
    publicDir: null,
  }).catch((err) => {
    bundled = undefined;
    throw err;
  }));
}
export async function movie(
  file: string,
  out: string,
  doc: Awaited<ReturnType<typeof snapshot>>,
  duration: number,
  spec: import("../../../packages/composition/output").Settings,
  progress: (p: number) => void,
  signal: ReturnType<typeof makeCancelSignal>["cancelSignal"],
  mask?: {
    headroom?: number[];
    file: string;
    width: number;
    height: number;
    offsets: number[];
  },
) {
  const app = express();
  const route = "/" + randomUUID() + ".mp4";
  for (const cue of doc.mediaCues ?? []) {
    const file = cue.file;
    if (!/^(bg|motion|tile)-[a-z0-9-]+\.(mp4|jpg|webp)$/.test(file))
      throw Error("Invalid library media");
    const asset = resolve(".local/studio-library", file);
    if (!existsSync(asset)) throw Error("Missing local media: " + cue.label);
    app.get(route + "/library/" + file, (_, res) => {
      res
        .set("Access-Control-Allow-Origin", "*")
        .sendFile(asset, { dotfiles: "allow" });
    });
  }
  app.get(route, (_, res) => {
    res
      .set("Access-Control-Allow-Origin", "*")
      .sendFile(file, { dotfiles: "allow" });
  });
  if (mask)
    app.get(route + "/mask/:index", (req, res) => {
      const i = Number(req.params.index),
        a = mask.offsets;
      if (!Number.isInteger(i) || i < 0 || i >= a.length - 1) {
        res.sendStatus(404);
        return;
      }
      res
        .set({
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "private, max-age=900",
        })
        .type("png");
      createReadStream(mask.file, { start: a[i], end: a[i + 1] - 1 })
        .on("error", () => res.destroy())
        .pipe(res);
    });
  const server = app.listen(0, "127.0.0.1");
  try {
    await once(server, "listening");
    const addr = server.address() as import("node:net").AddressInfo;
    const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
    const browserExecutable =
      process.env.RENDER_BROWSER || (existsSync(chrome) ? chrome : undefined);
    const inputProps = {
      src: "http://127.0.0.1:" + addr.port + route,
      libraryUrl: "http://127.0.0.1:" + addr.port + route + "/library/",
      ...(mask
        ? {
            mask: {
              url: "http://127.0.0.1:" + addr.port + route + "/mask/",
              headroom: mask.headroom,
              width: mask.width,
              height: mask.height,
              count: mask.offsets.length - 1,
            },
          }
        : {}),
      document: doc,
      ...dimensions(spec.ratio),
      frames: Math.ceil(Math.round(duration * 1000) * 0.03),
    };
    const options = { serveUrl: await build(), browserExecutable, inputProps };
    const composition = await selectComposition({
      ...options,
      id: "CaptionMovie",
    });
    await renderMedia({
      ...options,
      composition,
      codec: "h264",
      // Avoid ambiguous full-range playback on browsers that assume limited range.
      colorSpace: "bt709",
      audioCodec: "aac",
      scale: spec.size / 1080,
      frameRange: [spec.start, spec.end - 1],
      outputLocation: out,
      concurrency: process.env.REVIEW_LOW_MEMORY ? 1 : 2,
      offthreadVideoThreads: process.env.REVIEW_LOW_MEMORY ? 1 : 2,
      offthreadVideoCacheSizeInBytes: (process.env.REVIEW_LOW_MEMORY ? 32 : 256) * 1024 * 1024,
      cancelSignal: signal,
      onProgress: ({ progress: p }) => progress(5 + Math.floor(90 * p)),
      licenseKey: process.env.REMOTION_LICENSE_KEY || null,
    });
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
export async function processRender(id: string) {
  const j = await claim(id, "render");
  if (!j) return;
  const filter = { _id: id, attempt: j.attempt, state: "running" as const };
  const { cancel, cancelSignal } = makeCancelSignal();
  const key =
    "private/" + j.owner + "/" + j.project + "/renders/" + id + "/" + j.attempt;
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
    () => update(progress >= 96 ? "Saving MP4" : "Rendering").catch(() => {}),
    1500,
  );
  const deadline = setTimeout(cancel, 2 * 3600000);
  try {
    await update("Preparing video");
    folder = await mkdtemp(join(tmpdir(), "caption-"));
    const file = join(folder, "source"),
      out = join(folder, "export.mp4");
    const p = await db.projects.findOne({
      _id: j.project,
      owner: j.owner,
      state: "ready",
      hash: j.sourceHash,
    });
    ensure(p?.source && p.duration && j.output, 422, "Source unavailable");
    const doc = await snapshot(j.project, j.owner, j.output, j.baseTemplate);
    await bounded(await download(p.source), file, p.size);
    let mask;
    if (requiresMask(doc)) {
      const m = await db.jobs.findOne({
        _id: j.maskJob,
        kind: "segment",
        owner: j.owner,
        sourceHash: j.sourceHash,
        state: "succeeded",
      });
      ensure(m?.asset && m.matte, 422, "Person mask unavailable");
      mask = { file: join(folder, "mask"), ...m.matte };
      await bounded(await download(m.asset), mask.file, mask.offsets.at(-1)!);
    }
    await movie(
      file,
      out,
      doc,
      p.duration,
      j.output,
      (n) => (progress = n),
      cancelSignal,
      mask,
    );
    progress = 97;
    await update("Saving MP4");
    uploaded = true;
    await save(key, out, "video/mp4");
    committed = await finish(j, {
      publish: async (session) => {
        await Render.create(
          [
            {
              _id: id,
              project: j.project,
              owner: j.owner,
              asset: key,
              sourceHash: j.sourceHash,
              ...j.output,
            },
          ],
          { session },
        );
        await db.jobs.updateOne(
          filter,
          { $set: { asset: key, progress: 100, stage: "Ready" } },
          { session },
        );
      },
    });
  } catch (e) {
    console.error(
      "Render failed",
      id,
      e instanceof Error ? e.message.slice(0, 400) : "Unknown",
    );
    await finish(j, {
      error:
        e instanceof Problem
          ? e.message
          : "Could not render this video. Retry or use a shorter range.",
      retry: !(e instanceof Problem),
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
      await remove(key).catch(() => {});
  }
}
let busy = false;
export async function dispatchRender(schedule = processRender) {
  if (busy) return;
  busy = true;
  try {
    const j = await db.jobs.findOne(
      {
        kind: "render",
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
