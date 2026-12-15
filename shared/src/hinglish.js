import { makeId } from "./captions.js";

/** Devanagari → Latin transliteration (Hinglish-friendly, schwa-trimmed). */
const DEV_INDEPENDENT_VOWELS = {
  अ: "a", आ: "aa", इ: "i", ई: "ee", उ: "u", ऊ: "oo", ऋ: "ri", ॠ: "rri",
  ऌ: "li", ए: "e", ऐ: "ai", ओ: "o", औ: "au", ॲ: "a", ऑ: "o",
};

const DEV_CONSONANTS = {
  क: "k", ख: "kh", ग: "g", घ: "gh", ङ: "ng",
  च: "ch", छ: "chh", ज: "j", झ: "jh", ञ: "ny",
  ट: "t", ठ: "th", ड: "d", ढ: "dh", ण: "n",
  त: "t", थ: "th", द: "d", ध: "dh", न: "n",
  प: "p", फ: "ph", ब: "b", भ: "bh", म: "m",
  य: "y", र: "r", ल: "l", व: "v", श: "sh", ष: "sh", स: "s", ह: "h",
  ळ: "l", क़: "q", ख़: "kh", ग़: "g", ज़: "z", ड़: "r", ढ़: "rh", फ़: "f", य़: "y",
};

const DEV_SIGNS = {
  "": "",
  "ा": "aa", "ि": "i", "ी": "ee", "ु": "u", "ू": "oo", "ृ": "ri", "ॄ": "rri",
  "ॢ": "li", "े": "e", "ै": "ai", "ो": "o", "ौ": "au", "ॅ": "a", "ॉ": "o",
};

const DEV_MARKS = { "ं": "n", "ँ": "n", "ः": "h", "ऽ": "'", "।": "." };

const DEVANAGARI_WORD_OVERRIDES = {
  में: "mein", मैं: "main", है: "hai", हैं: "hain", हूँ: "hoon", हूं: "hoon",
  कुछ: "kuch", बहुत: "bahut", नहीं: "nahi", और: "aur", लेकिन: "lekin",
  यह: "yeh", ये: "ye", वह: "woh", वो: "wo", यही: "yahi", वही: "wahi",
  कहानी: "kahani", शहर: "shehar", दुनिया: "duniya", प्यार: "pyaar", ज़िंदगी: "zindagi",
  दिल: "dil", अच्छा: "achha", क्या: "kya", कैसे: "kaise", क्यों: "kyun",
  अभी: "abhi", फिर: "phir", भी: "bhi", तो: "toh", से: "se", को: "ko",
  का: "ka", की: "ki", के: "ke", रहा: "raha", रही: "rahi", रहे: "rahe",
  कभी: "kabhi", हमेशा: "hamesha", थोड़ा: "thoda", ज़्यादा: "zyada", ज्यादा: "zyada",
  सब: "sab", कितना: "kitna", कितनी: "kitni", नाम: "naam",
  मुंबई: "Mumbai", दिल्ली: "Delhi", भारत: "Bharat", हिंदी: "Hindi",
  अंग्रेज़ी: "Angrezi", सिनेमा: "cinema", कैमरा: "camera", फिल्म: "film",
  फ्रेम: "frame", कहानियाँ: "kahaniyan", सड़क: "sadak", बारिश: "baarish",
  भीगा: "bheega", रोशनी: "roshni", शाम: "shaam", सुबह: "subah", रात: "raat",
  आप: "aap", तुम: "tum", हम: "hum", वे: "ve", एक: "ek", दो: "do",
  चला: "chala", चलती: "chalti", चलता: "chalta", लगता: "lagta", लगती: "lagti",
};

