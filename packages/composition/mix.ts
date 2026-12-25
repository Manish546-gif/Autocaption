import {
  templates,
  type CaptionDocument,
  type CaptionWord,
  type MixOptions,
  type WordStyle,
} from "../templates";
import { cues } from "./timeline";

const accents = [
  { id: "citrus-rush", family: "Anton", loop: "pulse", sample: "NOW" },
  { id: "velvet-ink", family: "Caveat", loop: "float", sample: "story" },
  { id: "night-swim", family: "Montserrat", loop: "glow", sample: "GLOW" },
  { id: "cherry-cut", family: "Anton", loop: "shake", sample: "LOUD" },
  { id: "day-pass", family: "Poppins", loop: "wiggle", sample: "GOLD" },
  { id: "after-hours", family: "Poppins", loop: "pulse", sample: "DREAM" },
  { id: "field-notes", family: "Inter", loop: "float", sample: "ideas" },
  { id: "blue-hour", family: "Montserrat", loop: "glow", sample: "focus" },
] as const;
export const packs = accents.map((accent) => ({
  ...accent,
  template: templates.find((t) => t.id === accent.id)!,
}));
export const initialMix: MixOptions = {
  pack: packs[0].id,
  intensity: "Balanced",
  behind: false,
};

type Reason =
  | "Price"
  | "Number"
  | "Place"
  | "Name"
  | "Action"
  | "Description"
  | "Emphasis"
  | "Focus";
type Hit = { reason: Reason; score: number };
export interface KeywordProvider {
  analyze(words: readonly CaptionWord[]): Map<string, Hit>;
}
const dictionary = (s: string) => new Set(s.split(" "));
const stop = dictionary(
  "a an this that these those the my they it its it's isn't i i'm i've he she you them their your we our me him her us everyone anything something nothing one and for to at over under from with by there all as have did do does is are will can can't would could should not no in of be been was were how who what what's why when which then where but so now yes here just really if only very on that's or out about into up too going like more than let's get go has had don't you're we're",
);
const places = dictionary(
  "delhi mumbai dubai paris london tokyo bangalore bengaluru toronto india canada singapore california york brooklyn miami chennai hyderabad pune kolkata usa goa australia jaipur berlin sydney europe america africa दिल्ली मुंबई भारत",
);
const names = dictionary(
  "alex james michael chris maria sara sarah john emma david sam maya priya arjun rahul ravi rohan aarav isha ananya manish",
);
const adjectives = dictionary(
  "amazing best worst fastest biggest brilliant beautiful incredible stunning luxurious powerful impossible affordable perfect huge stunning new limited exclusive free premium modern bold easy wild spectacular frustrating simple essential ultimate better iconic smart massive secret insane golden gorgeous rare extraordinary unique accessible life-changing शानदार नया बेहतरीन",
);
const actions = dictionary(
  "build built create transform win grow boost launch love save unlock discover buy sell break make change stop try start learn master crush achieve grab explore double cut design earn hear see know watch drive imagine feel jump capture improve accelerate revolutionize बनाओ खरीदें सीखें",
);
const priceUnit =
  /^(?:k|lakhs?|lacs?|crores?|million|billion|dollars?|rupees?|euros?|usd|inr|aed|rs|लाख|करोड़)$/iu;
const clean = (s: string) =>
  s
    .normalize("NFKC")
    .replace(/^[^\p{L}\p{N}\p{Sc}]+|[^\p{L}\p{M}\p{N}%]+$/gu, "");
