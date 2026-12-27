import { test, expect } from "vitest";
import { randomUUID } from "node:crypto";
import { documentSchema, templates } from "../packages/templates";
import {
  moonEffects,
  sourceFrame,
  requiresMask,
  whitestairNames,
} from "../packages/composition/library";
import { effectNames, videoStyle } from "../packages/composition/videoEffects";
import {
  storyNames,
  storyAt,
  storyDetails,
} from "../packages/composition/story";
import { safeSlot } from "../packages/composition/safeDepth";
test("The depth fitter honors manual positions and sizes inside the clear region", () => {
  const region = [{ x: 0, y: 0, w: 0.4, h: 1 }];
  expect(safeSlot(region, 0.2, 0.1, 0.55, 0.23, true)).toEqual({
    x: 0.23,
    y: 0.55,
    w: 0.2,
    h: 0.1,
  });
  const fit = safeSlot(region, 0.6, 0.1, 0.55, 0.8, true)!;
  expect(fit.x + fit.w / 2).toBeLessThan(0.4);
  expect(fit.w).toBeGreaterThan(0.35);
});
test("All five story edits keep their copy and timing through save and load", () => {
  for (const name of storyNames) {
    const { frames, lines } = storyDetails[name];
    const cue = {
      name,
      copy: lines,
      startMs: 0,
      endMs: Math.round((frames * 1000) / 30),
      strength: 100,
    };
    const saved = documentSchema.parse({ ...doc, videoCues: [cue] })
      .videoCues![0];
    expect(saved.copy).toEqual(lines);
    expect(storyAt(saved, 1)?.at).toEqual(frames - 1);
    if (name === "Before / After") {
      expect(storyAt(saved, 119 / 240)?.at).toBe(119);
      expect(storyAt(saved, 0.5)?.at).toBe(120);
    }
    expect(
      documentSchema.safeParse({
        ...doc,
        videoCues: [{ ...cue, copy: ["x".repeat(61)] }],
      }).success,
    ).toBe(false);
  }
});
const doc = {
  template: templates[0],
  words: [{ id: randomUUID(), text: "Hello", startMs: 0, endMs: 1000 }],
};
const graphic = {
  file: "bg-whitestair-aurora.mp4",
  frames: 120,
  label: "Aurora",
  startMs: 0,
  endMs: 500,
  size: 72,
  y: 40,
};
test("Only local artwork and background files survive a document round trip", () => {
  const save = (file: string) =>
    documentSchema.safeParse({ ...doc, mediaCues: [{ ...graphic, file }] });
  for (const file of [
    "../source.mp4",
    "motion-../source.mp4",
    "bg-a.mp4?x",
    "caption-x.mp4",
    "https://x.com/x",
    "tile-a.js",
  ])
    expect(save(file).success).toBe(false);
  expect(save(graphic.file).success).toBe(true);
  expect(requiresMask({ ...doc, depth: false, mediaCues: [graphic] })).toBe(
    true,
  );
  expect(
    requiresMask({
      ...doc,
      depth: false,
      mediaCues: [{ ...graphic, file: "motion-slide.mp4" }],
    }),
  ).toBe(false);
});
test("Every named camera effect is registered and subject masks work independently of depth text", () => {
  expect([...moonEffects, ...whitestairNames, ...storyNames].sort()).toEqual(
    [...effectNames].sort(),
  );
  expect(
    requiresMask({
      ...doc,
      depth: false,
      videoCues: [
        {
          name: "Moonshot · Neon Outline",
          strength: 90,
          startMs: 0,
          endMs: 1000,
        },
      ],
    }),
  ).toBe(true);
});
test("Retimed footage samples the same source index for the person and the video even during a range render", () => {
  const at = (name: (typeof moonEffects)[number], frame: number) =>
    sourceFrame(
      videoStyle(
        [{ name, strength: 100, startMs: 1100, endMs: 3000 }],
        (frame * 1000) / 30,
      ).moon,
      frame,
      30,
    );
  expect(at("Moonshot · Freeze", 56)).toBe(33);
  expect(at("Moonshot · Slow Motion", 56)).toBe(37);
  expect(at("Moonshot · Stuck Frame", 56)).toBe(35);
  expect(at("Moonshot · Freeze", 90)).toBe(90);
});
test("Original camera and light beats use the measured intervals at 30 fps", () => {
  const effect = (
    name: (typeof effectNames)[number],
    frame: number,
    total: number,
  ) =>
    videoStyle(
      [
        {
          name,
          reference: true,
          strength: 100,
          startMs: 0,
          endMs: (total * 1000) / 30,
        },
      ],
      (frame * 1000) / 30,
    );
  expect(effect("Moonshot · Crash Zoom", 5, 45).frame.transform).toContain(
    "scale(1)",
  );
  expect(effect("Moonshot · Crash Zoom", 21, 45).frame.transform).toMatch(
    /scale\(1\.(19\d*|20?\d*)\)/,
  );
  expect(effect("Moonshot · Dutch Tilt", 18, 45).frame.transform).toContain(
    "rotate(5deg)",
  );
  expect(effect("Moonshot · Neon Outline", 0, 45).moon[0].a).toBe(0);
  expect(effect("Moonshot · Neon Outline", 18, 45).moon[0].a).toBe(1);
  expect(effect("Moonshot · Body Flash", 9, 38).flash).toBeCloseTo(0.7);
  expect(effect("Moonshot · Body Flash", 16, 38).flash).toBe(0);
  expect(effect("Moonshot · Body Flash", 21, 38).flash).toBeGreaterThan(0.5);
  expect(effect("Person flash", 19, 73).flash).toBeGreaterThan(0.9);
  expect(effect("Person flash", 49, 73).flash).toBeGreaterThan(0.9);
  expect(effect("Invert flash", 6, 78).filter).toBe("invert(1)");
  expect(effect("Invert flash", 17, 78).filter).toBe("invert(0)");
  expect(sourceFrame(effect("Moonshot · Freeze", 20, 38).moon, 20, 30)).toBe(9);
  expect(sourceFrame(effect("Moonshot · Freeze", 32, 38).moon, 32, 30)).toBe(
    32,
  );
});
test("Public reference IDs resolve to the catalog titles even when names differ", async () => {
  const { matchReference } =
    await import("../packages/templates/referenceLinks");
  const item = {
    source: "Moonshot" as const,
    kind: "caption" as const,
    file: "example.mp4",
    frames: 1,
  };
  expect(matchReference({ ...item, label: "Ca Red" })?.name).toBe("Gatekeep");
  expect(matchReference({ ...item, label: "Pastel Lens" })?.name).toBe(
    "Pastel Fisheye",
  );
  expect(
    matchReference({ ...item, label: "Eye Contact Before After" }),
  ).toBeUndefined();
});
