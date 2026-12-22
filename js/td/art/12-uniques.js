// ===== ESTUDI: DIBUIXOS · les criatures Úniques (regals: no ixen a l'altar) (un tros de js/td/art/) =====
// La Granoteta reina (el regal d'aniversari d'Alba) i el Tió (el regal de Nadal). Refetes el 22/12: figures amb volum
// (color pla + ombra + llum, com la Balena remolí) i la vora de neó de la resta. Porten cara (ho va demanar Marc): els
// ulls parpellegen baixant la parpella (.lid). Sense degradats ni clipPath: el dibuix es repeteix molt i els ids xocarien.
// Peces que s'animen: Granoteta: .ripple .lily .cape .thr (la gola) .head .crown .shine .arm .scepter .orb (la gota: d'ací ixen els encanteris)
// Tió: .body .face .cap .tip .blanket .fold .twig .ember .brow .gifts (.al i .ar: els que llança) .butt (d'on ixen) .snow
(() => {
const f = v => (+v).toFixed(1);
const P = (d, fill, op = 1) => `<path d="${d}" fill="${fill}"${op < 1 ? ` opacity="${op}"` : ""}/>`;
const L = (d, c, w = 1, op = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${op < 1 ? ` opacity="${op}"` : ""}/>`;
const C = (x, y, r, fill, op = 1) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${fill}"${op < 1 ? ` opacity="${op}"` : ""}/>`;
const E = (x, y, rx, ry, fill, op = 1, rot = 0) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${rx}" ry="${ry}" fill="${fill}"${op < 1 ? ` opacity="${op}"` : ""}${rot ? ` transform="rotate(${rot} ${f(x)} ${f(y)})"` : ""}/>`;
// una forma amb la vora de neó: halo, farciment i línia clara
const S = (d, fill, rim, w = 1.5) => L(d, rim, w * 3.2, 0.2) + `<path d="${d}" fill="${fill}" stroke="${rim}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
// una extremitat: un traç gros amb la seua vora i la llum al costat
const limb = (d, w, fill, rim) => L(d, rim, w + 2.6) + L(d, fill, w);
const star4 = (x, y, r, c) => P(`M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z`, c);
const A = {};

// ------------------------------------------------------------------ Granoteta reina (aigua + llum)
const G = { d: "#14532f", m: "#2b8a48", l: "#4fbf62", hi: "#a6f28a", rim: "#8df59a", be: "#d9f5b0", bs: "#a9d886" };
const AU = { d: "#8a5410", m: "#f0ab2c", l: "#ffe28a", rim: "#fff0b8" };
const WT = { d: "#0a2f55", m: "#125a8c", l: "#2b93c9", rim: "#7fe3ff" };
const PK = ["#d94f96", "#f57fb8", "#ffb6d9"];
// un pètal (la punta amunt) girat al voltant de la seua base
const petal = (x, y, h, w, a, c, r = "#ffe0f0") => `<path transform="translate(${f(x)} ${f(y)}) rotate(${a})" d="M0 0 C${-w} ${-h * 0.35} ${-w * 0.7} ${-h * 0.8} 0 ${-h} C${w * 0.7} ${-h * 0.8} ${w} ${-h * 0.35} 0 0 Z" fill="${c}" stroke="${r}" stroke-width="0.7"/>`;
const lotus = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">
  ${[-72, 72, -48, 48].map(a => petal(0, 0, 13, 4.6, a, PK[0])).join("")}${[-34, 34, 0].map(a => petal(0, 0, 14, 4.8, a, PK[1])).join("")}
  ${[-17, 17].map(a => petal(0, 1, 11, 4.4, a, PK[2])).join("")}${C(0, -2.5, 2.2, AU.m)}${C(-0.5, -3.2, 0.9, AU.l)}</g>`;
// l'ull: glòbul daurat, nineta gran, dues brillantors, la parpella (.lid, baixa en parpellejar) i les pestanyes
const frogEye = (x, y, s) => `${E(x, y, 7.4, 7.6, "#fffbe6")}${E(x + s * 0.7, y + 0.6, 5.7, 6.1, AU.m)}${E(x + s * 0.7, y + 1.6, 4.9, 5, "#ffd768")}${E(x + s * 0.8, y + 0.5, 3.9, 4.7, "#10141a")}
  ${C(x - 1.3, y - 1.9, 1.7, "#fff")}${C(x + 1.9, y + 2.5, 0.8, "#fff", 0.85)}
  <g class="lid"><path d="M${x - 8} ${y - 8} H${x + 8} V${y + 1} A8 8 0 0 1 ${x - 8} ${y + 1} Z" fill="${G.m}"/>${L(`M${x - 7.6} ${y + 2.6} A8 8 0 0 0 ${x + 7.6} ${y + 2.6}`, G.d, 1.4)}</g>
  ${L(`M${x - 7.6} ${y - 1} A7.8 7.8 0 0 1 ${x + 7.6} ${y - 1}`, G.d, 1.8)}
  ${L(`M${x - s * 6.6} ${y - 4.4} l${-s * 3.4} -2 M${x - s * 7.6} ${y - 1.6} l${-s * 3.6} -0.5`, "#0d3a20", 1.3)}`;
const foot = s => { const X = v => f(58 + s * v); // palmell: tres dits amb la membrana i els botonets
  return S(`M${X(16)} 96 C${X(24)} 94 ${X(31)} 96 ${X(36)} 99 Q${X(33)} 100 ${X(33)} 103 Q${X(29)} 101.5 ${X(26)} 104.6 Q${X(23)} 102 ${X(17)} 103.4 C${X(13)} 101 ${X(12)} 98 ${X(16)} 96 Z`, G.m, G.rim, 1.1)
    + L(`M${X(20)} 98.5 L${X(34.5)} 99.4 M${X(20)} 99 L${X(32)} 102.4 M${X(19)} 99.4 L${X(25.6)} 103.6`, G.l, 1.5)
    + C(X(35.6), 99.3, 1.5, G.hi) + C(X(32.8), 102.9, 1.5, G.hi) + C(X(26), 104.2, 1.5, G.hi); };
const thigh = s => { const X = v => f(58 + s * v);
  return S(`M${X(14)} 98 C${X(12)} 86 ${X(18)} 78 ${X(25)} 79 C${X(33)} 80 ${X(34)} 92 ${X(28)} 98 Z`, G.m, G.rim, 1.4)
    + P(`M${X(14.6)} 97 C${X(20)} 97.4 ${X(28)} 96 ${X(30.6)} 89 C${X(32)} 94 ${X(29)} 97.4 ${X(27.6)} 97.4 Z`, G.d, 0.7)
    + L(`M${X(19)} 84 C${X(22)} 81.4 ${X(26)} 81.6 ${X(28.4)} 84.6`, G.hi, 1.5, 0.8) + C(X(22), 88.5, 1.5, G.d, 0.55) + C(X(26.4), 90, 1.1, G.d, 0.55); };
const capeSide = s => { const X = v => f(58 + s * v);
  return S(`M${X(16)} 60 C${X(28)} 64 ${X(37)} 80 ${X(43)} 97 Q${X(39)} 96 ${X(37)} 100 Q${X(33)} 97.4 ${X(29)} 101 Q${X(24)} 98 ${X(18)} 100 L${X(10)} 70 Z`, WT.m, WT.rim, 1.4)
    + P(`M${X(17)} 64 C${X(26)} 72 ${X(29)} 86 ${X(29)} 99.6 Q${X(24)} 98 ${X(18)} 99 L${X(12)} 72 Z`, WT.d)
    + L(`M${X(21)} 65.4 C${X(30)} 74 ${X(34)} 86 ${X(36)} 97`, WT.l, 2.4, 0.75)
    + L(`M${X(19)} 62.4 C${X(29)} 68 ${X(36)} 81 ${X(40.8)} 95`, AU.m, 1.5) // el galó d'or de la vora
    + [[31, 80], [35, 89]].map(([x, y]) => star4(+X(x), y, 2.1, AU.l)).join(""); };
// el ceptre: vareta daurada de jonc, calze de lotus i la gota d'aigua encesa. (0,0) = el centre de la gota
const drop = P("M0 -9.5 C-3.6 -4 -6 -1 -6 2.4 A6 6 0 0 0 6 2.4 C6 -1 3.6 -4 0 -9.5 Z", "#35b8f0") + P("M-6 2.4 A6 6 0 0 0 6 2.4 C6 1 5.6 0 5 -1.4 C5 4 -1 6 -6 2.4 Z", "#0f78b8", 0.8)
  + P("M-0.4 -5.6 C-2.8 -2 -4 0 -3.8 2.2 C-2.6 1 -1.4 -2 -0.4 -5.6 Z", "#d8f8ff") + L("M0 -9.5 C-3.6 -4 -6 -1 -6 2.4 A6 6 0 0 0 6 2.4 C6 -1 3.6 -4 0 -9.5 Z", "#c8f6ff", 1.1) + C(2.4, 3.2, 1, "#fff", 0.9);
const calyx = petal(0, 12, 13, 3.4, -58, AU.m, AU.rim) + petal(0, 12, 13, 3.4, 58, AU.m, AU.rim) + petal(0, 12, 8, 3.6, -26, AU.l, AU.rim) + petal(0, 12, 8, 3.6, 26, AU.l, AU.rim) + E(0, 12.6, 3.4, 2, AU.m) + L("M-3 12.2 H3", AU.rim, 0.8);
const rod = len => L(`M0 13 V${len}`, AU.d, 4) + L(`M0 13 V${len}`, AU.m, 2.6) + L(`M-0.6 14 V${len - 1}`, AU.l, 0.9);
const crown = `<g class="crown">${E(58, 32.6, 12.5, 3.2, "#5a3408")}
  ${P("M45.6 31 L43.4 16.6 L50.6 23.4 L58 10.6 L65.4 23.4 L72.6 16.6 L70.4 31 Q58 36.6 45.6 31 Z", AU.m)}
  ${P("M58 10.6 L65.4 23.4 L72.6 16.6 L70.4 31 Q66 33.4 58 33.9 Z", "#c77d16", 0.65)}${P("M46.6 29 L45.4 20.6 L50.4 25.4 L49.4 30.4 Z M53 25 L58 15.4 L57.4 26 Z", AU.l, 0.85)}
  ${L("M45.6 31 L43.4 16.6 L50.6 23.4 L58 10.6 L65.4 23.4 L72.6 16.6 L70.4 31", AU.rim, 1.2)}
  ${P("M45.4 29 Q58 34.6 70.6 29 L70.2 33.4 Q58 39 45.8 33.4 Z", "#ffc84a")}${L("M45.4 29 Q58 34.6 70.6 29 M45.8 33.4 Q58 39 70.2 33.4", AU.rim, 0.9)}
  ${[[49.4, 32.8], [66.6, 32.8]].map(([x, y]) => C(x, y, 1.4, PK[1])).join("")}${C(58, 34.2, 1.6, PK[1])}
  ${[[43.4, 15.8], [72.6, 15.8]].map(([x, y]) => C(x, y, 2.1, "#fff4fa") + C(x + 0.4, y + 0.5, 1.2, "#ffc6e2")).join("")}
  <g transform="translate(58 25) scale(0.52)">${drop}</g><g class="shine">${star4(58, 9.4, 4.6, "#fffbe0")}</g></g>`;
A.granreina = { svg: `${runeBase(WT.rim)}<g class="dir"><g class="b">
    <g class="ripple">${[0, 1].map(() => `<ellipse cx="60" cy="102" rx="49" ry="12" fill="none" stroke="${WT.rim}" stroke-width="1"/>`).join("")}</g>
    <g class="lily">${E(60, 104, 44, 10, "#0a3a26")}${S("M66 100 L84 92.6 A44 10 0 1 1 71 91.7 Z", "#1f7a45", "#7df0a0", 1.2)}
      ${P("M66 100 L20 104 A44 10 0 0 0 90 109 Z", "#17603a", 0.6)}
      ${[[-46, 0], [-38, 6], [-20, 9], [4, 9.6], [24, 7], [36, 1], [-34, -5]].map(([x, y]) => L(`M66 100 L${66 + x} ${100 + y}`, "#7df0a0", 0.8, 0.5)).join("")}</g>
    <g class="cape">${capeSide(-1)}${capeSide(1)}</g>
    ${thigh(-1)}${thigh(1)}
    ${S("M43 64 C36 74 37 92 43 100 Q58 104 73 100 C79 92 80 74 73 64 Z", G.m, G.rim, 1.4)}
    ${P("M73 66 C78 76 78 92 72.6 99.6 Q68 101 63 101.4 C72 94 73 78 68 66 Z", G.d, 0.6)}
    <g class="thr">${P("M58 66 C70 68 71.6 86 67 98 Q58 101.6 49 98 C44.4 86 46 68 58 66 Z", G.be)}${P("M66 74 C69 84 68.4 92 66.6 98 Q62 100 57 100 C64 94 66.6 84 66 74 Z", G.bs)}</g>
    ${foot(-1)}${foot(1)}
    ${limb("M44 72 C40 80 43 88 48 94", 5.6, G.l, G.rim)}${L("M43 74 C40.6 80 42.6 86 45.6 90.6", G.hi, 1.2, 0.8)}
    ${[[-3.4, 2.6], [0.2, 4], [3.8, 2.8]].map(([x, y]) => limb(`M48.4 94 l${x} ${y}`, 1.8, G.l, G.rim) + C(48.4 + x, 94 + y, 1.4, G.hi)).join("")}
    ${[-78, 78, -52, 52, -26, 26, 0].map((a, i) => petal(58 + a * 0.13, 65 - Math.abs(a) * 0.02, 13.5, 5.4, 180 - a * 0.92, PK[i < 2 ? 0 : i < 4 ? 1 : 2])).join("")}
    <g class="head">
      ${C(40.6, 37, 10.6, G.rim)}${C(75.4, 37, 10.6, G.rim)}${C(40.6, 37, 9.3, G.l)}${C(75.4, 37, 9.3, G.m)}
      ${S("M29.6 53 C28.6 41 42 35.6 58 35.6 C74 35.6 87.4 41 86.4 53 C85.6 64 72 70.6 58 70.6 C44 70.6 30.4 64 29.6 53 Z", G.m, G.rim, 1.5)}
      ${C(40.6, 37.6, 8.8, G.l)}${C(75.4, 37.6, 8.8, G.m)}
      ${P("M31 55 C34 65 46 69.8 58 69.8 C70 69.8 83 65 85.4 54 C80 61 70 64.4 58 64.4 C46 64.4 36 61 31 55 Z", G.be)}
      ${P("M85.4 54 C83 65 70 69.8 58 69.8 C52 69.8 46 68.8 41.4 66.6 C58 69 76 65 85.4 54 Z", G.bs, 0.9)}
      ${P("M33 46 C38 41 48 39.4 56 39.4 C46 41.4 38 45 34 51 Z", G.hi, 0.6)}
      ${[[52, 44, 1.5], [64.6, 44.6, 1.8], [60, 41.4, 1.1], [80, 49, 1.3], [36, 51.6, 1.2]].map(([x, y, r]) => C(x, y, r, G.d, 0.5)).join("")}
      <g class="sac">${E(58, 71, 15, 10.5, G.rim)}${E(58, 71, 13.8, 9.3, G.be)}${E(61, 73.6, 9.6, 5.8, G.bs, 0.7)}${E(52.4, 67.4, 4, 2.2, "#fff", 0.7, -20)}</g>
      ${L("M35.4 55.6 Q44 65 58 65 Q72 65 80.6 55.6", "#0d3a20", 1.6)}${L("M33.6 56.4 Q34.6 55.6 36.4 54.2 M82.4 56.4 Q81.4 55.6 79.6 54.2", "#0d3a20", 1.3)}
      ${C(55.6, 50.4, 0.8, G.d)}${C(60.4, 50.4, 0.8, G.d)}${E(38.6, 51.6, 3.8, 2.2, "#ff9fbe", 0.85)}${E(77.4, 51.6, 3.8, 2.2, "#ff9fbe", 0.85)}
      ${frogEye(40.6, 37, 1)}${frogEye(75.4, 37, -1)}${crown}</g>
    <g transform="translate(58 73)">${C(0, 0, 4.4, AU.d)}${C(0, 0, 3.6, AU.m)}<g transform="translate(0 0.4) scale(0.36)">${drop}</g></g>
    <g class="arm">${limb("M73 74 C79 80 87 79 93 72", 5.6, G.l, G.rim)}${L("M75 74.6 C80 78 86 77.4 90.4 73", G.hi, 1.2, 0.8)}
    <g class="al scepter"><g transform="translate(97 24) rotate(5)">${C(0, 0, 14, WT.rim, 0.06)}${C(0, 0, 11, WT.rim, 0.08)}${C(0, 0, 8.6, WT.rim, 0.12)}${rod(76)}${calyx}<g class="orb">${drop}</g>
      ${[30, 46, 62].map(y => L(`M-2.6 ${y} H2.6`, AU.rim, 1.5)).join("")}</g></g>
    ${[[-0.6, 67.6], [-0.2, 71], [0.2, 74.2]].map(([dx, y]) => limb(`M91 ${y} L${97 + dx} ${y - 0.6}`, 2, G.l, G.rim)).join("")}</g>
    ${lotus(25, 106, 0.95)}
  </g></g>${sparks(AU.m)}`,
  // el que llança el ceptre, per torns (14-uniques.js): una gota d'aigua, una flor de lotus i una coroneta d'or
  cast: [`<g class="uq-spark">${C(0, 0, 14, WT.rim, 0.12)}${C(0, 0, 10.5, WT.rim, 0.18)}</g><g transform="rotate(90) scale(1.15)">${drop}</g>`,
    `${C(0, 0, 15, PK[1], 0.16)}<g transform="translate(0 6)">${lotus(0, 0, 1.15)}</g>`,
    `${C(0, 0, 15, AU.m, 0.18)}<g transform="scale(0.8) translate(-58 -24)">${crown}</g>`],
  crown: `<g transform="translate(-58 -24)">${crown}</g>`,
  throw: { l: [97, 24] },
  proj: `<g transform="rotate(90)">${drop}</g>` };

// ------------------------------------------------------------------ Tió (foc + natura)
const W = { d: "#3d2212", m: "#7a4a26", l: "#a86c3a", hi: "#d9a066", rim: "#ffc890" };
const R = { d: "#7a0f18", m: "#d3202c", l: "#ff5a55", rim: "#ff9a90" };
const gift = (x, y, s, c, r, rot = 0) => { const h = s / 2, k = s / 12; // la capsa amb la tapa, la cinta i el llaç
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(k * 10) / 10})"><rect x="-5.4" y="-3" width="10.8" height="9" rx="0.8" fill="${c[0]}"/><rect x="1.6" y="-3" width="3.8" height="9" fill="${c[1]}"/>
    <rect x="-1.2" y="-3" width="2.4" height="9" fill="${r}"/><rect x="-6.2" y="-5" width="12.4" height="3.2" rx="0.8" fill="${c[2]}"/><rect x="-1.4" y="-5" width="2.8" height="3.2" fill="${r}"/>
    <path d="M0 -5 C-2 -10 -7 -9 -5.4 -6.2 C-4.6 -5 -2 -5 0 -5 C2 -5 4.6 -5 5.4 -6.2 C7 -9 2 -10 0 -5 Z" fill="${r}" stroke="#fff" stroke-width="0.5"/>
    <path d="M-6.2 -5 H6.2 V-1.8 H5.4 V6 H-5.4 V-1.8 H-6.2 Z" fill="none" stroke="#fff" stroke-width="0.7" stroke-linejoin="round" opacity="0.9"/></g>`; };
const GR = ["#d3202c", "#96121c", "#ef4048"], GG = ["#1f9a4c", "#126a34", "#38c468"], GB2 = ["#2f6fe0", "#1d4aa6", "#5a96ff"];
// l'ull pintat a la fusta, amb la parpella de fusta
const logEye = (x, y) => `${E(x, y, 4.9, 5.8, "#fffdf4")}${E(x - 0.7, y + 0.8, 3.2, 4.1, "#1a1210")}${C(x - 1.9, y - 1.1, 1.5, "#fff")}${C(x + 0.6, y + 2.6, 0.7, "#fff", 0.8)}
  <g class="lid"><ellipse cx="${x}" cy="${y}" rx="5.5" ry="6.4" fill="#e0ab70"/>${L(`M${x - 4.8} ${y + 2} Q${x} ${y + 6} ${x + 4.8} ${y + 2}`, W.d, 1.4)}</g>${L(`M${x - 4.9} ${y - 1.6} A4.9 5.8 0 0 1 ${x + 4.9} ${y - 1.6}`, W.d, 1.2)}`;
const leaf = (x, y, a, h = 9, c = "#3fc46a") => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0 C-4 ${-h * 0.3} -3.4 ${-h * 0.8} 0 ${-h} C3.4 ${-h * 0.8} 4 ${-h * 0.3} 0 0 Z" fill="${c}" stroke="#b6ffc4" stroke-width="0.7"/><path d="M0 -0.6 V${-h + 1.6}" stroke="#0f5a2c" stroke-width="0.8"/></g>`;
const holly = (x, y, a, k = 1) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${k})" d="M0 0 Q-1.2 -2 -3.4 -1.8 Q-2.4 -4 -4 -5.4 Q-2 -6 -2.4 -8.4 Q-0.8 -8.2 0 -11 Q0.8 -8.2 2.4 -8.4 Q2 -6 4 -5.4 Q2.4 -4 3.4 -1.8 Q1.2 -2 0 0 Z" fill="#1f9a4c" stroke="#a8ffbe" stroke-width="0.6"/>`;
// la manta: cau per damunt del llom (vora de davant corba, vora de baix amb serrell)
const MANTA = "M57 45 C68 44 92 53 103 65 C109 72 109 86 106 97 C92 101 72 101 60 98 C65 82 65 62 57 45 Z";
A.tio = { svg: `${runeBase("#ff8a5a")}<g class="dir"><g class="b">
    <g class="log"><g class="legs">${limb("M44 82 L51 106", 4.6, W.d, W.rim)}${limb("M24 82 L15 107", 5, W.m, W.rim)}${L("M22.4 84 L14.6 105", W.hi, 1.1, 0.7)}</g>
    <g class="body">
      ${S("M33 42 C52 40 84 48 100 68 C107 78 106 94 98 98 C80 101 52 98 34 90 Z", W.m, W.rim, 1.5)}
      ${P("M36 84 C54 92 82 95 101 90 C100 95 99 97.4 97 97.6 C80 100 54 97 35 89.4 Z", W.d)}
      ${L("M50 47 C60 48 70 51 78 55 M52 55 C62 56 72 60 80 65 M54 75 C64 79 78 81 90 80 M53 84 C64 87 78 89 90 88", W.d, 1.5, 0.8)}
      ${L("M50 50.6 C58 51.2 64 53 70 55.4 M54 79 C62 82 72 84 82 84", W.hi, 1, 0.6)}
      <g class="ember">${L("M50 66 L54 63 L57 68 L62 65.4 M51 88 L55 85.6 L58 89", "#ff5a1a", 2.6, 0.55)}${L("M50 66 L54 63 L57 68 L62 65.4 M51 88 L55 85.6 L58 89", "#ffd45a", 1)}</g>
      <circle class="butt" cx="104" cy="84" r="1.5" fill="#000" opacity="0"/></g>
    <g class="twig">${limb("M52 45 C53 37 57 33 62 30", 2.2, W.m, W.rim)}${leaf(55, 37, -46, 9, "#2fae58")}${leaf(58, 33.6, 74, 10)}${leaf(62, 30.4, 22, 11, "#5ce084")}</g>
    <g class="blanket">${L(MANTA, "#ff9a90", 4.6, 0.18)}${P(MANTA, R.m)}
      ${P("M92 55 C98 59 102 63 104 67 C108 74 108 86 105 96.6 C100 98.6 94 99.4 89 99.6 C97 86 98 70 92 55 Z", R.d, 0.6)}
      ${[["M68 45.6 C77 60 77 82 72 99.6", 4.2], ["M82 49.6 C91 63 91 84 86 99.6", 4.2], ["M95 57 C102 68 103 84 99 98.4", 4]].map(([d, w]) => L(d, "#12663a", w, 0.85) + L(d, "#ffe28a", 0.8, 0.9)).join("")}
      ${["M62 57 C76 57 94 64 107 76", "M64 72 C78 72 94 77 108 86", "M63 87 C78 88 94 90 107 92.6"].map(d => L(d, "#12663a", 3.6, 0.6) + L(d, "#ffe28a", 0.8, 0.9)).join("")}
      ${L("M61 47 C68 47 80 51 90 57", "#ffb0a8", 1.6, 0.6)}
      <g class="fold">${P("M57 45 C65 62 65 82 60 98 L64.4 98.8 C69.4 82 69.4 62 61.6 45.2 Z", "#fff1d0")}${L("M57 45 C65 62 65 82 60 98", "#fff", 1)}</g>
      ${L("M60 98 C72 101 92 101 106 97", "#fff1d0", 2.2)}
      ${Array.from({ length: 13 }, (_, i) => { const t = i / 12, x = 61 + 44.4 * t, y = 99 + Math.sin(t * Math.PI) * 1.4 - t * 0.6; return L(`M${f(x)} ${f(y)} l${f(-0.6 + t * 1.4)} 4`, "#fff1d0", 1.3); }).join("")}
      ${P("M57.4 45.6 C60 40.6 66 41.6 68.4 44 C72 40.4 79 42.4 80.6 46.6 C85 44.4 91 48.6 91.4 52.8 C96 52.4 101 57.6 102.6 63.6 C98 62.6 95 60 91.6 58.4 C89 60 86 55.6 82.4 54 C79 56 76 50.6 71.4 50 C67 53 62 48 57.4 45.6 Z", "#f4f9ff")}
      ${P("M59 45.8 C64 47 67 50 71.4 48.4 C76 49 79 53.4 82.4 52.4 C86 54 89 58 91.6 56.8 C95 58.4 98 61 102 62.4 L102.6 63.6 C98 62.6 95 60 91.6 58.4 C89 60 86 55.6 82.4 54 C79 56 76 50.6 71.4 50 C67 53 62 48 57.4 45.6 Z", "#a9c8ee")}</g>
    <g class="face">
      ${E(34, 66, 22.6, 25.4, W.rim)}${E(34, 66, 21.2, 24, W.d)}${E(33.4, 66, 18.8, 21.4, "#e0ab70")}
      ${P("M50 56 C55 72 46 88 32 87.4 C22 87 16 79 15 71 C20 82 30 85 38 81 C46 77 50 67 50 56 Z", "#b97c42", 0.75)}
      ${[[15.6, 18], [11.8, 13.8], [7.6, 9.2]].map(([a, b]) => `<ellipse cx="33.6" cy="66.6" rx="${a}" ry="${b}" fill="none" stroke="#b97c42" stroke-width="1" opacity="0.7"/>`).join("")}
      ${L("M49.6 72 L43.6 70 M45 80.6 L41 76.6 M19 76.6 L22.4 74.6", W.d, 1.1, 0.7)}
      ${E(20.6, 73, 3.8, 2.7, "#ff6a5a", 0.65)}${E(45.4, 73, 3.8, 2.7, "#ff6a5a", 0.65)}
      <g class="push">${E(33.4, 67, 18.6, 21, "#e8261c", 0.5)}${[[14, 58, -1], [12, 66, -1], [54, 57, 1]].map(([x, y, s]) => `<path class="sweat" d="M${x} ${y - 4} q${3 * s} 4.4 0 6 q${-3 * s} -1.6 0 -6 Z" fill="#9fe4ff"/>`).join("")}</g>
      ${logEye(25.4, 63.6)}${logEye(41, 63.6)}
      <g class="brow">${L("M20.6 55.6 Q25 52.8 29.4 55 M37.4 55 Q41.6 52.8 46 55.6", W.d, 1.9)}</g>
      ${P("M26 75 Q33 78.4 40.4 75 Q39 82.6 33 82.6 Q27.4 82.4 26 75 Z", "#5a1a14")}${P("M29.4 80.6 Q33 78.2 37 80.6 Q35.4 82.6 33 82.6 Q30.8 82.6 29.4 80.6 Z", "#ff7a72")}${L("M24.8 74.4 Q33 78.8 41.6 74.4", W.d, 1.5)}
      ${C(32.8, 71, 3.7, R.m)}${C(31.6, 69.7, 1.2, "#ffc0b8")}</g>
    <g class="cap">
      ${S("M14.6 50 C15 34 27 22 41 24 C52 26 55 38 53.4 50 C42 42 26 42 14.6 50 Z", R.m, R.rim, 1.3)}
      ${P("M43 25 C52 28 54.6 38 53 49 C50 47 47.4 45.8 44.4 45 C48 38 47.4 30 43 25 Z", R.d, 0.65)}
      <g class="tip">${S("M44 25.4 C34 15 15 14 6.6 25 C0.6 33 1.4 45 5.4 50.4 C8 53.6 12.6 51.6 12.2 47.4 C11.6 40 14.6 33.6 22 31.6 C30 29.6 38 29.6 44 25.4 Z", R.m, R.rim, 1.3)}
        ${P("M5.4 50.4 C2 44 2.4 34 7.6 27 C6.6 36 7.4 44 10.4 51.4 C8.6 52.4 6.6 52 5.4 50.4 Z M22 31.6 C30 29.6 38 29.6 44 25.4 C38 25 28 26 21 27.6 C15 29.4 11.6 35 11.4 42 C12.4 36 16 33 22 31.6 Z", R.d, 0.6)}
        ${L("M13 22.6 C20 17.6 29 18 35.4 21.4", "#ffb0a8", 1.7, 0.75)}</g>
      ${S("M12.8 51.4 C24 40 43 40 55 51.4 C56.6 54 54.6 58 51.6 56.6 C42 47.6 26 47.6 16.2 56.6 C13 58 11 54 12.8 51.4 Z", "#2a1420", "#ff9a90", 1.1)}
      ${L("M17 51.8 C27 43.8 41 43.8 50.6 51.6", "#7a4a5a", 1.1, 0.8)}
      <g transform="translate(47 46.6)">${holly(0, 0, -62)}${holly(0, 0, 58)}${C(-1.8, 0.2, 2, "#ff3a40")}${C(1.8, 0.4, 2, "#ff3a40")}${C(0, -2.6, 2, "#ff3a40")}${[[-2.4, -0.4], [1.2, -0.2], [-0.6, -3.2]].map(([x, y]) => C(x, y, 0.6, "#fff")).join("")}</g></g>
    </g><g class="gifts"><g class="hop">${gift(101, 94, 10, GB2, "#fff", 4)}</g><g class="al">${gift(92, 102, 14, GR, "#ffd45a", -4)}</g><g class="ar">${gift(108, 103, 12, GG, "#fff1d0", 5)}</g></g>
  </g></g><g class="snow">${[[24, 4, 2.2], [98, 26, 2.6], [74, 12, 2], [48, 2, 1.6], [112, 44, 1.8], [2, 6, 1.8], [86, 34, 1.5]].map(([x, y, r], i) => `<path d="M${x} ${y - r} V${y + r} M${f(x - r * 0.87)} ${y - r / 2} L${f(x + r * 0.87)} ${y + r / 2} M${f(x - r * 0.87)} ${y + r / 2} L${f(x + r * 0.87)} ${y - r / 2}" stroke="#e8f4ff" stroke-width="0.9" stroke-linecap="round" style="animation-delay:${(-i * 0.5).toFixed(1)}s"/>`).join("")}</g>`,
  throw: { l: [92, 102], r: [108, 103] }, // (sense c: si no, no llançaria els regals del costat; el «Caga tió» busca .butt)
  proj: gift(0, 1, 14, GR, "#ffd45a"), projR: gift(0, 1, 12, GG, "#fff1d0"), projB: gift(0, 1, 12, GB2, "#fff"),
  lid: (c, r) => `<rect x="-7" y="-2" width="14" height="4" rx="1" fill="${c}" stroke="#fff" stroke-width="0.7"/><path d="M0 -2 C-2 -8 -8 -7 -6 -3.4 C-5 -2 -2 -2 0 -2 C2 -2 5 -2 6 -3.4 C8 -7 2 -8 0 -2 Z" fill="${r}"/>` };

Object.assign(TD_ART, A);
})();
