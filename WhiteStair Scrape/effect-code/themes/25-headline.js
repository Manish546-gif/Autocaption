/**
 * WhiteStair template effect: Headline
 * Template ID: headline
 * Catalog index: 25
 * Description: Small tracked top line over a giant glowing, shining condensed headline — words appear, then both lines zoom
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: genericTransition
 * Production alternates:
 * - None
 * Public-preview renderer path: headline ("headline"===e.id)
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
  "fontFamily": "Inter",
  "fontSize": 48,
  "fontWeight": 800,
  "color": "#FFFFFF",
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
  "customCSS": {
    "backgroundColor": "transparent",
    "boxShadow": "none",
    "lineHeight": 0.95
  },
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
  "line2Style": {
    "color": "#FFAA00",
    "fontFamily": "Anton",
    "textCase": "uppercase",
    "letterSpacing": "0.01em"
  },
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
    "Inter",
    "Anton"
  ],
  "textCase": "uppercase",
  "popupChat": false,
  "popupChatColor": null,
  "popupChatDirection": "right",
  "notificationBanner": false,
  "notifAppType": "whatsapp",
  "notifSenderName": null,
  "notifDefaultTransition": "appear-zoom",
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
    "Bold",
    "New"
  ],
  "id": "headline",
  "name": "Headline",
  "description": "Small tracked top line over a giant glowing, shining condensed headline — words appear, then both lines zoom",
  "lineScales": [
    0.65,
    3.1
  ],
  "headlineWords": 8,
  "headlineGlow": {
    "top": "#FFD780",
    "color": "#FFAA00",
    "bottom": "#E08A00",
    "shine": "#FFF0C8",
    "stretchY": 1.15
  },
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: generic/default transition path ----
/**
 * WhiteStair reference source extracted from:
 * https://whitestair.com/static/js/app.69c28a9a.chunk.js
 * Webpack module: 7038
 * Generated: 2026-12-15T11:53:38.348Z
 *
 * This is de-minified reference code. Production names remain minified because the
 * deployed site does not publish source maps. Review licensing before redistribution.
 * Extract: py, the generic per-word transition renderer used by templates without a
 * dedicated effect branch.
 */

