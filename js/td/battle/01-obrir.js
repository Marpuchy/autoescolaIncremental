// ===== ESTUDI: COMBAT · camí, impacte (game-feel), obrir i tancar, mons idle i vista (un tros de js/td/battle/: l'ordre dels <script> importa) =====
// ===== ESTUDI: COMBAT (tower defense) =====
// Les distraccions avancen pel camí cap al Cristall del Coneixement; les criatures, posades als buits, les ataquen.
// El maná (per a posar i potenciar criatures) és només l'inicial més el que deixa cada distracció en morir i saber (es queda en acabar, per a pujar-les de
// nivell a la sala). Del combat no ix mai res del gacha: els pergamins només venen d'estudiar.
// Coordenades del mapa: 1600 × 900. En pantalles verticals el mapa es gira (tdbS) però els dibuixos es queden drets.
const SVGNS = "http://www.w3.org/2000/svg";
let tdb = null; // combat en marxa
const tdBattleOpen = () => !!tdb && !$("td-battle").hidden && !(typeof tdPipWin !== "undefined" && tdPipWin); // (a la finestra flotant no compta: la pàgina és lliure, i l'autoescola hi corre)

// ---------------------------------------------------------------- camí
function tdbPath(points) {
  const segs = [];
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i];
    const len = Math.hypot(x1 - x0, y1 - y0);
    segs.push({ x0, y0, x1, y1, len, from: total });
    total += len;
  }
  return { segs, total, at(d) {
    d = Math.max(0, Math.min(d, total));
    let lo = 0, hi = segs.length - 1; // (el primer tram que acaba després de d: cerca binària, abans es recorria tot)
    while (lo < hi) { const m = (lo + hi) >> 1; if (d <= segs[m].from + segs[m].len) hi = m; else lo = m + 1; }
    const s = segs[lo];
    const t = (d - s.from) / s.len;
    return [s.x0 + (s.x1 - s.x0) * t, s.y0 + (s.y1 - s.y0) * t];
  } };
}
// Mapa → pantalla (vertical: girat 90°)
const tdbS = (x, y) => tdb.portrait ? [900 - y, x] : [x, y];
const tdbM = (sx, sy) => tdb.portrait ? [sy, 900 - sx] : [sx, sy]; // pantalla → mapa
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (parent) parent.appendChild(e);
  return e;
};

// Posa una classe d'animació CSS (i en lleva d'altres). Si ja la tenia, l'animació torna a començar: es lleva ara i es
// torna a posar al fotograma següent. Abans es feia «remove → getBoundingClientRect → add» (37 llocs), que obliga el
// navegador a recalcular tota la pàgina cada vegada: era el 6,5 % del temps de CPU del combat.
// (24/12, Marc) A ×2 i ×4, les animacions també van a ×2 i ×4: si no, una criatura disparava abans d'haver-se tornat a carregar. Als estils, tot el que
// dura alguna cosa al combat es dividix per --tv (1 fora del combat i a la demostració); ací, el mateix per a les esperes i les animacions del codi.
// El que ja es dividia pel seu compte (--ns, --sp, --uqs) es queda com estava
const tdbV = () => Math.max(1, tdb?.speed || 1), tdbT = (fn, ms) => setTimeout(fn, ms / tdbV());
function tdbVSet() { $("tdb-svg")?.style.setProperty("--tv", tdbV()); }
function tdbRestart(el, add, ...remove) {
  if (!el) return;
  const had = el.classList.contains(add);
  el.classList.remove(add, ...remove);
  if (had) requestAnimationFrame(() => el.classList.add(add)); else el.classList.add(add);
}
// Una peça que s'ha llançat torna a créixer (cls, en dur segons). Com tdbRestart, però amagada fins al fotograma següent, perquè no es veja
// sencera un instant (abans es llegia la posició per a obligar a reiniciar: recalculava la pàgina a cada tir)
function tdbRegrow(g, cls, dur) {
  g.style.animationDuration = `${(dur / tdbV()).toFixed(3)}s`;
  if (!g.classList.contains(cls)) { g.classList.add(cls); return; }
  g.classList.remove(cls); g.style.opacity = "0";
  requestAnimationFrame(() => { g.style.opacity = ""; g.classList.add(cls); });
}
// Molles: el dibuix de cada tir es construïx una vegada i després es copia (més barat que tornar a llegir l'HTML)
const TDB_TPL = new Map();
function tdbTpl(html) {
  let n = TDB_TPL.get(html);
  if (!n) { n = document.createElementNS(SVGNS, "g"); n.innerHTML = html; if (TDB_TPL.size > 400) TDB_TPL.clear(); TDB_TPL.set(html, n); }
  return n.cloneNode(true);
}
// Impacte (game-feel): amb la Web Animations API, sense classes ni recàlculs, només si es mira el combat i mai amb
// moviment reduït. Destell en rebre un colp, sacsejada del mapa (golpe al cristall, mort d'un cap) i pausa d'impacte.
const tdbCalm = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
const tdbJuiceOn = () => !tdbCalm?.matches && tdbSeen();
function tdbShakeMap(px, ms) {
  const m = $("tdb-map"); if (!m?.animate || !tdbJuiceOn()) return;
  m.animate([{ transform: "translate(0, 0)" }, { transform: `translate(${-px}px, ${px * 0.6}px)` }, { transform: `translate(${px * 0.8}px, ${-px * 0.7}px)` },
    { transform: `translate(${-px * 0.5}px, ${px * 0.4}px)` }, { transform: "translate(0, 0)" }], { duration: ms, easing: "ease-out" });
}
function tdbHitFlash(e) { // la distracció es posa blanca un moment (com a molt 8 vegades per segon cada una)
  const art = e.el?.firstElementChild; if (!art?.animate || !tdbJuiceOn() || tdb.time - (e.flashAt ?? -1) < 0.12) return;
  e.flashAt = tdb.time;
  art.animate([{ filter: "brightness(2.6) saturate(0.35)" }, { filter: "brightness(1)" }], { duration: 110, easing: "ease-out" });
}
function tdbCrystalHit() { // el cristall perd vida: destell roig i sacsejada curta
  const g = $("tdb-crystal"); if (!g?.animate || !tdbJuiceOn()) return;
  g.animate([{ filter: "brightness(1.9) sepia(1) saturate(7) hue-rotate(-45deg)" }, { filter: "none" }], { duration: 320, easing: "ease-out" });
  tdbShakeMap(4, 160);
}
function tdbBossImpact(e) { // cau un cap: pausa d'impacte de 60 ms, sacsejada més forta i esclat
  if (!tdbJuiceOn()) return;
  tdb.stopUntil = performance.now() + 60;
  tdbShakeMap(8, 300);
  const [x, y] = tdbS(...tdbPos(e)); tdbFx("blast", x, y - e.size * 0.45, "#fff", Math.max(90, e.size * 1.2));
}

