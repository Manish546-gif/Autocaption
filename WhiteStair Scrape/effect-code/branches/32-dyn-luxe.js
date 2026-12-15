/**
 * WhiteStair production renderer branch: dynLuxe
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1131742-1147124
 * Condition: b.dynLuxe
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.dynLuxe) {
  var oe;
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    i = (null === s || void 0 === s ? void 0 : s.end) || 0,
    a = !f && !Ji && !pa.current,
    l = pa.current,
    u = Array.isArray(null === s || void 0 === s ? void 0 : s.words) && s.words.length ? s.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
      word: e,
      start: n,
      end: i
    }));
  if (!u.length) return null;
  const c = (0, Rt.sE)(b).includes(Number(null === s || void 0 === s ? void 0 : s.dynLayout)) ? Number(s.dynLayout) : (0, Rt.lq)(0, b),
    d = sc(t, _d, u.length),
    p = tc(d, (0, Rt.n5)(c, u)) ? d : null,
    D = (0, Rt.eV)(c, u, p, e => e.word, (0, Rt.tw)(t, _d, u.length)).slots,
    h = (0, Rt.Wq)(t, b.luxePalette || Rt.bQ),
    F = "custom" === b.luxePalette && b.luxeLight && b.luxeDark ? [b.luxeLight, b.luxeDark] : 1 === c && (b.luxePalette || Rt.bQ) === Rt.bQ ? Rt.IK : h.hero.blend,
    g = b.color || Rt.Vf,
    x = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    C = x[0] || b.fontFamily || Rt.HS,
    A = ka.width || 360,
    E = ka.height || 640,
    v = e => {
      const t = String(e),
        n = (b.textCase || "none").toLowerCase();
      return "uppercase" === n ? t.toUpperCase() : "lowercase" === n ? t.toLowerCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
    },
    k = Number.isFinite(Number(oa)) ? Number(oa) : Number(null === Qi || void 0 === Qi || null === (oe = Qi.current) || void 0 === oe ? void 0 : oe.currentTime) || 0,
    B = e => u.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
    S = "drop-shadow(0 3px 8px rgba(0,0,0,0.45))",
    j = function (e) {
      var r, u;
      let s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (!e) return null;
      const c = B(e),
        d = "".concat(t, ":").concat(c),
        p = _d[d] || null,
        D = p && "number" === typeof p.sizeMul && p.sizeMul > 0 ? p.sizeMul : 1,
        F = w(v(null !== (r = null === e || void 0 === e ? void 0 : e.word) && void 0 !== r ? r : e), d, p, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : i, p && p.transition),
        f = a && (op === d || lp.includes(d)),
        x = s.role || "plain",
        k = p && "number" === typeof p.scale ? p.scale : 1,
        j = p && "number" === typeof p.dx ? p.dx : 0,
        M = p && "number" === typeof p.dy ? p.dy : 0,
        T = p && p.fontFamily || s.font || C,
        I = Math.max(0, Number(null !== (u = null === e || void 0 === e ? void 0 : e.start) && void 0 !== u ? u : n) - n),
        z = Number.isFinite(Number(s.delay)) ? Number(s.delay) : I,
        W = Number.isFinite(Number(s.seek)) ? Number(s.seek) : I;
      let L = void 0 !== s.anim ? s.anim : "hero" === x ? "luxe-hero-in" : "luxe-in";
      if (p && void 0 !== p.transition) {
        const e = "none" !== p.transition && "default" !== p.transition && p.transition ? (0, Te.A5)(p.transition) : null;
        L = e && e.cssClass ? e.cssClass : "";
      }
      const P = "hero" !== x || p && p.color ? (() => {
          const e = p && p.color || ("accent" === x ? h.accent.solid : g);
          return {
            color: e,
            WebkitTextFillColor: e
          };
        })() : {
          backgroundImage: (0, Rt.rZ)(h.hero),
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          padding: "0.04em 0.06em"
        },
        N = (0, m.jsx)("span", {
          className: "word-span",
          style: (0, o.A)((0, o.A)({
            display: "inline-block",
            fontFamily: (0, It.oc)("'".concat(T, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
            fontWeight: s.weight || b.fontWeight || Rt.CZ,
            fontStyle: s.italic ? "italic" : "normal",
            fontSize: "".concat((s.sizeEm || 1) * D, "em"),
            letterSpacing: Rt.J3,
            lineHeight: Rt.Ag,
            whiteSpace: "nowrap",
            animationDelay: "".concat(l ? W : z, "s"),
            filter: S
          }, P), y(W)),
          children: v(null === e || void 0 === e ? void 0 : e.word)
        });
      return (0, m.jsxs)("span", {
        "data-solo-key": d,
        "data-bp-unit": "1",
        "data-bp-main": "hero" === x ? "1" : void 0,
        onMouseDown: a ? e => Qy(e, d) : void 0,
        onTouchStart: a ? e => Qy(e, d) : void 0,
        style: (0, o.A)({
          display: "inline-block",
          position: "relative",
          verticalAlign: "baseline",
          transform: "translate(".concat(j / 100 * A, "px, ").concat(M / 100 * E, "px) scale(").concat(k, ") rotate(").concat(p && "number" === typeof p.rotation ? p.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: a ? "move" : "default",
          touchAction: "none",
          outline: f ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: a ? "auto" : "none"
        }, s.style || null),
        children: [F || (L ? (0, m.jsx)("span", {
          className: L,
          style: {
            display: "inline-flex"
          },
          children: N
        }) : N), f && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, d),
          onTouchStart: e => Vy(e, d),
          style: {
            position: "absolute",
            right: "-9px",
            bottom: "-9px",
            width: "14px",
            height: "14px",
            borderRadius: "50%",
            background: "#FFFFFF",
            border: "1px solid rgba(17,24,39,0.22)",
            boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
            cursor: "se-resize",
            zIndex: 30,
            touchAction: "none"
          },
          title: "Resize word"
        })]
      }, d);
    },
    M = function (e) {
      let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return (e || []).map((n, r) => j(n, (0, o.A)((0, o.A)((0, o.A)({}, t), {}, {
        role: "function" === typeof t.roleAt ? t.roleAt(r, e.length) : t.role,
        anim: "function" === typeof t.animAt ? t.animAt(r, e.length) : t.anim,
        sizeEm: (t.sizeEm || 1) * ("function" === typeof t.sizeAt ? t.sizeAt(r) : 1)
      }, "function" === typeof t.delayAt ? {
        delay: t.delayAt(n),
        seek: t.delayAt(n)
      } : null), {}, {
        style: (0, o.A)((0, o.A)({}, r > 0 ? {
          marginLeft: "0.22em"
        } : null), "function" === typeof t.styleAt ? t.styleAt(r) : null)
      })));
    },
    T = (e, t) => (0, m.jsx)("span", {
      style: (0, o.A)({
        display: "block",
        whiteSpace: "nowrap"
      }, t || null),
      children: e
    }),
    I = {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      lineHeight: Rt.Ag
    };
  if (2 === c) {
    let e = 0;
    for (let o = 0; o < (D.rotate || []).length && (0, Rt.hP)(k, D.rotate[o], n); o += 1) e = o;
    const t = (D.rotate || [])[e];
    return (0, m.jsx)("span", {
      className: "dyn-luxe-caption",
      style: I,
      children: T(t ? j(t, {
        italic: !0,
        weight: 800,
        sizeEm: Rt.$j,
        delay: 0
      }) : null)
    });
  }
  const z = function (e) {
    let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
      u = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    const s = u.group || D.hero || [];
    if (!s.length) return null;
    const c = s[0],
      d = "".concat(t, ":").concat(B(c)),
      p = _d[d] || null,
      h = a && (op === d || lp.includes(d)),
      f = p && "number" === typeof p.scale ? p.scale : 1,
      x = p && "number" === typeof p.dx ? p.dx : 0,
      k = p && "number" === typeof p.dy ? p.dy : 0,
      S = Number.isFinite(Number(null === c || void 0 === c ? void 0 : c.start)) ? Number(c.start) : n,
      j = w(s.map(e => v(e.word)).join(" "), d, p, S, Number.isFinite(Number(null === c || void 0 === c ? void 0 : c.end)) ? Number(c.end) : i, p && p.transition) || (0, m.jsx)(Mt.A, {
        videoRef: Qi,
        mainWord: s.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" "),
        subWords: u.sub ? u.sub.map(e => v(e.word)) : [],
        subTimings: u.sub || [],
        subFontFamily: C,
        blockStart: n,
        blockEnd: i,
        mainStart: Number.isFinite(Number(u.mainStart)) ? Number(u.mainStart) : S,
        blockId: "".concat(t, ":luxehero:").concat(u.slot || "hero"),
        lightHex: p && p.color || u.light || F[0],
        darkHex: u.dark || F[1],
        subColor: g,
        fontFamily: p && p.fontFamily || C,
        mainScale: (u.scale || Rt.pz) * (p && p.sizeMul > 0 ? p.sizeMul : 1),
        overlay: !!u.sub,
        subPlacement: u.sub ? "bottomRight" : "center",
        textCase: (b.textCase || "none").toLowerCase(),
        isCapturing: l,
        currentTime: oa,
        bpMain: !1 !== u.bpMain
      }),
      M = Math.max(0, S - n),
      T = r.reduceRight((e, t, n) => {
        var r, i, a, u;
        return (0, m.jsx)("span", {
          className: t.cls,
          style: (0, o.A)({
            display: "block",
            animationDelay: "".concat(l ? null !== (r = t.at) && void 0 !== r ? r : M : null !== (i = null !== (a = t.live) && void 0 !== a ? a : t.at) && void 0 !== i ? i : M, "s")
          }, y(null !== (u = t.at) && void 0 !== u ? u : M)),
          children: e
        }, "m".concat(n));
      }, j);
    return (0, m.jsxs)("span", {
      "data-solo-key": d,
      "data-bp-unit": "1",
      "data-bp-main": !1 === u.bpMain || u.sub ? void 0 : "1",
      onMouseDown: a ? e => Qy(e, d) : void 0,
      onTouchStart: a ? e => Qy(e, d) : void 0,
      style: (0, o.A)({
        display: "block",
        position: "relative",
        transform: "translate(".concat(x / 100 * A, "px, ").concat(k / 100 * E, "px) scale(").concat(f, ") rotate(").concat(p && "number" === typeof p.rotation ? p.rotation : 0, "deg)"),
        transformOrigin: "center center",
        cursor: a ? "move" : "default",
        touchAction: "none",
        outline: h ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
        outlineOffset: "2px",
        borderRadius: "3px",
        pointerEvents: a ? "auto" : "none"
      }, e || null),
      children: [T, h && (0, m.jsx)("span", {
        "data-export-exclude": "1",
        onMouseDown: e => Vy(e, d),
        onTouchStart: e => Vy(e, d),
        style: {
          position: "absolute",
          right: "-9px",
          bottom: "-9px",
          width: "14px",
          height: "14px",
          borderRadius: "50%",
          background: "#FFFFFF",
          border: "1px solid rgba(17,24,39,0.22)",
          boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
          cursor: "se-resize",
          zIndex: 30,
          touchAction: "none"
        },
        title: "Resize word"
      })]
    }, "".concat(d, ":").concat(u.slot || "hero"));
  };
  if ((0, Rt.Mj)(b)) {
    const e = D,
      r = Math.max(0, i - n),
      a = e => {
        var t;
        return Math.max(0, Number(null !== (t = null === e || void 0 === e ? void 0 : e.start) && void 0 !== t ? t : n) - n);
      },
      u = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (0, o.A)({
          sizeEm: e,
          weight: Rt.Ut
        }, t);
      },
      s = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (0, o.A)({
          sizeEm: e,
          weight: Rt.AD
        }, t);
      },
      d = e => .225 * e,
      p = e => .37 * e;
    if (13 === c) return (0, m.jsx)("span", {
      className: "dyn-luxe-caption",
      style: I,
      children: (0, m.jsx)(Wt, {
        videoRef: Qi,
        words: (e.carousel || []).map(e => v(e.word)),
        timings: e.carousel || [],
        blockEnd: i,
        isCapturing: l,
        currentTime: oa,
        fontFamily: x[1] || Tt.sX,
        fontWeight: Tt.fc,
        fontSizeEm: Tt.e8,
        letterSpacing: Tt.oS,
        color: g,
        align: "center",
        inline: !1,
        lineHeight: 1.25,
        outDir: "right",
        clip: !1
      })
    });
    if (11 === c) {
      const s = Rt.hY.hero,
        c = e.swap || [],
        D = c.length ? a(c[c.length - 1]) : 0,
        h = .35,
        F = Math.max(0, Math.min(Math.max(r - Rt.Um, D + .2), r - h)),
        f = Math.max(.05, Math.min(Rt.Um, r - F)),
        x = Math.max(0, F - .45),
        b = e => Math.min(x, a(e));
      return (0, m.jsx)("span", {
        className: "dyn-luxe-caption".concat(Ji || l ? " villa-funnel-self" : ""),
        "data-estate-exit": "funnel",
        "data-estate-exit-start": (n + F).toFixed(3),
        "data-estate-exit-dur": f.toFixed(3),
        "data-estate-exit-dy-em": "2.8",
        style: (0, o.A)({
          display: "inline-flex",
          animationDelay: "".concat(F, "s"),
          animationDuration: "".concat(f.toFixed(3), "s")
        }, y(F)),
        children: (0, m.jsxs)("span", {
          style: (0, o.A)((0, o.A)({}, I), {}, {
            alignItems: "stretch"
          }),
          children: [e.lead.length > 0 && T(M(e.lead, u(Rt.hY.lead, {
            anim: "villa-rise",
            delayAt: b
          })), {
            textAlign: "left",
            paddingLeft: "0.15em",
            position: "relative",
            zIndex: 2
          }), z({
            alignSelf: "center",
            marginTop: e.lead.length ? "-".concat((d(s) + .3).toFixed(2), "em") : 0
          }, [{
            cls: "villa-rise-self",
            at: b(e.hero[0])
          }], {
            scale: s,
            mainStart: n
          }), c.length > 0 && (0, m.jsx)("span", {
            style: {
              display: "block",
              alignSelf: "flex-end",
              paddingRight: "0.2em",
              position: "relative",
              zIndex: 2,
              marginTop: "-".concat((p(s) + .25).toFixed(2), "em"),
              filter: "drop-shadow(0 3px 8px rgba(0,0,0,0.45))"
            },
            children: (0, m.jsx)(Wt, {
              videoRef: Qi,
              words: c.map(e => v(e.word)),
              timings: c,
              blockEnd: i,
              isCapturing: l,
              currentTime: oa,
              fontFamily: C,
              fontWeight: Rt.AD,
              fontSizeEm: Rt.hY.swap,
              letterSpacing: "0",
              color: g,
              align: "right",
              inline: !1,
              lineHeight: 1.1,
              outDir: "right",
              clip: !1
            })
          })]
        })
      }, "".concat(t, ":villa-rise"));
    }
    const h = Math.max(0, r - (14 === c ? Rt.TE + .45 : .55)),
      F = e => Math.min(h, a(e)),
      f = e => (0, o.A)({
        anim: "luxe-left-far",
        delayAt: F
      }, e);
    if (12 === c) {
      const t = Rt.Vm.hero,
        r = F(e.hero[0]),
        i = !!b.villaGlideSplit,
        a = e => (0, o.A)({
          anim: "luxe-up-far",
          delayAt: F
        }, e),
        l = function (e, t) {
          let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .62;
          return e.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" ").length * n * t;
        },
        c = Math.min(1, Rt.Vm.r2MaxEm / Math.max(1e-6, l(e.r2, Rt.Vm.r2))),
        D = Rt.Vm.r2 * c,
        h = e.r1.length ? .9 : 0,
        g = Math.max(l(e.r1, Rt.Vm.r1), h + l(e.r2, D), l(e.r3, Rt.Vm.r3), l(e.hero, t, .72)),
        x = e.r2.length > 0 && e.r3.length > 0 && h + l(e.r2, D) + .5 + l(e.r3, Rt.Vm.r3) <= g && !i ? "".concat((.81 * D + .3 - .81 * Rt.Vm.r3 - .9 * D).toFixed(2), "em") : i ? 0 : "-0.38em",
        y = (0, m.jsxs)(m.Fragment, {
          children: [e.r1.length > 0 && T(M(e.r1, u(Rt.Vm.r1, a())), {
            position: "relative",
            zIndex: 2
          }), e.r2.length > 0 && T(M(e.r2, s(D, f({
            weight: 800
          }))), {
            marginLeft: "".concat(h, "em"),
            marginTop: e.r1.length ? "-0.42em" : 0,
            position: "relative",
            zIndex: 2
          })]
        });
      return (0, m.jsxs)("span", {
        className: "dyn-luxe-caption",
        style: (0, o.A)((0, o.A)({}, I), {}, {
          alignItems: "flex-start"
        }),
        children: [i ? (0, m.jsx)("span", {
          style: {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "flex-start",
            marginBottom: "".concat(Rt.Vm.splitGapEm, "em")
          },
          children: y
        }) : y, e.r3.length > 0 && T(M(e.r3, s(Rt.Vm.r3, a())), {
          alignSelf: "flex-end",
          marginTop: x,
          position: "relative",
          zIndex: 2
        }), z({
          alignSelf: "center",
          marginTop: e.r1.length || e.r2.length || e.r3.length ? "-".concat((d(t) + .2).toFixed(2), "em") : 0
        }, [{
          cls: "luxe-left-far-self",
          at: r
        }], {
          scale: t,
          mainStart: n
        }), e.tail.length > 0 && T(M(e.tail, s(Rt.Vm.tail, f())), {
          alignSelf: "flex-end",
          marginTop: "-".concat((p(t) + .1).toFixed(2), "em"),
          position: "relative",
          zIndex: 2
        })]
      });
    }
    const A = Rt.ax.hero,
      E = Math.max(0, r - Rt.TE),
      w = e => e.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" ").length,
      k = .6 * w(e.r2) * Rt.ax.r2 + .72 * w(e.hero) * A + (e.r2.length ? .15 : 0),
      B = Math.min(1, Rt.ax.rowMaxEm / Math.max(1e-6, k)),
      S = Math.max(0, .955 * A - .81 * Rt.ax.r2);
    return (0, m.jsxs)("span", {
      className: "dyn-luxe-caption".concat(Ji || l ? " villa-exit-right-self" : ""),
      style: (0, o.A)((0, o.A)({}, I), {}, {
        alignItems: "flex-start",
        animationDelay: "".concat(E, "s")
      }, y(E)),
      children: [e.r1.length > 0 && T(M(e.r1, u(Rt.ax.r1, f())), {
        marginLeft: "0.35em",
        position: "relative",
        zIndex: 2
      }), (0, m.jsxs)("span", {
        style: {
          display: "inline-flex",
          alignItems: "flex-start",
          whiteSpace: "nowrap",
          fontSize: "".concat(B.toFixed(3), "em"),
          marginTop: e.r1.length ? "-".concat(((d(A) + .3) * B).toFixed(2), "em") : 0
        },
        children: [e.r2.length > 0 && (0, m.jsx)("span", {
          style: {
            display: "inline-block",
            marginTop: "".concat(S.toFixed(2), "em"),
            marginRight: "0.12em",
            position: "relative",
            zIndex: 2
          },
          children: M(e.r2, {
            sizeEm: Rt.ax.r2,
            weight: 600,
            anim: "luxe-left-far",
            delayAt: F
          })
        }), z(void 0, [{
          cls: "luxe-left-far-self",
          at: F(e.hero[0])
        }], {
          scale: A,
          mainStart: n
        })]
      }), e.tail.length > 0 && T(M(e.tail, s(Rt.ax.tail, f())), {
        alignSelf: "flex-end",
        marginTop: "-".concat((p(A) + .1).toFixed(2), "em"),
        position: "relative",
        zIndex: 2
      })]
    }, "".concat(t, ":villa-flash"));
  }
  if (4 === c) {
    var re;
    const e = x[1] || Rt.Vt,
      t = {
        sizeEm: Rt.H5,
        italic: !0,
        weight: Rt.mh,
        font: e,
        anim: "luxe-left",
        styleAt: () => ({
          letterSpacing: "0.02em"
        })
      },
      i = D.highlight || [];
    let a = 0;
    for (let o = 1; o < i.length && (0, Rt.hP)(k, i[o], n); o += 1) a = o;
    const u = i[a],
      s = Math.max(0, Number(null !== (re = null === u || void 0 === u ? void 0 : u.start) && void 0 !== re ? re : n) - n);
    return (0, m.jsxs)("span", {
      className: "dyn-luxe-caption",
      style: (0, o.A)((0, o.A)({}, I), {}, {
        alignItems: "stretch"
      }),
      children: [D.l1.length > 0 && T(M(D.l1, t), {
        textAlign: "left",
        marginBottom: "-0.55em",
        position: "relative",
        zIndex: 2
      }), u && (0, m.jsx)(r.Fragment, {
        children: z(void 0, [0 === a ? {
          cls: "luxe-up-self"
        } : {
          cls: "luxe-up-self",
          at: s,
          live: 0
        }], (0, o.A)({
          group: [u],
          slot: "hl".concat(a)
        }, a > 0 && !l ? {
          mainStart: n
        } : null))
      }, "hl".concat(a)), D.l3.length > 0 && T(M(D.l3, t), {
        textAlign: "right",
        marginTop: D.l1.length ? "-1.25em" : "-0.35em",
        position: "relative",
        zIndex: 2
      })]
    });
  }
  if (3 === c) {
    const e = Math.max(0, i - n - .35),
      r = Math.max(0, e - .6),
      a = e => {
        var t;
        return Math.min(r, Math.max(0, Number(null !== (t = null === e || void 0 === e ? void 0 : e.start) && void 0 !== t ? t : n) - n));
      };
    return (0, m.jsx)("span", {
      className: "dyn-luxe-caption".concat(Ji || l ? " luxe-exit-right-self" : ""),
      style: (0, o.A)({
        display: "inline-flex",
        animationDelay: "".concat(e, "s")
      }, y(e)),
      children: (0, m.jsxs)("span", {
        style: (0, o.A)((0, o.A)({}, I), {}, {
          alignItems: "flex-start"
        }),
        children: [(0, m.jsxs)("span", {
          style: {
            display: "inline-flex",
            position: "relative"
          },
          children: [D.top.length > 0 && z(void 0, [{
            cls: "luxe-left-far-self",
            at: a(D.top[0])
          }], {
            group: D.top,
            slot: "top",
            mainStart: n,
            light: (0, Rt.Gt)(F[0], .35),
            dark: (0, Rt.Gt)(F[1], .45)
          }), D.mid.length > 0 && T(M(D.mid, {
            sizeEm: Rt.Gi,
            anim: "luxe-left-far",
            delayAt: a,
            styleAt: () => ({
              letterSpacing: "0.06em"
            })
          }), D.top.length ? {
            position: "absolute",
            right: "-0.4em",
            bottom: "0.6em",
            zIndex: 2
          } : {
            position: "relative",
            zIndex: 2
          })]
        }), (0, m.jsxs)("span", {
          style: {
            display: "inline-flex",
            position: "relative",
            marginTop: D.top.length || D.mid.length ? "-0.95em" : 0,
            marginLeft: D.top.length ? "0.7em" : 0
          },
          children: [z(void 0, [{
            cls: "luxe-left-far-self",
            at: a(D.hero[0])
          }], {
            bpMain: !D.top.length,
            mainStart: n
          }), D.tail.length > 0 && T(M(D.tail, {
            sizeEm: Rt.Gi,
            anim: "luxe-left-far",
            delayAt: a,
            styleAt: () => ({
              letterSpacing: "0.06em"
            })
          }), {
            position: "absolute",
            right: "-0.4em",
            bottom: "0.6em",
            zIndex: 2
          })]
        })]
      })
    }, "".concat(t, ":luxe-headline"));
  }
  return (0, m.jsx)("span", {
    className: "dyn-luxe-caption",
    style: I,
    children: z(void 0, [{
      cls: "luxe-up-far-self",
      at: 0
    }], {
      group: D.main,
      slot: "main",
      mainStart: n,
      sub: D.sub
    })
  });
}
