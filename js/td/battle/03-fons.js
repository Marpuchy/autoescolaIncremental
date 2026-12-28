// ===== ESTUDI: COMBAT · els fons de cada món (es dibuixen en obrir el combat) (un tros de js/td/battle/: l'ordre dels <script> importa) =====
function tdbBackground(world) { return tdbBackgroundOf(world); }
function tdbBackgroundOf(world) {
  if ((world.base || world).fons) return TDB_FONS[(world.base || world).fons](world); // els nivells secrets de l'Estació (25-estacio-fons.js)
  if (typeof (world.base || world).xmasMap === "string") return tdbReisBackground(world); // els dos nivells dels Reis (nadal-reis.js)
  if ((world.base || world).xmasMap) return tdbXmasBackground(world); // esdeveniment de Nadal (nadal-mon.js)
  if ((world.base || world).glac) return tdbGlacBackground(world); // acte 2: la Glacera (17-glacera.js)
  if ((world.base || world).metro) return (tdBase(world.mode) === "forestal" ? tdbScrapParkBackground(world) : tdbNeonCityBackground(world)) + tdbBeltsArt(world); // acte 2: la Metròpoli
  if ((world.base || world).abyss) return (tdBase(world.mode) === "forestal" ? tdbReefBackground(world) : tdbCableBackground(world)) + tdbCurrentsArt(world); // acte 2: l'Abisme
  if (tdBase(world.mode) === "forestal") return tdbForestBackground(world);
  if ((world.base || world).id === 6) return tdbDefenseBackground(world);
  if (world.id === 2) return tdbLabBackground(world);
  if ((world.base || world).id === 3) return tdbServerBackground(world);
  if ((world.base || world).id === 4) return tdbCloudBackground(world);
  if ((world.base || world).id === 5) return tdbAbyssBackground(world);
  const pts = world.path.map(p => p.join(",")).join(" ");
  // fons fosc amb paper quadriculat, fórmules que suren i el camí de runes
  let grid = "";
  // el paper quadriculat continua fora del mapa (pantalles més amples o més altes: sense bandes)
  for (let x = -1600; x <= 3200; x += 50) grid += `<line x1="${x}" y1="-900" x2="${x}" y2="1800"/>`;
  for (let y = -900; y <= 1800; y += 50) grid += `<line x1="-1600" y1="${y}" x2="3200" y2="${y}"/>`;
  const glyphs = [["∫", 180, 110], ["Σ", 640, 80], ["e^iπ + 1 = 0", 980, 60], ["∇", 1480, 360], ["det(A)", 520, 520], ["f(x)", 1360, 560],
    ["∞", 80, 330], ["λ", 1100, 380], ["{ }", 360, 820], ["if", 1480, 840], ["0110", 900, 470]];
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#0b0e14"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.55"/></radialGradient>
    <g stroke="#1a2233" stroke-width="1">${grid}</g>
    <g class="tdb-glyphs" fill="#9d8bff" opacity="0.08" font-family="ui-monospace, Consolas, monospace" font-weight="800">${glyphs.map(([t, x, y], i) =>
      `<text x="${x}" y="${y}" font-size="${i % 3 ? 44 : 64}" style="animation-delay:calc(${-i * 1.3}s / var(--tv, 1))">${t}</text>`).join("")}</g>
    <polyline points="${pts}" fill="none" stroke="#141a27" stroke-width="86" stroke-linejoin="round" stroke-linecap="round"/>
    <polyline points="${pts}" fill="none" stroke="#2b3a5c" stroke-width="86" stroke-linejoin="round" stroke-linecap="round" opacity="0.35" stroke-dasharray="2 10"/>
    <polyline points="${pts}" fill="none" stroke="#4a5f8f" stroke-width="3" stroke-linejoin="round" stroke-dasharray="14 18" class="tdb-flow"/>
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}

