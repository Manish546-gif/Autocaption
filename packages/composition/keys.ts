import type { CaptionWord, Point } from "../templates";
export function sampleKey(w: CaptionWord, ms: number) {
  const list = w.keyframes;
  if (!list?.length) return;
  const at = (ms - w.startMs) / (w.endMs - w.startMs);
  const i = list.findIndex((k) => k.at >= at);
  if (i < 1) return i === 0 ? list[0] : list[list.length - 1];
  const a = list[i - 1],
    b = list[i],
    u = (at - a.at) / (b.at - a.at);
  const t =
    a.easing === "linear"
      ? u
      : a.easing === "ease"
        ? u * u * (3 - 2 * u)
        : a.easing === "spring"
          ? 1 - Math.cos(u * 10) * (1 - u) ** 3
          : 1 - (1 - u) ** 3;
  const lerp = (x: number, y: number) => x + (y - x) * t;
  const color =
    "#" +
    [1, 3, 5]
      .map((j) =>
        Math.max(
          0,
          Math.min(
            255,
            Math.round(
              lerp(
                parseInt(a.color.slice(j, j + 2), 16),
                parseInt(b.color.slice(j, j + 2), 16),
              ),
            ),
          ),
        )
          .toString(16)
          .padStart(2, "0"),
      )
      .join("");
  return {
    at,
    x: lerp(a.x, b.x),
    y: lerp(a.y, b.y),
    scale: Math.max(0.1, lerp(a.scale, b.scale)),
    rotate: lerp(a.rotate, b.rotate),
    opacity: Math.max(0, Math.min(1, lerp(a.opacity, b.opacity))),
    color,
    easing: a.easing,
  } satisfies Point;
}
export function keyTransform(k?: Point) {
  return k
    ? "translate(" +
        k.x +
        "px," +
        k.y +
        "px) rotate(" +
        k.rotate +
        "deg) scale(" +
        k.scale +
        ") "
    : "";
}
