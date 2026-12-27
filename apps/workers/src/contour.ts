const clamp = (n: number) => Math.min(1, Math.max(0, n));
// Same-frame color guidance. A thin strand or finger can have a strong
// color boundary even when the segmentation network has rounded it away.
// Estimate the local foreground/background colors only in a narrow trimap.
export function contour(
  alpha: Float32Array,
  rgb: Uint8Array,
  w: number,
  h: number,
) {
  if (alpha.length !== w * h || rgb.length !== w * h * 3)
    throw Error("Invalid contour input");
  const src = alpha.slice(),
    n = w * h;
  const low = new Uint8Array(n),
    high = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    low[i] = src[i] < 0.14 ? 0 : 64;
    high[i] = src[i] > 0.8 ? 0 : 64;
  }
  for (const d of [low, high]) {
    for (let i = 0; i < n; i++)
      d[i] = Math.min(
        d[i],
        i % w ? d[i - 1] + 1 : 64,
        i >= w ? d[i - w] + 1 : 64,
      );
    for (let i = n - 1; i >= 0; i--)
      d[i] = Math.min(
        d[i],
        i % w < w - 1 ? d[i + 1] + 1 : 64,
        i + w < n ? d[i + w] + 1 : 64,
      );
  }
  for (let i = 0; i < n; i++) {
    const upper = i < n * 0.36,
      radius = upper ? 5 : 8;
    if (low[i] > radius || high[i] > radius) continue;
    const x = i % w,
      y = Math.floor(i / w);
    let fr = 0,
      fg = 0,
      fb = 0,
      fw = 0,
      br = 0,
      bg = 0,
      bb = 0,
      bw = 0;
    for (
      let v = Math.max(0, y - radius);
      v <= Math.min(h - 1, y + radius);
      v++
    ) {
      for (
        let u = Math.max(0, x - radius);
        u <= Math.min(w - 1, x + radius);
        u++
      ) {
        const j = v * w + u,
          k = 1 / (9 + (v - y) ** 2 + (u - x) ** 2);
        if (src[j] > 0.85 && low[j] >= 2) {
          fr += k * rgb[3 * j];
          fg += k * rgb[3 * j + 1];
          fb += k * rgb[3 * j + 2];
          fw += k;
        }
        if (src[j] < 0.09 && high[j] >= 2) {
          br += k * rgb[3 * j];
          bg += k * rgb[3 * j + 1];
          bb += k * rgb[3 * j + 2];
          bw += k;
        }
      }
    }
    if (fw < 0.12 || bw < 0.12) continue;
    br /= bw;
    bg /= bw;
    bb /= bw;
    fr = fr / fw - br;
    fg = fg / fw - bg;
    fb = fb / fw - bb;
    const r = rgb[i * 3] - br,
      g = rgb[i * 3 + 1] - bg,
      b = rgb[i * 3 + 2] - bb;
    // Chroma stays more stable than brightness on a bent finger. Use the
    // local color difference, never a fixed skin color or brightness threshold.
    if (
      !upper &&
      (fg > 36 || fg < -36) &&
      Math.abs(g) < 13 &&
      Math.abs(r) < 18 &&
      Math.abs(b) < 18 &&
      low[i] < 7 &&
      high[i] === 0
    ) {
      alpha[i] *= clamp((Math.abs(g) - 5) / 8);
      continue;
    }
    const cr = fr - fg,
      cb = fb - fg,
      chroma = cr * cr + cb * cb;
    if (!upper && chroma > 28) {
      const t = ((r - g) * cr + (b - g) * cb) / chroma;
      const match = (r - g - cr * t) ** 2 + (b - g - cb * t) ** 2;
      const k = clamp((chroma - 28) / 55) * clamp((95 - match) / 68);
      if (t > 0.55 && high[i] <= 5 && Math.abs(g - fg) < 70)
        alpha[i] = Math.max(src[i], clamp((t - 0.38) * 3) * k);
      if (t < 0.23 && low[i] <= 7 && Math.abs(g) < 32)
        alpha[i] = Math.min(src[i], 1 - clamp((0.3 - t) * 5) * k);
      continue;
    }
    if (!upper && (low[i] > 3 || high[i] > 3 || src[i] > 0.8 || src[i] < 0.05))
      continue;
    const norm = fr * fr + fg * fg + fb * fb;
    if (norm < 950) continue;
    const p = clamp((r * fr + g * fg + b * fb) / norm);
    const err = ((r - p * fr) ** 2 + (g - p * fg) ** 2 + (b - p * fb) ** 2) / 3;
    const distance = p > src[i] ? high[i] : low[i];
    const strength =
      clamp((norm - 950) / 2600) *
      clamp((radius + 1 - distance) / 3) *
      clamp((800 - err) / 520);
    const target = upper ? p : clamp((p - 0.14) / 0.72);
    alpha[i] = src[i] + (target - src[i]) * strength * (upper ? 0.72 : 0.46);
  }
  // Smooth tiny islands only across neighbors of similar source color.
  const detail = alpha.slice();
  for (let y = 2; y < h - 2; y++)
    for (let x = 2; x < w - 2; x++) {
      const i = y * w + x;
      if (low[i] > 6 || high[i] > 5) continue;
      let sum = 0,
        weight = 0;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const j = i + dy * w + dx;
          const k =
            1 /
            (1 +
              ((rgb[i * 3] - rgb[j * 3]) ** 2 +
                (rgb[i * 3 + 1] - rgb[j * 3 + 1]) ** 2 +
                (rgb[i * 3 + 2] - rgb[j * 3 + 2]) ** 2) /
                350);
          sum += k * detail[j];
          weight += k;
        }
      alpha[i] = clamp(0.4 * alpha[i] + (0.6 * sum) / weight);
    }
}
