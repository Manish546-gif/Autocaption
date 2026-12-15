import { useEffect, useRef, useState } from "react";
import { Player } from "@remotion/player";
import { CaptionComposition } from "@subscript/shared/effects/components";

const FPS = 30;
const MIN_DURATION_MS = 1200;

function getPreviewDurationMs(captions) {
  let latestEndMs = 0;
  for (const caption of captions || []) {
    latestEndMs = Math.max(latestEndMs, Number(caption.endMs) || 0);
    for (const word of caption.words || []) {
      latestEndMs = Math.max(latestEndMs, Number(word.endMs) || 0);
    }
  }
  return Math.max(MIN_DURATION_MS, latestEndMs + 500);
}

function readablePreviewStyle(style, fontScale) {
  const resolvedStyle = style || {};
  const baseFontSize = Number(resolvedStyle.fontSize) || 58;
  return {
    ...resolvedStyle,
    fontSize: Math.min(180, Math.max(52, Math.round(baseFontSize * fontScale))),
  };
}

export default function LiveEffectPreview({
  captions,
  style,
  placeholderText,
  className,
  label = "Caption",
  fontScale = 1.15,
  available = true,
  children,
}) {
  const previewStyle = readablePreviewStyle(style, fontScale);
  const durationMs = getPreviewDurationMs(captions);
  const previewRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = previewRef.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(Boolean(entry?.isIntersecting));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={previewRef}
      className={className}
      role="img"
      aria-label={`${label} animated preview: ${placeholderText}`}
    >
      {available && isVisible ? (
        <Player
          component={CaptionComposition}
          inputProps={{
            captions,
            style: previewStyle,
            videoSrc: null,
            durationMs,
            editorControls: null,
            previewTransform: null,
          }}
          durationInFrames={Math.ceil((durationMs / 1000) * FPS)}
          fps={FPS}
          compositionWidth={360}
          compositionHeight={180}
          controls={false}
          autoPlay
          loop
          initiallyMuted
          acknowledgeRemotionLicense
          style={{ width: "100%", height: "100%" }}
        />
      ) : (
        <span aria-hidden="true">{placeholderText}</span>
      )}
      {children}
    </div>
  );
}
