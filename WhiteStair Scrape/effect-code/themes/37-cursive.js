/**
 * WhiteStair template effect: Cursive
 * Template ID: cursive-highlight
 * Catalog index: 37
 * Description: Minimal lowercase captions with one word in a cursive script
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.cursive)
 * Production alternates:
 * - None
 * Public-preview renderer path: cursive (e.cursive)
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
  "fontSize": 45,
  "fontWeight": 600,
  "color": "#FFFFFF",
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
  "linesPerBlock": 1,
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
      "label": "Blue",
      "cursiveColor": "#00C7FC"
    },
    {
      "label": "Pink",
      "cursiveColor": "#F472B6"
    },
    {
      "label": "Gold",
      "cursiveColor": "#F6C453"
    },
    {
      "label": "Mint",
      "cursiveColor": "#7DE2C3"
    },
    {
      "label": "Sky",
      "cursiveColor": "#8AB6FF"
    },
    {
      "label": "White",
      "cursiveColor": "#FFFFFF"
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
  "cursive": true,
  "cursiveFont": "Satisfy",
  "cursiveColor": "#00C7FC",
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
  "textCase": "lowercase",
  "popupChat": false,
  "popupChatColor": null,
  "popupChatDirection": "right",
  "notificationBanner": false,
  "notifAppType": "whatsapp",
  "notifSenderName": null,
  "notifDefaultTransition": "slide-up",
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
    "Cursive",
    "Minimal"
  ],
  "id": "cursive-highlight",
  "name": "Cursive",
  "description": "Minimal lowercase captions with one word in a cursive script",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: cursive ----
/**
 * WhiteStair production renderer branch: cursive
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1019236-1023952
 * Condition: b.cursive
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.cursive) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = String(e).split("\n"),
    r = [];
  n.forEach((e, t) => {
    String(e).split(/\s+/).filter(Boolean).forEach((e, n) => r.push({
      w: e,
      li: t,
      i: n
    }));
  });
  const i = new Set(r.map((e, t) => t).filter(e => {
    var n;
    return !(null === (n = _d["".concat(t, ":").concat(e)]) || void 0 === n || !n.cursive);
  }));
  if (!i.size && void 0 !== b.cursivePick && null !== b.cursivePick) {
    const e = _c(b.cursivePick, r.length);
    if (e) for (let t = e[0]; t <= e[1]; t += 1) i.add(t);
  }
  i.size || i.add((0, mn.td)(r.map(e => e.w), t));
  const a = (0, mn.en)(b),
    l = (0, mn.hm)(b),
    u = e => {
      if (pa.current && e.textShadow && "none" !== e.textShadow) {
        const t = Vs(e.textShadow);
        if (t) return (0, o.A)((0, o.A)({}, e), {}, {
          filter: t,
          textShadow: "none"
        });
      }
      return e;
    },
    c = !Ji && !pa.current && !f,
    p = d && "default" !== d.id && d.cssClass ? d : null,
    D = (null === s || void 0 === s ? void 0 : s.start) || 0,
    h = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    F = ka.width || 360,
    g = ka.height || 640;
  let C = 0,
    A = 0;
  const E = (e, n, r) => {
    var d, f, E;
    const v = "".concat(t, ":").concat(n),
      k = _d[v] || null,
      B = i.has(n),
      S = c && op === v;
    let j = p;
    if (k && void 0 !== k.transition) if (k.transition && "none" !== k.transition && "default" !== k.transition) {
      const e = (0, Te.A5)(k.transition);
      j = e && e.cssClass ? e : null;
    } else j = null;
    const M = h && h[e.li] ? h[e.li][e.i] : null,
      T = w(e.w, v, k, null !== (d = M && M.start) && void 0 !== d ? d : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (f = M && M.end) && void 0 !== f ? f : null !== (E = null === s || void 0 === s ? void 0 : s.end) && void 0 !== E ? E : (null === s || void 0 === s ? void 0 : s.start) || 0, k && k.transition),
      I = M ? Math.max(0, (Number(M.start) || D) - D) : 0,
      z = b.cursiveGlow ? 0 : M ? I : A * ((null === p || void 0 === p ? void 0 : p.delayBase) || .06);
    A += 1;
    const W = k && "number" === typeof k.dx ? k.dx : 0,
      L = k && "number" === typeof k.dy ? k.dy : 0,
      P = k && "number" === typeof k.scale && k.scale > 0 ? k.scale : 1,
      N = k && "number" === typeof k.rotation ? k.rotation : 0,
      R = W || L || 1 !== P || N ? "translate(".concat(W / 100 * F, "px, ").concat(L / 100 * g, "px) scale(").concat(P, ") rotate(").concat(N, "deg)") : void 0;
    let O,
      _ = B ? (0, o.A)({}, l) : (0, o.A)({}, a);
    if (B && b.cursiveGlow && (_ = (0, o.A)((0, o.A)({}, _), {}, {
      fontSize: "1.3em",
      fontWeight: 500
    })), k && k.color && (_ = (0, o.A)((0, o.A)({}, _), {}, {
      color: k.color,
      WebkitTextFillColor: k.color
    })), _.fontFamily = (0, It.oc)(B ? _.fontFamily : (null === k || void 0 === k ? void 0 : k.fontFamily) || b.fontFamily, e.w, b.fontFamily), _ = u(_), j && "char" === j.type) {
      const t = j.delayBase || .04;
      O = (0, m.jsx)("span", {
        className: j.cssClass,
        style: {
          display: "inline-block"
        },
        children: (0, m.jsx)("span", {
          style: _,
          children: (0, Te.p$)(e.w).map((e, n) => {
            const r = C++ * t;
            return (0, m.jsx)("span", {
              className: "char-span",
              style: (0, o.A)({
                display: "inline",
                animationDelay: "".concat(r, "s")
              }, y(r)),
              children: e
            }, n);
          })
        })
      });
    } else O = j ? (0, m.jsx)("span", {
      className: j.cssClass,
      style: {
        display: "inline-block"
      },
      children: (0, m.jsx)("span", {
        className: "word-span",
        style: (0, o.A)((0, o.A)({}, _), {}, {
          animationDelay: "".concat(z, "s")
        }, y(z)),
        children: e.w
      })
    }) : (0, m.jsx)("span", {
      style: _,
      children: e.w
    });
    return (0, m.jsx)("span", {
      "data-solo-key": v,
      onMouseDown: c ? e => Qy(e, v) : void 0,
      onTouchStart: c ? e => Qy(e, v) : void 0,
      style: (0, o.A)((0, o.A)({}, k && k.textCase ? {
        textTransform: "none" === k.textCase ? "none" : k.textCase
      } : null), {}, {
        display: "inline-block",
        position: "relative",
        marginRight: r ? 0 : "0.3em",
        transform: R,
        transformOrigin: "center",
        outline: S ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
        outlineOffset: "2px",
        borderRadius: "3px",
        touchAction: c ? "none" : void 0,
        cursor: c ? "pointer" : "default",
        pointerEvents: c ? "auto" : "none"
      }),
      children: T || (B && b.cursiveGlow ? (() => {
        const t = ((e, t) => {
            const n = String(e || "#ffffff").replace("#", ""),
              o = 3 === n.length ? n.split("").map(e => e + e).join("") : n.padEnd(6, "f"),
              r = e => parseInt(o.slice(e, e + 2), 16) || 255;
            return "rgba(".concat(r(0), ",").concat(r(2), ",").concat(r(4), ",").concat(t, ")");
          })(k && k.color || b.cursiveColor || "#FFFFFF", .95),
          n = pa.current,
          r = n ? Math.max(0, Math.min(1, (x - I) / .35)) : null,
          i = (i, a) => (0, m.jsx)("span", {
            "aria-hidden": "true",
            "data-export-keep": "1",
            className: n ? void 0 : "cursive-glow-layer",
            style: (0, o.A)((0, o.A)({}, _), {}, {
              position: "absolute",
              left: 0,
              top: 0,
              pointerEvents: "none",
              color: t,
              WebkitTextFillColor: t,
              textShadow: "none",
              filter: "blur(".concat(i, "em)")
            }, n ? {
              opacity: r,
              animation: "none"
            } : {
              animationDelay: "".concat(I, "s")
            }),
            children: e.w
          }, a);
        return (0, m.jsxs)("span", {
          style: {
            position: "relative",
            display: "inline-block"
          },
          children: [i(.06, "g1"), i(.18, "g2"), i(.42, "g3"), (0, m.jsx)("span", {
            style: {
              position: "relative"
            },
            children: O
          })]
        });
      })() : O)
    }, v);
  };
  let v = 0;
  return (0, m.jsx)("span", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1.15,
      gap: "0.05em"
    },
    children: n.map((e, t) => {
      const n = String(e).split(/\s+/).filter(Boolean);
      if (!n.length) return null;
      const o = n.map((e, t) => {
        const o = r[v],
          i = E(o, v, t === n.length - 1);
        return v += 1, i;
      });
      return (0, m.jsx)("span", {
        style: {
          display: "flex",
          flexWrap: "nowrap",
          whiteSpace: "nowrap",
          alignItems: "baseline",
          justifyContent: "center"
        },
        children: o
      }, "cline_".concat(t));
    })
  }, "cursive_".concat(t));
}


// ---- Public catalog preview: cursive ----
/**
 * WhiteStair public-preview renderer branch: cursive
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 65096-65455
 * Condition: e.cursive
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.cursive) {
  const t = (0, N.hm)(e),
    n = (0, N.en)(e);
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "baseline",
      justifyContent: "center",
      fontSize: "17px",
      fontFamily: e.fontFamily || "Montserrat"
    },
    children: [(0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, n), {}, {
        marginRight: "0.3em"
      }),
      children: "daily"
    }), (0, U.jsx)("span", {
      style: t,
      children: "life"
    })]
  });
}

