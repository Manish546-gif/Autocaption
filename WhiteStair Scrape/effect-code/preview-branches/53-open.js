/**
 * WhiteStair public-preview renderer branch: open
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 60717-61345
 * Condition: e.open
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.open) {
  const t = e.openColor || e.color || "#FFFFFF",
    n = i.slice(0, 3),
    u = D % n.length;
  return (0, U.jsx)("div", {
    style: {
      display: "flex",
      gap: "6px",
      flexWrap: "wrap",
      justifyContent: "center",
      fontFamily: e.fontFamily,
      fontSize: "15px",
      fontWeight: e.fontWeight || 800,
      lineHeight: 1,
      letterSpacing: "0.04em"
    },
    children: n.map((e, n) => {
      const r = n <= u;
      return (0, U.jsx)("span", {
        style: {
          color: r ? t : "transparent",
          WebkitTextStroke: "0.04px ".concat(t),
          letterSpacing: "0.1em",
          WebkitTextFillColor: r ? t : "transparent",
          paintOrder: "stroke fill",
          textShadow: r ? "0 1px 2px rgba(0,0,0,0.4)" : "none",
          transition: "color 0.1s ease, -webkit-text-fill-color 0.1s ease"
        },
        children: c(e)
      }, n);
    })
  });
}
