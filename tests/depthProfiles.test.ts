import { correctedSeekTime } from "../packages/composition/safeDepth";
import { expect, test } from "vitest";
import { templates } from "../packages/templates";
import { depthProfiles } from "../packages/templates/depthProfiles";
import { cues } from "../packages/composition/timeline";
import { directCue } from "../packages/composition/directed";
import { refinePerson } from "../apps/workers/src/person";

const words = ["This", "is", "great"].map((text, i) => ({
  id: String(i),
  text,
  startMs: i * 300,
  endMs: (i + 1) * 300,
  emphasis: i === 2,
}));
function at(id: string, ms: number) {
  const t = templates.find((t) => t.id === id)!;
  const [cue] = cues(words, t);
  return directCue(t, cue, ms, undefined, undefined, false, true).map(
    (layer) => ({
      role: layer.direction.role,
      family: layer.template.font.family,
      span: layer.direction.span,
      y: layer.direction.targetY,
      words: layer.groups[0].lines.flat().map((word, i) => ({
        id: word.id,
        style: layer.direction.ink?.(word, i),
      })),
    }),
  );
}

test("All clip-backed depth styles use their own headline and are stable after a reverse seek", () => {
  const ids = Object.keys(depthProfiles);
  expect(ids).toHaveLength(43);
  for (const id of ids) {
    const p = depthProfiles[id]!,
      first = at(id, 140);
    const frames = at(id, 590);
    const head = frames.find((l) => l.role === "headline");
    expect(head, id).toMatchObject({
      family: p.face,
      span: p.span,
      y: p.y / 100,
    });
    expect(JSON.stringify([first, frames]), id).not.toMatch(/NaN|Infinity/);
    expect(at(id, 140)).toEqual(first);
  }
});
test("Per-word cuts, held titles, and staggered headlines follow separate clocks", () => {
  const headline = (id: string, ms: number) =>
    at(id, ms).find((l) => l.role === "headline")!.words;
  expect(headline("whitestair-estate", 299)[0].id).toBe("0");
  expect(headline("whitestair-estate", 300)[0].id).toBe("1");
  expect(headline("whitestair-estate-3", 300)[0].id).toBe("2");
  expect(headline("moonshot-spatial-red", 599)[1].style?.opacity).toBe(0);
  expect(headline("moonshot-spatial-red", 600)[1].style?.opacity).toBe(1);
  expect(headline("captions-sequence", 650)[0].style?.opacity).toBeCloseTo(
    50 / 92,
  );
  expect(headline("moonshot-lime-swipe", 205)[0].style?.backgroundSize).toBe(
    "100% 100%",
  );
});
test("Forearm support extends past the lower confidence transition without filling finger gaps", () => {
  const w = 192,
    alpha = new Float32Array(w * w),
    person = alpha.slice();
  for (let y = 25; y < 177; y++) person.fill(0.99, y * w + 66, y * w + 124);
  alpha.set(person);
  for (let y = 139; y < 151; y++) alpha.fill(0.94, y * w, y * w + 66);
  alpha[146 * w + 12] = 0;
  refinePerson(alpha, person, w, w);
  expect(alpha[146 * w + 20]).toBeCloseTo(0.94);
  expect(alpha[146 * w + 12]).toBe(0);
  expect(alpha[154 * w + 20]).toBe(0);
});
test("Sub-microsecond seek rounding never lands one frame early or repeats a correction", () => {
  for (let f = 0; f < 548; f++) {
    const t = Math.floor((f * 1000000) / 30) / 1000000;
    const corrected = correctedSeekTime(t) ?? t;
    expect(corrected).toBeGreaterThanOrEqual(
      Math.round((f * 1000000) / 30) / 1000000,
    );
    expect(corrected - t).toBeLessThan(0.000003);
    expect(correctedSeekTime(corrected)).toBeUndefined();
  }
  expect(correctedSeekTime(1.665)).toBeUndefined();
});
test("Spatial White and Studio Switch keep flanking words in the fitted title", () => {
  const sample = words.map((word, i) => ({ ...word, emphasis: i === 1 }));
  for (const id of ["moonshot-spatial-white", "moonshot-studio-switch"]) {
    const t = templates.find((x) => x.id === id)!;
    const [cue] = cues(sample, t);
    const render = (ms: number) =>
      directCue(t, cue, ms, undefined, undefined, false, true);
    const layers = render(805),
      head = layers.find((x) => x.depthTitle)!;
    const ids = head.groups[0].lines.flat().map((x) => x.id);
    expect(ids).toEqual(
      id === "moonshot-spatial-white" ? ["0", "1", "2"] : ["1", "2"],
    );
    expect(layers.flatMap((x) => x.groups[0].lines.flat())).toHaveLength(3);
    const early = render(450).find((x) => x.depthTitle)!;
    expect(early.direction.ink?.(sample[2], 2).opacity).toBe(0);
    expect(head.direction.ink?.(sample[2], 2).opacity).toBe(1);
  }
});
