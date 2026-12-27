/** Frame numbers refer to the source timeline, including range exports. */
export const maskFps = 30;
export const sheetOf = (frame: number, count: number) =>
  Math.max(0, Math.min(count - 1, Math.floor(frame / maskFps)));
export function frameAt(seconds: number) {
  return Math.max(0, Math.round(seconds * maskFps));
}
// Chromium stores currentTime in integer microseconds. A seek to 50/30
// truncates to 1.666666, but the corresponding PTS rounds to 1.666667.
// Nudge only that sub-microsecond boundary, never advance a whole frame.
export function correctedSeekTime(seconds: number) {
  const us = seconds * 1_000_000;
  const pts = (frameAt(seconds) * 1_000_000) / maskFps;
  return pts - us > 0.5 && pts - us < 1
    ? (Math.ceil(pts) + 1) / 1_000_000
    : undefined;
}

export function settleVideoSeek({
  currentTarget: video,
}: {
  currentTarget: HTMLVideoElement;
}) {
  if (!video.paused || video.seeking) return;
  const target = correctedSeekTime(video.currentTime);
  if (target !== undefined && target < video.duration)
    video.currentTime = target;
}
export function sheetPosition(
  frame: number,
  width: number,
  height: number,
  w: number,
  h: number,
) {
  const tile = frame % maskFps;
  return (
    (width - w) / 2 -
    (tile % 6) * w +
    "px " +
    ((height - h) / 2 - Math.floor(tile / 6) * h) +
    "px"
  );
}
export function frameWindow(startMs: number, endMs: number, frame: number) {
  const first = Math.max(0, Math.ceil((startMs * maskFps) / 1000));
  const last = Math.max(first, Math.ceil((endMs * maskFps) / 1000) - 1);
  // Bound memory for manually joined captions spanning an entire video.
  const from = first + Math.max(0, Math.floor((frame - first) / 150)) * 150;
  return { from, to: Math.max(from, Math.min(last, from + 149)) };
}
const W = 72,
  H = 128;
type Grid = Uint8Array;
type Rect = { x: number; y: number; w: number; h: number };
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(n, b));
/** Maximal empty rectangles in a binary occupancy grid, in normalized coordinates. */
export function clearRects(blocked: Grid, cols = W, rows = H) {
  const heights = new Int32Array(cols + 1),
    stack = new Int32Array(cols + 1);
  const boxes: Rect[] = [];
  for (let y = 0; y < rows; y++) {
    let size = 0;
    for (let x = 0; x <= cols; x++) {
      if (x < cols) heights[x] = blocked[y * cols + x] ? 0 : heights[x] + 1;
      while (size && heights[stack[size - 1]] > heights[x]) {
        const top = heights[stack[--size]];
        const left = size ? stack[size - 1] + 1 : 0;
        if (size && heights[stack[size - 1]] === top) continue;
        boxes.push({
          x: left / cols,
          y: (y - top + 1) / rows,
          w: (x - left) / cols,
          h: top / rows,
        });
      }
      stack[size++] = x;
    }
  }
  return boxes;
}
// Prefer a stable headline at its intended location. A wide strip above the
// head and a narrow column beside a close-up are evaluated by the same rule.
export function safeSlot(
  boxes: Rect[],
  width: number,
  height: number,
  targetY: number,
  targetX = 0.5,
  manual = false,
  authored = false,
) {
  let best: Rect | undefined,
    score = -Infinity;
  for (const box of boxes) {
    const mx = manual ? 0.01 : 0.02,
      my = manual ? 0.008 : 0.013;
    const availableW = box.w - 2 * mx,
      availableH = box.h - 2 * my;
    const scale = Math.min(1, availableW / width, availableH / height);
    if (scale <= 0) continue;
    const w = width * scale,
      h = height * scale;
    const x = clamp(targetX, box.x + mx + w / 2, box.x + box.w - mx - w / 2);
    const y = clamp(targetY, box.y + my + h / 2, box.y + box.h - my - h / 2);
    const value = manual
      ? 0.5 * scale -
        Math.max(0, 0.5 - scale) * 2 -
        2.5 * Math.hypot(targetX - x, (targetY - y) * 1.4)
      : authored
        ? scale -
          Math.max(0, 0.6 - scale) * 2 -
          1.16 * Math.abs(targetY - y) -
          0.39 * Math.abs(targetX - x)
        : scale - 0.48 * Math.abs(targetY - y) - 0.22 * Math.abs(targetX - x);
    if (value > score) {
      score = value;
      best = { x, y, w, h };
    }
  }
  return best;
}

// Read the same inverse-alpha sheets the compositor actually draws, including
// cached jobs without headroom metadata. Do not retain decoded sheets indefinitely.
const pixels = new WeakMap<
  HTMLImageElement,
  { key: string; data: Uint8ClampedArray }
