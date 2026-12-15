/**
 * WhiteStair template effect: Simple
 * Template ID: typo-simple
 * Catalog index: 18
 * Description: Dynamic typography — every chunk is laid out with a different one of the 8 templates
 *
 * Exact resolved template configuration is embedded below.
 * Production renderer path: direct (b.typographyDynamic)
 * Production alternates:
 * - None
 * Public-preview renderer path: typographyDynamic (e.typographyDynamic)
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
  "fontFamily": "Archivo Black",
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
  "position": "center",
  "singleLine": true,
  "fixedChunking": true,
  "minWordsPerChunk": 1,
  "maxWordsPerChunk": 4,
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
      "label": "Sky",
      "typoColors": {
        "accent": "#00c7fc",
        "base": "#FFFFFF"
      }
    },
    {
      "label": "Red",
      "typoColors": {
        "accent": "#ff3344",
        "base": "#FFFFFF"
      }
    },
    {
      "label": "Lime",
      "typoColors": {
        "accent": "#B7FF3C",
        "base": "#FFFFFF"
      }
    },
    {
      "label": "Gold",
      "typoColors": {
        "accent": "#FFC531",
        "base": "#FFFFFF"
      }
    },
    {
      "label": "Pink",
      "typoColors": {
        "accent": "#FF5FA2",
        "base": "#FFFFFF"
      }
    },
    {
      "label": "Violet",
      "typoColors": {
        "accent": "#A77BFF",
        "base": "#FFFFFF"
      }
    },
    {
      "label": "Ink",
      "typoColors": {
        "accent": "#00c7fc",
        "base": "#101014"
      }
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
  "typographyDynamic": true,
  "accentColor": "#00c7fc",
  "podcast": false,
  "podcastGhostColor": null,
  "tags": [
    "Typography"
  ],
  "id": "typo-simple",
  "name": "Simple",
  "description": "Dynamic typography — every chunk is laid out with a different one of the 8 templates",
  "captionPos": {
    "x": 50,
    "y": 50
  },
  "__mode": "normal"
};

// ---- Production renderer: typographyDynamic ----
/**
 * WhiteStair production renderer branch: typographyDynamic
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1261846-1266379
 * Condition: b.typographyDynamic
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.typographyDynamic) {
  const t = b.accentColor || "#ff3344",
    n = b.color || "#000000",
    r = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    i = (null === s || void 0 === s ? void 0 : s.start) || 0,
    a = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    u = !f && !Ji && !pa.current,
    c = ka.width || 360,
    p = ka.height || 640,
    D = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
    h = (a ? a.flat() : []) || [],
    F = fc(r, i, D.length),
    g = vu.g3[F] || {
      big: 1,
      base: 1,
      small: 1
    },
    x = vu.s0[F] || "typo-pop-up",
    C = Dc(r, _d, D.length) || Oc(b, D.length),
    A = ((e, t) => t && e && Array.isArray(e.lines) ? (0, o.A)((0, o.A)({}, e), {}, {
      lines: e.lines.map(e => e.map(e => {
        const n = t.has(e.idx);
        return (0, o.A)((0, o.A)({}, e), {}, {
          accent: n,
          size: n ? "big" : "big" === e.size ? "base" : e.size
        });
      }))
    }) : e)((0, vu.du)(F, D), C),
    E = 5 === F && !C && Math.round(10 * i) % 2 === 1,
    v = d && "default" !== d.id && d.cssClass && "char" !== d.type ? d.cssClass : "",
    k = e => {
      var a;
      const l = "".concat(r, ":").concat(e.idx),
        d = _d[l] || null,
        D = h[e.idx],
        f = D ? Math.max(0, D.start - i) : .12 * e.idx,
        C = u && op === l,
        A = w(e.word, l, d, (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (a = null === s || void 0 === s ? void 0 : s.end) && void 0 !== a ? a : (null === s || void 0 === s ? void 0 : s.start) || 0, d && d.transition);
      let k = v;
      if (d && void 0 !== d.transition) if ("none" !== d.transition && "default" !== d.transition && d.transition) {
        const e = (0, Te.A5)(d.transition);
        k = e && e.cssClass && "char" !== e.type ? e.cssClass : "";
      } else k = "";
      const B = !!k,
        S = E ? !e.accent : e.accent,
        j = d && d.color || (S ? t : n),
        M = (g[e.size] || 1) * (S && hc[F] || 1),
        T = d && "number" === typeof d.scale ? d.scale : 1,
        I = d && "number" === typeof d.rotation ? d.rotation : 0,
        z = d && "number" === typeof d.dx ? d.dx : 0,
        W = d && "number" === typeof d.dy ? d.dy : 0,
        L = d && d.fontFamily || void 0,
        P = (0, m.jsx)("span", {
          className: B ? "word-span" : x,
          style: (0, o.A)({
            display: "inline-block",
            color: j,
            WebkitTextFillColor: j,
            fontFamily: (0, It.oc)(L, e.word, b.fontFamily),
            fontSize: "".concat(M, "em"),
            lineHeight: 1,
            textShadow: "0 2px 6px rgba(0,0,0,0.12)",
            animationDelay: "".concat(f, "s")
          }, y(f)),
          children: e.word
        }),
        N = B ? (0, m.jsx)("span", {
          className: k,
          style: {
            display: "inline-flex"
          },
          children: P
        }) : P;
      return (0, m.jsxs)("span", {
        "data-solo-key": l,
        onMouseDown: u ? e => Xy(e, l) : void 0,
        onTouchStart: u ? e => Qy(e, l) : void 0,
        style: (0, o.A)((0, o.A)({}, d && d.textCase ? {
          textTransform: "none" === d.textCase ? "none" : d.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          transform: "translate(".concat(z / 100 * c, "px, ").concat(W / 100 * p, "px) scale(").concat(T, ") rotate(").concat(I, "deg)"),
          transformOrigin: "center center",
          cursor: u ? "move" : "default",
          touchAction: "none",
          outline: C ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          zIndex: d ? 2 : 1,
          pointerEvents: u ? "auto" : "none"
        }),
        children: [A, !A && (0, m.jsx)(m.Fragment, {
          children: N
        }), C && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, l),
          onTouchStart: e => Vy(e, l),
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
      }, l);
    },
    B = e => "start" === e ? "flex-start" : "end" === e ? "flex-end" : "center";
  if ("grid8" === A.layout) {
    const e = (0, l.A)(A.lines, 3),
      t = e[0],
      n = e[1],
      o = e[2],
      i = t.map(e => k(e)),
      a = n.map(e => k(e)),
      u = o.map(e => k(e));
    return (0, m.jsxs)("span", {
      className: "typo-block",
      style: {
        display: "grid",
        gridTemplateColumns: "max-content max-content",
        columnGap: "0.3em",
        rowGap: "0.15em",
        justifyContent: "center",
        alignItems: "center",
        lineHeight: 1.1,
        maxWidth: "86%",
        margin: "0 auto"
      },
      children: [t.length > 0 && (0, m.jsx)("span", {
        style: {
          display: "flex",
          gap: "0.3em",
          whiteSpace: "nowrap",
          justifyContent: "flex-end",
          gridColumn: "1 / 2",
          gridRow: "1 / 2"
        },
        children: i
      }), (0, m.jsx)("span", {
        style: {
          display: "flex",
          whiteSpace: "nowrap",
          gridRow: "1 / 2",
          gridColumn: t.length ? "2 / 3" : "1 / 3",
          justifyContent: t.length ? "flex-start" : "center"
        },
        children: a
      }), o.length > 0 && (0, m.jsx)("span", {
        style: {
          display: "flex",
          gap: "0.3em",
          whiteSpace: "nowrap",
          gridRow: "2 / 3",
          gridColumn: t.length ? "2 / 3" : "1 / 3",
          justifyContent: t.length ? "flex-start" : "center"
        },
        children: u
      })]
    }, r);
  }
  const S = 6 === F || 7 === F,
    j = A.lines.map((e, t) => {
      const n = e.map(e => k(e));
      return (0, m.jsx)("span", {
        style: (0, o.A)((0, o.A)({
          display: "flex",
          flexWrap: "nowrap",
          whiteSpace: "nowrap",
          justifyContent: B(A.align[t] || "center"),
          alignItems: S ? "center" : "baseline",
          gap: S ? "0.18em" : "0.28em",
          alignSelf: "start" === A.align[t] ? "flex-start" : "end" === A.align[t] ? "flex-end" : "center"
        }, 7 === F && 0 === t ? {
          marginBottom: "-0.12em"
        } : null), 7 === F && 2 === t ? {
          marginTop: "0.04em"
        } : null),
        children: n
      }, "tl_".concat(t));
    });
  return (0, m.jsx)("span", {
    className: "typo-block",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1.05,
      maxWidth: "86%"
    },
    children: j
  }, r);
}


// ---- Public catalog preview: typographyDynamic ----
/**
 * WhiteStair public-preview renderer branch: typographyDynamic
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 50306-54658
 * Condition: e.typographyDynamic
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.typographyDynamic) {
  const u = e.accentColor || "#ff3344",
    i = e.color || "#000000",
    o = 1 + (t ? n % 8 : 0),
    a = {
      fontFamily: e.fontFamily || "Inter",
      textAlign: "center",
      lineHeight: 1,
      fontWeight: 800,
      background: "#111114",
      borderRadius: "6px",
      padding: "10px 12px"
    },
    s = {
      display: "inline-block",
      letterSpacing: "-0.03em"
    };
  return 1 === o ? (0, U.jsxs)("div", {
    style: (0, r.A)((0, r.A)({}, a), {}, {
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }),
    children: [(0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: i,
        fontSize: "26px",
        fontWeight: 700
      }),
      children: "this"
    }), (0, U.jsxs)("span", {
      style: {
        display: "flex",
        gap: "4px"
      },
      children: [(0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, s), {}, {
          color: u,
          fontSize: "15px",
          fontWeight: 600
        }),
        children: "is"
      }), (0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, s), {}, {
          color: i,
          fontSize: "15px",
          fontWeight: 600
        }),
        children: "sample"
      })]
    })]
  }) : 2 === o ? (0, U.jsxs)("div", {
    style: (0, r.A)((0, r.A)({}, a), {}, {
      display: "flex",
      gap: "4px",
      justifyContent: "center"
    }),
    children: [(0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: i,
        fontSize: "15px",
        fontWeight: 700
      }),
      children: "this"
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: u,
        fontSize: "15px",
        fontWeight: 700
      }),
      children: "is"
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: i,
        fontSize: "15px",
        fontWeight: 700
      }),
      children: "text"
    })]
  }) : 3 === o ? (0, U.jsxs)("div", {
    style: (0, r.A)((0, r.A)({}, a), {}, {
      display: "flex",
      flexDirection: "column",
      width: "max-content",
      margin: "0 auto"
    }),
    children: [(0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: u,
        fontSize: "11px",
        fontWeight: 700,
        alignSelf: "flex-end"
      }),
      children: "this"
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: i,
        fontSize: "26px",
        fontWeight: 900
      }),
      children: "sample"
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: u,
        fontSize: "11px",
        fontWeight: 700,
        alignSelf: "flex-start"
      }),
      children: "now"
    })]
  }) : 4 === o ? (0, U.jsx)("div", {
    style: a,
    children: (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: i,
        fontSize: "24px",
        fontWeight: 800
      }),
      children: "sample"
    })
  }) : 5 === o ? (0, U.jsxs)("div", {
    style: (0, r.A)((0, r.A)({}, a), {}, {
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }),
    children: [(0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: i,
        fontSize: "17px",
        fontWeight: 800
      }),
      children: "this is"
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: u,
        fontSize: "17px",
        fontWeight: 800
      }),
      children: "sample text"
    })]
  }) : 6 === o ? (0, U.jsxs)("div", {
    style: (0, r.A)((0, r.A)({}, a), {}, {
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }),
    children: [(0, U.jsxs)("span", {
      style: {
        display: "flex",
        gap: "4px",
        alignItems: "center"
      },
      children: [(0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, s), {}, {
          color: i,
          fontSize: "13px",
          fontWeight: 800
        }),
        children: "this"
      }), (0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, s), {}, {
          color: u,
          fontSize: "30px",
          fontWeight: 900
        }),
        children: "sample"
      })]
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: i,
        fontSize: "13px",
        fontWeight: 800,
        marginTop: "-3px"
      }),
      children: "text now"
    })]
  }) : 7 === o ? (0, U.jsxs)("div", {
    style: (0, r.A)((0, r.A)({}, a), {}, {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1
    }),
    children: [(0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: i,
        fontSize: "11px",
        fontWeight: 700,
        marginBottom: "-2px"
      }),
      children: "this is"
    }), (0, U.jsxs)("span", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: "3px"
      },
      children: [(0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, s), {}, {
          color: i,
          fontSize: "11px",
          fontWeight: 700
        }),
        children: "a"
      }), (0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, s), {}, {
          color: u,
          fontSize: "25px",
          fontWeight: 900
        }),
        children: "sample"
      }), (0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, s), {}, {
          color: i,
          fontSize: "11px",
          fontWeight: 700
        }),
        children: "of"
      })]
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: i,
        fontSize: "11px",
        fontWeight: 700,
        marginTop: "1px"
      }),
      children: "text now"
    })]
  }) : (0, U.jsxs)("div", {
    style: (0, r.A)((0, r.A)({}, a), {}, {
      display: "grid",
      gridTemplateColumns: "max-content max-content",
      columnGap: "4px",
      rowGap: "2px",
      justifyContent: "center",
      alignItems: "center"
    }),
    children: [(0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: i,
        fontSize: "15px",
        fontWeight: 800,
        gridColumn: "1 / 2",
        gridRow: "1 / 2",
        justifySelf: "end"
      }),
      children: "this"
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: u,
        fontSize: "15px",
        fontWeight: 900,
        gridColumn: "2 / 3",
        gridRow: "1 / 2",
        justifySelf: "start"
      }),
      children: "is"
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, s), {}, {
        color: i,
        fontSize: "15px",
        fontWeight: 800,
        gridColumn: "2 / 3",
        gridRow: "2 / 3",
        justifySelf: "start"
      }),
      children: "sample"
    })]
  });
}

