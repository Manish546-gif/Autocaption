import React from "react";
import { useEffect, useState } from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
  random,
  delayRender,
  continueRender,
} from "remotion";
import { Lottie } from "@remotion/lottie";
import { Captions as CaptionsKit } from "remotion-captions-kit";
import { CaptionTheme as CaptionsTheme } from "remotion-captions-themes";
import { getCaptionWordPage, splitGraphemes, clamp } from "../captions.js";
import { getTemplate, resolveStyle } from "../templates.js";
import { getEffect, SCENE_EFFECT_MAP } from "./registry.js";
import { getEffectPreset, getPresetLayout } from "./presets.js";
import {
  getPresetVideoStyle,
  getPresetWordVisual,
  PresetBackdrop,
  PresetParticles,
} from "./PresetRenderer.jsx";
import { LOTTIE_ACCENT } from "./lottie-accent.js";

const SAFE_AREA_PADDING = {
  none: { top: 0.05, bottom: 0.05 },
  tiktok: { top: 0.1, bottom: 0.16 },
  reels: { top: 0.12, bottom: 0.18 },
  shorts: { top: 0.1, bottom: 0.15 },
};

function progressOf(word, timeMs) {
  const duration = Math.max(1, word.endMs - word.startMs);
  return clamp((timeMs - word.startMs) / duration, 0, 1);
}

function wordLocalFrame(word, frame, fps) {
  return frame - (word.startMs / 1000) * fps;
}

function enterSpring(localFrame, fps, { damping = 14, stiffness = 160, mass = 0.7, durationInFrames = 18 } = {}) {
  const safeFrame = Math.max(0, localFrame);
  return spring({ frame: safeFrame, fps, config: { damping, stiffness, mass }, durationInFrames });
}

