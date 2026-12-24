// ===== INICI =====
// Últim script: carrega la partida, connecta els botons i arranca el bucle.

state = load() || newState();
recomputeStats();
grantStartingLevels();
if (!state.enemy) state.enemy = makeEnemy(state.level);
else refreshEnemyStats(state.enemy, state.level); // per si el balanç ha canviat des que es va guardar

// Diari (compendi): triar un enemic de l'índex, passar pàgina o tornar a l'índex (mòbil)
$("bestiary-list").addEventListener("click", ev => {
  const page = ev.target.closest("[data-page]");
  if (page) { bestiaryPage = Number(page.dataset.page); renderBestiary(); return; }
  if (ev.target.closest("[data-back]")) { openBeast = null; renderBestiary(); return; }
  const beast = ev.target.closest(".beast");
  if (!beast) return;
  openBeast = beast.dataset.name;
  renderBestiary();
});

// ----- Velocitat del combat (×1 / ×2): preferència de cada jugador, es guarda a banda de la partida -----
const SPEED_KEY = "autoescuela-speed";
let gameSpeed = 1;
try { gameSpeed = localStorage.getItem(SPEED_KEY) === "2" ? 2 : 1; } catch {}
function setGameSpeed(speed) {
  gameSpeed = speed;
  const btn = $("btn-speed");
  btn.innerHTML = speed === 2 ? "⏩<span> ×2</span>" : "▶<span> ×1</span>";
  btn.setAttribute("aria-pressed", speed === 2);
  btn.classList.toggle("on", speed === 2);
  btn.title = speed === 2 ? "Velocitat del combat: ×2 (toca per a tornar a ×1)" : "Velocitat del combat: ×1 (toca per a anar a ×2)";
  try { localStorage.setItem(SPEED_KEY, String(speed)); } catch {}
}
$("btn-speed").addEventListener("click", () => setGameSpeed(gameSpeed === 2 ? 1 : 2));
setGameSpeed(gameSpeed);

// ----- Botons -----
$("btn-shop-buy").addEventListener("click", buyCoins);
$("btn-exam-start").addEventListener("click", startExam);
$("btn-exam-retry").addEventListener("click", closeAfterFail);
$("btn-exam-submit").addEventListener("click", submitExam);
$("btn-exam-continue").addEventListener("click", continueAfterExam);

for (const id of ["player", "enemy"]) {
  $(id).addEventListener("animationend", ev => {
    if (ev.animationName === "shake") $(id).classList.remove("hit");
  });
}

pruneBackups(); // (les còpies de seguretat velles, fora)

// ----- Guardat periòdic i en tancar/amagar la pestanya -----
setInterval(save, 5000);
window.addEventListener("pagehide", save);
window.addEventListener("beforeunload", save);
document.addEventListener("visibilitychange", () => { if (document.hidden) save(); });

// ----- Bucle principal -----
let last = performance.now();
function loop(now) {
  const dt = Math.min((now - last) / 1000, 1);
  last = now;
  // a l'habitació i al joc d'estudi l'autoescola està parada: ni combat ni pintat (no gasta recursos i en tornar seguix on estava)
  // i fora de la Terra (la nau i el mapa del sistema solar, acte 2) tampoc no corre en segon pla
  if (!document.body.classList.contains("auto-on") || roomOpen() || tdOpen() || document.body.classList.contains("ship-open") || document.body.classList.contains("space-open")) { requestAnimationFrame(loop); return; }
  if (!examOpen()) update(dt * CONFIG.debug.speed * gameSpeed); // el combat es para mentre hi ha examen
  render();
  requestAnimationFrame(loop);

}

initInventory();
initHub();
initRoom();
initTdLobby();
initTdBattle();
initTdSpace();
checkItemRewards(false); // partides d'abans: si ja havien derrotat un cap que dona equipament, el reben ara
initDevConsole();
initTdDev();
renderUpgrades();
renderTestPanel();
renderShop();
if (state.examPending && CONFIG.debug.autoPassExams) skipExam();
const lastPlace = getPlace(); // on s'estava abans de recarregar (openRoom ho sobreescriu)
if (state.examPending) { setPlace("carretera"); showExamIntro(); } // l'examen pendent no es pot evitar recarregant (és de l'autoescola)
else { openRoom(); if (!lastPlace || lastPlace === "room") toast("🏠 Benvingut a casa!"); } // s'entra per l'habitació (o on s'estava, més avall)
initCloud(); // qui eres, guardar i baixar del núvol, mode visita (js/cloud.js)
setTimeout(() => { if (cloudWho() && (localStorage.getItem("estudi-proves-copiat") || !navigator.onLine)) tdDevTot(); }, 400); // en local, tot desbloquejat de sèrie (js/td/dev.js)
if (sessionStorage.getItem("estudi-visita-obrir") === "dgt") { sessionStorage.removeItem("estudi-visita-obrir"); if (!state.examPending) { closeRoom(); openHub(); } }
else if (!state.examPending) restorePlace(lastPlace);
// En recarregar (F5) es torna on s'estava: la DGT, la carretera o la sala d'Informàtica o de Forestal. L'autoescola de
// l'altra persona no es reobri sola (seria una visita: s'hi entra des de l'habitació).
function restorePlace(place) {
  const auto = place === "dgt" || place === "carretera";
  if (auto && cloudWho() && !cloudCanWrite("autoescola") && !cloudViewing("autoescola")) return;
  if (auto) { closeRoom(); if (place === "dgt") openHub(); else setPlace("carretera"); }
  // les sales d'estudi (també les de l'Abisme), la nau i el mapa de l'espai (acte 2) només si l'acte 2 continua obert
  else if (place?.startsWith("td-")) { const [room, from] = place.slice(3).split("@");
    if (!TD_ROOMS[room] || (TD_MODE_BASE[room] || from === "nau") && !tdA2Open()) return;
    tdFromShip = from === "nau"; tdOnEarth = !tdFromShip; tdOpenLobby(room); }
  else if (place?.startsWith("nau:") && tdA2Open()) { closeRoom(); tdOpenShip(place.slice(4)); }
  else if (place === "espai" && tdA2Open()) tdOpenSpace();
}
requestAnimationFrame(loop);

// Pantalles d'ordinador menudes: tot s'encongix a la vegada (zoom), com si es fera Ctrl − (el mòbil i la tauleta, no)
function fitZoom() {
  const desk = innerWidth > 700 && !matchMedia("(pointer: coarse)").matches;
  const z = desk ? Math.max(0.62, Math.min(1, innerWidth / 1380, innerHeight / 820)) : 1;
  document.documentElement.style.zoom = z < 0.99 ? z.toFixed(3) : "";
}
fitZoom();
addEventListener("resize", fitZoom);
// Pantalla completa (sense la barra del navegador): un botó a cada barra de dalt
if (document.fullscreenEnabled) {
  for (const bar of document.querySelectorAll(".hub-top, .tdb-top")) {
    const b = document.createElement("button");
    b.className = "secondary small fs-btn";
    b.addEventListener("click", () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}));
    bar.append(b);
  }
  const fsLabel = () => document.querySelectorAll(".fs-btn").forEach(b => { const on = !!document.fullscreenElement; b.textContent = on ? "🗗" : "⛶"; b.title = on ? "Eixir de la pantalla completa" : "Pantalla completa"; b.setAttribute("aria-label", b.title); });
  document.addEventListener("fullscreenchange", fsLabel);
  fsLabel();
}
