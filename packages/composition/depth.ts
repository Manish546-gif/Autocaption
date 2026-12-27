import { references } from "../templates/references";
import type { CaptionDocument } from "../templates";
import { cues } from "./timeline";

// Prefer the two display slots, but avoid giving a full title to a connective.
export function estateSlots(words: CaptionDocument["words"]) {
  const connective =
    /^(the|for|at|on|with|from|to|of|a|an|it|and|if|in|by|who|is|as|or|that|this|was|are|but)[.,!?]*$/i;
  const explicit = words.findIndex(
    (w) => w.styleOverride?.emphasis ?? w.emphasis,
  );
  const available = (i: number) =>
    words[i] &&
    !connective.test(words[i].text) &&
    words[i].styleOverride?.emphasis !== false;
  const first = explicit >= 0 ? explicit : ([3, 2, 1, 0].find(available) ?? 3);
  return [first, ...(first < 5 && available(5) ? [5] : [])];
}
// Materialize the preset once so later edits and timeline moves always win.
export function applyDepthPreset(doc: CaptionDocument): CaptionDocument {
  const rule = doc.template.depthEffect;
  if (!rule.enabled || rule.behindWords === "manual") return doc;
  const behind = new Set<string>();
  for (const g of cues(doc.words, doc.template)) {
    const words = g.lines.flat();
    if (
      rule.behindWords === "auto" ||
      (doc.template.id === "estate-split" && words.length < 4)
    )
      behind.add(g.focus || words[0].id);
    else
      for (const i of doc.template.id === "estate-split"
        ? estateSlots(words)
        : rule.behindWords)
        if (words[i]) behind.add(words[i].id);
  }
  return {
    ...doc,
    words: doc.words.map((w) =>
      !behind.has(w.id) || w.styleOverride?.layer
        ? w
        : doc.template.mode === "split"
          ? { ...w, mixStyle: { ...w.mixStyle, layer: "behind" } }
          : { ...w, styleOverride: { ...w.styleOverride, layer: "behind" } },
    ),
  };
}

// A switch on a plain caption style must have a visible effect too.
// Keep any existing layer selection, including explicit front-only edits.
export function enableDepth(doc: CaptionDocument): CaptionDocument {
  const enabled = { ...doc, depth: true };
  if (doc.template.depthEffect.enabled) return applyDepthPreset(enabled);
  if (
    doc.words.some(
      (w) => (w.styleOverride?.layer ?? w.mixStyle?.layer) === "behind",
    ) ||
    doc.overlays?.some((o) => o.styleOverride?.layer === "behind")
  )
    return enabled;
  const focus = new Set(
    cues(doc.words, doc.template).map((g) => g.focus || g.lines[0][0].id),
  );
  return {
    ...enabled,
    words: doc.words.map((w) =>
      focus.has(w.id) && !w.styleOverride?.layer
        ? { ...w, mixStyle: { ...w.mixStyle, layer: "behind" as const } }
        : w,
    ),
  };
}

// Older projects created depth titles as ordinary centered text overlays.
// Edited positions and keyframes must continue to follow the user's track.
export function defaultTitle(o: import("../templates").Overlay) {
  return (
    o.kind === "text" &&
    !o.graphic &&
    !o.styleOverride?.font &&
    o.styleOverride?.layer === "behind" &&
    o.x === 50 &&
    o.y === 26 &&
    !o.keyframes?.length &&
    o.color.toLowerCase() === "#ff5247"
  );
}
export function visibleTitles(doc: CaptionDocument, ms: number) {
  const visible = (doc.overlays ?? []).filter(
    (o) => ms >= o.startMs && ms < o.endMs,
  );
  if (!doc.depth || doc.protectWords === false) return visible;
  const active = visible
    .filter(defaultTitle)
    .reduce<(typeof visible)[number] | undefined>(
      (last, next) => (!last || next.startMs >= last.startMs ? next : last),
      undefined,
    );
  return visible.filter((o) => !defaultTitle(o) || o === active);
}
export function withoutRepeatedTitle(
  cue: import("./timeline").Cue,
  title: string,
) {
  const clean = (value: string) => value.toUpperCase().replace(/[.,!?]+$/, "");
  const copy = cue.lines.flat().find((w) => clean(w.text) === clean(title));
  if (!copy) return [cue];
  const lines = cue.lines
    .map((line) => line.filter((w) => w.id !== copy.id))
    .filter((line) => line.length);
  return lines.length ? [{ ...cue, lines }] : [];
}

// Mixed style packs can mark several words in a cue for depth. Render one
// stable headline and one independent caption row without changing the edit.
export function splitCue(cue: import("./timeline").Cue, title?: string) {
  const visible = title ? withoutRepeatedTitle(cue, title)[0] : cue;
  const words = visible?.lines.flat() ?? [];
  const behind = words.filter(
    (w) => (w.styleOverride?.layer ?? w.mixStyle?.layer) === "behind",
  );
  const lower = words.filter((w) => !behind.includes(w));
  const row = (items: typeof words) =>
    items.length ? [{ ...cue, lines: [items] }] : [];
  return { rear: row(behind), front: row(lower) };
}

// Switching the entire video preserves manual word edits. A flat reference
// must not inherit the enabled person mask from the previous depth preset.
export function chooseTemplate(
  doc: CaptionDocument,
  template: CaptionDocument["template"],
  hasMask: boolean,
): CaptionDocument {
  const next = {
    ...doc,
    template,
    mix: undefined,
    words:
      doc.mix || doc.template.mode === "split"
        ? doc.words.map((w) => ({ ...w, mixStyle: undefined }))
        : doc.words,
  };
  if (template.depthEffect.enabled)
    return applyDepthPreset({ ...next, depth: hasMask });
  return references.has(template.id) ||
    doc.mix?.behind ||
    doc.template.mode === "split"
    ? { ...next, depth: false }
    : next;
}