const renderGenericTransition = function (e, t) {
  var n;
  let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
    a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
  if (!e) return null;
  const u = a ? a.block : Xx || Lm.current,
    s = a ? a.settings : zF,
    c = a ? a.wordByWord : qm,
    d = pa.current && !(null !== a && void 0 !== a && a.isOverlay),
    p = d ? Math.max(0, oa - (null !== (n = null === u || void 0 === u ? void 0 : u.start) && void 0 !== n ? n : 0)) : 0,
    D = e => d ? {
      "--cap-delay": "".concat(e - p, "s")
    } : null,
    h = (null === u || void 0 === u ? void 0 : u.theme) || null || s || {},
    F = (0, o.A)((0, o.A)({}, (0, Fe.gh)(h.id) || {}), Object.fromEntries(Object.entries(h).filter(e => null !== (0, l.A)(e, 2)[1])));
  if (F.noCaption || "no-caption" === h.id || "no-caption" === (null === u || void 0 === u ? void 0 : u.themeId)) return null;
  if (F.disableTransitions) return e;
  const f = String(e).split("\n").map(e => e.replace(/\r/g, "")),
    g = "".concat(i, "_").concat((null === t || void 0 === t ? void 0 : t.id) || "default"),
    x = F.line2Style || null,
    y = Array.isArray(F.lineFonts) ? F.lineFonts : null,
    C = e => {
      const t = Number(null === u || void 0 === u ? void 0 : u.headlineHl);
      return Number.isFinite(t) && f.length > 1 ? e === t : e >= 1 || 1 === f.length;
    },
    b = e => {
      const t = F.headlineGlow ? C(e) ? 1 : 0 : e,
        n = (e => y && y[e] ? y[e] : null)(t),
        r = Array.isArray(F.lineCases) ? F.lineCases[t] : null;
      if (!x && !n && !r && 1 === wc(F, t)) return null;
      const i = 0 === t ? F.color || "#FFFFFF" : (null === x || void 0 === x ? void 0 : x.color) || F.color,
        a = (null === x || void 0 === x ? void 0 : x.textCase) || (null === x || void 0 === x ? void 0 : x.textTransform) || "lowercase",
        l = n || (0 === t || null === x || void 0 === x ? void 0 : x.fontFamily) || void 0,
        s = 0 === t || F.headlineGlow ? "none" : (null === x || void 0 === x ? void 0 : x.textShadow) || void 0;
      let c = kc(F, t);
      if (F.headlineGlow) {
        const n = Array.isArray(null === u || void 0 === u ? void 0 : u.lineWords) && u.lineWords.length === f.length ? u.lineWords[e] : null,
          o = Array.isArray(n) && n.length ? n.map(e => {
            var t;
            return String(null !== (t = null === e || void 0 === e ? void 0 : e.word) && void 0 !== t ? t : "");
          }).join(" ") : String(f[e] || ""),
          r = o.replace(/\s+/g, "").length + .5 * (o.match(/\s+/g) || []).length,
          i = Array.isArray(F.headlineFit) ? F.headlineFit : null,
          a = i && Number(i[t]) > 0 ? Number(i[t]) : 0 === t ? 20 : 7.5,
          l = r > a ? a / r : 1,
          s = wc(F, t) * l;
        c = 1 === s ? void 0 : "calc(1em * ".concat(s.toFixed(4), ")");
      }
      const d = (0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)({
        color: i,
        WebkitTextFillColor: i,
        fontSize: c
      }, F.headlineGlow ? {
        whiteSpace: "nowrap",
        textRendering: "geometricPrecision",
        WebkitFontSmoothing: "antialiased"
      } : null), {}, {
        textShadow: s,
        textTransform: r ? "none" === r ? "none" : r : 0 === t ? void 0 : a,
        letterSpacing: 0 === t ? void 0 : (null === x || void 0 === x ? void 0 : x.letterSpacing) || void 0,
        fontFamily: (0, It.oc)(l, f[t], F.fontFamily),
        display: "inline"
      }, t > 0 && null !== x && void 0 !== x && x.strokeColor ? {
        WebkitTextStroke: "".concat(x.strokeWidth || "0.1em", " ").concat(x.strokeColor),
        paintOrder: "stroke fill"
      } : null), t > 0 && null !== x && void 0 !== x && x.padX ? {
        display: "inline-block",
        padding: "0 ".concat(x.padX)
      } : null), t > 0 && null !== x && void 0 !== x && x.fontWeight ? {
        fontWeight: x.fontWeight
      } : null), t > 0 && null !== x && void 0 !== x && x.squeezeX ? {
        display: "inline-block",
        whiteSpace: "nowrap",
        transform: "scaleX(".concat(x.squeezeX, ")"),
        transformOrigin: "50% 50%"
      } : null);
      if (pa.current && s && "none" !== s) {
        const e = Vs(s);
        e && (d.filter = e, d.textShadow = "none", d.display = "inline-block");
      }
      return d;
    };
  if (!t || "default" === t.id || !t.cssClass) return (0, m.jsx)(m.Fragment, {
    children: f.map((e, t) => {
      const n = b(t);
      if (F.headlineFire && F.headlineGlow) {
        var i, a, l, u;
        const s = C(t),
          c = s ? null === (i = (0, Fe.gh)(F.id)) || void 0 === i || null === (a = i.line2Style) || void 0 === a ? void 0 : a.color : null === (l = (0, Fe.gh)(F.id)) || void 0 === l ? void 0 : l.color,
          D = (0, Te.pJ)(s ? null === (u = F.line2Style) || void 0 === u ? void 0 : u.color : F.color, c);
        return (0, m.jsxs)(r.Fragment, {
          children: [(0, m.jsx)("span", {
            style: n || void 0,
            children: (0, m.jsx)("span", {
              style: {
                display: "inline-block",
                filter: (0, Te.W7)(D ? D.glow : void 0),
                letterSpacing: s ? void 0 : "0.16em"
              },
              children: (0, m.jsx)("span", {
                className: d ? void 0 : "h2-fire-fill",
                style: (0, o.A)((0, o.A)({
                  display: "inline-block",
                  whiteSpace: "nowrap"
                }, (0, Te.$8)(d ? p : null, D)), (0, zt.Xr)(e)),
                children: e
              })
            })
          }), t < f.length - 1 && (0, m.jsx)("br", {})]
        }, "".concat(g, "_plain_").concat(t));
      }
      return (0, m.jsxs)(r.Fragment, {
        children: [n ? (0, m.jsx)("span", {
          style: n,
          children: e
        }) : e, t < f.length - 1 && (0, m.jsx)("br", {})]
      }, "".concat(g, "_plain_").concat(t));
    })
  });
  if ("char" === t.type) {
    let e = 0;
    const n = () => {
      const n = e * t.delayBase;
      return e += 1, n;
    };
    return (0, m.jsx)("span", {
      className: t.cssClass,
      style: {
        display: "inline"
      },
      children: f.map((e, t) => {
        const i = b(t),
          a = e.split(/\s+/).filter(Boolean),
          l = [];
        return a.forEach((e, r) => {
          const i = (0, Te.p$)(e);
          if (l.push((0, m.jsx)("span", {
            style: {
              display: "inline-block"
            },
            children: i.map((e, i) => {
              const a = n();
              return (0, m.jsx)("span", {
                className: "char-span",
                style: (0, o.A)({
                  animationDelay: "".concat(a, "s")
                }, D(a)),
                children: e
              }, "".concat(t, "_").concat(r, "_").concat(i));
            })
          }, "".concat(t, "_w").concat(r))), r < a.length - 1) {
            const e = n();
            l.push((0, m.jsx)("span", {
              className: "char-span",
              style: (0, o.A)({
                animationDelay: "".concat(e, "s")
              }, D(e)),
              children: " "
            }, "".concat(t, "_sp").concat(r)));
          }
        }), (0, m.jsxs)(r.Fragment, {
          children: [i ? (0, m.jsx)("span", {
            style: i,
            children: l
          }) : l, t < f.length - 1 && (0, m.jsx)("br", {})]
        }, "".concat(g, "_line_").concat(t));
      })
    }, g);
  }
  const A = (c || t.realTimings) && (null === u || void 0 === u ? void 0 : u.lineWords) && void 0 !== (null === u || void 0 === u ? void 0 : u.start),
    E = (null === u || void 0 === u ? void 0 : u.start) || 0;
  let v = 0,
    w = null,
    k = null;
  const B = e => e * Te.SE,
    S = "headline" === F.id || !!F.headlineFire,
    j = t.lineByLine && !S;
  if (t.zoomAfterAll) {
    let e = 0;
    ((null === u || void 0 === u ? void 0 : u.lineWords) || []).forEach(t => (t || []).forEach(t => {
      var n;
      const o = Number(null !== (n = null === t || void 0 === t ? void 0 : t.end) && void 0 !== n ? n : null === t || void 0 === t ? void 0 : t.start);
      Number.isFinite(o) && (e = Math.max(e, o - E));
    })), e > 0 || (e = Math.max(0, (Number(null === u || void 0 === u ? void 0 : u.end) || E) - E));
    const t = j ? B(Math.max(0, f.length - 1)) : 0;
    w = t, k = Math.max(t + .4, e);
  }
  const M = (0, m.jsx)("span", {
    className: "".concat(j ? "".concat(t.cssClass, " az-lines") : t.cssClass).concat(F.headlineFire ? " h2-fire" : ""),
    style: {
      display: "inline"
    },
    children: f.map((e, n) => {
      const i = b(n),
        a = e.split(/\s+/).filter(Boolean),
        l = A ? u.lineWords[n] || [] : null,
        s = [];
      a.forEach((e, r) => {
        let i;
        const u = j ? 0 : r;
        i = A && l && l[u] ? Math.max(0, l[u].start - E) : (j ? n : v) * t.delayBase, v += 1;
        const c = F.headlineGlow || null;
        if (c && F.headlineFire) {
          var h, f, g, x;
          const t = C(n),
            a = t ? null === (h = (0, Fe.gh)(F.id)) || void 0 === h || null === (f = h.line2Style) || void 0 === f ? void 0 : f.color : null === (g = (0, Fe.gh)(F.id)) || void 0 === g ? void 0 : g.color,
            l = t ? null === (x = F.line2Style) || void 0 === x ? void 0 : x.color : F.color,
            u = (0, Te.pJ)(l, a);
          s.push((0, m.jsx)("span", {
            className: "word-span",
            style: (0, o.A)({
              display: "inline-block",
              animationDelay: "".concat(i, "s"),
              letterSpacing: t ? void 0 : "0.16em"
            }, D(i)),
            children: (0, m.jsx)("span", {
              style: {
                display: "inline-block",
                filter: (0, Te.W7)(u ? u.glow : void 0),
                textShadow: "none"
              },
              children: (0, m.jsx)("span", {
                className: d ? void 0 : "h2-fire-fill",
                style: (0, o.A)((0, o.A)({
                  display: "inline-block"
                }, (0, Te.$8)(d ? p : null, u)), (0, zt.Xr)(e)),
                children: e
              })
            })
          }, "".concat(n, "_").concat(r)));
        } else if (c && C(n)) {
          var y, b, w;
          const t = null === (y = F.line2Style) || void 0 === y ? void 0 : y.color,
            a = t && t.toLowerCase() !== String(c.color).toLowerCase() && t.toLowerCase() !== String((null === (b = (0, Fe.gh)("headline")) || void 0 === b || null === (w = b.line2Style) || void 0 === w ? void 0 : w.color) || "").toLowerCase() ? t : c.color,
            l = (0, Fn.xW)(a),
            u = (0, Fn.R1)(e, a, null);
          s.push((0, m.jsx)("span", {
            className: "word-span",
            style: (0, o.A)((0, o.A)({
              display: "inline-block",
              animationDelay: "".concat(i, "s")
            }, c.stretchY ? {
              transform: "scaleY(".concat(c.stretchY, ")"),
              transformOrigin: "50% 100%",
              marginTop: "".concat((.9 * (c.stretchY - 1)).toFixed(2), "em")
            } : null), D(i)),
            children: (0, m.jsx)("span", {
              style: (0, o.A)((0, o.A)({
                display: "inline-block",
                filter: l,
                textShadow: "none"
              }, (0, sn.SR)(u)), (0, zt.Xr)(e)),
              children: e
            })
          }, "".concat(n, "_").concat(r)));
        } else {
          const t = c && !C(n) ? ((e, t) => {
            if (!pa.current) return (0, o.A)((0, o.A)({}, e), {}, {
              textShadow: t
            });
            const n = Vs(t);
            return n ? (0, o.A)((0, o.A)({}, e), {}, {
              filter: n,
              textShadow: "none"
            }) : (0, o.A)((0, o.A)({}, e), {}, {
              textShadow: t
            });
          })({}, "0 2px 4px rgba(0,0,0,0.6)") : null;
          s.push((0, m.jsx)("span", {
            className: "word-span",
            style: (0, o.A)((0, o.A)({
              animationDelay: "".concat(i, "s")
            }, t), D(i)),
            children: e
          }, "".concat(n, "_").concat(r)));
        }
        r < a.length - 1 && s.push((0, m.jsx)("span", {
          className: "word-span",
          style: (0, o.A)({
            animationDelay: "".concat(i, "s"),
            marginInlineEnd: (0, zt.sp)(e) ? "0.15em" : 0
          }, D(i)),
          children: " "
        }, "".concat(n, "_sp").concat(r)));
      });
      let c = i ? (0, m.jsx)("span", {
        style: i,
        children: s
      }) : s;
      if (j) {
        var h;
        const e = B(n),
          t = Math.max(.3, (null !== (h = k) && void 0 !== h ? h : e + .8) - e);
        if (d) {
          const n = Ds((p - e) / .25),
            o = hs(.25, .6, .4, 1, Ds((p - e) / t));
          c = (0, m.jsx)("span", {
            style: {
              display: "inline-block",
              transformOrigin: "50% 60%",
              opacity: n,
              transform: "scale(".concat((.7 + .3 * o).toFixed(5), ")")
            },
            children: c
          });
        } else c = (0, m.jsx)("span", {
          className: "az-line",
          style: {
            "--az-dur": "".concat(t, "s"),
            animationDelay: "".concat(e, "s")
          },
          children: c
        });
      }
      return (0, m.jsxs)(r.Fragment, {
        children: [c, n < f.length - 1 && (0, m.jsx)("br", {})]
      }, "".concat(g, "_line_").concat(n));
    })
  }, g);
  return null !== w ? (0, m.jsx)("span", {
    className: d ? void 0 : F.headlineFire ? "appear-zoom-wrap az-headline2-zoom" : "headline" === F.id ? "appear-zoom-wrap az-headline-zoom" : "appear-zoom-wrap",
    style: d ? {
      display: "inline-block",
      transformOrigin: "50% 50%",
      transform: "scale(".concat((F.headlineFire ? .9 + .13 * Ds((p - w) / Math.max(.3, k - w)) : "headline" === F.id ? .78 + .26 * Ds((p - w) / Math.max(.3, k - w)) : .94 + .06 * hs(.25, .6, .4, 1, Ds((p - w) / Math.max(.3, k - w)))).toFixed(5), ")")
    } : {
      animationDelay: "".concat(w, "s"),
      animationDuration: "".concat(Math.max(.3, k - w), "s")
    },
    children: M
  }, "".concat(g, "_zoom")) : M;
};


