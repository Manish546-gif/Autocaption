/**
 * WhiteStair public-preview renderer branch: spark
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 27889-28879
 * Condition: e.spark
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.spark) {
  const t = e.sparkColor || "#9EFF12",
    n = (0, I.QO)(t),
    u = (0, I.nX)(t),
    i = e.sparkSubColor || "#FFFFFF",
    o = {
      fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
      fontWeight: 600,
      fontSize: "15px",
      whiteSpace: "nowrap",
      color: i,
      WebkitTextFillColor: i,
      filter: (0, I._7)()
    };
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: .72
    },
    children: [(0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, o), {}, {
        position: "relative",
        zIndex: 1,
        marginBottom: "-5px"
      }),
      children: "and i'll"
    }), (0, U.jsx)("span", {
      style: {
        fontFamily: "'".concat(e.fontFamily || "Playfair Display", "', Georgia, serif"),
        fontWeight: 900,
        fontSize: "26px",
        whiteSpace: "nowrap",
        padding: "0 3px",
        position: "relative",
        zIndex: 3,
        filter: u,
        letterSpacing: "-0.02em",
        backgroundImage: n,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent"
      },
      children: "send it"
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, o), {}, {
        position: "relative",
        zIndex: 1,
        marginTop: "-4px"
      }),
      children: "your way"
    })]
  });
}
