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
const TD_SHIP_BTN = { pc: "💻 Informàtica", bag: "🎒 Forestal", cat: "🐈 La gata", exit: "🪐 Mapa", lock: "🔒 Tancada" };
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
  const layers = R.layers.map((l, i) => {
    if (!l.spot) return l.svg + (R.slotsAt === i + 1 ? "%TROPHIES%" : "");
    const [x, y, w, h] = l.hit;
    hits.push(`<rect class="hub-hit${l.spot === "lock" ? " locked" : ""}" data-shipspot="${l.spot}" data-art="${i}" tabindex="0" role="button" aria-label="${l.title}" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"><title>${l.title}</title></rect>`);
    return `<g class="hub-art" id="ship-art-${i}">${l.svg}</g>`;
  }).join("");
  // sala de trofeus: les Matrícules d'Honor que tens, als prestatges
  const mh = R.slots ? Object.keys(TD_DEFENDERS).filter(id => TD_DEFENDERS[id].rar === "mh" && td.owned[id]).slice(0, R.slots.length) : [];
  const trophies = mh.map((id, i) => { const [x, y, w] = R.slots[i]; return tdCreatureSvg(id).replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${w}" `); }).join("");
  $("ship-scene").innerHTML = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" aria-label="${R.name}"><defs>${SHIP_ART.defs}</defs>${layers.replace("%TROPHIES%", trophies)}${hits.join("")}</svg>`;
  $("ship-scene").classList.remove("sh-in"); void $("ship-scene").offsetWidth; $("ship-scene").classList.add("sh-in"); // entrar per la porta
  // al mòbil: els mateixos punts, en botons
  $("ship-actions").innerHTML = R.layers.filter(l => l.spot).map(l => `<button data-shipspot="${l.spot}">${l.spot.startsWith("go:") ? `🚪<span>${SHIP_ART.rooms[l.spot.slice(3)].name}</span>` : TD_SHIP_BTN[l.spot].replace(" ", "<span>") + "</span>"}</button>`).join("");
}
function tdCloseShip(toMap = true) {
  $("ship").hidden = true;
  document.body.classList.remove("ship-open");
  if (toMap) tdOpenSpace();
}
function tdShipSpot(id) {
  if (id.startsWith("go:")) tdShipGo(id.slice(3));
  else if (id === "pc") { tdCloseShip(false); tdOpenLobby("informatic"); }
  else if (id === "bag") { tdCloseShip(false); tdOpenLobby("forestal"); }
  else if (id === "exit") tdCloseShip();
  else if (id === "cat") { const c = document.querySelector("#ship-scene .sh-cat"); c?.classList.remove("purr"); void c?.getBBox(); c?.classList.add("purr"); toast("🐈 Mrrrr… (la gata també ha vingut)", ""); }
  else if (id === "lock") toast("🔒 Esta porta encara no s'obri", "bad");
}
function initTdShip() {
  const act = ev => { const s = ev.target.closest("[data-shipspot]"); if (s) tdShipSpot(s.dataset.shipspot); };
  $("ship").addEventListener("click", act);
  $("ship").addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { if (ev.target.closest("[data-shipspot]")) { ev.preventDefault(); act(ev); } } else if (ev.key === "Escape") tdCloseShip(); });
  const hot = (ev, on) => { const h = ev.target.closest?.(".hub-hit"); if (h) $(`ship-art-${h.dataset.art}`)?.classList.toggle("hot", on); };
  for (const [type, on] of [["pointerover", true], ["pointerout", false], ["focusin", true], ["focusout", false]]) $("ship-scene").addEventListener(type, ev => hot(ev, on));
}
