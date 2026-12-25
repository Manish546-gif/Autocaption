import { test } from "vitest";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import {
  templates,
  templateSchema,
  documentSchema,
} from "../packages/templates";
import { cues, cueAt, motion } from "../packages/composition/timeline";
const [read, beat, lead, listing, quiet] = templates;
const words = (phrase: string) =>
  phrase.split(" ").map((text, i) => ({
    id: randomUUID(),
    text,
    startMs: i * 200,
    endMs: i * 200 + 160,
  }));
test("strict versioned preset and revision validation", () => {
  assert.deepEqual(
    templates.slice(0, 5).map((t) => t.name),
    ["Read Along", "Beat", "Lead Line", "Listing", "Quiet Box"],
  );
  for (const t of templates) assert.ok(templateSchema.safeParse(t).success);
  for (const invalid of [
    { ...beat, code: "x" },
    { ...beat, layout: read.layout },
    { ...read, colors: { ...read.colors, text: "url(foo)" } },
    { ...read, font: { ...read.font, family: "unapproved" } },
    { ...lead, animation: { ...lead.animation, in: "javascript" } },
    { ...quiet, depthEffect: { enabled: true } },
  ])
    assert.equal(templateSchema.safeParse(invalid).success, false);
  const fragment = words("five little words in time");
  const document = { template: read, words: fragment };
  assert.ok(documentSchema.safeParse(document).success);
  fragment[1].startMs = 100;
  assert.equal(documentSchema.safeParse(document).success, false);
});
test("speech gaps stay blank and words switch at half-open boundaries", () => {
  const w = words("Hello again. Word three");
  const groups = cues(w, read);
  assert.equal(cueAt(groups, -1), null);
  assert.equal(cueAt(groups, 0), groups[0]);
  assert.equal(cueAt(groups, 360), null);
  assert.equal(cueAt(groups, 400), groups[1]);
  assert.equal(cueAt(groups, 760), null);
  const beats = cues(w, beat);
  assert.equal(beats.length, 4);
  assert.equal(cueAt(beats, 160), null);
  assert.equal(motion(beat, beats[0], 0).scale, 0.82);
  assert.ok(motion(beat, beats[0], 52).scale > 1);
  assert.equal(motion(beat, beats[0], 130).scale, 1);
  assert.deepEqual(motion(read, groups[0], 90), motion(read, groups[0], 90));
});
test("numbers stay with units, listing cards last one second, emphasis and breaks follow overrides", () => {
  const facts = cues(words("Only 1200 sqft today"), listing);
  assert.deepEqual(
    facts[1].lines[0].map((w) => w.text),
    ["1200", "sqft"],
  );
  assert.equal(facts[1].end - facts[1].start, 1000);
  const text = words("Make words stand out");
  const rows = cues(
    text.map((w, i) => ({
      ...w,
      boundary: i === 2 ? ("break" as const) : ("auto" as const),
      emphasis: i === 3,
    })),
    lead,
  );
  assert.equal(rows[0].focus, text[3].id);
  assert.deepEqual(
    rows[0].lines.map((l) => l.length),
    [2, 2],
  );
  assert.equal(
    cues(
      text.map((w) => ({ ...w, boundary: "join" as const })),
      lead,
    )[0].lines.length,
    1,
  );
  assert.equal(
    cues(
      text.map((w) => ({ ...w, boundary: "join" as const })),
      beat,
    ).length,
    4,
  );
});
import { applyDepthPreset } from "../packages/composition/depth";
test("depth presets respect manual foreground and index per phrase", () => {
  const base = {
    template: templates.find((t) => t.id === "overhead")!,
    words: words("Beautiful day. Welcome home."),
  };
  const result = applyDepthPreset(base);
  assert.deepEqual(
    result.words.map((w) => w.styleOverride?.layer),
    ["behind", undefined, "behind", undefined],
  );
  const explicit = applyDepthPreset({
    ...base,
    words: base.words.map((w) => ({ ...w, styleOverride: { layer: "front" } })),
  });
  assert.ok(explicit.words.every((w) => w.styleOverride?.layer === "front"));
  const indexed = applyDepthPreset({
    ...base,
    template: {
      ...base.template,
      depthEffect: { enabled: true, behindWords: [1] },
    },
  });
  assert.deepEqual(
    indexed.words.map((w) => w.styleOverride?.layer),
    [undefined, "behind", undefined, "behind"],
  );
});
