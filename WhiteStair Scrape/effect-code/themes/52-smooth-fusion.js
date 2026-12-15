/**
 * WhiteStair template effect: Smooth Fusion
 * Template ID: smooth-fusion
 * Catalog index: 52
 * Description: Smooth 3-line layout — big middle word in a Fusion gradient; every word types in (transition changeable, default Typewriter)
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.smoothFusion)
 * Production alternates:
 * - None
 * Public-preview renderer path: smoothFusion (e.smoothFusion)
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
  "fontFamily": "Outfit",
  "fontSize": 54,
  "fontWeight": 900,
  "color": "#fdf955",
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
      "label": "Green",
      "fusionColors": {
        "peak": "#fdf955",
        "mid": "#9cd843",
        "dark": "#387320"
      }
    },
    {
      "label": "Red",
      "fusionColors": {
        "peak": "#ffe259",
        "mid": "#ed5151",
        "dark": "#850b0b"
      }
    },
    {
      "label": "Blue",
      "fusionColors": {
        "peak": "#d5fbff",
        "mid": "#3b9df0",
        "dark": "#0f2b84"
      }
    },
    {
      "label": "Purple",
      "fusionColors": {
        "peak": "#ffddfe",
        "mid": "#9d4cf0",
        "dark": "#380a82"
      }
    },
    {
      "label": "Gold",
      "fusionColors": {
        "peak": "#fff3ba",
        "mid": "#f08922",
        "dark": "#7a2202"
      }
    }
  ],
  "shineColors": null,
  "fusionColors": {
    "peak": "#fdf955",
    "mid": "#9cd843",
    "dark": "#387320"
  },
  "tripleColors": null,
  "smooth": false,
  "smoothColors": null,
  "smoothFusion": true,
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
  "textCase": "capitalize",
  "popupChat": false,
  "popupChatColor": null,
  "popupChatDirection": "right",
  "notificationBanner": false,
  "notifAppType": "whatsapp",
  "notifSenderName": null,
  "notifDefaultTransition": "typewriter",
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
    "Fusion"
  ],
  "id": "smooth-fusion",
  "name": "Smooth Fusion",
  "description": "Smooth 3-line layout — big middle word in a Fusion gradient; every word types in (transition changeable, default Typewriter)",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: smoothFusion ----
/**
 * WhiteStair production renderer branch: smoothFusion
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1023952-1030485
 * Condition: b.smoothFusion
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.smoothFusion) {
  const t = (e, t, n) => {
      const o = parseInt(e.slice(1), 16),
        r = parseInt(t.slice(1), 16),
        i = o >> 16 & 255,
        a = o >> 8 & 255,
        l = 255 & o,
        u = r >> 16 & 255,
        s = r >> 8 & 255,
        c = 255 & r;
      return "#" + [Math.round(i + (u - i) * n), Math.round(a + (s - a) * n), Math.round(l + (c - l) * n)].map(e => e.toString(16).padStart(2, "0")).join("");
    },
    n = n => {
      const r = n.peak,
        i = n.mid,
        a = n.dark,
        l = t(i, r, .7),
        u = t(i, a, .5);
      return (0, o.A)({
        backgroundImage: "linear-gradient(90deg, ".concat(l, " 0%, ").concat(i, " 22%, ").concat(r, " 45%, ").concat(r, " 58%, ").concat(u, " 82%, ").concat(a, " 100%)"),
        backgroundColor: "transparent",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        filter: "none",
        display: "inline-block",
        letterSpacing: "-0.02em"
      }, (0, zt.Xr)(e));
    },
    r = b.fusionColors || {
      peak: "#fdf955",
      mid: "#9cd843",
      dark: "#387320"
    },
    i = "#FFFFFF",
    a = "#FFFFFF",
    u = String(e).split("\n").filter(e => void 0 !== e);
  let c = "",
    D = "",
    h = "";
  if (u.length >= 3) {
    var Y = [u[0], u[1], u[2]];
    c = Y[0], D = Y[1], h = Y[2];
  } else if (2 === u.length) {
    var K = (0, l.A)(u, 2);
    c = K[0], D = K[1];
  } else 1 === u.length && (D = u[0]);
  const F = (e, t) => {
      const n = String(e),
        o = rs(b, t, "capitalize");
      return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()).replace(/\B\w/g, e => e.toLowerCase()) : n;
    },
    g = e => {
      if (pa.current && e.textShadow && "none" !== e.textShadow) {
        const t = Vs(e.textShadow);
        if (t) return (0, o.A)((0, o.A)({}, e), {}, {
          filter: t,
          textShadow: "none"
        });
      }
      return e;
    },
    x = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    C = t => (0, It.oc)(x[t], e, b.fontFamily),
    A = (t, n) => g({
      display: "inline-block",
      color: t,
      WebkitTextFillColor: t,
      fontSize: "56%",
      fontWeight: 600,
      letterSpacing: "0.05em",
      lineHeight: 1,
      whiteSpace: "nowrap",
      fontFamily: (0, It.oc)(n, e),
      padding: "0 0.25em",
      textShadow: "0 1px 6px rgba(0,0,0,0.55)"
    }),
    E = e => ({
      color: e,
      WebkitTextFillColor: e
    }),
    v = {
      display: "inline-block",
      fontSize: "1.32em",
      fontWeight: 900,
      lineHeight: 1.04,
      whiteSpace: "nowrap",
      letterSpacing: "-0.02em",
      fontFamily: C(1),
      padding: "0 0.1em"
    },
    k = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    B = !Ji && !pa.current && !f,
    S = d && "default" !== d.id && d.cssClass ? d : null;
  let j = 0,
    M = 0,
    T = 0;
  const I = (Array.isArray(null === s || void 0 === s ? void 0 : s.lineWords) ? s.lineWords : []).flat(),
    z = Number(null === s || void 0 === s ? void 0 : s.start) || 0,
    W = e => (0, m.jsx)("span", {
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "stretch",
        lineHeight: 1,
        gap: 0
      },
      children: e
    }, "smoothfusion_".concat(k)),
    L = (e, t, n) => (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({}, A(e)), {}, {
        alignSelf: t,
        [n]: "-0.05em",
        visibility: "hidden"
      }),
      children: "\xa0"
    }),
    P = (e, t, i, a, l, u) => {
      var c;
      const d = _d[t] || null,
        D = I[u] || null,
        h = D ? Number(D.start) : NaN,
        F = !(!p || !Number.isFinite(h)),
        f = B && op === t,
        g = w(e, t, d, Number.isFinite(h) ? h : (null === s || void 0 === s ? void 0 : s.start) || 0, D && Number.isFinite(Number(D.end)) ? Number(D.end) : null !== (c = null === s || void 0 === s ? void 0 : s.end) && void 0 !== c ? c : (null === s || void 0 === s ? void 0 : s.start) || 0, d && d.transition);
      let x = S;
      if (d && void 0 !== d.transition) if (d.transition && "none" !== d.transition && "default" !== d.transition) {
        const e = (0, Te.A5)(d.transition);
        x = e && e.cssClass && "char" !== e.type ? e : null;
      } else x = null;
      const C = d && "number" === typeof d.dx ? d.dx : 0,
        b = d && "number" === typeof d.dy ? d.dy : 0,
        A = d && "number" === typeof d.scale && d.scale > 0 ? d.scale : 1,
        v = d && d.color ? d.color : null,
        k = d && "number" === typeof d.rotation ? d.rotation : 0,
        T = ka.width || 360,
        W = ka.height || 640,
        L = C || b || 1 !== A || k ? "translate(".concat(C / 100 * T, "px, ").concat(b / 100 * W, "px) scale(").concat(A, ") rotate(").concat(k, "deg)") : void 0;
      a = v || a;
      const P = M * ((null === S || void 0 === S ? void 0 : S.delayBase) || .06);
      M += 1;
      const N = F ? Math.max(0, h - z) : P;
      let R;
      if (x && "char" === x.type) {
        const t = x.delayBase || .04;
        let l = 0;
        const u = () => {
          const e = j++ * t;
          return F ? N + l++ * t : e;
        };
        R = i ? (0, m.jsx)("span", {
          className: x.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, m.jsx)("span", {
            className: v ? void 0 : "clip-text-gradient",
            style: v ? {
              color: v,
              WebkitTextFillColor: v,
              display: "inline-block"
            } : (0, o.A)((0, o.A)({}, n(r)), {}, {
              display: "inline-block"
            }),
            children: (0, Te.p$)(e).map((e, t) => {
              const n = u();
              return (0, m.jsx)("span", {
                className: "char-span",
                style: (0, o.A)({
                  display: "inline",
                  animationDelay: "".concat(n, "s")
                }, y(n)),
                children: e
              }, t);
            })
          })
        }) : (0, m.jsx)("span", {
          className: x.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, Te.p$)(e).map((e, t) => {
            const n = u();
            return (0, m.jsx)("span", {
              className: "char-span",
              style: (0, o.A)((0, o.A)({}, E(a)), {}, {
                animationDelay: "".concat(n, "s")
              }, y(n)),
              children: e
            }, t);
          })
        });
      } else if (x) {
        const t = v ? {
          color: v,
          WebkitTextFillColor: v
        } : i ? $c(r) : E(a);
        R = (0, m.jsx)("span", {
          className: x.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, m.jsx)("span", {
            className: "word-span",
            style: (0, o.A)((0, o.A)({}, t), {}, {
              display: "inline-block",
              animationDelay: "".concat(N, "s")
            }, y(N)),
            children: e
          })
        });
      } else {
        const t = v ? {
          color: v,
          WebkitTextFillColor: v,
          display: "inline-block"
        } : i ? n(r) : (0, o.A)((0, o.A)({}, E(a)), {}, {
          display: "inline-block"
        });
        R = (0, m.jsx)("span", {
          style: t,
          children: e
        });
      }
      return (0, m.jsxs)("span", {
        "data-solo-key": t,
        "data-bp-main": i ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: B ? e => Xy(e, t) : void 0,
        onTouchStart: B ? e => Qy(e, t) : void 0,
        style: (0, o.A)((0, o.A)({}, d && d.textCase ? {
          textTransform: "none" === d.textCase ? "none" : d.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          marginRight: l ? "0.28em" : 0,
          transform: L,
          transformOrigin: "center",
          outline: f ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          cursor: B ? "move" : "default",
          touchAction: "none",
          pointerEvents: B ? "auto" : "none"
        }),
        children: [g || R, f && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, t),
          onTouchStart: e => Vy(e, t),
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
      }, t);
    },
    N = (e, t, n, o) => {
      const r = String(e).split(/\s+/).filter(Boolean);
      return r.map((e, i) => {
        const a = T++;
        return P(F(e, o), "".concat(k, ":").concat(a), t, n, i < r.length - 1, a);
      });
    },
    R = c ? N(c, !1, i, 0) : null,
    O = D ? N(D, !0, "#FFFFFF", 1) : null,
    _ = h ? N(h, !1, a, 2) : null;
  return W((0, m.jsxs)(m.Fragment, {
    children: [R ? (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({}, A(i, C(0))), {}, {
        alignSelf: "flex-start",
        textAlign: "left",
        marginBottom: "-0.05em"
      }),
      children: R
    }, "sfl0") : L(i, "flex-start", "marginBottom"), O ? (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({}, v), {}, {
        alignSelf: "center",
        textAlign: "center"
      }),
      children: O
    }, "sfl1") : (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({}, v), {}, {
        alignSelf: "center",
        textAlign: "center",
        visibility: "hidden"
      }),
      children: "\xa0"
    }, "sfl1"), _ ? (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({}, A(a, C(2))), {}, {
        alignSelf: "flex-end",
        textAlign: "right",
        marginTop: "-0.05em"
      }),
      children: _
    }, "sfl2") : L(a, "flex-end", "marginTop")]
  }));
}


// ---- Public catalog preview: smoothFusion ----
/**
 * WhiteStair public-preview renderer branch: smoothFusion
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 65455-66765
 * Condition: e.smoothFusion
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.smoothFusion) {
  const t = e.fusionColors || {
      peak: "#fdf955",
      mid: "#9cd843",
      dark: "#387320"
    },
    n = "linear-gradient(90deg, ".concat(t.dark, " 0%, ").concat(t.mid, " 35%, ").concat(t.peak, " 50%, ").concat(t.mid, " 65%, ").concat(t.dark, " 100%)"),
    u = (e.textCase || "capitalize").toLowerCase(),
    r = e => {
      const t = String(e);
      return "uppercase" === u ? t.toUpperCase() : "lowercase" === u ? t.toLowerCase() : "capitalize" === u ? t.replace(/\b\w/g, e => e.toUpperCase()).replace(/\B\w/g, e => e.toLowerCase()) : t;
    };
  return (0, U.jsxs)("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "stretch",
      lineHeight: 1,
      gap: 0
    },
    children: [(0, U.jsx)("div", {
      style: {
        alignSelf: "flex-start",
        marginBottom: "-2px",
        fontFamily: e.fontFamily || "Outfit",
        color: "#FFFFFF",
        fontSize: "13px",
        fontWeight: 600,
        letterSpacing: "0.05em",
        whiteSpace: "nowrap"
      },
      children: r("learn to")
    }), (0, U.jsx)("div", {
      style: {
        alignSelf: "center",
        fontFamily: e.fontFamily || "Outfit",
        fontSize: "26px",
        fontWeight: 900,
        letterSpacing: "-0.02em",
        lineHeight: 1,
        whiteSpace: "nowrap",
        background: n,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text"
      },
      children: r("create")
    }), (0, U.jsx)("div", {
      style: {
        alignSelf: "flex-end",
        marginTop: "-2px",
        fontFamily: e.fontFamily || "Outfit",
        color: "#FFFFFF",
        fontSize: "13px",
        fontWeight: 600,
        letterSpacing: "0.05em",
        whiteSpace: "nowrap"
      },
      children: r("captions")
    })]
  });
}

