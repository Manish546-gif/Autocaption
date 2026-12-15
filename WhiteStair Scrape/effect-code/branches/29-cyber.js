/**
 * WhiteStair production renderer branch: cyber
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1115657-1121012
 * Condition: b.cyber
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.cyber) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = !f && !Ji && !pa.current,
    a = String(e).split("\n"),
    l = b.cyberL1Color || un._p,
    u = b.cyberL2Color || un.VH,
    c = b.cyberL1Font || un.Gb,
    p = b.cyberL2Font || un.LJ,
    D = (0, un.uQ)(l),
    h = (0, un.ZI)(l),
    F = (0, un.FM)(u),
    g = (e, t) => {
      const n = String(e),
        o = rs(b, t, "uppercase");
      return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
    },
    x = d && "default" !== d.id && d.cssClass ? d : null,
    C = x ? x.cssClass : "",
    A = !(!x || "char" !== x.type),
    k = x && x.delayBase || .04,
    B = (e, t) => {
      const n = _d[e];
      if (n && void 0 !== n.transition) {
        if ("none" === n.transition || "default" === n.transition || !n.transition) return {
          cls: "",
          anim: !1
        };
        const e = (0, Te.A5)(n.transition),
          t = e && e.cssClass;
        return {
          cls: t ? e.cssClass : "",
          anim: !!t,
          char: !!t && "char" === e.type,
          step: e && e.delayBase || .04
        };
      }
      const o = _d[t];
      if (o && void 0 !== o.transition) {
        if ("none" === o.transition || "default" === o.transition || !o.transition) return {
          cls: "",
          anim: !1
        };
        const e = (0, Te.A5)(o.transition),
          t = e && e.cssClass;
        return {
          cls: t ? e.cssClass : "",
          anim: !!t,
          char: !!t && "char" === e.type,
          step: e && e.delayBase || .04
        };
      }
      return {
        cls: C,
        anim: !!C,
        char: A,
        step: k
      };
    },
    S = String(a[0] || "").split(/\s+/).filter(Boolean).some((e, n) => {
      const o = "".concat(t, ":").concat(n),
        r = _d[o] || null;
      return B(o, "".concat(t, ":line0")).anim || !(!r || !(r.dx || r.dy || "number" === typeof r.scale && 1 !== r.scale));
    }),
    j = (e, l) => {
      const d = String(e).split(/\s+/).filter(Boolean),
        f = r && r[l] || [],
        x = 0 === l;
      return d.map((e, r) => {
        var C, b, A;
        let k = r;
        for (let t = 0; t < l; t += 1) k += String(a[t]).split(/\s+/).filter(Boolean).length;
        const j = "".concat(t, ":").concat(k),
          M = "".concat(t, ":line").concat(l),
          T = _d[j] || null,
          I = f[r],
          z = I ? Math.max(0, I.start - n) : 0,
          W = i && op === j,
          L = w(e, j, T, null !== (C = I && I.start) && void 0 !== C ? C : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (b = I && I.end) && void 0 !== b ? b : null !== (A = null === s || void 0 === s ? void 0 : s.end) && void 0 !== A ? A : (null === s || void 0 === s ? void 0 : s.start) || 0, T && T.transition),
          P = B(j, M),
          N = P.cls,
          R = P.anim,
          O = P.char,
          _ = P.step,
          H = T && "number" === typeof T.scale ? T.scale : 1,
          G = T && "number" === typeof T.dx ? T.dx : 0,
          U = T && "number" === typeof T.dy ? T.dy : 0,
          Z = ka.width || 360,
          q = ka.height || 640,
          Y = T && T.fontFamily || void 0;
        if (x && !S) return (0, m.jsxs)("span", {
          "data-solo-key": j,
          "data-bp-main": x ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: i ? e => Xy(e, j) : void 0,
          onTouchStart: i ? e => Qy(e, j) : void 0,
          style: (0, o.A)((0, o.A)({}, T && T.textCase ? {
            textTransform: "none" === T.textCase ? "none" : T.textCase
          } : null), {}, {
            display: "inline",
            fontFamily: (0, It.oc)(Y, e, c),
            cursor: i ? "move" : "default",
            touchAction: "none",
            textDecoration: W ? "underline dashed rgba(124,58,237,0.95)" : "none",
            textUnderlineOffset: "4px",
            pointerEvents: i ? "auto" : "none"
          }),
          children: [L, !L && (0, m.jsxs)(m.Fragment, {
            children: [g(e, l), r < d.length - 1 ? " " : ""]
          })]
        }, j);
        const K = x ? {
            backgroundImage: D,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent"
          } : {
            color: u,
            WebkitTextFillColor: u,
            fontSize: "0.6em",
            fontWeight: 500,
            letterSpacing: "0.02em",
            fontFamily: (0, It.oc)("'".concat(Y || p, "', 'Montserrat', sans-serif"), e)
          },
          Q = (0, m.jsx)("span", {
            className: R && !O ? "word-span" : void 0,
            style: (0, o.A)((0, o.A)((0, o.A)({
              display: "inline-block",
              fontFamily: (0, It.oc)(Y, e, x ? c : p),
              animationDelay: "".concat(z, "s")
            }, K), ds(T)), y(z)),
            children: O ? E(g(e, l), z, _, n + z, v((0, o.A)((0, o.A)({}, K), ds(T)))) : g(e, l)
          });
        return (0, m.jsxs)("span", {
          "data-solo-key": j,
          "data-bp-main": x ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: i ? e => Xy(e, j) : void 0,
          onTouchStart: i ? e => Qy(e, j) : void 0,
          style: (0, o.A)((0, o.A)({}, T && T.textCase ? {
            textTransform: "none" === T.textCase ? "none" : T.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            marginInlineEnd: r < d.length - 1 ? x ? "0.18em" : "0.12em" : 0,
            transform: "translate(".concat(G / 100 * Z, "px, ").concat(U / 100 * q, "px) scale(").concat(H, ") rotate(").concat(T && "number" === typeof T.rotation ? T.rotation : 0, "deg)"),
            transformOrigin: "center center",
            filter: x ? h : F,
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: W ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i ? "auto" : "none"
          }),
          children: [L, !L && (0, m.jsx)(m.Fragment, {
            children: R ? (0, m.jsx)("span", {
              className: N,
              style: {
                display: "inline-flex"
              },
              children: Q
            }) : Q
          }), W && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, j),
            onTouchStart: e => Vy(e, j),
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
        }, j);
      });
    };
  return (0, m.jsxs)("span", {
    className: "cyber-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: (0, zt.sp)(e) ? 1.28 : .92,
      fontWeight: 700,
      textTransform: Array.isArray(b.lineCases) || "uppercase" !== rs(b, null, "uppercase") ? "none" : "uppercase"
    },
    children: [(0, m.jsx)("span", {
      style: (0, o.A)({
        display: "block",
        whiteSpace: "nowrap",
        fontFamily: (0, It.oc)("'".concat(c, "', sans-serif"), e),
        fontWeight: 700,
        fontSize: "1.14em",
        letterSpacing: "1px",
        padding: "0 0.1em"
      }, S ? null : (0, o.A)({
        backgroundImage: D,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        filter: h
      }, (0, zt.Xr)(e))),
      children: j(a[0] || "", 0)
    }), void 0 !== a[1] && "" !== a[1] && (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        marginTop: (0, zt.sp)(e) ? "-0.06em" : "-0.24em"
      },
      children: j(a[1], 1)
    })]
  });
}
