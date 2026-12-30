// ===== ACTE 2: EL SISTEMA SOLAR =====
// Pla complet a docs/acte2.md. Els 6 mons del joc d'estudi són l'acte 1 (la Terra); en passar el món 6 de la teua sala,
// per la finestra de l'habitació es viatja pel sistema solar. Cada planeta és una cara de l'Oblit; el primer és l'Abisme.
// Tot es guarda dins de td (td.a2): l'acte 1 no es toca.
// Obert també a la web publicada (l'Abisme ja es pot jugar: mons 1-3 de cada sala). Amb false, només a la versió de proves.
const TD_ACT2_LIVE = true;
const tdA2Room = () => tdLoanRoom(); // la sala de qui juga: Marc, Informàtica; Alba, Forestal
const tdA2Open = () => (TD_ACT2_LIVE || (typeof cloudProd === "function" && !cloudProd())) && tdPlanetDone(tdA2Room()); // els 6 mons de la Terra, amb les 100 onades
// La Metròpoli: tancada a la web publicada fins que tinga mons i criatures (així ningú tria Matrícula per a un planeta
// buit). S'hi passa igual que de la Terra a l'Abisme: amb els 6 mons de l'Abisme de la teua sala superats
const TD_METRO_LIVE = true; // (20/12) oberta: ja té els mons, les criatures, les Matrícules i la dificultat ajustada
const tdA2Test = () => typeof cloudProd === "function" && !cloudProd();
// (23/12) La Glacera, el planeta 4. S'hi va quan TOTS DOS heu passat el món 6 de la Metròpoli (Marc ho va confirmar el 26/12: hi entreu alhora)
const TD_GLAC_LIVE = true; // (26/12) oberta
const tdGlacOn = () => TD_GLAC_LIVE || tdA2Test();
const tdA2Unlocked = pl => pl === "terra" || (pl === "abisme" ? tdA2Open()
  : pl === "metropoli" ? (TD_METRO_LIVE || tdA2Test()) && tdA2Open() && tdPlanetDone(TD_A2_PLANETS.abisme.rooms[tdA2Room()])
    && (typeof tdAbyssHeart !== "function" || tdAbyssHeart())
  : pl === "glacera" ? tdGlacOn() && tdA2Open() && typeof tdMetroHeart === "function" && tdMetroHeart()
  : pl === "forja" ? tdForjaOn() && tdA2Open() && tdGlacHeart() : false); // (la Forja, quan tots dos teniu el Cor de la Glacera; mentre es fa, només en proves) (10/12) la Metròpoli, quan TOTS DOS heu passat el món 6 de l'Abisme
// ja hi has arribat (a l'Abisme, td.a2.arrived; als següents, td.a2.reached[planeta])
const tdA2Arrived = (pl, room = tdA2Room()) => pl === "terra" || (pl === "abisme" ? !!td.a2?.arrived?.[room] : !!td.a2?.reached?.[pl]?.[room]);

// td.a2 = { taken: { planeta: { sala: Matrícula } }, arrived: { sala: true } }. El que t'endus d'un planeta es tria en
// eixir-ne i s'exposa a la seua vitrina de la nau; el de la Terra és la Matrícula ferida que t'acompanya a l'Abisme
function tdCleanA2(a) {
  const out = { taken: {}, arrived: {}, imbued: {}, reached: {}, last: TD_A2_PLANETS[a?.last] ? a.last : "terra" };
  if (!a || typeof a !== "object") return out;
  for (const m of Object.keys(TD_MODE_BASE)) if (a.imbued?.[m] === true) out.imbued[m] = true; // (la Gemma de l'Abisme ja usada, per sala)
  const taken = a.taken && typeof a.taken === "object" ? a.taken : { terra: a.carry || {} }; // (la primera versió guardava carry)
  for (const [pl, byMode] of Object.entries(taken)) {
    if (!TD_PLANETS.some(p => p.id === pl) || !byMode || typeof byMode !== "object") continue;
    for (const mode of Object.keys(TD_POINTS)) { const id = byMode[mode]; if (TD_DEFENDERS[id]?.rar === "mh" && tdBase(tdModeOf(id)) === mode) (out.taken[pl] ||= {})[mode] = id; }
  }
  for (const mode of Object.keys(TD_POINTS)) if (a.arrived?.[mode] === true && out.taken.terra?.[mode]) out.arrived[mode] = true;
  // als planetes de després de l'Abisme s'hi arriba amb la Matrícula del planeta d'abans
  for (const [pl, P] of Object.entries(TD_A2_PLANETS)) if (pl !== "abisme") for (const mode of Object.keys(TD_POINTS))
    if (a.reached?.[pl]?.[mode] === true && out.taken[P.prev]?.[mode]) (out.reached[pl] ||= {})[mode] = true;
  if (!Object.keys(out.reached).length) delete out.reached;
  return out;
}
// la Matrícula que t'acompanya a un planeta (per defecte, al de la sala on estàs; des de la Terra, a l'Abisme): la que
// et vas endur del planeta d'abans
const tdA2Carry = (mode = tdA2Room(), pl = (typeof tdRoom !== "undefined" && TD_MODE_PLANET[tdRoom]) || "abisme") =>
  td.a2?.taken?.[TD_A2_PLANETS[pl]?.prev]?.[mode] || null;
// és una Matrícula del planeta d'abans d'on és esta sala (de la Terra, a l'Abisme; de l'Abisme, a la Metròpoli) i de la teua carrera
const tdA2FromPrev = (id, mode) => tdPlanetOf(tdModeOf(id)) === TD_A2_PLANETS[TD_MODE_PLANET[mode]]?.prev && tdBase(tdModeOf(id)) === tdBase(mode);
// La fase de la Matrícula a una sala de l'Abisme (0–4, TD_MH_PHASES), pels mons superats. En proves es tria (tdA2TestLvl)
let tdA2TestLvl = null;
// La fase 4 (abissal) no arriba sola: en superar el món 5 et donen la Gemma de l'Abisme, i s'ha d'imbuir l'arma amb ella
function tdA2Phase(mode) {
  if (tdA2TestLvl != null && !cloudProd()) return tdA2TestLvl;
  const n = [1, 2, 3, 4, 5, 6].filter(w => tdClearedIn(mode, w)).length;
  return td.a2?.imbued?.[mode] && tdA2GemPlanet(mode) ? 4 : TD_MH_PHASES.reduce((p, ph, i) => i < 4 && n >= ph.worlds ? i : p, 0); // (la 4, la forma abissal, només a l'Abisme)
}
// (15/12) la gemma: la de l'Abisme i, a la Metròpoli, la Gemma de neó (en passar el món 5 de cada planeta)
const tdA2GemPlanet = mode => ["abisme", "metropoli", "glacera", "forja"].includes(TD_MODE_PLANET[mode]);
const TD_A2_GEM = { abisme: { name: "Gemma de l'Abisme", fill: "#2a1060", line: "#a98bff", in: "#5ff0ff", text: "La Gemma de l'Abisme s'ha fos amb l'arma: ja no és de la Terra, és de les fosses.", from: "Ve de la Terra", out: "Del fons de l'Abisme", hint: "La gemma es fon amb l'arma que t'has endut de la Terra. El que en surt només ho sap l'Abisme." },
  metropoli: { name: "Gemma de neó", fill: "#2a0a2a", line: "#ff4ad8", in: "#4af0ff", text: "La Gemma de neó s'ha fos amb l'arma: ja no és de l'Abisme, és de la ciutat.", from: "Ve de l'Abisme", out: "Dels carrers de la Metròpoli", hint: "La gemma es fon amb l'arma que t'has endut de l'Abisme. El que en surt només ho sap la ciutat." },
  glacera: { name: "Gemma d'aurora", fill: "#0c3a40", line: "#3dffa8", in: "#8affd4", text: "La Gemma d'aurora s'ha fos amb l'arma: ja no és de la ciutat, és del nord.", from: "Ve de la Metròpoli", out: "Del cel de la Glacera", hint: "La gemma es fon amb l'arma que t'has endut de la Metròpoli. El que en surt només ho sap l'aurora." } };
