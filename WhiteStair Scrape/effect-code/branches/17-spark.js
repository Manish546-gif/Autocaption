/**
 * WhiteStair production renderer branch: spark
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1049069-1053439
 * Condition: b.spark
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.spark) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = b.sparkColor || gn.AD,
    a = b.sparkSubColor || gn.fx,
    l = (0, gn.nX)(i),
    u = (0, gn._7)(),
    c = Array.isArray(b.lineFonts) ? b.lineFonts : ["Inter", "Playfair Display", "Inter"],
    p = !f && !Ji && !pa.current,
    D = ka.width || 360,
    h = ka.height || 640,
    F = (e, t) => {
      const n = String(e),
        o = rs(b, t, "lowercase");
      return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
    },
    x = String(e).split("\n"),
    y = d && d.id && "default" !== d.id && d.cssClass ? d : null,
    C = y ? y.cssClass : null,
    A = e => 0 === e ? "anim-slide-down-fade" : 1 === e ? "anim-slide-left" : "anim-slide-up";
  let k = 0;
  const B = (e, d, f) => {
      var x, b, B;
      const S = "".concat(t, ":").concat(k);
      k += 1;
      const j = _d[S] || null,
        M = r && r[d] && r[d][f] || null,
        T = M ? Math.max(0, M.start - n) : 0,
        I = p && op === S,
        z = w(e, S, j, null !== (x = M && M.start) && void 0 !== x ? x : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (b = M && M.end) && void 0 !== b ? b : null !== (B = null === s || void 0 === s ? void 0 : s.end) && void 0 !== B ? B : (null === s || void 0 === s ? void 0 : s.start) || 0, j && j.transition),
        W = 1 === d;
      let L,
        P = null;
      if (j && void 0 !== j.transition) {
        if ("none" !== j.transition && "default" !== j.transition && j.transition) {
          const e = (0, Te.A5)(j.transition);
          L = e && e.cssClass ? e.cssClass : "", P = L ? e : null;
        } else L = "";
      } else L = C || A(d), P = C ? y : null;
      const N = !!L,
        R = !(!P || "char" !== P.type),
        O = P && P.delayBase || .04,
        _ = j && "number" === typeof j.scale ? j.scale : 1,
        H = j && "number" === typeof j.rotation ? j.rotation : 0,
        G = j && "number" === typeof j.dx ? j.dx : 0,
        U = j && "number" === typeof j.dy ? j.dy : 0,
        Z = j && "number" === typeof j.sizeMul ? j.sizeMul : 1,
        q = j && j.fontFamily || void 0,
        Y = j && j.color,
        K = M && Number.isFinite(Number(M.start)) ? Number(M.start) : n,
        Q = g ? {
          "--cap-delay": "".concat(K - oa, "s")
        } : null,
        X = c[d] || (W ? "Playfair Display" : "Inter"),
        V = (0, It.oc)("'".concat(q || X, "', ").concat(W ? "'Georgia', serif" : "'Helvetica Neue', sans-serif"), e);
      let $,
        J = null;
      if (W) {
        const t = (0, o.A)({
          display: "inline-block",
          fontFamily: V,
          fontWeight: 900,
          fontSize: "".concat(1.55 * Z, "em"),
          lineHeight: .92,
          letterSpacing: "-0.02em",
          backgroundImage: (0, gn.QO)(Y || i),
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: Y ? (0, gn.nX)(Y) : l,
          padding: "0 0.1em",
          paddingBottom: "0.22em",
          marginBottom: "-0.22em"
        }, (0, zt.Xr)(e));
        $ = (0, m.jsx)("span", {
          style: t,
          children: R ? E(F(e, d), T, O, K, v(t)) : F(e, d)
        });
      } else {
        const e = Y || a;
        J = {
          fontFamily: V,
          fontWeight: 600,
          fontSize: "".concat(1 * Z, "em"),
          lineHeight: 1,
          letterSpacing: "-0.03em",
          color: e,
          WebkitTextFillColor: e,
          backgroundImage: "none",
          filter: u
        };
      }
      const ee = (0, m.jsx)("span", {
          className: N && !R ? "word-span" : void 0,
          style: Xs((0, o.A)((0, o.A)({
            display: "inline-block",
            animationDelay: "".concat(T, "s")
          }, W ? null : J), Q)),
          children: W ? $ : R ? E(F(e, d), T, O, K, v(J)) : F(e, d)
        }),
        te = N ? (0, m.jsx)("span", {
          className: L,
          style: {
            display: "inline-flex"
          },
          children: ee
        }) : ee;
      return (0, m.jsxs)("span", {
        "data-solo-key": S,
        "data-bp-main": W ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: p ? e => Xy(e, S) : void 0,
        style: (0, o.A)((0, o.A)({}, j && j.textCase ? {
          textTransform: "none" === j.textCase ? "none" : j.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          marginRight: "0.22em",
          transform: "translate(".concat(G / 100 * D, "px, ").concat(U / 100 * h, "px) scale(").concat(_, ") rotate(").concat(H, "deg)"),
          transformOrigin: "center center",
          cursor: p ? "move" : "default",
          outline: I ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          zIndex: j ? 2 : 1,
          pointerEvents: p ? "auto" : "none"
        }),
        children: [z, !z && (0, m.jsx)(m.Fragment, {
          children: te
        }), I && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, S),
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
            zIndex: 30
          },
          title: "Resize word"
        })]
      }, S);
    },
    S = e => {
      const t = x[e];
      if (!t) return null;
      const n = String(t).split(/\s+/).filter(Boolean),
        r = 1 === e,
        i = 0 === e ? {
          marginBottom: "-0.22em"
        } : 2 === e ? {
          marginTop: "-0.18em"
        } : {
          margin: "-0.20em 0"
        };
      return (0, m.jsx)("span", {
        style: (0, o.A)({
          display: "flex",
          flexWrap: "nowrap",
          whiteSpace: "nowrap",
          justifyContent: "center",
          position: "relative",
          zIndex: r ? 3 : 1
        }, i),
        children: n.map((t, n) => B(t, e, n))
      }, "sl_".concat(e));
    };
  return (0, m.jsxs)("span", {
    className: "spark-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: .72,
      textAlign: "center"
    },
    children: [S(0), S(1), S(2)]
  });
}
