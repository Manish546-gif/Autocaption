/**
 * WhiteStair reference source extracted from:
 * https://whitestair.com/static/js/main.9b3c493f.js
 * Webpack module: 9050
 * Generated: 2026-12-15T11:53:35.632Z
 *
 * This is de-minified reference code. Production names remain minified because the
 * deployed site does not publish source maps. Review licensing before redistribution.
 * Contains transition definitions, transition timings, caption helpers, and the complete
 * public-preview Caption Transition Animations CSS payload.
 */

const webpackModule = {
9050(e, t, n) {
  n.d(t, {
    $8: () => T,
    $b: () => j,
    A5: () => F,
    DZ: () => d,
    F4: () => A,
    Lr: () => f,
    Nv: () => O,
    Pq: () => p,
    Q9: () => m,
    SE: () => D,
    W7: () => z,
    Xe: () => h,
    Ys: () => H,
    eA: () => U,
    p$: () => C,
    pJ: () => N,
    tX: () => y,
    vW: () => x,
    yL: () => L,
    yi: () => W
  });
  var u = n(5544),
    r = n(7051),
    i = n(9892),
    o = n(5578),
    a = n(4052);
  const s = {
      type: "word",
      delayBase: .1
    },
    l = e => (0, r.A)((0, r.A)({}, s), e),
    c = [l({
      id: "default",
      name: "Default",
      cssClass: "",
      delayBase: 0
    }), l({
      id: "none",
      name: "None",
      cssClass: "",
      delayBase: 0,
      noAnimation: !0
    }), l({
      id: "pop-in",
      name: "Pop In",
      cssClass: "anim-pop",
      delayBase: .1
    }), l({
      id: "spring",
      name: "Hormozi Spring",
      cssClass: "anim-spring",
      delayBase: .15,
      isDynamic: !0
    }), l({
      id: "slam",
      name: "Slam",
      cssClass: "anim-slam",
      delayBase: .1
    }), l({
      id: "appear-zoom",
      name: "Appear + Zoom",
      cssClass: "anim-appear-zoom",
      delayBase: .12,
      realTimings: !0,
      lineByLine: !0,
      zoomAfterAll: !0
    }), l({
      id: "slide-up",
      name: "Slide Up Fade",
      cssClass: "anim-slide-up",
      delayBase: .1
    }), l({
      id: "slide-down-fade",
      name: "Slide Down Fade",
      cssClass: "anim-slide-down-fade",
      delayBase: .1
    }), l({
      id: "slide-left",
      name: "Slide From Left",
      cssClass: "anim-slide-left",
      delayBase: .1
    }), l({
      id: "slide-right",
      name: "Slide From Right",
      cssClass: "anim-slide-right",
      delayBase: .1
    }), l({
      id: "bounce-drop",
      name: "Bounce Drop",
      cssClass: "anim-bounce-drop",
      delayBase: .12
    }), l({
      id: "rotate-3d",
      name: "Rotate 3D",
      cssClass: "anim-rotate-3d",
      delayBase: .1
    }), l({
      id: "blur-reveal",
      name: "Blur Reveal",
      cssClass: "anim-blur",
      delayBase: .1
    }), l({
      id: "flicker",
      name: "Flicker",
      cssClass: "anim-flicker",
      delayBase: .15
    }), l({
      id: "typewriter",
      name: "Typewriter",
      type: "char",
      cssClass: "anim-typewriter",
      delayBase: .03
    }), l({
      id: "char-snap",
      name: "Character Snap",
      type: "char",
      cssClass: "anim-char-snap",
      delayBase: .04
    }), l({
      id: "drawn-path",
      name: "Draw Path",
      type: "word",
      cssClass: "",
      delayBase: 0,
      drawnPath: !0
    }), l({
      id: "curve-arc",
      name: "Simple Arc",
      type: "word",
      cssClass: "",
      delayBase: 0,
      curvePath: "arc"
    }), l({
      id: "curve-wave",
      name: "Smooth Wave",
      type: "word",
      cssClass: "",
      delayBase: 0,
      curvePath: "wave"
    }), l({
      id: "notif-slide-down",
      name: "Slide Down",
      cssClass: "anim-notif-slide-down",
      delayBase: 0,
      notifOnly: !0
    }), l({
      id: "notif-pop",
      name: "Pop",
      cssClass: "anim-notif-pop",
      delayBase: 0,
      notifOnly: !0
    }), l({
      id: "notif-slide-left",
      name: "Slide From Left",
      cssClass: "anim-notif-slide-left",
      delayBase: 0,
      notifOnly: !0
    })],
    D = .5,
    d = ["notif-slide-down", "notif-pop", "notif-slide-left"],
    h = c,
    F = e => c.find(t => t.id === e) || c[0],
    p = (c[0], e => {
      var t;
      return !0 === (null === (t = F(e)) || void 0 === t ? void 0 : t.drawnPath);
    }),
    f = e => {
      var t;
      return (null === (t = F(e)) || void 0 === t ? void 0 : t.curvePath) || null;
    },
    m = e => {
      const t = F(e);
      return !!t && (!0 === t.drawnPath || !!t.curvePath);
    };
  let g = null;
  const C = e => {
      const t = String(e);
      try {
        if ("undefined" !== typeof Intl && "function" === typeof Intl.Segmenter) return g || (g = new Intl.Segmenter(void 0, {
          granularity: "grapheme"
        })), Array.from(g.segment(t), e => e.segment);
      } catch (n) {}
      return Array.from(t);
    },
    E = {
      "anim-pop": .4,
      "anim-appear-zoom": .3,
      "anim-slam": .25,
      "anim-spring": .4,
      "anim-slide-up": .4,
      "anim-slide-down-fade": .4,
      "anim-slide-left": .4,
      "anim-slide-right": .4,
      "anim-bounce-drop": .6,
      "anim-rotate-3d": .5,
      "anim-blur": .5,
      "anim-flicker": .7,
      "anim-typewriter": .05,
      "anim-char-snap": .3,
      "anim-notif-slide-down": .7,
      "anim-notif-pop": .45,
      "anim-notif-slide-left": .5
    },
    A = e => {
      const t = F(e);
      return E[null === t || void 0 === t ? void 0 : t.cssClass] || 0;
    },
    y = function (e) {
      let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const n = F(e),
        u = E[null === n || void 0 === n ? void 0 : n.cssClass] || 0;
      if (u <= 0) return 0;
      const r = Math.max(0, (t || 1) - 1) * ((null === n || void 0 === n ? void 0 : n.delayBase) || 0);
      return Math.min(2, u + r);
    },
    b = {
      boxed: .26,
      popupChat: .65,
      perfect: .55,
      notificationBanner: .75,
      hind: .2,
      smooth: .85,
      solo: .25,
      gamer: .52,
      typographyTemplate: .3,
      girly: .35,
      scatter: .6,
      spotlight: .45,
      slidingHighlight: 1.05,
      sticker: .42,
      ransom: .95,
      ransomAnimate: 1,
      master: .75,
      discipline: .22,
      kinetic: .7,
      impactGlow: .35,
      slam: .25,
      punch: .5,
      redWipe: .5,
      crazy2: .9,
      estateTri: i.aU,
      estateFlash: i.Xn,
      dynEstate: a.ev,
      dynSimple: o.oL,
      dynPoster: .45,
      editor: .65
    },
    x = e => e ? e.discipline ? b.discipline : e.kinetic ? b.kinetic : e.impactGlow ? b.impactGlow : e.slam ? b.slam : e.punch ? b.punch : e.redWipe ? b.redWipe : e.boxed ? b.boxed : e.popupChat ? b.popupChat : e.perfect ? b.perfect : e.notificationBanner ? b.notificationBanner : e.hind ? b.hind : e.smooth ? b.smooth : e.cook || e.creator || e.creator2 || e.creator3 || e.podcast ? 0 : e.gamer ? b.gamer : e.typographyDynamic ? b.typographyTemplate : e.crazy2 ? b.crazy2 : e.estateFlash ? b.estateFlash : e.estateTri ? b.estateTri : e.dynSimple ? b.dynSimple : e.dynPoster ? b.dynPoster : e.dynEstate ? b.dynEstate : e.editor ? b.editor : e.solo ? b.solo : e.girly ? b.girly : e.scatter ? b.scatter : e.spotlight ? b.spotlight : e.slidingHighlight ? b.slidingHighlight : e.sticker ? b.sticker : e.ransomAnimate ? b.ransomAnimate : e.ransom ? b.ransom : e.master ? b.master : 0 : 0,
    B = {
      duration: .35,
      easing: "cubic-bezier(0.55, 0, 0.75, 0.2)"
    },
    v = e => (0, r.A)((0, r.A)({}, B), e),
    w = (() => {
      let e = 7;
      const t = () => (e = 16807 * e % 2147483647, (e - 1) / 2147483646),
        n = [];
      for (let u = 0; u < 30; u += 1) n.push([21 + 58 * t(), 30 + 40 * t(), .75 * t(), .7 + .8 * t()]);
      return n;
    })().map(e => {
      let t = (0, u.A)(e, 4),
        n = t[0],
        r = t[1],
        i = t[2],
        o = t[3];
      const a = "max(0.001em, calc((var(--burn) * 2.2 - ".concat((1.8 * i).toFixed(3), ") * 1em))");
      return "radial-gradient(calc(".concat(a, " * ").concat(o.toFixed(2), ") ").concat(a, " at ").concat(n.toFixed(1), "% ").concat(r.toFixed(1), "%, transparent 55%, #000 100%)");
    }).join(", "),
    S = {
      maskImage: w,
      maskComposite: "intersect",
      maskSize: "160% 220%",
      maskPosition: "50% 50%",
      maskRepeat: "no-repeat",
      maskClip: "no-clip"
    },
    k = function () {
      let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "#FFD21A",
        t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "#FF7A00";
      return ["radial-gradient(0.34em 0.26em at 30% 70%, rgba(255,72,0,0.9), rgba(255,72,0,0) 100%)", "radial-gradient(0.26em 0.36em at 70% 40%, rgba(255,110,0,0.75), rgba(255,110,0,0) 100%)", "linear-gradient(180deg, ".concat(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "#FFF6B0", " 0%, ").concat(e, " 45%, #FFB000 80%, ").concat(t, " 100%)")].join(", ");
    },
    _ = e => {
      const t = (Number(e) || 0) % 1.6 / 1.6;
      return "0 ".concat((-2.2 * t).toFixed(4), "em, ").concat((.9 * t).toFixed(4), "em ").concat((-1.4 * t).toFixed(4), "em, 0 0");
    },
    T = function () {
      let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (0, r.A)({
        paddingInline: ".12em",
        marginInline: "-.12em",
        paddingTop: ".25em",
        paddingBottom: ".25em",
        marginTop: "-.25em",
        marginBottom: "-.25em",
        backgroundImage: t ? k(t.top, t.mid, t.bottom) : k(),
        backgroundSize: "1.3em 1.1em, 0.9em 1.4em, 100% 100%",
        backgroundRepeat: "repeat, repeat, no-repeat",
        WebkitBackgroundClip: "text, text, text",
        backgroundClip: "text, text, text",
        WebkitTextFillColor: "transparent",
        color: "transparent"
      }, null === e ? null : {
        animation: "none",
        backgroundPosition: _(e)
      });
    },
    I = (e, t, n) => {
      const u = /^#?([0-9a-f]{6})$/i.exec(String(e || "").trim());
      if (!u) return null;
      const r = parseInt(u[1], 16);
      return [r >> 16 & 255, r >> 8 & 255, 255 & r].map((e, u) => Math.round(e + (t[u] - e) * n));
    },
    P = e => "#".concat(e.map(e => e.toString(16).padStart(2, "0")).join("")),
    N = (e, t) => {
      if (!e || t && String(e).toLowerCase() === String(t).toLowerCase()) return null;
      const n = I(e, [255, 255, 255], .6),
        u = I(e, [0, 0, 0], .35);
      return n && u ? {
        top: P(n),
        mid: e,
        bottom: P(u),
        glow: u.join(", ")
      } : null;
    },
    z = function () {
      let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "255, 120, 0";
      return "drop-shadow(0 0 0.04em rgba(255, 200, 60, 0.9)) drop-shadow(0 0 0.14em rgba(".concat(e, ", 0.85)) drop-shadow(0 0 0.4em rgba(").concat(e, ", 0.55))");
    },
    M = [v({
      id: "none",
      name: "None",
      keyframes: null,
      duration: 0
    }), v({
      id: "pop-out",
      name: "Pop Out",
      keyframes: [{
        offset: .35,
        scale: "1.12"
      }, {
        offset: 1,
        scale: "0.3",
        opacity: 0
      }]
    }), v({
      id: "spring-out",
      name: "Hormozi Spring Out",
      duration: .4,
      easing: "cubic-bezier(0.6, -0.28, 0.735, 0.045)",
      keyframes: [{
        offset: .4,
        scale: "1.2"
      }, {
        offset: 1,
        scale: "0.5",
        opacity: 0
      }]
    }), v({
      id: "slam-out",
      name: "Slam Out",
      duration: .25,
      easing: "ease-in",
      keyframes: [{
        offset: 1,
        scale: "2.5",
        filter: "blur(0.15em)",
        opacity: 0
      }]
    }), v({
      id: "slide-up-out",
      name: "Slide Up Fade Out",
      keyframes: [{
        offset: 1,
        translate: "0 -0.6em",
        opacity: 0
      }]
    }), v({
      id: "slide-down-out",
      name: "Slide Down Fade Out",
      keyframes: [{
        offset: 1,
        translate: "0 0.6em",
        opacity: 0
      }]
    }), v({
      id: "slide-left-out",
      name: "Slide To Left",
      keyframes: [{
        offset: 1,
        translate: "-1.2em 0",
        opacity: 0
      }]
    }), v({
      id: "slide-right-out",
      name: "Slide To Right",
      keyframes: [{
        offset: 1,
        translate: "1.2em 0",
        opacity: 0
      }]
    }), v({
      id: "bounce-out",
      name: "Bounce Out",
      duration: .5,
      easing: "ease-in",
      keyframes: [{
        offset: .3,
        translate: "0 -0.4em"
      }, {
        offset: 1,
        translate: "0 1.5em",
        opacity: 0
      }]
    }), v({
      id: "rotate-3d-out",
      name: "Rotate 3D Out",
      duration: .45,
      easing: "ease-in",
      keyframes: [{
        offset: 1,
        rotate: "x 90deg",
        opacity: 0
      }]
    }), v({
      id: "blur-out",
      name: "Blur Out",
      duration: .4,
      easing: "ease-in",
      keyframes: [{
        offset: 1,
        filter: "blur(0.2em)",
        opacity: 0
      }]
    }), v({
      id: "flicker-out",
      name: "Flicker Out",
      duration: .4,
      easing: "linear",
      keyframes: [{
        offset: .2,
        opacity: .2
      }, {
        offset: .4,
        opacity: 1
      }, {
        offset: .6,
        opacity: .1
      }, {
        offset: .8,
        opacity: .8
      }, {
        offset: 1,
        opacity: 0
      }]
    }), v({
      id: "typewriter-out",
      name: "Typewriter Out",
      duration: .4,
      easing: "steps(10, end)",
      keyframes: [{
        offset: 0,
        clipPath: "inset(-50% -10% -50% -50%)"
      }, {
        offset: 1,
        clipPath: "inset(-50% 100% -50% -50%)"
      }]
    }), v({
      id: "char-snap-out",
      name: "Snap Out",
      duration: .25,
      keyframes: [{
        offset: 1,
        translate: "0 0.3em",
        scale: "1 0.2",
        opacity: 0
      }]
    }), v({
      id: "fade-out",
      name: "Fade Out",
      duration: .3,
      easing: "ease-in",
      keyframes: [{
        offset: 1,
        opacity: 0
      }]
    }), v({
      id: "shrink-out",
      name: "Shrink Out",
      duration: .3,
      keyframes: [{
        offset: 1,
        scale: "0",
        opacity: 0
      }]
    }), v({
      id: "drop-out",
      name: "Drop Out",
      duration: .4,
      keyframes: [{
        offset: .25,
        translate: "0 -0.15em"
      }, {
        offset: 1,
        translate: "0 1.2em",
        rotate: "8deg",
        opacity: 0
      }]
    }), v({
      id: "spin-out",
      name: "Spin Out",
      duration: .4,
      keyframes: [{
        offset: 1,
        rotate: "-25deg",
        scale: "0",
        opacity: 0
      }]
    }), v({
      id: "burn-out",
      name: "Burn Out",
      duration: .5,
      easing: "linear",
      keyframes: [(0, r.A)({
        offset: 0,
        "--burn": 0
      }, S), {
        offset: .2,
        filter: "brightness(1.35) saturate(1.2)"
      }, {
        offset: .75,
        opacity: 1
      }, (0, r.A)((0, r.A)({
        offset: 1,
        "--burn": 1
      }, S), {}, {
        filter: "brightness(0.9) saturate(1.3)",
        opacity: 0
      })]
    })],
    j = M,
    R = e => M.find(t => t.id === e) || M[0],
    L = e => !(!e || !R(e).keyframes),
    U = function (e, t) {
      let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const u = R(e),
        r = Number(t) || 0;
      if (!u.keyframes || r <= 0) return null;
      const i = Math.min(u.duration, Math.max(.12, .4 * r)),
        o = r - Math.max(0, Number(n) || 0) - .15,
        a = Math.min(r, Math.max(Math.min(i, .15), Math.min(i, o)));
      return {
        delay: Math.max(0, r - a),
        duration: a,
        keyframes: u.keyframes,
        easing: u.easing
      };
    },
    O = e => {
      const t = Number(null === e || void 0 === e ? void 0 : e.start);
      if (!Number.isFinite(t) || !Array.isArray(null === e || void 0 === e ? void 0 : e.words)) return 0;
      let n = 0;
      for (const u of e.words) {
        const e = Number(null === u || void 0 === u ? void 0 : u.start);
        Number.isFinite(e) && (n = Math.max(n, e - t));
      }
      return n;
    },
    W = (e, t) => {
      const n = (Number(null === t || void 0 === t ? void 0 : t.end) || 0) - (Number(null === t || void 0 === t ? void 0 : t.start) || 0),
        u = O(t);
      return e.reduce((e, t) => {
        var r;
        return Math.max(e, (null === (r = U(t, n, u)) || void 0 === r ? void 0 : r.duration) || 0);
      }, 0);
    },
    H = "\n/* === Caption Transition Animations === */\n\n/* Appear + Zoom \u2014 words pop in quickly; the wrapper (.appear-zoom-wrap, delayed to the last\n   word's start) then pushes both lines in together. */\n/* Each word ZOOMS in at its spoken time (small \u2192 full size, smooth ease-out, no bounce). */\n@keyframes captionAppearIn {\n  0% { opacity: 0; transform: scale(0.5); }\n  100% { opacity: 1; transform: scale(1); }\n}\n/* Line-by-line: the LINE wrapper (.az-line) zooms in; its words just sit inside it. */\n.az-line {\n  display: inline-block;\n  opacity: 0;\n  transform-origin: 50% 60%;\n  /* Fade in fast, but keep GROWING until --az-dur \u2014 every line's grow ends at the SAME moment\n     the whole-chunk zoom ends, so all motion stops together. One delay drives both animations. */\n  animation: azLineFade 0.25s ease-out forwards, azLineGrow var(--az-dur, 0.8s) cubic-bezier(0.25, 0.6, 0.4, 1) forwards;\n}\n@keyframes azLineFade { 0% { opacity: 0; } 100% { opacity: 1; } }\n@keyframes azLineGrow { 0% { transform: scale(0.7); } 100% { transform: scale(1); } }\n.anim-appear-zoom.az-lines .word-span {\n  opacity: 1;\n  animation: none;\n  display: inline-block;\n  white-space: pre;\n}\n.anim-appear-zoom:not(.az-lines) .word-span {\n  opacity: 0;\n  display: inline-block;\n  white-space: pre;\n  transform-origin: 50% 60%;\n  animation: captionAppearIn calc(0.3s * var(--entrance-scale, 1)) cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n/* Words appear at 0.86 size (fill-mode both holds it during the delay), then the whole block\n   punches in to full size with a small overshoot \u2014 zooming IN to rest, so nothing grows past\n   the frame and gets clipped. */\n@keyframes captionZoomBoth {\n  0%   { transform: scale(0.94); }\n  100% { transform: scale(1); }\n}\n/* Headline: a much stronger zoom that keeps growing at a steady pace for the whole chunk, so it\n   stays visible while the second line's words are still coming in. */\n@keyframes captionZoomHeadline {\n  0%   { transform: scale(0.78); }\n  100% { transform: scale(1.04); }\n}\n.appear-zoom-wrap.az-headline-zoom {\n  animation-name: captionZoomHeadline;\n  animation-timing-function: linear;\n}\n/* Headline 2 (fire): a gentler push-in than Headline's, same steady pace for the whole chunk. */\n@keyframes captionZoomHeadline2 {\n  0%   { transform: scale(0.9); }\n  100% { transform: scale(1.03); }\n}\n.appear-zoom-wrap.az-headline2-zoom {\n  animation-name: captionZoomHeadline2;\n  animation-timing-function: linear;\n}\n/* Headline 2: each word IGNITES at its spoken time \u2014 it shows up as a dim ember, slightly small,\n   then flares to full brightness while it grows to size. */\n@keyframes h2WordIgnite {\n  0%   { opacity: 0; transform: scale(0.82); filter: brightness(0.3); }\n  30%  { opacity: 0.55; filter: brightness(0.45); }\n  100% { opacity: 1; transform: scale(1); filter: brightness(1); }\n}\n.anim-appear-zoom.h2-fire:not(.az-lines) .word-span {\n  animation-name: h2WordIgnite;\n  animation-duration: calc(0.45s * var(--entrance-scale, 1));\n  animation-timing-function: cubic-bezier(0.25, 0.6, 0.35, 1);\n}\n/* Headline 2: orange flame flecks drift up through the letters. Two fleck layers at different\n   tile sizes and speeds; each moves by whole tiles per loop so the loop is seamless. The DOWNLOAD\n   writes the same background-position inline per frame (h2FirePosition) instead of running this. */\n@keyframes h2FireDrift {\n  0%   { background-position: 0 0, 0 0, 0 0; }\n  100% { background-position: 0 -2.2em, 0.9em -1.4em, 0 0; }\n}\n.h2-fire-fill {\n  animation: h2FireDrift ".concat(1.6, "s linear infinite;\n}\n/* The burn-out exit's progress (0 \u2192 1), animated by WAAPI; registered so it interpolates. */\n@property --burn {\n  syntax: '<number>';\n  inherits: true;\n  initial-value: 0;\n}\n.appear-zoom-wrap {\n  display: inline-block;\n  transform-origin: 50% 50%;\n  will-change: transform;\n  animation: captionZoomBoth 0.8s cubic-bezier(0.25, 0.6, 0.4, 1) both;\n}\n\n/* 1. Pop In */\n@keyframes captionPopIn {\n  0% { transform: scale(0); opacity: 0; }\n  70% { transform: scale(1.1); opacity: 1; }\n  100% { transform: scale(1); opacity: 1; }\n}\n.anim-pop .word-span {\n  opacity: 0;\n  animation: captionPopIn calc(0.4s * var(--entrance-scale, 1)) cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;\n}\n\n/* Slam \u2014 arrives at 2.5x, blurred, and collapses onto its resting size. The lengths are in em\n   so they scale with the caption rather than being pinned to one font size.\n\n   IT ANIMATES THE FILTER PROPERTY, AND FILTER IS ONE PROPERTY, so a plain blur(0) end state\n   would wipe out the glow a template paints with its own filter \u2014 permanently, since the\n   entrance runs forwards. That is what left Impact, Crazy, Spark and Kinetic glow-less the\n   moment their Transition was set to Slam. Those renderers now publish their glow in the\n   --word-glow custom property on the word (withGlowVar in MainPage) and the keyframe composes\n   with it: blurred AND glowing on the way in, glowing once it lands. A word that sets no\n   --word-glow falls back to a plain blur, so every other template is unchanged. */\n@keyframes captionSlamIn {\n  0%   { opacity: 0; transform: scale(2.5) translateY(-0.57em); filter: blur(0.14em) var(--word-glow, ); }\n  100% { opacity: 1; transform: scale(1) translateY(0); filter: var(--word-glow, blur(0)); }\n}\n.anim-slam .word-span {\n  opacity: 0;\n  animation: captionSlamIn calc(0.25s * var(--entrance-scale, 1)) ease-in forwards;\n}\n\n/* 2. Slide Up Fade */\n@keyframes captionSlideUpFade {\n  0% { transform: translateY(30px); opacity: 0; }\n  100% { transform: translateY(0); opacity: 1; }\n}\n.anim-slide-up .word-span {\n  opacity: 0;\n  animation: captionSlideUpFade calc(0.4s * var(--entrance-scale, 1)) ease-out forwards;\n}\n\n/* Slide Down Fade \u2014 the reverse of Slide Up Fade: enters from ABOVE and settles\n   downward while fading in (top \u2192 bottom). */\n@keyframes captionSlideDownFade {\n  0% { transform: translateY(-30px); opacity: 0; }\n  100% { transform: translateY(0); opacity: 1; }\n}\n.anim-slide-down-fade .word-span {\n  opacity: 0;\n  animation: captionSlideDownFade calc(0.4s * var(--entrance-scale, 1)) ease-out forwards;\n}\n\n/* Hind intrinsic entrance \u2014 slide-up + fade + de-blur (mirrors the reference\n   @keyframes show).  Applied PER WORD: each word stays hidden (opacity:0) until its\n   own spoken time, then slides up + fades in.  The inline animation-delay is set to\n   the word's (start - blockStart) offset; during export the capture-freeze rule\n   overrides it with --cap-delay so each frame seeks to the right point. */\n/* No animated filter: blur(). An animating blur can never be composited \u2014 WebKit re-runs the\n   gaussian pass on every frame on the main thread \u2014 and on a 4K project that is what made Hind's\n   per-word reveal stutter in Safari (Chrome absorbed the cost). Same call, and the same reason, as\n   .anim-gamer-door, which dropped the reference's blur for exactly this. The slide-up + fade is\n   what reads as the reveal; over 0.2s the de-blur was barely visible anyway. */\n@keyframes hindShow {\n  from { opacity: 0; transform: translateY(20px); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n.hind-word {\n  opacity: 0;\n  animation: hindShow calc(0.2s * var(--entrance-scale, 1)) ease forwards;\n}\n\n/* Smooth \u2014 3-line kinetic caption. Each line runs its OWN entrance:\n   line 1 (prefix) slides in from the LEFT, the MAIN word pops UP from the bottom,\n   line 3 (suffix) slides in from the RIGHT. Delays stagger them (0 / 0.2s / 0.4s).\n   During export the capture-freeze rule seeks each via --cap-delay so the download\n   animates identically. Keep durations in sync with THEME_ENTRANCE_SEC.smooth. */\n@keyframes smoothSlideLeft {\n  0%   { opacity: 0; transform: translateX(-30px); }\n  100% { opacity: 1; transform: translateX(0); }\n}\n@keyframes smoothSlideRight {\n  0%   { opacity: 0; transform: translateX(30px); }\n  100% { opacity: 1; transform: translateX(0); }\n}\n@keyframes smoothPopUp {\n  0%   { opacity: 0; transform: translateY(26px) scale(0.8); }\n  70%  { opacity: 1; transform: translateY(0) scale(1.08); }\n  100% { opacity: 1; transform: translateY(0) scale(1); }\n}\n/* Hook (Smooth variant) \u2014 every line rises a short way into place as it is spoken. */\n@keyframes hookSlideUp {\n  0%   { opacity: 0; transform: translateY(0.45em); }\n  100% { opacity: 1; transform: translateY(0); }\n}\n.hook-line {\n  opacity: 0;\n  animation: hookSlideUp calc(0.3s * var(--entrance-scale, 1)) ease-out forwards;\n}\n/* Hook highlight box \u2014 wipes in left \u2192 right behind its words (Red Wipe's motion). */\n@keyframes hookWipe {\n  0%   { transform: scaleX(0); }\n  100% { transform: scaleX(1); }\n}\n.hook-wipe {\n  transform: scaleX(0);\n  transform-origin: 0 50%;\n  animation: hookWipe calc(0.35s * var(--entrance-scale, 1)) cubic-bezier(0.65, 0, 0.35, 1) forwards;\n}\n.smooth-line-1 {\n  opacity: 0;\n  animation: smoothSlideLeft calc(0.4s * var(--entrance-scale, 1)) cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;\n}\n.smooth-line-2 {\n  opacity: 0;\n  animation: smoothPopUp calc(0.5s * var(--entrance-scale, 1)) cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.2s forwards;\n}\n.smooth-line-3 {\n  opacity: 0;\n  animation: smoothSlideRight calc(0.4s * var(--entrance-scale, 1)) cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.4s forwards;\n}\n\n/* Crazy 2 \u2014 the template's OWN fixed entrance (the Transitions tab is locked for it).\n   Ported from the reference GSAP timeline: each element comes in from scale 1.25 and a\n   directional offset with a back.out(2.2) overshoot. One class per LINE \u2014 line 1 drops\n   down, line 2 slides in from the left, line 3 rises \u2014 and each animates whichever unit\n   the renderer produced: a .word-span (word-by-word, the default) or a run of staggered\n   .char-span children (the Edit tab's \"Letter by letter\" checkbox).\n\n   SHAPE \u2014 glide PAST the spot, then settle back. Two moves, not three: the word travels in\n   from its offset and carries a little beyond its resting place, then eases back onto it.\n   Pure translation \u2014 nothing changes size at any point.\n\n   The overshoot is deliberately part of the ARRIVAL rather than something that happens after\n   it. An earlier version landed on the spot first and only then hopped away and back, which\n   is three separate moves and reads as the word being nudged after it has already settled.\n   Carrying through and easing back is one continuous gesture.\n\n   The motion is HORIZONTAL only \u2014 there is no vertical variant. Two keyframe sets cover every\n   case: crazy2InRight travels left-to-right (starting off to the left) and crazy2InLeft travels\n   right-to-left. Which one a word gets is decided per WORD, not per line, in the renderer:\n   a line holding one word follows its line's direction (lines 1 and 3 left-to-right, line 2\n   right-to-left), and a line holding two words sends them in OPPOSITE directions so they close\n   on their places from either side.\n\n   Note the overshoot sign is always OPPOSITE the starting offset \u2014 the word keeps going the\n   way it was already travelling, then eases back.\n\n   Each interval carries its OWN animation-timing-function:\n     \u2022 glide  \u2014 cubic-bezier(0.18, 0.72, 0.35, 1): quick off the mark, decelerating the whole\n                way, coming to a standstill at the far point of the overshoot;\n     \u2022 return \u2014 cubic-bezier(0.4, 0.02, 0.3, 1): barely moves as it leaves the overshoot and\n                eases the whole way into place. Both ends gentle is what keeps this from\n                reading as a jolt \u2014 an earlier hard ease-in here slammed the word onto the\n                spot and stopped it dead.\n   The 'linear' in the shorthand below is only a formality \u2014 every interval overrides it.\n\n   DISTANCE. The approach is 1.25em for every word, now that all of them travel on the same\n   axis \u2014 well over three times the reference's 20-22px. Coming from that far out gives the eye\n   a real path to follow rather than the word seeming to materialise near its place. The\n   overshoot is 0.15em / 0.16em past the spot \u2014 small on purpose. It only has to read as\n   momentum carrying through; any further and the word visibly travels somewhere it does not\n   belong before correcting itself, which looks like a mistake rather than a bounce.\n\n   DURATION. 0.90s: the glide owns the first 68% (0.61s) and the settle back takes the\n   remaining 0.29s. The turnaround sits earlier than it used to precisely so the return has\n   more room \u2014 a shorter distance covered over a longer time is what makes it read smoothly. Note the AUTHORED length is only half the story \u2014 see\n   CRAZY2_MIN_ENTRANCE_SCALE in Crazy2Text.js, which stops the shared --entrance-scale squeeze\n   compressing all of this down to the last word's duration.\n\n   To retune: 68% moves the turnaround (earlier = a longer, gentler return), 1.25em is how far\n   it travels in from, and 0.16em is how far past the spot it runs. Letter-by-letter overrides only the DURATION (see the .char-span rule\n   below the classes); the shape and distances are shared by both modes.\n\n   It all rides on ONE keyframe set rather than a second stacked animation because\n   .capture-freeze seeks exactly one --cap-delay per element, so two animations on the same\n   span could not be seeked independently for the export (the same constraint that gave\n   Punch's exit its own wrapper). */\n@keyframes crazy2InRight {\n  0%   { opacity: 0; transform: translateX(-1.25em);\n         animation-timing-function: cubic-bezier(0.18, 0.72, 0.35, 1); }\n  68%  { opacity: 1; transform: translateX(0.16em);\n         animation-timing-function: cubic-bezier(0.4, 0.02, 0.3, 1); }\n  100% { opacity: 1; transform: translateX(0); }\n}\n@keyframes crazy2InLeft {\n  0%   { opacity: 0; transform: translateX(1.25em);\n         animation-timing-function: cubic-bezier(0.18, 0.72, 0.35, 1); }\n  68%  { opacity: 1; transform: translateX(-0.16em);\n         animation-timing-function: cubic-bezier(0.4, 0.02, 0.3, 1); }\n  100% { opacity: 1; transform: translateX(0); }\n}\n.anim-crazy2-right .word-span,\n.anim-crazy2-right .char-span {\n  opacity: 0;\n  /* Promoted to its own layer: these spans carry a blurred text-shadow, and repainting that\n     glow every frame while the span slides is what made the motion stutter. */\n  will-change: transform, opacity;\n  animation: crazy2InRight calc(0.90s * var(--entrance-scale, 1)) linear forwards;\n}\n.anim-crazy2-left .word-span,\n.anim-crazy2-left .char-span {\n  opacity: 0;\n  /* Promoted to its own layer: these spans carry a blurred text-shadow, and repainting that\n     glow every frame while the span slides is what made the motion stutter. */\n  will-change: transform, opacity;\n  animation: crazy2InLeft calc(0.90s * var(--entrance-scale, 1)) linear forwards;\n}\n\n/* Letter by letter runs a little quicker per CHARACTER than word-by-word does. The stagger\n   already spreads a word out across the run \u2014 a long word finishes a whole letter-step after\n   its first character starts \u2014 so at the full word duration the tail of a long word arrived\n   noticeably late. Shortening only the per-character animation tightens that up without\n   touching the word-by-word feel. Keep in sync with CRAZY2_CHAR_SEC in Crazy2Text.js, which\n   is what the exporter tiles against. */\n.anim-crazy2-right .char-span,\n.anim-crazy2-left .char-span {\n  animation-duration: calc(0.78s * var(--entrance-scale, 1));\n}\n\n/* Solo \u2014 each word fades in at its own spoken time. Opacity-only (no transform in the\n   keyframe) because Solo words carry their own translate/scale/rotate inline transform,\n   which an animated transform would clobber. */\n@keyframes soloFadeIn {\n  from { opacity: 0; }\n  to   { opacity: 1; }\n}\n.solo-word {\n  opacity: 0;\n  animation: soloFadeIn calc(0.25s * var(--entrance-scale, 1)) ease forwards;\n}\n\n/* 3. Slide From Left */\n@keyframes captionSlideFromLeft {\n  0% { transform: translateX(-50px); opacity: 0; }\n  100% { transform: translateX(0); opacity: 1; }\n}\n.anim-slide-left .word-span {\n  opacity: 0;\n  animation: captionSlideFromLeft calc(0.4s * var(--entrance-scale, 1)) ease-out forwards;\n}\n\n/* 3b. Slide From Right \u2014 mirror of Slide From Left */\n@keyframes captionSlideFromRight {\n  0% { transform: translateX(50px); opacity: 0; }\n  100% { transform: translateX(0); opacity: 1; }\n}\n.anim-slide-right .word-span {\n  opacity: 0;\n  animation: captionSlideFromRight calc(0.4s * var(--entrance-scale, 1)) ease-out forwards;\n}\n\n/* 4. Bounce Drop */\n@keyframes captionBounceDrop {\n  0% { transform: translateY(-50px); opacity: 0; }\n  40% { transform: translateY(0); opacity: 1; }\n  60% { transform: translateY(-15px); }\n  80% { transform: translateY(0); }\n  90% { transform: translateY(-5px); }\n  100% { transform: translateY(0); opacity: 1; }\n}\n.anim-bounce-drop .word-span {\n  opacity: 0;\n  animation: captionBounceDrop calc(0.6s * var(--entrance-scale, 1)) ease-out forwards;\n}\n\n/* 5. Typewriter (Character based) */\n@keyframes captionTypeWriter {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n.anim-typewriter .char-span {\n  opacity: 0;\n  animation: captionTypeWriter calc(0.05s * var(--entrance-scale, 1)) linear forwards;\n}\n\n/* 6. Flicker/Glitch */\n@keyframes captionFlicker {\n  0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% { opacity: 1; transform: scale(1); }\n  20%, 24%, 55% { opacity: 0; transform: scale(0.95); }\n}\n.anim-flicker .word-span {\n  opacity: 0;\n  animation: captionPopIn calc(0.2s * var(--entrance-scale, 1)) forwards, captionFlicker calc(0.5s * var(--entrance-scale, 1)) ease-in-out forwards calc(0.2s * var(--entrance-scale, 1));\n}\n\n/* 7. Character Snap/Scale */\n@keyframes captionCharSnap {\n  0% { transform: scale(2) rotate(15deg); opacity: 0; }\n  100% { transform: scale(1) rotate(0deg); opacity: 1; }\n}\n.anim-char-snap .char-span {\n  opacity: 0;\n  animation: captionCharSnap calc(0.3s * var(--entrance-scale, 1)) cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;\n}\n\n/* 8. Rotate In 3D */\n@keyframes captionRotateIn3D {\n  0% { transform: perspective(400px) rotateX(90deg); opacity: 0; }\n  100% { transform: perspective(400px) rotateX(0deg); opacity: 1; }\n}\n.anim-rotate-3d .word-span {\n  opacity: 0;\n  transform-origin: bottom;\n  animation: captionRotateIn3D calc(0.5s * var(--entrance-scale, 1)) ease-out forwards;\n}\n\n/* 9. Blur Reveal \u2014 composes with --word-glow for the same reason captionSlamIn does: it animates\n   the filter property, so a bare blur(0) end state would erase a template's own glow for good. */\n@keyframes captionBlurReveal {\n  0% { filter: blur(10px) var(--word-glow, ); opacity: 0; transform: scale(1.1); }\n  100% { filter: var(--word-glow, blur(0px)); opacity: 1; transform: scale(1); }\n}\n.anim-blur .word-span {\n  opacity: 0;\n  animation: captionBlurReveal calc(0.5s * var(--entrance-scale, 1)) ease-out forwards;\n}\n\n/* 10. Word Spring (Hormozi style) */\n@keyframes captionSpringWord {\n  0% { transform: scale(0.5); opacity: 0; color: #fff; }\n  50% { transform: scale(1.2); opacity: 1; color: #fff; }\n  100% { transform: scale(1); opacity: 1; color: #fff; }\n}\n.anim-spring .word-span {\n  opacity: 0;\n  animation: captionSpringWord calc(0.4s * var(--entrance-scale, 1)) cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;\n}\n.anim-spring.playing .word-span.past {\n  color: #94a3b8;\n  transform: scale(0.9);\n  transition: all 0.3s ease;\n}\n\n/* Common helper classes */\n.word-span {\n  display: inline-block;\n  white-space: pre;\n}\n.char-span {\n  display: inline-block;\n  white-space: pre;\n}\n\n/* \u2500\u2500\u2500 Block-level transitions for themes that can't use per-word .word-span \u2500\u2500\u2500\n * Shine, Fusion, Triple, Pill, Sliding-Highlight, Popup-Chat, Notification themes\n * render their text inside a single visual element (background-clip:text gradient,\n * pill badge, highlight box, etc.) where wrapping individual words in spans would\n * break the rendering. For these themes the transition CSS class lands on a\n * .block-anim-target wrapper, and these rules animate the whole wrapper instead\n * of per-word. Same animations, same feel \u2014 just applied at block granularity.\n * Note: anim-blur is intentionally omitted because filter:blur breaks\n * background-clip:text gradient rendering in WebKit.\n */\n.anim-pop > .block-anim-target {\n  opacity: 0;\n  animation: captionPopIn calc(0.4s * var(--entrance-scale, 1)) cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;\n}\n.anim-slide-up > .block-anim-target {\n  opacity: 0;\n  animation: captionSlideUpFade calc(0.4s * var(--entrance-scale, 1)) ease-out forwards;\n}\n.anim-slide-down-fade > .block-anim-target {\n  opacity: 0;\n  animation: captionSlideDownFade calc(0.4s * var(--entrance-scale, 1)) ease-out forwards;\n}\n.anim-slide-left > .block-anim-target {\n  opacity: 0;\n  animation: captionSlideFromLeft calc(0.4s * var(--entrance-scale, 1)) ease-out forwards;\n}\n.anim-slide-right > .block-anim-target {\n  opacity: 0;\n  animation: captionSlideFromRight calc(0.4s * var(--entrance-scale, 1)) ease-out forwards;\n}\n.anim-bounce-drop > .block-anim-target {\n  opacity: 0;\n  animation: captionBounceDrop calc(0.6s * var(--entrance-scale, 1)) ease-out forwards;\n}\n.anim-typewriter > .block-anim-target {\n  opacity: 0;\n  animation: captionTypeWriter calc(0.3s * var(--entrance-scale, 1)) linear forwards;\n}\n.anim-flicker > .block-anim-target {\n  opacity: 0;\n  animation: captionPopIn calc(0.2s * var(--entrance-scale, 1)) forwards, captionFlicker calc(0.5s * var(--entrance-scale, 1)) ease-in-out forwards calc(0.2s * var(--entrance-scale, 1));\n}\n.anim-char-snap > .block-anim-target {\n  opacity: 0;\n  animation: captionCharSnap calc(0.3s * var(--entrance-scale, 1)) cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;\n}\n.anim-rotate-3d > .block-anim-target {\n  opacity: 0;\n  transform-origin: bottom;\n  animation: captionRotateIn3D calc(0.5s * var(--entrance-scale, 1)) ease-out forwards;\n}\n.anim-blur > .block-anim-target {\n  opacity: 0;\n  /* Use scale-only fade instead of blur \u2014 filter:blur breaks background-clip:text */\n  animation: captionPopIn calc(0.5s * var(--entrance-scale, 1)) ease-out forwards;\n}\n.anim-spring > .block-anim-target {\n  opacity: 0;\n  animation: captionSpringWord calc(0.4s * var(--entrance-scale, 1)) cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;\n}\n\n/* \u2500\u2500\u2500 Notification-only entrance animations \u2500\u2500\u2500\n * Applied directly to .notif-wrapper. The wrapper's own default animation is\n * removed (replaced) by these so the per-block transition controls the entrance.\n */\n@keyframes notifSlideDown {\n  0%   { opacity: 0; transform: translateY(-60px) scale(0.92); }\n  60%  { opacity: 1; transform: translateY(4px) scale(1); }\n  100% { opacity: 1; transform: translateY(0) scale(1); }\n}\n.anim-notif-slide-down.notif-wrapper {\n  opacity: 0;\n  transform: translateY(-60px) scale(0.92);\n  animation: notifSlideDown calc(0.7s * var(--entrance-scale, 1)) cubic-bezier(0.34, 1.56, 0.64, 1) forwards;\n  animation-delay: 0.05s;\n}\n\n@keyframes notifPop {\n  0%   { opacity: 0; transform: scale(0); }\n  70%  { opacity: 1; transform: scale(1.06); }\n  100% { opacity: 1; transform: scale(1); }\n}\n.anim-notif-pop.notif-wrapper {\n  opacity: 0;\n  transform: scale(0);\n  transform-origin: center;\n  animation: notifPop calc(0.45s * var(--entrance-scale, 1)) cubic-bezier(0.34, 1.56, 0.64, 1) forwards;\n  animation-delay: 0.05s;\n}\n\n@keyframes notifSlideLeft {\n  0%   { opacity: 0; transform: translateX(-120%); }\n  100% { opacity: 1; transform: translateX(0); }\n}\n.anim-notif-slide-left.notif-wrapper {\n  opacity: 0;\n  transform: translateX(-120%);\n  animation: notifSlideLeft calc(0.5s * var(--entrance-scale, 1)) cubic-bezier(0.22, 1, 0.36, 1) forwards;\n  animation-delay: 0.05s;\n}\n");
}
};
