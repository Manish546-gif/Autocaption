import { references } from "../../../packages/templates/references";
import { VideoEffects } from "./VideoEffects";
import { Mix } from "./Mix";
import { Depth, useDepth } from "./Depth";
import {
  memo,
  useState,
  useEffect,
  useRef,
  useMemo,
  type FormEvent,
} from "react";
import { createPortal } from "react-dom";
import { Player, type PlayerRef } from "@remotion/player";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers3,
  LoaderCircle,
  Pause,
  Play,
  Redo2,
  RotateCcw,
  SlidersHorizontal,
  Undo2,
  Volume2,
  VolumeX,
  WholeWord,
} from "lucide-react";
import {
  Scene,
  weight,
  CaptionLayer,
} from "../../../packages/composition/Scene";
import { chooseTemplate } from "../../../packages/composition/depth";
import { cues } from "../../../packages/composition/timeline";
import {
  templates,
  documentSchema,
  families,
  motions,
  type CaptionDocument,
  type Template,
  type CaptionWord,
} from "../../../packages/templates";
import "./editor.css";
import { Transitions } from "./Transitions";
import { Sparkles } from "lucide-react";
import { mergeStyle } from "../../../packages/composition/resolve";
import "./studio.css";
import { projectStore } from "./projectStore";
import { Timeline } from "./Timeline";
import { Words } from "./Words";
import type { WordStyle } from "../../../packages/templates";
import { ExportPanel, exportState } from "./Export";
import { dimensions as canvas } from "../../../packages/composition/output";
import { ArrowUpRight } from "lucide-react";

type Init = {
  transcript: string;
  version: number;
  durationMs: number;
  document: CaptionDocument;
};
type Props = { project: { _id: string; name: string }; close: () => void };
const fps = 30;
const time = (ms: number) =>
  new Date(ms).toISOString().slice(ms >= 3600000 ? 11 : 14, 22);
