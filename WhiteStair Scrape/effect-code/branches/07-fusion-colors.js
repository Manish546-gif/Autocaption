/**
 * WhiteStair production renderer branch: fusionColors
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1032764-1034381
 * Condition: b.fusionColors
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.fusionColors) {
  var X;
  const t = (e, t, n) => {
      const o = parseInt(e.slice(1), 16),
        r = parseInt(t.slice(1), 16),
        i = o >> 16 & 255,
        a = o >> 8 & 255,
        l = 255 & o,
        u = r >> 16 & 255,
        s = r >> 8 & 255,
        c = 255 & r;
      return "#" + [Math.round(i + (u - i) * n), Math.round(a + (s - a) * n), Math.round(l + (c - l) * n)].map(e => e.toString(16).padStart(2, "0")).join("");
    },
    n = n => {
      const r = n.peak,
        i = n.mid,
        a = n.dark,
        l = t(i, r, .7),
        u = t(i, a, .5);
      return (0, o.A)({
        backgroundImage: "linear-gradient(90deg, ".concat(l, " 0%, ").concat(i, " 22%, ").concat(r, " 45%, ").concat(r, " 58%, ").concat(u, " 82%, ").concat(a, " 100%)"),
        backgroundColor: "transparent",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        filter: "none",
        letterSpacing: "-1px",
        display: "inline-block",
        padding: "0 6px"
      }, (0, zt.Xr)(e));
    },
    i = b.fusionColors,
    a = {
      color: b.color || "#FFFFFF",
      WebkitTextFillColor: b.color || "#FFFFFF"
    };
  if (null !== (X = b.line2Style) && void 0 !== X && X.fusionColors) {
    const t = String(e).split("\n"),
      i = b.line2Style.fusionColors,
      l = b.line2Style.textCase || b.line2Style.textTransform || "lowercase";
    return Z ? G((0, m.jsx)(m.Fragment, {
      children: t.map((e, o) => (0, m.jsxs)(r.Fragment, {
        children: [0 === o ? (0, m.jsx)("span", {
          style: a,
          children: H(e, o, "fu1_".concat(o), a)
        }) : (0, m.jsx)("span", {
          style: {
            textTransform: l
          },
          children: H(e, o, "fu2_".concat(o), q(n(i)))
        }), o < t.length - 1 && (0, m.jsx)("br", {})]
      }, o))
    })) : (0, m.jsx)(m.Fragment, {
      children: t.map((e, u) => (0, m.jsxs)(r.Fragment, {
        children: [0 === u ? U(e, (0, o.A)({
          display: "inline-block",
          letterSpacing: "-1px"
        }, a), "fu1_".concat(u), u) : U(e, (0, o.A)((0, o.A)({}, n(i)), {}, {
          textTransform: l
        }), "fu2_".concat(u), u), u < t.length - 1 && (0, m.jsx)("br", {})]
      }, u))
    });
  }
  return Z ? G(H(e, 0, "fu", q(n(i)))) : U(e, n(i), "fu");
}
