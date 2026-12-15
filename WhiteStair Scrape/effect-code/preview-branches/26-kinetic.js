/**
 * WhiteStair public-preview renderer branch: kinetic
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 38314-39906
 * Condition: e.kinetic
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.kinetic) {
  const t = e.kineticColor || "#FFFFFF",
    n = e.kineticAccent || "#FFF76B",
    u = e.kineticMetal || "#00C7FC",
    i = (e, n) => ({
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: e,
      fontSize: n,
      color: t,
      WebkitTextFillColor: t,
      whiteSpace: "nowrap",
      lineHeight: .85,
      filter: "drop-shadow(1px 1px 2px rgba(0,0,0,0.5))"
    });
  return (0, U.jsxs)("div", {
    style: {
      position: "relative",
      width: "86px",
      height: "58px"
    },
    children: [(0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i(700, "15px")), {}, {
        position: "absolute",
        top: "2px",
        left: "47%",
        transform: "translateX(-50%)",
        letterSpacing: "-0.5px"
      }),
      children: "Forget"
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i(300, "9px")), {}, {
        position: "absolute",
        top: "22px",
        left: "4px"
      }),
      children: "the"
    }), (0, U.jsx)("span", {
      style: {
        position: "absolute",
        top: "18px",
        left: "14px",
        zIndex: 1,
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 900,
        fontSize: "20px",
        lineHeight: .8,
        letterSpacing: "-1px",
        color: n,
        WebkitTextFillColor: n,
        whiteSpace: "nowrap",
        filter: "drop-shadow(1px 1px 2px rgba(0,0,0,0.5))"
      },
      children: "RED"
    }), (0, U.jsx)("span", {
      style: {
        position: "absolute",
        top: "22px",
        left: "50%",
        zIndex: 2,
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 900,
        fontSize: "22px",
        lineHeight: .8,
        letterSpacing: "-1.2px",
        color: u,
        WebkitTextFillColor: u,
        whiteSpace: "nowrap",
        textShadow: "1px 1px 0 #0080a1, 2px 2px 0 #005f79, 3px 3px 5px rgba(0,0,0,0.6)"
      },
      children: "Jeep."
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i(300, "7px")), {}, {
        position: "absolute",
        top: "40px",
        left: "26px"
      }),
      children: "for a"
    }), (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({}, i(700, "14px")), {}, {
        position: "absolute",
        top: "44px",
        left: "20px",
        letterSpacing: "-0.5px"
      }),
      children: "second."
    })]
  });
}
