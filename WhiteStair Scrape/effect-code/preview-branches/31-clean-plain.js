/**
 * WhiteStair public-preview renderer branch: cleanPlain
 * Source: main.9b3c493f.js, Webpack module 6030
 * Source offsets: 43152-44611
 * Condition: e.clean&&e.cleanPlain
 *
 * This fragment depends on variables from the catalog-preview closure. See
 * readable/main-preview-dispatcher.js for the complete dispatcher.
 */

if (e.clean && e.cleanPlain) {
  const t = e.cleanColor || "#D9F75C",
    n = e.cleanSubColor || "#FFFFFF",
    u = (0, x.cj)("Understand", "to", "your value", {
      plain: !0,
      bottomBig: !0
    }),
    i = (e, t, n) => (0, U.jsx)("span", {
      style: {
        color: t,
        filter: n ? (0, x.Km)(t) : (0, x.CR)()
      },
      children: e
    }),
    o = (e, t, n) => (0, U.jsx)("span", {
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
      }), n ? {
        marginBottom: "".concat(t.gap.toFixed(3), "em")
      } : {
        marginTop: "".concat(t.gap.toFixed(3), "em")
      }),
      children: (0, U.jsx)("span", {
        style: {
          display: "inline-block",
          lineHeight: 1,
          fontSize: "".concat(t.sub.toFixed(3), "em"),
          fontWeight: 700,
          letterSpacing: "".concat(x.vb, "em")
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
      fontSize: "22px"
    },
    children: [o(i("to", n), u.top, !0), (0, U.jsx)("span", {
      style: {
        display: "flex"
      },
      children: (0, U.jsx)("span", {
        style: {
          display: "inline-block",
          lineHeight: 1,
          fontWeight: 800,
          letterSpacing: "".concat(x.LD, "em"),
          color: t,
          WebkitTextStroke: "".concat(x.cE, " ").concat(t),
          filter: (0, x.Km)(t)
        },
        children: "Understand"
      })
    }), o((0, U.jsxs)(U.Fragment, {
      children: [i("your", n), (0, U.jsx)("span", {
        style: {
          marginLeft: "0.24em"
        },
        children: i("value", t, !0)
      })]
    }), u.bottom, !1)]
  });
}
