import { test, expect } from "vitest";
import { randomUUID } from "node:crypto";
import { templates, documentSchema, families } from "../packages/templates";
import {
  references,
  referenceTemplates,
} from "../packages/templates/references";
import { studies } from "../packages/templates/studies";
import { chooseTemplate, splitCue } from "../packages/composition/depth";
import { depthY } from "../packages/composition/readability";
import { resolveStyle, wordMotion } from "../packages/composition/resolve";
import { cues } from "../packages/composition/timeline";
import {
  motionInk,
  animatedGlyphs,
  studyInk,
} from "../packages/composition/studyInk";
import { existsSync } from "node:fs";

const words = "Every detail deserves a moment".split(" ").map((text, i) => ({
  id: randomUUID(),
  text,
  startMs: i * 400,
  endMs: (i + 1) * 400,
}));
const find = (id: string) => templates.find((t) => t.id === id)!;
test("reference shelves have searchable unique ids, distinct specifications and bundled fonts", () => {
  const sizes = Object.fromEntries(
    ["Moonshot", "Captions", "Whitestair", "Reel"].map((k) => [
      k,
      studies.filter((s) => s[0] === k).length,
    ]),
  );
  expect(sizes).toEqual({
    Moonshot: 411,
    Captions: 81,
    Whitestair: 73,
    Reel: 3,
  });
  expect(new Set(studies.map((s) => JSON.stringify(s.slice(3, 13)))).size).toBe(
    studies.length,
  );
  expect(references.size).toBe(studies.length);
  for (const font of families) {
    const slug = font.toLowerCase().replaceAll(" ", "-");
    expect(
      ["@fontsource", "@fontsource-variable"].some((parent) =>
        existsSync("node_modules/" + parent + "/" + slug + "/LICENSE"),
      ),
      font,
    ).toBe(true);
  }
});
test("every study survives saving, seeking and resolving an active cue", () => {
  for (const template of referenceTemplates) {
    const doc = documentSchema.parse(
      chooseTemplate({ template: templates[0], words }, template, true),
    );
    const cue = cues(doc.words, doc.template)[0];
    for (const w of cue.lines.flat()) {
      const s = resolveStyle(template, w, cue.focus, cue.highlights);
      expect(s.study?.id).toBe(template.id);
      for (const ms of [w.startMs + 225, w.startMs, w.startMs + 90]) {
        const motion = wordMotion(s, w, ms);
        const style = studyInk(
          s,
          s.colors.highlight,
          true,
          motion.progress,
          ms - w.startMs,
          0.36,
        );
        expect(
          JSON.stringify([
            motion,
            style,
            motionInk(s.animation.in, motion.progress),
          ]),
        ).not.toMatch(/NaN|Infinity|undefined/);
      }
    }
  }
});
test("leaving a depth mix switches off the mask without discarding manual edits", () => {
  const saved = {
    words: words.map((w) => ({
      ...w,
      styleOverride: { layer: "behind" as const },
      mixStyle: { look: "outline" as const },
    })),
    template: find("cherry-cut"),
    depth: true,
    mix: { pack: "cherry-cut", intensity: "Wild" as const, behind: true },
  };
  const flat = chooseTemplate(saved, find("moonshot-karaoke"), true);
  expect(flat.depth).toBe(false);
  expect(flat.words[0].mixStyle).toBeUndefined();
  expect(flat.words[0].styleOverride?.layer).toBe("behind");
  expect(saved.depth).toBe(true);
  expect(chooseTemplate(flat, find("captions-open-house"), true).depth).toBe(
    true,
  );
  expect(chooseTemplate(flat, find("whitestair-estate-3"), false).depth).toBe(
    false,
  );
});
test("mix headline is isolated from the supporting line, even on a reverse seek", () => {
  const cue = {
    start: 0,
    end: 2000,
    focus: words[1].id,
    lines: [
      words.map((w, i) =>
        i === 1 ? { ...w, styleOverride: { layer: "behind" as const } } : w,
      ),
    ],
  };
  const split = splitCue(cue);
  expect(split.rear[0].lines[0].map((w) => w.text)).toEqual(["detail"]);
  expect(split.front[0].lines[0]).toHaveLength(4);
  expect(splitCue(cue, "DETAIL").rear).toHaveLength(0);
  expect(splitCue(cue)).toEqual(split);
  expect(depthY(0.21, 0.14, 90)).toBeGreaterThan(depthY(0.21, 0.14, 45));
});
test("letter effects preserve grapheme clusters and never split joining scripts", () => {
  const a = animatedGlyphs("👩🏽‍💻é", "cascade", 1, false, "#fff");
  expect(a).toHaveLength(2);
  expect(animatedGlyphs("हिन्दी", "scatter", 1, true, "#fff")).toBeNull();
});
import { graphics, backgrounds } from "../packages/templates/graphics";
import { Graphic, backdropStyle } from "../packages/composition/Graphic";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
test("graphic cues and backgrounds serialize, seek, and render without numeric errors", () => {
  for (const graphic of graphics) {
    const o = {
      ...words[0],
      text: "18,40,72,100",
      color: "#FFFFFF",
      x: 50,
      y: 40,
      size: 78,
      kind: "text" as const,
      graphic,
    };
    const doc = documentSchema.parse({
      template: templates[0],
      words,
      overlays: [o],
    });
    for (const ms of [0, 275, 399]) {
      const html = renderToStaticMarkup(
        createElement(Graphic, { o: doc.overlays![0], ms }),
      );
      expect(html, graphic).not.toMatch(/NaN|Infinity|undefined/);
      expect(html.length).toBeGreaterThan(6);
    }
  }
  for (const backdrop of backgrounds) {
    expect(
      documentSchema.safeParse({ template: templates[0], words, backdrop })
        .success,
    ).toBe(true);
    const style = backdropStyle(backdrop, 0.5);
    expect(style.background || style.backgroundImage).toBeTruthy();
  }
});
import { limitedOverlap } from "../packages/composition/crown";
test("narrow headlines get a smaller intersection while the silhouette still covers the bottom", () => {
  expect(limitedOverlap(0.2, 0.1, () => 0.14)).toBe(60);
  expect(limitedOverlap(0.2, 0.1, () => 0.9)).toBe(25);
  expect(limitedOverlap(0.2, 0.1, (y) => (y >= 0.2 ? 0.5 : 0.2))).toBe(45);
});
