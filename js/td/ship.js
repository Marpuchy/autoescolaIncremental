// ===== LA NAU (acte 2) =====
// La base de Marc i Alba: aparcada al mapa del sistema solar (js/td/act2.js). Per dins, cada sala és una escena en
// perspectiva, com l'habitació, i es passa d'una a l'altra per les portes: control (l'ordinador → Informàtica) ⇄ sala
// d'estar (la gata, la motxilla → Forestal i l'escotilla → mapa) ⇄ hivernacle ⇄ sala de trofeus (les Matrícules d'Honor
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
const TD_SHIP_BTN = { pc: "💻 Informàtica", bag: "🎒 Forestal", cat: "🐈 La gata", exit: "🪐 Mapa", lock: "🔒 Tancada", plant: null, case: null };
function tdOpenShip(roomId = "control") {
  $("space").hidden = true; cancelAnimationFrame(tdSpaceRaf); document.body.classList.remove("space-open");
  $("ship").hidden = false;
  document.body.classList.add("ship-open");
  tdShipGo(roomId);
}
function tdShipGo(roomId) {
  const R = SHIP_ART.rooms[roomId];
  if (!R) return;
  tdShipRoom = roomId;
  $("ship-title").textContent = `🚀 La nau · ${R.name}`;
  const hits = [];
  // sala de trofeus: a cada vitrina, el que t'has endut d'aquell planeta (entre el pedestal i el vidre)
  const room = tdA2Room(), item = k => { const id = td.a2.taken[TD_PLANETS[k].id]?.[room]; if (!id) return ""; const [x, y, w] = R.slots[k];
    return `<g class="sh-exhibit">${tdCreatureSvg(id).replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${w}" `)}</g>`; };
  const layers = R.layers.map((l, i) => {
    const after = R.slotAfter?.[i] != null ? item(R.slotAfter[i]) : "";
    if (!l.spot) return l.svg + after;
    const [x, y, w, h] = l.hit;
    hits.push(`<rect class="hub-hit${l.spot === "lock" ? " locked" : ""}" data-shipspot="${l.spot}" data-art="${i}" tabindex="0" role="button" aria-label="${l.title}" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"><title>${l.title}</title></rect>`);
    return `<g class="hub-art" id="ship-art-${i}">${l.svg}${after}</g>`;
  }).join("");
  $("ship-scene").innerHTML = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" aria-label="${R.name}"><defs>${SHIP_ART.defs}</defs>${layers}${hits.join("")}</svg>`;
  $("ship-info").hidden = true;
  $("ship-scene").classList.remove("sh-in"); void $("ship-scene").offsetWidth; $("ship-scene").classList.add("sh-in"); // entrar per la porta
  // al mòbil: els mateixos punts, en botons
  $("ship-actions").innerHTML = R.layers.filter(l => l.spot && TD_SHIP_BTN[l.spot.split(":")[0]] !== null).map(l => `<button data-shipspot="${l.spot}">${l.spot.startsWith("go:") ? `🚪<span>${SHIP_ART.rooms[l.spot.slice(3)].name}</span>` : TD_SHIP_BTN[l.spot].replace(" ", "<span>") + "</span>"}</button>`).join("");
}
function tdCloseShip(toMap = true) {
  $("ship").hidden = true;
  document.body.classList.remove("ship-open");
  if (toMap) tdOpenSpace();
}
function tdShipSpot(id) {
  if (id.startsWith("go:")) tdShipGo(id.slice(3));
  else if (id === "pc") { tdFromShip = true; tdCloseShip(false); tdOpenLobby("informatic"); }
  else if (id === "bag") { tdFromShip = true; tdCloseShip(false); tdOpenLobby("forestal"); }
  else if (id.startsWith("plant:")) tdShipInfo(SHIP_PLANTS[id.slice(6)]);
  else if (id.startsWith("case:")) { const p = TD_PLANETS.find(x => x.id === id.slice(5)), m = td.a2.taken[p.id]?.[tdA2Room()];
    tdShipInfo(m ? { name: `Vitrina · ${p.name}`, sci: TD_DEFENDERS[m].name, text: [`El que et vas endur ${p.id === "terra" ? "de la Terra" : `de ${p.name}`}.`, TD_DEFENDERS[m].desc] }
      : { name: "Vitrina buida", sci: p.hidden ? "???" : p.name, text: ["Quan n'isques, ací s'exposarà el que t'endus d'aquell planeta."] }); }
  else if (id === "exit") tdCloseShip();
  else if (id === "cat") { const c = document.querySelector("#ship-scene .sh-cat"); c?.classList.remove("purr"); void c?.getBBox(); c?.classList.add("purr"); toast("🐈 Mrrrr… (la gata també ha vingut)", ""); }
  else if (id === "lock") toast("🔒 Esta porta encara no s'obri", "bad");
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
