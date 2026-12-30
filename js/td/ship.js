// ===== LA NAU (acte 2) =====
// La base de Marc i Alba: aparcada al mapa del sistema solar (js/td/act2.js). Per dins, cada sala és una escena en
// perspectiva, com l'habitació, i es passa d'una a l'altra per les portes. Des de control (Guppy, el gat; per la finestra
// s'ix al mapa) hi ha dues portes: la sala d'Informàtica (els ordinadors → Informàtica i el grimori) i l'hivernacle de
// Botànica (la motxilla → Forestal, amb molsa, i el grimori); totes dues porten a la sala de trofeus. L'ordinador i la
// motxilla porten a la sala de l'últim planeta on has estat.

// la nau, menuda, al mapa (es pot tocar)
function tdShipIcon() {
  return `<g class="tdsp-ship" data-ship="1" tabindex="0" role="button" aria-label="Entrar a la nau" transform="translate(-1203 1406) scale(2.15) rotate(-8)">
    <ellipse cx="10" cy="0" rx="120" ry="70" fill="#f2c200" opacity="0.07"/>
    <path d="M-80 0 Q-70 -32 -30 -36 H60 L90 -26 V26 L60 36 H-30 Q-70 32 -80 0 Z" fill="#c8d0dc" stroke="#6b7480" stroke-width="3"/>
    <path d="M-30 -36 V36 M20 -36 V36" stroke="#8a94a4" stroke-width="2"/>
    ${[-50, -5, 40].map(x => `<circle cx="${x}" cy="-8" r="7" fill="#4ad8ff" stroke="#2b313b" stroke-width="2"/>`).join("")}
    <rect x="90" y="-22" width="16" height="14" fill="#6b7480"/><rect x="90" y="8" width="16" height="14" fill="#6b7480"/>
    <path class="tdsp-ship-fire" d="M106 -15 l26 0 -26 6 Z M106 15 l26 0 -26 6 Z" fill="#ff8a1f"/>
    <path d="M-80 0 Q-70 -32 -30 -36 H60 L90 -26 V26 L60 36 H-30 Q-70 32 -80 0 Z" fill="url(#tdsp-llnau)" pointer-events="none"/>
    <circle class="tdsp-ship-led" cx="-60" cy="20" r="3.5" fill="#3cc46a"/>
    <text x="10" y="62" text-anchor="middle" font-size="20" font-weight="800" fill="#f2c200">La nau</text></g>`;
}

// ---- l'interior: cada sala és una escena en perspectiva (tools/nau.js → js/data/ship-art.js); les portes porten d'una a l'altra
let tdShipRoom = "control";
const TD_SHIP_BTN = { "sala:abi": "🟣 Estació del Silenci", "sala:abf": "🟢 Cúpula de kelp", "sala:mti": "🏢 El gratacel", "sala:mtf": "🌳 El parc", "sala:gli": "🧊 L'arxiu", "sala:glf": "🌲 La taigà", "sala:fji": "⚒️ La Fosa", "sala:fjf": "🌺 El Jardí", pc: "💻 Informàtica", bag: "🎒 Forestal", grimori: "📖 Grimori", notes: "📔 Notes", estacio: "🛰️ L'Estació", missatges: "📨 Missatges", "npc:tofol": "💬 Tòfol", "npc:ona": "💬 Ona", "npc:set": "💬 Set", "npc:filo": "💬 Filomena", "npc:baga": "💬 Baga", "npc:carme": "💬 Carme", obj: null, campana: null, cistell: "🧺 El cistell", "record:set": "📋 El registre", "record:filo": "🧶 El racó de Filomena", far: "🏮 El far", hora: "🕰️ L'hora", mirar: "🔭 Telescopi", cat: "🐈 Guppy", exit: "🪐 Mapa", lock: "🔒 Tancada", cine: "🎬 Cartellera", "cine:comics": null, "cine:mitics": null, "cine:fusions": null, "cine:gemmes": null, plant: null, case: null, memo: null };
function tdOpenShip(roomId = "control") {
  $("space").hidden = true; cancelAnimationFrame(tdSpaceRaf); document.body.classList.remove("space-open");
  $("ship").hidden = false; tdOnEarth = false;
  document.body.classList.add("ship-open");
  tdBagaAvis();
  tdShipGo(roomId); tdAltreMira("ship", () => { if ($("ship-info").hidden && !tdlg) tdShipGo(tdShipRoom); });
}
// «abisme» i «metropoli» són els vestíbuls dels planetes (tools/sala-abisme.js, tools/sala-metropoli.js): es pinten
// igual que una sala de la nau
const tdShipArt = id => tdSalaNum(id) >= 0 ? tdSalaEstacio(tdSalaNum(id)) : id === "abisme" ? TD_ABYSS_HALL_ART : id === "metropoli" ? (typeof TD_METRO_HALL_ART !== "undefined" ? TD_METRO_HALL_ART : null)
  : id === "glacera" ? (typeof TD_GLAC_HALL_ART !== "undefined" ? tdPrimArt(TD_GLAC_HALL_ART) : null) // (reviu amb els dies: primavera.js)
  : id === "forja" ? (typeof TD_FORJA_HALL_ART !== "undefined" ? TD_FORJA_HALL_ART : null) // (només en proves: forja.js)
  : SHIP_ART.rooms[id === "estar" ? "servidors" : id]; // (la sala d'estar ara és la de servidors)
