import { tracks } from "../templates/placement";
import type { CSSProperties as CSS } from "react";
import type { CaptionWord as Word, Template } from "../templates";
import type { Face } from "../templates/fonts";
import { weight } from "../templates/fonts";
import { references } from "../templates/references";
import type { Cue } from "./timeline";

// Different clocks govern the held headline, spoken words and group entrance.
// All decisions use composition time, including during reverse seeks.
export type Direction = {
  id: string;
  role: string;
  span?: number;
  block?: CSS;
  row?: (index: number) => CSS;
  ink?: (w: Word, index: number) => CSS;
  band?: CSS;
};
export type Layer = {
  template: Template;
  groups: Cue[];
  depthTitle: boolean;
  depthLead: boolean;
  direction: Direction;
};
type Options = Omit<Direction, "id" | "role"> & {
  role?: string;
  rear?: boolean;
  face?: Face;
  size?: number;
  y?: number;
  color?: string;
  caps?: boolean;
  align?: "center" | "left" | "right";
  lowerCopy?: boolean;
};
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const out = (x: number) => 1 - (1 - clamp(x)) ** 3;
const lines = (a: Word[], n: number) =>
  Array.from({ length: Math.ceil(a.length / n) }, (_, i) =>
    a.slice(i * n, (i + 1) * n),
  );
