// ===== ESTUDI: DIBUIXOS · les Matrícules d'Honor noves de la Metròpoli (una per assignatura) =====
// (15/12) Dibuixos aprovats i animacions de repòs (td/13-mh-noves.css); encara no són criatures (TD_DEFENDERS):
// les habilitats i les receptes, per fer. TD_MH_NOVES[id] = { name, el: [primer, segon], svg } (viewBox -6 -10 132 132).
// Ids reservats: nauping, gatscarrer, gratacel, mecha, parallamps, riurenat
const TD_MH_NOVES = (() => {
const N = { pink: "#ff4ad8", cyan: "#4af0ff", amber: "#ffb347", red: "#ff4a5a", yellow: "#ffe14a", white: "#eef2ff" };
const fillD = (d, c, o = 1) => `<path d="${d}" fill="${c}" opacity="${o}"/>`;
const box = (d, c, w = 2.4, bg = "#0e0c16") => `${fillD(d, bg)}${tube(d, c, w)}`;
const M = {};

// Nau de ping (Programació): una nau espacial de neó, vista de costat, que va i ve pel mapa. El plat del satèl·lit de
// ping al llom (fa ping: les ones), els rotors del dron depurador a les ales, la cabina amb el pilot (un cursor >_),
// ullets de babord amb codi, i els motors de darrere amb la flama rosa i cian
M.nauping = { name: "Nau de ping", el: ["electric", "llum"], svg: (() => { const G = TD_GLOW.prg;
  return `${runeBase(G)}<g class="fly"><ellipse class="fly-shadow" cx="60" cy="106" rx="30" ry="5" fill="#000" opacity="0.35"/><g class="b"><g class="hover"><g class="dir">
    <g class="flame">${fillD("M10 51 L-6 55 L-14 58 L-6 61 L10 65 Z", N.pink, 0.55)}${fillD("M10 53 L-2 58 L10 63 Z", "#fff", 0.9)}${fillD("M11 66 L0 69.5 L11 73 Z", N.cyan, 0.6)}</g>
    ${box("M44 48 L30 26 H42 L62 48 Z", G, 2.2, "#0c1a14")}${box("M44 70 L30 92 H42 L62 70 Z", G, 2.2, "#0c1a14")}
    <g class="rotor r1"><ellipse cx="36" cy="25" rx="10" ry="2.2" fill="${N.white}" opacity="0.5"/></g><g class="rotor r2"><ellipse cx="36" cy="93" rx="10" ry="2.2" fill="${N.white}" opacity="0.5"/></g>
    ${tube("M36 25 V28 M36 93 V90", G, 1.4)}
    ${box("M16 50 L30 46 H80 C98 46 112 52 116 59 C112 66 98 72 80 72 H30 L16 68 Z", G, 2.6, "#0c1a14")}
    ${box("M18 51 L10 49 L10 67 L18 66 Z", "#8a93a2", 1.6, "#1a1e26")}${box("M18 66 L11 65 L11 74 L18 71 Z", "#8a93a2", 1.4, "#1a1e26")}
    ${box("M78 48 C90 47 102 51 108 57 H80 Z", N.cyan, 1.8, "#0c2430")}<path d="M84 50 C92 50 100 53 104 56 H86 Z" fill="${N.cyan}" opacity="0.25"/>
    <text x="90" y="55.5" font-size="6" font-weight="800" font-family="monospace" fill="${G}">&gt;_</text>
    ${[40, 52, 64].map((x, i) => `<circle cx="${x}" cy="59" r="3.6" fill="#0c2430" stroke="${N.cyan}" stroke-width="1.2"/><circle class="port p${i}" cx="${x}" cy="59" r="1.6" fill="${[N.pink, N.yellow, G][i]}"/>`).join("")}
    ${tube("M30 66 H76", G, 0.9, 'opacity="0.5"')}<text x="56" y="70.4" font-size="4.4" font-weight="800" font-family="monospace" text-anchor="middle" fill="${G}" opacity="0.8">&lt;/&gt; ping</text>
    ${tube("M62 46 V38", "#8a93a2", 1.4)}<path d="M54 32 Q62 44 70 32" fill="#1a1e26" stroke="${G}" stroke-width="1.8"/><circle cx="62" cy="34" r="1.8" fill="${N.yellow}"/>
    <g class="ping">${[7, 12, 17].map((r, i) => `<path class="pw w${i}" d="M${62 - r * 0.7} ${30 - r * 0.6} A${r} ${r} 0 0 1 ${62 + r * 0.7} ${30 - r * 0.6}" stroke="${G}" stroke-width="1.4" fill="none"/>`).join("")}</g>
    ${[[22, 59, N.red], [112, 59, N.white]].map(([x, y, c]) => `<circle class="navl" cx="${x}" cy="${y}" r="1.8" fill="${c}"/>`).join("")}
    </g></g></g></g>${sparks(N.cyan)}`; })() };

// Colònia de gats de carrer (Fauna): un racó de carreró de nit. Una paret de rajoles amb un rètol de neó d'una espina de
// peix; dalt de la paret, un gat que camina amb la cua alçada; a la dreta, el contenidor amb la tapa oberta i un gat assegut
// damunt; a l'esquerra, una caixa de cartó d'on guaita un altre (només els ulls i les orelles). Els ulls brillen i parpellegen
M.gatscarrer = { name: "Colònia de gats de carrer", el: ["ombra", "fisic"], svg: (() => { const G = TD_GLOW.fau, E = N.yellow, C = "#10161c";
  const eyes = (x, y, s = 1, k = 0) => `<g class="eyes e${k}"><ellipse cx="${x - 2.6 * s}" cy="${y}" rx="${1.5 * s}" ry="${1.8 * s}" fill="${E}"/><ellipse cx="${x + 2.6 * s}" cy="${y}" rx="${1.5 * s}" ry="${1.8 * s}" fill="${E}"/><path d="M${x - 2.6 * s} ${y - 1.2 * s} V${y + 1.2 * s} M${x + 2.6 * s} ${y - 1.2 * s} V${y + 1.2 * s}" stroke="#1a1608" stroke-width="${0.7 * s}"/></g>`;
  const sit = (x, y, s, k) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="tail t${k}">${tube("M7 -2 C16 -2 18 -10 13 -17", G, 2)}</g>
    <path d="M-8 0 C-10 -10 -6 -17 0 -17 C6 -17 10 -10 8 0 Z" fill="${C}" stroke="${G}" stroke-width="1.8"/>
    <path d="M-7 -21 L-6 -31 L-1 -26 Z M7 -21 L6 -31 L1 -26 Z" fill="${C}" stroke="${G}" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="0" cy="-21" r="7.4" fill="${C}" stroke="${G}" stroke-width="1.8"/><path d="M-1 -18 H1 L0 -17 Z" fill="${N.pink}"/>${tube("M-3 -17 L-11 -18 M-3 -16 L-11 -14 M3 -17 L11 -18 M3 -16 L11 -14", G, 0.5, 'opacity="0.6"')}</g>${eyes(x, y - 21 * s, s, k)}`;
  const bricks = Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<rect x="${12 + c * 16 + (r % 2) * 8}" y="${40 + r * 8}" width="15" height="7" fill="#22181a" stroke="#3a2a2c" stroke-width="0.6"/>`).join("")).join("");
  return `${runeBase(G)}<g class="b">
    <clipPath id="gatscarrer-wall"><rect x="12" y="40" width="96" height="48"/></clipPath><g clip-path="url(#gatscarrer-wall)">${bricks}</g>${tube("M12 40 H108", "#5a4a4c", 2.4)}
    <g class="sign">${tube("M30 56 H50 M34 52 V60 M39 51 V61 M44 52 V60 M50 56 L56 51 V61 Z", N.pink, 1.6)}<circle cx="27" cy="56" r="2.6" fill="none" stroke="${N.pink}" stroke-width="1.6"/></g>
    <g class="walker"><g transform="translate(70 40)"><g class="tail tw">${tube("M12 -8 C20 -10 22 -22 16 -28", G, 2)}</g>
      <path d="M-12 -10 C-12 -16 12 -16 14 -10 C14 -6 -12 -6 -12 -10 Z" fill="${C}" stroke="${G}" stroke-width="1.8"/>
      ${tube("M-8 -7 V0 M-3 -7 V0 M6 -7 V0 M11 -7 V0", G, 1.8)}<path d="M-20 -14 L-19 -22 L-15 -18 Z M-10 -14 L-11 -22 L-15 -18 Z" fill="${C}" stroke="${G}" stroke-width="1.4"/>
      <circle cx="-15" cy="-12" r="5.6" fill="${C}" stroke="${G}" stroke-width="1.8"/></g>${eyes(53.5, 28, 0.8, 1)}</g>
    ${box("M62 74 H108 L104 104 H66 Z", "#5a8a9a", 2.2, "#16242a")}${tube("M68 84 H102 M69 94 H101", "#5a8a9a", 0.9, 'opacity="0.5"')}<path d="M60 74 L62 68 H108 L110 74 Z" fill="#1c2e34" stroke="#5a8a9a" stroke-width="2" stroke-linejoin="round"/>${tube("M78 70 H92", "#5a8a9a", 1.4)}
    ${sit(86, 68, 1, 2)}
    ${box("M12 80 H46 V104 H12 Z", "#c8925a", 2, "#3a2614")}<path d="M12 80 L4 72 M46 80 L54 70" stroke="#c8925a" stroke-width="2.4" stroke-linecap="round"/>${tube("M22 92 H36", "#c8925a", 0.9, 'opacity="0.5"')}
    <path d="M20 81 L21 73 L25 78 Z M36 81 L35 73 L31 78 Z" fill="${C}" stroke="${G}" stroke-width="1.4"/><path d="M19 81 C20 76 36 76 37 81 Z" fill="${C}"/>${eyes(28, 81.5, 0.9, 3)}
    </g>${sparks(E)}`; })() };

