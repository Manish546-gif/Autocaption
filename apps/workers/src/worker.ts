import { overview } from "./overview";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { db, ensure, Problem, local } from "../../../packages/db";
import { claim, finish } from "../../../packages/services/billing";
import {
  bounded,
  download,
  maxBytes,
  maxSeconds,
  stage,
  save,
  remove,
} from "../../../packages/infrastructure/storage";
const exec = promisify(execFile);
const options = {
  windowsHide: true,
  timeout: 45000,
  maxBuffer: 1024 * 1024,
  env: { SystemRoot: process.env.SystemRoot, PATH: process.env.PATH },
};
async function inspect(source: string, thumb: string, type: string) {
  const common = [
    "-v",
    "error",
    "-protocol_whitelist",
    "file",
    "-format_whitelist",
    "mov,matroska,webm",
    "-max_alloc",
    "134217728",
  ];
  try {
    const { stdout } = await exec(
      process.env.FFPROBE_PATH || require("@ffprobe-installer/ffprobe").path,
      [
        ...common,
        "-show_entries",
        "format=format_name,duration:stream=codec_type,width,height,codec_name",
        "-of",
        "json",
        source,
      ],
      options,
    );
    const { streams, format } = JSON.parse(stdout);
    const video = streams.find(
      (s: { codec_type: string }) => s.codec_type === "video",
    );
    ensure(
      video &&
        video.width > 0 &&
        video.height > 0 &&
        video.width * video.height <= 4096 * 2304,
      422,
      "Use video up to 4K",
    );
    ensure(
      format.format_name
        .split(",")
        .includes(type === "video/webm" ? "webm" : "mov"),
      422,
      "File does not match its extension",
    );
    const duration = Number(format.duration);
    ensure(
      duration > 0 && duration <= maxSeconds(),
      422,
      "Invalid duration or video too long",
    );
    await exec(
      process.env.FFMPEG_PATH || require("@ffmpeg-installer/ffmpeg").path,
      [
        ...common,
        "-nostdin",
        "-threads",
        "2",
        "-i",
        source,
        "-frames:v",
        "1",
        "-vf",
        "scale=480:270:force_original_aspect_ratio=decrease",
        "-q:v",
        "3",
        thumb,
      ],
      options,
    );
    return duration;
  } catch (e) {
    if (e instanceof Problem) throw e;
    if ((e as NodeJS.ErrnoException).code === "ENOENT") throw e;
    throw new Problem(422, "Cannot read this video. Try another file.");
  }
}
export async function processInspection(id: string) {
  if (id.startsWith("overview-")) return overview(id);
  const j = await claim(id, "inspect");
  if (!j) return;
  const folder = await mkdtemp(join(tmpdir(), "studio-"));
  const source = join(folder, "input"),
    thumb = join(folder, "preview.jpg");
  const base = "private/" + j.owner + "/" + j.project + "/" + j.attempt + "/";
  const original = base + "source",
    thumbnail = base + "thumb";
  let committed = false;
  const heartbeat = setInterval(
    () =>
      db.jobs
        .updateOne(
          { _id: id, state: "running", attempt: j.attempt },
          { $set: { lease: new Date(Date.now() + 180000) } },
        )
        .catch(() => {}),
    30000,
  );
  try {
    const p = await db.projects.findOne({
      _id: j.project,
      owner: j.owner,
      state: "checking",
    });
    ensure(p && p.size <= maxBytes(), 422, "Invalid upload");
    await bounded(await download(stage(p._id)), source, p.size);
    if (process.env.VIRUS_SCAN_PATH) {
      const scanArgs = process.env.VIRUS_SCAN_PATH.endsWith("/clamscan")
        ? [
            "--max-filesize=300M",
            "--max-scansize=350M",
            "--alert-exceeds-max=yes",
            source,
          ]
        : [source];
      try {
        // Load one signature archive at a time on memory-limited review hosts.
        const databases = process.env.REVIEW_SPLIT_SCAN === "1"
          ? ["main", "daily", "bytecode"].map((name) => {
              const base = "/var/lib/clamav/" + name;
              return existsSync(base + ".cld") ? base + ".cld" : base + ".cvd";
            })
          : [null];
        for (const database of databases) {
          await exec(process.env.VIRUS_SCAN_PATH,
            database ? ["--database=" + database, ...scanArgs] : scanArgs,
            { ...options, timeout: 90000, killSignal: "SIGKILL" });
        }
      } catch (error) {
        const failure = error as { code?: number; signal?: string };
        console.error("Upload scan failed", failure.code, failure.signal);
        throw new Problem(422, "File did not pass scanning");
      }
    } else ensure(local(), 503, "Upload scanning unavailable");
    const duration = await inspect(source, thumb, p.type);
    const digest = createHash("sha256");
    for await (const chunk of createReadStream(source)) digest.update(chunk);
    const hash = digest.digest("hex");
    await save(original, source, p.type);
    await save(thumbnail, thumb, "image/jpeg");
    committed = await finish(j, {
      publish: async (session) => {
        const r = await db.projects.updateOne(
          { _id: p._id, owner: p.owner, state: "checking" },
          {
            $set: {
              state: "ready",
              hash,
              duration,
              source: original,
              thumbnail,
            },
          },
          { session },
        );
        ensure(r.modifiedCount, 409, "Upload no longer active");
      },
    });
  } catch (e) {
    const invalid = e instanceof Problem;
    await finish(j, {
      error: invalid ? e.message : "Storage error. Upload again.",
      retry: !invalid,
    });
  } finally {
    clearInterval(heartbeat);
    await rm(folder, { recursive: true, force: true });
    const p = await db.projects.findOne({ _id: j.project });
    if (!committed && p?.source !== original)
      await Promise.allSettled([remove(original), remove(thumbnail)]);
    if (p?.state === "ready" || p?.state === "failed")
      await remove(stage(j.project)).catch(() => {});
  }
}
let busy = false;
export async function run(schedule = processInspection) {
  if (busy) return;
  busy = true;
  try {
    const pending = await db.projects
      .find({
        state: "pending",
        created: { $lt: new Date(Date.now() - 3600000) },
      })
      .limit(10)
      .toArray();
    for (const p of pending) {
      const r = await db.projects.updateOne(
        { _id: p._id, state: "pending" },
        { $set: { state: "failed", error: "Upload expired" } },
      );
      if (r.modifiedCount) await remove(stage(p._id)).catch(() => {});
    }
    const job = await db.jobs.findOne(
      {
        kind: { $in: ["inspect", "overview"] },
        $or: [
          { state: "queued" },
          { state: "running", lease: { $lte: new Date() } },
        ],
      },
      { sort: { created: 1 } },
    );
    if (job) await schedule(job._id);
  } finally {
    busy = false;
  }
}