const clean = (w: Word) => ({
  ...w,
  text: w.text.replace(/[,.;:!?]+$/u, "") || w.text,
});
const shadow = "0 .045em .08em #090811ad,0 0 .15em #08040e45";
export function directCue(
  t: Template,
  cue: Cue,
  ms: number,
  placement?: number,
  subY?: number,
  mini = false,
  protectWords = false,
) {
  const id = t.id,
    r = references.get(id)!,
    track = tracks[id];
  const words = cue.lines.flat(),
    focus = words.find((w) => w.id === cue.focus) ?? words[0];
  const layers: Layer[] = [];
  const w = words.filter((x) => ms >= x.startMs);
  const primary = t.colors.text,
    accent = t.colors.highlight;
  const y = t.layout.position,
    lower = subY ?? track.subtitle ?? 72;
  const elapsed = ms - cue.start;
  const ratio = t.font.size / r.size;
  const entry = (duration: number) => clamp(elapsed / Math.max(1, duration));
  const scaled = (duration: number) =>
    (duration * (t.animation.enterMs || 1)) / (r.duration || 1);
  const live = (x: Word) => ms >= x.startMs && ms < x.endMs;
  const wordFade = (x: Word, d = 95) =>
    clamp(
      (ms - x.startMs) /
        Math.max(1, Math.min(scaled(d), (x.endMs - x.startMs) * 0.8)),
    );
  const active = Math.max(0, w.length - 1);
  const chunk = (n: number) => w.slice(Math.floor(active / n) * n);
  function put(rows: Word[][], opt: Options = {}) {
    const {
      role = "speech",
      face = t.font.family,
      rear = false,
      size = r.size,
      color = primary,
      caps = false,
      align = t.layout.align,
      lowerCopy,
      ...style
    } = opt;
    const selected = rows
      .filter((a) => a.length)
      .map((row) =>
        row.map((word) => {
          if (!lowerCopy && !rear) return word;
          return {
            ...word,
            styleOverride: {
              ...word.styleOverride,
              layer: lowerCopy
                ? ("front" as const)
                : (word.styleOverride?.layer ?? ("behind" as const)),
            },
          };
        }),
      );
    if (!selected.length) return;
    const pos = mini
      ? role === "lead"
        ? 9
        : rear
          ? 27
          : track.subtitle
            ? 75
            : opt.y !== undefined
              ? 50 + (opt.y - y) * 1.55
              : 50
      : rear
        ? (placement ?? y)
        : (opt.y ?? y);
    const template: Template = {
      ...t,
      id: "direct",
      mode: undefined,
      treatment: undefined,
      emphasisScale: 1,
      highlight: "none",
      category: "Directed",
      font: {
        family: face,
        weight: weight[face],
        size: size * ratio,
        uppercase: caps,
      },
      layout: { ...t.layout, align, position: pos },
      colors: { ...t.colors, text: color },
      animation: { ...t.animation, in: "cut" },
    };
    layers.push({
      // Explicit emphasis picks the featured word. Its ink still belongs to
      // this layer (e.g. black text on Bulletin's white strip).
      direction: {
        id,
        role,
        ...style,
        ink: (word, i) => ({ color, ...style.ink?.(word, i) }),
      },
      template,
      groups: [{ ...cue, focus: "", highlights: [], lines: selected }],
      depthTitle: rear,
      depthLead: role === "lead",
    });
  }
  const title = (opt: Options = {}) =>
    put([[clean(focus)]], {
      rear: true,
      role: "headline",
      color: accent,
      ...opt,
    });
  const low = (rows: Word[][], opt: Options = {}) =>
    put(rows, { lowerCopy: true, face: r.body, y: lower, size: 86, ...opt });
  const tight = { letterSpacing: "-.052em", textShadow: shadow };
  switch (id) {
    case "moonshot-golden-hour": {
      const lead = words.filter((x) => x.id !== focus.id && x.startMs <= ms);
      if (ms >= Math.min(focus.startMs, cue.start + 235) || mini)
        title({
          caps: true,
          size: 464,
          span: 0.94,
          ink: () => ({
            ...tight,
            letterSpacing: "-.073em",
            textShadow: "0 .018em .035em #1c090a77",
          }),
        });
      low(lines(lead, 2).slice(-2), {
        size: 166,
        color: primary,
        ink: (x) => ({
          ...tight,
          fontWeight: 400,
          color: live(x) ? accent : primary,
        }),
        block: { lineHeight: 1.04 },
      });
      break;
    }
    case "moonshot-eclipse": {
      const lit = live(focus);
      title({
        caps: true,
        size: 474,
        color: lit ? accent : primary,
        span: 0.88,
        ink: () => ({
          letterSpacing: "-.035em",
          scale: "1.08 1",
          textShadow: "0 .025em .04em #0005",
          background: lit ? accent + "3d" : undefined,
          borderRadius: ".08em",
          paddingInline: ".045em",
        }),
      });
      const other = words.filter((x) => x.id !== focus.id);
      low(lines(other, 3), {
        size: 89,
        ink: (x) => ({
          fontWeight: 800,
          color: live(x) ? accent : primary,
          textShadow: shadow,
          background: live(x) ? accent + "37" : undefined,
          borderRadius: ".12em",
        }),
      });
      break;
    }
    case "moonshot-spatial-red": {
      const head = words.slice(1).length ? words.slice(1) : words;
      const lead = words.length > 1 ? words.slice(0, 1) : [];
      // Reserve both rows before the second word arrives. The first row and
      // its lead must stay in the same place through the whole reveal.
      put(lines(head, 1), {
        role: "headline",
        rear: true,
        align: "left",
        caps: true,
        size: 187,
        color: accent,
        span: 0.8,
        block: {
          lineHeight: protectWords ? 1.06 : 0.81,
          transformOrigin: "left center",
          transform: "perspective(12em) rotateY(-12deg) skewY(1deg)",
        },
        ink: (x) => ({
          ...tight,
          opacity: mini || ms >= x.startMs ? 1 : 0,
          letterSpacing: "-.025em",
          scale: 0.72 + 0.28 * out((ms - x.startMs) / scaled(134)) + " 1",
          textShadow: "0 .035em .02em #24030042",
        }),
      });
      low([lead], {
        role: "lead",
        size: 71,
        y: Math.max(6, y - 12),
        align: "left",
        ink: () => ({ fontWeight: 500, textShadow: shadow }),
      });
      break;
    }
    case "moonshot-agent-story": {
      const amount =
        words.length > 1
          ? words.find((x) => /[\d$₹€£]/.test(x.text))
          : undefined;
      const hero =
        focus === amount ? words.filter((x) => x !== amount).at(-1)! : focus;
      const index = words.indexOf(hero);
      put([[clean(hero)]], {
        rear: true,
        role: "headline",
        size: 224,
        color: "#43631A",
        ink: () => ({
          fontWeight: 900,
          opacity: mini || ms >= hero.startMs ? 1 : 0,
          letterSpacing: "-.07em",
          textShadow: "none",
          scale: 0.82 + 0.18 * out((ms - hero.startMs) / scaled(132)),
        }),
      });
      const split = Math.min(index, 2);
      low([w.slice(0, split).filter((x) => x !== amount)], {
        role: "lead",
        y: Math.max(7, y - 7),
        size: 64,
        ink: () => ({ fontWeight: 500, textShadow: shadow }),
      });
      low(
        [
          w
            .slice(split)
            .filter((x) => x !== amount && x !== hero)
            .slice(-3),
        ],
        {
          size: 86,
          ink: (x) => ({
            fontWeight: 900,
            color: live(x) ? accent : primary,
            textShadow: shadow,
          }),
        },
      );
      if (amount && ms >= amount.startMs)
        low([[amount]], {
          role: "amount",
          size: 198,
          y: lower + 4.9,
          span: 0.82,
          ink: () => ({
            fontStyle: "italic",
            WebkitTextFillColor: "transparent",
            WebkitTextStroke: ".025em " + accent,
            textShadow: "none",
          }),
        });
      break;
    }
    case "moonshot-karaoke": {
      put([words], {
        caps: true,
        size: 90,
        span: 0.89,
        row: () => ({ columnGap: ".33em" }),
        block: { lineHeight: 1.14, columnGap: ".18em" },
        ink: (x) => {
          const p =
            100 * clamp((ms - x.startMs) / Math.max(1, x.endMs - x.startMs));
          return {
            letterSpacing: "-.046em",
            scale: "1 .9",
            backgroundImage:
              "linear-gradient(90deg," +
              accent +
              " " +
              p +
              "%," +
              primary +
              " " +
              p +
              "%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "none",
            filter: "drop-shadow(0 .085em .03em #050509aa)",
            opacity: 0.74,
          };
        },
      });
      break;
    }
    case "moonshot-blue-muse": {
      const h = words.length > 3 ? 2 : 1,
        last = Math.max(h + 1, words.length - 2);
      const a = [w.slice(0, h), w.slice(h, last), w.slice(last)];
      put(a, {
        block: { lineHeight: 0.96 },
        ink: (x) => {
          const k = words.indexOf(x),
            lastLine = k >= last;
          return {
            textShadow: shadow,
            color: k < h ? accent : primary,
            fontFamily: lastLine ? '"Instrument Serif",serif' : undefined,
            fontStyle: lastLine ? "italic" : "normal",
            fontWeight: lastLine ? 400 : 850,
            fontSize: lastLine ? "1.47em" : "1em",
            textTransform: lastLine ? "none" : "uppercase",
            opacity: wordFade(x, 142),
          };
        },
      });
      break;
    }
    case "captions-open-house":
    case "captions-sequence": {
      const house = id === "captions-open-house",
        p = clamp(
          (ms - (house ? cue.start : focus.startMs)) /
            Math.max(1, scaled(house ? 100 : 92)),
        );
      title({
        size: house ? 387 : 312,
        span: 0.91,
        caps: house,
        ink: () => ({
          fontWeight: house ? 725 : 760,
          letterSpacing: house ? "-.048em" : "-.055em",
          fontStyle: "italic",
          opacity: p,
          textShadow: "none",
          ...(house
            ? {
                backgroundImage:
                  "linear-gradient(105deg,#62778d 0%,#061932 29%," +
                  accent +
                  " 68%,#94cffa 98%)",
                // The slanted final glyph extends beyond its advance width.
                paddingInlineEnd: ".17em",
                marginInlineEnd: "-.11em",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }
            : {}),
        }),
      });
      const section = house
        ? chunk(4).filter((x) => !protectWords || x !== focus)
        : w.filter((x) => x !== focus);
      low(
        house
          ? lines(section, section.length === 3 && w.length > 4 ? 3 : 2)
          : [
              section.slice(
                Math.floor(Math.max(0, section.length - 1) / 3) * 3,
              ),
            ],
        {
          size: house ? 93 : 78,
          block: { lineHeight: 1.05 },
          ink: (x) => ({
            fontWeight: house ? 650 : 550,
            letterSpacing: "-.035em",
            textShadow: house ? shadow : "0 .02em .115em #000a,0 0 .35em #fff9",
            opacity: wordFade(x, house ? 89 : 76),
          }),
        },
      );
      break;
    }
    case "captions-tour": {
      put(lines(words, 2), {
        rear: true,
        role: "headline",
        size: 207,
        span: 0.83,
        color: accent,
        caps: true,
        block: { lineHeight: protectWords ? 1.06 : 0.9 },
        ink: (x) => {
          const p = out((ms - x.startMs) / scaled(245));
          return {
            letterSpacing: "-.023em",
            textShadow: protectWords
              ? "0 .025em .06em #3818009c"
              : "0 .03em .12em #f8c90542",
            opacity: p,
            filter: "blur(" + 0.24 * (1 - p) + "em)",
            translate: "0 " + 0.31 * (1 - p) + "em",
          };
        },
      });
      break;
    }
    case "captions-bulletin": {
      const n = Math.min(3, Math.ceil(words.length * 0.6)),
        p = out(entry(scaled(135)));
      put(lines(words, n), {
        align: "right",
        span: 0.6,
        block: {
          lineHeight: 1.2,
          transform: "scale(" + (0.45 + 0.55 * p) + ")",
          opacity: p,
        },
        row: (i) => ({
          alignSelf: "end",
          width: "max-content",
          justifySelf: "end",
          background: accent,
          marginLeft: "auto",
          marginTop: i ? ".06em" : 0,
          padding: ".08em .32em",
          boxShadow: "0 .09em .35em #21433b80",
          translate: i ? ".18em" : "0",
        }),
        ink: () => ({
          fontWeight: 850,
          letterSpacing: "-.024em",
          textShadow: "none",
        }),
      });
      break;
    }
    case "captions-strategist":
      put(lines(w, 3), {
        span: 0.72,
        block: { lineHeight: 1.12 },
        ink: (x) => ({
          fontWeight: 800,
          textShadow: "0 .04em .18em black,0 0 .42em black",
          opacity: wordFade(x, 65),
          WebkitTextStroke: ".026em #000",
        }),
      });
      break;
    case "captions-cozy": {
      const h = Math.min(3, Math.max(1, words.length - 2));
      put([w.slice(0, 1), w.slice(1, h), w.slice(h)], {
        size: 134,
        block: { lineHeight: 0.95 },
        ink: (x) => {
          const script = words.indexOf(x) >= h;
          return {
            fontFamily: script ? '"Great Vibes",cursive' : undefined,
            fontStyle: script ? "italic" : "normal",
            fontSize: script ? "1.19em" : "1em",
            color: script ? accent : primary,
            textShadow: "0 .03em .085em #35213999",
            WebkitTextStroke: script ? undefined : ".014em currentColor",
            letterSpacing: "-.035em",
            opacity: wordFade(x, 185),
          };
        },
      });
      break;
    }
    case "captions-vox-style": {
      const p = out(entry(scaled(235)));
      put([words.slice(0, 2)], {
        face: r.display,
        size: 164,
        caps: true,
        span: 0.92,
        role: "banner",
        color: "#080808",
        block: {
          lineHeight: 1,
          borderRadius: 0,
          background: accent,
          padding: "0 .12em",
          clipPath: "inset(-5% " + (1 - p) * 100 + "% -5% 0)",
        },
        row: () => ({ columnGap: ".6em" }),
        ink: () => ({ fontWeight: 700, textShadow: "none" }),
      });
      put([words.slice(active, active + 4)], {
        y: 86.5,
        size: 48,
        role: "speech",
        ink: (x) => ({
          fontWeight: 550,
          textTransform: "lowercase",
          background: live(x) ? accent : "#14110a80",
          color: live(x) ? "#0E0E0E" : ms >= x.startMs ? primary : "#acaca6",
          padding: ".09em",
          textShadow: "none",
        }),
      });
      break;
    }
    case "captions-aura": {
      const last = words.at(-1)!;
      put(lines(words, 4), {
        caps: true,
        span: 0.81,
        block: { lineHeight: 1.12 },
        ink: (x) => ({
          opacity: x === last && ms < x.startMs ? 0 : 1,
          fontWeight: 700,
          fontSize: x === last ? "1.2em" : "1em",
          background: x === last ? "#050507" : undefined,
          color: x === last ? accent : primary,
          textShadow: shadow,
          letterSpacing: ".045em",
        }),
      });
      break;
    }
    case "captions-tiles":
      put(lines(w, 3), {
        span: 0.82,
        block: { lineHeight: 1.05 },
        ink: (x) => ({
          fontWeight: 700,
          opacity: wordFade(x, 210),
          textShadow: "0 .025em .06em #170b2044",
          letterSpacing: "-.063em",
        }),
      });
      break;
    case "captions-commentator": {
      const big = words.at(-1)!,
        p = out(entry(scaled(280)));
      put([words.slice(0, -1), [big]], {
        block: { lineHeight: 1.04, alignSelf: "center" },
        band: {
          position: "absolute",
          top: "50%",
          transform: "translateY(-50%)",
          left: "-6%",
          right: "-6%",
          height: "max(109%,2em)",
          background:
            "repeating-linear-gradient(45deg,#fff1 0 1px,transparent 1px 5px),linear-gradient(96deg,#8a0018," +
            accent +
            " 44%,#a30014)",
          clipPath:
            "polygon(0 2%,18% 0,38% 4%,69% 1%,100% 4%,100% 96%,76% 100%,61% 96%,32% 99%,0 96%)",
          scale: "1 " + p,
        },
        ink: (x) => ({
          fontWeight: x === big ? 900 : 650,
          textTransform: x === big ? "uppercase" : "none",
          fontSize: x === big ? "3.45em" : "1em",
          opacity: x === big ? out((ms - big.startMs) / 110) : p,
          textShadow: "none",
        }),
      });
      break;
    }
    case "captions-chronicle":
      put(lines(w, 3), {
        span: 0.58,
        size: 102,
        block: { lineHeight: 1.1 },
        ink: (x) => ({
          fontWeight: 400,
          opacity: wordFade(x, 224),
          letterSpacing: ".012em",
          textShadow: shadow,
        }),
      });
      break;
  }
  return layers;
}
