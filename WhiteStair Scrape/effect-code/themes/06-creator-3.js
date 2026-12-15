/**
 * WhiteStair template effect: Creator 3
 * Template ID: creator-3
 * Catalog index: 6
 * Description: Two-word caption — big glowing green gradient main word with a cursive white subtitle word below
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.creator3)
 * Production alternates:
 * - None
 * Public-preview renderer path: creator3 (e.creator3)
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
  "fontFamily": "Playfair Display",
  "fontSize": 78,
  "fontWeight": 900,
  "color": "#76ff03",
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
  "maxWordsPerChunk": 2,
  "linesPerBlock": 2,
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
  "creator3": true,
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
  "lineFonts": [
    "Playfair Display",
    "Allura"
  ],
  "textCase": "lowercase",
  "popupChat": false,
  "popupChatColor": null,
  "popupChatDirection": "right",
  "notificationBanner": false,
  "notifAppType": "whatsapp",
  "notifSenderName": null,
  "notifDefaultTransition": "slide-up",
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
    "Two-word",
    "Creator"
  ],
  "id": "creator-3",
  "name": "Creator 3",
  "description": "Two-word caption — big glowing green gradient main word with a cursive white subtitle word below",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: creator3 ----
/**
 * WhiteStair production renderer branch: creator3
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1099194-1102035
 * Condition: b.creator3
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.creator3) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = String(e).split("\n"),
    a = b.creator3Color || "#76ff03",
    l = b.creator3SubColor || cn.nK,
    u = (0, cn.Tf)(a),
    c = (0, cn.Dy)(a),
    p = (e, t) => {
      const n = String(e),
        o = rs(b, t, "lowercase");
      return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
    },
    D = d && d.id && "default" !== d.id ? d : (0, Te.A5)(b.notifDefaultTransition || "slide-up"),
    h = D && D.cssClass ? D.cssClass : "",
    F = !(!D || "char" !== D.type),
    f = D && D.delayBase || .04,
    x = e => {
      const t = _d[e];
      if (t && void 0 !== t.transition) {
        if ("none" === t.transition || "default" === t.transition || !t.transition) return {
          cls: "",
          anim: !1
        };
        const e = (0, Te.A5)(t.transition),
          n = e && e.cssClass;
        return {
          cls: n ? e.cssClass : "",
          anim: !!n,
          char: !!n && "char" === e.type,
          step: e && e.delayBase || .04
        };
      }
      return {
        cls: h,
        anim: !!h,
        char: F,
        step: f
      };
    },
    y = (e, i) => {
      if (!e) return null;
      const a = "".concat(t, ":").concat(i),
        s = _d[a] || null,
        d = r && r[i] && r[i][0] || null,
        D = d ? Math.max(0, d.start - n) : 0,
        h = x(a),
        F = h.cls,
        f = h.anim,
        y = h.char,
        C = h.step,
        A = s && s.fontFamily || void 0,
        w = 0 === i,
        k = d && Number.isFinite(Number(d.start)) ? Number(d.start) : n,
        B = g ? {
          "--cap-delay": "".concat(k - oa, "s")
        } : null,
        S = Array.isArray(b.lineFonts) ? b.lineFonts : [],
        j = w ? (0, o.A)({
          fontFamily: (0, It.oc)("'".concat(A || S[0] || b.fontFamily || "Playfair Display", "', 'Times New Roman', serif"), e),
          fontWeight: 900,
          fontSize: "1em",
          lineHeight: 1.05,
          backgroundImage: u,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: c,
          padding: "0 0.12em",
          paddingBottom: "0.18em",
          marginBottom: "-0.18em"
        }, (0, zt.Xr)(e)) : (0, o.A)({
          fontFamily: (0, It.oc)("'".concat(A || S[1] || "Allura", "', cursive"), e),
          fontWeight: 400,
          fontSize: "0.72em",
          lineHeight: 1,
          color: l,
          WebkitTextFillColor: l,
          backgroundImage: "none"
        }, pa.current ? {
          filter: "drop-shadow(0 0 3px rgba(255,255,255,0.35)) drop-shadow(2px 2px 4px rgba(0,0,0,0.8))"
        } : {
          textShadow: "0 0 4px rgba(255,255,255,0.35), 2px 2px 4px rgba(0,0,0,0.8)"
        }),
        M = (0, m.jsx)("span", {
          className: f && !y ? "word-span" : void 0,
          style: Xs((0, o.A)((0, o.A)((0, o.A)({
            display: "inline-block",
            animationDelay: "".concat(D, "s")
          }, j), ds(s)), B)),
          children: y ? E(p(e, i), D, C, n + D, v((0, o.A)((0, o.A)({}, j), ds(s)))) : p(e, i)
        });
      return (0, m.jsx)("span", {
        "data-bp-main": w ? "1" : void 0,
        "data-bp-unit": "1",
        style: {
          display: "inline-block",
          position: "relative",
          pointerEvents: "none"
        },
        children: f ? (0, m.jsx)("span", {
          className: F,
          style: {
            display: "inline-flex"
          },
          children: M
        }) : M
      }, a);
    };
  return (0, m.jsxs)("span", {
    className: "creator3-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: .8
    },
    children: [(0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: y(i[0] || "", 0)
    }), void 0 !== i[1] && "" !== i[1] && (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        marginTop: "-0.74em"
      },
      children: y(i[1], 1)
    })]
  });
}


// ---- Public catalog preview: creator3 ----
/**
 * WhiteStair public-preview renderer branch: creator3
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 32125-33025
 * Condition: e.creator3
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.creator3) {
  const t = (0, S.Tf)(e.creator3Color || "#76ff03"),
    n = (0, S.Dy)(e.creator3Color || "#76ff03");
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1
    },
    children: [(0, U.jsx)("span", {
      style: {
        fontFamily: "'".concat(e.fontFamily || "Playfair Display", "', 'Times New Roman', serif"),
        fontWeight: 900,
        fontSize: "25px",
        whiteSpace: "nowrap",
        padding: "0 3px",
        filter: n,
        backgroundImage: t,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent"
      },
      children: "captions"
    }), (0, U.jsx)("span", {
      style: {
        fontFamily: "'Allura', cursive",
        fontSize: "19px",
        whiteSpace: "nowrap",
        marginTop: "-10px",
        backgroundImage: "linear-gradient(180deg, #ffffff 0%, #d0d0d0 100%)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        filter: "drop-shadow(1px 1px 2px rgba(0,0,0,0.8))"
      },
      children: "styles"
    })]
  });
}

