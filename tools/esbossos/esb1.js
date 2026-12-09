// Esbossos del gratacel (Marc): dibuixos base, sense animacions ni peces encara
(() => {
const GA = TD_GLOW.alg, GP = TD_GLOW.prg, GQ = TD_GLOW.maq, GD = TD_GLOW.dad;
const DK = { [GA]: "#160f2a", [GP]: "#0c1f14", [GQ]: "#0a1a24", [GD]: "#211c08" };
const box = (d, c, w = 3) => `<path d="${d}" fill="${DK[c]}"/>${tube(d, c, w)}`;
const circ = (x, y, r, c, w = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${DK[c]}"/>${tube(`M${x + r} ${y} A${r} ${r} 0 1 1 ${x + r - 0.01} ${y - 0.4}`, c, w)}`;
const ring = (x, y, r, c, w = 3) => tube(`M${x + r} ${y} A${r} ${r} 0 1 1 ${x + r - 0.01} ${y - 0.4}`, c, w);
const f = v => v.toFixed(1);
const A = {};
// Àbac de neó: el marc i tres varetes amb boletes (les de l'esquerra, comptades; les de la dreta, per llançar)
A.abac = `${runeBase(GA)}<g class="b">${box("M24 36 H96 V98 H24 Z", GA, 3.4)}${tube("M24 36 V30 M96 36 V30 M24 98 V104 M96 98 V104", GA, 3)}
  ${[52, 67, 82].map((y, r) => `${tube(`M26 ${y} H94`, GA, 1.6)}${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const x = i < 3 - r ? 32 + i * 8 : 50 + i * 4.6; return `<circle cx="${f(x)}" cy="${y}" r="3.6" fill="${i < 3 - r ? "#3a2a60" : "#fff"}" stroke="${GA}" stroke-width="1.6"/>`; }).join("")}`).join("")}
  ${glyphText(60, 47, 8, "Σ", GA)}</g>${sparks(GA)}`;
// Fractal de neó: el triangle de Sierpinski (tres nivells)
A.fractal = (() => { const tri = (x, y, s, n) => n === 0 ? `M${f(x)} ${f(y - s)} L${f(x + s * 0.866)} ${f(y + s / 2)} L${f(x - s * 0.866)} ${f(y + s / 2)} Z ` :
  tri(x, y - s / 2, s / 2, n - 1) + tri(x + s * 0.433, y + s / 4, s / 2, n - 1) + tri(x - s * 0.433, y + s / 4, s / 2, n - 1);
  return `${runeBase(GA)}<g class="b"><path d="M60 22 L102 94 L18 94 Z" fill="#160f2a"/>${tube(tri(60, 70, 48, 2), GA, 2.2)}${tube("M60 22 L101.6 94 L18.4 94 Z", GA, 3.4)}${core(60, 22, GA, 3)}</g>${sparks(GA)}`; })();
// Rellotge de la torre: l'esfera amb dotze marques (mod 12), les agulles i la torre que la sosté
A.rellotge = `${runeBase(GA)}<g class="b">${box("M40 74 H80 V104 H40 Z", GA, 3)}${tube("M44 104 V82 Q60 72 76 82 V104", GA, 2)}
  ${circ(60, 46, 32, GA, 3.6)}${ring(60, 46, 26, GA, 1.4)}
  ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = i * Math.PI / 6 - Math.PI / 2, r1 = i % 3 ? 22 : 19; return `<path d="M${f(60 + Math.cos(a) * r1)} ${f(46 + Math.sin(a) * r1)} L${f(60 + Math.cos(a) * 25)} ${f(46 + Math.sin(a) * 25)}" stroke="#fff" stroke-width="${i % 3 ? 1.4 : 2.6}"/>`; }).join("")}
  ${tube("M60 46 V28 M60 46 L72 52", GA, 2.8)}${glyphText(60, 66, 7, "mod 12", GA)}${core(60, 46, GA, 2.4)}</g>${sparks(GA)}`;
// Dron depurador: un quadricòpter amb la icona de l'insecte (bug) i, davall, el punt roig del breakpoint
A.dron = `${runeBase(GP)}<g class="b">${tube("M30 46 H90 M60 46 V40", GP, 2.6)}${["M18 38 H42", "M78 38 H102"].map(d => tube(d, GP, 2.4)).join("")}
  ${tube("M30 46 V38 M90 46 V38", GP, 2.4)}${box("M42 46 H78 Q82 46 82 50 V66 Q82 72 76 72 H44 Q38 72 38 66 V50 Q38 46 42 46 Z", GP, 3)}
  ${tube("M54 54 Q60 50 66 54 V62 Q60 68 54 62 Z M54 58 H48 M66 58 H72 M56 52 L52 48 M64 52 L68 48", GP, 1.8)}
  ${tube("M60 72 V84", GP, 1.8)}<circle cx="60" cy="90" r="6" fill="#ff3b4e"/><circle cx="60" cy="90" r="11" fill="#ff3b4e" opacity="0.25"/></g>${sparks(GP)}`;
// Satèl·lit de ping: el cos amb dues ales de plaques solars i la parabòlica, que emet arcs
A.satelit = `${runeBase(GP)}<g class="b">${box("M48 50 H72 V74 H48 Z", GP, 3)}
  ${[["M14 54 H44 V70 H14 Z", "M24 54 V70 M34 54 V70"], ["M76 54 H106 V70 H76 Z", "M86 54 V70 M96 54 V70"]].map(([d, g]) => box(d, GP, 2.4) + tube(g, GP, 1.2)).join("")}
  ${tube("M44 62 H48 M72 62 H76", GP, 2)}${tube("M48 46 Q60 30 72 46", GP, 3)}${tube("M60 40 V28", GP, 2)}<circle cx="60" cy="26" r="3" fill="#fff"/>
  ${[10, 18, 26].map(r => tube(`M${60 - r * 0.7} ${26 - r * 0.7} Q60 ${26 - r * 1.1} ${60 + r * 0.7} ${26 - r * 0.7}`, GP, 1.6, 'opacity="0.7"')).join("")}
  ${glyphText(60, 90, 9, "ping", GP)}</g>${sparks(GP)}`;
// Git de la ciutat: el graf de commits (branca principal i una branca que s'hi ajunta) i les marques del conflicte
A.git = `${runeBase(GP)}<g class="b">${tube("M40 100 V22 M40 84 Q40 70 70 64 V40 Q70 30 40 26", GP, 3.4)}${tube("M70 64 Q86 58 86 44", GP, 2.4, 'opacity="0.8"')}
  ${[[40, 96], [40, 72], [40, 50], [40, 26], [70, 64], [70, 48], [86, 44]].map(([x, y]) => circ(x, y, 5.4, GP, 2.4)).join("")}
  ${glyphText(84, 84, 9, "&lt;&lt;&lt;&lt;", "#ff8a6a")}${glyphText(84, 98, 9, "&gt;&gt;&gt;&gt;", "#ffd23f")}${core(40, 26, GP, 2.6)}</g>${sparks(GP)}`;
// Escala mecànica: de perfil, els graons en diagonal, la barana amb el passamà i els dos replans
A.escala = `${runeBase(GQ)}<g class="b">${box("M16 100 H34 L84 42 H104 V56 H90 L40 106 H16 Z", GQ, 3)}
  ${tube([0, 1, 2, 3, 4, 5].map(i => `M${f(38 + i * 8)} ${f(92 - i * 9.4)} h8 v-9.4`).join(" "), GQ, 2)}
  ${tube("M18 86 Q20 78 30 78 L80 22 Q86 16 96 18", GQ, 3)}${tube("M30 78 V96 M80 22 V44", GQ, 1.4, 'opacity="0.7"')}${core(96, 18, GQ, 2.4)}</g>${sparks(GQ)}`;
// Grua torre: el màstil de gelosia, el braç (ploma) amb el contrapès, la cabina i, penjada del ganxo, una biga d'acer
A.grua = `${runeBase(GQ)}<g class="b">${tube("M44 104 V26 M56 104 V26", GQ, 3)}${tube([0, 1, 2, 3, 4, 5, 6].map(i => `M44 ${104 - i * 11} L56 ${93 - i * 11}`).join(" "), GQ, 1.4)}
  ${tube("M14 26 H106 M50 26 L50 12 M50 12 L22 26 M50 12 L100 26", GQ, 2.6)}${box("M14 26 H28 V38 H14 Z", GQ, 2)}${box("M56 28 H66 V38 H56 Z", GQ, 1.8)}
  ${tube("M92 26 V58", GQ, 1.4)}${tube("M88 58 Q92 66 96 58", GQ, 2)}${box("M76 64 H108 V72 H76 Z", GQ, 2.4)}${tube("M80 68 H104", GQ, 1, 'opacity="0.6"')}</g>${sparks(GQ)}`;
// Accelerador de partícules: l'anell (vist de dalt, inclinat) amb els imants i dues partícules que hi corren
A.accelerador = `${runeBase(GQ)}<g class="b"><ellipse cx="60" cy="62" rx="44" ry="26" fill="#0a1a24"/>${tube("M104 62 A44 26 0 1 1 103.99 61.6", GQ, 5)}${tube("M92 62 A32 17 0 1 1 91.99 61.7", GQ, 1.4, 'opacity="0.6"')}
  ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<rect x="${f(60 + Math.cos(a) * 44 - 4)}" y="${f(62 + Math.sin(a) * 26 - 3)}" width="8" height="6" rx="1.5" fill="#0a1a24" stroke="${GQ}" stroke-width="1.6"/>`; }).join("")}
  ${box("M50 52 H70 V72 H50 Z", GQ, 2.2)}${glyphText(60, 66, 9, "c", GQ)}
  <circle cx="22" cy="54" r="3.4" fill="#fff"/><circle cx="22" cy="54" r="8" fill="#ffe27a" opacity="0.4"/><circle cx="96" cy="74" r="3.4" fill="#fff"/><circle cx="96" cy="74" r="8" fill="#ff5ab0" opacity="0.4"/></g>${sparks(GQ)}`;
// Semàfor lògic: el semàfor (roig, àmbar, verd) amb la visera i, al costat, la porta AND
A.semafor = `${runeBase(GD)}<g class="b">${tube("M60 104 V84", GD, 3)}${box("M46 18 H74 Q78 18 78 22 V82 Q78 86 74 86 H46 Q42 86 42 82 V22 Q42 18 46 18 Z", GD, 3)}
  ${[[32, "#ff3b4e"], [52, "#ffb347"], [72, "#3fdc8a"]].map(([y, c]) => `<circle cx="60" cy="${y}" r="8" fill="${c}" opacity="0.85"/><circle cx="60" cy="${y}" r="13" fill="${c}" opacity="0.18"/>${tube(`M50 ${y - 9} Q60 ${y - 14} 70 ${y - 9}`, GD, 1.4)}`).join("")}
  ${tube("M82 40 H92 Q104 40 104 50 Q104 60 92 60 H82 Z M76 46 H82 M76 54 H82 M104 50 H110", GD, 2.2)}${glyphText(92, 53, 6, "AND", GD)}</g>${sparks(GD)}`;
// Radar de velocitat: la caixa de la càmera de trànsit al pal, la lent, les ones del radar i la pantalla amb km/h
A.radar = `${runeBase(GD)}<g class="b">${tube("M60 104 V64", GD, 3.4)}${box("M32 30 H86 Q90 30 90 34 V60 Q90 64 86 64 H32 Q28 64 28 60 V34 Q28 30 32 30 Z", GD, 3)}
  ${circ(42, 47, 9, GD, 2.4)}<circle cx="42" cy="47" r="3.6" fill="#fff"/>${box("M56 38 H84 V56 H56 Z", GD, 1.8)}${glyphText(70, 51, 9, "88", "#ff8a6a")}
  ${[8, 15, 22].map(r => tube(`M${f(24 - r * 0.5)} ${f(47 - r)} Q${f(24 - r * 1.2)} 47 ${f(24 - r * 0.5)} ${f(47 + r)}`, GD, 1.8, 'opacity="0.75"')).join("")}${glyphText(70, 76, 7, "km/h", GD)}</g>${sparks(GD)}`;
// Mapa de calor: una pantalla amb la quadrícula de colors (de blau a roig) i l'escala de color al costat
A.mapacalor = (() => { const cols = ["#2a6aff", "#3fd8ff", "#7fff6a", "#ffe14a", "#ff8a3a", "#ff3b4e"], v = [[0, 1, 2, 3, 2], [1, 3, 4, 5, 3], [2, 4, 5, 4, 2], [1, 2, 3, 2, 1]];
  return `${runeBase(GD)}<g class="b">${tube("M60 104 V90 M46 104 H74", GD, 3)}${box("M20 28 H100 V90 H20 Z", GD, 3)}
  ${v.map((row, j) => row.map((k, i) => `<rect x="${26 + i * 12}" y="${34 + j * 13}" width="11" height="12" rx="1.5" fill="${cols[k]}" opacity="0.8"/>`).join("")).join("")}
  ${cols.map((c, i) => `<rect x="88" y="${78 - i * 8}" width="6" height="7" fill="${c}"/>`).join("")}</g>${sparks(GD)}`; })();
// Bessó digital: un cub sòlid i, al costat, la seua còpia hologràfica (en fils i ratllada), unides per raigs
A.besso = (() => { const cube = (x, y, s, dash) => { const d = `M${x} ${y} h${s} v${s} h${-s} Z M${x} ${y} l${s / 2} ${-s / 2} h${s} v${s} l${-s / 2} ${s / 2} M${x + s} ${y} l${s / 2} ${-s / 2}`;
    return dash ? tube(d, GD, 2, 'stroke-dasharray="4 3" opacity="0.8"') : `<path d="M${x} ${y} h${s} v${s} h${-s} Z" fill="#211c08"/>${tube(d, GD, 3)}`; };
  return `${runeBase(GD)}<g class="b" transform="translate(4 0)">${cube(22, 56, 30, false)}${cube(64, 40, 30, true)}${tube("M52 56 L64 40 M52 86 L64 70", GD, 1.2, 'stroke-dasharray="2 4" opacity="0.7"')}
  ${glyphText(37, 76, 9, "1", GD)}${glyphText(79, 60, 9, "1'", GD)}</g>${sparks(GD)}`; })();
window.ESB1 = A;
})();
