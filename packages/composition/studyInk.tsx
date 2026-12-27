import type { CSSProperties } from "react";
import type { Resolved } from "./resolve";
import type { entries } from "./effects";
import { references } from "../templates/references";
import { titleSettings } from "../templates/motionTitles";

const clamp = (v: number) => Math.max(0, Math.min(1, v));
function contrast(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 154 ? "#15141A" : "#FFFFFF";
}
const gradient = (backgroundImage: string): CSSProperties => ({
  backgroundImage,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  WebkitTextStroke: "0",
  textShadow: "none",
  filter: "drop-shadow(0 .04em .05em #06041480)",
});
export function studyInk(
  s: Resolved,
  color: string,
  active: boolean,
  p: number,
  elapsed: number,
  fraction: number,
): CSSProperties {
  const r = s.study;
  if (!r) return {};
  const a = s.colors.highlight;
  const hot =
    s.hero ||
    (active && r.format === "follow") ||
    ["cut", "count", "phrase", "build"].includes(r.format);
  const fill = hot ? color : s.colors.text;
  const soft = {
    textShadow: "0 .035em .065em #100c1f9e,0 .08em .2em #05000e62",
  };
  if (r.category === "Promo titles") {
    const settings = titleSettings.get(r.name)!;
    switch (settings.panel) {
      case "rule":
        return {
          textShadow: "none",
          color: r.format === "follow" ? color : s.colors.text,
        };
      case "badge":
      case "label":
      case "capsule":
        return {
          textShadow: "none",
          color: s.colors.text,
          letterSpacing: "-.025em",
          fontWeight: 900,
        };
      case "halo":
        return {
          color: s.colors.text,
          textShadow:
            "0 0 .12em " + a + ",0 0 .35em " + a + ",0 .06em .08em #593452",
          WebkitTextStroke: ".015em " + a,
        };
      case "line":
        return { ...soft, letterSpacing: ".09em" };
      case "loop":
        return { ...soft, color: s.colors.text };
      case "plain":
        if (r.name === "Zine Mix")
          return { color: s.colors.text, rotate: "-3deg", textShadow: "none" };
    }
  }
  if (r.category === "Caption styles") {
    if (r.name === "Drive")
      return { ...soft, letterSpacing: ".34em", fontWeight: 600 };
    if (r.name === "Glow")
      return {
        WebkitTextStroke: ".036em #ff9fdf",
        color: "#240421",
        textShadow: "0 0 .31em #ff31af",
      };
    if (r.name === "Closed Cap")
      return {
        fontWeight: 400,
        letterSpacing: ".03em",
        background: "#101010",
        padding: ".05em",
      };
    if (r.name === "Minima" || r.name === "Flair")
      return { ...soft, letterSpacing: "-.065em" };
    if (r.name === "Daily Mail")
      return {
        WebkitTextStroke: ".08em #1600ce",
        paintOrder: "stroke fill",
        color,
      };
    if (r.name === "Eclipse" || r.name.startsWith("Energy"))
      return { textShadow: "none", color, letterSpacing: ".01em" };
    if (r.name === "Doodle")
      return {
        color,
        WebkitTextStroke: ".035em #f37976",
        paintOrder: "stroke fill",
      };
    if (r.name === "Neon" || r.name === "Mizar")
      return {
        textShadow:
          "0 0 .14em currentColor,0 0 .38em " +
          (r.name === "Mizar" ? "#8926ff" : "#ff48b8"),
        color,
      };
    if (r.format === "box") {
      const vitamin = r.name.startsWith("Vitamin"),
        green = ["Sirius", "Alcyone", "Cygnus A", "Pollux"].includes(r.name);
      return {
        ...soft,
        color: active
          ? "#ffffff"
          : green && fraction > 0.4 && fraction < 0.8
            ? "#65ff00"
            : s.colors.text,
        background: !active
          ? "transparent"
          : vitamin
            ? "linear-gradient(120deg," + a + ",#ffc848)"
            : r.name === "Recess"
              ? "linear-gradient(125deg,#c9fa47,#9988ff)"
              : "linear-gradient(140deg," + a + ",#210341 50%," + a + ")",
        padding: ".035em .095em",
        borderRadius: vitamin ? 0 : ".21em",
      };
    }
  }
  const block: CSSProperties = {
    padding: ".045em .17em",
    borderRadius: ".07em",
    textShadow: "none",
    background: a,
    color: contrast(a),
  };
  if (r.format === "box") {
    const round = r.finish === "pill" || r.finish === "glass";
    return {
      ...block,
      padding: ".025em .14em",
      borderRadius: round ? ".5em" : ".09em",
      background: active ? a : "transparent",
      color: active ? contrast(a) : s.colors.text,
      boxShadow: active && r.finish === "glow" ? "0 0 .32em " + a : "none",
      textShadow: active ? "none" : soft.textShadow,
      ...(active && r.finish === "glass"
        ? {
            background: a + "c5",
            backdropFilter: "blur(.08em)",
            boxShadow: "inset 0 0 0 .02em #ffffff77",
          }
        : {}),
      ...(active && r.finish === "tape" ? { rotate: "-3deg" } : {}),
    };
  }
  if (r.format === "pulse")
    return {
      ...soft,
      scale: active ? 1.12 + 0.085 * Math.sin(fraction * Math.PI) : 1,
    };
  if (r.format === "wipe")
    return gradient(
      "linear-gradient(90deg," +
        a +
        " " +
        fraction * 100 +
        "%," +
        s.colors.text +
        " 0%)",
    );
  if (!hot && r.finish !== "strip") return soft;
  const time = clamp(elapsed / 650);
  switch (r.finish) {
    case "strip":
      return { ...block, background: "#090909", color: "#fff" };
    case "rules":
      return {
        ...soft,
        fontStyle: "italic",
        borderBlock: ".025em solid currentColor",
        paddingInline: ".15em",
      };
    case "glow":
      return {
        textShadow:
          "0 .035em .05em #10012496,0 0 .1em " +
          fill +
          "dd,0 0 .34em " +
          fill +
          "9c,0 0 .62em " +
          fill +
          "75",
      };
    case "italic":
      return { ...soft, fontStyle: "italic", letterSpacing: "-.04em" };
    case "sheen":
      return {
        ...gradient(
          "linear-gradient(113deg," +
            fill +
            " 20%,#fff 44%," +
            fill +
            " 56%,#afb7cc 92%)",
        ),
        backgroundSize: "270% 100%",
        backgroundPosition: 100 * (1 - time) + "% 0",
      };
    case "metallic":
      return {
        ...gradient(
          "linear-gradient(174deg,#fffbe3 2%," +
            fill +
            " 35%,#76522e 49%,#fffde4 51%," +
            fill +
            " 75%,#8e542c 96%)",
        ),
        filter:
          "drop-shadow(.012em .019em 0 #674425) drop-shadow(0 .045em .024em #391701aa)",
      };
    case "gradient":
      return gradient(
        "linear-gradient(162deg,#fff6d3 -12%," +
          fill +
          " 56%," +
          s.colors.gradient +
          " 142%)",
      );
    case "outline":
      return {
        WebkitTextStroke: ".035em " + fill,
        WebkitTextFillColor: "transparent",
        textShadow: "none",
        filter: "drop-shadow(.025em .03em .025em #0007)",
      };
    case "extrusion":
      return {
        textShadow:
          Array.from(
            { length: 7 },
            (_, i) =>
              "0 " +
              (i + 1) * 0.009 +
              "em 0 color-mix(in srgb, " +
              fill +
              " 56%,black)",
          ).join(",") + ",0 .1em .09em #10081e99",
      };
    case "echo":
      return {
        textShadow:
          ".045em .08em " +
          fill +
          "90,.09em .16em " +
          fill +
          "54,.135em .24em " +
          fill +
          "22",
      };
    case "split":
      return {
        textShadow:
          "-.033em .02em #00e4ff,.04em -.01em #ed2160,0 .06em .06em #08010a99",
      };
    case "underline":
      return {
        ...soft,
        background:
          "linear-gradient(" +
          a +
          "," +
          a +
          ") left 94% / " +
          100 * p +
          "% .078em no-repeat",
      };
    case "glass":
      return {
        ...block,
        color: fill,
        background: "linear-gradient(140deg,#ffffff4a,#17132b68)",
        backdropFilter: "blur(.18em)",
        boxShadow: "inset 0 .01em 0 .012em #fff7,0 .08em .26em #10082244",
        borderRadius: ".21em",
      };
    case "sticker":
      return {
        WebkitTextStroke: ".12em #fff",
        paintOrder: "stroke fill",
        textShadow: "none",
        filter: "drop-shadow(.01em .05em 0 #2b2034)",
      };
    case "paper":
      return {
        ...block,
        background: "#fff9e8",
        color: contrast(fill) === "#FFFFFF" ? fill : "#2e2030",
        rotate: "-2deg",
        clipPath:
          "polygon(1% 8%,13% 2%,21% 8%,32% 3%,52% 7%,63% 1%,86% 5%,100% 2%,98% 92%,86% 98%,76% 93%,58% 99%,47% 94%,26% 98%,12% 93%,0 98%)",
      };
    case "bar":
      return block;
    case "tape":
      return {
        ...block,
        borderRadius: 0,
        rotate: "-3deg",
        boxShadow: "0 .05em .12em #17102045",
      };
    case "satin":
      return {
        ...gradient(
          "linear-gradient(174deg,white 3%," +
            fill +
            " 32%,#ffe5fa 46%," +
            fill +
            " 63%,#64235c 115%)",
        ),
        filter:
          "drop-shadow(0 .03em .018em #81104380) drop-shadow(0 .07em .07em #21051d8a)",
      };
    case "fur":
      return {
        WebkitTextStroke: ".055em " + fill,
        textShadow:
          Array.from(
            { length: 32 },
            (_, i) =>
              0.042 * Math.cos(i * 1.33) +
              "em " +
              0.048 * Math.sin(i * 1.33) +
              "em .017em " +
              (i % 3 ? fill : "#fff3"),
          ).join(",") + ",0 .1em .1em #241324a0",
      };
    default:
      return soft;
  }
}