// Gratacel fractal (Matemàtiques): un gratacel de neó que es replica a si mateix: de cada terrat en naixen dos de més
// menuts, i d'aquests dos més (tres generacions). Finestres enceses, i a cada punta una antena amb llum
M.gratacel = { name: "Gratacel fractal", el: ["llum", "buit"], svg: (() => { const G = TD_GLOW.alg; let k = 0;
  // (16/12) les còpies van darrere i més arrimades a la de davant, que és més gran: cada torre dibuixa primer les seues
  // dues filles (que naixen darrere del seu terrat) i després ella
  const tower = (x, y, w, h, d) => { const id = k++; let me = "", kids = "";
    me += box(`M${x - w / 2} ${y} V${y - h} L${x} ${y - h - w * 0.35} L${x + w / 2} ${y - h} V${y} Z`, G, Math.max(1, 2.6 - d * 0.6), "#120e26");
    const rows = Math.max(2, Math.round(h / (6 - d))), cols = d ? 2 : 3;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) me += `<rect class="win w${(r + c + id) % 3}" x="${(x - w / 2 + w * (c + 0.5) / cols - w / cols * 0.25).toFixed(1)}" y="${(y - h + 2 + r * (h - 3) / rows).toFixed(1)}" width="${(w / cols * 0.5).toFixed(1)}" height="${((h - 3) / rows * 0.55).toFixed(1)}" fill="${(r + c) % 4 ? N.yellow : "#2a2450"}" opacity="0.9"/>`;
    const top = y - h - w * 0.35;
    if (d < 2) { const w2 = w * 0.55, h2 = h * 0.62, dx = w * 0.4, base = y - h * 0.55; // (darrere, arrimades, des de mitja altura)
      kids = tower(x - dx, base, w2, h2, d + 1) + tower(x + dx, base, w2, h2, d + 1); }
    else me += `${tube(`M${x} ${top} V${top - 5}`, G, 0.8)}<circle class="tip t${id % 3}" cx="${x}" cy="${top - 6}" r="1.6" fill="${N.pink}"/>`;
    return kids + me; };
  const out = tower(60, 106, 34, 54, 0);
  return `${runeBase(G)}<g class="b">${out}${core(60, 74, N.yellow, 2.4)}</g>${sparks(N.yellow)}`; })() };