function tdShipGo(roomId) {
  if (!tdAct2Ready()) { tdAct2Load().then(() => tdShipGo(roomId), () => toast("⚠️ No s'ha pogut carregar la nau: torna-ho a provar", "bad")); return; } // (lobby.js)
  if (roomId === "estar") roomId = "servidors";
  if (tdSalaNum(roomId) >= 0 && !tdSalaOberta(tdSalaNum(roomId))) roomId = "control";
  if (roomId in TD_A2_PLANETS && !tdShipArt(roomId)) roomId = "control"; // (un planeta que encara no té vestíbul: a la nau)
  const R = tdShipArt(roomId);
  if (!R) return;
  tdShipRoom = roomId;
  setPlace("nau:" + roomId);
  $("ship-title").textContent = TD_A2_PLANETS[roomId] ? `${tdPlanetIcon(roomId)} ${tdPlanetName(roomId)} · Vestíbul` : R.estacio ? `🛰️ L'Estació · ${R.name}` : `🚀 La nau · ${R.name}`;
  const hits = [];
  // sala de trofeus: a cada vitrina, el Cor d'aquell planeta, si ja l'has salvat (entre el pedestal i el vidre)
  const item = k => { const pl = TD_PLANETS[k].id; if (!tdHeartHave(pl)) return ""; const [x, y, w] = R.slots[k];
    return `<g class="sh-exhibit"><svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="-60 -60 120 120">${tdHeartSvg(pl)}</svg></g>`; };
  const shown = l => !l.memo || tdHeartHave(l.memo) || (tdMemoAll && tdGlacOn()); // els records de cada planeta (Informàtica i Botànica), quan en tens el Cor
  // (el quadern de notes, damunt de la consola de la sala de control; js/td/notes.js)
  const L = roomId === "control" ? R.layers.flatMap(l => l.also === "exit" ? [l, TD_NOTES_PROP, ...(tdEstacioOberta() ? [tdMissatgesPantalla()] : [])] : l.spot === "cat" ? [...(tdGuppyTaller() ? [] : [l]), ...(tdEstacioOberta() ? [tdEstacioTaula()] : [])] : [l]) : [...R.layers, ...tdForjaRecords(roomId)]; // (i el pedestal del plànol i la pantalla dels missatges de l'Estació; js/td/estacio.js)
  const layers = tdSalaLlum(roomId, L).map((l, i) => {
    const after = R.slotAfter?.[R.layers.indexOf(l)] != null ? item(R.slotAfter[R.layers.indexOf(l)]) : "";
    if (!shown(l)) return after;
    if (!l.spot) return l.also ? `<g data-spot="${l.also}" data-also>${l.svg}</g>${after}` : l.svg + after; // (also: també és eixe punt)
    const [x, y, w, h] = l.hit;
    hits.push(`<rect class="hub-hit${l.spot === "lock" ? " locked" : ""}" data-shipspot="${l.spot}" data-art="${i}" tabindex="0" role="button" aria-label="${l.title}" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"></rect>`);
    return `<g class="hub-art" id="ship-art-${i}" data-spot="${l.spot}">${l.svg}${after}</g>`;
  }).join("");
  $("ship-scene").innerHTML = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" aria-label="${R.name}"><defs>${SHIP_ART.defs}${R.defs || ""}</defs>${layers}${hits.join("")}${tdEggsSvg(roomId)}</svg>`;
  hubFit($("ship-scene"), "nau-" + roomId); tdNotesBadge(); tdFinestra();
  $("ship-info").hidden = true;
  tdComicCheck(); // (un Cor nou: el còmic)
  $("ship-scene").classList.remove("sh-in"); void $("ship-scene").offsetWidth; $("ship-scene").classList.add("sh-in"); // entrar per la porta
  // al mòbil: els mateixos punts, en botons
  $("ship-actions").innerHTML = L.filter(l => l.spot && shown(l) && TD_SHIP_BTN[l.spot.split(":")[0]] !== null && TD_SHIP_BTN[l.spot] !== null).map(l => `<button data-shipspot="${l.spot}">${l.spot.startsWith("go:") ? (TD_A2_PLANETS[roomId] || (R.estacio && l.spot === "go:control") ? `⬆️<span>La nau</span>` : `🚪<span>${R.estacio ? l.title : SHIP_ART.rooms[l.spot.slice(3)].name}</span>`) : TD_SHIP_BTN[l.spot].replace(" ", "<span>") + "</span>"}</button>`).join("");
}
// El finestral de la sala de control (Marc, 28/12: «s'han de vore els planetes com són»): el planeta on és la nau, gran, i els altres que ja coneixeu, lluny. Són els
// mateixos dibuixos que al mapa, i giren igual. Cap a on es veu cada un i com de gran ix del lloc on és ara de veres; els que no heu descobert, no ixen
const TD_FINESTRA = { gran: [966, 390, 64], lluny: { x: [592, 856], y: 372, r: [10, 26], dalt: 304, marc: 715 } }; // (marc: el muntant del vidre, perquè cap planeta hi quede darrere)
let tdFinRaf = 0;
function tdFinestra() {
  cancelAnimationFrame(tdFinRaf); const F = document.querySelector("#ship-scene .sh-planetes"); if (!F) return;
  const t0 = tdMapaHora(), T = tdPlanetsShown(), on = p => tdOrbit3(p, tdOrbitE(p, t0)), ara = T.find(p => p.id === tdA2Last()) || T[0], A = on(ara), { gran: [X, Y, R], lluny: L } = TD_FINESTRA;
  const lluna = (p, c) => p.id === "terra" ? `<g class="tdsp-lluna ${c}">${tdLlunaSvg()}</g>` : "";
  const posa = (p, x, y, r) => `<g class="tdsp-retrat" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(r / (p.id === "glacera" && tdEstacioAlMapa() ? 44 : tdPlanetR(p) * (p.look === "diainit" ? 1.6 : 1))).toFixed(3)})">${lluna(p, "t")}${tdPlanetVist(p)}${lluna(p, "d")}</g>`;
  const altres = T.filter(p => p !== ara).map(p => { const v = on(p).map((c, i) => c - A[i]), d = Math.hypot(...v); return { p, d, cap: Math.atan2(v[2], v[0]), alt: v[1] / d }; }).sort((a, b) => a.cap - b.cap), pas = (L.x[1] - L.x[0]) / Math.max(1, altres.length);
  F.innerHTML = altres.map((q, i) => ({ ...q, x: L.x[0] + pas * (i + 0.5) })).sort((a, b) => b.d - a.d).map(({ p, d, x, alt }) => { const r = Math.max(L.r[0], Math.min(L.r[1], tdPlanetR(p) * 700 / d)), vora = r * 1.3 + 7; if (Math.abs(x - L.marc) < vora) x = L.marc + (x < L.marc ? -vora : vora); return posa(p, x, Math.max(L.dalt + r * 1.3, L.y - alt * 62), r); }).join("") + posa(ara, X, Y, R);
  tdSpaceHora(F); let n = 0;
  const gira = tot => { const t = tdMapaHora(); tdMou3(t, tot); TD_PLANETS_DIBUIX.mou(t); tdLlunaMou(t); }, volta = () => { if (!F.isConnected || $("ship").hidden) return; if (!(n++ % 3) && !td3Quiet.matches) gira(false); tdFinRaf = requestAnimationFrame(volta); }; // (un de cada tres quadres: giren molt a poc a poc)
  gira(true); tdFinRaf = requestAnimationFrame(volta);
}
function tdCloseShip(toMap = true) {
  $("ship").hidden = true;
  document.body.classList.remove("ship-open");
  if (toMap) tdOpenSpace();
}
function tdShipSpot(id) {
  if (id.startsWith("go:")) tdShipGo(id.slice(3));
  // a l'acte 2, l'ordinador i la motxilla porten a les sales de l'Abisme (les de la Terra, des de l'habitació)
  // l'ordinador i la motxilla: la sala de l'últim planeta on has estat (la Terra o l'Abisme)
  else if (id === "pc") { tdFromShip = true; tdCloseShip(false); tdOpenLobby(tdA2Last() === "terra" ? "informatic" : TD_A2_PLANETS[tdA2Last()].rooms.informatic); }
  else if (id === "bag") { tdFromShip = true; tdCloseShip(false); tdOpenLobby(tdA2Last() === "terra" ? "forestal" : TD_A2_PLANETS[tdA2Last()].rooms.forestal); }
  else if (id === "grimori") tdShipBook();
  else if (id.startsWith("sala:")) { tdFromShip = true; tdCloseShip(false); tdOpenLobby(id.slice(5)); } // les portes del vestíbul de l'Abisme
  else if (id.startsWith("plant:")) tdShipInfo(SHIP_PLANTS[id.slice(6)]);
  else if (id.startsWith("memo:")) tdShipInfo(SHIP_MEMOS[id.slice(5)]);
  else if (id.startsWith("case:")) { const c = id.slice(5), p = TD_PLANETS.find(x => x.id === c) || TD_PLANETS[/^p\d$/.test(c) ? c[1] - 1 : -1] || { name: "???" }; // (p3…: el número del planeta)
    tdShipInfo(tdHeartHave(p.id) ? { ...TD_HEARTS[p.id], comic: TD_COMICS[p.id] ? p.id : null } : { name: "Vitrina buida", sci: p.esbos || p.hidden ? "???" : p.name, text: ["Quan salves este planeta, ací guardaràs el seu Cor."] }); }
  else if (id === "cine" || id.startsWith("cine:")) tdCineOpen(id.slice(5) || undefined);
  else if (id === "notes") tdNotesOpen();
  else if (id === "estacio") tdPlanolOpen();
  else if (id.startsWith("npc:")) tdXarra(id.slice(4));
  else if (id.startsWith("obj:")) tdObjToca(id.slice(4));
  else if (id === "campana") tdCarmeToca();
  else if (id.startsWith("record:")) tdRecordObri(id.slice(7));
  else if (id === "far") tdFarObri();
  else if (id === "cistell") tdBagaObri();
  else if (id === "hora") toast(`🕰️ Les ${tdHoraDiu()}, hora del planeta`, "");
  else if (id === "missatges") tdMissatgesOpen();
  else if (id === "mirar") tdMiraGlacera();
  else if (id === "exit") tdCloseShip();
  else if (id === "earth") tdGoEarth();
  else if (id === "cat") { const c = document.querySelector("#ship-scene .sh-cat"); tdbRestart(c, "purr"); toast("🐈 Mrrrr… (Guppy també ha vingut)", ""); }
  else if (id === "lock") toast("🔒 Esta porta encara no s'obri", "bad");
}
// Els Cors dels planetes: el de la Terra te'l confien els savis en acabar el món 6 de la teua sala (la resta, més avant)
const TD_HEARTS = {
  terra: { name: "El Cor de la Terra", sci: "Te'l van confiar els savis de la Terra", text: ["Un cristall facetat que sura, amb tota la Terra dins: els mars, els boscos i les arrels que la sostenen.", "Guarda el Saber que vau salvar als sis mons. Mentre el tingueu a la nau, la Terra no oblidarà.", "Els savis van dir que cada planeta en té un, i que l'Oblit els busca tots."] },
  abisme: { name: "El Cor de l'Abisme", sci: "Te'l van confiar els savis de l'Abisme, quan tots dos vau arribar al fons", text: ["Una perla negra facetada que sura. Dins, el fons del mar gira com un remolí, ple de llumetes que són els peixos que hi viuen.", "Guarda tot el que vau salvar a l'Abisme: els corrents, la marea, les fumaroles i la foscor on encara hi ha vida.", "Només es pot guanyar entre dos: la Cúpula i l'Estació, alhora."] },
  metropoli: { name: "El Cor de la Metròpoli", sci: "El feien servir de pila, dalt de la Torre central", text: ["Un cristall de neó que sura. Dins hi ha tota la ciutat de nit, amb les finestres enceses.", "El Nucli l'havia endollat per a alimentar els anuncis. Quan el vau traure, la ciutat es va apagar i, per primera vegada en vint anys, s'hi van vore les estrelles.", "Descansa damunt d'una llanda florida: alguna cosa del parc havia de quedar-s'hi."] },
  forja: { name: "El que queda del Cor de la Forja", sci: "La Forja el va trencar ella mateixa, per a no parar", text: ["Mig vas de ferro, fred i negre. Dins es veu la meitat de les xemeneies; la de les flors ja no hi és.", "Encara té una veta encesa. No crema: només batega, molt a poc a poc.", "La línia de punts és el que falta. No tot el que es trenca es pot tornar a ajuntar."] },
  glacera: { name: "El Cor de la Glacera", sci: "Era al fons del llac, davall de tot el gel", text: ["Un cristall de gel de sis puntes que sura. Dins sempre és la mateixa nit: pins, neu i una aurora que no para de moure's.", "L'Oblit volia desfer-lo amb un sol engabiat. Vau furtar-li'l disfressats de ninots de neu.", "Descansa damunt d'un monticle de neu que no es fon. La flor va eixir sola."] },
};
// el Cor de l'Abisme: una perla negra facetada que sura, amb el fons del mar girant dins (remolí i llumetes de
// bioluminescència), damunt d'una base de corall i cristalls de sofre
function tdAbyssHeartSvg() {
  return `<circle r="58" fill="#5ad8ff" opacity="0.08"/><circle r="46" fill="#5ad8ff" opacity="0.1" class="sh-heart-glow"/>
    <g class="sh-heart-float"><path d="M0 -50 L32 -24 L32 18 L0 46 L-32 18 L-32 -24 Z" fill="#0a1428" stroke="#5ad8ff" stroke-width="3"/>
    <clipPath id="sh-heart-clip2"><circle r="22"/></clipPath><circle r="22" fill="#04101e"/><g clip-path="url(#sh-heart-clip2)"><g class="sh-heart-land">
      ${[18, 13, 8].map((r, i) => `<ellipse rx="${r}" ry="${r * 0.6}" fill="none" stroke="${i % 2 ? "#5ad8ff" : "#bff4ff"}" stroke-width="2" stroke-dasharray="${r * 2} ${r}" opacity="0.8"/>`).join("")}
      ${[[-12, -8], [10, -12], [14, 8], [-8, 12], [2, 4], [-16, 2]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.4" fill="${i % 2 ? "#7fffd0" : "#ffe27a"}"/>`).join("")}</g></g>
    <path d="M0 -50 L0 -24 M32 -24 L0 -24 L-32 -24 M0 -24 L-12 -2 M0 -24 L12 -2 M32 18 L0 46 M-32 18 L0 46" stroke="#5ad8ff" stroke-width="1.2" opacity="0.5" fill="none"/>
    <path d="M-32 -24 L0 -50 L-12 -30 Z" fill="#fff" opacity="0.2"/></g>
    <path d="M-16 56 l2 -8 l3 8 Z M-6 56 l2 -12 l3 12 Z M10 56 l2 -9 l3 9 Z" fill="#f2d23a" stroke="#8a7010" stroke-width="0.8"/><path d="M4 56 q-2 -6 2 -10 M6 52 q4 -2 6 -6" stroke="#ff8ab0" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
}
const tdHeartHave = pl => pl === "terra" ? typeof tdPlanetDone === "function" && tdPlanetDone(tdA2Room()) : pl === "abisme" ? tdAbyssHeart() : pl === "metropoli" ? tdMetroHeart() : pl === "glacera" ? tdGlacHeart() : pl === "forja" ? tdForjaHeart() : false;
// (08/12) el Cor de l'Abisme: només quan TOTS DOS heu superat el món 6 de l'Abisme (el de la teua sala i el de l'altre; ho
// mirem a la partida de l'altre que hi ha al núvol: tdShareOther). El perfil comú de proves té les dues sales a la seua.
const tdAbyssMine = () => tdClearedIn(tdA2Room() === "forestal" ? "abf" : "abi", 6);
function tdAbyssOther() {
  const who = typeof tdShareWho === "function" ? tdShareWho() : null;
  if (!["marc", "parella"].includes(who)) return tdClearedIn(tdA2Room() === "forestal" ? "abi" : "abf", 6);
  const D = typeof tdShareOther !== "undefined" && tdShareOther?.data; if (!D) return false;
  return !!D.abyss6 || (+(D.worlds?.[who === "marc" ? 306 : 206]?.clears) || 0) > 0;
}
// (si ja has arribat al planeta següent, el Cor el teniu segur: no cal esperar la partida de l'altre, que pot tardar o no arribar del núvol)
const tdAbyssHeart = () => tdAbyssMine() && (tdA2Arrived("metropoli") || tdAbyssOther());
// (23/12) el Cor de la Metròpoli: el mateix, quan tots dos heu superat el món 6 de la Metròpoli (406 i 506)
const tdMetroMine = () => tdClearedIn(tdA2Room() === "forestal" ? "mtf" : "mti", 6);
function tdMetroOther() {
  const who = typeof tdShareWho === "function" ? tdShareWho() : null;
  if (!["marc", "parella"].includes(who)) return tdClearedIn(tdA2Room() === "forestal" ? "mti" : "mtf", 6);
  const D = typeof tdShareOther !== "undefined" && tdShareOther?.data;
  return !!D && (!!D.metro6 || (+(D.worlds?.[who === "marc" ? 506 : 406]?.clears) || 0) > 0);
}
const tdMetroHeart = () => tdMetroMine() && (tdA2Arrived("glacera") || tdMetroOther());
// (23/12) el de la Glacera: igual, el món 6 dels dos (606 i 706)
// el Cor de la Forja (30/12): quan tots dos heu passat el món 6. Es trenca, i a la vitrina només en queda la mitat
function tdForjaHeart() {
  const deMarc = tdA2Room() !== "forestal"; if (!tdForjaOn() || !tdClearedIn(deMarc ? "fji" : "fjf", 6)) return false;
  const who = tdShareWho(); if (!["marc", "parella"].includes(who)) return tdClearedIn(deMarc ? "fjf" : "fji", 6);
  const D = tdShareOther?.data; return !!D && (!!D.forja6 || (+(D.worlds?.[who === "marc" ? 906 : 806]?.clears) || 0) > 0);
}
function tdGlacHeart() {
  if (!tdGlacOn() || !tdClearedIn(tdA2Room() === "forestal" ? "glf" : "gli", 6)) return false;
  const who = typeof tdShareWho === "function" ? tdShareWho() : null;
  if (!["marc", "parella"].includes(who)) return tdClearedIn(tdA2Room() === "forestal" ? "gli" : "glf", 6);
  const D = typeof tdShareOther !== "undefined" && tdShareOther?.data;
  return !!D && (!!D.glac6 || (+(D.worlds?.[who === "marc" ? 706 : 606]?.clears) || 0) > 0);
}
// un cristall de gel de sis puntes amb una nit d'aurora i pins a dins, damunt d'un monticle de neu on ha eixit una flor
function tdGlacHeartSvg() {
  const pi = (x, h, c) => `<path d="M${x} ${22 - h}l${h * 0.32} ${h * 0.55}h-${h * 0.14}l${h * 0.24} ${h * 0.45}h-${h * 0.84}l${h * 0.24} -${h * 0.45}h-${h * 0.14}Z" fill="${c}"/><path d="M${x} ${22 - h}l${h * 0.17} ${h * 0.3}l-${h * 0.17} -${h * 0.06}l-${h * 0.17} ${h * 0.06}Z" fill="#f2fbff"/>`;
  return `<circle r="58" fill="#7ff6e0" opacity="0.09"/><circle r="46" fill="#bff4ff" opacity="0.13" class="sh-heart-glow"/>
    <g class="sh-heart-float"><path d="M0 -52L13 -34L34 -26L30 -4L34 18L12 26L0 46L-12 26L-34 18L-30 -4L-34 -26L-13 -34Z" fill="#c8f0ff" stroke="#4ab4e0" stroke-width="3.2" stroke-linejoin="round"/>
    <clipPath id="sh-heart-clip4"><path d="M0 -42L10 -28L27 -21L24 -4L27 13L9 20L0 35L-9 20L-27 13L-24 -4L-27 -21L-10 -28Z"/></clipPath><g clip-path="url(#sh-heart-clip4)"><path d="M-40 -50H40V50H-40Z" fill="#0f1c44"/>${[[-16, -20], [15, -23], [3, -33], [21, -8], [-22, -8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.1" fill="#fff"/>`).join("")}
      <g class="sh-heart-glow"><path d="M-34 -12Q-20 -28 -6 -15T20 -17T38 -20V-4Q24 2 10 -5T-14 -2T-34 2Z" fill="#4af0b8" opacity="0.75"/><path d="M-34 -18Q-18 -32 -4 -21T22 -24T38 -26V-19Q24 -14 10 -19T-14 -14T-34 -9Z" fill="#a87aff" opacity="0.7"/></g>${pi(-15, 23, "#1f5a5a")}${pi(14, 27, "#1f5a5a")}${pi(-1, 19, "#2a7a6a")}<path d="M-40 20Q-18 11 0 18T40 16V50H-40Z" fill="#eaf8ff"/></g>
    <path d="M0 -52V-42M13 -34L10 -28M34 -26L27 -21M34 18L27 13M12 26L9 20M0 46V35M-12 26L-9 20M-34 18L-27 13M-34 -26L-27 -21M-13 -34L-10 -28" stroke="#4ab4e0" stroke-width="1.4"/><path d="M0 -52L-13 -34L-34 -26L-31 -12L-21 -22L-7 -28Z" fill="#fff" opacity="0.5"/></g>
    <path d="M-25 61Q-18 47 0 50Q18 46 25 61Z" fill="#f2fbff" stroke="#9accE4" stroke-width="1.6"/><path d="M15 53q-1 -5 1 -9" stroke="#4fa64d" stroke-width="2" fill="none"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${(16 + Math.cos(a * Math.PI / 180) * 3).toFixed(1)}" cy="${(42 + Math.sin(a * Math.PI / 180) * 3).toFixed(1)}" r="2.5" fill="#ff8ab0"/>`).join("")}<circle cx="16" cy="42" r="1.7" fill="#ffe27a"/>`;
}
// un cristall de neó amb la ciutat de nit dins (la lluna i les finestres), damunt d'una llanda florida
function tdMetroHeartSvg() {
  const B = [[-26, 13, 24], [-14, 10, 34], [-5, 12, 26], [6, 9, 38], [14, 12, 22]]; // edificis: x, amplària, alçària
  return `<circle r="58" fill="#ff4ad8" opacity="0.09"/><circle r="46" fill="#4af0ff" opacity="0.1" class="sh-heart-glow"/>
    <g class="sh-heart-float"><path d="M0 -50L22 -40L34 -14L28 20L0 46L-28 20L-34 -14L-22 -40Z" fill="#1c1030" stroke="#ff4ad8" stroke-width="3.4" stroke-linejoin="round"/>
    <clipPath id="sh-heart-clip3"><path d="M0 -44L19 -35L29 -13L24 17L0 39L-24 17L-29 -13L-19 -35Z"/></clipPath><g clip-path="url(#sh-heart-clip3)"><path d="M-40 -50H40V50H-40Z" fill="#2a1a4e"/><circle cx="12" cy="-24" r="7" fill="#fff3b0"/>
      ${B.map(([x, w, h], i) => `<path d="M${x} 40V${20 - h}h${w}V40Z" fill="${i % 2 ? "#120a22" : "#0c0718"}" stroke="${i % 2 ? "#4af0ff" : "#ff4ad8"}" stroke-width="1.1"/>`).join("")}
      <g class="sh-heart-land">${B.flatMap(([x, w, h], i) => [0, 1, 2, 3].flatMap(r => [0, 1].map(c => (i * 5 + r * 3 + c * 7) % 4 ? `<rect x="${x + 2.4 + c * (w / 2 - 0.6)}" y="${25 - h + r * 7}" width="2.6" height="3.4" fill="${(i + r + c) % 3 ? "#ffe27a" : "#7ff6ff"}"/>` : ""))).join("")}</g></g>
    <path d="M0 -50L0 -38M-22 -40L-12 -34M22 -40L12 -34M34 -14L26 -12M-34 -14L-26 -12M28 20L20 14M-28 20L-20 14" stroke="#4af0ff" stroke-width="1.4" opacity="0.8"/><path d="M-34 -14L-22 -40L0 -50L-14 -32L-24 -12Z" fill="#fff" opacity="0.2"/></g>
    <path d="M-11 49H11L9 61H-9Z" fill="#b8c0cc" stroke="#5a6270" stroke-width="1.4"/><path d="M-10 53H10" stroke="#ff5a5a" stroke-width="3"/><path d="M-7 49q-4 -4 -9 -3M7 49q3 -6 9 -5" stroke="#4fa64d" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="17" cy="43" r="3" fill="#ff8ab0"/><circle cx="17" cy="43" r="1.2" fill="#ffe27a"/>`;
}
function tdHeartSvg(pl) {
  if (pl === "abisme") return tdAbyssHeartSvg();
  if (pl === "metropoli") return tdMetroHeartSvg();
  if (pl === "glacera") return tdGlacHeartSvg();
  if (pl === "forja") return tdForjaCorSvg("restes");
  if (pl !== "terra") return "";
  // un cristall facetat que sura (no cal que siga un cor): dins, la Terra, que gira a poc a poc; davall, les arrels que la sostenen
  return `<circle r="56" fill="#7fffd0" opacity="0.1"/><circle r="44" fill="#7fffd0" opacity="0.12" class="sh-heart-glow"/>
    <g class="sh-heart-float"><path d="M0 -50 L30 -22 L30 18 L0 46 L-30 18 L-30 -22 Z" fill="#5ad8ff" fill-opacity="0.3" stroke="#2a9ad8" stroke-width="3"/>
    <clipPath id="sh-heart-clip"><circle r="21"/></clipPath><circle r="21" fill="#2a7ad8"/><g clip-path="url(#sh-heart-clip)"><g class="sh-heart-land"><path d="M-30 -8 q8 -10 18 -4 q-2 10 -14 12 Z M-2 -14 q12 -4 16 6 q-6 10 -16 8 Z M2 8 q8 -2 12 4 q-6 8 -12 6 Z M24 -6 q8 -6 14 0 q-4 10 -14 8 Z" fill="#3cc46a"/></g></g>
    <ellipse cx="-7" cy="-8" rx="7" ry="4" fill="#fff" opacity="0.3"/>
    <path d="M0 -50 L0 -22 M30 -22 L0 -22 L-30 -22 M0 -22 L-12 -2 M0 -22 L12 -2 M30 18 L0 46 M-30 18 L0 46" stroke="#2a9ad8" stroke-width="1.2" opacity="0.6" fill="none"/>
    <path d="M-30 -22 L0 -50 L-12 -30 Z" fill="#fff" opacity="0.28"/></g>
    <path d="M0 50 v6 M0 54 q-8 2 -14 8 M0 54 q8 2 14 8 M-6 56 q-2 4 -8 6" stroke="#8a6438" stroke-width="3" fill="none" stroke-linecap="round"/>`;
}
// Fitxa d'una planta de l'hivernacle (o d'una vitrina): nom, nom científic i unes quantes coses curioses
const SHIP_PLANTS = {
  carrasca: { name: "Carrasca", sci: "Quercus ilex subsp. rotundifolia", text: ["L'arbre del bosc mediterrani: de fulla perenne, dura i, quan és jove, amb punxes.", "Les seues glans alimenten senglars, gaigs i esquirols.", "Si es crema, rebrota de la soca: per això aguanta tant."] },
  pi: { name: "Pi blanc", sci: "Pinus halepensis", text: ["El pi més abundant del País Valencià: aguanta molt bé la sequera.", "Moltes pinyes no s'obrin fins que les escalfa un incendi; aleshores solten els pinyons i el bosc torna a nàixer.", "Té la capçada clara i l'escorça grisa."] },
  margallo: { name: "Margalló", sci: "Chamaerops humilis", text: ["L'única palmera autòctona d'Europa.", "Fulles en ventall i un cor tendre, el palmito, que antigament es menjava.", "Aguanta la sequera i torna a brotar després del foc."] },
  romer: { name: "Romer", sci: "Salvia rosmarinus", text: ["Arbust aromàtic amb fulles estretes que perden poca aigua.", "Floreix (blau pàl·lid) quasi tot l'any: les abelles en fan la mel de romer.", "Abans es deia Rosmarinus officinalis."] },
  farigola: { name: "Farigola", sci: "Thymus vulgaris", text: ["Mata menuda i aromàtica de terrenys secs i pedregosos.", "Té timol, que és antisèptic: per això s'usa en infusions i a la cuina.", "Floreix en primavera amb flors menudes blanques o rosades."] },
  llentiscle: { name: "Llentiscle", sci: "Pistacia lentiscus", text: ["Arbust perenne de la màquia, amb les fulles fetes de parells de folíols.", "Els fruits són roigs i després es tornen negres.", "D'ell s'obté una resina aromàtica, el màstic."] },
  kelp: { name: "Kelp gegant", sci: "Macrocystis pyrifera", text: ["Una alga bruna que pot créixer fins a mig metre en un dia i passar dels 40 metres.", "Unes boies plenes de gas la mantenen dreta dins de l'aigua.", "Forma boscos submarins plens de vida, com els de l'Abisme."] },
};
// els records de la sala d'Informàtica (un per planeta, quan en tens el Cor)
let tdMemoAll = false; // (proves: tots els records, també els de la Glacera, que encara no té Cor)
const SHIP_MEMOS = {
  rack: { name: "Rack del món 3", sci: "Record de la Terra · la sala de servidors", text: ["Un dels armaris de servidors on vau aturar els Glitchs, encara amb les llumetes enceses.", "Cada llumeta és un disc o una connexió: verd vol dir que tot va bé.", "El vau desconnectar amb compte i el vau pujar a la nau."] },
  cable: { name: "Cable submarí", sci: "Record de l'Abisme · el Silenci", text: ["Un tros dels cables que porten internet pel fons del mar, d'un continent a l'altre.", "Per fora, acer i plàstic; per dins, coure per a l'energia dels repetidors i, al mig, uns fils de vidre més prims que un cabell: la fibra òptica.", "La llum que corre per la fibra és el senyal que el Silenci es volia menjar."] },
  neo: { name: "Rètol de neó", sci: "Record de la Metròpoli · l'última botiga oberta", text: ["El rètol de l'última botiga del barri. Quan vau apagar la ciutat, este va ser l'únic que algú va tornar a encendre a mà.", "Dins del vidre hi ha gas: amb electricitat, el neó de veritat fa llum roja ataronjada; els altres colors són altres gasos o pintures.", "La B fa pampallugues. Ningú ha volgut arreglar-la: diuen que saluda."] },
  hort: { name: "L'hort de la caixa", sci: "Record de la Metròpoli · el parc", text: ["Una caixa que un dron repartidor va deixar caure. Dins anava un aparell que ja estava passat de moda; ara hi van una tomaquera, un enciam i una flor.", "Un hort cap en qualsevol lloc: vol un pam de terra, llum i que l'aigua puga eixir per baix.", "La flor no l'ha plantada ningú. Roser diu que això és el millor senyal."] },
  bobina: { name: "Bobina de l'arxiu", sci: "Record de la Glacera · l'arxiu polar", text: ["Una bobina de cinta magnètica amb una cançó a mitges. Encara fa olor de fred.", "La cinta guarda el so en granets de metall imantats. Amb fred i sense humitat pot durar moltes dècades.", "Dona voltes a poc a poc, encara que no estiga endollada. Millor no preguntar."] },
  fanal: { name: "Fanal d'aurora", sci: "Record de la Glacera · la taigà", text: ["Un tros d'aurora que es va quedar dins d'un fanal una nit molt freda.", "Les aurores naixen quan el vent del Sol xoca amb l'aire de dalt de tot: l'oxigen fa el verd i el nitrogen, els liles.", "No crema ni gasta. Si apagues tots els llums, balla."] },
};
function tdShipInfo(info) {
  if (!info) return;
  const box = $("ship-info");
  box.innerHTML = `<div class="td-card sh-info-card" role="dialog" aria-label="${info.name}"><button class="small secondary hub-card-close" data-shipinfo="close" aria-label="Tancar">✕</button>
    <h3>${info.name}</h3><p class="sh-info-sci">${info.sci}</p><ul>${info.text.map(t => `<li>${t}</li>`).join("")}</ul>${info.comic ? `<button data-shipinfo="comic:${info.comic}">📖 Tornar a llegir el còmic</button>` : ""}</div>`;
  box.hidden = false;
}
// El grimori de la nau: el mateix llibre que el de cada sala, però amb totes les criatures de qui juga (les de la Terra i
// les de l'Abisme), per camps. Només de lectura. Les Matrícules, amb la forma de la Terra. Les fusionades, com a desbloquejades.
// (24/12, Marc) Cada sala de la nau té el seu: el d'Informàtica, les criatures de Marc; el de Botànica, les d'Alba (amb la seua partida, del núvol).
// I les formes evolucionades (abissal, de neó i boreal) hi tenen pàgina pròpia, però només les de les Matrícules triades (les que t'emportes).
let tdShipBk = { tab: null, page: 0 };
const TD_SHIP_BOOK = { servidors: "informatic", hivernacle: "forestal" };
const tdShipBase = () => TD_SHIP_BOOK[tdShipRoom] || tdA2Room();
const tdShipAltre = () => tdShipBase() !== tdA2Room() && ["marc", "parella"].includes(tdShareWho()); // el grimori de l'altra persona (el jugador de proves ho té tot)
// les triades que ja han evolucionat: "id*", al planeta on ho han fet
const tdShipEvo = () => Object.entries(TD_A2_PLANETS).flatMap(([pl, P]) => { const R = tdShipBase(), id = td.a2?.taken?.[P.prev]?.[R]; return id && TD_DEFENDERS[id] && td.a2.imbued?.[P.rooms[R]] && (pl !== "glacera" || tdGlacOn()) ? [[`${id}*`, pl]] : []; });
const tdShipEvoName = id => tdFormName(id);
const tdShipFields = () => { const room = tdShipBase();
  return Object.keys(TD_SUBJECTS).filter(s => Object.keys(TD_DEFENDERS).some(id => TD_DEFENDERS[id].subj === s && !tdUniq(id) && tdBase(tdModeOf(id)) === room)); }; // (24/12: les Úniques no compten: són de totes les sales, i a la de l'Alba eixia «Matemàtiques», buida)
const TD_SHIP_PLACES = ["terra", "abisme", "metropoli", "glacera"];
const tdShipPlace = id => TD_SHIP_PLACES.indexOf(tdPlanetOf(tdModeOf(id))); // 0 la Terra, 1 l'Abisme, 2 la Metròpoli
function tdShipBookList(tab) {
  const room = tdShipBase(), E = Object.fromEntries(tdShipEvo()), lloc = k => k in E ? TD_SHIP_PLACES.indexOf(E[k]) : tdShipPlace(k), rar = k => TD_RAR_ORDER.indexOf(TD_DEFENDERS[k.replace("*", "")].rar);
  return [...Object.keys(TD_DEFENDERS).filter(id => TD_DEFENDERS[id].subj === tab && !tdUniq(id) && tdBase(tdModeOf(id)) === room && TD_ART[id] && !TD_MERGED[id] && (tdGlacOn() || tdPlanetOf(tdModeOf(id)) !== "glacera")),
    ...Object.keys(E).filter(k => TD_DEFENDERS[k.slice(0, -1)].subj === tab)].sort((a, b) => lloc(a) - lloc(b) || rar(a) - rar(b));
}
function tdShipBook(tab = tdShipBk.tab, page = tdShipBk.page) {
  const altre = tdShipAltre(); if (altre && !tdShareOther) { toast("📖 Obrint el seu grimori…", ""); const room = tdShipRoom; tdShareFetch(true).then(() => { if (tdShareOther && !$("ship").hidden && tdShipRoom === room) tdShipBook(tab, page); }); return; }
  const meua = td; // (el de l'altra persona es mira amb la seua partida, en memòria; no es guarda res)
  if (altre) { const o = tdShareOther.data || {}, net = {}; for (const [k, v] of Object.entries(o.owned && typeof o.owned === "object" ? o.owned : {})) if (TD_DEFENDERS[k] && v && typeof v === "object") net[k] = { copies: +v.copies || 1, level: +v.level || 1, stars: +v.stars || 1 };
    td = Object.assign(tdNewState(), { owned: net, a2: tdCleanA2(o.a2), worlds: o.worlds && typeof o.worlds === "object" ? o.worlds : {} }); }
  try { tdShipBookDraw(tab, page); } finally { if (altre) { td = meua; tdMhApply(); } }
}
function tdShipBookDraw(tab, page) {
  const base = tdShipBase(), evo = Object.fromEntries(tdShipEvo()), lloc = k => k in evo ? TD_SHIP_PLACES.indexOf(evo[k]) : tdShipPlace(k), qui = tdShipAltre() ? PLAYERS[cloudOther()]?.name : "";
  const keep = tdRoom; tdRoom = base; tdMhApply(); // (les Matrícules, amb la forma de la Terra)
  const tabs = tdShipFields(); tab = tabs.includes(tab) ? tab : tabs[0];
  const list = ["index", ...tdShipBookList(tab)];
  page = Math.max(0, Math.min(page, list.length - 1)); tdShipBk = { tab, page };
  const id = list[page], f = TD_SUBJECTS[tab], planet = ["🌍 La Terra", base === "forestal" ? "🌊 L'Abisme · Cúpula de kelp" : "🌊 L'Abisme · Estació del Silenci",
    base === "forestal" ? "🏙️ La Metròpoli · El parc" : "🏙️ La Metròpoli · El gratacel",
    base === "forestal" ? "❄️ La Glacera · La taigà" : "❄️ La Glacera · L'arxiu polar"];
  let left, right;
  if (id === "index") {
    const ids = list.slice(1), have = k => ids.filter(i => lloc(i) === k), sap = i => i in evo || tdKnown(i), row = i => { const d = i in evo ? { rar: "mh", name: `✨ ${tdShipEvoName(i.slice(0, -1))}` } : TD_DEFENDERS[i], o = sap(i), rr = TD_RARITIES[d.rar];
      return `<li><button class="tdbook-idx${o ? "" : " unknown"}" data-shgoto="${list.indexOf(i)}" style="--rc:${rr.color}"><span class="tdbook-idx-name">${o ? d.name : "???"}</span><span class="tdbook-idx-rar t-${d.rar}">${rr.name}</span>
        <span class="tdbook-idx-dots"></span><span class="tdbook-idx-pg">${list.indexOf(i) + 1}</span></button></li>`; };
    left = `<div class="tdbook-intro"><div class="tdbook-intro-icon">${f.icon}</div><h3 class="tdbook-name">${f.name}</h3>
      <p class="tdbook-text">${TD_FIELD_INTRO[tab] || ""}</p><p class="tdbook-text muted">${qui ? `El grimori ${/^[AEIOU]/i.test(qui) ? "d'" : "de "}${qui}` : "El grimori de la nau"}: totes les criatures d'este camp, de tots els planetes. Amb ✨, les Matrícules triades, evolucionades.</p>
      ${TD_SHIP_PLACES.map((_, k) => k).map(k => have(k).length ? `<p class="tdbook-intro-count">${planet[k]}: <strong>${have(k).filter(sap).length}</strong> de <strong>${have(k).length}</strong></p>` : "").join("")}</div>`;
    right = `<h3 class="tdbook-name">Índex</h3>${TD_SHIP_PLACES.map((_, k) => k).map(k => have(k).length ? `<h4 class="tdbook-idx-sec">${planet[k]}</h4><ol class="tdbook-index">${have(k).map(row).join("")}</ol>` : "").join("")}`;
  } else if (id in evo) { // (la forma evolucionada: com al grimori de la sala d'aquell planeta)
    tdRoom = TD_A2_PLANETS[evo[id]].rooms[base]; tdMhApply(); [left, right] = tdReadPages(id.slice(0, -1), { where: planet[lloc(id)] });
  } else if (!tdKnown(id)) {
    const r = TD_RARITIES[TD_DEFENDERS[id].rar];
    left = `<div class="tdbook-art locked" style="--rc:${r.color}"><span class="tdbook-q">?</span></div><h3 class="tdbook-name">???</h3><div class="tdbook-rar t-${TD_DEFENDERS[id].rar}" style="color:${r.color}">${r.name}</div>`;
    right = `<p class="tdbook-text">Encara no l'has trobada.</p><p class="tdbook-text muted">${planet[tdShipPlace(id)]}.</p>`;
  } else {
    [left, right] = tdReadPages(id, { where: planet[tdShipPlace(id)] });
  }
  tdRoom = keep; tdMhApply();
  const box = $("ship-info");
  box.innerHTML = `<div class="sh-book" role="dialog" aria-label="${qui ? `Grimori ${/^[AEIOU]/i.test(qui) ? "d'" : "de "}${qui}` : "Grimori de la nau"}"><button class="small secondary hub-card-close" data-shipinfo="close" aria-label="Tancar">✕</button>
    <div class="tdbook theme-${tab}"><div class="tdbook-tabs">${tabs.map(t => `<button class="tdbook-tab tab-${t}${t === tab ? " on" : ""}" data-shtab="${t}">${TD_SUBJECTS[t].icon} ${TD_SUBJECTS[t].short}</button>`).join("")}</div>
    <div class="tdbook-spread"><div class="tdbook-page left">${left}</div><div class="tdbook-spine"></div><div class="tdbook-page right">${right}</div></div>
    <div class="tdbook-nav">${page > 0 ? `<button class="secondary small tdbook-toindex" data-shgoto="0">☰ Índex</button>` : ""}<button class="tdbook-turn prev" data-shgoto="${page - 1}" ${page === 0 ? "disabled" : ""} aria-label="Pàgina anterior">◀</button>
      <span class="tdbook-num">${page + 1} / ${list.length}</span><button class="tdbook-turn next" data-shgoto="${page + 1}" ${page >= list.length - 1 ? "disabled" : ""} aria-label="Pàgina següent">▶</button></div></div></div>`;
  box.hidden = false;
}
function initTdShip() {
  $("ship-info").addEventListener("click", ev => { const t = ev.target.closest("[data-shtab]"), g = ev.target.closest("[data-shgoto]");
    if (t) tdShipBook(t.dataset.shtab, 0); else if (g && !g.disabled) tdShipBook(tdShipBk.tab, +g.dataset.shgoto); });
  $("ship-info").addEventListener("click", ev => { const c = ev.target.closest('[data-shipinfo^="comic:"]'); if (c) tdComicOpen(c.dataset.shipinfo.slice(6)); });
  $("ship-info").addEventListener("click", ev => { if (ev.target === ev.currentTarget || ev.target.closest('[data-shipinfo="close"]')) $("ship-info").hidden = true; });
  const act = ev => { const s = ev.target.closest("button[data-shipspot]"); if (s) tdShipSpot(s.dataset.shipspot); };
  hubBind($("ship-scene"), tdShipSpot); // (js/zones.js)
  $("ship").addEventListener("click", act);
  $("ship").addEventListener("keydown", ev => { if (ev.key === "Escape") tdCloseShip(); });
}