export function motionInk(
  entry: keyof typeof entries,
  p: number,
): CSSProperties {
  const eased = 1 - (1 - p) ** 3;
  if (entry === "stretch") return { scale: 0.52 + 0.48 * eased + " 1" };
  if (p >= 1) return {};
  if (entry === "draw")
    return { clipPath: "inset(-35% " + (100 - eased * 125) + "% -35% -25%)" };
  if (entry === "sweep")
    return {
      maskImage:
        "linear-gradient(110deg,black " +
        (eased * 150 - 35) +
        "%,transparent " +
        eased * 150 +
        "%)",
    };
  if (entry === "shutter")
    return { clipPath: "inset(" + ((1 - eased) * 55 - 5) + "% -30%)" };
  return {};
}
const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" });
export function animatedGlyphs(
  text: string,
  entry: keyof typeof entries,
  p: number,
  tile: boolean,
  accent: string,
) {
  if (
    !tile &&
    !["cascade", "scatter", "rise-letters", "scramble"].includes(entry)
  )
    return null;
  // Avoid breaking joining scripts and preserve whole graphemes and emoji.
  if (text.length > 96 || /[\u0590-\u0dff]/u.test(text)) return null;
  const chars = Array.from(graphemes.segment(text), (v) => v.segment);
  return chars.map((char, i) => {
    const seed = (i * 17 + 5) % 13;
    const t = clamp((p - (0.56 * i) / Math.max(1, chars.length - 1)) / 0.44),
      q = (1 - t) ** 3;
    const y =
      entry === "scatter"
        ? (seed - 6) * 0.15
        : entry === "cascade"
          ? -0.58
          : 0.62;
    const paper = [accent, "#fff3ce", "#1d1631", "#ff6587", "#84e5ed"][i % 5];
    const scrambled =
      entry === "scramble" && t < 0.85 && /[a-z0-9]/i.test(char);
    return (
      <span
        key={i}
        data-animated-letter=""
        style={{
          display: "inline-block",
          opacity: t,
          transform:
            "translateY(" +
            y * q +
            "em) rotate(" +
            ((tile ? (seed - 6) * 1.14 : 0) +
              q * (entry === "scatter" ? seed * 9 - 44 : 0)) +
            "deg)",
          ...(tile
            ? {
                backgroundColor: paper,
                color: contrast(paper),
                paddingInline: ".045em",
                fontFamily: i % 2 ? "Anton" : "Inter Variable",
                boxShadow: "0 .04em .07em #0005",
                textShadow: "none",
              }
            : {}),
        }}
      >
        {scrambled ? (
          <>
            <span style={{ visibility: "hidden" }}>{char}</span>
            <span style={{ position: "absolute", inset: 0 }}>
              {String.fromCharCode(65 + ((i * 7 + Math.floor(p * 17)) % 26))}
            </span>
          </>
        ) : (
          char
        )}
      </span>
    );
  });
}
export function panelInk(id: string): CSSProperties {
  const r = references.get(id);
  if (r?.category === "Promo titles") {
    const { panel } = titleSettings.get(r.name)!;
    if (panel === "loop")
      return {
        border: ".016em solid #fff",
        borderRadius: "50%",
        padding: ".12em .72em",
        rotate: "-5deg",
        boxShadow: "0 .035em 0 #ffffffa3",
      };
    if (["rule", "badge", "label", "capsule"].includes(panel))
      return {
        background: panel === "rule" ? "#fff" : r.accent,
        borderRadius:
          panel === "capsule" ? "4em" : panel === "rule" ? ".22em" : ".09em",
        padding: panel === "capsule" ? ".3em .94em" : ".18em .42em",
        boxShadow: "0 .035em .16em #14110a29",
        rotate:
          r.name === "Paper Mix"
            ? "-3deg"
            : r.name === "Paste Up Mix"
              ? "-1deg"
              : undefined,
      };
  }
  if (r?.category === "Caption styles") {
    const plates: Record<string, string> = {
      "Cartwheel Black": "#101010",
      "Cartwheel Purple": "#431e76",
      Energy: "#eae5e9",
      "Energy II": "#eae5e9",
      Eclipse: "#191328",
      Betelgeuse: "#fff",
      Freshly: "#324045",
      Runway: "#000",
      "Orbitar Black": "#000",
      Thuban: "#fff400",
      Linear: "#fff",
      "Arion Pink": "#de2858",
      Castor: "#7406ff",
      Andromeda: "#030303",
      Zodiac: "#141925",
    };
    const tilt = [
      "Acamar",
      "Sirius",
      "Mizar",
      "Alcyone",
      "Runway",
      "Thuban",
      "Cygnus A",
    ].includes(r.name);
    if (plates[r.name] || tilt)
      return {
        background: plates[r.name],
        padding: plates[r.name] ? ".15em .32em" : 0,
        borderRadius:
          r.name === "Freshly"
            ? "2em"
            : /Cartwheel|Orbitar|Arion/.test(r.name)
              ? ".3em"
              : 0,
        rotate: tilt ? "8deg" : undefined,
      };
  }
  if (!r || !["notice", "chat", "reply"].includes(r.finish)) return {};
  const left = r.finish === "reply";
  return {
    background: r.accent,
    borderRadius:
      r.finish === "notice"
        ? ".27em"
        : left
          ? ".32em .32em .32em .02em"
          : ".32em .32em .02em .32em",
    padding: ".24em .44em",
    boxShadow: "0 .08em .26em #09091836",
  };
}
