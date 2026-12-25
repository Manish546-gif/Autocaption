import { useState, useEffect } from "react";
import { Word } from "../../../packages/composition/Word";
import { entries, exits, loops } from "../../../packages/composition/effects";
import {
  keys,
  templates,
  type CaptionDocument,
  type WordStyle,
} from "../../../packages/templates";
import { mergeStyle } from "../../../packages/composition/resolve";
const modes = { Entry: entries, Exit: exits, Loop: loops };
const field = { Entry: "in", Exit: "out", Loop: "loop" } as const;
export function Transitions({
  doc,
  ids,
  change,
  replay,
}: {
  doc: CaptionDocument;
  ids: number[];
  change: (d: CaptionDocument) => void;
  replay: () => void;
}) {
  const [mode, pick] = useState<keyof typeof modes>("Entry"),
    [all, scope] = useState(false);
  const [hover, over] = useState(""),
    [ms, tick] = useState(0);
  useEffect(() => {
    if (!hover || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const start = performance.now();
    const interval = setInterval(
      () => tick((performance.now() - start) % 1200),
      32,
    );
    return () => clearInterval(interval);
  }, [hover]);
  const group = field[mode],
    selected = doc.words[ids[0]].styleOverride?.animation?.[group] ?? "none";
  const set = new Set(ids);
  return (
    <>
      <div className="fxHeader">
        {keys(modes).map((k) => (
          <button key={k} aria-pressed={mode === k} onClick={() => pick(k)}>
            {k}
          </button>
        ))}
        <label>
          <input
            type="checkbox"
            checked={all}
            onChange={(e) => scope(e.target.checked)}
          />
          Apply to all words
        </label>
      </div>
      <div className="presets">
        {Object.keys(modes[mode]).map((name) => {
          const animation: WordStyle["animation"] = { [group]: name };
          const demo = {
            id: "test",
            text: "Make it",
            startMs: 0,
            endMs: 1100,
            styleOverride: {
              font: { size: 20 },
              stroke: 0,
              animation: { ...animation, durationMs: 620, exitMs: 420 },
            },
          };
          return (
            <button
              className="preset"
              key={name}
              aria-label={mode + " " + name}
              aria-pressed={selected === name}
              onPointerEnter={() => over(name)}
              onPointerLeave={() => over("")}
              onClick={() => {
                change({
                  ...doc,
                  words: doc.words.map((w, i) =>
                    all || set.has(i)
                      ? {
                          ...w,
                          styleOverride: mergeStyle(w.styleOverride ?? {}, {
                            animation,
                          }),
                        }
                      : w,
                  ),
                });
                replay();
              }}
            >
              <div className="swatch fxDemo">
                <Word
                  w={demo}
                  ms={hover === name ? ms : 750}
                  focus=""
                  t={templates[0]}
                />
              </div>
              <strong>{name.replaceAll("-", " ")}</strong>
            </button>
          );
        })}
      </div>
    </>
  );
}