const tdA2GemOf = mode => TD_A2_GEM[TD_MODE_PLANET[mode]] || TD_A2_GEM.abisme;
const tdA2Gem = mode => tdA2GemPlanet(mode) && tdClearedIn(mode, 5) && !td.a2?.imbued?.[mode] && !!tdA2Carry(tdBase(mode)); // la tens i encara no l'has usada
// Imbuir: la gemma entra a l'arma i es fa la forma abissal (amb una animació que la revela)
function tdA2Imbue(mode) {
  if (!tdA2Gem(mode) && !(tdA2TestLvl != null && !cloudProd())) return;
  const id = tdA2Carry(tdBase(mode));
  (td.a2.imbued ||= {})[mode] = true; if (!cloudProd()) tdA2TestLvl = null;
  tdSave(); tdMhApply();
  tdImbueShow(id, mode, () => { tdRenderLobby?.(); tdSpot("grimori"); tdBook = { tab: TD_DEFENDERS[id].subj, page: tdBookList("grimori", TD_DEFENDERS[id].subj).indexOf(id) + 1 }; tdRenderPanel(); });
}
// l'animació (també al cine de la nau). name: el de la forma, si no és la que hi ha posada ara
function tdImbueShow(id, mode, done, name = TD_DEFENDERS[id].name) {
  const ov = document.createElement("div");
  const G = tdA2GemOf(mode);
  ov.className = `td-imbue${TD_MODE_PLANET[mode] === "metropoli" ? " neo" : ""}`; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", `La ${G.name}`);
  ov.innerHTML = `<div class="tdim-stage"><div class="tdim-old">${tdFormSvg(id, 3)}</div><svg class="tdim-fx ifx-${id}${TD_IMBUE_FX[id] ? "" : " ifx-neo"}" viewBox="-6 -10 132 132" aria-hidden="true">${TD_IMBUE_FX[id] || TD_IMBUE_NEO}</svg><div class="tdim-new">${tdFormSvg(id, 4)}</div>
    <svg class="tdim-gem" viewBox="-20 -26 40 52" aria-hidden="true"><path d="M0 -24 L16 -6 L0 24 L-16 -6 Z" fill="${G.fill}" stroke="${G.line}" stroke-width="2.4"/><path d="M-16 -6 H16 M0 -24 L-6 -6 L0 24 L6 -6 Z" fill="none" stroke="${G.in}" stroke-width="1.4"/><circle cx="-5" cy="-12" r="2.4" fill="#fff"/></svg>
    <div class="tdim-flash"></div></div>
    <h3 class="tdim-name">${name}</h3><p class="tdim-text">${G.text}</p>
    <button class="tdim-ok">Continuar</button>`;
  document.body.append(ov);
  const close = () => { ov.remove(); done?.(); };
  ov.querySelector(".tdim-ok").addEventListener("click", close);
  if (tdImbueMunta(ov, id)) return; // (24/12: cada forma evoluciona a la seua manera: cerimonia-mh.js i cerimonia-totes.js)
  setTimeout(() => ov.querySelector(".tdim-ok")?.focus(), 2600);
}
// l'últim planeta on has estat (on porten l'ordinador i la motxilla de la nau)
const tdA2Last = () => td.a2?.last && td.a2.last !== "terra" && tdA2Arrived(td.a2.last) ? td.a2.last : "terra";
const tdA2RoomOf = (pl, room = tdA2Room()) => TD_A2_PLANETS[pl]?.rooms[room] || room; // la sala d'un planeta (a la Terra, la base)
const tdA2Abyss = () => tdA2Room() === "forestal" ? "abf" : "abi"; // la sala de l'Abisme de qui juga
const tdA2Home = () => tdA2Open() && !!td.a2.arrived[tdA2Room()]; // ja vivim a la nau

// Tornar «a casa» des d'una sala d'estudi o del mapa: a la nau si s'hi viu (o si s'hi ha entrat), si no a l'habitació
let tdFromShip = false, tdOnEarth = false; // (tdOnEarth: has tornat a la Terra des de la nau; d'ací, a l'habitació)
function tdGoHome() {
  if (tdFromShip || (tdA2Home() && !tdOnEarth)) tdOpenShip(typeof tdShipRoom !== "undefined" ? tdShipRoom : "control");
  else openRoom();
}

// Eixir d'una sala d'estudi: de les de l'Abisme (l'Estació o la Cúpula), al vestíbul del planeta (les dues portes i
// l'ascensor a la nau); de les de la Terra, com sempre (a la nau o a l'habitació)
function tdLeaveRoom(room) {
  if (typeof cloudVisita === "function" && cloudVisita(tdBase(room))) { tdGoHome(); return; } // (s'acaba la visita: a casa teua, no a la nau de l'altra persona)
  if (TD_MODE_PLANET[room] && tdA2Open()) { tdFromShip = true; tdOpenShip(TD_MODE_PLANET[room]); }
  else tdGoHome();
}

// Tornar a la Terra des de la nau o del mapa: a l'habitació (el PC i la motxilla porten a les sales de la Terra)
function tdGoEarth() {
  $("space").hidden = true; document.body.classList.remove("space-open"); cancelAnimationFrame(tdSpaceRaf);
  if (typeof tdCloseShip === "function") tdCloseShip(false);
  if (td.a2) { td.a2.last = "terra"; tdSave(); }
  tdFromShip = false; openRoom();
}

