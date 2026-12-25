import { useState } from "react";
import type { CaptionDocument } from "../../../packages/templates";
import {
  videoEffects,
  type VideoEffect,
} from "../../../packages/composition/videoEffects";
import "./videoEffects.css";
export function VideoEffects({
  doc,
  ids,
  change,
  playAt,
  duration,
  hasMask,
}: {
  doc: CaptionDocument;
  ids: number[];
  change: (v: CaptionDocument) => void;
  playAt: (ms: number) => void;
  duration: number;
  hasMask: boolean;
}) {
  const [all, setAll] = useState(false),
    [strength, setStrength] = useState(72);
  const items = doc.videoCues ?? [],
    words = ids.map((i) => doc.words[i]);
  const startMs = all ? 0 : Math.min(...words.map((w) => w.startMs)),
    endMs = all ? duration : Math.max(...words.map((w) => w.endMs));
  const time = (ms: number) => (ms / 1000).toFixed(2) + "s";
  const same = (name: VideoEffect) =>
    items.findIndex(
      (v) => v.name === name && v.startMs === startMs && v.endMs === endMs,
    );
  function apply(name: VideoEffect) {
    const cue = { name, startMs, endMs, strength };
    const i = same(name);
    change({
      ...doc,
      depth: name === "Person flash" ? true : doc.depth,
      videoCues:
        i === -1 ? [...items, cue] : items.map((v, j) => (j === i ? cue : v)),
    });
    playAt(startMs);
  }
  return (
    <div className="filmFx">
      <div className="fxToolbar">
        <button aria-pressed={!all} onClick={() => setAll(false)}>
          Selection
        </button>
        <button aria-pressed={all} onClick={() => setAll(true)}>
          Whole video
        </button>
        <small>
          {time(startMs)} – {time(endMs)}
        </small>
        <label>
          Strength{" "}
          <input
            type="range"
            min={1}
            max={100}
            value={strength}
            onChange={(e) => setStrength(e.target.valueAsNumber)}
          />
          {strength}%
        </label>
      </div>
      {items.length > 0 && (
        <section>
          <h4>Applied · {items.length}</h4>
          {items.map((v, i) => (
            <div className="appliedFx" key={i}>
              <button onClick={() => playAt(v.startMs)}>
                ▶ &nbsp;{v.name}
              </button>
              <small>
                {time(v.startMs)} – {time(v.endMs)} · {v.strength}%
              </small>
              <button
                onClick={() =>
                  change({ ...doc, videoCues: items.filter((_, j) => j !== i) })
                }
                aria-label={"Remove " + v.name}
              >
                ×
              </button>
            </div>
          ))}
        </section>
      )}
      {Object.entries(videoEffects).map(([k, names]) => (
        <section key={k}>
          <h4>{k}</h4>
          <div className="filmButtons">
            {names.map((name) => (
              <button
                key={name}
                aria-pressed={same(name) !== -1}
                disabled={
                  (!hasMask && name === "Person flash") ||
                  (same(name) < 0 && items.length >= 100)
                }
                onClick={() => apply(name)}
              >
                {name}
              </button>
            ))}
          </div>
          {k === "Light" && !hasMask && (
            <small>Create a mask in Depth to use Person flash.</small>
          )}
        </section>
      ))}
    </div>
  );
}
