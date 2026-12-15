/**
 * WhiteStair production renderer branch: creator
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1251003-1257366
 * Condition: b.creator
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.creator) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = !f && !Ji && !pa.current,
    a = String(e).split("\n"),
    l = b.creatorColor || "#2baeff",
    u = b.creatorLine1Color || St.BM,
    c = (0, St.JQ)(l),
    p = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    D = e => p[e] || b.fontFamily || "Montserrat",
    h = (b.textCase || "uppercase").toLowerCase(),
    F = e => {
      const t = String(e);
      return "uppercase" === h ? t.toUpperCase() : "lowercase" === h ? t.toLowerCase() : t;
    },
    g = d && "default" !== d.id && d.cssClass ? d : null,
    x = g ? g.cssClass : "",
    C = !(!g || "char" !== g.type),
    A = g && g.delayBase || .04,
    k = (e, t) => {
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
        cls: x,
        anim: !!x,
        char: C,
        step: A
      };
    },
    B = String(a[1] || "").split(/\s+/).filter(Boolean),
    S = String(a[0] || "").split(/\s+/).filter(Boolean).length,
    j = B.some((e, n) => {
      const o = "".concat(t, ":").concat(S + n),
        r = _d[o] || null,
        i = "".concat(t, ":line1");
      return k(o, i).anim || !(!r || !(r.color || r.dx || r.dy || "number" === typeof r.scale && 1 !== r.scale));
    }),
    M = function (e, l) {
      let d = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const p = String(e).split(/\s+/).filter(Boolean),
        h = r && r[l] || [],
        f = 1 === l,
        g = !!d,
        x = D(l);
      return p.map((e, r) => {
        var D, C, b;
        let A = r;
        for (let t = 0; t < l; t += 1) A += String(a[t]).split(/\s+/).filter(Boolean).length;
        const B = "".concat(t, ":").concat(A),
          S = "".concat(t, ":line").concat(l),
          M = _d[B] || null,
          T = h[r],
          I = T ? Math.max(0, T.start - n) : 0,
          z = i && op === B,
          W = w(e, B, M, null !== (D = T && T.start) && void 0 !== D ? D : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (C = T && T.end) && void 0 !== C ? C : null !== (b = null === s || void 0 === s ? void 0 : s.end) && void 0 !== b ? b : (null === s || void 0 === s ? void 0 : s.start) || 0, M && M.transition),
          L = k(B, S),
          P = L.cls,
          N = L.anim,
          R = L.char,
          O = L.step,
          _ = M && "number" === typeof M.scale ? M.scale : 1,
          H = M && "number" === typeof M.dx ? M.dx : 0,
          G = M && "number" === typeof M.dy ? M.dy : 0,
          U = ka.width || 360,
          Z = ka.height || 640,
          q = M && M.fontFamily || void 0,
          Y = !!f && j;
        if (g && W) {
          const e = f && !Y;
          return (0, m.jsxs)("span", {
            "aria-hidden": "true",
            style: (0, o.A)({
              visibility: "hidden",
              pointerEvents: "none",
              display: e ? "inline" : "inline-block"
            }, e ? null : {
              marginInlineEnd: r < p.length - 1 ? "0.24em" : 0
            }),
            children: [W, e && r < p.length - 1 ? " " : ""]
          }, B);
        }
        const K = (0, St.Py)(p, r),
          Q = f && g ? {
            color: d,
            WebkitTextFillColor: d,
            fontSize: "1em",
            letterSpacing: "-0.02em"
          } : f ? (0, o.A)((0, o.A)({}, Y ? (0, o.A)((0, o.A)({
            backgroundImage: c
          }, K), {}, {
            WebkitBackgroundClip: "text",
            backgroundClip: "text"
          }, (0, zt.Xr)(e)) : null), {}, {
            WebkitTextFillColor: "transparent",
            color: "transparent",
            fontSize: "1em",
            letterSpacing: "-0.02em"
          }) : {
            color: u,
            WebkitTextFillColor: u,
            letterSpacing: "-0.02em"
          };
        if (f && !Y) return g ? (0, m.jsxs)("span", {
          "aria-hidden": "true",
          "data-bp-main": "1",
          "data-bp-unit": "1",
          style: {
            display: "inline",
            fontSize: "1em",
            letterSpacing: "-0.02em",
            fontFamily: (0, It.oc)(q || x, e, x),
            color: d,
            WebkitTextFillColor: d,
            pointerEvents: "none"
          },
          children: [F(e, l), r < p.length - 1 ? " " : ""]
        }, B) : (0, m.jsxs)("span", {
          "data-solo-key": B,
          "data-bp-main": f ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: i ? e => Xy(e, B) : void 0,
          onTouchStart: i ? e => Qy(e, B) : void 0,
          style: (0, o.A)((0, o.A)({}, M && M.textCase ? {
            textTransform: "none" === M.textCase ? "none" : M.textCase
          } : null), {}, {
            display: "inline",
            fontSize: "1em",
            letterSpacing: "-0.02em",
            fontFamily: (0, It.oc)(q || x, e, x),
            cursor: i ? "move" : "default",
            touchAction: "none",
            textDecoration: z ? "underline dashed rgba(124,58,237,0.95)" : "none",
            textUnderlineOffset: "4px",
            pointerEvents: i ? "auto" : "none"
          }),
          children: [W, !W && (0, m.jsxs)(m.Fragment, {
            children: [F(e, l), r < p.length - 1 ? " " : ""]
          })]
        }, B);
        const X = (0, m.jsx)("span", {
          className: N && !R ? "word-span" : void 0,
          style: (0, o.A)((0, o.A)((0, o.A)({
            display: "inline-block",
            fontFamily: (0, It.oc)(q || x, e, x),
            animationDelay: "".concat(I, "s")
          }, Q), ds(M)), y(I)),
          children: R ? E(F(e, l), I, O, n + I, v((0, o.A)((0, o.A)({}, Q), ds(M)))) : F(e, l)
        });
        return (0, m.jsxs)("span", {
          "aria-hidden": g ? "true" : void 0,
          "data-solo-key": g ? void 0 : B,
          "data-bp-main": f ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: i && !g ? e => Xy(e, B) : void 0,
          onTouchStart: i && !g ? e => Qy(e, B) : void 0,
          style: (0, o.A)((0, o.A)({}, M && M.textCase ? {
            textTransform: "none" === M.textCase ? "none" : M.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            marginInlineEnd: r < p.length - 1 ? "0.24em" : 0,
            transform: "translate(".concat(H / 100 * U, "px, ").concat(G / 100 * Z, "px) scale(").concat(_, ") rotate(").concat(M && "number" === typeof M.rotation ? M.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: z && !g ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i && !g ? "auto" : "none"
          }),
          children: [W, !W && (0, m.jsx)(m.Fragment, {
            children: N ? (0, m.jsx)("span", {
              className: P,
              style: {
                display: "inline-flex"
              },
              children: X
            }) : X
          }), z && !g && (0, m.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => Vy(e, B),
            onTouchStart: e => Vy(e, B),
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
        }, B);
      });
    };
  return (0, m.jsxs)("span", {
    className: "creator-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1.02,
      fontFamily: (0, It.oc)(b.fontFamily || "Montserrat", e),
      fontWeight: 900,
      textTransform: "uppercase" === h ? "uppercase" : "none",
      maxWidth: "92%",
      marginLeft: "auto",
      marginRight: "auto"
    },
    children: ["" !== String(a[0] || "").trim() && (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        fontSize: "1.2em",
        padding: "0 0.06em"
      },
      children: M(a[0] || "", 0)
    }), void 0 !== a[1] && "" !== a[1] && (() => {
      const t = (0, o.A)((0, o.A)({
        display: "block",
        whiteSpace: "nowrap",
        fontSize: "1.5em"
      }, j ? null : {
        backgroundImage: c,
        WebkitBackgroundClip: "text",
        backgroundClip: "text"
      }), {}, {
        WebkitTextFillColor: "transparent",
        color: "transparent",
        padding: "0 0.06em"
      }, j ? null : (0, zt.Xr)(a[1]));
      return (0, m.jsx)("span", {
        style: {
          display: "block",
          position: "relative",
          marginTop: (0, zt.sp)(e) ? "0" : "-0.2em"
        },
        children: (0, m.jsx)("span", {
          style: (0, o.A)((0, o.A)({}, t), {}, {
            position: "relative"
          }),
          children: M(a[1], 1)
        })
      });
    })()]
  });
}