// Planetes, de dins cap a fora. lore: el que diu el diari de bord de la nau
const TD_PLANETS = [
  { id: "terra", name: "La Terra", orbit: 575, ex: 0.04, per: 270, inc: 10, node: 240, pes: 1, dens: 1, dia: 60, fase: 0.6, open: true,
    lore: "On va començar tot. Les distraccions dels sis mons eren l'avantguarda de l'Oblit, la força que es menja el que se sap. Ací ja l'hem fet recular.",
    look: "terra" },
  { id: "abisme", name: "L'Abisme", orbit: 1040, ex: 0.05, per: 290, inc: 80, node: 243, pes: 14, dens: 0.75, dia: 84, fase: 2.4, open: true,
    lore: "Un planeta d'oceà, fosc i fondo. L'Oblit hi té dues cares: el Silenci, que es menja el senyal dels cables submarins, i la Marea Negra, petroli i plàstic que ofeguen el bosc de kelp.",
    look: "abisme" },
  // (a la web publicada, mentre la Metròpoli no estiga oberta, és una silueta, tdMapaPlanetes)
  { id: "metropoli", name: "La Metròpoli", orbit: 1400, ex: 0.03, per: 310, inc: 45, node: 275, pes: 1.7, dens: 3.4, dia: 45, fase: 4.1, look: "metropoli",
    lore: "Una ciutat-màquina que ho cobrix tot. L'Oblit hi té dues cares: l'Obsolescència, màquines fetes per a trencar-se que ho obliden tot en reiniciar, i la Ferralla, el que llancen, que s'amuntega i ofega els parcs.", },
  { id: "glacera", name: "La Glacera", orbit: 2270, ex: 0.03, per: 320, inc: 20, node: 45, pes: 0.6, dens: 1.1, dia: 105, fase: 5.6, look: "glacera",
    lore: "Un planeta de gel i aurora. L'Oblit hi té dues cares contràries: el Zero Absolut, que ho congela tot perquè res no canvie, i el Desgel, que ho fon tot perquè res no quede.", },
  ...TD_PLANETS_NOUS, // (els que han de vindre: planetes-nous.js)
  { id: "invasio", name: "La Invasió creuada", orbit: 1980, inc: 5, node: 200, look: "unknown", hidden: true, // (encara per decidir on passa)
    lore: "L'origen de l'Oblit. Hi enfronta la natura i la màquina perquè les dues oblidin per què existixen. Només s'hi arriba havent salvat tots els altres planetes." },
];
// Les òrbites (Marc, 28/12: cada una en el seu pla, amb un angle ben diferent, i com les de veritat). Són les lleis de Kepler: el·lipses amb el sol en un focus
// (ex: com d'allargada; per: cap on té el punt més pròxim, en graus), que es recorren més de pressa com més prop del sol, i amb el període de la llei de Newton: com més
// lluny, més lent; i com més pesa el planeta, un poc més de pressa (tdOrbitW). Cada una té el seu pla, que passa pel sol: inc és
// quants graus s'inclina i node cap a on. Tot es calcula en 3D i es mira des d'un poc amunt (TD_VISTA). r: la mida.
// Els de davant es veuen més grans que els de darrere: tdOrbitAt torna també la fondària. fase: on és en obrir el mapa
// La gravetat (Marc, 28/12): cada planeta té el seu pes, en Terres, i T² = 4π²a³ / G(M + m): manen la distància i la massa. El sol pesa ací 40 Terres i no 333.000, perquè es note el
// que pesa cada un. El temps: un dia és un minut. La Terra tarda 60 s a girar sobre si mateixa i 365 minuts a fer la volta al sol; la Lluna, un minut a fer-li la volta.
const TD_SOL_PES = 40, TD_ANY = 365 * 60, TD_MAPA_ZERO = Date.UTC(2026, 11, 28) / 1000;
const tdOrbitW = p => 2 * Math.PI / TD_ANY * Math.sqrt((575 / p.orbit) ** 3 * (TD_SOL_PES + (p.pes || 0)) / (TD_SOL_PES + 1)); // radians per segon
const tdMapaHora = () => Date.now() / 1000 - TD_MAPA_ZERO; // (el rellotge de veres: els planetes seguixen girant encara que tanques el mapa, i els dos els veieu al mateix lloc)
const tdPlanetR = p => p.r || 30 * Math.cbrt((p.pes || 1) / (p.dens || 1)); // la mida: el pes i com de dens és
const tdDiaDe = look => TD_PLANETS.find(p => p.look === look)?.dia || 60;
const TD_MAPA = { x: -1635, y: -848, w: 4870, h: 2596, get k() { return innerWidth < 700 ? 2.1 : 1.4; } }; // el que es veu, amb el sol (800, 450) al mig; k: com de grans es dibuixen els planetes (exagerat: a escala de veritat no es vorien, i al mòbil un poc més)
const tdSpaceK = z => TD_MAPA.k * (1.08 + 0.42 * z);
const TD_VISTA = 28 * Math.PI / 180;
// on és un planeta (E: angle dins de la seua el·lipse), en 3D: cap a la dreta, cap amunt i cap a qui mira
const tdOrbit3 = (p, E) => { const G = Math.PI / 180, e = p.ex || 0, w = (p.per || 0) * G, i = (p.inc || 0) * G, o = (p.node || 0) * G, x = p.orbit * (Math.cos(E) - e), y = p.orbit * Math.sqrt(1 - e * e) * Math.sin(E), u = x * Math.cos(w) - y * Math.sin(w), v = x * Math.sin(w) + y * Math.cos(w);
  return [u * Math.cos(o) - v * Math.sin(o) * Math.cos(i), v * Math.sin(i), u * Math.sin(o) + v * Math.cos(o) * Math.cos(i)]; };
