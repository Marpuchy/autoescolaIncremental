// ===== HABITACIÓ: PANTALLA D'INICI =====
// L'habitació de l'estudiant, dibuixada en perspectiva (tools/habitacio.js → js/data/room-art.js). No hi ha menús:
// cada objecte porta a un joc d'estudi.
//   placa L penjada a la paret → DGT (autoescola) · motxilla → sala del joc d'estudi (js/td/lobby.js)
// Des de la DGT es torna ací per la porta d'eixida. Mentre s'està ací, l'autoescola està parada (js/main.js).
const roomOpen = () => !$("room").hidden;
// On s'està ara (habitació, DGT, carretera o una sala d'estudi), per a tornar-hi en recarregar (F5). Només dura la pestanya.
const PLACE_KEY = "estudi-lloc";
// on s'està; l'autoescola només es veu i corre dins de la L (la DGT o la carretera): a la resta, ni un moment (auto-on)
function setPlace(place) { try { sessionStorage.setItem(PLACE_KEY, place); } catch {} document.body.classList.toggle("auto-on", place === "dgt" || place === "carretera"); }
function getPlace() { try { return sessionStorage.getItem(PLACE_KEY); } catch { return null; } }

function openRoom() {
  if (hubOpen()) closeHub();
  $("room").hidden = false;
  document.body.classList.add("room-open");
  setPlace("room"); if (typeof tdOnEarth !== "undefined") tdOnEarth = true; // (de l'habitació, les sales tornen ací)
  renderRoom();
  // la finestra només es pot tocar quan ja es pot viatjar (abans, cap pista)
  const sp = tdA2Open();
  document.querySelectorAll('[data-room="space"]').forEach(b => { b.hidden = !sp; b.style.display = sp ? "" : "none"; });
  $("room-art-space")?.classList.toggle("hub-art", sp);
  // acte 2: per la finestra es veu la nau, esperant fora; fins que eixes de la Terra, la finestra (i el botó) brillen
  const ready = sp && typeof tdA2Carry === "function" && !tdA2Carry(tdA2Room());
  roomShip(sp);
  if (typeof tdXmasRoom === "function") tdXmasRoom(); // (Nadal: la trampilla del terra)
  $("room-art-space")?.classList.toggle("room-news", ready);
  document.querySelectorAll('button[data-room="space"]').forEach(b => b.classList.toggle("room-news", ready));
}
// la nau, aparcada fora, dins del vidre de la finestra (retallada a la finestra)
function roomShip(on) {
  const g = $("room-art-space"); if (!g) return;
  g.querySelector(".room-ship")?.remove();
  const L = ROOM_ART.layers.find(l => l.spot === "space");
  if (!on || !L) return;
  const [x, y, w, h] = L.hit, cx = x + w * 0.55, cy = y + h * 0.42, k = w / 420;
  const s = document.createElementNS("http://www.w3.org/2000/svg", "g");
  s.setAttribute("class", "room-ship");
  s.innerHTML = `<defs><clipPath id="room-ship-clip"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#room-ship-clip)">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0a1a3a" opacity="0.35"/>
    <g class="room-ship-fly" transform="translate(${cx} ${cy}) scale(${k}) rotate(-8)"><ellipse rx="140" ry="80" fill="#f2c200" opacity="0.12"/>
      <path d="M-80 0 Q-70 -32 -30 -36 H60 L90 -26 V26 L60 36 H-30 Q-70 32 -80 0 Z" fill="#c8d0dc" stroke="#6b7480" stroke-width="4"/>
      <path d="M-30 -36 V36 M20 -36 V36" stroke="#8a94a4" stroke-width="3"/>${[-50, -5, 40].map(xx => `<circle cx="${xx}" cy="-8" r="8" fill="#4ad8ff" stroke="#2b313b" stroke-width="2"/>`).join("")}
      <rect x="90" y="-22" width="16" height="14" fill="#6b7480"/><rect x="90" y="8" width="16" height="14" fill="#6b7480"/>
      <path class="tdsp-ship-fire" d="M106 -15 l30 0 -30 6 Z M106 15 l30 0 -30 6 Z" fill="#ff8a1f"/><circle class="tdsp-ship-led" cx="-60" cy="20" r="4" fill="#3cc46a"/></g></g>`;
  g.appendChild(s);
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
  if (name === "settings") { openSettings(); return; }
  if (name === "xmas") { if (typeof tdXmasOn === "function" && tdXmasOn()) tdOpenXmas(); return; } // (Nadal: la trampilla)                // la vitrina: ajustos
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
  $("room-scene").innerHTML = `<svg viewBox="${roomViewBox()}" preserveAspectRatio="xMidYMid meet" aria-label="La meua habitació"><defs>${ROOM_ART.defs}</defs>${layers}${spots.join("")}</svg>`;
}

// En el mòbil vertical el dibuix quedava al ~35 % de la pantalla: s'acosta al centre de l'habitació (les parets i el
// terra continuen fora del 1600×900, i el que es retalla dels costats és paret). Un 43 % més gran.
const roomViewBox = () => innerWidth < 700 && innerHeight > innerWidth ? "220 80 1120 760" : "0 0 1600 900";
addEventListener("resize", () => $("room-scene")?.querySelector("svg")?.setAttribute("viewBox", roomViewBox()));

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
