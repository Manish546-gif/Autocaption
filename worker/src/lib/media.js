import fsp from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";

function run(executable, args, { cwd } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(executable, args, { cwd });
    let stdout = "";
    let stderr = "";
    child.stdout?.on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr?.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) {
        reject(new Error(`${path.basename(executable)} exited ${code}: ${stderr.slice(-400)}`));
        return;
      }
      resolve({ stdout, stderr });
    });
  });
}

export async function ffmpegPath() {
  const mod = await import("ffmpeg-static");
  return mod.default || mod;
}

export async function ffprobePath() {
  const mod = await import("ffprobe-static");
  const resolved = mod.default || mod;
  return resolved.path || resolved;
}

export async function probeVideo(filePath) {
  const executable = await ffprobePath();
  const { stdout } = await run(executable, [
    "-v",
    "error",
    "-print_format",
    "json",
    "-show_format",
    "-show_streams",
    filePath,
  ]);
  const parsed = JSON.parse(stdout);
  const videoStream = (parsed.streams || []).find((stream) => stream.codec_type === "video");
  const audioStream = (parsed.streams || []).find((stream) => stream.codec_type === "audio");
  const durationSeconds = Number(parsed.format?.duration || videoStream?.duration || 0);
  return {
    durationMs: Math.round(durationSeconds * 1000),
    width: Number(videoStream?.width || 0),
    height: Number(videoStream?.height || 0),
    codec: videoStream?.codec_name || null,
    hasAudio: Boolean(audioStream),
  };
}

/** Extract one frame as a private JPEG thumbnail, scaled to a sensible width. */
export async function renderThumbnail({ input, output, atMs = 1000, width = 540 }) {
  const executable = await ffmpegPath();
  await fsp.mkdir(path.dirname(output), { recursive: true });
  await run(executable, [
    "-y",
    "-ss",
    (Math.max(0, atMs) / 1000).toFixed(3),
    "-i",
    input,
    "-frames:v",
    "1",
    "-vf",
    `scale=${width}:-2`,
    "-q:v",
    "3",
    output,
  ]);
  return output;
}

/**
 * Extract a compact mono MP3 for speech-to-text. A 5 minute clip lands around
 * 2–3 MB instead of the full video, which keeps uploads to the STT provider
 * fast and avoids exposing private storage with a public URL.
 */
export async function extractAudio({ input, output, sampleRate = 16000, bitrate = "64k" }) {
  const executable = await ffmpegPath();
  await fsp.mkdir(path.dirname(output), { recursive: true });
  await run(executable, [
    "-y",
    "-i",
    input,
    "-map",
    "0:a:0",
    "-vn",
    "-ac",
    "1",
    "-ar",
    String(sampleRate),
    "-c:a",
    "libmp3lame",
    "-b:a",
    bitrate,
    output,
  ]);
  const stat = await fsp.stat(output);
  if (!stat.size) throw new Error("Audio extraction produced an empty file");
  return { path: output, sizeBytes: stat.size };
}

/** Verify the file decodes and report its duration. No length ceiling. */
export async function assertDecodable(filePath) {
  const probe = await probeVideo(filePath);
  if (!probe.durationMs || probe.durationMs < 300) {
    throw new Error("Could not read a video duration");
  }
  return probe;
}
