import { test, expect } from "vitest";
import { randomUUID } from "node:crypto";
import {
  documentSchema,
  templates,
  type CaptionDocument,
} from "../packages/templates";
import {
  packs,
  initialMix,
  rules,
  mixDocument,
} from "../packages/composition/mix";
import { resolveStyle, effectiveStyle } from "../packages/composition/resolve";
import { cues } from "../packages/composition/timeline";

function fixture(text: string): CaptionDocument {
  return {
    template: templates[0],
    words: text.split(" ").map((text, i) => ({
      text,
      id: randomUUID(),
      startMs: i * 250,
      endMs: (i + 1) * 250,
    })),
  };
}
test("detects names, places, amounts, actions and adjectives without a network call", () => {
  const { words } = fixture(
    "Priya unlocks 3 amazing homes in Mumbai for ₹2.5 crore and 50% off.",
  );
  const hits = rules.analyze(words);
  expect(words.map((w) => hits.get(w.id)?.reason)).toEqual([
    "Name",
    "Action",
    "Number",
    "Description",
    undefined,
    undefined,
    "Place",
    undefined,
    "Price",
    "Price",
    undefined,
    "Number",
    undefined,
  ]);
});
test("all intensities and pack templates survive project serialization and preserve timings", () => {
  const doc = fixture(
    "The fastest way to build a beautiful home in Delhi for $500.",
  );
  expect(templates.length).toBeGreaterThanOrEqual(20);
  expect(packs).toHaveLength(8);
  for (const pack of packs)
    for (const intensity of ["Subtle", "Balanced", "Wild"] as const) {
      const opts = { ...initialMix, pack: pack.id, intensity };
      const result = mixDocument(doc, opts).document;
      expect(documentSchema.parse(JSON.parse(JSON.stringify(result)))).toEqual(
        result,
      );
      expect(result.words.map(({ mixStyle, ...w }) => w)).toEqual(doc.words);
      expect(mixDocument(result, opts).document).toEqual(result);
    }
  expect(
    documentSchema.safeParse({
      ...doc,
      mix: { ...initialMix, pack: "missing" },
    }).success,
  ).toBe(false);
});
test("one sentence renders five distinct word styles and only one automatic rear word per phrase", () => {
  const doc = fixture("In the end we discover a world of new ideas.");
  const { document: d } = mixDocument(doc, {
    ...initialMix,
    intensity: "Wild",
    behind: true,
  });
  const groups = cues(d.words, d.template);
  const styles = new Set();
  for (const g of groups) {
    const words = g.lines.flat();
    expect(
      words.filter((w) => effectiveStyle(w).layer === "behind").length,
    ).toBeLessThanOrEqual(1);
    for (const w of words) {
      const s = resolveStyle(d.template, w, g.focus, g.highlights);
      styles.add(JSON.stringify([s.font, s.look, s.animation]));
    }
  }
  expect(styles.size).toBeGreaterThanOrEqual(5);
  expect(d.words.some((w) => effectiveStyle(w).layer === "behind")).toBe(true);
  const off = mixDocument(d, initialMix).document;
  expect(off.depth).toBe(false);
  expect(off.words.some((w) => effectiveStyle(w).layer === "behind")).toBe(
    false,
  );
});
test("manual emphasis, color, layer, position and overlays take priority across remixes", () => {
  const doc = fixture("Save ₹500 in London today");
  doc.words[1].styleOverride = { emphasis: false };
  doc.words[0].styleOverride = {
    layer: "front",
    colors: { text: "#123456" },
    transform: { x: 42 },
  };
  doc.words[2].emphasis = true;
  doc.overlays = [
    {
      ...doc.words[3],
      id: randomUUID(),
      x: 20,
      y: 30,
      color: "#FF0000",
      size: 64,
      kind: "text",
    },
  ];
  const d = mixDocument(doc, { ...initialMix, behind: true }).document;
  expect(effectiveStyle(d.words[0])).toMatchObject(doc.words[0].styleOverride!);
  expect(effectiveStyle(d.words[1]).emphasis).toBe(false);
  expect(effectiveStyle(d.words[2]).emphasis).toBe(true);
  expect(d.overlays).toEqual(doc.overlays);
  expect(doc.words.every((w) => !w.mixStyle)).toBe(true);
});
test("custom keyword providers rank within each phrase and intensity raises emphasis", () => {
  const doc = fixture("the art of a pitch");
  const provider = {
    analyze: () =>
      new Map([[doc.words[1].id, { reason: "Focus" as const, score: 100 }]]),
  };
  const sizes = (["Subtle", "Balanced", "Wild"] as const).map((intensity) => {
    const result = mixDocument(doc, { ...initialMix, intensity }, provider);
    expect(result.highlights.has(doc.words[1].id)).toBe(true);
    return result.document.words[1].mixStyle!.font!.size!;
  });
  expect(sizes[0]).toBeLessThan(sizes[1]);
  expect(sizes[1]).toBeLessThan(sizes[2]);
});
