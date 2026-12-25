import { expect, test } from "vitest";
import { templates, documentSchema } from "../packages/templates";
import { autoHeadroom } from "../packages/composition/Scene";
import { applyDepthPreset } from "../packages/composition/depth";
import { stabilize } from "../apps/workers/src/matte";
import { randomUUID } from "node:crypto";
test("split titles preserve explicit layers and survive project saves", () => {
  const words = ["Look", "at", "this", "mountain"].map((text, i) => ({
    id: randomUUID(),
    text,
    startMs: i * 400,
    endMs: i * 400 + 380,
  }));
  const split = templates.filter((t) => t.mode === "split");
  expect(split.length).toBeGreaterThanOrEqual(8);
  for (const template of split) {
    const doc = applyDepthPreset({
      template,
      words,
      depth: true,
      followHead: true,
      depthCaptionY: 71,
    });
    expect(
      documentSchema
        .parse(doc)
        .words.some((w) => w.mixStyle?.layer === "behind"),
    ).toBe(true);
    expect(words.every((w) => !("styleOverride" in w))).toBe(true);
  }
});
test("auto placement responds to tight crops and close-ups", () => {
  const mask = {
    width: 720,
    height: 1280,
    url: "",
    count: 1,
    headroom: [220, 240, -1],
  };
  expect(autoHeadroom(mask, 0, 720, 1280)).toBe(23);
  expect(autoHeadroom(mask, 3, 720, 1280)).toBe(24);
  expect(autoHeadroom(mask, 12, 720, 1280)).toBe(-1);
  expect(autoHeadroom(mask, 0, 1280, 720)).toBe(-1);
  expect(
    autoHeadroom({ ...mask, headroom: undefined }, 0, 720, 1280),
  ).toBeUndefined();
});
test("MODNet dampens flicker without leaving silhouettes across cuts", () => {
  expect(stabilize(0.5, 0.55, 2)).toBeLessThan(0.55);
  expect(stabilize(0.8, 0.1, 3)).toBe(0.1);
  expect(stabilize(0.8, 1, 3)).toBe(1);
  expect(stabilize(0.2, 0.25, 0)).toBe(0.25);
});
import { effectNames, videoStyle } from "../packages/composition/videoEffects";
import { estateSlots } from "../packages/composition/depth";
test("all video treatments are bounded to the saved cue", () => {
  const words = [{ id: randomUUID(), text: "Sample", startMs: 0, endMs: 1000 }];
  expect(new Set(effectNames).size).toBe(25);
  for (const name of effectNames) {
    const videoCues = [{ name, startMs: 100, endMs: 500, strength: 80 }];
    expect(
      documentSchema.safeParse({ template: templates[0], words, videoCues })
        .success,
    ).toBe(true);
    const neutral = videoStyle([], 0);
    expect(videoStyle(videoCues, 0)).toEqual(neutral);
    expect(videoStyle(videoCues, 215)).not.toEqual(neutral);
    expect(videoStyle(videoCues, 500)).toEqual(neutral);
  }
});
test("estate layout emphasizes the property and avoids isolated connectors", () => {
  const parse = (s: string) =>
    s.split(" ").map((text, i) => ({
      text,
      id: randomUUID(),
      startMs: i * 300,
      endMs: (i + 1) * 300,
    }));
  expect(estateSlots(parse("you can add Real estate Captions"))).toEqual([
    3, 5,
  ]);
  expect(estateSlots(parse("That's the situation for everyone who"))).toEqual([
    2,
  ]);
});
