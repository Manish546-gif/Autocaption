/**
 * WhiteStair public-preview renderer branch: girly
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 57327-57568
 * Condition: e.girly
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.girly) {
  const t = e.color || y.Un,
    n = Array.isArray(e.lineFonts) ? e.lineFonts : y.bi;
  return (0, U.jsx)("div", {
    style: {
      fontSize: "24px",
      textAlign: "center"
    },
    children: (0, U.jsx)(y.aS, {
      text: "this is sample",
      color: t,
      fonts: n,
      textCase: e.textCase || "none"
    })
  });
}
