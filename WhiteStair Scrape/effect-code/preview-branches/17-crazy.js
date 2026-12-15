/**
 * WhiteStair public-preview renderer branch: crazy
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 29793-31185
 * Condition: e.crazy
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.crazy) {
  const t = e.crazyColor || "#FF8F00",
    n = (0, k.R1)("Single", t, e.crazyShineColor || null),
    u = (0, k.xW)(t),
    r = e.crazySubColor || "#FFFFFF",
    i = 16,
    o = "'".concat(e.fontFamily || "Montserrat", "', 'Arial Black', sans-serif"),
    a = {
      fontFamily: o,
      fontWeight: 700,
      fontStyle: "italic",
      fontSize: "0.94em",
      lineHeight: 1,
      letterSpacing: "-0.015em",
      whiteSpace: "nowrap",
      color: r,
      WebkitTextFillColor: r,
      textShadow: "0 2px 4px rgba(0,0,0,0.95)"
    },
    s = {
      fontFamily: o,
      fontWeight: 800,
      fontSize: "1.95em",
      lineHeight: .92,
      letterSpacing: "-0.055em",
      whiteSpace: "nowrap",
      backgroundImage: n,
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
      color: "transparent",
      filter: u,
      padding: "0 0.12em",
      paddingBottom: "0.16em",
      marginBottom: "-0.16em"
    };
  return (0, U.jsxs)("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: .66,
      textAlign: "center",
      fontSize: "".concat(i, "px")
    },
    children: [(0, U.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        position: "relative",
        zIndex: 1,
        marginBottom: "-0.32em"
      },
      children: (0, U.jsx)("span", {
        style: a,
        children: "Every"
      })
    }), (0, U.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        position: "relative",
        zIndex: 3
      },
      children: (0, U.jsx)("span", {
        style: s,
        children: "Single"
      })
    }), (0, U.jsx)("span", {
      style: {
        display: "block",
        whiteSpace: "nowrap",
        position: "relative",
        zIndex: 1,
        marginTop: "-0.32em"
      },
      children: (0, U.jsx)("span", {
        style: a,
        children: "Day"
      })
    })]
  });
}
