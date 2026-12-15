/**
 * WhiteStair template effect: Hind
 * Template ID: hind
 * Catalog index: 11
 * Description: Two-line glow — one word per block pops in a big italic accent serif
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.hind)
 * Production alternates:
 * - None
 * Public-preview renderer path: hind (e.hind)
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
  "fontFamily": "Poppins",
  "fontSize": 29,
  "fontWeight": 500,
  "color": "#FFFFFF",
  "backgroundColor": "#000000",
  "backgroundOpacity": 0.7,
  "glowEffect": true,
  "glowColor": "#FFFFFF",
  "fontBorderWidth": 0,
  "fontBorderColor": "#000000",
  "hasBackground": false,
  "position": "bottom",
  "singleLine": false,
  "fixedChunking": false,
  "minWordsPerChunk": 2,
  "maxWordsPerChunk": 5,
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
  "solo": false,
  "hind": true,
  "hindColors": {
    "accents": [
      "#46d9ff",
      "#ff9b3d",
      "#63ff6b"
    ],
    "highlightFont": "Playfair Display"
  },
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
  "lineFonts": null,
  "textCase": "lowercase",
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
    "Two-line",
    "Glow"
  ],
  "id": "hind",
  "name": "Hind",
  "description": "Two-line glow — one word per block pops in a big italic accent serif",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: hind ----
/**
 * WhiteStair production renderer branch: hind
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1047006-1048526
 * Condition: b.hind
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.hind) {
  const t = b.hindColors || {
      accents: jn.i6,
      highlightFont: jn.X9
    },
    n = (Array.isArray(b.lineFonts) ? b.lineFonts : [])[1] || t.highlightFont || jn.X9,
    i = b.textCase,
    a = e => as(i) ? os(e, i) : e,
    l = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    u = /_(\d+)$/.exec(l),
    c = u ? parseInt(u[1], 10) : 0,
    d = String(e).split("\n").map(e => e.split(/\s+/).filter(Boolean)),
    p = (0, jn.P3)(l, _d).length ? null : Oc(b, d.reduce((e, t) => e + t.length, 0)),
    D = p && p.size ? p : (0, jn.e9)(d, c, l, _d),
    h = (0, jn._0)(b, c),
    F = "0 0 8px rgba(255,255,255,0.9), 0 0 20px rgba(255,255,255,0.7), 0 0 40px rgba(255,255,255,0.35)",
    f = e => "0 0 10px ".concat(e, ", 0 0 25px ").concat(e, ", 0 0 50px ").concat(e),
    g = (null === s || void 0 === s ? void 0 : s.start) || 0,
    x = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    C = (e, t) => e.map((r, i) => {
      const l = D.has((0, jn.PD)(d, t, i)),
        u = x && x[t] && x[t][i] || null,
        s = u ? Math.max(0, u.start - g) : 0,
        c = (0, o.A)({
          display: "inline-block",
          marginRight: i < e.length - 1 ? "0.18em" : 0,
          animationDelay: "".concat(s, "s")
        }, y(s));
      return (0, m.jsx)("span", {
        className: "hind-word",
        style: l ? (0, o.A)((0, o.A)({}, c), {}, {
          fontFamily: "'".concat(n, "', serif"),
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: "1.6em",
          color: h,
          WebkitTextFillColor: h,
          textShadow: f(h),
          lineHeight: 1
        }) : (0, o.A)((0, o.A)({}, c), {}, {
          color: "#FFFFFF",
          WebkitTextFillColor: "#FFFFFF",
          textShadow: F
        }),
        children: a(r)
      }, "".concat(t, "_").concat(i));
    });
  return (0, m.jsx)("span", {
    style: {
      display: "inline-block",
      lineHeight: 1.15,
      textAlign: "center"
    },
    children: d.map((e, t) => (0, m.jsx)(r.Fragment, {
      children: (0, m.jsx)("span", {
        style: {
          display: "block"
        },
        children: C(e, t)
      })
    }, "hd_".concat(t)))
  }, l);
}


// ---- Public catalog preview: hind ----
/**
 * WhiteStair public-preview renderer branch: hind
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 56496-57327
 * Condition: e.hind
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.hind) {
  const u = e.hindColors && e.hindColors.accents || A.i6,
    r = e.hindColors && e.hindColors.highlightFont || A.X9,
    i = e.hindColor || u[(t ? n : 0) % u.length],
    o = "0 0 6px rgba(255,255,255,0.9), 0 0 14px rgba(255,255,255,0.6)",
    a = "0 0 7px ".concat(i, ", 0 0 16px ").concat(i),
    s = ["this", "is"],
    l = ["sample", "text", "now"],
    D = (e, t) => e.map((e, n) => (0, U.jsx)("span", {
      style: n === t ? {
        fontFamily: "'".concat(r, "', serif"),
        fontStyle: "italic",
        fontWeight: 700,
        fontSize: "1.55em",
        color: i,
        textShadow: a,
        margin: "0 .12em",
        display: "inline-block",
        lineHeight: 1
      } : {
        color: "#FFFFFF",
        textShadow: o,
        margin: "0 .12em",
        display: "inline-block"
      },
      children: c(e)
    }, n));
  return (0, U.jsxs)("div", {
    style: {
      fontFamily: "'Poppins', sans-serif",
      fontWeight: 500,
      fontSize: "11px",
      textAlign: "center",
      lineHeight: 1.25
    },
    children: [(0, U.jsx)("div", {
      children: D(s, -1)
    }), (0, U.jsx)("div", {
      children: D(l, l.length - 1)
    })]
  });
}

