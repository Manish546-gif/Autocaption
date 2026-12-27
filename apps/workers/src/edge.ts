// Refine uncertain contour pixels against foreground and background samples
// from this presentation frame. Never borrow an edge from a previous pose.
const limit = (n: number) => Math.max(0, Math.min(1, n));
export function refineEdges(
  a: Float32Array,
  rgb: Uint8Array,
  w: number,
  h: number,
) {
  const n = w * h;
  if (a.length !== n || rgb.length !== 3 * n)
    throw Error("Invalid matte source");
  const depth = new Uint8Array(n);
  for (let i = 0; i < n; i++) depth[i] = a[i] < 0.08 ? 0 : 64;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      depth[i] = Math.min(
        depth[i],
        x ? depth[i - 1] + 1 : 64,
        y ? depth[i - w] + 1 : 64,
      );
    }
  for (let y = h - 1; y >= 0; y--)
    for (let x = w - 1; x >= 0; x--) {
      const i = y * w + x;
      depth[i] = Math.min(
        depth[i],
        x < w - 1 ? depth[i + 1] + 1 : 64,
        y < h - 1 ? depth[i + w] + 1 : 64,
      );
    }
  const original = a.slice();
  const offsets = [-1, 0, 1];
  for (let i = 0; i < n; i++) {
    if (depth[i] > 24 || original[i] < 0.015) continue;
    const x = i % w,
      y = Math.floor(i / w),
      r = rgb[3 * i],
      g = rgb[3 * i + 1],
      b = rgb[3 * i + 2];
    let near = Infinity,
      back = Infinity,
      core = Infinity,
      front = -1,
      bg = -1;
    let continuation = Infinity,
      similar = Infinity,
      inside = -1;
    for (const dx of offsets)
      for (const dy of offsets) {
        if (!dx && !dy) continue;
        for (let k = 1; k <= 30; k += k < 5 ? 1 : k < 12 ? 2 : 4) {
          const xx = x + k * dx,
            yy = y + k * dy;
          if (xx < 0 || xx >= w || yy < 0 || yy >= h) break;
          const j = yy * w + xx;
          if (original[j] > 0.055 && original[j] < 0.945) continue;
          const d =
            ((r - rgb[j * 3]) ** 2 +
              (g - rgb[j * 3 + 1]) ** 2 +
              (b - rgb[j * 3 + 2]) ** 2) /
            3;
          if (original[j] < 0.055) {
            if (k >= 12) continuation = Math.min(continuation, d);

            const score = d + 1.2 * k * k;
            if (score < back) {
              back = score;
              bg = j;
            }
          } else {
            const score = d + 0.9 * k * k;
            if (depth[j] >= 3) similar = Math.min(similar, d + 0.08 * k * k);
            if (depth[j] >= 3 && score < near) {
              near = score;
              front = j;
            }
            if (depth[j] >= 18 && score < core) {
              core = score;
              inside = j;
            }
          }
        }
      }
    if (front < 0 || bg < 0) continue;
    let dot = 0,
      norm = 0;
    for (let c = 0; c < 3; c++) {
      const color = rgb[front * 3 + c] - rgb[bg * 3 + c];
      dot += color * (rgb[i * 3 + c] - rgb[bg * 3 + c]);
      norm += color * color;
    }
    const contrast = limit((norm / 3 - 420) / 1300);
    const blend =
      contrast * 0.78 * limit(5 * original[i]) * limit(5 * (1 - original[i]));
    a[i] += blend * (limit(dot / Math.max(1, norm)) - original[i]);
    // A coarse semantic cell can extend past a cuff or cheek. Reject color
    // continuations of the background only with strong, local counterevidence.
    if (original[i] > 0.21 && original[i] < 0.98) {
      if (y > h * 0.36 && original[i] > 0.33 && norm / 3 < 420)
        a[i] = Math.max(a[i], limit(original[i] * 2.2));
      const recover =
        limit((back - similar - 15) / 55) * limit((260 - similar) / 180);
      a[i] += recover * (1 - a[i]) * 0.94;
    }
    if (
      inside >= 0 &&
      y > h * 0.36 &&
      (r + g + b) / 3 + 30 <
        (rgb[inside * 3] + rgb[inside * 3 + 1] + rgb[inside * 3 + 2]) / 3 &&
      original[i] > 0.7 &&
      back < core / 3
    ) {
      const remove =
        limit((core - back - 720) / 1020) *
        limit((760 - back) / 300) *
        limit((22 - depth[i]) / 6) *
        limit((330 - continuation) / 180);
      a[i] *= 1 - remove;
    }
  }
  // Suppress isolated changes without blurring the original contour.
  const detail = a.slice();
  for (let y = 2; y < h - 2; y++)
    for (let x = 2; x < w - 2; x++) {
      const i = y * w + x;
      if (depth[i] > 23 || original[i] < 0.04 || y < h * 0.35) continue;
      let total = 0,
        weight = 0;
      for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++) {
          const j = i + dy * w + dx;
          if (original[j] < 0.04) continue;
          const diff = Math.abs(rgb[3 * i + 1] - rgb[3 * j + 1]);
          const k = 1 / (1 + (diff / 16) ** 2);
          total += k * (detail[j] - original[j]);
          weight += k;
        }
      const delta = total / weight;
      a[i] = limit(
        original[i] + (delta < 0 ? Math.min(0, delta * 2.2 + 0.35) : delta),
      );
    }
}
