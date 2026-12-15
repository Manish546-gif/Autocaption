/**
 * WhiteStair template effect: Boxed
 * Template ID: boxed
 * Catalog index: 12
 * Description: Small lead-in word(s) above a large italic word, framed by a neon box whose borders extend across the video
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.boxed)
 * Production alternates:
 * - None
 * Public-preview renderer path: boxed (e.boxed)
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
  "fontSize": 136,
  "fontWeight": 300,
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
      "label": "Neon Green",
      "boxedColors": {
        "lineColor": "#c4ff4d",
        "boxBg": "rgba(0,0,0,0.65)",
        "line1Text": "#f0f0f0",
        "line2Top": "#ffffff",
        "line2Bottom": "#c4ff4d"
      }
    },
    {
      "label": "Neon Pink",
      "boxedColors": {
        "lineColor": "#ff4dff",
        "boxBg": "rgba(0,0,0,0.65)",
        "line1Text": "#f0f0f0",
        "line2Top": "#ffffff",
        "line2Bottom": "#ff4dff"
      }
    },
    {
      "label": "Neon Blue",
      "boxedColors": {
        "lineColor": "#4dffff",
        "boxBg": "rgba(0,0,0,0.65)",
        "line1Text": "#f0f0f0",
        "line2Top": "#ffffff",
        "line2Bottom": "#4dffff"
      }
    },
    {
      "label": "Neon White",
      "boxedColors": {
        "lineColor": "#ffffff",
        "boxBg": "rgba(0,0,0,0.65)",
        "line1Text": "#f0f0f0",
        "line2Top": "#ffffff",
        "line2Bottom": "#ffffff"
      }
    },
    {
      "label": "Orange",
      "boxedColors": {
        "lineColor": "#ff9a3c",
        "boxBg": "rgba(0,0,0,0.65)",
        "line1Text": "#f0f0f0",
        "line2Top": "#ffffff",
        "line2Bottom": "#ff9a3c"
      }
    },
    {
      "label": "Coral",
      "boxedColors": {
        "lineColor": "#ff6b6b",
        "boxBg": "rgba(0,0,0,0.65)",
        "line1Text": "#f0f0f0",
        "line2Top": "#ffffff",
        "line2Bottom": "#ff6b6b"
      }
    },
    {
      "label": "Violet",
      "boxedColors": {
        "lineColor": "#a78bfa",
        "boxBg": "rgba(0,0,0,0.65)",
        "line1Text": "#f0f0f0",
        "line2Top": "#ffffff",
        "line2Bottom": "#a78bfa"
      }
    },
    {
      "label": "Gold",
      "boxedColors": {
        "lineColor": "#ffd700",
        "boxBg": "rgba(0,0,0,0.65)",
        "line1Text": "#f0f0f0",
        "line2Top": "#ffffff",
        "line2Bottom": "#ffd700"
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
  "boxed": true,
  "boxedColors": {
    "lineColor": "#c4ff4d",
    "boxBg": "rgba(0,0,0,0.65)",
    "line1Text": "#f0f0f0",
    "line2Top": "#ffffff",
    "line2Bottom": "#c4ff4d"
  },
  "boxedSplit": true,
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
  "lineFonts": [
    "Inter",
    "Playfair Display"
  ],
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
    "Two-line",
    "Boxed"
  ],
  "id": "boxed",
  "name": "Boxed",
  "description": "Small lead-in word(s) above a large italic word, framed by a neon box whose borders extend across the video",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: boxed ----
/**
 * WhiteStair production renderer branch: boxed
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1277559-1281238
 * Condition: b.boxed
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.boxed) {
  const t = b.boxedColors || {
      lineColor: "#c4ff4d",
      boxBg: "rgba(0,0,0,0.65)",
      line1Text: "#f0f0f0",
      line2Top: "#ffffff",
      line2Bottom: "#c4ff4d"
    },
    n = El(e),
    r = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    i = vl(n, (null === s || void 0 === s ? void 0 : s.blockId) || null, _d),
    a = wl(n, i),
    l = a.small,
    u = a.large,
    c = Array.isArray(b.lineFonts) ? b.lineFonts : ["Inter", "Playfair Display"],
    d = c[0] || "Inter",
    p = c[1] || "Playfair Display",
    D = (() => {
      const e = String(t.lineColor || "#c4ff4d").replace("#", ""),
        n = 3 === e.length ? e.split("").map(e => e + e).join("") : e.padEnd(6, "0"),
        o = parseInt(n.slice(0, 2), 16) || 0,
        r = parseInt(n.slice(2, 4), 16) || 0,
        i = parseInt(n.slice(4, 6), 16) || 0;
      return "rgba(".concat(o, ", ").concat(r, ", ").concat(i, ", 0.4)");
    })();
  return (0, m.jsxs)("span", {
    className: "boxed-wrapper",
    style: (0, o.A)({
      position: "relative",
      display: "inline-block",
      padding: "10px 24px",
      boxSizing: "border-box",
      border: "1px solid ".concat(t.lineColor),
      background: t.boxBg,
      backdropFilter: pa.current ? "none" : "blur(3px)",
      WebkitBackdropFilter: pa.current ? "none" : "blur(3px)",
      boxShadow: "inset 0 0 20px rgba(0,0,0,0.8)",
      overflow: "visible",
      textAlign: "left",
      lineHeight: 1.1
    }, y(0)),
    children: [(0, m.jsx)("span", {
      "data-fit-ignore": "1",
      style: {
        position: "absolute",
        top: "-1px",
        left: "-2000px",
        right: "-2000px",
        height: "1px",
        background: t.lineColor,
        boxShadow: "0 0 8px ".concat(D),
        opacity: .7,
        zIndex: -1,
        pointerEvents: "none"
      }
    }), (0, m.jsx)("span", {
      "data-fit-ignore": "1",
      style: {
        position: "absolute",
        bottom: "-1px",
        left: "-2000px",
        right: "-2000px",
        height: "1px",
        background: t.lineColor,
        boxShadow: "0 0 8px ".concat(D),
        opacity: .7,
        zIndex: -1,
        pointerEvents: "none"
      }
    }), (0, m.jsx)("span", {
      "data-fit-ignore": "1",
      style: {
        position: "absolute",
        left: "-1px",
        top: "-2000px",
        bottom: "-2000px",
        width: "1px",
        background: t.lineColor,
        boxShadow: "0 0 8px ".concat(D),
        opacity: .7,
        zIndex: -1,
        pointerEvents: "none"
      }
    }), (0, m.jsx)("span", {
      "data-fit-ignore": "1",
      style: {
        position: "absolute",
        right: "-1px",
        top: "-2000px",
        bottom: "-2000px",
        width: "1px",
        background: t.lineColor,
        boxShadow: "0 0 8px ".concat(D),
        opacity: .7,
        zIndex: -1,
        pointerEvents: "none"
      }
    }), (0, m.jsx)("span", {
      style: {
        position: "absolute",
        top: "-2px",
        left: "-2px",
        width: "4px",
        height: "4px",
        background: t.lineColor,
        borderRadius: "50%"
      }
    }), (0, m.jsx)("span", {
      style: {
        position: "absolute",
        top: "-2px",
        right: "-2px",
        width: "4px",
        height: "4px",
        background: t.lineColor,
        borderRadius: "50%"
      }
    }), (0, m.jsx)("span", {
      style: {
        position: "absolute",
        bottom: "-2px",
        left: "-2px",
        width: "4px",
        height: "4px",
        background: t.lineColor,
        borderRadius: "50%"
      }
    }), (0, m.jsx)("span", {
      style: {
        position: "absolute",
        bottom: "-2px",
        right: "-2px",
        width: "4px",
        height: "4px",
        background: t.lineColor,
        borderRadius: "50%"
      }
    }), (0, m.jsxs)("span", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        pointerEvents: "none"
      },
      children: [l.length > 0 && (0, m.jsx)("span", {
        className: "boxed-line1",
        style: (0, o.A)({
          fontFamily: d,
          fontSize: "0.24em",
          fontWeight: 300,
          color: t.line1Text,
          letterSpacing: "0.5px",
          marginBottom: (0, zt.sp)(e) ? "0.1em" : "-0.25em",
          whiteSpace: "nowrap"
        }, y(.04)),
        children: l.join(" ")
      }, "".concat(r, "_line1")), (0, m.jsx)("span", {
        className: "boxed-line2",
        style: (0, o.A)((0, o.A)((0, o.A)({
          fontFamily: p,
          fontStyle: "italic",
          fontWeight: 600,
          fontSize: "1em",
          lineHeight: (0, zt.sp)(e) ? 1.6 : 1.1,
          backgroundImage: "linear-gradient(180deg, ".concat(t.line2Top, " 20%, ").concat(t.line2Bottom, " 100%)"),
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: "drop-shadow(0 0 10px ".concat(D, ") drop-shadow(0 0 20px ").concat(D, ")"),
          whiteSpace: "nowrap",
          display: "inline-block"
        }, (0, zt.Xr)(e, .45)), (0, zt.sp)(e) ? {
          paddingLeft: "0.12em",
          paddingRight: "0.22em",
          marginLeft: "-0.12em",
          marginRight: "-0.22em"
        } : null), y(.08)),
        children: u.join(" ")
      }, "".concat(r, "_line2"))]
    }, "".concat(r, "_content"))]
  }, r);
}


// ---- Public catalog preview: boxed ----
/**
 * WhiteStair public-preview renderer branch: boxed
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 62340-64703
 * Condition: e.boxed
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.boxed) {
  const t = e.boxedColors || {
      lineColor: "#c4ff4d",
      boxBg: "rgba(0,0,0,0.65)",
      line1Text: "#f0f0f0",
      line2Top: "#ffffff",
      line2Bottom: "#c4ff4d"
    },
    n = Array.isArray(e.lineFonts) ? e.lineFonts : ["Inter", "Playfair Display"],
    u = (() => {
      const e = String(t.lineColor || "#c4ff4d").replace("#", ""),
        n = 3 === e.length ? e.split("").map(e => e + e).join("") : e.padEnd(6, "0"),
        u = parseInt(n.slice(0, 2), 16) || 0,
        r = parseInt(n.slice(2, 4), 16) || 0,
        i = parseInt(n.slice(4, 6), 16) || 0;
      return "rgba(".concat(u, ",").concat(r, ",").concat(i, ",0.4)");
    })(),
    i = {
      position: "absolute",
      width: "3px",
      height: "3px",
      background: t.lineColor,
      borderRadius: "50%"
    };
  return (0, U.jsxs)("div", {
    style: {
      position: "relative",
      display: "inline-block",
      border: "1px solid ".concat(t.lineColor),
      background: t.boxBg,
      padding: "6px 14px 8px",
      textAlign: "left",
      lineHeight: 1.05
    },
    children: [(0, U.jsx)("span", {
      style: {
        position: "absolute",
        top: "-0.5px",
        left: "-200px",
        right: "-200px",
        height: "1px",
        background: t.lineColor,
        opacity: .7,
        boxShadow: "0 0 5px ".concat(u)
      }
    }), (0, U.jsx)("span", {
      style: {
        position: "absolute",
        bottom: "-0.5px",
        left: "-200px",
        right: "-200px",
        height: "1px",
        background: t.lineColor,
        opacity: .7,
        boxShadow: "0 0 5px ".concat(u)
      }
    }), (0, U.jsx)("span", {
      style: {
        position: "absolute",
        left: "-0.5px",
        top: "-200px",
        bottom: "-200px",
        width: "1px",
        background: t.lineColor,
        opacity: .7,
        boxShadow: "0 0 5px ".concat(u)
      }
    }), (0, U.jsx)("span", {
      style: {
        position: "absolute",
        right: "-0.5px",
        top: "-200px",
        bottom: "-200px",
        width: "1px",
        background: t.lineColor,
        opacity: .7,
        boxShadow: "0 0 5px ".concat(u)
      }
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i), {}, {
        top: "-2px",
        left: "-2px"
      })
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i), {}, {
        top: "-2px",
        right: "-2px"
      })
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i), {}, {
        bottom: "-2px",
        left: "-2px"
      })
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i), {}, {
        bottom: "-2px",
        right: "-2px"
      })
    }), (0, U.jsx)("div", {
      style: {
        fontFamily: n[0],
        fontSize: "7px",
        fontWeight: 300,
        color: t.line1Text,
        letterSpacing: "0.5px",
        marginBottom: "-1px",
        whiteSpace: "nowrap"
      },
      children: c("this is sample")
    }), (0, U.jsx)("div", {
      style: {
        fontFamily: n[1],
        fontStyle: "italic",
        fontWeight: 600,
        fontSize: "20px",
        lineHeight: 1.05,
        backgroundImage: "linear-gradient(180deg, ".concat(t.line2Top, " 20%, ").concat(t.line2Bottom, " 100%)"),
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        filter: "drop-shadow(0 0 4px ".concat(u, ")"),
        whiteSpace: "nowrap"
      },
      children: c("text")
    })]
  });
}

