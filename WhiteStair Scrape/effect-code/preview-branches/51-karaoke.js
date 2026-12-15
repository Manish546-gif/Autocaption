/**
 * WhiteStair public-preview renderer branch: karaoke
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 59729-60120
 * Condition: e.karaoke
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.karaoke) {
  const t = e.karaokeColors || {
    active: "#000000",
    bg: "rgba(235,235,235,0.85)"
  };
  return (0, U.jsx)("div", {
    style: {
      background: t.bg,
      borderRadius: "999px",
      padding: "4px 10px",
      fontFamily: e.fontFamily,
      fontSize: "11px",
      fontWeight: e.fontWeight || 800
    },
    children: i.slice(0, 3).map((e, n) => (0, U.jsx)("span", {
      style: {
        color: n <= D ? t.active : "".concat(t.active, "55"),
        marginRight: n < 2 ? "4px" : 0
      },
      children: c(e)
    }, n))
  });
}
