// ===== LA NAU (acte 2) =====
// La base de Marc i Alba: aparcada al mapa del sistema solar (js/td/act2.js). Per dins, cada sala és una escena en
// perspectiva, com l'habitació, i es passa d'una a l'altra per les portes: control (l'ordinador → Informàtica i la motxilla → Forestal) ⇄ sala
// d'estar (la gata i l'escotilla → mapa) ⇄ hivernacle ⇄ sala de trofeus (les Matrícules d'Honor
// que tens). Dues portes més, encara tancades.

// la nau, menuda, al mapa (es pot tocar)
function tdShipIcon() {
  return `<g class="tdsp-ship" data-ship="1" tabindex="0" role="button" aria-label="Entrar a la nau" transform="translate(330 715) rotate(-8)">
    <ellipse cx="10" cy="0" rx="120" ry="70" fill="#f2c200" opacity="0.07"/>
    <path d="M-80 0 Q-70 -32 -30 -36 H60 L90 -26 V26 L60 36 H-30 Q-70 32 -80 0 Z" fill="#c8d0dc" stroke="#6b7480" stroke-width="3"/>
    <path d="M-30 -36 V36 M20 -36 V36" stroke="#8a94a4" stroke-width="2"/>
    ${[-50, -5, 40].map(x => `<circle cx="${x}" cy="-8" r="7" fill="#4ad8ff" stroke="#2b313b" stroke-width="2"/>`).join("")}
    <rect x="90" y="-22" width="16" height="14" fill="#6b7480"/><rect x="90" y="8" width="16" height="14" fill="#6b7480"/>
    <path class="tdsp-ship-fire" d="M106 -15 l26 0 -26 6 Z M106 15 l26 0 -26 6 Z" fill="#ff8a1f"/>
    <circle class="tdsp-ship-led" cx="-60" cy="20" r="3.5" fill="#3cc46a"/>
    <text x="10" y="62" text-anchor="middle" font-size="20" font-weight="800" fill="#f2c200">La nau</text></g>`;
}

