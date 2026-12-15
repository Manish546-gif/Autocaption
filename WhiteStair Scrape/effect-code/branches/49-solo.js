/**
 * WhiteStair production renderer branch: solo
 * Source: app.69c28a9a.chunk.js, Webpack module 7038
 * Source offsets: 1266379-1271701
 * Condition: b.solo
 *
 * This fragment depends on variables from the editor closure. See
 * readable/app-caption-renderer.js for the complete renderer.
 */

if (b.solo) {
  const t = (null === s || void 0 === s ? void 0 : s.blockId) || "none",
    n = (null === s || void 0 === s ? void 0 : s.start) || 0,
    i = (null === s || void 0 === s ? void 0 : s.lineWords) || null,
    a = b.color || "#FFFFFF",
    l = b.glowColor || "#8A52BC",
    u = !!b.glowEffect,
    c = !f && !Ji && !pa.current,
    p = ka.width || 360,
    D = ka.height || 640,
    h = String(e).split("\n"),
    F = d && "default" !== d.id && d.cssClass ? d : null,
    g = F ? F.cssClass : "",
    x = (!F || F.type, F && F.delayBase, (e, r) => {
      const d = String(e).split(/\s+/).filter(Boolean),
        F = i && i[r] || [],
        f = [];
      return d.forEach((e, n) => {
        var o;
        let i = n;
        for (let t = 0; t < r; t += 1) i += String(h[t]).split(/\s+/).filter(Boolean).length;
        const a = "".concat(t, ":").concat(i),
          l = null === (o = _d[a]) || void 0 === o ? void 0 : o.groupId,
          u = f[f.length - 1];
        l && u && u.gid === l ? (u.words.push(e), u.keys.push(a), u.timings.push(F[n] || null)) : f.push({
          gid: l,
          words: [e],
          keys: [a],
          timings: [F[n] || null],
          first: n
        });
      }), f.map((e, r) => {
        var i;
        const d = e.keys[0],
          h = e.keys.length > 1,
          F = e.words.join(" "),
          x = _d[d] || null,
          C = e.timings[0],
          A = e.timings[e.timings.length - 1],
          E = C ? Math.max(0, C.start - n) : 0,
          v = c && e.keys.some(e => op === e || lp.includes(e)),
          w = c && e.keys.includes(op),
          k = x && x.color || a,
          B = x && void 0 !== x.glow ? !!x.glow : u,
          S = x && x.glowColor || l,
          j = x && "number" === typeof x.scale ? x.scale : 1,
          M = x && "number" === typeof x.rotation ? x.rotation : 0,
          T = x && "number" === typeof x.dx ? x.dx : 0,
          I = x && "number" === typeof x.dy ? x.dy : 0,
          z = x && x.fontFamily || void 0,
          W = B ? "0 0 6px ".concat(S, ", 0 0 14px ").concat(S, ", 0 0 24px ").concat(S) : "0 2px 6px rgba(0,0,0,0.55)";
        let L = g,
          P = !!g,
          N = null;
        if (x && void 0 !== x.transition) if ("none" !== x.transition && "default" !== x.transition && x.transition) {
          const e = (0, Te.A5)(x.transition);
          if (e && e.cssClass && "char" === e.type) N = e, L = e.cssClass, P = !0;else {
            const t = e && e.cssClass;
            L = t ? e.cssClass : "", P = !!t;
          }
        } else L = "", P = !1;
        const R = {
            color: k,
            WebkitTextFillColor: k,
            fontFamily: (0, It.oc)(z, F, b.fontFamily),
            textShadow: W
          },
          O = N ? (0, m.jsx)("span", {
            style: {
              display: "inline-block"
            },
            children: (0, Te.p$)(F).map((e, t) => {
              const n = E + t * (N.delayBase || .04);
              return (0, m.jsx)("span", {
                className: "char-span",
                style: (0, o.A)((0, o.A)({}, R), {}, {
                  animationDelay: "".concat(n, "s")
                }, y(n)),
                children: e
              }, t);
            })
          }) : (0, m.jsx)("span", {
            className: P ? "word-span" : "solo-word",
            style: (0, o.A)((0, o.A)({
              display: "inline-block",
              whiteSpace: "pre"
            }, R), {}, {
              animationDelay: "".concat(E, "s")
            }, y(E)),
            children: F
          }),
          _ = x && x.themeId && x.themeId !== b.id ? (0, Fe.gh)(x.themeId) : null,
          H = _ && !Bc(_) ? Nc(Rc((0, o.A)((0, o.A)({}, _), x.themeOverrides || {}), null !== (i = null === x || void 0 === x ? void 0 : x.mainWordRange) && void 0 !== i ? i : null === x || void 0 === x ? void 0 : x.mainWordIdx), null === x || void 0 === x ? void 0 : x.textCase) : null;
        let G = P ? (0, m.jsx)("span", {
          className: L,
          style: {
            display: "inline-flex"
          },
          children: O
        }) : O;
        if (H) {
          var U, Z, q, Y, K, Q;
          const o = null !== (U = C && C.start) && void 0 !== U ? U : n,
            r = null !== (Z = A && A.end) && void 0 !== Z ? Z : null !== (q = null === s || void 0 === s ? void 0 : s.end) && void 0 !== q ? q : n,
            i = e.words.map((t, n) => {
              var i, a;
              return {
                word: t,
                start: null !== (i = e.timings[n] && e.timings[n].start) && void 0 !== i ? i : o,
                end: null !== (a = e.timings[n] && e.timings[n].end) && void 0 !== a ? a : r
              };
            }),
            a = Number(null === s || void 0 === s ? void 0 : s.start),
            l = Number(null === s || void 0 === s ? void 0 : s.end),
            u = Uc(H) ? Number(null === (Y = i[0]) || void 0 === Y ? void 0 : Y.start) : NaN,
            c = !(Number.isFinite(u) && Number.isFinite(a) && u > a + .001) || oa + .001 >= u,
            d = {
              block: {
                blockId: "".concat(t, "_pw").concat(e.keys[0]),
                start: Number.isFinite(a) ? a : o,
                end: Number.isFinite(l) ? l : r,
                lineWords: qc(H, i, null !== (K = null === x || void 0 === x ? void 0 : x.mainWordRange) && void 0 !== K ? K : null === x || void 0 === x ? void 0 : x.mainWordIdx),
                captionPos: {
                  x: 50,
                  y: 50
                },
                captionScale: 1
              },
              settings: H,
              transition: (0, Te.A5)(P && null !== x && void 0 !== x && x.transition ? x.transition : "pop-in"),
              wordByWord: !0,
              captionScale: 1,
              focused: !1,
              transitionAssignments: {},
              isOverlay: !1
            };
          G = (0, m.jsx)("span", {
            className: "pw-crisp",
            style: {
              fontFamily: (0, It.oc)(H.fontFamily, F, b.fontFamily),
              color: H.color || void 0,
              WebkitTextFillColor: "currentcolor",
              textShadow: "none",
              WebkitTextStroke: "0"
            },
            children: (0, m.jsx)("span", {
              style: c ? void 0 : {
                visibility: "hidden"
              },
              children: hy.current ? hy.current(Zc(H, i, null !== (Q = null === x || void 0 === x ? void 0 : x.mainWordRange) && void 0 !== Q ? Q : null === x || void 0 === x ? void 0 : x.mainWordIdx), d) : F
            }, c ? "pw-in" : "pw-pre")
          });
        }
        return (0, m.jsxs)("span", {
          "data-solo-key": d,
          "data-solo-group": h ? e.gid : void 0,
          onMouseDown: c ? t => Xy(t, d, e.keys) : void 0,
          onTouchStart: c ? t => Qy(t, d, e.keys) : void 0,
          style: (0, o.A)((0, o.A)({}, x && x.textCase ? {
            textTransform: "none" === x.textCase ? "none" : x.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            marginRight: r < f.length - 1 ? "0.28em" : 0,
            transform: "translate(".concat(T / 100 * p, "px, ").concat(I / 100 * D, "px) scale(").concat(j, ") rotate(").concat(M, "deg)"),
            transformOrigin: "center center",
            cursor: c ? "move" : "default",
            touchAction: "none",
            outline: v ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            zIndex: x ? 2 : 1,
            pointerEvents: c ? "auto" : "none"
          }),
          children: [G, w && (0, m.jsx)("span", {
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
            title: h ? "Resize group" : "Resize word"
          })]
        }, d);
      });
    });
  return (0, m.jsx)("span", {
    className: "solo-block",
    style: {
      display: "inline-block",
      lineHeight: 1.2,
      textAlign: "center"
    },
    children: h.map((e, t) => (0, m.jsx)(r.Fragment, {
      children: (0, m.jsx)("span", {
        style: {
          display: "block"
        },
        children: x(e, t)
      })
    }, "so_".concat(t)))
  }, t);
}
