/**
 * WhiteStair template effect: Scatter
 * Template ID: scatter
 * Catalog index: 32
 * Description: Kinetic scattered captions in heavy caps — one or two small lines over a huge hero line, each flying in from off-centre as it is spoken; the layout changes chunk to chunk
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.scatter)
 * Production alternates:
 * - None
 * Public-preview renderer path: scatter (e.scatter)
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
  "fontFamily": "Anton",
  "fontSize": 130,
  "fontWeight": 400,
  "color": "#fde047",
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
  "minWordsPerChunk": 2,
  "maxWordsPerChunk": 9,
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
      "label": "Yellow",
      "color": "#fde047",
      "scatterHugeColor": "#fef08a"
    },
    {
      "label": "White",
      "color": "#ffffff",
      "scatterHugeColor": "#f1f5f9"
    },
    {
      "label": "Lime",
      "color": "#bef264",
      "scatterHugeColor": "#d9f99d"
    },
    {
      "label": "Aqua",
      "color": "#67e8f9",
      "scatterHugeColor": "#a5f3fc"
    },
    {
      "label": "Pink",
      "color": "#f9a8d4",
      "scatterHugeColor": "#fbcfe8"
    },
    {
      "label": "Orange",
      "color": "#fdba74",
      "scatterHugeColor": "#fed7aa"
    },
    {
      "label": "Violet",
      "color": "#c4b5fd",
      "scatterHugeColor": "#ddd6fe"
    },
    {
      "label": "Red",
      "color": "#fca5a5",
      "scatterHugeColor": "#fecaca"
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
  "textCase": "uppercase",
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
    "Dynamic",
    "Scatter"
  ],
  "id": "scatter",
  "name": "Scatter",
  "description": "Kinetic scattered captions in heavy caps — one or two small lines over a huge hero line, each flying in from off-centre as it is spoken; the layout changes chunk to chunk",
  "scatterSecondaryColor": "#ffffff",
  "scatterHugeColor": "#fef08a",
  "scatter": true,
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: scatter ----
/**
 * WhiteStair production renderer branch: scatter
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1281374-1284893
 * Condition: b.scatter
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.scatter) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
    i = Number.isFinite(Number(b.scatterLayout)) ? Number(b.scatterLayout) : void 0,
    a = sc(t, _d, n.length) || _c(b.miniHighlightPick, n.length),
    l = Js(t, _d, n.length),
    u = ec(t, _d),
    c = Array.isArray(null === s || void 0 === s ? void 0 : s.words) ? s.words : null,
    p = c && c.length === n.length ? c.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === s || void 0 === s ? void 0 : s.start) || 0))) : null,
    D = {};
  n.forEach((e, n) => {
    var o;
    const r = null === (o = _d["".concat(t, ":").concat(n)]) || void 0 === o ? void 0 : o.color;
    r && (D[n] = r);
  });
  const h = d && "default" !== d.id && d.cssClass ? d : null,
    F = e => {
      const n = _d["".concat(t, ":").concat(e)];
      if (n && void 0 !== n.transition) {
        if (!n.transition || "none" === n.transition || "default" === n.transition) return null;
        const e = (0, Te.A5)(n.transition);
        return e && e.cssClass ? e : null;
      }
      return h;
    },
    g = e => {
      const t = p ? Number(p[e]) : NaN;
      return Number.isFinite(t) && t >= 0 ? t : e * ((null === h || void 0 === h ? void 0 : h.delayBase) || .06);
    };
  let x = 0;
  const C = (e, t, n) => {
      const i = F(t);
      if (!i) return e;
      const a = g(t);
      if ("char" === i.type) {
        const t = i.delayBase || .04;
        return (0, m.jsx)("span", {
          className: i.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, Te.p$)(String(n)).map((n, i) => {
            const l = a + x++ * t;
            return (0, m.jsx)("span", {
              className: "char-span",
              style: (0, o.A)({
                animationDelay: "".concat(l, "s")
              }, y(l)),
              children: r.cloneElement(e, {}, n)
            }, i);
          })
        });
      }
      return (0, m.jsx)("span", {
        className: i.cssClass,
        style: {
          display: "inline-block"
        },
        children: (0, m.jsx)("span", {
          className: "word-span",
          style: (0, o.A)({
            display: "inline-block",
            animationDelay: "".concat(a, "s")
          }, y(a)),
          children: e
        })
      });
    },
    A = !f && !Ji && !pa.current,
    E = ka.width || 360,
    v = ka.height || 640,
    k = (e, n, r, i, a) => {
      var l;
      const u = "".concat(t, ":").concat(n),
        c = _d[u] || null,
        d = A && (op === u || lp.includes(u)),
        p = A && op === u,
        D = w(r, u, c, (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (l = null === s || void 0 === s ? void 0 : s.end) && void 0 !== l ? l : (null === s || void 0 === s ? void 0 : s.start) || 0, c && c.transition),
        h = c && "number" === typeof c.dx ? c.dx : 0,
        F = c && "number" === typeof c.dy ? c.dy : 0,
        f = c && "number" === typeof c.scale && c.scale > 0 ? c.scale : 1,
        g = c && "number" === typeof c.rotation ? c.rotation : 0,
        x = c && "number" === typeof c.sizeMul && c.sizeMul > 0 ? c.sizeMul : 1;
      return (0, m.jsxs)("span", {
        "data-solo-key": u,
        "data-bp-main": "huge" === i ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: A ? e => Qy(e, u) : void 0,
        onTouchStart: A ? e => Qy(e, u) : void 0,
        style: (0, o.A)((0, o.A)((0, o.A)((0, o.A)({
          display: "inline-block",
          position: "relative",
          transform: pc(h, F, f, g, E, v),
          transformOrigin: "center center"
        }, 1 !== x ? {
          fontSize: "".concat(x, "em")
        } : null), c && c.fontFamily ? {
          fontFamily: (0, It.oc)("'".concat(c.fontFamily, "', sans-serif"), r)
        } : null), c && c.textCase ? {
          textTransform: "none" === c.textCase ? "none" : c.textCase
        } : null), {}, {
          cursor: A ? "move" : "default",
          touchAction: "none",
          outline: d ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: A ? "auto" : "none"
        }),
        children: [D || C(e, n, r), p && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, u),
          onTouchStart: e => Vy(e, u),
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
          title: "Resize"
        })]
      }, a);
    };
  return (0, m.jsx)(At.Z4, {
    text: e,
    seed: t,
    layoutIndex: i,
    heroRange: a,
    accentSet: l,
    noHero: u,
    animate: e => !F(e),
    fontFamily: b.fontFamily || At.dn,
    highlightColor: b.color || At.ko,
    secondaryColor: b.scatterSecondaryColor || At.m4,
    hugeColor: b.scatterHugeColor || At.Nw,
    wordDelays: p,
    wordColors: D,
    seekStyle: y,
    wrapWord: k
  }, t);
}


// ---- Public catalog preview: scatter ----
/**
 * WhiteStair public-preview renderer branch: scatter
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 57748-58117
 * Condition: e.scatter
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.scatter) return (0, U.jsx)("div", {
  style: {
    fontSize: "26px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  children: (0, U.jsx)(f.Z4, {
    text: "you've been asking how to do this text effect",
    fontFamily: e.fontFamily || "Anton",
    highlightColor: e.color || "#fde047",
    secondaryColor: e.scatterSecondaryColor || "#ffffff",
    hugeColor: e.scatterHugeColor || "#fef08a",
    animate: !1
  })
});

