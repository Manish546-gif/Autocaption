import { z } from "zod";
import { stat } from "node:fs/promises";
import { shareVideo } from "../../../packages/infrastructure/storage";
import { createWriteStream } from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { join } from "node:path";
import { setTimeout as wait } from "node:timers/promises";
import { pipeline } from "node:stream/promises";
import { Readable, Transform } from "node:stream";
import { maxBytes } from "../../../packages/infrastructure/storage";

const endpoint = "https://api.veed.io/v1/video-background-removal";
const response = z.object({
  data: z.object({
    job_id: z.uuid(),
    status: z.enum(["PROCESSING", "COMPLETED", "FAILED", "CANCELLED"]),
    result: z
      .object({ files: z.array(z.object({ url: z.url() })).length(1) })
      .nullish(),
  }),
});
type Hooks = {
  requestId?: string;
  beforeSubmit: () => Promise<void>;
  remember: (id: string) => Promise<void>;
  stage: (name: string, n: number) => void;
  signal: AbortSignal;
};

export async function veed(
  file: string,
  folder: string,
  hooks: Hooks,
  transport = fetch,
) {
  const credentials = process.env.VEED_API_KEY?.trim();
  if (!credentials) throw Error("Missing VEED credentials");
  const signal = AbortSignal.any([hooks.signal, AbortSignal.timeout(2700000)]);
  async function api(id?: string, video_url?: string) {
    const res = await transport(
      id ? endpoint + "/" + z.uuid().parse(id) : endpoint,
      {
        method: id ? "GET" : "POST",
        redirect: "error",
        signal: AbortSignal.any([signal, AbortSignal.timeout(60000)]),
        headers: {
          Authorization: "Bearer " + credentials,
          "Content-Type": "application/json",
          "X-Veed-Store-IO": "0",
          "X-Veed-Media-Expiration-Seconds": "3600",
        },
        body: id
          ? undefined
          : JSON.stringify({
              video_url,
              output_codec: "vp9",
              subject_is_person: true,
              refine_foreground_edges: true,
            }),
      },
    );
    if (!res.ok) {
      if (id && (res.status === 429 || res.status >= 500)) return null;
      throw Error("VEED request failed");
    }
    const { data } = response.parse(await res.json());
    if (id && id !== data.job_id) throw Error("Wrong VEED job");
    return data;
  }
  let release: (() => Promise<void>) | undefined;
  try {
    let requestId = hooks.requestId;
    if (!requestId) {
      hooks.stage("Preparing silent video", 2);
      const input = join(folder, "silent.mp4");
      await promisify(execFile)(
        process.env.FFMPEG_PATH || require("@ffmpeg-installer/ffmpeg").path,
        [
          "-nostdin",
          "-v",
          "error",
          "-protocol_whitelist",
          "file",
          "-format_whitelist",
          "mov,matroska,webm",
          "-threads",
          "2",
          "-i",
          file,
          "-map",
          "0:v:0",
          "-an",
          "-sn",
          "-dn",
          "-map_metadata",
          "-1",
          "-map_chapters",
          "-1",
          "-vf",
          "fps=30:start_time=0:round=up,scale='min(1280,iw)':'min(1280,ih)':force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2",
          "-c:v",
          "libx264",
          "-threads",
          "2",
          "-preset",
          "veryfast",
          "-crf",
          "16",
          "-pix_fmt",
          "yuv420p",
          "-movflags",
          "+faststart",
          input,
        ],
        {
          windowsHide: true,
          timeout: 600000,
          signal,
          env: { SystemRoot: process.env.SystemRoot, PATH: process.env.PATH },
        },
      );
      hooks.stage("Preparing secure video link", 8);
      if ((await stat(input)).size > maxBytes()) throw Error("Video too large");
      const source = await shareVideo(input);
      release = source.release;
      signal.throwIfAborted();
      await hooks.beforeSubmit();
      const job = await api(undefined, source.url);
      if (!job) throw Error("VEED submission failed");
      requestId = job.job_id;
      await hooks.remember(requestId);
    }
    let url: URL;
    for (let failures = 0; ;) {
      signal.throwIfAborted();
      const job = await api(requestId);
      if (job?.status === "COMPLETED") {
        if (!job.result) throw Error("Missing VEED result");
        url = new URL(job.result.files[0].url);
        break;
      }
      if (!job) {
        if (++failures >= 5) throw Error("VEED unavailable");
      } else {
        failures = 0;
        if (job.status !== "PROCESSING") throw Error("VEED processing failed");
      }
      hooks.stage("VEED · refining edges", 35);
      await wait(3000, undefined, { signal });
    }
    hooks.stage("Reading VEED mask", 55);
    if (
      url.protocol !== "https:" ||
      url.port ||
      url.username ||
      url.password ||
      !["cdn-api.veed.io", "static-assets.veed.io"].includes(url.hostname)
    )
      throw Error("Unexpected result origin");
    const r = await transport(url, { signal, redirect: "error" });
    if (!r.ok || !r.body) throw Error("Missing alpha video");
    const path = join(folder, "foreground.webm");
    let bytes = 0;
    await pipeline(
      Readable.fromWeb(r.body as Parameters<typeof Readable.fromWeb>[0]),
      new Transform({
        transform(chunk, _, done) {
          bytes += chunk.length;
          done(
            bytes > maxBytes() * 2 ? Error("Oversized output") : null,
            chunk,
          );
        },
      }),
      createWriteStream(path, { flags: "wx" }),
      { signal },
    );
    return path;
  } finally {
    await release?.().catch(() =>
      console.warn(
        "Temporary VEED media cleanup failed. Check storage lifecycle rules.",
      ),
    );
  }
}
