import { random, spring } from "remotion";
import { getEffectPreset } from "./presets.js";

function layerOf(preset, type) {
  return preset?.layers.find((layer) => layer.type === type);
}

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function springProgress(frame, fps, animation) {
  const durationInFrames = Math.max(1, Math.round(animation.durationFrames / animation.speed));
  if (animation.easing === "linear") return clamp01(frame / durationInFrames);
  if (animation.easing === "quad") return 1 - (1 - clamp01(frame / durationInFrames)) ** 2;
  if (animation.easing === "cubic") return 1 - (1 - clamp01(frame / durationInFrames)) ** 3;
  return spring({
    frame: Math.max(0, frame),
    fps,
    config: {
      damping: animation.spring.damping,
      stiffness: animation.spring.stiffness * animation.speed,
      mass: animation.spring.mass,
    },
    durationInFrames,
  });
}

export function getPresetWordVisual({
  preset,
  frame,
  fps,
  word,
  wordIndex,
  isActive,
  timeMs,
}) {
  const text = layerOf(preset, "text");
  const animation = layerOf(preset, "animation");
  const layout = layerOf(preset, "layout");
  if (!text || !animation || !layout) return null;

  const startFrame = (word.startMs / 1000) * fps;
  const endFrame = (word.endMs / 1000) * fps;
  const staggeredFrame = frame - startFrame - animation.delayFrames - wordIndex * animation.staggerFrames;
  const progress = springProgress(staggeredFrame, fps, animation);
  const localProgress = clamp01((timeMs - word.startMs) / Math.max(1, word.endMs - word.startMs));
  const transform = [];
  let opacity = frame < startFrame ? 0 : 1;
  let filter = "";
  let clipPath;
  const strength = animation.intensity;

  switch (animation.entrance) {
    case "slam":
    case "stamp":
      transform.push(`translateY(${(1 - progress) * -34 * strength}px) scale(${0.56 + progress * 0.44})`);
      if (animation.entrance === "stamp") transform.push(`rotate(${(1 - progress) * -11}deg)`);
      break;
    case "shake":
      transform.push(`translate(${Math.sin(staggeredFrame * 3.2) * 7 * strength * Math.max(0, 1 - staggeredFrame / 12)}px, 0)`);
      break;
    case "scale":
      transform.push(`scale(${0.55 + progress * 0.45})`);
      break;
    case "flicker": {
      const flicker = staggeredFrame < 12 ? Math.floor(staggeredFrame / 2) % 2 : 1;
      opacity = Math.max(0, flicker);
      break;
    }
    case "arc":
    case "orbit":
      transform.push(`translateY(${Math.cos(progress * Math.PI) * 24 * (1 - progress)}px) rotate(${Math.sin(progress * Math.PI) * 10 * (1 - progress)}deg)`);
      break;
    case "streak":
      transform.push(`translateX(${(1 - progress) * -48 * strength}px) skewX(${(1 - progress) * -14}deg)`);
      break;
    case "burst":
      transform.push(`scale(${0.3 + progress * 0.7}) rotate(${(1 - progress) * -16}deg)`);
      break;
    case "glitch":
      if (staggeredFrame >= 0 && staggeredFrame < 10) {
        transform.push(`translateX(${Math.sin(staggeredFrame * 7 + wordIndex) * 5 * strength}px)`);
        filter = `hue-rotate(${Math.sin(staggeredFrame * 4) * 35}deg)`;
      }
      break;
    case "cube":
      transform.push(`perspective(560px) rotateX(${(1 - progress) * -82}deg) scale(${0.78 + progress * 0.22})`);
      break;
    case "liquid":
      opacity = progress;
      clipPath = `inset(${100 - progress * 100}% 0 0 0)`;
      break;
    case "wipe":
      clipPath = `inset(0 ${100 - progress * 100}% 0 0)`;
      break;
    case "smoke":
      filter = `blur(${(1 - progress) * 12}px)`;
      opacity = progress;
      break;
    case "rise":
      transform.push(`translateY(${(1 - progress) * 18 * strength}px)`);
      break;
    case "fade":
      opacity = progress;
      break;
    default:
      break;
  }

  if (isActive) {
    switch (animation.active) {
      case "pulse":
        transform.push(`scale(${1 + Math.sin(localProgress * Math.PI) * 0.06 * strength})`);
        break;
      case "shake":
        transform.push(`translateX(${Math.sin(frame * 1.8) * 3 * strength}px)`);
        break;
      case "glow":
        break;
      case "flicker":
        opacity *= Math.floor(frame / 2) % 2 ? 1 : 0.78;
        break;
      case "wave":
        transform.push(`translateY(${Math.sin(frame / fps * 5 + wordIndex) * 4 * strength}px)`);
        break;
      case "spin":
        transform.push(`rotate(${Math.sin(localProgress * Math.PI * 2) * 8 * strength}deg)`);
        break;
      case "fill":
      case "none":
      default:
        break;
    }
  }

  const remainingFrames = endFrame - frame;
  if (animation.exit !== "none" && remainingFrames >= 0 && remainingFrames < fps * 0.12) {
    const exitProgress = clamp01(remainingFrames / Math.max(1, fps * 0.12));
    if (animation.exit === "fade" || animation.exit === "smoke") opacity *= exitProgress;
    if (animation.exit === "shrink") transform.push(`scale(${0.9 + exitProgress * 0.1})`);
    if (animation.exit === "smoke") filter = `blur(${(1 - exitProgress) * 8}px)`;
  }

  const fill = text.fill === "gradient"
    ? `linear-gradient(110deg, ${text.color}, ${text.activeColor}, ${text.color})`
    : text.fill === "foil"
      ? "linear-gradient(135deg, #fff5bf 0%, #c58a16 22%, #fff1a8 42%, #8d5c06 62%, #ffe9a1 82%, #a66d0a 100%)"
      : text.fill === "chrome"
        ? "linear-gradient(180deg, #ffffff 0%, #9daeba 25%, #f8fdff 46%, #738393 62%, #edf5f8 78%, #8c9aa4 100%)"
        : text.fill === "liquid" && isActive
          ? `linear-gradient(90deg, ${text.activeColor} ${Math.round(localProgress * 100)}%, ${text.color} ${Math.round(localProgress * 100)}%)`
          : null;
  const color = isActive ? text.activeColor : text.color;
  const shadows = [];
  if (text.shadow > 0) shadows.push(`0 ${Math.round(text.shadow * 0.2)}px ${text.shadow}px rgba(0,0,0,0.42)`);
  if (text.glow > 0 && (isActive || animation.active === "glow")) {
    shadows.push(`0 0 ${text.glow}px ${text.activeColor}`);
  }
  for (const stroke of text.strokes || []) {
    for (const [x, y] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [-1, 1], [1, -1]]) {
      shadows.push(`${x * stroke.width}px ${y * stroke.width}px 0 ${stroke.color}`);
    }
  }
  for (let depth = 1; depth <= text.extrusion; depth += 1) {
    shadows.push(`${depth}px ${depth}px 0 ${text.strokeColor}`);
  }

  const sizeScale =
    layout.mode === "keyword" && isActive
      ? 1 + layout.sizeVariation
      : layout.mode === "tower"
        ? 1 + ((wordIndex % 3) - 1) * layout.sizeVariation
        : 1 + (wordIndex % 2) * layout.sizeVariation * 0.25;
  if (layout.mode === "ransom") {
    transform.push(`rotate(${(random(`${preset.id}:${word.id}:tilt`) - 0.5) * 16}deg)`);
  }

  return {
    style: {
      color: fill ? "transparent" : color,
      ...(fill ? { backgroundImage: fill, backgroundClip: "text", WebkitBackgroundClip: "text" } : {}),
      ...(fill ? { backgroundSize: text.fill === "foil" || text.fill === "chrome" ? "220% 100%" : "180% 100%", backgroundPosition: `${(frame * 1.3) % 180}% 50%` } : {}),
      WebkitTextStroke: text.strokeWidth ? `${text.strokeWidth}px ${text.strokeColor}` : undefined,
      textShadow: shadows.length ? shadows.join(", ") : "none",
      opacity,
      filter: [filter, text.glow && isActive ? `drop-shadow(0 0 ${text.glow}px ${text.activeColor})` : ""].filter(Boolean).join(" ") || undefined,
      clipPath,
      transform: [...transform, `scale(${sizeScale})`].join(" "),
      transformOrigin: "center",
      display: layout.mode === "tower" || layout.mode === "stack" ? "block" : "inline-block",
      backgroundColor: undefined,
    },
    layout,
    backdrop: layerOf(preset, "backdrop"),
    extra: layerOf(preset, "extra"),
  };
}

