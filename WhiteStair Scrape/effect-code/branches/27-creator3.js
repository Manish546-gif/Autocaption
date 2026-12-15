/**
 * WhiteStair production renderer branch: creator3
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1099194-1102035
 * Condition: b.creator3
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.creator3) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = String(e).split("\n"),
    a = b.creator3Color || "#76ff03",
    l = b.creator3SubColor || cn.nK,
    u = (0, cn.Tf)(a),
    c = (0, cn.Dy)(a),
    p = (e, t) => {
      const n = String(e),
        o = rs(b, t, "lowercase");
      return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
    },
    D = d && d.id && "default" !== d.id ? d : (0, Te.A5)(b.notifDefaultTransition || "slide-up"),
    h = D && D.cssClass ? D.cssClass : "",
    F = !(!D || "char" !== D.type),
    f = D && D.delayBase || .04,
    x = e => {
      const t = _d[e];
      if (t && void 0 !== t.transition) {
        if ("none" === t.transition || "default" === t.transition || !t.transition) return {
          cls: "",
          anim: !1
        };
        const e = (0, Te.A5)(t.transition),
          n = e && e.cssClass;
        return {
          cls: n ? e.cssClass : "",
          anim: !!n,
          char: !!n && "char" === e.type,
          step: e && e.delayBase || .04
        };
      }
      return {
        cls: h,
        anim: !!h,
        char: F,
        step: f
      };
    },
    y = (e, i) => {
      if (!e) return null;
      const a = "".concat(t, ":").concat(i),
        s = _d[a] || null,
        d = r && r[i] && r[i][0] || null,
        D = d ? Math.max(0, d.start - n) : 0,
        h = x(a),
        F = h.cls,
        f = h.anim,
        y = h.char,
        C = h.step,
        A = s && s.fontFamily || void 0,
        w = 0 === i,
        k = d && Number.isFinite(Number(d.start)) ? Number(d.start) : n,
        B = g ? {
          "--cap-delay": "".concat(k - oa, "s")
        } : null,
        S = Array.isArray(b.lineFonts) ? b.lineFonts : [],
        j = w ? (0, o.A)({
          fontFamily: (0, It.oc)("'".concat(A || S[0] || b.fontFamily || "Playfair Display", "', 'Times New Roman', serif"), e),
          fontWeight: 900,
          fontSize: "1em",
          lineHeight: 1.05,
          backgroundImage: u,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: c,
          padding: "0 0.12em",
          paddingBottom: "0.18em",
          marginBottom: "-0.18em"
        }, (0, zt.Xr)(e)) : (0, o.A)({
          fontFamily: (0, It.oc)("'".concat(A || S[1] || "Allura", "', cursive"), e),
          fontWeight: 400,
          fontSize: "0.72em",
          lineHeight: 1,
          color: l,
          WebkitTextFillColor: l,
          backgroundImage: "none"
        }, pa.current ? {
          filter: "drop-shadow(0 0 3px rgba(255,255,255,0.35)) drop-shadow(2px 2px 4px rgba(0,0,0,0.8))"
        } : {
          textShadow: "0 0 4px rgba(255,255,255,0.35), 2px 2px 4px rgba(0,0,0,0.8)"
        }),
        M = (0, m.jsx)("span", {
          className: f && !y ? "word-span" : void 0,
          style: Xs((0, o.A)((0, o.A)((0, o.A)({
            display: "inline-block",
            animationDelay: "".concat(D, "s")
          }, j), ds(s)), B)),
          children: y ? E(p(e, i), D, C, n + D, v((0, o.A)((0, o.A)({}, j), ds(s)))) : p(e, i)
        });
      return (0, m.jsx)("span", {
        "data-bp-main": w ? "1" : void 0,
        "data-bp-unit": "1",
        style: {
          display: "inline-block",
          position: "relative",
          pointerEvents: "none"
        },
        children: f ? (0, m.jsx)("span", {
          className: F,
          style: {
            display: "inline-flex"
          },
          children: M
        }) : M
      }, a);
    };
  return (0, m.jsxs)("span", {
    className: "creator3-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: .8
    },
    children: [(0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap"
      },
      children: y(i[0] || "", 0)
    }), void 0 !== i[1] && "" !== i[1] && (0, m.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        marginTop: "-0.74em"
      },
      children: y(i[1], 1)
    })]
  });
}
