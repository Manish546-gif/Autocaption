/**
 * WhiteStair production renderer branch: creator4
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1092377-1099194
 * Condition: b.creator4
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.creator4) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    r = n[0] || dn.jh,
    i = n[1] || dn.i9,
    a = (0, dn.lb)(b.creator4GradFrom, b.creator4GradTo, b.creator4Color || b.color || dn.JZ),
    l = a.from,
    c = a.to,
    p = b.creator4SubColor || dn.yH,
    D = (0, dn.EH)(l, c),
    h = (0, dn.i4)(l, c),
    x = (0, dn.JC)(l, c),
    C = (0, dn.ul)(l, c),
    A = (0, dn.wq)(p, D),
    E = Array.isArray(null === s || void 0 === s ? void 0 : s.lineWords) ? s.lineWords : null,
    v = String(e).split("\n"),
    k = E && E[0] ? E[0].map(e => String(e.word)) : (v[0] || "").split(/\s+/).filter(Boolean),
    B = E && E[1] ? E[1].map(e => String(e.word)) : (v[1] || "").split(/\s+/).filter(Boolean);
  if (!k.length && !B.length) return null;
  const S = e => (0 === e ? rs(b, 0, "none") || "none" : String(Array.isArray(b.lineCases) && b.lineCases[e] || "none")).toLowerCase(),
    j = function (e) {
      let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      const n = String(e),
        o = S(t);
      return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
    },
    M = null !== s && void 0 !== s && s.blockId ? F[s.blockId] : null,
    T = ((u || M && "default" !== M) && d && "default" !== d.id && d.cssClass ? d : null) || (0, Te.A5)(dn.BL) || null,
    I = T && T.cssClass ? T.cssClass : null,
    z = Number(null === s || void 0 === s ? void 0 : s.start) || 0,
    W = T && T.delayBase || .06,
    L = (e, t) => {
      const n = E && E[e] && E[e][t],
        o = n ? Number(n.start) : NaN;
      return Number.isFinite(o) ? o : null;
    },
    P = (e, t) => 0 === e ? t : k.length + t,
    N = (e, t) => {
      const n = L(e, t);
      return null === n ? P(e, t) * W : Math.max(0, n - z);
    },
    R = (e, t) => {
      if (!g) return null;
      const n = L(e, t),
        o = null === n ? z + P(e, t) * W : n;
      return {
        "--cap-delay": "".concat(o - oa, "s")
      };
    };
  let O = 0;
  const _ = !(!T || "char" !== T.type),
    H = T && T.delayBase || .04,
    G = function (e, t) {
      let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : I;
      return n ? (0, m.jsx)("span", {
        className: n,
        style: {
          display: "inline-block"
        },
        children: e
      }, t) : e;
    },
    U = function (e, t) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : I) && !(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : _) ? (0, o.A)({
        animationDelay: "".concat(N(e, t), "s")
      }, R(e, t)) : null;
    },
    Z = e => {
      if (e && void 0 !== e.transition) {
        if (!e.transition || "none" === e.transition || "default" === e.transition) return {
          cls: null,
          isChar: !1
        };
        const t = (0, Te.A5)(e.transition);
        return {
          cls: t && t.cssClass || null,
          isChar: !(!t || "char" !== t.type)
        };
      }
      return {
        cls: I,
        isChar: _
      };
    },
    q = function (e, t, n) {
      if (!(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : _)) return n;
      const r = N(e, t),
        i = L(e, t);
      return (0, Te.p$)(String(n)).map((n, a) => {
        const l = O++,
          u = null === i ? z + l * H : i + a * H;
        return (0, m.jsx)("span", {
          className: "char-span",
          style: (0, o.A)({
            animationDelay: "".concat(r + a * H, "s")
          }, g ? {
            "--cap-delay": "".concat(u - oa, "s")
          } : null),
          children: n
        }, "c4ch_".concat(e, "_").concat(t, "_").concat(a));
      });
    },
    Y = (0, dn.yY)(S(0)),
    K = Y ? {
      textTransform: "capitalize"
    } : null,
    Q = (0, dn.yY)(S(1)) ? {
      textTransform: "capitalize"
    } : null,
    X = !f && !Ji && !pa.current,
    V = ka.width || 360,
    $ = ka.height || 640,
    J = (e, n) => _d["".concat(t, ":").concat(P(e, n))] || null,
    ee = (e, t) => e ? (0, o.A)((0, o.A)((0, o.A)((0, o.A)({}, "number" === typeof e.sizeMul && e.sizeMul > 0 && 1 !== e.sizeMul ? {
      fontSize: "".concat(e.sizeMul, "em")
    } : null), e.fontFamily ? {
      fontFamily: "'".concat(e.fontFamily, "', sans-serif")
    } : null), e.textCase ? {
      textTransform: "none" === e.textCase ? "none" : e.textCase
    } : null), e.color ? (0, o.A)((0, o.A)({}, t ? {
      backgroundImage: "none",
      WebkitBackgroundClip: "border-box",
      backgroundClip: "border-box"
    } : null), {}, {
      color: e.color,
      WebkitTextFillColor: e.color
    }) : null) : null,
    te = (e, n, o) => {
      var r;
      const i = "".concat(t, ":").concat(P(e, n)),
        a = _d[i] || null;
      if (!a || !a.themeId) return null;
      const l = E && E[e] && E[e][n],
        u = Number.isFinite(Number(null === l || void 0 === l ? void 0 : l.start)) ? Number(l.start) : (null === s || void 0 === s ? void 0 : s.start) || 0,
        c = Number.isFinite(Number(null === l || void 0 === l ? void 0 : l.end)) ? Number(l.end) : null !== (r = null === s || void 0 === s ? void 0 : s.end) && void 0 !== r ? r : (null === s || void 0 === s ? void 0 : s.start) || 0;
      return w(o, i, a, u, c, a.transition);
    },
    ne = (e, n, o, r) => {
      const i = "".concat(t, ":").concat(P(n, o)),
        a = _d[i] || null,
        l = X && op === i,
        u = a && "number" === typeof a.scale ? a.scale : 1,
        s = a && "number" === typeof a.dx ? a.dx : 0,
        c = a && "number" === typeof a.dy ? a.dy : 0;
      return (0, m.jsxs)("span", {
        "data-solo-key": i,
        "data-bp-unit": "1",
        "data-bp-main": 0 === n ? "1" : void 0,
        onMouseDown: X ? e => Qy(e, i) : void 0,
        onTouchStart: X ? e => Qy(e, i) : void 0,
        style: {
          display: "inline-block",
          position: "relative",
          verticalAlign: "baseline",
          transform: "translate(".concat(s / 100 * V, "px, ").concat(c / 100 * $, "px) scale(").concat(u, ") rotate(").concat(a && "number" === typeof a.rotation ? a.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: X ? "move" : "default",
          touchAction: "none",
          outline: l ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: X ? "auto" : "none"
        },
        children: [e, l && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, i),
          onTouchStart: e => Vy(e, i),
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
      }, r);
    },
    oe = (e, t) => (0, m.jsx)("span", {
      className: "word-span",
      style: (0, o.A)((0, o.A)((0, o.A)((0, o.A)((0, o.A)({
        display: "inline-block",
        backgroundImage: h,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent"
      }, pa.current ? {
        filter: C
      } : {
        textShadow: x
      }), (0, dn.kB)(dn.kX)), I ? null : y(0)), U(0, t, Z(J(0, t)).cls, Z(J(0, t)).isChar)), ee(J(0, t), !0)),
      children: q(0, t, j(e), Z(J(0, t)).isChar)
    }, "c4a_".concat(t));
  return (0, m.jsxs)("span", {
    className: "creator4-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      lineHeight: dn.Ik
    },
    children: [k.length > 0 && (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({
        display: "block",
        fontFamily: (0, It.oc)("'".concat(r, "', sans-serif"), k.join(" ")),
        fontWeight: b.fontWeight || dn.WI,
        fontSize: "".concat((0, dn.a_)(k.map(e => j(e)), Y), "em")
      }, K), {}, {
        letterSpacing: dn.TN,
        lineHeight: dn.Ik,
        whiteSpace: "nowrap",
        marginBottom: "".concat((0, dn.sP)(k.map(e => j(e)).map(e => Y ? e.replace(/\b\w/g, e => e.toUpperCase()) : e).join(" ")), "em"),
        position: "relative",
        zIndex: 2
      }),
      children: k.map((e, t) => {
        const n = te(0, t, j(e)) || G(oe(e, t), "c4a1_".concat(t), Z(J(0, t)).cls),
          o = ne(n, 0, t, "c4w1_".concat(t));
        return 0 === t ? o : [" ", o];
      })
    }), B.length > 0 && (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({
        display: "block",
        fontFamily: (0, It.oc)("'".concat(i, "', cursive"), B.join(" ")),
        fontWeight: dn.Ly,
        fontSize: "".concat(dn.l2, "em"),
        lineHeight: dn.Ik,
        color: p,
        WebkitTextFillColor: p,
        whiteSpace: "nowrap",
        marginTop: "".concat(dn.fZ, "em"),
        position: "relative",
        zIndex: 1
      }, pa.current ? {
        filter: A
      } : {
        textShadow: (0, dn.Y3)(p, D)
      }), Q),
      children: B.map((e, t) => {
        const n = J(1, t),
          r = Z(n),
          i = te(1, t, j(e, 1)) || G((0, m.jsx)("span", {
            className: "word-span",
            style: (0, o.A)((0, o.A)((0, o.A)({
              display: "inline-block"
            }, r.cls ? null : y(0)), U(1, t, r.cls, r.isChar)), ee(n, !1)),
            children: q(1, t, j(e, 1), r.isChar)
          }, "c4b_".concat(t)), "c4a2_".concat(t), r.cls),
          a = ne(i, 1, t, "c4w2_".concat(t));
        return 0 === t ? a : [" ", a];
      })
    })]
  }, "".concat(t, "_").concat(I || "c4"));
}
