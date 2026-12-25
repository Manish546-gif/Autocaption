import { graphics } from "../../../packages/templates/graphics";
import { families } from "../../../packages/templates/fonts";
import {
  useEffect,
  useRef,
  useState,
  useMemo,
  type PointerEvent as PE,
  type RefObject,
  type MouseEvent as ME,
} from "react";
import { useQuery } from "@tanstack/react-query";
import type { PlayerRef } from "@remotion/player";
import {
  ChartNoAxesCombined,
  Scissors,
  Copy,
  Trash2,
  Merge,
  Magnet,
  Diamond,
  Smile,
  Type,
  Film,
  AudioLines,
  Layers,
  WholeWord,
  Sparkles,
  X,
  ClipboardPaste,
  CopyPlus,
  Minus,
  Plus,
  TextSelect,
  ChevronsLeft,
} from "lucide-react";
import {
  templates,
  type CaptionDocument as Doc,
  type CaptionWord,
  type Overlay,
  type Point,
  keys,
} from "../../../packages/templates";
import { command, type Op } from "../../../packages/composition/commands";
import {
  mergeStyle,
  resolveStyle,
} from "../../../packages/composition/resolve";
import { sampleKey } from "../../../packages/composition/keys";
import { entries, exits, loops } from "../../../packages/composition/effects";
import "./timeline.css";
type Props = {
  doc: Doc;
  draft: Doc | null;
  change: (d: Doc, ids?: number[]) => void;
  preview: (d: Doc | null) => void;
  duration: number;
  ms: number;
  zoom: number;
  setZoom: (v: number) => void;
  ids: number[];
  selected: number;
  selectWord: (i: number, e: ME) => void;
  select: (n: number[]) => void;
  pick: (n: number) => void;
  go: (frame: number) => void;
  player: RefObject<PlayerRef | null>;
  playing: boolean;
  undo: () => void;
  redo: () => void;
  url: string;
  transcript: boolean;
  toggle: () => void;
  choose: (s: string) => void;
  open: boolean;
};
type Atlas = { state: string; n: number; cuts: number[]; audio: boolean };
const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(n, max));
const stamp = (v: number) =>
  Math.floor(v / 60000) +
  ":" +
  String(Math.floor(v / 1000) % 60).padStart(2, "0") +
  "." +
  Math.floor((v % 1000) / 100);
