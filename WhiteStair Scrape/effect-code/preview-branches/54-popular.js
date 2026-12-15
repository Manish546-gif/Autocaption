/**
 * WhiteStair public-preview renderer branch: popular
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 61345-61942
 * Condition: e.popular
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.popular) {
  var d, h;
  const t = (null === (d = e.popularColors) || void 0 === d ? void 0 : d.palette) || ["#22D3EE", "#FACC15", "#22C55E", "#EF4444"],
    u = (null === (h = e.popularColors) || void 0 === h ? void 0 : h.solidColor) || t[n % t.length];
  return (0, U.jsx)("p", {
    style: {
      fontFamily: e.fontFamily,
      fontSize: "12px",
      fontWeight: e.fontWeight || 700,
      color: "#FFFFFF",
      letterSpacing: "0.5px",
      margin: 0,
      WebkitTextStroke: "0.3px #000"
    },
    children: i.slice(0, 3).map((e, t) => (0, U.jsx)("span", {
      style: {
        color: t === D ? u : "#FFFFFF",
        display: "inline-block",
        transform: t === D ? "scale(1.15)" : "scale(1)",
        transition: "all 0.2s ease",
        marginRight: "3px"
      },
      children: c(e)
    }, t))
  });
}