// Laboratori de Circuits: una placa de circuit vista des de dalt (verd fosc), amb pistes de coure que giren en angle
// recte, forats amb soldadura, xips amb potes, resistències i LEDs que parpellegen. El camí és un bus ample de coure
// daurat amb les línies de dades que hi corren. Tot continua fora del mapa.
function tdbLabBackground(world) {
  const P = tdbWorldPaths(world), PP = P.map(tdbPath);
  const lines = (w, attrs) => P.map(p => `<polyline points="${p.map(q => q.join(",")).join(" ")}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`).join("");
  const free = (x, y, m = 80) => PP.every(pa => { for (let d = 0; d <= pa.total; d += 20) { const [px, py] = pa.at(d); if (Math.hypot(px - x, py - y) < m) return false; } return true; })
    && world.slots.every(([sx, sy]) => Math.hypot(sx - x, sy - y) > m) && Math.hypot(world.student[0] - x, world.student[1] - y) > 130 && Math.hypot(world.crystal[0] - x, world.crystal[1] - y) > 120;
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // pistes: trossos en L que van d'un forat a un altre (també fora del mapa)
  let traces = "", pads = "";
  for (let i = 0; i < 90; i++) {
    const x = Math.round((-500 + rnd() * 2600) / 25) * 25, y = Math.round((-300 + rnd() * 1500) / 25) * 25;
    const dx = (rnd() < 0.5 ? -1 : 1) * (75 + Math.round(rnd() * 8) * 25), dy = (rnd() < 0.5 ? -1 : 1) * (50 + Math.round(rnd() * 6) * 25);
    traces += `<path d="M${x} ${y} H${x + dx} V${y + dy}${rnd() < 0.5 ? ` H${x + dx + (dx > 0 ? 50 : -50)}` : ""}"/>`;
    pads += `<circle cx="${x}" cy="${y}" r="7"/><circle cx="${x + dx}" cy="${y + dy}" r="7"/>`;
  }
  // components a llocs lliures: xips, resistències i LEDs
  const chip = (x, y, w, h) => `<g transform="translate(${x} ${y})"><rect x="${-w / 2 - 4}" y="${-h / 2 + 4}" width="${w + 8}" height="${h}" fill="#000" opacity="0.35"/>
    ${Array.from({ length: Math.floor(w / 16) }, (_, i) => { const px = -w / 2 + 10 + i * 16; return `<rect x="${px - 3}" y="${-h / 2 - 9}" width="6" height="10" fill="#c9c9c9"/><rect x="${px - 3}" y="${h / 2 - 1}" width="6" height="10" fill="#c9c9c9"/>`; }).join("")}
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="4" fill="#15171c" stroke="#2c3038" stroke-width="2"/><circle cx="${-w / 2 + 10}" cy="${-h / 2 + 10}" r="3.5" fill="#2c3038"/>
    <text y="6" text-anchor="middle" font-size="13" font-family="ui-monospace, Consolas, monospace" fill="#5a6270">${["μC", "ALU", "RAM", "CPU", "IO"][Math.floor(rnd() * 5)]}</text></g>`;
  const res = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-34 0 H34" stroke="#b8b8b8" stroke-width="3"/><rect x="-20" y="-8" width="40" height="16" rx="7" fill="#d8b98a"/>
    ${[-10, -3, 4, 12].map((xx, i) => `<rect x="${xx}" y="-8" width="3.5" height="16" fill="${["#8a4a1a", "#000", "#d43a2a", "#d8a83a"][i]}"/>`).join("")}</g>`;
  const led = (x, y, c, i) => `<g transform="translate(${x} ${y})"><circle r="14" fill="${c}" opacity="0.18" class="tdb-led" style="animation-delay:calc(${(-i * 0.7).toFixed(1)}s / var(--tv, 1))"/><circle r="7" fill="${c}"/><circle cx="-2" cy="-2" r="2.4" fill="#fff" opacity="0.8"/></g>`;
  let comps = "";
  for (let i = 0, n = 0; i < 500 && n < 16; i++) {
    const x = Math.round(rnd() * 1600), y = Math.round(40 + rnd() * 820), kind = n % 4;
    if (!free(x, y, kind === 0 ? 120 : 80)) continue;
    comps += kind === 0 ? chip(x, y, 64 + Math.round(rnd() * 3) * 16, 40) : kind === 1 ? res(x, y, rnd() < 0.5 ? 0 : 90) : led(x, y, ["#ff4a5a", "#4aff8a", "#ffd84a", "#4ad8ff"][n % 4], n);
    n++;
  }
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#0a1a12"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.55"/></radialGradient>
    <g stroke="#14382a" stroke-width="7" fill="none" stroke-linejoin="round">${traces}</g>
    <g stroke="#1f5a3e" stroke-width="2.5" fill="none" stroke-linejoin="round">${traces}</g>
    <g fill="#c9a24a" opacity="0.55">${pads}</g><g fill="#0a1a12">${pads.replace(/r="7"/g, 'r="3"')}</g>
    ${comps}
    ${lines(96, 'stroke="#061009" opacity="0.7"')}${lines(80, 'stroke="#7a5a1e"')}${lines(68, 'stroke="#b8862a"')}${lines(60, 'stroke="#d9a63a" opacity="0.35"')}
    ${lines(46, 'stroke="#8a6420" opacity="0.5"')}${lines(3, 'stroke="#fff2c0" stroke-dasharray="10 30" opacity="0.55" class="tdb-flow"')}
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}

// Bosc de nit vist des de dalt: terra de molsa i fulles, capçades fosques a les vores (continuen fora del mapa), el sender
// de terra amb arrels que el creuen i pedretes, bolets i falgueres entre les lleixes de buits, i cucs de llum que suren.
// Món 3: la sala de servidors. Terra de rajoles tècniques (amb reixetes), files de racks amb llumetes que fan
// pampallugues i safates de cables; el camí és la passarel·la entre els racks
// Món 4: el núvol. Cel de nit blau fosc, núvols de cotó per tot arreu i cables de llum que baixen; el camí, plataformes
// de llum que suren (amb la vora brillant)
function tdbCloudBackground(world) {
  const P = tdbWorldPaths(world);
  const lines = (w, attrs) => P.map(p => `<polyline points="${p.map(q => q.join(",")).join(" ")}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`).join("");
  let seed = 53;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cloud = (x, y, k, o) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${k.toFixed(2)})" opacity="${o.toFixed(2)}">
    <path d="M-90 20 C-110 20 -112 -8 -88 -10 C-90 -40 -50 -48 -36 -26 C-28 -58 22 -58 28 -26 C44 -44 82 -36 78 -8 C104 -8 108 20 86 20 Z" fill="#dfe9ff"/>
    <path d="M-90 20 C-60 10 60 10 86 20 Z" fill="#b8c8ef"/></g>`;
  const far = Array.from({ length: 26 }, () => cloud(-500 + rnd() * 2700, -300 + rnd() * 1500, 0.8 + rnd() * 1.6, 0.06 + rnd() * 0.08)).join("");
  const near = Array.from({ length: 12 }, () => cloud(-300 + rnd() * 2300, -100 + rnd() * 1100, 0.6 + rnd() * 0.8, 0.12 + rnd() * 0.1)).join("");
  const stars = Array.from({ length: 90 }, () => `<circle cx="${(-600 + rnd() * 2800).toFixed(0)}" cy="${(-400 + rnd() * 1700).toFixed(0)}" r="${(0.8 + rnd() * 1.8).toFixed(1)}" fill="#fff" opacity="${(0.2 + rnd() * 0.5).toFixed(2)}"/>`).join("");
  const cables = Array.from({ length: 10 }, (_, i) => { const x = -200 + i * 220 + rnd() * 80;
    return `<path d="M${x.toFixed(0)} -400 C${(x + 40).toFixed(0)} 0 ${(x - 40).toFixed(0)} 400 ${(x + 20).toFixed(0)} 1300" stroke="#4ad8ff" stroke-width="2" fill="none" opacity="0.18"/>
      <circle r="4" fill="#bff4ff" class="tdb-packet" style="offset-path: path('M${x.toFixed(0)} -400 C${(x + 40).toFixed(0)} 0 ${(x - 40).toFixed(0)} 400 ${(x + 20).toFixed(0)} 1300'); animation-delay:calc(${(-rnd() * 6).toFixed(1)}s / var(--tv, 1))"/>`; }).join("");
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#0b1430"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.5"/></radialGradient>
    ${stars}${far}${cables}${near}
    ${lines(110, 'stroke="#000" opacity="0.35" transform="translate(10 26)"')}${lines(92, 'stroke="#2a4a8a"')}${lines(78, 'stroke="#3a64b4"')}
    ${lines(60, 'stroke="#5a86d8" opacity="0.55"')}${lines(4, 'stroke="#bff4ff" stroke-dasharray="14 26" opacity="0.6" class="tdb-flow"')}
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}
// Servidor Abissal: el fons del mar, quasi negre i blau. Racks de servidors enfonsats amb llumetes, cables de fibra
// que suren com algues, medusos que brillen, bambolles que pugen i, al mig de l'espiral, el cristall com una perla.
// El camí és un canal de llum blava entre la sorra fosca
// ---- Acte 2, l'Abisme: un bioma per sala ----
// ajudes comunes: traçats, llocs lliures (lluny del camí, les plataformes, l'estudiant i el cristall) i atzar amb llavor
function tdbSeaKit(world, seed0) {
  const P = tdbWorldPaths(world), PP = P.map(tdbPath);
  const lines = (w, attrs) => P.map(p => `<polyline points="${p.map(q => q.join(",")).join(" ")}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`).join("");
  const free = (x, y, m) => PP.every(pa => { for (let d = 0; d <= pa.total; d += 20) { const [px, py] = pa.at(d); if (Math.hypot(px - x, py - y) < m + 44) return false; } return true; })
    && world.slots.every(([sx, sy]) => Math.hypot(sx - x, sy - y) > m + 60) && Math.hypot(world.student[0] - x, world.student[1] - y) > m + 110 && Math.hypot(world.crystal[0] - x, world.crystal[1] - y) > m + 90;
  let seed = seed0;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const spots = (n, m, tries = 700) => { const out = []; for (let i = 0; i < tries && out.length < n; i++) { const x = -250 + rnd() * 2100, y = -80 + rnd() * 1060; if (free(x, y, m) && out.every(([ox, oy]) => Math.hypot(ox - x, oy - y) > m * 2)) out.push([x, y]); } return out; };
  const f = v => v.toFixed(0);
  return { P, PP, lines, free, rnd, spots, f };
}
// Informàtica: l'Estació del Silenci. Fons de plaques de circuit cobertes de llim, cables submarins gruixuts (armats, a
// ratlles) que travessen el fons amb polsos de llum que hi viatgen, repetidors amb llums i un sonar que fa ones al cristall.
// El camí és una rasa de dades: un canal fosc amb les vores cian.
function tdbCableBackground(world) {
  const { lines, rnd, spots, f } = tdbSeaKit(world, 201);
  // pistes de circuit sota el llim (rectes i a 45°, amb vies redones al final)
  let pcb = "";
  for (let i = 0; i < 46; i++) { let x = -300 + rnd() * 2200, y = -150 + rnd() * 1200, d = `M${f(x)} ${f(y)}`;
    for (let k = 0; k < 3; k++) { const L = 60 + rnd() * 160, a = Math.floor(rnd() * 8) * 45 * Math.PI / 180; x += Math.cos(a) * L; y += Math.sin(a) * L; d += ` L${f(x)} ${f(y)}`; }
    pcb += `<path d="${d}" stroke="#123a3a" stroke-width="5" fill="none" stroke-linejoin="round"/><circle cx="${f(x)}" cy="${f(y)}" r="8" fill="#0a2424" stroke="#1d5a52" stroke-width="3"/>`; }
  // cables submarins: corbes llargues de vora a vora, amb la funda a ratlles i polsos de llum
  const cables = [[-300, 40, 700, 520, 1100, -60, 1900, 300], [-300, 980, 400, 640, 1200, 1040, 1900, 620], [600, -200, 300, 500, 1300, 400, 1000, 1100]].map(([x0, y0, a, b, c, d2, x1, y1], i) => {
    const dd = `M${x0} ${y0} C${a} ${b} ${c} ${d2} ${x1} ${y1}`;
    return `<path d="${dd}" stroke="#000" stroke-width="34" opacity="0.35" fill="none" transform="translate(6 12)"/><path d="${dd}" stroke="#20242c" stroke-width="30" fill="none"/>
      <path d="${dd}" stroke="#3a4250" stroke-width="30" stroke-dasharray="6 22" fill="none"/><path d="${dd}" stroke="#2a3038" stroke-width="12" fill="none"/>
      <path class="tdb-pulse" style="animation-delay:calc(${-i * 1.3}s / var(--tv, 1))" d="${dd}" stroke="${["#4ad8ff", "#c58cff", "#3fdc8a"][i]}" stroke-width="5" stroke-dasharray="40 900" fill="none" stroke-linecap="round"/>`; }).join("");
  // repetidors (càpsules amb llums) i caixes d'empalme
  const pods = spots(8, 60).map(([x, y], n) => n % 2 ? `<g transform="translate(${f(x)} ${f(y)}) rotate(${f((rnd() - 0.5) * 60)})"><rect x="-46" y="-20" width="92" height="40" rx="20" fill="#000" opacity="0.35" transform="translate(6 10)"/>
      <rect x="-46" y="-20" width="92" height="40" rx="20" fill="#2a3442" stroke="#4a5a6e" stroke-width="2"/><path d="M-20 -20 V20 M20 -20 V20" stroke="#1a2230" stroke-width="4"/>
      ${[-32, 0, 32].map((xx, j) => `<circle class="tdb-led" cx="${xx}" cy="0" r="4" fill="${["#4ad8ff", "#3fdc8a", "#ffe27a"][(j + n) % 3]}" style="animation-delay:calc(${(-rnd() * 2).toFixed(1)}s / var(--tv, 1))"/>`).join("")}</g>`
    : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f((rnd() - 0.5) * 40)})"><rect x="-30" y="-30" width="60" height="60" rx="6" fill="#000" opacity="0.35" transform="translate(6 10)"/>
      <rect x="-30" y="-30" width="60" height="60" rx="6" fill="#1c2a36" stroke="#3a5468" stroke-width="2"/><rect x="-18" y="-18" width="36" height="36" rx="3" fill="#0e1822"/>
      <path d="M-30 -10 H-44 M-30 10 H-44 M30 -10 H44 M30 10 H44 M-10 -30 V-44 M10 30 V44" stroke="#3a5468" stroke-width="4"/>
      <circle class="tdb-led" cx="0" cy="0" r="6" fill="#c58cff" style="animation-delay:calc(${(-rnd() * 2).toFixed(1)}s / var(--tv, 1))"/></g>`).join("");
  const bubbles = Array.from({ length: 26 }, () => `<circle class="tdb-bubble" style="animation-delay:calc(${(-rnd() * 9).toFixed(1)}s / var(--tv, 1)); animation-duration:calc(${(7 + rnd() * 6).toFixed(1)}s / var(--tv, 1))" cx="${f(-300 + rnd() * 2200)}" cy="${f(700 + rnd() * 500)}" r="${(2 + rnd() * 4).toFixed(1)}" fill="none" stroke="#bff4ff" stroke-width="1.4" opacity="0.5"/>`).join("");
  const [cx, cy] = world.crystal;
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#060c1c"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.4" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.7"/></radialGradient>
    <radialGradient id="tdb-pearl" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="340"><stop offset="0" stop-color="#4ad8ff" stop-opacity="0.22"/><stop offset="1" stop-color="#4ad8ff" stop-opacity="0"/></radialGradient>
    <g opacity="0.8">${pcb}</g>${cables}${pods}
    <circle cx="${cx}" cy="${cy}" r="340" fill="url(#tdb-pearl)"/>
    ${[0, 1, 2].map(i => `<circle class="tdb-sonar" style="animation-delay:calc(${-i * 1.3}s / var(--tv, 1)); transform-origin:${cx}px ${cy}px" cx="${cx}" cy="${cy}" r="260" fill="none" stroke="#4ad8ff" stroke-width="3"/>`).join("")}
    ${lines(104, 'stroke="#000" opacity="0.45" transform="translate(8 18)"')}${lines(94, 'stroke="#2a6a8a"')}${lines(84, 'stroke="#081424"')}
    ${lines(60, 'stroke="#0c1e34"')}${lines(3, 'stroke="#4ad8ff" stroke-dasharray="2 16" opacity="0.6" class="tdb-flow"')}
    ${bubbles}<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}
// Forestal: la Marea Negra, un escull viu. Aigua més clara i verdosa, raigs de sol que entren de dalt, fons d'arena amb
// praderies de posidònia que es mouen, corals, roques, estrelles de mar i un banc de peixos. El petroli taca les vores.
// El camí és un llit d'arena més clara on l'aigua corre.
// els raigs de llum que baixen de la superfície a la Cúpula (x de dalt, en la vista): on cauen al camí, no hi ha foscor
const TD_REEF_RAYS = [200, 620, 1080, 1460];
// un raig de llum (en coordenades de pantalla), des de dalt fins a y = 1800 perquè arribe al fons també en vertical
// (900×1600; abans acabava a 1100 i se'n veia la vora); pad: un poc més ample, per a la vora suau
const tdbRayPath = (x, pad, fill, op, extra = "") => { const k = 2000 / 1300;
  return `<path${extra} d="M${x - 60 - pad} -200 L${x + 60 + pad} -200 L${(x + 60 + 200 * k + pad * 1.6).toFixed(0)} 1800 L${(x - 60 + 80 * k - pad * 1.6).toFixed(0)} 1800 Z" fill="${fill}" opacity="${op}"/>`; };
const tdbInRay = (sx, sy) => TD_REEF_RAYS.some(x => { const k = (sy + 200) / 1300; return Math.abs(sx - (x + k * 140)) <= 60 + k * 60; });
// (rework 07/12) aigua fonda i fosca com la resta de mons, i el camí d'arena fosca amb la vora de llum turquesa: el neó
// de les criatures de la Cúpula hi resalta. Mateixes tirades de rnd(): res no canvia de lloc.
function tdbReefBackground(world) {
  const { lines, rnd, spots, f } = tdbSeaKit(world, 301);
  const sand = Array.from({ length: 36 }, () => `<ellipse cx="${f(-600 + rnd() * 2800)}" cy="${f(-400 + rnd() * 1700)}" rx="${f(70 + rnd() * 150)}" ry="${f(24 + rnd() * 50)}" fill="${rnd() < 0.5 ? "#0a2022" : "#0e282a"}" opacity="0.8"/>`).join("");
  const blade = (x, y, h, c, j) => `<path class="tdb-kelp" style="animation-delay:calc(${(-rnd() * 6).toFixed(1)}s / var(--tv, 1)); transform-origin:${f(x)}px ${f(y)}px" d="M${f(x)} ${f(y)} q${f(-8 + j * 5)} ${f(-h / 2)} ${f(-4 + j * 4)} ${f(-h)}" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  // praderies de posidònia (mates de fulles llargues)
  const meadows = spots(14, 45).map(([x, y]) => `<ellipse cx="${f(x)}" cy="${f(y + 6)}" rx="58" ry="20" fill="#030c0c" opacity="0.6"/>` + Array.from({ length: 7 }, (_, j) => blade(x - 36 + j * 12, y + 8, 46 + rnd() * 40, ["#2a6a48", "#34805a", "#20563c"][j % 3], (j % 3) - 1)).join("")).join("");
  // corals ramificats i roques amb estrelles de mar
  const reef = spots(14, 40).map(([x, y], n) => n % 3 === 2
    ? `<g transform="translate(${f(x)} ${f(y)})"><ellipse cx="8" cy="12" rx="56" ry="34" fill="#000" opacity="0.3"/><path d="M-52 8 Q-44 -30 -4 -32 Q44 -34 52 4 Q44 34 0 36 Q-44 34 -52 8 Z" fill="#101c1a" stroke="#2a5a52" stroke-width="2"/>
      <path transform="translate(${f(-18 + rnd() * 30)} ${f(-8 + rnd() * 10)}) rotate(${f(rnd() * 70)})" d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4 Z" fill="#ff8a5a" stroke="#c8582a" stroke-width="1.4"/></g>`
    : (() => { const c = ["#ff7a8a", "#ffa24a", "#c58cff"][n % 3]; let d = "";
        for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * 0.42, L = 34 + rnd() * 18, x1 = Math.cos(a) * L, y1 = Math.sin(a) * L;
          d += `M0 6 Q${f(x1 * 0.4)} ${f(y1 * 0.6)} ${f(x1)} ${f(y1)} M${f(x1 * 0.6)} ${f(y1 * 0.6)} l${f(x1 * 0.35 + 8)} ${f(y1 * 0.2)} `; }
        return `<g transform="translate(${f(x)} ${f(y)})"><ellipse cx="4" cy="10" rx="44" ry="14" fill="#000" opacity="0.3"/><path d="${d}" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"/></g>`; })()).join("");
  // taques de petroli a les vores (la Marea Negra), amb reflex irisat
  const oil = spots(4, 50).map(([x, y]) => `<path transform="translate(${f(x)} ${f(y)}) rotate(${f(rnd() * 180)})" d="M-54 0 Q-50 -26 -10 -24 Q30 -36 50 -8 Q60 20 20 26 Q-20 36 -54 0 Z" fill="#0c0a08" opacity="0.85"/>
      <path transform="translate(${f(x)} ${f(y)})" d="M-30 -4 Q0 -14 30 -2" stroke="url(#tdb-sheen)" stroke-width="4" fill="none" opacity="0.6"/>`).join("");
  // un banc de peixos que travessa el fons
  const fish = `<g class="tdb-school">${Array.from({ length: 14 }, (_, i) => { const x = (i % 5) * 34 + rnd() * 14, y = Math.floor(i / 5) * 26 + rnd() * 10;
    return `<path transform="translate(${f(x)} ${f(y)})" d="M8 0 Q20 -8 32 0 Q20 8 8 0 Z M8 0 l-8 -6 v12 Z" fill="#9ff0e0" opacity="0.45"/>`; }).join("")}</g>`;
  const rays = ""; // (07/12: els raigs de llum, trets de moment: es tornaran a fer amb la llum nova)
  const bubbles = Array.from({ length: 22 }, () => `<circle class="tdb-bubble" style="animation-delay:calc(${(-rnd() * 9).toFixed(1)}s / var(--tv, 1)); animation-duration:calc(${(7 + rnd() * 6).toFixed(1)}s / var(--tv, 1))" cx="${f(-300 + rnd() * 2200)}" cy="${f(700 + rnd() * 500)}" r="${(2 + rnd() * 4).toFixed(1)}" fill="none" stroke="#e6fff4" stroke-width="1.4" opacity="0.5"/>`).join("");
  const [cx, cy] = world.crystal;
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#05181a"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="0.9" stop-color="#021010" stop-opacity="0.6"/></radialGradient>
    <radialGradient id="tdb-pearl" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="320"><stop offset="0" stop-color="#9be36a" stop-opacity="0.22"/><stop offset="1" stop-color="#9be36a" stop-opacity="0"/></radialGradient>
    <linearGradient id="tdb-sheen" x1="0" x2="1"><stop offset="0" stop-color="#4ad8ff"/><stop offset="0.5" stop-color="#c89aff"/><stop offset="1" stop-color="#7fd49c"/></linearGradient>
    ${sand}${oil}${meadows}${reef}<circle cx="${cx}" cy="${cy}" r="320" fill="url(#tdb-pearl)"/>
    ${lines(104, 'stroke="#000" opacity="0.35" transform="translate(8 18)"')}${lines(96, 'stroke="#4fd1c5" opacity="0.18"')}${lines(88, 'stroke="#4fd1c5" opacity="0.55"')}${lines(84, 'stroke="#0c2626"')}
    ${lines(60, 'stroke="#123432" opacity="0.9"')}${lines(4, 'stroke="#9ff0e0" stroke-dasharray="14 26" opacity="0.55" class="tdb-flow"')}
    ${fish}${rays}${bubbles}<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}
