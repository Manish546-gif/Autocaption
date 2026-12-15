/**
 * WhiteStair template effect: Slam
 * Template ID: slam
 * Catalog index: 31
 * Description: Up to three words stacked one per line in heavy condensed caps — each one slams in from 2.5x with a blur as it is spoken
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.slam)
 * Production alternates:
 * - None
 * Public-preview renderer path: slam (e.slam)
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
  "fontSize": 66,
  "fontWeight": 400,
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
  "slam": true,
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
  "textCase": "none",
  "popupChat": false,
  "popupChatColor": null,
  "popupChatDirection": "right",
  "notificationBanner": false,
  "notifAppType": "whatsapp",
  "notifSenderName": null,
  "notifDefaultTransition": null,
  "oneWordEligible": true,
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
  "id": "slam",
  "name": "Slam",
  "description": "Up to three words stacked one per line in heavy condensed caps — each one slams in from 2.5x with a blur as it is spoken",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: slam ----
/**
 * WhiteStair production renderer branch: slam
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1072201-1075754
 * Condition: b.slam
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.slam) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
    a = Array.isArray(r) ? r.flat() : [],
    l = b.color || b.slamColor || Mn.c4,
    u = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    c = e => u[e] || b.fontFamily || "Anton",
    p = !f && !Ji && !pa.current,
    D = ka.width || 360,
    h = ka.height || 640,
    F = d && d.id && "default" !== d.id ? d : null,
    x = (e, r) => {
      var i, u, d;
      const f = a[r] || null,
        x = f && Number.isFinite(Number(f.start)) ? Math.max(0, Number(f.start) - n) : 0,
        y = f && Number.isFinite(Number(f.start)) ? Number(f.start) : n,
        C = g ? {
          "--cap-delay": "".concat(y - oa, "s")
        } : null,
        E = "".concat(t, ":").concat(r),
        v = _d[E] || null,
        k = p && op === E,
        B = w(e, E, v, null !== (i = f && f.start) && void 0 !== i ? i : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (u = f && f.end) && void 0 !== u ? u : null !== (d = null === s || void 0 === s ? void 0 : s.end) && void 0 !== d ? d : (null === s || void 0 === s ? void 0 : s.start) || 0, v && v.transition),
        S = v && "number" === typeof v.sizeMul ? v.sizeMul : 1,
        j = v && "number" === typeof v.scale ? v.scale : 1,
        M = v && "number" === typeof v.rotation ? v.rotation : 0,
        T = v && "number" === typeof v.dx ? v.dx : 0,
        I = v && "number" === typeof v.dy ? v.dy : 0,
        z = v && v.fontFamily || null;
      let W = F;
      v && v.transition && "none" !== v.transition && "default" !== v.transition && (W = (0, Te.A5)(v.transition));
      const L = W && W.cssClass ? W.cssClass : "",
        P = !!L && "char" === W.type,
        N = v && v.textCase || b.textCase,
        R = as(N) ? os(e, N) : (0, Mn.wl)(e),
        O = (0, Mn.Vd)(R.length) * S,
        _ = v && v.color || l;
      return (0, m.jsxs)("span", {
        "data-solo-key": E,
        "data-bp-main": "1",
        "data-bp-unit": "1",
        onMouseDown: p ? e => Xy(e, E) : void 0,
        onTouchStart: p ? e => Qy(e, E) : void 0,
        style: (0, o.A)((0, o.A)((0, o.A)({}, v && v.textCase ? {
          textTransform: "none" === v.textCase ? "none" : v.textCase
        } : null), {}, {
          display: "flex",
          justifyContent: "center",
          position: "relative"
        }, r > 0 ? {
          marginTop: "".concat(Mn.Vv.toFixed(4), "em")
        } : null), {}, {
          filter: (0, Mn.ut)(O),
          transform: "translate(".concat(T / 100 * D, "px, ").concat(I / 100 * h, "px) scale(").concat(j, ") rotate(").concat(M, "deg)"),
          transformOrigin: "center center",
          cursor: p ? "move" : "default",
          touchAction: "none",
          outline: k ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: p ? "auto" : "none"
        }),
        children: [B, !B && (() => {
          const e = (0, o.A)({
            fontFamily: (0, It.oc)("'".concat(z || c(r), "', sans-serif"), R),
            fontWeight: b.fontWeight || 400,
            fontSize: "".concat(O.toFixed(4), "em"),
            lineHeight: Mn.TO,
            color: _,
            WebkitTextFillColor: _,
            whiteSpace: "nowrap",
            display: "inline-block",
            animationDelay: "".concat(x, "s")
          }, C);
          if (P) {
            const t = W && W.delayBase || .04,
              n = (e.animationDelay, (0, A.A)(e, Bu));
            return (0, m.jsx)("span", {
              className: L,
              style: n,
              children: (0, Te.p$)(R).map((e, n) => (0, m.jsx)("span", {
                className: "char-span",
                style: (0, o.A)({
                  animationDelay: "".concat(x + n * t, "s")
                }, g ? {
                  "--cap-delay": "".concat(y + n * t - oa, "s")
                } : null),
                children: e
              }, n))
            });
          }
          return L ? (0, m.jsx)("span", {
            className: L,
            style: {
              display: "inline-flex"
            },
            children: (0, m.jsx)("span", {
              className: "word-span",
              style: Xs(e),
              children: R
            })
          }) : (0, m.jsx)("span", {
            className: "slam-word",
            style: e,
            children: R
          });
        })(), k && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, E),
          onTouchStart: e => Vy(e, E),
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
      }, E);
    };
  return (0, m.jsx)("span", {
    className: "slam-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "stretch",
      justifyContent: "center",
      textAlign: "center",
      lineHeight: 1,
      textShadow: "none"
    },
    children: i.map((e, t) => x(e, t))
  });
}


// ---- Public catalog preview: slam ----
/**
 * WhiteStair public-preview renderer branch: slam
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 34124-34660
 * Condition: e.slam
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.slam) {
  const t = e.color || e.slamColor || "#FFFFFF";
  return (0, U.jsx)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: .9
    },
    children: ["CREATE", "YOUR", "FUTURE"].map((e, n) => (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({
        fontFamily: "'Anton', sans-serif",
        fontWeight: 400,
        fontSize: "".concat(Math.round(26 * Math.max(.36, Math.min(1, 5 / e.length))), "px"),
        textTransform: "uppercase",
        color: t,
        WebkitTextFillColor: t,
        whiteSpace: "nowrap"
      }, n > 0 ? {
        marginTop: "2px"
      } : null), {}, {
        textShadow: "2px 2px 0 rgba(0,0,0,0.35)"
      }),
      children: e
    }, e))
  });
}

