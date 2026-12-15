/**
 * WhiteStair production renderer branch: dynSimple
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1166635-1173887
 * Condition: b.dynSimple
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.dynSimple) {
  var ce;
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
  const l = Dn.PU.includes(Number(null === s || void 0 === s ? void 0 : s.dynLayout)) ? Number(s.dynLayout) : (0, Dn.Cu)(0),
    u = (0, Dn.kj)(l, a, (0, Dn.Sv)(t, _d, a.length)).slots,
    c = b.simpleBoxColor || Dn.nB,
    d = b.simpleBoxTextColor || (0, Dn.Cx)(c),
    p = b.simpleTextColor || Dn.J$,
    D = (0, Dn.FX)(c),
    h = b.simpleBoldWeight || Dn.wX,
    F = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    g = F[0] || b.fontFamily || Dn.xi,
    x = e => F[e] || g,
    C = ka.width || 360,
    A = ka.height || 640,
    E = e => {
      const t = String(e),
        n = (b.textCase || "none").toLowerCase();
      return "uppercase" === n ? t.toUpperCase() : "lowercase" === n ? t.toLowerCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
    },
    v = Number.isFinite(Number(oa)) ? Number(oa) : Number(null === Qi || void 0 === Qi || null === (ce = Qi.current) || void 0 === ce ? void 0 : ce.currentTime) || 0,
    k = e => a.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
    B = e => Math.max(0, Number(null === e || void 0 === e ? void 0 : e.start) - n) || 0,
    S = function (e, a) {
      var l;
      let u = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if (!e) return null;
      const s = k(e),
        c = "".concat(t, ":").concat(s),
        F = _d[c] || null,
        f = F && "number" === typeof F.sizeMul && F.sizeMul > 0 ? F.sizeMul : 1,
        g = w(E(null !== (l = null === e || void 0 === e ? void 0 : e.word) && void 0 !== l ? l : e), c, F, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, F && F.transition),
        b = i && (op === c || lp.includes(c)),
        v = F && "number" === typeof F.scale ? F.scale : 1,
        B = F && "number" === typeof F.dx ? F.dx : 0,
        S = F && "number" === typeof F.dy ? F.dy : 0,
        j = Number(u.delay) || 0,
        M = Number.isFinite(Number(u.seek)) ? Number(u.seek) : j,
        T = "thin" === a,
        I = F && F.color || ("boxed" === a ? d : "highlight" === a ? D : p);
      return (0, m.jsxs)("span", {
        "data-solo-key": c,
        "data-bp-unit": "1",
        "data-bp-main": "boxed" === a || "highlight" === a ? "1" : void 0,
        onMouseDown: i ? e => Qy(e, c) : void 0,
        onTouchStart: i ? e => Qy(e, c) : void 0,
        style: (0, o.A)((0, o.A)({
          display: "inline-block",
          position: "relative",
          verticalAlign: "baseline"
        }, F && F.textCase ? {
          textTransform: "none" === F.textCase ? "none" : F.textCase
        } : null), {}, {
          transform: "translate(".concat(B / 100 * C, "px, ").concat(S / 100 * A, "px) scale(").concat(v, ") rotate(").concat(F && "number" === typeof F.rotation ? F.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: b ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        }),
        children: [g, !g && (0, m.jsx)("span", {
          className: "word-span".concat(u.anim ? " ".concat(u.anim) : ""),
          style: (0, o.A)({
            display: "inline-block",
            fontFamily: (0, It.oc)("'".concat(F && F.fontFamily || x(Number.isInteger(u.line) ? u.line : T ? 0 : 1), "', sans-serif"), e.word),
            fontWeight: T ? Dn.i2 : h,
            fontSize: "".concat((u.sizeEm || 1) * f, "em"),
            letterSpacing: T ? Dn.OA : Dn.vd,
            lineHeight: Dn.mM,
            color: I,
            WebkitTextFillColor: I,
            whiteSpace: "nowrap",
            animationDelay: "".concat(pa.current ? M : j, "s")
          }, y(M)),
          children: E(e.word)
        }), b && (0, m.jsx)("span", {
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
    j = function (e, t) {
      let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      return (e || []).map((e, i) => {
        const a = r ? (0, o.A)((0, o.A)({}, n), r(e, i)) : n;
        return 0 === i ? S(e, t, a) : [" ", S(e, t, a)];
      });
    },
    M = function (e, t, n) {
      let r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : n;
      return (0, m.jsxs)("span", {
        style: {
          display: "inline-block",
          position: "relative",
          fontSize: "".concat(t, "em"),
          padding: "".concat(Dn.Mw, "em ").concat(Dn.HK, "em"),
          lineHeight: Dn.mM,
          whiteSpace: "nowrap"
        },
        children: [(0, m.jsx)("span", {
          className: Dn.JI,
          "aria-hidden": "true",
          "data-bp-unit": "1",
          "data-bp-main": "1",
          style: (0, o.A)({
            position: "absolute",
            inset: 0,
            background: c,
            borderRadius: "".concat(Dn.v8, "em"),
            animationDelay: "".concat(pa.current ? r : n, "s")
          }, y(r))
        }), (0, m.jsx)("span", {
          style: {
            position: "relative",
            display: "inline-block"
          },
          children: e
        })]
      });
    },
    T = function (e, t) {
      let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      return (0, m.jsx)("span", {
        className: "simple-caption",
        style: (0, o.A)({
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          lineHeight: Dn.mM
        }, n),
        children: e
      }, t);
    };
  if (3 === l) {
    const e = u.line1 || [],
      o = u.line2 || [],
      r = u.box || [],
      i = (0, Dn.l4)(v, r, n),
      a = i >= 0 ? r[i] : null;
    return T((0, m.jsxs)(m.Fragment, {
      children: [e.length > 0 && (0, m.jsx)("span", {
        className: Dn.LF,
        style: {
          gridRow: 1,
          gridColumn: 2,
          justifySelf: "center",
          whiteSpace: "nowrap",
          marginBottom: "".concat(Dn.i4, "em"),
          transform: "translateX(".concat(-Dn.iA, "em)")
        },
        children: j(e, "thin", {
          sizeEm: Dn.iI
        }, e => ({
          delay: B(e)
        }))
      }), o.length > 0 && (0, m.jsx)("span", {
        className: Dn.Ym,
        style: {
          gridRow: 2,
          gridColumn: "1 / 3",
          justifySelf: "end",
          whiteSpace: "nowrap",
          marginBottom: "".concat(Dn.i4, "em")
        },
        children: j(o, "big", {
          sizeEm: Dn.Rt
        }, e => ({
          delay: B(e)
        }))
      }), r.length > 0 && (0, m.jsxs)("span", {
        style: {
          gridRow: 2,
          gridColumn: 3,
          justifySelf: "start",
          alignSelf: "end",
          display: "inline-grid",
          whiteSpace: "nowrap",
          paddingLeft: "".concat(Dn.nq, "em")
        },
        children: [r.map((e, t) => (0, m.jsx)("span", {
          "aria-hidden": "true",
          style: {
            gridArea: "1 / 1",
            visibility: "hidden",
            pointerEvents: "none",
            display: "inline-block",
            fontSize: "".concat(Dn.ES, "em"),
            padding: "".concat(Dn.Mw, "em ").concat(Dn.HK, "em"),
            lineHeight: Dn.mM,
            whiteSpace: "nowrap",
            fontFamily: (0, It.oc)("'".concat(x(2), "', sans-serif"), e.word),
            fontWeight: h,
            letterSpacing: Dn.vd
          },
          children: E(e.word)
        }, "sdsz_".concat(t))), a && (0, m.jsx)("span", {
          style: {
            gridArea: "1 / 1",
            justifySelf: "start",
            alignSelf: "end"
          },
          children: M(S(a, "boxed", {
            sizeEm: 1,
            line: 2,
            anim: Dn.Xz,
            delay: 0,
            seek: B(a)
          }), Dn.ES, 0, B(a))
        }, "sdbox_".concat(i))]
      })]
    }), "".concat(t, "_l3"), {
      display: "inline-grid",
      gridTemplateColumns: "auto auto auto",
      alignItems: "center"
    });
  }
  if (2 === l) {
    var de;
    const e = u.line1 || [],
      o = u.rest || [],
      r = (0, Dn.l4)(v, o, n),
      i = Number(null === (de = o[0]) || void 0 === de ? void 0 : de.start),
      a = (!Number.isFinite(i) || v + .001 >= i) && r >= 0 ? o[r] : null;
    return T((0, m.jsxs)(m.Fragment, {
      children: [e.length > 0 && (0, m.jsx)("span", {
        className: Dn.kd,
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginBottom: "".concat(Dn._o, "em")
        },
        children: j(e, "thin", {
          sizeEm: Dn.vu
        }, e => ({
          delay: B(e)
        }))
      }), a && (0, m.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: S(a, "highlight", {
          sizeEm: Dn.aR,
          anim: Dn.B_,
          delay: 0,
          seek: B(a)
        })
      }, "sdslot_".concat(r))]
    }), "".concat(t, "_l2"));
  }
  const I = u.line1 || [],
    z = u.rest || [],
    W = z.length ? B(z[0]) : 0;
  return T((0, m.jsxs)(m.Fragment, {
    children: [I.length > 0 && (0, m.jsx)("span", {
      className: Dn.Jz,
      style: {
        display: "block",
        whiteSpace: "nowrap",
        marginBottom: "".concat(Dn.fo, "em")
      },
      children: j(I, "thin", {
        sizeEm: Dn.uh
      }, e => ({
        delay: B(e)
      }))
    }), z.length > 0 && (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: M(j(z, "boxed", {
        sizeEm: 1
      }, e => {
        const t = Math.max(W, B(e));
        return {
          delay: t,
          anim: t < W + Dn.oL ? Dn.aX : Dn.pu
        };
      }), Dn.Yr, W)
    })]
  }), "".concat(t, "_l1"));
}
