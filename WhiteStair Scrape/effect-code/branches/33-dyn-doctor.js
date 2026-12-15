/**
 * WhiteStair production renderer branch: dynDoctor
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1147124-1153992
 * Condition: b.dynDoctor
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.dynDoctor) {
  var ie;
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
  const l = Nt.O.includes(Number(null === s || void 0 === s ? void 0 : s.dynLayout)) ? Number(s.dynLayout) : (0, Nt.hg)(0),
    u = sc(t, _d, a.length),
    c = (0, Nt.WF)(l, a, "main"),
    d = tc(u, c) ? u : null,
    p = (0, Nt.o_)(t, _d, a.length),
    D = (0, Nt.vm)(l, a, d, p, e => e.word).slots,
    h = b.doctorInk || b.color || Nt.iB,
    F = b.doctorBox || Nt.go,
    g = (Array.isArray(b.lineFonts) ? b.lineFonts : [])[0] || Nt.EY,
    x = ka.width || 360,
    C = ka.height || 640,
    A = e => {
      const t = String(e),
        n = (b.textCase || "uppercase").toLowerCase();
      return "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : "none" === n ? t : t.toUpperCase();
    },
    E = Number.isFinite(Number(oa)) ? Number(oa) : Number(null === Qi || void 0 === Qi || null === (ie = Qi.current) || void 0 === ie ? void 0 : ie.currentTime) || 0,
    v = e => a.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
    k = function (e) {
      var a, l;
      let u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (!e) return null;
      const s = v(e),
        c = "".concat(t, ":").concat(s),
        d = _d[c] || null,
        p = d && "number" === typeof d.sizeMul && d.sizeMul > 0 ? d.sizeMul : 1,
        D = w(A(null !== (a = null === e || void 0 === e ? void 0 : e.word) && void 0 !== a ? a : e), c, d, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, d && d.transition),
        f = i && (op === c || lp.includes(c)),
        E = u.role || "normal",
        k = !!u.reversed,
        B = d && "number" === typeof d.scale ? d.scale : 1,
        S = d && "number" === typeof d.dx ? d.dx : 0,
        j = d && "number" === typeof d.dy ? d.dy : 0,
        M = d && d.fontFamily || g,
        T = d && d.color || (k ? F : h),
        I = k ? h : F,
        z = u.sizeEm || Nt.f8,
        W = Math.max(0, Number(null !== (l = null === e || void 0 === e ? void 0 : e.start) && void 0 !== l ? l : n) - n),
        L = Number.isFinite(Number(u.delay)) ? Number(u.delay) : W,
        P = Number.isFinite(Number(u.seek)) ? Number(u.seek) : W;
      let N = u.anim || "anim-slide-up";
      if (d && void 0 !== d.transition) {
        const e = "none" !== d.transition && "default" !== d.transition && d.transition ? (0, Te.A5)(d.transition) : null;
        N = e && e.cssClass ? e.cssClass : "";
      }
      const R = (0, m.jsx)("span", {
          style: {
            display: "inline-block",
            transform: "scaleY(".concat(Nt.Zj, ")"),
            transformOrigin: "center center",
            color: T,
            WebkitTextFillColor: T
          },
          children: A(null === e || void 0 === e ? void 0 : e.word)
        }),
        O = (0, m.jsx)("span", {
          className: N ? "word-span" : void 0,
          style: (0, o.A)((0, o.A)({
            display: "inline-block",
            fontFamily: (0, It.oc)("'".concat(M, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
            fontWeight: b.fontWeight || 400,
            fontSize: "".concat(z * p, "em"),
            letterSpacing: Nt.oG,
            lineHeight: Nt.zr,
            whiteSpace: "nowrap",
            animationDelay: "".concat(pa.current ? P : L, "s")
          }, "main" === E ? (0, o.A)({}, pa.current ? {
            filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
          } : {
            textShadow: "0 3px 10px rgba(0,0,0,0.55)"
          }) : {
            background: I,
            borderRadius: u.radius || Nt.jR,
            padding: "".concat(Nt.vS, "em ").concat(Nt.Qw, "em")
          }), y(P)),
          children: R
        });
      return (0, m.jsxs)("span", {
        "data-solo-key": c,
        "data-bp-unit": "1",
        "data-bp-main": "main" === E ? "1" : void 0,
        onMouseDown: i ? e => Qy(e, c) : void 0,
        onTouchStart: i ? e => Qy(e, c) : void 0,
        style: (0, o.A)({
          display: "inline-block",
          position: "relative",
          verticalAlign: "baseline",
          transform: "translate(".concat(S / 100 * x, "px, ").concat(j / 100 * C, "px) scale(").concat(B, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: f ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        }, u.style || null),
        children: [D || (N ? (0, m.jsx)("span", {
          className: N,
          style: {
            display: "inline-flex"
          },
          children: O
        }) : O), f && (0, m.jsx)("span", {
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
    B = function (e) {
      let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const n = (e || []).length;
      return (e || []).map((e, r) => k(e, (0, o.A)((0, o.A)({}, t), {}, {
        radius: (0, Nt.BN)(r, n),
        style: (0, o.A)((0, o.A)({}, t.style || null), r > 0 ? {
          marginLeft: "".concat(Nt.LS - Nt.hW, "em")
        } : null)
      })));
    },
    S = {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      lineHeight: Nt.zr
    };
  if (2 === l) {
    var ae, le;
    const e = "second" === (0, Nt.J2)(E, D, n),
      t = e ? D.second : D.first,
      o = e ? Math.max(0, Number(null !== (ae = null === (le = D.second[0]) || void 0 === le ? void 0 : le.start) && void 0 !== ae ? ae : n) - n) : 0,
      r = e => {
        var t;
        return Math.max(0, Number(null !== (t = null === e || void 0 === e ? void 0 : e.start) && void 0 !== t ? t : n) - n - o);
      };
    return (0, m.jsx)("span", {
      className: "dyn-doctor-caption",
      style: S,
      children: (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: (t || []).map((e, t, n) => k(e, {
          reversed: !0,
          sizeEm: Nt.f8,
          delay: r(e),
          radius: (0, Nt.BN)(t, n.length),
          style: t > 0 ? {
            marginLeft: "".concat(Nt.LS - Nt.hW, "em")
          } : void 0
        }))
      }, e ? "second" : "first")
    });
  }
  if (4 === l) return (0, m.jsxs)("span", {
    className: "dyn-doctor-caption",
    style: S,
    children: [(0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: B(D.l1, {
        sizeEm: Nt.f8
      })
    }), (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        marginTop: "".concat(Nt.ZC, "em")
      },
      children: B(D.l2, {
        sizeEm: Nt.f8
      })
    })]
  });
  if (3 === l) {
    let e = 0;
    for (let o = 0; o < (D.rotate || []).length && (0, Nt.IX)(E, D.rotate[o], n); o += 1) e = o;
    const t = (D.rotate || [])[e];
    return (0, m.jsxs)("span", {
      className: "dyn-doctor-caption",
      style: S,
      children: [(0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: B(D.line1, {
          sizeEm: Nt.f8
        })
      }), (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: "".concat(Nt.ZC, "em")
        },
        children: D.main.map((e, t) => k(e, {
          role: "main",
          sizeEm: Nt.tm,
          style: t > 0 ? {
            marginLeft: "0.25em"
          } : void 0
        }))
      }), (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: "".concat(Nt.wL, "em")
        },
        children: t ? k(t, {
          reversed: !0,
          sizeEm: Nt.f8,
          delay: 0
        }) : null
      })]
    });
  }
  return (0, m.jsxs)("span", {
    className: "dyn-doctor-caption",
    style: S,
    children: [(0, m.jsxs)("span", {
      style: {
        display: "block",
        position: "relative",
        whiteSpace: "nowrap",
        transform: "translateY(".concat(Nt.ky, "em)")
      },
      children: [D.main.map((e, t) => k(e, {
        role: "main",
        sizeEm: Nt.b1,
        anim: "anim-slide-up",
        style: t > 0 ? {
          marginLeft: "0.25em"
        } : void 0
      })), D.inside.length > 0 && (0, m.jsx)("span", {
        style: {
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: "translateY(".concat((0, Nt.Hk)(Nt.b1).toFixed(4), "em)"),
          pointerEvents: "none"
        },
        children: D.inside.map(e => k(e, {
          role: "inside",
          sizeEm: Nt._r,
          anim: "anim-slide-right",
          style: {
            pointerEvents: i ? "auto" : "none"
          }
        }))
      })]
    }), (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        marginTop: "".concat(Nt._S, "em")
      },
      children: B(D.normal, {
        sizeEm: Nt.f8
      })
    })]
  });
}