// Mecha de neó (Màquina): un robot gegant de fàbrica. Al pit, l'anell de l'accelerador de partícules (hi corre una
// partícula); un braç és el ganxo de la grua i l'altre, el puny coet; les cames són dues escales mecàniques amb els graons
// que corren; el cap, un visor amb l'ull que escombra
M.mecha = { name: "Mecha de neó", el: ["electric", "fisic"], svg: (() => { const G = TD_GLOW.maq, A = N.amber;
  const leg = x => `${box(`M${x - 9} 76 H${x + 9} L${x + 11} 104 H${x - 11} Z`, G, 2, "#0c1a24")}<g class="steps">${[0, 1, 2, 3, 4].map(i => `<path d="M${x - 8} ${80 + i * 5} H${x + 8}" stroke="${G}" stroke-width="1.2" opacity="0.6"/>`).join("")}</g>${tube(`M${x - 13} 104 H${x + 13}`, "#8a93a2", 2.4)}`;
  return `${runeBase(G)}<g class="b">${leg(46)}${leg(74)}
    ${box("M34 40 H86 L82 78 H38 Z", G, 2.6, "#0c1a24")}${tube("M40 46 H80 M40 72 H80", G, 0.9, 'opacity="0.5"')}
    <circle cx="60" cy="59" r="11" fill="#081018" stroke="${N.pink}" stroke-width="2.2"/><circle cx="60" cy="59" r="6" fill="none" stroke="${N.pink}" stroke-width="1" opacity="0.5"/>
    <g class="ring"><circle cx="60" cy="59" r="11" fill="none"/><circle cx="71" cy="59" r="2.4" fill="#fff"/><circle cx="71" cy="59" r="5" fill="${N.pink}" opacity="0.35"/></g>
    ${box("M48 22 H72 L74 38 H46 Z", G, 2.4, "#0c1a24")}<rect x="50" y="27" width="20" height="6" rx="3" fill="#081018" stroke="${N.cyan}" stroke-width="1.2"/><g class="visor"><circle cx="56" cy="30" r="2.2" fill="${N.red}"/></g>
    ${tube("M60 22 V14", "#8a93a2", 1.4)}<circle cx="60" cy="13" r="2" fill="${A}"/>
    ${box("M22 38 H36 V50 H22 Z M84 38 H98 V50 H84 Z", G, 2, "#14222c")}
    <g class="armL">${tube("M28 50 L22 70", "#8a93a2", 4)}${tube("M22 70 V82", "#cfd6e0", 1.2)}<path d="M22 82 C16 82 16 90 22 90 C26 90 27 86 25 84" fill="none" stroke="${A}" stroke-width="2.6" stroke-linecap="round"/></g>
    <g class="armR">${tube("M92 50 L98 66", "#8a93a2", 4)}<g class="fist">${box("M92 66 H106 V78 H92 Z", A, 2, "#2a1a0a")}${tube("M95 69 V75 M99 69 V75 M103 69 V75", A, 0.9)}<g class="flame">${fillD("M94 78 L99 90 L104 78 Z", N.pink, 0.6)}${fillD("M96 78 L99 85 L102 78 Z", "#fff", 0.9)}</g></g></g>
    </g>${sparks(N.cyan)}`; })() };

