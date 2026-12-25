import type { CSSProperties } from "react";
import type { Overlay } from "../templates";
import type { Backdrop } from "../templates/graphics";
import { animatedGlyphs } from "./studyInk";

const clamp = (x: number) => Math.min(1, Math.max(0, x));
export function graphicValues(text: string) {
  return text
    .split(/[,|]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 10);
}
export function Graphic({ o, ms }: { o: Overlay; ms: number }) {
  const name = o.graphic;
  if (!name) return <>{o.text}</>;
  const t = clamp((ms - o.startMs) / (o.endMs - o.startMs));
  const seconds = (ms - o.startMs) / 1000;
  const p = 1 - (1 - clamp(0.12 + Math.min(seconds / 0.4, t * 3))) ** 3;
  const a = o.accent ?? "#C6FA67";
  const items = graphicValues(o.text);
  const values = items
    .map((s) => Number(s.replace(/[^0-9.-]/g, "")))
    .map((n) => (isFinite(n) ? n : 0));
  const max = Math.max(1, ...values);
  const progress = clamp((values[0] ?? 0) / 100) * p;
  const px = clamp(t * 1.75);
  const ease = 1 - (1 - px) ** 3;
  const frame: CSSProperties = {
    position: "relative",
    display: "inline-block",
    maxWidth: "100%",
    transform: "translateY(" + (1 - p) * 0.43 + "em)",
    opacity: p,
  };
  const panel: CSSProperties = {
    ...frame,
    padding: ".24em .46em",
    borderRadius: ".22em",
    background: "#15131eee",
    boxShadow: "0 .12em .35em #0003",
    textShadow: "none",
  };
  const glyph = { color: a, marginRight: ".24em" };
  const line: CSSProperties = {
    position: "absolute",
    left: 0,
    bottom: "-.12em",
    height: ".09em",
    background: a,
    width: p * 100 + "%",
    borderRadius: ".2em",
  };
  const reveal = animatedGlyphs(o.text, "cascade", p, false, a);
  switch (name) {
    case "Chapter":
      return (
        <span
          style={{
            ...frame,
            letterSpacing: ".12em",
            textTransform: "uppercase",
            borderBlock: ".025em solid " + a,
            padding: ".18em",
          }}
        >
          {reveal}
        </span>
      );
    case "Lower third":
    case "Breaking news":
      return (
        <span
          style={{
            ...panel,
            borderRadius: 0,
            textAlign: "left",
            borderLeft: ".14em solid " + a,
            transform: "translateX(" + (p - 1) * 1.2 + "em)",
          }}
        >
          {name === "Breaking news" && (
            <small
              style={{
                color: a,
                display: "block",
                letterSpacing: ".15em",
                fontSize: ".42em",
              }}
            >
              ● LIVE
            </small>
          )}
          {items[0]}
          <small style={{ display: "block", fontSize: ".58em", color: a }}>
            {items.slice(1).join(" ")}
          </small>
        </span>
      );
    case "Big word":
      return (
        <span
          style={{
            ...frame,
            textTransform: "uppercase",
            transform: "scale(" + (1 + 0.35 * (1 - p)) + ")",
          }}
        >
          {animatedGlyphs(o.text, "rise-letters", p, false, a)}
        </span>
      );
    case "Bracket":
      return (
        <span style={frame}>
          <b style={glyph}>[</b>
          {o.text}
          <b style={{ color: a }}> ]</b>
        </span>
      );
    case "Glitch title":
      return (
        <span
          style={{ ...frame, textShadow: ".045em 0 #0af,-.04em 0 #ff185a" }}
        >
          {animatedGlyphs(o.text, "scramble", px, false, a)}
        </span>
      );
    case "Neon sign":
      return (
        <span
          style={{
            ...frame,
            textShadow: "0 0 .14em " + a + ",0 0 .35em " + a,
            border: ".025em solid " + a,
            padding: ".14em .36em",
            borderRadius: ".18em",
            boxShadow: "0 0 .18em " + a,
            opacity: p * (0.87 + 0.13 * Math.sin(seconds * 27)),
          }}
        >
          {o.text}
        </span>
      );
    case "Stamp":
    case "Tape note":
    case "Tilted label":
    case "Sticker":
      return (
        <span
          style={{
            ...panel,
            rotate:
              name === "Stamp"
                ? "-12deg"
                : name === "Sticker"
                  ? "9deg"
                  : "-5deg",
            transform:
              "scale(" + (name === "Stamp" ? 2 - p : 0.6 + 0.4 * p) + ")",
            borderRadius: name === "Sticker" ? "1em" : "0",
            border: name === "Stamp" ? ".065em double " + a : "none",
            background:
              name === "Tape note"
                ? "#ffeca7"
                : name === "Tilted label"
                  ? a
                  : "#191620",
            color: ["Tape note", "Tilted label"].includes(name)
              ? "#19181c"
              : undefined,
          }}
        >
          {o.text}
        </span>
      );
    case "Postcard":
      return (
        <span
          style={{
            ...frame,
            background: "#fff",
            padding: ".15em .15em .48em",
            rotate: "-4deg",
          }}
        >
          <span
            style={{
              display: "block",
              padding: ".5em",
              background: "#272637",
              borderBottom: ".09em solid " + a,
            }}
          >
            {o.text}
          </span>
        </span>
      );
    case "Quote":
      return (
        <span style={{ ...frame, fontStyle: "italic" }}>
          <b style={glyph}>“</b>
          {o.text} ”
        </span>
      );
    case "Notification":
    case "Chat bubble":
    case "Subscribe":
    case "Location pin":
    case "Live badge":
    case "Typewriter":
    case "Search":
    case "Cursor": {
      const icon = {
        Notification: "◉",
        "Chat bubble": "…",
        Subscribe: "▶",
        "Location pin": "⚑",
        "Live badge": "●",
        Typewriter: "",
        Search: "⌕",
        Cursor: "",
      }[name];
      const typing = name === "Typewriter" || name === "Search";
      const chars = Array.from(
        new Intl.Segmenter().segment(o.text),
        (s) => s.segment,
      );
      return (
        <span
          style={{
            ...(name === "Typewriter" || name === "Cursor" ? frame : panel),
            borderRadius:
              name === "Chat bubble" ? ".4em .4em .4em .03em" : "1em",
          }}
        >
          <b style={glyph}>{icon}</b>
          {typing
            ? chars.slice(0, Math.ceil(chars.length * px)).join("")
            : o.text}
          {typing && Math.floor(t * 9) % 2 === 0 ? "▏" : ""}
          {name === "Cursor" && (
            <b
              style={{
                position: "absolute",
                right: (1 - p) * -80 + "%",
                bottom: "-.6em",
                color: a,
              }}
            >
              ➤
            </b>
          )}
        </span>
      );
    }
    case "Star rating":
      return (
        <span style={panel}>
          {[1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              style={{
                color: i <= Math.round((values[0] ?? 0) * ease) ? a : "#595663",
              }}
            >
              ★
            </span>
          ))}
        </span>
      );
    case "Checklist":
    case "Glass list":
    case "Bullet pills":
    case "Slide cards":
      return (
        <span
          style={{ ...frame, display: "grid", gap: ".12em", textAlign: "left" }}
        >
          {items.map((s, i) => (
            <span
              key={i}
              style={{
                ...panel,
                backdropFilter:
                  name === "Glass list" ? "blur(.2em)" : undefined,
                background: name === "Glass list" ? "#ffffff29" : "#141220e8",
                borderRadius: name === "Bullet pills" ? "1em" : ".16em",
                opacity: clamp(t * items.length * 2 - i),
                translate:
                  (name === "Slide cards" ? (i % 2 ? 1 : -1) * (1 - p) : 0) +
                  "em",
              }}
            >
              <b style={glyph}>
                {name === "Checklist"
                  ? "✓"
                  : name === "Bullet pills"
                    ? "●"
                    : i + 1}
              </b>
              {s}
            </span>
          ))}
        </span>
      );
    case "Versus":
    case "Before / after":
    case "Price drop":
      return (
        <span style={panel}>
          <span
            style={{
              textDecoration: name === "Price drop" ? "line-through" : "none",
            }}
          >
            {items[0]}
          </span>
          <b style={glyph}>{name === "Versus" ? " VS " : " → "}</b>
          {items[1]}
        </span>
      );
    case "Arrow":
    case "Callout line":
      return (
        <span style={frame}>
          <span style={{ ...glyph, display: "inline-block", scale: p + " 1" }}>
            {name === "Arrow" ? "➜" : "●──"}
          </span>
          {o.text}
        </span>
      );
    case "Circle":
      return (
        <span style={frame}>
          <span
            style={{
              position: "absolute",
              inset: "-.23em",
              rotate: "-6deg",
              borderRadius: "50%",
              border: ".045em solid " + a,
              clipPath: "inset(0 " + (1 - p) * 100 + "% 0 0)",
            }}
          />
          {o.text}
        </span>
      );
    case "Underline":
    case "Highlight":
      return (
        <span style={frame}>
          <span
            style={{
              ...line,
              ...(name === "Highlight"
                ? { height: "79%", zIndex: -1, bottom: 0, background: a + "bb" }
                : {}),
            }}
          />
          {o.text}
        </span>
      );
    case "Counter":
    case "Number card":
      return (
        <span
          style={{
            ...(name === "Counter" ? frame : panel),
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {o.text.replace(/\d+(?:\.\d+)?/, (v) =>
            String(Math.round(+v * ease * 100) / 100),
          )}
        </span>
      );
    case "Countdown":
    case "Stopwatch":
      return (
        <span style={panel}>
          {name === "Stopwatch"
            ? seconds.toFixed(2) + "s"
            : Math.ceil((o.endMs - ms) / 1000)}
        </span>
      );
    case "Progress":
      return (
        <span style={panel}>
          {o.text}
          <span style={{ ...line, width: 100 * t + "%" }} />
        </span>
      );
    case "Percent ring":
      return (
        <span
          style={{
            ...frame,
            borderRadius: "50%",
            background:
              "conic-gradient(" + a + " " + progress * 360 + "deg,#302c39 0)",
            padding: ".14em",
          }}
        >
          <span
            style={{
              display: "grid",
              placeItems: "center",
              minWidth: "3em",
              aspectRatio: 1,
              borderRadius: "50%",
              background: "#14131e",
            }}
          >
            {Math.round(progress * 100)}%
          </span>
        </span>
      );
    case "Audio wave":
    case "Bars":
    case "Line graph":
      return (
        <span
          style={{
            ...panel,
            display: "inline-flex",
            height: "2.8em",
            width: "6em",
            gap: ".1em",
            alignItems: name === "Audio wave" ? "center" : "end",
          }}
        >
          {name === "Line graph" ? (
            <svg width="100%" height="100%" viewBox="0 0 200 90">
              <polyline
                points={values
                  .map((v, i) =>
                    [
                      4 + (192 * i) / Math.max(1, values.length - 1),
                      85 - 77 * clamp(v / max),
                    ].join(","),
                  )
                  .join(" ")}
                stroke={a}
                fill="none"
                strokeWidth={5}
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - ease}
              />
            </svg>
          ) : (
            (name === "Audio wave" ? Array(20).fill(0) : values).map((v, i) => (
              <i
                key={i}
                style={{
                  background: a,
                  flex: 1,
                  borderRadius: ".08em",
                  height:
                    100 *
                      (name === "Audio wave"
                        ? 0.1 + 0.8 * Math.abs(Math.sin(i * 7 + seconds * 10))
                        : clamp(v / max) * ease) +
                    "%",
                }}
              />
            ))
          )}
        </span>
      );
    case "Confetti":
    case "Hearts":
      return (
        <span style={frame}>
          {o.text}
          {Array.from({ length: 26 }, (_, i) => (
            <i
              key={i}
              style={{
                position: "absolute",
                left: 50 + Math.sin(i * 5) * 65 * t + "%",
                bottom: 90 + Math.cos(i) * 150 * t + 120 * t + "%",
                fontSize: ".44em",
                rotate: i * t * 98 + "deg",
                color: i % 2 ? a : "#ff7891",
                opacity: 1 - t,
              }}
            >
              {name === "Hearts" ? "♥" : "▪"}
            </i>
          ))}
        </span>
      );
    case "Word flood":
      return (
        <span style={frame}>
          {[-2, -1, 0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                color: i ? a : undefined,
                opacity: 1 - 0.32 * Math.abs(i),
                translate: i * (1 - p) + "em",
              }}
            >
              {o.text}
            </span>
          ))}
        </span>
      );
  }
}

