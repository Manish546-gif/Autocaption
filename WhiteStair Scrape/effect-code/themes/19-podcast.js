/**
 * WhiteStair template effect: Podcast
 * Template ID: podcast
 * Catalog index: 19
 * Description: Silence-driven captions — words stack bottom-left and brighten from grey to white as they are spoken; pauses cut the block
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.podcast)
 * Production alternates:
 * - None
 * Public-preview renderer path: podcast (e.podcast)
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
  "fontWeight": 700,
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
  "maxWordsPerChunk": 9,
  "linesPerBlock": 4,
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
  "podcast": true,
  "podcastGhostColor": "rgba(255,255,255,0.32)",
  "tags": [
    "Dynamic"
  ],
  "id": "podcast",
  "name": "Podcast",
  "description": "Silence-driven captions — words stack bottom-left and brighten from grey to white as they are spoken; pauses cut the block",
  "captionPos": {
    "x": 12,
    "y": 62
  },
  "__mode": "normal"
};

// ---- Production renderer: podcast ----
/**
 * WhiteStair production renderer branch: podcast
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1258498-1261846
 * Condition: b.podcast
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.podcast) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = s && "number" === typeof s.podcastShape ? s.podcastShape : -1,
    a = i >= 0 && Ku[i] || Qu,
    l = b.color || "#FFFFFF",
    u = b.podcastGhostColor || "rgba(255,255,255,0.32)",
    c = e => {
      const t = b.textCase;
      return "lowercase" === t ? String(e).toLowerCase() : "none" === t ? String(e) : String(e).toUpperCase();
    },
    p = !f && !Ji && !pa.current,
    D = ka.width || 360,
    h = ka.height || 640,
    F = r && r.length ? r : String(e).split("\n").map(e => e.split(/\s+/).filter(Boolean).map(e => ({
      word: e
    }))),
    g = oa,
    x = d && "default" !== d.id && d.cssClass && "char" !== d.type ? d.cssClass : "";
  let C = 0;
  const A = F.map((e, r) => {
    const i = void 0 !== a[r] ? a[r] : 1,
      d = e.map(e => {
        var r;
        const a = C;
        C += 1;
        const d = "".concat(t, ":").concat(a),
          F = _d[d] || null,
          f = p && op === d,
          A = w(e && (e.word || e.text) || "", d, F, (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (r = null === s || void 0 === s ? void 0 : s.end) && void 0 !== r ? r : (null === s || void 0 === s ? void 0 : s.start) || 0, F && F.transition),
          E = e && "number" === typeof e.start ? e.start : null,
          v = null === E || g >= E ? l : u,
          k = F && F.color || v,
          B = F && "number" === typeof F.scale ? F.scale : 1,
          S = F && "number" === typeof F.rotation ? F.rotation : 0,
          j = F && "number" === typeof F.dx ? F.dx : 0,
          M = F && "number" === typeof F.dy ? F.dy : 0,
          T = F && F.fontFamily || void 0,
          I = F && "number" === typeof F.sizeMul ? F.sizeMul : 1;
        let z = x;
        if (F && void 0 !== F.transition) if ("none" !== F.transition && "default" !== F.transition && F.transition) {
          const e = (0, Te.A5)(F.transition);
          z = e && e.cssClass && "char" !== e.type ? e.cssClass : "";
        } else z = "";
        const W = null !== E ? Math.max(0, E - n) : 0,
          L = (0, m.jsx)("span", {
            className: z ? "word-span" : void 0,
            style: (0, o.A)({
              display: "inline-block",
              color: k,
              WebkitTextFillColor: k,
              fontFamily: (0, It.oc)(T, e.word, b.fontFamily),
              fontSize: "".concat(i * I, "em"),
              lineHeight: 1,
              transition: pa.current ? "none" : "color 0.12s linear"
            }, z ? (0, o.A)({
              animationDelay: "".concat(W, "s")
            }, y(W)) : null),
            children: c(e.word)
          }),
          P = z ? (0, m.jsx)("span", {
            className: z,
            style: {
              display: "inline-flex"
            },
            children: L
          }) : L;
        return (0, m.jsxs)("span", {
          "data-solo-key": d,
          onMouseDown: p ? e => Xy(e, d) : void 0,
          onTouchStart: p ? e => Qy(e, d) : void 0,
          style: (0, o.A)((0, o.A)({}, F && F.textCase ? {
            textTransform: "none" === F.textCase ? "none" : F.textCase
          } : null), {}, {
            display: "flex",
            lineHeight: 1,
            position: "relative",
            marginRight: "0.26em",
            transform: "translate(".concat(j / 100 * D, "px, ").concat(M / 100 * h, "px) scale(").concat(B, ") rotate(").concat(S, "deg)"),
            transformOrigin: "center center",
            cursor: p ? "move" : "default",
            touchAction: "none",
            outline: f ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            zIndex: F ? 2 : 1,
            pointerEvents: p ? "auto" : "none"
          }),
          children: [A, !A && (0, m.jsx)(m.Fragment, {
            children: P
          }), f && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, d),
            onTouchStart: e => Vy(e, d),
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
            title: "Resize word"
          })]
        }, d);
      });
    return (0, m.jsx)("span", {
      style: {
        display: "flex",
        flexWrap: "nowrap",
        whiteSpace: "nowrap",
        justifyContent: "flex-start",
        alignItems: "flex-end",
        lineHeight: 1
      },
      children: d
    }, "pl_".concat(r));
  });
  return (0, m.jsx)("span", {
    className: "podcast-block",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "flex-start",
      textAlign: "left",
      lineHeight: 1,
      rowGap: "0.02em",
      maxWidth: "92%"
    },
    children: A
  }, t);
}


// ---- Public catalog preview: podcast ----
/**
 * WhiteStair public-preview renderer branch: podcast
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 49620-50306
 * Condition: e.podcast
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.podcast) {
  const u = e.color || "#FFFFFF",
    r = e.podcastGhostColor || "rgba(255,255,255,0.32)",
    i = e.fontFamily || "Montserrat",
    o = [{
      words: ["I'M NOT"],
      size: 17
    }, {
      words: ["GOING TO DO IT"],
      size: 11
    }, {
      words: ["BECAUSE"],
      size: 20
    }, {
      words: ["THERE ARE"],
      size: 17
    }],
    a = t ? n % 4 + 1 : 3;
  return (0, U.jsx)("div", {
    style: {
      fontFamily: i,
      fontWeight: e.fontWeight || 700,
      textAlign: "left",
      lineHeight: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      width: "100%",
      rowGap: "1px"
    },
    children: o.map((e, t) => (0, U.jsx)("span", {
      style: {
        display: "inline-block",
        color: t < a ? u : r,
        WebkitTextFillColor: t < a ? u : r,
        fontSize: "".concat(e.size, "px"),
        lineHeight: 1,
        letterSpacing: "-0.01em",
        transition: "color 0.2s linear"
      },
      children: e.words[0]
    }, t))
  });
}

