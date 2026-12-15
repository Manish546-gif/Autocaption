/**
 * WhiteStair public-preview renderer branch: crazy2
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 28879-29793
 * Condition: e.crazy2
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.crazy2) {
  const t = e.crazy2Color || T.il,
    n = e.crazy2SubColor || T.JJ,
    u = 21,
    i = "'".concat(e.fontFamily || "Montserrat", "', 'Arial Black', sans-serif"),
    o = (e, t) => ({
      fontFamily: i,
      fontWeight: 800,
      fontSize: "1em",
      lineHeight: .68,
      letterSpacing: "-0.03em",
      whiteSpace: "nowrap",
      textTransform: "lowercase",
      color: e,
      WebkitTextFillColor: e,
      textShadow: (0, T.Fl)(e, t)
    }),
    a = {
      display: "block",
      whiteSpace: "nowrap",
      lineHeight: .68,
      marginBottom: "0.06em"
    };
  return (0, U.jsxs)("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: .72,
      textAlign: "center",
      fontSize: "".concat(u, "px")
    },
    children: [(0, U.jsx)("span", {
      style: a,
      children: (0, U.jsx)("span", {
        style: o(n, !1),
        children: "six"
      })
    }), (0, U.jsx)("span", {
      style: a,
      children: (0, U.jsx)("span", {
        style: o(t, !0),
        children: "checks"
      })
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, a), {}, {
        marginBottom: 0
      }),
      children: (0, U.jsx)("span", {
        style: o(n, !1),
        children: "only"
      })
    })]
  });
}
