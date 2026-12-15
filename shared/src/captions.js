import { LIMITS } from "./constants.js";

const GRAPHEME_SEGMENTER =
  typeof Intl !== "undefined" && typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter("en", { granularity: "grapheme" })
    : null;

export function makeId(prefix = "id") {
  const uuid =
    globalThis.crypto && typeof globalThis.crypto.randomUUID === "function"
      ? globalThis.crypto.randomUUID()
      : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}_${uuid.replaceAll("-", "").slice(0, 24)}`;
}

/** Grapheme-aware split so Devanagari vowel signs never detach from letters. */
export function splitGraphemes(text) {
  if (!text) return [];
  if (GRAPHEME_SEGMENTER) {
    return Array.from(GRAPHEME_SEGMENTER.segment(text), (part) => part.segment);
  }
  return Array.from(text);
}

export function splitWords(text) {
  return String(text || "")
    .trim()
    .split(/\s+/u)
    .filter(Boolean);
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function formatTimecode(ms, { withMs = false } = {}) {
  const total = Math.max(0, Math.round(Number(ms) || 0));
  const hours = Math.floor(total / 3600000);
  const minutes = Math.floor((total % 3600000) / 60000);
  const seconds = Math.floor((total % 60000) / 1000);
  const millis = total % 1000;
  const base = `${hours ? `${String(hours).padStart(2, "0")}:` : ""}${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  return withMs ? `${base}.${String(millis).padStart(3, "0")}` : base;
}

export function formatSrtTime(ms) {
  const total = Math.max(0, Math.round(Number(ms) || 0));
  const hours = String(Math.floor(total / 3600000)).padStart(2, "0");
  const minutes = String(Math.floor((total % 3600000) / 60000)).padStart(2, "0");
  const seconds = String(Math.floor((total % 60000) / 1000)).padStart(2, "0");
  const millis = String(total % 1000).padStart(3, "0");
  return `${hours}:${minutes}:${seconds},${millis}`;
}