// ---------------------------------------------------------------- obrir i tancar
// Botó de velocitat: ×1 / ×2, amb la que va marcada. Cada combat comença a ×1 (també el botó)
// ×4 quan el món ja ha arribat a l'onada 50; als nivells de l'Estació i de la primavera, que en tenen 30, des del principi (Marc, 30/12)
const tdbSpeeds = () => tdb?.idle && (tdb.world.secret || tdb.world.primavera || (td.worlds[tdb.world.id]?.best || 0) >= TD_IDLE.fastAt) ? [1, 2, 4] : [1, 2];
function tdbSpeedBtn() {
  const b = $("tdb-speed"), sp = tdbSpeeds(), cur = tdb?.speed || 1;
  b.innerHTML = sp.map(v => `<span class="${v === cur ? "sel" : ""}">${v === 1 ? "▶" : v === 2 ? "⏩" : "⏭"} ×${v}</span>`).join("");
  b.classList.toggle("on", cur > 1); tdbVSet();
  b.setAttribute("aria-pressed", cur > 1);
  b.title = `Velocitat ×${cur} (toca per a canviar-la)`;
}
// ---------------------------------------------------------------- mons idle (TD_IDLE): 100 onades que no es perden
// El progrés de cada món (td.worlds[id]): best, clears i run = { snap: com començava l'onada en marxa (per a repetir-la),
// tens: com començava l'última onada després d'un múltiple de 10 (per a tornar-hi) }. El combat continua encara que
// ixques de la pantalla (tdb es queda viu) i, amb el joc tancat, el temps es guarda i després va més ràpid (tdb.bank).
// Quan no es mira el combat (des de la sala o qualsevol altre lloc) es pinta el mínim: al portal, a poc a poc i només els
// números de dany; sense espurnes, raigs ni ànimes; i si no es veu enlloc, res de res (td.css pausa les animacions: body.tdb-away)
const tdbSeen = () => !$("td-battle").hidden;
// La còpia del joc que mostra el portal de la sala (lobby.js): dins d'un <defs> del mateix #tdb-svg, després de l'original
// (els estils són els mateixos, però els noms dels degradats i dels retalls en són uns altres: si els compartiren amb l'original, que està en una pantalla amagada,
// les capes que els usen es quedarien sense color)
const TDB_SNAP_REF = ["fill", "stroke", "clip-path", "mask", "filter", "href"].map(a => `[${a}*="#"]`).join();
function tdbSnapNoms(c) {
  const ids = new Set(); for (const n of c.querySelectorAll("[id]")) { ids.add(n.id); n.id += "-snap"; } if (!ids.size) return;
  for (const n of c.querySelectorAll(TDB_SNAP_REF)) for (const a of n.attributes) { const m = a.value.match(/^(?:url\()?#([^)]+)\)?$/); if (m && ids.has(m[1])) a.value = a.value.replace("#" + m[1], `#${m[1]}-snap`); }
}
function tdbPortalSnap() {
  const svg = $("tdb-svg"), play = $("tdb-play"); if (!svg || !play) return;
  let defs = svg.querySelector(":scope > defs.tdb-snap-defs");
  if (!defs) { defs = document.createElementNS("http://www.w3.org/2000/svg", "defs"); defs.setAttribute("class", "tdb-snap-defs"); svg.appendChild(defs); }
  const c = play.cloneNode(true); tdbSnapNoms(c); c.id = "tdb-play-snap";
  defs.replaceChildren(c);
}
const tdbPortalSeen = () => typeof tdLobbyOpen === "function" && tdLobbyOpen() && $("td-dialog").hidden && !document.getElementById("td-forge-show") && !!document.querySelector("#td-lobby-scene.portal-live"); // amb una finestra damunt, el portal no es veu
const tdbFxOn = () => tdbSeen(); // efectes (espurnes, raigs, ànimes, trossos): només amb el combat davant
const tdbViewing = () => typeof tdViewingOf !== "undefined" && !!tdViewingOf; // mirant la partida de l'altra persona: el combat espera
// (20/12) el planeta del combat (les Úniques fan el mal del planeta del món, encara que la pàgina siga en una altra sala)
const tdbPl = () => tdPlanetOf((tdb?.world.base || tdb?.world)?.mode);
const tdIdleWorld = w => !w.demo && TD_WORLDS.includes(w) && w.id !== 999;
const tdRun = id => td.worlds[id] || (td.worlds[id] = { best: 0, clears: 0 });
function tdWorldExtended(world) {
  if (!world.ext || world.extended) return world;
  const pre = world.ext.pre, pres = world.ext.pres; // pres: un tros nou per a cada camí (si entren per llocs diferents)
  return { ...world, path: world.path && [...(pre || pres[0]), ...world.path], paths: world.paths?.map((p, i) => [...(pres ? pres[i] : pre), ...p]), slots: [...world.slots, ...world.ext.slots], extended: true, base: world };
}
const tdWorldBosses = world => [...new Set(world.waves.flat().map(x => x[0]).filter(t => TD_ENEMIES[t]?.boss))];
const tdWorldTypes = world => [...new Set(world.waves.flat().map(x => x[0]).filter(t => TD_ENEMIES[t] && !TD_ENEMIES[t].boss && !TD_ENEMIES[t].hidden))];
const tdGiantTypes = world => tdWorldTypes(world).filter(t => !TD_ENEMIES[t].noGiant); // (noGiant: les massa ràpides, com el Patinet, no ixen gegants)
// Onada n d'un món: la plantilla de les 10 onades del món (sense els caps), cada vegada amb més distraccions; cada 10, una
// gegant; a la 30, 50, 70 i 100, els caps amb nom
const tdOnadesEscrites = w => !!((w.base || w).event || tdMonApart(w)); // els mons d'esdeveniment, els secrets de l'Estació i els de la primavera porten les onades escrites una a una
const tdWorldOnades = w => tdOnadesEscrites(w) ? (w.base || w).waves.length : TD_IDLE.waves;
function tdWaveSpec(world, n) {
  if (tdOnadesEscrites(world)) return (world.base || world).waves[n - 1].map(([t, c, g, k]) => [t, c, g, tdMonApart(world) && k || ""]);
  const I = TD_IDLE, src = world.base || world, T = src.waves[(n - 1) % src.waves.length].filter(([t]) => !TD_ENEMIES[t].boss);
  const grow = (1 + I.countGrow * (n - 1)) * (TD_DIFFICULTY.count || 1);
  const spec = (T.length ? T : src.waves[0]).map(([t, c, g]) => [t, Math.max(1, Math.round(c * grow)), +(g / Math.sqrt(grow)).toFixed(2), ""]);
  const bosses = tdWorldBosses(src);
  if (I.bossWaves[n]) for (const i of I.bossWaves[n]) spec.push([bosses[i] || bosses[0], 1, 3, n === I.waves ? "big" : ""]);
  else if (n % I.giantEvery === 0) { const types = tdGiantTypes(src); spec.push([types[(n / I.giantEvery) % types.length], 1, 1, "giant"]); }
  return spec;
}
// Vida de les distraccions a l'onada n: puja de pressa al principi i encara més al final (els caps, la meitat)
const tdIdleHp = (n, boss) => 1 + (boss ? 0.5 : 1) * (TD_IDLE.waveHp * (n - 1) + TD_IDLE.waveHp2 * (n - 1) ** 2);
const tdbWaveCount = () => tdb.idle && !tdOnadesEscrites(tdb.world) ? TD_IDLE.waves : tdb.world.waves.length;
const tdEventOver = w => !!w?.event && typeof TD_SB_EVENT === "undefined"; // (els esdeveniments només es juguen dins del seu iframe: nadal-camp.js)
const tdbMaxLives = () => Math.round((TD_BATTLE.lives + 3 * td.upgrades.vida) * (1 + tdArtBonus("crystal"))); // (la Closca de tortuga: +15 %)
const tdbWaveMana = n => Math.round((TD_IDLE.waveMana[0] + TD_IDLE.waveMana[1] * n + ((tdb?.world.base || tdb?.world)?.waveMana || 0)) * (1 + 0.08 * td.upgrades.mana + tdArtBonus("waveMana")));
// El saber guanyat passa a la partida (a cada onada, en perdre-la i en eixir)
function tdbBank() {
  if (!tdb?.idle || tdbViewing()) return;
  const s = Math.floor(tdb.saber);
  if (s > 0) { td.saber += s; tdb.saberTotal = (tdb.saberTotal || 0) + s; tdb.saber -= s; }
}
// Com comença l'onada: per a repetir-la si es perd (i, després de cada múltiple de 10, per a poder-hi tornar)
function tdbSnap() {
  const run = tdRun(tdb.world.id), snap = { wave: tdb.wave, mana: Math.floor(tdb.mana),
    towers: Object.values(tdb.towers).map(t => [t.slot, t.realId || t.id, t.up, t.spent]), ...(tdb.dbl ? { dbl: true } : {}), ...(tdb.up5 ? { up5: true } : {}), ...(tdb.nolim ? { nolim: true } : {}), ...((tdb.world.base || tdb.world).layouts ? { layout: tdb.world.layoutI || 0 } : {}),
    dmg: Object.fromEntries(Object.entries(tdb.dmg || {}).map(([k, v]) => [k, Math.round(v)])) };
  run.run = { ...(run.run || {}), snap, speed: tdb.speed };
  if (tdb.wave > 1 && (tdb.wave - 1) % 10 === 0) run.run.tens = snap;
  td.idle = { world: tdb.world.id, at: Date.now() };
  tdSave();
}
// Torna a posar el combat tal com estava a l'inici d'una onada (sense pagar res) i la torna a començar
function tdbRestore(snap) {
  for (const e of tdb.enemies) e.el?.remove();
  for (const p of tdb.projs) p.el?.remove();
  for (const f of tdb.fronts || []) f.el?.remove();
  Object.assign(tdb, tdbBuit(), { towers: {} });
  const base = tdb.world.base || tdb.world;
  tdb.world = snap.wave > TD_IDLE.extAt ? tdWorldExtended(base) : base;
  tdb.world = tdWorldForWave(tdb.world, snap.wave, snap.layout | 0); // món 6: el traçat d'aquella onada
  tdb.paths = tdbCamins(tdb.world);
  tdb.wave = snap.wave - 1;
  tdb.mana = snap.mana;
  tdb.dmg = { ...(snap.dmg || {}) };
  tdb.dbl = !!snap.dbl;
  tdb.nolim = !!snap.nolim;
  tdb.up5 = !!snap.up5;
  tdb.lives = tdbMaxLives();
  tdbBuildView();
  for (const [slot, id, up, spent] of snap.towers) tdbPut(slot, id, up, spent);
  // (16/12) l'heura i les arrels creixen una vegada per onada: en tornar (F5, onada perduda), la mida que tocaria per
  // les onades ja fetes, no la del principi (la Selva urbana, l'Heura i l'Arrel trencaasfalt)
  for (const t of Object.values(tdb.towers)) { const D = TD_DEFENDERS[t.id]; if (D.roots || D.ivy) t.grow = Math.min(D.roots ? D.roots.max : Math.ceil((D.ivy.max - D.ivy.len) / D.ivy.step), Math.max(0, tdb.wave)); }
  for (const t of Object.values(tdb.towers)) if (TD_DEFENDERS[t.id].bed) t.brots = Math.min(TD_DEFENDERS[t.id].bed.max, Math.max(0, tdb.wave));
  for (const t of Object.values(tdb.towers)) if (TD_DEFENDERS[t.id].liquen) tdbLiquen(t, Math.max(0, tdb.wave)); // (el Líquen dels rens, igual)
  tdbPruneTeam();
  tdbPassa("descans", 3);
  if (!$("td-battle").hidden) { tdbRenderDeck(); tdbCloseBottom(); }
  tdbHud();
}
function tdbPut(slot, id, up = 0, spent = 0) { // una criatura, sense pagar-la ni animació (en tornar a una onada)
  if (!TD_DEFENDERS[id] || !tdb.world.slots[slot] || tdb.towers[slot]) return;
  const t = { uid: ++tdb.uid, slot, id, up: Math.max(0, Math.min(tdbUpMax(), up | 0)), cd: 0.3, shots: 0, stacks: 0, sleepT: 0, side: 0, spent: spent || TD_DEFENDERS[id].cost, burst: 0 };
  t.stats = tdStats(id, t.up, tdbPl());
  tdb.towers[slot] = t;
  tdbDrawTower(t);
  if (TD_DEFENDERS[id].role === "line") tdbPlaceLine(t);
  if (TD_DEFENDERS[id].role === "bridge") tdbPlaceBridge(t);
  tdbPlaceMarine(t);
  tdbAuraMarks(true);
}
// L'onada s'ha perdut: el saber es queda, i es torna a fer tal com havia començat
function tdbWaveLost() {
  if (typeof tdFet === "function") tdFet("perdut", String((tdb.world.base || tdb.world).id));
  tdbBank();
  tdbPassa("perduda");
  tdbBanner(`Onada ${tdb.wave} perduda · es torna a fer`);
  const B = tdb, snap = tdRun(tdb.world.id).run?.snap;
  tdbDespres(() => { if (tdb === B && B.lost && snap) tdbRestore(snap); }, 1800);
}
// Para del tot el combat (en obrir-ne un altre, reiniciar o tornar a començar la sala)
function tdStopBattle() {
  if (!tdb) return;
  tdbBank();
  if (tdb.idle) { td.idle = { world: 0, at: 0 }; tdSave(); }
  tdb = null;
  $("td-battle").hidden = true;
}
// Torna a començar un món: des de l'última onada després d'un múltiple de 10, o des de zero
function tdResetWorld(id, tens) {
  const w = tdRun(id), run = w.run || {};
  if (tdb?.world.id === id) tdStopBattle();
  if (tens && run.tens) w.run = { ...run, snap: run.tens }; else delete w.run;
  tdSave();
}
// Temps amb el joc tancat: es guarda i després el combat va més ràpid fins que s'acaba (com si haguera seguit)
function tdbOffline(at) {
  if (!tdb?.idle || !at) return;
  const away = Math.min(TD_IDLE.offlineMax, Math.max(0, (Date.now() - at) / 1000));
  if (away > 60) { tdb.bank = Math.min(TD_IDLE.offlineMax, (tdb.bank || 0) + away); toast(`⏳ Mentre no hi eres: ${Math.round(away / 60)} min de combat que ara van ×${TD_IDLE.offlineBoost}`, "good"); }
}
// En carregar: el món que estava en marxa continua sol, en segon pla (i recupera el temps que el joc ha estat tancat)
function tdResumeActive() {
  if (tdb || tdbViewing() || !td.idle?.world) return;
  const w = TD_WORLDS.find(o => o.id === td.idle.world);
  if (!w || w.soon || tdEventOver(w) || !tdRun(w.id).run?.snap) return;
  const at = td.idle.at;
  tdOpenBattle(w.id, true);
  tdbOffline(at);
}

function tdOpenBattle(worldId = 1, background = false) {
  if (tdbViewing()) { if (!background) tdVisitaNo(); return; } // (de visita només es mira)
  tdMhApply(); // (la forma de la Matrícula de la Terra, si és l'Abisme)
  const world = TD_WORLDS.find(w => w.id === worldId && !w.soon);
  if (!world || tdWorldShut(world) || tdEventOver(world)) return;
  if (tdb && (tdb.world.base || tdb.world).id === worldId && tdb.idle) { tdbPruneTeam(); if (!background) tdbShow(); return; } // ja està en marxa: només es mira
  if (!tdDeck(world.mode).length) { toast("Tria almenys una criatura per a l'equip (al grimori)", "bad"); return; }
  if (tdb) tdStopBattle(); // un món en marxa cada vegada
  tdb = tdbNou(world, { idle: tdIdleWorld(world), lives: TD_BATTLE.lives + 3 * td.upgrades.vida, mana: TD_BATTLE.startMana + (world.mana || 0) + 20 * td.upgrades.mana });
  const run = tdb.idle && tdRun(world.id).run;
  if (run?.snap) { tdb.speed = tdbSpeeds().includes(run.speed) ? run.speed : 1; tdbRestore(run.snap); }
  else tdbBuildView();
  tdb.last = performance.now();
  tdbRun();
  if (tdb.idle) { td.idle = { world: world.id, at: Date.now() }; tdSave(); }
  if (!background) tdbShow();
}
// Mostra la pantalla del combat (el combat ja pot estar en marxa)
function tdbShow() {
  const pip = typeof tdPipWin !== "undefined" && tdPipWin; // (a la finestra flotant: la pàgina es queda com està)
  if (!pip && typeof roomOpen === "function" && roomOpen()) closeRoom();
  if (!pip) $("td-lobby").hidden = true; else pip.focus?.();
  $("td-battle").hidden = false;
  document.body.classList.add("td-open");
  tdbBuildView();
  tdbRenderDeck();
  tdbCloseBottom();
  tdbHud();
  tdbSpeedBtn();
  $("tdb-end").hidden = !(tdb.over && tdb.won && !tdb.end?.busy) && !(tdb.over && tdb.won && tdb.end && !tdb.end.wait);
  if ($("tdb-bestiary")) $("tdb-bestiary").hidden = true;
  if ($("tdb-statsbox")) $("tdb-statsbox").hidden = true;
}
// Eixir del combat: als mons de 100 onades continua en segon pla (el portal de la sala el deixa veure)
function tdCloseBattle(toLobby = true) {
  if (typeof tdPipWin !== "undefined" && tdPipWin) { tdPipClosing = true; tdPipWin.close(); } // (🚪 a la finestra flotant: es tanca)
  if (tdb && !tdb.idle) { if (!tdb.over || tdb.estat === "trencat") tdbFinish(false, true); tdb = null; }
  else if (tdb) { tdbBank(); tdbCloseBottom(); tdSave(); }
  $("td-battle").hidden = true;
  if (toLobby) tdOpenLobby(tdRoom);
}


// ---------------------------------------------------------------- vista
// L'estudiant del combat amb els artefactes posats (es torna a pintar quan te'ls canvies, sense recarregar)
function tdbRedrawStudent() {
  const st = tdb && $("tdb-student");
  if (!st) return;
  st.innerHTML = tdStudentSvg(td.equipped, `x="-76" y="-84" width="152" height="160"`) +
    `<title>Estudiant${td.equipped.length ? ": " + td.equipped.map(id => TD_ARTIFACTS[id].name).join(", ") : ""}</title>`;
}
function tdbBgSvg() {
  let b = $("tdb-bgsvg"); if (b) return b;
  b = el("svg", { id: "tdb-bgsvg", preserveAspectRatio: "xMidYMid meet", "aria-hidden": "true" }); $("tdb-svg").before(b); return b;
}
const tdbSetView = v => { if (tdb) tdb.view = v.split(" ").map(Number); $("tdb-svg").setAttribute("viewBox", v); tdbBgSvg().setAttribute("viewBox", v); }; // (els dos, sempre iguals)
function tdbBuildView() {
  $("tdb-soroll")?.remove(); $("tdb-llum")?.remove(); // (la barra del soroll: la torna a posar 24-silenci.js si toca)
  tdb.portrait = tdbWin().innerWidth < tdbWin().innerHeight * 0.9; // (la finestra on es veu: la pàgina o la flotant)
  const svg = $("tdb-svg");
  const V = tdb.world.extended ? tdb.world.ext.view : (tdb.world.base || tdb.world).view || [0, 0, 1600, 900]; // el mapa ampliat (onada 51+) es veu més lluny; (14/12) alguns mons ja són més grans (view)
  tdbSetView((tdb.portrait ? [900 - V[1] - V[3], V[0], V[3], V[2]] : V).join(" "));
  svg.innerHTML = "";
  const root = el("g", { id: "tdb-root" }, svg); // tot el combat (el portal de la sala el mostra amb un <use>)
  // (22/12) el fons va en un svg a part, davall: és una capa pròpia i no es repinta cada vegada que es mou una distracció
  tdbBgSvg().innerHTML = "";
  const bg = el("g", { id: "tdb-bg", transform: tdb.portrait ? "translate(900 0) rotate(90)" : "" }, tdbBgSvg());
  const play = el("g", { id: "tdb-play" }, root); // tot menys el fons (el portal de la sala només mostra açò)
  bg.innerHTML = tdbBackground(tdb.world);
  $("tdb-aur")?.remove(); $("tdb-aurt")?.remove(); // (la cortina de l'Aurora: es torna a fer sola)
  if (typeof tdbLlacNet === "function") tdbLlacNet();
  if (!(tdb.world.base || tdb.world).torb) $("tdb-torb")?.remove(); // (la ràfega del Torb no se'n va a un altre món)
  { let s = $("tdb-snowfall"); const on = (tdb.world.base || tdb.world).xmasMap === true; // (Nadal: la neu que cau, entre el fons i el combat)
    if (on && !s) { s = document.createElement("div"); s.id = "tdb-snowfall"; s.innerHTML = "<i></i>"; $("tdb-svg").before(s); } else if (!on) s?.remove(); }
  el("g", { id: "tdb-snow" }, play);
  // cristall
  const [cx, cy] = tdbS(...tdb.world.crystal);
  const crystal = el("g", { id: "tdb-crystal", transform: `translate(${cx} ${cy})` }, play);
  const forest = tdBase(tdb.world.mode) === "forestal";
  crystal.innerHTML = forest ? `<circle r="70" fill="#9ff07a" opacity="0.12"/><circle r="70" class="tdb-crystal-glow"/><g class="tdb-crystal-gem"><g transform="translate(0 8)">
    <path d="M0 -60 C30 -60 38 -20 36 6 C34 34 18 44 0 44 C-18 44 -34 34 -36 6 C-38 -20 -30 -60 0 -60 Z" fill="#1f6a3e" stroke="#9ff07a" stroke-width="5"/>
    <ellipse cx="-10" cy="-26" rx="8" ry="14" fill="#bff7a0" opacity="0.45"/></g></g>
    <text y="74" text-anchor="middle" font-size="26" font-weight="800" fill="#d8ffc0" id="tdb-lives-map"></text>` : `<circle r="70" fill="#4ad8ff" opacity="0.12"/><circle r="70" class="tdb-crystal-glow"/><g class="tdb-crystal-gem"><g transform="translate(0 11)">
    <path d="M0 -62 L30 -14 L0 40 L-30 -14 Z" fill="#0b2a3a" stroke="#7fe8ff" stroke-width="5" stroke-linejoin="round"/>
    <path d="M0 -62 L0 40 M-30 -14 H30" stroke="#bff4ff" stroke-width="2" opacity="0.8"/></g></g>
    <text y="74" text-anchor="middle" font-size="26" font-weight="800" fill="#bff4ff" id="tdb-lives-map"></text>`;
  // buits
  const slots = el("g", { id: "tdb-slots" }, play);
  tdb.world.slots.forEach(([x, y], i) => {
    const [sx, sy] = tdbS(x, y);
    const g = el("g", { class: (tdb.world.base || tdb.world).glac ? "tdb-slot gl" : "tdb-slot", "data-slot": i, transform: `translate(${sx} ${sy})` }, slots);
    g.innerHTML = `<ellipse rx="62" ry="22" cy="34" class="tdb-slot-ring"/><ellipse rx="44" ry="15" cy="34" class="tdb-slot-ring2"/>
      <circle r="70" fill="transparent" class="tdb-slot-hit"/>`;
  });
  el("g", { id: "tdb-range" }, play);
  const lines = el("g", { id: "tdb-lines" }, play); // línies de foc del Contrafoc (davall de tot)
  for (const l of tdb.lines) { l.el = null; tdbDrawLine(l, lines); }
  el("g", { id: "tdb-towers" }, play);
  el("g", { id: "tdb-enemies" }, play);
  el("g", { id: "tdb-dark" }, play); // l'Abisme (del món 3): els trams foscos del camí, per damunt de les distraccions
  el("g", { id: "tdb-over" }, play); // per damunt de les distraccions: el pont de l'Ecoducte
  for (const t of Object.values(tdb.towers)) if (t.bridge) tdbDrawBridge(t);
  el("g", { id: "tdb-proj" }, play);
  el("g", { id: "tdb-fx" }, play);
  if (typeof tdbMetroDraw === "function" && (tdb.world.base || tdb.world).metro) tdbMetroDraw(); // (14/12) els semàfors, els anuncis i els generadors es veuen des del principi
  // estudiant a la cantonada, amb els artefactes que porta
  const [stx, sty] = tdbS(...tdb.world.student);
  // torre arcana on està l'estudiant: plataforma rúnica i cos de pedra que es perd cap avall
  const perch = el("g", { class: "tdb-perch", transform: `translate(${stx} ${sty})` }, play);
  if (forest) { // al bosc, l'estudiant està dalt d'una soca tallada (anells de dalt i escorça)
    perch.innerHTML = `<defs><linearGradient id="tdb-stump-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a1a"/><stop offset="0.75" stop-color="#22180e"/><stop offset="1" stop-color="#22180e" stop-opacity="0"/></linearGradient></defs>
      <path d="M-62 58 V168 H62 V58 Z" fill="url(#tdb-stump-fade)"/>${[-40, -14, 12, 38].map(x => `<path d="M${x} 74 Q${x + 4} 110 ${x - 2} 160" stroke="#14100a" stroke-width="3" fill="none" opacity="0.7"/>`).join("")}
      <path d="M-62 58 Q-80 150 -96 160 M62 58 Q82 150 98 162" stroke="#3a2a1a" stroke-width="12" fill="none" stroke-linecap="round" opacity="0.8"/>
      <ellipse cy="58" rx="64" ry="17" fill="#c9a26a" stroke="#6b4a24" stroke-width="3"/>
      ${[48, 34, 20, 8].map(r => `<ellipse cy="58" rx="${r}" ry="${r * 0.26}" fill="none" stroke="#8a6438" stroke-width="1.6"/>`).join("")}
      ${[-1, 1].map(sx => `<circle cx="${sx * 54}" cy="54" r="5" fill="#d8ff6a" opacity="0.9"/><circle cx="${sx * 54}" cy="54" r="12" fill="#d8ff6a" opacity="0.18"/>`).join("")}`;
  } else {
  const bricks = [0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => {
    const x = -54 + c * 27 + (r % 2 ? 13 : 0), y = 70 + r * 22;
    return `<path d="M${x} ${y} h24" stroke="#2a3150" stroke-width="2"/><path d="M${x + 25} ${y - 21} v20" stroke="#2a3150" stroke-width="2"/>`;
  }).join("")).join("");
  perch.innerHTML = `<defs><linearGradient id="tdb-perch-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2138"/><stop offset="0.75" stop-color="#121628"/><stop offset="1" stop-color="#121628" stop-opacity="0"/></linearGradient>
      <clipPath id="tdb-perch-clip"><rect x="-58" y="58" width="116" height="110"/></clipPath></defs>
    <rect x="-58" y="58" width="116" height="110" fill="url(#tdb-perch-fade)"/>
    <g clip-path="url(#tdb-perch-clip)" opacity="0.8">${bricks}</g>
    <path d="M-58 58 V168 M58 58 V168" stroke="#7d5cff" stroke-width="2" opacity="0.35"/>
    <ellipse cx="0" cy="58" rx="70" ry="17" fill="#232a48" stroke="#7d5cff" stroke-width="2.5"/>
    <ellipse cx="0" cy="58" rx="52" ry="11" fill="none" stroke="#b39dff" stroke-width="1.4" stroke-dasharray="4 6" opacity="0.8"/>
    ${[-1, 1].map(sx => `<circle cx="${sx * 60}" cy="54" r="5" fill="#ffc23f" opacity="0.9"/><circle cx="${sx * 60}" cy="54" r="11" fill="#ffc23f" opacity="0.18"/>`).join("")}`;
  }
  el("g", { id: "tdb-student", transform: `translate(${stx} ${sty})` }, play);
  tdbRedrawStudent();
  // tornar a pintar les criatures que ja hi havia (canvi d'orientació)
  for (const t of Object.values(tdb.towers)) tdbDrawTower(t);
  // i les distraccions, els projectils i les zones que ja hi havia (en tornar a mirar un combat en marxa)
  for (const e of tdb.enemies) if (e.el && e.hp > 0) $("tdb-enemies").append(e.el);
  for (const p of tdb.projs) if (p.el) $("tdb-proj").append(p.el);
  for (const z of tdb.zones || []) { if (z.el) $("tdb-lines").append(z.el); if (z.front) $("tdb-over").append(z.front); }
  if (typeof tdbTideDraw === "function") tdbTideDraw(); // (la marea del món 4)
  if (typeof tdbRockyDraw === "function") tdbRockyDraw(); // (la roca, la fosa i el sofre del món 6)
  if (typeof tdbVentDraw === "function") tdbVentDraw(); // (les xemeneies del món 5)
  if (typeof tdbRelines === "function") tdbRelines(); // (07/12) i les estructures fixes: la cinta de l'Observatori, les boies, l'Ecoducte, el Contrafoc (es perdien en tornar a pintar el mapa)
  tdbAuraMarks(true); // en tornar a pintar el mapa (girar la pantalla), les arrels ja estan crescudes
  tdbDarkDraw(); tdb.vents = null; tdbBubblesDraw();
  if (typeof tdbLlum !== "undefined") tdbLlum.munta(); // (la llum del món, si en té: 29-llum.js)
}
