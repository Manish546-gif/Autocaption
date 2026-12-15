/**
 * WhiteStair public-preview renderer branch: discipline
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 33025-34124
 * Condition: e.discipline
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.discipline) {
  const t = e.disciplineColor || "#ffffff",
    n = e.disciplineAccent || "#E50012",
    u = (e, n) => ({
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: e,
      fontSize: n,
      color: t,
      WebkitTextFillColor: t,
      textTransform: "lowercase",
      whiteSpace: "nowrap",
      textShadow: "0 1px 3px rgba(0,0,0,0.9)"
    });
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1
    },
    children: [(0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, u(700, "9px")), {}, {
        letterSpacing: "-0.03em",
        marginBottom: "-3px"
      }),
      children: "where you"
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, u(800, "27px")), {}, {
        letterSpacing: "-0.05em",
        lineHeight: .85
      }),
      children: "have"
    }), (0, U.jsxs)("span", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "2px",
        marginTop: "-7px",
        whiteSpace: "nowrap"
      },
      children: [(0, U.jsx)("span", {
        style: {
          fontFamily: "'Alex Brush', cursive",
          fontSize: "29px",
          fontWeight: 500,
          lineHeight: .8,
          color: n,
          WebkitTextFillColor: n,
          filter: "drop-shadow(1px 1px 2px rgba(0,0,0,0.8))"
        },
        children: "Never"
      }), (0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({}, u(700, "9px")), {}, {
          letterSpacing: "-0.03em"
        }),
        children: "gone"
      })]
    })]
  });
}