export function formatDuration(ms) {
  const seconds = Math.max(0, Math.round((Number(ms) || 0) / 1000));
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

export function formatMinutes(seconds) {
  const totalMinutes = Math.floor(Math.max(0, Number(seconds) || 0) / 60);
  const restSeconds = Math.max(0, Math.round(Number(seconds) || 0)) % 60;
  return restSeconds ? `${totalMinutes}m ${restSeconds}s` : `${totalMinutes} min`;
}

export const estimateTokenMinutes = (durationMs) =>
  Math.max(1, Math.ceil((Number(durationMs) || 0) / 60000));

const SENTENCE_END = /[.!?…।]["'”’)\]]?$/u;

export function normalizeWords(input) {
  if (!Array.isArray(input)) return [];
  return input
    .map((word, index) => {
      const startMs = Math.max(0, Math.round(Number(word.startMs ?? word.start ?? 0)));
      const endMs = Math.max(startMs + 40, Math.round(Number(word.endMs ?? word.end ?? startMs + 200)));
      return {
        id: word.id || `w_${index}_${makeId("w").slice(2, 8)}`,
        text: String(word.text ?? word.word ?? "").trim(),
        startMs,
        endMs,
        ...(word.styleOverride && typeof word.styleOverride === "object"
          ? { styleOverride: word.styleOverride }
          : {}),
        ...(typeof word.templateId === "string" ? { templateId: word.templateId } : {}),
        ...(Number.isInteger(word.chunkWordsPerLine)
          ? { chunkWordsPerLine: clamp(word.chunkWordsPerLine, 1, 10) }
          : {}),
        ...(typeof word.layoutId === "string" ? { layoutId: word.layoutId } : {}),
        ...(word.chunkStyleOverride && typeof word.chunkStyleOverride === "object"
          ? { chunkStyleOverride: word.chunkStyleOverride }
          : {}),
        confidence:
          word.confidence === undefined || word.confidence === null
            ? 0.95
            : clamp(Number(word.confidence), 0, 1),
        emphasis: Boolean(word.emphasis),
      };
    })
    .filter((word) => word.text.length > 0)
    .sort((a, b) => a.startMs - b.startMs || a.endMs - b.endMs)
    .map((word, index) => ({ ...word, index }));
}

export function buildCaptionsFromWords(inputWords, options = {}) {
  const words = normalizeWords(inputWords);
  const {
    maxWords = 5,
    maxCharacters = 44,
    maxDurationMs = 3800,
    gapMs = 420,
    tailMs = 120,
  } = options;
  const captions = [];
  let current = [];

  const pushCurrent = () => {
    if (!current.length) return;
    const first = current[0];
    const last = current[current.length - 1];
    const start = first.startMs;
    const end = Math.max(last.endMs, start + 300) + tailMs;
    captions.push({
      id: `cap_${captions.length}`,
      startMs: start,
      endMs: Math.min(end, last.endMs + tailMs),
      words: current.map((word) => ({
        ...word,
        startMs: clamp(word.startMs, start, end),
        endMs: clamp(word.endMs, start, end),
      })),
    });
    current = [];
  };

  for (const word of words) {
    if (current.length) {
      const previous = current[current.length - 1];
      const charCount = current.reduce((sum, item) => sum + item.text.length + 1, 0);
      const duration = word.endMs - current[0].startMs;
      const gap = word.startMs - previous.endMs;
      const endsSentence = SENTENCE_END.test(previous.text);
      if (
        current.length >= maxWords ||
        charCount + word.text.length > maxCharacters ||
        duration > maxDurationMs ||
        gap > gapMs ||
        endsSentence
      ) {
        pushCurrent();
      }
    }
    current.push(word);
    if (SENTENCE_END.test(word.text) && current.length >= 2) pushCurrent();
  }
  pushCurrent();

  return captions.map((caption, index) => {
    const next = captions[index + 1];
    const maxEnd = next ? next.startMs - 20 : caption.endMs;
    return {
      ...caption,
      endMs: Math.max(caption.startMs + 200, Math.min(caption.endMs, maxEnd)),
      words: caption.words.map((word) => ({ ...word, captionId: caption.id })),
    };
  });
}

export function normalizeCaptions(captions) {
  if (!Array.isArray(captions)) return [];
  return captions
    .map((caption, index) => {
      const words = normalizeWords(caption.words || []).map((word) => ({
        ...word,
        captionId: caption.id || `cap_${index}`,
      }));
      if (!words.length) return null;
      const startMs = Math.max(
        0,
        Math.min(Number(caption.startMs) || words[0].startMs, words[0].startMs)
      );
      const endMs = Math.max(
        words[words.length - 1].endMs,
        Math.min(Number(caption.endMs) || words[words.length - 1].endMs, LIMITS.MAX_TIMELINE_MS)
      );
      return {
        id: caption.id || `cap_${index}_${makeId("c").slice(2, 8)}`,
        startMs,
        endMs,
        words,
        ...(typeof caption.templateId === "string" ? { templateId: caption.templateId } : {}),
        ...(caption.styleOverride && typeof caption.styleOverride === "object"
          ? { styleOverride: caption.styleOverride }
          : {}),
        ...(caption.lineOverrides && typeof caption.lineOverrides === "object"
          ? { lineOverrides: caption.lineOverrides }
          : {}),
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.startMs - b.startMs)
    .map((caption, index) => ({
      ...caption,
      id: caption.id || `cap_${index}`,
      words: caption.words.map((word) => ({ ...word, captionId: caption.id || `cap_${index}` })),
    }));
}

export function getCaptionWordPage(words, activeWordId, wordsPerLine, maxLines) {
  const capacity = Math.max(
    1,
    Math.floor(Number(wordsPerLine) || 1) * Math.floor(Number(maxLines) || 1)
  );
  const activeIndex = words.findIndex((word) => word.id === activeWordId);
  const pageStart = Math.floor(Math.max(0, activeIndex) / capacity) * capacity;
  return {
    startIndex: pageStart,
    words: words.slice(pageStart, pageStart + capacity),
  };
}

export function captionsToPlainText(captions) {
  return (captions || [])
    .map((caption) => caption.words.map((word) => word.text).join(" "))
    .join("\n");
}

export function wrapCaptionText(text, maxChars = 42, maxLines = 2) {
  const words = splitWords(text);
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    const rest = lines.slice(maxLines).join(" ");
    kept[maxLines - 1] = `${kept[maxLines - 1]} ${rest}`.trim();
    return kept;
  }
  return lines;
}

export function captionsToSrt(captions, { maxChars = 42, includeSpeaker } = {}) {
  return normalizeCaptions(captions)
    .map((caption, index) => {
      const text = caption.words.map((word) => word.text).join(" ");
      const lines = wrapCaptionText(text, maxChars, 2);
      const body = lines.length ? lines.join("\n") : text;
      const speaker = includeSpeaker && caption.words[0]?.speaker ? `${caption.words[0].speaker}: ` : "";
      return `${index + 1}\n${formatSrtTime(caption.startMs)} --> ${formatSrtTime(caption.endMs)}\n${speaker}${body}\n`;
    })
    .join("\n");
}

export function findWordMatches(captions, query, { caseSensitive = false } = {}) {
  const q = String(query || "").trim();
  if (!q) return [];
  const matches = [];
  for (const caption of captions || []) {
    for (const word of caption.words || []) {
      const haystack = caseSensitive ? word.text : word.text.toLowerCase();
      const needle = caseSensitive ? q : q.toLowerCase();
      if (haystack.includes(needle)) {
        matches.push({ captionId: caption.id, wordId: word.id, word });
      }
    }
  }
  return matches;
}

export function findAndReplace(
  captions,
  { find, replace = "", caseSensitive = false, wholeWord = false } = {}
) {
  const query = String(find || "");
  if (!query) return { captions, replacements: 0 };
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(wholeWord ? `\\b${escaped}\\b` : escaped, caseSensitive ? "g" : "gi");
  let replacements = 0;
  const updated = (captions || []).map((caption) => ({
    ...caption,
    words: caption.words.map((word) => {
      const next = word.text.replace(pattern, (..._args) => {
        replacements += 1;
        return replace;
      });
      return next === word.text ? word : { ...word, text: next, edited: true };
    }),
  }));
  return { captions: updated, replacements };
}

export function splitCaption(captions, captionId, splitWordIndex) {
  const list = structuredClone(captions || []);
  const index = list.findIndex((caption) => caption.id === captionId);
  if (index === -1) return { captions: list, changed: false };
  const caption = list[index];
  if (splitWordIndex <= 0 || splitWordIndex >= caption.words.length) {
    return { captions: list, changed: false };
  }
  const leftWords = caption.words.slice(0, splitWordIndex);
  const rightWords = caption.words.slice(splitWordIndex);
  const leftId = `${caption.id}_a`;
  const rightId = `${caption.id}_b_${makeId("c").slice(2, 6)}`;
  const left = {
    ...caption,
    id: leftId,
    endMs: leftWords[leftWords.length - 1].endMs,
    words: leftWords.map((word) => ({ ...word, captionId: leftId })),
  };
  const right = {
    ...caption,
    id: rightId,
    startMs: rightWords[0].startMs,
    endMs: rightWords[rightWords.length - 1].endMs,
    words: rightWords.map((word) => ({ ...word, captionId: rightId })),
  };
  list.splice(index, 1, left, right);
  return { captions: list, changed: true };
}

export function mergeCaptions(captions, ids) {
  const idSet = new Set(ids);
  const list = structuredClone(captions || []);
  const selected = list.filter((caption) => idSet.has(caption.id));
  if (selected.length < 2) return { captions: list, changed: false };
  const templateIds = new Set(selected.map((caption) => caption.templateId || ""));
  if (templateIds.size > 1) return { captions: list, changed: false };
  const styleOverrides = new Set(selected.map((caption) => JSON.stringify(caption.styleOverride || {})));
  if (styleOverrides.size > 1) return { captions: list, changed: false };
  const lineOverrides = new Set(selected.map((caption) => JSON.stringify(caption.lineOverrides || {})));
  if (lineOverrides.size > 1) return { captions: list, changed: false };
  const remaining = list.filter((caption) => !idSet.has(caption.id));
  const words = selected
    .flatMap((caption) => caption.words)
    .sort((a, b) => a.startMs - b.startMs);
  const merged = {
    id: `cap_${makeId("m").slice(2, 8)}`,
    startMs: words[0].startMs,
    endMs: words[words.length - 1].endMs,
    ...(selected[0].templateId ? { templateId: selected[0].templateId } : {}),
    ...(selected[0].styleOverride ? { styleOverride: selected[0].styleOverride } : {}),
    ...(selected[0].lineOverrides ? { lineOverrides: selected[0].lineOverrides } : {}),
    words: words.map((word) => ({ ...word, captionId: undefined })),
  };
  merged.words = merged.words.map((word) => ({ ...word, captionId: merged.id }));
  const next = [...remaining, merged].sort((a, b) => a.startMs - b.startMs);
  return { captions: next, changed: true };
}

export function assignTemplateToWordRange(captions, wordIds, templateId) {
  const selectedIds = new Set(wordIds || []);
  if (!selectedIds.size || typeof templateId !== "string" || !templateId) {
    return { captions: captions || [], changed: false };
  }

  let changed = false;
  const next = (captions || []).flatMap((caption) => {
    const groups = [];
    for (const word of caption.words || []) {
      const selected = selectedIds.has(word.id);
      const nextTemplateId = selected ? templateId : caption.templateId;
      if (selected && nextTemplateId !== caption.templateId) changed = true;
      const previous = groups[groups.length - 1];
      if (previous && previous.templateId === nextTemplateId) {
        previous.words.push(word);
      } else {
        groups.push({ templateId: nextTemplateId, words: [word] });
      }
    }
    if (groups.length === 1 && groups[0].templateId === caption.templateId) return [caption];

    return groups.map((group, index) => {
      const id = groups.length === 1 ? caption.id : `${caption.id}_range_${index}_${makeId("c").slice(2, 6)}`;
      const keepsStyle = group.templateId === caption.templateId;
      const words = group.words.map((word) => ({ ...word, captionId: id }));
      const result = {
        ...caption,
        id,
        startMs: words[0].startMs,
        endMs: words[words.length - 1].endMs,
        words,
      };
      if (group.templateId) result.templateId = group.templateId;
      else delete result.templateId;
      if (!keepsStyle) delete result.styleOverride;
      return result;
    });
  });

  return { captions: changed ? next : captions || [], changed };
}

export function deleteCaption(captions, captionId) {
  const next = (captions || []).filter((caption) => caption.id !== captionId);
  return { captions: next, changed: next.length !== (captions || []).length };
}

export function updateCaptionTiming(captions, captionId, { startMs, endMs }) {
  return (captions || []).map((caption) => {
    if (caption.id !== captionId) return caption;
    const start = Math.max(0, Math.min(Number(startMs) || 0, LIMITS.MAX_TIMELINE_MS));
    const end = Math.max(start + 100, Math.min(Number(endMs) || start + 100, LIMITS.MAX_TIMELINE_MS));
    return { ...caption, startMs: start, endMs: end };
  });
}

export function nudgeWordTiming(captions, wordId, deltaMs, edge = "both") {
  return (captions || []).map((caption) => {
    const words = caption.words.map((word) => {
      if (word.id !== wordId) return word;
      const shift = Number(deltaMs) || 0;
      const startMs = edge === "end" ? word.startMs : Math.max(0, word.startMs + shift);
      const endMs =
        edge === "start" ? word.endMs : Math.max(startMs + 40, word.endMs + shift);
      return { ...word, startMs, endMs };
    });
    if (!words.some((word) => word.id === wordId)) return caption;
    return {
      ...caption,
      startMs: Math.min(caption.startMs, ...words.map((word) => word.startMs)),
      words,
    };
  });
}

export function updateWordText(captions, wordId, text) {
  const clean = Array.from(String(text || "").trim()).slice(0, 120).join("");
  return (captions || []).map((caption) => ({
    ...caption,
    words: caption.words.map((word) =>
      word.id === wordId ? { ...word, text: clean, edited: true } : word
    ),
  }));
}

export const LOW_CONFIDENCE = 0.7;

export function lowConfidenceWords(captions, threshold = LOW_CONFIDENCE) {
  return (captions || []).flatMap((caption) =>
    caption.words
      .filter((word) => Number(word.confidence) < threshold)
      .map((word) => ({ ...word, captionId: caption.id }))
  );
}

export function averageConfidence(captions) {
  const words = (captions || []).flatMap((caption) => caption.words || []);
  if (!words.length) return 0;
  return words.reduce((sum, word) => sum + Number(word.confidence || 0), 0) / words.length;
}

export function captionsDuration(captions) {
  const words = (captions || []).flatMap((caption) => caption.words || []);
  return words.length ? Math.max(...words.map((word) => word.endMs)) : 0;
}

export function activeCaptionAt(captions, timeMs) {
  return (
    (captions || []).find(
      (caption) => timeMs >= caption.startMs - 80 && timeMs <= caption.endMs + 80
    ) || null
  );
}

export function activeWordAt(caption, timeMs) {
  if (!caption) return null;
  return (
    caption.words.find((word) => timeMs >= word.startMs && timeMs <= word.endMs) ||
    caption.words.filter((word) => word.endMs <= timeMs).at(-1) ||
    null
  );
}

export function wordProgress(word, timeMs) {
  const duration = Math.max(1, word.endMs - word.startMs);
  return clamp((timeMs - word.startMs) / duration, 0, 1);
}

export function rebuildCaptionWords(captions) {
  return normalizeCaptions(captions).map((caption) => {
    const words = normalizeWords(caption.words).map((word) => ({
      ...word,
      captionId: caption.id,
    }));
    return {
      ...caption,
      startMs: words[0]?.startMs ?? caption.startMs,
      endMs: words.at(-1)?.endMs ?? caption.endMs,
      words,
    };
  });
}
