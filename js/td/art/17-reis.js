// ===== ESTUDI: DIBUIXOS · les Úniques dels Reis (23/12): l'Estrella dels Reis i el Tió dels Reis (va després de 12-uniques.js) =====
// Estrella: .cua (tres cintes: .c0 .c1 .c2) .star .nucli (d'ací ix la llum) .corones (.k0 .k1 .k2). No té cara: no és un animal.
// Tió dels Reis: el mateix Tió (les mateixes peces i gestos) amb corona, mantell reial i l'estel dalt de la branqueta.
(() => {
const { f, N, P, B, D, C } = TD_FI, W = "#ffffff", O = "#ffd65a", OL = "#fff3b8", ob = "#5a3d08";
// un estel de vuit puntes: cada punta, mitja clara i mitja fosca (facetes)
const estel = (cx, cy, L, r, o = {}) => { const { lit = "#ffe9a0", dim = "#c98a1e", line = O, w = 1.8 } = o, at = (a, q) => [cx + Math.sin(a) * q, cy - Math.cos(a) * q], fmt = p => `${f(p[0])} ${f(p[1])}`; let fc = "", out = "";
  L.forEach((len, i) => { const a = i * Math.PI / 4, p0 = at(a - Math.PI / 8, r), p1 = at(a, len), p2 = at(a + Math.PI / 8, r); fc += P(`M${cx} ${cy}L${fmt(p0)}L${fmt(p1)}Z`, lit) + P(`M${cx} ${cy}L${fmt(p1)}L${fmt(p2)}Z`, dim); out += `${i ? "L" : "M"}${fmt(p0)}L${fmt(p1)}`; });
  return fc + N(out + "Z", line, w); };
const corona = (x, y, s, g, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${B("M-11 7L-13 -7L-6 -1L0 -11L6 -1L13 -7L11 7Q0 10.5 -11 7Z", ob, O, 1.7)}${P("M0 -11L6 -1L13 -7L11 7Q5 9 0 9Z", O, 0.3)}${D("M-10.6 3.6Q0 7 10.6 3.6", O, 1.2, 1)}${[[-13, -8], [0, -12.4], [13, -8]].map(([u, v]) => C(u, v, 1.9, g)).join("")}${C(0, 2.4, 2, g)}</g>`;

{ const cx = 72, cy = 44, cinta = (d, c, k, w) => `<g class="c${k}">${P(d, c, 0.22)}${N(d, c, w)}</g>`;
  TD_ART.estrellareis = { svg: `${runeBase(O)}<g class="dir"><g class="b">
    <g class="cua">${cinta("M66 50C46 58 26 74 4 104C32 86 54 72 74 58Z", "#ff9f5a", 0, 1.6)}${cinta("M62 44C40 46 16 56 -4 78C24 66 46 60 70 54Z", "#c9a6ff", 1, 1.5)}${cinta("M70 54C58 68 46 84 36 108C54 90 68 74 80 58Z", "#7fdcff", 2, 1.5)}
      ${[[14, 90, 1.8], [28, 70, 1.4], [8, 72, 1.2], [44, 90, 1.7], [34, 84, 1.2], [50, 64, 1.5]].map(([x, y, r]) => C(x, y, r, OL)).join("")}${D("M60 56C42 66 26 80 14 94M60 50C40 54 22 62 8 73M70 60C60 72 52 84 44 98", W, 0.9, 0.6)}</g>
    <circle cx="${cx}" cy="${cy}" r="37" fill="${O}" opacity="0.13" class="halo"/>
    <g class="star">${estel(cx, cy, [41, 21, 34, 21, 47, 21, 34, 21], 10.5)}${C(cx, cy, 8.4, OL)}${C(cx, cy, 4.4, W)}<circle class="nucli" cx="${cx}" cy="${cy}" r="12" fill="${W}" opacity="0"/></g>
    <g class="corones"><g class="k0">${corona(104, 78, 0.78, "#ff5a6e", 8)}</g><g class="k1">${corona(83, 100, 0.78, "#6ef08a", -4)}</g><g class="k2">${corona(110, 16, 0.72, "#6ab8ff", 12)}</g></g>
  </g></g>${sparks(O)}`, throw: { c: true }, proj: estel(0, 0, [11, 5.5, 9, 5.5, 11, 5.5, 9, 5.5], 3, { w: 1.2 }), estel }; }

{ // les peces del Tió, amb el mantell reial (blau nit i or), la corona i l'estel de cua a la branqueta
  const T = TD_ART.tio; let s = T.svg;
  const peça = (cls, next) => { const i = s.indexOf(`<g class="${cls}">`), j = s.indexOf(next, i); if (i < 0 || j < 0) throw new Error(`17-reis: no trobe ${cls}`); return [i, j]; };
  { const [i, j] = peça("blanket", '<g class="face">'), M = s.slice(i, j).replaceAll("#4a0e16", "#17185a").replaceAll("#7a1a26", "#2c2a8c").replaceAll("#ff5a5e", "#8f8cff");
    const pell = `<g>${B("M58 46C66.4 62 66.4 82 60 98L68.6 98C75 82 75 62 67.4 46.4Z", "#f4efe2", "#fffaf0", 1.4)}${[[65, 53], [69, 60], [67.6, 68], [71, 76], [67, 84], [68.4, 92]].map(([x, y]) => `<path d="M${x} ${y - 2.6}l1.6 4.6l-3.2 0Z" fill="#26202e"/>`).join("")}</g>`;
    s = s.slice(0, i) + M.replace(/<\/g>\s*$/, `${[[84, 58], [94, 78], [84, 90]].map(([x, y]) => estel(x, y, [4.6, 2, 4, 2, 4.6, 2, 4, 2], 1.2, { w: 0.6 })).join("")}${pell}</g>\n      `) + s.slice(j); }
  { const [i, j] = peça("cap", '<g class="gifts">'), C2 = B("M14 52L9.6 23L21.4 34L34 14L46.6 34L58.4 23L54 52Q34 44 14 52Z", ob, O, 2.2) + P("M34 14L46.6 34L58.4 23L54 52Q44 47.6 34 47.6Z", O, 0.32) + B("M12.8 50.6C25 42 43 42 55.2 50.6L54 57.4C42 49 26 49 14 57.4Z", "#6a1a3a", O, 1.7)
      + [[9.6, 21.6, "#ff5a6e", 2.7], [34, 11.8, "#7fdcff", 3.4], [58.4, 21.6, "#6ef08a", 2.7]].map(([x, y, c, r]) => C(x, y, r, c) + C(x - 0.8, y - 0.9, r * 0.34, W)).join("") + [[24, 48.6], [34, 46.8], [44, 48.6]].map(([x, y], k) => C(x, y, 1.8, ["#6ef08a", "#ff5a6e", "#7fdcff"][k])).join("") + D("M21.4 34L25 43.6M46.6 34L43 43.6M34 22V42", O, 1.1, 0.7);
    s = s.slice(0, i) + `<g class="cap"><g class="tip"></g>${C2}</g></g>\n    ` + s.slice(j); }
  { const [i, j] = peça("twig", '<g class="blanket">');
    s = s.slice(0, i) + `<g class="twig">${N("M58 45C62 36 66 28 74 21", "#ffab6b", 2.1)}<g class="estel">${P("M78 20C92 18 104 24 116 38C102 32 90 30 78 26Z", "#ff9f5a", 0.35)}${N("M80 20C92 19 104 25 114 36M80 25C90 28 98 32 104 38", "#ffcf8a", 1.2)}${C(76, 17, 17, O, 0.16)}${estel(76, 17, [18, 9, 14, 9, 18, 9, 14, 9], 4.6, { w: 1.4 })}${C(76, 17, 3.4, W)}</g></g>\n      ` + s.slice(j); }
  s = s.replace(runeBase("#ffab6b"), runeBase(O));
  TD_ART.tioreis = { ...T, svg: s }; }
})();
