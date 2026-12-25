import React, { useLayoutEffect, useState } from "react";
import {
  registerRoot,
  Composition,
  Img,
  staticFile,
  useCurrentFrame,
  delayRender,
  continueRender,
  AbsoluteFill,
} from "remotion";
import { templates } from "../packages/templates";
import { CaptionLayer } from "../packages/composition/Scene";
import { cues } from "../packages/composition/timeline";
const items = [
  ["Click Stack", "01:39.900", "In One Click.", [5, 8, 16]],
  ["Click Stack", "02:18.000", "Captions Like This", [4, 16, 26]],
  [
    "Estate Split",
    "10:15.700",
    "you can add Real estate Captions",
    [0, 7, 14, 17, 23, 32],
  ],
] as const;
function Compare() {
  const f = useCurrentFrame(),
    n = Math.floor(f / 60),
    i = f % 60;
  const [h] = useState(() => delayRender());
  useLayoutEffect(() => {
    Promise.all(Array.from(document.fonts).map((v) => v.load())).then(() =>
      continueRender(h),
    );
  }, [h]);
  const [name, stamp, phrase, starts] = items[n];
  const t = templates.find((t) => t.name === name)!;
  const groups = cues(
    phrase
      .split(" ")
      .map((text, j) => ({
        id: String(j),
        text,
        startMs: (starts[j] * 1000) / 30,
        endMs: ((starts[j + 1] ?? 62) * 1000) / 30,
      })),
    t,
  );
  return (
    <AbsoluteFill
      style={{
        background: "#101016",
        color: "#f8f6ff",
        fontFamily: "Inter Variable",
        padding: 28,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          fontSize: 32,
          fontWeight: 750,
        }}
      >
        {name}
        <span style={{ fontSize: 17, color: "#baa8ff" }}>
          {stamp} + {String(i).padStart(2, "0")} frames
        </span>
      </div>
      <div style={{ display: "flex", gap: 20, marginTop: 19 }}>
        {[
          "01    WHITESTAIR   /   RECORDING",
          "02    STUDIO   /   NEW RENDER",
        ].map((label, k) => (
          <div key={label}>
            <div
              style={{
                color: k ? "#c6ff82" : "#c7bdde",
                fontSize: 16,
                letterSpacing: 1.5,
                fontWeight: 650,
                marginBottom: 12,
              }}
            >
              {label}
            </div>
            <div
              style={{
                width: 408,
                height: 726,
                overflow: "hidden",
                position: "relative",
                background: "#000",
                borderRadius: 12,
              }}
            >
              <Img
                src={staticFile(k ? "base" + n + ".png" : "frame" + f + ".png")}
                style={{ width: "100%", height: "100%" }}
              />
              {k === 1 && (
                <CaptionLayer
                  template={t}
                  groups={groups}
                  ms={(i * 1000) / 30}
                  width={408}
                  height={726}
                />
              )}
            </div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 17, color: "#c0bed2", marginTop: 20 }}>
        30 fps / Right side uses a clean still from the tutorial. / Mask off
      </div>
    </AbsoluteFill>
  );
}
registerRoot(() => (
  <Composition
    id="Compare"
    width={892}
    height={912}
    fps={30}
    durationInFrames={180}
    component={Compare}
  />
));
