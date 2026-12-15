import { describe, expect, it } from "vitest";
import {
  buildCaptionsFromWords,
  assignTemplateToWordRange,
  captionsToSrt,
  findAndReplace,
  mergeCaptions,
  splitCaption,
  splitGraphemes,
  updateWordText,
  estimateTokenMinutes,
  formatSrtTime,
  getCaptionWordPage,
  normalizeCaptions,
  updateCaptionTiming,
} from "../src/index.js";

const WORDS = [
  { text: "yeh", startMs: 0, endMs: 320 },
  { text: "shehar", startMs: 320, endMs: 720 },
  { text: "apni", startMs: 720, endMs: 1080 },
  { text: "hi", startMs: 1080, endMs: 1240 },
  { text: "speed", startMs: 1240, endMs: 1620 },
  { text: "mein", startMs: 1620, endMs: 1820 },
  { text: "chalta", startMs: 1820, endMs: 2200 },
  { text: "hai.", startMs: 2200, endMs: 2560 },
];

describe("grapheme splitting", () => {
  it("keeps Devanagari vowel signs attached to their consonant", () => {
    expect(splitGraphemes("कहानी")).toEqual(["क", "हा", "नी"]);
    expect(splitGraphemes("ज़िंदगी").length).toBe(3);
    expect(splitGraphemes("தமிழ்").join("")).toBe("தமிழ்");
  });

  it("handles emoji sequences without splitting", () => {
    expect(splitGraphemes("a👨‍👩‍👧b")).toEqual(["a", "👨‍👩‍👧", "b"]);
  });
});

describe("caption segmentation", () => {
  it("splits captions at sentence boundaries and keeps word timings", () => {
    const captions = buildCaptionsFromWords(WORDS, { maxWords: 5 });
    expect(captions.length).toBeGreaterThan(1);
    const allWords = captions.flatMap((caption) => caption.words);
    expect(allWords.map((word) => word.text)).toEqual(WORDS.map((word) => word.text));
    for (const caption of captions) {
      expect(caption.endMs).toBeGreaterThan(caption.startMs);
      expect(caption.words.every((word) => word.captionId === caption.id)).toBe(true);
    }
  });

  it("never overlaps captions", () => {
    const captions = buildCaptionsFromWords(WORDS, { maxWords: 2, tailMs: 200 });
    for (let index = 1; index < captions.length; index += 1) {
      expect(captions[index].startMs).toBeGreaterThanOrEqual(captions[index - 1].endMs - 20);
    }
  });

  it("pages every word within the configured line capacity instead of dropping overflow", () => {
    const words = WORDS.map((word, index) => ({ ...word, id: `page-${index}` }));
    const pages = [];
    for (const activeWord of words) {
      const page = getCaptionWordPage(words, activeWord.id, 2, 2);
      if (!pages.length || pages[pages.length - 1] !== page.startIndex) {
        pages.push(page.startIndex);
      }
      expect(page.words.length).toBeLessThanOrEqual(4);
      expect(page.words.some((word) => word.id === activeWord.id)).toBe(true);
    }
    expect(pages).toEqual([0, 4]);
    expect(
      [...new Set(pages.flatMap((start) => words.slice(start, start + 4).map((word) => word.text)))]
    ).toEqual(WORDS.map((word) => word.text));
  });
});

