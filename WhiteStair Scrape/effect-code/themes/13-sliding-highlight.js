/**
 * WhiteStair template effect: Sliding Highlight
 * Template ID: dynamic-sliding-highlight
 * Catalog index: 13
 * Description: Gold highlight sliding over white text
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.slidingHighlight)
 * Production alternates:
 * - None
 * Public-preview renderer path: slidingHighlight (e.slidingHighlight)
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
  "fontSize": 40,
  "fontWeight": 800,
  "color": "#ffffff",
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
  "minWordsPerChunk": 2,
  "maxWordsPerChunk": 3,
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
  "customCSS": {
    "letterSpacing": "-1px"
  },
  "slidingHighlight": true,
  "slidingHighlightColor": "#f5c451",
  "slidingHighlightBg": "rgba(247, 213, 137, 0.35)",
  "disableTransitions": true,
  "colorTemplates": [
    {
      "label": "Green",
      "slidingHighlightColors": {
        "text": "#2f8f68",
        "color": "#63c69f",
        "bg": "rgba(144, 219, 187, 0.35)"
      }
    },
    {
      "label": "Blue",
      "slidingHighlightColors": {
        "text": "#2167a8",
        "color": "#4fa3e3",
        "bg": "rgba(125, 181, 235, 0.35)"
      }
    },
    {
      "label": "Pink",
      "slidingHighlightColors": {
        "text": "#b92d5d",
        "color": "#e879a5",
        "bg": "rgba(244, 164, 192, 0.35)"
      }
    },
    {
      "label": "Purple",
      "slidingHighlightColors": {
        "text": "#6d44d4",
        "color": "#a78bfa",
        "bg": "rgba(186, 168, 246, 0.35)"
      }
    },
    {
      "label": "Gold",
      "slidingHighlightColors": {
        "text": "#b8860b",
        "color": "#f5c451",
        "bg": "rgba(247, 213, 137, 0.35)"
      }
    },
    {
      "label": "Coral",
      "slidingHighlightColors": {
        "text": "#d23f2d",
        "color": "#ff7a6b",
        "bg": "rgba(255, 168, 158, 0.35)"
      }
    },
    {
      "label": "Cyan",
      "slidingHighlightColors": {
        "text": "#1899ab",
        "color": "#4dd0e1",
        "bg": "rgba(128, 220, 232, 0.35)"
      }
    },
    {
      "label": "White",
      "slidingHighlightColors": {
        "text": "#6b7280",
        "color": "#e5e7eb",
        "bg": "rgba(229, 231, 235, 0.30)"
      }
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
    "Single-line",
    "Highlight"
  ],
  "id": "dynamic-sliding-highlight",
  "name": "Sliding Highlight",
  "description": "Gold highlight sliding over white text",
  "slidingHighlightText": "#ffffff",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: slidingHighlight ----
/**
 * WhiteStair production renderer branch: slidingHighlight
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1043179-1043598
 * Condition: b.slidingHighlight
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.slidingHighlight) {
  const t = b.slidingHighlightColor || "#63c69f",
    n = b.slidingHighlightBg || "rgba(144, 219, 187, 0.35)",
    o = b.slidingHighlightText || b.color || "#8b928f",
    r = (null === s || void 0 === s ? void 0 : s.blockId) || "none";
  return (0, m.jsxs)("span", {
    className: "sliding-highlight-wrapper",
    style: {
      color: o,
      WebkitTextFillColor: o
    },
    children: [(0, m.jsx)("div", {
      className: "sliding-highlight-box",
      style: {
        "--sh-color": t,
        "--sh-bg": n
      }
    }), e]
  }, r);
}


// ---- Public catalog preview: slidingHighlight ----
/**
 * WhiteStair public-preview renderer branch: slidingHighlight
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 70864-71397
 * Condition: e.slidingHighlight
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.slidingHighlight) {
  const u = e.slidingHighlightColor || "#63c69f",
    r = e.slidingHighlightBg || "rgba(144, 219, 187, 0.35)";
  return (0, U.jsxs)("div", {
    className: "sliding-highlight-wrapper",
    style: {
      position: "relative",
      display: "inline-block",
      padding: "2px 8px",
      fontFamily: e.fontFamily,
      fontSize: "14px",
      fontWeight: 800,
      color: e.color || "#8b928f",
      letterSpacing: "-0.5px",
      whiteSpace: "nowrap",
      lineHeight: 1.25
    },
    children: [(0, U.jsx)("div", {
      className: "sliding-highlight-box preview-size",
      style: {
        "--sh-color": u,
        "--sh-bg": r
      }
    }), c("this is sample")]
  }, t ? n : "idle");
}

