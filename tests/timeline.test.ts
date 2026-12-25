import { test, expect } from "vitest";
import { command } from "../packages/composition/commands";
import { sampleKey } from "../packages/composition/keys";
import { documentSchema, templates, type Point } from "../packages/templates";
import { projectStore } from "../apps/web/src/projectStore";
const doc = {
  template: templates[0],
  words: ["Studio", "ready", "now"].map((text, i) => ({
    id: crypto.randomUUID(),
    text,
    startMs: i * 500,
    endMs: i * 500 + 300,
  })),
};
test("word splitting, merging and removal leave original speech unmodified", () => {
  const split = command(doc, [0], "split", 150, 2000);
  expect(split.doc.words.map((w) => w.text)).toEqual([
    "Stu",
    "dio",
    "ready",
    "now",
  ]);
  expect(split.doc.words[1].sourceId).toBe(doc.words[0].id);
  expect(documentSchema.parse(split.doc).words[1].startMs).toBe(150);
  const merge = command(split.doc, [0, 1], "merge", 0, 2000);
  expect(merge.doc.words[0].endMs).toBe(300);
  const erased = command(merge.doc, [0, 2], "delete", 0, 2000);
  expect(erased.doc.words[0].text).toBe("ready");
  expect(() => command(erased.doc, [0], "delete", 0, 2000)).toThrow();
  expect(doc.words[0].text).toBe("Studio");
});
test("multi move, trim limits, duplicate and paste maintain ordered intervals and layer", () => {
  const d = command(doc, [0, 1], "move", 340, 2000, undefined, "behind").doc;
  expect(d.words.map((w) => w.startMs)).toEqual([200, 700, 1000]);
  expect(d.words[1].styleOverride?.layer).toBe("behind");
  expect(command(d, [1], "left", -600, 2000).doc.words[1].startMs).toBe(500);
  expect(command(d, [2], "right", 9000, 2000).doc.words[2].endMs).toBe(2000);
  const reordered = command(doc, [0], "move", 1500, 2000);
  expect(reordered.ids).toEqual([2]);
  expect(reordered.doc.words[2].text).toBe("Studio");
  const copy = command(doc, [0], "duplicate", 0, 2000);
  expect(copy.doc.words[3].startMs).toBe(1300);
  expect(copy.doc.words[3].id).not.toBe(doc.words[0].id);
  const paste = command(copy.doc, [1], "paste", 1600, 2000, [doc.words[0]]);
  expect(documentSchema.safeParse(paste.doc).success).toBe(true);
  expect(() =>
    command(doc, [0], "paste", 1900, 2000, [doc.words[1]]),
  ).toThrow();
});
test("Zustand history restores selection after a structural edit, invalidates redo on a new branch", () => {
  const store = projectStore(doc),
    s = store.getState();
  s.select([2]);
  s.pick(2);
  const r = command(doc, [2], "delete", 0, 2000);
  s.change(r.doc, r.ids);
  expect(store.getState().selected).toBe(1);
  s.undo();
  expect(store.getState().selected).toBe(2);
  s.redo();
  expect(store.getState().doc.words).toHaveLength(2);
  s.undo();
  s.change(doc);
  expect(store.getState().future).toHaveLength(0);
});
test("keyframes use local time and interpolate position, rotation, opacity, scale and RGB", () => {
  const a: Point = {
    at: 0,
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
    opacity: 0,
    color: "#000000",
    easing: "linear",
  };
  const b = {
    ...a,
    at: 1,
    x: 50,
    y: 20,
    rotate: 90,
    scale: 2,
    opacity: 1,
    color: "#ffffff",
  };
  const w = { ...doc.words[1], keyframes: [a, b] };
  expect(sampleKey(w, 650)).toMatchObject({
    x: 25,
    y: 10,
    rotate: 45,
    scale: 1.5,
    opacity: 0.5,
    color: "#808080",
  });
  expect(
    documentSchema.safeParse({ ...doc, words: [{ ...w, keyframes: [b, a] }] })
      .success,
  ).toBe(false);
});
