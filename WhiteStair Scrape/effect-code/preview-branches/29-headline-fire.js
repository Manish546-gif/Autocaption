/**
 * WhiteStair public-preview renderer branch: headlineFire
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 41444-42221
 * Condition: e.headlineFire
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.headlineFire) {
  const t = (e, t) => (0, _.pJ)(e, t),
    n = t(e.color, "#FFC21A"),
    u = t(e.line2Style && e.line2Style.color, "#FFB300"),
    i = function (e, t, n, u, i) {
      let o = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 400;
      return (0, U.jsx)("span", {
        style: {
          display: "inline-block",
          filter: (0, _.W7)(u ? u.glow : void 0),
          letterSpacing: i
        },
        children: (0, U.jsx)("span", {
          className: "h2-fire-fill",
          style: (0, r.A)({
            display: "inline-block",
            whiteSpace: "nowrap",
            fontFamily: n,
            fontWeight: o,
            fontSize: t
          }, (0, _.$8)(null, u)),
          children: e
        })
      });
    };
  return (0, U.jsxs)("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: .95,
      textTransform: "uppercase"
    },
    children: [i("Which would who would", "9px", "'Bangers', sans-serif", n, "0.16em"), i("Be a competitor", "22px", "'Oswald', sans-serif", u, "0.01em", 700)]
  });
}
