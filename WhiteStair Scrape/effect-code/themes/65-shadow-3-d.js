/**
 * WhiteStair template effect: Shadow 3D
 * Template ID: shadow-3d
 * Catalog index: 65
 * Description: One huge yellow word with a solid 3D shadow, and two handwritten words tucked under its corner
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.scriptMix)
 * Production alternates:
 * - None
 * Public-preview renderer path: scriptMix (e.scriptMix)
 *
 * Complete production renderer: readable/app-caption-renderer.js
 * Complete public-preview dispatcher: readable/main-preview-dispatcher.js
 * Generic production transition renderer: readable/app-generic-transition-renderer.js
 * Public-preview transition CSS: styles/caption-transitions-preview.css
 * Production transition CSS: styles/caption-transitions-production.css
 * Deployed catalog stylesheet: styles/deployed-main-stylesheet.css
 *
 * These extracts reference closure variables from the deployed site. They are reference
 * source, not standalone modules. For AutoCaption, port animation state to the Remotion frame.
 */

const templateConfig = {
  "fontFamily": "Montserrat",
  "fontSize": 60,
  "fontWeight": 900,
  "color": "#FFFFFF",
  "backgroundColor": "#000000",
  "backgroundOpacity": 0.7,
  "glowEffect": false,
  "glowColor": "#8A52BC",
  "fontBorderWidth": 0,
  "fontBorderColor": "#000000",
  "hasBackground": false,
  "position": "center",
  "singleLine": true,
  "fixedChunking": true,
  "minWordsPerChunk": 1,
  "maxWordsPerChunk": 3,
  "linesPerBlock": 2,
  "gapThreshold": 0.3,
  "highlightColor": null,
  "highlightMode": null,
  "animation": null,
  "boxTextColor": "#000000",
  "highlightGlowColor": null,
  "sampleWord": null,
  "gradientColors": null,
  "gradientDirection": null,
  "customCSS": null,
  "slidingHighlight": false,
  "slidingHighlightColor": null,
  "slidingHighlightBg": null,
  "disableTransitions": false,
  "colorTemplates": null,
  "shineColors": null,
  "fusionColors": null,
  "tripleColors": null,
  "smooth": false,
  "smoothColors": null,
  "smoothFusion": false,
  "pillBg": null,
  "line2Style": null,
  "perfect": false,
  "perfectColors": null,
  "popular": false,
  "popularColors": null,
  "boxed": false,
  "boxedColors": null,
  "boxedSplit": false,
  "focus": false,
  "focusColors": null,
  "open": false,
  "openColor": null,
  "noCaption": false,
  "master": false,
  "cook": false,
  "cookLayout": "word",
  "creator": false,
  "creatorColor": "#2baeff",
  "creatorLine1Color": "#ffffff",
  "creator2": false,
  "creator2Color": "#1cd0ff",
  "creator2SubColor": "#ffffff",
  "creator3": false,
  "creator3Color": "#76ff03",
  "creator3SubColor": "#d0d0d0",
  "creator4": false,
  "creator4Color": "#FF9100",
  "creator4SubColor": "#FFFFFF",
  "discipline": false,
  "disciplineColor": "#ffffff",
  "disciplineAccent": "#E50012",
  "kinetic": false,
  "kineticColor": "#FFFFFF",
  "kineticAccent": "#FFF76B",
  "kineticMetal": "#00C7FC",
  "impactGlow": false,
  "impactVariant": null,
  "impactAccent": "#E60000",
  "impactColor": "#FFFFFF",
  "slam": false,
  "slamColor": "#FFFFFF",
  "punch": false,
  "punchAccent": "#FFED00",
  "punchColor": "#FFFFFF",
  "punchSeed": 0,
  "punchExit": false,
  "redWipe": false,
  "redWipeAccent": "#D11100",
  "redWipeColor": "#FFFFFF",
  "redWipeSeed": 0,
  "estate": false,
  "estateLightColor": "#ebebeb",
  "estateDarkColor": "#3a88fe",
  "estateSubColor": "#FFFFFF",
  "estateOverlay": false,
  "estateTri": false,
  "estateFlash": false,
  "dynamicLayout": false,
  "dynEstate": false,
  "dynClassic": false,
  "dynDoctor": false,
  "dynLuxe": false,
  "luxePalette": null,
  "luxeLight": null,
  "luxeDark": null,
  "luxeVariant": null,
  "gilded": false,
  "scriptMix": true,
  "scriptMixAccent": "#FFFF1A",
  "scriptMixVariant": "shadow3d",
  "scriptMixExtrude": null,
  "cursiveGlow": false,
  "dynCreator": false,
  "dynCreatorColor": "#FF9100",
  "dynCreatorSubColor": "#FFFFFF",
  "cyber": false,
  "editor": false,
  "editorColor": null,
  "editorTextColor": null,
  "editorMainColor": null,
  "editorShineColor": null,
  "cyberL1Color": "#00a3e0",
  "cyberL2Color": "#ffffff",
  "cyberL1Font": "Bebas Neue",
  "cyberL2Font": "Montserrat",
  "crazy": false,
  "crazyColor": "#FF8F00",
  "crazyShineColor": null,
  "crazySubColor": "#FFFFFF",
  "crazy2": false,
  "crazy2Color": "#04aefc",
  "crazy2SubColor": "#FFFFFF",
  "crazy2WordByWord": false,
  "spark": false,
  "sparkColor": "#9EFF12",
  "sparkSubColor": "#FFFFFF",
  "gamer": false,
  "gamerColor": "blue",
  "gamerMode": "line",
  "gamerDynamicColor": false,
  "cursive": false,
  "cursiveFont": "Dancing Script",
  "cursiveColor": "#F472B6",
  "solo": true,
  "hind": false,
  "hindColors": null,
  "hindColor": null,
  "girly": false,
  "bubble": false,
  "outlineColor": null,
  "spotlight": false,
  "spotlightContextColor": null,
  "spotlightTuckColor": null,
  "sticker": false,
  "stickerPaperColor": null,
  "stickerOutlineColor": null,
  "stickerShadowColor": null,
  "ransom": false,
  "ransomAnimate": false,
  "ransomSeed": 0,
  "tornPaper": false,
  "tornPaperColor": null,
  "tornShadowColor": null,
  "karaoke": false,
  "karaokeColors": null,
  "lineFonts": [
    "Montserrat",
    "Shadows Into Light Two"
  ],
  "textCase": "none",
  "popupChat": false,
  "popupChatColor": null,
  "popupChatDirection": "right",
  "notificationBanner": false,
  "notifAppType": "whatsapp",
  "notifSenderName": null,
  "notifDefaultTransition": null,
  "oneWordEligible": false,
  "story": false,
  "storyColor": "#000000",
  "storyAccentColor": "#E50012",
  "vogue": false,
  "vogueColor": "#FFFFFF",
  "vogueHeroColor": "#FFFFFF",
  "vogueAccentColor": "#F5C04A",
  "clean": false,
  "cleanColor": "#F2DA52",
  "cleanSubColor": "#FFFBEA",
  "cleanPlain": false,
  "oneLineOnly": false,
  "typographyDynamic": false,
  "accentColor": null,
  "podcast": false,
  "podcastGhostColor": null,
  "tags": [
    "3D",
    "Bold"
  ],
  "id": "shadow-3d",
  "name": "Shadow 3D",
  "description": "One huge yellow word with a solid 3D shadow, and two handwritten words tucked under its corner",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: scriptMix ----
/**
 * WhiteStair production renderer branch: scriptMix
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1121012-1128197
 * Condition: b.scriptMix
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.scriptMix) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.end) || 0,
    i = !f && !Ji && !pa.current,
    a = Array.isArray(null === s || void 0 === s ? void 0 : s.words) && s.words.length ? s.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
      word: e,
      start: n,
      end: r
    }));
  if (!a.length) return null;
  const l = _t.GS[Number(null === s || void 0 === s ? void 0 : s.smLayout)] ? Number(s.smLayout) : (0, _t.zw)((0, _t.f8)(t), b),
    u = _t.GS[l],
    c = (0, _t.A2)(b),
    p = (0, _t.t3)(l, a, {
      heroSet: c ? (0, _t.yx)(t, _d, a.length, "mainWord") : null,
      hero: c ? null : sc(t, _d, a.length),
      big: (0, _t.nw)(t, _d, a.length, "smBig")
    }),
    D = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    h = D[0] || b.fontFamily || _t.Sr,
    F = D[1] || _t.SD,
    g = ("shadow3d" === b.scriptMixVariant ? D[1] : D[2]) || _t.IB,
    x = (0, _t.v6)(b, b.scriptMixAccent || _t.Ft),
    C = !b.disableTransitions && d && d.id && "default" !== d.id && d.cssClass || null,
    A = b.color || _t.kQ,
    E = b.scriptMixAccent || _t.Ft,
    v = ka.width || 360,
    k = ka.height || 640,
    B = e => a.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
    S = "drop-shadow(0 5px 8px rgba(0,0,0,0.5))",
    j = "scribble" === b.scriptMixVariant,
    M = v / _t.cm,
    T = new Set(p.filter(e => e.hero).flatMap(e => e.words)),
    I = function (e, a, l, u) {
      var s;
      let c = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "smix-in",
        d = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const p = B(e),
        D = "".concat(t, ":").concat(p),
        f = _d[D] || null,
        j = f && "number" === typeof f.sizeMul && f.sizeMul > 0 ? f.sizeMul : 1,
        I = w(String(e.word), D, f, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, f && f.transition),
        z = i && (op === D || lp.includes(D)),
        W = f && "number" === typeof f.scale ? f.scale : 1,
        L = f && "number" === typeof f.dx ? f.dx : 0,
        P = f && "number" === typeof f.dy ? f.dy : 0,
        N = "script" === a.face,
        R = d ? u : Math.max(u, Number(null !== (s = null === e || void 0 === e ? void 0 : e.start) && void 0 !== s ? s : n) - n),
        O = f && f.color || ("accent" === a.ink ? E : A),
        _ = "shadow3d" === b.scriptMixVariant && !C && !(f && void 0 !== f.transition),
        H = e => _ ? Array.from(String(e)).map((e, t) => {
          const n = R + .035 * t;
          return (0, m.jsx)("span", {
            className: "smix-letter",
            style: (0, o.A)({
              display: "inline-block",
              whiteSpace: "pre",
              animationDelay: "".concat(n, "s")
            }, y(n)),
            children: e
          }, t);
        }) : e;
      let G = _ ? "" : C || c;
      if (f && void 0 !== f.transition) {
        const e = "none" !== f.transition && "default" !== f.transition && f.transition ? (0, Te.A5)(f.transition) : null;
        G = e && e.cssClass ? e.cssClass : "";
      }
      const U = (0, m.jsxs)("span", {
        className: "word-span",
        style: (0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)({
          display: "inline-block",
          whiteSpace: "nowrap",
          fontFamily: (0, It.oc)("'".concat(f && f.fontFamily || ("hand" === a.face ? g : N ? F : h), "', ").concat(N || "hand" === a.face ? "cursive" : "sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
          fontWeight: N || "hand" === a.face ? 400 : b.fontWeight || 900,
          position: "relative",
          fontSize: "".concat(j, "em"),
          lineHeight: "inherit",
          color: O,
          WebkitTextFillColor: O
        }, N ? {
          filter: S
        } : null), a.soft ? {
          filter: "drop-shadow(0 0.04em 0.18em rgba(0,0,0,0.35))"
        } : null), a.stroke ? {
          WebkitTextStroke: "".concat(a.stroke, "em ").concat(O)
        } : null), a.brush ? {
          filter: "url(#".concat((0, _t.Q8)(M), ")")
        } : null), a.extrude ? {
          filter: "drop-shadow(0.06em 0.06em 0.1em rgba(0,0,0,0.8))"
        } : null), a.hard ? {
          filter: "drop-shadow(0 0 0.15em rgba(0,0,0,0.6))"
        } : null), {}, {
          animationDelay: "".concat(R, "s")
        }, y(R)),
        children: [(a.extrude || a.hard) && Array.from({
          length: a.extrude ? 7 : 4
        }, (t, n) => {
          const o = "".concat(((n + 1) * (a.extrude ? .011 : .022)).toFixed(3), "em"),
            r = a.extrude ? x : "#111111";
          return (0, m.jsx)("span", {
            "aria-hidden": "true",
            style: {
              position: "absolute",
              left: 0,
              top: 0,
              transform: "translate(".concat(o, ", ").concat(o, ")"),
              color: r,
              WebkitTextFillColor: r,
              zIndex: -1,
              pointerEvents: "none"
            },
            children: H(e.word)
          }, "ex".concat(n));
        }).reverse(), (0, m.jsx)("span", {
          style: {
            position: "relative"
          },
          children: H(e.word)
        })]
      });
      return (0, m.jsxs)("span", {
        "data-solo-key": D,
        "data-bp-unit": "1",
        "data-bp-main": T.has(e) ? "1" : void 0,
        onMouseDown: i ? e => Qy(e, D) : void 0,
        onTouchStart: i ? e => Qy(e, D) : void 0,
        style: {
          display: "inline-block",
          position: "relative",
          verticalAlign: "baseline",
          marginLeft: l > 0 ? N ? "0.18em" : "0.24em" : 0,
          transform: "translate(".concat(L / 100 * v, "px, ").concat(P / 100 * k, "px) scale(").concat(W, ") rotate(").concat(f && "number" === typeof f.rotation ? f.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: z ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        },
        children: [I || (G ? (0, m.jsx)("span", {
          className: G,
          style: {
            display: "inline-flex"
          },
          children: U
        }) : U), z && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, D),
          onTouchStart: e => Vy(e, D),
          style: {
            position: "absolute",
            right: "-9px",
            bottom: "-9px",
            width: "14px",
            height: "14px",
            borderRadius: "50%",
            background: "#FFFFFF",
            border: "1px solid rgba(17,24,39,0.22)",
            boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
            cursor: "se-resize",
            zIndex: 30,
            touchAction: "none"
          },
          title: "Resize word"
        })]
      }, D);
    };
  return (0, m.jsxs)("span", {
    className: "scriptmix-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: u.align,
      position: "relative",
      textAlign: "left"
    },
    children: [j && (0, m.jsx)(_t.Xy, {
      k: M
    }), p.map((e, t) => {
      var i, a;
      const u = e.spec,
        s = Math.max(0, Number(null !== (i = null === (a = e.words[0]) || void 0 === a ? void 0 : a.start) && void 0 !== i ? i : n) - n);
      let c = !C && u.enter || "smix-in",
        d = null;
      const D = !!u.slot && !C;
      D && (c = "smix-slide-lr"), 4 === l && (C || (c = 0 === e.lineIdx ? "smix-slide-lr smix-fast" : "smix-slide-rl smix-fast"), d = 0 === e.lineIdx ? "smix-out-left" : "smix-out-right"), 2 === l && (C || (c = "smix-slide-lr smix-fast"), d = "smix-out-right smix-out-quick");
      const h = p.flatMap(e => e.words),
        F = Math.max(0, ...h.map(e => {
          var t;
          return Number(null !== (t = null === e || void 0 === e ? void 0 : e.start) && void 0 !== t ? t : n) - n;
        })),
        f = Math.max(F + .1, r - n - .8);
      Ji || pa.current || (d = null);
      const g = (0, _t.Ur)(u, e.words) * wc(b, t),
        x = [u.center ? "translate(-50%, -50%)" : "", u.tf || "", u.rotate ? "rotate(".concat(u.rotate, "deg)") : ""].filter(Boolean).join(" "),
        A = (0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)({
          display: "block",
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: u.z || t + 1,
          fontSize: "".concat(g, "em"),
          lineHeight: u.lh,
          letterSpacing: u.ls || "normal",
          marginTop: u.mt ? "".concat(u.mt, "em") : 0,
          marginBottom: u.mb ? "".concat(u.mb, "em") : 0,
          marginLeft: u.ml ? "".concat(u.ml, "em") : 0,
          marginRight: u.mr ? "".concat(u.mr, "em") : 0,
          alignSelf: u.self || "auto"
        }, u.overlay ? {
          alignSelf: "flex-end",
          marginTop: u.hard ? "-0.65em" : "-0.4em",
          marginRight: u.hard ? "-0.1em" : "-0.15em"
        } : null), u.center ? {
          position: "absolute",
          left: "50%",
          top: "60%"
        } : null), x ? {
          transform: x
        } : null), u.tfo ? {
          transformOrigin: u.tfo
        } : null), u.extrude ? {
          isolation: "isolate"
        } : null), d && r > n ? (0, o.A)({
          animationDelay: "".concat(f, "s")
        }, y(f)) : null);
      return (0, m.jsx)("span", {
        className: d && r > n ? d : void 0,
        style: A,
        children: D ? (0, m.jsx)("span", {
          style: {
            display: "inline-grid"
          },
          children: e.words.map((t, r) => {
            var i, a;
            const l = e.words[r + 1],
              d = l ? Math.max(0, Number(null !== (i = l.start) && void 0 !== i ? i : n) - n) : null;
            return (0, m.jsx)("span", {
              className: null != d ? "smix-out-right-fast" : void 0,
              style: (0, o.A)({
                gridArea: "1 / 1",
                justifySelf: u.slotAlign || "end"
              }, null != d ? (0, o.A)({
                animationDelay: "".concat(d, "s")
              }, y(d)) : null),
              children: I(t, u, 0, r > 0 ? Math.max(0, Number(null !== (a = t.start) && void 0 !== a ? a : n) - n) + .16 : s, c)
            }, "s".concat(r));
          })
        }) : e.words.map((e, t) => I(e, u, t, s, c))
      }, "l".concat(t));
    })]
  }, "smix_".concat(t));
}


// ---- Public catalog preview: scriptMix ----
/**
 * WhiteStair public-preview renderer branch: scriptMix
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 27176-27221
 * Condition: e.scriptMix
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.scriptMix) return (0, U.jsx)(ee, {
  theme: e
});

