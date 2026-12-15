/**
 * WhiteStair production renderer branch: shineColors
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1030485-1031897
 * Condition: b.shineColors
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.shineColors) {
  var Q;
  const t = t => (0, o.A)({
      backgroundImage: "linear-gradient(105deg, ".concat(t.base, " 0%, ").concat(t.base, " 32%, ").concat(t.shine, " 42%, ").concat(t.base, " 52%, ").concat(t.base, " 82%, ").concat(t.shine, " 92%, ").concat(t.base, " 100%)"),
      backgroundColor: "transparent",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
      color: "transparent",
      textShadow: "0 0 8px ".concat(t.glow, ", 0 0 20px ").concat(t.glow),
      letterSpacing: "1px",
      display: "inline-block",
      padding: "0 4px",
      filter: "none"
    }, (0, zt.Xr)(e)),
    n = b.shineColors,
    i = {
      color: b.color || "#FFFFFF",
      WebkitTextFillColor: b.color || "#FFFFFF"
    };
  if (null !== (Q = b.line2Style) && void 0 !== Q && Q.shineColors) {
    const n = String(e).split("\n"),
      a = b.line2Style.shineColors,
      l = b.line2Style.textCase || b.line2Style.textTransform || "lowercase";
    return Z ? G((0, m.jsx)(m.Fragment, {
      children: n.map((e, o) => (0, m.jsxs)(r.Fragment, {
        children: [0 === o ? (0, m.jsx)("span", {
          style: i,
          children: H(e, o, "sh1_".concat(o), i)
        }) : (0, m.jsx)("span", {
          style: {
            textTransform: l
          },
          children: H(e, o, "sh2_".concat(o), q(t(a)))
        }), o < n.length - 1 && (0, m.jsx)("br", {})]
      }, o))
    })) : (0, m.jsx)(m.Fragment, {
      children: n.map((e, u) => (0, m.jsxs)(r.Fragment, {
        children: [0 === u ? U(e, (0, o.A)({
          display: "inline-block",
          letterSpacing: "-1px"
        }, i), "sh1_".concat(u), u) : U(e, (0, o.A)((0, o.A)({}, t(a)), {}, {
          textTransform: l
        }), "sh2_".concat(u), u), u < n.length - 1 && (0, m.jsx)("br", {})]
      }, u))
    });
  }
  return Z ? G(H(e, 0, "sh", q(t(n)))) : U(e, t(n), "sh");
}
