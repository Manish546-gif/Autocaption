import { describe, expect, it } from "vitest";
import {
  applyCustomWords,
  convertWordsScript,
  detectScript,
  toDevanagari,
  toEnglish,
  toRoman,
} from "../src/hinglish.js";

const words = (list) =>
  list.map((text, index) => ({
    id: `w${index}`,
    text,
    startMs: index * 400,
    endMs: index * 400 + 380,
    confidence: 0.9,
  }));

describe("Devanagari to Roman", () => {
  it("transliterates known words and keeps English", () => {
    expect(toRoman("यह शहर अपनी ही speed में चलता है")).toContain("shehar");
    expect(toRoman("मुंबई में बारिश")).toContain("Mumbai");
    expect(toRoman("मुंबई में बारिश")).toContain("baarish");
  });

  it("transliterates unknown Devanagari deterministically", () => {
    const first = toRoman("कहानी");
    expect(first).toBe(toRoman("कहानी"));
    expect(first).toMatch(/^[a-z]+$/i);
  });

  it("leaves Latin text untouched", () => {
    expect(toRoman("keep it simple")).toBe("keep it simple");
  });
});

describe("Roman to Devanagari", () => {
  it("round trips common Hinglish words", () => {
    expect(toDevanagari("yeh shehar apni speed mein chalta hai")).toContain("शहर");
    expect(toDevanagari("mumbai")).toBe("मुंबई");
  });

  it("converts digits", () => {
    expect(toDevanagari("2026")).toContain("२");
  });
});

describe("English conversion", () => {
  it("translates known phrases", () => {
    expect(toEnglish("yeh shehar apni hi speed mein chalta hai")).toBe(
      "this city moves at its own speed"
    );
  });

  it("translates word by word when no phrase matches", () => {
    const result = toEnglish("bahut accha");
    expect(result).toBe("very good");
  });

  it("keeps unknown proper nouns", () => {
    expect(toEnglish("Mumbai")).toBe("Mumbai");
  });
});

describe("word-level conversion", () => {
  it("keeps timings stable for roman conversion", () => {
    const input = words(["यह", "शहर", "अपनी", "ही", "speed", "में", "चलता", "है"]);
    const output = convertWordsScript(input, "roman");
    expect(output).toHaveLength(input.length);
    output.forEach((word, index) => {
      expect(word.startMs).toBe(input[index].startMs);
      expect(word.endMs).toBe(input[index].endMs);
      expect(/[A-Za-z]/.test(word.text)).toBe(true);
    });
  });

  it("redistributes phrase timings for English", () => {
    const input = words(["yeh", "shehar", "apni", "hi", "speed", "mein", "chalta", "hai"]);
    const output = convertWordsScript(input, "english");
    expect(output.map((word) => word.text).join(" ")).toBe(
      "this city moves at its own speed"
    );
    expect(output[0].startMs).toBe(0);
    expect(output.at(-1).endMs).toBe(input.at(-1).endMs);
    for (let index = 1; index < output.length; index += 1) {
      expect(output[index].startMs).toBeGreaterThanOrEqual(output[index - 1].startMs);
    }
  });

  it("applies custom client words within edit distance 1", () => {
    const input = words(["subcript", "rocks"]);
    const output = applyCustomWords(input, ["Subscript"]);
    expect(output[0].text).toBe("Subscript");
    expect(output[1].text).toBe("rocks");
  });

  it("never invents timings outside the source duration", () => {
    const input = words(["aap", "kaise", "hain"]);
    input[2].endMs = 900;
    const output = convertWordsScript(input, "english");
    expect(output.at(-1).endMs).toBeLessThanOrEqual(900);
  });
});

describe("script detection", () => {
  it("detects Devanagari", () => {
    expect(detectScript("यह शहर")).toBe("native");
    expect(detectScript("yeh shehar")).toBe("roman");
  });
});