function buildWordVisual({
  effectId,
  settings,
  word,
  index,
  frame,
  fps,
  timeMs,
  isActive,
  style,
  overlay,
}) {
  const effect = getEffect(effectId);
  const merged = { ...effect.defaults, ...(settings || {}) };
  const intensity = Number(merged.intensity ?? 1);
  const speed = Number(merged.speed ?? 1);
  const localFrame = wordLocalFrame(word, frame, fps);
  const entered = localFrame >= 0;
  const enteredSpring = enterSpring(localFrame, fps, {
    damping: effectId === "bounce" ? 9 : 15,
    stiffness: 150 * speed,
    mass: 0.7,
  });
  const opacityIn = interpolate(localFrame, [0, Math.max(4, 8 / speed)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wordProgress = progressOf(word, timeMs);
  const active = isActive;
  const emphasis = Boolean(word.emphasis) || style.emphasisWords.includes(word.text.replace(/[^\p{L}\p{N}]/gu, ""));

  const visual = {
    text: style.uppercase ? word.text.toUpperCase() : word.text,
    style: {},
    ghost: null,
    transformExtra: "",
    graphemes: null,
  };

  const base = {
    display: "inline-block",
    whiteSpace: "pre",
    color: style.textColor,
    opacity: entered ? 1 : 0,
  };

  if (style.shadow) {
    base.textShadow = "0 2px 22px rgba(0,0,0,0.42)";
  }

  switch (effectId) {
    case "fade": {
      const offset = merged.direction === "none" ? 0 : (1 - enteredSpring) * 14 * intensity;
      base.opacity = entered ? opacityIn : 0;
      base.transform = `translateY(${offset}px)`;
      break;
    }
    case "pop": {
      const scale = 0.62 + 0.38 * enteredSpring;
      base.opacity = entered ? 1 : 0;
      base.transform = `scale(${scale})`;
      break;
    }
    case "bounce": {
      const scale = 0.5 + 0.5 * enteredSpring;
      const y = (1 - enteredSpring) * 10 * intensity;
      base.opacity = entered ? 1 : 0;
      base.transform = `translateY(${y}px) scale(${scale})`;
      break;
    }
    case "slide": {
      const distance = 40 * intensity;
      const direction = merged.direction || "up";
      const dx = direction === "left" ? -distance : direction === "right" ? distance : 0;
      const dy = direction === "up" ? distance : direction === "down" ? -distance : 0;
      base.opacity = entered ? opacityIn : 0;
      base.transform = `translate(${dx * (1 - enteredSpring)}px, ${dy * (1 - enteredSpring)}px)`;
      break;
    }
    case "zoom": {
      const scale = 0.7 + 0.3 * enteredSpring;
      base.opacity = entered ? opacityIn : 0;
      base.transform = `scale(${scale})`;
      break;
    }
    case "typewriter": {
      const graphemeCount = splitGraphemes(visual.text).length;
      const reveal = clamp(localFrame / Math.max(1, (word.endMs - word.startMs) / 1000) / (fps * speed), 0, 1);
      const shown = entered ? Math.max(0, Math.ceil(graphemeCount * reveal)) : 0;
      const graphemes = splitGraphemes(visual.text);
      visual.graphemes = graphemes.slice(0, shown).join("");
      visual.text = visual.graphemes;
      if (merged.cursor && active) {
        const blink = Math.floor(frame / Math.max(2, fps / 3)) % 2 === 0;
        visual.text = `${visual.graphemes}${blink ? "▌" : ""}`;
      }
      base.opacity = entered ? 1 : 0;
      break;
    }
    case "karaoke": {
      const percent = Math.round(wordProgress * 100);
      if (active) {
        base.backgroundImage = `linear-gradient(90deg, ${style.activeColor} ${percent}%, ${style.textColor} ${percent}%)`;
        base.WebkitBackgroundClip = "text";
        base.backgroundClip = "text";
        base.color = "transparent";
        base.textShadow = "none";
      }
      break;
    }
    case "wordHighlight": {
      if (active) base.color = style.activeColor;
      break;
    }
    case "boxHighlight": {
      base.padding = "0.02em 0.16em 0.08em";
      base.margin = "0 -0.04em";
      base.borderRadius = "0.12em";
      base.backgroundColor = active || emphasis ? style.boxColor : "transparent";
      base.color = active || emphasis ? style.activeTextColor : style.textColor;
      base.textShadow = active || emphasis ? "none" : base.textShadow;
      if (active) {
        base.transform = `scale(${1 + 0.015 * intensity})`;
      }
      break;
    }
    case "underline": {
      base.position = "relative";
      if (active) base.color = style.activeColor;
      visual.underline = active
        ? { color: style.activeColor, width: `${Math.round(wordProgress * 100)}%` }
        : null;
      break;
    }
    case "glow": {
      if (active) {
        const pulse = 0.8 + 0.2 * Math.sin((frame / fps) * 5 * speed);
        base.color = style.activeColor;
        base.textShadow = `0 0 ${10 * intensity * pulse}px ${style.activeColor}, 0 0 ${26 * intensity * pulse}px ${style.activeColor}55`;
      }
      break;
    }
    case "outline": {
      base.WebkitTextStroke = `${Math.max(1, style.strokeWidth || 2)}px ${style.strokeColor}`;
      if (active) base.color = style.activeColor;
      base.textShadow = "none";
      break;
    }
    case "shake": {
      const decay = Math.max(0, 1 - localFrame / (10 * speed));
      const dx = Math.sin(localFrame * 3.4) * 7 * intensity * decay;
      base.color = active ? style.activeColor : style.textColor;
      base.transform = `translateX(${dx}px)`;
      break;
    }
    case "glitch": {
      const seed = random(`glitch-${word.id || index}`) * 10;
      const activeWindow = localFrame >= 0 && localFrame < 7 * speed;
      if (activeWindow) {
        const jitter = Math.sin((localFrame + seed) * 8) * 5 * intensity;
        base.transform = `translateX(${jitter}px)`;
        base.textShadow = `${-2 * intensity}px 0 #ff2d55, ${2 * intensity}px 0 #00d4ff`;
      } else {
        base.textShadow = style.shadow ? "0 2px 22px rgba(0,0,0,0.42)" : "none";
      }
      if (active) base.color = style.activeColor;
      break;
    }
    case "wave": {
      const dy = Math.sin((frame / fps) * 2.2 * speed + index * 0.7) * 5 * intensity;
      base.transform = `translateY(${dy}px)`;
      base.color = active ? style.activeColor : style.textColor;
      break;
    }
    case "blurReveal": {
      const blur = Math.max(0, (1 - enteredSpring) * 12 * intensity);
      base.filter = `blur(${blur}px)`;
      base.opacity = entered ? opacityIn : 0;
      break;
    }
    case "motionBlur": {
      const appear = entered ? 1 : 0;
      visual.ghost =
        localFrame >= 0 && localFrame < 8 * speed
          ? {
              opacity: 0.18 * appear,
              transform: `translateX(${-10 * intensity}px) scale(1.01)`,
            }
          : null;
      base.transform = `translateX(${(1 - enteredSpring) * 8 * intensity}px)`;
      break;
    }
    case "slot": {
      const dy = (1 - enteredSpring) * 24 * intensity;
      base.opacity = entered ? opacityIn : 0;
      base.transform = `translateY(${dy}px)`;
      base.color = active ? style.activeColor : style.textColor;
      break;
    }
    case "cube": {
      const rotX = (1 - enteredSpring) * -82 * intensity;
      base.opacity = entered ? opacityIn : 0;
      base.transform = `perspective(520px) rotateX(${rotX}deg)`;
      base.transformOrigin = "50% 60%";
      base.color = active ? style.activeColor : style.textColor;
      break;
    }
    case "stack": {
      const dy = (1 - enteredSpring) * 14 * intensity;
      const scale = 0.94 + 0.06 * enteredSpring;
      base.opacity = entered ? opacityIn : 0;
      base.transform = `translateY(${dy}px) scale(${scale})`;
      base.color = active ? style.activeColor : style.textColor;
      break;
    }
    case "weight": {
      const weight = active ? 800 : entered ? 500 : 300;
      base.opacity = 1;
      base.fontWeight = weight;
      base.color = active ? style.activeColor : style.textColor;
      base.transform = active ? `scale(${1 + 0.04 * intensity})` : "scale(1)";
      break;
    }
    case "dimProgress": {
      const spoken = timeMs >= word.startMs;
      base.opacity = active ? 1 : spoken ? 0.88 : 0.35;
      base.color = active ? style.activeColor : style.textColor;
      break;
    }
    case "knockout": {
      base.opacity = 1;
      if (active) {
        base.backgroundColor = style.boxColor || "#FFFFFF";
        base.color = style.activeTextColor || "#111111";
        base.padding = `${3 * (style._widthScale || 1)}px ${10 * (style._widthScale || 1)}px`;
        base.borderRadius = `${6 * (style._widthScale || 1)}px`;
        base.transform = `scale(${1 + 0.05 * intensity})`;
        base.textShadow = "none";
      } else {
        base.color = style.textColor;
      }
      break;
    }
    default: {
      const scale = 0.7 + 0.3 * enteredSpring;
      base.transform = `scale(${scale})`;
      base.opacity = entered ? 1 : 0;
    }
  }

  if (style.strokeLayers?.length) {
    const strokeShadows = [];
    for (const stroke of style.strokeLayers.slice(0, 4)) {
      for (const [x, y] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [-1, 1], [1, -1]]) {
        strokeShadows.push(`${x * stroke.width}px ${y * stroke.width}px 0 ${stroke.color}`);
      }
    }
    base.textShadow = [base.textShadow === "none" ? "" : base.textShadow, ...strokeShadows].filter(Boolean).join(", ");
  }

  if (overlay && effect.mp4Only) {
    base.opacity = 0;
  }

  visual.style = base;
  return visual;
}

function CaptionWord({
  word,
  index,
  style,
  projectStyle,
  captionStyleOverride,
  lineStyleOverride,
  effectId,
  settings,
  isActive,
  overlay,
  timeMs,
  preset,
  wordsPerLine,
  editorControls,
  caption,
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (
    word.templateId === "no-caption" ||
    getTemplate(word.templateId)?.whitestairTheme?.noCaption
  ) return null;
  const resolvedStyle = {
    ...resolveStyle(word.templateId || caption.templateId || projectStyle.templateId, projectStyle),
    ...(word.chunkStyleOverride || {}),
    ...(captionStyleOverride || {}),
    ...(lineStyleOverride || {}),
    ...(word.styleOverride || {}),
    _widthScale: projectStyle?._widthScale || style._widthScale || 1,
  };
  resolvedStyle.fontSize = (Number(resolvedStyle.fontSize) || 58) * resolvedStyle._widthScale;
  if (editorControls?.previewTransform?.wordId === word.id) {
    Object.assign(resolvedStyle, editorControls.previewTransform.style);
  }
  if (word.styleOverride?.fontSize) {
    resolvedStyle.fontSize = word.styleOverride.fontSize * (style._widthScale || 1);
  }
  const resolvedPreset = word.styleOverride?.presetId
    ? getEffectPreset(word.styleOverride.presetId)
    : preset;
  const wordPreset = resolvedPreset && word.styleOverride?.effectLayers
    ? { ...resolvedPreset, layers: word.styleOverride.effectLayers }
    : resolvedPreset;
  const visual = buildWordVisual({
    effectId: resolvedStyle.effectId || effectId,
    settings: resolvedStyle.effectSettings || settings,
    word,
    index,
    frame,
    fps,
    timeMs,
    isActive,
    style: resolvedStyle,
    overlay,
  });
  const presetVisual = wordPreset?.available
    ? getPresetWordVisual({ preset: wordPreset, frame, fps, word, wordIndex: index, isActive, timeMs })
    : null;
  const wordStyle = presetVisual
    ? {
        ...visual.style,
        ...presetVisual.style,
        opacity: Number(presetVisual.style.opacity) * resolvedStyle.textOpacity,
        mixBlendMode: resolvedStyle.blendMode,
        transform: [visual.style.transform, presetVisual.style.transform].filter(Boolean).join(" "),
          fontFamily: resolvedStyle.fontFamily,
          fontWeight: resolvedStyle.fontWeight,
          fontSize: resolvedStyle.fontSize,
        position: "relative",
        zIndex: 1,
      }
    : {
        ...visual.style,
        opacity: Number(visual.style.opacity) * resolvedStyle.textOpacity,
        mixBlendMode: resolvedStyle.blendMode,
      };

  return (
    <span
      data-word-id={word.id}
      data-active={isActive ? "true" : "false"}
      onDoubleClick={editorControls?.onWordDoubleClick
        ? (event) => {
            event.stopPropagation();
            editorControls.onWordDoubleClick(caption, word);
          }
        : undefined}
      onPointerDown={editorControls?.selectedWordId === word.id
        ? (event) => {
            event.stopPropagation();
            editorControls.onPointerDown(event, caption, "move", word.id);
          }
        : undefined}
      onPointerMove={editorControls?.onPointerMove}
      onPointerUp={editorControls?.onPointerUp}
      onPointerCancel={editorControls?.onPointerCancel}
      style={{
        position: "relative",
        isolation: "isolate",
        display: "inline-block",
        transform: `translate(${resolvedStyle.positionX || 0}%, ${resolvedStyle.positionY || 0}%) rotate(${resolvedStyle.rotation || 0}deg) scale(${resolvedStyle.scale || 1})`,
        transformOrigin: "center",
        zIndex: resolvedStyle.positionX || resolvedStyle.positionY || resolvedStyle.rotation ? 2 : undefined,
        width: wordsPerLine > 0 && (index + 1) % wordsPerLine === 0 ? "100%" : undefined,
        fontFamily: resolvedStyle.fontFamily,
        fontWeight: resolvedStyle.fontWeight,
        fontSize: resolvedStyle.fontSize,
        marginRight: `${0.26 * resolvedStyle.fontSize}px`,
        marginBottom: `${0.08 * resolvedStyle.fontSize}px`,
      }}
    >
      {presetVisual ? (
        <>
          <PresetBackdrop visual={presetVisual} frame={frame} wordId={word.id} />
          <PresetParticles visual={presetVisual} frame={frame} wordId={word.id} />
        </>
      ) : null}
      {visual.ghost ? (
        <span
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            whiteSpace: "pre",
            color: resolvedStyle.textColor,
            opacity: visual.ghost.opacity,
            transform: visual.ghost.transform,
            pointerEvents: "none",
          }}
        >
          {visual.text}
        </span>
      ) : null}
      <span style={wordStyle}>{visual.text}</span>
      {visual.underline ? (
        <span
          aria-hidden
          style={{
            position: "absolute",
            left: 0,
            bottom: "-0.12em",
            height: `${Math.max(2, 3 * (resolvedStyle.fontSize / 58))}px`,
            width: visual.underline.width,
            backgroundColor: visual.underline.color,
            borderRadius: 999,
          }}
        />
      ) : null}
    </span>
  );
}