// Corrents de l'Abisme: fletxes (›) dins de l'aigua del camí, cap avant (a favor) o cap enrere (en contra), que es mouen
function tdbCurrentsArt(world) {
  const CE = (world.base || world).currentsEnd;
  if (CE) { let s = ""; const seen = new Set(); // (món 6: des del final de cada camí; el tram comú es pinta una vegada)
    for (const P of tdbWorldPaths(world).map(tdbPath)) for (const [a, b, k] of CE) for (let d = a + 30; d < b; d += 70) {
      const [x, y] = P.at(P.total - d), key = `${Math.round(x / 20)},${Math.round(y / 20)}`; if (seen.has(key)) continue; seen.add(key);
      const [x2, y2] = P.at(P.total - d + 4), ang = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI + (k < 1 ? 180 : 0);
          s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><path class="tdb-current${k < 1 ? " against" : ""}" d="M-10 -14 L6 0 L-10 14" fill="none" stroke="${k < 1 ? "#ff9a7a" : "#7fe8ff"}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    }
    return `<g class="tdb-currents" pointer-events="none">${s}</g>`; }
  const C = (world.base || world).currents;
  if (!C) return "";
  const PP = tdbPath(world.path), off = PP.total - tdbPath((world.base || world).path).total;
  let s = "";
  for (const [a, b, k] of C) for (let d = a + 30; d < b; d += 70) {
    const [x, y] = PP.at(d + off), [x2, y2] = PP.at(d + off + 4), ang = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI + (k < 1 ? 180 : 0);
    s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><path class="tdb-current${k < 1 ? " against" : ""}" d="M-10 -14 L6 0 L-10 14" fill="none" stroke="${k < 1 ? "#ff9a7a" : "#7fe8ff"}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  }
  return `<g class="tdb-currents" pointer-events="none">${s}</g>`;
}
function tdbAbyssBackground(world) {
  const P = tdbWorldPaths(world), PP = P.map(tdbPath);
  const lines = (w, attrs) => P.map(p => `<polyline points="${p.map(q => q.join(",")).join(" ")}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`).join("");
  const free = (x, y, m) => PP.every(pa => { for (let d = 0; d <= pa.total; d += 20) { const [px, py] = pa.at(d); if (Math.hypot(px - x, py - y) < m + 44) return false; } return true; })
    && world.slots.every(([sx, sy]) => Math.hypot(sx - x, sy - y) > m + 60) && Math.hypot(world.student[0] - x, world.student[1] - y) > 150 && Math.hypot(world.crystal[0] - x, world.crystal[1] - y) > 120;
  let seed = 77;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const sand = Array.from({ length: 40 }, () => `<ellipse cx="${(-600 + rnd() * 2800).toFixed(0)}" cy="${(-400 + rnd() * 1700).toFixed(0)}" rx="${(60 + rnd() * 140).toFixed(0)}" ry="${(20 + rnd() * 50).toFixed(0)}" fill="${rnd() < 0.5 ? "#06121c" : "#0d2030"}" opacity="0.8"/>`).join("");
  // racks enfonsats, vistos des de dalt (inclinats, amb llumetes que parpellegen)
  let racks = "";
  for (let i = 0, n = 0; i < 600 && n < 9; i++) { const x = -300 + rnd() * 2200, y = -150 + rnd() * 1200; if (!free(x, y, 70)) continue; n++;
    const r = (rnd() - 0.5) * 40;
    racks += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${r.toFixed(0)})"><rect x="-34" y="-58" width="68" height="116" rx="5" fill="#000" opacity="0.4" transform="translate(10 14)"/>
      <rect x="-34" y="-58" width="68" height="116" rx="5" fill="#0f2236" stroke="#1e4a66" stroke-width="2"/>
      ${[-44, -26, -8, 10, 28, 46].map((yy, j) => `<rect x="-26" y="${yy - 6}" width="52" height="11" rx="2" fill="#0a1828"/><circle class="tdb-led" cx="18" cy="${yy}" r="2.6" fill="${["#4ad8ff", "#3fdc8a", "#c58cff"][(j + n) % 3]}" style="animation-delay:calc(${(-rnd() * 2).toFixed(1)}s / var(--tv, 1))"/>`).join("")}
      <path d="M-34 -20 Q-10 -30 34 -10" stroke="#2a6a5a" stroke-width="3" fill="none" opacity="0.6"/></g>`; }
  // cables de fibra que suren com algues (es mouen a poc a poc)
  const kelp = Array.from({ length: 14 }, (_, i) => { const x = -200 + i * 150 + rnd() * 60, y0 = 960 + rnd() * 60, h = 260 + rnd() * 260;
    return `<path class="tdb-kelp" style="animation-delay:calc(${(-rnd() * 6).toFixed(1)}s / var(--tv, 1)); transform-origin:${x.toFixed(0)}px ${y0.toFixed(0)}px" d="M${x.toFixed(0)} ${y0.toFixed(0)} C${(x - 30).toFixed(0)} ${(y0 - h * 0.35).toFixed(0)} ${(x + 30).toFixed(0)} ${(y0 - h * 0.65).toFixed(0)} ${(x - 10).toFixed(0)} ${(y0 - h).toFixed(0)}" stroke="${i % 2 ? "#4ad8ff" : "#3fdc8a"}" stroke-width="3" fill="none" opacity="0.22"/>`; }).join("");
  // medusos de llum que suren pels racons
  const jelly = [[1560, 220], [60, 140], [1540, 880], [900, 40]].map(([x, y], i) => `<g class="tdb-jelly" style="animation-delay:calc(${-i * 1.6}s / var(--tv, 1))" transform="translate(${x} ${y})"><path d="M-22 0 Q-22 -26 0 -26 Q22 -26 22 0 Q11 -5 0 0 Q-11 -5 -22 0 Z" fill="#c58cff" opacity="0.35" stroke="#e0c8ff" stroke-width="2"/>
    ${[-14, -5, 5, 14].map(dx => `<path d="M${dx} -2 q4 14 -2 28 q-4 10 2 20" stroke="#e0c8ff" stroke-width="1.6" fill="none" opacity="0.5"/>`).join("")}</g>`).join("");
  const bubbles = Array.from({ length: 34 }, () => `<circle class="tdb-bubble" style="animation-delay:calc(${(-rnd() * 9).toFixed(1)}s / var(--tv, 1)); animation-duration:calc(${(7 + rnd() * 6).toFixed(1)}s / var(--tv, 1))" cx="${(-300 + rnd() * 2200).toFixed(0)}" cy="${(700 + rnd() * 500).toFixed(0)}" r="${(2 + rnd() * 5).toFixed(1)}" fill="none" stroke="#bff4ff" stroke-width="1.4" opacity="0.4"/>`).join("");
  const [cx, cy] = world.crystal;
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#03101a"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.4" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.65"/></radialGradient>
    <radialGradient id="tdb-pearl" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="360"><stop offset="0" stop-color="#4ad8ff" stop-opacity="0.22"/><stop offset="1" stop-color="#4ad8ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="tdb-caustic" gradientUnits="userSpaceOnUse" cx="700" cy="-200" r="1300"><stop offset="0" stop-color="#5ab8ff" stop-opacity="0.12"/><stop offset="1" stop-color="#5ab8ff" stop-opacity="0"/></radialGradient>
    ${sand}<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-caustic)"/>${kelp}${racks}
    <circle cx="${cx}" cy="${cy}" r="360" fill="url(#tdb-pearl)"/>
    ${lines(104, 'stroke="#000" opacity="0.4" transform="translate(8 18)"')}${lines(90, 'stroke="#0b2a3e"')}${lines(74, 'stroke="#103a56"')}
    ${lines(40, 'stroke="#1a5a7e" opacity="0.6"')}${lines(4, 'stroke="#7fe8ff" stroke-dasharray="10 24" opacity="0.7" class="tdb-flow"')}
    ${jelly}${bubbles}
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}
// La Defensa del TFG: la sala d'actes vista des de dalt. Parquet, una catifa roja que fa de camí, files de cadires del
// públic, el projector amb la diapositiva que brilla, i la taula del tribunal (tres cadires i tres micròfons) al costat
// del cristall. Les coses només van on no hi ha cap dels dos traçats
function tdbDefenseBackground(world) {
  const b = world.base || world, P = tdbWorldPaths(world);
  const all = (b.layouts || [world.path]).flatMap(L => Array.isArray(L[0][0]) ? L : [L]).map(tdbPath); // tots els traçats (n'hi ha amb diverses entrades)
  const lines = (w, attrs) => P.map(p => `<polyline points="${p.map(q => q.join(",")).join(" ")}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`).join("");
  const free = (x, y, m) => all.every(pa => { for (let d = 0; d <= pa.total; d += 20) { const [px, py] = pa.at(d); if (Math.hypot(px - x, py - y) < m + 44) return false; } return true; })
    && world.slots.every(([sx, sy]) => Math.hypot(sx - x, sy - y) > m + 55) && Math.hypot(world.student[0] - x, world.student[1] - y) > 150 && Math.hypot(world.crystal[0] - x, world.crystal[1] - y) > 110;
  let seed = 83;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let planks = "";
  for (let y = -900; y <= 1800; y += 36) { const off = ((y / 36) % 3) * 70; for (let x = -1600 - off; x <= 3200; x += 210) planks += `<rect x="${x}" y="${y}" width="208" height="34" rx="2" fill="${["#2a1c12", "#2f2015", "#271a10"][Math.abs((x + y) / 2 | 0) % 3]}"/>`; }
  const chair = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-14" y="-12" width="28" height="24" rx="4" fill="#3a1a22"/><rect x="-14" y="-16" width="28" height="7" rx="3" fill="#5a2a34"/></g>`;
  let chairs = "";
  for (let i = 0, n = 0; i < 1200 && n < 26; i++) { const x = -200 + rnd() * 2000, y = -100 + rnd() * 1100; if (!free(x, y, 18)) continue; n++; chairs += chair(Math.round(x / 40) * 40, Math.round(y / 40) * 40); }
  // la taula del tribunal (tres micròfons i tres cadires), dalt a la dreta si hi cap; si no, al primer lloc lliure
  let table = "";
  for (const [x, y] of [[1180, 60], [1500, 470], [760, 880], [100, 880], [1560, 300]]) if (free(x, y, 70)) {
    table = `<g transform="translate(${x} ${y})"><rect x="-130" y="-26" width="260" height="52" rx="6" fill="#000" opacity="0.4" transform="translate(8 12)"/>
      <rect x="-130" y="-26" width="260" height="52" rx="6" fill="#5a3a20" stroke="#8a5a30" stroke-width="3"/>
      ${[-80, 0, 80].map(dx => `<circle cx="${dx}" cy="-40" r="16" fill="#1a2a44"/><path d="M${dx} -14 v-6" stroke="#ccc" stroke-width="3"/><circle cx="${dx}" cy="-4" r="5" fill="#222"/><rect x="${dx - 16}" y="2" width="32" height="18" rx="2" fill="#f4f0e4" opacity="0.85"/>`).join("")}</g>`;
    break;
  }
  // el projector i la pantalla amb la diapositiva («TFG» fet amb pictogrames: barres i un gràfic)
  let screen = "";
  for (const [x, y] of [[180, 40], [-120, 500], [1600, 880], [700, 40]]) if (free(x, y, 60)) {
    screen = `<g transform="translate(${x} ${y})"><rect x="-120" y="-50" width="240" height="100" rx="6" fill="#0d1a2c" stroke="#4ad8ff" stroke-width="3"/><rect class="tdb-slide" x="-110" y="-40" width="220" height="80" rx="3" fill="#4ad8ff" opacity="0.18"/>
      <path d="M-90 20 V0 M-70 20 V-14 M-50 20 V-6 M-30 20 V-24" stroke="#bff4ff" stroke-width="10"/><path d="M10 14 L40 -6 L60 4 L90 -24" stroke="#ffd27a" stroke-width="4" fill="none"/></g>`;
    break;
  }
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#1e140c"/>${planks}
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.6"/></radialGradient>
    ${chairs}${screen}${table}
    ${lines(100, 'stroke="#000" opacity="0.35" transform="translate(8 16)"')}${lines(84, 'stroke="#6a1a24"')}${lines(70, 'stroke="#8a2430"')}
    ${lines(60, 'stroke="#c8963a" stroke-dasharray="2 14" opacity="0.5"')}${lines(4, 'stroke="#ffd27a" stroke-dasharray="10 26" opacity="0.45" class="tdb-flow"')}
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}
function tdbServerBackground(world) {
  const P = tdbWorldPaths(world), PP = P.map(tdbPath);
  const lines = (w, attrs) => P.map(p => `<polyline points="${p.map(q => q.join(",")).join(" ")}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`).join("");
  const free = (x, y, mx, my) => PP.every(pa => { for (let d = 0; d <= pa.total; d += 20) { const [px, py] = pa.at(d); if (Math.abs(px - x) < mx + 50 && Math.abs(py - y) < my + 50) return false; } return true; })
    && world.slots.every(([sx, sy]) => Math.abs(sx - x) > mx + 60 || Math.abs(sy - y) > my + 60) && Math.hypot(world.student[0] - x, world.student[1] - y) > 170 && Math.hypot(world.crystal[0] - x, world.crystal[1] - y) > 150;
  let seed = 41;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let tiles = "";
  for (let x = -1600; x <= 3200; x += 100) tiles += `<line x1="${x}" y1="-900" x2="${x}" y2="1800"/>`;
  for (let y = -900; y <= 1800; y += 100) tiles += `<line x1="-1600" y1="${y}" x2="3200" y2="${y}"/>`;
  const vents = Array.from({ length: 40 }, () => { const x = Math.round((-600 + rnd() * 2800) / 100) * 100 + 10, y = Math.round((-400 + rnd() * 1700) / 100) * 100 + 10;
    return `<rect x="${x}" y="${y}" width="80" height="80" fill="#0e1622"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${x + 8}" y="${y + 8 + i * 11}" width="64" height="5" rx="2" fill="#1a2738"/>`).join("")}`; }).join("");
  // un rack vist des de dalt i davant: caixa fosca amb ranures i llumetes (verdes, blaves i alguna roja)
  // (les llumetes de cada rack van en 3 grups que parpellegen desfasats: 3 animacions per rack en lloc d'una per llum,
  // que eren 366 al món 3; es crida rnd() igual que abans perquè els racks no canvien de lloc)
  const rack = (x, y, w, h) => { const slots = [], leds = [[], [], []];
    for (let yy = y + 14; yy < y + h - 10; yy += 16) { slots.push(`<rect x="${x + 8}" y="${yy}" width="${w - 16}" height="9" rx="2" fill="#141c2a"/>`);
      [0, 1, 2].forEach(i => { const ph = Math.floor(rnd() * 3); leds[ph].push(`<circle cx="${x + 16 + i * 9}" cy="${yy + 4.5}" r="2.6" fill="${["#3fdc8a", "#4ad8ff", "#3fdc8a", "#ff4a5a"][Math.floor(rnd() * (rnd() < 0.1 ? 4 : 3))]}"/>`); }); }
    const off = (x % 7) * 0.4;
    return `<g><rect x="${x + 10}" y="${y + 12}" width="${w}" height="${h}" rx="5" fill="#000" opacity="0.45"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#1c2434" stroke="#2e3a52" stroke-width="3"/>${slots.join("")}${leds.map((l, k) => l.length ? `<g class="tdb-led" style="animation-delay:calc(${(-(off + k * 0.93) % 2.8).toFixed(2)}s / var(--tv, 1))">${l.join("")}</g>` : "").join("")}</g>`; };
  let racks = "";
  for (let i = 0, n = 0; i < 600 && n < 14; i++) {
    const w = 70, h = 120 + Math.round(rnd() * 3) * 30, x = Math.round(-300 + rnd() * 2100), y = Math.round(-200 + rnd() * 1300);
    if (!free(x + w / 2, y + h / 2, w / 2, h / 2)) continue;
    racks += rack(x, y, w, h); n++;
  }
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#0a0f18"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.55"/></radialGradient>
    <g stroke="#152033" stroke-width="3">${tiles}</g>${vents}${racks}
    ${lines(100, 'stroke="#05080d" opacity="0.7"')}${lines(84, 'stroke="#2a3446"')}${lines(70, 'stroke="#3a465c"')}
    ${lines(64, 'stroke="#56627a" stroke-dasharray="2 14" opacity="0.6"')}${lines(4, 'stroke="#ffd84a" stroke-dasharray="18 22" opacity="0.5"')}
    ${lines(3, 'stroke="#4ad8ff" stroke-dasharray="8 40" opacity="0.6" class="tdb-flow"')}
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}
function tdbForestBackground(world) {
  const pine = world.id === 102; // la Pineda: terra de pinassa, pinyes i capçades de pi
  const river = !!world.river; // el Riu: un riu creua el mapa i el sender el passa per ponts de fusta
  const burnt = !!world.burnt; // la Muntanya Cremada: terra de cendra, troncs negres, brases que brillen, fum i brots nous
  const heart = !!world.heart;
  const dunes = !!world.dunes; // Les Dunes: arena, crestes de duna, borró i lliris de mar, i ratlles de vent que passen // el Cor del Bosc: arrels enormes que brillen i van cap al mig, on batega el cor de l'arbre
  const P = tdbWorldPaths(world), PP = P.map(tdbPath), lines = (w, attrs) => P.map(p => `<polyline points="${p.map(q => q.join(",")).join(" ")}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`).join("");
  // lluny del camí i dels buits (per a no tapar res amb la decoració)
  const free = (x, y, m = 70) => PP.every(pa => { for (let d = 0; d <= pa.total; d += 20) { const [px, py] = pa.at(d); if (Math.hypot(px - x, py - y) < m) return false; } return true; })
    && world.slots.every(([sx, sy]) => Math.hypot(sx - x, sy - y) > m) && Math.hypot(world.student[0] - x, world.student[1] - y) > 120 && Math.hypot(world.crystal[0] - x, world.crystal[1] - y) > 110;
  let seed = pine ? 29 : 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // fulles i molsa escampades per tot (també fora del mapa)
  const leaves = Array.from({ length: 150 }, () => { const x = -700 + rnd() * 3000, y = -500 + rnd() * 1900, r = rnd() * 360, k = 0.6 + rnd() * 0.9;
    return pine ? `<path d="M-9 0 L9 0 M-7 3 L7 -3" stroke="${["#5a3a1a", "#6a4422", "#4a3016", "#7a5228"][Math.floor(rnd() * 4)]}" stroke-width="1.6" stroke-linecap="round" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${r.toFixed(0)}) scale(${(k * 1.3).toFixed(2)})"/>`
      : `<path d="M-8 0 Q0 -6 8 0 Q0 6 -8 0 Z" fill="${["#2a3a1a", "#3a2a14", "#24321a", "#4a3418"][Math.floor(rnd() * 4)]}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${r.toFixed(0)}) scale(${k.toFixed(2)})"/>`; }).join("");
  const moss = Array.from({ length: 40 }, () => `<ellipse cx="${(-600 + rnd() * 2800).toFixed(0)}" cy="${(-400 + rnd() * 1700).toFixed(0)}" rx="${(60 + rnd() * 120).toFixed(0)}" ry="${(30 + rnd() * 60).toFixed(0)}" fill="#1c2a14" opacity="0.6"/>`).join("");
  // capçades dels arbres de les vores, vistes des de dalt (cercles de fulles amb llum de lluna per un costat)
  // pi vist des de dalt: estrella de branques amb agulles i el centre més clar
  const pineCrown = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#000" opacity="0.35" transform="translate(16 20)"/>
    ${Array.from({ length: 11 }, (_, i) => { const a = i / 11 * Math.PI * 2, L = r * (0.85 + (i % 3) * 0.08); return `<path d="M0 0 L${(Math.cos(a - 0.22) * L * 0.55).toFixed(0)} ${(Math.sin(a - 0.22) * L * 0.55).toFixed(0)} L${(Math.cos(a) * L).toFixed(0)} ${(Math.sin(a) * L).toFixed(0)} L${(Math.cos(a + 0.22) * L * 0.55).toFixed(0)} ${(Math.sin(a + 0.22) * L * 0.55).toFixed(0)} Z" fill="${i % 2 ? "#13261c" : "#183022"}"/>`; }).join("")}
    <circle r="${r * 0.35}" fill="#1f3a28"/><circle cx="${-r * 0.12}" cy="${-r * 0.12}" r="${r * 0.14}" fill="#2a4a30" opacity="0.8"/></g>`;
  const crown = pine ? pineCrown : (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r + 14}" fill="#000" opacity="0.35" transform="translate(16 20)"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(i => { const a = i / 7 * Math.PI * 2; return `<circle cx="${(Math.cos(a) * r * 0.55).toFixed(0)}" cy="${(Math.sin(a) * r * 0.55).toFixed(0)}" r="${(r * 0.55).toFixed(0)}" fill="#13241a"/>`; }).join("")}
    <circle r="${r * 0.7}" fill="#173020"/><circle cx="${-r * 0.3}" cy="${-r * 0.3}" r="${r * 0.35}" fill="#20402a" opacity="0.8"/></g>`;
  const crowns = [[-120, -40, 170], [260, -120, 120], [760, -150, 140], [1240, -130, 130], [1720, -40, 180], [1760, 360, 150], [-160, 420, 160], [-120, 980, 190],
    [520, 1010, 130], [960, 1040, 150], [1760, 1000, 200], [1700, 880, 90]].map(c => crown(...c)).join("");
  // arrels que creuen el sender
  const rootSpots = world.id === 101 ? [[200, 120, 260, 190], [820, 120, 900, 185], [1340, 260, 1260, 330], [700, 400, 640, 470], [1100, 400, 1180, 470], [420, 680, 360, 750], [1000, 680, 1080, 745]]
    : PP.flatMap(pa => [0.2, 0.42, 0.63, 0.82].map(f => { const d = pa.total * f, [x, y] = pa.at(d), [x2, y2] = pa.at(d + 2), a = Math.atan2(y2 - y, x2 - x) + Math.PI / 2;
      return [x - Math.cos(a) * 46, y - Math.sin(a) * 46, x + Math.cos(a) * 46 + 14, y + Math.sin(a) * 46 + 10].map(v => Math.round(v)); }));
  const roots = rootSpots
    .map(([x0, y0, x1, y1]) => `<path d="M${x0} ${y0} Q${(x0 + x1) / 2 + 30} ${(y0 + y1) / 2} ${x1} ${y1}" stroke="#3a2614" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M${x0} ${y0} Q${(x0 + x1) / 2 + 30} ${(y0 + y1) / 2} ${x1} ${y1}" stroke="#5a3e22" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>`).join("");
  const pebbles = Array.from({ length: 50 }, () => { const pa = PP[Math.floor(rnd() * PP.length)], d = rnd() * pa.total, [x, y] = pa.at(d);
    return `<ellipse cx="${(x + (rnd() - 0.5) * 60).toFixed(0)}" cy="${(y + (rnd() - 0.5) * 50).toFixed(0)}" rx="${(3 + rnd() * 5).toFixed(1)}" ry="${(2 + rnd() * 3).toFixed(1)}" fill="#5a4a38" opacity="0.8"/>`; }).join("");
  const shroom = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="4" rx="16" ry="5" fill="#000" opacity="0.3"/><path d="M-4 2 V-10 H4 V2 Z" fill="#e8dcc4"/><path d="M-14 -8 Q0 -26 14 -8 Z" fill="#a8321e"/><circle cx="-4" cy="-14" r="2" fill="#fff4e0"/><circle cx="5" cy="-12" r="1.6" fill="#fff4e0"/></g>`;
  const fern = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="#3f6a2a" stroke-width="3" fill="none" stroke-linecap="round">${[-50, -20, 10, 40, 70].map(a => `<path d="M0 0 Q${(Math.cos((a - 90) * Math.PI / 180) * 20).toFixed(0)} ${(Math.sin((a - 90) * Math.PI / 180) * 20 - 6).toFixed(0)} ${(Math.cos((a - 90) * Math.PI / 180) * 40).toFixed(0)} ${(Math.sin((a - 90) * Math.PI / 180) * 34).toFixed(0)}"/>`).join("")}</g>`;
  const cone = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k}) rotate(${Math.round(rnd() * 360)})"><ellipse rx="9" ry="14" fill="#6a4422"/>${[-8, -2, 4].map(yy => `<path d="M-8 ${yy} Q0 ${yy + 5} 8 ${yy}" stroke="#3a2412" stroke-width="2" fill="none"/>`).join("")}</g>`;
  let deco = "";
  if (world.id === 101) deco = [shroom(560, 300), fern(870, 310, 0.9), shroom(1220, 300, 0.8), fern(300, 300), fern(380, 590), shroom(760, 585, 0.9), fern(1060, 590, 0.8), shroom(1380, 570), fern(560, 850), shroom(940, 860, 0.8), fern(1300, 850)].join("");
  else for (let i = 0, n = 0; i < 400 && n < 18; i++) { const x = rnd() * 1600, y = 40 + rnd() * 820; if (!free(x, y)) continue; n++;
    deco += pine ? (n % 3 ? cone(Math.round(x), Math.round(y), 0.8 + rnd() * 0.5) : fern(Math.round(x), Math.round(y), 0.8)) : (n % 2 ? shroom(Math.round(x), Math.round(y), 0.9) : fern(Math.round(x), Math.round(y), 0.9)); }
  const flies = Array.from({ length: 16 }, (_, i) => `<g class="tdb-ffly" style="animation-delay:calc(${(-i * 1.7).toFixed(1)}s / var(--tv, 1))"><circle cx="${(rnd() * 1600).toFixed(0)}" cy="${(rnd() * 900).toFixed(0)}" r="9" fill="#d8ff6a" opacity="0.18"/><circle cx="0" cy="0" r="0"/></g>`)
    .join("").replace(/<circle cx="0" cy="0" r="0"\/>/g, "");
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#0c140c"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.6"/></radialGradient>
    <radialGradient id="tdb-moon" gradientUnits="userSpaceOnUse" cx="-100" cy="-100" r="1300"><stop offset="0" stop-color="#9fd0ff" stop-opacity="0.08"/><stop offset="1" stop-color="#9fd0ff" stop-opacity="0"/></radialGradient>
    ${dunes ? tdbSand() : burnt ? tdbAsh() : `${moss}<g>${leaves}</g>`}${river ? tdbRiver(PP) : ""}${heart ? tdbHeartRoots(world) : ""}
    ${lines(100, 'stroke="#1a120a" opacity="0.6"')}${lines(84, `stroke="${dunes ? "#8a7048" : pine ? "#4a3420" : "#3a2c1c"}"`)}${lines(56, `stroke="${dunes ? "#a08458" : pine ? "#5e4428" : "#4a3824"}" opacity="0.7"`)}
    ${lines(3, 'stroke="#6a5234" stroke-dasharray="4 26" opacity="0.6"')}
    ${river ? tdbBridgesArt(PP) : ""}${pebbles}${dunes ? tdbDuneDeco(free) : burnt ? tdbBurntDeco(free) : `${roots}${deco}${crowns}`}
    ${dunes || burnt || heart ? "" : `<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-moon)" pointer-events="none"/>`}
    <g class="tdb-fflies">${flies}</g>
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}

