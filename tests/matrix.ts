import { resolve } from "node:path";
import { movie } from "../apps/workers/src/render";
import { templates } from "../packages/templates";
import { makeCancelSignal } from "@remotion/renderer";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { dimensions, ratios, sizes } from "../packages/composition/output";
async function main() {
  let i = 0;
  for (const size of sizes)
    for (const ratio of ratios) {
      const source = i % 2 ? "real" : "whitestair";
      const words = JSON.parse(
        readFileSync(".local/" + source + ".json", "utf8"),
      ).words;
      const out = resolve(
        ".local/export-" + size + "-" + ratio.replace(":", "x") + ".mp4",
      );
      const start = 30,
        end = 90;
      await movie(
        resolve(".local/" + source + ".mp4"),
        out,
        { words, template: templates[i++ % 5] },
        source === "real" ? 18 : 12,
        { transcript: "", version: 0, start, end, ratio, size },
        () => {},
        makeCancelSignal().cancelSignal,
      );
      const { streams } = JSON.parse(
        execFileSync(
          require("@ffprobe-installer/ffprobe").path,
          [
            "-v",
            "error",
            "-show_entries",
            "stream=width,height,codec_name,nb_frames,duration",
            "-of",
            "json",
            out,
          ],
          { encoding: "utf8", windowsHide: true },
        ),
      );
      const { width, height } = dimensions(ratio, size);
      assert.ok(
        streams.some(
          (s: any) =>
            s.codec_name === "h264" &&
            s.width === width &&
            s.height === height &&
            Number(s.nb_frames) === end - start,
        ),
      );
      assert.ok(
        streams.some(
          (s: any) =>
            s.codec_name === "aac" && Math.abs(Number(s.duration) - 2) < 0.1,
        ),
      );
      console.log(source, width, height, "passed");
    }
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
