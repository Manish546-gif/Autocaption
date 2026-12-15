/**
 * WhiteStair template effect: Crazy
 * Template ID: crazy
 * Catalog index: 2
 * Description: No description supplied.
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.crazy)
 * Production alternates:
 * - None
 * Public-preview renderer path: crazy (e.crazy)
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
  "fontSize": 58,
  "fontWeight": 900,
  "color": "#FF8F00",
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
      "label": "Orange",
      "crazyColor": "#FF8F00"
    },
    {
      "label": "Blue",
      "crazyColor": "#04aefc",
      "crazyShineColor": "#3ce2ff"
    },
    {
      "label": "Cyan",
      "crazyColor": "#1cd0ff"
    },
    {
      "label": "Green",
      "crazyColor": "#33d17a"
    },
    {
      "label": "Pink",
      "crazyColor": "#ff4d9d"
    },
    {
      "label": "Purple",
      "crazyColor": "#a970ff"
    },
    {
      "label": "Red",
      "crazyColor": "#ff3b3b"
    },
    {
      "label": "Gold",
      "crazyColor": "#ffcf33"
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
  "crazy": true,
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
    "Three-word",
    "Crazy"
  ],
  "id": "crazy",
  "name": "Crazy",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: crazy ----
/**
 * WhiteStair production renderer branch: crazy
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1057407-1061954
 * Condition: b.crazy
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.crazy) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = b.crazyColor || Fn._4,
    a = b.crazyShineColor || null,
    l = b.crazySubColor || Fn.Tv,
    u = (0, Fn.xW)(i),
    c = !f && !Ji && !pa.current,
    p = ka.width || 360,
    D = ka.height || 640,
    h = (e, t) => {
      const n = String(e),
        o = rs(b, t, "capitalize");
      return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
    },
    F = String(e).split("\n"),
    x = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    y = d && d.id && "default" !== d.id && d.cssClass ? d : null,
    C = y ? y.cssClass : null,
    A = e => 1 === e ? "anim-slide-right" : "anim-slide-left";
  let k = 0;
  const B = (e, d) => {
    var F, f, B;
    if (!e) return null;
    const S = "".concat(t, ":").concat(k);
    k += 1;
    const j = _d[S] || null,
      M = r && r[d] && r[d][0] || null,
      T = M ? Math.max(0, M.start - n) : 0,
      I = c && op === S,
      z = w(e, S, j, null !== (F = M && M.start) && void 0 !== F ? F : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (f = M && M.end) && void 0 !== f ? f : null !== (B = null === s || void 0 === s ? void 0 : s.end) && void 0 !== B ? B : (null === s || void 0 === s ? void 0 : s.start) || 0, j && j.transition),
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
      X = (0, It.oc)("'".concat(q || x[d] || b.fontFamily || "Montserrat", "', 'Arial Black', sans-serif"), e);
    let V;
    if (W) {
      const t = (0, Fn.R1)(e, i, a);
      V = Y ? (0, o.A)({
        fontFamily: X,
        fontWeight: 800,
        fontSize: "".concat(1.95 * Z, "em"),
        lineHeight: .92,
        letterSpacing: "-0.055em",
        color: Y,
        WebkitTextFillColor: Y,
        filter: u,
        padding: "0 0.12em",
        paddingBottom: "0.16em",
        marginBottom: "-0.16em"
      }, (0, zt.Xr)(e)) : (0, o.A)({
        fontFamily: X,
        fontWeight: 800,
        fontSize: "".concat(1.95 * Z, "em"),
        lineHeight: .92,
        letterSpacing: "-0.055em",
        backgroundImage: t,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        filter: u,
        padding: "0 0.12em",
        paddingBottom: "0.16em",
        marginBottom: "-0.16em"
      }, (0, zt.Xr)(e));
    } else {
      const e = Y || l;
      V = (0, o.A)({
        fontFamily: X,
        fontWeight: 700,
        fontStyle: "italic",
        fontSize: "".concat(.94 * Z, "em"),
        lineHeight: 1,
        letterSpacing: "-0.015em",
        color: e,
        WebkitTextFillColor: e,
        backgroundImage: "none"
      }, pa.current ? {
        filter: (0, Fn.Mh)()
      } : {
        textShadow: "0 2px 4px rgba(0,0,0,0.95)"
      });
    }
    const $ = (0, m.jsx)("span", {
        className: N && !R ? "word-span" : void 0,
        style: Xs((0, o.A)((0, o.A)({
          display: "inline-block",
          animationDelay: "".concat(T, "s"),
          animationDuration: "0.24s"
        }, V), Q)),
        children: R ? E(h(e, d), T, O, K, v((0, o.A)((0, o.A)({}, V), ds(j)))) : h(e, d)
      }),
      J = N ? (0, m.jsx)("span", {
        className: L,
        style: {
          display: "inline-flex"
        },
        children: $
      }) : $;
    return (0, m.jsxs)("span", {
      "data-solo-key": S,
      "data-bp-main": W ? "1" : void 0,
      "data-bp-unit": "1",
      onMouseDown: c ? e => Xy(e, S) : void 0,
      style: (0, o.A)((0, o.A)({}, j && j.textCase ? {
        textTransform: "none" === j.textCase ? "none" : j.textCase
      } : null), {}, {
        display: "inline-block",
        position: "relative",
        transform: "translate(".concat(G / 100 * p, "px, ").concat(U / 100 * D, "px) scale(").concat(_, ") rotate(").concat(H, "deg)"),
        transformOrigin: "center center",
        cursor: c ? "move" : "default",
        outline: I ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
        outlineOffset: "2px",
        borderRadius: "3px",
        zIndex: j ? 2 : 1,
        pointerEvents: c ? "auto" : "none"
      }),
      children: [z, !z && (0, m.jsx)(m.Fragment, {
        children: J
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
  };
  return (0, m.jsxs)("span", {
    className: "crazy-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: .66,
      textAlign: "center"
    },
    children: [F[0] ? (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        position: "relative",
        zIndex: 1,
        marginBottom: "-0.32em"
      },
      children: B(F[0], 0)
    }) : null, F[1] ? (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        position: "relative",
        zIndex: 3
      },
      children: B(F[1], 1)
    }) : null, F[2] ? (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        position: "relative",
        zIndex: 1,
        marginTop: "-0.32em"
      },
      children: B(F[2], 2)
    }) : null]
  });
}


// ---- Public catalog preview: crazy ----
/**
 * WhiteStair public-preview renderer branch: crazy
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 29793-31185
 * Condition: e.crazy
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.crazy) {
  const t = e.crazyColor || "#FF8F00",
    n = (0, k.R1)("Single", t, e.crazyShineColor || null),
    u = (0, k.xW)(t),
    r = e.crazySubColor || "#FFFFFF",
    i = 16,
    o = "'".concat(e.fontFamily || "Montserrat", "', 'Arial Black', sans-serif"),
    a = {
      fontFamily: o,
      fontWeight: 700,
      fontStyle: "italic",
      fontSize: "0.94em",
      lineHeight: 1,
      letterSpacing: "-0.015em",
      whiteSpace: "nowrap",
      color: r,
      WebkitTextFillColor: r,
      textShadow: "0 2px 4px rgba(0,0,0,0.95)"
    },
    s = {
      fontFamily: o,
      fontWeight: 800,
      fontSize: "1.95em",
      lineHeight: .92,
      letterSpacing: "-0.055em",
      whiteSpace: "nowrap",
      backgroundImage: n,
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
      color: "transparent",
      filter: u,
      padding: "0 0.12em",
      paddingBottom: "0.16em",
      marginBottom: "-0.16em"
    };
  return (0, U.jsxs)("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: .66,
      textAlign: "center",
      fontSize: "".concat(i, "px")
    },
    children: [(0, U.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        position: "relative",
        zIndex: 1,
        marginBottom: "-0.32em"
      },
      children: (0, U.jsx)("span", {
        style: a,
        children: "Every"
      })
    }), (0, U.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        position: "relative",
        zIndex: 3
      },
      children: (0, U.jsx)("span", {
        style: s,
        children: "Single"
      })
    }), (0, U.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        position: "relative",
        zIndex: 1,
        marginTop: "-0.32em"
      },
      children: (0, U.jsx)("span", {
        style: a,
        children: "Day"
      })
    })]
  });
}

