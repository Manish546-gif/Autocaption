/**
 * WhiteStair production renderer branch: dynClassic
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1173887-1180524
 * Condition: b.dynClassic
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.dynClassic) {
  var pe;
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
  const l = Pt.NZ.includes(Number(null === s || void 0 === s ? void 0 : s.dynLayout)) ? Number(s.dynLayout) : (0, Pt.kf)(0),
    u = sc(t, _d, a.length),
    c = (0, Pt.JR)(l, a),
    d = tc(u, c) ? u : null,
    p = (0, Pt.of)(l, a, d, e => e.word),
    D = p.slots,
    h = b.color || Pt.bG,
    F = (Array.isArray(b.lineFonts) ? b.lineFonts : [])[0] || Pt.Vg,
    g = ka.width || 360,
    x = ka.height || 640,
    y = e => {
      const t = String(e),
        n = (b.textCase || "none").toLowerCase();
      return "uppercase" === n ? t.toUpperCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
    },
    C = Number.isFinite(Number(oa)) ? Number(oa) : Number(null === Qi || void 0 === Qi || null === (pe = Qi.current) || void 0 === pe ? void 0 : pe.currentTime) || 0,
    A = e => a.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
    E = function (e) {
      var a;
      let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (!e) return null;
      const u = A(e),
        s = "".concat(t, ":").concat(u),
        c = _d[s] || null,
        d = c && "number" === typeof c.sizeMul && c.sizeMul > 0 ? c.sizeMul : 1,
        p = w(y(null !== (a = null === e || void 0 === e ? void 0 : e.word) && void 0 !== a ? a : e), s, c, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, c && c.transition),
        D = i && (op === s || lp.includes(s)),
        f = c && "number" === typeof c.scale ? c.scale : 1,
        b = c && "number" === typeof c.dx ? c.dx : 0,
        E = c && "number" === typeof c.dy ? c.dy : 0,
        v = c && c.color || h,
        k = c && c.fontFamily || F,
        B = l.sizeEm || Pt.vz,
        S = (0, Pt.N)(C, e, n);
      return (0, m.jsxs)("span", {
        "data-solo-key": s,
        "data-bp-unit": "1",
        "data-bp-main": B >= Pt.Ct ? "1" : void 0,
        onMouseDown: i ? e => Qy(e, s) : void 0,
        onTouchStart: i ? e => Qy(e, s) : void 0,
        style: (0, o.A)((0, o.A)((0, o.A)({}, c && c.textCase ? {
          textTransform: "none" === c.textCase ? "none" : c.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          verticalAlign: "baseline",
          fontFamily: (0, It.oc)("'".concat(k, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
          fontWeight: Pt.Km,
          fontSize: "".concat(B * d, "em"),
          letterSpacing: Pt.N4,
          lineHeight: Pt.gb,
          color: v,
          WebkitTextFillColor: v,
          whiteSpace: "nowrap",
          opacity: S ? 1 : 0,
          transform: "translate(".concat(b / 100 * g, "px, ").concat(E / 100 * x, "px) scale(").concat(f, ") rotate(").concat(c && "number" === typeof c.rotation ? c.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: D ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        }, pa.current ? {
          filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
        } : {
          textShadow: "0 3px 10px rgba(0,0,0,0.55)"
        }), l.style || null),
        children: [p || y(null === e || void 0 === e ? void 0 : e.word), D && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, s),
          onTouchStart: e => Vy(e, s),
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
      }, s);
    },
    v = function (e) {
      let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return e && e.length ? (0, m.jsx)(Wt, {
        videoRef: Qi,
        words: e.map(e => y(e.word)),
        timings: e,
        blockEnd: r,
        isCapturing: pa.current,
        currentTime: oa,
        fontFamily: F,
        fontWeight: Pt.Km,
        fontSizeEm: t.sizeEm || Pt.wG,
        letterSpacing: Pt.N4,
        color: h,
        align: t.align || "center",
        inline: !!t.inline,
        lineHeight: t.lineHeight || Pt.gb
      }) : null;
    },
    k = e => {
      if (!e || !e.length) return null;
      let t = 0;
      for (let o = 0; o < e.length && (0, Pt.N)(C, e[o], n); o += 1) t = o;
      return e[t];
    },
    B = {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      lineHeight: Pt.gb
    },
    S = e => (0, o.A)({
      width: 0,
      minWidth: "100%",
      boxSizing: "border-box",
      whiteSpace: "nowrap"
    }, e);
  return 2 === l ? (0, m.jsx)("span", {
    className: "dyn-classic-caption",
    style: B,
    children: E(k(D.carousel), {
      sizeEm: Pt.vz
    })
  }) : 3 === l ? (0, m.jsxs)("span", {
    className: "dyn-classic-caption",
    style: B,
    children: [(0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        transform: "translateY(".concat((0, Pt.GR)(Pt.vz).toFixed(3), "em)")
      },
      children: D.pair.map((e, t) => E(e, {
        sizeEm: Pt.vz,
        style: t > 0 ? {
          marginLeft: "".concat(Pt.Q8, "em")
        } : null
      }))
    }), (0, m.jsx)("span", {
      style: {
        display: "block",
        marginTop: "".concat((Pt.JL + Pt.QQ).toFixed(3), "em")
      },
      children: D.stack.map((e, t) => (0, m.jsx)("span", {
        style: (0, o.A)({
          display: "block",
          whiteSpace: "nowrap"
        }, t > 0 ? {
          marginTop: "".concat(Pt.w1, "em")
        } : null),
        children: E(e, {
          sizeEm: Pt.vz
        })
      }, "cl3_".concat(t)))
    })]
  }) : 4 === l ? (0, m.jsxs)("span", {
    className: "dyn-classic-caption",
    style: (0, o.A)((0, o.A)({}, B), {}, {
      display: "inline-grid",
      gridTemplateColumns: "max-content",
      justifyItems: "stretch"
    }),
    children: [(0, m.jsx)("span", {
      style: {
        display: "block",
        textAlign: "center",
        whiteSpace: "nowrap"
      },
      children: D.l1.map(e => E(e, {
        sizeEm: Pt.vz
      }))
    }), (0, m.jsx)("span", {
      style: {
        display: "block",
        textAlign: "center",
        whiteSpace: "nowrap",
        marginTop: "".concat(Pt.w1, "em")
      },
      children: D.l2.map(e => E(e, {
        sizeEm: Pt.Ct
      }))
    }), (0, m.jsxs)("span", {
      style: S({
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        marginTop: "".concat(Pt.QE, "em")
      }),
      children: [(0, m.jsx)("span", {
        style: {
          whiteSpace: "nowrap"
        },
        children: D.l3Left.map(e => E(e, {
          sizeEm: Pt.wG
        }))
      }), (0, m.jsx)("span", {
        style: {
          whiteSpace: "nowrap"
        },
        children: D.l3Right.length > 1 ? v(D.l3Right, {
          align: "right",
          inline: !0,
          sizeEm: Pt.wG
        }) : D.l3Right.map(e => E(e, {
          sizeEm: Pt.wG
        }))
      })]
    })]
  }) : (0, m.jsxs)("span", {
    className: "dyn-classic-caption",
    style: B,
    children: [(0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        transform: "translateY(".concat((0, Pt.GR)(Pt.HJ).toFixed(3), "em)")
      },
      children: p.main.map((e, t) => E(e, {
        sizeEm: Pt.HJ,
        style: t > 0 ? {
          marginLeft: "0.25em"
        } : void 0
      }))
    }), (0, m.jsxs)("span", {
      style: {
        display: "inline-grid",
        gridTemplateColumns: "max-content",
        justifyItems: "stretch",
        marginTop: "".concat(Pt.JL, "em")
      },
      children: [(0, m.jsx)("span", {
        style: {
          display: "block",
          textAlign: "center",
          whiteSpace: "nowrap"
        },
        children: D.line1.map(e => E(e, {
          sizeEm: Pt.wG
        }))
      }), (0, m.jsx)("span", {
        style: {
          display: "block",
          textAlign: "center",
          whiteSpace: "nowrap",
          marginTop: "".concat(Pt.w1, "em")
        },
        children: D.line2.map(e => E(e, {
          sizeEm: Pt.vz
        }))
      }), (0, m.jsxs)("span", {
        style: S({
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginTop: "".concat(Pt.NG, "em")
        }),
        children: [(0, m.jsx)("span", {
          style: {
            whiteSpace: "nowrap"
          },
          children: D.line3Left.map(e => E(e, {
            sizeEm: Pt.wG
          }))
        }), (0, m.jsx)("span", {
          style: {
            whiteSpace: "nowrap"
          },
          children: D.line3Right.length > 1 ? v(D.line3Right, {
            align: "right",
            inline: !0,
            sizeEm: Pt.wG
          }) : D.line3Right.map(e => E(e, {
            sizeEm: Pt.wG
          }))
        })]
      })]
    })]
  });
}
