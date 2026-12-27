import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { matchReference as match } from "../../../packages/templates/referenceLinks";
import type { CaptionDocument } from "../../../packages/templates";
import { chooseTemplate } from "../../../packages/composition/depth";
import {
  moonEffects,
  needsSubject,
  whitestairNames,
  type ReferenceItem,
} from "../../../packages/composition/library";
import type { VideoEffect } from "../../../packages/composition/videoEffects";
import { storySource, storyDetails } from "../../../packages/composition/story";
const labels = {
  fx: "Video FX",
  caption: "Captions",
  bg: "Backgrounds",
  motion: "Motion",
  tile: "Stills",
};
const normal = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
export function ReferenceShelf({
  doc,
  ids,
  change,
  startMs,
  endMs,
  hasMask,
  apply,
  playAt,
  all,
}: {
  doc: CaptionDocument;
  ids: number[];
  change: (v: CaptionDocument) => void;
  startMs: number;
  endMs: number;
  hasMask: boolean;
  apply: (v: VideoEffect) => void;
  playAt: (v: number) => void;
  all: boolean;
}) {
  const { data: files } = useQuery<ReferenceItem[]>({
    queryKey: ["studio-library"],
    queryFn: async () => {
      const response = await fetch("/studio-library/index.json");
      return response.ok &&
        response.headers.get("content-type")?.includes("application/json")
        ? response.json()
        : [];
    },
    staleTime: Infinity,
    retry: false,
  });
  const [kind, view] = useState<ReferenceItem["kind"]>("fx"),
    [brand, filter] = useState("All"),
    [term, search] = useState(""),
    [page, go] = useState(0),
    [playing, watch] = useState("");
  if (!files?.length) return null;
  const list = files.filter(
    (i) =>
      (i.source === "Moonshot" && i.kind === "caption" && storySource[i.label]
        ? kind === "fx"
        : i.kind === kind) &&
      (brand === "All" || brand === i.source) &&
      normal(i.label + " " + (match(i)?.name ?? "")).includes(normal(term)),
  );
  const brands = Array.from(
    new Set(files.filter((i) => i.kind === kind).map((i) => i.source)),
  );
  const ws = files.filter((i) => i.source === "Whitestair" && i.kind === "fx");
  const items = doc.mediaCues ?? [];
  function insert(item: ReferenceItem) {
    const { file, frames, label } = item;
    const cue = { file, frames, label, startMs, endMs, size: 56, y: 82 };
    const other = items.filter(
      (v) =>
        !(
          v.startMs === startMs &&
          v.endMs === endMs &&
          (file === v.file || (kind === "bg" && v.file.startsWith("bg-")))
        ),
    );
    change({ ...doc, mediaCues: [...other, cue] });
    playAt(startMs);
  }
  return (
    <section className="archiveFx">
      <h4>
        Reference library <span>{files.length} originals</span>
      </h4>
      <div className="refTools">
        <select
          aria-label="Reference category"
          value={kind}
          onChange={(e) => {
            view(e.target.value as typeof kind);
            filter("All");
            go(0);
            search("");
          }}
        >
          {Object.entries(labels).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
        <select
          aria-label="Reference site"
          value={brand}
          onChange={(e) => {
            filter(e.target.value);
            go(0);
          }}
        >
          {["All", ...brands].map((k) => (
            <option key={k} value={k}>
              {k === "All" ? "All sites" : k === "Captions" ? "Captions.ai" : k}
            </option>
          ))}
        </select>
        <input
          type="search"
          aria-label="Search references"
          value={term}
          placeholder={
            "Search " + list.length + " " + labels[kind].toLowerCase()
          }
          onChange={(e) => {
            search(e.target.value);
            go(0);
          }}
        />
      </div>
      <small>
        {kind === "motion"
          ? "Fixed clip · Sample wording is part of the video."
          : kind === "bg"
            ? "Replaces the background using your Depth mask."
            : kind === "tile"
              ? "Static artwork · No motion source in the capture."
              : "Play an original to compare it with the editable version."}
      </small>
      <div className="refGrid">
        {list.slice(page * 6, page * 6 + 6).map((item) => {
          const { label, file, source } = item,
            src = "/studio-library/" + file,
            video = file.endsWith(".mp4"),
            style = kind === "caption" ? match(item) : undefined;
          const story =
            source === "Moonshot" && item.kind === "caption"
              ? storySource[label]
              : undefined;
          const fx =
            story ??
            (kind === "fx"
              ? source === "Moonshot"
                ? moonEffects.find((n) => n === "Moonshot · " + label)
                : whitestairNames[ws.indexOf(item)]
              : undefined);
          const mask = kind === "bg" || !!(fx && needsSubject(fx));
          const disabled =
            (!hasMask && mask) ||
            (kind === "caption" && !style) ||
            (kind === "fx" && (!fx || (doc.videoCues?.length ?? 0) >= 100)) ||
            (!fx && !style && items.length >= 100);
          return (
            <div className="refSample" key={file}>
              {video ? (
                <video
                  aria-label={label + " original"}
                  controls
                  muted
                  playsInline
                  loop
                  preload="metadata"
                  src={src + "#t=0.35"}
                  onPlay={(e) => {
                    watch(file);
                    const el = e.currentTarget;
                    el.closest(".refGrid")
                      ?.querySelectorAll("video")
                      .forEach((v) => {
                        if (v !== el) v.pause();
                      });
                  }}
                  onPause={() => watch((v) => (v === file ? "" : v))}
                  data-playing={playing === file}
                />
              ) : (
                <img alt={label} src={src} />
              )}
              <small>
                {source === "Captions" ? "Captions.ai" : source} ·{" "}
                {video ? labels[kind] : "Still"}
              </small>
              <b>
                {(story ?? style?.name ?? label).replace(
                  /\b(Rgb|Tv|Vhs)\b/g,
                  (v) => v.toUpperCase(),
                )}
              </b>
              {story && <small>{storyDetails[story].note}</small>}
              <button
                disabled={disabled}
                aria-label={"Apply " + source + " " + label}
                onClick={() => {
                  if (fx) apply(fx);
                  else if (style) {
                    change(
                      all
                        ? chooseTemplate(doc, style, hasMask)
                        : {
                            ...doc,
                            words: doc.words.map((w, i) =>
                              ids.includes(i)
                                ? {
                                    ...w,
                                    mixStyle: undefined,
                                    styleOverride: {
                                      ...w.styleOverride,
                                      templateId: style.id,
                                      ...(style.depthEffect.enabled
                                        ? { layer: "behind" as const }
                                        : {}),
                                    },
                                  }
                                : w,
                            ),
                          },
                    );
                    playAt(startMs);
                  } else insert(item);
                }}
              >
                {!hasMask && mask
                  ? "Needs mask"
                  : kind === "caption" && !style
                    ? "Reference only"
                    : style
                      ? "Apply style"
                      : fx
                        ? "Apply effect"
                        : kind === "bg"
                          ? "Set backdrop"
                          : "Add layer"}
              </button>
            </div>
          );
        })}
      </div>
      <div className="refPager">
        <button disabled={!page} onClick={() => go(page - 1)}>
          Previous
        </button>
        <small>
          {list.length ? page * 6 + 1 : 0}–{Math.min(list.length, page * 6 + 6)}{" "}
          of {list.length}
        </small>
        <button
          disabled={(page + 1) * 6 >= list.length}
          onClick={() => go(page + 1)}
        >
          Next
        </button>
      </div>
    </section>
  );
}
