/**
 * WhiteStair template effect: Karaoke
 * Template ID: karaoke-classic
 * Catalog index: 42
 * Description: Single line with a pill background — words fade in as they are spoken
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.karaoke)
 * Production alternates:
 * - None
 * Public-preview renderer path: karaoke (e.karaoke)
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
  "fontSize": 36,
  "fontWeight": 800,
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
      "label": "Light",
      "karaokeColors": {
        "active": "#000000",
        "bg": "rgba(235,235,235,0.85)"
      }
    },
    {
      "label": "Dark",
      "karaokeColors": {
        "active": "#ffffff",
        "bg": "rgba(40,40,40,0.85)"
      }
    },
    {
      "label": "Yellow",
      "karaokeColors": {
        "active": "#000000",
        "bg": "rgba(255,204,0,0.9)"
      }
    },
    {
      "label": "Blue",
      "karaokeColors": {
        "active": "#ffffff",
        "bg": "rgba(0,102,204,0.85)"
      }
    },
    {
      "label": "Mint",
      "karaokeColors": {
        "active": "#06281c",
        "bg": "rgba(167,243,208,0.92)"
      }
    },
    {
      "label": "Pink",
      "karaokeColors": {
        "active": "#5c0735",
        "bg": "rgba(251,207,232,0.92)"
      }
    },
    {
      "label": "Purple",
      "karaokeColors": {
        "active": "#ffffff",
        "bg": "rgba(124,58,237,0.9)"
      }
    },
    {
      "label": "Red",
      "karaokeColors": {
        "active": "#ffffff",
        "bg": "rgba(220,38,38,0.9)"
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
  "karaoke": true,
  "karaokeColors": {
    "active": "#000000",
    "bg": "rgba(235,235,235,0.85)"
  },
  "lineFonts": null,
  "textCase": "lowercase",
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
    "Single-line",
    "Karaoke"
  ],
  "id": "karaoke-classic",
  "name": "Karaoke",
  "description": "Single line with a pill background — words fade in as they are spoken",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: karaoke ----
/**
 * WhiteStair production renderer branch: karaoke
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1043598-1044763
 * Condition: b.karaoke
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.karaoke) {
  const t = b.karaokeColors || {
      active: "#000000",
      bg: "rgba(235,235,235,0.85)"
    },
    n = (e => {
      const t = String(e || "#000000").replace("#", ""),
        n = 3 === t.length ? t.split("").map(e => e + e).join("") : t.padEnd(6, "0"),
        o = parseInt(n.slice(0, 2), 16),
        r = parseInt(n.slice(2, 4), 16),
        i = parseInt(n.slice(4, 6), 16);
      return "rgba(".concat(o, ", ").concat(r, ", ").concat(i, ", 0.15)");
    })(t.active),
    o = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    i = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    a = (e, o) => {
      const r = String(e).split(/\s+/).filter(Boolean),
        a = i && i[o] || [];
      return r.map((e, i) => {
        const l = a[i],
          u = !!l && oa >= l.start;
        return (0, m.jsx)("span", {
          style: {
            color: u ? t.active : n,
            transition: "color 0.15s ease-out",
            marginInlineEnd: i < r.length - 1 ? "0.35em" : 0
          },
          children: e
        }, "".concat(o, "_").concat(i));
      });
    },
    l = String(e).split("\n");
  return (0, m.jsx)("span", {
    style: {
      background: t.bg,
      padding: "0.25em 0.55em",
      borderRadius: "0.45em",
      backdropFilter: pa.current ? "none" : "blur(8px)",
      WebkitBackdropFilter: pa.current ? "none" : "blur(8px)",
      display: "inline-block",
      boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      lineHeight: 1.25
    },
    children: l.map((e, t) => (0, m.jsxs)(r.Fragment, {
      children: [a(e, t), t < l.length - 1 && (0, m.jsx)("br", {})]
    }, "kl_".concat(t)))
  }, o);
}


// ---- Public catalog preview: karaoke ----
/**
 * WhiteStair public-preview renderer branch: karaoke
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 59729-60120
 * Condition: e.karaoke
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.karaoke) {
  const t = e.karaokeColors || {
    active: "#000000",
    bg: "rgba(235,235,235,0.85)"
  };
  return (0, U.jsx)("div", {
    style: {
      background: t.bg,
      borderRadius: "999px",
      padding: "4px 10px",
      fontFamily: e.fontFamily,
      fontSize: "11px",
      fontWeight: e.fontWeight || 800
    },
    children: i.slice(0, 3).map((e, n) => (0, U.jsx)("span", {
      style: {
        color: n <= D ? t.active : "".concat(t.active, "55"),
        marginRight: n < 2 ? "4px" : 0
      },
      children: c(e)
    }, n))
  });
}

