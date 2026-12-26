// ===== NAVEGACIÓ: el botó arrere del mòbil i els fons en pausa (23/12, ho va triar Marc) =====
// · El botó (o el gest) d'arrere tanca el que hi ha obert davant de tot (NAV, de dalt a baix) i, si no hi ha res obert, torna al
//   lloc d'abans. Només a l'habitació, on no queda res per tancar, ix del joc.
// · Amb una finestra oberta, l'escena de darrere es queda quieta (body.fons-quiet): eren unes 70 animacions que quasi no es
//   veien. Són només adorns de CSS: el combat, el maná i el saber van pel seu compte i continuen igual.
const navEl = id => { const e = document.getElementById(id); return e && e.ownerDocument === document && !e.hidden ? e : null; };
const navEsc = e => e.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
// [què hi ha obert, com es tanca]. El primer que es troba és el que es tanca
const NAV = [
  [() => navEl("td-comic"), () => tdComicClose()],
  [() => navEl("td-dialeg"), () => tdDialegTanca()],
  [() => navEl("td-mini"), () => tdMiniTanca(false)],
  [() => navEl("tde-caixa"), () => navEl("tde-caixa").remove()],
  [() => navEl("td-cine") || document.querySelector(".td-imbue"), () => {}], // (una animació: s'acaba sola)
  [() => navEl("suit-dialog"), navEsc],
  [() => navEl("notes-dialog"), () => tdNotesClose()],
  [() => navEl("td-summon"), () => tdsClose()],
  [() => navEl("settings-dialog"), () => $("settings-close").click()],
  [() => inventoryOpen(), () => closeInventory()],
  [() => navEl("ship-info") || navEl("td-rooms-pop"), e => { e.hidden = true; }],
  [() => navEl("xmas-camp"), () => { const mon = $("xmas-camp").classList.contains("mon"); tdXmasCampClose(); if (mon) tdXmasMonOpen(); }],
  [() => navEl("xmas") && navEl("xmas-info"), e => { e.hidden = true; }],
  [() => navEl("td-lobby") && navEl("td-dialog"), () => tdClosePanel()],
  [() => navEl("hub") && navEl("hub-dialog"), () => closeHubPanel()],
  [() => navEl("td-battle") && (navEl("tdb-bestiary") || navEl("tdb-statsbox")), e => { e.hidden = true; }],
  [() => navEl("td-battle") && navEl("tdb-end"), () => $("tdb-end-lobby").click()],
  [() => navEl("td-battle") && tdb && (navEl("tdb-deck") || navEl("tdb-panel")), () => tdbCloseBottom()],
  [() => navEl("td-battle"), () => $("tdb-exit").click()], // (el combat continua en segon pla)
  [() => navEl("td-lobby"), () => tdSpot("exit")],
  [() => navEl("ship"), () => { if (tdShipRoom === "control") tdGoEarth(); else tdShipGo("control"); }] /* (el mapa torna a la nau: si la nau tornara al mapa, no s'eixiria mai) */,
  [() => navEl("space"), () => tdCloseSpace()],
  [() => navEl("xmas"), () => tdCloseXmas()],
  [() => navEl("hub"), () => openHubPanel("exit")],
  [() => !navEl("room") && !navEl("who-dialog") && document.body.classList.contains("auto-on"), () => openHub()], // (la carretera)
];
const NAV_FINESTRES = 13; // les primeres són finestres damunt d'una escena; la resta, llocs
const navTop = () => { for (let i = 0; i < NAV.length; i++) { const e = NAV[i][0](); if (e) return { i, e }; } return null; };
function navBack() { const t = navTop(); if (!t) return false; NAV[t.i][1](t.e); return true; }

// Chrome d'Android té una manera pròpia (CloseWatcher); als altres, una entrada de més a l'historial, que és la que es gasta
let navWatch = null, navArmed = false;
const navNatiu = "CloseWatcher" in window && /Android/.test(navigator.userAgent);
function navArm() {
  const t = navTop();
  if (navNatiu) {
    if (t && !navWatch) { const w = navWatch = new CloseWatcher(); w.onclose = () => { if (navWatch !== w) return; navWatch = null; navBack(); navSync(); }; }
    else if (!t && navWatch) { const w = navWatch; navWatch = null; w.destroy(); }
  } else if (t && !navArmed && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) { navArmed = true; history.pushState({ nav: 1 }, ""); }
}
addEventListener("popstate", () => {
  if (navNatiu) return;
  navArmed = false;
  if (navBack()) navSync(); else history.back(); // (res per a tancar: ix de veritat)
});

// els fons: es paren amb una finestra davant (CSS) i també els dibuixos amb animacions pròpies (SMIL)
let navQuiet = false;
function navFons() {
  const t = navTop(), quiet = !!t && t.i < NAV_FINESTRES; if (quiet === navQuiet) return;
  navQuiet = quiet; document.body.classList.toggle("fons-quiet", quiet);
  document.querySelectorAll("#td-lobby-scene svg, #ship-scene svg, #hub-scene svg, #room-scene svg, #xmas-scene svg").forEach(s => { if (!s.ownerSVGElement) quiet ? s.pauseAnimations?.() : s.unpauseAnimations?.(); });
}
let navT = 0;
const navSync = () => { if (!navT) navT = setTimeout(() => { navT = 0; navFons(); navArm(); }, 0); };
{ // s'assabenta de tot el que s'obri i es tanca
  const mira = e => mo.observe(e, { attributes: true, attributeFilter: ["hidden"] });
  const mo = new MutationObserver(L => { for (const m of L) for (const n of m.addedNodes) if (n.id === "notes-dialog") mira(n); navSync(); }), ids = ["room", "space", "ship", "ship-info", "xmas", "xmas-info", "td-lobby", "td-dialog", "td-summon", "td-rooms-pop", "td-battle", "tdb-deck", "tdb-panel", "tdb-end", "tdb-bestiary", "tdb-statsbox", "hub", "hub-dialog", "settings-dialog", "who-dialog"];
  for (const id of ids) { const e = document.getElementById(id); if (e) mira(e); }
  mo.observe(document.body, { childList: true }); mo.observe($("xmas"), { childList: true });
  addEventListener("click", navSync); // (la primera vegada que es toca, ja es pot posar l'entrada a l'historial)
  addEventListener("load", navSync);
}
