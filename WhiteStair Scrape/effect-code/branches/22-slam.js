/**
 * WhiteStair production renderer branch: slam
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1072201-1075754
 * Condition: b.slam
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.slam) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    r = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    i = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
    a = Array.isArray(r) ? r.flat() : [],
    l = b.color || b.slamColor || Mn.c4,
    u = Array.isArray(b.lineFonts) ? b.lineFonts : [],
    c = e => u[e] || b.fontFamily || "Anton",
    p = !f && !Ji && !pa.current,
    D = ka.width || 360,
    h = ka.height || 640,
    F = d && d.id && "default" !== d.id ? d : null,
    x = (e, r) => {
      var i, u, d;
      const f = a[r] || null,
        x = f && Number.isFinite(Number(f.start)) ? Math.max(0, Number(f.start) - n) : 0,
        y = f && Number.isFinite(Number(f.start)) ? Number(f.start) : n,
        C = g ? {
          "--cap-delay": "".concat(y - oa, "s")
        } : null,
        E = "".concat(t, ":").concat(r),
        v = _d[E] || null,
        k = p && op === E,
        B = w(e, E, v, null !== (i = f && f.start) && void 0 !== i ? i : (null === s || void 0 === s ? void 0 : s.start) || 0, null !== (u = f && f.end) && void 0 !== u ? u : null !== (d = null === s || void 0 === s ? void 0 : s.end) && void 0 !== d ? d : (null === s || void 0 === s ? void 0 : s.start) || 0, v && v.transition),
        S = v && "number" === typeof v.sizeMul ? v.sizeMul : 1,
        j = v && "number" === typeof v.scale ? v.scale : 1,
        M = v && "number" === typeof v.rotation ? v.rotation : 0,
        T = v && "number" === typeof v.dx ? v.dx : 0,
        I = v && "number" === typeof v.dy ? v.dy : 0,
        z = v && v.fontFamily || null;
      let W = F;
      v && v.transition && "none" !== v.transition && "default" !== v.transition && (W = (0, Te.A5)(v.transition));
      const L = W && W.cssClass ? W.cssClass : "",
        P = !!L && "char" === W.type,
        N = v && v.textCase || b.textCase,
        R = as(N) ? os(e, N) : (0, Mn.wl)(e),
        O = (0, Mn.Vd)(R.length) * S,
        _ = v && v.color || l;
      return (0, m.jsxs)("span", {
        "data-solo-key": E,
        "data-bp-main": "1",
        "data-bp-unit": "1",
        onMouseDown: p ? e => Xy(e, E) : void 0,
        onTouchStart: p ? e => Qy(e, E) : void 0,
        style: (0, o.A)((0, o.A)((0, o.A)({}, v && v.textCase ? {
          textTransform: "none" === v.textCase ? "none" : v.textCase
        } : null), {}, {
          display: "flex",
          justifyContent: "center",
          position: "relative"
        }, r > 0 ? {
          marginTop: "".concat(Mn.Vv.toFixed(4), "em")
        } : null), {}, {
          filter: (0, Mn.ut)(O),
          transform: "translate(".concat(T / 100 * D, "px, ").concat(I / 100 * h, "px) scale(").concat(j, ") rotate(").concat(M, "deg)"),
          transformOrigin: "center center",
          cursor: p ? "move" : "default",
          touchAction: "none",
          outline: k ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: p ? "auto" : "none"
        }),
        children: [B, !B && (() => {
          const e = (0, o.A)({
            fontFamily: (0, It.oc)("'".concat(z || c(r), "', sans-serif"), R),
            fontWeight: b.fontWeight || 400,
            fontSize: "".concat(O.toFixed(4), "em"),
            lineHeight: Mn.TO,
            color: _,
            WebkitTextFillColor: _,
            whiteSpace: "nowrap",
            display: "inline-block",
            animationDelay: "".concat(x, "s")
          }, C);
          if (P) {
            const t = W && W.delayBase || .04,
              n = (e.animationDelay, (0, A.A)(e, Bu));
            return (0, m.jsx)("span", {
              className: L,
              style: n,
              children: (0, Te.p$)(R).map((e, n) => (0, m.jsx)("span", {
                className: "char-span",
                style: (0, o.A)({
                  animationDelay: "".concat(x + n * t, "s")
                }, g ? {
                  "--cap-delay": "".concat(y + n * t - oa, "s")
                } : null),
                children: e
              }, n))
            });
          }
          return L ? (0, m.jsx)("span", {
            className: L,
            style: {
              display: "inline-flex"
            },
            children: (0, m.jsx)("span", {
              className: "word-span",
              style: Xs(e),
              children: R
            })
          }) : (0, m.jsx)("span", {
            className: "slam-word",
            style: e,
            children: R
          });
        })(), k && (0, m.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => Vy(e, E),
          onTouchStart: e => Vy(e, E),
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
      }, E);
    };
  return (0, m.jsx)("span", {
    className: "slam-caption",
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "stretch",
      justifyContent: "center",
      textAlign: "center",
      lineHeight: 1,
      textShadow: "none"
    },
    children: i.map((e, t) => x(e, t))
  });
}
