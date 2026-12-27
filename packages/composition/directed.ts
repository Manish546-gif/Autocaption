import { depthInk } from "./depthInk";
import { depthProfiles } from "../templates/depthProfiles";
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
  targetY?: number;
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
const shadow = "0 .04em .08em #090811df,0 0 .15em #08040e99";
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
    profile = depthProfiles[id],
    track = tracks[id] ?? profile!;
  const words = cue.lines.flat(),
    focus = words.find((w) => w.id === cue.focus) ?? words[0];
  const layers: Layer[] = [];
  const w = words.filter((x) => ms >= x.startMs);
  const primary = t.colors.text,
    accent =
      profile && t.colors.highlight === r.accent
        ? profile.color
        : t.colors.highlight;
  const y =
      profile && t.layout.position === (tracks[id]?.y ?? 25)
        ? profile.y
        : t.layout.position,
    lower = subY ?? profile?.subtitle ?? track.subtitle ?? 72;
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
    const headline = rear && profile;
    const family = headline && face === r.display ? headline.face : face;
    const template: Template = {
      ...t,
      id: "direct",
      mode: undefined,
      treatment: undefined,
      emphasisScale: 1,
      highlight: "none",
      category: "Directed",
      font: {
        family,
        weight: weight[family],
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
        targetY: headline ? y / 100 : undefined,
        span: headline ? headline.span : undefined,
        block: headline
          ? { lineHeight: headline.face === "Anton" ? 1 : 0.92 }
          : undefined,
        ...style,
        ink: (word, i) => ({
          color,
          fontWeight:
            headline && family === headline.face ? headline.weight : undefined,
          ...style.ink?.(word, i),
        }),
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
          size: profile!.size,
          ink: () => ({
            ...tight,
            letterSpacing: "-.048em",
            textShadow: "0 .018em .035em #1c090a77",
          }),
        });
      low(lines(lead, 2).slice(-2), {
        size: 136,
        color: primary,
        ink: (x) => ({
          ...tight,
          fontWeight: 400,
          fontStyle: "italic",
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
        size: profile!.size,
        color: lit ? accent : primary,
        span: profile!.span,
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
        size: profile!.size,
        color: accent,
        span: 0.8,
        block: {
          lineHeight: protectWords ? 0.96 : 0.9,
          transformOrigin: "left center",
        },
        ink: (x) => ({
          ...tight,
          opacity: mini || ms >= x.startMs ? 1 : 0,
          letterSpacing: "-.025em",
          scale: 0.88 + 0.12 * out((ms - x.startMs) / scaled(100)) + " 1",
          textShadow: "0 .035em .02em #24030042",
        }),
      });
      low([lead], {
        role: "lead",
        size: 75,
        block: { lineHeight: 0.97 },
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
        size: profile!.size,
        color: accent,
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
          size: 156,
          y: lower + 6.2,
          span: 0.82,
          ink: () => ({
            fontStyle: "italic",
            WebkitTextFillColor: "transparent",
            WebkitTextStroke: ".018em #F4EDA0",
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
        size: profile!.size,
        caps: house,
        ink: () => ({
          fontWeight: profile!.weight,
          textTransform: house ? "uppercase" : "lowercase",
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
        size: profile!.size,
        color: accent,
        caps: true,
        block: { lineHeight: protectWords ? 0.975 : 0.9 },
        ink: (x) => {
          const p = out((ms - x.startMs) / scaled(7000 / 30));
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
    default: {
      if (!profile) break;
      const single =
        id === "whitestair-estate" || id === "moonshot-wall-projection";
      const hero = single ? words[active] : focus;
      const pastel = id === "moonshot-pastel-fisheye",
        estate4 = id === "whitestair-estate-4";
      const stacked =
        id === "moonshot-deep-focus" || id === "whitestair-estate-4";
      // The orbiting side words and the trailing italic are part of the
      // headline lockup. Reserve their resting widths even during the reveal.
      const arc = id === "moonshot-spatial-white";
      const studioSwitch = id === "moonshot-studio-switch";
      const orbit = profile.motion === "orbit";
      const left =
        id === "moonshot-studio-switch" ||
        id === "whitestair-estate-flash" ||
        orbit;
      const spokenEntry =
        /estate-flash|estate-stack|rise-up|soft-stack|colour-stack|studio-switch|pastel-fisheye|dimension-story|spatial-yellow|spatial-white|spatial-stretch/.test(
          id,
        );
      const start =
        single ||
        spokenEntry ||
        /number-story|estate-glide|estate-hook|monument|tall-bevel|ghostline/.test(
          id,
        )
          ? hero.startMs
          : cue.start;
      const duration = scaled((profile.frames * 1000) / 30);
      const progress = (at: number) =>
        mini ? 1 : ms < at ? 0 : duration ? clamp((ms - at) / duration) : 1;
      const ink = (x: Word): CSS => {
        const at = stacked || pastel || arc || studioSwitch ? x.startMs : start;
        const p = progress(at);
        const normal = estate4 && x.id !== hero.id;
        if ((arc || studioSwitch) && x.id !== hero.id) {
          const leftSide =
            words.findIndex((word) => word.id === x.id) < words.indexOf(hero);
          return {
            color: primary,
            fontFamily: studioSwitch
              ? '"Playfair Display Variable",serif'
              : undefined,
            fontStyle: studioSwitch ? "italic" : "normal",
            fontSize: studioSwitch ? "1.09em" : ".42em",
            fontWeight: studioSwitch ? 750 : 650,
            letterSpacing: "-.032em",
            textShadow: shadow,
            rotate: arc ? (leftSide ? 18 : -18) + "deg" : undefined,
            translate: arc ? "0 -.20em" : undefined,
            opacity: mini ? 1 : wordFade(x, 85),
            scale: 0.88 + 0.12 * out(p),
          };
        }
        return {
          ...depthInk(id, profile, accent, p),
          ...(normal
            ? { color: primary, textShadow: shadow, fontSize: ".79em" }
            : {}),
          ...(pastel
            ? {
                rotate: x.id === hero.id ? "-7deg" : "7deg",
                scale: 0.92 - 0.61 * (1 - p) + " 1",
                textShadow: "0 .04em .08em #211403bb",
              }
            : {}),
          ...(!mini && ms < at ? { opacity: 0 } : {}),
        };
      };
      const display = clean(hero);
      if (
        profile.motion === "roll" &&
        /^[\d,]+$/.test(display.text) &&
        progress(start) < 1
      ) {
        const value = Number(display.text.replace(/,/g, ""));
        if (Number.isSafeInteger(value))
          display.text = Math.round(
            value * out(progress(start)),
          ).toLocaleString("en-US", {
            useGrouping: display.text.includes(","),
          });
      }
      const headlineRows = arc
        ? [words.map(clean)]
        : studioSwitch
          ? [[display], words.slice(words.indexOf(hero) + 1)]
          : estate4 && words.at(-1) === hero && words.length >= 3
            ? [...lines(words.slice(0, -1).map(clean), 2), [display]]
            : stacked
              ? estate4
                ? lines(words.map(clean), 2)
                : [[clean(words[0])], words.slice(1).map(clean)]
              : pastel
                ? [words.slice(words.indexOf(hero)).map(clean)]
                : [[display]];
      put(headlineRows, {
        role: "headline",
        rear: true,
        size: profile.size,
        align: left ? "left" : "center",
        caps: profile.casing === "upper",
        color: accent,
        ink,
        block: {
          lineHeight: stacked
            ? 1
            : profile.face === "Anton" ||
                profile.italic ||
                profile.motion === "write"
              ? 1.02
              : 0.94,
        },
        row: (index) => ({
          paddingLeft: studioSwitch && index === 1 ? ".85em" : undefined,
          columnGap: pastel ? ".045em" : arc ? ".105em" : ".14em",
        }),
      });
      if (single || stacked || arc) break;
      const leadStyle =
        /number-story|gradient-estate|dimension-story|estate-stack|estate-glide|estate-hook|rise-up|soft-stack|studio-switch|monument|tall-bevel|estate-flash|pastel-fisheye|spatial-stretch|colour-stack|spatial-yellow/.test(
          id,
        );
      const before = leadStyle ? w.slice(0, words.indexOf(hero)) : [];
      const after =
        pastel || studioSwitch
          ? []
          : w.filter((x) => x.id !== hero.id && !before.includes(x));
      const serif = id === "moonshot-sprayline" || id === "moonshot-crimson";
      const leftLead =
        left || /estate-stack|gradient-estate|tall-bevel/.test(id);
      if (before.length)
        low(
          lines(
            before.slice(-4),
            id === "moonshot-spatial-yellow"
              ? 1
              : id === "moonshot-estate-stack" || id === "moonshot-colour-stack"
                ? 2
                : 4,
          ),
          {
            role: "lead",
            align: leftLead ? "left" : "center",
            y: Math.max(5, y - 9),
            size:
              id === "moonshot-estate-stack"
                ? 132
                : pastel
                  ? 155
                  : id === "moonshot-rise-up"
                    ? 94
                    : 74,
            block: { lineHeight: 0.95 },
            face:
              id === "moonshot-monument"
                ? "Caveat"
                : pastel
                  ? "Instrument Serif"
                  : r.body,
            ink: (x) => ({
              ...tight,
              fontWeight:
                id === "moonshot-estate-stack" ||
                id === "moonshot-spatial-yellow"
                  ? 850
                  : 500,
              fontStyle:
                pastel ||
                /rise-up|studio-switch|spatial-stretch|colour-stack/.test(id)
                  ? "italic"
                  : "normal",
              fontSize:
                id === "moonshot-colour-stack" && x === before.at(-1)
                  ? "1.65em"
                  : undefined,
              color:
                id === "moonshot-estate-stack" && x === before[1]
                  ? "#FE36B8"
                  : id === "moonshot-colour-stack" && x === before[2]
                    ? "#32D5F9"
                    : id === "moonshot-monument" || pastel
                      ? accent
                      : primary,
              opacity: wordFade(x, 67),
            }),
          },
        );
      const last = after.slice(-4);
      if (orbit) {
        low([last], {
          size: 120,
          face: "Inter Tight",
          align: "right",
          color: accent,
          block: { writingMode: "vertical-rl", lineHeight: 1.06 },
          row: () => ({ flexDirection: "row" }),
          ink: (x) => ({ ...tight, fontWeight: 750, opacity: wordFade(x, 80) }),
        });
        break;
      }
      low(
        lines(
          last,
          id === "moonshot-rise-up"
            ? 1
            : id === "moonshot-gradient-estate"
              ? 4
              : (last.length >= 3 && serif) || last.length === 4
                ? 2
                : 3,
        ),
        {
          align: "center",
          size:
            id === "whitestair-estate-flash"
              ? 194
              : id === "moonshot-gradient-estate"
                ? 70
                : id === "moonshot-rise-up"
                  ? 107
                  : serif
                    ? 136
                    : 86,
          face: serif ? "Instrument Serif" : r.body,
          block: { lineHeight: 1.1 },
          ink: (x, i) => ({
            ...tight,
            fontWeight: serif ? 400 : 650,
            fontStyle: /spatial-stretch|rise-up/.test(id) ? "italic" : "normal",
            textTransform:
              id === "moonshot-rise-up" && i === 1 ? "uppercase" : undefined,
            textShadow: id === "whitestair-estate-flash" ? "none" : shadow,
            color:
              (id === "moonshot-rise-up"
                ? i === 1
                : /calligraph|gatekeep/.test(id)
                  ? i === 1
                  : live(x)) &&
              !id.startsWith("whitestair-") &&
              !/lime-swipe|gradient-estate|tall-bevel|sprayline|signal/.test(id)
                ? id === "moonshot-colour-stack"
                  ? "#4CFAFC"
                  : id === "moonshot-rise-up"
                    ? "#4DA4FF"
                    : accent
                : primary,
            opacity: wordFade(x, 67),
            WebkitTextStroke:
              id === "whitestair-estate-flash" ? ".035em #ffe580" : undefined,
            WebkitTextFillColor:
              id === "whitestair-estate-flash" ? "transparent" : undefined,
          }),
        },
      );
      break;
    }
  }
  return layers;
}