// i al mapa: [x, y, fondària] (de -1, darrere de tot, a 1, davant)
const tdOrbitPla = (p, E) => tdPla(tdOrbit3(p, E));
const tdPla = ([x, y, z]) => { const c = Math.cos(TD_VISTA), s = Math.sin(TD_VISTA); return [800 + x, 450 - y * c + z * s, (z * c + y * s) / 2300]; };
const tdOrbitE = (p, s) => { const e = p.ex || 0, M = ((p.fase || 0) + s * tdOrbitW(p)) % (2 * Math.PI); let E = e > 0.5 ? Math.PI : M; for (let i = 0; i < (e > 0.5 ? 12 : 4); i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; };
const tdOrbitAt = (p, s) => tdOrbitPla(p, tdOrbitE(p, s));
// la línia de l'òrbita, en dos trossos: el de davant es veu més que el de darrere
const tdOrbitD = (p, davant) => { let d = "", dins = false; for (let i = 0; i <= 180; i++) { const [x, y, z] = tdOrbitPla(p, i * Math.PI / 90); if (z >= 0 === davant) { d += `${dins ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; dins = true; } else { if (dins) d += `L${x.toFixed(1)} ${y.toFixed(1)}`; dins = false; } } return d; };
// si dos planetes es creuen a la vista, el de davant tapa l'altre. (Moure un dibuix torna a començar els seus girs: se'ls dona sempre la mateixa hora d'inici)
const tdSpaceHora = g => g.getAnimations?.({ subtree: true }).forEach(a => { a.startTime = 0; });
function tdSpaceTapa(L) { // L: [{ g, x, y, z }]
  for (const a of L) for (const b of L) if (a.z > b.z && Math.hypot(a.x - b.x, a.y - b.y) < 380 && a.g.compareDocumentPosition(b.g) & Node.DOCUMENT_POSITION_FOLLOWING) {
    const focus = document.activeElement === a.g; b.g.after(a.g); tdSpaceHora(a.g); if (focus) a.g.focus({ preventScroll: true });
  }
}
// la Lluna: una volta cada minut, i sempre amb la mateixa cara (Marc, 28/12)
const TD_LLUNA = { orbit: 62, volta: 60, r: 8 };
const tdLlunaSvg = () => { const { r } = TD_LLUNA; return `<circle r="${r}" fill="#c9ccd4"/><circle cx="-2.6" cy="-2" r="2.4" fill="#a4a8b4"/><circle cx="2.8" cy="1.4" r="1.7" fill="#a4a8b4"/><circle cx="-1" cy="3.8" r="1.3" fill="#a4a8b4"/><circle cx="2.4" cy="-4" r="1" fill="#a4a8b4"/>${tdLlumCapa("lluna", r)}`; };
const tdLlunaOrbita = davant => `<path d="M${-TD_LLUNA.orbit} 0A${TD_LLUNA.orbit} ${TD_LLUNA.orbit * 0.48} 0 0 ${davant ? 0 : 1} ${TD_LLUNA.orbit} 0" fill="none" stroke="#c9ccd4" stroke-width="1.2" opacity="${davant ? 0.18 : 0.09}"/><g class="tdsp-lluna ${davant ? "d" : "t"}">${tdLlunaSvg()}</g>`;
function tdLlunaMou(s) {
  const a = (s % TD_LLUNA.volta) / TD_LLUNA.volta * 2 * Math.PI, x = Math.cos(a) * TD_LLUNA.orbit, y = Math.sin(a) * TD_LLUNA.orbit * 0.48, k = 1 + 0.18 * Math.sin(a);
  for (const g of document.querySelectorAll("#tdsp-terra .tdsp-lluna, .sh-planetes .tdsp-lluna")) { const v = g.classList.contains("d") === (y >= 0); g.style.display = v ? "" : "none"; if (v) g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(3)})`); }
}
// Els planetes giren sobre si mateixos: la superfície és una cinta que passa per darrere del cercle (.tdsp-gir). dins(x) és mitja volta de dibuix, i l'altra
// mitja és la mateixa del revés, que així encaixa sempre (o altra: el dibuix de l'altra cara). ample: el que fa mitja volta; t: segons per volta (com més gran, més lent)
let tdGirId = 0;
function tdPlanetGira(r, t, cara, altra = null, junta = "") { // (junta: el que tapa la juntura, perquè no es note que una mitja és l'altra del revés)
  const id = `tdsp-g${++tdGirId}`, m = 2 * r, tros = (x, s, g = "") => `<g transform="translate(${x} 0)${g}"><svg x="${-r * 1.012}" y="${-r}" width="${m * 1.012}" height="${m}" viewBox="${-r * 1.012} ${-r} ${m * 1.012} ${m}">${s}</svg></g>`;
  return `<clipPath id="${id}"><circle r="${r}"/></clipPath><g clip-path="url(#${id})"><g class="tdsp-gir" style="--w:${-2 * m}px;--t:${t}s">${tros(0, cara)}${altra ? tros(m, altra) : tros(m, cara, " scale(-1 1)")}${tros(2 * m, cara)}${junta ? [-2 * m, 0, 2 * m].map(x => `<g transform="translate(${x} 0)">${junta}</g>`).join("") : ""}</g></g>`;
}
// l'ombra fixa de la vora i la llum de dalt: fan que la bola parega redona mentre la superfície passa
// Dibuix de cada planeta (radi r, centrat a 0,0). o: { etapa, llum } (planetes-dibuix.js)
function tdPlanetSvg(look, r, o) {
  if (TD_PLANETS_DIBUIX.te(look)) return TD_PLANETS_DIBUIX.svg(look, r, o);
  return `<circle r="${r}" fill="#2b313b" stroke="#6b7480" stroke-width="2" stroke-dasharray="5 5"/><text y="${r * 0.3}" text-anchor="middle" font-size="${r * 0.9}" fill="#aab3c0" font-weight="800">?</text>`;
}

let tdSpaceSel = "abisme", tdSpacePick = null, tdSpaceRaf = 0;
// els planetes descoberts, i tots els del mapa: els que encara no ho estan, només amb el que cal per a posar-hi la silueta (desc: false)
const tdPlanetDescobert = p => p.id === "forja" && tdA2Unlocked("forja") ? true : p.esbos ? tdNousVistos() : tdA2Unlocked(p.id) && !(p.id === "metropoli" && !(TD_METRO_LIVE || tdA2Test())) && !(p.id === "glacera" && !tdGlacOn());
const tdPlanetsShown = () => TD_PLANETS.filter(p => !p.hidden && tdPlanetDescobert(p));
const tdMapaPlanetes = () => TD_PLANETS.filter(p => !p.hidden).map(p => tdPlanetDescobert(p) ? { ...p, desc: true } : { ...p, desc: false, name: "???", lore: "", icon: "" });
const tdSiluetaSvg = (look, r) => `<path d="${tdSilueta(look)}" transform="scale(${r.toFixed(2)})" fill="#010207" stroke="#8794b4" stroke-width=".055" stroke-linejoin="round"/>`;
// un planeta tal com es veu des de fora, amb la llum del sol i, si és la Glacera, l'Estació que li feu (al mapa i per la finestra de la nau)
const tdPlanetVist = p => { const r = tdPlanetR(p); return p.id === "glacera" && tdEstacioAlMapa() ? `<g transform="scale(0.74)">${tdEstacioMapa(tdPlanetSvg(p.look, 32, { llum: true }), tdLlumCapa("glacera", tdPecesFetes() ? 36.6 : 32))}</g>` : tdPlanetSvg(p.look, r, { llum: true }) + tdLlumCapa(p.look, r); };
// posa cada cosa al seu lloc. Els planetes van tan a poc a poc que no cal en cada quadre (tot: ara mateix, tot)
let tdMapaQuadre = 0;
function tdMapaMou(t, tot = false) {
  const q = tdMapaQuadre++;
  if (tot || !(q % 10)) {
    const L = []; for (const p of tdMapaPlanetes()) { const [x, y, z] = tdOrbitAt(p, t), g = document.getElementById(`tdsp-${p.id}`); if (g) { g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${tdSpaceK(z).toFixed(3)})`); L.push({ g, x, y, z }); } }
    tdSpaceTapa(L); L.forEach(p => { tdLlumPosa(p.g, p.x, p.y, p.z); tdLlum3(p.g, p.x, p.y, p.z); });
  }
  if (tot || q % 60 === 5) tdCinturoMou(t);
  tdLlunaMou(t); tdAsteroideMou(t); tdMou3(t, tot); if (tot || q % 2) TD_PLANETS_DIBUIX.mou(t);
}
function tdOpenSpace() {
  if (!tdA2Open()) return;
  tdSpaceSel = tdA2Unlocked("forja") && tdA2Arrived("forja") ? "forja" : tdA2Unlocked("glacera") && tdA2Arrived("glacera") ? "glacera" : tdA2Arrived("metropoli") ? "metropoli" : tdA2Carry() ? "abisme" : "terra"; tdSpacePick = null; tdAst = null;
  if (typeof closeRoom === "function") closeRoom();
  $("space").hidden = false;
  document.body.classList.add("space-open");
  setPlace("espai");
  tdRenderSpace();
  const spin = () => { if ($("space").hidden) return; tdMapaMou(tdMapaHora()); tdSpaceRaf = requestAnimationFrame(spin); };
  cancelAnimationFrame(tdSpaceRaf);
  tdSpaceRaf = requestAnimationFrame(spin);
  tdAltreMira("space", tdRenderSpace);
}
function tdCloseSpace() {
  $("space").hidden = true;
  document.body.classList.remove("space-open");
  cancelAnimationFrame(tdSpaceRaf);
  tdGoHome();
}

function tdRenderSpace() {
  const atzar = n => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); }; // (sempre el mateix cel)
  const stars = Array.from({ length: 520 }, (_, i) => { const x = Math.round(atzar(i + 1) * 5600 - 2000), y = Math.round(atzar(i + 777) * 6400 - 2750), r = 1.4 + (i % 5) * 0.8;
    return `<circle class="tdsp-star${i % 4 ? "" : " tw"}" cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${0.25 + (i % 7) * 0.08}"/>`; }).join("");
  const T = tdMapaPlanetes(), orbits = T.map(p => [false, true].map(d => `<path d="${tdOrbitD(p, d)}" fill="none" stroke="${p.id === tdSpaceSel ? "#f2c200" : "#8f9aac"}" stroke-width="${p.id === tdSpaceSel ? 6.5 : 4.5}" opacity="${(d ? 0.18 : 0.08) * (p.id === tdSpaceSel ? 2 : p.desc ? 1 : 0.6)}"/>`).join("")).join("");
  const planets = T.map(p => { const r = tdPlanetR(p), est = p.id === "glacera" && tdEstacioAlMapa(), cap = `<g id="tdsp-${p.id}" class="tdsp-planet${p.id === tdSpaceSel ? " sel" : ""}" data-planet="${p.id}" tabindex="0" role="button" aria-label="${p.desc ? p.name : "Un planeta sense descobrir"}">`, toc = `<circle r="${est ? 125 : Math.max(90, r * 1.25)}" fill="transparent"/></g>`;
    return p.desc ? `${cap}${p.id === "terra" ? tdLlunaOrbita(false) : ""}${tdPlanetVist(p)}${p.id === "terra" ? tdLlunaOrbita(true) : ""}${typeof tdPlanetaGent === "function" ? tdPlanetaGent(p.id) : ""}${toc}` : cap + tdSiluetaSvg(p.look, r) + toc; }).join("");
  $("space").innerHTML = `<div class="hub-top tdsp-top"><h2>🪐 El sistema solar</h2>${tdA2Test() ? `<button class="small secondary" data-space="destapa">🧪 ${tdNousDestapats ? "Tapar" : "Destapar"} els nous</button>` : ""}<button class="small secondary" data-space="close">↩ Tornar ${tdA2Home() && !tdOnEarth ? "a la nau" : "a l'habitació"}</button></div>
    <div class="tdsp-body"><svg class="tdsp-map" viewBox="${TD_MAPA.x} ${TD_MAPA.y} ${TD_MAPA.w} ${TD_MAPA.h}" preserveAspectRatio="xMidYMid meet" aria-label="Mapa del sistema solar">
      <defs>${tdLlumSol}${tdLlumNau}</defs>
      ${stars}${orbits}${tdMapaNous() ? tdCinturoSvg(false) : ""}<g id="tdsp-ast-t">${tdAsteroideSvg()}</g><circle class="tdsp-sun" cx="800" cy="450" r="720" fill="url(#tdsp-sun)" pointer-events="none"/>${tdMapaNous() ? tdCinturoSvg(true) : ""}${planets}${tdShipIcon()}<g id="tdsp-ast-d"></g></svg>
    <aside class="tdsp-card">${tdSpaceCard()}</aside></div>`;
  document.querySelectorAll("#space .tdsp-planet, #space .tdsp-retrat").forEach(tdSpaceHora);
  tdLlumMunta(document.querySelector("#space .tdsp-map")); tdMapaMou(tdMapaHora(), true);
}

// Eixir d'un planeta cap al següent: es tria quina Matrícula d'Honor d'este planeta (de la teua carrera) t'endus. Hi
// arribarà ferida, com la de la Terra a l'Abisme, i s'anirà adaptant mon a mon
function tdA2PickHtml(from, to) {
  const room = tdA2Room(), mine = tdA2Mine(TD_A2_PLANETS[from].rooms[room]), prep = `Així serà ${tdPlanetA(to)}, abans de la forma final`, got = tdA2Arrived(to) && td.a2.taken[from]?.[room];
  const there = tdPlanetName(to).replace(/^La /, "la ").replace(/^L'/, "l'");
  const pick = `<h4>Abans d'eixir ${tdPlanetDe(from)}, què t'endus?</h4><p class="muted tdsp-why${tdSpacePick ? " short" : ""}">Només una Matrícula d'Honor aguanta el salt. Arribarà ferida per l'Oblit: més fluixa i sense la seua habilitat especial, i sempre a l'equip. A ${there} anirà recordant qui era. <strong>Quan isques, ja no la podràs canviar.</strong></p>
    ${mine.length ? `<div class="tdsp-mh">${mine.map(id => `<button class="tdsp-mh-pick${tdSpacePick === id ? " sel" : ""}" data-space="pick" data-id="${id}" aria-pressed="${tdSpacePick === id}" title="${prep}">${tdFormSvg(id, 3)}<span>${TD_DEFENDERS[id].name}</span></button>`).join("")}</div>
      ${tdSpacePick ? `<div class="tdsp-demo"><iframe src="tddemo.html?d=${tdSpacePick}&w=3" title="Demostració: ${TD_DEFENDERS[tdSpacePick].name} en combat ${tdPlanetA(to)}" tabindex="-1"></iframe><small>${prep}</small></div>` : `<p class="muted tdsp-demo-hint">Tria'n una per a veure-la en acció.</p>`}
      <button data-space="go2" data-from="${from}" data-to="${to}" ${tdSpacePick ? "" : "disabled"}>🚀 Eixir ${tdPlanetDe(from)}${tdSpacePick ? ` amb ${TD_DEFENDERS[tdSpacePick].name}` : ""}</button>`
      : `<p class="muted">Encara no tens cap Matrícula d'Honor ${tdPlanetDe(from)} d'aquesta sala.</p>`}`;
  // ja hi has anat: només el botó d'entrar. Una vegada triada, no es pot canviar (ho va demanar Marc, 23/12)
  return got ? `<p>🚀 A ${there} t'has endut <strong>${TD_DEFENDERS[got].name}</strong>.</p><button data-planet="${to}">Anar a ${there}</button>` : pick;
}
// les que es poden triar: les teues de la sala. En proves, totes (amb els mons desbloquejats i cap Matrícula, no es podia eixir)
const tdA2Mine = mode => Object.keys(TD_DEFENDERS).filter(id => TD_DEFENDERS[id].rar === "mh" && (td.owned[id] || tdA2Test()) && tdModeOf(id) === mode);

// La fitxa del planeta triat (i, a l'Abisme, la tria de la Matrícula que t'emportes)
// La fitxa d'un planeta (Marc, 28/12): el que és, baixar-hi i, si té alguna cosa més, anar-hi. (Triar qui t'endus al següent, només mentre no ho has triat)
// el que té un planeta a més d'ell mateix: { quan, nom, va }. Una cosa nova que orbite un planeta s'afig ací
const TD_SPACE_EXTRA = {
  glacera: [{ quan: () => tdEstacioAlMapa(), nom: () => `🛰️ Anar a l'Estació · ${tdPecesFetes()} de 7`, va: () => { const i = TD_ESTACIO.findIndex((_, k) => tdSalaOberta(k)); tdOpenShip(i < 0 ? "control" : `sala${i + 1}`); if (i < 0) tdPlanolOpen(); } }],
};
const tdSpaceExtra = pl => (TD_SPACE_EXTRA[pl] || []).map((X, i) => X.quan() ? `<button data-space="extra" data-to="${pl}" data-n="${i}">${X.nom()}</button>` : "").join("");
function tdSpaceCard() {
  const T = tdMapaPlanetes(), p = T.find(x => x.id === tdSpaceSel) || T[0], room = tdA2Room(), carry = tdA2Carry(room, "abisme");
  let act = "";
  if (p.id === "terra") {
    if (!carry) { // en eixir de la Terra es tria què t'endus
      const mine = tdA2Mine(room);
      act = `<h4>Abans d'eixir, què t'endus?</h4><p class="muted tdsp-why${tdSpacePick ? " short" : ""}">Només una Matrícula d'Honor aguanta el salt. Arribarà ferida per l'Oblit: amb una altra forma, més fluixa i sense la seua habilitat especial, i sempre a l'equip. Planeta a planeta recordarà qui era. Ací la veus com serà quan s'haja adaptat a l'Abisme. <strong>Quan isques, ja no la podràs canviar.</strong></p>
        ${mine.length ? `<div class="tdsp-mh">${mine.map(id => `<button class="tdsp-mh-pick${tdSpacePick === id ? " sel" : ""}" data-space="pick" data-id="${id}" aria-pressed="${tdSpacePick === id}" title="Així serà quan s'haja adaptat a l'Abisme">${tdFormSvg(id, 3)}<span>${TD_DEFENDERS[id].name}</span></button>`).join("")}</div>
          ${tdSpacePick ? `<div class="tdsp-demo"><iframe src="tddemo.html?d=${tdSpacePick}&w=3" title="Demostració: ${TD_DEFENDERS[tdSpacePick].name} en combat a l'Abisme" tabindex="-1"></iframe><small>Així lluitarà quan s'haja adaptat a l'Abisme</small></div>` : `<p class="muted tdsp-demo-hint">Tria'n una per a veure-la en acció.</p>`}
          <button data-space="go" ${tdSpacePick ? "" : "disabled"}>🚀 Eixir de la Terra${tdSpacePick ? ` amb ${TD_DEFENDERS[tdSpacePick].name}` : ""}</button>`
          : `<p class="muted">Encara no tens cap Matrícula d'Honor d'aquesta sala.</p>`}`;
    } else act = `<button data-space="earth">🌍 Baixar a la Terra</button>`;
  } else if (p.id === "abisme") {
    act = carry ? `<button data-space="enter" data-to="abisme">🌊 Baixar a l'Abisme</button>`
      : `<p class="muted">Primer has d'eixir de la Terra.</p><button class="secondary" data-planet="terra">🌍 Anar a la Terra</button>`;
    // en eixir de l'Abisme (amb els 6 mons superats), es tria quina Matrícula de l'Abisme t'endus a la Metròpoli
    if (carry && tdA2Unlocked("metropoli") && !tdA2Carry(room, "metropoli")) act += tdA2PickHtml("abisme", "metropoli");
  } else if (p.id === "metropoli" && p.look === "metropoli") {
    const c2 = tdA2Carry(room, "metropoli");
    act = c2 ? `<button data-space="enter" data-to="metropoli">🏙️ Baixar a la Metròpoli</button>`
      : tdA2Unlocked("metropoli") ? `<p class="muted">Primer has d'eixir de l'Abisme: tria a la seua fitxa quina Matrícula t'endus.</p><button class="secondary" data-planet="abisme">🌊 Anar a l'Abisme</button>`
      : `<p class="muted">🔒 S'hi arriba quan superes els sis mons de l'Abisme de la teua sala.</p>`;
    // en eixir de la Metròpoli, amb el seu Cor: quina Matrícula de la ciutat t'endus a la Glacera
    if (c2 && tdA2Unlocked("glacera") && !tdA2Carry(room, "glacera")) act += tdA2PickHtml("metropoli", "glacera");
  } else if (p.id === "glacera" && p.look === "glacera") {
    const c3 = tdA2Carry(room, "glacera");
    act = c3 ? `<button data-space="enter" data-to="glacera">❄️ Baixar a la Glacera</button>`
      : `<p class="muted">Primer has d'eixir de la Metròpoli: tria a la seua fitxa quina Matrícula t'endus.</p><button class="secondary" data-planet="metropoli">🏙️ Anar a la Metròpoli</button>`;
    // en eixir de la Glacera, amb el seu Cor: quina Matrícula del gel t'endus a la Forja
    if (c3 && tdA2Unlocked("forja") && !tdA2Carry(room, "forja")) act += tdA2PickHtml("glacera", "forja");
  } else if (p.id === "forja" && tdA2Unlocked("forja")) {
    act = tdA2Carry(room, "forja") ? `<button data-space="enter" data-to="forja">🌋 Baixar a la Forja</button>`
      : `<p class="muted">Primer has d'eixir de la Glacera: tria a la seua fitxa quina Matrícula t'endus.</p><button class="secondary" data-planet="glacera">❄️ Anar a la Glacera</button>`;
  } else act = p.esbos ? tdPlanetaEsbos() : `<p class="muted">🔒 Encara no s'hi pot anar.</p>`;
  if (tdA2Test() && typeof tdDev !== "undefined" && TD_A2_PLANETS[p.id] && p.look !== "unknown" && !tdA2Arrived(p.id)) act += `<button class="secondary" data-space="proves" data-to="${p.id}">🧪 Proves: entrar-hi ja</button>`;
  // el menú: dos files de cinc (Marc, 28/12). Primer la nau, i després els planetes; els que no s'han descobert, la silueta i prou
  const casella = q => q.desc ? `<button class="tdsp-chip${q.id === p.id ? " sel" : ""}${tdPlanetaFalta(q.id) ? " falta" : ""}" data-planet="${q.id}" aria-pressed="${q.id === p.id}" title="${q.name}">${{ terra: "🌍", abisme: "🌊", metropoli: "🏙️", glacera: "❄️" }[q.look] || q.icon}</button>` : `<button class="tdsp-chip nodesc${q.id === p.id ? " sel" : ""}" data-planet="${q.id}" aria-pressed="${q.id === p.id}" aria-label="Un planeta sense descobrir"><svg viewBox="-1.3 -1.3 2.6 2.6" aria-hidden="true">${tdSiluetaSvg(q.look, q.look === "diainit" ? 0.78 : 1)}</svg></button>`;
  const chips = `<div class="tdsp-chips"><button class="tdsp-chip" data-ship="1" title="La nau">🚀</button>${T.map(casella).join("")}</div>`;
  if (!p.desc) return `${chips}<svg class="tdsp-retrat" viewBox="-150 -150 300 300" aria-hidden="true">${tdSiluetaSvg(p.look, p.look === "diainit" ? 78 : 98)}</svg><h3>???</h3><p class="muted">Sense descobrir.</p>`;
  const rr = p.id === "diainit" ? 78 : 98;
  return `${chips}<svg class="tdsp-retrat" viewBox="-150 -150 300 300" aria-hidden="true">${tdPlanetSvg(p.look, rr, { llum: p.look in TD_COSSOS3 })}${p.look in TD_COSSOS3 ? tdLlumCapa(p.look, rr) : ""}</svg><h3>${p.name}</h3><p class="tdsp-lore">${p.lore}</p>${tdPlanetaOn(p.id)}${act}${tdSpaceExtra(p.id)}${p.id === "glacera" ? tdFarFitxa() : ""}`;
}

// En arribar a un planeta, el diari de bord de la nau (un missatge del correu, sense regal)
const tdA2Mail = () => [...(typeof td !== "undefined" && tdA2Open() ? [{ id: "a2-cor-terra", date: "", from: "Els savis de la Terra", title: "El Cor de la Terra",
  text: "Has acabat els sis mons i l'Oblit ha recular. Però nosaltres sabem que no s'ha rendit: ha anat a buscar els altres planetes.\nEt confiem el Cor de la Terra, on dorm tot el que vau salvar. Guarda'l a la nau i no el perdes: si l'Oblit el troba, la Terra ho oblidarà tot.\nCada planeta té el seu Cor. Salva'ls.", local: true }] : []),
  ...(typeof td !== "undefined" && tdA2Open() && typeof tdAbyssHeart === "function" && tdAbyssHeart() ? [{ id: "a2-cor-abisme", date: "", from: "Els savis de l'Abisme", title: "El Cor de l'Abisme",
    text: "Heu arribat al fons de tot, tots dos: la Cúpula i l'Estació han fet recular l'Oblit fins al Remolí, i el Silenci i la Marea Negra s'han desfet.\nNosaltres, els que vivim on no arriba la llum, us confiem el Cor de l'Abisme: una perla negra on gira tot el fons del mar. Guardeu-lo a la nau, al costat del de la Terra.\nL'Oblit fuig cap a un altre planeta. Però ara sabeu que, junts, el podeu fer recular.", local: true }]
    : typeof td !== "undefined" && tdA2Open() && typeof tdAbyssMine === "function" && tdAbyssMine() ? [{ id: "a2-abisme-espera", date: "", from: "Els savis de l'Abisme", title: "Falta l'altra sala",
    text: "Has arribat al fons del Remolí i l'Oblit ha recular de la teua sala. Però el Cor de l'Abisme només el donem quan les dues sales, la Cúpula i l'Estació, han arribat al fons.\nQuan l'altra persona també acabe el món 6 de l'Abisme, us el confiarem.", local: true }] : []),
  ...(typeof td !== "undefined" && typeof tdMetroHeart === "function" && tdMetroHeart() ? [{ id: "a2-cor-metropoli", date: "", from: "Diari de bord de la nau", title: "El Cor de la Metròpoli",
    text: "El feien servir de pila. Quan heu apagat la Torre, la ciutat s'ha quedat a les fosques i s'han vist les estrelles.\nJa el tenim a la vitrina.", local: true }] : []),
  ...(typeof td !== "undefined" && tdForjaOn() && tdForjaHeart() ? [{ id: "a2-cor-forja", date: "", from: "Diari de bord de la nau", title: "El que queda del Cor",
    text: "Esta vegada no hem arribat a temps. La Forja ha trencat el seu Cor abans que parar.\nHem guardat els trossos. A la vitrina hi ha la mitat; l'altra mitat, ningú sap on és.\nLa Forja està apagada. Per primera vegada, s'hi sent el vent.", local: true }] : []),
  ...(typeof td !== "undefined" && tdForjaOn() && tdSalaOberta(4) && tdCarmeOn() ? [{ id: "a2-forja-carme", date: "", from: "Carme", title: "He plantat l'enclusa",
    text: "Soc al taller de l'Estació. He trobat un racó entre el banc i les tomaqueres.\nHi cap la farga, hi cap el martell i, si m'encongisc, hi cap jo.\nPassa quan pugues.", local: true }] : []),
  ...(typeof td !== "undefined" && tdForjaOn() && tdForjaDoble() ? [{ id: "a2-forja-doble", date: "", from: "Diari de bord de la nau", title: "Hi caben el doble",
    text: "A la porta del nucli fa tanta calor que tot es dilata. També els límits.\nD'ara en avant pots posar el doble de criatures iguals a tots els mons. I si pagues el ×2, el doble del doble.", local: true }] : []),
  ...(typeof td !== "undefined" && tdForjaOn() && tdA2Arrived("forja") ? [{ id: "a2-forja-diari", date: "", from: "Diari de bord de la nau", title: "Arribada a la Forja",
    text: "Venim del fred, i ací crema tot. El planeta està partit per la mitat: a un costat, una foneria que no sap parar; a l'altre, un jardí que creix damunt de la cendra.\nAlgú va lligar una corda entre els dos. Encara aguanta.", local: true }] : []),
  ...(typeof td !== "undefined" && tdGlacOn() && tdA2Arrived("glacera") ? [{ id: "a2-glacera-diari", date: "", from: "Diari de bord de la nau", title: "Arribada a la Glacera",
    text: "La ciutat s'ha quedat enrere. Ací no hi ha ni un llum: només neu, i l'aurora.\nL'Oblit hi té dues cares que no s'avenen. El Zero Absolut ho congela tot, i ha entrat a l'arxiu on es guarden les dades del món. El Desgel ho fon tot, i la taigà s'enfonsa.\nL'una fa massa fred; l'altra, massa calor. Qui els va separar?", local: true }] : []),
  ...(typeof td !== "undefined" && typeof tdA2Arrived === "function" && tdA2Arrived("metropoli") ? [{ id: "a2-metro-diari", date: "", from: "Diari de bord de la nau", title: "Arribada a la Metròpoli",
    text: "Hem eixit de l'Abisme. Allà baix l'Oblit era silenci i petroli; ací dalt és tot el contrari: una ciutat que no s'apaga mai, plena de màquines.\nPerò les màquines estan fetes per a trencar-se. És l'Obsolescència: quan es reinicien ho obliden tot, i el que llancen, la Ferralla, s'amuntega i ofega els parcs. Ací les dues cares de l'Oblit van juntes: les mateixes distraccions ataquen el gratacel i el parc.\nLa nau ha baixat a la plaça. La porta del gratacel és la teua si fas Informàtica; la reixa del parc, si fas Forestal. La Matrícula que t'has endut de l'Abisme ve ferida: anirà recordant qui era.", local: true }] : []),
  ...(typeof td !== "undefined" && td.a2?.arrived?.[tdA2Room()] ? [{ id: "a2-abisme-diari", date: "", from: "Diari de bord de la nau", title: "Arribada a l'Abisme",
  text: "Hem eixit de la Terra. Les distraccions que vam fer recular als sis mons només eren l'avantguarda de l'Oblit, la força que es menja el que se sap; el Tribunal ens ho va confessar abans de desfer-se.\nLa nau té dos mòduls: el meu i el teu. En cada planeta es transformen en una sala. Ací, a l'Abisme, l'Oblit té dues cares: el Silenci, als cables submarins, i la Marea Negra, al bosc de kelp.\nNomés una Matrícula d'Honor ha aguantat el salt, i ha arribat ferida. Si salvem els mons d'este planeta, recordarà qui era.",
  local: true }] : [])];

function initTdSpace() {
  $("space").addEventListener("click", ev => {
    if (ev.target.closest("[data-ship]")) { tdOpenShip(); return; }
    const b = ev.target.closest("[data-space], [data-planet]");
    if (!b) return;
    if (b.dataset.planet) { tdSpaceSel = b.dataset.planet; tdSpacePick = null; tdRenderSpace(); return; }
    const act = b.dataset.space;
    if (act === "proves" && tdA2Test()) { tdDev.planets(); tdRenderSpace(); $("space").querySelector(`[data-space="enter"][data-to="${b.dataset.to}"]`)?.click(); return; } // (tot el que falta: les Matrícules de cada planeta)
    if ((act === "go" || act === "go2") && tdSpacePick && tdA2Test()) td.owned[tdSpacePick] ||= { copies: 1, level: 1, stars: 1 };
    if (act === "destapa") { tdNousDestapats = !tdNousDestapats; tdRenderSpace(); } else if (act === "close") tdCloseSpace();
    else if (act === "earth") tdGoEarth();
    else if (act === "extra") { cancelAnimationFrame(tdSpaceRaf); tdFromShip = true; TD_SPACE_EXTRA[b.dataset.to][+b.dataset.n].va(); }
    else if (act === "pick") { tdSpacePick = b.dataset.id; $("space").querySelector(".tdsp-card").innerHTML = tdSpaceCard(); }
    else if (act === "go2" && tdSpacePick) { // eixir d'un planeta cap al següent (de l'Abisme a la Metròpoli, d'ací a la Glacera)
      const room = tdA2Room(), { from, to } = b.dataset;
      if (tdA2Arrived(to) && td.a2.taken[from]?.[room]) return; // (ja triada: no es canvia)
      (td.a2.taken[from] ||= {})[room] = tdSpacePick; ((td.a2.reached ||= {})[to] ||= {})[room] = true;
      tdSave();
      toast(`🚀 Eixim ${tdPlanetDe(from)} amb ${TD_DEFENDERS[tdSpacePick].name}. Mira el correu: el diari de bord.`, "good");
      tdSpaceSel = to; tdSpacePick = null; tdRenderSpace();
    }
    else if (act === "go" && tdSpacePick) {
      const room = tdA2Room();
      if (td.a2.arrived[room] && td.a2.taken.terra?.[room]) return;
      (td.a2.taken.terra ||= {})[room] = tdSpacePick; td.a2.arrived[room] = true;
      tdSave();
      toast(`🚀 Eixim de la Terra amb ${TD_DEFENDERS[tdSpacePick].name}. Mira el correu: el diari de bord.`, "good");
      tdSpaceSel = "abisme"; tdRenderSpace();
    } else if (act === "enter") { $("space").hidden = true; document.body.classList.remove("space-open"); cancelAnimationFrame(tdSpaceRaf); tdFromShip = true; tdOpenShip(b.dataset.to || "abisme"); } // al vestíbul: des d'ací es va a cada sala
  });
  $("space").addEventListener("keydown", ev => {
    if ((ev.key === "Enter" || ev.key === " ") && ev.target.closest("[data-ship]")) { ev.preventDefault(); tdOpenShip(); return; }
    if ((ev.key === "Enter" || ev.key === " ") && ev.target.closest("[data-planet]")) { ev.preventDefault(); ev.target.closest("[data-planet]").dispatchEvent(new MouseEvent("click", { bubbles: true })); }
    if (ev.key === "Escape") tdCloseSpace();
  });
  initTdShip();
  if (typeof initTdNotes === "function") initTdNotes();
}
