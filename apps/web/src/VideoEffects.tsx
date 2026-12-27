import { useState } from "react";
import type { CaptionDocument } from "../../../packages/templates";
import {
  videoEffects,
  type VideoEffect,
} from "../../../packages/composition/videoEffects";
import { ReferenceShelf } from "./ReferenceShelf";
import { isStory, storyDetails } from "../../../packages/composition/story";
import { needsSubject, labelFor } from "../../../packages/composition/library";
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
    [strength, setStrength] = useState(100);
  const items = doc.videoCues ?? [],
    words = ids.map((i) => doc.words[i]);
  const startMs = all ? 0 : Math.min(...words.map((w) => w.startMs)),
    endMs = all ? duration : Math.max(...words.map((w) => w.endMs));
  const time = (ms: number) => (ms / 1000).toFixed(2) + "s";
  const same = (name: VideoEffect) =>
    items.findIndex(
      (v) => v.name === name && v.startMs === startMs && v.endMs === endMs,
    );
  function apply(name: VideoEffect, reference = false) {
    const cue = {
      name,
      startMs,
      endMs,
      strength,
      reference: reference || name.startsWith("Moonshot · "),
    };
    const i = same(name);
    change({
      ...doc,

      videoCues:
        i === -1
          ? [...items, cue]
          : items.map((v, j) => (j === i ? { ...v, ...cue } : v)),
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
              {isStory(v.name) && (
                <details className="editStory">
                  <summary>Edit story text</summary>
                  <p>{storyDetails[v.name].note}</p>
                  {storyDetails[v.name].lines.map((line, n, lines) => (
                    <input
                      key={n}
                      aria-label={v.name + " line " + (n + 1)}
                      maxLength={60}
                      value={v.copy?.[n] ?? line}
                      onChange={(e) => {
                        const copy = lines.map((defaultText, index) =>
                          index === n
                            ? e.target.value
                            : (v.copy?.[index] ?? defaultText),
                        );
                        change({
                          ...doc,
                          videoCues: items.map((item, j) =>
                            j === i ? { ...v, copy } : item,
                          ),
                        });
                      }}
                    />
                  ))}
                </details>
              )}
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
      {doc.mediaCues?.map((v, i) => (
        <section className="mediaCue" key={v.file + i}>
          <div className="appliedFx">
            <button onClick={() => playAt(v.startMs)}>▶ {v.label}</button>
            <small>
              {time(v.startMs)} – {time(v.endMs)}
            </small>
            <button
              aria-label={"Remove " + v.label}
              onClick={() =>
                change({
                  ...doc,
                  mediaCues: doc.mediaCues?.filter((_, j) => i !== j),
                })
              }
            >
              ×
            </button>
          </div>
          {!v.file.startsWith("bg-") &&
            (["size", "y"] as const).map((k) => (
              <label key={k}>
                {k === "y" ? "Height" : "Size"}{" "}
                <input
                  type="range"
                  min={k === "size" ? 5 : 0}
                  max={100}
                  value={v[k]}
                  onChange={(e) =>
                    change({
                      ...doc,
                      mediaCues: doc.mediaCues?.map((m, j) =>
                        i === j ? { ...v, [k]: e.target.valueAsNumber } : m,
                      ),
                    })
                  }
                />
                {v[k]}%
              </label>
            ))}
        </section>
      ))}
      <ReferenceShelf
        {...{ doc, ids, change, all, startMs, endMs, hasMask, playAt }}
        apply={(name) => apply(name, true)}
      />
      {Object.entries(videoEffects).map(([k, names]) => (
        <section key={k}>
          <h4>{k}</h4>
          <div className="filmButtons">
            {names.map((name) => (
              <button
                key={name}
                aria-pressed={same(name) !== -1}
                disabled={
                  (!hasMask && needsSubject(name)) ||
                  (same(name) < 0 && items.length >= 100)
                }
                onClick={() => apply(name)}
              >
                {labelFor(name)}
              </button>
            ))}
          </div>
          {k === "Moonshot" && !hasMask && (
            <small>Create a mask in Depth to enable speaker effects.</small>
          )}
          {k === "Light" && !hasMask && (
            <small>Create a mask in Depth to use Person flash.</small>
          )}
        </section>
      ))}
    </div>
  );
}
