/**
 * WhiteStair reference source extracted from:
 * https://whitestair.com/static/js/main.9b3c493f.js
 * Webpack module: 4153
 * Generated: 2026-12-15T11:53:35.916Z
 *
 * This is de-minified reference code. Production names remain minified because the
 * deployed site does not publish source maps. Review licensing before redistribution.
 * Contains the seeded ransom-note font, color, rotation, scale, and torn-paper helpers.
 */

const webpackModule = {
4153(e, t, n) {
  n.d(t, {
    NT: () => C,
    Ue: () => s
  });
  var u = n(7051),
    r = (n(9950), n(2955)),
    i = n(9050),
    o = n(1573),
    a = n(4414);
  const s = ["Anton", "Archivo Black", "Bebas Neue", "Alfa Slab One", "Bangers", "Passion One", "Righteous", "Playfair Display", "Luckiest Guy", "Permanent Marker", "Fontdiner Swanky", "Passero One", "Galindo", "Oswald"],
    l = ["#FFFFFF", "#F4ECD8", "#E8DCC4", "#1A1A1A", "#C21807", "#D32F2F", "#E65100", "#F57C00", "#1565C0", "#512DA8", "#2E7D32", "#FBC02D", "#6D4C41", "#E0E0E0"],
    c = new Set(["#FFFFFF", "#F4ECD8", "#E8DCC4", "#E0E0E0", "#FBC02D"]),
    D = ["#1A1A1A", "#000080", "#800000", "#0B3D0B", "#3E2723"],
    d = e => {
      let t = 2166136261;
      const n = String(e);
      for (let u = 0; u < n.length; u += 1) t ^= n.charCodeAt(u), t = Math.imul(t, 16777619) >>> 0;
      return t >>> 0;
    },
    h = (e, t) => t[Math.floor(e() * t.length)],
    F = (e, t, n) => e() * (n - t) + t;
  function p(e) {
    const t = (e => {
        let t = e >>> 0;
        return () => {
          t |= 0, t = t + 1831565813 | 0;
          let e = Math.imul(t ^ t >>> 15, 1 | t);
          return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
        };
      })(d(e)),
      n = h(t, l),
      u = c.has(n) ? t() > .78 ? h(t, D) : "#1A1A1A" : "#FFFFFF",
      r = h(t, s),
      i = F(t, -8, 8),
      o = F(t, .86, 1.16),
      a = F(t, .04, .13),
      p = () => F(t, 0, 4).toFixed(2);
    return {
      bg: n,
      color: u,
      font: r,
      rot: i,
      scale: o,
      padX: F(t, .12, .3),
      padY: a,
      clip: "polygon(".concat(p(), "% ").concat(p(), "%, ").concat((100 - p()).toFixed(2), "% ").concat(p(), "%, ") + "".concat((100 - p()).toFixed(2), "% ").concat((100 - p()).toFixed(2), "%, ").concat(p(), "% ").concat((100 - p()).toFixed(2), "%)")
    };
  }
  const f = function (e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: (0, r.oc)("'".concat(e.font, "', Impact, sans-serif")),
      fontSize: "".concat(e.scale, "em"),
      lineHeight: t ? 1.55 : 1,
      padding: t ? "".concat(e.padY + .1, "em ").concat(e.padX, "em") : "".concat(e.padY, "em ").concat(e.padX, "em"),
      backgroundColor: e.bg,
      color: e.color,
      WebkitTextFillColor: e.color,
      transform: "rotate(".concat(e.rot.toFixed(2), "deg)"),
      clipPath: e.clip,
      WebkitClipPath: e.clip,
      boxShadow: "0.04em 0.06em 0.05em rgba(0,0,0,0.35)",
      whiteSpace: "nowrap"
    };
  };
  function m(e) {
    let t = e.char,
      n = e.seedKey,
      r = e.animate,
      i = e.popDelay;
    const s = (0, o.sp)(t);
    if (!(0, o.KK)(t)) return (0, a.jsx)("span", {
      style: {
        display: "inline-block",
        color: "#FFFFFF",
        padding: "0 0.05em",
        fontWeight: 700
      },
      children: t
    });
    if (r) {
      const e = d("".concat(n, "~p")) % 5;
      return (0, a.jsxs)("span", {
        style: {
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0.07em 0.05em"
        },
        children: [(0, a.jsx)("span", {
          "aria-hidden": "true",
          style: (0, u.A)((0, u.A)({}, f(p("".concat(n, "#0")), s)), {}, {
            visibility: "hidden"
          }),
          children: t
        }), Array.from({
          length: 5
        }).map((u, r) => {
          const i = (r + e) % 5;
          return (0, a.jsx)("span", {
            className: "ransom-flip-variant",
            style: {
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              animationDelay: "".concat((1 * i / 5).toFixed(3), "s")
            },
            children: (0, a.jsx)("span", {
              style: f(p("".concat(n, "#").concat(r)), s),
              children: t
            })
          }, r);
        })]
      });
    }
    return (0, a.jsx)("span", {
      className: "ransom-pop",
      style: {
        display: "inline-block",
        margin: "0.07em 0.05em",
        animationDelay: "".concat(i.toFixed(3), "s")
      },
      children: (0, a.jsx)("span", {
        style: f(p(n), s),
        children: t
      })
    });
  }
  function g(e) {
    let t = e.line,
      n = e.animate,
      u = e.baseIdx,
      r = e.seed,
      o = e.fullText,
      s = u;
    return (0, a.jsx)("span", {
      style: {
        display: "flex",
        flexWrap: "nowrap",
        justifyContent: "center",
        alignItems: "center",
        gap: "0.05em 0.16em",
        whiteSpace: "nowrap"
      },
      children: t.split(/\s+/).filter(Boolean).map((e, t) => (0, a.jsx)("span", {
        style: {
          display: "flex",
          flexWrap: "nowrap",
          alignItems: "center"
        },
        children: (0, i.p$)(e).map((e, t) => {
          const u = s;
          return s += 1, (0, a.jsx)(m, {
            char: e,
            seedKey: "".concat(o, "#").concat(u, "#").concat(r),
            animate: n,
            popDelay: Math.min(.6, .035 * u)
          }, t);
        })
      }, t))
    });
  }
  function C(e) {
    let t = e.text,
      n = e.animate,
      r = void 0 !== n && n,
      o = e.seed,
      s = void 0 === o ? 0 : o,
      l = e.className,
      c = e.style;
    const D = String(null == t ? "" : t).replace(/\r/g, "").toUpperCase(),
      d = D.replace(/\n/g, " ").trim();
    if (!d) return null;
    const h = D.split("\n").map(e => e.trim()).filter(Boolean);
    let F = 0;
    const p = h.map((e, t) => {
      const n = F;
      return F += (0, i.p$)(e.replace(/\s+/g, "")).length, (0, a.jsx)(g, {
        line: e,
        animate: r,
        baseIdx: n,
        seed: s,
        fullText: d
      }, t);
    });
    return (0, a.jsx)("span", {
      className: l,
      style: (0, u.A)({
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.14em 0",
        lineHeight: 1.05,
        textAlign: "center"
      }, c),
      children: p
    });
  }
}
};
