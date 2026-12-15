/**
 * WhiteStair template effect: Sticker
 * Template ID: sticker
 * Catalog index: 60
 * Description: Contoured sticker — a giant hand-drawn marker word on a thick die-cut paper border with a black outline + hard shadow, smaller words tucked above/below
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.sticker)
 * Production alternates:
 * - None
 * Public-preview renderer path: sticker (e.sticker)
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
  "fontFamily": "Alfa Slab One",
  "fontSize": 60,
  "fontWeight": 400,
  "color": "#f25555",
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
  "minWordsPerChunk": 2,
  "maxWordsPerChunk": 4,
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
  "colorTemplates": [
    {
      "label": "Pink",
      "color": "#f877a5"
    },
    {
      "label": "Mint",
      "color": "#5fd4a0"
    },
    {
      "label": "Yellow",
      "color": "#ffd23f"
    },
    {
      "label": "Blue",
      "color": "#4ea8f7"
    },
    {
      "label": "Purple",
      "color": "#a86bf0"
    },
    {
      "label": "Orange",
      "color": "#ff8a4c"
    },
    {
      "label": "Red",
      "color": "#f25555"
    },
    {
      "label": "White",
      "color": "#fbfbfb"
    }
  ],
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
  "hind": false,
  "hindColors": null,
  "hindColor": null,
  "girly": false,
  "bubble": false,
  "outlineColor": null,
  "spotlight": false,
  "spotlightContextColor": null,
  "spotlightTuckColor": null,
  "sticker": true,
  "stickerPaperColor": "#f7f4ec",
  "stickerOutlineColor": "#1f1f1f",
  "stickerShadowColor": "#141414",
  "ransom": false,
  "ransomAnimate": false,
  "ransomSeed": 0,
  "tornPaper": false,
  "tornPaperColor": null,
  "tornShadowColor": null,
  "karaoke": false,
  "karaokeColors": null,
  "lineFonts": null,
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
    "Dynamic",
    "Sticker"
  ],
  "id": "sticker",
  "name": "Sticker",
  "description": "Contoured sticker — a giant hand-drawn marker word on a thick die-cut paper border with a black outline + hard shadow, smaller words tucked above/below",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: sticker ----
/**
 * WhiteStair production renderer branch: sticker
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1287123-1289378
 * Condition: b.sticker
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.sticker) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
    r = sc(t, _d, n.length) || _c(b.miniHighlightPick, n.length) || void 0,
    i = Array.isArray(null === s || void 0 === s ? void 0 : s.words) ? s.words : null,
    a = i && i.length === n.length ? i.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === s || void 0 === s ? void 0 : s.start) || 0))) : null,
    l = !f && !Ji && !pa.current,
    u = ka.width || 360,
    c = ka.height || 640,
    d = n.map((e, n) => {
      var o;
      return (null === (o = _d["".concat(t, ":").concat(n)]) || void 0 === o ? void 0 : o.color) || null;
    }),
    p = (e, n, r, i, a) => {
      var d;
      const p = "".concat(t, ":").concat(n),
        D = _d[p] || null,
        h = l && op === p,
        F = w(r, p, D, (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (d = null === s || void 0 === s ? void 0 : s.end) && void 0 !== d ? d : (null === s || void 0 === s ? void 0 : s.start) || 0, D && D.transition),
        f = D && "number" === typeof D.dx ? D.dx : 0,
        g = D && "number" === typeof D.dy ? D.dy : 0,
        x = D && "number" === typeof D.scale && D.scale > 0 ? D.scale : 1,
        y = D && "number" === typeof D.rotation ? D.rotation : 0,
        C = D && "number" === typeof D.sizeMul && D.sizeMul > 0 ? D.sizeMul : 1;
      return (0, m.jsxs)("span", {
        "data-solo-key": p,
        "data-bp-main": i ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: l ? e => Qy(e, p) : void 0,
        onTouchStart: l ? e => Qy(e, p) : void 0,
        style: (0, o.A)((0, o.A)((0, o.A)({
          display: "inline-block",
          position: "relative",
          transform: pc(f, g, x, y, u, c),
          transformOrigin: "center center"
        }, 1 !== C ? {
          fontSize: "".concat(C, "em")
        } : null), D && D.fontFamily ? {
          fontFamily: (0, It.oc)("'".concat(D.fontFamily, "', sans-serif"), r)
        } : null), {}, {
          cursor: l ? "move" : "default",
          touchAction: "none",
          outline: h ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: l ? "auto" : "none"
        }),
        children: [F || e, h && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, p),
          onTouchStart: e => Vy(e, p),
          style: {
            position: "absolute",
            right: "-9px",
            bottom: "-9px",
            width: "18px",
            height: "18px",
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
      }, a);
    };
  return (0, m.jsx)(vt.wo, {
    text: e,
    fontFamily: b.fontFamily || vt.SO,
    fillColor: b.color || vt.mO,
    paperColor: b.stickerPaperColor || vt.xg,
    outlineColor: b.stickerOutlineColor || vt.Pj,
    shadowColor: b.stickerShadowColor || vt.Vc,
    heroPick: r,
    wordDelays: a,
    wordColors: d,
    wrapWord: p
  }, t);
}


// ---- Public catalog preview: sticker ----
/**
 * WhiteStair public-preview renderer branch: sticker
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 58797-59096
 * Condition: e.sticker
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.sticker) return (0, U.jsx)("div", {
  style: {
    fontSize: "24px",
    textAlign: "center"
  },
  children: (0, U.jsx)(m.wo, {
    text: "add picture",
    fillColor: e.color || "#f877a5",
    paperColor: e.stickerPaperColor || "#f7f4ec",
    outlineColor: e.stickerOutlineColor || "#1f1f1f",
    shadowColor: e.stickerShadowColor || "#141414",
    animate: !1
  })
});

