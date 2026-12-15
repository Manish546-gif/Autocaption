/**
 * WhiteStair production renderer branch: gamer
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1048526-1049069
 * Condition: b.gamer
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.gamer) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (0, xn.SG)(b, t, n),
    i = (b.textCase || "none").toLowerCase(),
    a = e => {
      const t = String(e).replace(/\n/g, " ");
      return "uppercase" === i ? t.toUpperCase() : "lowercase" === i ? t.toLowerCase() : "capitalize" === i ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
    };
  return (0, m.jsx)("span", {
    className: "anim-gamer-door",
    style: (0, o.A)({
      display: "inline-block",
      transformOrigin: "center center",
      animationDelay: "0s"
    }, y(0) || {}),
    children: (0, m.jsx)(xn.RD, {
      text: a(e),
      palette: r
    })
  }, t);
}