// El Cor del Bosc: de les vores ixen arrels grossíssimes que s'enrosquen cap al mig, amb venes de saba que brillen i
// bateguen com un cor; al centre, la llum daurada del cor de l'arbre (on hi ha el cristall)
function tdbHeartRoots(world) {
  let seed = 91;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const [cx, cy] = world.crystal;
  const roots = Array.from({ length: 8 }, (_, i) => {
    const a = i / 8 * Math.PI * 2 + rnd() * 0.3, R = 1100, x0 = cx + Math.cos(a) * R, y0 = cy + Math.sin(a) * R * 0.75;
    const b = a + 0.9, mx = cx + Math.cos(b) * 520, my = cy + Math.sin(b) * 360, ex = cx + Math.cos(a + 1.6) * 120, ey = cy + Math.sin(a + 1.6) * 90;
    const d = `M${x0.toFixed(0)} ${y0.toFixed(0)} Q${mx.toFixed(0)} ${my.toFixed(0)} ${ex.toFixed(0)} ${ey.toFixed(0)}`, w = 22 + rnd() * 16;
    return `<path d="${d}" stroke="#000" stroke-width="${(w + 14).toFixed(0)}" fill="none" stroke-linecap="round" opacity="0.35" transform="translate(10 16)"/>
      <path d="${d}" stroke="#3a2614" stroke-width="${w.toFixed(0)}" fill="none" stroke-linecap="round"/>
      <path d="${d}" stroke="#5a3e22" stroke-width="${(w * 0.35).toFixed(0)}" fill="none" stroke-linecap="round" opacity="0.7"/>
      <path class="tdb-sap" style="animation-delay:calc(${(-i * 0.37).toFixed(2)}s / var(--tv, 1))" d="${d}" stroke="#d8ff8a" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="3 55" opacity="0.7"/>`; }).join("");
  return `<radialGradient id="tdb-heart" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="420"><stop offset="0" stop-color="#ffd27a" stop-opacity="0.35"/><stop offset="0.5" stop-color="#8aff6a" stop-opacity="0.1"/><stop offset="1" stop-color="#8aff6a" stop-opacity="0"/></radialGradient>
    ${roots}<circle class="tdb-heartbeat" cx="${cx}" cy="${cy}" r="420" fill="url(#tdb-heart)" style="transform-origin:${cx}px ${cy}px"/>`;
}
// Les Dunes: arena clara amb crestes de duna (ombra a un costat), petjades i ratlles de vent que passen
function tdbSand() {
  let seed = 71;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const ridges = Array.from({ length: 22 }, () => { const x = -600 + rnd() * 2800, y = -300 + rnd() * 1500, w = 160 + rnd() * 260;
    return `<path d="M${(x - w).toFixed(0)} ${y.toFixed(0)} Q${x.toFixed(0)} ${(y - 40 - rnd() * 40).toFixed(0)} ${(x + w).toFixed(0)} ${y.toFixed(0)}" stroke="#c8a878" stroke-width="5" fill="none" opacity="0.7"/>
      <path d="M${(x - w).toFixed(0)} ${y.toFixed(0)} Q${x.toFixed(0)} ${(y - 30).toFixed(0)} ${(x + w).toFixed(0)} ${y.toFixed(0)} Q${x.toFixed(0)} ${(y + 30).toFixed(0)} ${(x - w).toFixed(0)} ${y.toFixed(0)} Z" fill="#9a7a4c" opacity="0.35"/>`; }).join("");
  const wind = Array.from({ length: 16 }, (_, i) => `<path class="tdb-wind" style="animation-delay:calc(${(-rnd() * 5).toFixed(1)}s / var(--tv, 1))" d="M${(-300 + rnd() * 2000).toFixed(0)} ${(rnd() * 900).toFixed(0)} q60 -10 120 0 t120 0" stroke="#fff4e0" stroke-width="2" fill="none" opacity="0.35"/>`).join("");
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#b8956a"/>
    ${Array.from({ length: 40 }, () => `<ellipse cx="${(-600 + rnd() * 2800).toFixed(0)}" cy="${(-400 + rnd() * 1700).toFixed(0)}" rx="${(80 + rnd() * 160).toFixed(0)}" ry="${(30 + rnd() * 60).toFixed(0)}" fill="${rnd() < 0.5 ? "#a8845a" : "#c8a678"}" opacity="0.6"/>`).join("")}
    ${ridges}<g class="tdb-winds">${wind}</g>`;
}
// borró de duna (mates d'herba llarga que el vent tomba), lliris de mar blancs i alguna petxina
function tdbDuneDeco(free) {
  let seed = 73, out = "";
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0, n = 0; i < 600 && n < 26; i++) {
    const x = Math.round(-100 + rnd() * 1800), y = Math.round(-40 + rnd() * 980);
    if (!free(x, y, 50)) continue; n++;
    if (n % 4 === 0) out += `<g transform="translate(${x} ${y})"><path d="M0 0 V-18" stroke="#4a7a3a" stroke-width="2.4"/>${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="0" cy="-26" rx="3.4" ry="8" fill="#fffaf0" transform="rotate(${a} 0 -26)"/>`).join("")}<circle cy="-26" r="4" fill="#ffd27a"/></g>`;
    else if (n % 7 === 0) out += `<g transform="translate(${x} ${y}) rotate(${Math.round(rnd() * 360)})"><path d="M0 0 L-8 -12 Q0 -16 8 -12 Z" fill="#f4e0c8" stroke="#c8a070" stroke-width="1.2"/></g>`;
    else out += `<g class="tdb-grass" style="animation-delay:calc(${(-rnd() * 3).toFixed(1)}s / var(--tv, 1)); transform-origin:${x}px ${y}px">${[-14, -6, 0, 6, 12].map((dx, j) => `<path d="M${x + dx / 3} ${y} Q${x + dx} ${y - 20} ${x + dx * 2 + 10} ${y - 34 - j * 2}" stroke="${j % 2 ? "#6a8a3a" : "#8aa04a"}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`).join("")}</g>`;
  }
  return out;
}
// La Muntanya Cremada: terra de cendra amb taques de carbó i brases que bateguen
function tdbAsh() {
  let seed = 61;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#1a1614"/>
    ${Array.from({ length: 50 }, () => `<ellipse cx="${(-600 + rnd() * 2800).toFixed(0)}" cy="${(-400 + rnd() * 1700).toFixed(0)}" rx="${(50 + rnd() * 130).toFixed(0)}" ry="${(25 + rnd() * 60).toFixed(0)}" fill="${rnd() < 0.5 ? "#0e0b0a" : "#2a2420"}" opacity="0.7"/>`).join("")}
    ${Array.from({ length: 70 }, (_, i) => `<circle class="tdb-ember" style="animation-delay:calc(${(-rnd() * 3).toFixed(1)}s / var(--tv, 1))" cx="${(-400 + rnd() * 2400).toFixed(0)}" cy="${(-200 + rnd() * 1300).toFixed(0)}" r="${(2 + rnd() * 3).toFixed(1)}" fill="${["#ff6a1a", "#ff9a3a", "#ffc23f"][i % 3]}"/>`).join("")}`;
}
// troncs cremats drets (vistos des de dalt: soca negra amb esquerdes que brillen), brots verds i fum que puja
function tdbBurntDeco(free) {
  let seed = 67, out = "";
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0, n = 0; i < 500 && n < 22; i++) {
    const x = Math.round(-100 + rnd() * 1800), y = Math.round(20 + rnd() * 860);
    if (!free(x, y, 80)) continue;
    n++;
    if (n % 3) out += `<g transform="translate(${x} ${y})"><circle r="26" fill="#000" opacity="0.35" transform="translate(8 10)"/><circle r="22" fill="#141010"/><circle r="22" fill="none" stroke="#2a2220" stroke-width="4"/>
      <path d="M-12 -6 L-2 2 L6 -8 M-4 10 L4 4 L12 12" stroke="#ff6a1a" stroke-width="2" fill="none" class="tdb-ember" style="animation-delay:calc(${(-rnd() * 3).toFixed(1)}s / var(--tv, 1))"/>
      <path d="M${(rnd() * 10 - 5).toFixed(0)} -10 C-20 -60 30 -90 0 -150" stroke="#9a9490" stroke-width="16" fill="none" stroke-linecap="round" opacity="0.08" class="tdb-smoke"/></g>`;
    else out += `<g transform="translate(${x} ${y})">${[-1, 0, 1].map(k => `<path d="M${k * 8} 6 Q${k * 10} -6 ${k * 14} -14" stroke="#7cd36a" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="${k * 14}" cy="-16" rx="4" ry="6" fill="#9fe07a" transform="rotate(${k * 30} ${k * 14} -16)"/>`).join("")}</g>`;
  }
  return out;
}
// El riu del món 3 del bosc: travessa el mapa d'esquerra a dreta i baixa pel costat del final; aigua que corre
const TDB_RIVER = "M-500 470 C-200 440 0 500 300 470 S700 430 900 480 S1180 520 1240 600 S1260 860 1300 1100";
function tdbRiver() {
  return `<path d="${TDB_RIVER}" stroke="#0a1a22" stroke-width="150" fill="none" stroke-linecap="round" opacity="0.8"/>
    <path d="${TDB_RIVER}" stroke="#163a4a" stroke-width="120" fill="none" stroke-linecap="round"/>
    <path d="${TDB_RIVER}" stroke="#1f5a6a" stroke-width="80" fill="none" stroke-linecap="round" opacity="0.7"/>
    <path d="${TDB_RIVER}" stroke="#9fe0ff" stroke-width="3" fill="none" stroke-dasharray="22 60" opacity="0.5" class="tdb-flow"/>
    <path d="${TDB_RIVER}" stroke="#cff4ff" stroke-width="2" fill="none" stroke-dasharray="8 90" stroke-dashoffset="30" opacity="0.45" class="tdb-flow slow"/>
    ${[[-60, 452, 26], [-14, 470, 40], [40, 488, 22], [62, 458, 34], [118, 476, 48], [170, 496, 20], [186, 456, 30], [246, 474, 24], [300, 490, 16]].map(([x, y, w]) => `<path d="M${x - w} ${y} Q${x} ${y - 5} ${x + w} ${y} Q${x} ${y + 5} ${x - w} ${y} Z" fill="#e4f2ff" opacity="0.5"/>`).join("")}`; // (la lluna, trencada a l'aigua)
}
// Ponts de fusta on el sender creua el riu (busca els punts del camí que cauen damunt de l'aigua)
function tdbBridgesArt(PP) {
  const tmp = document.createElementNS("http://www.w3.org/2000/svg", "path");
  tmp.setAttribute("d", TDB_RIVER);
  $("tdb-svg").append(tmp); // (per a mesurar-lo ha d'estar dins d'un svg)
  const L = tmp.getTotalLength(), riv = Array.from({ length: 160 }, (_, i) => { const p = tmp.getPointAtLength(L * i / 159); return [p.x, p.y]; });
  tmp.remove();
  const out = [];
  for (const pa of PP) for (let d = 0; d <= pa.total; d += 10) {
    const [x, y] = pa.at(d);
    if (riv.some(([rx, ry]) => Math.hypot(rx - x, ry - y) < 30) && !out.some(o => Math.hypot(o[0] - x, o[1] - y) < 140)) {
      const [x2, y2] = pa.at(d + 2);
      out.push([x, y, Math.atan2(y2 - y, x2 - x) * 180 / Math.PI]);
    }
  }
  return out.map(([x, y, a]) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(0)})"><rect x="-90" y="-52" width="180" height="104" fill="#000" opacity="0.3" transform="translate(8 10)"/>
    ${Array.from({ length: 9 }, (_, i) => `<rect x="${-88 + i * 20}" y="-48" width="17" height="96" rx="3" fill="${i % 2 ? "#5a3e22" : "#6a4a2a"}"/>`).join("")}
    <path d="M-92 -50 H92 M-92 50 H92" stroke="#3a2614" stroke-width="8" stroke-linecap="round"/></g>`).join("");
}


// ---- Acte 2, la Metròpoli. Les cintes transportadores (els trams de world.currents): una banda de goma fosca amb
// ratlles que avancen cap al cristall, les vores de metall i un rodet a cada punta
function tdbBeltsArt(world) {
  const C = (world.base || world).currents; if (!C) return "";
  const PP = tdbPath(world.path), off = PP.total - tdbPath((world.base || world).path).total;
  let s = "";
  for (const [a, b] of C) {
    const pts = []; for (let d = a; d < b; d += 12) pts.push(PP.at(d + off)); pts.push(PP.at(b + off));
    const pl = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" "), line = (w, at) => `<polyline points="${pl}" fill="none" stroke-width="${w}" stroke-linejoin="round" ${at}/>`;
    const roll = ([x, y], [x2, y2]) => { const ang = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI;
      return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><rect x="-9" y="-44" width="18" height="88" rx="8" fill="#5a6270" stroke="#22262e" stroke-width="3"/><path d="M0 -40 V40" stroke="#8a93a2" stroke-width="3"/></g>`; };
    s += `<g class="tdb-belt" pointer-events="none">${line(92, 'stroke="#000" opacity="0.35" transform="translate(6 12)"')}${line(86, 'stroke="#6a7280"')}${line(72, 'stroke="#1c1f25"')}
      ${line(66, 'class="tdb-belt-run" stroke="#353a44" stroke-dasharray="10 20"')}${line(3, 'stroke="#ffd23f" stroke-dasharray="14 26" class="tdb-belt-run" opacity="0.7"')}
      ${roll(pts[0], pts[1])}${roll(pts[pts.length - 1], pts[pts.length - 2])}</g>`;
  }
  return s;
}
// Informàtica: la ciutat de l'Obsolescència vista des de dalt, de nit. Terrats de gratacels (amb màquines d'aire, antenes
// i rètols de neó que parpellegen), carrers amb les línies pintades i, pel mig, el camí: una avinguda d'asfalt amb les
// vores de neó cian
function tdbNeonCityBackground(world) {
  const { lines, rnd, spots, f } = tdbSeaKit(world, 401);
  const neon = ["#4ad8ff", "#ff5ab0", "#c58cff", "#ffd23f", "#3fdc8a"];
  // carrers de fons: una quadrícula d'avingudes amb les ratlles discontínues
  let streets = "";
  for (let x = -300; x < 2000; x += 320) streets += `<path d="M${x} -300 V1300" stroke="#141a26" stroke-width="70"/><path d="M${x} -300 V1300" stroke="#3a4152" stroke-width="2" stroke-dasharray="20 24"/>`;
  for (let y = -160; y < 1200; y += 300) streets += `<path d="M-500 ${y} H2200" stroke="#141a26" stroke-width="70"/><path d="M-500 ${y} H2200" stroke="#3a4152" stroke-width="2" stroke-dasharray="20 24"/>`;
  // terrats dels edificis (rectangles vists des de dalt) amb coses damunt
  const roofs = spots(16, 60).map(([x, y], n) => { const w = 90 + rnd() * 80, h = 70 + rnd() * 70, c = neon[n % neon.length];
    const top = n % 3 === 0 ? `<rect x="${f(-w / 2 + 12)}" y="${f(-h / 2 + 12)}" width="34" height="24" rx="3" fill="#3a4150" stroke="#1a1e28" stroke-width="2"/><circle cx="${f(-w / 2 + 29)}" cy="${f(-h / 2 + 24)}" r="8" fill="#22262e"/>`
      : n % 3 === 1 ? `<path d="M${f(w / 2 - 22)} ${f(-h / 2 + 16)} v-26 M${f(w / 2 - 30)} ${f(-h / 2 - 2)} h16" stroke="#8a93a2" stroke-width="3"/><circle class="tdb-led" cx="${f(w / 2 - 22)}" cy="${f(-h / 2 - 10)}" r="4" fill="#ff3a2a" style="animation-delay:calc(${(-rnd() * 2).toFixed(1)}s / var(--tv, 1))"/>`
      : `<rect x="${f(-w / 2 + 14)}" y="${f(h / 2 - 30)}" width="${f(w - 28)}" height="14" rx="4" fill="${c}" class="tdb-neon" style="animation-delay:calc(${(-rnd() * 3).toFixed(1)}s / var(--tv, 1))"/>`;
    return `<g transform="translate(${f(x)} ${f(y)})"><rect x="${f(-w / 2)}" y="${f(-h / 2)}" width="${f(w)}" height="${f(h)}" rx="4" fill="#000" opacity="0.45" transform="translate(10 16)"/>
      <rect x="${f(-w / 2)}" y="${f(-h / 2)}" width="${f(w)}" height="${f(h)}" rx="4" fill="#1e2433" stroke="${c}" stroke-opacity="0.45" stroke-width="2.4"/>
      <rect x="${f(-w / 2 + 6)}" y="${f(-h / 2 + 6)}" width="${f(w - 12)}" height="${f(h - 12)}" rx="2" fill="none" stroke="#2c3446" stroke-width="2"/>${top}</g>`; }).join("");
  // finestres il·luminades dels edificis més baixos (puntets de llum càlida)
  const windows = spots(10, 40).map(([x, y]) => `<g transform="translate(${f(x)} ${f(y)})">${Array.from({ length: 6 }, (_, i) => `<rect x="${-30 + (i % 3) * 22}" y="${-14 + Math.floor(i / 3) * 18}" width="12" height="9" rx="1.5" fill="${rnd() < 0.6 ? "#ffd27a" : "#2a3040"}" opacity="0.8"/>`).join("")}</g>`).join("");
  const [cx, cy] = world.crystal;
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#0b0f18"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.4" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.55"/></radialGradient>
    <radialGradient id="tdb-pearl" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="320"><stop offset="0" stop-color="#4ad8ff" stop-opacity="0.22"/><stop offset="1" stop-color="#4ad8ff" stop-opacity="0"/></radialGradient>
    ${streets}${windows}${roofs}<circle cx="${cx}" cy="${cy}" r="320" fill="url(#tdb-pearl)"/>
    ${lines(104, 'stroke="#000" opacity="0.45" transform="translate(8 18)"')}${lines(94, 'stroke="#4ad8ff" opacity="0.55"')}${lines(86, 'stroke="#20242e"')}
    ${lines(2.5, 'stroke="#e6ebf2" stroke-dasharray="26 30" opacity="0.5"')}
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}
// Forestal: un parc abandonat que la Ferralla s'ha menjat. Asfalt clivellat amb herba que ix per les escletxes, copes
// d'arbres vistes des de dalt, munts de ferralla rovellada (rodes, llaunes, electrodomèstics) i el camí: un passeig vell
// d'asfalt amb males herbes a les vores
function tdbScrapParkBackground(world) {
  const { lines, rnd, spots, f } = tdbSeaKit(world, 501);
  const grass = Array.from({ length: 34 }, () => `<ellipse cx="${f(-300 + rnd() * 2200)}" cy="${f(-150 + rnd() * 1250)}" rx="${f(70 + rnd() * 150)}" ry="${f(40 + rnd() * 80)}" fill="${rnd() < 0.5 ? "#1f3a22" : "#25442a"}" opacity="0.9"/>`).join("");
  const cracks = Array.from({ length: 26 }, () => { let x = -300 + rnd() * 2200, y = -150 + rnd() * 1250, d = `M${f(x)} ${f(y)}`;
    for (let k = 0; k < 4; k++) { x += (rnd() - 0.5) * 120; y += (rnd() - 0.5) * 120; d += ` L${f(x)} ${f(y)}`; }
    return `<path d="${d}" stroke="#14161a" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="#3f7a3a" stroke-width="2" fill="none" stroke-dasharray="3 9" opacity="0.8"/>`; }).join("");
  const trees = spots(9, 70).map(([x, y]) => { const r = 54 + rnd() * 26;
    return `<g transform="translate(${f(x)} ${f(y)})"><circle r="${f(r)}" fill="#000" opacity="0.4" transform="translate(12 18)"/><circle r="${f(r)}" fill="#2c5a2e"/>
      ${[0, 1, 2, 3, 4].map(i => { const a = i * 1.26 + rnd(); return `<circle cx="${f(Math.cos(a) * r * 0.45)}" cy="${f(Math.sin(a) * r * 0.45)}" r="${f(r * 0.5)}" fill="${["#3a7a3a", "#356e34", "#447f3c"][i % 3]}"/>`; }).join("")}
      <circle cx="${f(-r * 0.25)}" cy="${f(-r * 0.3)}" r="${f(r * 0.3)}" fill="#5a9a4a" opacity="0.6"/></g>`; }).join("");
  const scrap = spots(8, 55).map(([x, y], n) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f((rnd() - 0.5) * 50)})"><ellipse rx="54" ry="34" fill="#000" opacity="0.35" transform="translate(8 12)"/>
      <ellipse rx="52" ry="32" fill="#4a3a2c"/>
      ${n % 2 ? `<circle cx="-18" cy="-4" r="20" fill="#1a1a1e" stroke="#33333a" stroke-width="6"/><circle cx="-18" cy="-4" r="7" fill="#6a6a72"/>` : `<rect x="-34" y="-22" width="36" height="30" rx="4" fill="#c8ccd2" stroke="#6a6e76" stroke-width="2"/><circle cx="-16" cy="-7" r="9" fill="#3a3e46"/>`}
      <rect x="6" y="-14" width="30" height="14" rx="3" fill="#a8532a" transform="rotate(20 21 -7)"/><circle cx="24" cy="12" r="8" fill="#b8b03a" stroke="#6a6420" stroke-width="2"/>
      <path d="M-40 18 q20 -10 44 4" stroke="#3f7a3a" stroke-width="5" fill="none" stroke-linecap="round"/></g>`).join("");
  const [cx, cy] = world.crystal;
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#2a2c2e"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="0.9" stop-color="#000" stop-opacity="0.5"/></radialGradient>
    <radialGradient id="tdb-pearl" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="320"><stop offset="0" stop-color="#9fff6a" stop-opacity="0.2"/><stop offset="1" stop-color="#9fff6a" stop-opacity="0"/></radialGradient>
    ${grass}${cracks}${scrap}${trees}<circle cx="${cx}" cy="${cy}" r="320" fill="url(#tdb-pearl)"/>
    ${lines(110, 'stroke="#000" opacity="0.35" transform="translate(8 16)"')}${lines(100, 'stroke="#3f7a3a"')}${lines(88, 'stroke="#3a3c40"')}
    ${lines(70, 'stroke="#44474c" stroke-dasharray="60 12 30 8" opacity="0.8"')}
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}
