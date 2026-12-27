import { studyInk, motionInk, animatedGlyphs } from "./studyInk";
import { lettering } from "./artDirection";
import { keyTransform, sampleKey } from "./keys";
import type { CaptionWord, Template } from "../templates";
import { looks } from "./effects";
import { resolveStyle, wordMotion } from "./resolve";
import "@fontsource-variable/caveat/index.css";
import { faces } from "../templates/fonts";
import { createContext, useContext } from "react";
export const FittedPlane = createContext(false);
import "./fontImports";
export function Word({
  directedInk,
  w,
  t,
  focus,
  ms,
  highlights,
  cueStart,
  cueEnd,
  leadIn,
  plane,
}: {
  directedInk?: React.CSSProperties;
  plane?: "front" | "behind";
  leadIn?: "accent" | "base";
  cueStart?: number;
  cueEnd?: number;
  highlights?: string[];
  w: CaptionWord;
  t: Template;
  focus: string;
  ms: number;
}) {
  const s = resolveStyle(t, w, focus, highlights);
  const scripted =
    (t.id === "click-stack" || t.id === "estate-split") &&
    !w.styleOverride?.animation &&
    !w.mixStyle?.animation &&
    !w.styleOverride?.templateId;
  const elapsed = ms - w.startMs;
  const reveal = scripted
    ? Math.min(1, Math.max(0, elapsed / (s.hero ? 175 : 145)))
    : 1;
  const hidden = plane && s.layer !== plane;
  const ink: React.CSSProperties =
    directedInk && !w.styleOverride?.templateId && !w.styleOverride?.look
      ? Object.fromEntries(
          Object.entries(directedInk).filter(([, v]) => v !== undefined),
        )
      : {};
  if (w.styleOverride?.font) {
    for (const key of [
      "fontSize",
      "fontFamily",
      "fontWeight",
      "fontStyle",
      "textTransform",
      "letterSpacing",
    ] as const)
      delete ink[key];
  }
  if (w.styleOverride?.animation) {
    delete ink.opacity;
    delete ink.filter;
    delete ink.translate;
    delete ink.scale;
    delete ink.rotate;
    delete ink.clipPath;
  }
  if (w.styleOverride?.colors?.text) {
    delete ink.color;
    delete ink.WebkitTextFillColor;
    delete ink.backgroundImage;
  }
  if (w.styleOverride?.shadow) delete ink.textShadow;
  if (w.styleOverride?.stroke !== undefined) delete ink.WebkitTextStroke;
  // Built-in stacked lines enter together. Explicit word effects follow the spoken word.

  const timed =
    cueStart !== undefined &&
    (t.treatment || s.study) &&
    s.mode !== "build" &&
    !w.mixStyle?.animation &&
    !w.styleOverride?.animation &&
    !w.styleOverride?.templateId
      ? {
          ...w,
          startMs:
            s.study && ["Crazy", "Crazy 2", "Perfect"].includes(s.study.name)
              ? w.startMs
              : cueStart,
          endMs: s.study ? (cueEnd ?? w.endMs) : w.endMs,
        }
      : w;
  // A fitted layer is measured first. Its editable translation and size are
  // applied in stage coordinates after that fit, once per visible word.
  const fitted = useContext(FittedPlane);
  const manual = fitted && !hidden && w.styleOverride?.transform;
  const m = wordMotion(
    manual ? { ...s, transform: { ...s.transform, x: 0, y: 0, scale: 1 } } : s,
    timed,
    ms,
  );
  const active = ms >= w.startMs && ms < w.endMs;
  const follow =
    s.mode === "follow" && !w.styleOverride?.look && !w.mixStyle?.look;
  const look = follow && active ? s.activeLook : s.look;
  const key = sampleKey(w, ms);
  const color =
    key?.color ??
    (!s.fixedColor && (s.hero || (s.highlight === "karaoke" && active))
      ? s.colors.highlight
      : s.colors.text);
  const shadow =
    s.shadow === "none"
      ? "none"
      : s.shadow === "hard"
        ? "0 6px " + s.colors.shadow
        : "0 5px 12px " + s.colors.shadow + "aa";
  const chars =
    m.reveal === undefined
      ? null
      : Array.from(
          new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(
            w.text,
          ),
          (v) => v.segment,
        );
  const count = chars ? Math.ceil(m.reveal! * chars.length) : 0;
  const fraction = Math.min(
    1,
    Math.max(0, elapsed / Math.max(1, w.endMs - w.startMs)),
  );
  const art = s.study && !w.styleOverride?.look && !w.mixStyle?.look;
  const glyphs = animatedGlyphs(
    w.text,
    s.animation.in,
    m.progress,
    !!art && s.study?.finish === "tile",
    s.colors.highlight,
  );
  const numeric =
    s.study?.format === "count" && /^\d{1,9}$/.test(w.text) && m.progress < 1;
  const typography: React.CSSProperties = {
    ...(scripted
      ? {
          translate: "0 " + 0.22 * (1 - reveal) ** 2 + "em",
          scale: 1 - (s.hero ? 0.11 : 0.035) * (1 - reveal) ** 2,
        }
      : {}),
    ...(t.id === "click-stack" && !w.styleOverride?.font
      ? {
          fontWeight: s.hero ? 800 : 650,
          fontStyle: s.hero ? "normal" : "italic",
          letterSpacing: s.hero ? "-.045em" : "-.028em",
          textShadow: "0 .045em .08em #17100dc9",
          ...(s.hero && !s.fixedColor && !key?.color && !w.styleOverride?.look
            ? {
                backgroundImage:
                  "linear-gradient(180deg,#FFE37C 0%," +
                  color +
                  " 65%,#FF6700 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextStroke: "0",
                WebkitTextFillColor: "transparent",
                textShadow: "none",
                filter: "drop-shadow(0 .05em .06em #421406b0)",
              }
            : {}),
        }
      : {}),
    ...(t.id === "estate-split" && !w.styleOverride?.font
      ? s.hero
        ? {
            fontWeight: 900,
            letterSpacing: "-.045em",
            backgroundImage:
              "linear-gradient(120deg," +
              color +
              " 15%,#9f1701 55%," +
              color +
              " 90%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextStroke: "0",
            WebkitTextFillColor: "transparent",
            textShadow: "none",
            filter:
              "drop-shadow(0 .05em 0 #81240b) drop-shadow(0 .055em .09em #32130655)",
          }
        : {
            fontFamily:
              '"Plus Jakarta Sans Variable","Noto Sans Devanagari Variable",sans-serif',
            fontWeight:
              leadIn === "accent" ? 800 : leadIn === "base" ? 480 : 650,
            ...(leadIn === "accent"
              ? { fontSize: "1.43em", marginInlineStart: ".23em" }
              : {}),
            textShadow: "0 .05em .13em #0009",
          }
      : {}),
    ...(t.id === "press-room" && s.hero && !w.styleOverride?.font
      ? {
          fontFamily: '"Playfair Display Variable",serif',
          fontStyle: "italic",
          fontWeight: 900,
        }
      : {}),
    ...(t.id === "frost" && follow
      ? {
          padding: ".06em .19em",
          borderRadius: "1em",
          background: active
            ? "linear-gradient(140deg,#ffffff64,#cceeff20)"
            : "transparent",
          boxShadow: active
            ? "inset 0 0 0 .023em #ffffffad,0 .06em .18em #0004"
            : "none",
          backdropFilter: active ? "blur(.15em)" : undefined,
          opacity: hidden
            ? 0
            : m.opacity * (key?.opacity ?? 1) * (active ? 1 : 0.74),
        }
      : {}),
    ...(t.id === "marker-sweep" && follow && active
      ? {
          background:
            "linear-gradient(#afff51,#afff51) left 68% / " +
            Math.min(100, (ms - w.startMs) * 1.5) +
            "% 83% no-repeat",
          textShadow: "none",
          color: ms - w.startMs < 45 ? s.colors.text : color,
        }
      : {}),
    ...(t.id === "running-light" && follow
      ? {
          backgroundImage:
            "linear-gradient(90deg," +
            s.colors.highlight +
            " " +
            Math.min(
              100,
              Math.max(0, ((ms - w.startMs) * 100) / (w.endMs - w.startMs)),
            ) +
            "%," +
            s.colors.text +
            " 0%)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextStroke: "0",
          WebkitTextFillColor: "transparent",
          textShadow: "none",
          filter: "drop-shadow(0 .04em .055em #000b)",
        }
      : {}),
  };
  return (
    <span
      data-glyph={w.id}
      data-word={hidden ? undefined : w.id}
      data-depth-adjust={
        manual
          ? JSON.stringify([s.transform.x, s.transform.y, s.transform.scale])
          : undefined
      }
      aria-hidden={hidden || undefined}
      data-active={active || undefined}
      data-look={look}
      data-plane={s.layer}
      style={{
        display: "inline-block",
        pointerEvents: m.opacity === 0 ? "none" : undefined,
        flex: "none",
        whiteSpace: "pre",
        position: "relative",
        zIndex: s.layer === "front" ? 1 : 0,
        opacity: hidden ? 0 : m.opacity * (key?.opacity ?? 1) * reveal,
        transform: keyTransform(key) + m.transform,
        filter: m.blur ? "blur(" + m.blur + "px)" : undefined,
        fontFamily:
          '"' +
          faces[s.font.family] +
          '","Noto Sans Devanagari Variable",sans-serif',
        fontSize:
          (s.font.size / t.font.size) * (s.hero ? s.emphasisScale : 1) + "em",
        fontWeight: s.font.weight,
        fontStyle: s.font.italic ? "italic" : "normal",
        letterSpacing: s.font.letterSpacing + "em",
        textTransform: s.font.uppercase ? "uppercase" : "none",
        color,
        textShadow: shadow,
        WebkitTextStroke: s.stroke + "px " + s.colors.stroke,
        paintOrder: "stroke fill",
        ...looks[look](s, m.progress, color),
        ...(follow && s.activeLook === "sticker" && !active
          ? { padding: ".04em .22em" }
          : {}),
        ...(follow && s.activeLook === "highlighter" && !active
          ? { paddingInline: ".08em" }
          : {}),
        ...(follow && active && look === "none" && t.id === "punch-in"
          ? { scale: 1.14 }
          : {}),
        ...(!w.styleOverride &&
        !w.mixStyle?.look &&
        !key &&
        (!w.mixStyle || t.mode === "split")
          ? lettering(
              t.id,
              s.hero,
              ms - (cueStart ?? w.startMs),
              color,
              s.colors.background,
            )
          : {}),
        ...typography,
        ...(art
          ? studyInk(s, color, active, m.progress, ms - timed.startMs, fraction)
          : {}),
        ...motionInk(s.animation.in, m.progress),
        ...(s.study && ["chat", "notice", "reply"].includes(s.study.finish)
          ? { color: "#15141A", textShadow: "none" }
          : {}),
        ...(s.study && !w.styleOverride?.font && s.study.name === "Podcast"
          ? { scale: s.hero ? 1 : 0.89 }
          : {}),
        ...ink,
        ...(manual
          ? {
              transform:
                "var(--depth-adjust,translate(0px)) " +
                (ink.transform && ink.transform !== "none"
                  ? ink.transform
                  : keyTransform(key) + m.transform),
            }
          : {}),
        ...(ink.opacity !== undefined
          ? {
              opacity: hidden
                ? 0
                : m.opacity * (key?.opacity ?? 1) * Number(ink.opacity),
            }
          : {}),
        ...(key?.color ? { color: key.color } : {}),
        ...(m.shadow ? { textShadow: m.shadow } : {}),
      }}
    >
      {glyphs ??
        (numeric ? (
          String(Math.round(+w.text * (1 - (1 - m.progress) ** 3)))
        ) : chars ? (
          <>
            {chars.slice(0, count).join("")}
            <span style={{ visibility: "hidden" }}>
              {chars.slice(count).join("")}
            </span>
          </>
        ) : (
          w.text
        ))}
    </span>
  );
}
