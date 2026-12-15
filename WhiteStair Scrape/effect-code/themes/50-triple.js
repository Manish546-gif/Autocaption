/**
 * WhiteStair template effect: Triple
 * Template ID: triple
 * Catalog index: 50
 * Description: Three-line: small white top, highlighted middle block, small white bottom
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.tripleColors)
 * Production alternates:
 * - None
 * Public-preview renderer path: tripleColors (e.tripleColors)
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
  "fontFamily": "Outfit",
  "fontSize": 46,
  "fontWeight": 900,
  "color": "#000000",
  "backgroundColor": "#000000",
  "backgroundOpacity": 0.7,
  "glowEffect": false,
  "glowColor": "#8A52BC",
  "fontBorderWidth": 0,
  "fontBorderColor": "#000000",
  "hasBackground": false,
  "position": "bottom",
  "singleLine": true,
  "fixedChunking": true,
  "minWordsPerChunk": 1,
  "maxWordsPerChunk": 3,
  "linesPerBlock": 3,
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
  "colorTemplates": [
    {
      "label": "Green",
      "tripleColors": {
        "bg": "#b7ff29",
        "text": "#000000"
      }
    },
    {
      "label": "Yellow",
      "tripleColors": {
        "bg": "#ffd000",
        "text": "#000000"
      }
    },
    {
      "label": "Cyan",
      "tripleColors": {
        "bg": "#00f0ff",
        "text": "#000000"
      }
    },
    {
      "label": "Magenta",
      "tripleColors": {
        "bg": "#ff0055",
        "text": "#ffffff"
      }
    },
    {
      "label": "White",
      "tripleColors": {
        "bg": "#ffffff",
        "text": "#000000"
      }
    },
    {
      "label": "Red",
      "tripleColors": {
        "bg": "#ff2a2a",
        "text": "#ffffff"
      }
    },
    {
      "label": "Blue",
      "tripleColors": {
        "bg": "#2a75ff",
        "text": "#ffffff"
      }
    },
    {
      "label": "Orange",
      "tripleColors": {
        "bg": "#ff8c00",
        "text": "#000000"
      }
    },
    {
      "label": "Purple",
      "tripleColors": {
        "bg": "#a22aff",
        "text": "#ffffff"
      }
    }
  ],
  "shineColors": null,
  "fusionColors": null,
  "tripleColors": {
    "bg": "#b7ff29",
    "text": "#000000"
  },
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
    "Three-line",
    "Triple"
  ],
  "id": "triple",
  "name": "Triple",
  "description": "Three-line: small white top, highlighted middle block, small white bottom",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: tripleColors ----
/**
 * WhiteStair production renderer branch: tripleColors
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1041516-1042834
 * Condition: b.tripleColors
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.tripleColors) {
  const t = b.tripleColors,
    n = String(e).split("\n").filter(e => void 0 !== e);
  let r = "",
    i = "",
    a = "";
  if (n.length >= 3) {
    var J = [n[0], n[1], n[2]];
    r = J[0], i = J[1], a = J[2];
  } else if (2 === n.length) {
    var ee = (0, l.A)(n, 2);
    r = ee[0], i = ee[1];
  } else 1 === n.length && (i = n[0]);
  const u = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    s = t => (0, It.oc)(u[t], e, b.fontFamily),
    c = (0, zt.sp)(e),
    d = {
      display: "inline-block",
      color: "#FFFFFF",
      WebkitTextFillColor: "#FFFFFF",
      fontSize: "50%",
      fontWeight: 700,
      letterSpacing: "0.04em",
      lineHeight: c ? 1.2 : 1
    };
  return G((0, m.jsxs)("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1,
      gap: c ? "0.1em" : "0.08em"
    },
    children: [r ? (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({}, d), {}, {
        fontFamily: s(0)
      }, is(b, 0)),
      children: H(r, 0, "tr")
    }) : (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({}, d), {}, {
        visibility: "hidden"
      }),
      children: "\xa0"
    }), (0, m.jsx)("span", {
      style: (0, o.A)({
        display: "inline-block",
        background: t.bg,
        color: t.text,
        WebkitTextFillColor: t.text,
        padding: c ? "0.14em 0.45em" : "0.1em 0.45em",
        fontSize: "1em",
        fontWeight: 900,
        letterSpacing: "-0.02em",
        lineHeight: c ? 1.25 : 1.1,
        fontFamily: s(1)
      }, is(b, 1)),
      children: i ? H(i, 1, "tr") : "\xa0"
    }), a ? (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({}, d), {}, {
        fontFamily: s(2)
      }, is(b, 2)),
      children: H(a, 2, "tr")
    }) : (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({}, d), {}, {
        visibility: "hidden"
      }),
      children: "\xa0"
    })]
  }));
}


// ---- Public catalog preview: tripleColors ----
/**
 * WhiteStair public-preview renderer branch: tripleColors
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 68761-69201
 * Condition: e.tripleColors
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.tripleColors) {
  const t = e.tripleColors;
  return (0, U.jsxs)("div", {
    style: {
      fontFamily: e.fontFamily,
      color: "#FFFFFF",
      fontSize: "9px",
      fontWeight: e.fontWeight || 800,
      textAlign: "center",
      lineHeight: 1.3
    },
    children: [(0, U.jsx)("div", {
      children: c("this is")
    }), (0, U.jsx)("div", {
      style: {
        background: t.bg,
        color: t.text,
        padding: "1px 6px",
        borderRadius: "3px",
        display: "inline-block",
        margin: "1px 0"
      },
      children: c("sample")
    }), (0, U.jsx)("div", {
      children: c("text now")
    })]
  });
}

