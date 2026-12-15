/**
 * WhiteStair template effect: Smooth
 * Template ID: smooth
 * Catalog index: 51
 * Description: Three-line kinetic: small prefix slides in, big glowing main word pops up, small suffix slides in
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.smooth)
 * Production alternates:
 * - None
 * Public-preview renderer path: smooth (e.smooth)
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
  "fontFamily": "Poppins",
  "fontSize": 54,
  "fontWeight": 900,
  "color": "#ef4444",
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
  "disableTransitions": true,
  "colorTemplates": [
    {
      "label": "Red",
      "color": "#ef4444",
      "smoothColors": {
        "main": "#ef4444",
        "glow": "#ef4444"
      }
    },
    {
      "label": "Cyan",
      "color": "#22d3ee",
      "smoothColors": {
        "main": "#22d3ee",
        "glow": "#22d3ee"
      }
    },
    {
      "label": "Green",
      "color": "#4ade80",
      "smoothColors": {
        "main": "#4ade80",
        "glow": "#4ade80"
      }
    },
    {
      "label": "Yellow",
      "color": "#facc15",
      "smoothColors": {
        "main": "#facc15",
        "glow": "#facc15"
      }
    },
    {
      "label": "Orange",
      "color": "#fb923c",
      "smoothColors": {
        "main": "#fb923c",
        "glow": "#fb923c"
      }
    },
    {
      "label": "Pink",
      "color": "#f472b6",
      "smoothColors": {
        "main": "#f472b6",
        "glow": "#f472b6"
      }
    },
    {
      "label": "Purple",
      "color": "#a78bfa",
      "smoothColors": {
        "main": "#a78bfa",
        "glow": "#a78bfa"
      }
    },
    {
      "label": "White",
      "color": "#ffffff",
      "smoothColors": {
        "main": "#ffffff",
        "glow": "#ffffff"
      }
    }
  ],
  "shineColors": null,
  "fusionColors": null,
  "tripleColors": null,
  "smooth": true,
  "smoothColors": {
    "main": "#ef4444",
    "glow": "#ef4444"
  },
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
  "lineFonts": [
    "Outfit",
    "Poppins",
    "Outfit"
  ],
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
    "Three-line",
    "Kinetic"
  ],
  "id": "smooth",
  "name": "Smooth",
  "description": "Three-line kinetic: small prefix slides in, big glowing main word pops up, small suffix slides in",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: smooth ----
/**
 * WhiteStair production renderer branch: smooth
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1034381-1041516
 * Condition: b.smooth
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.smooth) {
  const t = b.smoothColors || {
      main: b.color || "#ef4444",
      glow: b.color || "#ef4444"
    },
    n = t.main || b.color || "#ef4444",
    r = t.glow || n,
    i = t.line1 || "#FFFFFF",
    a = t.line3 || "#FFFFFF",
    u = String(e).split("\n").filter(e => void 0 !== e);
  let c = "",
    d = "",
    D = "";
  if (u.length >= 3) {
    var V = [u[0], u[1], u[2]];
    c = V[0], d = V[1], D = V[2];
  } else if (2 === u.length) {
    var $ = (0, l.A)(u, 2);
    c = $[0], d = $[1];
  } else 1 === u.length && (d = u[0]);
  const h = u.length >= 3 ? [0, 1, 2] : 2 === u.length ? [0, 1, -1] : [-1, 0, -1],
    F = Array.isArray(null === s || void 0 === s ? void 0 : s.lineWords) ? s.lineWords : null,
    g = Number(null === s || void 0 === s ? void 0 : s.start),
    x = (e, t) => {
      const n = h[e];
      if (!p && !b.hookStack || !F || n < 0 || !Number.isFinite(g)) return t;
      const o = F[n],
        r = o && o[0] ? Number(o[0].start) : NaN;
      return Number.isFinite(r) ? Math.max(0, r - g) : t;
    },
    C = x(0, 0),
    A = x(1, .2),
    E = x(2, .4),
    v = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    k = t => (0, It.oc)(v[t], e, b.fontFamily),
    B = e => rs(b, e, "capitalize"),
    S = (e, t) => {
      const n = String(e),
        o = B(t);
      return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()).replace(/\B\w/g, e => e.toLowerCase()) : n;
    },
    j = e => {
      if (pa.current && e.textShadow && "none" !== e.textShadow) {
        const t = Vs(e.textShadow);
        if (t) return (0, o.A)((0, o.A)({}, e), {}, {
          filter: t,
          textShadow: "none"
        });
      }
      return e;
    },
    M = e => j({
      display: "inline-block",
      color: e,
      WebkitTextFillColor: e,
      fontSize: "46%",
      fontWeight: 600,
      letterSpacing: "0.05em",
      lineHeight: 1,
      whiteSpace: "nowrap",
      textShadow: "0 1px 6px rgba(0,0,0,0.55)"
    }),
    T = j({
      display: "inline-block",
      color: n,
      WebkitTextFillColor: n,
      fontSize: "1.32em",
      fontWeight: 900,
      letterSpacing: "-0.02em",
      lineHeight: 1.02,
      whiteSpace: "nowrap",
      fontFamily: k(1),
      textShadow: "0 0 5px ".concat(r, "99, 0 0 11px ").concat(r, "55")
    }),
    I = (null === s || void 0 === s ? void 0 : s.blockId) || "none";
  if (b.hookStack) {
    const e = !f && !Ji && !pa.current,
      t = b.hookBoxColor || "#FF0000",
      r = ka.width || 360,
      l = ka.height || 640,
      u = Number.isFinite(g) ? g : 0,
      p = (e, t, n) => {
        const o = h[e],
          r = F && o >= 0 && F[o] ? F[o][t] : null,
          i = r ? Number(r.start) : NaN;
        return Number.isFinite(i) ? Math.max(0, i - u) : n + .12 * t;
      },
      x = [c, d, D].map(e => String(e || "").split(/\s+/).filter(Boolean)),
      v = [0, x[0].length, x[0].length + x[1].length],
      B = x.flat(),
      j = rc(0, B),
      M = (e, t) => {
        const n = h[e];
        return F && n >= 0 && F[n] ? F[n][t] : null;
      },
      T = (e, t) => "".concat(I, ":").concat(v[e] + t),
      z = (e, t) => ic(_d[T(e, t)], x[e][t], j === v[e] + t),
      W = (t, n, i, a, u, c, d) => {
        var p;
        const D = T(n, i),
          h = _d[D] || null,
          F = ac(h, c),
          f = e && (op === D || lp.includes(D)),
          g = h && "number" === typeof h.dx ? h.dx : 0,
          x = h && "number" === typeof h.dy ? h.dy : 0,
          C = h && "number" === typeof h.scale && h.scale > 0 ? h.scale : 1,
          b = h && "number" === typeof h.rotation ? h.rotation : 0,
          A = h && "number" === typeof h.sizeMul && h.sizeMul > 0 ? h.sizeMul : 1,
          E = M(n, i),
          v = Number.isFinite(Number(null === E || void 0 === E ? void 0 : E.start)) ? Number(E.start) : (null === s || void 0 === s ? void 0 : s.start) || 0,
          k = Number.isFinite(Number(null === E || void 0 === E ? void 0 : E.end)) ? Number(E.end) : null !== (p = null === s || void 0 === s ? void 0 : s.end) && void 0 !== p ? p : v,
          B = w(t, D, h, v, k, h && h.transition);
        return (0, m.jsxs)("span", {
          "data-solo-key": D,
          "data-bp-unit": "1",
          "data-bp-main": 1 === n ? "1" : void 0,
          onMouseDown: e ? e => Qy(e, D) : void 0,
          onTouchStart: e ? e => Qy(e, D) : void 0,
          style: (0, o.A)((0, o.A)({
            display: "inline-block",
            position: "relative",
            transform: pc(g, x, C, b, r, l),
            transformOrigin: "center center"
          }, 1 !== A ? {
            fontSize: "".concat(A, "em")
          } : null), {}, {
            cursor: e ? "move" : "default",
            touchAction: "none",
            outline: f ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: e ? "auto" : "none"
          }),
          children: [B || (0, m.jsx)("span", {
            className: "hook-line",
            style: (0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)({
              display: "inline-block"
            }, u), F ? {
              fontStyle: "italic",
              fontWeight: 1 === n ? 900 : 500
            } : null), d ? {
              color: "#FFFFFF",
              WebkitTextFillColor: "#FFFFFF",
              filter: "none"
            } : null), h && h.color ? {
              color: h.color,
              WebkitTextFillColor: h.color
            } : null), h && h.fontFamily ? {
              fontFamily: (0, It.oc)("'".concat(h.fontFamily, "', sans-serif"), t)
            } : null), h && h.textCase ? {
              textTransform: "none" === h.textCase ? "none" : h.textCase
            } : null), {}, {
              animationDelay: "".concat(a, "s")
            }, y(a)),
            children: t
          }), f && op === D && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, D),
            onTouchStart: e => Vy(e, D),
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
            title: "Resize"
          })]
        }, D);
      },
      L = (e, n, r, i, a) => {
        const l = [];
        for (let u = 0; u < n.length;) if (l.length && l.push(" "), z(e, u)) {
          let s = u;
          for (; s + 1 < n.length && z(e, s + 1);) s += 1;
          const c = p(e, u, r),
            d = [];
          for (let t = u; t <= s; t += 1) t > u && d.push(" "), d.push(W(n[t], e, t, p(e, t, r), i, a(t), !0));
          const D = c + .08;
          l.push((0, m.jsxs)("span", {
            style: {
              position: "relative",
              display: "inline-block",
              isolation: "isolate",
              padding: 1 === e ? "0.02em 0.2em 0.06em" : "0.04em 0.26em 0.1em"
            },
            children: [(0, m.jsx)("span", {
              "aria-hidden": "true",
              className: "hook-wipe",
              style: (0, o.A)({
                position: "absolute",
                inset: 0,
                zIndex: -1,
                background: t,
                borderRadius: "0.16em",
                animationDelay: "".concat(D, "s")
              }, y(D))
            }), d]
          }, "run".concat(u))), u = s + 1;
        } else l.push(W(n[u], e, u, p(e, u, r), i, a(u), !1)), u += 1;
        return l;
      },
      P = (e, t) => S(e, t),
      N = (e, t, n, o, r, i) => {
        const a = P(x[e].join(" "), t).split(/\s+/).filter(Boolean);
        return (0, m.jsx)("span", {
          style: {
            display: "block",
            alignSelf: "center",
            whiteSpace: "nowrap",
            textAlign: "center",
            fontFamily: k(t),
            fontWeight: 400,
            fontSize: "0.5em",
            letterSpacing: "-0.03em",
            lineHeight: 1,
            marginTop: r,
            marginBottom: i
          },
          children: L(e, a, n, {
            color: o,
            WebkitTextFillColor: o,
            filter: "drop-shadow(0 0.08em 0.18em rgba(0,0,0,0.6))"
          }, e => a.length > 1 && e === a.length - 1)
        });
      },
      R = P(x[1].join(" "), 1).split(/\s+/).filter(Boolean).map((e, t) => nc(x[1][t]) ? "YouTube" : e),
      O = R.some((e, t) => z(1, t)),
      _ = {
        color: n,
        WebkitTextFillColor: n,
        filter: "drop-shadow(0 0.06em 0.14em rgba(0,0,0,0.75))"
      };
    return (0, m.jsxs)("span", {
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1,
        gap: 0
      },
      children: [c ? N(0, 0, C, i, 0, "-0.32em") : null, (0, m.jsx)("span", {
        style: {
          display: "block",
          alignSelf: "center",
          whiteSpace: "nowrap",
          textAlign: "center",
          fontFamily: k(1),
          fontWeight: 900,
          fontSize: "1.25em",
          letterSpacing: "-0.05em",
          lineHeight: .92,
          margin: O ? "0.06em 0" : 0
        },
        children: L(1, R, A, _, () => !1)
      }), D ? N(2, 2, E, a, "-0.12em", 0) : null]
    }, "hook_".concat(I));
  }
  return (0, m.jsxs)("span", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "stretch",
      lineHeight: 1,
      gap: 0
    },
    children: [c ? (0, m.jsx)("span", {
      "data-bp-unit": "1",
      className: "smooth-line-1",
      style: (0, o.A)((0, o.A)({}, M(i)), {}, {
        alignSelf: "flex-start",
        textAlign: "left",
        marginBottom: "-0.1em",
        fontFamily: k(0),
        animationDelay: "".concat(C, "s")
      }, y(C)),
      children: S(c, 0)
    }) : (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({}, M(i)), {}, {
        alignSelf: "flex-start",
        marginBottom: "-0.1em",
        visibility: "hidden"
      }),
      children: "\xa0"
    }), (0, m.jsx)("span", {
      "data-bp-unit": "1",
      "data-bp-main": "1",
      className: "smooth-line-2",
      style: (0, o.A)((0, o.A)({}, T), {}, {
        alignSelf: "center",
        textAlign: "center",
        animationDelay: "".concat(A, "s")
      }, y(A)),
      children: d ? S(d, 1) : " "
    }), D ? (0, m.jsx)("span", {
      "data-bp-unit": "1",
      className: "smooth-line-3",
      style: (0, o.A)((0, o.A)({}, M(a)), {}, {
        alignSelf: "flex-end",
        textAlign: "right",
        marginTop: "-0.1em",
        fontFamily: k(2),
        animationDelay: "".concat(E, "s")
      }, y(E)),
      children: S(D, 2)
    }) : (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({}, M(a)), {}, {
        alignSelf: "flex-end",
        marginTop: "-0.1em",
        visibility: "hidden"
      }),
      children: "\xa0"
    })]
  }, "smooth_".concat(I));
}


// ---- Public catalog preview: smooth ----
/**
 * WhiteStair public-preview renderer branch: smooth
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 67537-68761
 * Condition: e.smooth
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.smooth) {
  const t = e.smoothColors || {
      main: e.color || "#ef4444",
      glow: e.color || "#ef4444"
    },
    n = t.main || e.color || "#ef4444",
    u = t.glow || n,
    r = Array.isArray(e.lineFonts) ? e.lineFonts : [],
    i = t.line1 || "#FFFFFF",
    o = t.line3 || "#FFFFFF",
    a = (e.textCase || "capitalize").toLowerCase(),
    s = e => {
      const t = String(e);
      return "uppercase" === a ? t.toUpperCase() : "lowercase" === a ? t.toLowerCase() : "capitalize" === a ? t.replace(/\b\w/g, e => e.toUpperCase()).replace(/\B\w/g, e => e.toLowerCase()) : t;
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
        fontFamily: r[0] || "Outfit",
        color: i,
        fontSize: "10px",
        fontWeight: 600,
        letterSpacing: "0.05em",
        whiteSpace: "nowrap"
      },
      children: s("learn to")
    }), (0, U.jsx)("div", {
      style: {
        alignSelf: "center",
        fontFamily: r[1] || "Poppins",
        color: n,
        fontSize: "26px",
        fontWeight: 900,
        letterSpacing: "-0.02em",
        lineHeight: 1,
        whiteSpace: "nowrap",
        textShadow: "0 0 4px ".concat(u, "99, 0 0 9px ").concat(u, "55")
      },
      children: s("create")
    }), (0, U.jsx)("div", {
      style: {
        alignSelf: "flex-end",
        marginTop: "-2px",
        fontFamily: r[2] || "Outfit",
        color: o,
        fontSize: "10px",
        fontWeight: 600,
        letterSpacing: "0.05em",
        whiteSpace: "nowrap"
      },
      children: s("captions")
    })]
  });
}

