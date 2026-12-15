/**
 * WhiteStair template effect: Cook
 * Template ID: cook
 * Catalog index: 68
 * Description: Knockout captions — the whole frame goes black and the words are punched out, so the video shows only inside the letters
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.cook)
 * Production alternates:
 * - None
 * Public-preview renderer path: cook (e.cook)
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
  "fontFamily": "Archivo Black",
  "fontSize": 105,
  "fontWeight": 900,
  "color": "#000000",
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
  "maxWordsPerChunk": 1,
  "linesPerBlock": 1,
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
  "cook": true,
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
  "lineFonts": null,
  "textCase": "uppercase",
  "popupChat": false,
  "popupChatColor": null,
  "popupChatDirection": "right",
  "notificationBanner": false,
  "notifAppType": "whatsapp",
  "notifSenderName": null,
  "notifDefaultTransition": null,
  "oneWordEligible": true,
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
    "Knockout",
    "Bold"
  ],
  "id": "cook",
  "name": "Cook",
  "description": "Knockout captions — the whole frame goes black and the words are punched out, so the video shows only inside the letters",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: cook ----
/**
 * WhiteStair production renderer branch: cook
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1257366-1258498
 * Condition: b.cook
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.cook) {
  var fe;
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || (null === (fe = h.current) || void 0 === fe ? void 0 : fe.blockId) || "none",
    n = !f && !Ji && !pa.current,
    o = ka.width || 360,
    r = ka.height || 640,
    i = (b.fontSize || 120) * (o / 360),
    a = (null === s || void 0 === s ? void 0 : s.start) || 0,
    l = ((null === s || void 0 === s ? void 0 : s.lineWords) && s.lineWords[0] || (null === s || void 0 === s ? void 0 : s.words) || []).map(e => {
      var t;
      return e ? Math.max(0, (null !== (t = e.start) && void 0 !== t ? t : 0) - a) : 0;
    }),
    c = d && d.id && "default" !== d.id && Bt.Zq[d.id] || Bt.nX,
    p = e => {
      const n = _d["".concat(t, ":").concat(e)];
      return n && void 0 !== n.transition ? "none" !== n.transition && "default" !== n.transition && n.transition ? Bt.Zq[n.transition] || Bt.nX : "cook-in-fade" : c;
    },
    D = pa.current && !(null !== u && void 0 !== u && u.isOverlay),
    F = D ? Math.max(0, oa - a) : 0,
    g = D ? e => ({
      "--cap-delay": "".concat(e - F, "s")
    }) : null;
  return (0, m.jsx)(Bt.H3, {
    text: e,
    layout: b.cookLayout || "word",
    frameW: o,
    frameH: r,
    fontFamily: b.fontFamily || "Archivo Black",
    fontSize: i,
    textCase: b.textCase || "uppercase",
    blockId: t,
    wordOverrides: _d,
    editable: n,
    selectedKey: op,
    onWordDown: Xy,
    onWordTouchDown: Qy,
    onWordResize: Vy,
    maskId: "cook-mask-".concat(t),
    wordDelays: l,
    wordAnimClass: p,
    capSeekFor: g
  });
}


// ---- Public catalog preview: cook ----
/**
 * WhiteStair public-preview renderer branch: cook
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 54658-55218
 * Condition: e.cook
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.cook) return (0, U.jsx)("div", {
  style: {
    width: "100%",
    minHeight: "78px",
    background: "#000000",
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  children: (0, U.jsx)("span", {
    style: {
      fontFamily: "'".concat(e.fontFamily || "Archivo Black", "', sans-serif"),
      fontWeight: 900,
      fontSize: "30px",
      letterSpacing: "-0.02em",
      textTransform: "uppercase",
      lineHeight: 1,
      background: "linear-gradient(135deg, #ff9a3c, #ff3366 45%, #33ccff)",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
      color: "transparent"
    },
    children: "COOK"
  })
});

