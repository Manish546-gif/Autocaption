import { test, expect } from "vitest";
import {
  settings,
  dimensions,
  subtitles,
  ratios,
  sizes,
} from "../packages/composition/output";
import { templates } from "../packages/templates";
import { randomUUID } from "node:crypto";
const transcript = randomUUID();
test("only six fixed export canvases and no arbitrary source URLs", () => {
  expect(
    sizes.flatMap((n) => ratios.map((r) => Object.values(dimensions(r, n)))),
  ).toEqual([
    [720, 1280],
    [720, 720],
    [1280, 720],
    [1080, 1920],
    [1080, 1080],
    [1920, 1080],
  ]);
  const spec = settings.parse({
    ratio: "9:16",
    size: 720,
    start: 0,
    end: 30,
    transcript,
    version: 0,
  });
  for (const extra of [
    { size: 4000 },
    { ratio: "custom" },
    { src: "url" },
    { start: -1 },
    { end: 0.5 },
  ])
    expect(settings.safeParse({ ...spec, ...extra }).success).toBe(false);
});
test("subtitles clip and rebase a selected section, preserve gaps, escape tags and prevent injected lines", () => {
  const doc = {
    template: templates[1],
    words: ["skip", "<test>\n\n&", "end", "skip"].map((text, i) => ({
      id: randomUUID(),
      text,
      startMs: i * 1000,
      endMs: i * 1000 + 800,
    })),
  };
  const srt = subtitles(doc, 4000, "srt", 1200, 2350);
  expect(srt).toBe(
    "1\n00:00:00,000 --> 00:00:00,600\n&lt;test&gt; &amp;\n\n2\n00:00:00,800 --> 00:00:01,150\nend\n\n",
  );
  expect(subtitles(doc, 4000, "vtt", 1200, 2350)).toBe(
    "WEBVTT\n\n" + srt.replace(/^\d+\n/gm, "").replaceAll(",", "."),
  );
});
