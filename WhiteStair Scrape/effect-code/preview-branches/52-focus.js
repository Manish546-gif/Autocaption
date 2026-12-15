/**
 * WhiteStair public-preview renderer branch: focus
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 60120-60717
 * Condition: e.focus
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.focus) {
  const t = e.focusColors || {
      bg: "#FFE600",
      text: "#000000",
      base: "#FFFFFF"
    },
    n = t.base || e.color || "#FFFFFF",
    u = i.slice(0, 3);
  return (0, U.jsx)("div", {
    style: {
      display: "flex",
      gap: "4px",
      flexWrap: "wrap",
      justifyContent: "center",
      fontFamily: e.fontFamily,
      fontSize: "13px",
      fontWeight: e.fontWeight || 800,
      lineHeight: 1.4
    },
    children: u.map((e, r) => {
      const i = r === D % u.length;
      return (0, U.jsx)("span", {
        style: {
          padding: "2px 6px",
          borderRadius: "4px",
          background: i ? t.bg : "transparent",
          color: i ? t.text : n,
          textShadow: i ? "none" : "1px 1px 2px rgba(0,0,0,0.6)",
          transition: "background-color 0.1s ease, color 0.1s ease"
        },
        children: c(e)
      }, r);
    })
  });
}
