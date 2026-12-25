import { references } from "../templates/references";
import { weight } from "../templates/fonts";
import {
  templates,
  type CaptionWord,
  type WordStyle,
  type Template,
} from "../templates";
import { entries, exits, loops, type Modifier } from "./effects";
import type { Cue } from "./timeline";
const aliases = {
  fade: "fade",
  rise: "slide-up",
  slide: "slide-side",
  pop: "pop",
  blur: "blur-in",
  scale: "scale-in",
  cut: "none",
} as const;
export function mergeStyle(base: WordStyle, patch: WordStyle): WordStyle {
  const next = { ...base, ...patch };
  for (const k of ["font", "colors", "animation", "transform"] as const)
    if (patch[k] || base[k])
      Object.assign(next, { [k]: { ...base[k], ...patch[k] } });
  for (const item of [next.font, next.colors, next.animation, next.transform])
    if (item)
      for (const [key, value] of Object.entries(item))
        if (value === undefined) Reflect.deleteProperty(item, key);
  return next;
}
export function effectiveStyle(w: CaptionWord): WordStyle {
  if (!w.mixStyle) return w.styleOverride ?? {};
  const merged = mergeStyle(w.mixStyle, w.styleOverride ?? {});
  if (w.emphasis !== undefined && w.styleOverride?.emphasis === undefined)
    merged.emphasis = w.emphasis;
  return merged;
}
export function resolveStyle(
  global: Template,
  w: CaptionWord,
  focus: string,
  highlights?: string[],
) {
  const o = effectiveStyle(w);
  const local = o.templateId && templates.find((t) => t.id === o.templateId);
  const t = local || global;
  const study = references.get(t.id);
  const hero =
    o.emphasis ??
    w.emphasis ??
    (t.highlight === "emphasis" &&
      (highlights ? highlights.includes(w.id) : w.id === focus) &&
      (!!study ||
        t.grouping !== "word" ||
        /\d/.test(w.text) ||
        w.text.length >= 6));
  const a = t.animation;
  const display =
    study && hero && t.font.family === study.body
      ? study.display
      : t.font.family;
  const entry = study && (t.mode !== "split" || hero) ? study.entry : undefined;
  return {
    study,
    mode: t.mode,
    activeLook: t.treatment?.look ?? "none",
    hero,
    highlight: t.highlight,
    emphasisScale: t.emphasisScale,
    font: {
      ...t.font,
      ...(display !== t.font.family
        ? { family: display, weight: weight[display] }
        : {}),
      letterSpacing: -0.025,
      italic:
        (!study || ["Crazy", "Crazy 2", "Perfect"].includes(study.name)) &&
        t.treatment?.focus === 1 &&
        t.layout.maxLines === 3 &&
        !hero,
      ...o.font,
    },
    colors: {
      ...t.colors,
      glow: t.colors.highlight,
      gradient: "#a878ff",
      ...o.colors,
    },
    fixedColor: !!o.colors?.text,
    stroke: o.stroke ?? t.stroke,
    shadow: o.shadow ?? t.shadow,
    look:
      o.look ??
      ((hero || t.mode === "build") && t.treatment
        ? t.treatment.look
        : local && t.background === "box"
          ? "sticker"
          : "none"),
    layer: o.layer ?? "front",
    transform: { x: 0, y: 0, scale: 1, rotate: 0, skew: 0, ...o.transform },
    animation: {
      in:
        entry ??
        ((hero || t.mode === "build") && t.treatment
          ? t.treatment.entry
          : local
            ? aliases[a.in]
            : ("none" as const)),
      out: local && a.out === "fade" ? ("fade" as const) : ("none" as const),
      loop: "none" as const,
      easing: a.easing,
      durationMs: local || study ? a.enterMs : 240,
      delayMs: 0,
      exitMs: local ? a.exitMs : 150,
      periodMs: 950,
      intensity: 1,
      ...o.animation,
    },
  };
}
export type Resolved = ReturnType<typeof resolveStyle>;
export function emphasisIds(groups: Cue[], t: Template) {
  return new Set(
    groups.flatMap((g) =>
      g.lines
        .flat()
        .filter((w) => resolveStyle(t, w, g.focus, g.highlights).hero)
        .map((w) => w.id),
    ),
  );
}
const clamp = (n: number) => Math.min(1, Math.max(0, n));
export function wordMotion(s: Resolved, w: CaptionWord, ms: number) {
  const a = s.animation,
    len = w.endMs - w.startMs,
    delay = Math.min(a.delayMs, len * 0.65),
    elapsed = ms - w.startMs - delay;
  const p = clamp(
    elapsed / Math.max(1, Math.min(a.durationMs, (len - delay) * 0.65)),
  );
  const eased =
    a.easing === "linear"
      ? p
      : a.easing === "ease-out"
        ? 1 - (1 - p) ** 3
        : a.easing === "spring"
          ? clamp(1 - Math.cos(9 * p) * (1 - p) ** 3)
          : p * p * (3 - 2 * p);
  const q = clamp(
    (w.endMs - ms) / Math.max(1, Math.min(a.exitMs, (len - delay) * 0.35)),
  );
  const t = (Math.max(0, elapsed) * 2 * Math.PI) / a.periodMs;
  const entry: Modifier = entries[a.in](
    a.durationMs ? eased : Number(elapsed >= 0),
    t,
    s.colors.glow,
  );
  const exit: Modifier = exits[a.out](
    a.exitMs ? q : Number(ms < w.endMs),
    t,
    s.colors.glow,
  );
  const loop: Modifier = loops[a.loop](Math.sin(t), t, s.colors.glow);
  const parts = [entry, exit, loop];
  const sum = (k: "x" | "y" | "rotate" | "skew" | "scale" | "blur", base = 0) =>
    base + a.intensity * parts.reduce((v, r) => v + (r[k] ?? base) - base, 0);
  const b = s.transform;
  const visible =
    ((a.in === "none" && !delay) || elapsed >= 0) &&
    (a.out === "none" || ms < w.endMs);
  return {
    opacity: visible ? (entry.opacity ?? 1) * (exit.opacity ?? 1) : 0,
    shadow: entry.shadow ?? loop.shadow,
    blur: sum("blur"),
    reveal: entry.reveal,
    progress: clamp(elapsed / Math.max(1, Math.min(a.durationMs, len))),
    transform:
      "translate(" +
      b.x +
      "px," +
      b.y +
      "px) translate(" +
      sum("x") +
      "em," +
      sum("y") +
      "em) rotate(" +
      (b.rotate + sum("rotate")) +
      "deg) skewX(" +
      (b.skew + sum("skew")) +
      "deg) rotateX(" +
      (entry.flip ?? 0) +
      "deg) scale(" +
      Math.max(0.001, b.scale * sum("scale", 1)) +
      ")",
  };
}
