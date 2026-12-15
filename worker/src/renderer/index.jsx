import { Composition, registerRoot } from "remotion";
import { RESOLUTIONS } from "@subscript/shared/constants";
import CaptionVideo from "./CaptionVideo.jsx";

const DEFAULT_PROPS = {
  captions: [],
  style: {},
  overlays: [],
  layoutRanges: [],
  videoSrc: null,
  overlayMode: false,
  durationMs: 5000,
  resolution: "1080p",
  fps: 30,
};

export function calculateCaptionMetadata({ props }) {
  const meta = RESOLUTIONS[props.resolution] || RESOLUTIONS["1080p"];
  const fps = Number(props.fps) || 30;
  const durationMs = Math.max(300, Number(props.durationMs) || 5000);
  return {
    width: meta.width,
    height: meta.height,
    fps,
    durationInFrames: Math.max(fps, Math.ceil((durationMs / 1000) * fps)),
  };
}

export default function RemotionRoot() {
  return (
    <Composition
      id="CaptionVideo"
      component={CaptionVideo}
      durationInFrames={150}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={DEFAULT_PROPS}
      calculateMetadata={calculateCaptionMetadata}
    />
  );
}

registerRoot(RemotionRoot);
