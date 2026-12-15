/**
 * WhiteStair template effect: Story
 * Template ID: story
 * Catalog index: 35
 * Description: Two-line editorial caption — line 1 ends on an italic accent word, line 2 steps in beneath it
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.story)
 * Production alternates:
 * - None
 * Public-preview renderer path: story (e.story)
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
  "fontFamily": "Playfair Display",
  "fontSize": 42,
  "fontWeight": 400,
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
  "minWordsPerChunk": 2,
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
  "lineFonts": [
    "Playfair Display",
    "Playfair Display"
  ],
  "textCase": "none",
  "popupChat": false,
  "popupChatColor": null,
  "popupChatDirection": "right",
  "notificationBanner": false,
  "notifAppType": "whatsapp",
  "notifSenderName": null,
  "notifDefaultTransition": "slide-up",
  "oneWordEligible": false,
  "story": true,
  "storyColor": "#FFFFFF",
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
    "Story"
  ],
  "id": "story",
  "name": "Story",
  "description": "Two-line editorial caption — line 1 ends on an italic accent word, line 2 steps in beneath it",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: story ----
/**
 * WhiteStair production renderer branch: story
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1204932-1209351
 * Condition: b.story
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.story) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = !f && !Ji && !pa.current,
    a = String(e).split("\n"),
    l = b.storyColor || Ht.Yn,
    c = b.storyAccentColor || Ht.X4,
    p = (e, t) => {
      const n = String(e),
        o = rs(b, t, "none");
      return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
    },
    D = "0.24em",
    h = d && "default" !== d.id && d.cssClass ? d : null,
    F = h ? h.cssClass : "",
    g = !(!h || "char" !== h.type),
    x = h && h.delayBase || .04,
    C = ((u ? u.transitionAssignments : Ep) || {})[t],
    A = !C || "default" === C,
    v = (e, t) => A ? t ? "anim-slide-up" : 0 === e ? "anim-slide-left" : "anim-slide-right" : null,
    k = (e, t, n) => {
      const o = e => {
          if ("none" === e.transition || "default" === e.transition || !e.transition) return {
            cls: "",
            anim: !1
          };
          const t = (0, Te.A5)(e.transition),
            n = t && t.cssClass;
          return {
            cls: n ? t.cssClass : "",
            anim: !!n,
            char: !!n && "char" === t.type,
            step: t && t.delayBase || .04
          };
        },
        r = _d[e];
      if (r && void 0 !== r.transition) return o(r);
      const i = _d[t];
      return i && void 0 !== i.transition ? o(i) : n ? {
        cls: n,
        anim: !0,
        role: !0
      } : {
        cls: F,
        anim: !!F,
        char: g,
        step: x
      };
    },
    B = String(a[0] || "").split(/\s+/).filter(Boolean),
    S = String(a[1] || "").split(/\s+/).filter(Boolean),
    j = Fc(t, _d, B.length + S.length) || Oc(b, B.length + S.length),
    M = t => ({
      fontFamily: (0, It.oc)("'".concat(b.fontFamily || "Playfair Display", "', serif"), e),
      fontWeight: b.fontWeight || 400,
      fontStyle: t ? "italic" : "normal",
      letterSpacing: "normal"
    }),
    T = (e, u, d, h) => {
      var F, f, g;
      let x = u;
      for (let t = 0; t < d; t += 1) x += String(a[t]).split(/\s+/).filter(Boolean).length;
      const C = j ? j.has(x) : 0 === d && u === h.length - 1,
        A = "".concat(t, ":").concat(x),
        B = "".concat(t, ":line").concat(d),
        S = _d[A] || null,
        T = r && r[d] && r[d][u] || null,
        I = i && op === A,
        z = w(e, A, S, null !== (F = T && T.start) && void 0 !== F ? F : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (f = T && T.end) && void 0 !== f ? f : null !== (g = null === s || void 0 === s ? void 0 : s.end) && void 0 !== g ? g : (null === s || void 0 === s ? void 0 : s.start) || 0, S && S.transition),
        W = k(A, B, v(d, C)),
        L = W.cls,
        P = W.anim,
        N = W.char,
        R = W.step,
        O = T ? Math.max(0, Number(T.start) - n) : 0,
        _ = S && "number" === typeof S.scale ? S.scale : 1,
        H = S && "number" === typeof S.dx ? S.dx : 0,
        G = S && "number" === typeof S.dy ? S.dy : 0,
        U = ka.width || 360,
        Z = ka.height || 640,
        q = S && S.fontFamily || void 0,
        Y = S && S.color || (C ? c : l),
        K = (0, m.jsx)("span", {
          className: P && !N ? "word-span" : void 0,
          style: (0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)({
            display: "inline-block"
          }, M(C)), q ? {
            fontFamily: (0, It.oc)("'".concat(q, "', sans-serif"), e)
          } : null), kc(b, d) ? {
            fontSize: kc(b, d)
          } : null), {}, {
            color: Y,
            WebkitTextFillColor: Y,
            animationDelay: "".concat(O, "s")
          }, pa.current ? {
            filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.35))"
          } : {
            textShadow: "0 2px 6px rgba(0,0,0,0.35)"
          }), y(O)),
          children: N ? E(p(e, d), O, R, n + O, null) : p(e, d)
        });
      return (0, m.jsxs)("span", {
        "data-solo-key": A,
        "data-bp-main": C ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: i ? e => Xy(e, A) : void 0,
        onTouchStart: i ? e => Qy(e, A) : void 0,
        style: (0, o.A)((0, o.A)({}, S && S.textCase ? {
          textTransform: "none" === S.textCase ? "none" : S.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          marginRight: u < h.length - 1 ? D : 0,
          transform: "translate(".concat(H / 100 * U, "px, ").concat(G / 100 * Z, "px) scale(").concat(_, ") rotate(").concat(S && "number" === typeof S.rotation ? S.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: I ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        }),
        children: [z, !z && (0, m.jsx)(m.Fragment, {
          children: P ? (0, m.jsx)("span", {
            className: L,
            style: {
              display: "inline-flex"
            },
            children: K
          }) : K
        }), I && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, A),
          onTouchStart: e => Vy(e, A),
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
      }, A);
    },
    I = j ? j.has(0) : 1 === B.length;
  return (0, m.jsxs)("span", {
    className: "story-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "flex-start",
      textAlign: "left",
      lineHeight: 1.1
    },
    children: [(0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: B.map((e, t) => T(e, t, 0, B))
    }), S.length > 0 && (0, m.jsxs)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: [(0, m.jsx)("span", {
        "aria-hidden": "true",
        style: (0, o.A)((0, o.A)({
          display: "inline-block",
          visibility: "hidden",
          marginRight: D
        }, M(I)), kc(b, 0) ? {
          fontSize: kc(b, 0)
        } : null),
        children: p(B[0] || "", 0)
      }), S.map((e, t) => T(e, t, 1, S))]
    })]
  });
}


// ---- Public catalog preview: story ----
/**
 * WhiteStair public-preview renderer branch: story
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 46893-48037
 * Condition: e.story
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.story) {
  const t = "#FFFFFF",
    n = e.storyAccentColor || M.X4,
    u = {
      fontFamily: "'".concat(e.fontFamily || "Playfair Display", "', serif"),
      fontWeight: 400,
      fontSize: "16px",
      letterSpacing: "normal",
      whiteSpace: "nowrap",
      textShadow: "0 2px 5px rgba(0,0,0,0.35)"
    },
    i = "0.24em";
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      textAlign: "left",
      lineHeight: 1.1
    },
    children: [(0, U.jsxs)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: [(0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, u), {}, {
          color: t,
          marginRight: i
        }),
        children: "this"
      }), (0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, u), {}, {
          color: t,
          marginRight: i
        }),
        children: "is"
      }), (0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, u), {}, {
          color: n,
          fontStyle: "italic"
        }),
        children: "story"
      })]
    }), (0, U.jsxs)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: [(0, U.jsx)("span", {
        "aria-hidden": "true",
        style: (0, r.A)((0, r.A)({}, u), {}, {
          display: "inline-block",
          visibility: "hidden",
          marginRight: i
        }),
        children: "this"
      }), (0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, u), {}, {
          color: t,
          marginRight: i
        }),
        children: "made"
      }), (0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, u), {}, {
          color: t
        }),
        children: "simple"
      })]
    })]
  });
}

