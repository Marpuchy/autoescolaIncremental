// ===== ESTUDI: DIBUIXOS · les criatures Úniques (regals: no ixen a l'altar) (un tros de js/td/art/; va després de 13-metropoli-precisa.js) =====
// La Granoteta reina (el regal d'aniversari d'Alba) i el Tió (el regal de Nadal). (22/12, vesprada) Redibuixats en l'estil de neó amb
// precisió, com la resta de la Metròpoli (TD_FI): la mateixa postura i la mateixa idea, amb les formes ben construïdes.
// Peces que s'animen (td/14-uniques.css) i d'on ix cada tir (js/td/battle/14-uniques.js): no canviar-ne ni els noms ni els punts de gir.
// Granoteta: .ripple .lily .cape .sac (la gola) .head .crown .eye .arm (gira a 74, 75) .scepter .orb (97, 24: d'ací ixen els encanteris)
// Tió: .log (tot el tronc) .body .face .cap .tip .blanket .twig .ember .push .gifts (.al i .ar: els que llança) .butt .snow .eye
(() => {
const { f, N, P, B, D, C, R } = TD_FI, W = "#ffffff", A = {};
const E = (x, y, rx, ry = rx) => `M${f(x + rx)} ${f(y)} A${rx} ${ry} 0 1 1 ${f(x - rx)} ${f(y)} A${rx} ${ry} 0 1 1 ${f(x + rx)} ${f(y)} Z`;
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");

{ // ---------------------------------------------------------------- Granoteta reina (aigua + llum); simètrica al voltant de x = 58
  const V = "#6ef08a", b = "#0c2a18", b2 = "#174a2a", pan = "#cdeb9a", O = "#ffc84a", ob = "#4a3208", H = "#5fd0ff", hb = "#0a2440", hb2 = "#123a5e", RO = "#ff8ac4";
  const mir = fn => fn(v => f(58 - v), -1) + fn(v => f(58 + v), 1);
  // la gota: punta dreta i cercle exacte (tangents), amb la llum dins
  const gota = `${B("M0 -10 C-2.6 -5.6 -6.2 -1.4 -6.2 2.6 A6.2 6.2 0 0 0 6.2 2.6 C6.2 -1.4 2.6 -5.6 0 -10 Z", "#1673a8", "#9ae8ff", 1.5)}${P("M0 -7 C1.6 -4 4.2 -0.8 4.2 2.6 A4.2 4.2 0 0 1 0 6.8 C2.4 3 2 -3 0 -7 Z", "#58c4f4", 0.75)}${D("M-3.6 1.6 A3.8 3.8 0 0 0 -1.4 5.4", W, 1.3, 0.95)}${C(-2, -1.4, 0.8, W)}`;
  const corona = `<g class="crown">${B("M46.4 35 L43 19.4 L49.4 26 L51.4 18.6 L55 25.4 L58 12.6 L61 25.4 L64.6 18.6 L66.6 26 L73 19.4 L69.6 35 Q58 39 46.4 35 Z", ob, O, 1.8)}${P("M58 12.6 L61 25.4 L64.6 18.6 L66.6 26 L73 19.4 L69.6 35 Q64 37 58 37 Z", O, 0.25)}${D("M46 31 Q58 35 70 31", O, 1.3, 1)}${[[43, 18.4, 1.7], [51.4, 17.8, 1.3], [58, 11.4, 2], [64.6, 17.8, 1.3], [73, 18.4, 1.7]].map(([x, y, r]) => C(x, y, r, O) + C(x - 0.5, y - 0.5, r * 0.36, W)).join("")}${B("M58 23.4 L61 28 L58 32.4 L55 28 Z", "#1673a8", "#bdf2ff", 1)}${C(50.4, 31, 1.2, RO)}${C(65.6, 31, 1.2, RO)}</g>`;
  // lotus: pètals iguals girats al voltant de la base, els de darrere primer
  const pet = (a, l, w, c1) => `<g transform="rotate(${a})">${B(`M0 4 C${-w} -1 ${-w} ${-l * 0.62} 0 ${-l} C${w} ${-l * 0.62} ${w} -1 0 4 Z`, c1, RO, 1.2)}${D(`M0 1 V${-l * 0.6}`, "#ffd0e6", 0.8, 0.8)}</g>`;
  const lotus = `<g>${[-72, 72, -48, 48].map(a => pet(a, 14, 4.6, "#6a1f48")).join("")}${[-24, 24].map(a => pet(a, 15, 5, "#8a2c5e")).join("")}${pet(0, 15.6, 5.2, "#a83a74")}${C(0, 2.6, 2.6, O)}</g>`;
  const ull = x => `<g class="eye">${B(E(x, 37.6, 6.2, 6.6), "#ffe08a", O, 1.6)}<ellipse cx="${x}" cy="38" rx="4.3" ry="2.7" fill="#0a1408"/>${C(x + 1.6, 36.4, 1.5, W)}${C(x - 2, 39.2, 0.7, W, 0.8)}</g>`;
  // peu de darrere: tres dits amb la membrana i la ventosa a la punta
  const peu = (x, s) => `${B(`M${x} 96 C${f(x + s * 5)} 94 ${f(x + s * 10)} 94.6 ${f(x + s * 15)} 93.6 Q${f(x + s * 12)} 97.4 ${f(x + s * 17)} 99 Q${f(x + s * 11)} 100.4 ${f(x + s * 12)} 104 Q${f(x + s * 5)} 102.6 ${f(x - s * 3)} 101 Z`, b2, V, 1.6)}${[[15.4, 93.4], [17.4, 99], [12.2, 104.2]].map(([u, y]) => C(x + s * u, y, 1.9, V)).join("")}`;
  A.granreina = { svg: `${runeBase(H)}<g class="dir"><g class="b">
    <g class="ripple">${[0, 1].map(() => `<ellipse cx="58" cy="102" rx="47" ry="11" fill="none" stroke="${H}" stroke-width="1.2"/>`).join("")}</g>
    <g class="lily">${P("M58 104 L46 113.6 A47 10.6 0 1 1 65 113.9 Z", "#06160c")}${B("M58 101 L46 110.4 A47 10.4 0 1 1 65 110.8 Z", "#10351d", V, 1.9)}${D("M55 100 L14 98 M54 101 L21 106 M58 99 L36 92 M60 99 L80 92 M62 100 L102 98 M62 101.4 L94 106 M61 103 L78 109", V, 0.9, 0.45)}<g transform="translate(36 107) scale(0.62)">${lotus}</g></g>
    <g class="cape">${B("M42 58 C27 65 14 80 8 98 Q13 101.4 18 97 Q23.6 102 30 98.4 Q36 102 42 99 H74 Q80 102 86 98.4 Q92.4 102 98 97 Q103 101.4 108 98 C102 80 89 65 74 58 Z", hb, H, 2.3)}${mir(x => P(`M${x(16)} 60 C${x(30)} 68 ${x(41)} 82 ${x(46)} 96 L${x(40)} 97 C${x(35)} 84 ${x(27)} 72 ${x(16)} 60 Z`, hb2, 0.9) + D(`M${x(18)} 63 C${x(28)} 72 ${x(35)} 84 ${x(38.6)} 96 M${x(17)} 68 C${x(24)} 78 ${x(27)} 88 ${x(28)} 97`, H, 1.1, 0.6) + D(`M${x(47.4)} 93 Q${x(43.6)} 96 ${x(40)} 92.4 Q${x(34)} 97 ${x(28.6)} 94`, "#c8f0ff", 1.3, 0.9))}</g>
    ${mir((x, s) => peu(+x(27), s))}
    ${B("M46 63 C41 72 39 84 41 99 H75 C77 84 75 72 70 63 Z", b, V, 2)}${P("M50 67 C46.6 76 46 88 48.4 98 H67.6 C70 88 69.4 76 66 67 Z", pan, 0.9)}${D("M48 76 Q58 79.6 68 76 M47.4 84 Q58 87.6 68.6 84 M48 92 Q58 95.4 68 92", "#6a9a3e", 1.1, 0.7)}
    ${mir(x => B(`M${x(17)} 77 C${x(30)} 76 ${x(37)} 87 ${x(32.6)} 98 C${x(27)} 101 ${x(18)} 101 ${x(12)} 98.6 C${x(9.6)} 91 ${x(11)} 81 ${x(17)} 77 Z`, b2, V, 1.9) + D(`M${x(19)} 82 C${x(27)} 82.6 ${x(30.6)} 89 ${x(28)} 95`, V, 1.1, 0.6) + [[25, 83], [29.4, 89], [22, 88]].map(([u, y], i) => C(x(u), y, 1.5 - i * 0.2, V, 0.55)).join(""))}
    ${B("M45 68 C40 74 40 84 43.4 93 L49 93 C47 84 48 76 51 71 Z", b2, V, 1.6)}${B("M42 92 H50 L52.4 97 Q49.6 99.4 48.4 97 Q46.4 100 44.4 97 Q42 99.4 39.6 97 Z", b2, V, 1.4)}
    ${B("M44 62 Q58 72 72 62 L74 66.4 Q58 77.4 42 66.4 Z", hb2, H, 1.7)}${B(E(58, 72, 3.4), ob, O, 1.4)}${C(58, 72, 1.5, "#bdf2ff")}
    <g class="head"><g class="sac">${B("M43 62 C42 77 74 77 73 62 Z", pan, V, 1.7)}${D("M48 67 Q58 72 68 67", "#6a9a3e", 1, 0.7)}</g>
      ${B("M28.6 53 C28 47.4 29.8 43.6 32.4 40.6 C30 27.6 46.4 24.6 50 35 H66 C69.6 24.6 86 27.6 83.6 40.6 C86.2 43.6 88 47.4 87.4 53 C85 63.4 72 68 58 68 C44 68 31 63.4 28.6 53 Z", b, V, 2.3)}${P("M31.6 54 C38 61.6 48 63.4 58 63.4 C68 63.4 78 61.6 84.4 54 C82 62.6 70 66.4 58 66.4 C46 66.4 34 62.6 31.6 54 Z", pan, 0.85)}${N("M31 52 C37.6 60 47 62.4 58 62.4 C69 62.4 78.4 60 85 52", V, 1.5)}
      ${mir(x => C(x(3), 50, 0.9, V) + C(x(21.4), 53.4, 3.2, RO, 0.35) + [[13, 46.6, 1.5], [17.4, 49, 1.1], [10, 43, 1]].map(([u, y, r]) => C(x(u), y, r, V, 0.5)).join("") + D(`M${x(22.6)} 33.6 L${x(26)} 30.6 M${x(23.6)} 36.6 L${x(27.6)} 35`, V, 1.4, 1))}${ull(41)}${ull(75)}${corona}</g>
    <g class="arm">${B("M70 71 C75 71 79 74 82.4 76.4 L92 68.6 L96 73.4 L84 83.4 C82.4 84.6 81 84.4 79.4 83.4 L69 77.4 Z", b2, V, 1.8)}
      <g class="al scepter"><g transform="translate(97 24) rotate(5)">${B("M-1.5 12 H1.5 V75 L0 78 L-1.5 75 Z", ob, O, 1.5)}${[18, 40, 58].map(y => B(R(-2.8, y, 5.6, 2.8), ob, O, 1.1)).join("")}${B("M-9 -2 C-10 6 -5 12 0 12 C5 12 10 6 9 -2 C7.4 5 4 8.6 0 8.6 C-4 8.6 -7.4 5 -9 -2 Z", ob, O, 1.4)}${C(-9, -2.8, 1.4, O)}${C(9, -2.8, 1.4, O)}<g class="orb">${C(0, 0, 11, H, 0.16)}${gota}</g></g></g>
      ${[66.4, 70, 73.6].map((y, i) => B(`M${f(90.6 + i * 0.3)} ${y} H${f(97.4 - i * 0.4)} A1.9 1.9 0 0 1 ${f(97.4 - i * 0.4)} ${y + 3.4} H${f(90.6 + i * 0.3)} Z`, b2, V, 1.2)).join("")}</g>
  </g></g>${sparks(O)}`,
    // el que llança el ceptre, per torns (14-uniques.js): una gota d'aigua, una flor de lotus i una coroneta d'or
    cast: [`<g transform="rotate(90) scale(1.1)">${gota}</g>`, lotus, `<g transform="scale(0.8) translate(-58 -24)">${corona}</g>`],
    crown: `<g transform="translate(-58 -24)">${corona}</g>`, throw: { l: [97, 24] }, proj: `<g transform="rotate(90)">${gota}</g>` }; }

{ // ---------------------------------------------------------------- Tió (foc + natura)
  const T = "#ffab6b", tb = "#2c190d", tb2 = "#4a2c17", fu = "#d99a5c", RJ = "#ff5a5e", rb = "#4a0e16", rb2 = "#7a1a26", O = "#ffc84a", V = "#6ef08a";
  const GR = ["#5a1018", "#8a1c28", RJ], GG = ["#0d3a1e", "#175c30", "#5fe88a"], GB = ["#0f2a56", "#1b4484", "#6aa8ff"];
  // un regal: caixa amb la tapa que sobreïx, la cinta en creu i el llaç de dues anses
  const regal = (x, y, s, [b, a, c], r) => { const h = s / 2, t = s * 0.24; return `<g transform="translate(${f(x)} ${f(y)})">${B(`M${f(-h + 0.8)} ${f(-h + t)} H${f(h - 0.8)} V${f(h)} H${f(-h + 0.8)} Z`, b, c, 1.4)}${P(R(s * 0.12, -h + t + 0.6, h - 0.8 - s * 0.12 - 0.6, s - t - 1.2), a, 0.9)}${P(R(-s * 0.09, -h + t, s * 0.18, s - t), r)}${B(R(-h, -h, s, t), a, c, 1.3)}${P(R(-s * 0.09, -h, s * 0.18, t), r)}${N(`M0 ${f(-h)} C${f(-s * 0.16)} ${f(-h - s * 0.42)} ${f(-s * 0.5)} ${f(-h - s * 0.32)} ${f(-s * 0.34)} ${f(-h - s * 0.04)} Z M0 ${f(-h)} C${f(s * 0.16)} ${f(-h - s * 0.42)} ${f(s * 0.5)} ${f(-h - s * 0.32)} ${f(s * 0.34)} ${f(-h - s * 0.04)} Z`, r, 1.3)}${C(0, -h - 0.3, s * 0.08, W)}</g>`; };
  const pota = (x0, y0, x1, y1, w) => { const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L, ny = (x1 - x0) / L; return `${B(`M${f(x0 + nx * w)} ${f(y0 + ny * w)} L${f(x1 + nx * w * 0.62)} ${f(y1 + ny * w * 0.62)} Q${f(x1 + (x1 - x0) / L * 2)} ${f(y1 + (y1 - y0) / L * 2)} ${f(x1 - nx * w * 0.62)} ${f(y1 - ny * w * 0.62)} L${f(x0 - nx * w)} ${f(y0 - ny * w)} Z`, tb2, T, 1.7)}${D(`M${f(x0 + (x1 - x0) * 0.3)} ${f(y0 + (y1 - y0) * 0.3)} L${f(x0 + (x1 - x0) * 0.8)} ${f(y0 + (y1 - y0) * 0.8)}`, T, 0.9, 0.6)}`; };
  const fulla = (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${B("M0 0 C2.6 -2.4 3.2 -5 6 -4.6 C7 -6.6 10 -6 11 -4.2 C13.4 -4.4 15 -2 17 0 C15 2 13.4 4.4 11 4.2 C10 6 7 6.6 6 4.6 C3.2 5 2.6 2.4 0 0 Z", "#114022", V, 1.3)}${D("M1 0 H15", V, 0.9, 0.8)}</g>`;
  const MANTA = "M58 46 C80 45.6 98 57 104.4 72 C107.4 82 106.6 92 104.4 98 H60 C66.4 82 66.4 62 58 46 Z", ull = x => `<g class="eye">${B(E(x, 63.4, 4, 4.8), W, "#fff2dc", 1.1)}${C(x + 0.5, 64, 2.6, "#1a0c06")}${C(x + 1.4, 62.6, 1, W)}</g>`;
  A.tio = { svg: `${runeBase(T)}<g class="dir"><g class="b">
    <g class="log">${pota(45, 84, 51, 107, 2.9)}${pota(26, 84, 16.6, 107, 2.9)}
      <g class="body">${B("M34 42 C64 39.6 95 51.6 103 72 C106 82 105 92 102 98.6 C78 100.6 52 98.6 34 90 Z", tb, T, 2.2)}${D("M50 45 C62 47 72 51 80 56 M54 54 C57 55 60 56 62 58 M50 92 C58 94 66 95 74 95.6 M53 84 C57 85.4 60 86 63 86.4", T, 1.2, 0.55)}<g class="ember">${N("M56 62 L61 67 L57 73.6 L61.4 79", "#ff8a3a", 1.9)}</g><circle class="butt" cx="103" cy="86" r="1.5" fill="#000" opacity="0"/></g>
      <g class="twig">${N("M52 43 C54 38 55 34 58 29.6", T, 2.1)}${fulla(57.6, 30, -58, 0.92)}${fulla(56, 34, -8, 0.82)}${[[55.4, 35.4], [58.6, 32.2], [54, 31.6]].map(([x, y]) => B(E(x, y, 2.1), rb2, RJ, 1) + C(x - 0.6, y - 0.6, 0.6, W)).join("")}</g>
      <g class="blanket">${B(MANTA, rb, RJ, 2.2)}${P("M70 47.6 C78.6 64 78.6 82 73.4 97 H81 C86 82 85.4 66 77.4 49.6 Z M88 55 C95.4 68 96 84 92 97 H98.6 C102 84 101 70 94.6 59.4 Z", rb2, 0.9)}${P("M64.4 63 C80 61.6 94 65 103 69.6 L105 75.6 C94 71 80 68.4 65.4 69.6 Z M64.6 81 C78 79.6 93 81 106.2 83.4 L105.8 89.4 C93 87 78 86 63.4 87.4 Z", rb2, 0.9)}${D("M74 48.4 C82 65 82 82 77 97 M91.4 57 C98.6 70 98.6 84 95.4 97 M64.8 66.2 C80 65 94 68 104 72.6 M64 84.2 C78 82.8 93 84 106 86.4", O, 1.2, 0.95)}${N("M58 46 C66.4 62 66.4 82 60 98", RJ, 1.4)}${D(seq(12, i => `M${f(61.6 + i * 3.8)} 98.4 v4.2 `), O, 1.5, 0.95)}</g>
      <g class="face">${B(E(34, 66, 21.4, 24.4), tb2, T, 2.3)}${D(seq(16, i => { const a = i * Math.PI / 8 + 0.2; return `M${f(34 + 18.6 * Math.cos(a))} ${f(66 + 21.4 * Math.sin(a))} L${f(34 + 20.6 * Math.cos(a))} ${f(66 + 23.4 * Math.sin(a))} `; }), T, 1.2, 0.7)}${P(E(34, 66, 17.4, 20.2), fu)}<ellipse class="push" cx="34" cy="66" rx="17.4" ry="20.2" fill="#ff3a30"/>
        ${D(E(34, 66, 17.4, 20.2) + E(34, 66, 13.6, 15.8) + E(34, 66, 9.4, 11), "#8a5426", 1.1, 0.75)}${D("M34 86.2 L33 79.6 M50.8 60.6 L46 62.4 M17.4 60 L21 61.6", "#8a5426", 1.2, 0.9)}${C(22.4, 73, 3.4, RJ, 0.4)}${C(45.6, 73, 3.4, RJ, 0.4)}
        ${ull(27)}${ull(41)}${D("M23.6 56.6 Q27 54.4 30 56 M38 56 Q41 54.4 44.4 56.6", "#5a3010", 1.6, 1)}${B(E(34, 71.2, 3.2, 2.9), "#c8242e", RJ, 1.2)}${C(33, 70.2, 0.9, W)}${D("M26.4 76.4 Q34 83.4 41.6 76.4 M25.4 75.4 L27 77.4 M42.6 75.4 L41 77.4", "#4a240a", 1.8, 1)}</g>
      <g class="cap"><g class="tip">${B("M46 26 C30 10 7 15.6 3.6 34 C2.4 42 2.8 47 4 50.4 C5.6 55 12.8 54.4 13.2 49 C13.6 41 18 36 28 36 Z", rb2, RJ, 2)}${D("M38 24 C26 18.4 13 22.4 9.6 35 C8.8 39.6 8.6 44 8.8 48", RJ, 1.2, 0.6)}</g>
        ${B("M14.6 52 C15.4 34 28 23.6 42 24.6 C52.4 27.6 55.4 40 53.4 52 C42 44 26 44 14.6 52 Z", rb, RJ, 2.1)}${P("M42 24.6 C52.4 27.6 55.4 40 53.4 52 C49.4 49 45 47.4 40.6 46.6 C44.4 39 45.4 31 42 24.6 Z", rb2)}${D("M27 30 C22 34.4 19.4 39 18.4 45 M36 27 C32 32 30 38 29.6 43.6", RJ, 1.1, 0.6)}
        ${B("M12.6 50.4 C25 41.4 43 41.4 55.4 50.4 L54 57 C42 48.6 26 48.6 14 57 Z", "#16100c", O, 1.7)}${D("M18 50.6 L19 53 M26 47 L26.6 49.6 M34 46 V48.6 M42 47 L41.4 49.6 M50 50.6 L49 53", O, 1.1, 0.7)}</g></g>
    <g class="gifts"><g class="hop">${regal(101, 92, 9.6, GB, W)}</g><g class="al">${regal(91, 101, 13.4, GR, O)}</g><g class="ar">${regal(109, 102, 11.6, GG, O)}</g></g>
  </g></g><g class="snow">${[[24, 4, 3], [92, 26, 2.6], [72, 12, 3.2], [112, 40, 2.4], [2, 8, 2.8]].map(([x, y, r], i) => `<path d="${seq(3, k => { const a = k * Math.PI / 3, u = f(r * Math.cos(a)), v = f(r * Math.sin(a)); return `M${f(x - u)} ${f(y - v)} L${f(x + +u)} ${f(y + +v)} `; })}" stroke="#dff0ff" stroke-width="1.1" stroke-linecap="round" style="animation-delay:calc(${f(-i * 0.7)}s / var(--tv, 1))"/>`).join("")}</g>`,
    throw: { l: [92, 101], r: [109, 102] }, // (sense c: si no, no llançaria els regals del costat; el «Caga tió» busca .butt)
    proj: regal(0, 0, 13.4, GR, O), projR: regal(0, 0, 12, GG, O), projB: regal(0, 0, 12, GB, W),
    lid: (c, r) => N("M-6.4 0 H6.4", c, 3) + N("M0 -1 C-2 -6 -6.4 -4.6 -4 -1 M0 -1 C2 -6 6.4 -4.6 4 -1", r, 1.4) }; }

Object.assign(TD_ART, A);
})();
