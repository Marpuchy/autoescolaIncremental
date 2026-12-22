// ===== ESTUDI: DIBUIXOS · les formes de neó de les Matrícules de l'Abisme, redibuixades amb precisió (va després de 14-metropoli-mh.js) =====
// (22/12) Les tres últimes formes de cada una (2 desperta, 3 sobrecarregada, 4 de neó); la 0 i la 1 es queden com estaven (10-mh-metropoli.js).
// Cada una conserva la seua història (TD_MH_METRO_DATA, js/td/data.js) i la silueta de l'Abisme, i va canviant peça a peça.
const TD_NEO = (() => {
  const { f, N, P, B, D, C, R } = TD_FI;
  const E = (x, y, rx, ry = rx) => `M${f(x + rx)} ${f(y)} A${rx} ${ry} 0 1 1 ${f(x - rx)} ${f(y)} A${rx} ${ry} 0 1 1 ${f(x + rx)} ${f(y)} Z`;
  const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const pol = (x, y, r, a) => [x + r * Math.cos(a), y + r * Math.sin(a)];
  const pts = a => a.map(([x, y]) => `${f(x)} ${f(y)}`).join(" L");
  // con de trànsit, fanal i llamp: iguals a totes
  const con = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${P("M-5 0 L-1.4 -14 H1.4 L5 0 Z", "#ff7a2a")}${P("M-3.9 -4.4 L-2.9 -8 H2.9 L3.9 -4.4 Z", "#fff")}${D("M-5 0 L-1.4 -14 H1.4 L5 0 Z", "#ffc29a", 1, 1)}${B(R(-7, 0, 14, 2.6), "#2a2e36", "#ff7a2a", 1)}</g>`;
  const llamp = (x, y, s, a, c = "#ffe14a") => `<path d="M1.6 -7 L-3.4 0.8 H-0.4 L-1.6 7 L3.4 -1.2 H0.4 Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${s})" fill="${c}" stroke="#fff" stroke-width="0.7" stroke-linejoin="round"/>`;
  const posa = (id, fn) => { const M = TD_MH_METRO[id], old = TD_MH_METRO_STAGE[id], g = k => k < 2 ? old(k) : fn(k); TD_MH_METRO_STAGE[id] = g; M.svg = fn(4); M.phases = [M.phases[0], M.phases[1], fn(2), fn(3)]; };
  return { E, seq, pol, pts, con, llamp, posa, MO: "#9aa0aa", MK: "#22262e", S2: "#cfd6e0", pink: "#ff4ad8", cyan: "#4af0ff", amber: "#ffb347", red: "#ff4a5a", green: "#3fdc6a", yellow: "#ffe14a", white: "#eef2ff" };
})();

// ---------------------------------------------------------------- tanda 1: Rotonda àuria, Cranc del camió, Plànol del metro, Anell d'alta tensió
(() => {
const { f, N, P, B, D, C, R, mir } = TD_FI, X = TD_NEO, { E, seq, pol, pts, con, llamp, posa, MO, MK, S2 } = X, W = "#ffffff";

{ // Rotonda àuria: la closca és una espiral àuria de veritat (creix φ cada mitja volta). La paret, el carril i les cambres són la mateixa
  // corba a escales diferents: 2, closca d'asfalt amb els primers cotxes; 3, les cambres són places i illes de cases, i el cap, de neó; 4, l'aparcament
  const c = TD_GLOW.alg, O = "#ffc23f", PHI = (1 + Math.sqrt(5)) / 2, EX = 58, EY = 67, R0 = 42, A0 = -0.98;
  const r = t => R0 * PHI ** (-t / Math.PI), at = (t, q = 1) => pol(EX, EY, r(t) * q, A0 - t); // t = 0 a la boca, creix cap a dins
  const corba = (t0, t1, q = 1) => { const n = Math.ceil(Math.abs(t1 - t0) / 0.09); return Array.from({ length: n + 1 }, (_, i) => at(t0 + (t1 - t0) * i / n, q)); };
  const cotxe = (x, y, a, k, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${f(s)})">${P("M7 -2.6 L20 -6 V6 L7 2.6 Z", "#fff6c0", 0.22)}${B("M-6.4 -2.4 C-6.4 -3.8 -5.6 -4 -4.4 -4 H4 C6 -4 7 -2.6 7 0 C7 2.6 6 4 4 4 H-4.4 C-5.6 4 -6.4 3.8 -6.4 2.4 Z", "#0d0b18", k, 1.5)}${P("M1 -3 L3.6 -2.4 V2.4 L1 3 Z M-4.4 -2.6 L-2.6 -3 V3 L-4.4 2.6 Z", "#8fdcff", 0.85)}${C(6.2, -2.4, 0.9, W)}${C(6.2, 2.4, 0.9, W)}</g>`;
  const perfil = (x, y, k) => `<g transform="translate(${x} ${y})">${B("M-9 0 V-3.4 C-9 -4.6 -7.6 -5 -6 -5.2 L-3.4 -9 H3 L6 -5.2 C8.4 -5 9.4 -4 9.4 -2.4 V0 Z", "#0d0b18", k, 1.6)}${P("M-4.4 -5.4 L-2.8 -7.8 H-0.6 V-5.4 Z M0.6 -5.4 V-7.8 H2.4 L4.4 -5.4 Z", "#8fdcff", 0.85)}${[-5, 5.4].map(q => B(E(q, 0, 2.1), "#14161a", S2, 1)).join("")}${C(8.8, -3, 1, "#fff6c0")}</g>`;
  const casa = (x, y, w, h, n) => `${B(R(x, y - h, w, h), "#141028", c, 1.5)}${B(R(x - 1, y - h - 2.4, w + 2, 2.4), "#221a44", c, 1)}${seq(Math.floor((h - 4) / 6.4), i => seq(Math.floor(w / 5.6), j => P(R(x + 2.4 + j * ((w - 1.6) / Math.floor(w / 5.6)), y - h + 3 + i * 6.4, 2.8, 3.4), X.yellow, (i * 2 + j + n) % 3 ? 0.9 : 0.22)))}`;
  const cambra = `<path d="M-7 7 A14 14 0 0 1 7 -7 V-0.4 A7.4 7.4 0 0 0 -0.4 7 Z" fill="#2a1e08"/>${N("M-7 7 A14 14 0 0 1 7 -7 V-0.4 A7.4 7.4 0 0 0 -0.4 7 Z", O, 1.9)}`;
  posa("espiral", k => { const paret = corba(0, 13), nc = [0, 0, 3, 5, 7][k], colr = [X.red, X.cyan, X.yellow, X.pink, X.green];
    const cars = Array.from({ length: nc }, (_, i) => { const t = 0.62 + i * (k === 2 ? 1.3 : k === 3 ? 0.98 : 0.86), [x, y] = at(t, 1 / PHI ** 0.94); const a = (A0 - t) * 180 / Math.PI - 90 - 9; return `<g class="car c${i % 3}">${cotxe(x, y, a, colr[i % 5], r(t) / R0 * 0.86 + 0.08)}</g>`; }).join("");
    const envans = Array.from({ length: k === 2 ? 12 : 16 }, (_, i) => { const t = 0.4 + i * (k === 2 ? 0.52 : 0.36); return `M${pts([at(t, 0.98), at(t, k === 2 ? 0.42 : 0.79)])}`; }).join(" ");
    // cap de cavallet: el coll recte, el cap acotat en angle, el morro en tub que s'obri a la punta i la galta
    const cap = "M66 51 C75 49 81.4 42 82.4 33 C82.8 27 79.6 21.6 80.6 14.6 C82 6 89 1.4 96 2.6 C100.6 3.4 103.6 6.4 105.6 9.6 L117 21.4 C119.6 20.4 122.6 23.2 121.6 26 C120.4 29 116.8 31.4 114 30.2 C112.4 29.4 112.4 27.4 113.2 26 L102.4 20.6 C101.6 24.4 98.6 26.8 97.8 30.6 C96.2 37 96.6 47 90 55 C84 61.6 77 63.6 72 62 Z";
    return `${runeBase(c)}<g class="b">
      ${k >= 3 ? casa(3, 104, 17, k >= 4 ? 40 : 28, 0) + (k >= 4 ? casa(98, 104, 17, 34, 1) : casa(99, 104, 15, 24, 1)) : ""}
      ${k >= 4 ? `${N("M22 106 V44 C22 39 20 37 15 37", MO, 1.6)}${P("M16 35.4 H8 L9 39.4 H15 Z", X.yellow)}${P("M9 39.4 H15 L20 61 H3 Z", X.yellow, 0.14)}` : ""}
      <g class="tail">${N("M44 92 C38 101 27 104 20 100 C13 96 14 86 21 85 C27 84.4 30 90 26 93", c, 5)}${D("M40 96.6 L42.4 99.4 M33 100.4 L34 103.6 M25.6 101 L25 104.4 M18 97.4 L15.4 99.6 M15.6 91 L12.4 90.4", c, 1.4, 0.9)}</g>
      ${P(`M${pts(corba(0, 2 * Math.PI))} Z`, "#17142a")}${k === 2 ? D(envans, c, 1.4, 0.75) : D(envans, k >= 4 ? W : c, k >= 4 ? 1.1 : 1.2, k >= 4 ? 0.85 : 0.7)}
      ${D(`M${pts(corba(0.1, 9.4, 1 / PHI ** 0.94))}`, "#0c0a16", 1, 0.9)}<path class="lane" d="M${pts(corba(0.1, 8.6, 1 / PHI ** 0.94))}" fill="none" stroke="${X.yellow}" stroke-width="1.3" stroke-dasharray="4 3" stroke-linecap="round"/>
      ${N(`M${pts(paret)}`, k >= 3 ? c : O, k >= 3 ? 2.8 : 2.4)}${k >= 3 ? D(`M${pts(corba(0.05, 6.2, 0.955))}`, O, 1, 0.9) : N(`M${pts(corba(0, 5.6))}`, c, 2.6)}${cars}${C(EX, EY, 5, X.yellow, 0.25)}${C(EX, EY, 2.2, W)}
      <g class="fin">${B("M97.4 36 L108 32.6 C109.4 36 109 41 106.4 45 L95 46 Z", "#141028", k >= 3 ? X.pink : c, 1.5)}${D("M97 39 L107.6 36.6 M96.4 42.6 L107 41.4", k >= 3 ? X.pink : c, 0.9, 0.9)}</g>
      <g class="head" style="transform-origin:78px 54px">${D("M84.6 7.4 L78.6 1.6 L86.8 3.4 L85.4 -5.6 L91.4 1.4 L94.8 -6.4 L97.4 2", k >= 3 ? X.yellow : c, 1.9, 1)}${B(cap, "#1a1434", c, 2.6)}${D("M84 34 L96.4 38 M82 43 L93.6 48 M76.6 51.4 L85 58 M84.4 25 L97 29", c, 1.2, 0.7)}${D("M107.4 13.6 L104.6 17.4 M111.2 17.4 L108.6 21 M97.6 20.6 C100 20.4 101.6 18.6 101.6 16", c, 1.1, 0.8)}${k >= 3 ? C(95, 11.6, 7, X.yellow, 0.25) : ""}${C(95, 11.6, 3.3, k >= 3 ? X.yellow : W)}${C(95.8, 11.8, 1.7, "#0c0a16")}${C(96.3, 11, 0.6, W)}</g>
      ${k >= 4 ? `${N("M91 106 V86", MO, 1.5)}${B(E(91, 79, 7.2), "#1a4aa8", W, 1.3)}${[0, 120, 240].map(a => `<path d="M0 -3.9 A3.9 3.9 0 0 1 3.4 -1.9" transform="translate(91 79) rotate(${a})" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M4.6 -2.9 L3.9 0.3 L1.6 -1.5 Z" transform="translate(91 79) rotate(${a})" fill="#fff"/>`).join("")}` : con(88, 104, 0.9)}</g>
      ${k >= 3 ? `<g class="al">${perfil(12, 106, X.cyan)}</g><g class="ar">${perfil(108, 106, X.pink)}</g>` : `<g class="al"><g transform="translate(12 42)">${cambra}</g></g><g class="ar"><g transform="translate(108 76) rotate(90)">${cambra}</g></g>`}${sparks(X.yellow)}`; }); }

{ // Cranc del camió del fem: la closca fa de xassís i el contenidor, de caixa. Potes articulades de tres trams, ulls amb tija, pinces
  // hidràuliques (.clawl/.clawr, el css les tanca). 2, caixa amb rodes i la primera urpa; 3, la segona, les llums i la franja; 4, el camió sencer
  const c = TD_GLOW.prg, A = X.amber, b = "#0f2a1c", b2 = "#0b2015";
  const pota = (s, a) => { const [h, q, g, t] = a.map(([x, y]) => [60 + s * x, y]), l = (u, v, w) => N(`M${f(u[0])} ${u[1]} L${f(v[0])} ${v[1]}`, c, w); return l(h, q, 3.6) + l(q, g, 2.8) + B(`M${f(g[0] - 1.6)} ${g[1]} L${f(t[0])} ${t[1]} L${f(g[0] + 1.6)} ${g[1]} Z`, b, c, 1.3) + [q, g].map(([x, y]) => B(E(x, y, 2.1), b, c, 1.1)).join(""); };
  const potes = [[[24, 80], [40, 72], [52, 82], [56, 95]], [[25, 86], [42, 83], [50, 93], [52, 106]], [[22, 91], [35, 92], [41, 99], [41, 108]]];
  // urpa: braç amb pistó des del xassís, colze i dues dents que tanquen exactes
  const urpa = s => { const X0 = v => f(60 + s * v); return `<g class="${s < 0 ? "clawl" : "clawr"}">${N(`M${X0(27)} 78 L${X0(45)} 68`, MO, 4)}${N(`M${X0(45)} 68 L${X0(52)} 54`, MO, 3.6)}${D(`M${X0(33)} 71 L${X0(49)} 60`, W, 1.6, 0.9)}${B(E(60 + s * 45, 68, 3.4), MK, S2, 1.4)}${C(60 + s * 45, 68, 1.2, A)}
    <g class="pinch">${B(`M${X0(48)} 55 H${X0(58)} L${X0(57)} 49 H${X0(49)} Z`, "#2e1c08", A, 1.6)}${B(`M${X0(49)} 50 C${X0(41)} 46 ${X0(40)} 36 ${X0(47)} 29 L${X0(51.6)} 32.6 C${X0(47.6)} 38 ${X0(49)} 43 ${X0(53)} 47 Z`, "#2e1c08", A, 1.8)}${B(`M${X0(57)} 50 C${X0(65)} 46 ${X0(66)} 36 ${X0(59)} 29 L${X0(54.4)} 32.6 C${X0(58.4)} 38 ${X0(57)} 43 ${X0(53)} 47 Z`, "#2e1c08", A, 1.8)}${D(`M${X0(44)} 40 L${X0(47)} 40.4 M${X0(62)} 40 L${X0(59)} 40.4`, A, 1.2, 0.9)}</g></g>`; };
  const clau = s => `<g class="${s < 0 ? "al" : "ar"}">${N(s < 0 ? "M24 44 C16 44 20 60 11 60 C20 60 16 76 24 76" : "M96 44 C104 44 100 60 109 60 C100 60 104 76 96 76", c, 4)}</g>`;
  const recicla = `<g transform="translate(60 54)">${[0, 120, 240].map(a => `<g transform="rotate(${a})">${P("M-3.2 -8.6 L0 -10.4 L6 -3.6 L8.4 -5 L7.2 2 L0.6 -0.4 L3 -1.8 L-0.6 -6 L-2 -3.4 L-5.2 -5.2 Z", c, 0.95)}</g>`).join("")}</g>`;
  const farcell = (x, y, a, k) => `<g transform="translate(${x} ${y}) rotate(${a})">${[B(R(-6, -4.4, 12, 8.8), "#4a2f16", "#c8925a", 1.2) + D("M-6 0 H6 M0 -4.4 V4.4", "#c8925a", 0.8, 0.8), P("M-5 0 L-2.5 -4.4 H2.5 L5 0 L2.5 4.4 H-2.5 Z M2 0 A2 2 0 1 0 -2 0 A2 2 0 1 0 2 0 Z", MO).replace("<path", '<path fill-rule="evenodd"'), B("M-3 -4.6 H3 V4.6 H-3 Z", "#6a2420", X.red, 1.1) + D("M-3 -2 H3 M-3 2 H3", W, 0.8, 0.8)][k]}</g>`;
  posa("crancreial", k => `${runeBase(c)}<g class="b">
    <g class="legs">${potes.map(p => pota(-1, p) + pota(1, p)).join("")}</g>
    ${k >= 4 ? `${N("M91 66 V27 C91 24 93 23 96 23", MO, 3)}${P("M89 30 H93 V52 H89 Z", MK)}${D("M89.6 33 H92.4 M89.6 37 H92.4 M89.6 41 H92.4 M89.6 45 H92.4", S2, 1, 0.9)}${C(101, 18, 4.4, "#6a7280", 0.55)}${C(107, 11, 5.8, "#6a7280", 0.35)}${C(114, 3, 7, "#6a7280", 0.2)}` : ""}
    ${mir(x => B(E(x(19), 100, 7.4), "#14161a", S2, 1.7) + D(E(x(19), 100, 4.4), MO, 1, 0.9) + D(seq(8, i => { const [p, q] = pol(x(19), 100, 5.4, i * Math.PI / 4), [u, v] = pol(x(19), 100, 7.4, i * Math.PI / 4); return `M${f(p)} ${f(q)} L${f(u)} ${f(v)} `; }), MO, 1, 0.8) + C(x(19), 100, 1.7, S2))}
    ${B("M33 70 L35 39 H85 L87 70 Z", b2, c, 2.4)}
    ${k >= 4 ? `<g>${[[43, 63, -12, 0], [55, 64, 20, 1], [66, 63, 8, 0], [78, 64, -18, 2], [48, 53, 30, 2], [60, 54, -8, 0], [72, 53, 24, 1], [44, 44.6, 0, 1], [56, 45, 14, 0], [68, 44.6, -22, 2], [78, 46, 10, 0]].map(a => farcell(...a)).join("")}</g>${D("M35 39 L33 70 M85 39 L87 70", c, 1.4, 1)}` : `<path class="gc-fill" d="M35.4 68.6 H84.6 L83.4 41 H36.6 Z" fill="${c}" opacity="0.42"/>${D("M46 39 L45 70 M74 39 L75 70", c, 1.5, 0.7)}${recicla}`}
    ${k >= 4 ? D("M48.2 39 L47.4 70 M60 39 V70 M71.8 39 L72.6 70", c, 1.7, 0.9) : ""}${B(R(31, 34, 58, 5), MK, S2, 1.7)}${N("M85.6 44 H93 V68 H88", MO, 2)}${C(93, 44, 1.6, A)}
    ${k >= 3 ? `${P("M30 70 H90 V76 H30 Z", "#1a1608")}${P(seq(8, i => `M${31 + i * 7.6} 76 L${34.6 + i * 7.6} 70 H${38.2 + i * 7.6} L${34.6 + i * 7.6} 76 Z `), A)}${D(R(30, 70, 60, 6), A, 1, 1)}` : ""}
    ${B("M27 84 C27 76 37 73 48 73 H72 C83 73 93 76 93 84 C93 93 80 98 60 98 C40 98 27 93 27 84 Z", b, c, 2.7)}${B("M27.4 82 L20.6 78 L29 77 Z", b, c, 1.3)}${B("M92.6 82 L99.4 78 L91 77 Z", b, c, 1.3)}
    ${k >= 3 ? seq(5, i => `<rect class="led l${i}" x="${43.4 + i * 7}" y="76" width="5.2" height="3.4" rx="1.2" fill="${i < (k >= 4 ? 5 : 2) ? A : "#2a2e36"}" stroke="${A}" stroke-width="0.7"/>`) : D("M42 78 H78", c, 1.3, 0.6)}
    ${mir(x => N(`M${x(9)} 84 V${77}`, c, 2) + B(E(x(9), 82, 4.4), W, c, 1.4) + C(x(8.4), 82.4, 2.2, "#08160f") + C(x(8.9), 81.6, 0.8, W))}${mir(x => B(E(x(23), 86, 3.6, 3), k >= 3 ? "#fff6c0" : MK, k >= 3 ? A : MO, 1.2))}${B("M51 90 H69 L66.6 94.6 H53.4 Z", "#06120c", c, 1.3)}${D("M55 90 V94.4 M59 90 V94.4 M63 90 V94.4", c, 0.9, 0.9)}
    ${N("M60 34 V32", MO, 3)}${B("M55.4 32 C55.4 24.4 64.6 24.4 64.6 32 Z", "#8a4a08", A, 1.6)}${B(R(53.6, 31.4, 12.8, 2.8), MK, S2, 1)}${k >= 4 ? `<g class="beacon"><circle cx="60" cy="32" r="22" fill="none"/>${P("M60 29 L82 21 V37 Z M60 29 L38 21 V37 Z", A, 0.28)}</g>` : C(60, 29, k * 3 + 2, A, 0.2)}</g>
    ${urpa(-1)}${k >= 3 ? urpa(1) : clau(1)}${sparks(A)}`); }

{ // Plànol del metro: l'estrella és un pentagrama exacte i cada braç es torna una línia que només gira a 45°, com als plànols de veritat.
  // 2, tres línies i dos braços d'estrella; 3, les cinc i l'intercanviador, damunt del plànol; 4, el panell sencer amb la llegenda i el tren
  const c = TD_GLOW.dad, b = "#1a1608", K = [X.red, X.cyan, X.green, X.yellow, X.pink], CX = 60, CY = 58;
  const ex = [0, 1, 2, 3, 4].map(i => pol(CX, CY, 42, -Math.PI / 2 + i * Math.PI * 0.4)), inn = [0, 1, 2, 3, 4].map(i => pol(CX, CY, 42 * 0.382, -Math.PI / 2 + (i + 0.5) * Math.PI * 0.4));
  const L = [[[60, 58], [60, 40], [67, 33], [67, 13]], [[60, 58], [76, 58], [88, 46], [106, 46]], [[60, 58], [76, 74], [76, 84], [86, 94]], [[60, 58], [44, 74], [44, 84], [34, 94]], [[60, 58], [44, 58], [32, 46], [14, 46]]];
  const ST = [[[60, 47], [67, 30], [67, 13]], [[72, 58], [88, 46], [106, 46]], [[70, 68], [76, 80], [86, 94]], [[50, 68], [44, 80], [34, 94]], [[48, 58], [32, 46], [14, 46]]];
  const linia = i => N(`M${pts(L[i])}`, K[i], 3.6), estac = i => ST[i].map(([x, y], j) => `<circle class="st s${(i + j) % 3}" cx="${x}" cy="${y}" r="${j === 2 ? 4.2 : 3}" fill="#fff" stroke="${j === 2 ? K[i] : "#0c0e18"}" stroke-width="${j === 2 ? 2.2 : 1.5}"/>`).join("");
  const node = (x, y, q = 6.4) => P(E(x, y, q), b) + N(E(x, y, q), c, 2.2) + C(x, y, 2.3, W);
  const estrella = `M${pts(ex.flatMap((p, i) => [p, inn[i]]))} Z`;
  const tren = `<g class="train"><g transform="translate(97 46)">${C(9, 0, 7, W, 0.18)}${P("M9 -2 L20 -5 V5 L9 2 Z", "#fff6c0", 0.3)}${B("M-10 -4 H6 C9.4 -4 10.6 -1.8 10.6 0 V4 H-10 Z", "#0c2430", W, 1.5)}${P("M-8.4 -2.4 H-5 V0.6 H-8.4 Z M-3.8 -2.4 H-0.4 V0.6 H-3.8 Z M0.8 -2.4 H4.2 V0.6 H0.8 Z M5.6 -2.4 C8 -2.4 8.8 -1.2 9 0.6 H5.6 Z", X.cyan, 0.95)}${D("M-9.4 2.2 H10", X.red, 1.1, 1)}</g></g>`;
  posa("dijkstra", k => { const vives = k === 2 ? [0, 1, 4] : [0, 1, 2, 3, 4], tips = k === 2 ? [2, 3] : [];
    const panell = k >= 3 ? `${k >= 4 ? N("M34 104 V109 M86 104 V109", MO, 2.6) : ""}${B("M9 4 H111 C113.6 4 115 5.4 115 8 V100 C115 102.6 113.6 104 111 104 H9 C6.4 104 5 102.6 5 100 V8 C5 5.4 6.4 4 9 4 Z", "#0d0f1a", k >= 4 ? c : MO, k >= 4 ? 2.4 : 1.5)}${D(seq(6, i => `M${19 + i * 16.4} 5 V103 `) + seq(5, i => `M6 ${20 + i * 17} H114 `), c, 0.6, 0.16)}<path d="M5.6 74 C26 66 34 82 52 90 C66 96 78 86 92 74 C100 67 108 68 114.4 70" fill="none" stroke="#2a6aff" stroke-width="7" opacity="0.28"/>` : "";
    const llegenda = k >= 4 ? `${B(E(17, 17, 7.6), b, c, 1.8)}<text x="17" y="21" text-anchor="middle" font-size="11" font-weight="900" font-family="system-ui, sans-serif" fill="#fff">M</text>${[0, 1, 2, 3, 4].map(i => N(`M95 ${72 + i * 6} H101`, K[i], 1.7) + D(`M104 ${72 + i * 6} H${[110, 108, 110.6, 107, 109][i]}`, W, 1.1, 0.7)).join("")}` : "";
    return `${runeBase(c)}<g class="b"${k > 2 ? ' style="animation:none"' : ""}>${k === 2 ? C(CX, CY, 52, c, 0.06) : ""}${panell}
      ${k === 2 ? `${D(ex.flatMap((p, i) => ex.slice(i + 1).map(q => `M${pts([p, q])}`)).join(" "), c, 1, 0.25)}${B(estrella, "#1c1608", c, 2.4)}${D(`M${pts([...inn, inn[0]])}`, c, 1.1, 0.8)}` : D(estrella, c, 1.1, 0.4).replace("<path", '<path stroke-dasharray="3 4"')}
      ${vives.map(linia).join("")}${vives.map(estac).join("")}
      ${k >= 3 ? `${C(CX, CY, 11, c, 0.2)}<circle cx="${CX}" cy="${CY}" r="8" fill="#fff" stroke="#0c0e18" stroke-width="2.6"/><circle cx="${CX}" cy="${CY}" r="4.6" fill="none" stroke="${c}" stroke-width="2.2"/>` : node(CX, CY, 8)}${llegenda}${k >= 4 ? tren : ""}</g>
      <g class="al">${tips.map(i => `<g class="n${i}">${node(...ex[i])}</g>`).join("")}</g>${sparks(c)}`; }); }

{ // Anell d'alta tensió: l'anell de cable va muntat dalt d'una torre de gelosia i els aïlladors (discos de ceràmica en fila) ixen cap a fora
  // com els raigs. L'anguila és l'ona de corrent: 2, sencera; 3, mig desfeta en guspires; 4, només guspires que giren i el senyal de perill
  const c = TD_GLOW.maq, CX = 60, CY = 52, R0 = 36, b = "#0a1a2a", CE = "#efe6d6", CE2 = "#a87850";
  const ona = (a0, a1) => Array.from({ length: Math.round((a1 - a0) / 0.05) + 1 }, (_, i) => { const a = a0 + i * 0.05; return pol(CX, CY, R0 + 4.6 * Math.sin(a * 9), a); });
  const ailla = a => `<g transform="translate(${pol(CX, CY, R0, a).map(f).join(" ")}) rotate(${f(a * 180 / Math.PI)})">${B(R(-4.4, -4, 8.8, 8), MK, S2, 1.3)}${[7, 10.6, 14.2].map((x, i) => `<path d="M${x - 1.4} ${-5.4 + i * 0.7} C${x + 1.8} ${-5 + i * 0.7} ${x + 1.8} ${5 - i * 0.7} ${x - 1.4} ${5.4 - i * 0.7} Z" fill="${CE}" stroke="${CE2}" stroke-width="0.9"/>`).join("")}${N("M15.4 0 H17.4", S2, 1.6)}${C(18.4, 0, 1.7, X.yellow)}</g>`;
  const pol2 = (a, k, mes) => { const [x, y] = pol(CX, CY, R0, a); return `<g class="${mes ? "pp" : "pn"}">${P(E(x, y, 8), b)}${N(E(x, y, 8), k, 2.2)}${N(`M${f(x - 4)} ${f(y)} H${f(x + 4)}${mes ? ` M${f(x)} ${f(y - 4)} V${f(y + 4)}` : ""}`, k, 2.2)}</g>`; };
  // torre: de la base (mig 17) a l'altura y; mig(y) lineal, gelosia que tanca de nus a nus
  const torre = top => { const mg = y => 4 + (y - 60) * 0.27, ns = [108, 97, 87.6, 79.6, 72.6, 66.4, 60].filter(y => y >= top); return `${D(ns.slice(1).map((y, i) => { const Y = ns[i], u = mg(y), v = mg(Y); return `M${f(CX - v)} ${Y} L${f(CX + u)} ${y} M${f(CX + v)} ${Y} L${f(CX - u)} ${y} M${f(CX - u)} ${y} H${f(CX + u)}`; }).join(" "), S2, 1.2, 0.9)}${N(`M${f(CX - mg(108))} 108 L${f(CX - mg(ns.at(-1)))} ${ns.at(-1)} M${f(CX + mg(108))} 108 L${f(CX + mg(ns.at(-1)))} ${ns.at(-1)}`, S2, 1.9)}${mir(x => B(R(x(mg(108)) - 4, 106.4, 8, 3.4), MK, MO, 1.2))}`; };
  posa("anell", k => { const n = k === 2 ? 4 : 8, as = Array.from({ length: n }, (_, i) => k === 2 ? Math.PI / 4 * [0, 2, 4, 6][i] : i * Math.PI / 4 + Math.PI / 8).filter(a => k > 2 || Math.abs(a - Math.PI / 2) > 0.1), ESP = k === 2 ? 0 : k === 3 ? 4 : 8;
    return `${runeBase(c)}<g class="b">${C(CX, CY, 52, c, 0.05)}${torre(k === 2 ? 87 : 60)}
      ${as.map(ailla).join("")}
      <circle cx="${CX}" cy="${CY}" r="${R0}" fill="none" stroke="${c}" stroke-width="13" opacity="0.12"/><circle cx="${CX}" cy="${CY}" r="${R0}" fill="none" stroke="#4a505c" stroke-width="9"/><circle cx="${CX}" cy="${CY}" r="${R0}" fill="none" stroke="#12141a" stroke-width="7.4"/><circle cx="${CX}" cy="${CY}" r="${R0}" fill="none" stroke="#3a3e48" stroke-width="7.4" stroke-dasharray="0.9 ${f(2 * Math.PI * R0 / 72 - 0.9)}"/>
      ${k === 4 ? N(E(CX, CY, R0), c, 2.6) : k === 3 ? N(`M${pts(ona(Math.PI * 0.62, Math.PI * 1.62))}`, c, 2.3) + D(`M${pts(ona(-Math.PI * 0.36, Math.PI * 0.6))}`, c, 1.7, 0.9).replace("<path", '<path stroke-dasharray="5 6"') : N(`M${pts(ona(0, 2 * Math.PI))} Z`, c, 2.6)}
      ${pol2(Math.PI * 0.75, "#ff5a4a", true)}${pol2(-Math.PI * 0.25, c, false)}
      ${k >= 3 ? `<g class="eel"><circle cx="60" cy="58" r="30" fill="none"/></g><g style="transform-box:view-box;transform-origin:${CX}px ${CY}px;animation:mm2-spin 2.6s linear infinite">${Array.from({ length: ESP }, (_, i) => { const a = i * 2 * Math.PI / ESP, [x, y] = pol(CX, CY, 24, a); return llamp(x, y, 0.78, a * 180 / Math.PI + 24); }).join("")}</g>` : ""}
      ${k >= 4 ? `${B(`M${CX} ${CY - 15} L${f(CX + 14.7)} ${f(CY + 10.4)} H${f(CX - 14.7)} Z`, "#2a2408", X.yellow, 2.3)}${P(`M${CX + 1.8} ${CY - 8.6} L${CX - 4} ${CY + 1.4} H${CX - 0.4} L${CX - 2} ${CY + 8.6} L${CX + 4.4} ${CY - 1.4} H${CX + 0.6} Z`, X.yellow)}`
        : `<g class="disc">${P(E(CX, CY, k === 3 ? 13 : 17), b)}${N(E(CX, CY, k === 3 ? 13 : 17), c, 2.3)}<g transform="translate(${CX} ${CY}) scale(${k === 3 ? 0.74 : 1})">${N("M-12 0 H-4 M-4 -7 V7 M-4 -3.4 L6 -8.4 V-13 M-4 3.4 L6 8.4 V13", c, 1.9)}${P("M5.4 8.1 L0.6 8 L2.8 3.8 Z", W)}</g></g>`}</g>${sparks(X.yellow)}`; }); }
})();
