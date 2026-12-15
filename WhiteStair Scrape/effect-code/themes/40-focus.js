/**
 * WhiteStair template effect: Focus
 * Template ID: focus
 * Catalog index: 40
 * Description: Bold uppercase line — currently-spoken word sits inside a coloured box
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.focus)
 * Production alternates:
 * - None
 * Public-preview renderer path: focus (e.focus)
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
  "fontFamily": "Inter",
  "fontSize": 38,
  "fontWeight": 800,
  "color": "#FFFFFF",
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
      "label": "Yellow",
      "focusColors": {
        "bg": "#FFE600",
        "text": "#000000",
        "base": "#FFFFFF"
      }
    },
    {
      "label": "Purple",
      "focusColors": {
        "bg": "#7C3AED",
        "text": "#FFFFFF",
        "base": "#FFFFFF"
      }
    },
    {
      "label": "Green",
      "focusColors": {
        "bg": "#22C55E",
        "text": "#000000",
        "base": "#FFFFFF"
      }
    },
    {
      "label": "Blue",
      "focusColors": {
        "bg": "#3B82F6",
        "text": "#FFFFFF",
        "base": "#FFFFFF"
      }
    },
    {
      "label": "Red",
      "focusColors": {
        "bg": "#EF4444",
        "text": "#FFFFFF",
        "base": "#FFFFFF"
      }
    },
    {
      "label": "Orange",
      "focusColors": {
        "bg": "#FB923C",
        "text": "#000000",
        "base": "#FFFFFF"
      }
    },
    {
      "label": "Pink",
      "focusColors": {
        "bg": "#EC4899",
        "text": "#FFFFFF",
        "base": "#FFFFFF"
      }
    },
    {
      "label": "Cyan",
      "focusColors": {
        "bg": "#06B6D4",
        "text": "#000000",
        "base": "#FFFFFF"
      }
    },
    {
      "label": "White",
      "focusColors": {
        "bg": "#FFFFFF",
        "text": "#000000",
        "base": "#FFFFFF"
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
  "focus": true,
  "focusColors": {
    "bg": "#FFE600",
    "text": "#000000",
    "base": "#FFFFFF"
  },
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
    "Focus"
  ],
  "id": "focus",
  "name": "Focus",
  "description": "Bold uppercase line — currently-spoken word sits inside a coloured box",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: focus ----
/**
 * WhiteStair production renderer branch: focus
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1271701-1272890
 * Condition: b.focus
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.focus) {
  const t = b.focusColors || {
      bg: "#FFE600",
      text: "#000000",
      base: "#FFFFFF"
    },
    n = t.base || b.color || "#FFFFFF",
    o = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    i = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    a = (() => {
      if (!i) return null;
      let e = null;
      return i.forEach((t, n) => (t || []).forEach((t, o) => {
        t && "number" === typeof t.start && oa >= t.start && (e = {
          li: n,
          i: o
        });
      })), e;
    })(),
    l = (e, o) => {
      const r = String(e).split(/\s+/).filter(Boolean),
        l = i && i[o] || null,
        u = [];
      if (l && l.length) {
        let e = 0,
          t = Cl(l[0]);
        for (let n = 0; n < r.length; n += 1) {
          for (; t <= 0 && e < l.length - 1;) e += 1, t = Cl(l[e]);
          u.push(e), t -= 1;
        }
      }
      return r.map((e, i) => {
        const l = !!a && a.li === o && (u.length ? u[i] === a.i : i === a.i);
        return (0, m.jsx)("span", {
          style: {
            display: "inline-block",
            padding: "0.05em 0.25em",
            borderRadius: "0.18em",
            background: l ? t.bg : "transparent",
            color: l ? t.text : n,
            textShadow: l ? "none" : "1px 1px 2px rgba(0,0,0,0.6)",
            transition: "background-color 0.08s ease, color 0.08s ease",
            marginInlineEnd: i < r.length - 1 ? "0.15em" : 0
          },
          children: e
        }, "".concat(o, "_").concat(i));
      });
    },
    u = String(e).split("\n");
  return (0, m.jsx)("span", {
    style: {
      display: "inline-block",
      lineHeight: 1.4
    },
    children: u.map((e, t) => (0, m.jsxs)(r.Fragment, {
      children: [l(e, t), t < u.length - 1 && (0, m.jsx)("br", {})]
    }, "fc_".concat(t)))
  }, o);
}


// ---- Public catalog preview: focus ----
/**
 * WhiteStair public-preview renderer branch: focus
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 60120-60717
 * Condition: e.focus
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.focus) {
  const t = e.focusColors || {
      bg: "#FFE600",
      text: "#000000",
      base: "#FFFFFF"
    },
    n = t.base || e.color || "#FFFFFF",
    u = i.slice(0, 3);
  return (0, U.jsx)("div", {
    style: {
      display: "flex",
      gap: "4px",
      flexWrap: "wrap",
      justifyContent: "center",
      fontFamily: e.fontFamily,
      fontSize: "13px",
      fontWeight: e.fontWeight || 800,
      lineHeight: 1.4
    },
    children: u.map((e, r) => {
      const i = r === D % u.length;
      return (0, U.jsx)("span", {
        style: {
          padding: "2px 6px",
          borderRadius: "4px",
          background: i ? t.bg : "transparent",
          color: i ? t.text : n,
          textShadow: i ? "none" : "1px 1px 2px rgba(0,0,0,0.6)",
          transition: "background-color 0.1s ease, color 0.1s ease"
        },
        children: c(e)
      }, r);
    })
  });
}

