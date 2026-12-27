import { refineEdges } from "./edge";
import { InferenceSession, Tensor } from "onnxruntime-node";
import { createHash, randomUUID } from "node:crypto";
import { readFile, writeFile, mkdir, rename } from "node:fs/promises";
import { resolve } from "node:path";
// PP-HumanSeg, PaddlePaddle Authors, supplied by OpenCV Zoo (Apache-2.0).
const url =
  "https://media.githubusercontent.com/media/opencv/opencv_zoo/25f423d0e04c31a17254620e58febd7386da523b/models/human_segmentation_pphumanseg/human_segmentation_pphumanseg_2023mar.onnx";
const digest =
  "552d8a984054e59b5d773d24b9b12022b22046ceb2bbc4c9aaeaceb36a9ddf24";
const valid = (buf: Buffer) =>
  createHash("sha256").update(buf).digest("hex") === digest;
export async function personModel() {
  const dir = resolve(process.env.MASK_MODEL_DIR || ".local/models");
  const file = resolve(dir, "pphumanseg.onnx");
  let data = await readFile(file).catch(() => Buffer.alloc(0));
  if (!valid(data)) {
    const res = await fetch(url, { signal: AbortSignal.timeout(45000) });
    if (!res.ok) throw Error("Person model unavailable");
    data = Buffer.from(await res.arrayBuffer());
    if (!valid(data)) throw Error("Invalid person model");
    await mkdir(dir, { recursive: true });
    const tmp = file + randomUUID();
    await writeFile(tmp, data);
    await rename(tmp, file);
  }
  return InferenceSession.create(data, { intraOpNumThreads: 2 });
}
const side = 192,
  area = side * side;
// The semantic model has fewer samples than the matte. Spread its support
// locally, never the output alpha. Keep the smaller halo near the hairline.
function supportMap(scores: Float32Array, radius: number) {
  const xPass = new Float32Array(area),
    result = new Float32Array(area);
  for (let y = 0; y < side; y++)
    for (let x = 0; x < side; x++) {
      const j = y * side + x;
      for (
        let k = Math.max(-x, -radius);
        k <= Math.min(side - x - 1, radius);
        k++
      )
        xPass[j] = Math.max(xPass[j], scores[j + k]);
    }
  for (let y = 0; y < side; y++)
    for (let x = 0; x < side; x++) {
      const j = y * side + x;
      for (
        let k = Math.max(-y, -radius);
        k <= Math.min(side - y - 1, radius);
        k++
      )
        result[j] = Math.max(result[j], xPass[j + k * side]);
    }
  return result;
}
export async function segmentPerson(
  session: InferenceSession,
  rgb: Uint8Array,
  w: number,
  h: number,
  mirror = false,
) {
  const input = new Float32Array(area * 3);
  for (let y = 0; y < side; y++) {
    const fy = ((y + 0.5) * h) / side - 0.5,
      iy = Math.max(0, Math.floor(fy)),
      ty = Math.max(0, fy - iy),
      dy = iy + 1 < h ? 3 * w : 0;
    for (let x = 0; x < side; x++) {
      const fx = ((x + 0.5) * w) / side - 0.5,
        ix = Math.max(0, Math.floor(fx)),
        tx = Math.max(0, fx - ix),
        dx = ix + 1 < w ? 3 : 0;
      for (let c = 0; c < 3; c++) {
        const p = 3 * (iy * w + ix) + c;
        const top = rgb[p] * (1 - tx) + rgb[p + dx] * tx,
          bottom = rgb[p + dy] * (1 - tx) + rgb[p + dy + dx] * tx;
        input[y * side + (mirror ? side - 1 - x : x) + c * area] =
          (top + (bottom - top) * ty) / 127.5 - 1;
      }
    }
  }
  const result = await session.run({
    x: new Tensor("float32", input, [1, 3, side, side]),
  });
  return (result[session.outputNames[0]].data as Float32Array).subarray(area);
}
/** Evaluate both orientations at the same timestamp. A mirrored view can
 * recover a hand entering at the edge without pulling pixels from other frames. */
export async function personSupport(
  session: InferenceSession,
  rgb: Uint8Array,
  w: number,
  h: number,
) {
  const base = await segmentPerson(session, rgb, w, h);
  const flip = await segmentPerson(session, rgb, w, h, true);
  for (let y = 0; y < side; y++)
    for (let x = 0; x < side; x++) {
      const k = y * side + x;
      base[k] = Math.max(base[k], flip[y * side + side - 1 - x] * 0.88);
    }
  return base;
}
/** Keep MODNet's hair and finger detail, but reject regions that the semantic
 * model classifies as scenery. Both inputs describe the same presentation frame. */
