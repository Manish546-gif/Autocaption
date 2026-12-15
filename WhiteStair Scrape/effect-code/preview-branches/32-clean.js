/**
 * WhiteStair public-preview renderer branch: clean
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 44611-46003
 * Condition: e.clean
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.clean) {
  const t = e.cleanColor || "#F2DA52",
    n = e.cleanSubColor || "#FFFBEA",
    u = (0, x.cj)("hours", "it usually takes", "to animate them"),
    i = (e, t, i) => (0, U.jsx)("span", {
      style: (0, r.A)((0, r.A)({
        display: "flex",
        whiteSpace: "nowrap"
      }, "right" === t.align ? {
        alignSelf: "flex-end"
      } : "center" === t.align ? {
        alignSelf: "flex-start",
        marginLeft: "".concat(t.x.toFixed(3), "em"),
        marginRight: "".concat(t.x.toFixed(3), "em")
      } : {
        alignSelf: "flex-start",
        marginLeft: "left" === t.align ? 0 : "".concat(t.x.toFixed(3), "em")
      }), i ? {
        marginBottom: "".concat(t.gap.toFixed(3), "em")
      } : {
        marginTop: "".concat(t.gap.toFixed(3), "em")
      }),
      children: (0, U.jsx)("span", {
        style: {
          display: "inline-block",
          lineHeight: 1,
          fontSize: "".concat(u.sub.toFixed(3), "em"),
          fontWeight: 500,
          letterSpacing: "".concat(x.vb, "em"),
          color: n,
          filter: (0, x.kO)()
        },
        children: e
      })
    });
  return (0, U.jsxs)("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "flex-start",
      lineHeight: 1,
      fontFamily: "'Inter', sans-serif",
      fontSize: "30px"
    },
    children: [i("it usually takes", u.top, !0), (0, U.jsx)("span", {
      style: {
        display: "flex"
      },
      children: (0, U.jsx)("span", {
        style: (0, r.A)((0, r.A)({
          display: "inline-block",
          lineHeight: 1,
          fontWeight: 800,
          letterSpacing: "".concat(x.LD, "em"),
          padding: "0 0.1em",
          margin: "0 -0.1em"
        }, (0, x.UB)(t)), {}, {
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: (0, x.c5)(t)
        }),
        children: "hours"
      })
    }), i("to animate them", u.bottom, !1)]
  });
}
