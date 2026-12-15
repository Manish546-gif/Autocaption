/**
 * WhiteStair production renderer branch: redWipe
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1066659-1072201
 * Condition: b.redWipe
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.redWipe) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    i = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    a = String(e).split("\n"),
    l = b.redWipeAccent || En.ss,
    u = b.redWipeColor || En.DS,
    c = !f && !Ji && !pa.current,
    p = ka.width || 360,
    D = ka.height || 640,
    h = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    F = d && d.id && "default" !== d.id ? d : null,
    x = (0, En.vW)(e),
    y = En.bS.map((e, t) => (a[t] || "").split(" ").filter(Boolean)),
    C = (0, En.hj)(t, y[1].length, b.redWipeSeed || 0),
    E = [];
  y.reduce((e, t) => (E.push(e), e + t.length), 0);
  const v = Oc(b, y.reduce((e, t) => e + t.length, 0)) || new Set((0, En.PH)(y, C)),
    k = e => {
      const n = _d["".concat(t, ":").concat(e)];
      return n && "boolean" === typeof n.redWipeMark ? n.redWipeMark : v.has(e);
    },
    B = y.map((e, t) => e.map((e, n) => k(E[t] + n))),
    S = y.map((e, t) => (0, En.IR)(e, B[t])),
    j = (Number(null === s || void 0 === s ? void 0 : s.end) || 0) - (Number(null === s || void 0 === s ? void 0 : s.start) || 0),
    M = (e, r, a, l) => {
      var d, f, x;
      const y = i && i[r] && i[r][a] || null,
        C = y ? Math.max(0, Number(y.start) - n) : 0,
        v = y && Number.isFinite(Number(y.start)) ? Number(y.start) : n,
        k = g ? {
          "--cap-delay": "".concat(v - oa, "s")
        } : null,
        B = "".concat(t, ":").concat(E[r] + a),
        j = _d[B] || null,
        M = c && op === B,
        T = w(l, B, j, null !== (d = y && y.start) && void 0 !== d ? d : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (f = y && y.end) && void 0 !== f ? f : null !== (x = null === s || void 0 === s ? void 0 : s.end) && void 0 !== x ? x : (null === s || void 0 === s ? void 0 : s.start) || 0, j && j.transition),
        I = j && "number" === typeof j.sizeMul ? j.sizeMul : 1,
        z = j && "number" === typeof j.scale ? j.scale : 1,
        W = j && "number" === typeof j.rotation ? j.rotation : 0,
        L = j && "number" === typeof j.dx ? j.dx : 0,
        P = j && "number" === typeof j.dy ? j.dy : 0,
        N = j && j.fontFamily || null;
      let R = F;
      j && j.transition && "none" !== j.transition && "default" !== j.transition && (R = (0, Te.A5)(j.transition));
      const O = R && R.cssClass ? R.cssClass : "",
        _ = !!O && "char" === R.type,
        H = e.rem * En.dZ * S[r] * I,
        G = j && j.textCase || rs(b, r),
        U = as(G) ? os(l, G) : String(l),
        Z = (0, o.A)((0, o.A)((0, o.A)((0, o.A)({
          fontFamily: (0, It.oc)("'".concat(N || h[e.slot] || e.font, "', ").concat(e.italic ? "serif" : "sans-serif"), U),
          fontWeight: e.weight
        }, e.italic ? {
          fontStyle: "italic"
        } : null), {}, {
          fontSize: "".concat(H.toFixed(4), "em"),
          lineHeight: e.lh,
          whiteSpace: "nowrap",
          display: "inline-block",
          color: j && j.color || u,
          WebkitTextFillColor: j && j.color || u
        }, e.ls ? {
          letterSpacing: (0, En.hf)(e.ls, H)
        } : null), {}, {
          filter: En.ov
        }, (0, zt.sp)(U) ? {
          paddingTop: "0.34em",
          paddingBottom: "0.20em",
          marginTop: "-0.34em",
          marginBottom: "-0.20em",
          paddingRight: e.italic ? "0.26em" : "0.12em",
          marginRight: e.italic ? "-0.26em" : "-0.12em",
          paddingLeft: "0.08em",
          marginLeft: "-0.08em"
        } : null), {}, {
          animationDelay: "".concat(C, "s")
        }, k);
      return (0, m.jsxs)("span", {
        "data-solo-key": B,
        onMouseDown: c ? e => Xy(e, B) : void 0,
        onTouchStart: c ? e => Qy(e, B) : void 0,
        style: (0, o.A)((0, o.A)({}, j && j.textCase ? {
          textTransform: "none" === j.textCase ? "none" : j.textCase
        } : null), {}, {
          display: "flex",
          position: "relative",
          transform: "translate(".concat(L / 100 * p, "px, ").concat(P / 100 * D, "px) scale(").concat(z, ") rotate(").concat(W, "deg)"),
          transformOrigin: "center center",
          cursor: c ? "move" : "default",
          touchAction: "none",
          outline: M ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: c ? "auto" : "none"
        }),
        children: [T, !T && (0, m.jsx)(m.Fragment, {
          children: (() => {
            const e = R && R.delayBase || .04;
            if (_) {
              Z.animationDelay;
              const n = (0, A.A)(Z, wu);
              return (0, m.jsx)("span", {
                className: O,
                style: n,
                children: (t = U, (0, Te.p$)(String(t)).map((t, n) => (0, m.jsx)("span", {
                  className: "char-span",
                  style: (0, o.A)({
                    animationDelay: "".concat(C + n * e, "s")
                  }, g ? {
                    "--cap-delay": "".concat(v + n * e - oa, "s")
                  } : null),
                  children: t
                }, n)))
              });
            }
            var t;
            if (O) {
              const e = Z.filter,
                t = Z.fontSize,
                n = (0, A.A)(Z, ku);
              return (0, m.jsx)("span", {
                className: O,
                style: {
                  display: "inline-flex",
                  fontSize: t,
                  filter: e
                },
                children: (0, m.jsx)("span", {
                  className: "word-span",
                  style: n,
                  children: U
                })
              });
            }
            return (0, m.jsx)("span", {
              className: "redwipe-rise",
              style: Z,
              children: U
            });
          })()
        }), M && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, B),
          onTouchStart: e => Vy(e, B),
          style: {
            position: "absolute",
            right: "-9px",
            bottom: "-9px",
            width: "18px",
            height: "18px",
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
      }, B);
    },
    T = {
      gap: "".concat(En.mr.toFixed(4), "em")
    },
    I = e => {
      const a = y[e];
      return a.length ? (0, m.jsx)("span", {
        style: (0, o.A)((0, o.A)((0, o.A)({
          display: "flex",
          alignItems: "baseline",
          justifyContent: "center",
          whiteSpace: "nowrap"
        }, T), e > 0 ? {
          marginTop: "".concat(x.lineGapEm.toFixed(4), "em")
        } : null), C.offset ? 0 === e ? {
          marginRight: "".concat(En.MO.toFixed(4), "em")
        } : {
          marginLeft: "".concat(En.MO.toFixed(4), "em")
        } : null),
        children: (0, En.lG)(B[e]).map((u, s) => {
          const c = [];
          for (let t = u.from; t <= u.to; t += 1) c.push(M(En.bS[u.marked ? 1 : 0], e, t, a[t]));
          if (!u.marked) return (0, m.jsx)(r.Fragment, {
            children: c
          }, "rwseg_".concat(t, "_").concat(e, "_").concat(s));
          const d = i && i[e] && i[e][u.to] || null,
            p = d && Number.isFinite(Number(d.start)) ? Math.max(0, Number(d.start) - n) : 0,
            D = (0, En.xk)(j, p);
          return (0, m.jsx)("span", {
            className: "redwipe-run",
            style: (0, o.A)((0, o.A)((0, o.A)({
              display: "flex",
              alignItems: "baseline",
              whiteSpace: "nowrap"
            }, T), {}, {
              paddingLeft: "".concat(En.QQ.toFixed(4), "em"),
              paddingRight: "".concat(En.QQ.toFixed(4), "em")
            }, (0, En.Ne)(l, En.bS[1].rem * En.dZ * S[e], D.boxDelay, D.boxDur, x.indic)), g ? {
              "--cap-delay": "".concat(n + D.boxDelay - oa, "s")
            } : null),
            children: c
          }, "rwrun_".concat(t, "_").concat(e, "_").concat(s));
        })
      }, "rwl".concat(e, "_").concat(t)) : null;
    };
  return (0, m.jsxs)("span", {
    className: "redwipe-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      lineHeight: 1,
      textShadow: "none"
    },
    children: [I(0), I(1)]
  }, "rwcap_".concat(t));
}
