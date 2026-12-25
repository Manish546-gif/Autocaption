// Derive a track from the actual decoded mask, including old projects
// which predate the headroom field. Never depend on render order.
const cache = new WeakMap<HTMLImageElement, { key: string; top: number[] }>();
export function crownAt(samples: number[], index: number) {
  const here = samples[index];
  if (here === undefined || here < 0) return -1;
  let sum = 0,
    total = 0;
  for (
    let i = Math.max(0, index - 4);
    i <= Math.min(samples.length - 1, index + 4);
    i++
  ) {
    if (samples[i] < 0 || Math.abs(samples[i] - here) > 0.065) continue;
    const weight = 5 - Math.abs(index - i);
    sum += weight * samples[i];
    total += weight;
  }
  return Math.min(here + 0.007, sum / total);
}
export function crownTrack(
  img: HTMLImageElement,
  frame: number,
  xRatio: number,
  yRatio: number,
) {
  const key = [img.currentSrc || img.src, xRatio, yRatio].join("|");
  let entry = cache.get(img);
  if (entry?.key !== key) {
    const w = 72,
      h = 144;
    const canvas = document.createElement("canvas");
    canvas.width = 6 * w;
    canvas.height = 5 * h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return -1;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const top = Array.from({ length: 30 }, (_, i) => {
      const sx = (i % 6) * w,
        sy = Math.floor(i / 6) * h;
      const left = Math.round(w * (0.5 - 0.43 * xRatio));
      for (let y = Math.floor(h * (0.5 - 0.5 * yRatio)); y < h * 0.5; y++) {
        let hits = 0;
        for (let x = left; x < w - left; x++) {
          if (
            pixels[((sy + y) * canvas.width + sx + x) * 4 + 3] < 115 &&
            ++hits >= Math.max(2, Math.round(4 * xRatio))
          )
            return 0.5 + (y / h - 0.5) / yRatio;
        }
      }
      return -1;
    });
    entry = { key, top };
    cache.set(img, entry);
  }
  return crownAt(entry.top, frame % 30);
}

// Sample the actual title band on the first mask tile. Only automatic placement
// is constrained. The slider always wins and the per-frame mask remains intact.
export function limitedOverlap(
  crown: number,
  line: number,
  covered: (center: number) => number,
) {
  if (crown < 0 || !line) return 60;
  for (let value = 60; value > 25; value -= 5) {
    if (covered(crown + (value / 100 - 0.5) * line) <= 0.27) return value;
  }
  return 25;
}

const bands = new WeakMap<HTMLImageElement, { key: string; value: number }>();
export function headlineOverlap(
  img: HTMLImageElement,
  frame: number,
  xRatio: number,
  yRatio: number,
  crown: number,
  line: number,
  span: number,
) {
  if (crown < 0 || !line || !span) return 60;
  const key = [
    img.currentSrc || img.src,
    frame,
    xRatio,
    yRatio,
    line,
    span,
  ].join("|");
  const old = bands.get(img);
  if (old?.key === key) return old.value;
  const canvas = document.createElement("canvas");
  canvas.width = 60;
  canvas.height = 80;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return 60;
  const w = img.naturalWidth / 6,
    h = img.naturalHeight / 5;
  const sw = w * xRatio * Math.min(0.88, span);
  ctx.drawImage(
    img,
    w * ((frame % 6) + 0.5) - sw / 2,
    h * (Math.floor((frame % 30) / 6) + 0.5 - yRatio / 2),
    sw,
    h * yRatio,
    0,
    0,
    60,
    80,
  );
  const data = ctx.getImageData(0, 0, 60, 80).data;
  const value = limitedOverlap(crown, line, (center) => {
    const start = Math.max(0, Math.floor((center - line * 0.325) * 80)),
      end = Math.min(80, Math.ceil((center + line * 0.325) * 80));
    let hits = 0;
    for (let i = start * 60; i < end * 60; i++)
      hits += 1 - data[i * 4 + 3] / 255;
    return hits / Math.max(1, (end - start) * 60);
  });
  bands.set(img, { key, value });
  return value;
}
