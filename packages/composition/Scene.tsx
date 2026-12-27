import {
  settleVideoSeek,
  frameAt,
  frameWindow,
  sheetOf,
  sheetPosition,
} from "./safeDepth";
import { previewPlate } from "./previewPlate";
import { tracks } from "../templates/placement";
import { depthProfiles } from "../templates/depthProfiles";
import { directCue, type Direction } from "./directed";
import { Graphic, backdropStyle } from "./Graphic";
import { faces } from "../templates/fonts";
import { references } from "../templates/references";
import { panelInk } from "./studyInk";
import { weight } from "../templates/fonts";
import { placeDepthText } from "./readability";
import {
  estateSlots,
  splitCue,
  visibleTitles,
  defaultTitle,
  withoutRepeatedTitle,
} from "./depth";
import { videoStyle } from "./videoEffects";
import { StoryLayer, PaperBackground } from "./StoryLayer";
import { storyDetails, type StoryEvent } from "./story";
import { MoonLayer } from "./MoonLayer";
import { LibraryMedia } from "./LibraryMedia";
import { sourceFrame, requiresMask } from "./library";
import { Freeze } from "remotion";
import { sampleKey, keyTransform } from "./keys";
import {
  memo,
  useSyncExternalStore,
  useMemo,
  useLayoutEffect,
  useRef,
} from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  getRemotionEnvironment,
  Html5Video,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { CaptionDocument, Template } from "../templates";
import { cues, cueAt, motion, type Cue } from "./timeline";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/montserrat/index.css";
import "@fontsource/anton/latin-400.css";
import "@fontsource/poppins/latin-800.css";
import "@fontsource-variable/noto-sans-devanagari/index.css";

