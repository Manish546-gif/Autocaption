import { weight } from "../../../packages/templates/fonts";
import { applyDepthPreset } from "../../../packages/composition/depth";
import { useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Copy,
  ClipboardPaste,
  RotateCcw,
  Plus,
  Download,
  Upload,
  Check,
} from "lucide-react";
import {
  templates,
  keys,
  typefaces,
  stylePack,
  type WordStyle,
  type CaptionDocument,
  type StylePack,
} from "../../../packages/templates";
import {
  entries,
  exits,
  loops,
  looks,
} from "../../../packages/composition/effects";
import {
  resolveStyle,
  effectiveStyle,
  mergeStyle,
  emphasisIds,
} from "../../../packages/composition/resolve";
import { cues } from "../../../packages/composition/timeline";
import "./words.css";
const accents: Record<keyof typeof looks, WordStyle> = {
  none: {},
  outline: { colors: { stroke: "#caff63", text: "#101412" } },
  neon: { colors: { text: "#ffffff", glow: "#ff38bd" } },
  gradient: { colors: { text: "#53fff9", gradient: "#bd60ff" } },
  extruded: { colors: { text: "#ffc264", shadow: "#a64729" } },
  handwritten: { colors: { text: "#ffc5d6" }, font: { uppercase: false } },
  highlighter: {
    colors: { text: "#121710", background: "#c0f966" },
    stroke: 0,
    shadow: "none",
  },
  underline: { colors: { glow: "#ffc565" } },
  sticker: {
    colors: { background: "#6341f4", text: "#ffffff" },
    stroke: 0,
    shadow: "none",
  },
};
const names: Record<string, string> = {
  none: "Plain",
  outline: "Outline",
  neon: "Neon",
  gradient: "Gradient",
  extruded: "3D",
  handwritten: "Ink",
  highlighter: "Marker",
  underline: "Sweep",
  sticker: "Sticker",
};
type Props = {
  scope: string;
  doc: CaptionDocument;
  ids: number[];
  selected: number;
  change: (d: CaptionDocument) => void;
  clip: WordStyle | null;
  copy: (s: WordStyle) => void;
  replay: () => void;
};
export function Words({
  scope,
  doc,
  ids,
  selected,
  change,
  clip,
  copy,
  replay,
}: Props) {
  const w = doc.words[selected],
    o = effectiveStyle(w);
  const cue = cues(doc.words, doc.template).find((c) =>
    c.lines.some((l) => l.includes(w)),
  );
  const s = resolveStyle(doc.template, w, cue?.focus ?? "", cue?.highlights);
  const [section, show] = useState("Type");
  const [notice, note] = useState("");
  const attr = ids.length === 1 ? w.text : ids.length + " words";
  const [repeat, setRepeat] = useState(false);
  const targets = new Set(ids);
  if (scope === "Line" && repeat && cue) {
    const lineIndex = cue.lines.findIndex((l) => l.includes(w));
    const index = new Map(doc.words.map((v, i) => [v.id, i]));
    for (const g of cues(doc.words, doc.template))
      for (const v of g.lines[lineIndex] ?? []) targets.add(index.get(v.id)!);
  }
  function patch(p: WordStyle, replace = false) {
    change({
      ...doc,
      words: doc.words.map((word, i) =>
        targets.has(i)
          ? {
              ...word,
              mixStyle: replace ? undefined : word.mixStyle,
              styleOverride: replace
                ? p
                : mergeStyle(word.styleOverride ?? {}, p),
            }
          : word,
      ),
    });
    note("");
  }
  function applyLook(k: keyof typeof looks) {
    change({
      ...doc,
      words: doc.words.map((word, i) => {
        if (!targets.has(i)) return word;
        const current = word.styleOverride ?? {};
        const prior = accents[current.look ?? "none"];
        const remove: WordStyle = {};
        for (const key of ["stroke", "shadow"] as const)
          if (prior[key] !== undefined && prior[key] === current[key])
            remove[key] = undefined;
        for (const key of ["font", "colors"] as const) {
          const prev = prior[key],
            now = current[key];
          if (prev && now)
            Object.assign(remove, {
              [key]: Object.fromEntries(
                Object.entries(prev)
                  .filter(([k, v]) => Reflect.get(now, k) === v)
                  .map(([k]) => [k, undefined]),
              ),
            });
        }
        return {
          ...word,
          styleOverride: mergeStyle(mergeStyle(current, remove), {
            look: k,
            ...accents[k],
          }),
        };
      }),
    });
    note("");
  }
  const style = {
    ...o,
    ...(w.emphasis !== undefined && o.emphasis === undefined
      ? { emphasis: w.emphasis }
      : {}),
  };
  function applyHeroes() {
    const heroes = emphasisIds(cues(doc.words, doc.template), doc.template);
    if (!heroes.size) {
      note("Mark emphasis in the transcript first.");
      return;
    }
    change({
      ...doc,
      words: doc.words.map((word) =>
        heroes.has(word.id)
          ? { ...word, styleOverride: { ...style, emphasis: true } }
          : word,
      ),
    });
    note("Styled " + heroes.size + " emphasis words");
  }
  function menu<T extends string>(
    label: string,
    value: string,
    options: readonly T[],
    fn: (v: T) => void,
  ) {
    return (
      <label>
        {label}
        <select
          aria-label={label}
          value={value}
          onChange={(e) => fn(e.target.value as T)}
        >
          {options.map((v) => (
            <option key={v} value={v}>
              {v.replaceAll("-", " ")}
            </option>
          ))}
        </select>
      </label>
    );
  }
  function slider(
    label: string,
    v: number,
    min: number,
    max: number,
    fn: (n: number) => void,
    step = 1,
  ) {
    return (
      <label>
        <span className="row">
          {label}
          <b>{v}</b>
        </span>
        <input
          aria-label={label}
          type="range"
          value={v}
          min={min}
          max={max}
          step={step}
          onChange={(e) => fn(+e.target.value)}
        />
      </label>
    );
  }
  const a = s.animation;
  return (
    <div className="wordLab">
      <div className="row labTitle">
        <h3 title={attr}>{attr}</h3>
        <button
          aria-label="Copy style"
          title="Copy style"
          onClick={() => {
            copy(style);
            note("Style copied");
          }}
        >
          <Copy />
        </button>
        <button
          aria-label="Paste style"
          title="Paste style"
          disabled={!clip}
          onClick={() => clip && patch(clip, true)}
        >
          <ClipboardPaste />
        </button>
        <button
          title="Reset to template"
          aria-label="Reset to template"
          onClick={() => {
            change({
              ...doc,
              words: doc.words.map((v, i) =>
                targets.has(i)
                  ? {
                      ...v,
                      mixStyle: undefined,
                      styleOverride: undefined,
                      emphasis: undefined,
                    }
                  : v,
              ),
            });
            note("");
          }}
        >
          <RotateCcw />
        </button>
      </div>
      <div className="tileSet">
        {scope === "Line" && (
          <label className="repeat">
            <input
              type="checkbox"
              checked={repeat}
              onChange={(e) => setRepeat(e.target.checked)}
            />
            Same line in every phrase
          </label>
        )}
        <div className="tiles">
          {keys(looks).map((k) => (
            <button
              key={k}
              aria-label={"Look " + names[k]}
              aria-pressed={s.look === k}
              onClick={() => applyLook(k)}
            >
              <span className={"sample fx-" + k}>{names[k]}</span>
            </button>
          ))}
        </div>
        {cue && (
          <div className="focus">
            <small>Highlight words</small>
            {cue.lines.flat().map((v) => (
              <button
                key={v.id}
                aria-pressed={
                  resolveStyle(doc.template, v, cue.focus, cue.highlights).hero
                }
                onClick={() => {
                  const emphasis = !resolveStyle(
                    doc.template,
                    v,
                    cue.focus,
                    cue.highlights,
                  ).hero;
                  change({
                    ...doc,
                    words: doc.words.map((x) =>
                      x === v
                        ? {
                            ...v,
                            emphasis,
                            styleOverride: v.styleOverride
                              ? { ...v.styleOverride, emphasis: undefined }
                              : undefined,
                          }
                        : x,
                    ),
                  });
                }}
              >
                {v.text}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="labNav">
        {["Type", "Motion", "Pose", "My Style"].map((v) => (
          <button
            key={v}
            aria-pressed={section === v}
            onClick={() => {
              show(v);
              note("");
            }}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="labBody properties">
        {section === "Type" ? (
          <>
            <div className="twice">
              <label>
                Word template
                <select
                  aria-label="Word template"
                  value={o.templateId ?? ""}
                  onChange={(e) =>
                    patch({ templateId: e.target.value || undefined })
                  }
                >
                  <option value="">Inherit</option>
                  {templates.map((t) => (
                    <option value={t.id} key={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </label>
              {menu("Word font", s.font.family, typefaces, (family) =>
                patch({
                  font: {
                    family,
                    weight: weight[family],
                  },
                }),
              )}
            </div>
            <div className="palette">
              {[
                "#ffffff",
                "#ffc13e",
                "#00d9ff",
                "#73ff42",
                "#fa62b3",
                "#ff4949",
                "#986aff",
                "#121212",
              ].map((text) => (
                <button
                  key={text}
                  aria-label={"Text " + text}
                  style={{ background: text }}
                  onClick={() => patch({ colors: { text } })}
                />
              ))}
              <button onClick={() => patch({ colors: { text: undefined } })}>
                Inherit
              </button>
            </div>
            <div className="colors">
              {keys(s.colors).map((k) => (
                <label key={k}>
                  {k}
                  <input
                    type="color"
                    aria-label={"Word " + k}
                    value={s.colors[k]}
                    onChange={(e) => patch({ colors: { [k]: e.target.value } })}
                  />
                </label>
              ))}
            </div>
            <div className="twice">
              {slider("Word size", s.font.size, 20, 300, (size) =>
                patch({ font: { size } }),
              )}
              {slider(
                "Weight",
                s.font.weight,
                100,
                900,
                (weight) => patch({ font: { weight } }),
                100,
              )}
            </div>
            <div className="twice">
              {slider(
                "Tracking",
                s.font.letterSpacing,
                -0.1,
                0.35,
                (letterSpacing) => patch({ font: { letterSpacing } }),
                0.005,
              )}
              {slider("Stroke", s.stroke, 0, 18, (stroke) => patch({ stroke }))}
            </div>
            <div className="toggles">
              <button
                aria-pressed={s.font.italic}
                onClick={() => patch({ font: { italic: !s.font.italic } })}
              >
                <i>Italic</i>
              </button>
              <button
                aria-pressed={s.font.uppercase}
                onClick={() =>
                  patch({ font: { uppercase: !s.font.uppercase } })
                }
              >
                ALL CAPS
              </button>
              {menu(
                "Shadow",
                s.shadow,
                ["none", "soft", "hard"] as const,
                (shadow) => patch({ shadow }),
              )}
            </div>
          </>
        ) : section === "Motion" ? (
          <>
            <div className="twice">
              {menu("Entry", a.in, keys(entries), (v) =>
                patch({ animation: { in: v } }),
              )}
              {menu("Exit", a.out, keys(exits), (v) =>
                patch({ animation: { out: v } }),
              )}
            </div>
            <div className="twice">
              {menu("Loop", a.loop, keys(loops), (loop) =>
                patch({ animation: { loop } }),
              )}
              {menu(
                "Easing",
                a.easing,
                ["linear", "ease-out", "ease-in-out", "spring"] as const,
                (easing) => patch({ animation: { easing } }),
              )}
            </div>
            {(
              [
                "durationMs",
                "delayMs",
                "exitMs",
                "periodMs",
                "intensity",
              ] as const
            ).map((k, i) => (
              <div key={k}>
                {slider(
                  ["Entry ms", "Delay ms", "Exit ms", "Loop ms", "Intensity"][
                    i
                  ],
                  a[k],
                  i === 3 ? 100 : 0,
                  i === 4 ? 2 : i === 3 ? 4000 : 2000,
                  (n) => patch({ animation: { [k]: n } }),
                  i === 4 ? 0.05 : 10,
                )}
              </div>
            ))}
            <button className="primary" onClick={replay}>
              Replay from word
            </button>
          </>
        ) : section === "Pose" ? (
          <>
            {keys(s.transform).map((k) => {
              const n = { x: 1200, y: 1200, rotate: 180, scale: 3, skew: 45 }[
                k
              ];
              return (
                <div key={k}>
                  {slider(
                    k,
                    s.transform[k],
                    k === "scale" ? 0.25 : -n,
                    n,
                    (v) => patch({ transform: { [k]: v } }),
                    k === "scale" ? 0.05 : 1,
                  )}
                </div>
              );
            })}
            {menu("Layer", s.layer, ["front", "behind"] as const, (layer) =>
              patch({ layer }),
            )}
            <small>
              Enable Behind person in Depth to mask words with the speaker.
            </small>
          </>
        ) : (
          <Packs doc={doc} ids={ids} change={change} />
        )}
      </div>
      <button
        className="toEmphasis"
        onClick={() =>
          change({
            ...doc,
            words: doc.words.map((word) => ({ ...word, styleOverride: style })),
          })
        }
      >
        Apply style to all words
      </button>
      <button className="toEmphasis" onClick={applyHeroes}>
        Apply to all emphasis words
      </button>
      {notice && <small role="status">{notice}</small>}
    </div>
  );
}
function Packs({ doc, ids, change }: Pick<Props, "doc" | "ids" | "change">) {
  const [name, setName] = useState("My Style"),
    [status, setStatus] = useState(""),
    input = useRef<HTMLInputElement>(null);
  const list = useQuery<{ id: string; name: string }[]>({
    queryKey: ["userTemplates"],
    gcTime: 0,
    queryFn: async () => {
      const r = await fetch("/api/styles");
      if (!r.ok) throw Error();
      return r.json();
    },
  });
  const order = [...ids].sort((a, b) => a - b);
  function build(): StylePack {
    return stylePack.parse({
      name,
      version: 1,
      template: doc.template,
      styles: order.map((i) => {
        const w = doc.words[i];
        return {
          ...effectiveStyle(w),
          emphasis: effectiveStyle(w).emphasis ?? w.emphasis,
        };
      }),
    });
  }
  async function safe(fn: () => Promise<void>) {
    try {
      await fn();
    } catch {
      setStatus("Could not use that pack. Check its name, format and size.");
    }
  }
  function apply(data: unknown) {
    const p = stylePack.parse(data),
      map = new Map(order.map((id, i) => [id, i]));
    change(
      applyDepthPreset({
        ...doc,
        mix: undefined,
        template: p.template,
        words: doc.words.map((w, i) => {
          const n = map.get(i);
          return n === undefined
            ? w
            : {
                ...w,
                mixStyle: undefined,
                styleOverride: p.styles[n % p.styles.length],
              };
        }),
      }),
    );
    setName(p.name);
    setStatus("Applied " + p.name);
  }
  return (
    <>
      <small>
        Save the global template and selected styles in transcript order.
        Applying a pack changes the global template and repeats its styles
        across your selection.
      </small>
      <label>
        Pack name
        <input
          value={name}
          maxLength={45}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <button
        className="primary"
        disabled={!name.trim()}
        onClick={() =>
          safe(async () => {
            const pack = build();
            if (
              list.data?.some((p) => p.name === pack.name) &&
              !confirm("Replace this saved style pack?")
            )
              return;
            const r = await fetch("/api/styles", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(pack),
            });
            if (!r.ok) throw Error();
            await list.refetch();
            setStatus("Saved " + pack.name);
          })
        }
      >
        <Plus />
        Save My Style
      </button>
      <div className="toggles">
        <button onClick={() => input.current?.click()}>
          <Upload />
          Import JSON
        </button>
        <input
          hidden
          ref={input}
          type="file"
          accept=".json"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file)
              safe(async () => {
                if (file.size > 4194304) throw Error();
                apply(JSON.parse(await file.text()));
              });
          }}
        />
        <button
          onClick={() =>
            safe(async () => {
              const a = document.createElement("a");
              a.href = URL.createObjectURL(
                new Blob([JSON.stringify(build(), null, 2)], {
                  type: "application/json",
                }),
              );
              a.download = "style-pack.json";
              a.click();
              setTimeout(() => URL.revokeObjectURL(a.href), 2000);
            })
          }
        >
          <Download />
          Export JSON
        </button>
      </div>
      {status && <small role="status">{status}</small>}
      {list.error && (
        <button onClick={() => list.refetch()}>Retry loading styles</button>
      )}
      {list.data?.map((item) => (
        <button
          className="pack"
          key={item.id}
          onClick={() =>
            safe(async () =>
              apply(await (await fetch("/api/styles/" + item.id)).json()),
            )
          }
        >
          <Check />
          {item.name}
        </button>
      ))}
    </>
  );
}
