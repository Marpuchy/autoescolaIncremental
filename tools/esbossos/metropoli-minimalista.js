// MOSTRA 2 (no és del joc): minimalista. Silueta fosca en dos plans, una línia de neó i un sol accent de color
window.MOSTRA = (() => {
const f = v => (+v).toFixed(1);
const P = (d, c, o = 1) => `<path d="${d}" fill="${c}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
const L = (d, c, w = 1.8, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ""}/>`;
const glow = (d, c, w = 1.8) => L(d, c, w * 3.6, 0.16) + L(d, c, w);
const F = (d, fill, c, w = 1.8, pla = "", cp = "") => L(d, c, w * 3.6, 0.16) + P(d, fill) + (pla ? P(pla, cp) : "") + L(d + "", c, w);
const mir = fn => fn(v => f(60 - v)) + fn(v => f(60 + v));
const lit = (d, c, w = 2.6) => L(d, c, w * 2.8, 0.25) + L(d, c, w); // una ranura de llum
const O = {};
O.falco = (() => { const c = "#5ff0e0", a = "#12303a", b = "#0b1f28", y = "#ffce3a";
  return `${runeBase(c)}<g class="b">
    ${F("M54 78 L51 110 L60 104 L69 110 L66 78 Z", b, c)}
    ${mir(X => F(`M${X(7)} 36 C${X(24)} 40 ${X(38)} 60 ${X(42)} 100 L${X(28)} 86 L${X(24)} 94 L${X(16)} 78 L${X(7)} 84 Z`, a, c))}
    ${P("M67 36 C84 40 98 60 102 100 C94 74 82 56 67 48 Z", c, 0.22)}${P("M53 36 C36 40 22 60 18 100 C26 74 38 56 53 48 Z", c, 0.22)}
    ${F("M60 12 C69 16 72 26 70 36 L68 68 L60 88 L52 68 L50 36 C48 26 51 16 60 12 Z", b, c, 1.8, "M60 12 C69 16 72 26 70 36 L68 68 L60 88 Z", a)}
    ${P("M55.6 13.6 L60 3 L64.4 13.6 L60 17 Z", y)}${lit("M53.6 24 L57 26.4 M66.4 24 L63 26.4", y, 2)}</g>`; })();
O.ratpenat = (() => { const c = "#4ff0dc", a = "#12353a", b = "#0a2026", k = "#ff4a8a";
  return `${runeBase(c)}<g class="b">${F("M10 4 H110 V11 H10 Z", "#1c2530", "#8fa0b4", 1.6)}
    <g class="hang">${L("M54 11 V26 M66 11 V26", "#8fa0b4", 2.4)}
    ${F("M60 24 C82 28 92 50 82 74 L60 84 L38 74 C28 50 38 28 60 24 Z", b, c, 1.8, "M60 24 C82 28 92 50 82 74 L60 84 Z", a)}${L("M60 24 V80 M60 24 C70 38 74 56 71 78 M60 24 C50 38 46 56 49 78", c, 1.2, 0.55)}
    ${mir(X => F(`M${X(9)} 78 L${X(36)} 70 L${X(34)} 102 L${X(12)} 96 Z`, a, c) + `<g class="spk"><circle cx="${X(25)}" cy="86.6" r="8" fill="${b}" stroke="${k}" stroke-width="1.8"/><circle cx="${X(25)}" cy="86.6" r="2.8" fill="${k}"/></g>`)}
    ${F("M46 76 H74 L71 94 L60 104 L49 94 Z", b, c, 1.8, "M60 76 H74 L71 94 L60 104 Z", a)}${lit("M52.4 86 L57 88.4 M67.6 86 L63 88.4", k, 2.2)}</g></g>`; })();
O.mecha = (() => { const c = "#5fe3ff", a = "#16304a", b = "#0c1c2e", k = "#ff4ad8", m = "#ffb347";
  return `${runeBase(c)}<g class="b">
    ${F("M40 74 H55 L56 108 H36 Z", b, c, 1.8, "M48 74 H55 L56 108 H47 Z", a)}${F("M65 74 H80 L84 108 H64 Z", b, c, 1.8, "M73 74 H80 L84 108 H75 Z", a)}${L("M60 25 V32", c, 2)}
    ${F("M34 32 H86 L78 74 H42 Z", b, c, 1.8, "M60 32 H86 L78 74 H60 Z", a)}
    ${mir(X => F(`M${X(26)} 26 H${X(46)} L${X(44)} 44 H${X(27)} Z`, a, c))}
    ${L("M20 44 V62", c, 2)}${F("M13 62 H27 L25 84 H15 Z", b, c)}${lit("M20 86 V92 A5 5 0 1 1 13 95", "#cfe6f4", 2.2)}
    ${L("M100 44 V60", c, 2)}<g class="fist">${F("M91 60 H109 L111 82 H89 Z", "#3a2408", m)}${L("M96 74 V82 M100 74 V82 M104 74 V82", m, 1.4)}${P("M94 85 H106 L100 98 Z", k, 0.85)}</g>
    <g class="core"><circle cx="60" cy="52" r="10" fill="${b}" stroke="${k}" stroke-width="2"/><circle cx="60" cy="52" r="14" fill="${k}" opacity="0.14"/><circle cx="60" cy="52" r="4.4" fill="${k}"/></g>
    <g class="head">${F("M48 6 H72 L70 25 H50 Z", b, c, 1.8, "M60 6 H72 L70 25 H60 Z", a)}${lit("M53.6 15 H66.4", k, 3)}</g></g>`; })();
O.crancneo = (() => { const c = "#5dffa0", a = "#14402c", b = "#0b2419", m = "#ffb347";
  return `${runeBase(c)}<g class="b">
    ${mir(X => glow(`M${X(28)} 78 L${X(44)} 72 L${X(52)} 90 M${X(28)} 86 L${X(40)} 86 L${X(46)} 102 M${X(22)} 92 L${X(30)} 96 L${X(33)} 108`, c, 2.4))}
    ${mir(X => `<g>${L(`M${X(30)} 62 L${X(46)} 54 L${X(46)} 38`, "#9fb0bf", 2.6)}<g class="pinch">${F(`M${X(46)} 40 C${X(34)} 32 ${X(34)} 20 ${X(42)} 11 L${X(46)} 27 L${X(50)} 11 C${X(58)} 20 ${X(58)} 32 ${X(46)} 40 Z`, "#3a2408", m)}</g></g>`)}
    ${F("M32 28 H88 L94 64 H26 Z", b, c, 1.8, "M60 28 H88 L94 64 H60 Z", a)}${L("M46 34 L43 58 M60 34 V58 M74 34 L77 58", c, 1.2, 0.5)}
    ${F("M24 64 H96 C96 84 80 98 60 98 C40 98 24 84 24 64 Z", b, c, 1.8, "M60 64 H96 C96 84 80 98 60 98 Z", a)}
    ${lit("M44 74 L52 77 M76 74 L68 77", "#eafff0", 2.6)}${L("M38 86 H45 M50 86 H57 M63 86 H70 M75 86 H82", m, 2.6)}
    <g class="beacon">${P("M54 28 V21 H66 V28 Z", m)}<circle cx="60" cy="23" r="11" fill="${m}" opacity="0.16"/></g></g>`; })();
return O;
})();
