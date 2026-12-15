/**
 * WhiteStair template effect: Notification
 * Template ID: notification
 * Catalog index: 43
 * Description: iOS-style notification banner — pick any social/app icon (Instagram, WhatsApp, Snapchat, Phone, Email, LinkedIn, Facebook, Messages)
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.notificationBanner)
 * Production alternates:
 * - None
 * Public-preview renderer path: notificationBanner (e.notificationBanner)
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
  "fontFamily": "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif",
  "fontSize": 16,
  "fontWeight": 400,
  "color": "#111111",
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
  "notificationBanner": true,
  "notifAppType": "instagram",
  "notifSenderName": null,
  "notifDefaultTransition": "notif-slide-down",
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
    "Notification",
    "Social"
  ],
  "id": "notification",
  "name": "Notification",
  "description": "iOS-style notification banner — pick any social/app icon (Instagram, WhatsApp, Snapchat, Phone, Email, LinkedIn, Facebook, Messages)",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: notificationBanner ----
/**
 * WhiteStair production renderer branch: notificationBanner
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1293767-1294749
 * Condition: b.notificationBanner
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.notificationBanner) {
  const t = (0, Tn.Hm)(b.notifAppType || "instagram"),
    n = b.notifSenderName || t.appName,
    o = (null === s || void 0 === s ? void 0 : s.blockId) && F[s.blockId] || b.notifDefaultTransition || "notif-slide-down",
    r = (0, Te.A5)(o),
    i = (null === r || void 0 === r ? void 0 : r.cssClass) || "anim-notif-slide-down",
    a = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    l = "".concat(a, "_").concat(o),
    u = t.gradient ? {
      background: t.gradient
    } : {
      background: t.bg
    };
  return (0, m.jsxs)("div", {
    className: "notif-wrapper ".concat(i),
    style: y(.05) || void 0,
    children: [(0, m.jsx)("div", {
      className: "notif-icon-tile",
      style: u,
      children: (0, m.jsx)("svg", {
        viewBox: t.viewBox,
        xmlns: "http://www.w3.org/2000/svg",
        fill: t.fg,
        children: (0, m.jsx)("path", {
          d: t.path
        })
      })
    }), (0, m.jsxs)("div", {
      className: "notif-body",
      children: [(0, m.jsxs)("div", {
        className: "notif-row-top",
        children: [(0, m.jsx)("span", {
          className: "notif-sender",
          children: n
        }), (0, m.jsx)("span", {
          className: "notif-time",
          children: "now"
        })]
      }), (0, m.jsx)("span", {
        className: "notif-text",
        children: e
      })]
    })]
  }, l);
}


// ---- Public catalog preview: notificationBanner ----
/**
 * WhiteStair public-preview renderer branch: notificationBanner
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 69201-70864
 * Condition: e.notificationBanner
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.notificationBanner) {
  const t = (0, o.Hm)(e.notifAppType || "instagram"),
    n = e.notifSenderName || t.appName,
    u = t.gradient || t.bg;
  return (0, U.jsxs)("div", {
    style: {
      display: "inline-grid",
      gridTemplateColumns: "auto 1fr",
      gap: "5px",
      alignItems: "start",
      background: "rgba(255,255,255,0.82)",
      backdropFilter: "blur(10px)",
      WebkitBackdropFilter: "blur(10px)",
      borderRadius: "7px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.18), inset 0 0 0 1px rgba(255,255,255,0.55)",
      padding: "5px 6px 5px 5px",
      minWidth: "110px",
      maxWidth: "140px",
      textAlign: "left",
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    children: [(0, U.jsx)("div", {
      style: {
        width: "16px",
        height: "16px",
        borderRadius: "4px",
        background: u,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        flexShrink: 0,
        boxShadow: "0 1px 2px rgba(0,0,0,0.12)"
      },
      children: (0, U.jsx)("svg", {
        viewBox: t.viewBox,
        fill: t.fg,
        xmlns: "http://www.w3.org/2000/svg",
        style: {
          width: "65%",
          height: "65%",
          display: "block"
        },
        children: (0, U.jsx)("path", {
          d: t.path
        })
      })
    }), (0, U.jsxs)("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        minWidth: 0
      },
      children: [(0, U.jsxs)("div", {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: "4px"
        },
        children: [(0, U.jsx)("span", {
          style: {
            fontSize: "6.5px",
            fontWeight: 700,
            color: "rgba(0,0,0,0.85)",
            letterSpacing: "0.3px",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
          },
          children: n
        }), (0, U.jsx)("span", {
          style: {
            fontSize: "6px",
            fontWeight: 400,
            color: "rgba(0,0,0,0.4)",
            flexShrink: 0
          },
          children: "now"
        })]
      }), (0, U.jsx)("span", {
        style: {
          fontSize: "8px",
          fontWeight: 500,
          color: "rgba(0,0,0,0.92)",
          lineHeight: 1.25,
          marginTop: "1px",
          wordWrap: "break-word"
        },
        children: c("this is sample text now")
      })]
    })]
  });
}