export function getPresetVideoStyle({ preset, frame, fps, activeWord }) {
  const video = layerOf(preset, "video");
  if (!video || !activeWord) return null;
  const startFrame = (activeWord.startMs / 1000) * fps;
  const localFrame = frame - startFrame;
  const impulse = Math.max(0, 1 - localFrame / Math.max(1, fps * 0.24));
  if (!impulse) return null;
  const shakeX = Math.sin(localFrame * 2.7) * video.shake * impulse;
  const shakeY = Math.cos(localFrame * 3.1) * video.shake * impulse;
  const scale = 1 + video.punchZoom * impulse;
  return {
    transform: `scale(${scale}) translate(${shakeX}px, ${shakeY}px)`,
    flashOpacity: video.flash * impulse,
    filter: [
      video.saturation !== 1 ? `saturate(${1 + (video.saturation - 1) * impulse})` : "",
      video.blur ? `blur(${video.blur * impulse}px)` : "",
    ].filter(Boolean).join(" ") || undefined,
  };
}

export function PresetBackdrop({ visual, frame, wordId }) {
  if (!visual?.backdrop || visual.backdrop.kind === "none") return null;
  const { kind, color, opacity } = visual.backdrop;
  const wordOpacity = visual.style.opacity ?? 1;
  const background =
    kind === "burst"
      ? `radial-gradient(circle, ${color} 0%, transparent 72%)`
      : kind === "lines"
        ? `repeating-linear-gradient(115deg, transparent 0 10px, ${color}55 11px 13px, transparent 14px 22px)`
        : kind === "scanline"
          ? `repeating-linear-gradient(0deg, ${color}22 0 1px, transparent 1px 5px)`
          : color;
  const scale = kind === "burst" ? 0.9 + Math.sin(frame / 8) * 0.08 : 1;
  const brushClip = kind === "brush" ? "polygon(3% 15%, 97% 4%, 92% 84%, 8% 100%)" : undefined;
  return (
    <span
      aria-hidden
      data-preset-backdrop={kind}
      style={{
        position: "absolute",
        zIndex: -1,
        inset: kind === "underline" ? "auto 0 -0.15em" : "-0.08em -0.16em",
        height: kind === "underline" ? "0.08em" : undefined,
        borderRadius: kind === "box" ? "0.12em" : "0.04em",
        background,
        opacity: opacity * wordOpacity,
        transform: `scale(${scale})`,
        clipPath: brushClip,
        pointerEvents: "none",
      }}
      data-word-id={wordId}
    />
  );
}

