import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { stat } from "node:fs/promises";
import { maskTimeFilter } from "./matte";

// Materialize exactly one camera image for each alpha tile. The browser
// no longer has to guess which of two 60 fps samples to present at 30 fps.
export async function depthPreview(
  file: string,
  out: string,
  duration: number,
  signal?: AbortSignal,
) {
  const frames = Math.ceil(Math.round(duration * 1000) * 0.03);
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
      "-map",
      "0:a:0?",
      "-map_metadata",
      "-1",
      "-map_chapters",
      "-1",
      "-vf",
      maskTimeFilter +
        ",scale='min(1280,iw)':'min(1280,ih)':force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2,tpad=stop_mode=clone:stop_duration=0.1",
      "-t",
      String(frames / 30),
      "-c:v",
      "libx264",
      "-threads",
      "2",
      "-preset",
      "veryfast",
      "-crf",
      "15",
      "-pix_fmt",
      "yuv420p",
      "-g",
      "15",
      "-bf",
      "0",
      "-video_track_timescale",
      "90000",
      "-c:a",
      "aac",
      "-b:a",
      "128k",
      "-af",
      "aresample=async=1:first_pts=0",
      "-movflags",
      "+faststart",
      "-y",
      out,
    ],
    {
      windowsHide: true,
      signal,
      timeout: 1800000,
      env: { SystemRoot: process.env.SystemRoot, PATH: process.env.PATH },
    },
  );
  return (await stat(out)).size;
}
