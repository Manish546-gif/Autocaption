import { test, expect } from "vitest";
import { randomUUID } from "node:crypto";
import {
  stylePack,
  wordStyle,
  templates,
  keys,
  type CaptionWord,
} from "../packages/templates";
import {
  wordMotion,
  mergeStyle,
  resolveStyle,
  emphasisIds,
} from "../packages/composition/resolve";
import { entries, loops, exits, looks } from "../packages/composition/effects";
import { cues } from "../packages/composition/timeline";
const word: CaptionWord = {
  id: randomUUID(),
  text: "Example",
  startMs: 500,
  endMs: 1000,
};
test("word overrides win over a selected template and global settings without mutating either", () => {
  const [base, beat] = templates;
  expect(resolveStyle(base, word, "").font.family).toBe(base.font.family);
  const o = mergeStyle(
    {
      templateId: beat.id,
      font: { italic: true },
      colors: { text: "#012345" },
    },
    { font: { size: 144 } },
  );
  const s = resolveStyle(base, { ...word, styleOverride: o }, "");
  expect(s.font).toMatchObject({
    family: beat.font.family,
    size: 144,
    italic: true,
  });
  expect(s.colors.text).toBe("#012345");
  expect(s.colors.highlight).toBe(beat.colors.highlight);
  expect(beat.font.size).not.toBe(144);
});
test("style data validates against registered effects, colors and safe transforms", () => {
  for (const item of [
    { font: { family: "url(x)" } },
    { templateId: "missing" },
    { look: "custom" },
    { animation: { in: "eval" } },
    { colors: { glow: "invalid" } },
    { transform: { scale: 10 } },
  ])
    expect(wordStyle.safeParse(item).success).toBe(false);
  const pack = {
    version: 1,
    name: "My Style",
    styles: [{ look: "neon" }],
    template: templates[0],
  };
  expect(stylePack.parse(pack)).toEqual(pack);
  expect(stylePack.safeParse({ ...pack, script: "x" }).success).toBe(false);
});
test("frame sampling is repeatable for every effect, entry delay and exit stay local", () => {
  for (const [key, items] of Object.entries({
    in: entries,
    out: exits,
    loop: loops,
  })) {
    for (const value of Object.keys(items)) {
      const s = resolveStyle(
        templates[0],
        {
          ...word,
          styleOverride: wordStyle.parse({ animation: { [key]: value } }),
        },
        "",
      );
      for (const ms of [0, 500, 651, 920, 1100]) {
        const m = wordMotion(s, word, ms);
        expect(m).toEqual(wordMotion(s, word, ms));
        expect(m.transform).not.toMatch(/NaN|Infinity/);
      }
    }
  }
  const s = resolveStyle(
    templates[0],
    {
      ...word,
      styleOverride: { animation: { in: "flip", delayMs: 80, out: "fade" } },
    },
    "",
  );
  expect([520, 830, 1100].map((ms) => wordMotion(s, word, ms).opacity)).toEqual(
    [0, 1, 0],
  );
  for (const k of keys(looks))
    expect(looks[k](s, 0.5, "#123456")).toBeDefined();
});
test("stacked captions highlight the middle line and honor explicit emphasis", () => {
  const t = templates.find((v) => v.id === "ember-stack")!;
  const words = [0, 1, 2].map((i) => ({
    ...word,
    id: randomUUID(),
    startMs: i * 500,
    endMs: (i + 1) * 500,
  }));
  expect([...emphasisIds(cues(words, t), t)]).toEqual([words[1].id]);
  words[0].styleOverride = { emphasis: true };
  words[1].styleOverride = { emphasis: false };
  expect([...emphasisIds(cues(words, t), t)]).toEqual([words[0].id]);
});
