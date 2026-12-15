/**
 * WhiteStair template effect: Discipline
 * Template ID: discipline
 * Catalog index: 3
 * Description: Editorial 3-4 line captions — a big dominant word with a cursive accent word, in three rotating layouts
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.discipline)
 * Production alternates:
 * - None
 * Public-preview renderer path: discipline (e.discipline)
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
  "fontSize": 65,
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
  "maxWordsPerChunk": 5,
  "linesPerBlock": 5,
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
  "discipline": true,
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
    "Alex Brush"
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
  "tags": [],
  "id": "discipline",
  "name": "Discipline",
  "description": "Editorial 3-4 line captions — a big dominant word with a cursive accent word, in three rotating layouts",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "disciplineScriptBelow": true,
  "__mode": "normal"
};

// ---- Production renderer: discipline ----
/**
 * WhiteStair production renderer branch: discipline
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1085588-1092377
 * Condition: b.discipline
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.discipline) {
  const t = 1 / 6.3,
    n = (e, t) => "".concat((e / 100.8 / t).toFixed(4), "em"),
    r = 2.1 * t,
    i = 6.3 * t,
    a = 8.7 * t,
    l = 1.6 * t,
    u = 2.2,
    c = 5.4,
    d = 2.8,
    p = .6,
    D = 1.6,
    h = .5,
    F = -.8,
    x = -.2,
    y = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    C = (null === s || void 0 === s ? void 0 : s.start) || 0,
    A = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    E = String(e).split("\n"),
    v = b.disciplineColor || "#ffffff",
    k = b.disciplineAccent || "#E50012",
    B = Number(null === s || void 0 === s ? void 0 : s.disciplineLayout) || 1,
    S = b.textCase,
    j = as(S),
    M = e => j ? os(e, S) : String(e).toLowerCase(),
    T = e => {
      if (j) return os(e, S);
      const t = String(e);
      return t.charAt(0).toUpperCase() + t.slice(1);
    },
    I = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    z = (E[0] || "").split(" ").filter(Boolean),
    W = E[1] || "",
    L = E[2] || "",
    P = (E[3] || "").split(" ").filter(Boolean),
    N = (E[4] || "").split(" ").filter(Boolean),
    R = [...z, ...(W ? [W] : []), ...(L ? [L] : []), ...P, ...N],
    O = Array.isArray(A) ? A.flat() : [],
    _ = R.length;
  let H = z.length,
    G = !1;
  for (let e = 0; e < _; e += 1) {
    var ne;
    const t = null === (ne = _d["".concat(y, ":").concat(e)]) || void 0 === ne ? void 0 : ne.disciplineRole;
    if ("big" === t) {
      H = e, G = !0;
      break;
    }
    if ("cursive" === t) {
      H = e - 1, G = !0;
      break;
    }
  }
  if (!G) {
    const e = Oc(b, _);
    e && e.size && (H = Math.min(...e));
  }
  H = Math.max(0, Math.min(H, _ - 1));
  const U = H + 1 < _ ? H + 1 : -1,
    Z = (cs[B] || cs[1])[0],
    q = R.slice((U >= 0 ? U : H) + 1),
    Y = R.slice(0, H),
    K = R[H] || "",
    Q = U >= 0 && R[U] || "",
    X = q.slice(0, Z),
    V = q.slice(Z),
    $ = 1 !== B && !!Q || X.length > 0,
    J = !f && !Ji && !pa.current,
    ee = ka.width || 360,
    te = ka.height || 640,
    oe = Y.length,
    re = oe + 1,
    ie = re + (Q ? 1 : 0),
    ae = ie + X.length,
    le = (e, t, n, r, i, a, l) => {
      var u, c, d;
      const p = O[r] || A && A[t] && A[t][n] || null,
        D = p ? Math.max(0, Number(p.start) - C) : 0,
        h = p && Number.isFinite(Number(p.start)) ? Number(p.start) : C,
        F = g ? {
          "--cap-delay": "".concat(h - oa, "s")
        } : null,
        f = "".concat(y, ":").concat(r),
        x = _d[f] || null,
        b = J && op === f,
        E = w(e, f, x, null !== (u = p && p.start) && void 0 !== u ? u : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (c = p && p.end) && void 0 !== c ? c : null !== (d = null === s || void 0 === s ? void 0 : s.end) && void 0 !== d ? d : (null === s || void 0 === s ? void 0 : s.start) || 0, x && x.transition),
        v = x && "number" === typeof x.sizeMul ? x.sizeMul : 1,
        k = x && "number" === typeof x.scale ? x.scale : 1,
        B = x && "number" === typeof x.rotation ? x.rotation : 0,
        S = x && "number" === typeof x.dx ? x.dx : 0,
        j = x && "number" === typeof x.dy ? x.dy : 0;
      let M = "";
      if (x && void 0 !== x.transition && x.transition && "none" !== x.transition && "default" !== x.transition) {
        const e = (0, Te.A5)(x.transition);
        M = e && e.cssClass && "char" !== e.type ? e.cssClass : "";
      }
      const T = !!M,
        I = parseFloat(a.fontSize),
        z = x && x.fontFamily || null,
        W = x && x.textCase,
        L = as(W) ? os(e, W) : e,
        P = (0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)({}, a), ds(x)), as(W) ? {
          textTransform: "none"
        } : null), z ? {
          fontFamily: (0, It.oc)("'".concat(z, "', sans-serif"), L)
        } : null), Number.isFinite(I) ? {
          fontSize: "".concat(I * v, "em")
        } : null), {}, {
          animationDelay: "".concat(D, "s")
        }, F),
        N = (0, m.jsx)("span", {
          className: T ? "word-span" : i,
          style: Xs(P),
          children: L
        });
      return (0, m.jsxs)("span", {
        "data-solo-key": f,
        "data-bp-main": 1 === t ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: J ? e => Xy(e, f) : void 0,
        onTouchStart: J ? e => Qy(e, f) : void 0,
        style: (0, o.A)((0, o.A)({}, x && x.textCase ? {
          textTransform: "none" === x.textCase ? "none" : x.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          transform: "translate(".concat(S / 100 * ee, "px, ").concat(j / 100 * te, "px) scale(").concat(k, ") rotate(").concat(B, "deg)"),
          transformOrigin: "center center",
          cursor: J ? "move" : "default",
          touchAction: "none",
          outline: b ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          zIndex: void 0 !== l ? l : x ? 2 : 1,
          pointerEvents: J ? "auto" : "none"
        }),
        children: [E, !E && (0, m.jsx)(m.Fragment, {
          children: T ? (0, m.jsx)("span", {
            className: M,
            style: {
              display: "inline-flex"
            },
            children: N
          }) : N
        }), b && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, f),
          onTouchStart: e => Vy(e, f),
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
      }, f);
    },
    ue = {
      fontFamily: "'".concat(I[0] || "Montserrat", "', sans-serif"),
      color: v,
      WebkitTextFillColor: v,
      textTransform: j ? "none" : "lowercase",
      display: "inline-block"
    },
    se = (e, t, o, r) => pa.current ? {
      filter: "drop-shadow(0 ".concat(n(e, r), " ").concat(n(t, r), " rgba(0,0,0,").concat(o, "))")
    } : {
      textShadow: "0 ".concat(n(e, r), " ").concat(n(t, r), " rgba(0,0,0,").concat(o, ")")
    },
    ce = (0, o.A)((0, o.A)({}, ue), {}, {
      fontWeight: 700,
      fontSize: "".concat(r, "em"),
      letterSpacing: "-0.03em"
    }, se(3, 10, .95, r)),
    de = (0, o.A)((0, o.A)({}, ue), {}, {
      fontWeight: 800,
      fontSize: "".concat(i, "em"),
      letterSpacing: "-0.05em",
      lineHeight: .85,
      whiteSpace: "nowrap"
    }, se(4, 14, .95, i)),
    pe = (0, o.A)((0, o.A)({}, ue), {}, {
      fontWeight: 700,
      fontSize: "".concat(r, "em"),
      letterSpacing: "-0.03em"
    }, se(3, 8, .9, r)),
    De = (0, o.A)((0, o.A)({}, ue), {}, {
      fontWeight: 800,
      fontSize: "".concat(l, "em"),
      letterSpacing: "-0.02em",
      lineHeight: .9,
      whiteSpace: "nowrap"
    }, se(3, 8, .9, l)),
    he = {
      fontFamily: (0, It.oc)("'".concat(I[1] || "Alex Brush", "', cursive"), Q),
      color: k,
      WebkitTextFillColor: k,
      fontSize: "".concat(a, "em"),
      fontWeight: 500,
      lineHeight: .8,
      whiteSpace: "nowrap",
      display: "inline-block",
      WebkitTextStroke: "".concat(n(.3, a), " ").concat(k),
      padding: "0 ".concat(n(6, a)),
      filter: "drop-shadow(0 ".concat(n(4, a), " ").concat(n(8, a), " rgba(0,0,0,0.8))")
    },
    Fe = (0, m.jsx)("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        whiteSpace: "nowrap",
        zIndex: 10,
        height: n(16 * u, 1),
        marginBottom: n(16 * h, 1)
      },
      children: Y.map((e, t) => le(M(e), 0, t, t, "discipline-word", (0, o.A)((0, o.A)({}, ce), {}, {
        margin: "0 0.1em"
      })))
    }),
    fe = (0, m.jsx)("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        width: "100%",
        whiteSpace: "nowrap",
        height: n(16 * D, 1),
        marginTop: n(16 * x, 1)
      },
      children: V.map((e, t) => le(M(e), 4, t, ae + t, "discipline-word", (0, o.A)((0, o.A)({}, De), {}, {
        margin: "0 0.1em"
      })))
    }, "d_tail"),
    ge = ((c / 6.3 - .8 * a) / 2 - .1) / a,
    xe = Q && (1 === B ? le(T(Q), 2, 0, re, "discipline-script discipline-script-overlay", (0, o.A)((0, o.A)({}, he), {}, {
      position: "absolute",
      top: "".concat(ge.toFixed(4), "em"),
      left: "50%",
      zIndex: 30
    }), 40) : le(T(Q), 2, 0, re, "discipline-script", he, 40));
  return (0, m.jsxs)("span", {
    className: "discipline-caption",
    style: {
      position: "relative",
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      lineHeight: 1
    },
    children: [Fe, (0, m.jsxs)("span", {
      style: {
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: 1,
        height: n(16 * c, 1),
        marginBottom: n(1.6, 1)
      },
      children: [le(M(K), 1, 0, oe, "discipline-word", de, 3), 1 === B && xe]
    }), (() => {
      const e = (0, m.jsxs)("span", {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: n(12.8, 1),
          whiteSpace: "nowrap",
          zIndex: 25,
          width: $ ? "auto" : "100%",
          height: n(16 * ($ ? d : p), 1),
          marginTop: n(16 * F, 1)
        },
        children: [1 !== B && xe, X.map((e, t) => le(M(e), 3, t, ie + t, "discipline-word", pe))]
      }, "d_row3");
      return $ ? (0, m.jsxs)("span", {
        style: {
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch"
        },
        children: [e, fe]
      }, "d_row3tail") : [e, fe];
    })()]
  });
}


// ---- Public catalog preview: discipline ----
/**
 * WhiteStair public-preview renderer branch: discipline
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 33025-34124
 * Condition: e.discipline
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.discipline) {
  const t = e.disciplineColor || "#ffffff",
    n = e.disciplineAccent || "#E50012",
    u = (e, n) => ({
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: e,
      fontSize: n,
      color: t,
      WebkitTextFillColor: t,
      textTransform: "lowercase",
      whiteSpace: "nowrap",
      textShadow: "0 1px 3px rgba(0,0,0,0.9)"
    });
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1
    },
    children: [(0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, u(700, "9px")), {}, {
        letterSpacing: "-0.03em",
        marginBottom: "-3px"
      }),
      children: "where you"
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, u(800, "27px")), {}, {
        letterSpacing: "-0.05em",
        lineHeight: .85
      }),
      children: "have"
    }), (0, U.jsxs)("span", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "2px",
        marginTop: "-7px",
        whiteSpace: "nowrap"
      },
      children: [(0, U.jsx)("span", {
        style: {
          fontFamily: "'Alex Brush', cursive",
          fontSize: "29px",
          fontWeight: 500,
          lineHeight: .8,
          color: n,
          WebkitTextFillColor: n,
          filter: "drop-shadow(1px 1px 2px rgba(0,0,0,0.8))"
        },
        children: "Never"
      }), (0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, u(700, "9px")), {}, {
          letterSpacing: "-0.03em"
        }),
        children: "gone"
      })]
    })]
  });
}