function CaptionBlock({ caption, style, projectStyle, timeMs, index, overlay, preset, layoutSpec, editorControls, editorPreviewStyle }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const projectTemplateStyle = projectStyle || style;
  const captionStyleOverride = { ...(caption.styleOverride || {}), ...(editorPreviewStyle || {}) };
  style = { ...style, ...captionStyleOverride };
  const isEditorSelection = editorControls?.selectedCaptionId === caption.id;
  const captionPreset = preset && style.effectLayers
    ? { ...preset, layers: style.effectLayers }
    : preset;
  const activeWord =
    caption.words.find((word) => timeMs >= word.startMs && timeMs <= word.endMs) ||
    caption.words.filter((word) => word.endMs <= timeMs).at(-1) ||
    caption.words[0];

  const startFrame = (caption.startMs / 1000) * fps;
  const localStart = frame - startFrame;
  const transition = layoutSpec?.transition || style.sceneEffects.transition || "fade";
  let transitionStyle = {};
  if (transition === "fade") {
    const opacity = interpolate(localStart, [0, Math.max(3, fps * 0.12)], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    transitionStyle = { opacity };
  } else if (transition === "slide") {
    const offset = interpolate(localStart, [0, Math.max(4, fps * 0.16)], [26, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    transitionStyle = { transform: `translateY(${offset}px)` };
  } else if (transition === "wipe") {
    const revealed = interpolate(localStart, [0, Math.max(4, fps * 0.2)], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    transitionStyle = { clipPath: `inset(0 ${100 - revealed}% 0 0)` };
  }

  const zoomOnKeyword = style.sceneEffects.zoomOnKeyword;
  const emphasisActive = zoomOnKeyword && activeWord && (
    Boolean(activeWord.emphasis) ||
    style.emphasisWords.includes(activeWord.text.replace(/[^\p{L}\p{N}]/gu, ""))
  );
  let blockScale = 1;
  if (zoomOnKeyword) {
    const pulse = emphasisActive
      ? 1 + 0.045 * Math.min(1, Math.abs(Math.sin((frame / fps) * 3)) + 0.55)
      : 1;
    blockScale = pulse;
  }

  const pad = SAFE_AREA_PADDING[style.safeArea] || SAFE_AREA_PADDING.none;
  const positionStyle =
    style.position === "top"
      ? { top: `${(pad.top + style.offset) * 100}%` }
      : style.position === "center"
        ? { top: "50%", transform: "translateY(-50%)" }
        : { bottom: `${(pad.bottom + style.offset) * 100}%` };

  const textAlign = style.align === "left" ? "flex-start" : style.align === "right" ? "flex-end" : "center";
  const fontSize = style.fontSize * (style._widthScale || 1);
  const wordsPerLine = Math.max(
    1,
    activeWord?.chunkWordsPerLine || layoutSpec?.wordsPerLine || style.wordsPerLine || 1
  );
  const layout = getPresetLayout(captionPreset, { ...style, wordsPerLine });
  const maxLines = Math.max(1, layoutSpec?.maxLines || layout.maxLines);
  const verticalLayout = layout.mode === "tower" || layout.mode === "stack";
  const wordPage = getCaptionWordPage(
    caption.words,
    activeWord?.id,
    wordsPerLine,
    maxLines
  );
  const lines = [];
  for (let index = 0; index < wordPage.words.length; index += wordsPerLine) {
    const lineIndex = Math.floor((wordPage.startIndex + index) / wordsPerLine) % maxLines;
    lines.push({
      lineIndex,
      words: wordPage.words.slice(index, index + wordsPerLine),
      startIndex: index,
      style: {
        ...style,
        ...(layoutSpec?.align ? { align: layoutSpec.align } : {}),
        ...(caption.lineOverrides?.[String(lineIndex)] || {}),
      },
    });
  }

  const bandStyle =
    style.background === "band"
      ? {
          backgroundColor: hexToRgba(style.backgroundColor, style.backgroundOpacity),
          padding: `${fontSize * 0.32}px ${fontSize * 0.5}px`,
          borderRadius: 8,
        }
      : style.background === "full"
        ? { backgroundColor: hexToRgba(style.backgroundColor, style.backgroundOpacity), padding: `${fontSize * 0.4}px` }
        : {};

  return (
    <div
      data-caption-id={caption.id}
      onPointerDown={isEditorSelection
        ? (event) => editorControls.onPointerDown(event, caption, "move")
        : undefined}
      onPointerMove={editorControls?.onPointerMove}
      onPointerUp={editorControls?.onPointerUp}
      onPointerCancel={editorControls?.onPointerCancel}
      style={{
        position: "absolute",
        left: `${(1 - style.maxWidth) * 50}%`,
        width: `${style.maxWidth * 100}%`,
        display: "flex",
        flexDirection: "column",
        alignItems: textAlign,
        ...positionStyle,
        ...transitionStyle,
        transform: `${transitionStyle.transform || positionStyle.transform || ""} translate(${style.positionX || 0}%, ${style.positionY || 0}%) rotate(${style.rotation || 0}deg) skewX(${style.skewX || 0}deg) perspective(800px) rotateX(${style.tiltX || 0}deg) rotateY(${style.tiltY || 0}deg) scale(${(style.scale || 1) * blockScale})`.trim(),
        transformOrigin: style.position === "top" ? "top center" : style.position === "bottom" ? "bottom center" : "center",
        cursor: isEditorSelection ? "move" : undefined,
        touchAction: isEditorSelection ? "none" : undefined,
      }}
    >
      <div
        style={{
          ...bandStyle,
          display: "flex",
          flexDirection: verticalLayout ? "column" : "row",
          flexWrap: verticalLayout ? "nowrap" : "wrap",
          justifyContent: verticalLayout ? "center" : textAlign,
          alignItems: "baseline",
          fontFamily: style.fontStack,
          fontWeight: style.fontWeight,
          fontStyle: style.italic ? "italic" : "normal",
          fontSize,
          lineHeight: style.lineHeight,
          letterSpacing: `${style.letterSpacing}em`,
          textAlign: style.align,
          width: style.background === "band" ? "fit-content" : "100%",
          maxWidth: "100%",
        }}
      >
        {lines.map((line) => (
          <div
            className="caption-line"
            data-line-index={line.lineIndex}
            key={`${caption.id}-line-${line.lineIndex}`}
            style={{
              width: "100%",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              justifyContent: line.style.align === "left" ? "flex-start" : line.style.align === "right" ? "flex-end" : "center",
              fontFamily: line.style.fontStack,
              fontSize: line.style.fontSize * (line.style._widthScale || 1),
              lineHeight: line.style.lineHeight,
              letterSpacing: `${line.style.letterSpacing}em`,
              transform: `translate(${line.style.positionX || 0}%, ${line.style.positionY || 0}%) rotate(${line.style.rotation || 0}deg) scale(${line.style.scale || 1})`,
              transformOrigin: "center",
            }}
          >
            {line.words.map((word, offset) => (
              <CaptionWord
                key={word.id || `${caption.id}-${wordPage.startIndex + line.startIndex + offset}`}
                word={word}
                index={line.startIndex + offset}
                style={{ ...line.style, fontSize: line.style.fontSize * (line.style._widthScale || 1) }}
                projectStyle={projectTemplateStyle}
                captionStyleOverride={captionStyleOverride}
                lineStyleOverride={caption.lineOverrides?.[String(line.lineIndex)]}
                effectId={line.style.effectId}
                settings={line.style.effectSettings}
                isActive={activeWord?.id === word.id}
                overlay={overlay}
                timeMs={timeMs}
                preset={captionPreset}
                wordsPerLine={0}
                editorControls={editorControls}
                caption={caption}
              />
            ))}
          </div>
        ))}
      </div>
      {style.sceneEffects.stickers && emphasisActive ? (
        <Sticker frame={frame} fps={fps} score={index} color={style.activeColor} size={fontSize * 0.8} />
      ) : null}
      {style.sceneEffects.progressBar ? (
        <PageProgress
          frame={frame}
          fps={fps}
          durationInFrames={durationInFrames}
          caption={caption}
          color={style.activeColor}
          fontSize={fontSize}
        />
      ) : null}
      {isEditorSelection ? (
        <div className="caption-transform-controls" aria-label="Caption transform handles">
          <button
            type="button"
            className="caption-transform-handle rotate"
            aria-label="Rotate selected caption"
            title="Drag to rotate"
            onPointerDown={(event) => {
              event.stopPropagation();
              editorControls.onPointerDown(event, caption, "rotate");
            }}
            onClick={(event) => event.stopPropagation()}
          />
          <button
            type="button"
            className="caption-transform-handle resize"
            aria-label="Resize selected caption"
            title="Drag to resize"
            onPointerDown={(event) => {
              event.stopPropagation();
              editorControls.onPointerDown(event, caption, "resize");
            }}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
    </div>
  );
}

function Sticker({ frame, fps, score, color, size }) {
  const glyph = ["✳", "→", "●", "✦"][Math.abs(score) % 4];
  const rotation = Math.sin((frame / fps) * 1.6) * 14;
  const scale = 0.9 + Math.sin((frame / fps) * 2.4) * 0.08;
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        right: -size * 0.4,
        top: -size * 0.55,
        fontSize: size,
        color,
        transform: `rotate(${rotation}deg) scale(${scale})`,
        opacity: 0.9,
      }}
    >
      {glyph}
    </div>
  );
}

function PageProgress({ frame, fps, durationInFrames, caption, color, fontSize }) {
  const startFrame = (caption.startMs / 1000) * fps;
  const span = Math.max(1, Math.min(durationInFrames, (caption.endMs / 1000) * fps) - startFrame);
  const ratio = clamp(((frame - startFrame) / span) * 100, 0, 100);
  return (
    <div
      aria-hidden
      style={{
        width: "100%",
        height: Math.max(2, fontSize * 0.04),
        backgroundColor: "rgba(255,255,255,0.18)",
        borderRadius: 999,
        marginTop: fontSize * 0.3,
        overflow: "hidden",
      }}
    >
      <div style={{ width: `${ratio}%`, height: "100%", backgroundColor: color }} />
    </div>
  );
}

function SceneShapes({ frame, fps, style, width, height }) {
  const t = frame / fps;
  return (
    <AbsoluteFill aria-hidden style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: width * 0.06,
          top: height * 0.12,
          width: width * 0.16,
          height: 1,
          backgroundColor: style.textColor,
          opacity: 0.28,
          transform: `translateY(${Math.sin(t * 0.6) * 18}px) rotate(${-12 + Math.sin(t * 0.4) * 3}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: width * 0.08,
          bottom: height * 0.1,
          width: width * 0.1,
          height: width * 0.1,
          border: `1px solid ${style.textColor}`,
          opacity: 0.22,
          transform: `rotate(${t * 8}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: width * 0.16,
          top: height * 0.22,
          width: 6,
          height: 6,
          borderRadius: 999,
          backgroundColor: style.activeColor,
          opacity: 0.55,
          transform: `translateY(${Math.cos(t * 0.9) * 22}px)`,
        }}
      />
    </AbsoluteFill>
  );
}

function SceneLottie({ width }) {
  const size = width * 0.18;
  // lottie-web annotates the animation object (`__complete`), so hand it a
  // fresh clone rather than the frozen module constant.
  const animationData = React.useMemo(() => JSON.parse(JSON.stringify(LOTTIE_ACCENT)), []);
  return (
    <div aria-hidden style={{ position: "absolute", right: width * 0.05, top: width * 0.05, width: size, height: size, opacity: 0.55 }}>
      <Lottie animationData={animationData} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}

/**
 * Injects a user-uploaded font (stored as a data URL on the project style) for
 * both the Remotion Player preview and off-thread exports, and blocks the frame
 * until the browser has actually loaded it.
 */
function CustomFontFace({ family, dataUrl }) {
  const [handle] = useState(() => (
    dataUrl && typeof document !== "undefined" ? delayRender("custom-font") : null
  ));

  useEffect(() => {
    if (handle === null || !family || !dataUrl) return undefined;
    const safeFamily = String(family).replace(/["\\]/g, "");
    let node = document.getElementById("subscript-custom-font");
    if (!node) {
      node = document.createElement("style");
      node.id = "subscript-custom-font";
      document.head.appendChild(node);
    }
    node.textContent = `@font-face{font-family:"${safeFamily}";src:url("${dataUrl}");font-style:normal;font-weight:400;font-display:block;}`;
    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      continueRender(handle);
    };
    document.fonts.load(`16px "${safeFamily}"`).then(release).catch(release);
    return release;
  }, [handle, family, dataUrl]);

  return null;
}

function hexToRgba(hex, alpha) {
  const clean = String(hex).replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((char) => char + char).join("") : clean;
  const int = Number.parseInt(full, 16);
  const r = (int >> 16) & 255;
  const g = (int >> 8) & 255;
  const b = int & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function CaptionOverlay({ overlay, frame, fps, width }) {
  if (overlay.type === "sound") return null;
  const startFrame = (overlay.startMs / 1000) * fps;
  const endFrame = (overlay.endMs / 1000) * fps;
  const localFrame = frame - startFrame;
  const transitionFrames = Math.max(1, Math.round(fps * 0.18));
  const enterProgress = interpolate(localFrame, [0, transitionFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitProgress = interpolate(frame, [endFrame - transitionFrames, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const progress = Math.min(enterProgress, exitProgress);
  const content = overlay.type === "emoji" ? overlay.emoji : overlay.text;
  if (!content) return null;
  const style = overlay.style || {};
  const slideOffset = overlay.transition === "slide" ? (1 - enterProgress) * 32 : 0;
  const wipe = overlay.transition === "wipe"
    ? `inset(0 ${100 - enterProgress * 100}% 0 0)`
    : undefined;

  return (
    <div
      data-overlay-id={overlay.id}
      style={{
        position: "absolute",
        left: `${overlay.x}%`,
        top: `${overlay.y}%`,
        transform: `translate(-50%, calc(-50% + ${slideOffset}px)) rotate(${overlay.rotation}deg) scale(${overlay.scale})`,
        transformOrigin: "center",
        opacity: overlay.transition === "none" ? exitProgress : progress,
        clipPath: wipe,
        color: style.textColor || "#FFFFFF",
        fontFamily: style.fontFamily || "Inter Tight",
        fontSize: (Number(style.fontSize) || 58) * (width / 1080),
        fontWeight: style.fontWeight || 700,
        textShadow: style.shadow === false ? "none" : "0 2px 18px rgba(0,0,0,0.45)",
        whiteSpace: "pre-wrap",
        textAlign: "center",
        pointerEvents: "none",
      }}
    >
      {content}
    </div>
  );
}

export function CaptionComposition({
  captions = [],
  style: styleOverrides = {},
  videoSrc,
  overlays = [],
  layoutRanges = [],
  overlayMode = false,
  editorControls,
}) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const timeMs = (frame / fps) * 1000;
  const baseStyle = resolveStyle(styleOverrides.templateId, styleOverrides);
  const canvasBackground = baseStyle.canvasBackground || "original";
  const canvasBackgroundColor = {
    original: "#111111",
    green: "#00FF00",
    blue: "#0000FF",
    black: "#000000",
    transparent: "transparent",
  }[canvasBackground];
  const style = {
    ...baseStyle,
    _widthScale: width / 1080,
    sceneEffects: { ...baseStyle.sceneEffects, ...(styleOverrides.sceneEffects || {}) },
    effectSettings: { ...baseStyle.effectSettings, ...(styleOverrides.effectSettings || {}) },
  };

  const activeCaption =
    captions.find((item) => timeMs >= item.startMs - 60 && timeMs <= item.endMs + 60) || null;
  const captionTemplate = getTemplate(activeCaption?.templateId || style.templateId);
  const caption = activeCaption?.templateId === "no-caption" ||
    captionTemplate.whitestairTheme?.noCaption ||
    (!activeCaption?.templateId && style.templateId === "no-caption")
    ? null
    : activeCaption;
  const captionStyle = caption?.templateId
    ? resolveStyle(captionTemplate.id, {
        ...(caption.styleOverride || {}),
        customFontName: style.customFontName,
        customFontFamily: style.customFontFamily,
        customFontData: style.customFontData,
        aspectRatio: style.aspectRatio,
        safeArea: style.safeArea,
      })
    : { ...style, ...(caption?.styleOverride || {}) };
  const selectedPreset = getEffectPreset(captionStyle.presetId);
  const preset =
    selectedPreset?.available
      ? {
          ...selectedPreset,
          layers: captionStyle.effectLayers || selectedPreset.layers,
        }
      : null;
  const activeWord = caption?.words.find(
    (word) => timeMs >= word.startMs && timeMs <= word.endMs
  );
  const dynamicTemplateId = activeWord?.templateId || caption?.templateId || style.templateId;
  const dynamicLayouts = getTemplate(dynamicTemplateId).dynamicLayouts || [];
  const selectedLayoutRange = layoutRanges.find((range) =>
    timeMs >= range.startMs && timeMs < range.endMs
  );
  const layoutId = selectedLayoutRange?.layoutId || activeWord?.layoutId;
  let autoLayout = null;
  if (dynamicLayouts.length && caption) {
    const cycleDuration = dynamicLayouts.reduce((sum, item) => sum + item.durationMs, 0);
    let cycleTime = Math.max(0, timeMs - caption.startMs) % cycleDuration;
    autoLayout = dynamicLayouts.find((item) => {
      if (cycleTime < item.durationMs) return true;
      cycleTime -= item.durationMs;
      return false;
    }) || dynamicLayouts[0];
  }
  const layoutSpec = dynamicLayouts.find((item) => item.id === layoutId) || autoLayout;
  const activeOverlays = overlays.filter((item) => timeMs >= item.startMs && timeMs < item.endMs);
  const packageRenderer = caption?.templateId
    ? captionTemplate.renderer === "native" ? null : captionTemplate.renderer
    : style.renderer === "native" ? null : style.renderer || captionTemplate.renderer;
  const usePackageRenderer = Boolean(
    caption &&
      packageRenderer &&
      !caption.words.some((word) => word.templateId) &&
      !caption.words.some((word) => word.styleOverride)
  );
  const packageStyle = captionStyle;
  const packageWords = caption?.words.map((word) => ({
    word: word.text,
    text: word.text,
    start: word.startMs / 1000,
    end: word.endMs / 1000,
  })) || [];
  const videoReaction = !overlayMode && canvasBackground === "original" && preset
    ? getPresetVideoStyle({ preset, frame, fps, activeWord })
    : null;

  return (
    <AbsoluteFill style={{ backgroundColor: overlayMode ? "transparent" : canvasBackgroundColor }}>
      <CustomFontFace family={style.customFontFamily} dataUrl={style.customFontData} />
      {!overlayMode && canvasBackground === "original" && videoSrc ? (
        <AbsoluteFill style={{ backgroundColor: "#111111" }}>
          <AbsoluteFill style={videoReaction || {}}>
            <OffthreadVideo
              src={videoSrc}
              muted={overlayMode}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}
      {videoReaction?.flashOpacity > 0 ? (
        <AbsoluteFill
          aria-hidden
          style={{
            backgroundColor: "#ffffff",
            opacity: videoReaction.flashOpacity,
            pointerEvents: "none",
          }}
        />
      ) : null}
      {!overlayMode && canvasBackground === "original" ? (
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.42) 100%)",
          }}
        />
      ) : null}
      {style.sceneEffects.shapes ? (
        <SceneShapes frame={frame} fps={fps} style={style} width={width} height={height} />
      ) : null}
      {style.sceneEffects.lottie ? <SceneLottie width={width} /> : null}
      {caption && usePackageRenderer && packageRenderer === "remotion-captions-kit" ? (
        <CaptionsKit
          words={packageWords}
          preset={captionTemplate.rendererPreset}
          theme={{
            fontFamily: packageStyle.fontStack,
            fontSize: packageStyle.fontSize * (width / 1080),
            fontWeight: packageStyle.fontWeight,
            textColor: packageStyle.textColor,
            activeColor: packageStyle.activeColor,
            pillColor: packageStyle.boxColor,
            position: packageStyle.position,
            edgeOffset: packageStyle.offset,
            maxWidth: packageStyle.maxWidth,
            paddingX: (1 - packageStyle.maxWidth) / 2,
            uppercase: packageStyle.uppercase,
            strokeWidth: packageStyle.strokeWidth,
            strokeColor: packageStyle.strokeColor,
          }}
          emphasis={packageStyle.emphasisWords.map((word) => ({
            words: [word],
            color: packageStyle.activeColor,
          }))}
        />
      ) : null}
      {caption && usePackageRenderer && packageRenderer === "remotion-captions-themes" ? (
        <CaptionsTheme
          data={{ lines: [{ words: packageWords }] }}
          theme={captionTemplate.rendererPreset}
          primaryColor={packageStyle.textColor}
          secondaryColor={packageStyle.activeColor}
          fontSize={packageStyle.fontSize * (width / 1080)}
        />
      ) : null}
      {caption && !usePackageRenderer ? (
        <CaptionBlock
          caption={caption}
          style={captionStyle}
          projectStyle={style}
          timeMs={timeMs}
          index={captions.indexOf(caption)}
          overlay={overlayMode}
          preset={preset}
          editorControls={editorControls}
          layoutSpec={layoutSpec}
          editorPreviewStyle={editorControls?.previewTransform?.captionId === caption.id && !editorControls.previewTransform.wordId
            ? editorControls.previewTransform.style
            : null}
        />
      ) : null}
      {activeOverlays.map((item) => (
        <CaptionOverlay key={item.id} overlay={item} frame={frame} fps={fps} width={width} />
      ))}
    </AbsoluteFill>
  );
}

export { SCENE_EFFECT_MAP };
export default CaptionComposition;