function trackPointer(
  e: PE,
  move: (e: PointerEvent) => void,
  end: (cancel: boolean) => void,
) {
  e.preventDefault();
  e.stopPropagation();
  const id = e.pointerId;
  function done(ev: PointerEvent) {
    if (ev.pointerId !== id) return;
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", done);
    window.removeEventListener("pointercancel", done);
    end(ev.type === "pointercancel");
  }
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", done);
  window.addEventListener("pointercancel", done);
}
function range(words: CaptionWord[], start: number, end: number) {
  let lo = 0,
    hi = words.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (words[mid].endMs < start) lo = mid + 1;
    else hi = mid;
  }
  const result: number[] = [];
  for (; lo < words.length && words[lo].startMs < end; lo++) result.push(lo);
  return result;
}
export function Timeline(p: Props) {
  const {
    doc,
    ids,
    ms,
    selected,
    duration,
    zoom,
    setZoom,
    change,
    preview,
    player,
    go,
  } = p;
  const live = p.draft ?? doc,
    w = doc.words[selected];
  const rail = useRef<HTMLDivElement>(null),
    surface = useRef<HTMLDivElement>(null);
  const [scroll, pan] = useState(0),
    [width, measure] = useState(800),
    [snap, magnet] = useState(true);
  const [menu, show] = useState<"fx" | "key" | "clip" | "overlay" | null>(null),
    [overlay, focus] = useState(""),
    [status, tell] = useState("");
  const [group, multi] = useState(false);
  const clipboard = useRef<CaptionWord[]>([]),
    reverse = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const [point, mark] = useState<Point>();
  const [height, resize] = useState(300);
  const atlas = useQuery<Atlas>({
    queryKey: ["timeline", p.url],
    queryFn: async () => {
      const r = await fetch(p.url, { method: "POST" });
      if (!r.ok) throw Error("Media unavailable");
      return r.json();
    },
    refetchInterval: (q) =>
      ["running", "queued"].includes(q.state.data?.state ?? "") ? 1800 : false,
    staleTime: 60000,
  });
  const media = atlas.data;
  const scale = zoom / 1000,
    total = scale * duration;
  const filmRanges = useMemo(() => {
    const all = live.videoCues ?? [];
    const bounds = [...new Set(all.flatMap((v) => [v.startMs, v.endMs]))].sort(
      (a, b) => a - b,
    );
    return bounds
      .slice(0, -1)
      .map((start, i) => ({
        start,
        end: bounds[i + 1],
        names: all
          .filter((v) => v.startMs <= start && v.endMs > start)
          .map((v) => v.name),
      }))
      .filter((v) => v.names.length);
  }, [live.videoCues]);
  const list = useMemo(
    () =>
      range(live.words, (scroll - 100) / scale, (scroll + width + 100) / scale),
    [live.words, scroll, width, scale],
  );
  const set = useMemo(() => new Set(ids), [ids]);
  const active = doc.overlays?.find((o) => o.id === overlay);
  useEffect(() => {
    if (menu === "overlay" && !active) show(null);
  }, [menu, active]);
  useEffect(() => {
    const edit = (e: Event) => {
      focus((e as CustomEvent<string>).detail);
      show("overlay");
    };
    window.addEventListener("studio:overlay", edit);
    return () => window.removeEventListener("studio:overlay", edit);
  }, []);
  function halt() {
    clearInterval(reverse.current);
    reverse.current = undefined;
    player.current?.pause();
  }
  const seek = (v: number) => go(Math.round(clamp(v, 0, duration) * 0.03));
  useEffect(() => () => clearInterval(reverse.current), []);
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => tell(""), 3100);
      return () => clearTimeout(timer);
    }
  }, [status]);
  useEffect(() => {
    const r = rail.current;
    if (!r) return;
    const obs = new ResizeObserver(() => measure(r.clientWidth));
    obs.observe(r);
    function wheel(e: WheelEvent) {
      if (!r) return;
      e.preventDefault();
      if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        r.scrollLeft += e.deltaX || e.deltaY;
        return;
      }
      const x = e.clientX - r.getBoundingClientRect().left;
      const value = clamp(
        Math.round(zoom * Math.exp(-e.deltaY * 0.002)),
        1,
        700,
      );
      const pos = ((r.scrollLeft + x) * value) / zoom - x;
      setZoom(value);
      requestAnimationFrame(() => (r.scrollLeft = pos));
    }
    r.addEventListener("wheel", wheel, { passive: false });
    return () => {
      obs.disconnect();
      r.removeEventListener("wheel", wheel);
    };
  }, [zoom, p.transcript]);
  useEffect(() => {
    const r = rail.current;
    if (!r) return;
    const x = ms * scale;
    if (x < r.scrollLeft || x > r.scrollLeft + r.clientWidth - 14)
      r.scrollLeft = Math.max(0, x - r.clientWidth * 0.28);
  }, [ms, zoom, p.transcript]);
  function execute(op: Op | "copy") {
    halt();
    show(null);
    if (op === "copy") {
      clipboard.current = ids
        .slice()
        .sort((a, b) => a - b)
        .map((i) => doc.words[i]);
      tell("Copied " + ids.length);
      return;
    }
    try {
      const result = command(
        doc,
        ids,
        op,
        Math.round(ms),
        duration,
        clipboard.current,
      );
      change(result.doc, result.ids);
      seek(result.doc.words[result.ids[0]].startMs + 10);
    } catch (e) {
      tell((e as Error).message);
    }
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        (e.target as HTMLElement).closest(
          "input,textarea,select,[contenteditable=true]",
        ) ||
        p.open
      )
        return;
      const k = e.key.toLowerCase(),
        mod = e.ctrlKey || e.metaKey;
      if (k === "escape" && menu) {
        e.preventDefault();
        show(null);
        return;
      }
      if (mod && k === "z") {
        e.shiftKey ? p.redo() : p.undo();
        show(null);
      } else if (mod && k === "c") execute("copy");
      else if (mod && k === "v") execute("paste");
      else if (!mod && k === "s") execute("split");
      else if (k === "delete" || k === "backspace") execute("delete");
      else if (k === "arrowleft" || k === "arrowright") {
        halt();
        go(Math.round(ms * 0.03) + (k === "arrowleft" ? -1 : 1));
      } else if (k === "k") halt();
      else if (k === "j") {
        halt();
        reverse.current = setInterval(() => {
          const n = player.current?.getCurrentFrame() ?? 0;
          if (n <= 0) {
            halt();
            return;
          }
          go(n - 1);
        }, 1000 / 30);
      } else if (k === "l" || k === " ") {
        const play = !player.current?.isPlaying() || k === "l";
        halt();
        if (play) player.current?.play();
      } else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  function scrub(e: PE) {
    if (e.button !== 0) return;
    halt();
    show(null);
    const apply = (x: number) =>
      seek((x - surface.current!.getBoundingClientRect().left) / scale);
    apply(e.clientX);
    trackPointer(
      e,
      (v) => apply(v.clientX),
      () => {},
    );
  }
  function snapped(v: number, others: number[]) {
    if (!snap) return Math.round(v);
    let near = v,
      distance = 7 / scale;
    for (const n of others)
      if (Math.abs(v - n) < distance) {
        distance = Math.abs(v - n);
        near = n;
      }
    return Math.round(near);
  }
  const marks = [0, duration, ms, ...(media?.cuts ?? [])];
  function drag(e: PE, i: number, op: "move" | "left" | "right") {
    if (e.button !== 0) return;
    halt();
    show(null);
    const start = e.clientX,
      origin = rail.current!.scrollLeft;
    const indices = op === "move" && set.has(i) ? ids : [i];
    const groupSet = new Set(indices),
      word = doc.words[i];
    const anchors = marks.concat(
      doc.words.flatMap((v, n) =>
        groupSet.has(n) ? [] : [v.startMs, v.endMs],
      ),
    );
    let result: ReturnType<typeof command> | undefined;
    trackPointer(
      e,
      (v) => {
        if (
          !result &&
          Math.abs(v.clientX - start) + Math.abs(v.clientY - e.clientY) < 3
        )
          return;
        const r = rail.current!,
          rect = r.getBoundingClientRect();
        if (v.clientX > rect.right - 10) r.scrollLeft += 12;
        if (v.clientX < rect.left + 10) r.scrollLeft -= 12;
        const raw = (v.clientX - start + r.scrollLeft - origin) / scale;
        const edge = op === "right" ? word.endMs : word.startMs;
        let delta = snapped(edge + raw, anchors) - edge;
        if (op === "move" && Math.abs(delta - raw) < 0.51)
          delta = snapped(word.endMs + raw, anchors) - word.endMs;
        const lane = document
          .elementFromPoint(v.clientX, v.clientY)
          ?.closest<HTMLElement>("[data-lane]")?.dataset.lane;
        result = command(
          doc,
          indices,
          op,
          delta,
          duration,
          undefined,
          lane === "front" || lane === "behind" ? lane : undefined,
        );
        preview(result.doc);
      },
      (cancel) => {
        preview(null);
        if (cancel) return;
        if (result) {
          change(result.doc, result.ids);
          const clip = result.doc.words[result.ids[0]];
          if (ms < clip.startMs || ms >= clip.endMs)
            seek(clip.startMs + Math.min(80, (clip.endMs - clip.startMs) / 2));
          return;
        }
        if (group && !e.shiftKey) {
          const next =
            set.has(i) && ids.length > 1
              ? ids.filter((n) => n !== i)
              : [...new Set([...ids, i])];
          p.select(next);
          p.pick(next.includes(i) ? i : next[0]);
          seek(word.startMs + 5);
        } else p.selectWord(i, e);
      },
    );
  }
  function updateWord(i: number, word: CaptionWord) {
    const words = doc.words.slice();
    words[i] = word;
    return { ...doc, words };
  }
  function effectDrag(
    e: PE,
    i: number,
    field: "durationMs" | "exitMs" | "periodMs",
  ) {
    const word = doc.words[i],
      sx = e.clientX;
    const a = resolveStyle(doc.template, word, "").animation;
    let next: Doc | undefined;
    trackPointer(
      e,
      (v) => {
        const n = clamp(
          Math.round(
            a[field] +
              ((v.clientX - sx) / scale) * (field === "exitMs" ? -1 : 1),
          ),
          field === "periodMs" ? 100 : 0,
          field === "periodMs" ? 4000 : 2000,
        );
        next = updateWord(i, {
          ...word,
          styleOverride: mergeStyle(word.styleOverride ?? {}, {
            animation: { [field]: n },
          }),
        });
        preview(next);
        tell(n + " ms");
      },
      (cancel) => {
        preview(null);
        if (next && !cancel) change(next, [i]);
      },
    );
  }
  function addOverlay(kind: Overlay["kind"], graphic?: Overlay["graphic"]) {
    halt();
    // Rounding up can put a new overlay one fraction of a frame in the future.
    const startMs = Math.min(duration - 1, Math.floor(ms));
    const item: Overlay = {
      kind,
      id: crypto.randomUUID(),
      graphic,
      text: graphic ? "78" : kind === "text" ? "Your headline" : "✨",
      x: kind === "text" ? 50 : 83,
      y: graphic ? 42 : kind === "text" ? 18 : 24,
      size: kind === "text" ? 80 : 115,
      color: "#ffffff",
      startMs,
      endMs: Math.min(startMs + 1800, duration),
    };
    if ((doc.overlays?.length ?? 0) >= 500) {
      tell("Overlay limit reached");
      return;
    }
    change({ ...doc, overlays: [...(doc.overlays ?? []), item] });
    focus(item.id);
    show("overlay");
  }
  function changedOverlay(o: Overlay) {
    return {
      ...doc,
      overlays: doc.overlays?.map((v) => (v.id === o.id ? o : v)),
    };
  }
  function dragOverlay(e: PE, o: Overlay) {
    halt();
    focus(o.id);
    show("overlay");
    const sx = e.clientX,
      action = (e.target as HTMLElement).dataset.edge;
    let next: Doc | undefined;
    trackPointer(
      e,
      (v) => {
        const delta = (v.clientX - sx) / scale;
        const start = snapped(o.startMs + delta, marks);
        next = changedOverlay({
          ...o,
          ...(action === "left"
            ? { startMs: clamp(start, 0, o.endMs - 1) }
            : action === "right"
              ? {
                  endMs: clamp(
                    snapped(o.endMs + delta, marks),
                    o.startMs + 1,
                    duration,
                  ),
                }
              : {
                  startMs: clamp(start, 0, duration - o.endMs + o.startMs),
                  endMs: clamp(
                    start + o.endMs - o.startMs,
                    o.endMs - o.startMs,
                    duration,
                  ),
                }),
        });
        preview(next);
      },
      (cancel) => {
        preview(null);
        if (next && !cancel) change(next);
        else if (!cancel) seek(o.startMs + 10);
      },
    );
  }
  function editPoint(word: CaptionWord, k?: Point) {
    halt();
    const at = clamp((ms - word.startMs) / (word.endMs - word.startMs), 0, 1);
    const sample = sampleKey(word, ms);
    mark(
      k ??
        word.keyframes?.find((v) => Math.abs(v.at - at) < 0.001) ?? {
          x: 0,
          y: 0,
          opacity: 1,
          scale: 1,
          rotate: 0,
          color: word.styleOverride?.colors?.text ?? doc.template.colors.text,
          easing: "ease",
          ...sample,
          at,
        },
    );
    if (k) seek(word.startMs + k.at * (word.endMs - word.startMs));
    show("key");
  }
  const tick =
    [100, 200, 500, 1000, 2000, 5000].find((n) => n * scale >= 68) ?? 5000;
  const ticks = Array.from(
    { length: Math.ceil(width / (tick * scale)) + 2 },
    (_, i) => (Math.floor(scroll / scale / tick) + i) * tick,
  ).filter((n) => n <= duration);
  const animation = resolveStyle(doc.template, w, "").animation;
  function applyFx(field: string, value: string) {
    change({
      ...doc,
      words: doc.words.map((v, i) =>
        set.has(i)
          ? {
              ...v,
              styleOverride: mergeStyle(v.styleOverride ?? {}, {
                animation: { [field]: value },
              }),
            }
          : v,
      ),
    });
  }
  const tools = [
    ["split", Scissors],
    ["merge", Merge],
    ["duplicate", CopyPlus],
    ["delete", Trash2],
    ["copy", Copy],
    ["paste", ClipboardPaste],
  ] as const;
  const button = (op: (typeof tools)[number][0], Icon: typeof Scissors) => (
    <button
      key={op}
      aria-label={"Timeline " + op}
      title={op}
      onClick={() => execute(op)}
    >
      <Icon />
      {menu === "clip" && op}
    </button>
  );
  return (
    <div className="timeline">
      <div
        className="grip"
        role="separator"
        aria-label="Resize timeline"
        onPointerDown={(e) => {
          const y = e.clientY;
          trackPointer(
            e,
            (v) => resize(clamp(height + y - v.clientY, 230, 500)),
            () => {},
          );
        }}
      />
      <div className="tlbar">
        {!p.transcript && <strong className="tlname">Timeline</strong>}
        <button
          className="switch7"
          onClick={() => {
            show(null);
            p.toggle();
          }}
        >
          <TextSelect />
          {p.transcript ? "Timeline" : "Transcript"}
        </button>
        {!p.transcript && (
          <>
            <button
              title="Multi-select"
              aria-pressed={group}
              onClick={() => multi(!group)}
            >
              <WholeWord />
            </button>
            {tools.slice(0, 4).map(([op, I]) => button(op, I))}
            <i />
            <button
              title="Add motion graphic"
              aria-label="Add motion graphic"
              onClick={() => addOverlay("text", "Percent ring")}
            >
              <ChartNoAxesCombined />
            </button>
            <button title="Add text" onClick={() => addOverlay("text")}>
              <Type />
            </button>
            <button title="Add emoji" onClick={() => addOverlay("emoji")}>
              <Smile />
            </button>
            <button
              title="Word effects"
              onClick={() => show(menu === "fx" ? null : "fx")}
            >
              <Sparkles />
            </button>
            <button title="Add keyframe" onClick={() => editPoint(w)}>
              <Diamond />
            </button>
            <button
              title="Snap"
              aria-pressed={snap}
              onClick={() => magnet(!snap)}
            >
              <Magnet />
            </button>
            <output>{stamp(ms)}</output>
            <button title="Zoom out" onClick={() => setZoom(zoom / 1.35)}>
              <Minus />
            </button>
            <input
              type="range"
              min="1"
              max="700"
              step="0.1"
              aria-label="Timeline zoom"
              value={zoom}
              onChange={(e) => setZoom(+e.target.value)}
            />
            <button title="Zoom in" onClick={() => setZoom(zoom * 1.35)}>
              <Plus />
            </button>
            <button
              title="Fit timeline"
              onClick={() => setZoom((width * 1000) / duration)}
            >
              <ChevronsLeft />
            </button>
          </>
        )}
      </div>
      {!p.transcript && (
        <>
          <div className="tlgrid" style={{ height: height - 42 }}>
            <div className="legend">
              {(
                [
                  [Film, "Video"],
                  [Layers, "Front"],
                  [Layers, "Behind"],
                  [Sparkles, "Effects"],
                  [Type, "Text"],
                  [Smile, "Emoji"],
                  [AudioLines, "Audio"],
                ] as const
              ).map(([Icon, name]) => (
                <div key={name}>
                  <Icon />
                  {name}
                </div>
              ))}
            </div>
            <div
              ref={rail}
              className="rail7"
              onScroll={(e) => pan(e.currentTarget.scrollLeft)}
            >
              <div
                ref={surface}
                className="surface"
                style={{ width: total }}
                onPointerDown={scrub}
              >
                <div className="ticks">
                  {ticks.map((n) => (
                    <span key={n} style={{ left: n * scale }}>
                      {stamp(n)}
                    </span>
                  ))}
                  {media?.cuts?.map((n) => (
                    <i title="Scene cut" key={n} style={{ left: n * scale }} />
                  ))}
                </div>
                <div className="lane film">
                  {media?.state === "succeeded" ? (
                    Array.from(
                      { length: Math.ceil(width / 48) + 2 },
                      (_, k) => k + Math.floor(scroll / 48),
                    )
                      .filter((n) => n * 48 < total)
                      .map((n) => (
                        <div
                          key={n}
                          style={{
                            left: n * 48,
                            backgroundImage: "url(" + p.url + "/film)",
                            backgroundSize: media.n * 48 + "px 100%",
                            backgroundPosition:
                              -48 * Math.floor(((n * 48) / total) * media.n) +
                              "px 0",
                          }}
                        />
                      ))
                  ) : (
                    <small>
                      {media?.state === "failed" || atlas.error
                        ? "Media unavailable"
                        : "Preparing thumbnails…"}
                    </small>
                  )}
                  {filmRanges.map(({ start, end, names }) => (
                    <button
                      type="button"
                      key={start}
                      className="filmRange"
                      aria-label={
                        "Video effects at " +
                        (start / 1000).toFixed(2) +
                        " seconds, " +
                        names.join(", ")
                      }
                      title={names.join(" + ")}
                      style={{
                        left: start * scale,
                        width: (end - start) * scale,
                      }}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={() => {
                        seek(start);
                        p.choose("Video FX");
                      }}
                    >
                      {names.join(" + ")}
                    </button>
                  ))}
                </div>
                {(["front", "behind"] as const).map((lane) => (
                  <div key={lane} data-lane={lane} className={"lane " + lane}>
                    {list.map((i) => {
                      const v = live.words[i];
                      if (
                        (v.styleOverride?.layer ??
                          v.mixStyle?.layer ??
                          "front") !== lane
                      )
                        return null;
                      const width = (v.endMs - v.startMs) * scale;
                      return (
                        <div
                          key={v.id}
                          role="button"
                          tabIndex={0}
                          aria-label={"Clip " + v.text}
                          aria-pressed={set.has(i)}
                          data-clip={i}
                          onDoubleClick={() => {
                            const z = clamp(
                              (width * 300) / (v.endMs - v.startMs),
                              zoom,
                              700,
                            );
                            setZoom(z);
                            requestAnimationFrame(() => {
                              if (rail.current)
                                rail.current.scrollLeft =
                                  (v.startMs * z) / 1000 - width * 0.35;
                            });
                          }}
                          title={
                            v.text +
                            " · " +
                            stamp(v.startMs) +
                            " – " +
                            stamp(v.endMs)
                          }
                          className={
                            "block7" +
                            (v.startMs <= ms && v.endMs > ms ? " current" : "")
                          }
                          style={{
                            left: v.startMs * scale,
                            width: Math.max(2, width - 1),
                          }}
                          onPointerDown={(e) => drag(e, i, "move")}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              p.select([i]);
                              p.pick(i);
                              seek(v.startMs);
                            }
                          }}
                          onContextMenu={(e) => {
                            e.preventDefault();
                            halt();
                            if (!set.has(i)) p.select([i]);
                            p.pick(i);
                            show("clip");
                          }}
                        >
                          <b>{v.text}</b>
                          {width > 10 && (
                            <>
                              <i
                                data-edge="left"
                                onPointerDown={(e) => drag(e, i, "left")}
                              />
                              <i
                                data-edge="right"
                                onPointerDown={(e) => drag(e, i, "right")}
                              />
                            </>
                          )}
                          {v.keyframes?.map((k) => (
                            <button
                              key={k.at}
                              className="diamond"
                              title="Edit keyframe"
                              style={{ left: k.at * 100 + "%" }}
                              onPointerDown={(e) => {
                                e.stopPropagation();
                                p.pick(i);
                                p.select([i]);
                                editPoint(v, k);
                              }}
                            />
                          ))}
                        </div>
                      );
                    })}
                  </div>
                ))}
                <div className="lane effects7">
                  {list.map((i) => {
                    const v = live.words[i],
                      a = resolveStyle(doc.template, v, "").animation;
                    return (
                      <div
                        key={v.id}
                        className="effect7"
                        style={{
                          left: v.startMs * scale,
                          width: (v.endMs - v.startMs) * scale,
                        }}
                        onPointerDown={(e) => {
                          e.stopPropagation();
                          p.pick(i);
                          p.select([i]);
                          show("fx");
                        }}
                      >
                        {(
                          [
                            ["in", "durationMs"],
                            ["loop", "periodMs"],
                            ["out", "exitMs"],
                          ] as const
                        ).map(
                          ([kind, field]) =>
                            a[kind] !== "none" && (
                              <div
                                key={field}
                                className={kind}
                                title={a[kind] + " · " + a[field] + " ms"}
                                style={{ width: Math.max(6, a[field] * scale) }}
                                onPointerDown={(e) => effectDrag(e, i, field)}
                              >
                                {a[kind]}
                              </div>
                            ),
                        )}
                      </div>
                    );
                  })}
                </div>
                {(["text", "emoji"] as const).map((kind) => (
                  <div key={kind} className={"lane " + kind}>
                    {live.overlays
                      ?.filter((o) => o.kind === kind)
                      .map((o) => (
                        <div
                          className="block7"
                          key={o.id}
                          data-item={o.id}
                          title={o.text}
                          style={{
                            left: o.startMs * scale,
                            width: (o.endMs - o.startMs) * scale,
                          }}
                          onPointerDown={(e) => dragOverlay(e, o)}
                        >
                          <i data-edge="left" />
                          <b>{o.text}</b>
                          <i data-edge="right" />
                        </div>
                      ))}
                  </div>
                ))}
                <div className="lane sound">
                  {media?.audio && (
                    <img
                      draggable={false}
                      alt="Audio waveform"
                      src={p.url + "/audio"}
                    />
                  )}
                </div>
                <div className="needle" style={{ left: ms * scale }}>
                  <button aria-label="Drag playhead" onPointerDown={scrub} />
                </div>
              </div>
            </div>
          </div>
          {status && (
            <div className="tlstatus" role="status">
              {status}
            </div>
          )}
          {menu && (
            <div className="tlmenu">
              <div className="row">
                <strong>
                  {menu === "overlay"
                    ? "Overlay"
                    : menu === "key"
                      ? "Keyframe · " + w.text
                      : menu === "fx"
                        ? "Effects · " + w.text
                        : "Selection"}
                </strong>
                <button aria-label="Close controls" onClick={() => show(null)}>
                  <X />
                </button>
              </div>
              {menu === "clip" && (
                <>
                  <div className="tlops">
                    {tools.map(([op, I]) => button(op, I))}
                  </div>
                  <select
                    aria-label="Apply template"
                    defaultValue=""
                    onChange={(e) => {
                      change({
                        ...doc,
                        words: doc.words.map((word, i) =>
                          set.has(i)
                            ? {
                                ...word,
                                mixStyle: undefined,
                                styleOverride: { templateId: e.target.value },
                              }
                            : word,
                        ),
                      });
                      show(null);
                    }}
                  >
                    <option disabled value="">
                      Apply template
                    </option>
                    {templates.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => {
                      change({
                        ...doc,
                        words: doc.words.map((word, i) =>
                          set.has(i)
                            ? {
                                ...word,
                                mixStyle: undefined,
                                styleOverride: undefined,
                                emphasis: undefined,
                                keyframes: undefined,
                              }
                            : word,
                        ),
                      });
                      show(null);
                    }}
                  >
                    Reset styling
                  </button>
                  <button
                    onClick={() => {
                      p.choose("Words");
                      show(null);
                    }}
                  >
                    Edit selection
                  </button>
                </>
              )}
              {menu === "fx" && (
                <>
                  {(
                    [
                      ["in", entries],
                      ["out", exits],
                      ["loop", loops],
                    ] as const
                  ).map(([k, v]) => (
                    <label key={k}>
                      {k}
                      <select
                        aria-label={"Effect " + k}
                        value={animation[k]}
                        onChange={(e) => applyFx(k, e.target.value)}
                      >
                        {Object.keys(v).map((n) => (
                          <option key={n}>{n}</option>
                        ))}
                      </select>
                    </label>
                  ))}
                </>
              )}
              {menu === "overlay" && active && (
                <>
                  {active.kind === "text" && (
                    <>
                      <label>
                        Graphic
                        <select
                          aria-label="Motion graphic"
                          value={active.graphic ?? ""}
                          onChange={(e) =>
                            change(
                              changedOverlay({
                                ...active,
                                graphic: (e.target.value ||
                                  undefined) as Overlay["graphic"],
                              }),
                            )
                          }
                        >
                          <option value="">Plain text</option>
                          {graphics.map((g) => (
                            <option key={g}>{g}</option>
                          ))}
                        </select>
                      </label>
                      <label>
                        Typeface
                        <select
                          aria-label="Overlay font"
                          value={active.styleOverride?.font?.family ?? ""}
                          onChange={(e) =>
                            change(
                              changedOverlay({
                                ...active,
                                styleOverride: {
                                  ...active.styleOverride,
                                  font: e.target.value
                                    ? {
                                        family: e.target
                                          .value as (typeof families)[number],
                                      }
                                    : undefined,
                                },
                              }),
                            )
                          }
                        >
                          <option value="">Default</option>
                          {families.map((f) => (
                            <option key={f}>{f}</option>
                          ))}
                        </select>
                      </label>
                      {active.graphic && (
                        <>
                          <label>
                            Accent
                            <input
                              type="color"
                              aria-label="Graphic accent"
                              value={active.accent ?? "#c6fa67"}
                              onChange={(e) =>
                                change(
                                  changedOverlay({
                                    ...active,
                                    accent: e.target.value,
                                  }),
                                )
                              }
                            />
                          </label>
                          <small>
                            {["Line graph", "Bars"].includes(active.graphic)
                              ? "Enter values separated by commas, like 10, 40, 25, 80."
                              : active.graphic === "Percent ring"
                                ? "Enter a percentage from 0 to 100."
                                : active.graphic === "Star rating"
                                  ? "Enter a rating from 0 to 5."
                                  : ["Stopwatch", "Countdown"].includes(
                                        active.graphic,
                                      )
                                    ? "Trim the clip to set the timer."
                                    : "Separate list items, labels or prices with a comma."}
                          </small>
                        </>
                      )}
                    </>
                  )}
                  <input
                    aria-label="Overlay content"
                    maxLength={150}
                    value={active.text}
                    onChange={(e) =>
                      change(
                        changedOverlay({
                          ...active,
                          text: e.target.value || " ",
                        }),
                      )
                    }
                    onBlur={() => {
                      if (!active.text.trim())
                        change(changedOverlay({ ...active, text: "Text" }));
                    }}
                  />
                  <button
                    aria-pressed={active.styleOverride?.layer === "behind"}
                    onClick={() =>
                      change(
                        changedOverlay({
                          ...active,
                          styleOverride: {
                            ...active.styleOverride,
                            layer:
                              active.styleOverride?.layer === "behind"
                                ? "front"
                                : "behind",
                          },
                        }),
                      )
                    }
                  >
                    Behind person
                  </button>
                  {active.kind === "emoji" && (
                    <div className="row">
                      {["🔥", "✨", "💡", "💜", "⭐", "🎯"].map((text) => (
                        <button
                          key={text}
                          onClick={() =>
                            change(changedOverlay({ ...active, text }))
                          }
                        >
                          {text}
                        </button>
                      ))}
                    </div>
                  )}
                  {(["x", "y", "size"] as const).map((k) => (
                    <label key={k}>
                      {k} · {active[k]}
                      <input
                        type="range"
                        min={k === "size" ? 20 : 0}
                        max={k === "size" ? 250 : 100}
                        value={active[k]}
                        onChange={(e) =>
                          change(
                            changedOverlay({ ...active, [k]: +e.target.value }),
                          )
                        }
                      />
                    </label>
                  ))}
                  <input
                    type="color"
                    aria-label="Overlay color"
                    value={active.color}
                    onChange={(e) =>
                      change(
                        changedOverlay({ ...active, color: e.target.value }),
                      )
                    }
                  />
                  <button
                    onClick={() => {
                      change({
                        ...doc,
                        overlays: doc.overlays?.filter(
                          (o) => o.id !== active.id,
                        ),
                      });
                      show(null);
                    }}
                  >
                    Remove overlay
                  </button>
                </>
              )}
              {menu === "key" && point && (
                <>
                  <div className="tlops">
                    {(["x", "y", "scale", "rotate", "opacity"] as const).map(
                      (k) => {
                        const [min, max, step] = {
                          x: [-1200, 1200, 1],
                          y: [-1200, 1200, 1],
                          scale: [0.1, 4, 0.05],
                          rotate: [-360, 360, 1],
                          opacity: [0, 1, 0.01],
                        }[k];
                        return (
                          <label key={k}>
                            {k} · {+point[k].toFixed(2)}
                            <input
                              type="range"
                              min={min}
                              max={max}
                              step={step}
                              value={point[k]}
                              onChange={(e) =>
                                mark({ ...point, [k]: +e.target.value })
                              }
                            />
                          </label>
                        );
                      },
                    )}
                    <input
                      type="color"
                      aria-label="Key color"
                      value={point.color}
                      onChange={(e) =>
                        mark({ ...point, color: e.target.value })
                      }
                    />
                  </div>
                  <select
                    aria-label="Key easing"
                    value={point.easing}
                    onChange={(e) =>
                      mark({
                        ...point,
                        easing: e.target.value as Point["easing"],
                      })
                    }
                  >
                    {["linear", "ease", "spring", "cubic-bezier"].map((a) => (
                      <option key={a}>{a}</option>
                    ))}
                  </select>
                  <div className="row">
                    {[true, false].map((save) => (
                      <button
                        key={String(save)}
                        onClick={() => {
                          const keyframes = (w.keyframes ?? []).filter(
                            (v) => Math.abs(v.at - point.at) > 0.00001,
                          );
                          if (save) keyframes.push(point);
                          if (keyframes.length > 120) {
                            tell("Keyframe limit reached");
                            return;
                          }
                          change(
                            updateWord(selected, {
                              ...w,
                              keyframes: keyframes.sort((a, b) => a.at - b.at),
                            }),
                          );
                          show(null);
                        }}
                      >
                        {save ? "Save keyframe" : "Remove keyframe"}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