// ---- Public catalog preview: headline ----
/**
 * WhiteStair public-preview renderer branch: headline
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 42221-43152
 * Condition: "headline"===e.id
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if ("headline" === e.id) {
  const t = e.line2Style && e.line2Style.color || e.headlineGlow && e.headlineGlow.color || "#FFAA00";
  return (0, U.jsxs)("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: .95,
      textTransform: "uppercase"
    },
    children: [(0, U.jsx)("span", {
      style: {
        fontFamily: "'Inter', sans-serif",
        fontWeight: 800,
        fontSize: "9px",
        letterSpacing: "0.02em",
        color: e.color || "#FFFFFF",
        textShadow: "0 1px 3px rgba(0,0,0,0.6)",
        marginBottom: "2px",
        whiteSpace: "nowrap"
      },
      children: "Stop scrolling and"
    }), (0, U.jsx)("span", {
      style: {
        display: "inline-block",
        transform: "scaleY(1.15)",
        transformOrigin: "50% 100%",
        filter: (0, k.xW)(t)
      },
      children: (0, U.jsx)("span", {
        style: {
          fontFamily: "'Anton', sans-serif",
          fontSize: "26px",
          letterSpacing: "0.01em",
          whiteSpace: "nowrap",
          backgroundImage: (0, k.R1)("Earn more", t, null),
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent"
        },
        children: "Earn more"
      })
    })]
  });
}

