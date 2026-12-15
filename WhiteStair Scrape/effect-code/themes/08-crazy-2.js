/**
 * WhiteStair template effect: Crazy 2
 * Template ID: crazy-2
 * Catalog index: 8
 * Description: Three lines of one word each — white top and bottom around a glowing accent middle line
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.crazy2)
 * Production alternates:
 * - None
 * Public-preview renderer path: crazy2 (e.crazy2)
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
  "fontSize": 48,
  "fontWeight": 800,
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
  "disableTransitions": true,
  "colorTemplates": [
    {
      "label": "Vibrant Blue",
      "crazy2Color": "#04aefc"
    },
    {
      "label": "Amber Orange",
      "crazy2Color": "#FF8F00"
    },
    {
      "label": "Emerald Green",
      "crazy2Color": "#10B981"
    },
    {
      "label": "Hot Pink",
      "crazy2Color": "#EC4899"
    },
    {
      "label": "Purple",
      "crazy2Color": "#8B5CF6"
    },
    {
      "label": "Red",
      "crazy2Color": "#ff3b3b"
    },
    {
      "label": "Gold",
      "crazy2Color": "#ffcf33"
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
  "crazy2": true,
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
    "Crazy"
  ],
  "id": "crazy-2",
  "name": "Crazy 2",
  "description": "Three lines of one word each — white top and bottom around a glowing accent middle line",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: crazy2 ----
/**
 * WhiteStair production renderer branch: crazy2
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1053439-1057407
 * Condition: b.crazy2
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.crazy2) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = b.crazy2Color || fn.il,
    a = b.crazy2SubColor || fn.JJ,
    l = !b.crazy2WordByWord,
    u = !f && !Ji && !pa.current,
    c = ka.width || 360,
    d = ka.height || 640,
    p = (e, t) => {
      const n = String(e),
        o = rs(b, t, "lowercase");
      return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
    },
    D = String(e).split("\n"),
    h = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    F = (e, t, n) => n > 1 ? 0 === t ? "anim-crazy2-left" : "anim-crazy2-right" : 1 === e ? "anim-crazy2-left" : "anim-crazy2-right";
  let x = 0;
  const y = (e, D, f, y, C) => {
      var A, E, v;
      const k = "".concat(t, ":").concat(x);
      x += 1;
      const B = _d[k] || null,
        S = r && r[D] && r[D][f] || null,
        j = S ? Math.max(0, S.start - n) : 0,
        M = u && op === k,
        T = w(e, k, B, null !== (A = S && S.start) && void 0 !== A ? A : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (E = S && S.end) && void 0 !== E ? E : null !== (v = null === s || void 0 === s ? void 0 : s.end) && void 0 !== v ? v : (null === s || void 0 === s ? void 0 : s.start) || 0, B && B.transition),
        I = 1 === D,
        z = B && "number" === typeof B.scale ? B.scale : 1,
        W = B && "number" === typeof B.rotation ? B.rotation : 0,
        L = B && "number" === typeof B.dx ? B.dx : 0,
        P = B && "number" === typeof B.dy ? B.dy : 0,
        N = B && "number" === typeof B.sizeMul ? B.sizeMul : 1,
        R = B && B.fontFamily || void 0,
        O = B && B.color || (I ? i : a),
        _ = S && Number.isFinite(Number(S.start)) ? Number(S.start) : n,
        H = g ? _ - oa : 0,
        G = (0, It.oc)("'".concat(R || h[D] || b.fontFamily || "Montserrat", "', 'Arial Black', sans-serif"), e),
        U = (0, o.A)((0, o.A)({
          fontFamily: G,
          fontWeight: 800,
          fontSize: "".concat(1 * N, "em"),
          lineHeight: .68,
          letterSpacing: "-0.03em",
          color: O,
          WebkitTextFillColor: O,
          backgroundImage: "none"
        }, pa.current ? {
          filter: (0, fn.CZ)(O, I)
        } : {
          textShadow: (0, fn.Fl)(O, I)
        }), (0, zt.Xr)(e));
      let Z = null;
      if (B && B.transition && "none" !== B.transition && "default" !== B.transition) {
        const e = (0, Te.A5)(B.transition);
        e && e.cssClass && (Z = e);
      }
      const q = (e, t, n) => Z ? Z.cssClass : F(e, t, n),
        Y = (Z ? "char" === Z.type : l) ? (0, m.jsx)("span", {
          className: q(D, f, C),
          style: (0, o.A)({
            display: "inline-flex"
          }, U),
          children: (0, Te.p$)(p(e, D)).map((e, t) => (0, m.jsx)("span", {
            className: "char-span",
            style: (0, o.A)({
              display: "inline-block",
              animationDelay: "".concat(j + t * fn.So, "s")
            }, g ? {
              "--cap-delay": "".concat(H + t * fn.So, "s")
            } : null),
            children: e
          }, t))
        }) : (0, m.jsx)("span", {
          className: q(D, f, C),
          style: {
            display: "inline-flex"
          },
          children: (0, m.jsx)("span", {
            className: "word-span",
            style: (0, o.A)((0, o.A)({
              display: "inline-block",
              animationDelay: "".concat(j, "s")
            }, U), g ? {
              "--cap-delay": "".concat(H, "s")
            } : null),
            children: p(e, D)
          })
        });
      return (0, m.jsxs)("span", {
        "data-solo-key": k,
        "data-bp-main": I ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: u ? e => Xy(e, k) : void 0,
        style: (0, o.A)((0, o.A)((0, o.A)({}, B && B.textCase ? {
          textTransform: "none" === B.textCase ? "none" : B.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          marginRight: y ? 0 : "0.25em"
        }, L || P || 1 !== z || W ? {
          transform: "translate(".concat(L / 100 * c, "px, ").concat(P / 100 * d, "px) scale(").concat(z, ") rotate(").concat(W, "deg)")
        } : null), {}, {
          transformOrigin: "center center",
          cursor: u ? "move" : "default",
          outline: M ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          zIndex: B ? 2 : 1,
          pointerEvents: u ? "auto" : "none"
        }),
        children: [T, !T && (0, m.jsx)(m.Fragment, {
          children: Y
        }), M && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, k),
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
      }, k);
    },
    C = e => {
      const t = String(D[e] || "").trim().split(/\s+/).filter(Boolean);
      return t.length ? (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          position: "relative",
          lineHeight: .68,
          marginBottom: e < 2 ? "0.06em" : 0
        },
        children: t.map((n, o) => y(n, e, o, o === t.length - 1, t.length))
      }, e) : null;
    };
  return (0, m.jsxs)("span", {
    className: "crazy2-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: .72,
      textAlign: "center"
    },
    children: [C(0), C(1), C(2)]
  });
}


// ---- Public catalog preview: crazy2 ----
/**
 * WhiteStair public-preview renderer branch: crazy2
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 28879-29793
 * Condition: e.crazy2
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.crazy2) {
  const t = e.crazy2Color || T.il,
    n = e.crazy2SubColor || T.JJ,
    u = 21,
    i = "'".concat(e.fontFamily || "Montserrat", "', 'Arial Black', sans-serif"),
    o = (e, t) => ({
      fontFamily: i,
      fontWeight: 800,
      fontSize: "1em",
      lineHeight: .68,
      letterSpacing: "-0.03em",
      whiteSpace: "nowrap",
      textTransform: "lowercase",
      color: e,
      WebkitTextFillColor: e,
      textShadow: (0, T.Fl)(e, t)
    }),
    a = {
      display: "block",
      whiteSpace: "nowrap",
      lineHeight: .68,
      marginBottom: "0.06em"
    };
  return (0, U.jsxs)("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: .72,
      textAlign: "center",
      fontSize: "".concat(u, "px")
    },
    children: [(0, U.jsx)("span", {
      style: a,
      children: (0, U.jsx)("span", {
        style: o(n, !1),
        children: "six"
      })
    }), (0, U.jsx)("span", {
      style: a,
      children: (0, U.jsx)("span", {
        style: o(t, !0),
        children: "checks"
      })
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, a), {}, {
        marginBottom: 0
      }),
      children: (0, U.jsx)("span", {
        style: o(n, !1),
        children: "only"
      })
    })]
  });
}

