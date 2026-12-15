/**
 * WhiteStair template effect: Clean Classic
 * Template ID: clean
 * Catalog index: 23
 * Description: Bold white captions that rotate four big/small word layouts as the reel runs
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.impactGlow)
 * Production alternates:
 * - None
 * Public-preview renderer path: impactGlowClean (e.impactGlow&&"clean"===e.impactVariant)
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
  "fontSize": 80,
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
  "impactGlow": true,
  "impactVariant": "clean",
  "impactAccent": "#FFFFFF",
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
    "Inter",
    "Inter"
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
  "tags": [
    "Minimal"
  ],
  "id": "clean",
  "name": "Clean Classic",
  "description": "Bold white captions that rotate four big/small word layouts as the reel runs",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: impactGlow ----
/**
 * WhiteStair production renderer branch: impactGlow
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1075754-1080959
 * Condition: b.impactGlow
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.impactGlow) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = String(e).split("\n"),
    a = (0, An.n5)(b),
    u = (0, An.zb)(b),
    c = b.impactAccent || ((0, An.uu)(b) ? An.Og : An.mR),
    p = b.impactColor || An.hD,
    D = {
      accent: c,
      text: p
    },
    h = !f && !Ji && !pa.current,
    F = ka.width || 360,
    x = ka.height || 640,
    y = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    C = d && d.id && "default" !== d.id ? d : null,
    E = a.map((e, t) => (i[t] || "").split(" ").filter(Boolean)),
    v = a.map((e, t) => (0, An.Es)(E[t].join(" ").length, e)),
    k = [];
  E.reduce((e, t) => (k.push(e), e + t.length), 0);
  const B = function (e, i, a, l) {
    var c, d, f;
    let E = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const B = E && null != E.role ? E.role : i,
      S = r && r[i] && r[i][a] || null,
      j = S ? Math.max(0, Number(S.start) - n) : 0,
      M = S && Number.isFinite(Number(S.start)) ? Number(S.start) : n,
      T = g ? {
        "--cap-delay": "".concat(M - oa, "s")
      } : null,
      I = "".concat(t, ":").concat(k[i] + a),
      z = _d[I] || null,
      W = h && op === I,
      L = w(l, I, z, null !== (c = S && S.start) && void 0 !== c ? c : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (d = S && S.end) && void 0 !== d ? d : null !== (f = null === s || void 0 === s ? void 0 : s.end) && void 0 !== f ? f : (null === s || void 0 === s ? void 0 : s.start) || 0, z && z.transition),
      P = z && "number" === typeof z.sizeMul ? z.sizeMul : 1,
      N = z && "number" === typeof z.scale ? z.scale : 1,
      R = z && "number" === typeof z.rotation ? z.rotation : 0,
      O = z && "number" === typeof z.dx ? z.dx : 0,
      _ = z && "number" === typeof z.dy ? z.dy : 0,
      H = z && z.fontFamily || null;
    let G = C;
    z && z.transition && "none" !== z.transition && "default" !== z.transition && (G = (0, Te.A5)(z.transition));
    const U = G && G.cssClass ? G.cssClass : "",
      Z = !!U && "char" === G.type,
      q = e.rem * An.hT * (E && null != E.fit ? E.fit : v[i]) * P,
      Y = z && z.textCase || rs(b, B),
      K = as(Y) ? os(l, Y) : (0, An.vQ)(l, e),
      Q = z && z.color || D[e.paint] || p,
      X = (0, o.A)((0, o.A)((0, o.A)({
        fontFamily: (0, It.oc)("'".concat(H || y[B] || e.font, "', sans-serif"), K),
        fontWeight: e.weight,
        fontSize: "".concat(q.toFixed(4), "em"),
        lineHeight: e.lh,
        whiteSpace: "nowrap",
        display: "inline-block"
      }, e.ls ? {
        letterSpacing: (0, An.dR)(e.ls, q)
      } : null), e.bevel ? null : {
        color: Q,
        WebkitTextFillColor: Q
      }), {}, {
        filter: b.impactNoGlow ? "none" : (0, An.yI)(e, Q, q),
        animationDelay: "".concat(j, "s")
      }, T);
    return (0, m.jsxs)("span", {
      "data-solo-key": I,
      "data-bp-main": 0 === B ? "1" : void 0,
      "data-bp-unit": "1",
      onMouseDown: h ? e => Xy(e, I) : void 0,
      onTouchStart: h ? e => Qy(e, I) : void 0,
      style: (0, o.A)((0, o.A)({}, z && z.textCase ? {
        textTransform: "none" === z.textCase ? "none" : z.textCase
      } : null), {}, {
        display: "flex",
        position: "relative",
        transform: "translate(".concat(O / 100 * F, "px, ").concat(_ / 100 * x, "px) scale(").concat(N, ") rotate(").concat(R, "deg)"),
        transformOrigin: "center center",
        cursor: h ? "move" : "default",
        touchAction: "none",
        outline: W ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
        outlineOffset: "2px",
        borderRadius: "3px",
        pointerEvents: h ? "auto" : "none"
      }),
      children: [L, !L && (0, m.jsx)(m.Fragment, {
        children: (() => {
          const t = G && G.delayBase || .04,
            n = e => (0, Te.p$)(String(e)).map((e, n) => (0, m.jsx)("span", {
              className: "char-span",
              style: (0, o.A)({
                animationDelay: "".concat(j + n * t, "s")
              }, g ? {
                "--cap-delay": "".concat(M + n * t - oa, "s")
              } : null),
              children: e
            }, n)),
            r = t => e.bevel ? (0, m.jsx)(An.$T, {
              text: K,
              color: Q,
              emSize: q,
              renderContent: t
            }) : t ? t(K) : K;
          if (Z) {
            X.animationDelay;
            const e = (0, A.A)(X, Su);
            return (0, m.jsx)("span", {
              className: U,
              style: e,
              children: r(n)
            });
          }
          return U ? (0, m.jsx)("span", {
            className: U,
            style: {
              display: "inline-flex"
            },
            children: (0, m.jsx)("span", {
              className: "word-span",
              style: Xs(X),
              children: r(null)
            })
          }) : (0, m.jsx)("span", {
            className: u.pop,
            style: X,
            children: r(null)
          });
        })()
      }), W && (0, m.jsx)("span", {
        "data-export-exclude": "1",
        onMouseDown: e => Vy(e, I),
        onTouchStart: e => Vy(e, I),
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
    }, I);
  };
  if ((0, An.uu)(b)) {
    const e = E.flat(),
      n = [];
    E.forEach((e, t) => e.forEach((e, o) => n.push([t, o])));
    const r = e.map((e, t) => t).filter(e => {
        var n;
        return !(null === (n = _d["".concat(t, ":").concat(e)]) || void 0 === n || !n.cleanHero);
      }),
      i = (0, An.M1)(e, t, r);
    return (0, m.jsx)("span", {
      className: "impact-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        lineHeight: 1,
        textShadow: "none"
      },
      children: i.map((r, i) => {
        const s = (0, An.FM)(r, e);
        return (0, m.jsx)("span", {
          style: (0, o.A)((0, o.A)({
            display: "flex",
            alignItems: "baseline",
            whiteSpace: "nowrap",
            alignSelf: "center" === r.align ? "center" : r.align,
            gap: "".concat(u.word.toFixed(4), "em")
          }, i > 0 ? {
            marginTop: "".concat(u.line.toFixed(4), "em")
          } : null), r.indent ? {
            marginLeft: "".concat(r.indent.toFixed(3), "em")
          } : null),
          children: r.items.map(t => {
            const o = (0, l.A)(n[t.idx], 2),
              r = o[0],
              i = o[1],
              u = t.big ? 0 : 1;
            return B(a[u], r, i, e[t.idx], {
              role: u,
              fit: s
            });
          })
        }, "crow_".concat(t, "_").concat(i));
      })
    }, "clean_".concat(t));
  }
  return (0, m.jsx)("span", {
    className: "impact-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: u.align,
      justifyContent: "center",
      textAlign: "center",
      lineHeight: 1,
      textShadow: "none"
    },
    children: a.map((e, t) => E[t].length ? (0, m.jsx)("span", {
      style: (0, o.A)({
        display: "flex",
        alignItems: "baseline",
        justifyContent: "center",
        whiteSpace: "nowrap",
        gap: "".concat(u.word.toFixed(4), "em")
      }, t > 0 ? {
        marginTop: "".concat(u.line.toFixed(4), "em")
      } : null),
      children: E[t].map((n, o) => B(e, t, o, n))
    }, "iline_".concat(t)) : null)
  });
}


// ---- Public catalog preview: impactGlowClean ----
/**
 * WhiteStair public-preview renderer branch: impactGlowClean
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 35579-36525
 * Condition: e.impactGlow&&"clean"===e.impactVariant
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.impactGlow && "clean" === e.impactVariant) {
  const t = e.impactAccent || "#FFFFFF",
    n = e.impactColor || "#FFFFFF",
    u = "0 2px 6px rgba(0,0,0,0.55)";
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1
    },
    children: [(0, U.jsxs)("span", {
      style: {
        display: "flex",
        alignItems: "baseline",
        gap: "2px",
        whiteSpace: "nowrap"
      },
      children: [(0, U.jsx)("span", {
        style: {
          fontFamily: "'Inter', sans-serif",
          fontWeight: 800,
          fontSize: "26px",
          letterSpacing: "-1.2px",
          color: t,
          WebkitTextFillColor: t,
          textShadow: u
        },
        children: "Anime"
      }), (0, U.jsx)("span", {
        style: {
          fontFamily: "'Inter', sans-serif",
          fontWeight: 700,
          fontSize: "12px",
          letterSpacing: "-0.3px",
          color: n,
          WebkitTextFillColor: n,
          textShadow: u
        },
        children: "has"
      })]
    }), (0, U.jsx)("span", {
      style: {
        alignSelf: "flex-start",
        fontFamily: "'Inter', sans-serif",
        fontWeight: 700,
        fontSize: "12px",
        letterSpacing: "-0.3px",
        marginTop: "-1px",
        color: n,
        WebkitTextFillColor: n,
        whiteSpace: "nowrap",
        textShadow: u
      },
      children: "helped me"
    })]
  });
}

