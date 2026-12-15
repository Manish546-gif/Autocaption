/**
 * WhiteStair template effect: Spotlight
 * Template ID: spotlight
 * Catalog index: 59
 * Description: Kinetic SaaS-reel layout — one giant hero word with the other words scattered around it (top/bottom rows + vertical side accents)
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.spotlight)
 * Production alternates:
 * - None
 * Public-preview renderer path: spotlight (e.spotlight)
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
  "fontSize": 81,
  "fontWeight": 900,
  "color": "#8af7ff",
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
  "minWordsPerChunk": 4,
  "maxWordsPerChunk": 5,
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
      "label": "Aqua",
      "color": "#8af7ff",
      "spotlightContextColor": "#ffffff"
    },
    {
      "label": "Blue",
      "color": "#2864f1",
      "spotlightContextColor": "#ffffff"
    },
    {
      "label": "Ink",
      "color": "#15191f",
      "spotlightContextColor": "#2864f1"
    },
    {
      "label": "Pink",
      "color": "#ff4d8d",
      "spotlightContextColor": "#15191f"
    },
    {
      "label": "Green",
      "color": "#16a34a",
      "spotlightContextColor": "#15191f"
    },
    {
      "label": "Orange",
      "color": "#f97316",
      "spotlightContextColor": "#15191f"
    },
    {
      "label": "Purple",
      "color": "#7c3aed",
      "spotlightContextColor": "#15191f"
    },
    {
      "label": "Red",
      "color": "#ef4444",
      "spotlightContextColor": "#15191f"
    },
    {
      "label": "White",
      "color": "#ffffff",
      "spotlightContextColor": "#2864f1"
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
  "spotlight": true,
  "spotlightContextColor": "#ffffff",
  "spotlightTuckColor": "#ffffff",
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
  "textCase": "capitalize",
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
    "Spotlight"
  ],
  "id": "spotlight",
  "name": "Spotlight",
  "description": "Kinetic SaaS-reel layout — one giant hero word with the other words scattered around it (top/bottom rows + vertical side accents)",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: spotlight ----
/**
 * WhiteStair production renderer branch: spotlight
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1284893-1287123
 * Condition: b.spotlight
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.spotlight) {
  const t = b.color || Et.Yb,
    n = b.spotlightContextColor || Et.z,
    r = b.spotlightTuckColor || Et.zv,
    i = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    a = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
    l = sc(i, _d, a.length) || _c(b.miniHighlightPick, a.length) || void 0,
    u = Array.isArray(null === s || void 0 === s ? void 0 : s.words) ? s.words : null,
    c = u && u.length === a.length ? u.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === s || void 0 === s ? void 0 : s.start) || 0))) : null,
    d = !f && !Ji && !pa.current,
    p = ka.width || 360,
    D = ka.height || 640,
    h = (e, t, n, r, a) => {
      var l;
      const u = "".concat(i, ":").concat(t),
        c = _d[u] || null,
        h = d && op === u,
        F = w(n, u, c, (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (l = null === s || void 0 === s ? void 0 : s.end) && void 0 !== l ? l : (null === s || void 0 === s ? void 0 : s.start) || 0, c && c.transition),
        f = c && "number" === typeof c.dx ? c.dx : 0,
        g = c && "number" === typeof c.dy ? c.dy : 0,
        x = c && "number" === typeof c.scale && c.scale > 0 ? c.scale : 1,
        y = c && "number" === typeof c.rotation ? c.rotation : 0,
        C = c && "number" === typeof c.sizeMul && c.sizeMul > 0 ? c.sizeMul : 1;
      return (0, m.jsxs)("span", {
        "data-solo-key": u,
        "data-bp-main": r ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: d ? e => Qy(e, u) : void 0,
        onTouchStart: d ? e => Qy(e, u) : void 0,
        style: (0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)({
          display: "inline-block",
          position: "relative",
          transform: pc(f, g, x, y, p, D),
          transformOrigin: "center center"
        }, 1 !== C ? {
          fontSize: "".concat(C, "em")
        } : null), c && c.color ? {
          color: c.color,
          WebkitTextFillColor: c.color
        } : null), c && c.fontFamily ? {
          fontFamily: (0, It.oc)("'".concat(c.fontFamily, "', sans-serif"), n)
        } : null), c && c.textCase ? {
          textTransform: "none" === c.textCase ? "none" : c.textCase
        } : null), {}, {
          cursor: d ? "move" : "default",
          touchAction: "none",
          outline: h ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: d ? "auto" : "none"
        }),
        children: [F || e, h && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, u),
          onTouchStart: e => Vy(e, u),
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
  return (0, m.jsx)(Et.rU, {
    text: e,
    heroColor: t,
    contextColor: n,
    tuckColor: r,
    heroPick: l,
    wordDelays: c,
    wrapWord: h
  }, i);
}


// ---- Public catalog preview: spotlight ----
/**
 * WhiteStair public-preview renderer branch: spotlight
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 58117-58797
 * Condition: e.spotlight
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.spotlight) {
  const t = e.color || "#2864f1",
    n = e.spotlightContextColor || "#15191f";
  return (0, U.jsxs)("div", {
    style: {
      position: "relative",
      display: "inline-block",
      fontFamily: e.fontFamily,
      textAlign: "center",
      lineHeight: .9
    },
    children: [(0, U.jsx)("div", {
      style: {
        fontSize: "7px",
        fontWeight: 800,
        color: n,
        textTransform: "capitalize",
        letterSpacing: "-0.3px",
        marginBottom: "-1px"
      },
      children: "make your"
    }), (0, U.jsx)("div", {
      style: {
        fontSize: "27px",
        fontWeight: 900,
        color: t,
        textTransform: "capitalize",
        letterSpacing: "-1.5px",
        lineHeight: .85
      },
      children: "reel"
    }), (0, U.jsx)("div", {
      style: {
        fontSize: "7px",
        fontWeight: 800,
        color: n,
        textTransform: "capitalize",
        letterSpacing: "-0.3px",
        marginTop: "-1px"
      },
      children: "go viral"
    })]
  });
}

