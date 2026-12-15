/**
 * WhiteStair production renderer branch: dynEstate
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1180524-1192650
 * Condition: b.dynEstate
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.dynEstate) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.end) || 0,
    i = !f && !Ji && !pa.current,
    a = Array.isArray(null === s || void 0 === s ? void 0 : s.words) && s.words.length ? s.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
      word: e,
      start: n,
      end: r
    }));
  if (!a.length) return null;
  const l = Tt.Kd.includes(Number(null === s || void 0 === s ? void 0 : s.dynLayout)) ? Number(s.dynLayout) : (0, Tt.BD)(0),
    u = sc(t, _d, a.length),
    c = (0, Tt.mA)(l, a),
    d = tc(u, c) ? u : null,
    p = 1 === l ? (0, Tt.FD)(t, _d, a.length) : null,
    D = (0, Tt.h)(l, a, d, e => e.word, p),
    h = b.estateSubColor || Tt.FE,
    F = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    g = F[0] || Tt.sX,
    x = F[2] || b.fontFamily || "Montserrat",
    C = ka.width || 360,
    E = ka.height || 640,
    v = e => {
      const t = String(e),
        n = (b.textCase || "none").toLowerCase();
      return "uppercase" === n ? t.toUpperCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t.toLowerCase();
    },
    k = e => a.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
    B = function (e) {
      var a, l;
      let u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const s = k(e),
        c = "".concat(t, ":").concat(s),
        d = _d[c] || null,
        p = d && "number" === typeof d.sizeMul && d.sizeMul > 0 ? d.sizeMul : 1,
        D = w(v(null !== (a = null === e || void 0 === e ? void 0 : e.word) && void 0 !== a ? a : e), c, d, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, d && d.transition),
        F = i && (op === c || lp.includes(c)),
        f = u.style || {},
        x = f.transform,
        b = (0, A.A)(f, Mu),
        B = !!u.bold,
        S = Math.max(0, Number(null !== (l = null === e || void 0 === e ? void 0 : e.start) && void 0 !== l ? l : n) - n),
        j = d && "number" === typeof d.scale ? d.scale : 1,
        M = d && "number" === typeof d.dx ? d.dx : 0,
        T = d && "number" === typeof d.dy ? d.dy : 0,
        I = d && d.color || h,
        z = d && d.fontFamily || g,
        W = _d[c];
      let L = u.anim || (u.lastLine ? "anim-slide-up" : "anim-slide-left");
      if (W && void 0 !== W.transition) {
        const e = "none" !== W.transition && "default" !== W.transition && W.transition ? (0, Te.A5)(W.transition) : null;
        L = e && e.cssClass ? e.cssClass : "";
      }
      const P = (0, m.jsx)("span", {
        className: L ? "word-span" : void 0,
        style: (0, o.A)((0, o.A)((0, o.A)({
          display: "inline-block",
          fontFamily: (0, It.oc)("'".concat(z, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
          fontWeight: B ? Tt.Z$ : Tt.fc,
          fontSize: "".concat((B ? Tt.p0 : Tt.t0) * p, "em"),
          letterSpacing: B ? Tt.yR : Tt.oS
        }, u.lineHeight ? {
          lineHeight: u.lineHeight
        } : null), {}, {
          color: I,
          WebkitTextFillColor: I,
          whiteSpace: "nowrap",
          animationDelay: "".concat(S, "s")
        }, pa.current ? {
          filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
        } : {
          textShadow: "0 3px 10px rgba(0,0,0,0.55)"
        }), y(S)),
        children: v(null === e || void 0 === e ? void 0 : e.word)
      });
      return (0, m.jsxs)("span", {
        "data-solo-key": c,
        "data-bp-unit": "1",
        "data-bp-main": B ? "1" : void 0,
        onMouseDown: i ? e => Qy(e, c) : void 0,
        onTouchStart: i ? e => Qy(e, c) : void 0,
        style: (0, o.A)((0, o.A)({}, d && d.textCase ? {
          textTransform: "none" === d.textCase ? "none" : d.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          verticalAlign: "baseline",
          transform: "".concat(x ? "".concat(x, " ") : "", "translate(").concat(M / 100 * C, "px, ").concat(T / 100 * E, "px) scale(").concat(j, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: F ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        }, b),
        children: [D || (L ? (0, m.jsx)("span", {
          className: L,
          style: {
            display: "inline-flex"
          },
          children: P
        }) : P), F && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, c),
          onTouchStart: e => Vy(e, c),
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
      }, c);
    },
    S = function (e) {
      var a;
      let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (!e || !e.length) return null;
      const u = e[0],
        s = k(u),
        c = "".concat(t, ":").concat(s),
        d = _d[c] || null,
        p = i && (op === c || lp.includes(c)),
        D = d && "number" === typeof d.scale ? d.scale : 1,
        F = d && "number" === typeof d.dx ? d.dx : 0,
        f = d && "number" === typeof d.dy ? d.dy : 0,
        g = d && d.color || b.estateLightColor || Tt.QJ,
        y = e.slice(1),
        v = w(String((null === u || void 0 === u ? void 0 : u.word) || ""), c, d, Number.isFinite(Number(null === u || void 0 === u ? void 0 : u.start)) ? Number(u.start) : n, Number.isFinite(Number(null === u || void 0 === u ? void 0 : u.end)) ? Number(u.end) : r, d && d.transition),
        B = (() => {
          if (!d || void 0 === d.transition) return null;
          if (!d.transition || "none" === d.transition || "default" === d.transition) return null;
          const e = (0, Te.A5)(d.transition);
          return e && e.cssClass || null;
        })(),
        S = l.style || {},
        j = S.transform,
        M = (0, A.A)(S, Tu),
        T = (0, m.jsx)(Mt.A, {
          videoRef: Qi,
          mainWord: l.carousel ? String((null === u || void 0 === u ? void 0 : u.word) || "") : e.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" "),
          subWords: l.carousel ? y.map(e => String(e.word || "")) : [],
          subTimings: l.carousel ? y : [],
          blockStart: n,
          blockEnd: r,
          mainStart: l.stableKey ? n : Number(null !== (a = null === u || void 0 === u ? void 0 : u.start) && void 0 !== a ? a : n),
          blockId: l.stableKey || "".concat(t, ":dynmain"),
          lightHex: g,
          darkHex: b.estateDarkColor || Tt.mu,
          subColor: h,
          fontFamily: x,
          mainScale: l.mainScale || Tt.jB,
          overlay: !!l.carousel,
          textCase: (b.textCase || "none").toLowerCase(),
          isCapturing: pa.current,
          currentTime: oa
        });
      return (0, m.jsxs)("span", {
        "data-solo-key": c,
        "data-bp-unit": "1",
        "data-bp-main": "1",
        onMouseDown: i ? e => Qy(e, c) : void 0,
        onTouchStart: i ? e => Qy(e, c) : void 0,
        style: (0, o.A)({
          display: "block",
          position: "relative",
          marginTop: "".concat(Tt.Wx, "em"),
          transform: "".concat(j ? "".concat(j, " ") : "", "translate(").concat(F / 100 * C, "px, ").concat(f / 100 * E, "px) scale(").concat(D, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
          transformOrigin: l.origin || "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: p ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        }, M),
        children: [v || (B ? (0, m.jsx)("span", {
          className: B,
          style: {
            display: "block"
          },
          children: T
        }) : T), p && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, c),
          onTouchStart: e => Vy(e, c),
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
      }, l.stableKey || "".concat(c, ":main"));
    },
    j = function (e) {
      let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return e && e.length ? (0, m.jsx)(Wt, {
        videoRef: Qi,
        words: e.map(e => v(e.word)),
        timings: e,
        blockEnd: r,
        isCapturing: pa.current,
        currentTime: oa,
        fontFamily: g,
        fontWeight: t.bold ? Tt.Z$ : Tt.fc,
        fontSizeEm: t.sizeEm || (t.bold ? Tt.p0 : Tt.t0),
        letterSpacing: t.bold ? Tt.yR : Tt.oS,
        color: h,
        align: t.align || "center",
        inline: !!t.inline,
        lineHeight: t.lineHeight || (t.inline ? 1 : 1.25),
        outDir: t.outDir || "left",
        clip: !1 !== t.clip
      }) : null;
    },
    M = {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      lineHeight: .9
    },
    T = D.slots;
  if (3 === l) return (0, m.jsx)("span", {
    className: "dyn-estate-caption",
    style: M,
    children: j(T.carousel, {
      align: "center",
      sizeEm: Tt.e8,
      outDir: "right",
      clip: !1
    })
  });
  if (1 === l) return (0, m.jsxs)("span", {
    className: "dyn-estate-caption",
    style: M,
    children: [(0, m.jsxs)("span", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontSize: "".concat(Tt.nm, "em"),
        transform: "translateY(".concat(Tt.RW, "em)")
      },
      children: [(0, m.jsxs)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: [T.line1Thin.map(e => B(e, {
          style: {
            marginRight: "".concat(Tt.FQ, "em")
          }
        })), [...T.line1Bold, ...T.line1Extra].map((e, t) => B(e, {
          bold: !0,
          anim: "anim-slide-right",
          style: {
            marginLeft: "".concat(0 === t ? Tt.Se : Tt.FQ, "em"),
            transform: "translateY(".concat(Tt.pD, "em)")
          }
        }))]
      }), S(D.main)]
    }), T.bottomHero.length > 0 && ((e, o, a, l, u) => {
      const s = k(T.bottomHero[0]),
        c = "".concat(t, ":").concat(s),
        d = _d[c] || null,
        p = i && op === c,
        D = d && "number" === typeof d.scale ? d.scale : 1,
        F = d && "number" === typeof d.dx ? d.dx : 0,
        f = d && "number" === typeof d.dy ? d.dy : 0,
        g = w(String((null === (e = T.bottomHero[0]) || void 0 === e ? void 0 : e.word) || ""), c, d, Number.isFinite(Number(null === (o = T.bottomHero[0]) || void 0 === o ? void 0 : o.start)) ? Number(T.bottomHero[0].start) : n, Number.isFinite(Number(null === (a = T.bottomHero[0]) || void 0 === a ? void 0 : a.end)) ? Number(T.bottomHero[0].end) : r, d && d.transition),
        y = (() => {
          if (!d || void 0 === d.transition) return null;
          if (!d.transition || "none" === d.transition || "default" === d.transition) return null;
          const e = (0, Te.A5)(d.transition);
          return e && e.cssClass || null;
        })(),
        A = (0, m.jsx)(Mt.A, {
          videoRef: Qi,
          mainWord: T.bottomHero.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" "),
          subWords: T.bottomSlide.map(e => String(e.word || "")),
          subTimings: T.bottomSlide,
          blockStart: n,
          blockEnd: r,
          mainStart: Number(null !== (l = null === (u = T.bottomHero[0]) || void 0 === u ? void 0 : u.start) && void 0 !== l ? l : n),
          blockId: "".concat(t, ":dynbottom"),
          bpMain: !1,
          lightHex: b.estateLightColor || Tt.QJ,
          darkHex: b.estateDarkColor || Tt.mu,
          subColor: h,
          fontFamily: x,
          overlay: !0,
          textCase: (b.textCase || "none").toLowerCase(),
          isCapturing: pa.current,
          currentTime: oa
        });
      return (0, m.jsxs)("span", {
        "data-solo-key": c,
        "data-bp-unit": "1",
        onMouseDown: i ? e => Qy(e, c) : void 0,
        onTouchStart: i ? e => Qy(e, c) : void 0,
        style: {
          display: "block",
          position: "relative",
          marginTop: "".concat(Tt.Tw, "em"),
          transform: "translate(".concat(F / 100 * C, "px, ").concat(f / 100 * E, "px) scale(").concat(D, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: p ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        },
        children: [g || (y ? (0, m.jsx)("span", {
          className: y,
          style: {
            display: "block"
          },
          children: A
        }) : A), p && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, c),
          onTouchStart: e => Vy(e, c),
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
          title: "Resize group"
        })]
      });
    })()]
  });
  if (2 === l) {
    var De;
    const e = D.main,
      n = e.length > 1 ? (0, Tt.N5)(pa.current ? oa : (null === Qi || void 0 === Qi || null === (De = Qi.current) || void 0 === De ? void 0 : De.currentTime) || 0, e, r) : null,
      i = e[n ? n.idx : 0] || e[0];
    return (0, m.jsxs)("span", {
      className: "dyn-estate-caption",
      style: (0, o.A)((0, o.A)({}, M), {}, {
        alignItems: "flex-start",
        textAlign: "left"
      }),
      children: [T.bold.length > 0 && (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: T.bold.map(e => B(e, {
          bold: !0
        }))
      }), (0, m.jsxs)("span", {
        "data-estate-line": "1",
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: "".concat(Tt.Rv, "em")
        },
        children: [(0, m.jsx)("span", {
          "data-estate-lineprobe": "1",
          "data-export-exclude": "1",
          style: {
            display: "inline-block",
            width: 0,
            height: 0
          }
        }), T.thin.map(e => B(e, {
          lineHeight: Tt.qc
        })), i && (0, m.jsx)("span", {
          style: {
            display: "inline-block",
            width: "".concat((0, Tt.Jh)(e.map(e => v(e.word)), Tt.kj, e.some(e => (0, zt.sp)(String(e.word || "")))).toFixed(3), "em"),
            textAlign: "left",
            verticalAlign: "".concat((0, Tt.p1)(Tt.kj).toFixed(4), "em"),
            marginLeft: "".concat(Tt.x1, "em")
          },
          children: (0, m.jsx)(Lt, {
            videoRef: Qi,
            timings: e,
            blockEnd: r,
            isCapturing: pa.current,
            currentTime: oa,
            children: S([i], {
              stableKey: "".concat(t, ":dynmain2"),
              mainScale: Tt.kj,
              style: {
                marginTop: 0
              }
            })
          })
        })]
      })]
    });
  }
  const I = e => (0, o.A)({
    width: 0,
    minWidth: "100%",
    boxSizing: "border-box",
    paddingLeft: "".concat(Tt.Px, "em"),
    paddingRight: "".concat(Tt.Px, "em"),
    whiteSpace: "nowrap"
  }, e);
  return (0, m.jsxs)("span", {
    className: "dyn-estate-caption",
    style: (0, o.A)((0, o.A)({}, M), {}, {
      display: "inline-grid",
      gridTemplateColumns: "max-content",
      justifyItems: "stretch"
    }),
    children: [(0, m.jsxs)("span", {
      style: I({
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: "".concat(Tt.FQ, "em")
      }),
      children: [(0, m.jsx)("span", {
        style: {
          display: "block"
        },
        children: T.l1Left.map(e => B(e, {
          lineHeight: Tt.qc
        }))
      }), (0, m.jsx)("span", {
        style: {
          display: "block",
          minWidth: 0
        },
        children: T.l1Right.length > 1 ? j(T.l1Right, {
          align: "right",
          inline: !0,
          lineHeight: Tt.qc
        }) : T.l1Right.map(e => B(e, {
          lineHeight: Tt.qc
        }))
      })]
    }), S(D.main), T.l3.length > 0 && (0, m.jsx)("span", {
      style: I({
        display: "flex",
        justifyContent: "flex-end",
        marginTop: "".concat(Tt.Xu, "em")
      }),
      children: T.l3.map(e => B(e, {
        bold: !0,
        lastLine: !0
      }))
    })]
  });
}
