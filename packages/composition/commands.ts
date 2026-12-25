import type { CaptionDocument, CaptionWord } from "../templates";
export type Op =
  | "split"
  | "merge"
  | "delete"
  | "duplicate"
  | "paste"
  | "move"
  | "left"
  | "right";
export function command(
  doc: CaptionDocument,
  indices: number[],
  op: Op,
  ms: number,
  duration: number,
  clipboard?: CaptionWord[],
  lane?: "front" | "behind",
) {
  const words = doc.words.slice(),
    ids = [...new Set(indices)].sort((a, b) => a - b),
    i = ids[0],
    j = ids.at(-1)!,
    first = words[i],
    last = words[j];
  const picked = ids.map((k) => words[k]);
  const next = (items: CaptionWord[], selection: number[]) => ({
    doc: { ...doc, words: items },
    ids: selection,
  });
  const clone = (w: CaptionWord) => ({
    ...w,
    id: crypto.randomUUID(),
    sourceId: w.sourceId ?? w.id,
  });
  if (op === "delete") {
    if (ids.length === words.length)
      throw Error("Keep at least one caption word.");
    const set = new Set(ids);
    return next(
      words.filter((_, n) => !set.has(n)),
      [Math.min(i, words.length - ids.length - 1)],
    );
  }
  if (op === "split") {
    const k = ids.find((n) => words[n].startMs < ms && words[n].endMs > ms);
    if (k === undefined)
      throw Error("Place the playhead inside a selected word.");
    const w = words[k],
      chars = Array.from(
        new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(
          w.text,
        ),
        (part) => part.segment,
      );
    const at = Math.max(
      1,
      Math.min(
        chars.length - 1,
        Math.round((chars.length * (ms - w.startMs)) / (w.endMs - w.startMs)),
      ),
    );
    words.splice(
      k,
      1,
      { ...w, endMs: ms, text: chars.slice(0, at).join("").trim() || w.text },
      {
        ...clone(w),
        startMs: ms,
        text: chars.slice(at).join("").trim() || w.text,
        boundary: "auto",
      },
    );
    return next(words, [k + 1]);
  }
  if (op === "merge") {
    const end = i === j ? j + 1 : j;
    if (!words[end] || j - i + 1 !== ids.length)
      throw Error("Select neighboring words to merge.");
    const text = words
      .slice(i, end + 1)
      .map((w) => w.text)
      .join(" ");
    if (text.length > 512) throw Error("Merge fewer words.");
    words.splice(i, end - i + 1, { ...first, text, endMs: words[end].endMs });
    return next(words, [i]);
  }
  if (op === "paste" || op === "duplicate") {
    const source = op === "paste" ? clipboard : picked;
    if (!source?.length) throw Error("Copy words first.");
    const length = source.at(-1)!.endMs - source[0].startMs;
    let start = op === "paste" ? ms : last.endMs;
    for (const w of words)
      if (start < w.endMs && start + length > w.startMs) start = w.endMs;
    if (start + length > duration)
      throw Error(
        "No room after this point. Trim a block or use an earlier gap.",
      );
    const copies = source.map((w) => ({
      ...clone(w),
      startMs: start + w.startMs - source[0].startMs,
      endMs: start + w.endMs - source[0].startMs,
    }));
    const all = words.concat(copies).sort((a, b) => a.startMs - b.startMs);
    return next(
      all,
      copies.map((w) => all.indexOf(w)),
    );
  }
  const set = new Set(ids);
  let delta = Math.round(ms);
  if (op === "move") {
    // Allow dragging a single clip through other words into an open interval.
    if (
      ids.length === 1 &&
      (first.startMs + delta >= (words[i + 1]?.endMs ?? Infinity) ||
        first.endMs + delta <= (words[i - 1]?.startMs ?? -Infinity))
    ) {
      const target = {
        ...first,
        startMs: first.startMs + delta,
        endMs: first.endMs + delta,
        ...(lane
          ? { styleOverride: { ...first.styleOverride, layer: lane } }
          : {}),
      };
      if (
        target.startMs >= 0 &&
        target.endMs <= duration &&
        words.every(
          (v, n) =>
            i === n || v.endMs <= target.startMs || v.startMs >= target.endMs,
        )
      ) {
        words[i] = target;
        words.sort((a, b) => a.startMs - b.startMs);
        return next(words, [words.indexOf(target)]);
      }
    }
    for (const k of ids) {
      if (!set.has(k - 1))
        delta = Math.max(delta, (words[k - 1]?.endMs ?? 0) - words[k].startMs);
      if (!set.has(k + 1))
        delta = Math.min(
          delta,
          (words[k + 1]?.startMs ?? duration) - words[k].endMs,
        );
    }
    for (const k of ids) {
      const w = words[k];
      words[k] = {
        ...w,
        startMs: w.startMs + delta,
        endMs: w.endMs + delta,
        ...(lane ? { styleOverride: { ...w.styleOverride, layer: lane } } : {}),
      };
    }
  } else if (op === "left")
    words[i] = {
      ...first,
      startMs: Math.min(
        first.endMs - 1,
        Math.max(words[i - 1]?.endMs ?? 0, first.startMs + delta),
      ),
    };
  else
    words[j] = {
      ...last,
      endMs: Math.max(
        last.startMs + 1,
        Math.min(words[j + 1]?.startMs ?? duration, last.endMs + delta),
      ),
    };
  return next(words, ids);
}
