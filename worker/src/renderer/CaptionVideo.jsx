import { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile } from "remotion";
import { CaptionComposition } from "@subscript/shared/effects/components";
import { CAPTION_FONT_BUNDLES, fontFiles } from "./font-manifest.js";

const FONT_FILES = fontFiles();

function useFontStyles() {
  return useMemo(() => {
    const faces = FONT_FILES.map((file) => {
      const url = staticFile(`fonts/${file.target}`);
      return `@font-face{font-family:"${file.family}";src:url("${url}") format("woff2");font-weight:${file.weight};font-style:${file.style};font-display:block;}`;
    });
    return faces.join("\n");
  }, []);
}

export default function CaptionVideo({
  captions = [],
  style = {},
  overlays = [],
  layoutRanges = [],
  videoSrc,
  overlayMode = false,
  durationMs = 0,
}) {
  const css = useFontStyles();
  const [handle] = useState(() => (typeof document !== "undefined" ? delayRender("caption-fonts") : null));

  useEffect(() => {
    if (handle === null) return undefined;
    let cancelled = false;
    const sample = captions
      .slice(0, 4)
      .flatMap((caption) => (caption.words || []).map((word) => word.text))
      .join(" ")
      .slice(0, 200);
    const weight = Number(style.fontWeight) || 600;
    const italic = style.italic ? "italic " : "";

    const families = [...new Set(CAPTION_FONT_BUNDLES.map((bundle) => bundle.family))];
    Promise.all(
      families.map((family) =>
        document.fonts.load(`${italic}${weight} 56px "${family}"`, sample || "Aa").catch(() => null)
      )
    )
      .then(() => document.fonts.ready)
      .then(() => {
        if (!cancelled) continueRender(handle);
      })
      .catch(() => {
        if (!cancelled) continueRender(handle);
      });

    return () => {
      cancelled = true;
      continueRender(handle);
    };
  }, [handle, captions, style.fontWeight, style.italic]);

  return (
    <AbsoluteFill style={{ backgroundColor: overlayMode ? "transparent" : "#111111" }}>
      <style>{css}</style>
      <CaptionComposition
        captions={captions}
        style={style}
        overlays={overlays}
        layoutRanges={layoutRanges}
        videoSrc={videoSrc}
        overlayMode={overlayMode}
        durationMs={durationMs}
      />
    </AbsoluteFill>
  );
}