export function refinePerson(
  alpha: Float32Array,
  semantic: Float32Array,
  w: number,
  h: number,
  rgb?: Uint8Array,
) {
  const n = w * h;
  if (alpha.length !== n || semantic.length !== area)
    throw Error("Invalid mask dimensions");
  const confidence = new Float32Array(n);
  let supported = 0,
    foreground = 0,
    first = -1;
  for (let y = 0; y < h; y++) {
    const fy = Math.max(0, ((y + 0.5) * side) / h - 0.5),
      iy = Math.floor(fy),
      ty = fy - iy;
    const dy = iy + 1 < side ? side : 0;
    let row = 0;
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (alpha[i] <= 0.06) continue;
      const fx = Math.max(0, ((x + 0.5) * side) / w - 0.5),
        ix = Math.floor(fx),
        tx = fx - ix;
      const j = iy * side + ix,
        dx = ix + 1 < side ? 1 : 0;
      const p = semantic[j] * (1 - tx) + semantic[j + dx] * tx,
        q = semantic[j + dy] * (1 - tx) + semantic[j + dy + dx] * tx;
      const score = (confidence[i] = p + (q - p) * ty);
      if (alpha[i] > 0.6) {
        foreground++;
        if (score > 0.7) {
          supported++;
          row++;
        }
      }
    }
    if (first < 0 && row > w * 0.04) first = y;
  }
  // Failed or nearly empty semantic detections must not erase a valid matte.
  if (first < 0 || supported < foreground * 0.35) return;
  const upper = (first + h * 0.2) * w;
  const hair = supportMap(semantic, 1),
    fingers = supportMap(semantic, 4);
  for (let i = 0; i < n; i++) {
    if (alpha[i] < 0.06) continue;
    const j =
      Math.floor(((Math.floor(i / w) + 0.5) * side) / h) * side +
      Math.floor((((i % w) + 0.5) * side) / w);
    if (i < upper) confidence[i] = Math.max(confidence[i], hair[j] * 0.86);
    else if (i < n * 0.76)
      confidence[i] = Math.max(confidence[i], fingers[j] * 0.24);
    else confidence[i] = Math.max(confidence[i], hair[j] * 0.59);
  }
  // Semantic segmentation sometimes separates an outstretched hand from a
  // light sleeve. Preserve a continuous MODNet run between two supported
  // points or out to the frame edge. Never join across empty space.
  for (let y = Math.ceil(upper / w); y < h; y++) {
    let start = -1;
    let leftEdge = true;
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (alpha[i] < 0.35) {
        start = -1;
        leftEdge = false;
        continue;
      }
      if (confidence[i] < 0.45) continue;
      if (
        (start >= 0 && x - start < w * 0.26) ||
        (leftEdge && x < w * 0.5 && i < n * 0.75)
      )
        for (let k = start + 1; k < x; k++)
          confidence[y * w + k] = Math.max(0.45, confidence[y * w + k]);
      start = x;
    }
    if (start >= 0 && w - start < w * 0.5 && y < h * 0.75)
      for (let x = start + 1; x < w; x++)
        confidence[y * w + x] = Math.max(0.45, confidence[y * w + x]);
  }
  // Continue a verified sleeve across adjacent scan lines, bounded by
  // MODNet's contour. A horizontal arm may have support on only a few rows.
  // Never extend across transparent finger gaps or into disconnected props.
  const reach = Math.ceil(h * 0.046);
  for (let x = 0; x < w; x++) {
    if (x > w * 0.37 && x < w * 0.63) continue;
    const top = Math.ceil(upper / w),
      bottom = Math.floor(h * 0.86);
    const support = new Uint8Array(h);
    for (let y = top; y < bottom; y++) {
      const i = y * w + x;
      if (confidence[i] >= 0.44 && alpha[i] > 0.65) support[y] = 1;
    }
    for (const step of [-1, 1]) {
      let distance = reach + 1;
      for (
        let y = step === 1 ? top : bottom - 1;
        y >= top && y < bottom;
        y += step
      ) {
        const i = y * w + x;
        if (alpha[i] < 0.27) distance = reach + 1;
        else if (support[y]) distance = 0;
        else distance++;
        if (distance <= reach)
          confidence[i] = Math.max(
            confidence[i],
            0.56 * Math.min(1, (reach - distance + 1) / 4),
          );
      }
    }
  }
  for (let i = 0; i < n; i++) {
    const t = Math.min(
      1,
      Math.max(
        0,
        i < upper
          ? (confidence[i] - 0.53) / 0.22
          : i < n * 0.75
            ? (confidence[i] - 0.015) / 0.12
            : (confidence[i] - 0.2) / 0.32,
      ),
    );
    alpha[i] *= t * t * (3 - 2 * t);
  }
  if (rgb) refineEdges(alpha, rgb, w, h);
  // Discard isolated flecks. Keep other people and well supported detached hands.
  const seen = new Uint8Array(n),
    queue = new Int32Array(n);
  function visit(i: number, end: number) {
    if (!seen[i] && alpha[i] > 0.06) {
      seen[i] = 1;
      queue[end++] = i;
    }
    return end;
  }
  for (let i = 0; i < n; i++) {
    if (seen[i] || alpha[i] <= 0.06) continue;
    let end = visit(i, 0),
      strong = 0;
    for (let k = 0; k < end; k++) {
      const j = queue[k];
      if (confidence[j] > 0.8 && alpha[j] > 0.55) strong++;
      if (j >= w) end = visit(j - w, end);
      if (j + w < n) end = visit(j + w, end);
      if (j % w) end = visit(j - 1, end);
      if (j % w !== w - 1) end = visit(j + 1, end);
    }
    if (
      end < n * 0.00019 ||
      (end < n * 0.015 && strong < Math.max(5, end * 0.15))
    )
      for (let k = 0; k < end; k++) alpha[queue[k]] = 0;
  }
}