const LATIN_TO_DEV_WORD_OVERRIDES = {
  mein: "में", main: "मैं", hai: "है", hain: "हैं", hoon: "हूँ", kuch: "कुछ",
  bahut: "बहुत", bahot: "बहुत", nahi: "नहीं", aur: "और", lekin: "लेकिन",
  yeh: "यह", ye: "ये", woh: "वह", wo: "वो", kahani: "कहानी", shehar: "शहर",
  duniya: "दुनिया", pyaar: "प्यार", zindagi: "ज़िंदगी", dil: "दिल",
  achha: "अच्छा", acha: "अच्छा", kya: "क्या", kaise: "कैसे", kyun: "क्यों",
  kyoon: "क्यों", abhi: "अभी", phir: "फिर", bhi: "भी", toh: "तो", to: "तो",
  se: "से", ko: "को", ka: "का", ki: "की", ke: "के", raha: "रहा", rahi: "रही",
  rahe: "रहे", kabhi: "कभी", hamesha: "हमेशा", thoda: "थोड़ा", zyada: "ज़्यादा",
  sab: "सब", saba: "सब", kitna: "कितना", kitni: "कितनी", naam: "नाम",
  mumbai: "मुंबई", delhi: "दिल्ली", bharat: "भारत", hindi: "हिंदी",
  cinema: "सिनेमा", camera: "कैमरा", film: "फिल्म", frame: "फ्रेम",
  sadak: "सड़क", baarish: "बारिश", roshni: "रोशनी", shaam: "शाम",
  subah: "सुबह", raat: "रात", aap: "आप", tum: "तुम", hum: "हम", ek: "एक",
  do: "दो", chala: "चला", chalti: "चलती", chalta: "चलता", lagta: "लगता",
  lagti: "लगती", slower: "स्लोअर", cinematic: "सिनेमैटिक", story: "स्टोरी",
  stories: "स्टोरीज़", corner: "कॉर्नर", every: "एवरी", ordinary: "ऑर्डिनरी",
  suddenly: "सडनली", completely: "कम्प्लीटली", changes: "चेंजेज़", when: "व्हेन",
  it: "इट", rains: "रेंस", you: "यू", know: "नो", and: "एंड", think: "थिंक",
  that: "दैट", why: "व्हाय", keep: "कीप", coming: "कमिंग", back: "बैक",
  with: "विद", my: "माय", but: "बट", stop: "स्टॉप", look: "लुक",
  poetry: "पोएट्री", just: "जस्ट", have: "हैव", where: "व्हेयर",
};

const ENGLISH_PHRASE_MAP = [
  ["sab kuch thoda slower, thoda more cinematic lagta hai", "everything feels a little slower, a little more cinematic"],
  ["sab kuch thoda slower thoda more cinematic lagta hai", "everything feels a little slower, a little more cinematic"],
  ["yeh shehar apni hi speed mein chalta hai", "this city moves at its own speed"],
  ["har frame mein ek kahani chhupi hui hai", "there is a story hidden in every frame"],
  ["yeh kahani abhi baaki hai", "this story is not over yet"],
  ["main wapas aata hoon", "I keep coming back"],
  ["mujhe yeh pasand hai", "I like this"],
  ["aap kaise hain", "how are you"],
  ["kya baat hai", "what a thing"],
  ["theek hai", "all right"],
  ["chalo phir", "let's go then"],
  ["bahut accha", "very good"],
  ["ek minute", "one minute"],
  ["kuch nahi", "nothing"],
  ["sab theek", "all good"],
];

const ENGLISH_WORD_MAP = {
  sab: "everything", kuch: "something", thoda: "a little", thodi: "a little",
  bahut: "very", bohot: "very", zyada: "more", kam: "less", aur: "and",
  lekin: "but", par: "but", kyunki: "because", isliye: "so", abhi: "right now",
  phir: "then", bhi: "also", toh: "then", hi: "only", sirf: "only",
  hai: "is", hain: "are", tha: "was", thi: "was", the: "were", hoon: "am",
  nahi: "not", na: "not", mat: "don't", kya: "what", kaise: "how", kyun: "why",
  kab: "when", kahan: "where", kaun: "who", kitna: "how much", kitni: "how much",
  main: "I", mujhe: "me", mera: "my", meri: "my", hum: "we", humara: "our",
  aap: "you", tum: "you", tumhara: "your", woh: "that", yeh: "this", ye: "this",
  yahan: "here", wahan: "there", shehar: "city", gaon: "village", duniya: "world",
  zindagi: "life", pyar: "love", pyaar: "love", dil: "heart", kahani: "story",
  kahaniyan: "stories", film: "film", cinema: "cinema", camera: "camera",
  frame: "frame", sadak: "street", baarish: "rain", roshni: "light",
  shaam: "evening", subah: "morning", raat: "night", accha: "good", acha: "good",
  bura: "bad", sundar: "beautiful", naya: "new", purana: "old", bada: "big",
  chhota: "small", jaldi: "quickly", dhire: "slowly", chal: "walk", chalo: "let's go",
  aata: "come", aati: "comes", jaata: "goes", jaati: "goes", lagta: "feels",
  lagti: "feels", raha: "is", rahi: "is", rahe: "are", chhupi: "hidden",
  hui: "is", baaki: "left", wapas: "back", speed: "speed", apni: "its own",
  har: "every", ek: "one", do: "two", teen: "three", aaj: "today",
  kal: "tomorrow", hamesha: "always", kabhi: "sometimes", yahi: "this very",
  wahi: "that very", batao: "tell", samajh: "understand",
};

