import type { CaptionWord, Template } from "../templates";
export type Cue = {
  lines: CaptionWord[][];
  start: number;
  end: number;
  focus: string;
  highlights?: string[];
};
const unit =
  /^(?:sq\.?|ft²?|sqm|bhk|beds?|baths?|acres?|crores?|lakhs?|million|k|m²|feet|dollars?|rupees?)[.,!?]?$/i;
export function cues(words: CaptionWord[], t: Template) {
  const groups: Cue[] = [];
  let lines: CaptionWord[][] = [];
  const current = () => lines.at(-1);
  function flush() {
    const all = lines.flat();
    if (!all.length) return;
    const candidates = all.filter(
      (w) => (w.styleOverride?.emphasis ?? w.emphasis) !== false,
    );
    const focus =
      candidates.find((w) => w.styleOverride?.emphasis ?? w.emphasis) ??
      candidates.find((w) => /\d/.test(w.text)) ??
      candidates.reduce<CaptionWord | undefined>(
        (best, w) => (!best || w.text.length > best.text.length ? w : best),
        undefined,
      );
    groups.push({
      lines,
      start: all[0].startMs,
      end: all.at(-1)!.endMs,
      focus: focus?.id ?? "",
      highlights:
        t.treatment && t.mode !== "split" && t.mode !== "build"
          ? lines[Math.min(lines.length - 1, t.treatment.focus)].map(
              (w) => w.id,
            )
          : undefined,
    });
    lines = [];
  }
  for (let i = 0; i < words.length; i++) {
    const w = words[i],
      prev = words[i - 1];
    const fact = t.grouping === "fact",
      pair =
        fact &&
        /\d/.test(w.text) &&
        unit.test(words[i + 1]?.text ?? "") &&
        words[i + 1].boundary !== "break" &&
        words[i + 1].startMs - w.endMs < 500;
    const manualBreak = w.boundary === "break";
    if (
      current() &&
      (t.grouping === "word" ||
        w.startMs - prev.endMs >= 500 ||
        (w.boundary !== "join" &&
          (/[.!?।]$/.test(prev.text) ||
            (fact &&
              (/\d/.test(w.text) ||
                w.startMs - lines[0][0].startMs >= t.maxDurationMs)))))
    )
      flush();
    if (
      !current() ||
      manualBreak ||
      (w.boundary !== "join" &&
        current()!.length + (pair ? 2 : 1) > t.layout.wordsPerLine)
    ) {
      if (lines.length === t.layout.maxLines) flush();
      lines.push([]);
    }
    current()!.push(w);
    if (pair) current()!.push(words[++i]);
  }
  flush();
  if (t.maxDurationMs)
    groups.forEach((cue, i) => {
      cue.end = Math.min(
        groups[i + 1]?.start ?? Infinity,
        cue.start + t.maxDurationMs,
      );
    });
  return groups;
}
export function cueAt(groups: Cue[], ms: number) {
  let low = 0,
    high = groups.length;
  while (low < high) {
    const mid = (low + high) >>> 1;
    if (groups[mid].start <= ms) low = mid + 1;
    else high = mid;
  }
  const cue = groups[low - 1];
  return cue && ms < cue.end ? cue : null;
}
const clamp = (n: number) => Math.min(1, Math.max(0, n));
export function motion(t: Template, c: Cue, ms: number) {
  const a = t.animation,
    half = (c.end - c.start) / 2;
  const time = a.enterMs
    ? clamp((ms - c.start) / Math.min(half, a.enterMs))
    : 1;
  const p = a.easing === "linear" ? time : 1 - (1 - time) ** 3;
  const exit =
    a.out === "fade" && a.exitMs
      ? clamp((c.end - ms) / Math.min(half, a.exitMs))
      : 1;
  const primitives = {
    cut: {},
    fade: { opacity: p },
    rise: { y: (1 - p) * 0.35, opacity: p },
    slide: { x: (p - 1) * 0.6, opacity: p },
    pop: {
      scale:
        time < 0.65
          ? 0.82 + 0.27 * (1 - (1 - time / 0.65) ** 3)
          : 1 + 0.09 * ((1 - time) / 0.35) ** 3,
    },
    scale: { scale: 0.9 + 0.1 * p },
    blur: { blur: 12 * (1 - p), opacity: p },
  };
  const m = { opacity: 1, scale: 1, x: 0, y: 0, blur: 0, ...primitives[a.in] };
  return { ...m, opacity: m.opacity * exit };
}