// ---- l'interior: cada sala és una escena en perspectiva (tools/nau.js → js/data/ship-art.js); les portes porten d'una a l'altra
let tdShipRoom = "control";
const TD_SHIP_BTN = { "sala:abi": "🟣 Estació del Silenci", "sala:abf": "🟢 Cúpula de kelp", pc: "💻 Informàtica", bag: "🎒 Forestal", cat: "🐈 La gata", exit: "🪐 Mapa", lock: "🔒 Tancada", plant: null, case: null };
function tdOpenShip(roomId = "control") {
  $("space").hidden = true; cancelAnimationFrame(tdSpaceRaf); document.body.classList.remove("space-open");
  $("ship").hidden = false;
  document.body.classList.add("ship-open");
  tdShipGo(roomId);
}
// «abisme» és el vestíbul del planeta de l'Abisme (tools/sala-abisme.js): es pinta igual que una sala de la nau
const tdShipArt = id => id === "abisme" ? TD_ABYSS_HALL_ART : SHIP_ART.rooms[id];
function tdShipGo(roomId) {
  const R = tdShipArt(roomId);
  if (!R) return;
  tdShipRoom = roomId;
  setPlace("nau:" + roomId);
  $("ship-title").textContent = roomId === "abisme" ? `🌊 L'Abisme · Vestíbul` : `🚀 La nau · ${R.name}`;
  const hits = [];
  // sala de trofeus: a cada vitrina, el Cor d'aquell planeta, si ja l'has salvat (entre el pedestal i el vidre)
  const item = k => { const pl = TD_PLANETS[k].id; if (!tdHeartHave(pl)) return ""; const [x, y, w] = R.slots[k];
    return `<g class="sh-exhibit"><svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="-60 -60 120 120">${tdHeartSvg(pl)}</svg></g>`; };
  const layers = R.layers.map((l, i) => {
    const after = R.slotAfter?.[i] != null ? item(R.slotAfter[i]) : "";
    if (!l.spot) return l.svg + after;
    const [x, y, w, h] = l.hit;
    hits.push(`<rect class="hub-hit${l.spot === "lock" ? " locked" : ""}" data-shipspot="${l.spot}" data-art="${i}" tabindex="0" role="button" aria-label="${l.title}" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"><title>${l.title}</title></rect>`);
    return `<g class="hub-art" id="ship-art-${i}">${l.svg}${after}</g>`;
  }).join("");
  $("ship-scene").innerHTML = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" aria-label="${R.name}"><defs>${SHIP_ART.defs}${R.defs || ""}</defs>${layers}${hits.join("")}</svg>`;
  $("ship-info").hidden = true;
  $("ship-scene").classList.remove("sh-in"); void $("ship-scene").offsetWidth; $("ship-scene").classList.add("sh-in"); // entrar per la porta
  // al mòbil: els mateixos punts, en botons
  $("ship-actions").innerHTML = R.layers.filter(l => l.spot && TD_SHIP_BTN[l.spot.split(":")[0]] !== null).map(l => `<button data-shipspot="${l.spot}">${l.spot.startsWith("go:") ? (roomId === "abisme" ? `⬆️<span>La nau</span>` : `🚪<span>${SHIP_ART.rooms[l.spot.slice(3)].name}</span>`) : TD_SHIP_BTN[l.spot].replace(" ", "<span>") + "</span>"}</button>`).join("");
}
function tdCloseShip(toMap = true) {
  $("ship").hidden = true;
  document.body.classList.remove("ship-open");
  if (toMap) tdOpenSpace();
}
function tdShipSpot(id) {
  if (id.startsWith("go:")) tdShipGo(id.slice(3));
  // a l'acte 2, l'ordinador i la motxilla porten a les sales de l'Abisme (les de la Terra, des de l'habitació)
  else if (id === "pc") { tdFromShip = true; tdCloseShip(false); tdOpenLobby(tdA2Home() ? "abi" : "informatic"); }
  else if (id === "bag") { tdFromShip = true; tdCloseShip(false); tdOpenLobby(tdA2Home() ? "abf" : "forestal"); }
  else if (id.startsWith("sala:")) { tdFromShip = true; tdCloseShip(false); tdOpenLobby(id.slice(5)); } // les portes del vestíbul de l'Abisme
  else if (id.startsWith("plant:")) tdShipInfo(SHIP_PLANTS[id.slice(6)]);
  else if (id.startsWith("case:")) { const p = TD_PLANETS.find(x => x.id === id.slice(5));
    tdShipInfo(tdHeartHave(p.id) ? TD_HEARTS[p.id] : { name: "Vitrina buida", sci: p.hidden ? "???" : p.name, text: ["Quan salves este planeta, ací guardaràs el seu Cor."] }); }
  else if (id === "exit") tdCloseShip();
  else if (id === "cat") { const c = document.querySelector("#ship-scene .sh-cat"); c?.classList.remove("purr"); void c?.getBBox(); c?.classList.add("purr"); toast("🐈 Mrrrr… (la gata també ha vingut)", ""); }
  else if (id === "lock") toast("🔒 Esta porta encara no s'obri", "bad");
}
// Els Cors dels planetes: el de la Terra te'l confien els savis en acabar el món 6 de la teua sala (la resta, més avant)
const TD_HEARTS = {
  terra: { name: "El Cor de la Terra", sci: "Te'l van confiar els savis de la Terra", text: ["Un cristall en forma de cor amb tota la Terra dins: els mars, els boscos i les arrels que la sostenen.", "Guarda el Saber que vau salvar als sis mons. Mentre el tingueu a la nau, la Terra no oblidarà.", "Els savis van dir que cada planeta en té un, i que l'Oblit els busca tots."] },
};
const tdHeartHave = pl => pl === "terra" && typeof tdPlanetDone === "function" && tdPlanetDone(tdA2Room());
function tdHeartSvg(pl) {
  if (pl !== "terra") return "";
  return `<circle r="56" fill="#7fffd0" opacity="0.12"/><circle r="44" fill="#7fffd0" opacity="0.12" class="sh-heart-glow"/>
    <path d="M0 40 C-50 8 -52 -30 -26 -38 C-12 -42 -4 -32 0 -24 C4 -32 12 -42 26 -38 C52 -30 50 8 0 40 Z" fill="#2a7ad8" stroke="#bfefff" stroke-width="3"/>
    <path d="M-30 -20 q10 -12 22 -4 q-4 14 -18 18 q-8 0 -4 -14 Z M6 -10 q16 -8 24 4 q-8 14 -22 12 Z M-14 12 q10 -4 16 4 q-6 10 -14 8 Z" fill="#3cc46a"/>
    <path d="M0 40 v10 M0 46 q-8 4 -12 10 M0 46 q8 4 12 10" stroke="#8a6438" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M-30 -30 q6 -6 14 -4" stroke="#fff" stroke-width="4" fill="none" opacity="0.5" stroke-linecap="round"/>`;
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
function tdShipInfo(info) {
  if (!info) return;
  const box = $("ship-info");
  box.innerHTML = `<div class="td-card sh-info-card" role="dialog" aria-label="${info.name}"><button class="small secondary hub-card-close" data-shipinfo="close" aria-label="Tancar">✕</button>
    <h3>${info.name}</h3><p class="sh-info-sci">${info.sci}</p><ul>${info.text.map(t => `<li>${t}</li>`).join("")}</ul></div>`;
  box.hidden = false;
}
function initTdShip() {
  $("ship-info").addEventListener("click", ev => { if (ev.target === ev.currentTarget || ev.target.closest('[data-shipinfo="close"]')) $("ship-info").hidden = true; });
  const act = ev => { const s = ev.target.closest("[data-shipspot]"); if (s) tdShipSpot(s.dataset.shipspot); };
  $("ship").addEventListener("click", act);
  $("ship").addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { if (ev.target.closest("[data-shipspot]")) { ev.preventDefault(); act(ev); } } else if (ev.key === "Escape") tdCloseShip(); });
  const hot = (ev, on) => { const h = ev.target.closest?.(".hub-hit"); if (h) $(`ship-art-${h.dataset.art}`)?.classList.toggle("hot", on); };
  for (const [type, on] of [["pointerover", true], ["pointerout", false], ["focusin", true], ["focusout", false]]) $("ship-scene").addEventListener(type, ev => hot(ev, on));
}