const VIRAMA = "्";

function isDevanagari(char) {
  return /[\u0900-\u097F]/.test(char);
}

function toRomanDevanagariWord(word) {
  if (DEVANAGARI_WORD_OVERRIDES[word]) return DEVANAGARI_WORD_OVERRIDES[word];
  let out = "";
  let consonantCount = 0;
  for (let i = 0; i < word.length; i += 1) {
    const char = word[i];
    const next = word[i + 1];
    if (DEV_CONSONANTS[char]) {
      out += DEV_CONSONANTS[char];
      consonantCount += 1;
      if (next === VIRAMA) {
        i += 1;
      } else if (next && DEV_SIGNS[next] !== undefined) {
        out += DEV_SIGNS[next];
        i += 1;
      } else {
        out += "a";
      }
    } else if (DEV_INDEPENDENT_VOWELS[char]) {
      out += DEV_INDEPENDENT_VOWELS[char];
    } else if (DEV_SIGNS[char] !== undefined) {
      out += DEV_SIGNS[char];
    } else if (DEV_MARKS[char] !== undefined) {
      out += DEV_MARKS[char];
    } else if (char === "्") {
      // handled by lookahead
    } else if (isDevanagari(char)) {
      out += "";
    } else {
      out += char;
    }
  }
  if (out.endsWith("a") && consonantCount >= 2 && !/[aeiou]$/.test(out.slice(0, -1))) {
    out = out.slice(0, -1);
  }
  return out;
}

export function toRoman(input) {
  return String(input || "")
    .replace(/[\u0900-\u097F]+/gu, (word) => toRomanDevanagariWord(word))
    .replace(/\s+/g, " ")
    .trim();
}

const LATIN_CONSONANTS = [
  ["chh", "छ"], ["kh", "ख"], ["gh", "घ"], ["ch", "च"], ["jh", "झ"],
  ["th", "थ"], ["dh", "ध"], ["ph", "फ"], ["bh", "भ"], ["sh", "श"],
  ["ng", "ंग"], ["ny", "ञ"], ["tr", "त्र"], ["dr", "द्र"], ["pr", "प्र"],
  ["br", "ब्र"], ["kr", "क्र"], ["gr", "ग्र"], ["st", "स्ट"], ["sp", "स्प"],
  ["k", "क"], ["g", "ग"], ["j", "ज"], ["z", "ज़"], ["t", "त"], ["d", "द"],
  ["n", "न"], ["p", "प"], ["f", "फ़"], ["b", "ब"], ["m", "म"], ["y", "य"],
  ["r", "र"], ["l", "ल"], ["v", "व"], ["w", "व"], ["s", "स"], ["h", "ह"],
  ["q", "क़"], ["x", "क्स"],
];
const LATIN_VOWELS = [
  ["aa", "आ", "ा"], ["ee", "ई", "ी"], ["ii", "ई", "ी"], ["oo", "ऊ", "ू"],
  ["uu", "ऊ", "ू"], ["ai", "ऐ", "ै"], ["au", "औ", "ौ"], ["ei", "े", "े"],
  ["ou", "ो", "ो"], ["a", "अ", ""], ["i", "इ", "ि"], ["u", "उ", "ु"],
  ["e", "ए", "े"], ["o", "ओ", "ो"],
];

