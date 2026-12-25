import { expect, test } from "vitest";
import { templates, type CaptionWord } from "../packages/templates";
import { tracks } from "../packages/templates/placement";
import { directCue } from "../packages/composition/directed";
import { cues } from "../packages/composition/timeline";
import { depthY } from "../packages/composition/readability";

const find = (id: string) => templates.find((t) => t.id === id)!;
const makeWords = (copy: string, hero: number): CaptionWord[] =>
  copy.split(" ").map((text, i) => ({
    id: "word" + i,
    text,
    emphasis: i === hero,
    startMs: i * 300,
    endMs: (i + 1) * 300,
  }));
function direct(id: string, words: CaptionWord[], ms: number) {
  const t = find(id);
  const [cue] = cues(words, t);
  return directCue(t, cue, ms);
}
function inspect(id: string, words: CaptionWord[], ms: number) {
  return direct(id, words, ms).map(({ direction, groups, template }) => ({
    id: direction.id,
    role: direction.role,
    block: direction.block,
    y: template.layout.position,
    words: groups[0].lines
      .flat()
      .map((w, i) => ({ text: w.text, style: direction.ink?.(w, i) })),
  }));
}
test("all studied styles handle short phrases, repeated seeks and a new cue", () => {
  expect(Object.keys(tracks)).toHaveLength(17);
  for (const id of Object.keys(tracks)) {
    for (const phrase of ["Start", "Keep moving forward"]) {
      const words = makeWords(phrase, 0);
      const initial = inspect(id, words, 140);
      expect(initial.length, id).toBeGreaterThan(0);
      const end = inspect(id, words, words.at(-1)!.endMs - 1);
      expect(JSON.stringify([initial, end])).not.toMatch(/NaN|Infinity/);
      expect(inspect(id, words, 140)).toEqual(initial);
      const displayed = [...initial, ...end].flatMap((layer) =>
        layer.words.map((w) => w.text),
      );
      for (const w of words) expect(displayed, id).toContain(w.text);
    }
  }
});
test("featured words keep their authored color on strips and change with speech in Eclipse", () => {
  const words = makeWords("Open this door", 2);
  for (const id of [
    "captions-bulletin",
    "captions-commentator",
    "captions-vox-style",
  ]) {
    const [first] = inspect(id, makeWords("Great work", 0), 540);
    expect(first.words[0].style!.color).not.toBe(find(id).colors.highlight);
  }
  const eclipse = (ms: number) =>
    inspect("moonshot-eclipse", words, ms)[0].words[0].style!.color;
  expect(eclipse(599)).toBe("#FFFFFF");
  expect(eclipse(600)).toBe("#FFE500");
});
test("separate headline and caption clocks preserve the last word and the original document", () => {
  const words = makeWords("Look how far we have come today", 3);
  const before = structuredClone(words);
  const title = (ms: number) =>
    inspect("captions-sequence", words, ms)[0].words[0].style;
  expect(title(899)!.opacity).toBe(0);
  expect(title(1000)!.opacity).toBe(1);
  for (const id of ["captions-open-house", "captions-sequence"]) {
    const [rear, front] = direct(id, words, 1999);
    expect(rear.depthTitle).toBe(true);
    expect(rear.groups[0].lines.flat()[0].styleOverride?.layer).toBe("behind");
    expect(front.groups[0].lines.flat().at(-1)).toMatchObject({
      text: "today",
      styleOverride: { layer: "front" },
    });
  }
  expect(words).toEqual(before);
});
test("the Golden Hour cut follows its lead and Karaoke wipes within the spoken word", () => {
  const words = makeWords("Make time count", 1);
  const layers = (ms: number) => inspect("moonshot-golden-hour", words, ms);
  expect(layers(0).map((l) => l.role)).toEqual(["speech"]);
  expect(layers(235).map((l) => l.role)).toEqual(["headline", "speech"]);
  expect(layers(679)[1].words.map((w) => w.text)).toEqual(["Make", "count"]);
  const atHalf = inspect("moonshot-karaoke", words, 450)[0];
  expect(atHalf.words[1].style!.backgroundImage).toContain("50%");
});
test("script accent and three-line captions survive grouping", () => {
  for (const id of ["captions-cozy", "moonshot-blue-muse"]) {
    const words = makeWords("A perfectly quiet evening", 1);
    const [group] = direct(id, words, 1180);
    expect(group.groups[0].lines).toHaveLength(3);
    expect(group.groups[0].lines.flat().at(-1)?.text).toBe("evening");
  }
});
test("automatic depth gives each design a crown intersection while manual placement remains adjustable", () => {
  const crown = 0.24,
    line = 0.15;
  for (const [id, track] of Object.entries(tracks)) {
    if (!find(id).depthEffect.enabled) continue;
    const y = depthY(crown, line, track.overlap);
    expect(y - line / 2, id).toBeLessThan(crown);
    expect(y + line / 2, id).toBeGreaterThan(crown);
    expect(depthY(crown, line, 80)).toBeGreaterThan(y);
  }
});
