/**
 * WhiteStair public-preview renderer branch: cursive
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 65096-65455
 * Condition: e.cursive
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.cursive) {
  const t = (0, N.hm)(e),
    n = (0, N.en)(e);
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "baseline",
      justifyContent: "center",
      fontSize: "17px",
      fontFamily: e.fontFamily || "Montserrat"
    },
    children: [(0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, n), {}, {
        marginRight: "0.3em"
      }),
      children: "daily"
    }), (0, U.jsx)("span", {
      style: t,
      children: "life"
    })]
  });
}
