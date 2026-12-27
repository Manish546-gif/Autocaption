import { spawn, execFile } from "node:child_process";
import { promisify } from "node:util";
import { createHash, randomUUID } from "node:crypto";
import { mkdir, open, readFile, rename, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";
import { contour } from "./contour";
import { InferenceSession, Tensor } from "onnxruntime-node";
import { ensure } from "../../../packages/db";
import { personModel, refinePerson, personSupport } from "./person";

const digest =
  "07c308cf0fc7e6e8b2065a12ed7fc07e1de8febb7dc7839d7b7f15dd66584df9";
async function model() {
  const dir = resolve(process.env.MASK_MODEL_DIR || ".local/models");
  const file = resolve(dir, "modnet.onnx");
  const valid = (b: Buffer) =>
    createHash("sha256").update(b).digest("hex") === digest;
  let data = await readFile(file).catch(() => Buffer.alloc(0));
  if (!valid(data)) {
    const r = await fetch(
      "https://huggingface.co/Xenova/modnet/resolve/fa2fa546052fba4c08921230a26cc69a333fca12/onnx/model.onnx",
      { signal: AbortSignal.timeout(90000) },
    );
    if (!r.ok) throw Error("Model unavailable");
    data = Buffer.from(await r.arrayBuffer());
    if (!valid(data)) throw Error("Invalid model");
    await mkdir(dir, { recursive: true });
    const temp = file + randomUUID();
    await writeFile(temp, data);
    await rename(temp, file);
  }
  return InferenceSession.create(data, { intraOpNumThreads: 3 });
}

// Blend small edge fluctuations only. Large motion and cuts use the current frame.
export function stabilize(last: number, current: number, frame: number) {
  if (!frame || current === 0 || current === 1) return current;
  const history = 0.68 * Math.max(0, 1 - Math.abs(last - current) / 0.25);
  return current + (last - current) * history;
}
// Assign each source frame to the first composition timestamp at or after
// its PTS. Rounding to nearest can select a future camera frame.
export const maskTimeFilter = "fps=30:start_time=0:round=up";

export async function computeMask(
  file: string,
  duration: number,
  out: string,
  progress: (n: number) => void,
  remote?: string,
) {
  const args = [
    "-v",
    "error",
    "-protocol_whitelist",
    "file",
    "-format_whitelist",
    "mov,matroska,webm",
    "-max_alloc",
    "134217728",
  ];
  const opts = {
    windowsHide: true,
    env: { SystemRoot: process.env.SystemRoot, PATH: process.env.PATH },
  };
  const { stdout } = await promisify(execFile)(
    process.env.FFPROBE_PATH || require("@ffprobe-installer/ffprobe").path,
    [
      ...args,
      "-select_streams",
      "v:0",
      "-show_entries",
      "stream=width,height:stream_tags=rotate:stream_side_data=rotation",
      "-of",
      "json",
      file,
    ],
    { ...opts, timeout: 30000 },
  );
  const s = JSON.parse(stdout).streams[0];
  let { width, height }: { width: number; height: number } = s;
  if (
    Math.abs(
      s.side_data_list?.find((d: any) => d.rotation != null)?.rotation ??
        s.tags?.rotate ??
        0,
    ) %
      180 ===
    90
  )
    [width, height] = [height, width];
  const dim = (n: number) =>
    32 *
    Math.max(2, Math.round((n * (remote ? 24 : 23)) / Math.max(width, height)));
  const w = dim(width),
    h = dim(height),
    pixels = w * h,
    total = Math.ceil(Math.round(duration * 1000) * 0.03);
  const session = remote ? undefined : await model();
  const guard = session
    ? await personModel().catch(() => {
        console.warn("Person refinement unavailable. Using MODNet alone.");
        return undefined;
      })
    : undefined;
  const handle = await open(out, "w");
  const proc = spawn(
    process.env.FFMPEG_PATH || require("@ffmpeg-installer/ffmpeg").path,
    [
      "-nostdin",
      ...args,
      "-threads",
      "2",
      ...(remote ? ["-c:v", "libvpx-vp9"] : []),
      "-i",
      remote ?? file,
      "-an",
      "-vf",
      (remote ? "alphaextract," : "") +
        maskTimeFilter +
        ",scale=" +
        w +
        ":" +
        h,
      "-frames:v",
      String(total),
      "-pix_fmt",
      remote ? "gray" : "rgb24",
      "-f",
      "rawvideo",
      "pipe:1",
    ],
    { ...opts, timeout: 7200000 },
  );
  proc.stderr.resume();
  const status = new Promise<boolean>((done) => {
    proc.on("error", () => done(false));
    proc.on("close", (code) => done(code === 0));
  });
  const offsets = [0],
    rgb = Buffer.alloc((remote ? 1 : 3) * pixels),
    input = new Float32Array(rgb.length),
    sheet = Buffer.alloc(pixels * 30 * 4, 255);
  // One compact placement sample per 200 ms. Negative means there is no headroom.
  const headroom: number[] = [];
  const previous = remote ? undefined : new Float32Array(pixels);
  let frame = 0,
    filled = 0,
    found = false;
  async function append() {
    let alpha: Float32Array | undefined;
    if (session) {
      for (let i = 0; i < pixels; i++) {
        const j = i + w - 1 - 2 * (i % w);
        input[j] = rgb[3 * i] / 127.5 - 1;
        input[j + pixels] = rgb[3 * i + 1] / 127.5 - 1;
        input[j + 2 * pixels] = rgb[3 * i + 2] / 127.5 - 1;
      }
      const result = await session.run({
        input: new Tensor("float32", input, [1, 3, h, w]),
      });
      alpha = result.output.data as Float32Array;
      for (let y = 0; y < h; y++) alpha.subarray(y * w, (y + 1) * w).reverse();
      if (guard)
        refinePerson(alpha, await personSupport(guard, rgb, w, h), w, h, rgb);
    }
    const base = (frame % 6) * w + Math.floor((frame % 30) / 6) * 6 * pixels;
    // Keep the history in model space. Color evidence is valid only for this
    // frame, and must never trail a hand moving against the background.
    if (alpha && previous) {
      for (let i = 0; i < pixels; i++) {
        const value = stabilize(
          previous[i],
          Math.max(0, Math.min(1, (alpha[i] - 0.035) / 0.93)),
          frame,
        );
        previous[i] = value;
        alpha[i] = Math.round(value * 255) / 255;
      }
      contour(alpha, rgb, w, h);
    }
    let area = 0,
      top = -1,
      row = 0;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const a = alpha ? alpha[y * w + x] : rgb[y * w + x] / 255;
        if (frame % 6 === 0 && top < 0) {
          if (!x) row = 0;
          if (a > 0.65 && ++row >= w * 0.065) top = y;
        }
        area += a;
        sheet[4 * (base + y * w * 6 + x) + 3] = Math.round(255 * (1 - a));
      }
    if (frame % 6 === 0)
      headroom.push(
        top < 0 || area > pixels * 0.78 ? -1 : Math.round((1000 * top) / h),
      );
    found ||= area > pixels * 0.01 && (!remote || area < pixels * 0.995);
    frame++;
    if (frame % 30 === 0 || frame === total) {
      const b = await sharp(sheet, {
        raw: { width: w * 6, height: h * 5, channels: 4 },
      })
        .png({ compressionLevel: 3 })
        .toBuffer();
      await handle.writeFile(b);
      offsets.push(offsets[offsets.length - 1] + b.length);
    }
    progress(Math.floor((frame / total) * 94) + 3);
  }
  try {
    for await (const chunk of proc.stdout) {
      let pos = 0;
      while (pos < chunk.length) {
        const n = chunk.copy(rgb, filled, pos, pos + rgb.length - filled);
        pos += n;
        filled += n;
        if (filled === rgb.length) {
          await append();
          filled = 0;
        }
      }
    }
    ensure(
      (await status) && frame > 0 && frame >= total - 2,
      422,
      "Could not decode the entire video.",
    );
    while (frame < total) await append();
    ensure(
      found,
      422,
      "No person detected. Try footage with a clearer subject.",
    );
    return {
      width,
      height,
      offsets,
      headroom,
      sampling: "presentation" as const,
    };
  } finally {
    proc.kill();
    await handle.close();
    await session?.release();
    await guard?.release();
  }
}
