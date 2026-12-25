import { z } from "zod";
import { cues } from "./timeline";
import type { CaptionDocument } from "../templates";
export const ratios = ["9:16", "1:1", "16:9"] as const;
export const sizes = [720, 1080] as const;
export const revision = z.strictObject({
  transcript: z.uuid(),
  version: z.number().int().nonnegative(),
  start: z.number().int().nonnegative(),
  end: z.number().int().positive(),
});
export const settings = revision.extend({
  ratio: z.enum(ratios),
  size: z.literal(sizes),
});
export type Settings = z.infer<typeof settings>;
export function dimensions(ratio: Settings["ratio"], size: number = 1080) {
  const long = (size * 16) / 9;
  return {
    width: ratio === "16:9" ? long : size,
    height: ratio === "9:16" ? long : size,
  };
}
export function subtitles(
  doc: CaptionDocument,
  duration: number,
  format: "srt" | "vtt",
  from = 0,
  to = duration,
) {
  const vtt = format === "vtt";
  function stamp(ms: number) {
    const iso = new Date(ms).toISOString().slice(11, 23);
    return vtt ? iso : iso.replace(".", ",");
  }
  return (
    (vtt ? "WEBVTT\n\n" : "") +
    cues(doc.words, doc.template)
      .filter((c) => c.start < Math.round(to) && c.end > Math.round(from))
      .map(({ start, end, lines }, i) => {
        const text = lines
          .map((line) =>
            line
              .map((w) =>
                w.text
                  .replace(/\s+/g, " ")
                  .replace(/&/g, "&amp;")
                  .replace(/</g, "&lt;")
                  .replace(/>/g, "&gt;"),
              )
              .join(" "),
          )
          .join("\n");
        return (
          (vtt ? "" : i + 1 + "\n") +
          stamp(Math.max(0, Math.round(start - from))) +
          " --> " +
          stamp(Math.round(Math.min(duration, end, to) - from)) +
          "\n" +
          text +
          "\n\n"
        );
      })
      .join("")
  );
}
