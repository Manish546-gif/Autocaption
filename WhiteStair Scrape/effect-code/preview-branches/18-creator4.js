/**
 * WhiteStair public-preview renderer branch: creator4
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 31185-32125
 * Condition: e.creator4
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.creator4) {
  const t = (0, s.lb)(e.creator4GradFrom, e.creator4GradTo, e.creator4Color || s.JZ),
    n = t.from,
    u = t.to,
    i = e.creator4SubColor || s.yH;
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1
    },
    children: [(0, U.jsx)("span", {
      style: (0, r.A)({
        fontFamily: "'".concat(e.fontFamily || s.jh, "', sans-serif"),
        fontWeight: s.WI,
        fontSize: "20px",
        letterSpacing: "-0.02em",
        textTransform: "capitalize",
        whiteSpace: "nowrap",
        padding: "0 3px",
        textShadow: (0, s.JC)(n, u),
        backgroundImage: (0, s.i4)(n, u),
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent"
      }, (0, s.kB)((0, r.A)((0, r.A)({}, s.kX), {}, {
        x: 0
      }))),
      children: "What's The"
    }), (0, U.jsx)("span", {
      style: {
        fontFamily: "'Great Vibes', cursive",
        fontWeight: s.Ly,
        fontSize: "26px",
        whiteSpace: "nowrap",
        textTransform: "capitalize",
        marginTop: "-11px",
        color: i,
        WebkitTextFillColor: i,
        textShadow: (0, s.Y3)(i, (0, s.EH)(n, u))
      },
      children: "Difference"
    })]
  });
}
