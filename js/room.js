// ===== HABITACIÓ: PANTALLA D'INICI =====
// L'habitació de l'estudiant, dibuixada en perspectiva (tools/habitacio.js → js/data/room-art.js). No hi ha menús:
// cada objecte porta a un joc d'estudi.
//   placa L penjada a la paret → DGT (autoescola) · motxilla → sala del joc d'estudi (js/td/lobby.js)
// Des de la DGT es torna ací per la porta d'eixida. Mentre s'està ací, l'autoescola està parada (js/main.js).
const roomOpen = () => !$("room").hidden;
// On s'està ara (habitació, DGT, carretera o una sala d'estudi), per a tornar-hi en recarregar (F5). Només dura la pestanya.
const PLACE_KEY = "estudi-lloc";
function setPlace(place) { try { sessionStorage.setItem(PLACE_KEY, place); } catch {} }
function getPlace() { try { return sessionStorage.getItem(PLACE_KEY); } catch { return null; } }

function openRoom() {
  if (hubOpen()) closeHub();
  $("room").hidden = false;
  document.body.classList.add("room-open");
  setPlace("room");
  renderRoom();
  // la finestra només es pot tocar quan ja es pot viatjar (abans, cap pista)
  const sp = tdA2Open();
  document.querySelectorAll('[data-room="space"]').forEach(b => { b.hidden = !sp; b.style.display = sp ? "" : "none"; });
  $("room-art-space")?.classList.toggle("hub-art", sp);
}
function closeRoom() {
  $("room").hidden = true;
  document.body.classList.remove("room-open");
}

function openSettings() {
  $("settings-dialog").hidden = false;
  $("settings-body").innerHTML = cloudSettingsHtml();
}
function goRoomSpot(name) {
  if (name === "dgt") {
    // l'autoescola és de la parella: qui no hi pot jugar, la mira (js/cloud.js)
    if (cloudWho() && !cloudCanWrite("autoescola") && !cloudViewing("autoescola")) { cloudVisitAutoescola(); return; }
    closeRoom(); openHub(); return;
  }
  if (name === "settings") { openSettings(); return; }                // la vitrina: ajustos
  if (name === "space") { if (tdA2Open()) tdOpenSpace(); return; }     // la finestra: el sistema solar (acte 2)
  if (name === "study" || name === "forestal") tdFromShip = false;     // s'hi entra des de l'habitació: s'hi torna
  if (name === "study") { closeRoom(); tdOpenLobby("informatic"); }     // l'ordinador: sala d'estudi d'Informàtica
  if (name === "forestal") { closeRoom(); tdOpenLobby("forestal"); }  // la motxilla: sala del bosc de Forestal
}

// El dibuix no canvia: es pinta una vegada. Com a la DGT, la zona de toc de cada punt va al final, damunt de tot.
function renderRoom() {
  if ($("room-scene").firstChild) return;
  const spots = [];
  const layers = ROOM_ART.layers.map(l => {
    if (!l.spot) return l.svg;
    const [x, y, w, h] = l.hit;
    spots.push(`<rect class="hub-hit" data-room="${l.spot}" tabindex="0" role="button" aria-label="${l.title}"
      x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"><title>${l.title}</title></rect>`);
    return `<g class="hub-art" id="room-art-${l.spot}">${l.svg}</g>`;
  }).join("");
  $("room-scene").innerHTML = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" aria-label="La meua habitació"><defs>${ROOM_ART.defs}</defs>${layers}${spots.join("")}</svg>`;
}

function initRoom() {
  const activate = ev => {
    const spot = ev.target.closest("[data-room]");
    if (spot) goRoomSpot(spot.dataset.room);
  };
  $("room-scene").addEventListener("click", activate);
  $("room-actions").addEventListener("click", activate);
  $("room-scene").addEventListener("keydown", ev => {
    if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); activate(ev); }
  });
  const highlight = (ev, on) => {
    const spot = ev.target.closest?.(".hub-hit");
    if (spot) $(`room-art-${spot.dataset.room}`)?.classList.toggle("hot", on);
  };
  for (const [type, on] of [["pointerover", true], ["pointerout", false], ["focusin", true], ["focusout", false]])
    $("room-scene").addEventListener(type, ev => highlight(ev, on));
}