export function PresetParticles({ visual, frame, wordId }) {
  if (!visual?.extra || visual.extra.kind === "none" || !visual.extra.count) return null;
  const { kind, count, seed } = visual.extra;
  const wordOpacity = visual.style.opacity ?? 1;
  return (
    <>
      {Array.from({ length: count }, (_, index) => {
        const key = `${seed}:${wordId}:${index}`;
        const x = random(`${key}:x`) * 120 - 10;
        const y = random(`${key}:y`) * 90 - 30;
        const phase = random(`${key}:phase`) * Math.PI * 2;
        const drift = (frame % 90) * (0.25 + random(`${key}:speed`) * 0.7);
        const isGlyph = ["stars", "confetti", "arcs", "matrix"].includes(kind);
        const glyph = kind === "stars"
          ? "✦"
          : kind === "confetti"
            ? ["▪", "◆", "●"][index % 3]
            : kind === "arcs"
              ? "ϟ"
              : kind === "matrix"
                ? ["0", "1", "·"][index % 3]
                : "";
        const particleSize = 2 + random(`${key}:size`) * 4;
        return (
          <span
            key={key}
            aria-hidden
            data-particle-kind={kind}
            style={{
              position: "absolute",
              left: `${x + Math.sin(phase + frame / 10) * 3}%`,
              top: `${y - drift}%`,
              width: kind === "smoke" ? `${particleSize * 4}px` : isGlyph ? "auto" : `${particleSize}px`,
              height: kind === "smoke" ? `${particleSize * 4}px` : isGlyph ? "auto" : `${particleSize}px`,
              color: kind === "flame" ? (index % 2 ? "#ff9d3d" : "#ffd36a") : kind === "arcs" ? "#8ffbff" : kind === "matrix" ? "#6bff93" : "#ffffff",
              fontSize: "0.28em",
              lineHeight: 1,
              borderRadius: kind === "pixels" ? 0 : "50%",
              background: kind === "flame"
                ? "radial-gradient(circle at 50% 70%, #fff8a0, #ff7b32 56%, transparent 75%)"
                : kind === "smoke"
                  ? "radial-gradient(circle, rgba(220,220,220,.55), rgba(160,160,160,.12) 65%, transparent)"
                  : isGlyph ? "transparent" : "#ffffff",
              opacity: wordOpacity * Math.max(0, 0.82 - (drift % 100) / 140),
              filter: kind === "smoke" ? "blur(4px)" : kind === "arcs" ? "drop-shadow(0 0 3px #8ffbff)" : undefined,
              transform: `rotate(${frame * (index % 2 ? 1 : -1)}deg)`,
              pointerEvents: "none",
            }}
          >
            {glyph}
          </span>
        );
      })}
    </>
  );
}

export function resolvePreset(id) {
  return getEffectPreset(id);
}
