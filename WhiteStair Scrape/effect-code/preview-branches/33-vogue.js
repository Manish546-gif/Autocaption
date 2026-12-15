/**
 * WhiteStair public-preview renderer branch: vogue
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 46003-46893
 * Condition: e.vogue
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.vogue) {
  const t = e.vogueColor || "#FFFFFF",
    n = e.vogueHeroColor || "#FFFFFF",
    u = e.vogueAccentColor || "#FFFFFF",
    r = "0 2px 6px rgba(0,0,0,0.45)";
  return (0, U.jsxs)("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1
    },
    children: [(0, U.jsx)("span", {
      style: {
        fontFamily: "'Inter', sans-serif",
        fontWeight: 600,
        fontSize: "6px",
        letterSpacing: "0.32em",
        paddingLeft: "0.32em",
        textTransform: "uppercase",
        color: t,
        textShadow: r,
        marginBottom: "1px"
      },
      children: "every single"
    }), (0, U.jsx)("span", {
      style: {
        fontFamily: "'Anton', sans-serif",
        fontSize: "34px",
        lineHeight: .86,
        textTransform: "uppercase",
        color: n,
        textShadow: r
      },
      children: "TIME"
    }), (0, U.jsx)("span", {
      style: {
        alignSelf: "flex-end",
        marginTop: "-0.62em",
        marginRight: "-0.4em",
        transform: "rotate(-4deg)",
        fontFamily: "'Instrument Serif', serif",
        fontStyle: "italic",
        fontSize: "19px",
        color: u,
        textShadow: r,
        whiteSpace: "nowrap"
      },
      children: "you win"
    })]
  });
}
