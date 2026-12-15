/**
 * WhiteStair template effect: Creator 2
 * Template ID: creator-2
 * Catalog index: 34
 * Description: Two-line caption — big colour title (gradient + diagonal shine + glow, editable colour) over a small white subtitle
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.creator2)
 * Production alternates:
 * - None
 * Public-preview renderer path: creator2 (e.creator2)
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
  "fontFamily": "Kanit",
  "fontSize": 46,
  "fontWeight": 700,
  "color": "#ffffff",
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
  "maxWordsPerChunk": 4,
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
  "creator2": true,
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
  "textCase": "none",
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
    "Creator"
  ],
  "id": "creator-2",
  "name": "Creator 2",
  "description": "Two-line caption — big colour title (gradient + diagonal shine + glow, editable colour) over a small white subtitle",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: creator2 ----
/**
 * WhiteStair production renderer branch: creator2
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1245292-1251003
 * Condition: b.creator2
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.creator2) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = !f && !Ji && !pa.current,
    a = String(e).split("\n"),
    l = b.creator2Color || "#1cd0ff",
    u = b.creator2SubColor || jt.Yf,
    c = (0, jt.fI)(l),
    p = (0, jt.yg)(l),
    D = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    h = D[0] || b.fontFamily || "Kanit",
    F = D[1] || "Montserrat",
    g = (e, t, n) => {
      const o = String(e),
        r = rs(b, n, "none");
      return "uppercase" === r ? o.toUpperCase() : "lowercase" === r ? o.toLowerCase() : "capitalize" === r ? o.replace(/\b\w/g, e => e.toUpperCase()) : t ? o.replace(/\S+/g, e => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()) : o;
    },
    x = d && "default" !== d.id && d.cssClass ? d : null,
    C = x ? x.cssClass : "",
    A = !(!x || "char" !== x.type),
    k = x && x.delayBase || .04,
    B = (e, t) => {
      const n = _d[e];
      if (n && void 0 !== n.transition) {
        if ("none" === n.transition || "default" === n.transition || !n.transition) return {
          cls: "",
          anim: !1
        };
        const e = (0, Te.A5)(n.transition),
          t = e && e.cssClass;
        return {
          cls: t ? e.cssClass : "",
          anim: !!t,
          char: !!t && "char" === e.type,
          step: e && e.delayBase || .04
        };
      }
      const o = _d[t];
      if (o && void 0 !== o.transition) {
        if ("none" === o.transition || "default" === o.transition || !o.transition) return {
          cls: "",
          anim: !1
        };
        const e = (0, Te.A5)(o.transition),
          t = e && e.cssClass;
        return {
          cls: t ? e.cssClass : "",
          anim: !!t,
          char: !!t && "char" === e.type,
          step: e && e.delayBase || .04
        };
      }
      return {
        cls: C,
        anim: !!C,
        char: A,
        step: k
      };
    },
    S = String(a[0] || "").split(/\s+/).filter(Boolean).some((e, n) => {
      const o = "".concat(t, ":").concat(n),
        r = _d[o] || null;
      return B(o, "".concat(t, ":line0")).anim || !(!r || !(r.dx || r.dy || "number" === typeof r.scale && 1 !== r.scale));
    }),
    j = (e, l) => {
      const d = String(e).split(/\s+/).filter(Boolean),
        D = r && r[l] || [],
        f = 0 === l;
      return d.map((e, r) => {
        var x, C, A;
        let k = r;
        for (let t = 0; t < l; t += 1) k += String(a[t]).split(/\s+/).filter(Boolean).length;
        const j = "".concat(t, ":").concat(k),
          M = "".concat(t, ":line").concat(l),
          T = _d[j] || null,
          I = D[r],
          z = I ? Math.max(0, I.start - n) : 0,
          W = i && op === j,
          L = w(e, j, T, null !== (x = I && I.start) && void 0 !== x ? x : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (C = I && I.end) && void 0 !== C ? C : null !== (A = null === s || void 0 === s ? void 0 : s.end) && void 0 !== A ? A : (null === s || void 0 === s ? void 0 : s.start) || 0, T && T.transition),
          P = B(j, M),
          N = P.cls,
          R = P.anim,
          O = P.char,
          _ = P.step,
          H = T && "number" === typeof T.scale ? T.scale : 1,
          G = T && "number" === typeof T.dx ? T.dx : 0,
          U = T && "number" === typeof T.dy ? T.dy : 0,
          Z = ka.width || 360,
          q = ka.height || 640,
          Y = T && T.fontFamily || void 0;
        if (f && !S) return (0, m.jsxs)("span", {
          "data-solo-key": j,
          "data-bp-main": f ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: i ? e => Xy(e, j) : void 0,
          onTouchStart: i ? e => Qy(e, j) : void 0,
          style: (0, o.A)((0, o.A)({}, T && T.textCase ? {
            textTransform: "none" === T.textCase ? "none" : T.textCase
          } : null), {}, {
            display: "inline",
            fontFamily: (0, It.oc)(Y, e, h),
            cursor: i ? "move" : "default",
            touchAction: "none",
            textDecoration: W ? "underline dashed rgba(124,58,237,0.95)" : "none",
            textUnderlineOffset: "4px",
            pointerEvents: i ? "auto" : "none"
          }),
          children: [L, !L && (0, m.jsxs)(m.Fragment, {
            children: [g(e, !0, l), r < d.length - 1 ? " " : ""]
          })]
        }, j);
        const K = f ? {
            backgroundImage: c,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            filter: p
          } : (0, o.A)({
            color: u,
            WebkitTextFillColor: u,
            fontSize: kc(b, 1, "0.52em") || "0.52em",
            fontWeight: 300,
            letterSpacing: "0.02em",
            fontFamily: (0, It.oc)("'".concat(Y || F, "', 'Montserrat', sans-serif"), e)
          }, pa.current ? {
            filter: "drop-shadow(1px 2px 3px rgba(0,0,0,0.8))"
          } : {
            textShadow: "1px 2px 3px rgba(0,0,0,0.8)"
          }),
          Q = (0, m.jsx)("span", {
            className: R && !O ? "word-span" : void 0,
            style: (0, o.A)((0, o.A)((0, o.A)((0, o.A)({
              display: "inline-block",
              fontFamily: (0, It.oc)(Y, e, f ? h : F)
            }, f ? {
              fontSize: kc(b, 0)
            } : {}), {}, {
              animationDelay: "".concat(z, "s")
            }, K), ds(T)), y(z)),
            children: O ? E(g(e, f, l), z, _, n + z, v((0, o.A)((0, o.A)({}, K), ds(T)))) : g(e, f, l)
          });
        return (0, m.jsxs)("span", {
          "data-solo-key": j,
          "data-bp-main": f ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: i ? e => Xy(e, j) : void 0,
          onTouchStart: i ? e => Qy(e, j) : void 0,
          style: (0, o.A)((0, o.A)({}, T && T.textCase ? {
            textTransform: "none" === T.textCase ? "none" : T.textCase
          } : null), {}, {
            display: "inline-flex",
            alignItems: "baseline",
            position: "relative",
            marginInlineEnd: r < d.length - 1 ? f ? "0.24em" : "0.12em" : 0,
            transform: "translate(".concat(G / 100 * Z, "px, ").concat(U / 100 * q, "px) scale(").concat(H, ") rotate(").concat(T && "number" === typeof T.rotation ? T.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: W ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i ? "auto" : "none"
          }),
          children: [L, !L && (0, m.jsx)(m.Fragment, {
            children: R ? (0, m.jsx)("span", {
              className: N,
              style: {
                display: "inline-flex"
              },
              children: Q
            }) : Q
          }), W && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, j),
            onTouchStart: e => Vy(e, j),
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
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, j);
      });
    };
  return (0, m.jsxs)("span", {
    className: "creator2-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: (0, zt.sp)(e) ? 1.12 : .98,
      fontWeight: 600,
      textTransform: Array.isArray(b.lineCases) || "uppercase" !== rs(b, null, "none") ? "none" : "uppercase"
    },
    children: [(0, m.jsx)("span", {
      style: (0, o.A)({
        display: "block",
        whiteSpace: "nowrap",
        fontFamily: (0, It.oc)("'".concat(h, "', sans-serif"), e),
        fontStyle: "italic",
        fontWeight: 700,
        fontSize: "1.14em",
        letterSpacing: "2px",
        padding: "0 0.28em 0 0.14em"
      }, S ? null : (0, o.A)({
        backgroundImage: c,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        filter: p
      }, (0, zt.Xr)(e))),
      children: j(a[0] || "", 0)
    }), void 0 !== a[1] && "" !== a[1] && (0, m.jsx)("span", {
      style: {
        display: "flex",
        justifyContent: "center",
        whiteSpace: "nowrap",
        marginTop: (0, zt.sp)(e) ? "0.06em" : "0"
      },
      children: j(a[1], 1)
    })]
  });
}


// ---- Public catalog preview: creator2 ----
/**
 * WhiteStair public-preview renderer branch: creator2
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 48037-48852
 * Condition: e.creator2
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.creator2) {
  const t = (0, B.fI)(e.creator2Color || "#1cd0ff"),
    n = (0, B.yg)(e.creator2Color || "#1cd0ff");
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1.05
    },
    children: [(0, U.jsx)("span", {
      style: {
        fontFamily: "'".concat(e.fontFamily || "Kanit", "', sans-serif"),
        fontStyle: "italic",
        fontWeight: 700,
        fontSize: "22px",
        letterSpacing: "1px",
        whiteSpace: "nowrap",
        padding: "0 5px 0 3px",
        filter: n,
        backgroundImage: t,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent"
      },
      children: "Eye level"
    }), (0, U.jsx)("span", {
      style: {
        fontFamily: "'Montserrat', sans-serif",
        fontSize: "9px",
        fontWeight: 300,
        color: "#ffffff",
        letterSpacing: "0.3px",
        whiteSpace: "nowrap",
        marginTop: "-4px",
        textShadow: "1px 2px 3px rgba(0,0,0,0.8)"
      },
      children: "Connects with viewer"
    })]
  });
}

