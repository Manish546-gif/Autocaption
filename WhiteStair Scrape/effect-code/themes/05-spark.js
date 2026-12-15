/**
 * WhiteStair template effect: Spark
 * Template ID: spark
 * Catalog index: 5
 * Description: No description supplied.
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.spark)
 * Production alternates:
 * - None
 * Public-preview renderer path: spark (e.spark)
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
  "fontSize": 39,
  "fontWeight": 900,
  "color": "#9EFF12",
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
  "maxWordsPerChunk": 6,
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
      "label": "Electric Lime",
      "sparkColor": "#9EFF12"
    },
    {
      "label": "Neon Emerald",
      "sparkColor": "#10B981"
    },
    {
      "label": "Bright Mint",
      "sparkColor": "#22C55E"
    },
    {
      "label": "Cyan",
      "sparkColor": "#22D3EE"
    },
    {
      "label": "Gold",
      "sparkColor": "#FFD233"
    },
    {
      "label": "Pink",
      "sparkColor": "#FF4D9D"
    },
    {
      "label": "Orange",
      "sparkColor": "#FF8F1F"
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
  "spark": true,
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
    "Inter",
    "Playfair Display",
    "Inter"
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
    "Three-line",
    "Shine"
  ],
  "id": "spark",
  "name": "Spark",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: spark ----
/**
 * WhiteStair production renderer branch: spark
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1049069-1053439
 * Condition: b.spark
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.spark) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = b.sparkColor || gn.AD,
    a = b.sparkSubColor || gn.fx,
    l = (0, gn.nX)(i),
    u = (0, gn._7)(),
    c = Array.isArray(b.lineFonts) ? b.lineFonts : ["Inter", "Playfair Display", "Inter"],
    p = !f && !Ji && !pa.current,
    D = ka.width || 360,
    h = ka.height || 640,
    F = (e, t) => {
      const n = String(e),
        o = rs(b, t, "lowercase");
      return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
    },
    x = String(e).split("\n"),
    y = d && d.id && "default" !== d.id && d.cssClass ? d : null,
    C = y ? y.cssClass : null,
    A = e => 0 === e ? "anim-slide-down-fade" : 1 === e ? "anim-slide-left" : "anim-slide-up";
  let k = 0;
  const B = (e, d, f) => {
      var x, b, B;
      const S = "".concat(t, ":").concat(k);
      k += 1;
      const j = _d[S] || null,
        M = r && r[d] && r[d][f] || null,
        T = M ? Math.max(0, M.start - n) : 0,
        I = p && op === S,
        z = w(e, S, j, null !== (x = M && M.start) && void 0 !== x ? x : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (b = M && M.end) && void 0 !== b ? b : null !== (B = null === s || void 0 === s ? void 0 : s.end) && void 0 !== B ? B : (null === s || void 0 === s ? void 0 : s.start) || 0, j && j.transition),
        W = 1 === d;
      let L,
        P = null;
      if (j && void 0 !== j.transition) {
        if ("none" !== j.transition && "default" !== j.transition && j.transition) {
          const e = (0, Te.A5)(j.transition);
          L = e && e.cssClass ? e.cssClass : "", P = L ? e : null;
        } else L = "";
      } else L = C || A(d), P = C ? y : null;
      const N = !!L,
        R = !(!P || "char" !== P.type),
        O = P && P.delayBase || .04,
        _ = j && "number" === typeof j.scale ? j.scale : 1,
        H = j && "number" === typeof j.rotation ? j.rotation : 0,
        G = j && "number" === typeof j.dx ? j.dx : 0,
        U = j && "number" === typeof j.dy ? j.dy : 0,
        Z = j && "number" === typeof j.sizeMul ? j.sizeMul : 1,
        q = j && j.fontFamily || void 0,
        Y = j && j.color,
        K = M && Number.isFinite(Number(M.start)) ? Number(M.start) : n,
        Q = g ? {
          "--cap-delay": "".concat(K - oa, "s")
        } : null,
        X = c[d] || (W ? "Playfair Display" : "Inter"),
        V = (0, It.oc)("'".concat(q || X, "', ").concat(W ? "'Georgia', serif" : "'Helvetica Neue', sans-serif"), e);
      let $,
        J = null;
      if (W) {
        const t = (0, o.A)({
          display: "inline-block",
          fontFamily: V,
          fontWeight: 900,
          fontSize: "".concat(1.55 * Z, "em"),
          lineHeight: .92,
          letterSpacing: "-0.02em",
          backgroundImage: (0, gn.QO)(Y || i),
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: Y ? (0, gn.nX)(Y) : l,
          padding: "0 0.1em",
          paddingBottom: "0.22em",
          marginBottom: "-0.22em"
        }, (0, zt.Xr)(e));
        $ = (0, m.jsx)("span", {
          style: t,
          children: R ? E(F(e, d), T, O, K, v(t)) : F(e, d)
        });
      } else {
        const e = Y || a;
        J = {
          fontFamily: V,
          fontWeight: 600,
          fontSize: "".concat(1 * Z, "em"),
          lineHeight: 1,
          letterSpacing: "-0.03em",
          color: e,
          WebkitTextFillColor: e,
          backgroundImage: "none",
          filter: u
        };
      }
      const ee = (0, m.jsx)("span", {
          className: N && !R ? "word-span" : void 0,
          style: Xs((0, o.A)((0, o.A)({
            display: "inline-block",
            animationDelay: "".concat(T, "s")
          }, W ? null : J), Q)),
          children: W ? $ : R ? E(F(e, d), T, O, K, v(J)) : F(e, d)
        }),
        te = N ? (0, m.jsx)("span", {
          className: L,
          style: {
            display: "inline-flex"
          },
          children: ee
        }) : ee;
      return (0, m.jsxs)("span", {
        "data-solo-key": S,
        "data-bp-main": W ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: p ? e => Xy(e, S) : void 0,
        style: (0, o.A)((0, o.A)({}, j && j.textCase ? {
          textTransform: "none" === j.textCase ? "none" : j.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          marginRight: "0.22em",
          transform: "translate(".concat(G / 100 * D, "px, ").concat(U / 100 * h, "px) scale(").concat(_, ") rotate(").concat(H, "deg)"),
          transformOrigin: "center center",
          cursor: p ? "move" : "default",
          outline: I ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          zIndex: j ? 2 : 1,
          pointerEvents: p ? "auto" : "none"
        }),
        children: [z, !z && (0, m.jsx)(m.Fragment, {
          children: te
        }), I && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, S),
          style: {
            position: "absolute",
            right: "-9px",
            bottom: "-9px",
            width: "14px",
            height: "14px",
            borderRadius: "50%",
            background: "#FFFFFF",
            border: "1px solid rgba(17,24,39,0.22)",
            boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
            cursor: "se-resize",
            zIndex: 30
          },
          title: "Resize word"
        })]
      }, S);
    },
    S = e => {
      const t = x[e];
      if (!t) return null;
      const n = String(t).split(/\s+/).filter(Boolean),
        r = 1 === e,
        i = 0 === e ? {
          marginBottom: "-0.22em"
        } : 2 === e ? {
          marginTop: "-0.18em"
        } : {
          margin: "-0.20em 0"
        };
      return (0, m.jsx)("span", {
        style: (0, o.A)({
          display: "flex",
          flexWrap: "nowrap",
          whiteSpace: "nowrap",
          justifyContent: "center",
          position: "relative",
          zIndex: r ? 3 : 1
        }, i),
        children: n.map((t, n) => B(t, e, n))
      }, "sl_".concat(e));
    };
  return (0, m.jsxs)("span", {
    className: "spark-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: .72,
      textAlign: "center"
    },
    children: [S(0), S(1), S(2)]
  });
}


// ---- Public catalog preview: spark ----
/**
 * WhiteStair public-preview renderer branch: spark
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 27889-28879
 * Condition: e.spark
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.spark) {
  const t = e.sparkColor || "#9EFF12",
    n = (0, I.QO)(t),
    u = (0, I.nX)(t),
    i = e.sparkSubColor || "#FFFFFF",
    o = {
      fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
      fontWeight: 600,
      fontSize: "15px",
      whiteSpace: "nowrap",
      color: i,
      WebkitTextFillColor: i,
      filter: (0, I._7)()
    };
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: .72
    },
    children: [(0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, o), {}, {
        position: "relative",
        zIndex: 1,
        marginBottom: "-5px"
      }),
      children: "and i'll"
    }), (0, U.jsx)("span", {
      style: {
        fontFamily: "'".concat(e.fontFamily || "Playfair Display", "', Georgia, serif"),
        fontWeight: 900,
        fontSize: "26px",
        whiteSpace: "nowrap",
        padding: "0 3px",
        position: "relative",
        zIndex: 3,
        filter: u,
        letterSpacing: "-0.02em",
        backgroundImage: n,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent"
      },
      children: "send it"
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, o), {}, {
        position: "relative",
        zIndex: 1,
        marginTop: "-4px"
      }),
      children: "your way"
    })]
  });
}

