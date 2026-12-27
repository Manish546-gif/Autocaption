import { expect, test, vi } from "vitest";
import {
  presentationIndex,
  previewPlate,
} from "../packages/composition/previewPlate";
import { crownOf } from "../packages/composition/safeDepth";
import { enableDepth } from "../packages/composition/depth";
import { templates } from "../packages/templates";

function decoder() {
  const player = previewPlate();
  const buffers = player.refs.map((ref) => {
    const canvas = {
      dataset: {},
      hidden: false,
      getContext: () => ({ drawImage: vi.fn() }),
    } as unknown as HTMLCanvasElement;
    ref(canvas);
    return canvas;
  });
  return {
    buffers,
    reset: player.clear,
    show: (time: number) =>
      player.draw(
        { videoWidth: 1080, videoHeight: 1920 } as HTMLVideoElement,
        time,
        547,
      ),
    active: () => buffers.find((c) => !c.hidden)?.dataset,
  };
}
test("VFR camera and matte advance together and use the last source PTS at or before each output frame", () => {
  const d = decoder();
  for (let i = 0; i < 140; i++) {
    const pts = (i * 1001) / 60000;
    const shown = d.show(pts)!;
    expect(d.buffers.filter((c) => !c.hidden)).toHaveLength(1);
    expect(shown).toBe(Math.max(0, presentationIndex(pts) - 1));
    expect(+d.active()!.plateFrame!).toBe(shown);
    const source = Math.floor((shown * 2000) / 1001);
    expect(Number(d.active()!.platePts)).toBeCloseTo(
      (source * 1001) / 60000,
      6,
    );
  }
});
test("exact 30 fps, slow cameras, stalls and backwards seeks do not leave a stale camera buffer", () => {
  const d = decoder();
  for (const i of [0, 1, 2, 29, 30, 299, 300, 359, 360]) {
    expect(d.show(Math.round((i * 1e6) / 30) / 1e6)).toBe(i);
  }
  d.reset();
  expect(d.active()).toBeUndefined();
  for (const i of [0, 1, 2, 3, 6, 7, 182, 183, 0, 1])
    expect(d.show(i / 24)).toBe(presentationIndex(i / 24));
  expect(d.show(18.25)).toBe(547);
  d.reset();
  expect(d.buffers.every((c) => c.hidden)).toBe(true);
});
test("ignore scattered pixels and neighboring tiles when anchoring to the crown", () => {
  const data = new Uint8ClampedArray(72 * 128 * 30 * 4).fill(255);
  const cover = (x: number, y: number) => (data[(y * 72 * 6 + x) * 4 + 3] = 0);
  for (let x = 0; x < 72; x++) cover(x, 128);
  for (const x of [72, 80, 84, 88, 92]) cover(x, 129);
  expect(crownOf(data, 7)).toBeUndefined();
  for (let x = 90; x < 102; x++) cover(x, 155);
  expect(crownOf(data, 7)).toEqual({ x: 24 / 72, y: 27 / 128 });
});
test("enabling depth on a plain style assigns a headline once without overwriting a manual front word", () => {
  const template = templates.find((t) => !t.depthEffect.enabled && !t.mode)!;
  const words = ["Walked", "into", "this", "room"].map((text, i) => ({
    id: "w" + i,
    text,
    startMs: i * 300,
    endMs: i * 300 + 300,
    ...(i === 1 ? { styleOverride: { layer: "front" as const } } : {}),
  }));
  const enabled = enableDepth({ template, words });
  expect(enabled.words.some((w) => w.mixStyle?.layer === "behind")).toBe(true);
  expect(enabled.words[1].styleOverride?.layer).toBe("front");
  expect(enableDepth(enabled)).toEqual(enabled);
});
