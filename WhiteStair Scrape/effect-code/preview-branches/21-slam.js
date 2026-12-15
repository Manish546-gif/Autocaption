/**
 * WhiteStair public-preview renderer branch: slam
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 34124-34660
 * Condition: e.slam
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.slam) {
  const t = e.color || e.slamColor || "#FFFFFF";
  return (0, U.jsx)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: .9
    },
    children: ["CREATE", "YOUR", "FUTURE"].map((e, n) => (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({
        fontFamily: "'Anton', sans-serif",
        fontWeight: 400,
        fontSize: "".concat(Math.round(26 * Math.max(.36, Math.min(1, 5 / e.length))), "px"),
        textTransform: "uppercase",
        color: t,
        WebkitTextFillColor: t,
        whiteSpace: "nowrap"
      }, n > 0 ? {
        marginTop: "2px"
      } : null), {}, {
        textShadow: "2px 2px 0 rgba(0,0,0,0.35)"
      }),
      children: e
    }, e))
  });
}
