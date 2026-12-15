/**
 * WhiteStair public-preview renderer branch: noCaption
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 55841-56496
 * Condition: e.noCaption
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.noCaption) return (0, U.jsxs)("div", {
  style: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "4px",
    fontFamily: "'Montserrat', sans-serif"
  },
  children: [(0, U.jsxs)("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "rgba(255,255,255,0.85)",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: [(0, U.jsx)("path", {
      d: "M2 2l20 20"
    }), (0, U.jsx)("path", {
      d: "M10.5 5H20a2 2 0 0 1 2 2v10c0 .3-.06.58-.17.83M18 18H4a2 2 0 0 1-2-2V7c0-.69.35-1.3.88-1.66"
    })]
  }), (0, U.jsx)("span", {
    style: {
      fontSize: "10px",
      fontWeight: 700,
      letterSpacing: "0.04em",
      color: "rgba(255,255,255,0.85)"
    },
    children: "No Caption"
  })]
});
