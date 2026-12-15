/**
 * WhiteStair template effect: Gilded
 * Template ID: gilded
 * Catalog index: 66
 * Description: A huge serif headline word up top that rises in as it is spoken, with the rest of the line building word by word near the bottom
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.gilded)
 * Production alternates:
 * - None
 * Public-preview renderer path: gilded (e.gilded)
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
  "fontFamily": "Rubik Microbe",
  "fontSize": 60,
  "fontWeight": 900,
  "color": "#F6EEA4",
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
  "maxWordsPerChunk": 4,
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
  "disableTransitions": true,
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
  "gilded": true,
  "scriptMix": false,
  "scriptMixAccent": null,
  "scriptMixVariant": null,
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
    "Rubik Microbe",
    "Bodoni Moda",
    "Bodoni Moda"
  ],
  "textCase": "none",
  "popupChat": false,
  "popupChatColor": null,
  "popupChatDirection": "right",
  "notificationBanner": false,
  "notifAppType": "whatsapp",
  "notifSenderName": null,
  "notifDefaultTransition": "slide-up",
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
    "Serif",
    "Elegant"
  ],
  "id": "gilded",
  "name": "Gilded",
  "description": "A huge serif headline word up top that rises in as it is spoken, with the rest of the line building word by word near the bottom",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: gilded ----
/**
 * WhiteStair production renderer branch: gilded
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1128197-1131742
 * Condition: b.gilded
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.gilded) {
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
  const l = b.color || Ot.Rh,
    u = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    c = u[0] || b.fontFamily || Ot.Jk,
    d = u[1] || Ot.y_,
    p = ka.width || 360,
    D = ka.height || 640,
    h = sc(t, _d, a.length),
    F = (0, Ot.Vs)(a, h, e => e.word),
    g = e => a.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
    x = "drop-shadow(0 3px 10px rgba(0,0,0,0.35))",
    C = (e, a, u) => {
      var s;
      const h = g(e),
        F = "".concat(t, ":").concat(h),
        f = _d[F] || null,
        C = f && "number" === typeof f.sizeMul && f.sizeMul > 0 ? f.sizeMul : 1,
        A = a ? String(e.word).toUpperCase() : (0, Ot.Qj)(e.word),
        E = w(A, F, f, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, f && f.transition),
        v = i && (op === F || lp.includes(F)),
        k = f && "number" === typeof f.scale ? f.scale : 1,
        B = f && "number" === typeof f.dx ? f.dx : 0,
        S = f && "number" === typeof f.dy ? f.dy : 0,
        j = f && f.color || l,
        M = Math.max(0, Number(null !== (s = null === e || void 0 === e ? void 0 : e.start) && void 0 !== s ? s : n) - n);
      let T = a ? "luxe-up-far" : "gilded-in";
      if (f && void 0 !== f.transition) {
        const e = "none" !== f.transition && "default" !== f.transition && f.transition ? (0, Te.A5)(f.transition) : null;
        T = e && e.cssClass ? e.cssClass : "";
      }
      const I = (0, m.jsx)("span", {
        className: "word-span",
        style: (0, o.A)({
          display: "inline-block",
          whiteSpace: "nowrap",
          fontFamily: (0, It.oc)("'".concat(f && f.fontFamily || (a ? c : d), "', serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
          fontWeight: b.fontWeight || Ot.Bk,
          fontSize: "".concat((a ? Ot.N$ : Ot.o4) * C, "em"),
          letterSpacing: a ? "-0.02em" : "0.01em",
          lineHeight: .95,
          color: j,
          WebkitTextFillColor: j,
          filter: x,
          WebkitTextStroke: "".concat(Ot.ak, "em ").concat(j),
          animationDelay: "".concat(M, "s")
        }, y(M)),
        children: A
      });
      return (0, m.jsxs)("span", {
        "data-solo-key": F,
        "data-bp-unit": "1",
        "data-bp-main": a ? "1" : void 0,
        onMouseDown: i ? e => Qy(e, F) : void 0,
        onTouchStart: i ? e => Qy(e, F) : void 0,
        style: {
          display: "inline-block",
          position: "relative",
          verticalAlign: "baseline",
          marginLeft: u > 0 ? a ? "0.2em" : "0.28em" : 0,
          transform: "translate(".concat(B / 100 * p, "px, ").concat(S / 100 * D, "px) scale(").concat(k, ") rotate(").concat(f && "number" === typeof f.rotation ? f.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: v ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        },
        children: [E || (T ? (0, m.jsx)("span", {
          className: T,
          style: {
            display: "inline-flex"
          },
          children: I
        }) : I), v && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, F),
          onTouchStart: e => Vy(e, F),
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
      }, F);
    };
  return (0, m.jsxs)("span", {
    className: "gilded-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center"
    },
    children: [F.main.length > 0 && (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: F.main.map((e, t) => C(e, !0, t))
    }), F.line.length > 0 && (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        marginTop: F.main.length ? "".concat(Math.round(D * Ot.EX), "px") : 0
      },
      children: F.line.map((e, t) => C(e, !1, t))
    })]
  });
}


// ---- Public catalog preview: gilded ----
/**
 * WhiteStair public-preview renderer branch: gilded
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 27135-27176
 * Condition: e.gilded
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.gilded) return (0, U.jsx)(Z, {
  theme: e
});

