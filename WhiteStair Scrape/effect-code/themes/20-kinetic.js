/**
 * WhiteStair template effect: Kinetic
 * Template ID: kinetic
 * Catalog index: 20
 * Description: Scattered kinetic typography — six slots with a flat red accent word and a 3D metallic hero word
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.kinetic)
 * Production alternates:
 * - None
 * Public-preview renderer path: kinetic (e.kinetic)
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
  "fontSize": 76,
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
  "maxWordsPerChunk": 8,
  "linesPerBlock": 6,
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
  "kinetic": true,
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
    "Montserrat"
  ],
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
  "tags": [],
  "id": "kinetic",
  "name": "Kinetic",
  "description": "Scattered kinetic typography — six slots with a flat red accent word and a 3D metallic hero word",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: kinetic ----
/**
 * WhiteStair production renderer branch: kinetic
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1080959-1085588
 * Condition: b.kinetic
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.kinetic) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = String(e).split("\n"),
    a = b.kineticColor || vn.MI,
    l = b.kineticAccent || vn.vo,
    u = b.kineticMetal || vn.kX,
    c = {
      text: a,
      accent: l,
      metal: u
    },
    d = !f && !Ji && !pa.current,
    p = ka.width || 360,
    D = ka.height || 640,
    h = vn.ed.map((e, t) => (i[t] || "").split(" ").filter(Boolean)),
    F = (0, vn.o5)(h),
    x = b.textCase,
    y = (Array.isArray(b.lineFonts) ? b.lineFonts : [])[0] || b.fontFamily || "Montserrat",
    C = (0, vn._U)(h, F, x),
    E = [];
  h.reduce((e, t) => (E.push(e), e + t.length), 0);
  const v = (e, i, l, h) => {
    const f = r && r[i] && r[i][l] || null,
      C = f ? Math.max(0, Number(f.start) - n) : 0,
      b = f && Number.isFinite(Number(f.start)) ? Number(f.start) : n,
      v = g ? {
        "--cap-delay": "".concat(b - oa, "s")
      } : null,
      k = "".concat(t, ":").concat(E[i] + l),
      B = _d[k] || null,
      S = d && op === k,
      j = B && "number" === typeof B.sizeMul ? B.sizeMul : 1,
      M = B && "number" === typeof B.scale ? B.scale : 1,
      T = B && "number" === typeof B.rotation ? B.rotation : 0,
      I = B && "number" === typeof B.dx ? B.dx : 0,
      z = B && "number" === typeof B.dy ? B.dy : 0,
      W = e.rem * vn.GU * F[i] * j,
      L = (0, vn._E)(h, e, B && B.textCase || x),
      P = B && B.color || c[e.paint] || a,
      N = B && B.fontFamily || null;
    let R = null;
    B && B.transition && "none" !== B.transition && "default" !== B.transition && (R = (0, Te.A5)(B.transition));
    const O = R && R.cssClass ? R.cssClass : "",
      _ = !!O && "char" === R.type,
      H = (0, o.A)((0, o.A)({
        fontFamily: (0, It.oc)("'".concat(N || y, "', sans-serif"), L),
        fontWeight: e.weight,
        fontSize: "".concat(W.toFixed(4), "em"),
        lineHeight: e.lh,
        letterSpacing: (0, vn.Ok)(e.ls, W),
        whiteSpace: "nowrap",
        display: "inline-block",
        margin: "0 0.06em"
      }, "metal" !== e.paint || B && B.color ? {
        color: P,
        WebkitTextFillColor: P
      } : null), {}, {
        filter: (0, vn.Az)(e, W),
        animationDelay: "".concat(C, "s")
      }, v);
    return (0, m.jsxs)("span", {
      "data-solo-key": k,
      onMouseDown: d ? e => Xy(e, k) : void 0,
      onTouchStart: d ? e => Qy(e, k) : void 0,
      style: (0, o.A)((0, o.A)({}, B && B.textCase ? {
        textTransform: "none" === B.textCase ? "none" : B.textCase
      } : null), {}, {
        display: "flex",
        position: "relative",
        transform: "translate(".concat(I / 100 * p, "px, ").concat(z / 100 * D, "px) scale(").concat(M, ") rotate(").concat(T, "deg)"),
        transformOrigin: "center center",
        cursor: d ? "move" : "default",
        touchAction: "none",
        outline: S ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
        outlineOffset: "2px",
        borderRadius: "3px",
        pointerEvents: d ? "auto" : "none"
      }),
      children: [(t => {
        const n = w(L, k, B, f && Number.isFinite(Number(f.start)) ? Number(f.start) : (null === s || void 0 === s ? void 0 : s.start) || 0, f && Number.isFinite(Number(f.end)) ? Number(f.end) : null !== (t = null === s || void 0 === s ? void 0 : s.end) && void 0 !== t ? t : (null === s || void 0 === s ? void 0 : s.start) || 0, B && B.transition);
        if (n) return n;
        const r = (0, m.jsx)(m.Fragment, {
          children: "metal" === e.paint ? (0, m.jsx)(vn.vs, {
            text: L,
            color: B && B.color || u,
            emSize: W
          }) : L
        });
        if (_) {
          const t = R && R.delayBase || .04,
            n = (H.animationDelay, (0, A.A)(H, ju));
          return (0, m.jsx)("span", {
            className: O,
            style: n,
            children: "metal" === e.paint ? (0, m.jsx)(vn.vs, {
              text: L,
              color: B && B.color || u,
              emSize: W
            }) : (0, Te.p$)(String(L)).map((e, n) => (0, m.jsx)("span", {
              className: "char-span",
              style: (0, o.A)({
                animationDelay: "".concat(C + n * t, "s")
              }, g ? {
                "--cap-delay": "".concat(b + n * t - oa, "s")
              } : null),
              children: e
            }, n))
          });
        }
        return O ? (0, m.jsx)("span", {
          className: O,
          style: {
            display: "inline-flex"
          },
          children: (0, m.jsx)("span", {
            className: "word-span",
            style: Xs(H),
            children: r
          })
        }) : (0, m.jsx)("span", {
          className: (0, vn.H8)(e),
          style: H,
          children: r
        });
      })(), S && (0, m.jsx)("span", {
        "data-export-exclude": "1",
        onMouseDown: e => Vy(e, k),
        onTouchStart: e => Vy(e, k),
        style: {
          position: "absolute",
          right: "-9px",
          bottom: "-9px",
          width: "18px",
          height: "18px",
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
    }, k);
  };
  return (0, m.jsx)("span", {
    className: "kinetic-caption",
    style: {
      position: "relative",
      display: "inline-block",
      lineHeight: 1,
      textAlign: "left",
      width: "".concat(vn._N.toFixed(4), "em"),
      height: "".concat(vn.h_.toFixed(4), "em")
    },
    children: vn.ed.map((e, t) => {
      if (void 0 !== e.pairedInto) return null;
      const n = e.pairWith,
        r = void 0 !== n ? vn.ed[n] : null,
        i = r ? h[n] : [];
      return h[t].length || i.length ? (0, m.jsxs)("span", {
        style: (0, o.A)((0, o.A)({
          position: "absolute",
          whiteSpace: "nowrap",
          zIndex: r ? Math.max(e.z, r.z) : e.z,
          top: "".concat(C[t].toFixed(3), "%")
        }, void 0 !== e.right ? {
          right: "".concat(e.right, "%")
        } : {
          left: "".concat(e.left, "%")
        }), {}, {
          display: "flex",
          alignItems: r ? "flex-start" : "baseline"
        }, e.centre ? {
          transform: "translateX(-50%)"
        } : null),
        children: [h[t].map((n, o) => v(e, t, o, n)), i.length ? (0, m.jsx)("span", {
          style: {
            display: "flex",
            alignItems: "baseline",
            position: "relative",
            marginLeft: "".concat((0, vn.Yw)(h[t].join(" "), F[t]).toFixed(4), "em"),
            marginTop: "".concat((0, vn.B_)(C).toFixed(4), "em")
          },
          children: i.map((e, t) => v(r, n, t, e))
        }) : null]
      }, "kslot_".concat(t)) : null;
    })
  });
}


// ---- Public catalog preview: kinetic ----
/**
 * WhiteStair public-preview renderer branch: kinetic
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 38314-39906
 * Condition: e.kinetic
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.kinetic) {
  const t = e.kineticColor || "#FFFFFF",
    n = e.kineticAccent || "#FFF76B",
    u = e.kineticMetal || "#00C7FC",
    i = (e, n) => ({
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: e,
      fontSize: n,
      color: t,
      WebkitTextFillColor: t,
      whiteSpace: "nowrap",
      lineHeight: .85,
      filter: "drop-shadow(1px 1px 2px rgba(0,0,0,0.5))"
    });
  return (0, U.jsxs)("div", {
    style: {
      position: "relative",
      width: "86px",
      height: "58px"
    },
    children: [(0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i(700, "15px")), {}, {
        position: "absolute",
        top: "2px",
        left: "47%",
        transform: "translateX(-50%)",
        letterSpacing: "-0.5px"
      }),
      children: "Forget"
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i(300, "9px")), {}, {
        position: "absolute",
        top: "22px",
        left: "4px"
      }),
      children: "the"
    }), (0, U.jsx)("span", {
      style: {
        position: "absolute",
        top: "18px",
        left: "14px",
        zIndex: 1,
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 900,
        fontSize: "20px",
        lineHeight: .8,
        letterSpacing: "-1px",
        color: n,
        WebkitTextFillColor: n,
        whiteSpace: "nowrap",
        filter: "drop-shadow(1px 1px 2px rgba(0,0,0,0.5))"
      },
      children: "RED"
    }), (0, U.jsx)("span", {
      style: {
        position: "absolute",
        top: "22px",
        left: "50%",
        zIndex: 2,
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 900,
        fontSize: "22px",
        lineHeight: .8,
        letterSpacing: "-1.2px",
        color: u,
        WebkitTextFillColor: u,
        whiteSpace: "nowrap",
        textShadow: "1px 1px 0 #0080a1, 2px 2px 0 #005f79, 3px 3px 5px rgba(0,0,0,0.6)"
      },
      children: "Jeep."
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i(300, "7px")), {}, {
        position: "absolute",
        top: "40px",
        left: "26px"
      }),
      children: "for a"
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i(700, "14px")), {}, {
        position: "absolute",
        top: "44px",
        left: "20px",
        letterSpacing: "-0.5px"
      }),
      children: "second."
    })]
  });
}

