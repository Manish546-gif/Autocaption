import { expect, test } from "vitest";
import { depthY } from "../packages/composition/readability";
import { crownAt } from "../packages/composition/crown";
import {
  visibleTitles,
  withoutRepeatedTitle,
} from "../packages/composition/depth";
import { templates, type Overlay } from "../packages/templates";

test("stacked default titles use the latest start without dropping edited overlays", () => {
  const title: Overlay = {
    id: "a",
    kind: "text",
    x: 50,
    y: 26,
    size: 248,
    text: "WALKED",
    color: "#ff5247",
    startMs: 40,
    endMs: 982,
    styleOverride: { layer: "behind" },
  };
  const later = { ...title, id: "b", text: "THIS", startMs: 510, endMs: 1225 };
  const custom = { ...title, id: "moved", y: 42 };
  const doc = {
    words: [],
    template: templates[0],
    depth: true,
    overlays: [title, later, { ...later, id: "c" }, custom],
  };
  expect(visibleTitles(doc, 500).map((o) => o.id)).toEqual(["a", "moved"]);
  expect(visibleTitles(doc, 520).map((o) => o.id)).toEqual(["c", "moved"]);
  expect(visibleTitles(doc, 1225)).toEqual([]);
  expect(visibleTitles({ ...doc, protectWords: false }, 520)).toHaveLength(4);
  expect(doc.overlays).toHaveLength(4);
});
test("display uses the featured word once and keeps source times and later repeats", () => {
  const words = ["This,", "room", "this"].map((text, i) => ({
    id: String(i),
    text,
    startMs: i * 100,
    endMs: (i + 1) * 100,
  }));
  const cue = { start: 0, end: 300, lines: [words], focus: "1" };
  expect(withoutRepeatedTitle(cue, "THIS")[0].lines.flat()).toEqual(
    words.slice(1),
  );
  expect(cue.lines.flat()).toHaveLength(3);
});

test("depth title crosses the silhouette and stays in frame for close-ups", () => {
  expect(depthY(0.22, 0.15)).toBeGreaterThan(0.22);
  expect(depthY(0.22, 0.15)).toBeLessThan(0.295);
  expect(depthY(0.01, 0.15)).toBeCloseTo(0.1);
  expect(depthY(-1, 0.15)).toBe(0.26);
});
test("phrase anchor ignores cuts in adjacent mask frames", () => {
  expect(crownAt([0.22, 0.22, 0.21, 0.21, 0.02], 2)).toBeCloseTo(0.214, 2);
  expect(crownAt([0.22, 0.22, 0.21, 0.21, 0.02], 4)).toBeCloseTo(0.02);
});
