import { maskFps } from "./safeDepth";

// Same presentation rule as fps=30:round=up in the mask worker.
// Chromium reports mediaTime in microseconds, including 0.033334 for 1/30.
export function presentationIndex(seconds: number) {
  return Math.max(0, Math.ceil((seconds - 0.000001) * maskFps));
}

// The native <video> can advance between React paints. Keep two decoder
// snapshots: one visible and one candidate for the next mask timestamp.
// A later source sample in the same interval replaces the candidate, it
// never moves the visible camera underneath a stationary cutout.
export function previewPlate(locked = false) {
  const canvases: (HTMLCanvasElement | null)[] = [null, null];
  let visible = -1;
  let previousTime: number | undefined;
  let pending: { index: number; buffer: number; time: number } | undefined;
  function clear() {
    pending = undefined;
    previousTime = undefined;
    visible = -1;
    for (const c of canvases)
      if (c) {
        c.hidden = true;
        delete c.dataset.plateFrame;
        delete c.dataset.platePts;
      }
  }
  const refs = [0, 1].map((i) => (canvas: HTMLCanvasElement | null) => {
    canvases[i] = canvas;
    if (canvas) canvas.hidden = true;
    else clear();
  });
  // For a fixed-rate proxy the timestamp already identifies the exact
  // source image. Only swap the visible buffer in React's layout phase,
  // after the corresponding mask position and word layout have committed.
  function commit(frame: number) {
    if (!locked || !pending || pending.index !== frame) return;
    const canvas = canvases[pending.buffer];
    if (!canvas) return;
    if (visible >= 0) canvases[visible]!.hidden = true;
    visible = pending.buffer;
    canvas.dataset.plateFrame = String(frame);
    canvas.dataset.platePts = String(pending.time);
    canvas.hidden = false;
    pending = undefined;
  }
  function draw(video: HTMLVideoElement, time: number, last: number) {
    const index = Math.min(
      last,
      locked ? Math.round(time * maskFps) : presentationIndex(time),
    );
    const exact = Math.abs(time - index / maskFps) <= 0.000001;
    let shown: number | undefined;
    function present(sample: NonNullable<typeof pending>) {
      const canvas = canvases[sample.buffer]!;
      if (visible >= 0) canvases[visible]!.hidden = true;
      visible = sample.buffer;
      canvas.dataset.plateFrame = String(sample.index);
      canvas.dataset.platePts = String(sample.time);
      canvas.hidden = false;
      shown = sample.index;
      pending = undefined;
    }
    if (previousTime !== undefined && time < previousTime) clear();
    const sparse =
      previousTime === undefined ||
      time - previousTime >= 1 / maskFps - 0.000001;
    previousTime = time;
    if (!locked && pending && index > pending.index && !exact && !sparse)
      present(pending);
    const buffer = visible === 0 ? 1 : 0;
    const canvas = canvases[buffer];
    if (!canvas || !video.videoWidth || !video.videoHeight) return;
    const scale = Math.min(
      1,
      1280 / Math.max(video.videoWidth, video.videoHeight),
    );
    const width = Math.round(video.videoWidth * scale),
      height = Math.round(video.videoHeight * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) {
      clear();
      return;
    }
    ctx.drawImage(video, 0, 0, width, height);
    const sample = { index, buffer, time };
    if (locked) {
      pending = sample;
      return index;
    }
    // Don't accumulate latency after a dropped callback, a cut or a seek.
    if (visible < 0 || exact || sparse) present(sample);
    else pending = sample;
    return shown ?? Number(canvases[visible]!.dataset.plateFrame);
  }
  return { refs, draw, clear, commit };
}