export const rules: KeywordProvider = {
  analyze(words) {
    const result = new Map<string, Hit>();
    const tokens = words.map((w) => clean(w.text)),
      lower = tokens.map((t) => t.toLowerCase());
    for (const [i, w] of words.entries()) {
      const raw = tokens[i],
        s = lower[i],
        prev = lower[i - 1] ?? "",
        next = lower[i + 1] ?? "";
      const mark = (reason: Reason, score: number) =>
        result.set(w.id, { reason, score });
      const manual = w.styleOverride?.emphasis ?? w.emphasis;
      if (manual === false) continue;
      if (manual) mark("Emphasis", 120);
      else if (/\p{N}/u.test(s)) {
        if (
          /\p{Sc}|^(?:rs\.?|usd|inr|aed)|(?:lakh|crore|usd|inr)$/iu.test(raw) ||
          priceUnit.test(prev) ||
          priceUnit.test(next) ||
          /\p{Sc}/u.test(prev)
        )
          mark("Price", 105);
        else mark("Number", 95);
      } else if (priceUnit.test(s) && /\p{N}/u.test(prev)) mark("Price", 88);
      else if (
        places.has(s) ||
        (["in", "near", "from", "across"].includes(prev) &&
          /^\p{Lu}/u.test(raw) &&
          !stop.has(s))
      )
        mark("Place", 92);
      else if (
        actions.has(s) ||
        actions.has(s.replace(/(?:s|ing|ed)$/, "")) ||
        actions.has(s.replace(/(?:ing|ed)$/, "e"))
      )
        mark("Action", 78);
      else if (
        adjectives.has(s) ||
        (/(?:ful|less|ous|ible|able|est|ive)$/.test(s) && s.length >= 6)
      )
        mark("Description", 82);
      else if (
        !stop.has(s) &&
        (names.has(s) ||
          (/^(?:mr|ms|dr|mrs|called|named|meet)$/.test(prev) &&
            /^\p{Lu}/u.test(raw)) ||
          (i > 0 &&
            !/[.!?]$/.test(words[i - 1].text) &&
            /^\p{Lu}\p{Ll}{2,}$/u.test(raw)))
      )
        mark("Name", 90);
    }
    return result;
  },
};
export function mixDocument(
  doc: CaptionDocument,
  options: MixOptions,
  provider: KeywordProvider = rules,
) {
  const pack = packs.find((p) => p.id === options.pack);
  if (!pack) throw Error("Unknown style pack");
  const template = {
    ...pack.template,
    emphasisScale: 1,
    layout: {
      ...pack.template.layout,
      position: options.behind ? 25 : pack.template.layout.position,
    },
  };
  const intensity = options.intensity,
    wild = intensity === "Wild",
    quiet = intensity === "Subtle";
  const hits = provider.analyze(doc.words);
  const highlights = new Map<string, Reason>(),
    rear = new Set<string>();
  for (const cue of cues(doc.words, template)) {
    const words = cue.lines.flat();
    const sorted = words
      .filter((w) => (w.styleOverride?.emphasis ?? w.emphasis) !== false)
      .map((w) => {
        const token = clean(w.text).toLowerCase();
        return {
          w,
          hit: hits.get(w.id),
          rank:
            hits.get(w.id)?.score ??
            (stop.has(token) ? 0 : Math.min(30, token.length)),
        };
      })
      .sort((a, b) => b.rank - a.rank);
    const limit = quiet ? 1 : wild ? 3 : 2;
    for (const [n, { w, hit, rank }] of sorted.entries()) {
      if (
        hit?.reason === "Emphasis" ||
        (hit && n < limit) ||
        (n === 0 && rank > 0)
      )
        highlights.set(w.id, hit?.reason ?? "Focus");
    }
    if (
      options.behind &&
      !words.some((w) => w.styleOverride?.layer === "behind")
    ) {
      const key = sorted.find((v) => !v.w.styleOverride?.layer && v.rank > 0);
      if (key) {
        rear.add(key.w.id);
        highlights.set(key.w.id, key.hit?.reason ?? "Focus");
      }
    }
  }
  const words = doc.words.map((w, i) => {
    const hero = highlights.has(w.id),
      variant = i % 4;
    const t = template.treatment!;
    const mixStyle: WordStyle = hero
      ? {
          emphasis: true,
          font: {
            family: pack.family,
            size: Math.round(
              template.font.size * (quiet ? 1.12 : wild ? 1.6 : 1.34),
            ),
            weight: pack.family === "Anton" ? 400 : 800,
            uppercase: pack.family !== "Caveat" && template.font.uppercase,
          },
          look: quiet && t.look !== "sticker" ? "none" : t.look,
          colors: {
            glow: template.colors.highlight,
            gradient: "#7c8aff",
            stroke: "#ffffff",
          },
          animation: {
            in: quiet ? "fade" : t.entry,
            loop: wild ? pack.loop : "none",
            intensity: quiet ? 0.45 : wild ? 1.42 : 0.95,
            easing: wild ? "spring" : "ease-out",
            durationMs: quiet ? 140 : 240,
          },
          ...(rear.has(w.id) ? { layer: "behind" as const } : {}),
        }
      : {
          emphasis: false,
          ...(quiet
            ? {}
            : {
                font: {
                  italic: variant === 1,
                  weight: variant === 2 ? 600 : 800,
                },
                ...(wild
                  ? {
                      look: (["none", "underline", "none", "none"] as const)[
                        variant
                      ],
                      animation: {
                        in: (
                          [
                            "fade",
                            "slide-up",
                            "scale-in",
                            "slide-side",
                          ] as const
                        )[variant],
                        intensity: 0.65,
                      },
                    }
                  : {}),
              }),
        };
    return { ...w, mixStyle };
  });
  const document: CaptionDocument = {
    ...doc,
    words,
    template,
    mix: options,
    depth:
      options.behind ||
      (doc.mix?.behind &&
      !doc.words.some((w) => w.styleOverride?.layer === "behind") &&
      !doc.overlays?.some((o) => o.styleOverride?.layer === "behind")
        ? false
        : doc.depth),
  };
  return { document, highlights };
}
