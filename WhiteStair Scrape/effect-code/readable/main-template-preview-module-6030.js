/**
 * WhiteStair reference source extracted from:
 * https://whitestair.com/static/js/main.9b3c493f.js
 * Webpack module: 6030
 * Generated: 2026-12-15T11:53:35.001Z
 *
 * This is de-minified reference code. Production names remain minified because the
 * deployed site does not publish source maps. Review licensing before redistribution.
 * Contains the public catalog preview dispatcher and template-specific preview renderers.
 */

const webpackModule = {
6030(e, t, n) {
  n.d(t, {
    NV: () => ne,
    Yn: () => ue,
    iE: () => te,
    lh: () => re
  });
  var u = n(5544),
    r = n(7051),
    i = n(9950),
    o = n(6873),
    a = n(5034),
    s = n(6567),
    l = n(4058),
    c = n(5578),
    D = n(3275),
    d = n(5030),
    h = n(2301),
    F = n(2312),
    p = n(1541),
    f = n(5287),
    m = n(4622),
    g = n(4153),
    C = n(6709),
    E = n(3652),
    A = n(4437),
    y = n(3548),
    b = n(4229),
    x = n(3364),
    B = n(8501),
    v = n(8356),
    w = n(1662),
    S = n(4654),
    k = n(9920),
    _ = n(9050),
    T = n(626),
    I = n(9004),
    P = n(8181),
    N = n(9858),
    z = n(8214),
    M = n(9020),
    j = n(119),
    R = n(9892),
    L = n(4052),
    U = n(4414);
  const O = (e, t) => {
      const n = .15 * (e.fontBorderWidth || 0);
      let u = "",
        i = "0";
      if (e.hasBackground) n > 0 && (i = "".concat(n, "px ").concat(e.fontBorderColor || "#000000")), u = "none";else if (e.glowEffect) {
        const t = e.glowColor || "#8A52BC";
        i = "0.15px ".concat(t), u = "\n      0 0 3px ".concat(t, ",\n      0 0 6px ").concat(t, ",\n      0 0 9px ").concat(t, ",\n      0 0 12px ").concat(t, "\n    ");
      } else n > 0 ? (i = "".concat(n, "px ").concat(e.fontBorderColor || "#000000"), u = "1px 1px 2px rgba(0,0,0,0.5)") : (i = "0.3px rgba(0,0,0,0.3)", u = "none");
      const o = null != e.backgroundOpacity ? e.backgroundOpacity : .7,
        a = (e.backgroundColor || "#000000").replace("#", ""),
        s = parseInt(a.substring(0, 2) || "00", 16),
        l = parseInt(a.substring(2, 4) || "00", 16),
        c = parseInt(a.substring(4, 6) || "00", 16),
        D = (0, r.A)({
          fontFamily: e.fontFamily,
          fontSize: "oneWord" === t ? "16px" : "11px",
          color: e.color,
          fontWeight: e.fontWeight || 600,
          textAlign: "center",
          margin: 0,
          padding: e.hasBackground ? "4px 8px" : "2px 4px",
          backgroundColor: e.hasBackground ? "rgba(".concat(s, ", ").concat(l, ", ").concat(c, ", ").concat(o, ")") : "transparent",
          borderRadius: e.hasBackground ? "4px" : 0,
          display: "inline-block",
          maxWidth: "95%",
          lineHeight: 1.4,
          textShadow: u,
          WebkitTextStroke: i,
          paintOrder: "stroke fill",
          transition: "all 0.1s ease"
        }, e.customCSS && "object" === typeof e.customCSS ? e.customCSS : {});
      if (Array.isArray(e.gradientColors) && e.gradientColors.length >= 2) {
        const t = "vertical" === e.gradientDirection ? "180deg" : "90deg";
        if (D.background = "linear-gradient(".concat(t, ", ").concat(e.gradientColors.join(", "), ")"), D.WebkitBackgroundClip = "text", D.WebkitTextFillColor = "transparent", D.backgroundClip = "text", e.glowEffect) {
          D.WebkitTextStroke = "0";
          const t = e.glowColor || "#FF6A00";
          D.filter = "drop-shadow(0 0 4px ".concat(t, ") drop-shadow(0 0 8px ").concat(t, ")");
        }
      }
      return D;
    },
    W = e => {
      let t = e.theme;
      const n = i.useRef(null),
        u = !!t.estateOverlay,
        r = !!t.oneLineOnly,
        o = t.estateLightColor || j._g,
        a = t.estateDarkColor || j.eE,
        s = t.estateSubColor || j.M_,
        l = t.fontFamily || "Montserrat";
      return (0, i.useEffect)(() => {
        const e = n.current;
        if (!e) return;
        let t = !1;
        const i = () => {
          if (t || !n.current) return;
          const i = 304,
            c = 116;
          e.width !== i && (e.width = i), e.height !== c && (e.height = c);
          const D = e.getContext("2d");
          D.clearRect(0, 0, i, c);
          const d = document.createElement("canvas");
          d.width = i, d.height = c;
          const h = d.getContext("2d"),
            F = h.createLinearGradient(0, 0, i, 0);
          F.addColorStop(0, "#23252b"), F.addColorStop(.45, "#3c3a36"), F.addColorStop(.75, "#b9b2a6"), F.addColorStop(1, "#e6e0d6"), h.fillStyle = F, h.fillRect(0, 0, i, c), h.fillStyle = "rgba(255,255,255,0.07)";
          for (let e = 0; e < 7; e += 1) h.fillRect(47 * e % i, 29 * e % c, 26, 26);
          const p = 44,
            f = (c - (u || r ? 77 : 105.16)) / 2;
          let m = Math.round(p * (u || r ? 1.62 : 1.32));
          const g = e => "900 ".concat(e, "px ").concat(l, ", Montserrat, sans-serif");
          D.font = g(m);
          const C = "Sample",
            E = D.measureText(C).width;
          if (E > 273.6 && E > 0 && (m = Math.max(2, Math.round(m * (273.6 / E)))), D.drawImage(d, 0, 0), (0, j.i6)(D, {
            text: C,
            cx: 152,
            baselineY: Math.round(f + 55.44),
            font: g(m),
            light: (0, j.iV)(o),
            dark: (0, j.iV)(a),
            width: i,
            height: c,
            bolden: u ? .035 * m : 0,
            drawBackground: e => e.drawImage(d, 0, 0)
          }), r) return;
          const A = Math.round(25.52),
            y = u ? f + 22 : f + 77 - .26 * p;
          D.save(), D.font = "".concat(u ? 800 : 400, " ").concat(A, "px Inter, sans-serif"), D.textAlign = "center", D.fillStyle = s, D.shadowColor = "rgba(0,0,0,0.75)", D.shadowBlur = 12, D.shadowOffsetY = 4, D.fillText("text", 152, Math.round(y + .8 * A)), D.restore();
        };
        return i(), document.fonts && document.fonts.ready && document.fonts.ready.then(i, () => {}), () => {
          t = !0;
        };
      }, [u, r, o, a, s, l]), (0, U.jsx)("canvas", {
        ref: n,
        style: {
          display: "block",
          width: "152px",
          height: "58px",
          borderRadius: "6px"
        }
      });
    },
    H = e => {
      let t = e.theme;
      const n = i.useRef(null),
        u = t.estateLightColor || R.eR,
        r = t.estateDarkColor || R.e7,
        o = t.estateSubColor || R.VS,
        a = Array.isArray(t.lineFonts) ? t.lineFonts : [],
        s = a[0] || "Inter",
        l = a[2] || t.fontFamily || "Montserrat";
      return (0, i.useEffect)(() => {
        const e = n.current;
        if (!e) return;
        let t = !1;
        const i = () => {
          if (t || !n.current) return;
          const i = 304,
            a = 116;
          e.width !== i && (e.width = i), e.height !== a && (e.height = a);
          const c = e.getContext("2d");
          c.clearRect(0, 0, i, a);
          const D = document.createElement("canvas");
          D.width = i, D.height = a;
          const d = D.getContext("2d"),
            h = d.createLinearGradient(0, 0, i, 0);
          h.addColorStop(0, "#23252b"), h.addColorStop(.45, "#3c3a36"), h.addColorStop(.75, "#b9b2a6"), h.addColorStop(1, "#e6e0d6"), d.fillStyle = h, d.fillRect(0, 0, i, a), d.fillStyle = "rgba(255,255,255,0.07)";
          for (let e = 0; e < 7; e += 1) d.fillRect(47 * e % i, 29 * e % a, 26, 26);
          c.drawImage(D, 0, 0);
          const F = 28,
            p = Math.round(F * R.Pf),
            f = Math.round(F * R.ou),
            m = Math.round(F * R.M9),
            g = R.O3 * F,
            C = 1.75 * R.M9 / 1.32 * F,
            E = 24.08 + .1 * p,
            A = E + (.88 + R.gx) * F,
            y = E - .72 * p,
            b = (a - (A + (R.hk + .12) * F + .72 * C + .21 * m - y)) / 2 - y,
            x = (e, t, n) => {
              c.save(), c.font = "".concat(n, " ").concat(t, "px ").concat(s, ", Inter, sans-serif");
              const u = c.measureText(e).width;
              return c.restore(), u;
            },
            B = (e, t, n, u, r) => {
              c.save(), c.font = "".concat(n, " ").concat(t, "px ").concat(s, ", Inter, sans-serif"), c.textAlign = "left", c.fillStyle = o, c.shadowColor = "rgba(0,0,0,0.75)", c.shadowBlur = 12, c.shadowOffsetY = 4, c.fillText(e, u, r), c.restore();
            },
            v = E + b;
          B("sample", p, 700, (i - x("sample", p, 700)) / 2, v);
          const w = A + b,
            S = x("text", p, 700),
            k = (i - (S + g + x("in", f, 400))) / 2;
          B("text", p, 700, k, w), B("in", f, 400, k + S + g, w);
          const _ = C,
            T = w + (R.hk + .12) * F,
            I = e => "900 ".concat(e, "px ").concat(l, ", Montserrat, sans-serif"),
            P = "Estate";
          let N = m;
          c.font = I(N);
          const z = c.measureText(P).width;
          z > 256 && z > 0 && (N = Math.max(2, Math.round(N * (256 / z)))), c.font = I(N), (0, j.i6)(c, {
            text: P,
            cx: 152,
            baselineY: Math.round(T + .72 * _),
            font: I(N),
            light: (0, j.iV)(u),
            dark: (0, j.iV)(r),
            width: i,
            height: a,
            bolden: 0,
            drawBackground: e => e.drawImage(D, 0, 0)
          });
        };
        return i(), document.fonts && document.fonts.ready && document.fonts.ready.then(i, () => {}), () => {
          t = !0;
        };
      }, [u, r, o, s, l]), (0, U.jsx)("canvas", {
        ref: n,
        style: {
          display: "block",
          width: "152px",
          height: "58px",
          borderRadius: "6px"
        }
      });
    },
    V = e => {
      let t = e.theme;
      const n = i.useRef(null),
        u = t.estateLightColor || "#FFFF98",
        r = t.estateDarkColor || "#F5C960",
        o = t.estateSubColor || "#FFFFFF",
        a = (Array.isArray(t.lineFonts) ? t.lineFonts : [])[0] || "Poppins",
        s = t.fontFamily || "Montserrat";
      return (0, i.useEffect)(() => {
        const e = n.current;
        if (!e) return;
        let t = !1;
        const i = () => {
          if (t || !n.current) return;
          const i = 304,
            l = 116;
          e.width !== i && (e.width = i), e.height !== l && (e.height = l);
          const c = e.getContext("2d");
          c.clearRect(0, 0, i, l);
          const D = document.createElement("canvas");
          D.width = i, D.height = l;
          const d = D.getContext("2d"),
            h = d.createLinearGradient(0, 0, i, 0);
          h.addColorStop(0, "#23252b"), h.addColorStop(.45, "#3c3a36"), h.addColorStop(.75, "#b9b2a6"), h.addColorStop(1, "#e6e0d6"), d.fillStyle = h, d.fillRect(0, 0, i, l), d.fillStyle = "rgba(255,255,255,0.07)";
          for (let e = 0; e < 7; e += 1) d.fillRect(47 * e % i, 29 * e % l, 26, 26);
          c.drawImage(D, 0, 0);
          const F = e => "900 ".concat(e, "px ").concat(s, ", Montserrat, sans-serif"),
            p = (e, t, n, u) => {
              c.save(), c.font = "400 ".concat(16, "px ").concat(a, ", Poppins, sans-serif"), c.textAlign = u, c.fillStyle = o, c.shadowColor = "rgba(0,0,0,0.75)", c.shadowBlur = 10, c.shadowOffsetY = 3, c.fillText(e, t, n), c.restore();
            },
            f = "fastest";
          c.font = F(48);
          const m = (i - c.measureText(f).width) / 2;
          (0, j.i6)(c, {
            text: f,
            cx: 152,
            baselineY: 60,
            font: F(48),
            light: (0, j.iV)(u),
            dark: (0, j.iV)(r),
            width: i,
            height: l,
            bolden: 0,
            drawBackground: e => e.drawImage(D, 0, 0)
          }), p("one of the", m + 8, 28.32, "left");
          const g = "cities",
            C = document.createElement("canvas");
          C.width = i, C.height = l;
          const E = C.getContext("2d");
          E.font = F(32), E.textAlign = "center", E.lineJoin = "round", E.lineWidth = 3.2, E.strokeStyle = u, E.strokeText(g, 152, 106), E.globalCompositeOperation = "destination-out", E.fillStyle = "#000", E.fillText(g, 152, 106), c.drawImage(C, 0, 0), c.font = F(32);
          p("growing", 152 + c.measureText(g).width / 2 - 4, 82.32, "right");
        };
        return i(), document.fonts && document.fonts.ready && document.fonts.ready.then(i, () => {}), () => {
          t = !0;
        };
      }, [u, r, o, a, s]), (0, U.jsx)("canvas", {
        ref: n,
        style: {
          display: "block",
          width: "152px",
          height: "58px",
          borderRadius: "6px"
        }
      });
    },
    q = e => {
      let t = e.theme,
        n = e.isActive,
        u = e.animFrame;
      const r = i.useRef(null),
        o = t.estateLightColor || L.QJ,
        a = t.estateDarkColor || L.mu,
        s = t.estateSubColor || L.FE,
        l = t.fontFamily || "Montserrat",
        c = n ? u % 3 : 0;
      return (0, i.useEffect)(() => {
        const e = r.current;
        if (!e) return;
        let t = !1;
        const n = () => {
          if (t || !r.current) return;
          const n = 304,
            u = 116;
          e.width !== n && (e.width = n), e.height !== u && (e.height = u);
          const i = e.getContext("2d");
          i.clearRect(0, 0, n, u);
          const D = document.createElement("canvas");
          D.width = n, D.height = u;
          const d = D.getContext("2d"),
            h = d.createLinearGradient(0, 0, n, 0);
          h.addColorStop(0, "#23252b"), h.addColorStop(.45, "#3c3a36"), h.addColorStop(.75, "#b9b2a6"), h.addColorStop(1, "#e6e0d6"), d.fillStyle = h, d.fillRect(0, 0, n, u), d.fillStyle = "rgba(255,255,255,0.07)";
          for (let e = 0; e < 7; e += 1) d.fillRect(47 * e % n, 29 * e % u, 26, 26);
          i.drawImage(D, 0, 0);
          const F = (e, t, n, u, r) => {
              i.save(), i.font = "".concat(n, " ").concat(t, "px '").concat(L.sX, "', Inter, sans-serif"), i.textAlign = "center", i.fillStyle = s, i.shadowColor = "rgba(0,0,0,0.75)", i.shadowBlur = 12, i.shadowOffsetY = 4, i.fillText(e, u, r), i.restore();
            },
            p = (e, t, r, s) => {
              const c = "900 ".concat(t, "px ").concat(l, ", Montserrat, sans-serif");
              i.font = c;
              let d = t;
              const h = i.measureText(e).width;
              h > 264 && h > 0 && (d = Math.max(2, Math.round(d * (264 / h)))), (0, j.i6)(i, {
                text: e,
                cx: r,
                baselineY: s,
                font: "900 ".concat(d, "px ").concat(l, ", Montserrat, sans-serif"),
                light: (0, j.iV)(o),
                dark: (0, j.iV)(a),
                width: n,
                height: u,
                bolden: 0,
                drawBackground: e => e.drawImage(D, 0, 0)
              });
            },
            f = Math.round(26 * L.jB),
            m = Math.round(26 * L.t0),
            g = Math.round(26 * L.p0);
          1 === c ? p("word", Math.round(35.1), 152, 66.84) : 2 === c ? (F("some", m, 400, 72.96, 34.8), F("text", m, 400, 231.04, 34.8), p("estate", f, 152, 76.56), F("here", g, 700, 237.12, .93 * u)) : (F("some", m, 400, 72.96, 30.16), F("text", m, 400, 139.84, 30.16), F("here", g, 700, 224.96, .4 * u), p("estate", f, 152, 99.76));
        };
        return n(), document.fonts && document.fonts.ready && document.fonts.ready.then(n, () => {}), () => {
          t = !0;
        };
      }, [o, a, s, l, c]), (0, U.jsx)("canvas", {
        ref: r,
        style: {
          display: "block",
          width: "152px",
          height: "58px",
          borderRadius: "6px"
        }
      });
    },
    G = e => {
      let t = e.theme,
        n = e.isActive,
        u = e.animFrame;
      const r = t.posterHeroColor || D.Xp,
        i = t.posterSubColor || D.lE,
        o = t.posterBoxColor || D.Kp,
        a = t.posterBoxTextColor || (0, D.pG)(o),
        s = n ? u % 4 : 0,
        l = "drop-shadow(0 1px 2px rgba(0,0,0,0.7))",
        c = (e, t) => (0, U.jsx)("span", {
          style: {
            display: "inline-block",
            fontFamily: "'".concat(D.lV, "', sans-serif"),
            fontWeight: 400,
            fontSize: "".concat(t, "px"),
            lineHeight: .9,
            color: r,
            WebkitTextFillColor: r,
            textTransform: "uppercase",
            transform: "scaleY(".concat(D.pV, ")"),
            filter: l,
            margin: "".concat(Math.round(.1 * t), "px 0"),
            whiteSpace: "nowrap"
          },
          children: e
        }),
        d = e => (0, U.jsx)("span", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            gap: "6px",
            width: "100%"
          },
          children: e.map(e => (0, U.jsx)("span", {
            style: {
              fontFamily: "'".concat(D.D6, "', sans-serif"),
              fontWeight: 700,
              fontSize: "8px",
              color: i,
              filter: l
            },
            children: e
          }, e))
        }),
        h = (e, t) => (0, U.jsx)("span", {
          style: {
            display: "inline-block",
            background: o,
            color: a,
            WebkitTextFillColor: a,
            fontFamily: "'".concat(D.KZ, "', sans-serif"),
            fontWeight: 600,
            fontSize: "".concat(t, "px"),
            padding: "1px 5px",
            lineHeight: 1.15,
            whiteSpace: "nowrap"
          },
          children: e
        }),
        F = {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          lineHeight: 1
        };
      return 1 === s ? (0, U.jsx)("span", {
        style: F,
        children: h("Kaha se sikhna hai?", 10)
      }) : 2 === s ? (0, U.jsxs)("span", {
        style: F,
        children: [d(["agar", "tum", "serious"]), c("Editing", 26)]
      }) : 3 === s ? (0, U.jsxs)("span", {
        style: F,
        children: [c("Practice", 26), h("Karoge", 9)]
      }) : (0, U.jsxs)("span", {
        style: F,
        children: [d(["or kis", "order", "mai"]), c("Skill Build", 22), d(["karni", "hai"])]
      });
    },
    K = e => {
      let t = e.theme,
        n = e.isActive,
        u = e.animFrame;
      const r = t.simpleBoxColor || c.nB,
        i = t.simpleBoxTextColor || (0, c.Cx)(r),
        o = t.simpleTextColor || c.J$,
        a = t.simpleBoldWeight || c.wX,
        s = n ? u % 3 : 0,
        l = 15,
        D = "'".concat(t.fontFamily || c.xi, "', sans-serif"),
        d = (e, t) => (0, U.jsx)("span", {
          style: {
            fontFamily: D,
            fontWeight: c.i2,
            fontSize: "".concat(Math.round(l * t), "px"),
            letterSpacing: c.OA,
            whiteSpace: "nowrap",
            lineHeight: 1,
            color: o,
            WebkitTextFillColor: o,
            textShadow: "0 1px 4px rgba(0,0,0,0.7)"
          },
          children: e
        }),
        h = (e, t, n) => (0, U.jsx)("span", {
          style: {
            fontFamily: D,
            fontWeight: a,
            fontSize: "".concat(Math.round(l * t), "px"),
            letterSpacing: c.vd,
            whiteSpace: "nowrap",
            lineHeight: 1,
            color: n,
            WebkitTextFillColor: n,
            textShadow: "0 1px 4px rgba(0,0,0,0.7)"
          },
          children: e
        }),
        F = (e, t) => (0, U.jsx)("span", {
          style: {
            display: "inline-block",
            background: r,
            padding: "".concat(c.Mw, "em ").concat(c.HK, "em"),
            borderRadius: "".concat(c.v8, "em"),
            fontFamily: D,
            fontWeight: a,
            fontSize: "".concat(Math.round(l * t), "px"),
            letterSpacing: c.vd,
            whiteSpace: "nowrap",
            lineHeight: 1,
            color: i,
            WebkitTextFillColor: i
          },
          children: e
        }),
        p = {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          lineHeight: 1
        };
      return 1 === s ? (0, U.jsxs)("div", {
        style: p,
        children: [(0, U.jsx)("span", {
          style: {
            marginBottom: "".concat(c._o * l, "px")
          },
          children: d("valuable content gets", c.vu)
        }), h("Followers", c.aR, (0, c.FX)(r))]
      }) : 2 === s ? (0, U.jsxs)("div", {
        style: {
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center"
        },
        children: [(0, U.jsx)("span", {
          style: {
            gridRow: 1,
            gridColumn: 2,
            justifySelf: "center",
            marginBottom: "".concat(c.i4 * l, "px")
          },
          children: d("most", c.iI)
        }), (0, U.jsx)("span", {
          style: {
            gridRow: 2,
            gridColumn: "1 / 3",
            justifySelf: "end",
            marginBottom: "".concat(c.i4 * l, "px")
          },
          children: h("millions", c.Rt, o)
        }), (0, U.jsx)("span", {
          style: {
            gridRow: 3,
            gridColumn: 3,
            justifySelf: "start",
            marginLeft: "".concat(c.B3 * l, "px")
          },
          children: F("of", c.ES)
        })]
      }) : (0, U.jsxs)("div", {
        style: p,
        children: [(0, U.jsx)("span", {
          style: {
            marginBottom: "".concat(c.fo * l, "px")
          },
          children: d("stop trying to", c.uh)
        }), F("Go Viral", c.Yr)]
      });
    },
    Y = e => {
      let t = e.theme,
        n = e.isActive,
        u = e.animFrame;
      const i = (0, s.lb)(t.dynCreatorGradFrom, t.dynCreatorGradTo, t.dynCreatorColor || l.rX),
        o = i.from,
        a = i.to,
        c = t.dynCreatorSubColor || l.WY,
        D = (0, s.EH)(o, a),
        d = n ? u % 4 : 0,
        h = (e, n) => (0, U.jsx)("span", {
          style: (0, r.A)({
            fontFamily: "'".concat(t.fontFamily || s.jh, "', sans-serif"),
            fontWeight: s.WI,
            fontSize: "".concat(n, "px"),
            letterSpacing: "-0.02em",
            textTransform: "capitalize",
            whiteSpace: "nowrap",
            padding: "0 3px",
            textShadow: (0, s.JC)(o, a),
            backgroundImage: (0, s.i4)(o, a),
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent"
          }, (0, s.kB)((0, r.A)((0, r.A)({}, l.V7), {}, {
            x: 0
          }))),
          children: e
        }),
        F = (e, t, n) => (0, U.jsx)("span", {
          style: (0, r.A)({
            fontFamily: "'Great Vibes', cursive",
            fontWeight: s.Ly,
            fontSize: "".concat(t, "px"),
            whiteSpace: "nowrap",
            textTransform: "capitalize"
          }, n ? (0, r.A)({
            textShadow: (0, s.JC)(o, a),
            backgroundImage: (0, s.i4)(o, a),
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent"
          }, (0, s.kB)(l.uD)) : {
            color: c,
            WebkitTextFillColor: c,
            textShadow: (0, s.Y3)(c, D)
          }),
          children: e
        }),
        p = (e, t) => (0, U.jsx)("span", {
          style: {
            fontFamily: "'".concat(l.HP, "', sans-serif"),
            fontWeight: l.mw,
            fontSize: "".concat(Math.round(15 * t), "px"),
            letterSpacing: l.lS,
            whiteSpace: "nowrap",
            color: l.JZ,
            WebkitTextFillColor: l.JZ,
            textShadow: "0 1px 4px rgba(0,0,0,0.7)"
          },
          children: e
        }),
        f = {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          lineHeight: 1
        };
      let m;
      return m = 1 === d ? (0, U.jsxs)("div", {
        style: f,
        children: [p("what", l.Kf), F("Makes It", 22, !0), (0, U.jsxs)("div", {
          style: {
            display: "flex",
            gap: "".concat(15 * l.qK, "px")
          },
          children: [p("so", l.Kf), p("good", l.Kf)]
        })]
      }) : 2 === d ? p("word", l.Ei) : 3 === d ? (0, U.jsxs)("div", {
        style: f,
        children: [h("What\u2019s The", 19), (0, U.jsx)("span", {
          style: {
            marginTop: "-10px"
          },
          children: F("Real Difference Here", 21, !1)
        })]
      }) : (0, U.jsxs)("div", {
        style: f,
        children: [h("What\u2019s The Real", 17), (0, U.jsx)("span", {
          style: {
            marginTop: "-9px"
          },
          children: F("Difference", 24, !1)
        })]
      }), (0, U.jsx)("div", {
        style: {
          width: "152px",
          height: "58px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden"
        },
        children: m
      });
    },
    Q = e => {
      let t = e.theme,
        n = e.isActive,
        u = e.animFrame;
      const i = t.color || d.bG,
        o = n ? u % 4 : 0,
        a = (e, t, n) => (0, U.jsx)("span", {
          style: (0, r.A)({
            fontFamily: "'".concat(d.Vg, "', sans-serif"),
            fontWeight: d.Km,
            fontSize: "".concat(Math.round(15 * t), "px"),
            letterSpacing: d.N4,
            color: i,
            WebkitTextFillColor: i,
            whiteSpace: "nowrap",
            lineHeight: 1.06,
            textShadow: "0 1px 4px rgba(0,0,0,0.7)"
          }, n),
          children: e
        }),
        s = {
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        },
        l = {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          width: 0,
          minWidth: "100%"
        };
      let c;
      return c = 1 === o ? a("word", d.vz) : 2 === o ? (0, U.jsxs)("div", {
        style: s,
        children: [(0, U.jsxs)("div", {
          style: {
            display: "flex"
          },
          children: [a("some"), (0, U.jsx)("span", {
            style: {
              width: "".concat(15 * d.Q8, "px")
            }
          }), a("text", d.vz)]
        }), (0, U.jsxs)("div", {
          style: (0, r.A)((0, r.A)({}, s), {}, {
            marginTop: "4px"
          }),
          children: [a("here", d.vz), a("right", d.vz), a("now", d.vz)]
        })]
      }) : 3 === o ? (0, U.jsxs)("div", {
        style: {
          display: "inline-grid",
          gridTemplateColumns: "max-content",
          justifyItems: "stretch"
        },
        children: [(0, U.jsx)("span", {
          style: {
            textAlign: "center"
          },
          children: a("some", d.vz)
        }), (0, U.jsx)("span", {
          style: {
            textAlign: "center"
          },
          children: a("headline", d.Ct)
        }), (0, U.jsxs)("span", {
          style: l,
          children: [a("text", d.wG), a("now", d.wG)]
        })]
      }) : (0, U.jsxs)("div", {
        style: s,
        children: [a("classic", d.HJ), (0, U.jsxs)("div", {
          style: {
            display: "inline-grid",
            gridTemplateColumns: "max-content",
            justifyItems: "stretch",
            marginTop: "3px"
          },
          children: [(0, U.jsx)("span", {
            style: {
              textAlign: "center"
            },
            children: a("some", d.wG)
          }), (0, U.jsx)("span", {
            style: {
              textAlign: "center"
            },
            children: a("headline", d.vz)
          }), (0, U.jsxs)("span", {
            style: l,
            children: [a("text", d.wG), a("now", d.wG)]
          })]
        })]
      }), (0, U.jsx)("div", {
        style: {
          width: "152px",
          height: "58px",
          borderRadius: "6px",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(100deg, #23252b, #3c3a36 45%, #6b6a63 75%, #8d8779)"
        },
        children: c
      });
    },
    X = e => {
      let t = e.theme,
        n = e.isActive,
        u = e.animFrame;
      const i = t.doctorInk || t.color || h.iB,
        o = t.doctorBox || h.go,
        a = n ? u % 4 : 0,
        s = (e, t, n) => {
          const u = "rev" === n ? o : i,
            a = "rev" === n ? i : o;
          return (0, U.jsx)("span", {
            style: (0, r.A)({
              fontFamily: "'".concat(h.EY, "', sans-serif"),
              fontSize: "".concat(Math.round(15 * t), "px"),
              letterSpacing: h.oG,
              lineHeight: .96,
              whiteSpace: "nowrap",
              display: "inline-block"
            }, "main" === n ? {
              color: i,
              WebkitTextFillColor: i
            } : {
              color: u,
              WebkitTextFillColor: u,
              background: a,
              borderRadius: h.jR,
              padding: "1px 3px"
            }),
            children: (0, U.jsx)("span", {
              style: {
                display: "inline-block",
                transform: "scaleY(".concat(h.Zj, ")")
              },
              children: e
            })
          });
        },
        l = {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "2px"
        },
        c = {
          display: "flex",
          gap: "3px",
          alignItems: "center"
        };
      let D;
      return D = 1 === a ? (0, U.jsxs)("div", {
        style: c,
        children: [s("SOME", .72, "rev"), s("TEXT", .72, "rev")]
      }) : 2 === a ? (0, U.jsxs)("div", {
        style: l,
        children: [s("SOME", .6, "badge"), s("DOCTOR", 1.5, "main"), s("NOW", .6, "rev")]
      }) : 3 === a ? (0, U.jsxs)("div", {
        style: l,
        children: [(0, U.jsxs)("div", {
          style: c,
          children: [s("SOME", .68, "badge"), s("TEXT", .68, "badge")]
        }), (0, U.jsxs)("div", {
          style: c,
          children: [s("RIGHT", .68, "badge"), s("HERE", .68, "badge")]
        })]
      }) : (0, U.jsxs)("div", {
        style: l,
        children: [(0, U.jsxs)("div", {
          style: {
            position: "relative",
            display: "inline-flex"
          },
          children: [s("DOCTOR", 1.55, "main"), (0, U.jsx)("span", {
            style: {
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            },
            children: s("SAYS", .46, "badge")
          })]
        }), (0, U.jsxs)("div", {
          style: c,
          children: [s("IT", .58, "badge"), s("WORKS", .58, "badge")]
        })]
      }), (0, U.jsx)("div", {
        style: {
          width: "152px",
          height: "58px",
          borderRadius: "6px",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: o
        },
        children: D
      });
    },
    $ = e => {
      let t = e.theme,
        n = e.isActive,
        u = e.animFrame;
      const i = n ? u % 4 : 0,
        o = F.Kp.findIndex(e => e.id === t.luxePalette),
        a = o >= 0 ? o : n ? u % F.Kp.length : 3,
        s = "custom" === t.luxePalette && t.luxeLight && t.luxeDark,
        l = {
          stops: [F.IK[0], F.IK[0], F.IK[1]]
        },
        c = s ? {
          stops: [t.luxeLight, t.luxeLight, t.luxeDark]
        } : 0 === i && o < 0 ? l : F.Kp[a],
        D = t.color || "#FFFFFF",
        d = {
          stops: [c.stops[1], (0, F.Gt)(c.stops[2], .1), (0, F.Gt)(c.stops[2], .35)]
        },
        h = (e, t, n, u) => (0, U.jsx)("span", {
          style: (0, r.A)((0, r.A)({
            fontFamily: "'".concat("thin" === n ? F.Vt : F.HS, "', sans-serif"),
            fontWeight: "thin" === n ? 300 : 900,
            fontStyle: "thin" === n || "italic" === n ? "italic" : "normal",
            fontSize: "".concat(t, "px"),
            letterSpacing: "thin" === n ? "0.02em" : F.J3,
            lineHeight: .9,
            whiteSpace: "nowrap",
            display: "inline-block"
          }, "hero" === n || "top" === n ? {
            backgroundImage: (0, F.rZ)("top" === n ? d : c),
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            padding: "0 0.04em"
          } : {
            color: D,
            filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.5))"
          }), u || null),
          children: e
        }),
        p = (e, t) => (0, U.jsxs)("span", {
          style: {
            position: "relative",
            display: "inline-block"
          },
          children: [e, (0, U.jsx)("span", {
            style: {
              position: "absolute",
              right: "-8px",
              bottom: "-2px"
            },
            children: t
          })]
        });
      return 1 === i ? h("sample", 38, "italic", {
        fontWeight: 800
      }) : 2 === i ? (0, U.jsxs)("div", {
        style: {
          display: "inline-flex",
          flexDirection: "column"
        },
        children: [h("this is", 16, "thin", {
          alignSelf: "flex-start",
          marginBottom: "-5px",
          position: "relative",
          zIndex: 1
        }), h("sample", 48, "hero"), h("text now", 16, "thin", {
          alignSelf: "flex-end",
          marginTop: "-8px",
          position: "relative",
          zIndex: 1
        })]
      }) : 3 === i ? (0, U.jsxs)("div", {
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "flex-start"
        },
        children: [p(h("This", 38, "top"), h("is a", 16, "plain", {
          letterSpacing: "0.06em"
        })), (0, U.jsx)("div", {
          style: {
            marginLeft: "16px",
            marginTop: "-4px"
          },
          children: p(h("Sample", 38, "hero"), h("now", 16, "plain", {
            letterSpacing: "0.06em"
          }))
        })]
      }) : p(h("SO FLY", 46, "hero"), h("sellers", 21, "plain", {
        fontWeight: 800
      }));
    },
    J = e => {
      let t = e.theme,
        n = e.isActive,
        u = e.animFrame;
      const i = n ? u % 4 : 0,
        o = t.luxeLight || "#8F86FF",
        a = t.luxeDark || "#1D1A6E",
        s = t.color || "#FFFFFF",
        l = (e, t, n, u) => (0, U.jsx)("span", {
          style: (0, r.A)((0, r.A)({
            fontFamily: "'".concat(F.HS, "', sans-serif"),
            fontWeight: "thin" === n ? 300 : "hero" === n ? 900 : 700,
            fontSize: "".concat(t, "px"),
            letterSpacing: "hero" === n ? F.J3 : "0",
            lineHeight: .9,
            whiteSpace: "nowrap",
            display: "inline-block",
            position: "relative"
          }, "hero" === n ? {
            backgroundImage: "linear-gradient(180deg, ".concat(o, " 0%, ").concat(a, " 70%)"),
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            padding: "0 0.04em",
            zIndex: 1
          } : {
            color: s,
            filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.5))",
            zIndex: 2
          }), u || null),
          children: e
        }),
        c = function (e) {
          let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "flex-start";
          return (0, U.jsx)("div", {
            style: {
              display: "inline-flex",
              flexDirection: "column",
              alignItems: t
            },
            children: e
          });
        };
      return 1 === i ? c((0, U.jsxs)(U.Fragment, {
        children: [l("the", 20, "thin"), l("moment", 24, "bold", {
          marginLeft: "12px",
          marginTop: "-4px",
          fontWeight: 800
        }), l("you", 16, "bold", {
          alignSelf: "flex-end",
          marginTop: "-3px"
        }), l("walk in", 30, "hero", {
          alignSelf: "center",
          marginTop: "-2px"
        })]
      })) : 2 === i ? l("sample", 30, "thin", {
        fontFamily: "'Plus Jakarta Sans', sans-serif"
      }) : c(3 === i ? (0, U.jsxs)(U.Fragment, {
        children: [l("others", 22, "thin", {
          marginLeft: "6px"
        }), (0, U.jsxs)("div", {
          style: {
            display: "flex",
            alignItems: "baseline",
            marginTop: "-3px"
          },
          children: [l("are", 22, "bold", {
            fontWeight: 600,
            marginRight: "3px"
          }), l("felt", 34, "hero")]
        })]
      }) : (0, U.jsxs)(U.Fragment, {
        children: [l("Some", 18, "thin", {
          marginLeft: "2px",
          marginBottom: "-4px"
        }), l("houses", 40, "hero"), l("seen", 18, "bold", {
          alignSelf: "flex-end",
          marginTop: "-5px"
        })]
      }));
    },
    Z = e => {
      const t = e.theme.color || "#F6EEA4";
      return (0, U.jsxs)("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "18px"
        },
        children: [(0, U.jsx)("span", {
          style: {
            fontFamily: "'Rubik Microbe', cursive",
            fontWeight: 400,
            fontSize: "44px",
            lineHeight: .9,
            letterSpacing: "-0.02em",
            color: t
          },
          children: "BEST"
        }), (0, U.jsx)("span", {
          style: {
            fontFamily: "'Bodoni Moda', serif",
            fontWeight: 900,
            WebkitTextStroke: "0.018em ".concat(t),
            fontSize: "17px",
            lineHeight: 1,
            color: t
          },
          children: "your IDEAS"
        })]
      });
    },
    ee = e => {
      let t = e.theme;
      if ("shadow3d" === t.scriptMixVariant) {
        const e = [1, 2, 3, 4, 5].map(e => "".concat(e, "px ").concat(e, "px 0 #9c8a00")).join(", ");
        return (0, U.jsxs)("div", {
          style: {
            position: "relative",
            display: "inline-flex",
            paddingBottom: "12px"
          },
          children: [(0, U.jsx)("span", {
            style: {
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 900,
              fontSize: "36px",
              lineHeight: 1,
              color: "#FFFF1A",
              textShadow: e
            },
            children: "Epic"
          }), (0, U.jsx)("span", {
            style: {
              position: "absolute",
              right: "-10px",
              bottom: 0,
              transform: "rotate(-2deg)",
              fontFamily: "'Shadows Into Light Two', cursive",
              fontSize: "18px",
              color: "#FFFFFF",
              textShadow: "1px 1px 0 #111, 2px 2px 0 #111, 3px 3px 0 #111"
            },
            children: "3D style"
          })]
        });
      }
      if ("scribble" === t.scriptMixVariant) {
        const e = t.scriptMixAccent || "#F4A12E",
          n = {
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 600,
            fontSize: "13px",
            lineHeight: 1,
            color: t.color || "#FFFFFF",
            position: "relative",
            zIndex: 2
          };
        return (0, U.jsxs)("div", {
          style: {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center"
          },
          children: [(0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, n), {}, {
              marginBottom: "-6px"
            }),
            children: "this is"
          }), (0, U.jsx)("span", {
            style: {
              fontFamily: "'Kaushan Script', cursive",
              fontSize: "40px",
              lineHeight: 1,
              color: e,
              WebkitTextStroke: "0.5px ".concat(e),
              transform: "rotate(-4deg) scale(0.86, 1.16)"
            },
            children: "sample"
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, n), {}, {
              marginTop: "-6px"
            }),
            children: "text"
          })]
        });
      }
      const n = t.color || "#FFFFFF",
        u = t.scriptMixAccent || "#FCE319";
      return (0, U.jsxs)("div", {
        style: {
          position: "relative",
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "flex-start",
          paddingBottom: "10px"
        },
        children: [(0, U.jsx)("span", {
          style: {
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 900,
            fontSize: "14px",
            lineHeight: 1,
            color: u
          },
          children: "this is"
        }), (0, U.jsx)("span", {
          style: {
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 900,
            fontSize: "32px",
            lineHeight: .9,
            letterSpacing: "-0.05em",
            color: n
          },
          children: "sample"
        }), (0, U.jsx)("span", {
          style: {
            fontFamily: "'Italianno', cursive",
            fontSize: "46px",
            lineHeight: .5,
            marginLeft: "14px",
            color: n,
            filter: "drop-shadow(0 3px 5px rgba(0,0,0,0.6))"
          },
          children: "text"
        })]
      });
    },
    te = (e, t, n, u) => {
      const i = "this is sample text now".split(" "),
        l = "uppercase" === (e.textCase || "").toLowerCase() || e.customCSS && "uppercase" === e.customCSS.textTransform,
        c = e => l ? e.toUpperCase() : e,
        D = t ? n % i.length : 0;
      if (e.dynDoctor) return (0, U.jsx)(X, {
        theme: e,
        isActive: t,
        animFrame: n
      });
      if (e.dynLuxe && "villa" === e.luxeVariant) return (0, U.jsx)(J, {
        theme: e,
        isActive: t,
        animFrame: n
      });
      if (e.dynLuxe) return (0, U.jsx)($, {
        theme: e,
        isActive: t,
        animFrame: n
      });
      if (e.gilded) return (0, U.jsx)(Z, {
        theme: e
      });
      if (e.scriptMix) return (0, U.jsx)(ee, {
        theme: e
      });
      if (e.dynCreator) return (0, U.jsx)(Y, {
        theme: e,
        isActive: t,
        animFrame: n
      });
      if (e.dynPoster) return (0, U.jsx)(G, {
        theme: e,
        isActive: t,
        animFrame: n
      });
      if (e.dynSimple) return (0, U.jsx)(K, {
        theme: e,
        isActive: t,
        animFrame: n
      });
      if (e.dynClassic) return (0, U.jsx)(Q, {
        theme: e,
        isActive: t,
        animFrame: n
      });
      if (e.dynEstate) return (0, U.jsx)(q, {
        theme: e,
        isActive: t,
        animFrame: n
      });
      if (e.estateFlash) return (0, U.jsx)(V, {
        theme: e
      });
      if (e.estateTri) return (0, U.jsx)(H, {
        theme: e
      });
      if (e.estate) return (0, U.jsx)(W, {
        theme: e
      });
      if (e.gamer) {
        const t = (0, P.SG)(e, "chip", 0);
        return (0, U.jsx)("div", {
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "30px"
          },
          children: (0, U.jsx)(P.RD, {
            text: "Clutch",
            palette: t
          })
        });
      }
      if (e.spark) {
        const t = e.sparkColor || "#9EFF12",
          n = (0, I.QO)(t),
          u = (0, I.nX)(t),
          i = e.sparkSubColor || "#FFFFFF",
          o = {
            fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
            fontWeight: 600,
            fontSize: "15px",
            whiteSpace: "nowrap",
            color: i,
            WebkitTextFillColor: i,
            filter: (0, I._7)()
          };
        return (0, U.jsxs)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: .72
          },
          children: [(0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, o), {}, {
              position: "relative",
              zIndex: 1,
              marginBottom: "-5px"
            }),
            children: "and i'll"
          }), (0, U.jsx)("span", {
            style: {
              fontFamily: "'".concat(e.fontFamily || "Playfair Display", "', Georgia, serif"),
              fontWeight: 900,
              fontSize: "26px",
              whiteSpace: "nowrap",
              padding: "0 3px",
              position: "relative",
              zIndex: 3,
              filter: u,
              letterSpacing: "-0.02em",
              backgroundImage: n,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent"
            },
            children: "send it"
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, o), {}, {
              position: "relative",
              zIndex: 1,
              marginTop: "-4px"
            }),
            children: "your way"
          })]
        });
      }
      if (e.crazy2) {
        const t = e.crazy2Color || T.il,
          n = e.crazy2SubColor || T.JJ,
          u = 21,
          i = "'".concat(e.fontFamily || "Montserrat", "', 'Arial Black', sans-serif"),
          o = (e, t) => ({
            fontFamily: i,
            fontWeight: 800,
            fontSize: "1em",
            lineHeight: .68,
            letterSpacing: "-0.03em",
            whiteSpace: "nowrap",
            textTransform: "lowercase",
            color: e,
            WebkitTextFillColor: e,
            textShadow: (0, T.Fl)(e, t)
          }),
          a = {
            display: "block",
            whiteSpace: "nowrap",
            lineHeight: .68,
            marginBottom: "0.06em"
          };
        return (0, U.jsxs)("div", {
          style: {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            lineHeight: .72,
            textAlign: "center",
            fontSize: "".concat(u, "px")
          },
          children: [(0, U.jsx)("span", {
            style: a,
            children: (0, U.jsx)("span", {
              style: o(n, !1),
              children: "six"
            })
          }), (0, U.jsx)("span", {
            style: a,
            children: (0, U.jsx)("span", {
              style: o(t, !0),
              children: "checks"
            })
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, a), {}, {
              marginBottom: 0
            }),
            children: (0, U.jsx)("span", {
              style: o(n, !1),
              children: "only"
            })
          })]
        });
      }
      if (e.crazy) {
        const t = e.crazyColor || "#FF8F00",
          n = (0, k.R1)("Single", t, e.crazyShineColor || null),
          u = (0, k.xW)(t),
          r = e.crazySubColor || "#FFFFFF",
          i = 16,
          o = "'".concat(e.fontFamily || "Montserrat", "', 'Arial Black', sans-serif"),
          a = {
            fontFamily: o,
            fontWeight: 700,
            fontStyle: "italic",
            fontSize: "0.94em",
            lineHeight: 1,
            letterSpacing: "-0.015em",
            whiteSpace: "nowrap",
            color: r,
            WebkitTextFillColor: r,
            textShadow: "0 2px 4px rgba(0,0,0,0.95)"
          },
          s = {
            fontFamily: o,
            fontWeight: 800,
            fontSize: "1.95em",
            lineHeight: .92,
            letterSpacing: "-0.055em",
            whiteSpace: "nowrap",
            backgroundImage: n,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            filter: u,
            padding: "0 0.12em",
            paddingBottom: "0.16em",
            marginBottom: "-0.16em"
          };
        return (0, U.jsxs)("div", {
          style: {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            lineHeight: .66,
            textAlign: "center",
            fontSize: "".concat(i, "px")
          },
          children: [(0, U.jsx)("span", {
            style: {
              display: "block",
              whiteSpace: "nowrap",
              position: "relative",
              zIndex: 1,
              marginBottom: "-0.32em"
            },
            children: (0, U.jsx)("span", {
              style: a,
              children: "Every"
            })
          }), (0, U.jsx)("span", {
            style: {
              display: "block",
              whiteSpace: "nowrap",
              position: "relative",
              zIndex: 3
            },
            children: (0, U.jsx)("span", {
              style: s,
              children: "Single"
            })
          }), (0, U.jsx)("span", {
            style: {
              display: "block",
              whiteSpace: "nowrap",
              position: "relative",
              zIndex: 1,
              marginTop: "-0.32em"
            },
            children: (0, U.jsx)("span", {
              style: a,
              children: "Day"
            })
          })]
        });
      }
      if (e.creator4) {
        const t = (0, s.lb)(e.creator4GradFrom, e.creator4GradTo, e.creator4Color || s.JZ),
          n = t.from,
          u = t.to,
          i = e.creator4SubColor || s.yH;
        return (0, U.jsxs)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: 1
          },
          children: [(0, U.jsx)("span", {
            style: (0, r.A)({
              fontFamily: "'".concat(e.fontFamily || s.jh, "', sans-serif"),
              fontWeight: s.WI,
              fontSize: "20px",
              letterSpacing: "-0.02em",
              textTransform: "capitalize",
              whiteSpace: "nowrap",
              padding: "0 3px",
              textShadow: (0, s.JC)(n, u),
              backgroundImage: (0, s.i4)(n, u),
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent"
            }, (0, s.kB)((0, r.A)((0, r.A)({}, s.kX), {}, {
              x: 0
            }))),
            children: "What's The"
          }), (0, U.jsx)("span", {
            style: {
              fontFamily: "'Great Vibes', cursive",
              fontWeight: s.Ly,
              fontSize: "26px",
              whiteSpace: "nowrap",
              textTransform: "capitalize",
              marginTop: "-11px",
              color: i,
              WebkitTextFillColor: i,
              textShadow: (0, s.Y3)(i, (0, s.EH)(n, u))
            },
            children: "Difference"
          })]
        });
      }
      if (e.creator3) {
        const t = (0, S.Tf)(e.creator3Color || "#76ff03"),
          n = (0, S.Dy)(e.creator3Color || "#76ff03");
        return (0, U.jsxs)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: 1
          },
          children: [(0, U.jsx)("span", {
            style: {
              fontFamily: "'".concat(e.fontFamily || "Playfair Display", "', 'Times New Roman', serif"),
              fontWeight: 900,
              fontSize: "25px",
              whiteSpace: "nowrap",
              padding: "0 3px",
              filter: n,
              backgroundImage: t,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent"
            },
            children: "captions"
          }), (0, U.jsx)("span", {
            style: {
              fontFamily: "'Allura', cursive",
              fontSize: "19px",
              whiteSpace: "nowrap",
              marginTop: "-10px",
              backgroundImage: "linear-gradient(180deg, #ffffff 0%, #d0d0d0 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              filter: "drop-shadow(1px 1px 2px rgba(0,0,0,0.8))"
            },
            children: "styles"
          })]
        });
      }
      if (e.discipline) {
        const t = e.disciplineColor || "#ffffff",
          n = e.disciplineAccent || "#E50012",
          u = (e, n) => ({
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: e,
            fontSize: n,
            color: t,
            WebkitTextFillColor: t,
            textTransform: "lowercase",
            whiteSpace: "nowrap",
            textShadow: "0 1px 3px rgba(0,0,0,0.9)"
          });
        return (0, U.jsxs)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: 1
          },
          children: [(0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, u(700, "9px")), {}, {
              letterSpacing: "-0.03em",
              marginBottom: "-3px"
            }),
            children: "where you"
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, u(800, "27px")), {}, {
              letterSpacing: "-0.05em",
              lineHeight: .85
            }),
            children: "have"
          }), (0, U.jsxs)("span", {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "2px",
              marginTop: "-7px",
              whiteSpace: "nowrap"
            },
            children: [(0, U.jsx)("span", {
              style: {
                fontFamily: "'Alex Brush', cursive",
                fontSize: "29px",
                fontWeight: 500,
                lineHeight: .8,
                color: n,
                WebkitTextFillColor: n,
                filter: "drop-shadow(1px 1px 2px rgba(0,0,0,0.8))"
              },
              children: "Never"
            }), (0, U.jsx)("span", {
              style: (0, r.A)((0, r.A)({}, u(700, "9px")), {}, {
                letterSpacing: "-0.03em"
              }),
              children: "gone"
            })]
          })]
        });
      }
      if (e.slam) {
        const t = e.color || e.slamColor || "#FFFFFF";
        return (0, U.jsx)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: .9
          },
          children: ["CREATE", "YOUR", "FUTURE"].map((e, n) => (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({
              fontFamily: "'Anton', sans-serif",
              fontWeight: 400,
              fontSize: "".concat(Math.round(26 * Math.max(.36, Math.min(1, 5 / e.length))), "px"),
              textTransform: "uppercase",
              color: t,
              WebkitTextFillColor: t,
              whiteSpace: "nowrap"
            }, n > 0 ? {
              marginTop: "2px"
            } : null), {}, {
              textShadow: "2px 2px 0 rgba(0,0,0,0.35)"
            }),
            children: e
          }, e))
        });
      }
      if (e.punch) {
        const t = e.punchAccent || "#FFED00",
          n = e.punchColor || "#FFFFFF";
        return (0, U.jsxs)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: .9
          },
          children: [(0, U.jsx)("span", {
            style: {
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "25px",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              color: t,
              WebkitTextFillColor: t,
              whiteSpace: "nowrap",
              textShadow: "-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000, 2px 2px 5px rgba(0,0,0,0.8)"
            },
            children: "PTA HOTA"
          }), (0, U.jsxs)("span", {
            style: {
              fontFamily: "'Merriweather', serif",
              fontWeight: 700,
              fontStyle: "italic",
              fontSize: "14px",
              textTransform: "lowercase",
              color: n,
              WebkitTextFillColor: n,
              whiteSpace: "nowrap",
              marginTop: "1px",
              textShadow: "-1px -1px 0 #222, 1px -1px 0 #222, -1px 1px 0 #222, 1px 1px 0 #222, 2px 2px 4px rgba(0,0,0,0.6)"
            },
            children: ["they can ", (0, U.jsx)("span", {
              style: {
                color: t,
                WebkitTextFillColor: t
              },
              children: "see"
            })]
          })]
        });
      }
      if (e.impactGlow && "clean" === e.impactVariant) {
        const t = e.impactAccent || "#FFFFFF",
          n = e.impactColor || "#FFFFFF",
          u = "0 2px 6px rgba(0,0,0,0.55)";
        return (0, U.jsxs)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: 1
          },
          children: [(0, U.jsxs)("span", {
            style: {
              display: "flex",
              alignItems: "baseline",
              gap: "2px",
              whiteSpace: "nowrap"
            },
            children: [(0, U.jsx)("span", {
              style: {
                fontFamily: "'Inter', sans-serif",
                fontWeight: 800,
                fontSize: "26px",
                letterSpacing: "-1.2px",
                color: t,
                WebkitTextFillColor: t,
                textShadow: u
              },
              children: "Anime"
            }), (0, U.jsx)("span", {
              style: {
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: "12px",
                letterSpacing: "-0.3px",
                color: n,
                WebkitTextFillColor: n,
                textShadow: u
              },
              children: "has"
            })]
          }), (0, U.jsx)("span", {
            style: {
              alignSelf: "flex-start",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: "12px",
              letterSpacing: "-0.3px",
              marginTop: "-1px",
              color: n,
              WebkitTextFillColor: n,
              whiteSpace: "nowrap",
              textShadow: u
            },
            children: "helped me"
          })]
        });
      }
      if (e.impactGlow) {
        const t = e.impactAccent || "#E60000",
          n = e.impactColor || "#FFFFFF",
          u = Array.isArray(e.lineFonts) && e.lineFonts[0] || "Oswald";
        return (0, U.jsxs)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: 1
          },
          children: [(0, U.jsx)("span", {
            style: {
              fontFamily: "'".concat(u, "', sans-serif"),
              fontWeight: 700,
              fontSize: "26px",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              color: t,
              WebkitTextFillColor: t,
              whiteSpace: "nowrap",
              textShadow: "-1px -1px 0 ".concat(t, "88, 1px 1px 0 #00000099, 0 0 8px ").concat(t, ", 0 0 16px ").concat(t, "99")
            },
            children: "MY FRIEND"
          }), (0, U.jsx)("span", {
            style: {
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
              fontSize: "16px",
              marginTop: "-1px",
              textTransform: "lowercase",
              color: n,
              WebkitTextFillColor: n,
              whiteSpace: "nowrap",
              textShadow: "0 0 7px rgba(255,255,255,0.85), 0 0 12px rgba(255,255,255,0.45)"
            },
            children: "knows the judge"
          })]
        });
      }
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
      if (e.editor) {
        const t = (0, w.pX)(e);
        return (0, U.jsxs)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            fontSize: "22px",
            fontFamily: w.Rh,
            lineHeight: w.fE,
            WebkitFontSmoothing: "antialiased"
          },
          children: [(0, U.jsx)("span", {
            style: (0, r.A)({
              fontSize: "".concat(w.jD, "em"),
              fontWeight: w.x5,
              letterSpacing: w.I8,
              marginBottom: "".concat(w.S, "em"),
              whiteSpace: "nowrap",
              filter: t.l1Filter
            }, Array.isArray(e.lineFonts) && e.lineFonts[0] ? {
              fontFamily: "'".concat(e.lineFonts[0], "', ").concat(w.Rh)
            } : null),
            children: (0, U.jsx)("span", {
              style: (0, w.SR)(t.l1Fill),
              children: c("Stop Searching")
            })
          }), (0, U.jsx)("span", {
            style: {
              fontWeight: w.Ok,
              letterSpacing: w.pi,
              whiteSpace: "nowrap",
              filter: t.l2Filter
            },
            children: (0, U.jsx)("span", {
              style: (0, w.SR)(t.l2Fill),
              children: c("Editing")
            })
          })]
        });
      }
      if (e.cyber) {
        const t = e.cyberL1Color || "#00a3e0",
          n = e.cyberL2Color || "#ffffff";
        return (0, U.jsxs)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: .9
          },
          children: [(0, U.jsx)("span", {
            style: {
              fontFamily: "'".concat(e.cyberL1Font || "Bebas Neue", "', sans-serif"),
              fontWeight: 700,
              fontSize: "24px",
              letterSpacing: "1px",
              whiteSpace: "nowrap",
              padding: "0 3px",
              filter: (0, v.ZI)(t),
              backgroundImage: (0, v.uQ)(t),
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent"
            },
            children: c("MAIN LAOKI")
          }), (0, U.jsx)("span", {
            style: {
              fontFamily: "'".concat(e.cyberL2Font || "Montserrat", "', sans-serif"),
              fontSize: "13px",
              fontWeight: 500,
              color: n,
              letterSpacing: "0.5px",
              whiteSpace: "nowrap",
              marginTop: "-5px",
              filter: (0, v.FM)(n)
            },
            children: c("HOON")
          })]
        });
      }
      if (e.headlineFire) {
        const t = (e, t) => (0, _.pJ)(e, t),
          n = t(e.color, "#FFC21A"),
          u = t(e.line2Style && e.line2Style.color, "#FFB300"),
          i = function (e, t, n, u, i) {
            let o = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 400;
            return (0, U.jsx)("span", {
              style: {
                display: "inline-block",
                filter: (0, _.W7)(u ? u.glow : void 0),
                letterSpacing: i
              },
              children: (0, U.jsx)("span", {
                className: "h2-fire-fill",
                style: (0, r.A)({
                  display: "inline-block",
                  whiteSpace: "nowrap",
                  fontFamily: n,
                  fontWeight: o,
                  fontSize: t
                }, (0, _.$8)(null, u)),
                children: e
              })
            });
          };
        return (0, U.jsxs)("div", {
          style: {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: .95,
            textTransform: "uppercase"
          },
          children: [i("Which would who would", "9px", "'Bangers', sans-serif", n, "0.16em"), i("Be a competitor", "22px", "'Oswald', sans-serif", u, "0.01em", 700)]
        });
      }
      if ("headline" === e.id) {
        const t = e.line2Style && e.line2Style.color || e.headlineGlow && e.headlineGlow.color || "#FFAA00";
        return (0, U.jsxs)("div", {
          style: {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: .95,
            textTransform: "uppercase"
          },
          children: [(0, U.jsx)("span", {
            style: {
              fontFamily: "'Inter', sans-serif",
              fontWeight: 800,
              fontSize: "9px",
              letterSpacing: "0.02em",
              color: e.color || "#FFFFFF",
              textShadow: "0 1px 3px rgba(0,0,0,0.6)",
              marginBottom: "2px",
              whiteSpace: "nowrap"
            },
            children: "Stop scrolling and"
          }), (0, U.jsx)("span", {
            style: {
              display: "inline-block",
              transform: "scaleY(1.15)",
              transformOrigin: "50% 100%",
              filter: (0, k.xW)(t)
            },
            children: (0, U.jsx)("span", {
              style: {
                fontFamily: "'Anton', sans-serif",
                fontSize: "26px",
                letterSpacing: "0.01em",
                whiteSpace: "nowrap",
                backgroundImage: (0, k.R1)("Earn more", t, null),
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "transparent"
              },
              children: "Earn more"
            })
          })]
        });
      }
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
      if (e.vogue) {
        const t = e.vogueColor || "#FFFFFF",
          n = e.vogueHeroColor || "#FFFFFF",
          u = e.vogueAccentColor || "#FFFFFF",
          r = "0 2px 6px rgba(0,0,0,0.45)";
        return (0, U.jsxs)("div", {
          style: {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: 1
          },
          children: [(0, U.jsx)("span", {
            style: {
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: "6px",
              letterSpacing: "0.32em",
              paddingLeft: "0.32em",
              textTransform: "uppercase",
              color: t,
              textShadow: r,
              marginBottom: "1px"
            },
            children: "every single"
          }), (0, U.jsx)("span", {
            style: {
              fontFamily: "'Anton', sans-serif",
              fontSize: "34px",
              lineHeight: .86,
              textTransform: "uppercase",
              color: n,
              textShadow: r
            },
            children: "TIME"
          }), (0, U.jsx)("span", {
            style: {
              alignSelf: "flex-end",
              marginTop: "-0.62em",
              marginRight: "-0.4em",
              transform: "rotate(-4deg)",
              fontFamily: "'Instrument Serif', serif",
              fontStyle: "italic",
              fontSize: "19px",
              color: u,
              textShadow: r,
              whiteSpace: "nowrap"
            },
            children: "you win"
          })]
        });
      }
      if (e.story) {
        const t = "#FFFFFF",
          n = e.storyAccentColor || M.X4,
          u = {
            fontFamily: "'".concat(e.fontFamily || "Playfair Display", "', serif"),
            fontWeight: 400,
            fontSize: "16px",
            letterSpacing: "normal",
            whiteSpace: "nowrap",
            textShadow: "0 2px 5px rgba(0,0,0,0.35)"
          },
          i = "0.24em";
        return (0, U.jsxs)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            textAlign: "left",
            lineHeight: 1.1
          },
          children: [(0, U.jsxs)("span", {
            style: {
              display: "block",
              whiteSpace: "nowrap"
            },
            children: [(0, U.jsx)("span", {
              style: (0, r.A)((0, r.A)({}, u), {}, {
                color: t,
                marginRight: i
              }),
              children: "this"
            }), (0, U.jsx)("span", {
              style: (0, r.A)((0, r.A)({}, u), {}, {
                color: t,
                marginRight: i
              }),
              children: "is"
            }), (0, U.jsx)("span", {
              style: (0, r.A)((0, r.A)({}, u), {}, {
                color: n,
                fontStyle: "italic"
              }),
              children: "story"
            })]
          }), (0, U.jsxs)("span", {
            style: {
              display: "block",
              whiteSpace: "nowrap"
            },
            children: [(0, U.jsx)("span", {
              "aria-hidden": "true",
              style: (0, r.A)((0, r.A)({}, u), {}, {
                display: "inline-block",
                visibility: "hidden",
                marginRight: i
              }),
              children: "this"
            }), (0, U.jsx)("span", {
              style: (0, r.A)((0, r.A)({}, u), {}, {
                color: t,
                marginRight: i
              }),
              children: "made"
            }), (0, U.jsx)("span", {
              style: (0, r.A)((0, r.A)({}, u), {}, {
                color: t
              }),
              children: "simple"
            })]
          })]
        });
      }
      if (e.creator2) {
        const t = (0, B.fI)(e.creator2Color || "#1cd0ff"),
          n = (0, B.yg)(e.creator2Color || "#1cd0ff");
        return (0, U.jsxs)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: 1.05
          },
          children: [(0, U.jsx)("span", {
            style: {
              fontFamily: "'".concat(e.fontFamily || "Kanit", "', sans-serif"),
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: "22px",
              letterSpacing: "1px",
              whiteSpace: "nowrap",
              padding: "0 5px 0 3px",
              filter: n,
              backgroundImage: t,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent"
            },
            children: "Eye level"
          }), (0, U.jsx)("span", {
            style: {
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "9px",
              fontWeight: 300,
              color: "#ffffff",
              letterSpacing: "0.3px",
              whiteSpace: "nowrap",
              marginTop: "-4px",
              textShadow: "1px 2px 3px rgba(0,0,0,0.8)"
            },
            children: "Connects with viewer"
          })]
        });
      }
      if (e.creator) {
        const t = (0, b.JQ)(e.creatorColor || "#2baeff"),
          n = e.creatorLine1Color || "#ffffff",
          u = {
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent"
          };
        return (0, U.jsxs)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: 1.02,
            fontFamily: "'".concat(e.fontFamily || "Montserrat", "', sans-serif"),
            fontWeight: 900
          },
          children: [(0, U.jsx)("span", {
            style: {
              fontSize: "18px",
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              padding: "0 1px",
              color: n
            },
            children: c("TURN 1 IDEA")
          }), (0, U.jsx)("span", {
            style: (0, r.A)({
              fontSize: "22px",
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              marginTop: "-0.2em",
              padding: "0 1px",
              backgroundImage: t
            }, u),
            children: c("INTO 5 HOOKS")
          })]
        });
      }
      if (e.podcast) {
        const u = e.color || "#FFFFFF",
          r = e.podcastGhostColor || "rgba(255,255,255,0.32)",
          i = e.fontFamily || "Montserrat",
          o = [{
            words: ["I'M NOT"],
            size: 17
          }, {
            words: ["GOING TO DO IT"],
            size: 11
          }, {
            words: ["BECAUSE"],
            size: 20
          }, {
            words: ["THERE ARE"],
            size: 17
          }],
          a = t ? n % 4 + 1 : 3;
        return (0, U.jsx)("div", {
          style: {
            fontFamily: i,
            fontWeight: e.fontWeight || 700,
            textAlign: "left",
            lineHeight: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            width: "100%",
            rowGap: "1px"
          },
          children: o.map((e, t) => (0, U.jsx)("span", {
            style: {
              display: "inline-block",
              color: t < a ? u : r,
              WebkitTextFillColor: t < a ? u : r,
              fontSize: "".concat(e.size, "px"),
              lineHeight: 1,
              letterSpacing: "-0.01em",
              transition: "color 0.2s linear"
            },
            children: e.words[0]
          }, t))
        });
      }
      if (e.typographyDynamic) {
        const u = e.accentColor || "#ff3344",
          i = e.color || "#000000",
          o = 1 + (t ? n % 8 : 0),
          a = {
            fontFamily: e.fontFamily || "Inter",
            textAlign: "center",
            lineHeight: 1,
            fontWeight: 800,
            background: "#111114",
            borderRadius: "6px",
            padding: "10px 12px"
          },
          s = {
            display: "inline-block",
            letterSpacing: "-0.03em"
          };
        return 1 === o ? (0, U.jsxs)("div", {
          style: (0, r.A)((0, r.A)({}, a), {}, {
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }),
          children: [(0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: i,
              fontSize: "26px",
              fontWeight: 700
            }),
            children: "this"
          }), (0, U.jsxs)("span", {
            style: {
              display: "flex",
              gap: "4px"
            },
            children: [(0, U.jsx)("span", {
              style: (0, r.A)((0, r.A)({}, s), {}, {
                color: u,
                fontSize: "15px",
                fontWeight: 600
              }),
              children: "is"
            }), (0, U.jsx)("span", {
              style: (0, r.A)((0, r.A)({}, s), {}, {
                color: i,
                fontSize: "15px",
                fontWeight: 600
              }),
              children: "sample"
            })]
          })]
        }) : 2 === o ? (0, U.jsxs)("div", {
          style: (0, r.A)((0, r.A)({}, a), {}, {
            display: "flex",
            gap: "4px",
            justifyContent: "center"
          }),
          children: [(0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: i,
              fontSize: "15px",
              fontWeight: 700
            }),
            children: "this"
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: u,
              fontSize: "15px",
              fontWeight: 700
            }),
            children: "is"
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: i,
              fontSize: "15px",
              fontWeight: 700
            }),
            children: "text"
          })]
        }) : 3 === o ? (0, U.jsxs)("div", {
          style: (0, r.A)((0, r.A)({}, a), {}, {
            display: "flex",
            flexDirection: "column",
            width: "max-content",
            margin: "0 auto"
          }),
          children: [(0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: u,
              fontSize: "11px",
              fontWeight: 700,
              alignSelf: "flex-end"
            }),
            children: "this"
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: i,
              fontSize: "26px",
              fontWeight: 900
            }),
            children: "sample"
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: u,
              fontSize: "11px",
              fontWeight: 700,
              alignSelf: "flex-start"
            }),
            children: "now"
          })]
        }) : 4 === o ? (0, U.jsx)("div", {
          style: a,
          children: (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: i,
              fontSize: "24px",
              fontWeight: 800
            }),
            children: "sample"
          })
        }) : 5 === o ? (0, U.jsxs)("div", {
          style: (0, r.A)((0, r.A)({}, a), {}, {
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }),
          children: [(0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: i,
              fontSize: "17px",
              fontWeight: 800
            }),
            children: "this is"
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: u,
              fontSize: "17px",
              fontWeight: 800
            }),
            children: "sample text"
          })]
        }) : 6 === o ? (0, U.jsxs)("div", {
          style: (0, r.A)((0, r.A)({}, a), {}, {
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }),
          children: [(0, U.jsxs)("span", {
            style: {
              display: "flex",
              gap: "4px",
              alignItems: "center"
            },
            children: [(0, U.jsx)("span", {
              style: (0, r.A)((0, r.A)({}, s), {}, {
                color: i,
                fontSize: "13px",
                fontWeight: 800
              }),
              children: "this"
            }), (0, U.jsx)("span", {
              style: (0, r.A)((0, r.A)({}, s), {}, {
                color: u,
                fontSize: "30px",
                fontWeight: 900
              }),
              children: "sample"
            })]
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: i,
              fontSize: "13px",
              fontWeight: 800,
              marginTop: "-3px"
            }),
            children: "text now"
          })]
        }) : 7 === o ? (0, U.jsxs)("div", {
          style: (0, r.A)((0, r.A)({}, a), {}, {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: 1
          }),
          children: [(0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: i,
              fontSize: "11px",
              fontWeight: 700,
              marginBottom: "-2px"
            }),
            children: "this is"
          }), (0, U.jsxs)("span", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: "3px"
            },
            children: [(0, U.jsx)("span", {
              style: (0, r.A)((0, r.A)({}, s), {}, {
                color: i,
                fontSize: "11px",
                fontWeight: 700
              }),
              children: "a"
            }), (0, U.jsx)("span", {
              style: (0, r.A)((0, r.A)({}, s), {}, {
                color: u,
                fontSize: "25px",
                fontWeight: 900
              }),
              children: "sample"
            }), (0, U.jsx)("span", {
              style: (0, r.A)((0, r.A)({}, s), {}, {
                color: i,
                fontSize: "11px",
                fontWeight: 700
              }),
              children: "of"
            })]
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: i,
              fontSize: "11px",
              fontWeight: 700,
              marginTop: "1px"
            }),
            children: "text now"
          })]
        }) : (0, U.jsxs)("div", {
          style: (0, r.A)((0, r.A)({}, a), {}, {
            display: "grid",
            gridTemplateColumns: "max-content max-content",
            columnGap: "4px",
            rowGap: "2px",
            justifyContent: "center",
            alignItems: "center"
          }),
          children: [(0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: i,
              fontSize: "15px",
              fontWeight: 800,
              gridColumn: "1 / 2",
              gridRow: "1 / 2",
              justifySelf: "end"
            }),
            children: "this"
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: u,
              fontSize: "15px",
              fontWeight: 900,
              gridColumn: "2 / 3",
              gridRow: "1 / 2",
              justifySelf: "start"
            }),
            children: "is"
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, s), {}, {
              color: i,
              fontSize: "15px",
              fontWeight: 800,
              gridColumn: "2 / 3",
              gridRow: "2 / 3",
              justifySelf: "start"
            }),
            children: "sample"
          })]
        });
      }
      if (e.cook) return (0, U.jsx)("div", {
        style: {
          width: "100%",
          minHeight: "78px",
          background: "#000000",
          borderRadius: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        },
        children: (0, U.jsx)("span", {
          style: {
            fontFamily: "'".concat(e.fontFamily || "Archivo Black", "', sans-serif"),
            fontWeight: 900,
            fontSize: "30px",
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            lineHeight: 1,
            background: "linear-gradient(135deg, #ff9a3c, #ff3366 45%, #33ccff)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent"
          },
          children: "COOK"
        })
      });
      if (e.solo) {
        const t = [[{
          w: "this"
        }], [{
          w: "is",
          accent: !0
        }], [{
          w: "sample"
        }], [{
          w: "text"
        }, {
          w: "now"
        }]];
        return (0, U.jsx)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: 1,
            fontFamily: e.fontFamily,
            fontWeight: 700
          },
          children: t.map((e, t) => (0, U.jsx)("div", {
            style: {
              display: "flex",
              gap: "0.25em"
            },
            children: e.map((e, t) => (0, U.jsx)("span", {
              style: e.accent ? {
                color: "#FACC15",
                fontStyle: "italic",
                fontSize: "17px",
                textShadow: "0 1px 3px rgba(0,0,0,0.6)",
                whiteSpace: "nowrap",
                lineHeight: 1
              } : {
                color: "#FFFFFF",
                fontSize: "11px",
                textShadow: "0 1px 3px rgba(0,0,0,0.6)",
                whiteSpace: "nowrap",
                lineHeight: 1
              },
              children: c(e.w)
            }, t))
          }, t))
        });
      }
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
      if (e.hind) {
        const u = e.hindColors && e.hindColors.accents || A.i6,
          r = e.hindColors && e.hindColors.highlightFont || A.X9,
          i = e.hindColor || u[(t ? n : 0) % u.length],
          o = "0 0 6px rgba(255,255,255,0.9), 0 0 14px rgba(255,255,255,0.6)",
          a = "0 0 7px ".concat(i, ", 0 0 16px ").concat(i),
          s = ["this", "is"],
          l = ["sample", "text", "now"],
          D = (e, t) => e.map((e, n) => (0, U.jsx)("span", {
            style: n === t ? {
              fontFamily: "'".concat(r, "', serif"),
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: "1.55em",
              color: i,
              textShadow: a,
              margin: "0 .12em",
              display: "inline-block",
              lineHeight: 1
            } : {
              color: "#FFFFFF",
              textShadow: o,
              margin: "0 .12em",
              display: "inline-block"
            },
            children: c(e)
          }, n));
        return (0, U.jsxs)("div", {
          style: {
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 500,
            fontSize: "11px",
            textAlign: "center",
            lineHeight: 1.25
          },
          children: [(0, U.jsx)("div", {
            children: D(s, -1)
          }), (0, U.jsx)("div", {
            children: D(l, l.length - 1)
          })]
        });
      }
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
      if (e.master) return (0, U.jsx)("div", {
        style: {
          fontSize: "15px",
          textAlign: "center",
          color: e.color || "#f3f4f6",
          fontFamily: e.fontFamily
        },
        children: (0, U.jsx)(C.re, {
          text: "this is a choice"
        })
      });
      if (e.scatter) return (0, U.jsx)("div", {
        style: {
          fontSize: "26px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        },
        children: (0, U.jsx)(f.Z4, {
          text: "you've been asking how to do this text effect",
          fontFamily: e.fontFamily || "Anton",
          highlightColor: e.color || "#fde047",
          secondaryColor: e.scatterSecondaryColor || "#ffffff",
          hugeColor: e.scatterHugeColor || "#fef08a",
          animate: !1
        })
      });
      if (e.spotlight) {
        const t = e.color || "#2864f1",
          n = e.spotlightContextColor || "#15191f";
        return (0, U.jsxs)("div", {
          style: {
            position: "relative",
            display: "inline-block",
            fontFamily: e.fontFamily,
            textAlign: "center",
            lineHeight: .9
          },
          children: [(0, U.jsx)("div", {
            style: {
              fontSize: "7px",
              fontWeight: 800,
              color: n,
              textTransform: "capitalize",
              letterSpacing: "-0.3px",
              marginBottom: "-1px"
            },
            children: "make your"
          }), (0, U.jsx)("div", {
            style: {
              fontSize: "27px",
              fontWeight: 900,
              color: t,
              textTransform: "capitalize",
              letterSpacing: "-1.5px",
              lineHeight: .85
            },
            children: "reel"
          }), (0, U.jsx)("div", {
            style: {
              fontSize: "7px",
              fontWeight: 800,
              color: n,
              textTransform: "capitalize",
              letterSpacing: "-0.3px",
              marginTop: "-1px"
            },
            children: "go viral"
          })]
        });
      }
      if (e.sticker) return (0, U.jsx)("div", {
        style: {
          fontSize: "24px",
          textAlign: "center"
        },
        children: (0, U.jsx)(m.wo, {
          text: "add picture",
          fillColor: e.color || "#f877a5",
          paperColor: e.stickerPaperColor || "#f7f4ec",
          outlineColor: e.stickerOutlineColor || "#1f1f1f",
          shadowColor: e.stickerShadowColor || "#141414",
          animate: !1
        })
      });
      if (e.ransom) return (0, U.jsx)("div", {
        style: {
          fontSize: "11px",
          textAlign: "center"
        },
        children: (0, U.jsx)(g.NT, {
          text: "read this now",
          animate: !!e.ransomAnimate
        })
      });
      if (e.tornPaper) return (0, U.jsx)("div", {
        style: {
          fontSize: "15px",
          textAlign: "center"
        },
        children: (0, U.jsx)(E.eY, {
          text: "torn paper",
          fontFamily: e.fontFamily || "Chewy",
          fillColor: e.color || "#6b4b53",
          paperColor: e.tornPaperColor || "#f4efe2",
          shadowColor: e.tornShadowColor || "rgba(0,0,0,0.30)"
        })
      });
      if (e.bubble) return (0, U.jsx)(p.Ty, {
        text: "this is\nsample text",
        fillColor: e.color || "#ffdaec",
        outlineColor: (0, a.h3)(e),
        textCase: e.textCase || "capitalize",
        style: {
          fontFamily: e.fontFamily,
          fontSize: "15px"
        }
      });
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
      if (e.open) {
        const t = e.openColor || e.color || "#FFFFFF",
          n = i.slice(0, 3),
          u = D % n.length;
        return (0, U.jsx)("div", {
          style: {
            display: "flex",
            gap: "6px",
            flexWrap: "wrap",
            justifyContent: "center",
            fontFamily: e.fontFamily,
            fontSize: "15px",
            fontWeight: e.fontWeight || 800,
            lineHeight: 1,
            letterSpacing: "0.04em"
          },
          children: n.map((e, n) => {
            const r = n <= u;
            return (0, U.jsx)("span", {
              style: {
                color: r ? t : "transparent",
                WebkitTextStroke: "0.04px ".concat(t),
                letterSpacing: "0.1em",
                WebkitTextFillColor: r ? t : "transparent",
                paintOrder: "stroke fill",
                textShadow: r ? "0 1px 2px rgba(0,0,0,0.4)" : "none",
                transition: "color 0.1s ease, -webkit-text-fill-color 0.1s ease"
              },
              children: c(e)
            }, n);
          })
        });
      }
      if (e.popular) {
        var d, h;
        const t = (null === (d = e.popularColors) || void 0 === d ? void 0 : d.palette) || ["#22D3EE", "#FACC15", "#22C55E", "#EF4444"],
          u = (null === (h = e.popularColors) || void 0 === h ? void 0 : h.solidColor) || t[n % t.length];
        return (0, U.jsx)("p", {
          style: {
            fontFamily: e.fontFamily,
            fontSize: "12px",
            fontWeight: e.fontWeight || 700,
            color: "#FFFFFF",
            letterSpacing: "0.5px",
            margin: 0,
            WebkitTextStroke: "0.3px #000"
          },
          children: i.slice(0, 3).map((e, t) => (0, U.jsx)("span", {
            style: {
              color: t === D ? u : "#FFFFFF",
              display: "inline-block",
              transform: t === D ? "scale(1.15)" : "scale(1)",
              transition: "all 0.2s ease",
              marginRight: "3px"
            },
            children: c(e)
          }, t))
        });
      }
      if (e.perfect) {
        const t = c("sample"),
          n = c("this is");
        return (0, U.jsxs)("div", {
          style: {
            fontFamily: e.fontFamily,
            color: "#FFFFFF",
            textAlign: "center",
            lineHeight: .88,
            fontWeight: 900,
            letterSpacing: "-0.5px"
          },
          children: [(0, U.jsx)("div", {
            style: {
              fontSize: "9px",
              fontWeight: 800,
              opacity: .95,
              marginBottom: "-2px"
            },
            children: n
          }), (0, U.jsx)("div", {
            style: {
              fontSize: "22px",
              fontWeight: 900,
              letterSpacing: "-0.5px"
            },
            children: t
          })]
        });
      }
      if (e.boxed) {
        const t = e.boxedColors || {
            lineColor: "#c4ff4d",
            boxBg: "rgba(0,0,0,0.65)",
            line1Text: "#f0f0f0",
            line2Top: "#ffffff",
            line2Bottom: "#c4ff4d"
          },
          n = Array.isArray(e.lineFonts) ? e.lineFonts : ["Inter", "Playfair Display"],
          u = (() => {
            const e = String(t.lineColor || "#c4ff4d").replace("#", ""),
              n = 3 === e.length ? e.split("").map(e => e + e).join("") : e.padEnd(6, "0"),
              u = parseInt(n.slice(0, 2), 16) || 0,
              r = parseInt(n.slice(2, 4), 16) || 0,
              i = parseInt(n.slice(4, 6), 16) || 0;
            return "rgba(".concat(u, ",").concat(r, ",").concat(i, ",0.4)");
          })(),
          i = {
            position: "absolute",
            width: "3px",
            height: "3px",
            background: t.lineColor,
            borderRadius: "50%"
          };
        return (0, U.jsxs)("div", {
          style: {
            position: "relative",
            display: "inline-block",
            border: "1px solid ".concat(t.lineColor),
            background: t.boxBg,
            padding: "6px 14px 8px",
            textAlign: "left",
            lineHeight: 1.05
          },
          children: [(0, U.jsx)("span", {
            style: {
              position: "absolute",
              top: "-0.5px",
              left: "-200px",
              right: "-200px",
              height: "1px",
              background: t.lineColor,
              opacity: .7,
              boxShadow: "0 0 5px ".concat(u)
            }
          }), (0, U.jsx)("span", {
            style: {
              position: "absolute",
              bottom: "-0.5px",
              left: "-200px",
              right: "-200px",
              height: "1px",
              background: t.lineColor,
              opacity: .7,
              boxShadow: "0 0 5px ".concat(u)
            }
          }), (0, U.jsx)("span", {
            style: {
              position: "absolute",
              left: "-0.5px",
              top: "-200px",
              bottom: "-200px",
              width: "1px",
              background: t.lineColor,
              opacity: .7,
              boxShadow: "0 0 5px ".concat(u)
            }
          }), (0, U.jsx)("span", {
            style: {
              position: "absolute",
              right: "-0.5px",
              top: "-200px",
              bottom: "-200px",
              width: "1px",
              background: t.lineColor,
              opacity: .7,
              boxShadow: "0 0 5px ".concat(u)
            }
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, i), {}, {
              top: "-2px",
              left: "-2px"
            })
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, i), {}, {
              top: "-2px",
              right: "-2px"
            })
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, i), {}, {
              bottom: "-2px",
              left: "-2px"
            })
          }), (0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, i), {}, {
              bottom: "-2px",
              right: "-2px"
            })
          }), (0, U.jsx)("div", {
            style: {
              fontFamily: n[0],
              fontSize: "7px",
              fontWeight: 300,
              color: t.line1Text,
              letterSpacing: "0.5px",
              marginBottom: "-1px",
              whiteSpace: "nowrap"
            },
            children: c("this is sample")
          }), (0, U.jsx)("div", {
            style: {
              fontFamily: n[1],
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: "20px",
              lineHeight: 1.05,
              backgroundImage: "linear-gradient(180deg, ".concat(t.line2Top, " 20%, ").concat(t.line2Bottom, " 100%)"),
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              filter: "drop-shadow(0 0 4px ".concat(u, ")"),
              whiteSpace: "nowrap"
            },
            children: c("text")
          })]
        });
      }
      if (e.handwritten) {
        const t = e.color || "#FFFFFF";
        return (0, U.jsxs)("div", {
          style: {
            fontFamily: "'Mynerve', cursive",
            fontSize: "19px",
            color: t,
            letterSpacing: "0.015em",
            whiteSpace: "nowrap",
            filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.35))"
          },
          children: ["this is", " ", (0, U.jsx)(z.Ay, {
            ov: {
              hwUnderline: !0
            },
            markColor: e.handwrittenMarkColor || "#2f6bff",
            animate: !1,
            children: (0, U.jsx)("span", {
              children: "sample"
            })
          })]
        });
      }
      if (e.cursive) {
        const t = (0, N.hm)(e),
          n = (0, N.en)(e);
        return (0, U.jsxs)("div", {
          style: {
            display: "flex",
            flexWrap: "wrap",
            alignItems: "baseline",
            justifyContent: "center",
            fontSize: "17px",
            fontFamily: e.fontFamily || "Montserrat"
          },
          children: [(0, U.jsx)("span", {
            style: (0, r.A)((0, r.A)({}, n), {}, {
              marginRight: "0.3em"
            }),
            children: "daily"
          }), (0, U.jsx)("span", {
            style: t,
            children: "life"
          })]
        });
      }
      if (e.smoothFusion) {
        const t = e.fusionColors || {
            peak: "#fdf955",
            mid: "#9cd843",
            dark: "#387320"
          },
          n = "linear-gradient(90deg, ".concat(t.dark, " 0%, ").concat(t.mid, " 35%, ").concat(t.peak, " 50%, ").concat(t.mid, " 65%, ").concat(t.dark, " 100%)"),
          u = (e.textCase || "capitalize").toLowerCase(),
          r = e => {
            const t = String(e);
            return "uppercase" === u ? t.toUpperCase() : "lowercase" === u ? t.toLowerCase() : "capitalize" === u ? t.replace(/\b\w/g, e => e.toUpperCase()).replace(/\B\w/g, e => e.toLowerCase()) : t;
          };
        return (0, U.jsxs)("div", {
          style: {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "stretch",
            lineHeight: 1,
            gap: 0
          },
          children: [(0, U.jsx)("div", {
            style: {
              alignSelf: "flex-start",
              marginBottom: "-2px",
              fontFamily: e.fontFamily || "Outfit",
              color: "#FFFFFF",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.05em",
              whiteSpace: "nowrap"
            },
            children: r("learn to")
          }), (0, U.jsx)("div", {
            style: {
              alignSelf: "center",
              fontFamily: e.fontFamily || "Outfit",
              fontSize: "26px",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              lineHeight: 1,
              whiteSpace: "nowrap",
              background: n,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text"
            },
            children: r("create")
          }), (0, U.jsx)("div", {
            style: {
              alignSelf: "flex-end",
              marginTop: "-2px",
              fontFamily: e.fontFamily || "Outfit",
              color: "#FFFFFF",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.05em",
              whiteSpace: "nowrap"
            },
            children: r("captions")
          })]
        });
      }
      if (e.hookStack) {
        const t = e.hookBoxColor || "#FF0000",
          n = "drop-shadow(0 1px 2px rgba(0,0,0,0.6))";
        return (0, U.jsxs)("div", {
          style: {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: 1,
            fontFamily: "'Poppins', sans-serif"
          },
          children: [(0, U.jsxs)("span", {
            style: {
              fontWeight: 400,
              fontSize: "11px",
              letterSpacing: "-0.03em",
              color: "#fff",
              filter: n,
              marginBottom: "-1px"
            },
            children: ["the ", (0, U.jsx)("i", {
              style: {
                fontWeight: 500
              },
              children: "actual"
            })]
          }), (0, U.jsx)("span", {
            style: {
              fontWeight: 900,
              fontSize: "25px",
              letterSpacing: "-0.05em",
              lineHeight: .95,
              color: "#fff",
              background: t,
              borderRadius: "4px",
              padding: "0 5px 2px",
              margin: "1px 0"
            },
            children: "YouTube"
          }), (0, U.jsx)("span", {
            style: {
              fontWeight: 400,
              fontSize: "11px",
              letterSpacing: "-0.03em",
              color: "#fff",
              filter: n
            },
            children: "video"
          })]
        });
      }
      if (e.smooth) {
        const t = e.smoothColors || {
            main: e.color || "#ef4444",
            glow: e.color || "#ef4444"
          },
          n = t.main || e.color || "#ef4444",
          u = t.glow || n,
          r = Array.isArray(e.lineFonts) ? e.lineFonts : [],
          i = t.line1 || "#FFFFFF",
          o = t.line3 || "#FFFFFF",
          a = (e.textCase || "capitalize").toLowerCase(),
          s = e => {
            const t = String(e);
            return "uppercase" === a ? t.toUpperCase() : "lowercase" === a ? t.toLowerCase() : "capitalize" === a ? t.replace(/\b\w/g, e => e.toUpperCase()).replace(/\B\w/g, e => e.toLowerCase()) : t;
          };
        return (0, U.jsxs)("div", {
          style: {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "stretch",
            lineHeight: 1,
            gap: 0
          },
          children: [(0, U.jsx)("div", {
            style: {
              alignSelf: "flex-start",
              marginBottom: "-2px",
              fontFamily: r[0] || "Outfit",
              color: i,
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.05em",
              whiteSpace: "nowrap"
            },
            children: s("learn to")
          }), (0, U.jsx)("div", {
            style: {
              alignSelf: "center",
              fontFamily: r[1] || "Poppins",
              color: n,
              fontSize: "26px",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              lineHeight: 1,
              whiteSpace: "nowrap",
              textShadow: "0 0 4px ".concat(u, "99, 0 0 9px ").concat(u, "55")
            },
            children: s("create")
          }), (0, U.jsx)("div", {
            style: {
              alignSelf: "flex-end",
              marginTop: "-2px",
              fontFamily: r[2] || "Outfit",
              color: o,
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.05em",
              whiteSpace: "nowrap"
            },
            children: s("captions")
          })]
        });
      }
      if (e.tripleColors) {
        const t = e.tripleColors;
        return (0, U.jsxs)("div", {
          style: {
            fontFamily: e.fontFamily,
            color: "#FFFFFF",
            fontSize: "9px",
            fontWeight: e.fontWeight || 800,
            textAlign: "center",
            lineHeight: 1.3
          },
          children: [(0, U.jsx)("div", {
            children: c("this is")
          }), (0, U.jsx)("div", {
            style: {
              background: t.bg,
              color: t.text,
              padding: "1px 6px",
              borderRadius: "3px",
              display: "inline-block",
              margin: "1px 0"
            },
            children: c("sample")
          }), (0, U.jsx)("div", {
            children: c("text now")
          })]
        });
      }
      if (e.notificationBanner) {
        const t = (0, o.Hm)(e.notifAppType || "instagram"),
          n = e.notifSenderName || t.appName,
          u = t.gradient || t.bg;
        return (0, U.jsxs)("div", {
          style: {
            display: "inline-grid",
            gridTemplateColumns: "auto 1fr",
            gap: "5px",
            alignItems: "start",
            background: "rgba(255,255,255,0.82)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            borderRadius: "7px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.18), inset 0 0 0 1px rgba(255,255,255,0.55)",
            padding: "5px 6px 5px 5px",
            minWidth: "110px",
            maxWidth: "140px",
            textAlign: "left",
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
          },
          children: [(0, U.jsx)("div", {
            style: {
              width: "16px",
              height: "16px",
              borderRadius: "4px",
              background: u,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              flexShrink: 0,
              boxShadow: "0 1px 2px rgba(0,0,0,0.12)"
            },
            children: (0, U.jsx)("svg", {
              viewBox: t.viewBox,
              fill: t.fg,
              xmlns: "http://www.w3.org/2000/svg",
              style: {
                width: "65%",
                height: "65%",
                display: "block"
              },
              children: (0, U.jsx)("path", {
                d: t.path
              })
            })
          }), (0, U.jsxs)("div", {
            style: {
              display: "flex",
              flexDirection: "column",
              minWidth: 0
            },
            children: [(0, U.jsxs)("div", {
              style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: "4px"
              },
              children: [(0, U.jsx)("span", {
                style: {
                  fontSize: "6.5px",
                  fontWeight: 700,
                  color: "rgba(0,0,0,0.85)",
                  letterSpacing: "0.3px",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis"
                },
                children: n
              }), (0, U.jsx)("span", {
                style: {
                  fontSize: "6px",
                  fontWeight: 400,
                  color: "rgba(0,0,0,0.4)",
                  flexShrink: 0
                },
                children: "now"
              })]
            }), (0, U.jsx)("span", {
              style: {
                fontSize: "8px",
                fontWeight: 500,
                color: "rgba(0,0,0,0.92)",
                lineHeight: 1.25,
                marginTop: "1px",
                wordWrap: "break-word"
              },
              children: c("this is sample text now")
            })]
          })]
        });
      }
      if (e.slidingHighlight) {
        const u = e.slidingHighlightColor || "#63c69f",
          r = e.slidingHighlightBg || "rgba(144, 219, 187, 0.35)";
        return (0, U.jsxs)("div", {
          className: "sliding-highlight-wrapper",
          style: {
            position: "relative",
            display: "inline-block",
            padding: "2px 8px",
            fontFamily: e.fontFamily,
            fontSize: "14px",
            fontWeight: 800,
            color: e.color || "#8b928f",
            letterSpacing: "-0.5px",
            whiteSpace: "nowrap",
            lineHeight: 1.25
          },
          children: [(0, U.jsx)("div", {
            className: "sliding-highlight-box preview-size",
            style: {
              "--sh-color": u,
              "--sh-bg": r
            }
          }), c("this is sample")]
        }, t ? n : "idle");
      }
      if (e.popupChat) {
        const u = e.popupChatColor || "#5EE5AC",
          r = "left" === e.popupChatDirection ? " popup-chat-flipped" : "";
        return (0, U.jsx)("div", {
          className: "popup-chat-wrapper preview-size".concat(r),
          style: {
            "--pc-color": u,
            background: u,
            fontFamily: e.fontFamily,
            fontSize: "12px",
            fontWeight: e.fontWeight || 800,
            color: e.color || "#FFFFFF",
            letterSpacing: "-0.3px",
            whiteSpace: "nowrap",
            lineHeight: 1.2
          },
          children: c("this is sample")
        }, t ? n : "idle");
      }
      if (e.shineColors) {
        const t = e.shineColors,
          n = "linear-gradient(105deg, ".concat(t.base, " 0%, ").concat(t.base, " 35%, ").concat(t.shine, " 50%, ").concat(t.base, " 65%, ").concat(t.base, " 100%)"),
          u = (u, i) => (0, U.jsx)("div", {
            style: (0, r.A)({
              fontFamily: e.fontFamily,
              fontSize: "13px",
              fontWeight: e.fontWeight || 700,
              background: n,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "0 0 4px ".concat(t.glow)
            }, i),
            children: u
          });
        return !!e.line2Style ? (0, U.jsxs)("div", {
          style: {
            textAlign: "center",
            lineHeight: 1.1
          },
          children: [(0, U.jsx)("div", {
            style: {
              fontFamily: e.fontFamily,
              fontSize: "11px",
              fontWeight: e.fontWeight || 700,
              color: "#FFFFFF"
            },
            children: c("this is")
          }), u(c("sample text"))]
        }) : u(c("this is sample"), {
          textAlign: "center"
        });
      }
      if (e.fusionColors) {
        const t = e.fusionColors,
          n = "linear-gradient(90deg, ".concat(t.dark, " 0%, ").concat(t.mid, " 35%, ").concat(t.peak, " 50%, ").concat(t.mid, " 65%, ").concat(t.dark, " 100%)"),
          u = (t, u) => (0, U.jsx)("div", {
            style: (0, r.A)({
              fontFamily: e.fontFamily,
              fontSize: "13px",
              fontWeight: e.fontWeight || 700,
              background: n,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text"
            }, u),
            children: t
          });
        return !!e.line2Style ? (0, U.jsxs)("div", {
          style: {
            textAlign: "center",
            lineHeight: 1.1
          },
          children: [(0, U.jsx)("div", {
            style: {
              fontFamily: e.fontFamily,
              fontSize: "11px",
              fontWeight: e.fontWeight || 700,
              color: "#FFFFFF"
            },
            children: c("this is")
          }), u(c("sample text"))]
        }) : u(c("this is sample"), {
          textAlign: "center"
        });
      }
      if (e.linesPerBlock > 1 && e.line2Style && /textShadow/i.test(Object.keys(e.line2Style).join(","))) {
        const t = e.line2Style.color || e.glowColor || e.color,
          n = e.line2Style.textShadow;
        return (0, U.jsxs)("div", {
          style: {
            textAlign: "center",
            lineHeight: 1.05,
            fontFamily: e.fontFamily,
            fontWeight: e.fontWeight || 900
          },
          children: [(0, U.jsx)("div", {
            style: {
              fontSize: "13px",
              color: e.color || "#FFFFFF"
            },
            children: c("this is")
          }), (0, U.jsx)("div", {
            style: {
              fontSize: "13px",
              color: t,
              textShadow: n
            },
            children: c("sample text")
          })]
        });
      }
      if (e.customCSS && e.customCSS.textShadow && !e.shineColors && !e.fusionColors) return (0, U.jsx)("p", {
        style: {
          fontFamily: e.fontFamily,
          fontSize: "14px",
          fontWeight: e.fontWeight || 900,
          color: e.color,
          margin: 0,
          textShadow: e.customCSS.textShadow,
          letterSpacing: e.customCSS.letterSpacing || "normal"
        },
        children: c("this is sample")
      });
      if (Array.isArray(e.gradientColors) && e.gradientColors.length >= 2) {
        const t = "vertical" === e.gradientDirection ? "180deg" : "90deg",
          n = e.glowColor;
        return (0, U.jsx)("p", {
          style: {
            fontFamily: e.fontFamily,
            fontSize: "13px",
            fontWeight: e.fontWeight || 900,
            backgroundImage: "linear-gradient(".concat(t, ", ").concat(e.gradientColors.join(", "), ")"),
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            textShadow: n ? "0 0 4px ".concat(n, ", 0 0 8px ").concat(n) : "none",
            margin: 0,
            textAlign: "center"
          },
          children: c("this is sample")
        });
      }
      if (e.linesPerBlock > 1) {
        const t = Array.isArray(e.lineFonts) ? e.lineFonts : [e.fontFamily, e.fontFamily],
          n = t[0] || e.fontFamily,
          u = t[1] || e.fontFamily,
          r = /caveat|pacifico|kalam|dancing/i.test(String(u));
        return (0, U.jsxs)("div", {
          style: {
            textAlign: "center",
            color: e.color || "#FFFFFF",
            fontWeight: e.fontWeight || 800,
            lineHeight: 1.05,
            WebkitTextStroke: "0.3px rgba(0,0,0,0.3)"
          },
          children: [(0, U.jsx)("div", {
            style: {
              fontFamily: n,
              fontSize: "13px"
            },
            children: c("this is")
          }), (0, U.jsx)("div", {
            style: {
              fontFamily: u,
              fontSize: r ? "18px" : "13px",
              fontWeight: r ? 600 : e.fontWeight || 800
            },
            children: c("sample text")
          })]
        });
      }
      const F = t ? i.slice(0, n % i.length + 1).join(" ") : "this is sample";
      return (0, U.jsx)("p", {
        style: O(e, u),
        children: c(F)
      });
    },
    ne = (e, t, n, u) => {
      const r = ["MAKE", "IT", "GO", "VIRAL", "NOW!"];
      let i = e.sampleWord || "WORD";
      if (t) {
        i = r[n % r.length];
      }
      return (0, U.jsx)("p", {
        style: O(e, u),
        children: i
      });
    },
    ue = (e, t, n, u) => {
      const i = ["Boost", "your", "engagement", "today"],
        o = t ? n % i.length : 1,
        a = e.animation ? "animate-".concat(e.animation) : "",
        s = "box" === e.highlightMode;
      return (0, U.jsx)("p", {
        style: O(e, u),
        children: i.map((n, u) => {
          const i = u === o,
            l = s && i ? {
              backgroundColor: e.highlightColor || "#FFD700",
              color: "#000000",
              padding: "2px 4px",
              borderRadius: "4px",
              boxShadow: "0 2px 5px ".concat(e.highlightColor || "#FFD700", "80")
            } : {},
            c = s ? {
              color: e.color
            } : {
              color: i ? e.highlightColor || "#FFD700" : e.color,
              textShadow: i ? "0 0 8px ".concat(e.highlightColor || "#FFD700") : "none"
            };
          return (0, U.jsxs)("span", {
            className: i ? a : "",
            style: (0, r.A)((0, r.A)((0, r.A)({}, c), l), {}, {
              fontWeight: i ? 800 : 600,
              fontSize: i && t && !e.animation ? "110%" : "100%",
              transition: "all 0.2s ease",
              marginRight: "2px",
              display: "inline-block",
              transformOrigin: "center center"
            }),
            children: [n, " "]
          }, u);
        })
      });
    };
  function re(e) {
    let t = e.theme,
      n = e.mode,
      r = void 0 === n ? "normal" : n,
      o = e.active,
      a = void 0 === o || o;
    const s = (0, i.useState)(0),
      l = (0, u.A)(s, 2),
      c = l[0],
      D = l[1];
    return (0, i.useEffect)(() => {
      let e;
      return a ? (D(0), e = setInterval(() => D(e => e + 1), 400)) : D(0), () => clearInterval(e);
    }, [a, null === t || void 0 === t ? void 0 : t.id]), t ? ((e, t, n, u) => {
      const r = e.__mode || u;
      return "oneWord" === r ? ne(e, t, n, u) : "dynamic" === r ? ue(e, t, n, u) : te(e, t, n, u);
    })(t, a, c, r) : null;
  }
}
};
