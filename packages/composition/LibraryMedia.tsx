import {
  AbsoluteFill,
  Sequence,
  Loop,
  Img,
  Html5Video,
  OffthreadVideo,
  getRemotionEnvironment,
  useVideoConfig,
} from "remotion";
import type { CaptionDocument } from "../templates";
import { useId } from "react";
export function LibraryMedia({
  items,
  url = "/studio-library/",
  background,
}: {
  items: CaptionDocument["mediaCues"];
  url?: string;
  background?: boolean;
}) {
  const { fps } = useVideoConfig();
  const key = "motion-key-" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <>
      {!background && items?.some((v) => v.file.startsWith("motion-")) && (
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
          <defs>
            {/* Hardware video and off-thread decoded frames can map the
                stage to different black levels. Remove the full dark band. */}
            <filter
              id={key}
              colorInterpolationFilters="sRGB"
              x="0"
              y="0"
              width="100%"
              height="100%"
            >
              <feColorMatrix
                in="SourceGraphic"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  5 5 5 0 -1"
                result="opacity"
              />
              <feComposite in="SourceGraphic" in2="opacity" operator="in" />
            </filter>
          </defs>
        </svg>
      )}
      {items?.map((cue, i) => {
        const bg = cue.file.startsWith("bg-");
        if (bg !== !!background) return null;
        const from = Math.ceil((cue.startMs * fps) / 1000),
          end = Math.ceil((cue.endMs * fps) / 1000);
        const src = url + cue.file;
        const style = {
          width: "100%",
          height: "100%",
          objectFit: bg ? ("cover" as const) : ("contain" as const),
        };
        return (
          <Sequence
            key={i + cue.file}
            from={from}
            durationInFrames={Math.max(1, end - from)}
            layout="none"
          >
            <AbsoluteFill
              style={
                bg
                  ? {}
                  : {
                      left: (100 - cue.size) / 2 + "%",
                      top: cue.y + "%",
                      transform: "translateY(-50%)",
                      width: cue.size + "%",
                      filter: cue.file.startsWith("motion-")
                        ? "url(#" + key + ")"
                        : undefined,
                      pointerEvents: "none",
                    }
              }
            >
              {cue.file.endsWith(".mp4") ? (
                <Loop durationInFrames={cue.frames} layout="none">
                  {getRemotionEnvironment().isRendering ? (
                    <OffthreadVideo src={src} muted style={style} />
                  ) : (
                    <Html5Video
                      src={src}
                      muted
                      style={style}
                      pauseWhenBuffering
                    />
                  )}
                </Loop>
              ) : (
                <Img src={src} style={style} />
              )}
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </>
  );
}
