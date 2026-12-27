import { test, expect } from "vitest";
import { refineEdges } from "../apps/workers/src/edge";
import { safeSlot } from "../packages/composition/safeDepth";
const w = 112,
  h = 112;
function sample(end: number) {
  const a = new Float32Array(w * h),
    rgb = new Uint8Array(w * h * 3);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      a[i] = x >= 20 && x < end ? 1 : 0;
      rgb.fill(x >= 20 && x < 65 ? 172 : 52, i * 3, i * 3 + 3);
    }
  return { a, rgb };
}
test("Colour-continuous background extending past a cuff is removed while the hand remains solid", () => {
  const { a, rgb } = sample(75);
  refineEdges(a, rgb, w, h);
  expect(a[80 * w + 69]).toBeLessThan(0.1);
  expect(a[80 * w + 62]).toBe(1);
  expect(a[80 * w + 45]).toBe(1);
});
test("A soft fingertip recovers without joining through a fully transparent gap", () => {
  const { a, rgb } = sample(65);
  for (let y = 65; y < 77; y++) a.fill(0.46, y * w + 58, y * w + 65);
  a.fill(0, 70 * w + 56, 70 * w + 66);
  refineEdges(a, rgb, w, h);
  expect(a[67 * w + 62]).toBeGreaterThan(0.8);
  expect(a[70 * w + 62]).toBe(0);
  expect(a[69 * w + 68]).toBe(0);
});
test("Hair detail follows local contrast on the same frame without changing distant regions", () => {
  const { a, rgb } = sample(65);
  a[20 * w + 64] = 0.52;
  a[21 * w + 65] = 0.46;
  refineEdges(a, rgb, w, h);
  expect(a[20 * w + 64]).toBeGreaterThan(0.7);
  expect(a[21 * w + 65]).toBeLessThan(0.3);
  expect(a[20 * w + 20]).toBe(1);
  expect(() => refineEdges(a, new Uint8Array(5), w, h)).toThrow();
});
test("A low authored title keeps its intended region if it can stay readable", () => {
  const space = [
    { x: 0, y: 0, w: 1, h: 0.22 },
    { x: 0.55, y: 0.63, w: 0.45, h: 0.22 },
  ];
  const slot = safeSlot(space, 0.6, 0.14, 0.74, 0.5, false, true)!;
  expect(slot.y).toBeGreaterThan(0.6);
  expect(slot.w).toBeGreaterThan(0.38);
});
