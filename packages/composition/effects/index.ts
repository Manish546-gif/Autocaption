import type { CSSProperties } from "react";
import type { Resolved } from "../resolve";
export type Modifier = {
  x?: number;
  y?: number;
  rotate?: number;
  skew?: number;
  flip?: number;
  scale?: number;
  opacity?: number;
  shadow?: string;
  blur?: number;
  reveal?: number;
};
export type Effect = (p: number, t: number, color: string) => Modifier;
export type Look = (s: Resolved, p: number, color: string) => CSSProperties;
import { entriespop } from "./entries-pop";
import { entriesbounce } from "./entries-bounce";
import { entriesslideup } from "./entries-slide-up";
import { entriesslideside } from "./entries-slide-side";
import { entriesscalein } from "./entries-scale-in";
import { entriesblurin } from "./entries-blur-in";
import { entriesglitch } from "./entries-glitch";
import { entriestypewriter } from "./entries-typewriter";
import { entriesflip } from "./entries-flip";
import { entriesdropin } from "./entries-drop-in";
import { entrieszoomburst } from "./entries-zoom-burst";
import { entriesfade } from "./entries-fade";
const empty: Effect = () => ({});
const emptyLook: Look = () => ({});
import { spring } from "./entries-spring";
import { slam } from "./entries-slam";
import { turn } from "./entries-turn";
import { kinetic } from "./kinetic";
export const entries = {
  ...kinetic,
  none: empty,
  "horizontal-spring": spring,
  slam,
  "rotate-30": turn,
  pop: entriespop,
  bounce: entriesbounce,
  "slide-up": entriesslideup,
  "slide-side": entriesslideside,
  "scale-in": entriesscalein,
  "blur-in": entriesblurin,
  glitch: entriesglitch,
  typewriter: entriestypewriter,
  flip: entriesflip,
  "drop-in": entriesdropin,
  "zoom-burst": entrieszoomburst,
  fade: entriesfade,
};
import { exitsfade } from "./exits-fade";
import { exitsshrink } from "./exits-shrink";
import { exitsslideout } from "./exits-slide-out";
import { exitsblurout } from "./exits-blur-out";
export const exits = {
  none: empty,
  fade: exitsfade,
  shrink: exitsshrink,
  "slide-out": exitsslideout,
  "blur-out": exitsblurout,
};
import { loopspulse } from "./loops-pulse";
import { loopswiggle } from "./loops-wiggle";
import { loopsglow } from "./loops-glow";
import { loopsshake } from "./loops-shake";
import { loopsfloat } from "./loops-float";
export const loops = {
  none: empty,
  pulse: loopspulse,
  wiggle: loopswiggle,
  glow: loopsglow,
  shake: loopsshake,
  float: loopsfloat,
};
import { looksoutline } from "./looks-outline";
import { looksneon } from "./looks-neon";
import { looksgradient } from "./looks-gradient";
import { looksextruded } from "./looks-extruded";
import { lookshandwritten } from "./looks-handwritten";
import { lookshighlighter } from "./looks-highlighter";
import { looksunderline } from "./looks-underline";
import { lookssticker } from "./looks-sticker";
export const looks = {
  none: emptyLook,
  outline: looksoutline,
  neon: looksneon,
  gradient: looksgradient,
  extruded: looksextruded,
  handwritten: lookshandwritten,
  highlighter: lookshighlighter,
  underline: looksunderline,
  sticker: lookssticker,
};