import { FittedPlane, Word } from "./Word";
export { weight } from "../templates/fonts";
export function CaptionLayer(props: {
  plane?: "behind" | "front";
  template: Template;
  groups: Cue[];
  ms: number;
  width: number;
  height: number;
  depthCaptionY?: number;
  placement?: number;
  trackPhrase?: boolean;
  protectWords?: boolean;
  thumbnail?: boolean;
}) {
  const { template: t, groups, ms } = props;
  const study = references.get(t.id);
  if (study && (tracks[t.id] || depthProfiles[t.id])) {
    const cue = cueAt(groups, ms);
    if (!cue) return null;
    return (
      <>
        {directCue(
          t,
          cue,
          ms,
          props.placement,
          props.depthCaptionY,
          props.thumbnail,
          props.protectWords,
        ).map((layer) => (
          <TextBlock key={layer.direction.role} {...props} {...layer} />
        ))}
      </>
    );
  }
  if (study?.format === "silent") return null;
  if (t.id === "overhead" && props.protectWords && props.plane) {
    const cue = cueAt(groups, ms);
    if (!cue) return null;
    const rear = props.plane === "behind";
    const lines = cue.lines
      .map((row) =>
        row.filter(
          (word) =>
            (word.styleOverride?.layer ?? word.mixStyle?.layer ?? "front") ===
            props.plane,
        ),
      )
      .filter((row) => row.length);
    if (!lines.length) return null;
    return (
      <TextBlock
        {...props}
        depthTitle={rear}
        template={
          rear
            ? t
            : {
                ...t,
                font: { ...t.font, size: 90 },
                layout: { ...t.layout, position: props.depthCaptionY ?? 65 },
              }
        }
        groups={[{ ...cue, lines }]}
      />
    );
  }
  if (t.mode !== "split") return <TextBlock {...props} />;
  const cue = cueAt(groups, ms);
  if (!cue) return null;
  const words = cue.lines.flat();
  if (t.id === "estate-split" && words.length >= 4) {
    const [main, second] = estateSlots(words);
    const y = props.placement ?? t.layout.position;
    const lower = props.thumbnail ? 76 : (props.depthCaptionY ?? 60);
    const region = (
      from: number,
      to: number,
      position: number,
      size: number,
      large = false,
    ) => {
      const segment = words.slice(from, to);
      // If an earlier word edit sent part of the lead behind the speaker,
      // keep the rest of that line together unless explicitly placed in front.
      const row =
        props.protectWords &&
        !large &&
        from === 0 &&
        segment.some(
          (w) => (w.styleOverride?.layer ?? w.mixStyle?.layer) === "behind",
        )
          ? segment.map((w) => ({
              ...w,
              mixStyle: { ...w.mixStyle, layer: "behind" as const },
            }))
          : segment;
      if (!row.length) return null;
      const line: Template = {
        ...t,
        layout: { ...t.layout, position },
        font: { ...t.font, size: Math.round((size * t.font.size) / 70) },
        emphasisScale: 1,
      };
      return (
        <TextBlock
          {...props}
          depthLead={from === 0 && !large}
          depthTitle={large && from === main}
          leadIn={from === 0 && !large && row.length >= 3}
          template={line}
          groups={[
            {
              ...cue,
              lines: [row],
              highlights: large ? row.map((w) => w.id) : [],
            },
          ]}
        />
      );
    };
    return (
      <>
        {region(0, main, Math.max(7, y - (props.thumbnail ? 16 : 5)), 68)}
        {region(main, main + 1, y, 162, true)}
        {region(
          main + 1,
          second ?? words.length,
          second ? lower - (props.thumbnail ? 16 : 5) : lower,
          73,
        )}
        {second !== undefined && region(second, words.length, lower, 146, true)}
      </>
    );
  }
  const hero = words.find((w) => w.id === cue.focus) ?? words[0];
  const rest = props.protectWords
    ? words.filter((w) => w.id !== hero.id)
    : words;
  const title = {
    ...hero,
    // Re-grouping a saved transcript can select a different headline. Its
    // depth comes from the layout even if it has no saved mix layer yet.
    ...(props.protectWords &&
    t.depthEffect.enabled &&
    !hero.styleOverride?.layer &&
    !hero.mixStyle?.layer
      ? { mixStyle: { ...hero.mixStyle, layer: "behind" as const } }
      : {}),
    text: hero.text.replace(/[,.;:]+$/u, "") || hero.text,
  };
  const titleStyle =
    study && !props.thumbnail
      ? {
          ...t,
          font: {
            ...t.font,
            size: Math.min(
              230,
              Math.round(
                t.font.size * Math.min(1.3, Math.max(1, 6 / title.text.length)),
              ),
            ),
          },
        }
      : t;
  const headline =
    props.placement === undefined
      ? titleStyle
      : {
          ...titleStyle,
          layout: {
            ...t.layout,
            position: props.placement,
          },
        };
  const front: Template = {
    ...t,
    id: study ? "support" : t.id === "estate-split" ? "estate-companion" : t.id,
    treatment: undefined,
    mode: undefined,
    highlight: "karaoke",
    font: {
      ...t.font,
      family: study?.body ?? "Montserrat",
      weight: study ? weight[study.body] : 800,
      size: Math.max(74, Math.round(t.font.size * 0.47)),
      uppercase: false,
    },
    colors: {
      ...t.colors,
      stroke: "#101014",
      shadow: "#07070A",
      highlight: ["#101410", "#101210"].includes(t.colors.highlight)
        ? "#FFFFFF"
        : t.colors.highlight,
    },
    stroke: study ? 4 : 5,
    shadow: "soft",
    layout: {
      ...t.layout,
      position:
        props.depthCaptionY ?? (study ? 62 : t.id === "estate-split" ? 60 : 74),
    },
    animation: { ...t.animation, in: "rise" },
  };
  const index = Math.max(
    0,
    rest.findLastIndex((w) => w.startMs <= ms),
  );
  const chunk = rest.length === 4 ? 2 : 3;
  const start = Math.floor(index / chunk) * chunk;
  return (
    <>
      <TextBlock
        {...props}
        depthTitle
        template={headline}
        groups={[{ ...cue, lines: [[title]], highlights: [hero.id] }]}
      />
      {rest.length > (props.protectWords ? 0 : 1) && (
        <TextBlock
          {...props}
          template={front}
          groups={[
            {
              ...cue,
              focus: "",
              lines: [
                rest.slice(start, start + chunk).map((w) => ({
                  ...w,
                  emphasis: false,
                  styleOverride: {
                    ...w.styleOverride,
                    emphasis: false,
                    layer: "front" as const,
                  },
                })),
              ],
              start: start ? rest[start].startMs : cue.start,
              end: rest[start + chunk]?.startMs ?? cue.end,
            },
          ]}
        />
      )}
    </>
  );
}
function spatialTransform(id: string, elapsed: number) {
  const p = Math.min(1, Math.max(0, elapsed / 390)),
    ease = 1 - (1 - p) ** 3;
  switch (id) {
    case "wall-type":
      return (
        "perspective(4em) rotateY(" + (-32 + 14 * ease) + "deg) skewY(-5deg) "
      );
    case "orbital":
      return (
        "perspective(4em) rotateY(" +
        (-55 * (1 - ease) + 9 * Math.sin(elapsed / 420)) +
        "deg) rotateZ(" +
        (-5 + 3 * ease) +
        "deg) "
      );
    case "horizon":
      return "scaleX(" + (0.45 + 0.55 * ease) + ") scaleY(1.16) ";
    case "signature":
      return "rotate(-7deg) translateY(" + 0.32 * (1 - ease) + "em) ";
    case "press-room":
      return "translateY(" + 0.4 * (1 - ease) + "em) ";
    default:
      return "";
  }
}
function TextBlock({
  direction,
  template: t,
  groups,
  ms,
  width,
  height,
  thumbnail,
  depthLead,
  trackPhrase,
  depthTitle,
  leadIn,
  plane,
}: {
  plane?: "behind" | "front";
  template: Template;
  groups: Cue[];
  ms: number;
  width: number;
  height: number;
  thumbnail?: boolean;
  trackPhrase?: boolean;
  direction?: Direction;
  depthLead?: boolean;
  depthTitle?: boolean;
  leadIn?: boolean;
}) {
  const c = cueAt(groups, ms);
  const ref = useRef<HTMLDivElement>(null);
  const size = (t.font.size * Math.min(width, height)) / 1080;
  // Measure transformed glyph boxes in composition coordinates, independent of Player zoom.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const parent = el.parentElement!;
    function fit() {
      if (!el) return;
      el.style.scale = "1";
      el.style.translate = "0px";
      const rect = parent.getBoundingClientRect();
      const zoom = rect.width / (width * 0.9);
      if (!zoom) return;
      if (direction) {
        const maxWidth = (direction.span ?? 0.9) * width;
        const k = Math.min(
          1,
          maxWidth / Math.max(1, el.offsetWidth),
          (height * (thumbnail ? 0.76 : depthTitle ? 0.3 : 0.42)) /
            Math.max(1, el.offsetHeight),
        );
        el.style.scale = String(k);

        return;
      }
      const bounds = [el, ...el.querySelectorAll("[data-glyph]")].map((v) =>
        v.getBoundingClientRect(),
      );
      const left = Math.min(...bounds.map((b) => b.left)),
        right = Math.max(...bounds.map((b) => b.right));
      const top = Math.min(...bounds.map((b) => b.top)),
        bottom = Math.max(...bounds.map((b) => b.bottom));
      const k = Math.min(
        1,
        (width * 0.86 * zoom) / (right - left || 1),
        (height * (thumbnail ? 0.78 : 0.52) * zoom) / (bottom - top || 1),
      );
      const cx = (rect.left + rect.right) / 2,
        cy = (rect.top + rect.bottom) / 2;
      const pivot =
        (el.offsetWidth * zoom) / 2 + rect.left + el.offsetLeft * zoom;
      const axis = (
        start: number,
        end: number,
        mid: number,
        min: number,
        max: number,
      ) =>
        Math.max(
          min - mid - (start - mid) * k,
          Math.min(0, max - mid - (end - mid) * k),
        ) / zoom;
      const dx = axis(
        left,
        right,
        pivot,
        cx - width * 0.43 * zoom,
        cx + width * 0.43 * zoom,
      );
      const dy = axis(
        top,
        bottom,
        cy,
        cy + (0.05 - t.layout.position / 100) * height * zoom,
        cy + (0.95 - t.layout.position / 100) * height * zoom,
      );
      el.style.scale = String(k);
      el.style.translate = dx + "px " + dy + "px";
    }
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, [c, ms, width, height, t, thumbnail, direction, depthTitle]);
  if (!c) return null;
  const m = motion(t, c, ms);
  const align = t.layout.align;
  return (
    <div
      data-track-phrase={trackPhrase || undefined}
      data-depth-lead={depthLead || undefined}
      data-depth-title={depthTitle || undefined}
      data-layer={direction?.id ?? t.id}
      data-depth-y={direction?.targetY}
      data-depth-span={direction?.span}
      data-role={direction?.role}
      style={{
        position: "absolute",
        display: "flex",
        left:
          direction?.id === "captions-bulletin"
            ? "18%"
            : direction?.id === "captions-chronicle"
              ? "21%"
              : direction?.id === "captions-tiles"
                ? "9%"
                : "5%",
        width:
          direction?.id === "captions-bulletin"
            ? "44%"
            : direction?.id === "captions-chronicle"
              ? "58%"
              : direction?.id === "captions-tiles"
                ? "82%"
                : "90%",
        filter: depthTitle
          ? "drop-shadow(0 .04em .04em #20110977)"
          : trackPhrase
            ? "drop-shadow(0 0 .055em #0009) drop-shadow(0 .03em .04em #0009)"
            : undefined,
        top: depthTitle
          ? "var(--rear-y," + t.layout.position + "%)"
          : depthLead
            ? "var(--lead-y," + t.layout.position + "%)"
            : trackPhrase
              ? "var(--phrase-y," + t.layout.position + "%)"
              : t.layout.position + "%",
        transform: "translateY(-50%)",
        justifyContent:
          align === "left"
            ? "flex-start"
            : align === "right"
              ? "flex-end"
              : "center",
        pointerEvents: "none",
        opacity: m.opacity,
      }}
    >
      {direction?.band && plane !== "behind" && (
        <div style={{ ...direction.band, fontSize: size * 2.9 }} />
      )}
      <div
        ref={ref}
        style={{
          flex: "none",
          width: "max-content",
          maxWidth:
            direction || references.has(t.id) || depthTitle ? "none" : "100%",
          transformOrigin: direction ? align + " center" : "center",
          transform:
            (t.category === "Spatial" && c.highlights?.length
              ? spatialTransform(
                  (
                    {
                      "moonshot-spatial-red": "wall-type",
                      "moonshot-spatial-orbit": "orbital",
                      "moonshot-spatial-stretch": "horizon",
                      "moonshot-wall-projection": "wall-type",
                      "moonshot-spatial-yellow": "horizon",
                    } as Record<string, string>
                  )[t.id] ?? t.id,
                  ms - c.start,
                )
              : "") +
            "scale(" +
            m.scale +
            ") translate(" +
            m.x +
            "em," +
            m.y +
            "em)",
          filter: m.blur ? "blur(" + m.blur + "px)" : undefined,
          textAlign: align,
          fontSize: size,
          lineHeight:
            references.has(t.id) && t.mode === "stack"
              ? 0.97
              : t.id === "click-stack"
                ? 0.74
                : t.id === "postcard"
                  ? 0.74
                  : ["ember-stack", "blue-stack"].includes(t.id)
                    ? 0.91
                    : t.mode === "stack"
                      ? 1.06
                      : 1.23,
          background:
            t.background === "box" &&
            (!plane ||
              (plane === "behind") ===
                c.lines
                  .flat()
                  .some(
                    (w) =>
                      (w.styleOverride?.layer ?? w.mixStyle?.layer) ===
                      "behind",
                  ))
              ? t.colors.background
              : undefined,
          borderRadius: ".19em",
          padding: t.background === "box" ? ".17em .38em" : 0,
          ...panelInk(t.id),
          ...direction?.block,
        }}
      >
        {c.lines.map((line, idx) => (
          <div
            key={line[0].id}
            style={{
              display: "flex",
              flexWrap:
                direction || references.has(t.id) || depthTitle
                  ? "nowrap"
                  : "wrap",
              columnGap: direction ? ".21em" : ".24em",
              ...direction?.row?.(idx),
              alignItems: "baseline",
              justifyContent:
                align === "center"
                  ? "center"
                  : align === "left"
                    ? "flex-start"
                    : "flex-end",
            }}
            dir="auto"
          >
            {line.map((w, j) => (
              <Word
                key={w.id}
                directedInk={direction?.ink?.(w, j)}
                plane={plane}
                w={w}
                leadIn={
                  leadIn ? (line.at(-1) === w ? "accent" : "base") : undefined
                }
                t={t}
                focus={c.focus}
                cueStart={c.start}
                cueEnd={c.end}
                highlights={c.highlights}
                ms={ms}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
export type Mask = {
  url: string;
  /** Offline reviews can supply local object URLs for already decoded sheets. */
  sheets?: readonly string[];
  previewUrl?: string;
  width: number;
  height: number;
  count: number;
  headroom?: number[];
};
export type SceneProps = {
  /** Omit the media when compositing captions over a shared video plate. */
  src?: string;
  libraryUrl?: string;
  document: CaptionDocument;
  mask?: Mask;
  onDecoderResume?: (frame: number) => void;
};
function paperWindow({ cue, at }: StoryEvent, camera: number) {
  const time = (n: number) =>
    cue.startMs +
    (n * (cue.endMs - cue.startMs)) / storyDetails["Paste Up"].frames;
  return at < 114
    ? frameWindow(cue.startMs, time(106), camera)
    : frameWindow(time(114), time(206), camera);
}
function MaskPlane({
  occlude = false,
  protect = false,
  overlap,
  range,
  frame,
  invert = false,
  mask,
  children,
}: {
  mask: Mask;
  occlude?: boolean;
  protect?: boolean;
  overlap?: number;
  range?: { from: number; to: number };
  frame: number;
  invert?: boolean;
  children: React.ReactNode;
}) {
  const { width, height } = useVideoConfig();
  const scale = Math.max(width / mask.width, height / mask.height),
    w = scale * mask.width,
    h = scale * mask.height;
  const i = sheetOf(frame, mask.count);
  const start = protect && range ? Math.min(frame, range.from) : frame;
  const end = protect && range ? Math.max(frame, range.to) : frame;
  const first = sheetOf(start, mask.count),
    last = sheetOf(end, mask.count);
  const sheets = useRef(new Map<number, HTMLImageElement>());
  const matte = useRef<HTMLDivElement>(null);
  const sheetUrl = (n: number) => mask.sheets?.[n] ?? mask.url + n;
  const background = (n: number) =>
    'url("' +
    sheetUrl(n) +
    '")' +
    (invert ? ",linear-gradient(black,black)" : "");
  const position = (n: number) =>
    sheetPosition(n, width, height, w, h) + (invert ? ",center" : "");
  useLayoutEffect(() => {
    const el = matte.current;
    if (!protect || !el) return;
    const images = new Map(sheets.current);
    let restore: (() => void) | undefined;
    const measure = () => {
      if (
        [...images.values()].some((img) => !img.complete || !img.naturalWidth)
      ) {
        el.style.visibility = "hidden";
        return;
      }
      el.style.removeProperty("visibility");
      restore?.();
      restore = placeDepthText(
        el,
        images,
        frame,
        width,
        height,
        width / w,
        height / h,
        start,
        end,
        overlap,
        occlude,
      );
    };
    measure();
    for (const img of images.values()) img.addEventListener("load", measure);
    const observer = new ResizeObserver(measure);
    el.querySelectorAll(
      "[data-word],[data-overlay],[data-track-title]",
    ).forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      el.style.removeProperty("visibility");
      for (const img of images.values())
        img.removeEventListener("load", measure);
      restore?.();
    };
  }, [
    frame,
    start,
    end,
    protect,
    occlude,
    overlap,
    mask.url,
    mask.sheets,
    width,
    height,
    w,
    h,
    children,
  ]);
  return (
    <>
      {Array.from({ length: last - first + 1 }, (_, n) => first + n).map(
        (index) => (
          <Img
            key={sheetUrl(index)}
            ref={(img) => {
              if (img) sheets.current.set(index, img);
              else sheets.current.delete(index);
            }}
            crossOrigin="anonymous"
            src={sheetUrl(index)}
            pauseWhenLoading={false}
            style={{ position: "absolute", opacity: 0, width: 1, height: 1 }}
          />
        ),
      )}
      {!getRemotionEnvironment().isRendering && last + 1 < mask.count && (
        <img
          alt=""
          crossOrigin="anonymous"
          src={sheetUrl(last + 1)}
          style={{ display: "none" }}
        />
      )}
      <AbsoluteFill
        ref={matte}
        data-matte={i}
        data-mask-frame={frame}
        style={{
          maskImage: background(i),
          maskComposite: invert ? "exclude" : undefined,
          maskMode: "alpha",
          maskPosition: position(frame),
          maskSize: w * 6 + "px " + h * 5 + "px" + (invert ? ",100% 100%" : ""),
          maskRepeat: "no-repeat",
          pointerEvents: "none",
        }}
      >
        <FittedPlane.Provider value={protect}>{children}</FittedPlane.Provider>
      </AbsoluteFill>
    </>
  );
}
export function autoHeadroom(
  mask: Mask,
  frame: number,
  width: number,
  height: number,
) {
  const samples = mask.headroom;
  if (!samples?.length) return;
  const i = Math.min(Math.floor(frame / 6), samples.length - 1);
  const a = samples[i],
    b = samples[i + 1] ?? a;
  const top =
    (Math.abs(a - b) > 70 || b < 0 ? a : a + ((b - a) * (frame % 6)) / 6) /
    1000;
  const ratio = Math.max(1, (width * mask.height) / (height * mask.width));
  const y = 50 + (top - 0.5) * 100 * ratio;
  return a < 0 || y < 10 ? -1 : Math.min(48, Math.round(y + 1.2));
}
// Use one frame number for the text, the mask and the placement interval.
// The player timeline can lead decoded VFR video under load. A callback is
// emitted for each presented source frame, sometimes twice per mask sample.
function videoClock(
  last: number,
  locked: boolean,
  onDecoderResume?: (frame: number) => void,
) {
  const plate = previewPlate(locked);
  let frame: number | null = null;
  let previous: { now: number; pts: number } | undefined;
  const listeners = new Set<() => void>();
  function set(value: number | null) {
    if (frame === value) return;
    frame = value;
    for (const notify of listeners) notify();
  }
  return {
    buffers: plate.refs,
    commit: plate.commit,
    subscribe(notify: () => void) {
      listeners.add(notify);
      return () => {
        listeners.delete(notify);
      };
    },
    sample: () => frame,
    reset: () => {
      previous = undefined;
      plate.clear();
      set(null);
    },
    sync: (
      source: CanvasImageSource,
      now?: number,
      meta?: VideoFrameCallbackMetadata,
    ) => {
      if (
        source instanceof HTMLVideoElement &&
        meta &&
        !source.paused &&
        !source.seeking
      ) {
        set(
          plate.draw(source, meta.mediaTime, last) ?? frameAt(meta.mediaTime),
        );
        // A decoder can stall without a "waiting" event even on a fully
        // buffered clip. Only re-anchor after an actual presentation gap.
        if (now !== undefined) {
          const prior = previous;
          previous = { now, pts: meta.mediaTime };
          if (
            prior &&
            now - prior.now - 1000 * (meta.mediaTime - prior.pts) > 160
          )
            onDecoderResume?.(frameAt(source.currentTime));
        }
      }
    },
  };
}
export function Scene(props: SceneProps) {
  const timeline = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const track = requiresMask(props.document) ? props.mask?.url : undefined;
  const video =
    track && props.src && !getRemotionEnvironment().isRendering
      ? (props.mask?.previewUrl ?? props.src)
      : props.src;
  const locked = !!(
    track &&
    props.mask?.previewUrl &&
    video === props.mask.previewUrl
  );
  const clock = useMemo(
    () => videoClock(durationInFrames - 1, locked, props.onDecoderResume),
    [durationInFrames, video, track, locked, props.onDecoderResume],
  );
  const sample = useSyncExternalStore(
    clock.subscribe,
    clock.sample,
    clock.sample,
  );
  // Paused seeks, browsers without frame callbacks and worker exports use
  // the absolute composition frame. Range renders keep their source offset.
  // The last presented camera frame can round up past the final mask tile.
  const frame = Math.min(sample ?? timeline, durationInFrames - 1);
  useLayoutEffect(() => {
    if (sample !== null) clock.commit(frame);
  }, [clock, sample, frame]);
  return <SceneFrame {...props} src={video} clock={clock} frame={frame} />;
}
const SceneFrame = memo(function SceneFrame({
  src,
  libraryUrl,
  document,
  mask,
  clock,
  frame,
}: SceneProps & { clock: ReturnType<typeof videoClock>; frame: number }) {
  const { width, height, fps } = useVideoConfig();
  const groups = useMemo(
    () => cues(document.words, document.template),
    [document],
  );
  const fx = videoStyle(document.videoCues ?? [], (frame * 1000) / fps);
  const camera = sourceFrame(fx.moon, frame, fps);
  const source = useRef<HTMLDivElement>(null);
  const redraw = useRef<((image: CanvasImageSource) => void) | null>(null);
  const decoded = useMemo(
    () => (image: CanvasImageSource) => redraw.current?.(image),
    [],
  );
  const retimed = fx.moon.some((e) =>
    ["Freeze", "Slow Motion", "Stuck Frame"].includes(e.name),
  );
  const protectedDepth = !!(
    document.depth &&
    mask &&
    document.protectWords !== false
  );
  const titles = visibleTitles(document, (frame * 1000) / fps).filter(
    (o) =>
      !defaultTitle(o) ||
      (!references.has(document.template.id) &&
        !(protectedDepth && document.template.depthEffect.enabled)) ||
      document.showDepthTitles === true,
  );
  const autoAnchor = document.followHead !== false;
  const mixed = !!(
    document.depth &&
    mask &&
    document.mix?.behind &&
    document.separateHeadline !== false
  );

  const trackPhrase =
    protectedDepth &&
    !mixed &&
    document.template.mode !== "split" &&
    (titles.some(defaultTitle) ||
      ((document.mix?.behind || document.template.layout.position < 42) &&
        !!cueAt(groups, (frame * 1000) / fps)
          ?.lines.flat()
          .some(
            (v) => (v.styleOverride?.layer ?? v.mixStyle?.layer) === "behind",
          )));
  const currentCue = cueAt(groups, (frame * 1000) / fps);
  const featured = titles.find(defaultTitle);
  const rows =
    mixed && currentCue ? splitCue(currentCue, featured?.text) : undefined;
  const displayGroups =
    trackPhrase && featured && currentCue
      ? withoutRepeatedTitle(currentCue, featured.text)
      : groups;
  const startMs = featured?.startMs ?? currentCue?.start;
  const anchorFrame =
    startMs === undefined ? frame : Math.ceil((startMs * fps) / 1000);
  const range = frameWindow(
    Math.min(
      featured?.startMs ?? Infinity,
      currentCue?.start ?? Infinity,
      (frame * 1000) / fps,
    ),
    Math.max(featured?.endMs ?? 0, currentCue?.end ?? 0, (frame * 1000) / fps),
    frame,
  );
  const plane = (plane?: "behind" | "front") => (
    <>
      {plane === "behind" && document.backdrop && (
        <AbsoluteFill
          data-backdrop={document.backdrop}
          style={backdropStyle(
            document.backdrop,
            (frame % (fps * 8)) / (fps * 8),
          )}
        />
      )}
      {titles.map((o) => {
        const automatic = protectedDepth && defaultTitle(o);
        const placedTitle =
          protectedDepth &&
          !automatic &&
          plane === "behind" &&
          o.kind === "text" &&
          !o.graphic;
        if (plane && (o.styleOverride?.layer ?? "front") !== plane) return null;
        const ms = (frame * 1000) / fps;
        if (ms < o.startMs || ms >= o.endMs) return null;
        const key = sampleKey(o, ms);
        return (
          <div
            data-overlay={o.id}
            data-track-title={automatic || placedTitle || undefined}
            data-user-title={placedTitle || undefined}
            key={o.id}
            style={{
              position: "absolute",
              zIndex: o.styleOverride?.layer === "behind" ? 0 : 5,
              left: o.x + "%",
              top: automatic ? "var(--title-y,15%)" : o.y + "%",
              maxWidth: automatic ? "none" : "90%",
              whiteSpace: automatic ? "nowrap" : undefined,
              width: "max-content",
              textAlign: "center",
              overflowWrap: "anywhere",
              color: key?.color ?? o.color,
              fontSize: automatic
                ? (o.size * Math.min(width, height)) / 1080
                : o.size,
              fontWeight: o.styleOverride?.font?.family
                ? weight[o.styleOverride.font.family]
                : automatic
                  ? 400
                  : 800,
              fontFamily: o.styleOverride?.font?.family
                ? faces[o.styleOverride.font.family] + ",sans-serif"
                : automatic
                  ? "Anton,sans-serif"
                  : "Inter Variable,sans-serif",
              lineHeight: automatic ? 1.22 : 1.1,
              opacity: key?.opacity ?? 1,
              transform:
                "translate(-50%,-50%) " +
                (automatic
                  ? "scale(var(--title-scale,1)) translateY(" +
                    0.25 * Math.max(0, 1 - (ms - o.startMs) / 180) ** 3 +
                    "em) "
                  : "") +
                keyTransform(key),
              textShadow: automatic
                ? "0 .024em 0 #6b141e,0 .048em .075em #4a101c88"
                : "0 4px 12px #000b",
            }}
          >
            <Graphic o={o} ms={ms} />
          </div>
        );
      })}
      {rows && plane ? (
        <TextBlock
          plane={plane}
          depthTitle={plane === "behind"}
          ms={(frame * 1000) / fps}
          width={width}
          height={height}
          groups={plane === "behind" ? rows.rear : rows.front}
          template={{
            ...document.template,
            font: {
              ...document.template.font,
              size: plane === "behind" ? 169 : 80,
            },
            layout: {
              ...document.template.layout,
              position:
                plane === "behind"
                  ? document.template.layout.position
                  : (document.depthCaptionY ?? 62),
            },
          }}
        />
      ) : (
        <CaptionLayer
          plane={plane}
          trackPhrase={!!trackPhrase}
          protectWords={protectedDepth}
          placement={
            document.depth && mask && document.followHead !== false
              ? Math.max(
                  12,
                  autoHeadroom(
                    mask,
                    retimed ? camera : anchorFrame,
                    width,
                    height,
                  ) ?? document.template.layout.position,
                )
              : undefined
          }
          depthCaptionY={document.depthCaptionY}
          template={document.template}
          groups={displayGroups}
          ms={(frame * 1000) / fps}
          width={width}
          height={height}
        />
      )}
    </>
  );
  return (
    <AbsoluteFill
      style={{ background: fx.backing ?? (src ? "black" : "transparent") }}
    >
      <AbsoluteFill style={fx.frame}>
        {src && (
          <AbsoluteFill ref={source} style={{ filter: fx.filter }}>
            {retimed && (
              <Freeze frame={camera}>
                {getRemotionEnvironment().isRendering ? (
                  <OffthreadVideo
                    muted
                    onVideoFrame={decoded}
                    src={src}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <Html5Video
                    onSeeked={settleVideoSeek}
                    muted
                    src={src}
                    pauseWhenBuffering
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                )}
              </Freeze>
            )}
            <AbsoluteFill style={{ opacity: retimed ? 0 : 1 }}>
              {getRemotionEnvironment().isRendering ? (
                <OffthreadVideo
                  onVideoFrame={retimed ? undefined : decoded}
                  src={src}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <Html5Video
                  // Let the player tolerate decoder startup jitter. Captions
                  // and the cutout follow the actual video frame together.
                  onVideoFrame={
                    requiresMask(document) && mask ? clock.sync : undefined
                  }
                  onPause={clock.reset}
                  onSeeking={clock.reset}
                  onSeeked={settleVideoSeek}
                  src={src}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  pauseWhenBuffering
                />
              )}
              {!getRemotionEnvironment().isRendering &&
                mask &&
                requiresMask(document) &&
                clock.buffers.map((ref, i) => (
                  <canvas
                    ref={ref}
                    key={i}
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      pointerEvents: "none",
                    }}
                  />
                ))}
            </AbsoluteFill>
          </AbsoluteFill>
        )}
        {mask && document.mediaCues?.some((v) => v.file.startsWith("bg-")) && (
          <MaskPlane mask={mask} frame={camera}>
            <LibraryMedia
              items={document.mediaCues}
              url={libraryUrl}
              background
            />
          </MaskPlane>
        )}
        {fx.moon.length > 0 && (
          <MoonLayer
            events={fx.moon}
            source={source}
            redraw={redraw}
            frame={camera}
            mask={mask}
          />
        )}
        {fx.layers.map((style, i) => (
          <AbsoluteFill key={i} style={{ pointerEvents: "none", ...style }} />
        ))}
        {fx.flash > 0 && mask && (
          <MaskPlane mask={mask} frame={camera} invert>
            <AbsoluteFill style={{ background: "#fff", opacity: fx.flash }} />
          </MaskPlane>
        )}
        <LibraryMedia items={document.mediaCues} url={libraryUrl} />
        {fx.stories.map((event, i) => (
          <div
            key={i + event.name}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {event.name === "Paste Up" && mask && event.at < 214 && (
              <MaskPlane
                frame={camera}
                mask={mask}
                protect={document.protectWords !== false}
                range={
                  retimed
                    ? { from: camera, to: camera }
                    : paperWindow(event, camera)
                }
              >
                <PaperBackground event={event} />
              </MaskPlane>
            )}
            <StoryLayer event={event} src={src} />
          </div>
        ))}
        {document.depth && mask ? (
          <>
            <MaskPlane
              mask={mask}
              occlude={document.depthMode !== "clear"}
              overlap={
                autoAnchor
                  ? (document.depthOverlap ??
                    (document.depthMode !== "clear"
                      ? 46
                      : mixed
                        ? undefined
                        : tracks[document.template.id]?.overlap))
                  : -1
              }
              frame={camera}
              range={retimed ? { from: camera, to: camera } : range}
              protect={document.protectWords !== false}
            >
              {plane("behind")}
            </MaskPlane>
            {plane("front")}
          </>
        ) : (
          plane()
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
});