describe("editor operations", () => {
  const captions = buildCaptionsFromWords(WORDS, { maxWords: 8 });

  it("splits a caption at a word index", () => {
    const first = captions[0];
    const result = splitCaption(captions, first.id, 3);
    expect(result.changed).toBe(true);
    expect(result.captions[0].words.length).toBe(3);
    expect(result.captions[1].words.length).toBe(first.words.length - 3);
  });

  it("merges captions back together", () => {
    const split = splitCaption(captions, captions[0].id, 3);
    const merged = mergeCaptions(split.captions, [split.captions[0].id, split.captions[1].id]);
    expect(merged.changed).toBe(true);
    expect(merged.captions[0].words.length).toBe(captions[0].words.length);
  });

  it("does not merge caption groups with conflicting template or style overrides", () => {
    const split = splitCaption(captions, captions[0].id, 3);
    const [first, second] = split.captions;
    const styled = [
      { ...first, templateId: "editorial", styleOverride: { fontSize: 44 } },
      { ...second, templateId: "editorial", styleOverride: { fontSize: 52 } },
    ];
    expect(mergeCaptions(styled, styled.map((caption) => caption.id)).changed).toBe(false);
    expect(
      mergeCaptions([
        { ...first, templateId: "editorial" },
        { ...second, templateId: "themes-karaoke" },
      ], [first.id, second.id]).changed
    ).toBe(false);
  });

  it("splits a caption into template runs for a selected word range", () => {
    const words = captions[0].words;
    const result = assignTemplateToWordRange(captions, [words[1].id, words[2].id], "themes-karaoke");
    expect(result.changed).toBe(true);
    expect(result.captions.map((caption) => caption.templateId || null)).toEqual([
      null,
      "themes-karaoke",
      null,
    ]);
    expect(result.captions.flatMap((caption) => caption.words.map((word) => word.id)))
      .toEqual(captions.flatMap((caption) => caption.words.map((word) => word.id)));
  });

  it("replaces text and only counts real replacements", () => {
    const result = findAndReplace(captions, { find: "speed", replace: "pace" });
    expect(result.replacements).toBe(1);
    expect(result.captions[0].words.some((word) => word.text === "pace")).toBe(true);
    expect(findAndReplace(captions, { find: "nope", replace: "x" }).replacements).toBe(0);
  });

  it("edits a single word and marks it edited", () => {
    const target = captions[0].words[1];
    const updated = updateWordText(captions, target.id, "शहर");
    const word = updated[0].words.find((item) => item.id === target.id);
    expect(word.text).toBe("शहर");
    expect(word.edited).toBe(true);
  });

  it("produces valid SRT", () => {
    const srt = captionsToSrt(captions);
    expect(srt.startsWith("1\n00:00:00,000 --> ")).toBe(true);
    expect(srt).toContain("shehar");
    expect(formatSrtTime(3661234)).toBe("01:01:01,234");
  });
});

describe("normalisation", () => {
  it("rejects empty captions and sorts by time", () => {
    const normalised = normalizeCaptions([
      { id: "b", startMs: 2000, endMs: 3000, words: [{ id: "w2", text: "two", startMs: 2000, endMs: 2900 }] },
      { id: "a", startMs: 0, endMs: 1000, words: [{ id: "w1", text: "one", startMs: 0, endMs: 900 }] },
      { id: "empty", startMs: 0, endMs: 0, words: [] },
    ]);
    expect(normalised.map((caption) => caption.id)).toEqual(["a", "b"]);
  });

  it("preserves per-word template assignments during normalization", () => {
    const normalised = normalizeCaptions([{
      id: "c1",
      startMs: 0,
      endMs: 1000,
      words: [{ id: "w1", text: "one", startMs: 0, endMs: 500, templateId: "solo" }],
    }]);
    expect(normalised[0].words[0].templateId).toBe("solo");
  });

  it("keeps timings past the old five minute cap", () => {
    const normalised = normalizeCaptions([{
      id: "long",
      startMs: 1_190_000,
      endMs: 1_193_090,
      words: [{ id: "w1", text: "tail", startMs: 1_190_000, endMs: 1_193_090 }],
    }]);
    expect(normalised[0].startMs).toBe(1_190_000);
    expect(normalised[0].endMs).toBe(1_193_090);

    const nudged = updateCaptionTiming(normalised, "long", { startMs: 1_190_500, endMs: 1_193_500 });
    expect(nudged[0].endMs).toBe(1_193_500);
  });
});

describe("token estimate", () => {
  it("charges per started minute with a one minute minimum", () => {
    expect(estimateTokenMinutes(0)).toBe(1);
    expect(estimateTokenMinutes(1000)).toBe(1);
    expect(estimateTokenMinutes(60000)).toBe(1);
    expect(estimateTokenMinutes(60001)).toBe(2);
    expect(estimateTokenMinutes(300000)).toBe(5);
  });
});