// Parallamps de la tempesta (Quadern de camp): al terrat, la torre del parallamps amb les cassoletes de l'anemòmetre que
// giren i la caseta de l'estació de qualitat de l'aire (pantalla amb la gràfica); damunt, el núvol de tempesta i un llamp
// que cau a la punta. (16/12) El núvol, en capes amb opacitat diferent: darrere clares i transparents, davant fosques, reflexos dalt
M.parallamps = { name: "Parallamps de la tempesta", el: ["electric", "aigua"], svg: (() => { const G = TD_GLOW.pin, Y = N.yellow;
  return `${runeBase(G)}<g class="b">${box("M14 92 H106 V104 H14 Z", "#5a5e6a", 1.6, "#1a1c22")}
    ${tube("M50 92 L57 50 H63 L70 92 M53 76 H67 M55 62 H65 M51 86 L67 76 M69 86 L53 76 M54 72 L66 62", "#8a93a2", 1.4)}${tube("M60 50 V28", G, 2)}<path d="M57 28 L60 20 L63 28 Z" fill="${G}"/>
    <g class="cups"><circle cx="60" cy="40" r="15" fill="none"/>${[0, 120, 240].map(a => `<g transform="rotate(${a} 60 40)">${tube("M60 40 H72", "#cfd6e0", 1)}<path d="M72 36.6 A3.4 3.4 0 0 1 72 43.4 Z" fill="${G}"/></g>`).join("")}</g><circle cx="60" cy="40" r="1.8" fill="#cfd6e0"/>
    ${box("M78 70 H104 V92 H78 Z", G, 2, "#1e140a")}<rect x="82" y="74" width="18" height="10" rx="1.4" fill="#081018" stroke="${N.cyan}" stroke-width="1"/><path class="graph" d="M83 82 L87 78 L90 80 L94 75 L99 77" stroke="${N.green || "#3fdc6a"}" stroke-width="1.2" fill="none"/>${tube("M82 88 H92", G, 0.8)}
    ${box("M16 82 H40 V92 H16 Z", "#8a93a2", 1.2, "#1a1c22")}${tube("M20 82 V76 H26 M32 82 V78", "#8a93a2", 1.2)}
    <g class="cloud">${[[26, -8, 10, "#5a6280", 0.35], [42, -20, 13, "#5a6280", 0.4], [62, -24, 15, "#5a6280", 0.38], [82, -18, 12, "#5a6280", 0.35], [94, -6, 9, "#5a6280", 0.3], [36, -12, 11, "#3e4560", 0.65], [52, -16, 14, "#3e4560", 0.7], [72, -16, 13, "#3e4560", 0.68], [86, -10, 10, "#3e4560", 0.6], [42, -4, 11, "#262a3a", 0.92], [60, -6, 13, "#262a3a", 0.95], [78, -4, 11, "#262a3a", 0.92], [52, -22, 6, "#8a92b0", 0.22], [70, -24, 7, "#8a92b0", 0.2]].map(([x, y, r, c, o]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`).join("")}</g>
    <g class="rain">${[30, 42, 78, 90].map((x, i) => `<path class="drop d${i}" d="M${x} 4 l-2 6" stroke="${N.cyan}" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>`).join("")}</g>
    <g class="bolt"><path d="M66 2 L56 11 L64 11 L58 19" stroke="${Y}" stroke-width="6" opacity="0.3" fill="none" stroke-linejoin="round"/><path d="M66 2 L56 11 L64 11 L58 19" stroke="${Y}" stroke-width="2.2" fill="none" stroke-linejoin="round"/><path d="M66 2 L56 11 L64 11 L58 19" stroke="#fff" stroke-width="0.8" fill="none"/></g>
    ${core(60, 21, Y, 2)}</g>${sparks(Y)}`; })() };

// Riu renaturalitzat (Conservació): l'asfalt del carrer obert pel mig i, davall, el riu que torna: l'aigua que corre amb
// reflexos, joncs i boga a la vora, nenúfars, una libèl·lula (de l'hotel d'insectes) i, a les vores, les plaques d'asfalt
// trencades i apilades (la compactadora)
M.riurenat = { name: "Riu renaturalitzat", el: ["aigua", "natura"], svg: (() => { const G = TD_GLOW.cns, W = "#4ab8ff";
  return `${runeBase(G)}<g class="b">
    <path d="M10 66 L48 60 L44 76 C40 86 36 96 30 104 H8 Z" fill="#26282c" stroke="#8a8ea0" stroke-width="2" stroke-linejoin="round"/><path d="M110 64 L74 58 L78 74 C82 86 88 96 94 104 H112 Z" fill="#26282c" stroke="#8a8ea0" stroke-width="2" stroke-linejoin="round"/>
    ${tube("M16 72 H30 M92 70 H104", "#ffe14a", 1, 'stroke-dasharray="4 3" opacity="0.6"')}
    <path d="M48 60 C52 70 46 76 44 76 C40 86 36 96 30 104 H94 C88 96 82 86 78 74 C76 74 72 68 74 58 Z" fill="#0a2236"/>
    <g class="flow">${[0, 1, 2, 3].map(i => `<path class="fl f${i}" d="M${50 - i * 4} ${66 + i * 10} C${56 - i * 3} ${62 + i * 10} ${66 + i * 3} ${70 + i * 10} ${74 + i * 4} ${66 + i * 10}" stroke="${W}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`).join("")}</g>
    ${tube("M48 60 C52 70 46 76 44 76 C40 86 36 96 30 104 M74 58 C72 68 76 74 78 74 C82 86 88 96 94 104", W, 1.6)}
    ${[[54, 88], [70, 96]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="2.4" fill="#2a6a3a" stroke="#7ddc5a" stroke-width="1"/><circle cx="${x + 1}" cy="${y - 1.4}" r="1.6" fill="${N.pink}"/>`).join("")}
    <g class="reeds">${tube("M40 84 C40 70 38 60 36 52 M44 80 C46 68 46 58 48 50 M84 80 C84 66 86 58 88 50 M80 82 C80 70 78 62 76 56", "#7ddc5a", 1.6)}${[[36, 52], [88, 50]].map(([x, y]) => `<rect x="${x - 1.6}" y="${y - 2}" width="3.2" height="8" rx="1.6" fill="#8a5a2a"/>`).join("")}</g>
    ${box("M14 52 L26 48 L30 56 L18 60 Z", "#8a8ea0", 1.2, "#26282c")}${box("M96 50 L108 54 L104 60 L94 56 Z", "#8a8ea0", 1.2, "#26282c")}
    <g class="fly"><g transform="translate(62 40)">${tube("M-6 0 H6", G, 1.6)}<ellipse class="wing" cx="-1" cy="-4" rx="5" ry="2" fill="${G}" opacity="0.45" transform="rotate(-20)"/><ellipse class="wing" cx="1" cy="-4" rx="5" ry="2" fill="${G}" opacity="0.45" transform="rotate(20)"/><circle cx="6" cy="0" r="1.6" fill="${N.cyan}"/></g></g>
    ${core(61, 82, W, 2.2)}</g>${sparks(G)}`; })() };
return M;
})();
// (16/12) ja són criatures (TD_DEFENDERS): el seu dibuix
Object.assign(TD_ART, { nauping: { svg: TD_MH_NOVES.nauping.svg, throw: { c: [62, 34] } }, gatscarrer: { svg: TD_MH_NOVES.gatscarrer.svg, throw: { c: [86, 50] } },
  gratacel: { svg: TD_MH_NOVES.gratacel.svg, throw: { c: [60, 20] } }, mecha: { svg: TD_MH_NOVES.mecha.svg, throw: { c: [99, 72] } },
  parallamps: { svg: TD_MH_NOVES.parallamps.svg, throw: { c: [60, 10] } }, riurenat: { svg: TD_MH_NOVES.riurenat.svg, throw: { c: [60, 70] } } });
