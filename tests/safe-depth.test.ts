import { execFileSync } from "node:child_process";
import { expect, test, vi } from "vitest";
import { maskTimeFilter } from "../apps/workers/src/matte";
import {
  cueCrown,
  clearRects,
  safeSlot,
  frameWindow,
  frameAt,
  freeSpace,
  sheetOf,
  sheetPosition,
} from "../packages/composition/safeDepth";

test("a cue spans precisely the frames where the caption is active", () => {
  expect(frameWindow(40, 982, 5)).toEqual({ from: 2, to: 29 });
  expect(frameWindow(9060, 10214, 300)).toEqual({ from: 272, to: 306 });
  expect(frameWindow(11558, 12620, 360)).toEqual({ from: 347, to: 378 });
  expect(frameWindow(1000, 2000, 40)).toEqual({ from: 30, to: 59 });
  expect(frameWindow(1000, 20000, 244)).toEqual(frameWindow(1000, 20000, 183));
});
test("presentation timestamps and absolute export frames agree at tile and sheet boundaries even after a backward seek", () => {
  for (const i of [0, 5, 6, 29, 30, 31, 299, 300, 359, 360, 29, 6]) {
    const f = frameAt(i / 30 + 0.0001);
    expect(f).toBe(i);
    expect(sheetOf(f, 19)).toBe(Math.floor(i / 30));
    expect(sheetPosition(f, 1080, 1920, 1080, 1920)).toBe(
      -1080 * (i % 6) + "px " + -1920 * Math.floor((i % 30) / 6) + "px",
    );
  }
  expect(sheetPosition(6, 1080, 1080, 1080, 1920)).toBe("0px -2340px");
});
test("auto-fit protects the whole word from a moving head, even if it rises late", () => {
  const grid = new Uint8Array(100 * 100);
  for (let frame = 0; frame < 25; frame++) {
    for (let y = 41 - frame; y < 100; y++)
      for (let x = 12 + frame; x < 60 + frame; x++) grid[y * 100 + x] = 1;
  }
  const slot = safeSlot(clearRects(grid, 100, 100), 0.89, 0.21, 0.24)!;
  expect(slot.w).toBeGreaterThan(0.5);
  expect(slot.y - slot.h / 2).toBeGreaterThan(0);
  expect(slot.y + slot.h / 2).toBeLessThan(0.17);
  expect(slot.w / slot.h).toBeCloseTo(0.89 / 0.21);
});
test("when the head reaches the top a side gap wins over cropping or painting through the person", () => {
  const grid = new Uint8Array(100 * 100);
  for (let y = 0; y < 100; y++)
    for (let x = 0; x < 50; x++) grid[y * 100 + x] = 1;
  const slot = safeSlot(clearRects(grid, 100, 100), 0.86, 0.17, 0.21)!;
  expect(slot.x - slot.w / 2).toBeGreaterThan(0.5);
  expect(slot.x + slot.w / 2).toBeLessThan(1);
  expect(slot.y).toBeCloseTo(0.21);
  expect(
    safeSlot(clearRects(grid.fill(1), 100, 100), 0.4, 0.15, 0.2),
  ).toBeUndefined();
});
test("a word spanning a sheet boundary includes the rising head but excludes the next shot", () => {
  const width = 72,
    height = 128;
  const sheets = new Map<number, HTMLImageElement>();
  const data = new Map<HTMLImageElement, Uint8ClampedArray>();
  for (const i of [9, 10]) {
    const image = {
      src: "test/" + i,
      naturalWidth: 6 * width,
      naturalHeight: 5 * height,
      complete: true,
    } as HTMLImageElement;
    sheets.set(i, image);
    data.set(image, new Uint8ClampedArray(30 * width * height * 4).fill(255));
  }
  function cover(frame: number, fromRow: number) {
    const image = sheets.get(Math.floor(frame / 30))!;
    const left = (frame % 6) * width;
    const top = Math.floor((frame % 30) / 6) * height;
    for (let y = fromRow; y < height; y++) {
      const start = 4 * ((top + y) * 6 * width + left);
      data.get(image)!.fill(0, start, start + 4 * width);
    }
  }
  cover(299, 60);
  cover(306, 18);
  cover(307, 0);
  // Provide decoded pixels just as a browser canvas would.
  let drawn: HTMLImageElement;
  vi.stubGlobal("document", {
    createElement: () => ({
      getContext: () => ({
        drawImage: (image: HTMLImageElement) => {
          drawn = image;
        },
        getImageData: () => ({ data: data.get(drawn) }),
      }),
    }),
  });
  try {
    const available = (from: number, to: number) =>
      freeSpace(sheets, from, to, 1, 1);
    // The same cue must have a fixed anchor across the 299/300 sheet boundary.
    // Frame 307 is a new shot and must not affect the title.
    expect(cueCrown(sheets, 272, 306, 1, 1)).toEqual({
      x: 0.5,
      y: 60 / height,
    });
    expect(cueCrown(sheets, 300, 306, 1, 1)).toEqual({
      x: 0.5,
      y: 18 / height,
    });
    expect(cueCrown(sheets, 300, 305, 1, 1)).toBeUndefined();
    const shared = available(272, 306);
    expect(Math.max(...shared.map((box) => box.y + box.h))).toBe(18 / height);
    const slot = safeSlot(shared, 0.8, 0.18, 0.24)!;
    expect(slot.y + slot.h / 2).toBeLessThan(18 / height);
    expect(available(307, 307)).toEqual([]);
    expect(Math.max(...available(272, 299).map((box) => box.y + box.h))).toBe(
      60 / height,
    );
  } finally {
    vi.unstubAllGlobals();
  }
});
test("every candidate rectangle contains only empty cells", () => {
  const grid = new Uint8Array(15 * 23);
  for (let i = 0; i < grid.length; i++) grid[i] = Number((i * 13) % 19 < 3);
  const candidates = clearRects(grid, 15, 23);
  expect(candidates.length).toBeGreaterThan(10);
  for (const b of candidates)
    for (let y = Math.round(b.y * 23); y < Math.round((b.y + b.h) * 23); y++)
      for (let x = Math.round(b.x * 15); x < Math.round((b.x + b.w) * 15); x++)
        expect(grid[y * 15 + x]).toBe(0);
});
test("mask extraction uses the camera frame visible at the export time", () => {
  // The brightness of each synthetic frame encodes its camera frame number.
  // At 59.94 fps the third camera frame starts just after the second output frame.
  const frames = execFileSync(
    require("@ffmpeg-installer/ffmpeg").path,
    [
      "-v",
      "error",
      "-f",
      "lavfi",
      "-i",
      "nullsrc=s=32x32:r=60000/1001:d=0.5,geq=lum=N:cb=128:cr=128",
      "-vf",
      maskTimeFilter,
      "-pix_fmt",
      "yuv420p",
      "-f",
      "rawvideo",
      "pipe:1",
    ],
    { windowsHide: true },
  );
  for (let f = 0; f < 15; f++)
    expect(frames[(f * 32 * 32 * 3) / 2]).toBe(Math.floor((f * 2000) / 1001));
});
