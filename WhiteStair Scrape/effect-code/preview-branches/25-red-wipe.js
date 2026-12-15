/**
 * WhiteStair public-preview renderer branch: redWipe
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 37398-38314
 * Condition: e.redWipe
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.redWipe) {
  const t = e.redWipeAccent || "#D11100",
    n = e.redWipeColor || "#FFFFFF";
  return (0, U.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: .9
    },
    children: [(0, U.jsx)("span", {
      style: {
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 700,
        fontSize: "19px",
        letterSpacing: "-0.6px",
        color: n,
        WebkitTextFillColor: n,
        whiteSpace: "nowrap",
        textShadow: "1px 1px 3px rgba(0,0,0,0.6)"
      },
      children: "our business"
    }), (0, U.jsxs)("span", {
      style: {
        position: "relative",
        display: "inline-block",
        padding: "0 5px",
        marginTop: "-1px"
      },
      children: [(0, U.jsx)("span", {
        "aria-hidden": "true",
        style: {
          position: "absolute",
          left: 0,
          top: "10%",
          height: "85%",
          width: "100%",
          background: t,
          zIndex: 0,
          borderRadius: "1px"
        }
      }), (0, U.jsx)("span", {
        style: {
          position: "relative",
          zIndex: 1,
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          fontStyle: "italic",
          fontSize: "22px",
          color: n,
          WebkitTextFillColor: n,
          whiteSpace: "nowrap"
        },
        children: "is editing"
      })]
    })]
  });
}