>();
function sheetData(img: HTMLImageElement, rx: number, ry: number) {
  const key = [img.src, rx, ry].join("/");
  const cached = pixels.get(img);
  if (cached?.key === key) return cached.data;
  const canvas = document.createElement("canvas");
  canvas.width = W * 6;
  canvas.height = H * 5;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.imageSmoothingQuality = "high";
  const w = img.naturalWidth / 6,
    h = img.naturalHeight / 5;
  if (rx === 1 && ry === 1)
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  else
    for (let i = 0; i < 30; i++) {
      const x = i % 6,
        y = Math.floor(i / 6);
      ctx.drawImage(
        img,
        (x + (1 - rx) / 2) * w,
        (y + (1 - ry) / 2) * h,
        rx * w,
        ry * h,
        x * W,
        y * H,
        W,
        H,
      );
    }
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  pixels.set(img, { key, data });
  return data;
}
// Measure in the same crop as the compositor. A connected run rejects
// isolated hair noise. Use the median over the cue, never a moving anchor.
export function crownOf(alpha: Uint8ClampedArray, tile: number) {
  const offset = (Math.floor(tile / 6) * H * 6 + (tile % 6)) * W * 4 + 3;
  for (let y = 0; y < H; y++) {
    let run = 0,
      longest = 0,
      center = 0;
    let p = offset + y * W * 6 * 4;
    for (let x = 0; x < W; x++, p += 4) {
      run = alpha[p] < 128 ? run + 1 : 0;
      if (run > longest) {
        longest = run;
        center = x + 1 - run / 2;
      }
    }
    if (longest >= 4) return { x: center / W, y: y / H };
  }
}
export function cueCrown(
  images: Map<number, HTMLImageElement>,
  from: number,
  to: number,
  rx: number,
  ry: number,
) {
  const xs: number[] = [],
    ys: number[] = [];
  for (let i = Math.floor(from / 30); i <= Math.floor(to / 30); i++) {
    const sheet = images.get(i);
    if (!sheet?.naturalWidth) continue;
    const alpha = sheetData(sheet, rx, ry);
    for (let f = Math.max(from, 30 * i); f <= Math.min(to, 30 * i + 29); f++) {
      const pt = crownOf(alpha, f % 30);
      if (pt) {
        xs.push(pt.x);
        ys.push(pt.y);
      }
    }
  }
  const median = (a: number[]) =>
    a.sort((a, b) => a - b)[Math.floor(a.length / 2)];
  if (ys.length) return { x: median(xs), y: median(ys) };
}
// A vertical title belongs on the flank, not above the head. Sample
// several rows and timestamps so an outstretched hand cannot steer it.
export function cueLeftEdge(
  images: Map<number, HTMLImageElement>,
  from: number,
  to: number,
  rx: number,
  ry: number,
  center: number,
) {
  const edges: number[] = [];
  for (let f = from; f <= to; f += 2) {
    const sheet = images.get(Math.floor(f / 30));
    if (!sheet?.naturalWidth) continue;
    const alpha = sheetData(sheet, rx, ry);
    const tile = f % 30;
    for (let j = -6; j <= 6; j += 3) {
      const y = clamp(Math.round(center * H) + j, 0, H - 1);
      let p = ((Math.floor(tile / 6) * H + y) * W * 6 + (tile % 6) * W) * 4 + 3;
      let run = 0;
      for (let x = 0; x < W; x++, p += 4) {
        run = alpha[p] < 128 ? run + 1 : 0;
        if (run === 6) {
          edges.push((x - 5) / W);
          break;
        }
      }
    }
  }
  return edges.sort((a, b) => a - b)[Math.floor(edges.length / 2)];
}
const ranges = new Map<string, Rect[]>();
export function freeSpace(
  images: Map<number, HTMLImageElement>,
  from: number,
  to: number,
  rx: number,
  ry: number,
) {
  const img = images.get(Math.floor(from / 30));
  if (!img) return [];
  const key = [img.src, from, to, rx, ry].join("|");
  const previous = ranges.get(key);
  if (previous) return previous;
  const grid = new Uint8Array(W * H);
  for (let i = Math.floor(from / 30); i <= Math.floor(to / 30); i++) {
    const sheet = images.get(i);
    if (!sheet?.complete || !sheet.naturalWidth) return [];
    const data = sheetData(sheet, rx, ry);
    for (let f = Math.max(from, 30 * i); f <= Math.min(to, 30 * i + 29); f++) {
      const x0 = (f % 6) * W,
        y0 = Math.floor((f % 30) / 6) * H;
      for (let y = 0; y < H; y++) {
        let p = ((y0 + y) * W * 6 + x0) * 4 + 3;
        for (let x = 0; x < W; x++, p += 4)
          if (data[p] < 242) grid[y * W + x] = 1;
      }
    }
  }
  const boxes = clearRects(grid);
  if (ranges.size >= 48) ranges.delete(ranges.keys().next().value!);
  ranges.set(key, boxes);
  return boxes;
}
