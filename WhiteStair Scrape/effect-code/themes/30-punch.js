/**
 * WhiteStair template effect: Punch
 * Template ID: punch
 * Catalog index: 30
 * Description: Punchy 2-3 line captions — one loud yellow line against quiet italic serif, each sliding in from its own direction
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.punch)
 * Production alternates:
 * - None
 * Public-preview renderer path: punch (e.punch)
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
  "fontFamily": "Oswald",
  "fontSize": 96,
  "fontWeight": 700,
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
  "minWordsPerChunk": 2,
  "maxWordsPerChunk": 5,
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
  "punch": true,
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
    "Oswald",
    "Merriweather"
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
  "id": "punch",
  "name": "Punch",
  "description": "Punchy 2-3 line captions — one loud yellow line against quiet italic serif, each sliding in from its own direction",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: punch ----
/**
 * WhiteStair production renderer branch: punch
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1061954-1066659
 * Condition: b.punch
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.punch) {
  var te;
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || (null === (te = h.current) || void 0 === te ? void 0 : te.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = String(e).split("\n"),
    a = b.punchAccent || bn.sS,
    l = b.punchColor || bn.LY,
    u = b.punchSeed || 0,
    c = !f && !Ji && !pa.current,
    d = pa.current,
    p = ka.width || 360,
    D = ka.height || 640,
    F = Array.from({
      length: bn.Y_
    }, (e, t) => (i[t] || "").split(" ").filter(Boolean)),
    x = Math.max(.4, (Number(null === s || void 0 === s ? void 0 : s.end) || n + 2) - n),
    y = !!b.punchExit,
    C = F.filter(e => e.length).length,
    A = (0, bn.db)(t, C, F.map(e => e.length), u),
    E = [];
  F.forEach((e, t) => {
    e.length && E.push(t);
  });
  const v = (() => {
      const e = Jd[t];
      if (!e) return null;
      const n = (0, bn.Xf)(((null === s || void 0 === s ? void 0 : s.words) || []).map(e => e.word));
      return void 0 === e.sig || e.sig === n ? e : null;
    })(),
    k = E.length ? E[Math.min(A.loud, E.length - 1)] : 0,
    B = v && Number.isInteger(v.loud) ? v.loud : null,
    S = null != B && (F[B] || []).length ? B : k,
    j = e => e === S ? bn.ui : bn.bP,
    M = F.map((e, t) => (0, bn.q5)(e.join(" ").length, j(t))),
    T = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    I = e => e === S ? T[0] : T[1],
    z = [];
  F.reduce((e, t) => (z.push(e), e + t.length), 0);
  const W = Oc(b, F.reduce((e, t) => e + t.length, 0)),
    L = (e, n, r) => {
      var i;
      const u = j(e),
        h = "".concat(t, ":").concat(z[e] + n),
        F = _d[h] || null,
        f = c && op === h,
        g = w(r, h, F, (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (i = null === s || void 0 === s ? void 0 : s.end) && void 0 !== i ? i : (null === s || void 0 === s ? void 0 : s.start) || 0, F && F.transition),
        x = F && "number" === typeof F.sizeMul ? F.sizeMul : 1,
        y = F && "number" === typeof F.scale ? F.scale : 1,
        C = F && "number" === typeof F.rotation ? F.rotation : 0,
        E = F && "number" === typeof F.dx ? F.dx : 0,
        v = F && "number" === typeof F.dy ? F.dy : 0,
        k = F && F.fontFamily || null,
        B = W ? W.has(z[e] + n) : A.highlights[e] === n,
        T = F && "boolean" === typeof F.punchHighlight ? F.punchHighlight : B,
        L = u.rem * bn.D6 * M[e] * x,
        P = F && F.textCase || rs(b, e),
        N = as(P) ? os(r, P) : (0, bn.ZF)(r, u),
        R = F && F.color || (e === S || T ? a : l),
        O = (0, o.A)((0, o.A)({
          fontFamily: (0, It.oc)("'".concat(k || I(e) || u.font, "', ").concat(u.italic ? "serif" : "sans-serif"), N),
          fontWeight: u.weight,
          fontStyle: u.italic ? "italic" : "normal",
          fontSize: "".concat(L.toFixed(4), "em"),
          lineHeight: u.lh,
          whiteSpace: "nowrap",
          display: "inline-block"
        }, u.ls ? {
          letterSpacing: (0, bn.$o)(u.ls, L)
        } : null), d ? {
          filter: (0, bn.X5)(u, L)
        } : null),
        _ = d ? null : (0, bn.SE)(u, L);
      let H = null;
      if (F && F.transition && "none" !== F.transition && "default" !== F.transition) {
        const e = (0, Te.A5)(F.transition);
        e && e.cssClass && (H = e);
      }
      const G = H && "char" !== H.type ? H.cssClass : "";
      return (0, m.jsxs)("span", {
        "data-solo-key": h,
        onMouseDown: c ? e => Xy(e, h) : void 0,
        onTouchStart: c ? e => Qy(e, h) : void 0,
        style: (0, o.A)((0, o.A)({}, F && F.textCase ? {
          textTransform: "none" === F.textCase ? "none" : F.textCase
        } : null), {}, {
          display: "flex",
          position: "relative",
          transform: "translate(".concat(E / 100 * p, "px, ").concat(v / 100 * D, "px) scale(").concat(y, ") rotate(").concat(C, "deg)"),
          transformOrigin: "center center",
          cursor: c ? "move" : "default",
          touchAction: "none",
          outline: f ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: c ? "auto" : "none"
        }),
        children: [g, !g && (G ? (0, m.jsx)("span", {
          className: G,
          style: {
            display: "inline-flex"
          },
          children: (0, m.jsx)("span", {
            className: "word-span",
            style: O,
            children: (0, m.jsx)(bn.DG, {
              text: N,
              color: R,
              line: u,
              emSize: L,
              previewShadow: _
            })
          })
        }) : (0, m.jsx)("span", {
          style: O,
          children: (0, m.jsx)(bn.DG, {
            text: N,
            color: R,
            line: u,
            emSize: L,
            previewShadow: _
          })
        })), f && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, h),
          onTouchStart: e => Vy(e, h),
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
      }, h);
    };
  return (0, m.jsx)("span", {
    className: "punch-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      lineHeight: 1,
      textShadow: "none"
    },
    children: F.map((e, i) => {
      if (!e.length) return null;
      const a = r && r[i] && r[i][0] || null,
        l = a ? Math.max(0, Number(a.start) - n) : 0,
        u = a && Number.isFinite(Number(a.start)) ? Number(a.start) : n,
        s = g ? {
          "--cap-delay": "".concat(u - oa, "s")
        } : null,
        c = (0, m.jsx)("span", {
          className: A.anims[i],
          style: (0, o.A)({
            display: "block",
            animationDelay: "".concat(l, "s")
          }, s),
          children: (0, m.jsx)("span", {
            style: (0, o.A)({
              display: "flex",
              alignItems: "baseline",
              justifyContent: "center",
              whiteSpace: "nowrap",
              gap: "".concat(bn._3.toFixed(4), "em")
            }, i === S ? null : {
              margin: "".concat(bn.u.toFixed(4), "em 0")
            }),
            children: e.map((e, t) => L(i, t, e))
          })
        }, "pl_".concat(t, "_").concat(i));
      if (!y) return c;
      const d = (0, bn.i3)(x, l),
        p = g ? {
          "--cap-delay": "".concat(n + d - oa, "s")
        } : null;
      return (0, m.jsx)("span", {
        className: bn.cx[A.anims[i]],
        style: (0, o.A)({
          display: "block",
          animationDelay: "".concat(d, "s")
        }, p),
        children: c
      }, "px_".concat(t, "_").concat(i));
    })
  });
}


// ---- Public catalog preview: punch ----
/**
 * WhiteStair public-preview renderer branch: punch
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 34660-35579
 * Condition: e.punch
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.punch) {
  const t = e.punchAccent || "#FFED00",
    n = e.punchColor || "#FFFFFF";
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: .9
    },
    children: [(0, U.jsx)("span", {
      style: {
        fontFamily: "'Oswald', sans-serif",
        fontWeight: 700,
        fontSize: "25px",
        letterSpacing: "0.5px",
        textTransform: "uppercase",
        color: t,
        WebkitTextFillColor: t,
        whiteSpace: "nowrap",
        textShadow: "-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000, 2px 2px 5px rgba(0,0,0,0.8)"
      },
      children: "PTA HOTA"
    }), (0, U.jsxs)("span", {
      style: {
        fontFamily: "'Merriweather', serif",
        fontWeight: 700,
        fontStyle: "italic",
        fontSize: "14px",
        textTransform: "lowercase",
        color: n,
        WebkitTextFillColor: n,
        whiteSpace: "nowrap",
        marginTop: "1px",
        textShadow: "-1px -1px 0 #222, 1px -1px 0 #222, -1px 1px 0 #222, 1px 1px 0 #222, 2px 2px 4px rgba(0,0,0,0.6)"
      },
      children: ["they can ", (0, U.jsx)("span", {
        style: {
          color: t,
          WebkitTextFillColor: t
        },
        children: "see"
      })]
    })]
  });
}

