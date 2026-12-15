/**
 * WhiteStair production renderer branch: tripleColors
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1041516-1042834
 * Condition: b.tripleColors
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.tripleColors) {
  const t = b.tripleColors,
    n = String(e).split("\n").filter(e => void 0 !== e);
  let r = "",
    i = "",
    a = "";
  if (n.length >= 3) {
    var J = [n[0], n[1], n[2]];
    r = J[0], i = J[1], a = J[2];
  } else if (2 === n.length) {
    var ee = (0, l.A)(n, 2);
    r = ee[0], i = ee[1];
  } else 1 === n.length && (i = n[0]);
  const u = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    s = t => (0, It.oc)(u[t], e, b.fontFamily),
    c = (0, zt.sp)(e),
    d = {
      display: "inline-block",
      color: "#FFFFFF",
      WebkitTextFillColor: "#FFFFFF",
      fontSize: "50%",
      fontWeight: 700,
      letterSpacing: "0.04em",
      lineHeight: c ? 1.2 : 1
    };
  return G((0, m.jsxs)("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1,
      gap: c ? "0.1em" : "0.08em"
    },
    children: [r ? (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({}, d), {}, {
        fontFamily: s(0)
      }, is(b, 0)),
      children: H(r, 0, "tr")
    }) : (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({}, d), {}, {
        visibility: "hidden"
      }),
      children: "\xa0"
    }), (0, m.jsx)("span", {
      style: (0, o.A)({
        display: "inline-block",
        background: t.bg,
        color: t.text,
        WebkitTextFillColor: t.text,
        padding: c ? "0.14em 0.45em" : "0.1em 0.45em",
        fontSize: "1em",
        fontWeight: 900,
        letterSpacing: "-0.02em",
        lineHeight: c ? 1.25 : 1.1,
        fontFamily: s(1)
      }, is(b, 1)),
      children: i ? H(i, 1, "tr") : "\xa0"
    }), a ? (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({}, d), {}, {
        fontFamily: s(2)
      }, is(b, 2)),
      children: H(a, 2, "tr")
    }) : (0, m.jsx)("span", {
      style: (0, o.A)((0, o.A)({}, d), {}, {
        visibility: "hidden"
      }),
      children: "\xa0"
    })]
  }));
}
