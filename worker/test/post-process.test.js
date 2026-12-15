import { describe, expect, it } from "vitest";
import { buildTranscriptCaptions, prepareWords, segmentationFor } from "../src/lib/post-process.js";

const WORDS = [
  { text: "यह", startMs: 0, endMs: 200, confidence: 0.9 },
  { text: "शहर", startMs: 220, endMs: 480, confidence: 0.91 },
  { text: "अपनी", startMs: 500, endMs: 760, confidence: 0.93 },
  { text: "ही", startMs: 780, endMs: 920, confidence: 0.95 },
  { text: "गति", startMs: 940, endMs: 1200, confidence: 0.89 },
  { text: "से", startMs: 1220, endMs: 1360, confidence: 0.94 },
  { text: "चलता", startMs: 1380, endMs: 1680, confidence: 0.92 },
  { text: "है", startMs: 1700, endMs: 1860, confidence: 0.96 },
];

describe("word preparation", () => {
  it("converts native words to Roman Hinglish", () => {
    const words = prepareWords({ words: WORDS, script: "roman" });
    expect(words.map((word) => word.text).join(" ")).toMatch(/[a-z]/i);
    expect(words.some((word) => /[\u0900-\u097F]/u.test(word.text))).toBe(false);
  });

  it("keeps native script intact", () => {
    const words = prepareWords({ words: WORDS, script: "native" });
    expect(words.every((word) => /[\u0900-\u097F]/u.test(word.text))).toBe(true);
  });

  it("applies client custom words", () => {
    const words = prepareWords({
      words: [{ text: "subcript", startMs: 0, endMs: 300, confidence: 0.8 }],
      script: "roman",
      customWords: ["SUBSCRIPT"],
    });
    expect(words[0].text).toBe("SUBSCRIPT");
  });

  it("translates Hinglish to English words", () => {
    const words = prepareWords({
      words: [
        { text: "yeh", startMs: 0, endMs: 200, confidence: 0.9 },
        { text: "kahani", startMs: 220, endMs: 460, confidence: 0.9 },
        { text: "abhi", startMs: 480, endMs: 640, confidence: 0.9 },
        { text: "baaki", startMs: 660, endMs: 880, confidence: 0.9 },
        { text: "hai", startMs: 900, endMs: 1040, confidence: 0.9 },
      ],
      script: "english",
    });
    expect(words.map((word) => word.text.toLowerCase()).join(" ")).toContain("this story");
  });
});

describe("caption segmentation", () => {
  it("groups words into timed captions without losing text", () => {
    const captions = buildTranscriptCaptions({ words: WORDS, script: "roman", templateId: "editorial" });
    expect(captions.length).toBeGreaterThan(0);
    const flat = captions.flatMap((caption) => caption.words.map((word) => word.text)).join(" ");
    expect(flat).toBe(prepareWords({ words: WORDS, script: "roman" }).map((word) => word.text).join(" "));
    for (const caption of captions) {
      expect(caption.endMs).toBeGreaterThanOrEqual(caption.startMs);
      expect(caption.words.length).toBeLessThanOrEqual(6);
    }
  });

  it("cuts kinetic captions shorter than documentary captions", () => {
    const kinetic = buildTranscriptCaptions({ words: WORDS, script: "roman", templateId: "kinetic" });
    const documentary = buildTranscriptCaptions({ words: WORDS, script: "roman", templateId: "documentary" });
    expect(kinetic.length).toBeGreaterThanOrEqual(documentary.length);
    expect(segmentationFor("kinetic").maxWords).toBeLessThan(segmentationFor("documentary").maxWords);
  });
});