export function backdropStyle(name: Backdrop, t: number): CSSProperties {
  const x = 50 + 28 * Math.sin(t * 2 * Math.PI);
  const flat: Partial<Record<Backdrop, string>> = {
    Aurora:
      "radial-gradient(ellipse at " +
      x +
      "% 60%,#90ffdf,transparent 55%),linear-gradient(145deg,#3831a4,#201632)",
    "Rose mist": "radial-gradient(at 26% 30%,#ffe7ed,#c58099)",
    "Blue dusk": "linear-gradient(#161647,#6596c2 70%,#efa69b)",
    Sand: "linear-gradient(124deg,#ecdfc1,#d0b191)",
    Sage: "linear-gradient(#bfd8cb,#819f88)",
    Slate: "#202733",
    Gradient:
      "linear-gradient(" + (45 + 90 * t) + "deg,#9866e2,#4f68dc,#43dbc2)",
    Spotlight: "radial-gradient(at " + x + "% 10%,#828299,#12121e 65%)",
    Sunburst:
      "repeating-conic-gradient(from " +
      t * 45 +
      "deg,#ffe0a5 0deg 10deg,#eab45e 10deg 20deg)",
    Vignette: "radial-gradient(#534858,#0a0713)",
    "Glowing rings":
      "repeating-radial-gradient(circle,#131028 0 5%,#9e62ee 6%,#131028 7% 12%)",
    "Light leak": "linear-gradient(110deg,#110e23,#7e2747 " + x + "%,#f9a036)",
    "Top light": "radial-gradient(ellipse at top,#cbe4ff,#2a3468 60%)",
    Swirl:
      "repeating-conic-gradient(from " +
      t * 180 +
      "deg at 30% 60%,#9e7bed 0deg,#1c105c 35deg,#9e7bed 60deg)",
  };
  if (flat[name]) return { background: flat[name] };
  const patterns: Partial<Record<Backdrop, string>> = {
    Grid: "linear-gradient(#ffffff26 1px,transparent 1px),linear-gradient(90deg,#ffffff26 1px,transparent 1px)",
    Notebook: "linear-gradient(#76a5bc 2px,#fcf6ea 2px)",
    "Polka dots": "radial-gradient(#ff6c8f 20%,transparent 21%)",
    Gingham:
      "linear-gradient(#f69a9744 50%,transparent 50%),linear-gradient(90deg,#f69a9744 50%,transparent 50%)",
    Stripes:
      "linear-gradient(45deg,#f3bfda 25%,#fff 25% 50%,#f3bfda 50% 75%,#fff 75%)",
    Pinstripe: "linear-gradient(90deg,#dacafb55 2px,transparent 2px)",
    Starfield:
      "radial-gradient(at 10% 25%,white .8%,transparent 3%),radial-gradient(at 75% 73%,#a8cdff 1%,transparent 3%)",
    Checker: "conic-gradient(#bdafe7 25%,white 0 50%,#bdafe7 0 75%,white 0)",
    Paper: "radial-gradient(#977e6b40 1px,#f3e9d7 2px)",
    "Film grain": "radial-gradient(#ffffff33 1px,#302639 2px)",
  };
  const size = ["Film grain", "Paper"].includes(name)
    ? 5
    : name === "Pinstripe"
      ? 16
      : 74;
  return {
    backgroundColor: name === "Gingham" ? "white" : "#171628",
    backgroundImage: patterns[name],
    backgroundSize: size + "px " + size + "px",
    backgroundPosition: t * size + "px 0",
  };
}

