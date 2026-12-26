// ===== ESTUDI: EL CINE DE LA NAU (23/12, ho va demanar Marc) =====
// Una sala de la nau (tools/nau.js) per a tornar a vore les animacions que ja has vist: els còmics dels Cors, les invocacions
// mítiques, les fusions i les gemmes. No guarda res: el que s'ha vist es dedueix de la partida. L'escenari (#td-cine) té les
// cortines i, a dins, la mateixa animació de sempre (lobby.js, act2.js, cerimonia.js). Estils: td/19-cerimonia.css
const TD_CINE = { comics: ["📖", "Còmics"], mitics: ["🌟", "Mítiques"], fusions: ["🎓", "Fusions"], uniques: ["🎁", "Úniques"], gemmes: ["💎", "Gemmes"] };
let tdCineTab = "comics";
const tdCineTot = typeof DEV_ENABLED !== "undefined" && DEV_ENABLED; // (en mode desenvolupador ixen totes, de les dues carreres, vistes o no)
// les pel·lícules de cada secció: { id, name, art, seen, play }. A la cartellera només ixen les vistes. Només les de la carrera de qui juga
function tdCineList(tab) {
  const room = tdA2Room(), mine = id => (tdCineTot || tdBase(tdModeOf(id)) === room) && TD_ART[id] && (tdGlacOn() || tdPlanetOf(tdModeOf(id)) !== "glacera");
  const byPlace = (a, b) => tdShipPlace(a) - tdShipPlace(b);
  if (tab === "comics") return tdComicKeys().filter(k => { const pl = tdComicPl(k); if ((TD_COMICS[k].npc || TD_COMICS[k].estacio) && !tdEstacioOn()) return false; if (tdCineTot) return true; if (TD_COMICS[k].quan) return !!td.comics[k]; return pl === "glacera" && !tdGlacOn() ? false : TD_A2_PLANETS[pl] ? tdA2Unlocked(pl) || tdHeartHave(pl) : true; }).map(k => ({ id: k, name: TD_COMICS[k].title, where: tdComicPl(k), art: TD_COMICS[k].part ? cmThumb(k) : `<svg viewBox="-60 -60 120 120" aria-hidden="true">${cmIds(tdHeartSvg(k))}</svg>`, seen: !!td.comics[k] || (!!TD_COMICS[k].part && !TD_COMICS[k].quan && tdComicOver(k)), play: () => tdComicOpen(k) })); // (els capítols d'un planeta ja acabat, tots)
  if (tab === "mitics") return Object.keys(TD_DEFENDERS).filter(id => TD_DEFENDERS[id].rar === "mitic" && mine(id)).sort(byPlace).map(id => ({ id, name: TD_DEFENDERS[id].name, where: tdPlanetOf(tdModeOf(id)), art: tdCreatureSvg(id), seen: tdKnown(id) || !!TD_MERGED[id], play: () => tdCineStage((host, done) => {
    const box = $("td-summon"), home = box.parentNode, next = box.nextSibling; host.append(box); tdReveal([{ id, stars: 1, after: () => { home.insertBefore(box, next); done(); } }]); }) }));
  if (tab === "uniques") return Object.keys(TD_DEFENDERS).filter(id => tdUniq(id) && TD_MUNTES[id] && (!TD_DEFENDERS[id].estacio || tdEstacioOn() || td.owned[id])).map(id => ({ id, name: TD_DEFENDERS[id].name, where: "", art: tdCreatureSvg(id), seen: !!td.owned[id] || (["tio", "estrellareis"].includes(id) && !!td.owned.tioreis), play: () => tdCineStage((host, done) => {
    const box = $("td-summon"), home = box.parentNode, next = box.nextSibling; host.append(box); tdReveal([{ id, stars: 5, after: () => { home.insertBefore(box, next); done(); } }]); }) })); // (24/12) els regals, el premi i la seua fusió
  if (tab === "fusions") return Object.keys(TD_FORGE).filter(id => TD_DEFENDERS[id]?.rar === "mh" && mine(id)).sort(byPlace).map(id => ({ id, name: TD_DEFENDERS[id].name, where: tdPlanetOf(tdModeOf(id)), art: tdCreatureSvg(id), seen: tdKnown(id), play: () => tdCineStage((host, done) => tdForgeAnim(id, { host, done })) }));
  if (tdCineTot) return Object.keys(TD_A2_GEM).flatMap(pl => Object.keys(TD_FORGE).filter(id => TD_DEFENDERS[id]?.rar === "mh" && TD_ART[id] && tdPlanetOf(tdModeOf(id)) === TD_A2_PLANETS[pl].prev).map(id => { const mode = TD_A2_PLANETS[pl].rooms[tdBase(tdModeOf(id))], name = ({ abisme: TD_MH_ABYSS, metropoli: TD_MH_METRO_DATA, glacera: TD_MH_GLAC_DATA })[pl][id]?.name || TD_DEFENDERS[id].name;
    return { id, name, where: pl, art: tdFormSvg(id, 4), seen: true, play: () => tdCineStage((host, done) => tdImbueShow(id, mode, done, name)) }; }));
  return Object.keys(TD_A2_GEM).filter(tdA2Unlocked).map(pl => { const mode = TD_A2_PLANETS[pl].rooms[room], id = tdA2Carry(room, pl), form = id && (TD_MH_GLAC_DATA[id]?.name || TD_MH_METRO_DATA[id]?.name || TD_MH_ABYSS[id]?.name || TD_DEFENDERS[id].name);
    return { id: pl, name: form || TD_A2_GEM[pl].name, where: pl, art: id ? tdFormSvg(id, 4) : "", seen: !!(id && td.a2?.imbued?.[mode]), play: () => tdCineStage((host, done) => tdImbueShow(id, mode, done, form)) }; });
}
// (les Matrícules, amb la forma de la Terra mentre s'és al cine, com al grimori de la nau)
const tdCineWith = fn => { const keep = tdRoom; tdRoom = tdA2Room(); tdMhApply(); try { return fn(); } finally { tdRoom = keep; tdMhApply(); } };
function tdCineOpen(tab = tdCineTab) {
  tdCineTab = TD_CINE[tab] ? tab : "comics";
  const L = tdCineSeen(), box = $("ship-info");
  box.innerHTML = `<div class="td-card cine-card" role="dialog" aria-label="La cartellera del cine"><button class="small secondary hub-card-close" data-shipinfo="close" aria-label="Tancar">✕</button>
    <h3>🎬 La cartellera</h3><div class="td-tabs cine-tabs">${Object.entries(TD_CINE).map(([k, [ic, n]]) => `<button class="td-tab${k === tdCineTab ? " on" : ""}" data-cinetab="${k}" aria-pressed="${k === tdCineTab}">${ic} ${n}</button>`).join("")}</div>
    <p class="muted cine-n">${L.length ? "Tria'n una i s'apaguen els llums." : "Encara no n'has vist cap. Quan en veges una, la podràs repetir ací."}</p>
    <div class="cine-grid">${L.map((m, i) => `<button class="cine-film" data-cine="${i}"><span class="cine-art">${m.art}</span><b>${m.name}</b><small>${m.where ? `${tdPlanetIcon(m.where)} ${tdPlanetName(m.where)}` : "🎁 Única"}</small></button>`).join("")}</div></div>`;
  box.hidden = false;
}
const tdCineSeen = () => tdCineWith(() => tdCineList(tdCineTab)).filter(m => m.seen || tdCineTot);
function tdCinePlay(i) { tdCineSeen()[i]?.play(); }
// l'escenari: s'apaguen els llums, s'obrin les cortines i, en acabar, es tanquen
function tdCineStage(run) {
  const old = document.getElementById("td-cine"); if (old && !old.classList.contains("eixida")) return; old?.remove(); // (si encara s'obrien les cortines d'eixida, comença la nova)
  const el = document.createElement("div"), keep = tdRoom, calm = matchMedia("(prefers-reduced-motion: reduce)").matches; el.id = "td-cine"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Sessió de cine");
  el.innerHTML = `<div class="cine-host"></div><div class="cine-cort l"></div><div class="cine-cort r"></div>`; document.body.append(el);
  tdRoom = tdA2Room(); tdMhApply();
  // en acabar: les cortines es tanquen damunt de la pantalla en negre; ja tancades, darrere es posa la cartellera, i es tornen a obrir
  const done = () => { el.classList.remove("obert"); el.classList.add("fi"); setTimeout(() => { el.classList.add("eixida"); tdRoom = keep; tdMhApply(); tdCineOpen(); void el.offsetWidth; setTimeout(() => el.classList.add("obert"), calm ? 0 : 180); setTimeout(() => el.remove(), calm ? 0 : 1000); }, calm ? 0 : 800); };
  setTimeout(() => { el.classList.add("obert"); run(el.querySelector(".cine-host"), done); }, calm ? 0 : 750);
}
document.addEventListener("click", ev => { const t = ev.target.closest?.("#ship-info [data-cinetab], #ship-info [data-cine]"); if (!t) return; if (t.dataset.cinetab) tdCineOpen(t.dataset.cinetab); else tdCinePlay(+t.dataset.cine); });
