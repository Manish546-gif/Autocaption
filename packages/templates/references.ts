import { tracks } from "./placement";
import { depthProfiles } from "./depthProfiles";
import { weight } from "./fonts";
import { capitalNames } from "./captionStyles";
import { titleSettings } from "./motionTitles";
import { studies, type Study } from "./studies";
import type { Template } from "./index";

export const references = new Map<string, ReturnType<typeof describe>>();
function describe([
  source,
  name,
  category,
  body,
  display,
  ink,
  accent,
  format,
  entry,
  finish,
  words,
  size,
  duration,
  evidence,
]: Study) {
  const id = (source + "-" + name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
  return {
    id,
    source,
    name,
    category,
    body,
    display,
    ink: "#" + ink,
    accent: "#" + accent,
    format,
    entry,
    finish,
    words,
    size,
    duration,
    evidence,
  };
}
export const referenceTemplates: Template[] = studies.map((row) => {
  const r = describe(row);
  references.set(r.id, r);
  const single = r.format === "cut" || r.format === "count";
  const stack = r.format === "stack",
    duo = r.format === "duo",
    depth = r.format === "depth";
  const active = ["box", "follow", "pulse", "wipe"].includes(r.format);
  const profile = depthProfiles[r.id];
  const family = profile?.face ?? (single || depth ? r.display : r.body);
  const title =
    r.category === "Promo titles" ? titleSettings.get(r.name) : undefined;
  const uppercase =
    (r.category === "Caption styles" && capitalNames.has(r.name)) ||
    /^(Anton|Bebas Neue|Archivo Black|Black Han Sans|Bangers|Oswald|Luckiest Guy|Russo One|Press Start 2P)$/.test(
      family,
    ) ||
    [
      "Impact 2",
      "Popular",
      "Scatter",
      "Mint Punch",
      "Creator",
      "Headline 2",
    ].includes(r.name);
  const first = [
    "Hook",
    "Headline 2",
    "Smooth",
    "Creator 3",
    "Creator 2",
    "Focus",
  ].includes(r.name);
  return {
    id: r.id,
    version: 1,
    name: r.name,
    category: r.category,
    font: {
      family,
      weight: weight[family],
      size: r.size,
      uppercase: profile
        ? profile.casing === "upper"
        : (title?.uppercase ?? uppercase),
    },
    colors: {
      text: r.ink,
      highlight: profile?.color ?? r.accent,
      stroke: "#15141A",
      shadow: "#100E18",
      background: "#111017",
    },
    layout: {
      position:
        title?.y ??
        profile?.y ??
        tracks[r.id]?.y ??
        (depth
          ? 25
          : r.id === "reel-hook-strips"
            ? 14
            : r.name === "Discipline"
              ? 51
              : 69),
      wordsPerLine:
        r.id === "moonshot-deep-focus"
          ? 3
          : single || (stack && !tracks[r.id])
            ? 1
            : r.words,
      maxLines: stack ? 3 : duo ? 2 : 1,
      align: title?.left ? "left" : (tracks[r.id]?.align ?? "center"),
    },
    stroke: 0,
    shadow: "soft",
    background: "none",
    animation: {
      in: "cut",
      out: "cut",
      enterMs: r.duration,
      exitMs: 0,
      easing: "ease-out",
    },
    highlight: active ? "karaoke" : "emphasis",
    emphasisScale:
      title && ["label", "rule", "capsule"].includes(title.panel)
        ? 1
        : stack
          ? 1.95
          : duo
            ? 1.42
            : 1,
    grouping: single ? "word" : "phrase",
    maxDurationMs: 0,
    mode: depth
      ? "split"
      : active
        ? "follow"
        : stack || duo
          ? "stack"
          : r.format === "build"
            ? "build"
            : undefined,
    treatment: {
      look: "none",
      focus: first ? 0 : stack || duo ? 1 : 0,
      entry: r.entry,
    },
    depthEffect: depth
      ? { enabled: true, behindWords: "auto" }
      : { enabled: false },
  };
});