function toDevanagariLatinWord(rawWord) {
  const lower = rawWord.toLowerCase();
  if (LATIN_TO_DEV_WORD_OVERRIDES[lower]) {
    const dev = LATIN_TO_DEV_WORD_OVERRIDES[lower];
    if (/^[A-Z]/.test(rawWord) && dev.length > 1) return dev;
    return dev;
  }
  let out = "";
  let i = 0;
  let lastWasConsonant = false;
  while (i < lower.length) {
    const rest = lower.slice(i);
    let matched = false;
    for (const [latin, dev] of LATIN_CONSONANTS) {
      if (rest.startsWith(latin)) {
        if (lastWasConsonant) out += VIRAMA;
        out += dev;
        lastWasConsonant = true;
        i += latin.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;
    for (const [latin, independent, sign] of LATIN_VOWELS) {
      if (rest.startsWith(latin)) {
        out += lastWasConsonant ? sign : independent;
        lastWasConsonant = false;
        i += latin.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;
    const char = lower[i];
    if (/[0-9]/.test(char)) {
      out += "०१२३४५६७८९"[Number(char)];
    } else if (/[\s.,!?;:'"()\-—…]/.test(char)) {
      out += char;
      lastWasConsonant = false;
    } else {
      out += char;
      lastWasConsonant = false;
    }
    i += 1;
  }
  return out;
}

const DEV_DIGITS = "०१२३४५६७८९";

export function toDevanagari(input) {
  return String(input || "")
    .replace(/[A-Za-z]+/gu, (word) => toDevanagariLatinWord(word))
    .replace(/[0-9]/g, (digit) => DEV_DIGITS[Number(digit)])
    .replace(/\s+/g, " ")
    .trim();
}

function translatePhrase(text) {
  const normalized = text.toLowerCase().replace(/[“”"']/g, "").replace(/\s+/g, " ").trim();
  const phrase = ENGLISH_PHRASE_MAP.find(([source]) => normalized === source);
  return phrase ? phrase[1] : null;
}

function translateWord(word) {
  const leading = word.match(/^[^\p{L}\p{N}]*/u)?.[0] || "";
  const trailing = word.match(/[^\p{L}\p{N}]*$/u)?.[0] || "";
  const core = word.slice(leading.length, word.length - trailing.length);
  const mapped = ENGLISH_WORD_MAP[core.toLowerCase()];
  if (!mapped) return word;
  const capitalized = /^[A-Z]/.test(core);
  const replacement = capitalized ? mapped.charAt(0).toUpperCase() + mapped.slice(1) : mapped;
  return `${leading}${replacement}${trailing}`;
}

export function toEnglish(input) {
  const text = String(input || "");
  const phrase = translatePhrase(text);
  if (phrase) return phrase;
  const words = text.split(/(\s+)/);
  return words
    .map((token) => (/\s+/.test(token) ? token : translateWord(token)))
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Converts word-level timings to the requested caption script.
 * Phrase translations redistribute the phrase duration across the new words
 * by character length so highlighting stays plausible.
 */
export function convertWordsScript(words, script, { customWords = [] } = {}) {
  if (!Array.isArray(words) || script === "native" && words.every((word) => !isDevanagari(word.text))) {
    // still fall through for custom-word spelling fixes
  }
  const corrected = applyCustomWords(words, customWords);
  if (script === "roman") {
    return corrected.map((word) => ({
      ...word,
      text: toRoman(word.text),
    }));
  }
  if (script === "native") {
    return corrected.map((word) => ({
      ...word,
      text: /[A-Za-z]/.test(word.text) ? toDevanagari(word.text) : word.text,
    }));
  }
  if (script !== "english") return corrected;

  const sorted = corrected.slice().sort((a, b) => a.startMs - b.startMs);

  const spread = (translated, group) => {
    const start = group[0].startMs;
    const end = Math.max(group.at(-1).endMs, start + group.length * 180);
    const pieces = translated.split(/\s+/).filter(Boolean);
    const totalChars = pieces.reduce((sum, piece) => sum + piece.length, 0) || 1;
    const output = [];
    let cursor = start;
    for (const piece of pieces) {
      const length = Math.max(1, Math.round(((end - start) * piece.length) / totalChars));
      const pieceStart = cursor;
      const pieceEnd = Math.min(end, cursor + Math.max(120, length));
      output.push({
        id: makeId("w"),
        text: piece,
        startMs: pieceStart,
        endMs: Math.max(pieceStart + 80, pieceEnd),
        confidence: group[0].confidence ?? 0.95,
      });
      cursor = pieceEnd;
    }
    return output;
  };

  const wholePhrase = translatePhrase(sorted.map((word) => word.text).join(" "));
  if (wholePhrase) return spread(wholePhrase, sorted);

  const output = [];
  let i = 0;
  while (i < sorted.length) {
    let matched = false;
    for (let size = Math.min(6, sorted.length - i); size >= 1; size -= 1) {
      const group = sorted.slice(i, i + size);
      const source = group.map((word) => word.text).join(" ");
      const translated = translatePhrase(source);
      if (translated) {
        output.push(...spread(translated, group));
        i += size;
        matched = true;
        break;
      }
    }
    if (matched) continue;
    const word = sorted[i];
    const translatedWord = translateWord(word.text);
    output.push({ ...word, text: translatedWord });
    i += 1;
  }
  return output;
}

function levenshtein(a, b) {
  const left = Array.from(a);
  const right = Array.from(b);
  const rows = Array.from({ length: left.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= right.length; j += 1) rows[0][j] = j;
  for (let i = 1; i <= left.length; i += 1) {
    for (let j = 1; j <= right.length; j += 1) {
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + (left[i - 1] === right[j - 1] ? 0 : 1)
      );
    }
  }
  return rows[left.length][right.length];
}

export function applyCustomWords(words, customWords = []) {
  if (!Array.isArray(words) || !Array.isArray(customWords) || !customWords.length) return words;
  const cleaned = customWords
    .map((word) => String(word).trim())
    .filter((word) => word.length >= 2)
    .slice(0, 100);
  if (!cleaned.length) return words;
  const output = words.map((word) => ({ ...word }));
  for (let i = 0; i < output.length; i += 1) {
    for (const custom of cleaned) {
      const parts = custom.split(/\s+/);
      if (parts.length > 1) {
        const sequence = output.slice(i, i + parts.length).map((word) => word.text.replace(/[^\p{L}\p{N}]/gu, ""));
        if (sequence.length === parts.length && sequence.every((part, idx) => part.toLowerCase() === parts[idx].toLowerCase())) {
          output[i] = {
            ...output[i],
            text: output[i].text.replace(sequence[0], parts[0]),
            edited: true,
          };
          for (let extra = 1; extra < parts.length; extra += 1) {
            output[i + extra] = {
              ...output[i + extra],
              text: output[i + extra].text.replace(sequence[extra], parts[extra]),
              edited: true,
            };
          }
        }
      } else {
        const core = output[i].text.replace(/[^\p{L}\p{N}]/gu, "");
        if (core.length >= 3 && custom.length >= 3 && core.toLowerCase() !== custom.toLowerCase()) {
          if (levenshtein(core.toLowerCase(), custom.toLowerCase()) <= 1) {
            const trailing = output[i].text.match(/[^\p{L}\p{N}]*$/u)?.[0] || "";
            output[i] = { ...output[i], text: `${custom}${trailing}`, edited: true };
          }
        }
      }
    }
  }
  return output;
}

export function detectScript(text) {
  return isDevanagari(String(text || "")) ? "native" : "roman";
}

export function hasDevanagari(text) {
  return isDevanagari(String(text || ""));
}

export const HINGLISH_DICTIONARY = Object.freeze({
  devanagariToRoman: DEVANAGARI_WORD_OVERRIDES,
  romanToDevanagari: LATIN_TO_DEV_WORD_OVERRIDES,
  englishPhrases: ENGLISH_PHRASE_MAP,
  englishWords: ENGLISH_WORD_MAP,
});
