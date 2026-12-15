/**
 * WhiteStair production renderer branch: kinetic
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1080959-1085588
 * Condition: b.kinetic
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.kinetic) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = String(e).split("\n"),
    a = b.kineticColor || vn.MI,
    l = b.kineticAccent || vn.vo,
    u = b.kineticMetal || vn.kX,
    c = {
      text: a,
      accent: l,
      metal: u
    },
    d = !f && !Ji && !pa.current,
    p = ka.width || 360,
    D = ka.height || 640,
    h = vn.ed.map((e, t) => (i[t] || "").split(" ").filter(Boolean)),
    F = (0, vn.o5)(h),
    x = b.textCase,
    y = (Array.isArray(b.lineFonts) ? b.lineFonts : [])[0] || b.fontFamily || "Montserrat",
    C = (0, vn._U)(h, F, x),
    E = [];
  h.reduce((e, t) => (E.push(e), e + t.length), 0);
  const v = (e, i, l, h) => {
    const f = r && r[i] && r[i][l] || null,
      C = f ? Math.max(0, Number(f.start) - n) : 0,
      b = f && Number.isFinite(Number(f.start)) ? Number(f.start) : n,
      v = g ? {
        "--cap-delay": "".concat(b - oa, "s")
      } : null,
      k = "".concat(t, ":").concat(E[i] + l),
      B = _d[k] || null,
      S = d && op === k,
      j = B && "number" === typeof B.sizeMul ? B.sizeMul : 1,
      M = B && "number" === typeof B.scale ? B.scale : 1,
      T = B && "number" === typeof B.rotation ? B.rotation : 0,
      I = B && "number" === typeof B.dx ? B.dx : 0,
      z = B && "number" === typeof B.dy ? B.dy : 0,
      W = e.rem * vn.GU * F[i] * j,
      L = (0, vn._E)(h, e, B && B.textCase || x),
      P = B && B.color || c[e.paint] || a,
      N = B && B.fontFamily || null;
    let R = null;
    B && B.transition && "none" !== B.transition && "default" !== B.transition && (R = (0, Te.A5)(B.transition));
    const O = R && R.cssClass ? R.cssClass : "",
      _ = !!O && "char" === R.type,
      H = (0, o.A)((0, o.A)({
        fontFamily: (0, It.oc)("'".concat(N || y, "', sans-serif"), L),
        fontWeight: e.weight,
        fontSize: "".concat(W.toFixed(4), "em"),
        lineHeight: e.lh,
        letterSpacing: (0, vn.Ok)(e.ls, W),
        whiteSpace: "nowrap",
        display: "inline-block",
        margin: "0 0.06em"
      }, "metal" !== e.paint || B && B.color ? {
        color: P,
        WebkitTextFillColor: P
      } : null), {}, {
        filter: (0, vn.Az)(e, W),
        animationDelay: "".concat(C, "s")
      }, v);
    return (0, m.jsxs)("span", {
      "data-solo-key": k,
      onMouseDown: d ? e => Xy(e, k) : void 0,
      onTouchStart: d ? e => Qy(e, k) : void 0,
      style: (0, o.A)((0, o.A)({}, B && B.textCase ? {
        textTransform: "none" === B.textCase ? "none" : B.textCase
      } : null), {}, {
        display: "flex",
        position: "relative",
        transform: "translate(".concat(I / 100 * p, "px, ").concat(z / 100 * D, "px) scale(").concat(M, ") rotate(").concat(T, "deg)"),
        transformOrigin: "center center",
        cursor: d ? "move" : "default",
        touchAction: "none",
        outline: S ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
        outlineOffset: "2px",
        borderRadius: "3px",
        pointerEvents: d ? "auto" : "none"
      }),
      children: [(t => {
        const n = w(L, k, B, f && Number.isFinite(Number(f.start)) ? Number(f.start) : (null === s || void 0 === s ? void 0 : s.start) || 0, f && Number.isFinite(Number(f.end)) ? Number(f.end) : null !== (t = null === s || void 0 === s ? void 0 : s.end) && void 0 !== t ? t : (null === s || void 0 === s ? void 0 : s.start) || 0, B && B.transition);
        if (n) return n;
        const r = (0, m.jsx)(m.Fragment, {
          children: "metal" === e.paint ? (0, m.jsx)(vn.vs, {
            text: L,
            color: B && B.color || u,
            emSize: W
          }) : L
        });
        if (_) {
          const t = R && R.delayBase || .04,
            n = (H.animationDelay, (0, A.A)(H, ju));
          return (0, m.jsx)("span", {
            className: O,
            style: n,
            children: "metal" === e.paint ? (0, m.jsx)(vn.vs, {
              text: L,
              color: B && B.color || u,
              emSize: W
            }) : (0, Te.p$)(String(L)).map((e, n) => (0, m.jsx)("span", {
              className: "char-span",
              style: (0, o.A)({
                animationDelay: "".concat(C + n * t, "s")
              }, g ? {
                "--cap-delay": "".concat(b + n * t - oa, "s")
              } : null),
              children: e
            }, n))
          });
        }
        return O ? (0, m.jsx)("span", {
          className: O,
          style: {
            display: "inline-flex"
          },
          children: (0, m.jsx)("span", {
            className: "word-span",
            style: Xs(H),
            children: r
          })
        }) : (0, m.jsx)("span", {
          className: (0, vn.H8)(e),
          style: H,
          children: r
        });
      })(), S && (0, m.jsx)("span", {
        "data-export-exclude": "1",
        onMouseDown: e => Vy(e, k),
        onTouchStart: e => Vy(e, k),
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
    }, k);
  };
  return (0, m.jsx)("span", {
    className: "kinetic-caption",
    style: {
      position: "relative",
      display: "inline-block",
      lineHeight: 1,
      textAlign: "left",
      width: "".concat(vn._N.toFixed(4), "em"),
      height: "".concat(vn.h_.toFixed(4), "em")
    },
    children: vn.ed.map((e, t) => {
      if (void 0 !== e.pairedInto) return null;
      const n = e.pairWith,
        r = void 0 !== n ? vn.ed[n] : null,
        i = r ? h[n] : [];
      return h[t].length || i.length ? (0, m.jsxs)("span", {
        style: (0, o.A)((0, o.A)({
          position: "absolute",
          whiteSpace: "nowrap",
          zIndex: r ? Math.max(e.z, r.z) : e.z,
          top: "".concat(C[t].toFixed(3), "%")
        }, void 0 !== e.right ? {
          right: "".concat(e.right, "%")
        } : {
          left: "".concat(e.left, "%")
        }), {}, {
          display: "flex",
          alignItems: r ? "flex-start" : "baseline"
        }, e.centre ? {
          transform: "translateX(-50%)"
        } : null),
        children: [h[t].map((n, o) => v(e, t, o, n)), i.length ? (0, m.jsx)("span", {
          style: {
            display: "flex",
            alignItems: "baseline",
            position: "relative",
            marginLeft: "".concat((0, vn.Yw)(h[t].join(" "), F[t]).toFixed(4), "em"),
            marginTop: "".concat((0, vn.B_)(C).toFixed(4), "em")
          },
          children: i.map((e, t) => v(r, n, t, e))
        }) : null]
      }, "kslot_".concat(t)) : null;
    })
  });
}
