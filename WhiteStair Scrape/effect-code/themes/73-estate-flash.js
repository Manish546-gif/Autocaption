/**
 * WhiteStair template effect: Estate Flash
 * Template ID: estate-flash
 * Catalog index: 73
 * Description: Huge blended yellow word with small words tucked in, then an outline word — words slide in from the left, heroes flicker, numbers flash with a glow
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.estateTri)
 * Production alternates:
 * - None
 * Public-preview renderer path: estateFlash (e.estateFlash)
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
  "fontSize": 56,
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
  "maxWordsPerChunk": 12,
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
  "punch": false,
  "punchAccent": "#FFED00",
  "punchColor": "#FFFFFF",
  "punchSeed": 0,
  "punchExit": false,
  "redWipe": false,
  "redWipeAccent": "#D11100",
  "redWipeColor": "#FFFFFF",
  "redWipeSeed": 0,
  "estate": true,
  "estateLightColor": "#FFFF98",
  "estateDarkColor": "#F5C960",
  "estateSubColor": "#FFFFFF",
  "estateOverlay": false,
  "estateTri": true,
  "estateFlash": true,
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
    "Poppins",
    "Poppins",
    "Montserrat"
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
    "Blend",
    "Real-estate",
    "Flicker",
    "New"
  ],
  "id": "estate-flash",
  "name": "Estate Flash",
  "description": "Huge blended yellow word with small words tucked in, then an outline word — words slide in from the left, heroes flicker, numbers flash with a glow",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: estateTri ----
/**
 * WhiteStair production renderer branch: estateTri
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1192650-1204066
 * Condition: b.estateTri
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.estateTri) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = !f && !Ji && !pa.current,
    a = String(e).split("\n").map(e => e.split(/\s+/).filter(Boolean)).filter(e => e.length);
  if (!a.length) return null;
  const l = a.length - 1,
    c = l >= 1 ? a[0] : [],
    p = l >= 2 ? a[1] : [],
    D = a[l],
    h = b.estateSubColor || an.VS,
    F = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    g = F[0] || "Inter",
    x = F[1] || g,
    C = F[2] || b.fontFamily || "Montserrat",
    A = (e, t) => {
      const n = String(e),
        o = rs(b, t, b.estateFlash ? "none" : "lowercase");
      return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
    },
    v = ((u ? u.transitionAssignments : Ep) || {})[t],
    k = !v || "default" === v,
    B = e => k && e <= 1 ? "anim-slide-left" : null,
    S = d && "default" !== d.id && d.cssClass ? d : null,
    j = S ? S.cssClass : "",
    M = !(!S || "char" !== S.type),
    T = S && S.delayBase || .04,
    I = (e, t, n) => {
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
      return i && void 0 !== i.transition ? o(i) : null !== n ? {
        cls: n,
        anim: !!n,
        role: !0
      } : {
        cls: j,
        anim: !!j,
        char: M,
        step: T
      };
    },
    z = Array.isArray(null === s || void 0 === s ? void 0 : s.words) ? s.words : null,
    W = (e, t) => {
      const n = r && r[e] && r[e][t];
      if (n && z) {
        const e = z.findIndex(e => Number(e.start) === Number(n.start));
        if (e >= 0) return e;
      }
      let o = t;
      for (let r = 0; r < e; r += 1) o += a[r].length;
      return o;
    },
    L = ka.width || 360,
    P = ka.height || 640,
    N = (e, a, l, u) => {
      var c, d, p;
      const D = W(l, a),
        F = "".concat(t, ":").concat(D),
        f = "".concat(t, ":line").concat(l),
        C = _d[F] || null,
        v = r && r[l] && r[l][a] || null,
        k = i && op === F,
        S = !!b.estateFlash,
        j = S || 0 === l || 0 === a,
        M = w(e, F, C, null !== (c = v && v.start) && void 0 !== c ? c : n, null !== (d = v && v.end) && void 0 !== d ? d : null !== (p = null === s || void 0 === s ? void 0 : s.end) && void 0 !== p ? p : n, C && C.transition),
        T = I(F, f, B(l)),
        z = T.cls,
        N = T.anim,
        R = T.char,
        O = T.step,
        _ = v ? Math.max(0, Number(v.start) - n) : 0,
        H = C && "number" === typeof C.scale ? C.scale : 1,
        G = C && "number" === typeof C.dx ? C.dx : 0,
        U = C && "number" === typeof C.dy ? C.dy : 0,
        Z = C && C.fontFamily || (0 === l ? g : x),
        q = C && C.color || h,
        Y = (0, m.jsx)("span", {
          className: N && !R ? "word-span" : void 0,
          style: (0, o.A)((0, o.A)({
            display: "inline-block",
            fontFamily: (0, It.oc)("'".concat(Z, "', sans-serif"), e),
            fontWeight: S ? b.fontWeight || 500 : j ? b.fontWeight || 700 : 400,
            fontSize: S ? "".concat(ln.X6, "em") : kc(b, l, "".concat(j ? an.Pf : an.ou, "em")) || "".concat(j ? an.Pf : an.ou, "em"),
            letterSpacing: S ? "-0.01em" : j ? "-0.035em" : "-0.06em",
            color: q,
            WebkitTextFillColor: q,
            animationDelay: "".concat(_, "s")
          }, pa.current ? {
            filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
          } : {
            textShadow: "0 3px 10px rgba(0,0,0,0.55)"
          }), y(_)),
          children: R ? E(A(e, l), _, O, n + _, null) : A(e, l)
        });
      return (0, m.jsxs)("span", {
        "data-solo-key": F,
        "data-bp-unit": "1",
        onMouseDown: i ? e => Xy(e, F) : void 0,
        onTouchStart: i ? e => Qy(e, F) : void 0,
        style: (0, o.A)((0, o.A)({}, C && C.textCase ? {
          textTransform: "none" === C.textCase ? "none" : C.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          verticalAlign: "baseline",
          marginRight: a < u.length - 1 ? "".concat(an.O3, "em") : 0,
          transform: "translate(".concat(G / 100 * L, "px, ").concat(U / 100 * P, "px) scale(").concat(H, ") rotate(").concat(C && "number" === typeof C.rotation ? C.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: k ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        }),
        children: [M, !M && (N ? (0, m.jsx)("span", {
          className: z,
          style: {
            display: "inline-flex"
          },
          children: Y
        }) : Y), k && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, F),
          onTouchStart: e => Vy(e, F),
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
      }, F);
    };
  if (b.estateFlash) {
    const e = "b" === ((null === s || void 0 === s ? void 0 : s.flashGroups) || null) && 1 === a.length,
      l = e ? [[], a[0]] : a.slice(0, 2),
      u = t => e ? 0 : t,
      c = (e, t) => r && r[u(e)] && r[u(e)][t] || null,
      d = (e, t, n, r, i) => {
        const a = l[e].slice(t, n);
        return a.length ? (0, m.jsx)("span", {
          style: (0, o.A)({
            display: "block",
            whiteSpace: "nowrap",
            textAlign: r,
            lineHeight: 1
          }, i),
          children: a.map((o, r) => N(o, t + r, u(e), l[e].slice(0, n)))
        }) : null;
      },
      p = (e, t) => {
        const o = c(e, t);
        return o ? Number(o.start) : n;
      },
      D = (l[0] || []).length,
      F = (0, ln.hg)(l[0] || [], e => e, !1, (0, ln.kj)(t, _d, 0, D)),
      f = "".concat(t, ":").concat(W(0, Math.max(0, F.heroIdx))),
      g = _d[f] || null,
      x = p(0, F.heroIdx),
      y = g && g.color || b.estateLightColor || an.eR,
      A = l[1] || [],
      E = A.length ? (0, ln.hg)(A, e => e, !0, (0, ln.kj)(t, _d, D, A.length)) : null,
      v = E && null != E.hero && /[gjpqy,;]/i.test(String(E.hero)),
      w = null != F.hero && /[gjpqy,;]/i.test(String(F.hero)),
      k = e ? 0 : b.estateFlashTight ? ln.L_ - (w ? 0 : .85) : ln.uP,
      B = E ? p(1, E.heroIdx) : n,
      S = E ? "".concat(t, ":").concat(W(u(1), E.heroIdx)) : null,
      j = S && _d[S] || null,
      M = e => e ? "translate(".concat((e.dx || 0) / 100 * L, "px, ").concat((e.dy || 0) / 100 * P, "px) scale(").concat("number" === typeof e.scale ? e.scale : 1, ")") : void 0,
      T = (e, t, n, r) => (0, m.jsx)("span", {
        "data-solo-key": e,
        "data-bp-unit": "1",
        onMouseDown: i ? t => Xy(t, e) : void 0,
        onTouchStart: i ? t => Qy(t, e) : void 0,
        style: (0, o.A)({
          display: "block",
          position: "relative",
          transform: M(t),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: i && op === e ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        }, r),
        children: n
      });
    return (0, m.jsxs)("span", {
      className: "estate-tri-caption estate-flash-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: 1
      },
      children: [(0, m.jsxs)("span", {
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "flex-start"
        },
        children: [d(0, 0, F.heroIdx, "left", {
          paddingLeft: "0.5em",
          position: "relative",
          zIndex: 1
        }), null != F.hero && T(f, g, (0, m.jsx)(Mt.A, {
          videoRef: Qi,
          mainWord: F.hero,
          subWords: [],
          subTimings: [],
          blockStart: n,
          blockEnd: (null === s || void 0 === s ? void 0 : s.end) || 0,
          mainStart: x,
          blockId: "".concat(t, ":flashA"),
          lightHex: y,
          darkHex: b.estateDarkColor || an.e7,
          subColor: h,
          fontFamily: C,
          mainScale: ln.ui,
          overlay: !1,
          flash: !0,
          textCase: "lowercase",
          isCapturing: pa.current,
          currentTime: oa
        }), {
          marginTop: F.heroIdx > 0 ? "-0.95em" : 0,
          "--entrance-scale": (0, an.Us)(x, null === s || void 0 === s ? void 0 : s.end, an.Xn)
        }), null != F.hero && F.heroIdx < D - 1 && d(0, F.heroIdx + 1, D, "right", {
          alignSelf: "flex-end",
          paddingRight: "0.5em",
          marginTop: "-0.45em",
          position: "relative",
          zIndex: 1
        })]
      }), E && null != E.hero && (0, m.jsxs)("span", {
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: "".concat(k, "em")
        },
        children: [(0, m.jsxs)("span", {
          style: {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "flex-end"
          },
          children: [d(1, 0, E.heroIdx, "right", {
            paddingRight: "0.4em",
            position: "relative",
            zIndex: 1
          }), T(S, j, (0, m.jsx)(ln.FA, {
            text: String(E.hero).toLowerCase(),
            fontFamily: C,
            delaySec: Math.max(0, B - n),
            entranceScale: (0, an.Us)(B, null === s || void 0 === s ? void 0 : s.end, an.Xn),
            outline: j && j.color || b.estateLightColor || void 0,
            startSec: B,
            timeSec: oa,
            videoRef: Qi,
            isCapturing: pa.current
          }, "".concat(t, ":flashB:").concat(E.hero)), {
            marginTop: E.heroIdx > 0 ? /(?:[0-9\xB2\xB3\xB9\xBC-\xBE\u0660-\u0669\u06F0-\u06F9\u07C0-\u07C9\u0966-\u096F\u09E6-\u09EF\u09F4-\u09F9\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0B72-\u0B77\u0BE6-\u0BF2\u0C66-\u0C6F\u0C78-\u0C7E\u0CE6-\u0CEF\u0D58-\u0D5E\u0D66-\u0D78\u0DE6-\u0DEF\u0E50-\u0E59\u0ED0-\u0ED9\u0F20-\u0F33\u1040-\u1049\u1090-\u1099\u1369-\u137C\u16EE-\u16F0\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1946-\u194F\u19D0-\u19DA\u1A80-\u1A89\u1A90-\u1A99\u1B50-\u1B59\u1BB0-\u1BB9\u1C40-\u1C49\u1C50-\u1C59\u2070\u2074-\u2079\u2080-\u2089\u2150-\u2182\u2185-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2CFD\u3007\u3021-\u3029\u3038-\u303A\u3192-\u3195\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\uA620-\uA629\uA6E6-\uA6EF\uA830-\uA835\uA8D0-\uA8D9\uA900-\uA909\uA9D0-\uA9D9\uA9F0-\uA9F9\uAA50-\uAA59\uABF0-\uABF9\uFF10-\uFF19]|\uD800[\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDEE1-\uDEFB\uDF20-\uDF23\uDF41\uDF4A\uDFD1-\uDFD5]|\uD801[\uDCA0-\uDCA9]|\uD802[\uDC58-\uDC5F\uDC79-\uDC7F\uDCA7-\uDCAF\uDCFB-\uDCFF\uDD16-\uDD1B\uDDBC\uDDBD\uDDC0-\uDDCF\uDDD2-\uDDFF\uDE40-\uDE48\uDE7D\uDE7E\uDE9D-\uDE9F\uDEEB-\uDEEF\uDF58-\uDF5F\uDF78-\uDF7F\uDFA9-\uDFAF]|\uD803[\uDCFA-\uDCFF\uDD30-\uDD39\uDD40-\uDD49\uDE60-\uDE7E\uDF1D-\uDF26\uDF51-\uDF54\uDFC5-\uDFCB]|\uD804[\uDC52-\uDC6F\uDCF0-\uDCF9\uDD36-\uDD3F\uDDD0-\uDDD9\uDDE1-\uDDF4\uDEF0-\uDEF9]|\uD805[\uDC50-\uDC59\uDCD0-\uDCD9\uDE50-\uDE59\uDEC0-\uDEC9\uDED0-\uDEE3\uDF30-\uDF3B]|\uD806[\uDCE0-\uDCF2\uDD50-\uDD59\uDFF0-\uDFF9]|\uD807[\uDC50-\uDC6C\uDD50-\uDD59\uDDA0-\uDDA9\uDDE0-\uDDE9\uDF50-\uDF59\uDFC0-\uDFD4]|\uD809[\uDC00-\uDC6E]|\uD818[\uDD30-\uDD39]|\uD81A[\uDE60-\uDE69\uDEC0-\uDEC9\uDF50-\uDF59\uDF5B-\uDF61]|\uD81B[\uDD70-\uDD79\uDE80-\uDE96\uDFF4-\uDFF6]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDFCE-\uDFFF]|\uD838[\uDD40-\uDD49\uDEF0-\uDEF9]|\uD839[\uDCF0-\uDCF9\uDDF1-\uDDFA]|\uD83A[\uDCC7-\uDCCF\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9])/.test(String(E.hero)) ? "-0.2em" : "-0.62em" : 0,
            alignSelf: "center"
          })]
        }), d(1, E.heroIdx + 1, A.length, "center", {
          marginTop: v ? "-0.22em" : "-0.48em",
          position: "relative",
          zIndex: 1
        })]
      })]
    });
  }
  const R = "".concat(t, ":").concat(W(l, 0)),
    O = _d[R] || null,
    _ = r && r[l] || [],
    H = _.length ? Number(_[0].start) : NaN,
    G = i && op === R,
    U = O && "number" === typeof O.scale ? O.scale : 1,
    Z = O && "number" === typeof O.dx ? O.dx : 0,
    q = O && "number" === typeof O.dy ? O.dy : 0,
    Y = O && O.color || b.estateLightColor || an.eR;
  return (0, m.jsxs)("span", {
    className: "estate-tri-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      lineHeight: .88
    },
    children: [c.length > 0 && (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: c.map((e, t) => N(e, t, 0, c))
    }), p.length > 0 && (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        marginTop: "".concat(an.gx, "em")
      },
      children: p.map((e, t) => N(e, t, 1, p))
    }), (0, m.jsxs)("span", {
      "data-solo-key": R,
      "data-bp-unit": "1",
      onMouseDown: i ? e => Xy(e, R) : void 0,
      onTouchStart: i ? e => Qy(e, R) : void 0,
      style: {
        display: "block",
        position: "relative",
        marginTop: "".concat(an.hk, "em"),
        "--entrance-scale": (0, an.Us)(Number.isFinite(H) ? H : n, null === s || void 0 === s ? void 0 : s.end, b.estateFlash ? an.Xn : an.aU),
        transform: "translate(".concat(Z / 100 * L, "px, ").concat(q / 100 * P, "px) scale(").concat(U, ") rotate(").concat(O && "number" === typeof O.rotation ? O.rotation : 0, "deg)"),
        transformOrigin: "left center",
        cursor: i ? "move" : "default",
        touchAction: "none",
        outline: G ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
        outlineOffset: "2px",
        borderRadius: "3px",
        pointerEvents: i ? "auto" : "none"
      },
      children: [(0, m.jsx)(Mt.A, {
        videoRef: Qi,
        mainWord: D.join(" "),
        subWords: [],
        subTimings: [],
        blockStart: n,
        blockEnd: (null === s || void 0 === s ? void 0 : s.end) || 0,
        mainStart: Number.isFinite(H) ? H : n,
        blockId: "".concat(t, ":tri"),
        lightHex: Y,
        darkHex: b.estateDarkColor || an.e7,
        subColor: h,
        fontFamily: C,
        mainScale: an.M9,
        overlay: !1,
        flash: !!b.estateFlash,
        textCase: (b.textCase || "none").toLowerCase(),
        isCapturing: pa.current,
        currentTime: oa
      }), G && (0, m.jsx)("span", {
        "data-export-exclude": "1",
        onMouseDown: e => Vy(e, R),
        onTouchStart: e => Vy(e, R),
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
    })]
  });
}


// ---- Public catalog preview: estateFlash ----
/**
 * WhiteStair public-preview renderer branch: estateFlash
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 27558-27604
 * Condition: e.estateFlash
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.estateFlash) return (0, U.jsx)(V, {
  theme: e
});