const samples: Record<string, string[]> = {
  "click-stack": ["In", "One", "Click."],
  "estate-split": ["you", "can", "add", "Real", "estate", "Captions"],
  sunday: ["our", "business", "is", "editing"],
  postcard: ["Within", "the", "moment"],
  "film-club": ["captions"],
  "ember-stack": ["In", "One", "Moment"],
  "blue-stack": ["Your", "Voice", "Here"],
  "impact-red": ["Stand", "out", "with", "style"],
  "mint-label": ["Fresh", "new", "ideas"],
  "studio-ink": ["Your", "own", "story"],
  "light-trail": ["Bright", "ideas", "ahead"],
  "lemon-cut": ["Think", "Bigger"],
  "read-along": ["Every", "word", "matters"],
  beat: ["IMPACT"],
  "lead-line": ["Find", "your", "voice"],
  listing: ["2,400", "sq.ft"],
  "quiet-box": ["A quieter moment."],
};
// Scrubbing and frame updates must not remeasure every gallery thumbnail.
const CardCaption = memo(CaptionLayer);
function Card({
  t,
  active,
  apply,
}: {
  t: Template;
  active: boolean;
  apply: () => void;
}) {
  const [hover, move] = useState(false),
    [ms, tick] = useState(480);
  const study = references.get(t.id);
  const example = useMemo(
    () => ({
      ...t,
      font: {
        ...t.font,
        size:
          t.id === "estate-split"
            ? 96
            : Math.min(255, t.font.size * (t.treatment ? 2.7 : 3.1)),
      },
      layout: { ...t.layout, position: t.mode === "split" ? 30 : 50 },
    }),
    [t],
  );
  const groups = useMemo(
    () =>
      cues(
        (
          (study
            ? study.format === "count"
              ? ["1250"]
              : study.format === "cut"
                ? ["Motion"]
                : study.format === "depth"
                  ? ["Find", "your", "dream"]
                  : study.format === "duo"
                    ? ["Every", "little", "detail", "matters"].slice(
                        0,
                        t.layout.wordsPerLine + 1,
                      )
                    : ["Make", "it", "move"].slice(
                        0,
                        t.layout.maxLines * t.layout.wordsPerLine,
                      )
            : undefined) ??
          samples[t.id] ??
          (t.mode === "split"
            ? ["This", "is", "Depth"]
            : t.grouping === "word"
              ? [t.name.split(" ")[0]]
              : t.mode === "stack"
                ? ["Every", "little", "detail", "matters"]
                : ["Make", "it", "move"])
        ).map((text, i, arr) => ({
          id: String(i),
          text,
          startMs: (i * 1000) / arr.length,
          endMs: ((i + 1) * 1000) / arr.length,
          emphasis: t.id === "lead-line" ? i === 2 : undefined,
        })),
        example,
      ),
    [example, t.id],
  );
  useEffect(() => {
    if (!hover || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tick(480);
      return;
    }
    const start = performance.now();
    const id = setInterval(() => tick((performance.now() - start) % 1000), 32);
    return () => clearInterval(id);
  }, [hover]);
  return (
    <button
      className="preset"
      aria-label={study ? study.source + " · " + t.name : t.name}
      title={
        study
          ? [
              study.source,
              study.name,
              study.display,
              study.entry,
              study.finish,
              study.evidence,
            ].join(" · ")
          : t.name
      }
      aria-pressed={active}
      onClick={apply}
      onPointerEnter={() => move(true)}
      onPointerLeave={() => move(false)}
      onFocus={() => move(true)}
      onBlur={() => move(false)}
    >
      <div className={"swatch " + t.id}>
        {study?.format === "silent" && <span>Off</span>}
        <div className="mini">
          <CardCaption
            template={example}
            thumbnail
            groups={groups}
            width={1920}
            height={1080}
            ms={hover ? ms : 955}
          />
        </div>
      </div>
      <div className="row">
        <div>
          <strong>{t.name}</strong>
          <small>
            {study ? study.source + " · " + study.display : t.category}
          </small>
        </div>
        <i>{active && <Check size={14} />}</i>
      </div>
    </button>
  );
}
function Style({ t, change }: { t: Template; change: (v: Template) => void }) {
  const range = (
    label: string,
    value: number,
    min: number,
    max: number,
    fn: (n: number) => void,
    suffix: string,
  ) => (
    <label>
      <span className="row">
        {label}
        <b>
          {value}
          {suffix}
        </b>
      </span>
      <input
        aria-label={label}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => fn(Number(e.target.value))}
      />
    </label>
  );
  return (
    <div className="properties">
      <label>
        Typeface
        <select
          value={t.font.family}
          onChange={(e) => {
            const family = e.target.value as Template["font"]["family"];
            change({
              ...t,
              font: { ...t.font, family, weight: weight[family] },
            });
          }}
        >
          {families.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      {range(
        "Size",
        t.font.size,
        28,
        210,
        (size) => change({ ...t, font: { ...t.font, size } }),
        " px",
      )}
      {range(
        "Position",
        t.layout.position,
        10,
        90,
        (position) => change({ ...t, layout: { ...t.layout, position } }),
        "%",
      )}
      {t.grouping !== "word" && (
        <div className="twice">
          {range(
            "Words per line",
            t.layout.wordsPerLine,
            1,
            8,
            (wordsPerLine) =>
              change({ ...t, layout: { ...t.layout, wordsPerLine } }),
            "",
          )}
          {range(
            "Lines on screen",
            t.layout.maxLines,
            1,
            3,
            (maxLines) => change({ ...t, layout: { ...t.layout, maxLines } }),
            "",
          )}
        </div>
      )}
      <div className="colors">
        {(["text", "highlight", "stroke", "shadow", "background"] as const)
          .filter((c) => c !== "background" || t.background === "box")
          .map((k) => (
            <label key={k}>
              {k}
              <input
                type="color"
                value={t.colors[k]}
                onChange={(e) =>
                  change({ ...t, colors: { ...t.colors, [k]: e.target.value } })
                }
              />
            </label>
          ))}
      </div>
      {range(
        "Outline",
        t.stroke,
        0,
        14,
        (stroke) => change({ ...t, stroke }),
        " px",
      )}
      <div className="twice">
        <label>
          Shadow
          <select
            value={t.shadow}
            onChange={(e) =>
              change({ ...t, shadow: e.target.value as Template["shadow"] })
            }
          >
            {["none", "soft", "hard"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Entrance
          <select
            value={t.animation.in}
            onChange={(e) =>
              change({
                ...t,
                animation: {
                  ...t.animation,
                  in: e.target.value as Template["animation"]["in"],
                },
              })
            }
          >
            {motions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="caps">
        <input
          type="checkbox"
          checked={t.font.uppercase}
          onChange={(e) =>
            change({ ...t, font: { ...t.font, uppercase: e.target.checked } })
          }
        />
        Uppercase
      </label>
    </div>
  );
}
function WordEdit({
  w,
  save,
  first,
  last,
}: {
  w: CaptionWord;
  save: (w: CaptionWord) => void;
  first: number;
  last: number;
}) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const startMs = Number(f.get("start")),
      endMs = Number(f.get("end")),
      text = String(f.get("text")).trim();
    if (!text || startMs >= endMs) {
      setError("Enter a word with an end after its start.");
      return;
    }
    const value = f.get("emphasis");
    setError("");
    save({
      ...w,
      text,
      startMs,
      endMs,
      emphasis: value === "auto" ? undefined : value === "yes",
      boundary: f.get("boundary") as CaptionWord["boundary"],
    });
  }
  const [error, setError] = useState("");
  return (
    <form onSubmit={submit} className="wordEdit">
      <label>
        Word
        <input name="text" required maxLength={512} defaultValue={w.text} />
      </label>
      <label>
        Start (ms)
        <input
          name="start"
          type="number"
          required
          min={first}
          max={last - 1}
          defaultValue={w.startMs}
        />
      </label>
      <label>
        End (ms)
        <input
          name="end"
          type="number"
          required
          min={first + 1}
          max={last}
          defaultValue={w.endMs}
        />
      </label>
      <label>
        Emphasis
        <select
          name="emphasis"
          defaultValue={
            (w.styleOverride?.emphasis ?? w.emphasis) === undefined
              ? "auto"
              : (w.styleOverride?.emphasis ?? w.emphasis)
                ? "yes"
                : "no"
          }
        >
          <option value="auto">Auto</option>
          <option value="yes">Emphasize</option>
          <option value="no">Normal</option>
        </select>
      </label>
      <label>
        Line
        <select name="boundary" defaultValue={w.boundary ?? "auto"}>
          <option value="auto">Auto</option>
          <option value="break">Break before</option>
          <option value="join">Join previous</option>
        </select>
      </label>
      <button className="primary">Apply</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
function Workspace({
  initial,
  src,
  url,
  close,
  project,
  dimensions,
}: { initial: Init; src: string; url: string; dimensions: number[] } & Props) {
  const player = useRef<PlayerRef>(null);
  const [useProject] = useState(() => projectStore(initial.document));
  const {
    doc,
    ids,
    selected,
    history,
    future,
    pick,
    select,
    frame,
    seek,
    undo,
    redo,
    zoom,
    setZoom,
    change: apply,
  } = useProject();
  const [saved, commit] = useState(initial.document),
    [transcript, showTranscript] = useState(false);
  const [tab, choose] = useState("Templates"),
    [saving, savingNow] = useState(false),
    [error, msg] = useState("");
  const version = useRef(initial.version);
  const [playing, play] = useState(false),
    [muted, mute] = useState(false);
  const words = doc.words,
    t = doc.template,
    w = words[selected];
  const duration = Math.max(1, Math.ceil((initial.durationMs * fps) / 1000));
  const initialFrame = useRef(
    Math.min(
      duration - 1,
      Math.ceil(
        ((w.startMs + Math.min(160, (w.endMs - w.startMs) / 2)) * fps) / 1000,
      ),
    ),
  ).current;
  const ms = (frame * 1000) / fps;
  const [draft, preview] = useState<CaptionDocument | null>(null);
  const [scope, scopeTo] = useState("Word");
  const [family, filter] = useState("All");
  const [search, searchFor] = useState("");
  const [source, setSource] = useState("All");
  const [limit, show] = useState(84);
  useEffect(() => show(84), [family, search, source]);
  const featured = [
    "reel-gold-reveal",
    "moonshot-spatial-red",
    "captions-bulletin",
    "whitestair-ransom-note",
    "moonshot-karaoke",
    "captions-open-house",
    "moonshot-golden-hour",
    "whitestair-crazy",
    "moonshot-lime-depth",
    "whitestair-torn-paper",
    "captions-cozy",
    "moonshot-chrome-stack",
    "moonshot-ghostline",
    "moonshot-neon-tube",
    "whitestair-estate-flash",
    "moonshot-type-shuffle",
    "click-stack",
    "estate-split",
    "orbital",
    "frost",
    "ember-stack",
    "headliner",
    "sunday",
    "film-club",
    "postcard",
    "blue-stack",
    "solar-arc",
    "deep-blue",
    "ice-bloom",
    "impact-red",
    "acid-tape",
    "jump-cut",
  ];
  const library = useMemo(
    () =>
      [...templates]
        .sort(
          (a, b) =>
            (featured.indexOf(a.id) + 1 || 100) -
            (featured.indexOf(b.id) + 1 || 100),
        )
        .filter(
          (p) =>
            (source === "All" ||
              (references.get(p.id)?.source ?? "Studio") === source) &&
            (family === "All" ||
              p.category === family ||
              (family === "Depth" && p.depthEffect.enabled)) &&
            search
              .toLowerCase()
              .trim()
              .split(/\s+/)
              .every((q) =>
                [
                  p.name,
                  p.category,
                  ...Object.values(references.get(p.id) ?? {}),
                  p.font.family,
                  p.treatment?.look,
                  p.treatment?.entry,
                  p.animation.in,
                  p.depthEffect.enabled ? "behind speaker depth" : "",
                ]
                  .join(" ")
                  .toLowerCase()
                  .includes(q),
              ),
        ),
    [family, search, source],
  );
  const [columns, setColumns] = useState<number>();
  const [partial, applySelected] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const status = useDepth(url.replace(/editor$/, "depth"), doc.maskProvider),
    mask = status.data?.mask;
  const inputProps = useMemo(
    () => ({
      src,
      document: draft ?? doc,
      mask,
      onDecoderResume(frame: number) {
        // Keep the transport from reaching the end before the last words.
        const inst = player.current;
        if (inst?.isPlaying() && inst.getCurrentFrame() - frame > 4)
          inst.seekTo(frame);
      },
    }),
    [src, doc, draft, mask],
  );
  const [store] = useState(() =>
    exportState(dimensions[0], dimensions[1], duration),
  );
  const { open, change: options, ratio } = store();
  const [crop, setCrop] = useState(false);
  const { width, height } =
    open || crop
      ? canvas(ratio)
      : { width: dimensions[0], height: dimensions[1] };
  const dirty = doc !== saved;
  const handle = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const inst = player.current!;
    const update = () => {
      seek(inst.getCurrentFrame());
      play(inst.isPlaying());
      mute(inst.isMuted());
    };
    update();
    inst.addEventListener("frameupdate", update);
    inst.addEventListener("play", update);
    inst.addEventListener("pause", update);
    inst.addEventListener("ended", update);
    return () => {
      inst.removeEventListener("frameupdate", update);
      inst.removeEventListener("play", update);
      inst.removeEventListener("pause", update);
      inst.removeEventListener("ended", update);
    };
  }, []);
  function go(n: number) {
    const idx = Math.max(0, Math.min(duration - 1, n));
    player.current?.seekTo(idx);
    seek(idx);
  }
  function change(v: CaptionDocument, selection?: number[]) {
    apply(v, selection);
    msg("");
  }
  const waitingForMask = useRef(false);
  useEffect(() => {
    if (!mask || !waitingForMask.current) return;
    waitingForMask.current = false;
    if (doc.template.depthEffect.enabled && !doc.depth)
      change({ ...doc, depth: true });
  }, [mask, doc]);
  async function save() {
    savingNow(true);
    try {
      const r = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          version: version.current,
          transcript: initial.transcript,
          document: doc,
        }),
      });
      const res = await r.json();
      if (!r.ok) throw Error(res.error || "Save failed");
      version.current = res.version;
      commit(doc);
      msg("");
    } catch (e) {
      msg((e as Error).message);
    } finally {
      savingNow(false);
    }
  }
  useEffect(() => {
    if (!dirty || saving || error) return;
    const timer = setTimeout(save, 800);
    return () => clearTimeout(timer);
  }, [doc, saving, dirty, error]);
  useEffect(() => {
    const prevent = (e: BeforeUnloadEvent) => {
      if (dirty || saving) {
        e.preventDefault();
        e.returnValue = true;
      }
    };
    window.addEventListener("beforeunload", prevent);
    return () => window.removeEventListener("beforeunload", prevent);
  }, [dirty, saving]);
  const [multi, toggleMulti] = useState(false),
    [clip, copy] = useState<WordStyle | null>(null);
  const groups = useMemo(() => cues(words, t), [words, t]);
  function members(i: number, kind: string) {
    if (kind === "Word") return [i];
    const g = groups.find((g) => g.lines.some((l) => l.includes(words[i])));
    if (!g) return [i];
    const line =
      kind === "Line"
        ? g.lines.find((l) => l.includes(words[i]))!
        : g.lines.flat();
    const first = words.indexOf(line[0]);
    return line.map((_, n) => first + n);
  }
  function selectWord(i: number, e: React.MouseEvent) {
    if (i < 0) return;
    player.current?.pause();
    const add = multi || e.metaKey || e.ctrlKey;
    const next = e.shiftKey
      ? Array.from(
          { length: Math.abs(i - selected) + 1 },
          (_, n) => Math.min(selected, i) + n,
        )
      : add
        ? ids.includes(i) && ids.length > 1
          ? ids.filter((n) => n !== i)
          : Array.from(new Set([...ids, i]))
        : members(i, scope);
    const primary = next.includes(i) ? i : next[next.length - 1];
    select(next);
    pick(primary);
    if (!open && tab !== "Depth") choose("Words");
    const word = words[primary];
    go(
      Math.ceil(
        ((word.startMs + Math.min(110, (word.endMs - word.startMs) / 2)) *
          fps) /
          1000,
      ),
    );
  }
  const screen = useRef<HTMLDivElement>(null);
  const depthGrip = useRef<HTMLDivElement>(null);
  const depthNotice = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    const picked = new Set(ids.map((i) => words[i].id));
    screen.current
      ?.querySelectorAll<HTMLElement>("[data-word]")
      .forEach((el) =>
        el.toggleAttribute(
          "data-picked",
          !open &&
            (tab === "Words" || tab === "Depth") &&
            !playing &&
            picked.has(el.dataset.word!),
        ),
      );
    const box = screen.current,
      grip = depthGrip.current,
      notice = depthNotice.current;
    if (!box || !grip || !notice) return;
    const update = () => {
      const target = box.querySelector<HTMLElement>(
        '[data-matte] [data-picked][data-plane="behind"]',
      );
      const b = target?.getBoundingClientRect(),
        r = box.getBoundingClientRect();
      grip.hidden = !target || !b || !b.width || !b.height;
      notice.hidden = !target?.hasAttribute("data-depth-limited");
      if (target && b) {
        grip.dataset.id = target.dataset.word;
        grip.style.left = Math.min(r.width - 10, b.right - r.left) + "px";
        grip.style.top = Math.min(r.height - 10, b.bottom - r.top) + "px";
      }
    };
    const observer = new MutationObserver(update);
    const viewport = new ResizeObserver(update);
    viewport.observe(box);
    if (box.firstElementChild)
      observer.observe(box.firstElementChild, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ["style", "data-depth-limited", "data-fitted"],
      });
    update();
    return () => {
      observer.disconnect();
      viewport.disconnect();
    };
  }, [ids, frame, playing, words, open, tab, t, draft, mask]);
  function startDrag(e: React.PointerEvent<HTMLDivElement>) {
    moved.current = false;
    const overlay = (e.target as Element).closest<HTMLElement>(
      "[data-overlay]",
    );
    if (overlay && !open) {
      const item = doc.overlays?.find((o) => o.id === overlay.dataset.overlay);
      if (!item) return;
      player.current?.pause();
      showTranscript(false);
      window.dispatchEvent(
        new CustomEvent("studio:overlay", { detail: item.id }),
      );
      const rect = e.currentTarget.getBoundingClientRect(),
        scale = Math.min(rect.width / width, rect.height / height);
      const bounds = overlay.getBoundingClientRect();
      const resizeOverlay =
        Math.abs(e.clientX - bounds.right) < 14 &&
        Math.abs(e.clientY - bounds.bottom) < 14;
      const x = e.clientX,
        y = e.clientY;
      let pending: CaptionDocument | undefined;
      function motion(v: PointerEvent) {
        if (!item || Math.hypot(v.clientX - x, v.clientY - y) < 3) return;
        moved.current = true;
        const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));
        pending = {
          ...doc,
          overlays: doc.overlays?.map((o) =>
            o.id === item.id
              ? {
                  ...o,
                  ...(resizeOverlay
                    ? {
                        size: Math.min(
                          250,
                          Math.max(
                            20,
                            Math.round(
                              item.size *
                                (1 +
                                  (v.clientX - x + v.clientY - y) /
                                    Math.max(1, bounds.width + bounds.height)),
                            ),
                          ),
                        ),
                      }
                    : {
                        x: clamp(
                          50 +
                            ((bounds.left +
                              bounds.width / 2 -
                              rect.left -
                              rect.width / 2 +
                              v.clientX -
                              x) *
                              100) /
                              scale /
                              width,
                        ),
                        y: clamp(
                          50 +
                            ((bounds.top +
                              bounds.height / 2 -
                              rect.top -
                              rect.height / 2 +
                              v.clientY -
                              y) *
                              100) /
                              scale /
                              height,
                        ),
                      }),
                }
              : o,
          ),
        };
        preview(pending);
      }
      function end(ev: PointerEvent) {
        window.removeEventListener("pointermove", motion);
        window.removeEventListener("pointerup", end);
        window.removeEventListener("pointercancel", end);
        preview(null);
        if (pending && ev.type === "pointerup") change(pending);
      }
      window.addEventListener("pointermove", motion);
      window.addEventListener("pointerup", end);
      window.addEventListener("pointercancel", end);
      return;
    }
    const grip = (e.target as Element).closest<HTMLElement>(
      "[data-depth-grip]",
    );
    const node = grip
      ? screen.current?.querySelector<HTMLElement>(
          '[data-matte] [data-word="' + grip.dataset.id + '"]',
        )
      : (e.target as Element).closest<HTMLElement>("[data-word]");
    if (!node || open || e.button !== 0 || e.shiftKey || e.metaKey || e.ctrlKey)
      return;
    const i = words.findIndex((v) => v.id === node.dataset.word);
    if (i < 0) return;
    player.current?.pause();
    const rect = node.getBoundingClientRect();
    const resize =
      !!grip ||
      (node.hasAttribute("data-picked") &&
        Math.abs(e.clientX - rect.right) < 13 &&
        Math.abs(e.clientY - rect.bottom) < 13);
    const target = ids.includes(i) ? ids : members(i, scope);
    const applied = node.dataset.appliedPose
      ? (JSON.parse(node.dataset.appliedPose) as number[])
      : undefined;
    const box = e.currentTarget.getBoundingClientRect();
    const zoom = Math.min(box.width / width, box.height / height);
    const bound = (n: number, max: number) =>
      Math.round(Math.max(-max, Math.min(max, n)));
    let pending: CaptionDocument | null = null;
    const sx = e.clientX,
      sy = e.clientY;
    function move(ev: PointerEvent) {
      const dx = ev.clientX - sx,
        dy = ev.clientY - sy;
      if (!moved.current && Math.hypot(dx, dy) < 4) return;
      moved.current = true;
      select(target);
      pick(i);
      if (tab !== "Depth") choose("Words");
      const split = new Set(target);
      pending = {
        ...doc,
        words: words.map((word, k) => {
          if (!split.has(k)) return word;
          const old = word.styleOverride?.transform;
          const transform = resize
            ? {
                scale: Math.max(
                  0.25,
                  Math.min(
                    3,
                    Math.round(
                      100 *
                        ((k === i ? applied?.[2] : undefined) ??
                          old?.scale ??
                          1) *
                        (1 + (dx + dy) / (rect.width + rect.height)),
                    ) / 100,
                  ),
                ),
              }
            : {
                x: bound(
                  ((k === i ? applied?.[0] : undefined) ?? old?.x ?? 0) +
                    dx / zoom,
                  1200,
                ),
                y: bound(
                  ((k === i ? applied?.[1] : undefined) ?? old?.y ?? 0) +
                    dy / zoom,
                  1200,
                ),
              };
          return {
            ...word,
            styleOverride: mergeStyle(word.styleOverride ?? {}, { transform }),
          };
        }),
      };
      preview(pending);
    }
    function done(ev: PointerEvent) {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", done);
      window.removeEventListener("pointercancel", done);
      if (pending && ev.type === "pointerup") change(pending);
      preview(null);
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", done);
    window.addEventListener("pointercancel", done);
  }
  function replay() {
    go(Math.ceil((w.startMs * fps) / 1000));
    player.current?.play();
  }
  const wordButtons = useMemo(() => {
    if (!transcript) return null;
    const picks = new Set(ids);
    return words.map((word, i) => (
      <button
        key={word.id}
        data-index={i}
        data-styled={!!word.styleOverride || !!word.mixStyle || undefined}
        className={picks.has(i) ? "picked" : ""}
        aria-pressed={picks.has(i)}
        onClick={(e) => selectWord(i, e)}
      >
        {word.text}
      </button>
    ));
  }, [words, selected, ids, multi, open, scope, t, transcript]);
  useEffect(() => {
    if (!transcript) return;
    const row = handle.current!;
    const previous = row.querySelector(".spoken");
    let a = 0,
      b = words.length;
    while (a < b) {
      const mid = (a + b) >>> 1;
      if (words[mid].startMs <= ms) a = mid + 1;
      else b = mid;
    }
    const current = a && ms < words[a - 1].endMs ? row.children[a - 1] : null;
    if (previous !== current) {
      previous?.classList.remove("spoken");
      current?.classList.add("spoken");
      if (current && playing) {
        const item = current as HTMLElement;
        if (
          item.offsetTop < row.scrollTop ||
          item.offsetTop + item.offsetHeight > row.scrollTop + row.clientHeight
        )
          row.scrollTop = item.offsetTop;
      }
    }
  }, [ms, selected, playing, words, transcript]);
  return (
    <>
      <div className="editBar">
        <button
          className="icon"
          aria-label="Back to projects"
          disabled={saving}
          onClick={() => {
            if (!dirty || confirm("Discard unsaved changes?")) close();
          }}
        >
          <ArrowLeft />
        </button>
        <h1 title={project.name}>{project.name}</h1>
        <button
          className="icon"
          disabled={!history.length}
          aria-label="Undo"
          onClick={() => {
            undo();
            msg("");
          }}
        >
          <Undo2 />
        </button>
        <button
          className="icon"
          disabled={!future.length}
          aria-label="Redo"
          onClick={() => {
            redo();
            msg("");
          }}
        >
          <Redo2 />
        </button>
        <button className="save" disabled={!dirty || saving} onClick={save}>
          {saving ? (
            "Saving…"
          ) : dirty ? (
            "Save changes"
          ) : (
            <>
              <Check size={15} />
              Saved
            </>
          )}
        </button>
        <button
          className="primary exportBtn"
          aria-pressed={open}
          onClick={() => {
            player.current?.pause();
            options({ open: !open });
          }}
        >
          {open ? "Edit" : "Export"}
          <ArrowUpRight />
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
      <div
        className="desk"
        data-export={open || undefined}
        style={
          columns && !open
            ? ({ "--split": columns + "%" } as React.CSSProperties)
            : undefined
        }
      >
        {!open && (
          <div
            className="divider7"
            role="separator"
            aria-label="Resize preview"
            onPointerDown={(e) => {
              const bounds =
                e.currentTarget.parentElement!.getBoundingClientRect();
              const move = (v: PointerEvent) =>
                setColumns(
                  Math.max(
                    45,
                    Math.min(
                      70,
                      ((v.clientX - bounds.left) * 100) / bounds.width,
                    ),
                  ),
                );
              const stop = () => {
                window.removeEventListener("pointermove", move);
                window.removeEventListener("pointerup", stop);
                window.removeEventListener("pointercancel", stop);
              };
              window.addEventListener("pointermove", move);
              window.addEventListener("pointerup", stop);
              window.addEventListener("pointercancel", stop);
            }}
            onDoubleClick={() => setColumns(undefined)}
          />
        )}
        <section className="preview">
          {!open && (
            <div className="shape">
              <button aria-pressed={!crop} onClick={() => setCrop(false)}>
                Source
              </button>
              {(["9:16", "1:1", "16:9"] as const).map((v) => (
                <button
                  key={v}
                  aria-pressed={crop && ratio === v}
                  onClick={() => {
                    options({ ratio: v });
                    setCrop(true);
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
          )}
          <div
            ref={screen}
            onPointerDownCapture={startDrag}
            className={"screen" + (open ? "" : " interactive")}
            onClickCapture={(e) => {
              if ((e.target as Element).closest("[data-depth-grip]")) {
                e.stopPropagation();
                return;
              }
              if (moved.current) {
                e.stopPropagation();
                moved.current = false;
                return;
              }
              const target = (e.target as Element).closest<HTMLElement>(
                "[data-word]",
              );
              if (!open && (e.target as Element).closest("[data-overlay]"))
                return;
              if (!target || open) {
                player.current?.toggle(e);
                return;
              }
              e.stopPropagation();
              selectWord(
                words.findIndex((w) => w.id === target.dataset.word),
                e,
              );
            }}
            style={{ aspectRatio: width + "/" + height }}
          >
            <Player
              ref={player}
              component={Scene}
              audioContextMode="keep-alive"
              numberOfSharedAudioTags={0}
              durationInFrames={duration}
              compositionWidth={width}
              compositionHeight={height}
              fps={fps}
              initialFrame={initialFrame}
              inputProps={inputProps}
              clickToPlay={false}
              controls={false}
              moveToBeginningWhenEnded={false}
              style={{ width: "100%", height: "100%" }}
              errorFallback={() => (
                <p role="alert">Preview unavailable. Try an H.264 MP4.</p>
              )}
            />
            <div
              hidden
              ref={depthGrip}
              data-depth-grip
              title="Drag to resize depth text"
            />
            <div hidden ref={depthNotice} className="depthNotice" role="status">
              Auto-fit adjusted the word to keep it visible
            </div>
          </div>
          <div className="transport">
            <button
              aria-label={playing ? "Pause" : "Play"}
              className="disc"
              onClick={(e) => player.current?.toggle(e)}
            >
              {playing ? <Pause /> : <Play />}
            </button>
            <button
              className="step"
              aria-label="Previous frame"
              onClick={() => go(frame - 1)}
            >
              <ChevronLeft />
            </button>
            <button
              className="step"
              aria-label="Next frame"
              onClick={() => go(frame + 1)}
            >
              <ChevronRight />
            </button>
            <output>{time(ms)}</output>
            <input
              aria-label="Playhead"
              type="range"
              min={0}
              max={duration - 1}
              value={frame}
              onChange={(e) => go(Number(e.target.value))}
            />
            <output>{time(initial.durationMs)}</output>
            <button
              aria-label={muted ? "Unmute" : "Mute"}
              onClick={() => {
                if (muted) player.current?.unmute();
                else player.current?.mute();
                mute(!muted);
              }}
            >
              {muted ? <VolumeX /> : <Volume2 />}
            </button>
          </div>
        </section>
        <section ref={panel} className="looks">
          {open ? (
            <ExportPanel
              url={url.replace(/editor$/, "exports")}
              store={store}
              version={version.current}
              transcript={initial.transcript}
              duration={duration}
              frame={frame}
              go={go}
              disabled={dirty || saving}
            />
          ) : (
            <>
              <div className="studioTitle">
                <Sparkles /> Caption style <small>{ids.length} selected</small>
              </div>
              <div className="mode">
                {[
                  "Words",
                  "Templates",
                  "Transitions",
                  "Style",
                  "Depth",
                  "Auto Mix",
                  "Video FX",
                ].map((label, i) => (
                  <button
                    key={label}
                    className={label === "Video FX" ? "videoFxTab" : undefined}
                    aria-pressed={tab === label}
                    onClick={(e) => {
                      e.currentTarget.closest(".looks")!.scrollTop = 0;
                      choose(label);
                    }}
                  >
                    {i === 0 ? (
                      <WholeWord />
                    ) : i === 1 ? (
                      <Layers3 />
                    ) : i === 2 ? (
                      <Sparkles />
                    ) : (
                      <SlidersHorizontal />
                    )}
                    {label === "Words" ? "Edit" : label}
                  </button>
                ))}
              </div>
              {tab === "Words" && (
                <div className="scope">
                  {["Word", "Line", "Phrase"].map((kind) => (
                    <button
                      key={kind}
                      aria-pressed={scope === kind}
                      onClick={() => {
                        scopeTo(kind);
                        select(members(selected, kind));
                      }}
                    >
                      {kind}
                    </button>
                  ))}
                  <small>Drag on video · Resize from corner</small>
                </div>
              )}
              {tab === "Auto Mix" ? (
                <Mix
                  doc={doc}
                  change={change}
                  ready={!!mask}
                  depth={() => choose("Depth")}
                  jump={(i) => {
                    player.current?.pause();
                    select([i]);
                    pick(i);
                    const v = words[i];
                    go(
                      Math.ceil(
                        ((v.startMs +
                          Math.min(240, (v.endMs - v.startMs) * 0.8)) *
                          fps) /
                          1000,
                      ),
                    );
                  }}
                />
              ) : tab === "Depth" ? (
                <Depth {...{ doc, change, groups, ids, selected, status }} />
              ) : tab === "Video FX" ? (
                <VideoEffects
                  doc={doc}
                  ids={ids}
                  change={change}
                  duration={initial.durationMs}
                  hasMask={!!mask}
                  playAt={(time) => {
                    go(Math.ceil((time * fps) / 1000));
                    player.current?.play();
                  }}
                />
              ) : tab === "Transitions" ? (
                <Transitions
                  doc={doc}
                  ids={ids}
                  change={change}
                  replay={replay}
                />
              ) : tab === "Words" ? (
                <Words
                  scope={scope}
                  doc={doc}
                  ids={ids}
                  selected={selected}
                  change={change}
                  clip={clip}
                  copy={copy}
                  replay={() => {
                    go(Math.floor((w.startMs * fps) / 1000));
                    player.current?.play();
                  }}
                />
              ) : tab === "Templates" ? (
                <>
                  <div className="scope">
                    <button
                      aria-pressed={!partial}
                      onClick={() => applySelected(false)}
                    >
                      Whole video
                    </button>
                    <button
                      aria-pressed={partial}
                      onClick={() => applySelected(true)}
                    >
                      Selection
                    </button>
                    <select
                      className="families7"
                      aria-label="Template category"
                      value={family}
                      onChange={(e) => filter(e.target.value)}
                    >
                      {[
                        "All",
                        ...new Set(templates.map((v) => v.category)),
                      ].map((k) => (
                        <option key={k} value={k}>
                          {k === "All" ? "All styles" : k}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div
                    className="referenceTabs"
                    role="group"
                    aria-label="Template sources"
                  >
                    {[
                      "All",
                      "Moonshot",
                      "Captions",
                      "Whitestair",
                      "Reel",
                      "Studio",
                    ].map((label) => (
                      <button
                        key={label}
                        type="button"
                        aria-pressed={source === label}
                        onClick={() => {
                          setSource(label);
                          filter("All");
                          searchFor("");
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="findLooks">
                    <input
                      type="search"
                      aria-label="Search templates"
                      placeholder="Search styles, fonts, motion…"
                      value={search}
                      onChange={(e) => searchFor(e.target.value)}
                    />
                    <button
                      aria-label="Filter depth styles"
                      aria-pressed={family === "Depth"}
                      onClick={() => {
                        filter(family === "Depth" ? "All" : "Depth");
                        searchFor("");
                      }}
                    >
                      <Layers3 size={15} /> Depth
                    </button>
                  </div>
                  <div className="lookCount" aria-live="polite">
                    {library.length} of {templates.length} styles{" "}
                    {library.length < templates.length && (
                      <button
                        onClick={() => {
                          setSource("All");
                          filter("All");
                          searchFor("");
                        }}
                      >
                        Show all
                      </button>
                    )}
                  </div>
                  <div className="presets">
                    {library.slice(0, limit).map((p) => (
                      <Card
                        key={p.id}
                        t={p}
                        active={
                          p.id ===
                          (partial ? w.styleOverride?.templateId : t.id)
                        }
                        apply={() => {
                          if (!partial && p.depthEffect.enabled) {
                            change(chooseTemplate(doc, p, !!mask));
                            waitingForMask.current = !mask;
                            if (panel.current) panel.current.scrollTop = 0;
                            choose("Depth");
                            return;
                          }
                          change(
                            partial
                              ? {
                                  ...doc,
                                  words: words.map((v, i) =>
                                    ids.includes(i)
                                      ? {
                                          ...v,
                                          mixStyle: undefined,
                                          styleOverride: {
                                            ...v.styleOverride,
                                            templateId: p.id,
                                            ...(p.mode === "split"
                                              ? { layer: "behind" as const }
                                              : {}),
                                          },
                                        }
                                      : v,
                                  ),
                                }
                              : chooseTemplate(doc, p, !!mask),
                          );
                        }}
                      />
                    ))}
                  </div>
                  {library.length > limit && (
                    <button
                      className="moreStudies"
                      onClick={() => show(limit + 60)}
                    >
                      Show {Math.min(60, library.length - limit)} more styles
                    </button>
                  )}
                  {!library.length && (
                    <p>
                      No matching styles. Try a different font, motion or
                      source.
                    </p>
                  )}
                </>
              ) : (
                <>
                  <div className="row">
                    <h3>{t.name}</h3>
                    <button
                      onClick={() =>
                        change({
                          ...doc,
                          template: templates.find((p) => p.id === t.id)!,
                        })
                      }
                    >
                      <RotateCcw />
                      Reset
                    </button>
                  </div>
                  <Style
                    t={t}
                    change={(template) => change({ ...doc, template })}
                  />
                </>
              )}
            </>
          )}
        </section>
        <section className="script" data-script={transcript}>
          <Timeline
            doc={doc}
            draft={draft}
            change={change}
            preview={preview}
            duration={initial.durationMs}
            ms={ms}
            zoom={zoom}
            setZoom={setZoom}
            ids={ids}
            selected={selected}
            selectWord={selectWord}
            select={select}
            pick={pick}
            go={go}
            player={player}
            playing={playing}
            undo={undo}
            redo={redo}
            url={url.replace(/editor$/, "overview")}
            transcript={transcript}
            toggle={() => showTranscript(!transcript)}
            choose={choose}
            open={open}
          />
          <div hidden={!transcript}>
            <div className="row">
              <h3>
                <WholeWord />
                Transcript
              </h3>
              <button
                className="multi"
                aria-pressed={multi}
                onClick={() => {
                  toggleMulti(!multi);
                  if (multi) select([selected]);
                  if (!open) choose("Words");
                }}
              >
                {multi ? "Done" : "Multi-select"}
              </button>
              <small>
                {ids.length > 1
                  ? ids.length + " selected"
                  : words.length + " words"}
              </small>
            </div>
            <div ref={handle} className="tokens">
              {wordButtons}
            </div>
            <WordEdit
              key={JSON.stringify({
                ...w,
                styleOverride: undefined,
                emphasis: w.styleOverride?.emphasis ?? w.emphasis,
              })}
              w={w}
              first={words[selected - 1]?.endMs ?? 0}
              last={words[selected + 1]?.startMs ?? initial.durationMs}
              save={(value) => {
                change({
                  ...doc,
                  words: words.map((word) =>
                    word.id === w.id
                      ? {
                          ...value,
                          styleOverride: value.styleOverride
                            ? { ...value.styleOverride, emphasis: undefined }
                            : undefined,
                        }
                      : word,
                  ),
                });
                go(
                  Math.ceil(
                    ((value.startMs +
                      Math.min(80, (value.endMs - value.startMs) / 2)) *
                      fps) /
                      1000,
                  ),
                );
              }}
            />
          </div>
        </section>
      </div>
    </>
  );
}
export default function Editor(props: Props) {
  const url = "/api/projects/" + props.project._id;
  const [init, set] = useState<Init>(),
    [dimensions, size] = useState<number[]>(),
    [error, msg] = useState("");
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const controller = new AbortController();
    fetch(url + "/editor", { signal: controller.signal })
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw Error(data.error);
        set({ ...data, document: documentSchema.parse(data.document) });
      })
      .catch((e) => {
        if (!controller.signal.aborted) msg(e.message);
      });
    const video = document.createElement("video");
    video.preload = "metadata";
    video.onloadedmetadata = () => {
      const scale = 1080 / Math.min(video.videoWidth, video.videoHeight);
      if (!isFinite(scale)) {
        msg("Missing video dimensions");
        return;
      }
      size([
        Math.round(video.videoWidth * scale),
        Math.round(video.videoHeight * scale),
      ]);
    };
    video.onerror = () =>
      msg("This browser could not decode the video. Try an H.264 MP4.");
    video.src = url + "/media";
    return () => {
      controller.abort();
      el.close();
      document.body.style.overflow = old;
      video.onerror = null;
      video.removeAttribute("src");
      video.load();
    };
  }, [url]);
  return createPortal(
    <dialog
      ref={ref}
      className="editor"
      aria-label="Caption editor"
      onCancel={(e) => {
        e.preventDefault();
        ref.current
          ?.querySelector<HTMLButtonElement>(
            'button[aria-label="Back to projects"]',
          )
          ?.click();
      }}
    >
      {error || !init || !dimensions ? (
        <div className="empty">
          {error || (
            <>
              <LoaderCircle className="spin" />
              Loading preview…
            </>
          )}
          <button aria-label="Back to projects" onClick={props.close}>
            Back to projects
          </button>
        </div>
      ) : (
        <Workspace
          {...props}
          src={url + "/media"}
          url={url + "/editor"}
          dimensions={dimensions}
          initial={init}
        />
      )}
    </dialog>,
    document.body,
  );
}
