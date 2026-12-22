// ===== ESTUDI: DIBUIXOS · les Matrícules d'Honor de la Metròpoli, redibuixades amb precisió (va després de 13-metropoli-precisa.js) =====
// (22/12) Com a 13-: el mateix estil de neó i la mateixa idea, amb les formes exactes. Es conserven les classes que mouen el combat i
// el repòs (td/13-mh-noves.css i td/10-parc.css) i el punt d'on ix cada tir. En cada una es veuen les dues criatures de què ve
(() => {
const { f, N, P, B, D, C, R, mir, pc } = TD_FI, G = TD_GLOW, W = "#ffffff", S = "#8a93a2", S2 = "#cfd6e0";
const PINK = "#ff4ad8", CY = "#4af0ff", AM = "#ffb347", RED = "#ff4a5a", YE = "#ffe14a";
const set = (id, o) => Object.assign(TD_ART[id], o);
const E = (x, y, rx, ry = rx) => `M${f(x + rx)} ${f(y)} A${rx} ${ry} 0 1 1 ${f(x - rx)} ${f(y)} A${rx} ${ry} 0 1 1 ${f(x + rx)} ${f(y)} Z`;
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");

{ // Ciutat intel·ligent (Semàfor lògic + Mapa de calor): la torre de control, que és un semàfor (les tres llums amb visera) amb la sala
  // de dalt i l'antena; a l'esquerra, un bloc d'oficines; a la dreta, un altre amb la façana fent de mapa de calor. La fibra els unix
  const c = G.dad, b = "#211c08", b2 = "#2e270c", H = "#7fd1ff", K = ["#2a6aff", "#3fd8ff", "#7fff6a", YE, "#ff8a3a", "#ff3b4e"];
  const heat = seq(5, r => seq(3, q => { const d = Math.hypot(q - 1.7, (r - 1.4) * 0.8); return `<rect class="win w${(r + q) % 3}" x="${f(82.8 + q * 6.2)}" y="${f(48.4 + r * 7.4)}" width="5.2" height="6" fill="${K[Math.max(0, Math.round(5 - d * 1.9))]}"/>`; }));
  set("ciutatintel", { svg: `${runeBase(c)}<g class="b">
    ${B(R(17, 52, 25, 51), b, c, 2.2)}${B(R(20, 47, 19, 5), b2, c, 1.5)}${N("M29.5 47 V40", c, 1.4)}${D("M17 58 H42", c, 1, 0.8)}
    ${seq(12, i => `<rect class="win w${(i * 2 + (i >> 1)) % 3}" x="${21 + (i % 3) * 6.4}" y="${62 + Math.floor(i / 3) * 7.6}" width="4.2" height="4.8" fill="${YE}"/>`)}${B(R(26, 94, 7, 9), "#0f0c04", c, 1.3)}
    ${B(R(79, 44, 25, 59), b, c, 2.2)}${B("M83 44 V39 H93 V44 Z", b2, c, 1.4)}${N("M98 44 V35", c, 1.4)}${P(R(81.6, 47, 20, 38.6), "#0b0904")}${heat}${D(R(81.6, 47, 20, 38.6), c, 1, 0.9)}${B(R(88, 94, 7, 9), "#0f0c04", c, 1.3)}
    ${B(R(49, 38, 22, 65), b, c, 2.6)}${B("M45 26 H75 L71 38 H49 Z", b2, c, 2.2)}${P("M48.8 29 H71.2 L69.4 34.6 H50.6 Z", H, 0.35)}${D("M54.4 29 L55 34.6 M60 29 V34.6 M65.6 29 L65 34.6", c, 0.9, 0.9)}${B("M50 26 L53 22 H67 L70 26 Z", b, c, 1.5)}
    ${N("M60 22 V12 M55 17 H65", c, 1.7)}
    ${P(R(52, 41, 16, 49), "#0f0c04")}${D(R(52, 41, 16, 49), c, 1, 0.8)}<g class="lights">${["#ff3b4e", AM, "#3fdc8a"].map((k, i) => `<circle class="lt l${i}" cx="60" cy="${50.4 + i * 15.4}" r="5.6" fill="${k}"/>`).join("")}</g>${[0, 1, 2].map(i => N(`M53 ${f(49 + i * 15.4)} A7.4 7.4 0 0 1 67 ${f(49 + i * 15.4)}`, c, 1.7)).join("")}
    ${B(R(55.5, 93, 9, 10), "#0f0c04", c, 1.4)}${B(R(10, 103, 100, 4), b2, c, 1.8)}
    <g class="net"><path d="M29.5 39 C34 20 50 12 60 12 C72 12 94 16 98 34" fill="none" stroke="${H}" stroke-width="1.5" stroke-dasharray="4 5" stroke-linecap="round"/><path d="M42 98.6 H49 M71 98.6 H79" fill="none" stroke="${H}" stroke-width="1.5" stroke-dasharray="4 5"/>${[[29.5, 39], [98, 34], [42, 98.6], [49, 98.6], [71, 98.6], [79, 98.6]].map(([x, y], i) => C(x, y, i < 2 ? 2.6 : 1.6, H)).join("")}</g>
    <g class="ant">${[7, 12, 17].map(r => `<path d="M${f(60 - r * 0.77)} ${f(12 - r * 0.64)} A${r} ${r} 0 0 1 ${f(60 + r * 0.77)} ${f(12 - r * 0.64)}" stroke="${c}" stroke-width="1.7" stroke-linecap="round" fill="none"/>`).join("")}</g>${C(60, 12, 2.8, W)}</g>`,
    proj: `${B("M0 -8 L8 0 L0 8 L-8 0 Z", "#14304a", H, 1.8)}${D("M-3.4 -1.6 H1 M-1 1.6 H3.4", W, 1.5, 1)}` }); }

{ // Gratacel fractal (Fractal de neó + Engranatge π): cada torre és exactament la mateixa a escala 0,6 (façana, finestres, cornisa i
  // teulada) i naix darrere de la gran, a la dreta i a l'esquerra: 1, 2 i 4. Al frontó, el Sierpinski; a la façana, l'engranatge amb la π
  const c = G.alg, b = "#120e26", b2 = "#1d1740", r = 0.6; let id = 0;
  const torre = (x, y, d) => { const k = r ** d, w = 36 * k, h = 58 * k, n = id++, X = v => f(x + v * k), Y = v => f(y - v * k), g = [2.5, 1.9, 1.4][d];
    const fills = d < 2 ? torre(x - w / 2, y - h * 0.7, d + 1) + torre(x + w / 2, y - h * 0.7, d + 1) : "";
    const fin = seq(d ? 5 : 7, q => seq(3, i => { const v = d ? 9 + q * 9 : 5 + q * 7; if (!d && i === 1 && v > 28 && v < 44) return ""; if (!d && (v > 26 && v < 46)) return ""; return `<rect class="win w${(q + i + n) % 3}" x="${X(-13.6 + i * 10)}" y="${Y(v + 5)}" width="${f(7.2 * k)}" height="${f((d ? 5.6 : 4.4) * k)}" fill="${(q * 2 + i + n) % 5 ? YE : "#2a2450"}" opacity="0.9"/>`; }));
    return `${fills}${B(`M${X(-18)} ${Y(0)} V${Y(58)} H${X(18)} V${Y(0)} Z`, b, c, g)}${fin}
      ${B(`M${X(-14)} ${Y(61)} L${X(0)} ${Y(78)} L${X(14)} ${Y(61)} Z`, b2, c, g * 0.75)}${P(`M${X(-6)} ${Y(64)} H${X(6)} L${X(0)} ${Y(71.6)} Z`, c, 0.9)}${P(`M${X(-3)} ${Y(67.8)} H${X(3)} L${X(0)} ${Y(64)} Z`, b2)}
      ${B(`M${X(-20)} ${Y(57)} H${X(20)} V${Y(61)} H${X(-20)} Z`, b2, c, g * 0.7)}${D(`M${X(0)} ${Y(78)} V${Y(87)}`, W, Math.max(0.8, 1.5 * k), 0.9)}<circle class="tip t${n % 3}" cx="${X(0)}" cy="${Y(88)}" r="${f(Math.max(1.4, 2 * k))}" fill="${PINK}"/>`; };
  const dents = (R1, R2, n) => { let o = ""; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n, p = 2 * Math.PI / n; o += [[R1, -0.27], [R2, -0.17], [R2, 0.17], [R1, 0.27]].map(([q, t], j) => `${i || j ? "L" : "M"}${f(60 + q * Math.cos(a + t * p))} ${f(68.6 + q * Math.sin(a + t * p))}`).join(" ") + " "; } return o + "Z"; };
  set("gratacel", { svg: `${runeBase(c)}<g class="b">${torre(60, 104, 0)}${B(dents(8.4, 11, 10), b2, c, 1.6)}${P(E(60, 68.6, 5.8), "#0a0718")}<text x="60" y="71.8" text-anchor="middle" font-size="10" font-weight="800" font-family="Georgia, serif" fill="#fff">π</text>
    ${B(R(39, 103, 42, 4.4), b2, c, 1.8)}</g>${sparks(YE)}` }); }

{ // Nau de ping (Satèl·lit de ping + Dron depurador): de perfil, el buc és simètric respecte de l'eix (y = 59); morro, cabina amb el
  // cursor, tres ullets, dues ales en fletxa amb el rotor del dron a la punta, dues toveres iguals i, al llom, la parabòlica amb el focus
  const c = G.prg, b = "#0b2015", b2 = "#123322", y0 = 59, V = v => f(y0 + v);
  const buc = `M17 ${V(-10)} C28 ${V(-14)} 40 ${V(-15)} 56 ${V(-15)} C84 ${V(-15)} 106 ${V(-9)} 119 ${V(0)} C106 ${V(9)} 84 ${V(15)} 56 ${V(15)} C40 ${V(15)} 28 ${V(14)} 17 ${V(10)} Z`;
  const tov = v => `${B(`M17 ${V(v - 3.4)} L9 ${V(v - 5.4)} V${V(v + 5.4)} L17 ${V(v + 3.4)} Z`, "#1a1e26", S2, 1.6)}`;
  const fl = v => P(`M9 ${V(v - 4.4)} C1 ${V(v - 3.6)} -8 ${V(v - 1.4)} -14 ${V(v)} C-8 ${V(v + 1.4)} 1 ${V(v + 3.6)} 9 ${V(v + 4.4)} Z`, PINK, 0.6) + P(`M9 ${V(v - 2.4)} C4 ${V(v - 2)} 0 ${V(v - 0.8)} -4 ${V(v)} C0 ${V(v + 0.8)} 4 ${V(v + 2)} 9 ${V(v + 2.4)} Z`, W, 0.95);
  const ala = s => `${B(`M64 ${V(s * 13)} L38 ${V(s * 37)} H27 L36 ${V(s * 13)} Z`, b2, c, 2)}${D(`M56 ${V(s * 15)} L36 ${V(s * 34)} M46 ${V(s * 15)} L32 ${V(s * 34)}`, c, 1, 0.7)}${N(`M32.5 ${V(s * 37)} V${V(s * 42)}`, c, 1.7)}`;
  set("nauping", { svg: `${runeBase(c)}<g class="fly"><ellipse class="fly-shadow" cx="60" cy="106" rx="30" ry="5" fill="#000" opacity="0.35"/><g class="b"><g class="hover"><g class="dir">
    <g class="flame">${fl(-6)}${fl(6)}</g>${ala(-1)}${ala(1)}${[-1, 1].map((s, i) => `<g class="rotor r${i + 1}"><ellipse cx="32.5" cy="${V(s * 42.6)}" rx="13" ry="1.9" fill="${W}" opacity="0.55"/></g>${C(32.5, y0 + s * 42.6, 1.7, S2)}`).join("")}
    ${tov(-6)}${tov(6)}${B(buc, b, c, 2.6)}${D(`M27 ${V(-12.4)} C24 ${V(-5)} 24 ${V(5)} 27 ${V(12.4)} M98 ${V(-10.6)} C95 ${V(-4)} 95 ${V(4)} 98 ${V(10.6)}`, c, 1.2, 0.85)}${D(`M30 ${V(10)} H92`, c, 1, 0.55)}
    ${B(`M66 ${V(-14.6)} C80 ${V(-14.4)} 90 ${V(-11.6)} 95 ${V(-7)} C86 ${V(-4.4)} 76 ${V(-4)} 67 ${V(-4)} C64.6 ${V(-7)} 64.4 ${V(-11)} 66 ${V(-14.6)} Z`, "#0d3040", CY, 1.7)}${D(`M71 ${V(-12)} C78 ${V(-12)} 84 ${V(-10.6)} 88 ${V(-8.6)}`, W, 1, 0.6)}
    <text x="76.4" y="${V(-6)}" text-anchor="middle" font-size="6.6" font-weight="800" font-family="ui-monospace, Consolas, monospace" fill="#aaffcf">&gt;_</text>
    ${[36, 47, 58].map((x, i) => `${B(E(x, y0 + 1, 3.9), "#0d3040", CY, 1.3)}<circle class="port p${i}" cx="${x}" cy="${V(1)}" r="1.9" fill="${[PINK, YE, c][i]}"/>`).join("")}<text x="78" y="${V(6.4)}" text-anchor="middle" font-size="6.6" font-weight="800" font-family="ui-monospace, Consolas, monospace" fill="${c}">ping</text>
    ${N(`M54 ${V(-15)} V${V(-19)}`, S2, 1.7)}${B(`M43.6 ${V(-27)} C45 ${V(-21.4)} 49 ${V(-18.8)} 54 ${V(-18.8)} C59 ${V(-18.8)} 63 ${V(-21.4)} 64.4 ${V(-27)} Z`, b2, c, 1.8)}<ellipse cx="54" cy="${V(-27)}" rx="10.4" ry="2.7" fill="${b}" stroke="${c}" stroke-width="1.5"/>${D(`M46 ${V(-26)} L54 ${V(-32.6)} L62 ${V(-26)}`, S2, 0.9, 0.9)}${C(54, y0 - 33, 1.9, YE)}
    <g class="ping">${[7, 12, 17].map((r, i) => `<path class="pw w${i}" d="M${f(54 - r * 0.77)} ${V(-33 - r * 0.64)} A${r} ${r} 0 0 1 ${f(54 + r * 0.77)} ${V(-33 - r * 0.64)}" stroke="${c}" stroke-width="1.6" stroke-linecap="round" fill="none"/>`).join("")}</g>
    <circle class="navl" cx="22" cy="${V(0)}" r="1.8" fill="${RED}"/><circle class="navl" cx="113" cy="${V(0)}" r="1.8" fill="${W}"/></g></g></g></g>${sparks(CY)}`, throw: { c: [54, 26] } }); }

{ // Mecha de neó (Grua torre + Escala mecànica): cap amb visor, coll, tors de plaques amb l'anell, muscles i colzes amb ròtula; al braç
  // esquerre, el ganxo de grua amb la politja; al dret, el puny coet (.fist) amb la tovera; les cames són dues escales mecàniques
  const c = G.maq, b = "#0c1a24", b2 = "#14293a";
  const cama = x => `${B(`M${x - 6} 77 H${x + 6} V82 H${x - 6} Z`, b2, c, 1.5)}${B(`M${x - 10.4} 82 H${x + 10.4} V101 H${x - 10.4} Z`, b, c, 2.1)}<g class="steps">${seq(3, i => N(`M${x - 6.4} ${84.6 + i * 5} H${x + 6.4}`, c, 1.4) + D(seq(6, j => `M${f(x - 5 + j * 2)} ${85.6 + i * 5} v2 `), c, 0.6, 0.7))}</g>${N(`M${x - 8.4} 83 V100 M${x + 8.4} 83 V100`, S2, 1.5)}${B(`M${x - 13} 101 H${x + 13} L${x + 15} 107 H${x - 15} Z`, b2, c, 1.9)}`;
  const rot = (x, y, r) => B(E(x, y, r), b2, S2, 1.5) + C(x, y, r * 0.32, S2);
  set("mecha", { svg: `${runeBase(c)}<g class="b">${cama(44)}${cama(76)}
    ${B("M42 71 H78 L82 78 H38 Z", b2, c, 1.8)}${B("M31 38 H89 L83 60 L78 71 H42 L37 60 Z", b, c, 2.6)}${D("M35 42 H85 M44.6 71 L41 60 L37.6 47 M75.4 71 L79 60 L82.4 47", c, 1.1, 0.65)}${mir(X => D(`M${X(18)} 46 H${X(23)} M${X(17.4)} 49 H${X(22.4)} M${X(16.8)} 52 H${X(21.6)}`, c, 1.3, 0.8))}
    ${P(E(60, 55.4, 11.6), "#081018")}${N(E(60, 55.4, 11.6), PINK, 2.2)}${D(seq(8, i => { const a = i * Math.PI / 4; return `M${f(60 + 9.6 * Math.cos(a))} ${f(55.4 + 9.6 * Math.sin(a))} L${f(60 + 7 * Math.cos(a))} ${f(55.4 + 7 * Math.sin(a))} `; }), PINK, 1.5, 0.8)}${D(E(60, 55.4, 5), PINK, 1, 0.7)}${C(60, 55.4, 2, PINK, 0.8)}
    <g class="ring"><circle cx="60" cy="55.4" r="16.6" fill="none"/>${C(71.6, 55.4, 5, PINK, 0.35)}${C(71.6, 55.4, 2.4, W)}</g>
    ${B(R(54, 33, 12, 5), b2, S2, 1.4)}${B("M46 17 L50 12 H70 L74 17 V29 L69 34 H51 L46 29 Z", b, c, 2.4)}${B(R(43, 19, 3, 8), b2, c, 1.3)}${B(R(74, 19, 3, 8), b2, c, 1.3)}
    ${P("M49.6 18.6 H70.4 V25.4 H49.6 Z", "#040a10")}${N("M49.6 18.6 H70.4 V25.4 H49.6 Z", CY, 1.4)}<g class="visor">${C(56, 22, 4.6, RED, 0.3)}${C(56, 22, 2.3, RED)}</g>${D("M54 29.4 H66 M56 31.6 H64", c, 1.1, 0.9)}${N("M60 12 V5", S2, 1.3)}${C(60, 4, 2, AM)}
    ${B("M18 36 H33 L36 40 V50 H18 Z", b2, c, 2)}${B("M102 36 H87 L84 40 V50 H102 Z", b2, c, 2)}${D("M21 40 H32 M88 40 H99", c, 1.2, 0.8)}
    <g class="armL">${B("M22.6 50 H29.4 V61 H22.6 Z", b, c, 1.7)}${rot(26, 64, 4)}${N("M24 68 V78 M28 68 V78", S2, 1)}${rot(26, 80, 4.6)}${N("M26 84.6 V88 C32 88 33 97.6 26.4 98 C21.6 98.2 19.4 94.6 20.6 91.4", AM, 2.5)}${P("M18.6 92.4 L21.4 87.6 L23.4 92.4 Z", AM)}</g>
    <g class="armR">${B("M90.6 50 H97.4 V58 H90.6 Z", b, c, 1.7)}${rot(94, 60.6, 3.6)}
      <g class="fist">${B("M86 66 H102 V71 H86 Z", b2, AM, 1.6)}${B("M84 71 H104 V80 C104 84 100 85 100 85 H88 C88 85 84 84 84 80 Z", "#2e1c08", AM, 2)}${D("M89 75 V84 M94 75 V84.6 M99 75 V84", AM, 1.2, 0.9)}${B("M82 72 C79.6 73 79.6 79 82 80 L88 78 V73 Z", "#2e1c08", AM, 1.5)}<g class="flame">${P("M87.6 86 C88 92 91 96 94 101 C97 96 100 92 100.4 86 Z", PINK, 0.6)}${P("M90.6 86 C91 90 92.6 92.6 94 95 C95.4 92.6 97 90 97.4 86 Z", W, 0.95)}</g></g></g></g>${sparks(CY)}`, throw: { c: [94, 75] } }); }

{ // Parallamps de la tempesta (Estació de qualitat de l'aire + Anemòmetre): el terrat amb l'ampit, la torre de gelosia (creus que tanquen
  // de nus a nus), la punta Franklin i el cable de baixada fins a la presa de terra; les cassoletes giren en pla horitzontal
  const c = G.pin, b = "#1e140a", GR = "#1a1c22", nus = [88, 78, 69, 61, 54], mig = y => 3 + (y - 48) * 0.17;
  const gel = nus.slice(1).map((y, i) => { const Y = nus[i], a = mig(y), A = mig(Y); return `M${f(60 - A)} ${Y} L${f(60 + a)} ${y} M${f(60 + A)} ${Y} L${f(60 - a)} ${y} M${f(60 - a)} ${y} H${f(60 + a)}`; }).join(" ");
  const nuvol = [[26, -8, 10, "#5a6280", 0.35], [42, -20, 13, "#5a6280", 0.4], [62, -24, 15, "#5a6280", 0.38], [82, -18, 12, "#5a6280", 0.35], [94, -6, 9, "#5a6280", 0.3], [36, -12, 11, "#3e4560", 0.65], [52, -16, 14, "#3e4560", 0.7], [72, -16, 13, "#3e4560", 0.68], [86, -10, 10, "#3e4560", 0.6], [42, -4, 11, "#262a3a", 0.92], [60, -6, 13, "#262a3a", 0.95], [78, -4, 11, "#262a3a", 0.92], [52, -22, 6, "#8a92b0", 0.22], [70, -24, 7, "#8a92b0", 0.2]]; // (el de l'usuari, tal com estava)
  const llamp = "M67 0 L57 10 H63 L56 17 L60 20.6";
  set("parallamps", { svg: `${runeBase(c)}<g class="b">
    ${B(R(11, 92, 98, 13), GR, S, 1.9)}${B(R(8, 88, 104, 4.6), "#262932", S, 1.7)}${D("M11 98.4 H109 M27 92.6 V98.4 M51 92.6 V98.4 M75 92.6 V98.4 M99 92.6 V98.4 M39 98.4 V105 M63 98.4 V105 M87 98.4 V105", S, 0.8, 0.5)}
    ${D(gel, S2, 1.2, 0.9)}${N(`M${f(60 - mig(88))} 88 L${f(60 - mig(54))} 54 M${f(60 + mig(88))} 88 L${f(60 + mig(54))} 54`, S2, 1.7)}${B(R(54.4, 50.6, 11.2, 3.6), "#262932", S2, 1.3)}
    ${N("M60 50.6 V30", c, 2.2)}${B("M57.6 30 H62.4 L60 20 Z", "#3a240c", c, 1.4)}${D("M57 31 L53.6 25 M63 31 L66.4 25", c, 1.4, 1)}
    <g transform="translate(60 42) scale(1 0.5)"><g class="cups"><circle r="19" fill="none"/>${[0, 120, 240].map(a => `<g transform="rotate(${a})">${N("M0 0 H14", S2, 1.5)}${B("M14 -4.6 A5 8 0 0 1 14 4.6 Z", "#5a3a12", c, 1.8)}</g>`).join("")}</g></g>${B(R(57.8, 39.6, 4.4, 4.8), "#262932", S2, 1.1)}
    ${D("M62 49 C70 56 71 74 71 88 V100", AM, 1.2, 0.8)}${D("M67.6 100 H74.4 M69 102 H73 M70.2 104 H71.8", AM, 1.1, 1)}
    ${N("M84 88 V84 M100 88 V84", c, 1.6)}${B(R(79, 63, 26, 21), b, c, 2)}${B("M76.6 63 L80 58.6 H104 L107.4 63 Z", "#2c1e0c", c, 1.6)}${P(R(82.4, 66.6, 19.2, 10.4), "#07131a")}${N(R(82.4, 66.6, 19.2, 10.4), CY, 1.1)}<path class="graph" d="M84 75 L88 71 L91 73 L95 68.6 L100 70.6" stroke="#3fdc6a" stroke-width="1.4" fill="none" stroke-linejoin="round"/>${[0, 1, 2, 3].map(i => C(85 + i * 4.6, 80.4, 1.3, ["#3fdc8a", YE, "#ff8a3a", "#ff3b4e"][i])).join("")}
    ${B(R(15, 73, 24, 15), GR, S, 1.7)}${B(E(27, 80.5, 5.4), "#0e1014", S, 1.2)}${D("M27 75.1 V85.9 M21.6 80.5 H32.4", S, 1, 0.9)}${D("M18 76 V85 M36 76 V85", S, 1, 0.6)}${N("M20 73 V68 H25", S, 1.7)}
    <g class="cloud">${nuvol.map(([x, y, r, k, o]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}" opacity="${o}"/>`).join("")}</g>
    <g class="rain">${[30, 42, 78, 90].map((x, i) => `<path class="drop d${i}" d="M${x} 6 l-2 6" stroke="${CY}" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>`).join("")}</g>
    <g class="bolt"><path d="${llamp}" stroke="${YE}" stroke-width="6.5" opacity="0.3" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${llamp}" stroke="${YE}" stroke-width="2.6" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${llamp}" stroke="#fff" stroke-width="1" fill="none" stroke-linejoin="round"/></g>${core(60, 20.4, YE, 1.8)}</g>${sparks(YE)}`, throw: { c: [60, 10] } }); }

{ // Colònia de gats de carrer (Mapatxe del contenidor + Cérvol perdut): el carreró. La paret a trencajunts amb el rètol de l'espina; un gat
  // que hi camina de perfil, un d'assegut damunt del contenidor (el del Mapatxe) i un que guaita de la caixa. Cada gat, d'una sola peça
  const c = G.fau, K = "#0f1a20", K2 = "#182a30", M = "#c8925a", u = "#5a8a9a";
  const eyes = (x, y, s, k) => `<g class="eyes e${k}">${[-1, 1].map(q => `<ellipse cx="${f(x + q * 3 * s)}" cy="${y}" rx="${f(1.8 * s)}" ry="${f(2.1 * s)}" fill="${YE}"/><path d="M${f(x + q * 3 * s)} ${f(y - 1.7 * s)} V${f(y + 1.7 * s)}" stroke="#1a1608" stroke-width="${f(0.9 * s)}" stroke-linecap="round"/>`).join("")}</g>`;
  const cap = "M-7.4 -2 L-7 -11.6 C-5.6 -10.6 -3.6 -8.6 -2.6 -7 C-1 -7.5 1 -7.5 2.6 -7 C3.6 -8.6 5.6 -10.6 7 -11.6 L7.4 -2 C8 2.6 4.6 6.4 0 6.4 C-4.6 6.4 -8 2.6 -7.4 -2 Z";
  const cara = (x, y, s, k, w = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${B(cap, K, c, 1.8 / s ** 0.5)}${P("M-6 -5.4 L-6 -9.4 L-3.6 -6.4 Z M6 -5.4 L6 -9.4 L3.6 -6.4 Z", PINK, 0.55)}${P("M-1.3 2 H1.3 L0 3.5 Z", PINK)}${w ? D("M0 3.5 V4.2 M-1.8 5 Q-0.6 5.2 0 4.2 Q0.6 5.2 1.8 5", c, 0.7, 0.9) + D("M-4 2.6 L-11.4 1.4 M-4 3.8 L-11 5 M4 2.6 L11.4 1.4 M4 3.8 L11 5", c, 0.6, 0.7) : ""}</g>${eyes(x, f(y - 1), s, k)}`;
  const files = seq(6, r => `M12 ${42 + r * 8} H108 ` + seq(7, i => { const x = 12 + i * 16 - (r % 2 ? 8 : 0); return x > 12 && x < 108 ? `M${x} ${42 + r * 8} v8 ` : ""; }));
  const cua = (d, k) => `<g class="tail ${k}">${N(d, c, 2.6)}</g>`;
  set("gatscarrer", { svg: `${runeBase(c)}<g class="b">${P(R(12, 42, 96, 62), "#1f1517")}${D(files, "#6a4a4e", 0.9, 0.6)}${B(R(9, 38, 102, 4), "#2c2224", "#8a7074", 1.6)}
    <g class="sign">${D("M34 42 V49 M52 42 V48", S, 0.9, 0.9)}${N(E(27.6, 55, 4.4, 4.8), PINK, 1.6)}${C(26.4, 54, 1, PINK)}${N("M32 55 H50 M36 50.4 V59.6 M40.6 49 V61 M45.2 50.8 V59.2 M50 55 L57 49.4 L55 55 L57 60.6 Z", PINK, 1.6)}</g>
    <g class="walker"><g transform="translate(66 38)">${cua("M14 -14.6 C20 -16 23.6 -22 20 -30", "tw")}
      ${P("M-9 -9 L-13 0 H-9.4 L-4.6 -8 Z M7 -9 L4.6 -4.6 L6 0 H9.6 L9 -4 L13 -9 Z", K2)}${D("M-9 -9 L-13 0 H-9.4 L-4.6 -8 M7 -9 L4.6 -4.6 L6 0 H9.6 L9 -4 L13 -9", c, 1.2, 0.8)}
      ${B("M-13 -17 C-9 -19 -4 -16.8 0 -16.4 C5 -16 9 -18.4 13 -16.6 C16.6 -14.8 16.8 -10.4 15.6 -7.4 L17 -4 L15.8 0 H12 L12.6 -3.6 L9.6 -7 C5 -5.6 0 -5.8 -4 -6.6 L-5.4 0 H-9 L-9.6 -7.6 C-13 -9.6 -14.6 -13.6 -13 -17 Z", K, c, 1.7)}</g>${cara(51, 20.4, 0.86, 1, 0)}</g>
    ${B("M64 75 H108 L104 104 H68 Z", "#16242a", u, 2.1)}${D("M75 80 L77 100 M86 80 V100 M97 80 L95 100", u, 1.8, 0.55)}${B(R(61, 69, 50, 6), "#1c2e34", u, 1.9)}${D("M80 72 H92", S2, 1.4, 0.8)}
    ${cua("M93 66.6 C101 68 104.6 60 100.6 53", "t2")}${B("M82.4 50 C77.6 54 75.4 61 76.2 68.6 H95.8 C96.6 61 94.4 54 89.6 50 Z", K, c, 1.8)}${D("M83 68 V60 M89 68 V60 M86 68 V63", c, 1, 0.8)}${P("M83.6 51.4 C84 56 85 58 86 59.4 C87 58 88 56 88.4 51.4 Z", "#e8fffb", 0.7)}${cara(86, 45, 1, 2)}
    ${cara(29, 80, 0.92, 3, 0)}${B(R(12, 82, 34, 22), "#3a2614", M, 2)}${B("M12 82 L4 75.6 L7.4 72.4 L17 82 Z", "#4a321a", M, 1.6)}${B("M46 82 L54 75.6 L50.6 72.4 L41 82 Z", "#4a321a", M, 1.6)}${D("M29 82 V104 M16 100 H22", M, 1.1, 0.6)}${D("M35 99.6 V92 M32.6 94.6 L35 91.6 L37.4 94.6 M40.6 99.6 V92 M38.2 94.6 L40.6 91.6 L43 94.6", M, 1.1, 0.9)}${B("M20.6 84.6 C20.6 80.6 25.4 80.6 25.4 84.6 Z", K, c, 1.3)}${B("M32.6 84.6 C32.6 80.6 37.4 80.6 37.4 84.6 Z", K, c, 1.3)}</g>${sparks(YE)}`, throw: { c: [86, 45] } }); }

{ // Riu renaturalitzat (Compactadora + Hotel d'insectes): el carrer en perspectiva, obert pel mig; les plaques d'asfalt tenen gruix i la
  // vora trencada, i el riu baixa pel tall fent corbes (el corrent, .fl, seguix el llit). Boga, nenúfars amb el tall i la libèl·lula
  const c = G.cns, H = "#4ab8ff", A = "#26282e", A2 = "#14151a", K = "#8a8ea0", V = "#7ddc5a";
  const esq = [[50, 57], [46, 63], [50, 69], [42, 76], [43, 83], [33, 90], [32, 97], [24, 105]], dre = [[69, 57], [73, 62], [70, 69], [79, 75], [79, 83], [89, 89], [90, 97], [98, 105]];
  const li = a => a.map(([x, y]) => `${x} ${y}`).join(" L"), gruix = (a, s) => `M${li(a)} L${a.slice().reverse().map(([x, y]) => `${x + s * (2 + (y - 57) * 0.06)} ${f(Math.min(105, y + 2 + (y - 57) * 0.06))}`).join(" L")} Z`;
  const corrent = t => { const p = esq.map(([x, y], i) => [x + (dre[i][0] - x) * t, (y + dre[i][1]) / 2]); return `M${f(p[0][0])} ${p[0][1] + 2} ` + p.slice(1).map(([x, y], i) => `Q${f(p[i][0])} ${f(p[i][1])} ${f((p[i][0] + x) / 2)} ${f((p[i][1] + y) / 2)}`).join(" "); };
  const nen = (x, y, r) => `${B(`M${x} ${y} L${f(x + r * 0.94)} ${f(y - r * 0.14)} A${r} ${f(r * 0.4)} 0 1 1 ${f(x + r * 0.7)} ${f(y - r * 0.285)} Z`, "#1f5a2c", V, 1.2)}`;
  const flor = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${[-60, 60, -30, 30, 0].map(a => `<path d="M0 0 C-2.2 -2.4 -1.8 -5.4 0 -7 C1.8 -5.4 2.2 -2.4 0 0 Z" transform="rotate(${a})" fill="#ff9ae8" stroke="${PINK}" stroke-width="0.7"/>`).join("")}${C(0, -1, 1.1, YE)}</g>`;
  const boga = (x, y, h, d) => `${N(`M${x} ${y} C${x} ${f(y - h * 0.5)} ${f(x + d * 0.4)} ${f(y - h * 0.8)} ${f(x + d)} ${f(y - h)}`, V, 1.5)}<g transform="translate(${f(x + d)} ${f(y - h)}) rotate(${f(d * 2)})">${B("M-1.9 -9 A1.9 1.9 0 0 1 1.9 -9 V-1.6 A1.9 1.9 0 0 1 -1.9 -1.6 Z", "#6a3f1a", "#c8925a", 1)}${D("M0 -11 V-14", "#c8925a", 1, 1)}</g>`;
  const fulla = (x, y, h, d) => P(`M${x - 1.4} ${y} C${f(x - 1)} ${f(y - h * 0.5)} ${f(x + d * 0.4)} ${f(y - h * 0.8)} ${x + d} ${y - h} C${f(x + d * 0.7)} ${f(y - h * 0.6)} ${f(x + 1.8)} ${f(y - h * 0.4)} ${x + 1.4} ${y} Z`, "#3f8a34") + D(`M${x} ${y} C${x} ${f(y - h * 0.5)} ${f(x + d * 0.4)} ${f(y - h * 0.8)} ${x + d} ${y - h}`, V, 0.9, 0.9);
  const bloc = (x, y, a, k) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${P("M-9 0 L-6 -5 L7 -6 L10 -1 L10 2.6 L-8 4 Z", A2)}${B("M-9 0 L-6 -5 L7 -6 L10 -1 L-7 0.8 Z", A, K, 1.4)}${D("M-9 0 V2.4 L-7.6 4 L10 2.6 V-1 M-7 0.8 L-7.4 4", K, 1.1, 0.9)}</g>`;
  set("riurenat", { svg: `${runeBase(c)}<g class="b">${P(`M${li(esq)} L${dre.slice().reverse().map(q => q.join(" ")).join(" L")} Z`, "#0a2a45")}
    <g class="flow">${[0.24, 0.42, 0.6, 0.78].map((t, i) => `<path class="fl f${i}" d="${corrent(t)}" stroke="${i % 2 ? "#a8e0ff" : H}" stroke-width="${i % 2 ? 1.2 : 1.8}" fill="none" stroke-linecap="round"/>`).join("")}</g>
    ${P(gruix(esq, 1), A2)}${P(gruix(dre, -1), A2)}${D(gruix(esq, 1), H, 1, 0.7)}${D(gruix(dre, -1), H, 1, 0.7)}
    ${B(`M23 57 L${li(esq)} L5 105 Z`, A, K, 2)}${B(`M97 57 L${li(dre)} L115 105 Z`, A, K, 2)}${D("M27 59 L11 103 M93 59 L109 103", K, 1.2, 0.6)}${P("M35.4 62 L37.4 62 L34 70 L31.4 70 Z M29.6 76 L32.4 76 L28.6 86 L25 86 Z M22.6 92 L26 92 L21.4 102 L17 102 Z M82.6 62 L84.6 62 L88.6 70 L86 70 Z M87.6 76 L90.4 76 L95 86 L91.4 86 Z M94 92 L97.4 92 L103 102 L98.6 102 Z", YE, 0.65)}${D("M46 63 L40 65 L37 63 M42 76 L36 79 M33 90 L28 90 M73 62 L79 65 M79 75 L85 73 M89 89 L94 87", K, 1, 0.75)}
    ${bloc(17, 62, -6, 1)}${bloc(18, 56, 5, 0.85)}${bloc(103, 62, 6, 1)}${bloc(101, 55.6, -8, 0.85)}
    ${nen(56, 86, 6.4)}${nen(70, 95, 7.6)}${nen(48, 99, 6)}${flor(57, 84.6, 0.8)}${flor(71, 93.4, 1)}
    <g class="reeds">${fulla(41, 85, 24, -7)}${fulla(43, 86, 20, 5)}${boga(40, 85, 27, -3)}${boga(44, 85, 20, 3)}${fulla(80, 85, 23, 7)}${fulla(78, 84, 19, -4)}${boga(81, 85, 28, 3)}${boga(77, 84, 21, -2)}</g>
    <g class="fly"><g transform="translate(60 38) rotate(-12)">${["-24", "12"].map(a => `<g transform="rotate(${a} 3 -1)"><ellipse class="wing" cx="1.6" cy="-7.4" rx="2.7" ry="7.4" fill="#e6d4ff" fill-opacity="0.4" stroke="${c}" stroke-width="1"/></g>`).join("")}${["204", "168"].map(a => `<g transform="rotate(${a} 3 0)"><ellipse class="wing" cx="1.6" cy="-6" rx="2.4" ry="6" fill="#e6d4ff" fill-opacity="0.25" stroke="${c}" stroke-width="0.9"/></g>`).join("")}${N("M-13 0.6 H1", CY, 1.8)}${D("M-10 -0.6 V1.8 M-6.6 -0.6 V1.8 M-3.2 -0.6 V1.8", "#06303a", 0.8, 1)}${B(E(3.4, 0, 3.2, 2.3), "#0d3040", CY, 1.4)}${C(8, -0.8, 1.9, PINK)}${C(8, 1.4, 1.5, CY)}</g></g></g>${sparks(c)}` }); }

{ // Selva urbana (Heura + Arrel trencaasfalt): un tros de paret que encara aguanta (la vora trencada seguix les rajoles); dalt ha nascut un
  // arbre, i les seues arrels abracen la paret, baixen i alcen l'asfalt en dues plaques amb gruix. Les fulles d'heura, el que llança
  const c = G.mnt, A = "#26282e", A2 = "#14151a", K = "#8a8ea0", T = "#c8925a", T2 = "#3a2412", FU = TD_ART.heura.fulla;
  const mur = "M41 90 V40 H45 V34 H53 V30 H70 V34 H77 V42 H81 V90 Z", fil = seq(8, r => { const y = 42 + r * 6; return `M41 ${y} H81 ` + seq(4, i => `M${f(47 + i * 10 - (r % 2 ? 5 : 0))} ${y} v6 `); }) + "M45 38 H77 M53 34 H70 M50 34 v4 M61 34 v4 M71 34 v4 M56 38 v4 M66 38 v4 M46 38 v4 M61 30 v4";
  const posa = (x, y, a, s, viva) => { const r = a * Math.PI / 180, q = 3.4; return D(`M${x} ${y} L${f(x + Math.cos(r) * q)} ${f(y + Math.sin(r) * q)}`, c, 1.3, 1) + `<g transform="translate(${f(x + Math.cos(r) * q)} ${f(y + Math.sin(r) * q)}) rotate(${a})">${FU(s, viva ? "#a6ff70" : c, viva)}</g>`; };
  const copa = [[47, 14, 11], [60, 5, 13], [73, 14, 11], [60, 17, 10]];
  const arrel = (d, w) => N(d, T, w + 1.8, 1) + `<path d="${d}" stroke="${T2}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  set("selvaurbana", { svg: `${runeBase(c)}<g class="b">
    ${P("M4 88 L48 80 L55 97 L53 101 L10 107 L8 103 Z", A2)}${B("M4 88 L48 80 L55 97 L8 103 Z", A, K, 1.9)}${D("M8 103 L10 107 L53 101 L55 97", K, 1.3, 0.9)}${P("M116 88 L72 80 L65 97 L67 101 L110 107 L112 103 Z", A2)}${B("M116 88 L72 80 L65 97 L112 103 Z", A, K, 1.9)}${D("M112 103 L110 107 L67 101 L65 97", K, 1.3, 0.9)}
    ${P("M12 93.6 L21 92.2 L22 94.6 L13 96 Z M26 91.4 L35 90 L36 92.4 L27 93.8 Z M108 93.6 L99 92.2 L98 94.6 L107 96 Z M94 91.4 L85 90 L84 92.4 L93 93.8 Z", YE, 0.7)}${D("M40 81.6 L37 87 L41 91 L38 98.8 M80 81.6 L83 87 L79 91 L82 98.8", K, 1.1, 0.8)}
    ${P(mur, "#5e3622")}<g>${D(fil, "#22120a", 1.2, 0.9)}</g>${N(mur, T, 1.9)}
    <g class="roots">${arrel("M58 29 C54 40 50 44 48 56 C46 68 42 76 40 84 C38 92 28 96 18 97", 2.6)}${arrel("M62 29 C66 40 72 46 73 58 C74 70 78 78 81 85 C84 92 94 96 103 97", 2.6)}${arrel("M60 28 C59 44 63 54 60 68 C58 80 61 90 60 104", 3)}${arrel("M60 88 C54 94 50 98 44 105 M60.4 88 C66 94 70 98 76 105", 1.8)}</g>
    <g class="crown">${B("M56 30 C57.6 25 57.6 21 56 15 L58.6 14.4 L60 19 L62.4 13.6 L64.6 14.8 C62.4 21 62.4 25 64 30 Z", T2, T, 1.6)}${copa.slice(0, 3).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 2.4}" fill="none" stroke="${c}" stroke-width="3.6" opacity="0.14"/>`).join("")}${copa.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1b3f16" stroke="${c}" stroke-width="4"/>`).join("")}${copa.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1b3f16" stroke="#e6ffd0" stroke-width="0.9"/>`).join("")}${copa.map(([x, y, r]) => C(x, y, r - 0.4, "#1b3f16")).join("")}${D("M41 11 C42 7.6 45 6 48 6.4 M52 0 C55 -4 60 -5.4 64 -3.6 M72 6 C76 6 79 8.6 80 12 M53 13 L57 17 L55 20 M67 13 L63.4 17", c, 1.2, 0.7)}</g>
    ${N("M46 92 C50 82 42 74 46 64 C49 56 42 50 45 40 M77 92 C72 84 80 76 76 66 C73 58 79 52 76 44", c, 1.8)}${posa(45, 70, 185, 9)}${posa(77, 71, -10, 9)}${posa(45.6, 84, 20, 8)}${posa(76, 86, 170, 8)}</g>
    <g class="pcs">${[[46, 60, -20, 12], [77, 62, 195, 12], [45, 47, 190, 12], [77, 50, -15, 12], [45, 41, -70, 11], [76, 78, 20, 12]].map(([x, y, a, s], i) => pc(i, posa(x, y, a, s, true))).join("")}</g>`,
    proj: TD_ART.heura.proj }); }
})();
