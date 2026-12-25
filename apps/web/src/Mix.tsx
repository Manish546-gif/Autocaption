import { useEffect, useMemo, useState } from "react";
import { WandSparkles, ScanFace, Check } from "lucide-react";
import type { CaptionDocument, MixOptions } from "../../../packages/templates";
import {
  initialMix,
  mixDocument,
  packs,
} from "../../../packages/composition/mix";
import { Word } from "../../../packages/composition/Word";
import "./mix.css";

const examples: Record<string, string[]> = {
  "velvet-ink": ["your", "story", "begins"],
  "night-swim": ["watch it", "GLOW", "tonight"],
  "cherry-cut": ["live", "LOUD", "always"],
  "day-pass": ["go", "GOLD", "today"],
  "after-hours": ["dare to", "DREAM", "big"],
  "field-notes": ["big", "ideas", "start here"],
  "blue-hour": ["find", "focus", "again"],
};
function Tile({
  pack,
  active,
  apply,
  options,
}: {
  pack: (typeof packs)[number];
  active: boolean;
  apply: () => void;
  options: MixOptions;
}) {
  const [hover, move] = useState(false),
    [time, seek] = useState(500);
  const sample = useMemo(
    () =>
      mixDocument(
        {
          template: pack.template,
          words: (examples[pack.id] ?? ["make", pack.sample, "matter"]).map(
            (text, i) => ({
              id: String(i),
              text,
              emphasis: i === 1,
              startMs: 0,
              endMs: 1500,
            }),
          ),
        },
        { ...options, pack: pack.id, behind: false },
      ).document,
    [pack, options.intensity],
  );
  useEffect(() => {
    if (!hover || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const start = performance.now();
    const id = setInterval(() => seek((performance.now() - start) % 1500), 33);
    return () => clearInterval(id);
  }, [hover]);
  return (
    <button
      className="mixTile"
      aria-label={"Apply " + pack.template.name}
      aria-pressed={active}
      onClick={apply}
      onPointerEnter={() => move(true)}
      onPointerLeave={() => move(false)}
      onFocus={() => move(true)}
      onBlur={() => move(false)}
    >
      <span
        className="mixArt"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 120%," +
            pack.template.colors.background +
            "88,transparent 74%)",
        }}
      >
        {sample.words.map((w, i) => (
          <span key={i} style={{ fontSize: i === 1 ? "1em" : ".53em" }}>
            <Word w={w} t={sample.template} ms={hover ? time : 650} focus="1" />
          </span>
        ))}
      </span>
      <span className="mixName">
        {pack.template.name}
        {active && <Check size={13} />}
      </span>
    </button>
  );
}

export function Mix({
  doc,
  change,
  ready,
  depth,
  jump,
}: {
  doc: CaptionDocument;
  change: (d: CaptionDocument) => void;
  ready: boolean;
  depth: () => void;
  jump: (i: number) => void;
}) {
  const [pending, set] = useState(initialMix);
  const [limit, show] = useState(100);
  const options = doc.mix ?? pending;
  const { document: next, highlights } = useMemo(
    () => mixDocument(doc, options),
    [doc, options],
  );
  function apply(patch: Partial<MixOptions>) {
    const opts = { ...options, ...patch };
    if (opts.behind && !ready) {
      depth();
      return;
    }
    change(mixDocument(doc, opts).document);
  }
  const words = doc.words
    .map((w, i) => ({ w, i, reason: highlights.get(w.id) }))
    .filter((v) => v.reason);
  return (
    <section className="mixPanel">
      <div className="mixTop">
        <div>
          <strong>Style Packs</strong>
          <small>Apply to the entire sequence</small>
        </div>
        <button
          className="primary"
          onClick={() => {
            if (options.behind && !ready) depth();
            else change(next);
          }}
        >
          <WandSparkles size={16} /> Auto Mix Styles
        </button>
      </div>
      <div className="mixControls">
        <div className="mixIntensity" role="group" aria-label="Intensity">
          {(["Subtle", "Balanced", "Wild"] as const).map((intensity) => (
            <button
              key={intensity}
              aria-pressed={intensity === options.intensity}
              onClick={() =>
                doc.mix ? apply({ intensity }) : set({ ...options, intensity })
              }
            >
              {intensity}
            </button>
          ))}
        </div>
        <button
          className="mixBehind"
          aria-pressed={options.behind}
          onClick={() => {
            if (!ready) depth();
            else if (doc.mix) apply({ behind: !options.behind });
            else set({ ...options, behind: !options.behind });
          }}
        >
          <ScanFace size={15} />
          {ready ? "Behind person" : "Set up depth"}
        </button>
      </div>
      <div className="mixGrid">
        {packs.map((pack) => (
          <Tile
            key={pack.id}
            pack={pack}
            options={options}
            active={doc.mix?.pack === pack.id}
            apply={() => apply({ pack: pack.id })}
          />
        ))}
      </div>
      <div className="mixKeys">
        <strong>{words.length} focus words</strong>
        <small>Select a word to preview</small>
      </div>
      <div className="mixWords">
        {words.slice(0, limit).map(({ w, i, reason }) => (
          <button key={w.id} onClick={() => jump(i)}>
            {w.text}
            <small>{reason}</small>
          </button>
        ))}
        {words.length > limit && (
          <button onClick={() => show(limit + 100)}>Show more</button>
        )}
      </div>
      <p>
        Manual edits take priority. Auto Mix Styles uses{" "}
        {packs.find((p) => p.id === options.pack)?.template.name}.{" "}
        {options.behind
          ? "One focus word per phrase can move behind the person."
          : ""}
      </p>
    </section>
  );
}
