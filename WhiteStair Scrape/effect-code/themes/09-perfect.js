/**
 * WhiteStair template effect: Perfect
 * Template ID: perfect
 * Catalog index: 9
 * Description: 2-line dynamic layout — longest word renders bigger, second line dodges its collisions
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.perfect)
 * Production alternates:
 * - None
 * Public-preview renderer path: perfect (e.perfect)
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
  "fontSize": 40,
  "fontWeight": 900,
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
  "minWordsPerChunk": 2,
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
  "perfect": true,
  "perfectColors": {
    "hero": "#FFFFFF",
    "context": "#FFFFFF",
    "scale": 1
  },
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
    "Two-line",
    "Perfect"
  ],
  "id": "perfect",
  "name": "Perfect",
  "description": "2-line dynamic layout — longest word renders bigger, second line dodges its collisions",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: perfect ----
/**
 * WhiteStair production renderer branch: perfect
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1272890-1277559
 * Condition: b.perfect
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.perfect) {
  var ge;
  const t = b.perfectColors || {
      hero: "#FFFFFF",
      context: "#FFFFFF",
      scale: 1
    },
    n = t.hero || "#FFFFFF",
    r = t.context || "#FFFFFF",
    i = void 0 !== (null === s || void 0 === s ? void 0 : s.captionScale) ? s.captionScale : D,
    a = ms(ka.width, ka.height),
    l = .6 * (b.fontSize || 40) * i * a,
    u = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    c = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean);
  if (0 === c.length) return null;
  const d = new Set(["b", "d", "f", "h", "k", "l", "t", "i"]),
    h = new Set(["g", "j", "p", "q", "y"]),
    F = e => [...e.toLowerCase()].some(e => d.has(e)),
    y = e => [...e.toLowerCase()].some(e => h.has(e));
  let C = 0;
  for (let e = 1; e < c.length; e += 1) c[e].length > c[C].length && (C = e);
  const A = c[C],
    E = A.length,
    v = E - c.reduce((e, t, n) => n === C ? e : Math.max(e, t.length), 0) <= 1 && c.every(e => e.length >= 5);
  let k;
  if (v) {
    const e = Math.ceil(c.length / 2);
    k = [c.slice(0, e), c.slice(e)];
  } else k = [c.slice(0, C), [A], c.slice(C + 1)].filter(e => e.length > 0);
  const B = v ? -1 : k.findIndex(e => 1 === e.length && e[0] === A),
    S = v ? 1.05 : E <= 3 ? 2 : E <= 5 ? 1.75 : E <= 7 ? 1.45 : 1.25,
    j = Math.round(l * S),
    M = Math.round(l * (v ? 1 : .75)),
    T = e => !v && e === A,
    I = e => {
      if (!g) return null;
      const t = bs(Math.max(0, Math.min(1, (x - e) / .28)));
      return {
        animation: "none",
        opacity: Math.max(0, Math.min(1, t)),
        transform: "translateY(".concat((18 * (1 - t)).toFixed(2), "px) scale(").concat((.92 + .08 * t).toFixed(4), ")")
      };
    },
    z = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    W = z[0] || b.fontFamily || "Montserrat",
    L = z[1] || W,
    P = !f && !Ji && !pa.current,
    N = ka.width || 360,
    R = ka.height || 640,
    O = (null === s || void 0 === s ? void 0 : s.start) || 0,
    _ = null !== (ge = null === s || void 0 === s ? void 0 : s.end) && void 0 !== ge ? ge : O,
    H = (Array.isArray(null === s || void 0 === s ? void 0 : s.lineWords) ? s.lineWords : []).flat(),
    G = !(!p || !H.length),
    U = (e, t) => {
      const n = G ? H[e] : null;
      return n && Number.isFinite(Number(n.start)) ? Math.max(0, Number(n.start) - O) : t;
    },
    Z = (e, t, i, a) => {
      const l = "".concat(u, ":").concat(a),
        s = _d[l] || null,
        c = P && op === l,
        d = s && "number" === typeof s.sizeMul ? s.sizeMul : 1,
        p = s && "number" === typeof s.scale ? s.scale : 1,
        D = s && "number" === typeof s.rotation ? s.rotation : 0,
        h = s && "number" === typeof s.dx ? s.dx : 0,
        F = s && "number" === typeof s.dy ? s.dy : 0,
        f = s && s.color || (T(e) ? n : r),
        g = s && s.fontFamily || null;
      let x = null;
      s && s.transition && "none" !== s.transition && "default" !== s.transition && (x = (0, Te.A5)(s.transition));
      const y = x && x.cssClass && "char" !== x.type ? x.cssClass : "",
        C = H[a] || null,
        b = w(e, l, s, C && Number.isFinite(Number(C.start)) ? Number(C.start) : O, C && Number.isFinite(Number(C.end)) ? Number(C.end) : _, s && s.transition),
        A = (0, m.jsx)("span", {
          className: y ? "word-span" : "perfect-word",
          style: (0, o.A)({
            fontSize: "".concat((T(e) ? j : M) * d, "px"),
            fontWeight: T(e) ? 900 : 700,
            color: f,
            WebkitTextFillColor: f,
            letterSpacing: T(e) ? "-0.05em" : "-0.02em",
            lineHeight: T(e) ? .92 : .98,
            textShadow: "2px 4px 12px rgba(0,0,0,0.55)",
            animationDelay: "".concat(t, "s"),
            whiteSpace: "nowrap",
            fontFamily: (0, It.oc)("'".concat(g || (T(e) ? L : W), "', sans-serif"), e)
          }, I(t)),
          children: e
        });
      return (0, m.jsxs)("span", {
        "data-solo-key": l,
        onMouseDown: P ? e => Qy(e, l) : void 0,
        onTouchStart: P ? e => Qy(e, l) : void 0,
        style: (0, o.A)((0, o.A)({}, s && s.textCase ? {
          textTransform: "none" === s.textCase ? "none" : s.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          margin: "0 0.12em",
          transform: "translate(".concat(h / 100 * N, "px, ").concat(F / 100 * R, "px) scale(").concat(p, ") rotate(").concat(D, "deg)"),
          transformOrigin: "center center",
          cursor: P ? "move" : "default",
          touchAction: "none",
          outline: c ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          zIndex: s ? 2 : 1,
          pointerEvents: P ? "auto" : "none"
        }),
        children: [b, !b && (y ? (0, m.jsx)("span", {
          className: y,
          style: {
            display: "inline-flex"
          },
          children: A
        }) : A), c && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, l),
          onTouchStart: e => Vy(e, l),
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
      }, i);
    };
  let q = 0;
  const Y = .06;
  let K = 0;
  const Q = (e, t) => (0, m.jsx)("div", {
      style: {
        display: "flex",
        flexDirection: "row",
        alignItems: "baseline",
        flexWrap: "nowrap",
        gap: "0.05em",
        width: "100%",
        justifyContent: "center"
      },
      children: e.map((e, n) => {
        const o = Z(e, U(K, q), "pf_".concat(t, "_").concat(n), K);
        return q += Y, K += 1, o;
      })
    }, t),
    X = e => {
      if (v) return "-0.05em";
      const t = e - 1 === B,
        n = e === B && F(A) || t && y(A);
      return t ? "".concat(((n ? .12 * S : 0) - (.1 * S + .16)).toFixed(3), "em") : n ? "-0.22em" : "-0.32em";
    },
    V = [];
  return k.forEach((e, t) => {
    t > 0 && V.push((0, m.jsx)("div", {
      style: {
        width: "100%",
        height: 0,
        marginTop: X(t)
      }
    }, "pfsp_".concat(t))), V.push(Q(e, "l".concat(t)));
  }), (0, m.jsx)("span", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      textTransform: as(b.textCase) ? "none" === b.textCase ? "none" : b.textCase : "lowercase",
      fontFamily: (0, It.oc)(W, e),
      lineHeight: 1
    },
    children: V
  }, u);
}


// ---- Public catalog preview: perfect ----
/**
 * WhiteStair public-preview renderer branch: perfect
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 61942-62340
 * Condition: e.perfect
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.perfect) {
  const t = c("sample"),
    n = c("this is");
  return (0, U.jsxs)("div", {
    style: {
      fontFamily: e.fontFamily,
      color: "#FFFFFF",
      textAlign: "center",
      lineHeight: .88,
      fontWeight: 900,
      letterSpacing: "-0.5px"
    },
    children: [(0, U.jsx)("div", {
      style: {
        fontSize: "9px",
        fontWeight: 800,
        opacity: .95,
        marginBottom: "-2px"
      },
      children: n
    }), (0, U.jsx)("div", {
      style: {
        fontSize: "22px",
        fontWeight: 900,
        letterSpacing: "-0.5px"
      },
      children: t
    })]
  });
}

