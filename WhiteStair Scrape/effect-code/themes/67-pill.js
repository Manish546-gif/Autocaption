/**
 * WhiteStair template effect: Pill
 * Template ID: oneword-pill
 * Catalog index: 67
 * Description: Bold word inside a rounded pill badge with soft text glow
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.pillBg)
 * Production alternates:
 * - None
 * Public-preview renderer path: customTextShadow (e.customCSS&&e.customCSS.textShadow&&!e.shineColors&&!e.fusionColors)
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
  "fontSize": 52,
  "fontWeight": 800,
  "color": "#e7f3dd",
  "backgroundColor": "#000000",
  "backgroundOpacity": 0.7,
  "glowEffect": false,
  "glowColor": "#8A52BC",
  "fontBorderWidth": 0,
  "fontBorderColor": "#000000",
  "hasBackground": false,
  "position": "bottom",
  "singleLine": true,
  "fixedChunking": false,
  "minWordsPerChunk": 2,
  "maxWordsPerChunk": 3,
  "linesPerBlock": 1,
  "gapThreshold": 0.3,
  "highlightColor": null,
  "highlightMode": null,
  "animation": null,
  "boxTextColor": "#000000",
  "highlightGlowColor": null,
  "sampleWord": "TOOL",
  "gradientColors": null,
  "gradientDirection": null,
  "customCSS": {
    "textTransform": "uppercase",
    "padding": "2px 28px",
    "borderRadius": "9999px",
    "backgroundColor": "#5a6e41",
    "boxShadow": "none",
    "border": "1px solid rgba(255,255,255,0.08)",
    "textShadow": "0 0 12px rgba(231,243,221,0.4)",
    "display": "inline-block"
  },
  "slidingHighlight": false,
  "slidingHighlightColor": null,
  "slidingHighlightBg": null,
  "disableTransitions": false,
  "colorTemplates": [
    {
      "label": "Olive",
      "color": "#e7f3dd",
      "pillBg": "#5a6e41"
    },
    {
      "label": "Blue",
      "color": "#daecff",
      "pillBg": "#2b5c8f"
    },
    {
      "label": "Red",
      "color": "#ffe0e3",
      "pillBg": "#8f2b38"
    },
    {
      "label": "Purple",
      "color": "#ebdaff",
      "pillBg": "#5c2b8f"
    },
    {
      "label": "Orange",
      "color": "#ffebda",
      "pillBg": "#f6bb55"
    },
    {
      "label": "Teal",
      "color": "#dafffa",
      "pillBg": "#2b8f84"
    }
  ],
  "shineColors": null,
  "fusionColors": null,
  "tripleColors": null,
  "smooth": false,
  "smoothColors": null,
  "smoothFusion": false,
  "pillBg": "#5a6e41",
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
    "One-word",
    "Pill"
  ],
  "id": "oneword-pill",
  "name": "Pill",
  "description": "Bold word inside a rounded pill badge with soft text glow",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "oneWord"
};

// ---- Production renderer: pillBg ----
/**
 * WhiteStair production renderer branch: pillBg
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1042834-1043179
 * Condition: b.pillBg
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.pillBg) {
  const t = b.pillBg,
    n = b.customCSS || {};
  return G((0, m.jsx)("span", {
    style: {
      display: "inline-block",
      padding: n.padding || "2px 28px",
      borderRadius: "9999px",
      backgroundColor: t,
      boxShadow: n.boxShadow || "0 8px 20px rgba(0,0,0,0.5)",
      border: n.border || "1px solid rgba(255,255,255,0.08)",
      textShadow: n.textShadow,
      lineHeight: 1.2
    },
    children: H(e, 0, "pill")
  }));
}


// ---- Public catalog preview: customTextShadow ----
/**
 * WhiteStair public-preview renderer branch: customTextShadow
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 73739-74047
 * Condition: e.customCSS&&e.customCSS.textShadow&&!e.shineColors&&!e.fusionColors
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.customCSS && e.customCSS.textShadow && !e.shineColors && !e.fusionColors) return (0, U.jsx)("p", {
  style: {
    fontFamily: e.fontFamily,
    fontSize: "14px",
    fontWeight: e.fontWeight || 900,
    color: e.color,
    margin: 0,
    textShadow: e.customCSS.textShadow,
    letterSpacing: e.customCSS.letterSpacing || "normal"
  },
  children: c("this is sample")
});

