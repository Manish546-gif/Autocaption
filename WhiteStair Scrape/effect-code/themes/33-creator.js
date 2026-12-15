/**
 * WhiteStair template effect: Creator
 * Template ID: creator
 * Catalog index: 33
 * Description: Two-line content-creator caption — solid white line 1 over a bigger colour-white-colour gradient line 2
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.creator)
 * Production alternates:
 * - None
 * Public-preview renderer path: creator (e.creator)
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
  "fontWeight": 900,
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
  "maxWordsPerChunk": 3,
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
  "creator": true,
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
    "Montserrat",
    "Montserrat"
  ],
  "textCase": "uppercase",
  "popupChat": false,
  "popupChatColor": null,
  "popupChatDirection": "right",
  "notificationBanner": false,
  "notifAppType": "whatsapp",
  "notifSenderName": null,
  "notifDefaultTransition": "slide-down-fade",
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
    "Creator",
    "New"
  ],
  "id": "creator",
  "name": "Creator",
  "description": "Two-line content-creator caption — solid white line 1 over a bigger colour-white-colour gradient line 2",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: creator ----
/**
 * WhiteStair production renderer branch: creator
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1251003-1257366
 * Condition: b.creator
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.creator) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = !f && !Ji && !pa.current,
    a = String(e).split("\n"),
    l = b.creatorColor || "#2baeff",
    u = b.creatorLine1Color || St.BM,
    c = (0, St.JQ)(l),
    p = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    D = e => p[e] || b.fontFamily || "Montserrat",
    h = (b.textCase || "uppercase").toLowerCase(),
    F = e => {
      const t = String(e);
      return "uppercase" === h ? t.toUpperCase() : "lowercase" === h ? t.toLowerCase() : t;
    },
    g = d && "default" !== d.id && d.cssClass ? d : null,
    x = g ? g.cssClass : "",
    C = !(!g || "char" !== g.type),
    A = g && g.delayBase || .04,
    k = (e, t) => {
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
        cls: x,
        anim: !!x,
        char: C,
        step: A
      };
    },
    B = String(a[1] || "").split(/\s+/).filter(Boolean),
    S = String(a[0] || "").split(/\s+/).filter(Boolean).length,
    j = B.some((e, n) => {
      const o = "".concat(t, ":").concat(S + n),
        r = _d[o] || null,
        i = "".concat(t, ":line1");
      return k(o, i).anim || !(!r || !(r.color || r.dx || r.dy || "number" === typeof r.scale && 1 !== r.scale));
    }),
    M = function (e, l) {
      let d = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const p = String(e).split(/\s+/).filter(Boolean),
        h = r && r[l] || [],
        f = 1 === l,
        g = !!d,
        x = D(l);
      return p.map((e, r) => {
        var D, C, b;
        let A = r;
        for (let t = 0; t < l; t += 1) A += String(a[t]).split(/\s+/).filter(Boolean).length;
        const B = "".concat(t, ":").concat(A),
          S = "".concat(t, ":line").concat(l),
          M = _d[B] || null,
          T = h[r],
          I = T ? Math.max(0, T.start - n) : 0,
          z = i && op === B,
          W = w(e, B, M, null !== (D = T && T.start) && void 0 !== D ? D : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (C = T && T.end) && void 0 !== C ? C : null !== (b = null === s || void 0 === s ? void 0 : s.end) && void 0 !== b ? b : (null === s || void 0 === s ? void 0 : s.start) || 0, M && M.transition),
          L = k(B, S),
          P = L.cls,
          N = L.anim,
          R = L.char,
          O = L.step,
          _ = M && "number" === typeof M.scale ? M.scale : 1,
          H = M && "number" === typeof M.dx ? M.dx : 0,
          G = M && "number" === typeof M.dy ? M.dy : 0,
          U = ka.width || 360,
          Z = ka.height || 640,
          q = M && M.fontFamily || void 0,
          Y = !!f && j;
        if (g && W) {
          const e = f && !Y;
          return (0, m.jsxs)("span", {
            "aria-hidden": "true",
            style: (0, o.A)({
              visibility: "hidden",
              pointerEvents: "none",
              display: e ? "inline" : "inline-block"
            }, e ? null : {
              marginInlineEnd: r < p.length - 1 ? "0.24em" : 0
            }),
            children: [W, e && r < p.length - 1 ? " " : ""]
          }, B);
        }
        const K = (0, St.Py)(p, r),
          Q = f && g ? {
            color: d,
            WebkitTextFillColor: d,
            fontSize: "1em",
            letterSpacing: "-0.02em"
          } : f ? (0, o.A)((0, o.A)({}, Y ? (0, o.A)((0, o.A)({
            backgroundImage: c
          }, K), {}, {
            WebkitBackgroundClip: "text",
            backgroundClip: "text"
          }, (0, zt.Xr)(e)) : null), {}, {
            WebkitTextFillColor: "transparent",
            color: "transparent",
            fontSize: "1em",
            letterSpacing: "-0.02em"
          }) : {
            color: u,
            WebkitTextFillColor: u,
            letterSpacing: "-0.02em"
          };
        if (f && !Y) return g ? (0, m.jsxs)("span", {
          "aria-hidden": "true",
          "data-bp-main": "1",
          "data-bp-unit": "1",
          style: {
            display: "inline",
            fontSize: "1em",
            letterSpacing: "-0.02em",
            fontFamily: (0, It.oc)(q || x, e, x),
            color: d,
            WebkitTextFillColor: d,
            pointerEvents: "none"
          },
          children: [F(e, l), r < p.length - 1 ? " " : ""]
        }, B) : (0, m.jsxs)("span", {
          "data-solo-key": B,
          "data-bp-main": f ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: i ? e => Xy(e, B) : void 0,
          onTouchStart: i ? e => Qy(e, B) : void 0,
          style: (0, o.A)((0, o.A)({}, M && M.textCase ? {
            textTransform: "none" === M.textCase ? "none" : M.textCase
          } : null), {}, {
            display: "inline",
            fontSize: "1em",
            letterSpacing: "-0.02em",
            fontFamily: (0, It.oc)(q || x, e, x),
            cursor: i ? "move" : "default",
            touchAction: "none",
            textDecoration: z ? "underline dashed rgba(124,58,237,0.95)" : "none",
            textUnderlineOffset: "4px",
            pointerEvents: i ? "auto" : "none"
          }),
          children: [W, !W && (0, m.jsxs)(m.Fragment, {
            children: [F(e, l), r < p.length - 1 ? " " : ""]
          })]
        }, B);
        const X = (0, m.jsx)("span", {
          className: N && !R ? "word-span" : void 0,
          style: (0, o.A)((0, o.A)((0, o.A)({
            display: "inline-block",
            fontFamily: (0, It.oc)(q || x, e, x),
            animationDelay: "".concat(I, "s")
          }, Q), ds(M)), y(I)),
          children: R ? E(F(e, l), I, O, n + I, v((0, o.A)((0, o.A)({}, Q), ds(M)))) : F(e, l)
        });
        return (0, m.jsxs)("span", {
          "aria-hidden": g ? "true" : void 0,
          "data-solo-key": g ? void 0 : B,
          "data-bp-main": f ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: i && !g ? e => Xy(e, B) : void 0,
          onTouchStart: i && !g ? e => Qy(e, B) : void 0,
          style: (0, o.A)((0, o.A)({}, M && M.textCase ? {
            textTransform: "none" === M.textCase ? "none" : M.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            marginInlineEnd: r < p.length - 1 ? "0.24em" : 0,
            transform: "translate(".concat(H / 100 * U, "px, ").concat(G / 100 * Z, "px) scale(").concat(_, ") rotate(").concat(M && "number" === typeof M.rotation ? M.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: z && !g ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i && !g ? "auto" : "none"
          }),
          children: [W, !W && (0, m.jsx)(m.Fragment, {
            children: N ? (0, m.jsx)("span", {
              className: P,
              style: {
                display: "inline-flex"
              },
              children: X
            }) : X
          }), z && !g && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, B),
            onTouchStart: e => Vy(e, B),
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
        }, B);
      });
    };
  return (0, m.jsxs)("span", {
    className: "creator-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1.02,
      fontFamily: (0, It.oc)(b.fontFamily || "Montserrat", e),
      fontWeight: 900,
      textTransform: "uppercase" === h ? "uppercase" : "none",
      maxWidth: "92%",
      marginLeft: "auto",
      marginRight: "auto"
    },
    children: ["" !== String(a[0] || "").trim() && (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        fontSize: "1.2em",
        padding: "0 0.06em"
      },
      children: M(a[0] || "", 0)
    }), void 0 !== a[1] && "" !== a[1] && (() => {
      const t = (0, o.A)((0, o.A)({
        display: "block",
        whiteSpace: "nowrap",
        fontSize: "1.5em"
      }, j ? null : {
        backgroundImage: c,
        WebkitBackgroundClip: "text",
        backgroundClip: "text"
      }), {}, {
        WebkitTextFillColor: "transparent",
        color: "transparent",
        padding: "0 0.06em"
      }, j ? null : (0, zt.Xr)(a[1]));
      return (0, m.jsx)("span", {
        style: {
          display: "block",
          position: "relative",
          marginTop: (0, zt.sp)(e) ? "0" : "-0.2em"
        },
        children: (0, m.jsx)("span", {
          style: (0, o.A)((0, o.A)({}, t), {}, {
            position: "relative"
          }),
          children: M(a[1], 1)
        })
      });
    })()]
  });
}


// ---- Public catalog preview: creator ----
/**
 * WhiteStair public-preview renderer branch: creator
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 48852-49620
 * Condition: e.creator
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.creator) {
  const t = (0, b.JQ)(e.creatorColor || "#2baeff"),
    n = e.creatorLine1Color || "#ffffff",
    u = {
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
      color: "transparent"
    };
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1.02,
      fontFamily: "'".concat(e.fontFamily || "Montserrat", "', sans-serif"),
      fontWeight: 900
    },
    children: [(0, U.jsx)("span", {
      style: {
        fontSize: "18px",
        letterSpacing: "-0.02em",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        padding: "0 1px",
        color: n
      },
      children: c("TURN 1 IDEA")
    }), (0, U.jsx)("span", {
      style: (0, r.A)({
        fontSize: "22px",
        letterSpacing: "-0.02em",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        marginTop: "-0.2em",
        padding: "0 1px",
        backgroundImage: t
      }, u),
      children: c("INTO 5 HOOKS")
    })]
  });
}

