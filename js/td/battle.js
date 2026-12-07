// ===== ESTUDI: COMBAT (tower defense) =====
// Les distraccions avancen pel camí cap al Cristall del Coneixement; les criatures, posades als buits, les ataquen.
// El maná (per a posar i potenciar criatures) és només l'inicial més el que deixa cada distracció en morir i saber (es queda en acabar, per a pujar-les de
// nivell a la sala). Del combat no ix mai res del gacha: els pergamins només venen d'estudiar.
// Coordenades del mapa: 1600 × 900. En pantalles verticals el mapa es gira (tdbS) però els dibuixos es queden drets.
const SVGNS = "http://www.w3.org/2000/svg";
let tdb = null; // combat en marxa
const tdBattleOpen = () => !!tdb && !$("td-battle").hidden;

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
    const s = segs.find(sg => d <= sg.from + sg.len) || segs[segs.length - 1];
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

// ---------------------------------------------------------------- obrir i tancar
// Botó de velocitat: ×1 / ×2, amb la que va marcada. Cada combat comença a ×1 (també el botó)
// ×4 quan el món ja ha arribat a l'onada 50
const tdbSpeeds = () => tdb?.idle && (td.worlds[tdb.world.id]?.best || 0) >= TD_IDLE.fastAt ? [1, 2, 4] : [1, 2];
function tdbSpeedBtn() {
  const b = $("tdb-speed"), sp = tdbSpeeds(), cur = tdb?.speed || 1;
  b.innerHTML = sp.map(v => `<span class="${v === cur ? "sel" : ""}">${v === 1 ? "▶" : v === 2 ? "⏩" : "⏭"} ×${v}</span>`).join("");
  b.classList.toggle("on", cur > 1);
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
const tdbPortalSeen = () => typeof tdLobbyOpen === "function" && tdLobbyOpen() && $("td-dialog").hidden && !document.getElementById("td-forge-show") && !!document.querySelector("#td-lobby-scene.portal-live"); // amb una finestra damunt, el portal no es veu
const tdbFxOn = () => tdbSeen(); // efectes (espurnes, raigs, ànimes, trossos): només amb el combat davant
const tdbViewing = () => typeof tdViewingOf !== "undefined" && !!tdViewingOf; // mirant la partida de l'altra persona: el combat espera
const tdIdleWorld = w => !w.demo && TD_WORLDS.includes(w) && w.id !== 999;
const tdRun = id => td.worlds[id] || (td.worlds[id] = { best: 0, clears: 0 });
function tdWorldExtended(world) {
  if (!world.ext || world.extended) return world;
  const pre = world.ext.pre, pres = world.ext.pres; // pres: un tros nou per a cada camí (si entren per llocs diferents)
  return { ...world, path: world.path && [...(pre || pres[0]), ...world.path], paths: world.paths?.map((p, i) => [...(pres ? pres[i] : pre), ...p]), slots: [...world.slots, ...world.ext.slots], extended: true, base: world };
}
const tdWorldBosses = world => [...new Set(world.waves.flat().map(x => x[0]).filter(t => TD_ENEMIES[t]?.boss))];
const tdWorldTypes = world => [...new Set(world.waves.flat().map(x => x[0]).filter(t => TD_ENEMIES[t] && !TD_ENEMIES[t].boss && !TD_ENEMIES[t].hidden))];
// Onada n d'un món: la plantilla de les 10 onades del món (sense els caps), cada vegada amb més distraccions; cada 10, una
// gegant; a la 30, 50, 70 i 100, els caps amb nom
function tdWaveSpec(world, n) {
  const I = TD_IDLE, src = world.base || world, T = src.waves[(n - 1) % src.waves.length].filter(([t]) => !TD_ENEMIES[t].boss);
  const grow = (1 + I.countGrow * (n - 1)) * (TD_DIFFICULTY.count || 1);
  const spec = (T.length ? T : src.waves[0]).map(([t, c, g]) => [t, Math.max(1, Math.round(c * grow)), +(g / Math.sqrt(grow)).toFixed(2), ""]);
  const bosses = tdWorldBosses(src);
  if (I.bossWaves[n]) for (const i of I.bossWaves[n]) spec.push([bosses[i] || bosses[0], 1, 3, n === I.waves ? "big" : ""]);
  else if (n % I.giantEvery === 0) { const types = tdWorldTypes(src); spec.push([types[(n / I.giantEvery) % types.length], 1, 1, "giant"]); }
  return spec;
}
// Vida de les distraccions a l'onada n: puja de pressa al principi i encara més al final (els caps, la meitat)
const tdIdleHp = (n, boss) => 1 + (boss ? 0.5 : 1) * (TD_IDLE.waveHp * (n - 1) + TD_IDLE.waveHp2 * (n - 1) ** 2);
const tdbWaveCount = () => tdb.idle ? TD_IDLE.waves : tdb.world.waves.length;
const tdbMaxLives = () => TD_BATTLE.lives + 3 * td.upgrades.vida;
const tdbWaveMana = n => Math.round((TD_IDLE.waveMana[0] + TD_IDLE.waveMana[1] * n) * (1 + 0.08 * td.upgrades.mana + tdArtBonus("waveMana")));
// El saber guanyat passa a la partida (a cada onada, en perdre-la i en eixir)
function tdbBank() {
  if (!tdb?.idle || tdbViewing()) return;
  const s = Math.floor(tdb.saber);
  if (s > 0) { td.saber += s; tdb.saberTotal = (tdb.saberTotal || 0) + s; tdb.saber -= s; }
}
// Com comença l'onada: per a repetir-la si es perd (i, després de cada múltiple de 10, per a poder-hi tornar)
function tdbSnap() {
  const run = tdRun(tdb.world.id), snap = { wave: tdb.wave, mana: Math.floor(tdb.mana),
    towers: Object.values(tdb.towers).map(t => [t.slot, t.id, t.up, t.spent]), ...(tdb.dbl ? { dbl: true } : {}), ...(tdb.up5 ? { up5: true } : {}), ...(tdb.nolim ? { nolim: true } : {}), ...((tdb.world.base || tdb.world).layouts ? { layout: tdb.world.layoutI || 0 } : {}),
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
  Object.assign(tdb, { enemies: [], rumors: [], fronts: [], oils: [], projs: [], lines: [], pulses: [], zones: [], chains: [], waves: [], hooks: [], spawnQueue: [], towers: {},
    over: false, lost: false, won: false, shattering: false, ended: false, rushT: 0, waveRunning: false });
  const base = tdb.world.base || tdb.world;
  tdb.world = snap.wave > TD_IDLE.extAt ? tdWorldExtended(base) : base;
  tdb.world = tdWorldForWave(tdb.world, snap.wave, snap.layout | 0); // món 6: el traçat d'aquella onada
  tdb.paths = tdbWorldPaths(tdb.world).map(tdbPath);
  tdb.wave = snap.wave - 1;
  tdb.mana = snap.mana;
  tdb.dmg = { ...(snap.dmg || {}) };
  tdb.dbl = !!snap.dbl;
  tdb.nolim = !!snap.nolim;
  tdb.up5 = !!snap.up5;
  tdb.lives = tdbMaxLives();
  tdbBuildView();
  for (const [slot, id, up, spent] of snap.towers) tdbPut(slot, id, up, spent);
  tdbPruneTeam();
  tdb.started = true;
  tdb.pause = 3;
  if (!$("td-battle").hidden) { tdbRenderDeck(); tdbCloseBottom(); }
  tdbHud();
}
function tdbPut(slot, id, up = 0, spent = 0) { // una criatura, sense pagar-la ni animació (en tornar a una onada)
  if (!TD_DEFENDERS[id] || !tdb.world.slots[slot] || tdb.towers[slot]) return;
  const t = { uid: ++tdb.uid, slot, id, up: Math.max(0, Math.min(tdbUpMax(), up | 0)), cd: 0.3, shots: 0, stacks: 0, sleepT: 0, side: 0, spent: spent || TD_DEFENDERS[id].cost, burst: 0 };
  t.stats = tdStats(id, t.up);
  tdb.towers[slot] = t;
  tdbDrawTower(t);
  if (TD_DEFENDERS[id].role === "line") tdbPlaceLine(t);
  if (TD_DEFENDERS[id].role === "bridge") tdbPlaceBridge(t);
  tdbPlaceMarine(t);
  tdbAuraMarks(true);
}
// L'onada s'ha perdut: el saber es queda, i es torna a fer tal com havia començat
function tdbWaveLost() {
  tdbBank();
  tdb.over = true; tdb.lost = true;
  tdbBanner(`Onada ${tdb.wave} perduda · es torna a fer`);
  const B = tdb, snap = tdRun(tdb.world.id).run?.snap;
  setTimeout(() => { if (tdb === B && B.lost && snap) tdbRestore(snap); }, 1800);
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
  if (!w || w.soon || !tdRun(w.id).run?.snap) return;
  const at = td.idle.at;
  tdOpenBattle(w.id, true);
  tdbOffline(at);
}

function tdOpenBattle(worldId = 1, background = false) {
  tdMhApply(); // (la forma de la Matrícula de la Terra, si és l'Abisme)
  const world = TD_WORLDS.find(w => w.id === worldId && !w.soon);
  if (!world || tdWorldShut(world)) return;
  if (tdb && (tdb.world.base || tdb.world).id === worldId && tdb.idle) { tdbPruneTeam(); if (!background) tdbShow(); return; } // ja està en marxa: només es mira
  if (!tdDeck(world.mode).length) { toast("Tria almenys una criatura per a l'equip (al grimori)", "bad"); return; }
  if (tdb) tdStopBattle(); // un món en marxa cada vegada
  tdb = {

    // camins: un, o diversos que es bifurquen i tornen a ajuntar-se (world.paths). Les distraccions es reparteixen.
    world, paths: (world.paths || [world.path]).map(tdbPath), wave: 0, waveRunning: false, pause: 0, spawnQueue: [], spawnT: 0,
    lives: TD_BATTLE.lives + 3 * td.upgrades.vida, mana: TD_BATTLE.startMana + (world.mana || 0) + 20 * td.upgrades.mana,
    saber: 0, kills: 0, enemies: [], towers: {}, projs: [], selected: null, selectedTower: null,
    speed: 1, over: false, time: 0, rushT: 0, uid: 0, artifactsWon: [], bossesSeen: new Set(),
    god: false, lines: [], pulses: [], zones: [], idle: tdIdleWorld(world), bank: 0, dmg: {},
  };
  const run = tdb.idle && tdRun(world.id).run;
  if (run?.snap) { tdb.speed = tdbSpeeds().includes(run.speed) ? run.speed : 1; tdbRestore(run.snap); }
  else tdbBuildView();
  tdb.last = performance.now();
  requestAnimationFrame(tdbLoop);
  if (tdb.idle) { td.idle = { world: world.id, at: Date.now() }; tdSave(); }
  if (!background) tdbShow();
}
// Mostra la pantalla del combat (el combat ja pot estar en marxa)
function tdbShow() {
  if (typeof roomOpen === "function" && roomOpen()) closeRoom();
  $("td-lobby").hidden = true;
  $("td-battle").hidden = false;
  document.body.classList.add("td-open");
  tdbBuildView();
  tdbRenderDeck();
  tdbCloseBottom();
  tdbHud();
  tdbSpeedBtn();
  $("tdb-end").hidden = !(tdb.over && tdb.won);
  if ($("tdb-bestiary")) $("tdb-bestiary").hidden = true;
  if ($("tdb-statsbox")) $("tdb-statsbox").hidden = true;
}
// Eixir del combat: als mons de 100 onades continua en segon pla (el portal de la sala el deixa veure)
function tdCloseBattle(toLobby = true) {
  if (tdb && !tdb.idle) { if (!tdb.over || (tdb.shattering && !tdb.ended)) { tdb.ended = true; tdbFinish(false, true); } tdb = null; }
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
function tdbBuildView() {
  tdb.portrait = innerWidth < innerHeight * 0.9;
  const svg = $("tdb-svg");
  const V = tdb.world.extended ? tdb.world.ext.view : [0, 0, 1600, 900]; // el mapa ampliat (onada 51+) es veu més lluny
  svg.setAttribute("viewBox", (tdb.portrait ? [900 - V[1] - V[3], V[0], V[3], V[2]] : V).join(" "));
  svg.innerHTML = "";
  const root = el("g", { id: "tdb-root" }, svg); // tot el combat (el portal de la sala el mostra amb un <use>)
  const bg = el("g", { id: "tdb-bg", transform: tdb.portrait ? "translate(900 0) rotate(90)" : "" }, root);
  const play = el("g", { id: "tdb-play" }, root); // tot menys el fons (el portal de la sala només mostra açò)
  bg.innerHTML = tdbBackground(tdb.world);
  el("g", { id: "tdb-ambient" }, play); // l'Abisme fosc: la penombra de tot el mapa (per damunt del fons i del camí; el cristall i les criatures, per damunt)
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
    const g = el("g", { class: "tdb-slot", "data-slot": i, transform: `translate(${sx} ${sy})` }, slots);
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
  for (const z of tdb.zones || []) if (z.el) $("tdb-lines").append(z.el);
  tdbAuraMarks(true); // en tornar a pintar el mapa (girar la pantalla), les arrels ja estan crescudes
  tdbDarkDraw(); tdb.vents = null; tdbBubblesDraw();
}
// ---------------------------------------------------------------- la foscor de l'Abisme
// Des del món 3 de l'Abisme, alguns trams del camí són a fosques: les distraccions que hi passen s'amaguen (no es veuen
// i no s'hi pot disparar) llevat que les il·lumine una criatura de llum (la Medusa de Taylor, la Boia de reserva, la
// Tremolosa en pegar, l'ona del Kraken, les formes abissals de llum). El Catxalot les troba igualment amb el sonar, i el
// Leviatan (ombra) les veu i els pega més fort. Els trams: TD_DARK_PLAN (fraccions del camí, segons el món)
const TD_DARK_PLAN = { 3: [[0.2, 0.45], [0.6, 0.85]], 4: [[0.24, 0.4], [0.58, 0.76]], 5: [[0.2, 0.4], [0.55, 0.8]], 6: [[0.14, 0.32], [0.44, 0.62], [0.72, 0.88]] };
// el que afig el tros nou de l'onada 50 al principi del camí: les fumaroles, la foscor i la bioluminescència es
// compten sobre el camí de base
const tdbExtOff = () => { const W = tdb.world, B = W.base || W; return W === B || !W.path || !B.path ? 0 : tdbPath(W.path).total - tdbPath(B.path).total; };
const tdbBaseLen = () => { const B = tdb.world.base || tdb.world; return B.path ? tdbPath(B.path).total : tdb.paths[0].total; };
function tdbDarkRanges() {
  const w = tdb.world.base || tdb.world, n = w.id % 100;
  const plan = w.demoDark || (TD_MODE_BASE[w.mode] && TD_DARK_PLAN[n]); // (als mons 3-6 de l'Abisme; a la demostració, només
  if (!plan) return null;                                                 //  si la criatura té a veure amb la llum o la foscor)
  const off = TD_MODE_BASE[w.mode] && !w.demoDark ? tdbExtOff() : 0; // (a l'Abisme, sobre el camí de base)
  return tdb.paths.map(P => plan.map(([a, b]) => off ? [off + a * tdbBaseLen(), off + b * tdbBaseLen()] : [a * P.total, b * P.total]));
}
function tdbDarkDraw() {
  const layer = $("tdb-dark"); if (!layer) return;
  const amb = $("tdb-ambient");
  layer.innerHTML = ""; if (amb) amb.innerHTML = "";
  tdb.dark = tdbDarkRanges();
  if (!tdb.dark) return;
  if (amb) tdbAmbientDraw(amb);
  tdb.reefRays = !!(tdb.world.base || tdb.world).abyss && tdBase(tdb.world.mode) === "forestal"; // (els raigs de la Cúpula fan clarianes)
  // la banda fosca d'un tram: tres traços amples i suaus un damunt de l'altre (la vora s'esvaïx) i els extrems que es
  // fonen a poc a poc (trossets cada vegada més transparents), sense vores rectes ni tapes redones
  const pl = (P, a, b) => { const n = Math.max(2, Math.ceil((b - a) / 20));
    return Array.from({ length: n + 1 }, (_, k) => tdbS(...P.at(a + (b - a) * k / n)).map(v => v.toFixed(0)).join(",")).join(" "); };
  const soft = (pts, n = 1) => [[170, 0.16], [135, 0.2], [100, 0.24]].map(([w, o]) => `<polyline points="${pts}" class="tdb-dark-soft" stroke-width="${w}" stroke-opacity="${(1 - (1 - o) ** (1 / n)).toFixed(3)}"/>`).join("");
  // (els extrems: N bandes una dins de l'altra, cada una un poc més curta; on s'apilen totes és la foscor sencera)
  const band = (P, d0, d1) => { const N = 8, st = Math.min(80, (d1 - d0) / 3) / N;
    return Array.from({ length: N }, (_, k) => soft(pl(P, d0 + k * st, d1 - k * st), N)).join(""); };
  const strips = `<g class="tdb-dark-strips">${tdb.dark.map((rs, i) => rs.map(([d0, d1]) => band(tdb.paths[i], Math.max(0, d0), Math.min(tdb.paths[i].total, d1))).join("")).join("")}</g>`
    // (tot el camí, per a quan la Marea negra ho enfosquix tot: només es veu amb la classe .all)
    + `<g class="tdb-dark-allband">${tdb.paths.map(P => soft(pl(P, 0, P.total))).join("")}</g>`
    // les taques de bioluminescència (s'encenen i s'apaguen)
    + ((tdb.world.base || tdb.world).glows || []).map(([f, r], k) => { const P = tdb.paths[0], q = P.at(tdbExtOff() + tdbBaseLen() * f), [gx, gy] = tdbS(...q), rs = Math.abs(tdbS(q[0] + r, q[1])[0] - gx) || r;
      return `<g class="tdb-glow" id="tdb-glow-${k}" transform="translate(${gx.toFixed(0)} ${gy.toFixed(0)})"><circle r="${rs.toFixed(0)}" class="gl-halo"/>${Array.from({ length: 9 }, (_, j) => `<circle cx="${(Math.cos(j * 2.4) * rs * 0.6).toFixed(0)}" cy="${(Math.sin(j * 2.4) * rs * 0.35).toFixed(0)}" r="${3 + j % 3}" class="gl-dot" style="animation-delay:-${(j * 0.3).toFixed(1)}s"/>`).join("")}</g>`; }).join("");
  // (la llum s'esvaïx cap a transparent, no cap a blanc: si no, la vora d'un cercle tornava a enfosquir el centre d'un altre o un raig i eixien arcs)
  layer.innerHTML = `<defs><radialGradient id="tdb-lightg"><stop offset="0" stop-color="#000"/><stop offset="0.45" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><linearGradient id="tdb-rayg" x1="0" x2="1"><stop offset="0.05" stop-color="#000" stop-opacity="0"/><stop offset="0.35" stop-color="#000"/><stop offset="0.65" stop-color="#000"/><stop offset="0.95" stop-color="#000" stop-opacity="0"/></linearGradient><radialGradient id="tdb-glowg"><stop offset="0" stop-color="#5ff0ff" stop-opacity="0.22"/><stop offset="1" stop-color="#5ff0ff" stop-opacity="0"/></radialGradient>
    <mask id="tdb-darkmask" maskUnits="userSpaceOnUse" x="-4000" y="-4000" width="10000" height="10000"><rect x="-4000" y="-4000" width="10000" height="10000" fill="#fff"/><g id="tdb-lights"></g></mask></defs>
    <g mask="url(#tdb-darkmask)">${strips}</g>`;
}
// La penombra de tot el mapa: una capa fosca per damunt del fons i del camí (les criatures i les distraccions queden per
// damunt) amb els forats de les llums (la mateixa màscara que la foscor del camí: les criatures de llum, la
// bioluminescència, els raigs de la Cúpula fan clarianes al fons), la vora més fosca i la neu marina que cau
function tdbAmbientDraw(amb) {
  const vb = $("tdb-svg").viewBox.baseVal, [X, Y, W, H] = [vb.x, vb.y, vb.width, vb.height], seed0 = 97 + ((tdb.world.base || tdb.world).id || 0) * 131;
  let seed = seed0; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const snow = Array.from({ length: 46 }, (_, i) => { const x = X + rnd() * W, y = Y + rnd() * H, r = 1 + rnd() * 2.2, d = 14 + rnd() * 16;
    return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" style="animation-duration:${d.toFixed(1)}s;animation-delay:-${(rnd() * d).toFixed(1)}s"/>`; }).join("");
  amb.innerHTML = `<defs><radialGradient id="tdb-vign" cx="0.5" cy="0.5" r="0.72"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.6"/></radialGradient></defs>
    <g mask="url(#tdb-darkmask)"><rect class="tdb-amb-shade" x="-4000" y="-4000" width="10000" height="10000"/></g>
    <rect class="tdb-amb-vign" x="${X}" y="${Y}" width="${W}" height="${H}" fill="url(#tdb-vign)"/>
    <g class="tdb-snow">${snow}</g>`;
}
const tdbSeesDark = t => !!t && !!TD_DEFENDERS[t.id]?.seesDark; // (el Catxalot amb el sonar, el Leviatan d'ombra)
const tdbCanHit = (e, t) => tdbVisible(e) || (tdbSeesDark(t) && e.dark && tdbSeeable(e));
// la llum: d'on ve i quant d'abast (en coordenades del mapa)
// Món 2 (Bombolles): les fumaroles de la vora del camí trauen columnes de bombolles; la distracció que hi entra se'n
// va amunt i sura parada uns segons (si li peguen, esclata: tdbDamage). Els caps no suren
function tdbBubblesDraw() {
  const B = (tdb.world.base || tdb.world).bubbles; if (!B || !tdb.paths?.length) return;
  const P = tdb.paths[0], layer = $("tdb-lines"), off = tdbExtOff();
  tdb.vents = B.map(([d0, per, on], k) => {
    const d = d0 + off, [x, y] = P.at(d), [x2, y2] = P.at(Math.min(P.total, d + 6)), [sx, sy] = tdbS(x, y), [sx2, sy2] = tdbS(x2, y2), L = Math.hypot(sx2 - sx, sy2 - sy) || 1, nx = -(sy2 - sy) / L, ny = (sx2 - sx) / L;
    const vx = sx + nx * 72, vy = sy + ny * 72; // la fumarola, a un costat del camí
    const g = el("g", { class: "tdb-vent" }, layer);
    g.innerHTML = `<path d="M${(vx - 26).toFixed(0)} ${(vy + 14).toFixed(0)} L${(vx - 10).toFixed(0)} ${(vy - 16).toFixed(0)} L${(vx + 10).toFixed(0)} ${(vy - 16).toFixed(0)} L${(vx + 26).toFixed(0)} ${(vy + 14).toFixed(0)} Z" fill="#2a2a30" stroke="#4a4a54" stroke-width="2"/>
      <ellipse cx="${vx.toFixed(0)}" cy="${(vy - 16).toFixed(0)}" rx="10" ry="4" fill="#ff7a3a" opacity="0.7" class="vent-mouth"/>
      <g class="vent-col" transform="translate(${sx.toFixed(0)} ${sy.toFixed(0)})"><ellipse rx="56" ry="32" fill="#bff4ff" opacity="0.3" stroke="#e6fbff" stroke-width="2" stroke-dasharray="4 6"/>${Array.from({ length: 16 }, (_, j) => `<circle cx="${((j * 37) % 90 - 45).toFixed(0)}" cy="${(-((j * 23) % 90)).toFixed(0)}" r="${5 + j % 5}" fill="#e6fbff" fill-opacity="0.15" stroke="#e6fbff" stroke-width="2" style="animation-delay:-${(j * 0.17).toFixed(2)}s"/>`).join("")}</g>`;
    return { d, per, on, off: k * 1.7, el: g, x, y };
  });
}
function tdbBubbles(dt) {
  if (!tdb.vents) return;
  for (const v of tdb.vents) {
    const lit = ((tdb.time || 0) + v.off) % v.per < v.on; v.el.classList.toggle("on", lit);
    if (!lit) continue;
    for (const e of tdb.enemies) if (e.hp > 0 && !e.def.boss && !e.def.giant && !(e.floatT > 0) && !(e.floated ||= new Set()).has(v) && tdbP(e) === tdb.paths[0] && Math.abs(e.dist - v.d) < 40) {
      e.floated.add(v); e.floatT = 2.6; e.stunT = Math.max(e.stunT, 2.6); e.el?.classList.add("floating"); }
  }
  for (const e of tdb.enemies) if (e.floatT > 0 && (e.floatT -= dt) <= 0) e.el?.classList.remove("floating");
}
// les taques de bioluminescència del món: [fracció, radi, cada, encesa, desfasament] → llum mentre estan enceses
function tdbGlowsOn() {
  const G = (tdb.world.base || tdb.world).glows; if (!G || !tdb.paths?.length) return [];
  return G.map(([f, r, per, on, off], k) => { const lit = ((tdb.time || 0) + off) % per < on; document.getElementById(`tdb-glow-${k}`)?.classList.toggle("on", lit);
    return lit ? [...tdb.paths[0].at(tdbExtOff() + tdbBaseLen() * f), r] : null; }).filter(Boolean);
}
function tdbLightsNow() {
  const L = [...tdbGlowsOn()];
  if (tdb.blackoutT > 0) return L; // l'Apagada: les llums de les criatures no fan res
  const lk = 1 + (typeof tdArtBonus === "function" ? tdArtBonus("light") : 0); // (la Llanterna del rap i el Bastó del calamar)
  for (const t of Object.values(tdb.towers)) {
    const d = TD_DEFENDERS[t.id], li = d.light || (d.abyss && d.el2 === "llum" ? { r: 180 } : null);
    if (li?.walker) { if (t.w) L.push([t.w.x, t.w.y, li.r * lk]); }
    else if (li?.r && !li.flash) { const [x, y] = tdbTPos(t); L.push([x, y, li.r * lk]); }
  }
  for (const z of tdb.zones) if (z.light) L.push([z.x, z.y, z.light]);
  for (const t of Object.values(tdb.towers)) if (t.obs) for (const [x, y] of t.obs.lamps) L.push([x, y, TD_DEFENDERS[t.id].obs.light]); // (la cinta de l'Observatori)
  for (const f of tdb.flashes || []) L.push([f.x, f.y, f.r * Math.min(1, f.t / 0.3)]);
  for (const p of tdb.pulses) if (p.learn) L.push([p.x, p.y + 40, p.r]); // (l'ona del Kraken encén el que travessa)
  return L;
}
function tdbDarkUpdate(dt) {
  if (tdb.flashes?.length) { for (const f of tdb.flashes) f.t -= dt; tdb.flashes = tdb.flashes.filter(f => f.t > 0); }
  if (!tdb.dark) { for (const e of tdb.enemies) if (e.dark) { e.dark = false; e.el?.classList.remove("in-dark"); } return; }
  const L = tdbLightsNow();
  // la Marea negra (mentre viu, tot el camí a fosques) i el Cuc de quitrà (foscor al seu voltant)
  const all = tdb.enemies.some(o => o.hp > 0 && o.def.darkAll), tars = tdb.enemies.filter(o => o.hp > 0 && o.def.tar);
  if (all !== !!tdb.darkAllOn) { tdb.darkAllOn = all; $("tdb-dark")?.classList.toggle("all", all); $("tdb-ambient")?.classList.toggle("all", all); }
  for (const e of tdb.enemies) {
    const i = Math.max(0, tdb.paths.indexOf(tdbP(e))), [x, y] = tdbPos(e);
    const inDark = all || (tdb.dark[i] || []).some(([a, b]) => e.dist >= a && e.dist <= b) || tars.some(o => Math.hypot(...tdbPos(o).map((v, k) => v - [x, y][k])) <= o.def.tar.radius);
    const dark = e.hp > 0 && inDark && !L.some(([lx, ly, r]) => Math.hypot(x - lx, y - ly) <= r) && !(tdb.reefRays && tdbInRay(...tdbS(x, y)));
    if (dark !== !!e.dark) { e.dark = dark; e.el?.classList.toggle("in-dark", dark); }
  }
  // les llums de la màscara: refer-les obliga a repintar les dues capes fosques, així que com a molt 10 vegades per
  // segon, només si es veu el combat i només si han canviat (abans, a cada pas de 50 ms: el doble de temps per fotograma)
  const g = $("tdb-lights"); if (!g || (!tdbSeen() && !tdbPortalSeen())) return;
  const now = performance.now(); if (now - (tdb.lightsAt || 0) < 100) return;
  tdb.lightsAt = now;
  const html = (tdb.reefRays ? TD_REEF_RAYS.map(x => `<path d="M${x - 60} -200 L${x + 60} -200 L${x + 260} 1100 L${x + 20} 1100 Z" fill="url(#tdb-rayg)" opacity="0.8"/>`).join("") : "") + L.map(([x, y, r]) => { const [sx, sy] = tdbS(x, y), rs = Math.abs(tdbS(x + r, y)[0] - sx) || r; return `<circle cx="${sx.toFixed(0)}" cy="${sy.toFixed(0)}" r="${rs.toFixed(0)}" fill="url(#tdb-lightg)"/>`; }).join("");
  if (html !== g.dataset.html) { g.innerHTML = html; g.dataset.html = html; }
}
// un esclat de llum que dura un moment (la Tremolosa en pegar)
const tdbFlashAt = (x, y, r, t = 1.2) => (tdb.flashes ||= []).push({ x, y, r, t });
const tdbWorldPaths = world => world.paths || [world.path];
// Món 6: el camí canvia cada 10 onades a un dels traçats (world.layouts) a l'atzar. Torna el món amb el traçat i (i
// ampliat si l'onada n ja ha passat la 50: el tros nou només s'afegix als camins que entren per l'esquerra de dalt)
function tdWorldForWave(world, n, i = world.layoutI || 0) {
  const base = world.base || world;
  if (!base.layouts) return world;
  const lay = base.layouts[i], multi = Array.isArray(lay[0][0]), ext = n > TD_IDLE.extAt && !!base.ext;
  let paths = multi ? lay : [lay];
  if (ext) paths = paths.map(p => p[0][0] === -60 && p[0][1] === 150 ? [...base.ext.pre, ...p] : p);
  return { ...base, base, layoutI: i, path: multi ? undefined : paths[0], paths: multi ? paths : undefined,
    slots: ext ? [...base.slots, ...base.ext.slots] : base.slots, extended: ext };
}
const tdLayoutPick = (world, now) => { const n = (world.base || world).layouts.length; let i; do i = Math.floor(Math.random() * n); while (n > 1 && i === now); return i; };
function tdbBackground(world) { return tdbBackgroundOf(world); }
function tdbBackgroundOf(world) {
  if ((world.base || world).abyss) return (tdBase(world.mode) === "forestal" ? tdbReefBackground(world) : tdbCableBackground(world)) + tdbCurrentsArt(world); // acte 2: l'Abisme
  if (tdBase(world.mode) === "forestal") return tdbForestBackground(world);
  if ((world.base || world).id === 6) return tdbDefenseBackground(world);
  if (world.id === 2) return tdbLabBackground(world);
  if ((world.base || world).id === 3) return tdbServerBackground(world);
  if ((world.base || world).id === 4) return tdbCloudBackground(world);
  if ((world.base || world).id === 5) return tdbAbyssBackground(world);
  const pts = world.path.map(p => p.join(",")).join(" ");
  // fons fosc amb paper quadriculat, fórmules que suren i el camí de runes
  let grid = "";
  // el paper quadriculat continua fora del mapa (pantalles més amples o més altes: sense bandes)
  for (let x = -1600; x <= 3200; x += 50) grid += `<line x1="${x}" y1="-900" x2="${x}" y2="1800"/>`;
  for (let y = -900; y <= 1800; y += 50) grid += `<line x1="-1600" y1="${y}" x2="3200" y2="${y}"/>`;
  const glyphs = [["∫", 180, 110], ["Σ", 640, 80], ["e^iπ + 1 = 0", 980, 60], ["∇", 1480, 360], ["det(A)", 520, 520], ["f(x)", 1360, 560],
    ["∞", 80, 330], ["λ", 1100, 380], ["{ }", 360, 820], ["if", 1480, 840], ["0110", 900, 470]];
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#0b0e14"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.55"/></radialGradient>
    <g stroke="#1a2233" stroke-width="1">${grid}</g>
    <g class="tdb-glyphs" fill="#9d8bff" opacity="0.08" font-family="ui-monospace, Consolas, monospace" font-weight="800">${glyphs.map(([t, x, y], i) =>
      `<text x="${x}" y="${y}" font-size="${i % 3 ? 44 : 64}" style="animation-delay:${-i * 1.3}s">${t}</text>`).join("")}</g>
    <polyline points="${pts}" fill="none" stroke="#141a27" stroke-width="86" stroke-linejoin="round" stroke-linecap="round"/>
    <polyline points="${pts}" fill="none" stroke="#2b3a5c" stroke-width="86" stroke-linejoin="round" stroke-linecap="round" opacity="0.35" stroke-dasharray="2 10"/>
    <polyline points="${pts}" fill="none" stroke="#4a5f8f" stroke-width="3" stroke-linejoin="round" stroke-dasharray="14 18" class="tdb-flow"/>
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}

// Laboratori de Circuits: una placa de circuit vista des de dalt (verd fosc), amb pistes de coure que giren en angle
// recte, forats amb soldadura, xips amb potes, resistències i LEDs que parpellegen. El camí és un bus ample de coure
// daurat amb les línies de dades que hi corren. Tot continua fora del mapa.
function tdbLabBackground(world) {
  const P = tdbWorldPaths(world), PP = P.map(tdbPath);
  const lines = (w, attrs) => P.map(p => `<polyline points="${p.map(q => q.join(",")).join(" ")}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`).join("");
  const free = (x, y, m = 80) => PP.every(pa => { for (let d = 0; d <= pa.total; d += 20) { const [px, py] = pa.at(d); if (Math.hypot(px - x, py - y) < m) return false; } return true; })
    && world.slots.every(([sx, sy]) => Math.hypot(sx - x, sy - y) > m) && Math.hypot(world.student[0] - x, world.student[1] - y) > 130 && Math.hypot(world.crystal[0] - x, world.crystal[1] - y) > 120;
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // pistes: trossos en L que van d'un forat a un altre (també fora del mapa)
  let traces = "", pads = "";
  for (let i = 0; i < 90; i++) {
    const x = Math.round((-500 + rnd() * 2600) / 25) * 25, y = Math.round((-300 + rnd() * 1500) / 25) * 25;
    const dx = (rnd() < 0.5 ? -1 : 1) * (75 + Math.round(rnd() * 8) * 25), dy = (rnd() < 0.5 ? -1 : 1) * (50 + Math.round(rnd() * 6) * 25);
    traces += `<path d="M${x} ${y} H${x + dx} V${y + dy}${rnd() < 0.5 ? ` H${x + dx + (dx > 0 ? 50 : -50)}` : ""}"/>`;
    pads += `<circle cx="${x}" cy="${y}" r="7"/><circle cx="${x + dx}" cy="${y + dy}" r="7"/>`;
  }
  // components a llocs lliures: xips, resistències i LEDs
  const chip = (x, y, w, h) => `<g transform="translate(${x} ${y})"><rect x="${-w / 2 - 4}" y="${-h / 2 + 4}" width="${w + 8}" height="${h}" fill="#000" opacity="0.35"/>
    ${Array.from({ length: Math.floor(w / 16) }, (_, i) => { const px = -w / 2 + 10 + i * 16; return `<rect x="${px - 3}" y="${-h / 2 - 9}" width="6" height="10" fill="#c9c9c9"/><rect x="${px - 3}" y="${h / 2 - 1}" width="6" height="10" fill="#c9c9c9"/>`; }).join("")}
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="4" fill="#15171c" stroke="#2c3038" stroke-width="2"/><circle cx="${-w / 2 + 10}" cy="${-h / 2 + 10}" r="3.5" fill="#2c3038"/>
    <text y="6" text-anchor="middle" font-size="13" font-family="ui-monospace, Consolas, monospace" fill="#5a6270">${["μC", "ALU", "RAM", "CPU", "IO"][Math.floor(rnd() * 5)]}</text></g>`;
  const res = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-34 0 H34" stroke="#b8b8b8" stroke-width="3"/><rect x="-20" y="-8" width="40" height="16" rx="7" fill="#d8b98a"/>
    ${[-10, -3, 4, 12].map((xx, i) => `<rect x="${xx}" y="-8" width="3.5" height="16" fill="${["#8a4a1a", "#000", "#d43a2a", "#d8a83a"][i]}"/>`).join("")}</g>`;
  const led = (x, y, c, i) => `<g transform="translate(${x} ${y})"><circle r="14" fill="${c}" opacity="0.18" class="tdb-led" style="animation-delay:${(-i * 0.7).toFixed(1)}s"/><circle r="7" fill="${c}"/><circle cx="-2" cy="-2" r="2.4" fill="#fff" opacity="0.8"/></g>`;
  let comps = "";
  for (let i = 0, n = 0; i < 500 && n < 16; i++) {
    const x = Math.round(rnd() * 1600), y = Math.round(40 + rnd() * 820), kind = n % 4;
    if (!free(x, y, kind === 0 ? 120 : 80)) continue;
    comps += kind === 0 ? chip(x, y, 64 + Math.round(rnd() * 3) * 16, 40) : kind === 1 ? res(x, y, rnd() < 0.5 ? 0 : 90) : led(x, y, ["#ff4a5a", "#4aff8a", "#ffd84a", "#4ad8ff"][n % 4], n);
    n++;
  }
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#0a1a12"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.55"/></radialGradient>
    <g stroke="#14382a" stroke-width="7" fill="none" stroke-linejoin="round">${traces}</g>
    <g stroke="#1f5a3e" stroke-width="2.5" fill="none" stroke-linejoin="round">${traces}</g>
    <g fill="#c9a24a" opacity="0.55">${pads}</g><g fill="#0a1a12">${pads.replace(/r="7"/g, 'r="3"')}</g>
    ${comps}
    ${lines(96, 'stroke="#061009" opacity="0.7"')}${lines(80, 'stroke="#7a5a1e"')}${lines(68, 'stroke="#b8862a"')}${lines(60, 'stroke="#d9a63a" opacity="0.35"')}
    ${lines(46, 'stroke="#8a6420" opacity="0.5"')}${lines(3, 'stroke="#fff2c0" stroke-dasharray="10 30" opacity="0.55" class="tdb-flow"')}
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}

// Bosc de nit vist des de dalt: terra de molsa i fulles, capçades fosques a les vores (continuen fora del mapa), el sender
// de terra amb arrels que el creuen i pedretes, bolets i falgueres entre les lleixes de buits, i cucs de llum que suren.
// Món 3: la sala de servidors. Terra de rajoles tècniques (amb reixetes), files de racks amb llumetes que fan
// pampallugues i safates de cables; el camí és la passarel·la entre els racks
// Món 4: el núvol. Cel de nit blau fosc, núvols de cotó per tot arreu i cables de llum que baixen; el camí, plataformes
// de llum que suren (amb la vora brillant)
function tdbCloudBackground(world) {
  const P = tdbWorldPaths(world);
  const lines = (w, attrs) => P.map(p => `<polyline points="${p.map(q => q.join(",")).join(" ")}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`).join("");
  let seed = 53;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cloud = (x, y, k, o) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${k.toFixed(2)})" opacity="${o.toFixed(2)}">
    <path d="M-90 20 C-110 20 -112 -8 -88 -10 C-90 -40 -50 -48 -36 -26 C-28 -58 22 -58 28 -26 C44 -44 82 -36 78 -8 C104 -8 108 20 86 20 Z" fill="#dfe9ff"/>
    <path d="M-90 20 C-60 10 60 10 86 20 Z" fill="#b8c8ef"/></g>`;
  const far = Array.from({ length: 26 }, () => cloud(-500 + rnd() * 2700, -300 + rnd() * 1500, 0.8 + rnd() * 1.6, 0.06 + rnd() * 0.08)).join("");
  const near = Array.from({ length: 12 }, () => cloud(-300 + rnd() * 2300, -100 + rnd() * 1100, 0.6 + rnd() * 0.8, 0.12 + rnd() * 0.1)).join("");
  const stars = Array.from({ length: 90 }, () => `<circle cx="${(-600 + rnd() * 2800).toFixed(0)}" cy="${(-400 + rnd() * 1700).toFixed(0)}" r="${(0.8 + rnd() * 1.8).toFixed(1)}" fill="#fff" opacity="${(0.2 + rnd() * 0.5).toFixed(2)}"/>`).join("");
  const cables = Array.from({ length: 10 }, (_, i) => { const x = -200 + i * 220 + rnd() * 80;
    return `<path d="M${x.toFixed(0)} -400 C${(x + 40).toFixed(0)} 0 ${(x - 40).toFixed(0)} 400 ${(x + 20).toFixed(0)} 1300" stroke="#4ad8ff" stroke-width="2" fill="none" opacity="0.18"/>
      <circle r="4" fill="#bff4ff" class="tdb-packet" style="offset-path: path('M${x.toFixed(0)} -400 C${(x + 40).toFixed(0)} 0 ${(x - 40).toFixed(0)} 400 ${(x + 20).toFixed(0)} 1300'); animation-delay:${(-rnd() * 6).toFixed(1)}s"/>`; }).join("");
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#0b1430"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.5"/></radialGradient>
    ${stars}${far}${cables}${near}
    ${lines(110, 'stroke="#000" opacity="0.35" transform="translate(10 26)"')}${lines(92, 'stroke="#2a4a8a"')}${lines(78, 'stroke="#3a64b4"')}
    ${lines(60, 'stroke="#5a86d8" opacity="0.55"')}${lines(4, 'stroke="#bff4ff" stroke-dasharray="14 26" opacity="0.6" class="tdb-flow"')}
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}
// Servidor Abissal: el fons del mar, quasi negre i blau. Racks de servidors enfonsats amb llumetes, cables de fibra
// que suren com algues, medusos que brillen, bambolles que pugen i, al mig de l'espiral, el cristall com una perla.
// El camí és un canal de llum blava entre la sorra fosca
// ---- Acte 2, l'Abisme: un bioma per sala ----
// ajudes comunes: traçats, llocs lliures (lluny del camí, les plataformes, l'estudiant i el cristall) i atzar amb llavor
function tdbSeaKit(world, seed0) {
  const P = tdbWorldPaths(world), PP = P.map(tdbPath);
  const lines = (w, attrs) => P.map(p => `<polyline points="${p.map(q => q.join(",")).join(" ")}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`).join("");
  const free = (x, y, m) => PP.every(pa => { for (let d = 0; d <= pa.total; d += 20) { const [px, py] = pa.at(d); if (Math.hypot(px - x, py - y) < m + 44) return false; } return true; })
    && world.slots.every(([sx, sy]) => Math.hypot(sx - x, sy - y) > m + 60) && Math.hypot(world.student[0] - x, world.student[1] - y) > m + 110 && Math.hypot(world.crystal[0] - x, world.crystal[1] - y) > m + 90;
  let seed = seed0;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const spots = (n, m, tries = 700) => { const out = []; for (let i = 0; i < tries && out.length < n; i++) { const x = -250 + rnd() * 2100, y = -80 + rnd() * 1060; if (free(x, y, m) && out.every(([ox, oy]) => Math.hypot(ox - x, oy - y) > m * 2)) out.push([x, y]); } return out; };
  const f = v => v.toFixed(0);
  return { P, PP, lines, free, rnd, spots, f };
}
// Informàtica: l'Estació del Silenci. Fons de plaques de circuit cobertes de llim, cables submarins gruixuts (armats, a
// ratlles) que travessen el fons amb polsos de llum que hi viatgen, repetidors amb llums i un sonar que fa ones al cristall.
// El camí és una rasa de dades: un canal fosc amb les vores cian.
function tdbCableBackground(world) {
  const { lines, rnd, spots, f } = tdbSeaKit(world, 201);
  // pistes de circuit sota el llim (rectes i a 45°, amb vies redones al final)
  let pcb = "";
  for (let i = 0; i < 46; i++) { let x = -300 + rnd() * 2200, y = -150 + rnd() * 1200, d = `M${f(x)} ${f(y)}`;
    for (let k = 0; k < 3; k++) { const L = 60 + rnd() * 160, a = Math.floor(rnd() * 8) * 45 * Math.PI / 180; x += Math.cos(a) * L; y += Math.sin(a) * L; d += ` L${f(x)} ${f(y)}`; }
    pcb += `<path d="${d}" stroke="#123a3a" stroke-width="5" fill="none" stroke-linejoin="round"/><circle cx="${f(x)}" cy="${f(y)}" r="8" fill="#0a2424" stroke="#1d5a52" stroke-width="3"/>`; }
  // cables submarins: corbes llargues de vora a vora, amb la funda a ratlles i polsos de llum
  const cables = [[-300, 40, 700, 520, 1100, -60, 1900, 300], [-300, 980, 400, 640, 1200, 1040, 1900, 620], [600, -200, 300, 500, 1300, 400, 1000, 1100]].map(([x0, y0, a, b, c, d2, x1, y1], i) => {
    const dd = `M${x0} ${y0} C${a} ${b} ${c} ${d2} ${x1} ${y1}`;
    return `<path d="${dd}" stroke="#000" stroke-width="34" opacity="0.35" fill="none" transform="translate(6 12)"/><path d="${dd}" stroke="#20242c" stroke-width="30" fill="none"/>
      <path d="${dd}" stroke="#3a4250" stroke-width="30" stroke-dasharray="6 22" fill="none"/><path d="${dd}" stroke="#2a3038" stroke-width="12" fill="none"/>
      <path class="tdb-pulse" style="animation-delay:${-i * 1.3}s" d="${dd}" stroke="${["#4ad8ff", "#c58cff", "#3fdc8a"][i]}" stroke-width="5" stroke-dasharray="40 900" fill="none" stroke-linecap="round"/>`; }).join("");
  // repetidors (càpsules amb llums) i caixes d'empalme
  const pods = spots(8, 60).map(([x, y], n) => n % 2 ? `<g transform="translate(${f(x)} ${f(y)}) rotate(${f((rnd() - 0.5) * 60)})"><rect x="-46" y="-20" width="92" height="40" rx="20" fill="#000" opacity="0.35" transform="translate(6 10)"/>
      <rect x="-46" y="-20" width="92" height="40" rx="20" fill="#2a3442" stroke="#4a5a6e" stroke-width="2"/><path d="M-20 -20 V20 M20 -20 V20" stroke="#1a2230" stroke-width="4"/>
      ${[-32, 0, 32].map((xx, j) => `<circle class="tdb-led" cx="${xx}" cy="0" r="4" fill="${["#4ad8ff", "#3fdc8a", "#ffe27a"][(j + n) % 3]}" style="animation-delay:${(-rnd() * 2).toFixed(1)}s"/>`).join("")}</g>`
    : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f((rnd() - 0.5) * 40)})"><rect x="-30" y="-30" width="60" height="60" rx="6" fill="#000" opacity="0.35" transform="translate(6 10)"/>
      <rect x="-30" y="-30" width="60" height="60" rx="6" fill="#1c2a36" stroke="#3a5468" stroke-width="2"/><rect x="-18" y="-18" width="36" height="36" rx="3" fill="#0e1822"/>
      <path d="M-30 -10 H-44 M-30 10 H-44 M30 -10 H44 M30 10 H44 M-10 -30 V-44 M10 30 V44" stroke="#3a5468" stroke-width="4"/>
      <circle class="tdb-led" cx="0" cy="0" r="6" fill="#c58cff" style="animation-delay:${(-rnd() * 2).toFixed(1)}s"/></g>`).join("");
  const bubbles = Array.from({ length: 26 }, () => `<circle class="tdb-bubble" style="animation-delay:${(-rnd() * 9).toFixed(1)}s; animation-duration:${(7 + rnd() * 6).toFixed(1)}s" cx="${f(-300 + rnd() * 2200)}" cy="${f(700 + rnd() * 500)}" r="${(2 + rnd() * 4).toFixed(1)}" fill="none" stroke="#bff4ff" stroke-width="1.4" opacity="0.5"/>`).join("");
  const [cx, cy] = world.crystal;
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#060c1c"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.4" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.7"/></radialGradient>
    <radialGradient id="tdb-pearl" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="340"><stop offset="0" stop-color="#4ad8ff" stop-opacity="0.22"/><stop offset="1" stop-color="#4ad8ff" stop-opacity="0"/></radialGradient>
    <g opacity="0.8">${pcb}</g>${cables}${pods}
    <circle cx="${cx}" cy="${cy}" r="340" fill="url(#tdb-pearl)"/>
    ${[0, 1, 2].map(i => `<circle class="tdb-sonar" style="animation-delay:${-i * 1.3}s; transform-origin:${cx}px ${cy}px" cx="${cx}" cy="${cy}" r="260" fill="none" stroke="#4ad8ff" stroke-width="3"/>`).join("")}
    ${lines(104, 'stroke="#000" opacity="0.45" transform="translate(8 18)"')}${lines(94, 'stroke="#2a6a8a"')}${lines(84, 'stroke="#081424"')}
    ${lines(60, 'stroke="#0c1e34"')}${lines(3, 'stroke="#4ad8ff" stroke-dasharray="2 16" opacity="0.6" class="tdb-flow"')}
    ${bubbles}<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}
// Forestal: la Marea Negra, un escull viu. Aigua més clara i verdosa, raigs de sol que entren de dalt, fons d'arena amb
// praderies de posidònia que es mouen, corals, roques, estrelles de mar i un banc de peixos. El petroli taca les vores.
// El camí és un llit d'arena més clara on l'aigua corre.
// els raigs de llum que baixen de la superfície a la Cúpula (x de dalt, en la vista): on cauen al camí, no hi ha foscor
const TD_REEF_RAYS = [200, 620, 1080, 1460];
const tdbInRay = (sx, sy) => TD_REEF_RAYS.some(x => { const k = (sy + 200) / 1300; return Math.abs(sx - (x + k * 140)) <= 60 + k * 60; });
function tdbReefBackground(world) {
  const { lines, rnd, spots, f } = tdbSeaKit(world, 301);
  const sand = Array.from({ length: 36 }, () => `<ellipse cx="${f(-600 + rnd() * 2800)}" cy="${f(-400 + rnd() * 1700)}" rx="${f(70 + rnd() * 150)}" ry="${f(24 + rnd() * 50)}" fill="${rnd() < 0.5 ? "#173a3a" : "#21484a"}" opacity="0.8"/>`).join("");
  const blade = (x, y, h, c, j) => `<path class="tdb-kelp" style="animation-delay:${(-rnd() * 6).toFixed(1)}s; transform-origin:${f(x)}px ${f(y)}px" d="M${f(x)} ${f(y)} q${f(-8 + j * 5)} ${f(-h / 2)} ${f(-4 + j * 4)} ${f(-h)}" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  // praderies de posidònia (mates de fulles llargues)
  const meadows = spots(14, 45).map(([x, y]) => `<ellipse cx="${f(x)}" cy="${f(y + 6)}" rx="58" ry="20" fill="#0a2222" opacity="0.6"/>` + Array.from({ length: 7 }, (_, j) => blade(x - 36 + j * 12, y + 8, 46 + rnd() * 40, ["#3f8a4a", "#4fa35a", "#2f7040"][j % 3], (j % 3) - 1)).join("")).join("");
  // corals ramificats i roques amb estrelles de mar
  const reef = spots(14, 40).map(([x, y], n) => n % 3 === 2
    ? `<g transform="translate(${f(x)} ${f(y)})"><ellipse cx="8" cy="12" rx="56" ry="34" fill="#000" opacity="0.3"/><path d="M-52 8 Q-44 -30 -4 -32 Q44 -34 52 4 Q44 34 0 36 Q-44 34 -52 8 Z" fill="#2c3e3a" stroke="#3e5650" stroke-width="2"/>
      <path transform="translate(${f(-18 + rnd() * 30)} ${f(-8 + rnd() * 10)}) rotate(${f(rnd() * 70)})" d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4 Z" fill="#ff8a5a" stroke="#c8582a" stroke-width="1.4"/></g>`
    : (() => { const c = ["#ff7a8a", "#ffa24a", "#c58cff"][n % 3]; let d = "";
        for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * 0.42, L = 34 + rnd() * 18, x1 = Math.cos(a) * L, y1 = Math.sin(a) * L;
          d += `M0 6 Q${f(x1 * 0.4)} ${f(y1 * 0.6)} ${f(x1)} ${f(y1)} M${f(x1 * 0.6)} ${f(y1 * 0.6)} l${f(x1 * 0.35 + 8)} ${f(y1 * 0.2)} `; }
        return `<g transform="translate(${f(x)} ${f(y)})"><ellipse cx="4" cy="10" rx="44" ry="14" fill="#000" opacity="0.3"/><path d="${d}" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"/></g>`; })()).join("");
  // taques de petroli a les vores (la Marea Negra), amb reflex irisat
  const oil = spots(4, 50).map(([x, y]) => `<path transform="translate(${f(x)} ${f(y)}) rotate(${f(rnd() * 180)})" d="M-54 0 Q-50 -26 -10 -24 Q30 -36 50 -8 Q60 20 20 26 Q-20 36 -54 0 Z" fill="#0c0a08" opacity="0.85"/>
      <path transform="translate(${f(x)} ${f(y)})" d="M-30 -4 Q0 -14 30 -2" stroke="url(#tdb-sheen)" stroke-width="4" fill="none" opacity="0.6"/>`).join("");
  // un banc de peixos que travessa el fons
  const fish = `<g class="tdb-school">${Array.from({ length: 14 }, (_, i) => { const x = (i % 5) * 34 + rnd() * 14, y = Math.floor(i / 5) * 26 + rnd() * 10;
    return `<path transform="translate(${f(x)} ${f(y)})" d="M8 0 Q20 -8 32 0 Q20 8 8 0 Z M8 0 l-8 -6 v12 Z" fill="#cfe8e0" opacity="0.55"/>`; }).join("")}</g>`;
  const rays = TD_REEF_RAYS.map((x, i) => `<path class="tdb-ray" style="animation-delay:${-i * 2}s" d="M${x - 60} -200 L${x + 60} -200 L${x + 260} 1100 L${x + 20} 1100 Z" fill="#e8ffd8" opacity="0.06"/>`).join("");
  const bubbles = Array.from({ length: 22 }, () => `<circle class="tdb-bubble" style="animation-delay:${(-rnd() * 9).toFixed(1)}s; animation-duration:${(7 + rnd() * 6).toFixed(1)}s" cx="${f(-300 + rnd() * 2200)}" cy="${f(700 + rnd() * 500)}" r="${(2 + rnd() * 4).toFixed(1)}" fill="none" stroke="#e6fff4" stroke-width="1.4" opacity="0.5"/>`).join("");
  const [cx, cy] = world.crystal;
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#0c2a2c"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="0.9" stop-color="#021010" stop-opacity="0.6"/></radialGradient>
    <radialGradient id="tdb-pearl" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="320"><stop offset="0" stop-color="#9be36a" stop-opacity="0.22"/><stop offset="1" stop-color="#9be36a" stop-opacity="0"/></radialGradient>
    <linearGradient id="tdb-sheen" x1="0" x2="1"><stop offset="0" stop-color="#4ad8ff"/><stop offset="0.5" stop-color="#c89aff"/><stop offset="1" stop-color="#7fd49c"/></linearGradient>
    ${sand}${oil}${meadows}${reef}<circle cx="${cx}" cy="${cy}" r="320" fill="url(#tdb-pearl)"/>
    ${lines(104, 'stroke="#000" opacity="0.3" transform="translate(8 18)"')}${lines(92, 'stroke="#8a7a52"')}${lines(80, 'stroke="#c8b480"')}
    ${lines(50, 'stroke="#d8c896" opacity="0.7"')}${lines(4, 'stroke="#ffffff" stroke-dasharray="14 26" opacity="0.45" class="tdb-flow"')}
    ${fish}${rays}${bubbles}<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}
// Corrents de l'Abisme: fletxes (›) dins de l'aigua del camí, cap avant (a favor) o cap enrere (en contra), que es mouen
function tdbCurrentsArt(world) {
  const C = (world.base || world).currents;
  if (!C) return "";
  const PP = tdbPath(world.path), off = PP.total - tdbPath((world.base || world).path).total;
  let s = "";
  for (const [a, b, k] of C) for (let d = a + 30; d < b; d += 70) {
    const [x, y] = PP.at(d + off), [x2, y2] = PP.at(d + off + 4), ang = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI + (k < 1 ? 180 : 0);
    s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><path class="tdb-current${k < 1 ? " against" : ""}" d="M-10 -14 L6 0 L-10 14" fill="none" stroke="${k < 1 ? "#ff9a7a" : "#7fe8ff"}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  }
  return `<g class="tdb-currents" pointer-events="none">${s}</g>`;
}
function tdbAbyssBackground(world) {
  const P = tdbWorldPaths(world), PP = P.map(tdbPath);
  const lines = (w, attrs) => P.map(p => `<polyline points="${p.map(q => q.join(",")).join(" ")}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`).join("");
  const free = (x, y, m) => PP.every(pa => { for (let d = 0; d <= pa.total; d += 20) { const [px, py] = pa.at(d); if (Math.hypot(px - x, py - y) < m + 44) return false; } return true; })
    && world.slots.every(([sx, sy]) => Math.hypot(sx - x, sy - y) > m + 60) && Math.hypot(world.student[0] - x, world.student[1] - y) > 150 && Math.hypot(world.crystal[0] - x, world.crystal[1] - y) > 120;
  let seed = 77;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const sand = Array.from({ length: 40 }, () => `<ellipse cx="${(-600 + rnd() * 2800).toFixed(0)}" cy="${(-400 + rnd() * 1700).toFixed(0)}" rx="${(60 + rnd() * 140).toFixed(0)}" ry="${(20 + rnd() * 50).toFixed(0)}" fill="${rnd() < 0.5 ? "#06121c" : "#0d2030"}" opacity="0.8"/>`).join("");
  // racks enfonsats, vistos des de dalt (inclinats, amb llumetes que parpellegen)
  let racks = "";
  for (let i = 0, n = 0; i < 600 && n < 9; i++) { const x = -300 + rnd() * 2200, y = -150 + rnd() * 1200; if (!free(x, y, 70)) continue; n++;
    const r = (rnd() - 0.5) * 40;
    racks += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${r.toFixed(0)})"><rect x="-34" y="-58" width="68" height="116" rx="5" fill="#000" opacity="0.4" transform="translate(10 14)"/>
      <rect x="-34" y="-58" width="68" height="116" rx="5" fill="#0f2236" stroke="#1e4a66" stroke-width="2"/>
      ${[-44, -26, -8, 10, 28, 46].map((yy, j) => `<rect x="-26" y="${yy - 6}" width="52" height="11" rx="2" fill="#0a1828"/><circle class="tdb-led" cx="18" cy="${yy}" r="2.6" fill="${["#4ad8ff", "#3fdc8a", "#c58cff"][(j + n) % 3]}" style="animation-delay:${(-rnd() * 2).toFixed(1)}s"/>`).join("")}
      <path d="M-34 -20 Q-10 -30 34 -10" stroke="#2a6a5a" stroke-width="3" fill="none" opacity="0.6"/></g>`; }
  // cables de fibra que suren com algues (es mouen a poc a poc)
  const kelp = Array.from({ length: 14 }, (_, i) => { const x = -200 + i * 150 + rnd() * 60, y0 = 960 + rnd() * 60, h = 260 + rnd() * 260;
    return `<path class="tdb-kelp" style="animation-delay:${(-rnd() * 6).toFixed(1)}s; transform-origin:${x.toFixed(0)}px ${y0.toFixed(0)}px" d="M${x.toFixed(0)} ${y0.toFixed(0)} C${(x - 30).toFixed(0)} ${(y0 - h * 0.35).toFixed(0)} ${(x + 30).toFixed(0)} ${(y0 - h * 0.65).toFixed(0)} ${(x - 10).toFixed(0)} ${(y0 - h).toFixed(0)}" stroke="${i % 2 ? "#4ad8ff" : "#3fdc8a"}" stroke-width="3" fill="none" opacity="0.22"/>`; }).join("");
  // medusos de llum que suren pels racons
  const jelly = [[1560, 220], [60, 140], [1540, 880], [900, 40]].map(([x, y], i) => `<g class="tdb-jelly" style="animation-delay:${-i * 1.6}s" transform="translate(${x} ${y})"><path d="M-22 0 Q-22 -26 0 -26 Q22 -26 22 0 Q11 -5 0 0 Q-11 -5 -22 0 Z" fill="#c58cff" opacity="0.35" stroke="#e0c8ff" stroke-width="2"/>
    ${[-14, -5, 5, 14].map(dx => `<path d="M${dx} -2 q4 14 -2 28 q-4 10 2 20" stroke="#e0c8ff" stroke-width="1.6" fill="none" opacity="0.5"/>`).join("")}</g>`).join("");
  const bubbles = Array.from({ length: 34 }, () => `<circle class="tdb-bubble" style="animation-delay:${(-rnd() * 9).toFixed(1)}s; animation-duration:${(7 + rnd() * 6).toFixed(1)}s" cx="${(-300 + rnd() * 2200).toFixed(0)}" cy="${(700 + rnd() * 500).toFixed(0)}" r="${(2 + rnd() * 5).toFixed(1)}" fill="none" stroke="#bff4ff" stroke-width="1.4" opacity="0.4"/>`).join("");
  const [cx, cy] = world.crystal;
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#03101a"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.4" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.65"/></radialGradient>
    <radialGradient id="tdb-pearl" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="360"><stop offset="0" stop-color="#4ad8ff" stop-opacity="0.22"/><stop offset="1" stop-color="#4ad8ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="tdb-caustic" gradientUnits="userSpaceOnUse" cx="700" cy="-200" r="1300"><stop offset="0" stop-color="#5ab8ff" stop-opacity="0.12"/><stop offset="1" stop-color="#5ab8ff" stop-opacity="0"/></radialGradient>
    ${sand}<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-caustic)"/>${kelp}${racks}
    <circle cx="${cx}" cy="${cy}" r="360" fill="url(#tdb-pearl)"/>
    ${lines(104, 'stroke="#000" opacity="0.4" transform="translate(8 18)"')}${lines(90, 'stroke="#0b2a3e"')}${lines(74, 'stroke="#103a56"')}
    ${lines(40, 'stroke="#1a5a7e" opacity="0.6"')}${lines(4, 'stroke="#7fe8ff" stroke-dasharray="10 24" opacity="0.7" class="tdb-flow"')}
    ${jelly}${bubbles}
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}
// La Defensa del TFG: la sala d'actes vista des de dalt. Parquet, una catifa roja que fa de camí, files de cadires del
// públic, el projector amb la diapositiva que brilla, i la taula del tribunal (tres cadires i tres micròfons) al costat
// del cristall. Les coses només van on no hi ha cap dels dos traçats
function tdbDefenseBackground(world) {
  const b = world.base || world, P = tdbWorldPaths(world);
  const all = (b.layouts || [world.path]).flatMap(L => Array.isArray(L[0][0]) ? L : [L]).map(tdbPath); // tots els traçats (n'hi ha amb diverses entrades)
  const lines = (w, attrs) => P.map(p => `<polyline points="${p.map(q => q.join(",")).join(" ")}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`).join("");
  const free = (x, y, m) => all.every(pa => { for (let d = 0; d <= pa.total; d += 20) { const [px, py] = pa.at(d); if (Math.hypot(px - x, py - y) < m + 44) return false; } return true; })
    && world.slots.every(([sx, sy]) => Math.hypot(sx - x, sy - y) > m + 55) && Math.hypot(world.student[0] - x, world.student[1] - y) > 150 && Math.hypot(world.crystal[0] - x, world.crystal[1] - y) > 110;
  let seed = 83;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let planks = "";
  for (let y = -900; y <= 1800; y += 36) { const off = ((y / 36) % 3) * 70; for (let x = -1600 - off; x <= 3200; x += 210) planks += `<rect x="${x}" y="${y}" width="208" height="34" rx="2" fill="${["#2a1c12", "#2f2015", "#271a10"][Math.abs((x + y) / 2 | 0) % 3]}"/>`; }
  const chair = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-14" y="-12" width="28" height="24" rx="4" fill="#3a1a22"/><rect x="-14" y="-16" width="28" height="7" rx="3" fill="#5a2a34"/></g>`;
  let chairs = "";
  for (let i = 0, n = 0; i < 1200 && n < 26; i++) { const x = -200 + rnd() * 2000, y = -100 + rnd() * 1100; if (!free(x, y, 18)) continue; n++; chairs += chair(Math.round(x / 40) * 40, Math.round(y / 40) * 40); }
  // la taula del tribunal (tres micròfons i tres cadires), dalt a la dreta si hi cap; si no, al primer lloc lliure
  let table = "";
  for (const [x, y] of [[1180, 60], [1500, 470], [760, 880], [100, 880], [1560, 300]]) if (free(x, y, 70)) {
    table = `<g transform="translate(${x} ${y})"><rect x="-130" y="-26" width="260" height="52" rx="6" fill="#000" opacity="0.4" transform="translate(8 12)"/>
      <rect x="-130" y="-26" width="260" height="52" rx="6" fill="#5a3a20" stroke="#8a5a30" stroke-width="3"/>
      ${[-80, 0, 80].map(dx => `<circle cx="${dx}" cy="-40" r="16" fill="#1a2a44"/><path d="M${dx} -14 v-6" stroke="#ccc" stroke-width="3"/><circle cx="${dx}" cy="-4" r="5" fill="#222"/><rect x="${dx - 16}" y="2" width="32" height="18" rx="2" fill="#f4f0e4" opacity="0.85"/>`).join("")}</g>`;
    break;
  }
  // el projector i la pantalla amb la diapositiva («TFG» fet amb pictogrames: barres i un gràfic)
  let screen = "";
  for (const [x, y] of [[180, 40], [-120, 500], [1600, 880], [700, 40]]) if (free(x, y, 60)) {
    screen = `<g transform="translate(${x} ${y})"><rect x="-120" y="-50" width="240" height="100" rx="6" fill="#0d1a2c" stroke="#4ad8ff" stroke-width="3"/><rect class="tdb-slide" x="-110" y="-40" width="220" height="80" rx="3" fill="#4ad8ff" opacity="0.18"/>
      <path d="M-90 20 V0 M-70 20 V-14 M-50 20 V-6 M-30 20 V-24" stroke="#bff4ff" stroke-width="10"/><path d="M10 14 L40 -6 L60 4 L90 -24" stroke="#ffd27a" stroke-width="4" fill="none"/></g>`;
    break;
  }
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#1e140c"/>${planks}
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.6"/></radialGradient>
    <radialGradient id="tdb-spot" gradientUnits="userSpaceOnUse" cx="1200" cy="200" r="900"><stop offset="0" stop-color="#ffe8b0" stop-opacity="0.14"/><stop offset="1" stop-color="#ffe8b0" stop-opacity="0"/></radialGradient>
    ${chairs}${screen}${table}
    ${lines(100, 'stroke="#000" opacity="0.35" transform="translate(8 16)"')}${lines(84, 'stroke="#6a1a24"')}${lines(70, 'stroke="#8a2430"')}
    ${lines(60, 'stroke="#c8963a" stroke-dasharray="2 14" opacity="0.5"')}${lines(4, 'stroke="#ffd27a" stroke-dasharray="10 26" opacity="0.45" class="tdb-flow"')}
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-spot)"/>
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}
function tdbServerBackground(world) {
  const P = tdbWorldPaths(world), PP = P.map(tdbPath);
  const lines = (w, attrs) => P.map(p => `<polyline points="${p.map(q => q.join(",")).join(" ")}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`).join("");
  const free = (x, y, mx, my) => PP.every(pa => { for (let d = 0; d <= pa.total; d += 20) { const [px, py] = pa.at(d); if (Math.abs(px - x) < mx + 50 && Math.abs(py - y) < my + 50) return false; } return true; })
    && world.slots.every(([sx, sy]) => Math.abs(sx - x) > mx + 60 || Math.abs(sy - y) > my + 60) && Math.hypot(world.student[0] - x, world.student[1] - y) > 170 && Math.hypot(world.crystal[0] - x, world.crystal[1] - y) > 150;
  let seed = 41;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let tiles = "";
  for (let x = -1600; x <= 3200; x += 100) tiles += `<line x1="${x}" y1="-900" x2="${x}" y2="1800"/>`;
  for (let y = -900; y <= 1800; y += 100) tiles += `<line x1="-1600" y1="${y}" x2="3200" y2="${y}"/>`;
  const vents = Array.from({ length: 40 }, () => { const x = Math.round((-600 + rnd() * 2800) / 100) * 100 + 10, y = Math.round((-400 + rnd() * 1700) / 100) * 100 + 10;
    return `<rect x="${x}" y="${y}" width="80" height="80" fill="#0e1622"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${x + 8}" y="${y + 8 + i * 11}" width="64" height="5" rx="2" fill="#1a2738"/>`).join("")}`; }).join("");
  // un rack vist des de dalt i davant: caixa fosca amb ranures i llumetes (verdes, blaves i alguna roja)
  // (les llumetes de cada rack van en 3 grups que parpellegen desfasats: 3 animacions per rack en lloc d'una per llum,
  // que eren 366 al món 3; es crida rnd() igual que abans perquè els racks no canvien de lloc)
  const rack = (x, y, w, h) => { const slots = [], leds = [[], [], []];
    for (let yy = y + 14; yy < y + h - 10; yy += 16) { slots.push(`<rect x="${x + 8}" y="${yy}" width="${w - 16}" height="9" rx="2" fill="#141c2a"/>`);
      [0, 1, 2].forEach(i => { const ph = Math.floor(rnd() * 3); leds[ph].push(`<circle cx="${x + 16 + i * 9}" cy="${yy + 4.5}" r="2.6" fill="${["#3fdc8a", "#4ad8ff", "#3fdc8a", "#ff4a5a"][Math.floor(rnd() * (rnd() < 0.1 ? 4 : 3))]}"/>`); }); }
    const off = (x % 7) * 0.4;
    return `<g><rect x="${x + 10}" y="${y + 12}" width="${w}" height="${h}" rx="5" fill="#000" opacity="0.45"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#1c2434" stroke="#2e3a52" stroke-width="3"/>${slots.join("")}${leds.map((l, k) => l.length ? `<g class="tdb-led" style="animation-delay:${(-(off + k * 0.93) % 2.8).toFixed(2)}s">${l.join("")}</g>` : "").join("")}</g>`; };
  let racks = "";
  for (let i = 0, n = 0; i < 600 && n < 14; i++) {
    const w = 70, h = 120 + Math.round(rnd() * 3) * 30, x = Math.round(-300 + rnd() * 2100), y = Math.round(-200 + rnd() * 1300);
    if (!free(x + w / 2, y + h / 2, w / 2, h / 2)) continue;
    racks += rack(x, y, w, h); n++;
  }
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#0a0f18"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.55"/></radialGradient>
    <g stroke="#152033" stroke-width="3">${tiles}</g>${vents}${racks}
    ${lines(100, 'stroke="#05080d" opacity="0.7"')}${lines(84, 'stroke="#2a3446"')}${lines(70, 'stroke="#3a465c"')}
    ${lines(64, 'stroke="#56627a" stroke-dasharray="2 14" opacity="0.6"')}${lines(4, 'stroke="#ffd84a" stroke-dasharray="18 22" opacity="0.5"')}
    ${lines(3, 'stroke="#4ad8ff" stroke-dasharray="8 40" opacity="0.6" class="tdb-flow"')}
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}
function tdbForestBackground(world) {
  const pine = world.id === 102; // la Pineda: terra de pinassa, pinyes i capçades de pi
  const river = !!world.river; // el Riu: un riu creua el mapa i el sender el passa per ponts de fusta
  const burnt = !!world.burnt; // la Muntanya Cremada: terra de cendra, troncs negres, brases que brillen, fum i brots nous
  const heart = !!world.heart;
  const dunes = !!world.dunes; // Les Dunes: arena, crestes de duna, borró i lliris de mar, i ratlles de vent que passen // el Cor del Bosc: arrels enormes que brillen i van cap al mig, on batega el cor de l'arbre
  const P = tdbWorldPaths(world), PP = P.map(tdbPath), lines = (w, attrs) => P.map(p => `<polyline points="${p.map(q => q.join(",")).join(" ")}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`).join("");
  // lluny del camí i dels buits (per a no tapar res amb la decoració)
  const free = (x, y, m = 70) => PP.every(pa => { for (let d = 0; d <= pa.total; d += 20) { const [px, py] = pa.at(d); if (Math.hypot(px - x, py - y) < m) return false; } return true; })
    && world.slots.every(([sx, sy]) => Math.hypot(sx - x, sy - y) > m) && Math.hypot(world.student[0] - x, world.student[1] - y) > 120 && Math.hypot(world.crystal[0] - x, world.crystal[1] - y) > 110;
  let seed = pine ? 29 : 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // fulles i molsa escampades per tot (també fora del mapa)
  const leaves = Array.from({ length: 150 }, () => { const x = -700 + rnd() * 3000, y = -500 + rnd() * 1900, r = rnd() * 360, k = 0.6 + rnd() * 0.9;
    return pine ? `<path d="M-9 0 L9 0 M-7 3 L7 -3" stroke="${["#5a3a1a", "#6a4422", "#4a3016", "#7a5228"][Math.floor(rnd() * 4)]}" stroke-width="1.6" stroke-linecap="round" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${r.toFixed(0)}) scale(${(k * 1.3).toFixed(2)})"/>`
      : `<path d="M-8 0 Q0 -6 8 0 Q0 6 -8 0 Z" fill="${["#2a3a1a", "#3a2a14", "#24321a", "#4a3418"][Math.floor(rnd() * 4)]}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${r.toFixed(0)}) scale(${k.toFixed(2)})"/>`; }).join("");
  const moss = Array.from({ length: 40 }, () => `<ellipse cx="${(-600 + rnd() * 2800).toFixed(0)}" cy="${(-400 + rnd() * 1700).toFixed(0)}" rx="${(60 + rnd() * 120).toFixed(0)}" ry="${(30 + rnd() * 60).toFixed(0)}" fill="#1c2a14" opacity="0.6"/>`).join("");
  // capçades dels arbres de les vores, vistes des de dalt (cercles de fulles amb llum de lluna per un costat)
  // pi vist des de dalt: estrella de branques amb agulles i el centre més clar
  const pineCrown = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#000" opacity="0.35" transform="translate(16 20)"/>
    ${Array.from({ length: 11 }, (_, i) => { const a = i / 11 * Math.PI * 2, L = r * (0.85 + (i % 3) * 0.08); return `<path d="M0 0 L${(Math.cos(a - 0.22) * L * 0.55).toFixed(0)} ${(Math.sin(a - 0.22) * L * 0.55).toFixed(0)} L${(Math.cos(a) * L).toFixed(0)} ${(Math.sin(a) * L).toFixed(0)} L${(Math.cos(a + 0.22) * L * 0.55).toFixed(0)} ${(Math.sin(a + 0.22) * L * 0.55).toFixed(0)} Z" fill="${i % 2 ? "#13261c" : "#183022"}"/>`; }).join("")}
    <circle r="${r * 0.35}" fill="#1f3a28"/><circle cx="${-r * 0.12}" cy="${-r * 0.12}" r="${r * 0.14}" fill="#2a4a30" opacity="0.8"/></g>`;
  const crown = pine ? pineCrown : (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r + 14}" fill="#000" opacity="0.35" transform="translate(16 20)"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(i => { const a = i / 7 * Math.PI * 2; return `<circle cx="${(Math.cos(a) * r * 0.55).toFixed(0)}" cy="${(Math.sin(a) * r * 0.55).toFixed(0)}" r="${(r * 0.55).toFixed(0)}" fill="#13241a"/>`; }).join("")}
    <circle r="${r * 0.7}" fill="#173020"/><circle cx="${-r * 0.3}" cy="${-r * 0.3}" r="${r * 0.35}" fill="#20402a" opacity="0.8"/></g>`;
  const crowns = [[-120, -40, 170], [260, -120, 120], [760, -150, 140], [1240, -130, 130], [1720, -40, 180], [1760, 360, 150], [-160, 420, 160], [-120, 980, 190],
    [520, 1010, 130], [960, 1040, 150], [1760, 1000, 200], [1700, 880, 90]].map(c => crown(...c)).join("");
  // arrels que creuen el sender
  const rootSpots = world.id === 101 ? [[200, 120, 260, 190], [820, 120, 900, 185], [1340, 260, 1260, 330], [700, 400, 640, 470], [1100, 400, 1180, 470], [420, 680, 360, 750], [1000, 680, 1080, 745]]
    : PP.flatMap(pa => [0.2, 0.42, 0.63, 0.82].map(f => { const d = pa.total * f, [x, y] = pa.at(d), [x2, y2] = pa.at(d + 2), a = Math.atan2(y2 - y, x2 - x) + Math.PI / 2;
      return [x - Math.cos(a) * 46, y - Math.sin(a) * 46, x + Math.cos(a) * 46 + 14, y + Math.sin(a) * 46 + 10].map(v => Math.round(v)); }));
  const roots = rootSpots
    .map(([x0, y0, x1, y1]) => `<path d="M${x0} ${y0} Q${(x0 + x1) / 2 + 30} ${(y0 + y1) / 2} ${x1} ${y1}" stroke="#3a2614" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M${x0} ${y0} Q${(x0 + x1) / 2 + 30} ${(y0 + y1) / 2} ${x1} ${y1}" stroke="#5a3e22" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>`).join("");
  const pebbles = Array.from({ length: 50 }, () => { const pa = PP[Math.floor(rnd() * PP.length)], d = rnd() * pa.total, [x, y] = pa.at(d);
    return `<ellipse cx="${(x + (rnd() - 0.5) * 60).toFixed(0)}" cy="${(y + (rnd() - 0.5) * 50).toFixed(0)}" rx="${(3 + rnd() * 5).toFixed(1)}" ry="${(2 + rnd() * 3).toFixed(1)}" fill="#5a4a38" opacity="0.8"/>`; }).join("");
  const shroom = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="4" rx="16" ry="5" fill="#000" opacity="0.3"/><path d="M-4 2 V-10 H4 V2 Z" fill="#e8dcc4"/><path d="M-14 -8 Q0 -26 14 -8 Z" fill="#a8321e"/><circle cx="-4" cy="-14" r="2" fill="#fff4e0"/><circle cx="5" cy="-12" r="1.6" fill="#fff4e0"/></g>`;
  const fern = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="#3f6a2a" stroke-width="3" fill="none" stroke-linecap="round">${[-50, -20, 10, 40, 70].map(a => `<path d="M0 0 Q${(Math.cos((a - 90) * Math.PI / 180) * 20).toFixed(0)} ${(Math.sin((a - 90) * Math.PI / 180) * 20 - 6).toFixed(0)} ${(Math.cos((a - 90) * Math.PI / 180) * 40).toFixed(0)} ${(Math.sin((a - 90) * Math.PI / 180) * 34).toFixed(0)}"/>`).join("")}</g>`;
  const cone = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k}) rotate(${Math.round(rnd() * 360)})"><ellipse rx="9" ry="14" fill="#6a4422"/>${[-8, -2, 4].map(yy => `<path d="M-8 ${yy} Q0 ${yy + 5} 8 ${yy}" stroke="#3a2412" stroke-width="2" fill="none"/>`).join("")}</g>`;
  let deco = "";
  if (world.id === 101) deco = [shroom(560, 300), fern(870, 310, 0.9), shroom(1220, 300, 0.8), fern(300, 300), fern(380, 590), shroom(760, 585, 0.9), fern(1060, 590, 0.8), shroom(1380, 570), fern(560, 850), shroom(940, 860, 0.8), fern(1300, 850)].join("");
  else for (let i = 0, n = 0; i < 400 && n < 18; i++) { const x = rnd() * 1600, y = 40 + rnd() * 820; if (!free(x, y)) continue; n++;
    deco += pine ? (n % 3 ? cone(Math.round(x), Math.round(y), 0.8 + rnd() * 0.5) : fern(Math.round(x), Math.round(y), 0.8)) : (n % 2 ? shroom(Math.round(x), Math.round(y), 0.9) : fern(Math.round(x), Math.round(y), 0.9)); }
  const flies = Array.from({ length: 16 }, (_, i) => `<g class="tdb-ffly" style="animation-delay:${(-i * 1.7).toFixed(1)}s"><circle cx="${(rnd() * 1600).toFixed(0)}" cy="${(rnd() * 900).toFixed(0)}" r="9" fill="#d8ff6a" opacity="0.18"/><circle cx="0" cy="0" r="0"/></g>`)
    .join("").replace(/<circle cx="0" cy="0" r="0"\/>/g, "");
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#0c140c"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="0.85" stop-color="#000" stop-opacity="0.6"/></radialGradient>
    <radialGradient id="tdb-moon" gradientUnits="userSpaceOnUse" cx="1100" cy="250" r="900"><stop offset="0" stop-color="#9fd0ff" stop-opacity="0.08"/><stop offset="1" stop-color="#9fd0ff" stop-opacity="0"/></radialGradient>
    ${dunes ? tdbSand() : burnt ? tdbAsh() : `${moss}<g>${leaves}</g>`}${river ? tdbRiver(PP) : ""}${heart ? tdbHeartRoots(world) : ""}
    ${lines(100, 'stroke="#1a120a" opacity="0.6"')}${lines(84, `stroke="${dunes ? "#8a7048" : pine ? "#4a3420" : "#3a2c1c"}"`)}${lines(56, `stroke="${dunes ? "#a08458" : pine ? "#5e4428" : "#4a3824"}" opacity="0.7"`)}
    ${lines(3, 'stroke="#6a5234" stroke-dasharray="4 26" opacity="0.6"')}
    ${river ? tdbBridgesArt(PP) : ""}${pebbles}${dunes ? tdbDuneDeco(free) : burnt ? tdbBurntDeco(free) : `${roots}${deco}${crowns}`}
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-moon)" pointer-events="none"/>
    <g class="tdb-fflies">${flies}</g>
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}

// El Cor del Bosc: de les vores ixen arrels grossíssimes que s'enrosquen cap al mig, amb venes de saba que brillen i
// bateguen com un cor; al centre, la llum daurada del cor de l'arbre (on hi ha el cristall)
function tdbHeartRoots(world) {
  let seed = 91;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const [cx, cy] = world.crystal;
  const roots = Array.from({ length: 8 }, (_, i) => {
    const a = i / 8 * Math.PI * 2 + rnd() * 0.3, R = 1100, x0 = cx + Math.cos(a) * R, y0 = cy + Math.sin(a) * R * 0.75;
    const b = a + 0.9, mx = cx + Math.cos(b) * 520, my = cy + Math.sin(b) * 360, ex = cx + Math.cos(a + 1.6) * 120, ey = cy + Math.sin(a + 1.6) * 90;
    const d = `M${x0.toFixed(0)} ${y0.toFixed(0)} Q${mx.toFixed(0)} ${my.toFixed(0)} ${ex.toFixed(0)} ${ey.toFixed(0)}`, w = 22 + rnd() * 16;
    return `<path d="${d}" stroke="#000" stroke-width="${(w + 14).toFixed(0)}" fill="none" stroke-linecap="round" opacity="0.35" transform="translate(10 16)"/>
      <path d="${d}" stroke="#3a2614" stroke-width="${w.toFixed(0)}" fill="none" stroke-linecap="round"/>
      <path d="${d}" stroke="#5a3e22" stroke-width="${(w * 0.35).toFixed(0)}" fill="none" stroke-linecap="round" opacity="0.7"/>
      <path class="tdb-sap" style="animation-delay:${(-i * 0.37).toFixed(2)}s" d="${d}" stroke="#d8ff8a" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="3 55" opacity="0.7"/>`; }).join("");
  return `<radialGradient id="tdb-heart" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="420"><stop offset="0" stop-color="#ffd27a" stop-opacity="0.35"/><stop offset="0.5" stop-color="#8aff6a" stop-opacity="0.1"/><stop offset="1" stop-color="#8aff6a" stop-opacity="0"/></radialGradient>
    ${roots}<circle class="tdb-heartbeat" cx="${cx}" cy="${cy}" r="420" fill="url(#tdb-heart)" style="transform-origin:${cx}px ${cy}px"/>`;
}
// Les Dunes: arena clara amb crestes de duna (ombra a un costat), petjades i ratlles de vent que passen
function tdbSand() {
  let seed = 71;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const ridges = Array.from({ length: 22 }, () => { const x = -600 + rnd() * 2800, y = -300 + rnd() * 1500, w = 160 + rnd() * 260;
    return `<path d="M${(x - w).toFixed(0)} ${y.toFixed(0)} Q${x.toFixed(0)} ${(y - 40 - rnd() * 40).toFixed(0)} ${(x + w).toFixed(0)} ${y.toFixed(0)}" stroke="#c8a878" stroke-width="5" fill="none" opacity="0.7"/>
      <path d="M${(x - w).toFixed(0)} ${y.toFixed(0)} Q${x.toFixed(0)} ${(y - 30).toFixed(0)} ${(x + w).toFixed(0)} ${y.toFixed(0)} Q${x.toFixed(0)} ${(y + 30).toFixed(0)} ${(x - w).toFixed(0)} ${y.toFixed(0)} Z" fill="#9a7a4c" opacity="0.35"/>`; }).join("");
  const wind = Array.from({ length: 16 }, (_, i) => `<path class="tdb-wind" style="animation-delay:${(-rnd() * 5).toFixed(1)}s" d="M${(-300 + rnd() * 2000).toFixed(0)} ${(rnd() * 900).toFixed(0)} q60 -10 120 0 t120 0" stroke="#fff4e0" stroke-width="2" fill="none" opacity="0.35"/>`).join("");
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#b8956a"/>
    ${Array.from({ length: 40 }, () => `<ellipse cx="${(-600 + rnd() * 2800).toFixed(0)}" cy="${(-400 + rnd() * 1700).toFixed(0)}" rx="${(80 + rnd() * 160).toFixed(0)}" ry="${(30 + rnd() * 60).toFixed(0)}" fill="${rnd() < 0.5 ? "#a8845a" : "#c8a678"}" opacity="0.6"/>`).join("")}
    ${ridges}<g class="tdb-winds">${wind}</g>`;
}
// borró de duna (mates d'herba llarga que el vent tomba), lliris de mar blancs i alguna petxina
function tdbDuneDeco(free) {
  let seed = 73, out = "";
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0, n = 0; i < 600 && n < 26; i++) {
    const x = Math.round(-100 + rnd() * 1800), y = Math.round(-40 + rnd() * 980);
    if (!free(x, y, 50)) continue; n++;
    if (n % 4 === 0) out += `<g transform="translate(${x} ${y})"><path d="M0 0 V-18" stroke="#4a7a3a" stroke-width="2.4"/>${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="0" cy="-26" rx="3.4" ry="8" fill="#fffaf0" transform="rotate(${a} 0 -26)"/>`).join("")}<circle cy="-26" r="4" fill="#ffd27a"/></g>`;
    else if (n % 7 === 0) out += `<g transform="translate(${x} ${y}) rotate(${Math.round(rnd() * 360)})"><path d="M0 0 L-8 -12 Q0 -16 8 -12 Z" fill="#f4e0c8" stroke="#c8a070" stroke-width="1.2"/></g>`;
    else out += `<g class="tdb-grass" style="animation-delay:${(-rnd() * 3).toFixed(1)}s; transform-origin:${x}px ${y}px">${[-14, -6, 0, 6, 12].map((dx, j) => `<path d="M${x + dx / 3} ${y} Q${x + dx} ${y - 20} ${x + dx * 2 + 10} ${y - 34 - j * 2}" stroke="${j % 2 ? "#6a8a3a" : "#8aa04a"}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`).join("")}</g>`;
  }
  return out;
}
// La Muntanya Cremada: terra de cendra amb taques de carbó i brases que bateguen
function tdbAsh() {
  let seed = 61;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#1a1614"/>
    ${Array.from({ length: 50 }, () => `<ellipse cx="${(-600 + rnd() * 2800).toFixed(0)}" cy="${(-400 + rnd() * 1700).toFixed(0)}" rx="${(50 + rnd() * 130).toFixed(0)}" ry="${(25 + rnd() * 60).toFixed(0)}" fill="${rnd() < 0.5 ? "#0e0b0a" : "#2a2420"}" opacity="0.7"/>`).join("")}
    ${Array.from({ length: 70 }, (_, i) => `<circle class="tdb-ember" style="animation-delay:${(-rnd() * 3).toFixed(1)}s" cx="${(-400 + rnd() * 2400).toFixed(0)}" cy="${(-200 + rnd() * 1300).toFixed(0)}" r="${(2 + rnd() * 3).toFixed(1)}" fill="${["#ff6a1a", "#ff9a3a", "#ffc23f"][i % 3]}"/>`).join("")}`;
}
// troncs cremats drets (vistos des de dalt: soca negra amb esquerdes que brillen), brots verds i fum que puja
function tdbBurntDeco(free) {
  let seed = 67, out = "";
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0, n = 0; i < 500 && n < 22; i++) {
    const x = Math.round(-100 + rnd() * 1800), y = Math.round(20 + rnd() * 860);
    if (!free(x, y, 80)) continue;
    n++;
    if (n % 3) out += `<g transform="translate(${x} ${y})"><circle r="26" fill="#000" opacity="0.35" transform="translate(8 10)"/><circle r="22" fill="#141010"/><circle r="22" fill="none" stroke="#2a2220" stroke-width="4"/>
      <path d="M-12 -6 L-2 2 L6 -8 M-4 10 L4 4 L12 12" stroke="#ff6a1a" stroke-width="2" fill="none" class="tdb-ember" style="animation-delay:${(-rnd() * 3).toFixed(1)}s"/>
      <path d="M${(rnd() * 10 - 5).toFixed(0)} -10 C-20 -60 30 -90 0 -150" stroke="#9a9490" stroke-width="16" fill="none" stroke-linecap="round" opacity="0.08" class="tdb-smoke"/></g>`;
    else out += `<g transform="translate(${x} ${y})">${[-1, 0, 1].map(k => `<path d="M${k * 8} 6 Q${k * 10} -6 ${k * 14} -14" stroke="#7cd36a" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="${k * 14}" cy="-16" rx="4" ry="6" fill="#9fe07a" transform="rotate(${k * 30} ${k * 14} -16)"/>`).join("")}</g>`;
  }
  return out;
}
// El riu del món 3 del bosc: travessa el mapa d'esquerra a dreta i baixa pel costat del final; aigua que corre
const TDB_RIVER = "M-500 470 C-200 440 0 500 300 470 S700 430 900 480 S1180 520 1240 600 S1260 860 1300 1100";
function tdbRiver() {
  return `<path d="${TDB_RIVER}" stroke="#0a1a22" stroke-width="150" fill="none" stroke-linecap="round" opacity="0.8"/>
    <path d="${TDB_RIVER}" stroke="#163a4a" stroke-width="120" fill="none" stroke-linecap="round"/>
    <path d="${TDB_RIVER}" stroke="#1f5a6a" stroke-width="80" fill="none" stroke-linecap="round" opacity="0.7"/>
    <path d="${TDB_RIVER}" stroke="#9fe0ff" stroke-width="3" fill="none" stroke-dasharray="22 60" opacity="0.5" class="tdb-flow"/>
    <path d="${TDB_RIVER}" stroke="#cff4ff" stroke-width="2" fill="none" stroke-dasharray="8 90" stroke-dashoffset="30" opacity="0.45" class="tdb-flow slow"/>`;
}
// Ponts de fusta on el sender creua el riu (busca els punts del camí que cauen damunt de l'aigua)
function tdbBridgesArt(PP) {
  const tmp = document.createElementNS("http://www.w3.org/2000/svg", "path");
  tmp.setAttribute("d", TDB_RIVER);
  $("tdb-svg").append(tmp); // (per a mesurar-lo ha d'estar dins d'un svg)
  const L = tmp.getTotalLength(), riv = Array.from({ length: 160 }, (_, i) => { const p = tmp.getPointAtLength(L * i / 159); return [p.x, p.y]; });
  tmp.remove();
  const out = [];
  for (const pa of PP) for (let d = 0; d <= pa.total; d += 10) {
    const [x, y] = pa.at(d);
    if (riv.some(([rx, ry]) => Math.hypot(rx - x, ry - y) < 30) && !out.some(o => Math.hypot(o[0] - x, o[1] - y) < 140)) {
      const [x2, y2] = pa.at(d + 2);
      out.push([x, y, Math.atan2(y2 - y, x2 - x) * 180 / Math.PI]);
    }
  }
  return out.map(([x, y, a]) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(0)})"><rect x="-90" y="-52" width="180" height="104" fill="#000" opacity="0.3" transform="translate(8 10)"/>
    ${Array.from({ length: 9 }, (_, i) => `<rect x="${-88 + i * 20}" y="-48" width="17" height="96" rx="3" fill="${i % 2 ? "#5a3e22" : "#6a4a2a"}"/>`).join("")}
    <path d="M-92 -50 H92 M-92 50 H92" stroke="#3a2614" stroke-width="8" stroke-linecap="round"/></g>`).join("");
}

// ---------------------------------------------------------------- criatures (torres)
const TDB_TOWER_Y = -77; // el cercle rúnic de la criatura (y 108 del dibuix) cau damunt de l'anell de la plataforma (y 34)
function tdbDrawTower(t) {
  t.el?.remove();
  const [x, y] = tdbS(...tdb.world.slots[t.slot]);
  t.el = el("g", { class: `tdb-tower rar-${TD_DEFENDERS[t.id].rar}`, "data-slot": t.slot, transform: `translate(${x} ${y})` }, $("tdb-towers"));
  t.el.innerHTML = tdCreatureSvg(t.id).replace("<svg ", `<svg x="-62" y="${TDB_TOWER_Y}" width="124" height="124" `) +
    `<text class="tdb-tower-lvl" y="62" text-anchor="middle">${tdbDiamonds(t.up)}</text><text class="tdb-zz" x="30" y="-70" opacity="0">Zz</text>`;
  t.svg = t.el.querySelector(".tdc");
  t.phase = tdWoundOf(t.id); // acte 2: la Matrícula de la Terra a l'Abisme (la forma i les dades ja són les de la fase: tdMhApply)
  t.el.classList.toggle("wounded", t.phase != null && t.phase < 4);
  t.svg.style.setProperty("--regrow", `${tdRegrowTime(t.id)}s`);
  if (t.charge) t.svg.style.setProperty("--q", (t.charge / TD_DEFENDERS[t.id].charge.max).toFixed(3));
  for (const part of ["l", "r"]) if (t.parts?.[part]?.out) t.svg.classList.add(`thrown-${part}`);
}
// Punt del mapa d'on ix la peça que llança la criatura (l / r / c), a partir del dibuix (viewBox -6 -10 132 132 en 124 px)
function tdbThrowFrom(t, side, sel = null) { // (sel: una peça concreta, com els nodes de l'Estrella de mar)
  const part = sel ? t.svg?.querySelector(sel) : side === "c" ? null : t.svg?.querySelector(side === "r" ? ".ar" : ".al");
  const r = part?.getBoundingClientRect();
  if (r && r.width > 1) {
    const ctm = $("tdb-svg").getScreenCTM();
    if (ctm) {
      const p = new DOMPoint(r.x + r.width / 2, r.y + r.height / 2).matrixTransform(ctm.inverse());
      return tdbM(p.x, p.y);
    }
  }
  const th = TD_ART[t.id].throw || {};
  const [ax, ay] = th[side] || th.l || th.c || [60, 60];
  const [sx, sy] = tdbS(...tdb.world.slots[t.slot]);
  const k = 124 / 132;
  return tdbM(sx - 62 + (ax + 6) * k, sy + TDB_TOWER_Y + (ay + 10) * k);
}
// Límit de criatures iguals al mapa (TD_PLACE_LIMIT, el doble si s'ha pagat); la demostració del grimori no en té
const tdbLimit = id => tdb.nolim ? Infinity : (TD_PLACE_LIMIT[TD_DEFENDERS[id].rar] || 1) * (tdb.dbl ? 2 : 1);
const tdbPlaced = id => Object.values(tdb.towers).filter(t => t.id === id).length;
const tdbFull = id => !tdb.demo && tdbPlaced(id) >= tdbLimit(id);
function tdbPlace(slot, id) {
  const cost = TD_DEFENDERS[id].cost;
  if (tdb.towers[slot] || tdb.mana < cost || tdbFull(id)) return false;
  tdb.mana -= cost;
  const t = { uid: ++tdb.uid, slot, id, up: 0, cd: 0.3, shots: 0, stacks: 0, sleepT: 0, side: 0, spent: cost, burst: 0 };
  t.stats = tdStats(id, 0);
  tdb.towers[slot] = t;
  tdbDrawTower(t);
  if (!tdb.demo) tdbSummonFromStudent(t); // a la demostració del grimori ja hi són des del principi
  tdbAuraMarks();
  if (TD_DEFENDERS[id].role === "line") tdbPlaceLine(t);
  if (TD_DEFENDERS[id].role === "bridge") tdbPlaceBridge(t);
  tdbPlaceMarine(t);
  return true;
}
// Les criatures ja posades es posen al dia quan canvia alguna cosa de fora (nivell, estrelles, artefactes): es crida en guardar
function tdbRefreshStats() {
  if (!tdb?.towers || tdb.demo) return;
  for (const t of Object.values(tdb.towers)) tdbApplyBuff(t); // el dibuix no canvia: només dany, ritme, abast… (i la millora del Montecarlo, si en té)
}
const tdbUpMax = () => tdb.nolim ? TD_UP_INF : tdb.up5 ? 4 : 2; // ◆◆◆, ◆◆◆◆◆ amb els 5.000, sense límit amb els 15.000
const tdbUpCost = t => t.up >= tdbUpMax() ? null : Math.round(TD_DEFENDERS[t.id].cost * tdUpCost(t.up));
const tdbDiamonds = up => up < 5 ? "◆".repeat(up + 1) : `◆${up + 1}`;
function tdbBuyUp5() {
  if (tdb.up5 || !tdb.idle || tdb.mana < TD_UP5_COST) return;
  tdb.mana -= TD_UP5_COST; tdb.up5 = true;
  toast("◆ Ara les criatures d'aquest món es poden potenciar fins a ◆◆◆◆◆", "good"); tdbHud();
}
function tdbUpgrade(t) {
  const cost = tdbUpCost(t);
  if (cost == null || tdb.mana < cost) return;
  tdb.mana -= cost;
  t.spent += cost;
  t.up++;
  tdbApplyBuff(t);
  tdbDrawTower(t);
  tdbAuraMarks();
  if (["line", "bridge"].includes(TD_DEFENDERS[t.id].role)) tdbRelines(); // més abast: potser arriba a més trams
  tdbFx("summon", ...tdbS(...tdb.world.slots[t.slot]), "#ffe27a");
}
// Les criatures del camp que ja no són a l'equip (l'has canviat mentre el món anava sol) ixen del camp com si les vengueres
// (el mateix maná que vendre-les: si no, traure-les de l'equip seria una venda al 100 %); t'ho diu
function tdbPruneTeam() {
  if (!tdb) return;
  const deck = tdDeck(tdb.world.mode), out = Object.values(tdb.towers).filter(t => !deck.includes(t.id));
  if (!out.length) return;
  let back = 0;
  for (const t of out) { back += Math.round(t.spent * TD_BATTLE.sellBack); tdbSell(t); }
  toast(`${[...new Set(out.map(t => TD_DEFENDERS[t.id].name))].join(", ")} ja no ${out.length > 1 ? "són" : "és"} a l'equip: fora del camp de «${(tdb.world.base || tdb.world).name}» (+${fmtNum(back)} de maná)`, "good");
  if (!$("td-battle").hidden) { tdbRenderDeck(); tdbCloseBottom(); }
  tdbHud();
}
function tdbSell(t) {
  tdb.mana += Math.round(t.spent * TD_BATTLE.sellBack);
  t.el.remove();
  t.aimEl?.remove();
  delete tdb.towers[t.slot];
  if (t.lines) { t.lines.forEach(l => l.el?.remove()); tdb.lines = tdb.lines.filter(l => !t.lines.includes(l)); }
  t.bridge?.el?.remove();
  tdbClearMarine(t);
  tdbAuraMarks();
}

// ---------------------------------------------------------------- distraccions
function tdbSpawn(type, dist = 0, small = false, P = null, kind = "") {
  let def = tdEnemy(type);
  // gegant (cada 10 onades): la mateixa distracció, més gran, amb molta més vida i el seu truc; a la 100, els caps encara més grans
  if (kind === "giant") { const G = TD_IDLE.giant; def = { ...def, size: def.size * G.size, hp: def.hp * G.hp, lives: G.lives, saber: def.saber * G.saber, giant: true, name: `${def.name} gegant` }; }
  if (kind === "big") { const G = TD_IDLE.bigBoss; def = { ...def, size: def.size * G.size, hp: def.hp * G.hp }; }
  // camí: el que se li diu (les que naixen d'una altra van pel mateix) o, si n'hi ha diversos, un per torns
  P ||= tdb.paths[(tdb.pathTurn = ((tdb.pathTurn ?? -1) + 1) % tdb.paths.length)];
  const hp = def.hp * TD_DIFFICULTY.hp * (tdb.world.hp || 1) * (tdb.idle ? tdIdleHp(tdb.wave, def.boss) : 1 + TD_WAVE_HP * (def.boss ? 0.5 : 1) * (tdb.wave - 1)); // els caps ja són durs: pugen la meitat per onada
  const e = { uid: ++tdb.uid, type, def, P, hp, maxHp: hp, dist, slowT: 0, slowMult: 1, stunT: 0, vuln: 0, vulnT: 0,
    dotT: 0, dot: 0, abilityT: 0, convertT: 0, size: def.size, shield: def.shield ? def.shield.hits : 0, kind };
  e.el = el("g", { class: `tdb-enemy${def.boss || def.giant ? " boss" : ""}${def.giant ? " giant" : ""}` }, $("tdb-enemies"));
  const s = def.size;
  e.el.innerHTML = tdEnemySvg(def.art || type).replace("<svg ", `<svg x="${-s / 2}" y="${-s * 0.96}" width="${s}" height="${s}" `) +
    `<g class="tdb-hp" transform="translate(0 ${-s - 10})"><rect x="-26" y="-4" width="52" height="7" rx="3" fill="#000" opacity="0.6"/><rect class="tdb-hp-bar" x="-25" y="-3" width="50" height="5" rx="2.5" fill="#ff5a4a"/></g>`;
  e.hpBar = e.el.querySelector(".tdb-hp-bar");
  if (e.shield) e.el.insertAdjacentHTML("beforeend", `<g class="tdb-shieldb"><ellipse cy="${(-s * 0.45).toFixed(1)}" rx="${(s * 0.56).toFixed(1)}" ry="${(s * 0.56).toFixed(1)}" fill="#ff5ab0" opacity="0.12" stroke="#ff9ad8" stroke-width="4" stroke-dasharray="10 6"/></g>`);
  tdb.enemies.push(e);
  { const [x, y] = tdbS(...tdbPos(e)); e.el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); } // ja al seu lloc: si mor abans del primer fotograma, no apareix a la cantonada (0, 0)
  if (def.rumor) (tdb.rumors ||= []).push(e);
  if (def.trio && !tdb.trioKid) { // el Tribunal (la tempesta): ix en tres, cada un feble a un element (i fort contra el següent)
    tdb.trioKid = true;
    const kids = [e, tdbSpawn(type, Math.max(0, dist - 70), small, P, kind), tdbSpawn(type, Math.max(0, dist - 140), small, P, kind)];
    tdb.trioKid = false;
    kids.forEach((k, i) => { const weak = def.trio[i], strong = def.trio[(i + 1) % 3]; k.def = { ...k.def, weak, strong }; k.livesK = 0.5; k.trioI = i; tdbTrioTag(k); });
  }
  if (!td.seen.includes(type)) td.seen.push(type); // també les menudes (scrolls menuts, pestanyes): van al bestiari
  if ((def.boss || def.giant) && !tdb.bossesSeen.has(`${type}${kind}${tdb.wave}`)) { tdb.bossesSeen.add(`${type}${kind}${tdb.wave}`); if (!$("td-battle").hidden) toast(`⚠️ ${def.giant ? "Gegant" : "Cap"}: ${def.name}`, "bad"); }
  return e;
}
// Camí de cada distracció (tdb.path: el primer, per a les coses que no depenen d'una distracció)
const tdbP = e => e?.P || tdb.paths[0];
// Posició al camí; si està enganxat a l'ham, ix del camí cap a la canya a mesura que es recull el fil
const tdbPos = e => {
  if (e.suck) { // xuclada pel Tauró balena: va en corba fins a la boca, cada vegada més de pressa
    const S = e.suck, k = Math.min(1, 1 - S.left / S.total), q = k * k, u = 1 - q;
    return [u * u * S.from[0] + 2 * u * q * S.c[0] + q * q * S.to[0], u * u * S.from[1] + 2 * u * q * S.c[1] + q * q * S.to[1]]; }
  if (!e.hooked) return tdbP(e).at(e.dist);
  const h = e.hooked, k = 1 - Math.max(0, h.left) / h.total, q = k * k * (3 - 2 * k); // suau al principi i al final
  return [h.from[0] + (h.to[0] - h.from[0]) * q, h.from[1] + (h.to[1] - h.from[1]) * q];
};
const tdbSeeable = e => !(e.def.stealth && e.dist < e.def.stealth * tdbP(e).total && !(e.revealT > 0)) && !e.convertT && e.hp > 0; // l'escaneig del dron les fa visibles
const tdbVisible = e => !e.dark && tdbSeeable(e); // (a l'Abisme, les que són a fosques tampoc: tdbDarkUpdate)

// src: la criatura que pega (o directament l'element). L'element decidix el multiplicador (feble ×2, forta ×0,3) i
// el color del número; si és feble, el número ix gran, i si és forta, menut i apagat. Sense element (null): dany pur.
const tdbElOf = src => typeof src === "string" ? src : src ? TD_DEFENDERS[src.id]?.el : null;
// Color del número d'un element doble: meitat i meitat en diagonal (un degradat amb el tall al mig)
function tdbDualFill(a, b) {
  const id = `tdb-dual-${a}-${b}`;
  if (!document.getElementById(id)) {
    const defs = $("tdb-svg").querySelector("defs.tdb-duals") || el("defs", { class: "tdb-duals" }, $("tdb-svg"));
    defs.insertAdjacentHTML("beforeend", `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0.5" stop-color="${TD_ELEMENTS[a].color}"/><stop offset="0.5" stop-color="${TD_ELEMENTS[b].color}"/></linearGradient>`);
  }
  return `url(#${id})`;
}
function tdbDamage(e, amount, src = null, big = false, tick = 0) { // tick: segons d'un dany continu
  if (e.hp <= 0) return;
  if (e.def.flicker && !tick) { // la Interferència: després d'un colp, mig segon que no se li pot pegar (parpelleja)
    if (e.flickT > 0) return;
    e.flickT = e.def.flicker.dur; e.el?.classList.add("flick");
  }
  if (e.def.retry && !tick && Math.random() < e.def.retry.chance) { // el Paquet perdut: es retransmet un poc més avant
    const [x0, y0] = tdbS(...tdbPos(e)); tdbFx("ring", x0, y0 - e.size * 0.4, "#7fd1ff", 34);
    e.dist = Math.min(tdbP(e).total - 60, e.dist + e.def.retry.jump); e.el?.classList.remove("warped"); void e.el?.getBoundingClientRect(); e.el?.classList.add("warped");
    tdbNumber(x0, y0 - e.size - 20, "↻", "#7fd1ff"); return;
  }
  if (e.floatT > 0 && !tick && amount > 0) { // surava dins d'una bombolla (món 2): esclata i fa mal al voltant
    e.floatT = 0; e.stunT = 0; e.el?.classList.remove("floating");
    const [x, y] = tdbPos(e), [sx, sy] = tdbS(x, y); tdbBurst("cavit", sx, sy - e.size * 0.6, 70, "#bff4ff");
    for (const o of tdb.enemies) if (o !== e && o.hp > 0 && Math.hypot(...tdbPos(o).map((v, k) => v - [x, y][k])) <= 80) tdbDamage(o, amount * 0.4, src, false, 0.0001);
    amount *= 1.3;
  }
  if (e.shield > 0 && !tick) { // l'escut dels Reels (la closca del cranc) para el colp; el dany continu el travessa
    const [x, y] = tdbS(...tdbPos(e));
    if (--e.shield <= 0) { e.el?.querySelector(".tdb-shieldb")?.remove(); tdbNumber(x, y - e.size, "💔", "#ff9ad8", true); tdbFx("ring", x, y - e.size * 0.45, "#ff9ad8", 50); }
    else tdbNumber(x, y - e.size, "🛡", "#ff9ad8");
    return;
  }
  const elem = tdbElOf(src), el2 = src && typeof src === "object" ? TD_DEFENDERS[src.id]?.el2 : null;
  const k = el2 ? (tdElemMult(e.def, elem) + tdElemMult(e.def, el2)) / 2 : tdElemMult(e.def, elem);
  const color = el2 ? tdbDualFill(elem, el2) : TD_ELEMENTS[elem]?.color || "#fff";
  if (e.dark && src && typeof src === "object" && TD_DEFENDERS[src.id]?.darkBonus) amount *= TD_DEFENDERS[src.id].darkBonus; // (el Leviatan, a la foscor)
  amount *= (1 + e.vuln) * (1 + (e.mark || 0) + (e.skyT > 0 ? e.sky : 0)) * k * (e.def.boss || e.def.giant ? 1 + tdArtBonus("bossDmg") : 1); // l'orbe abissal: més dany a caps i gegants
  if (src && typeof src === "object" && !tick && TD_DEFENDERS[src.id]) for (const b of Object.values(tdb.towers)) if (TD_DEFENDERS[b.id].bigdata) tdbData(b);
  if (src && typeof src === "object" && TD_DEFENDERS[src.id]) (tdb.dmg ||= {})[src.id] = (tdb.dmg[src.id] || 0) + Math.max(0, Math.min(amount, e.hp)); // per a l'estadística (el que de veritat lleva)
  e.hp -= amount;
  const [x, y] = tdbS(...tdbPos(e)), cls = k > 1 ? "weak" : k < 1 ? "strong" : "";
  if (tick) { // dany continu (verí, foc): el número es mostra junt cada mig segon, no a cada fotograma
    e.tickAcc = (e.tickAcc || 0) + amount;
    if ((e.tickT = (e.tickT || 0) + tick) >= 0.5 || e.hp <= 0) { tdbNumber(x, y - e.size, Math.round(e.tickAcc), color, false, cls); e.tickAcc = 0; e.tickT = 0; }
  } else tdbNumber(x, y - e.size, Math.round(amount), color, big || k > 1, cls);
  if (e.hp <= 0) { tdbOnKill(e, src); tdbKill(e); }
  else if (e.def.fork && (e.gen || 0) < e.def.fork.gens && e.hp <= e.maxHp / 2) tdbFork(e);
}
// Esclats propis de les criatures de l'Abisme (cada un amb el seu dibuix i la seua animació a td.css)
// El col·lapse abissal (Processador abissal): l'esquer s'encén, s'obri un remolí d'aigua fosca amb venes de llum que
// gira cap a dins, i cada distracció de l'abast és arrossegada un tros cap al xip per un llamp-corrent i es queda parada
// lite (la fase 3, Potenciada): el mateix color però només l'abast (sense remolí ni partícules), sense arrossegar, i fa un poc de mal
function tdbAbyssCollapse(t, s, ab, x, y, sx, sy, lite = false) {
  const R = t.stats.range * (s.area || 1), Rs = tdbS(x + R, y)[0] - sx;
  tdbBurst(lite ? "abyssLite" : "abyss", sx, sy - 40, Rs, "#a98bff");
  t.svg?.classList.remove("collapse"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add("collapse");
  for (const e of tdb.enemies) if (tdbVisible(e) && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) <= R) {
    e.stunT = Math.max(e.stunT, s.stun * ab); e.el?.classList.add("collapsed"); setTimeout(() => e.el?.classList.remove("collapsed"), 900);
    if (lite) tdbDamage(e, t.stats.dmg * 0.6, t); // (un poc de mal)
    else e.dist = Math.max(0, e.dist - 40); // (el remolí l'arrossega cap enrere)
    tdbBolt([sx, sy - 74], tdbS(...tdbPos(e)).map((v, i) => v - (i ? e.size * 0.45 : 0)), "#a98bff");
  }
  tdbNumber(...tdbS(x, y - 130), lite ? "⟨ψ| col·lapse" : "⟨ψ| abisme", "#a98bff", true);
}
// La criptobiosi de l'Ós d'aigua: es fa una bola de cutícula (el «tun» dels tardígrads) i rodola pel camí cap a
// l'entrada; la primera vegada que toca cada distracció, l'aparta enrere, la deixa parada i li fa mal
// L'ombra de l'Àguila de mar: una ombra de manta (fosca, amb la vora lila i taques de llum) que passa per tot el camí des
// de la distracció més avançada cap a l'entrada; les que tapa es queden quietes, reben mal i queden marcades
function tdbShade(t, s) {
  const lead = tdb.enemies.filter(tdbVisible).sort((a, b) => b.dist - a.dist)[0], P = lead && tdbP(lead);
  const [x, y] = lead ? P.at(Math.min(P.total, lead.dist + 260)) : tdbTPos(t); // (comença un tros per davant de la més avançada)
  tdbTunRoll(t, { roll: { len: s.shade.len, speed: s.shade.speed, push: 0, stun: s.shade.stun, mult: s.shade.mult, mark: true } }, x, y, true);
}
function tdbTunRoll(t, s, x, y, shade = false, opt = {}) {
  const R = s.roll; let best = null;
  for (const P of tdb.paths) for (const sg of P.segs) {
    const dx = sg.x1 - sg.x0, dy = sg.y1 - sg.y0, u = Math.max(0, Math.min(1, ((x - sg.x0) * dx + (y - sg.y0) * dy) / (sg.len * sg.len)));
    const dd = Math.hypot(sg.x0 + dx * u - x, sg.y0 + dy * u - y);
    if (!best || dd < best.dd) best = { P, d: sg.from + u * sg.len, dd };
  }
  if (!best) return;
  const g = el("g", { class: `tdb-front ${opt.cls || (shade ? "tdb-shade" : "tdb-roll")}` }, $("tdb-lines"));
  g.innerHTML = opt.html ? `<g class="tdb-front-in">${opt.html}</g>` : shade ? `<g class="tdb-front-in"><path d="M-70 0 C-40 -20 -10 -90 30 -96 C10 -50 20 -20 40 0 C20 20 10 50 30 96 C-10 90 -40 20 -70 0 Z" fill="#2a1060" opacity="0.75" stroke="#a98bff" stroke-width="4"/><path d="M-70 0 C-40 -20 -10 -90 30 -96 C10 -50 20 -20 40 0 C20 20 10 50 30 96 C-10 90 -40 20 -70 0 Z" fill="none" stroke="#5ff0ff" stroke-width="12" opacity="0.2"/>
    <path d="M30 0 C60 2 90 4 130 8" stroke="#a98bff" stroke-width="3" fill="none" opacity="0.7"/>${[[-30, -20], [0, -50], [-10, 30], [10, 60], [-40, 4]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="5" fill="${i % 2 ? "#a98bff" : "#5ff0ff"}"/>`).join("")}</g>`
  : `<g class="tdb-front-in"><ellipse rx="40" ry="40" fill="#a98bff" opacity="0.18"/><g class="roll-ball"><circle r="26" fill="#1c0e44" stroke="#b48cff" stroke-width="4"/>
    ${[0, 1, 2, 3].map(i => `<path d="M${-22 + i * 11} -14 Q${-24 + i * 11} 0 ${-22 + i * 11} 14" stroke="#5ff0ff" stroke-width="2" fill="none" opacity="0.8"/>`).join("")}
    <circle cx="-8" cy="-10" r="4" fill="#5ff0ff" opacity="0.7"/><circle cx="10" cy="8" r="3" fill="#a98bff"/></g></g>`;
  (tdb.fronts ||= []).push({ t, P: best.P, d: best.d, end: Math.max(0, best.d - R.len), speed: R.speed, dps: 0, el: g, wind: true, roll: R, hit: new Set() });
  if (opt.label !== null) tdbNumber(...tdbS(x, y - 90), opt.label || (shade ? "🌑 ombra de la manta" : "🫧 criptobiosi"), opt.color || (shade ? "#a98bff" : "#5ff0ff"), true);
}
// L'atrapada de la Mare del kelp: a la fase 3, arrels lila al voltant de la tocada amb un poc de mal; a la 4, bosc de kelp:
// de terra ixen tiges de kelp que onegen per tot el radi, atrapen, el corrent les arrossega enrere i fan mal
function tdbKelpTrap(t, s, ab, x, y, r, lite) {
  const [sx, sy] = tdbS(x, y), rs = tdbS(x + r, y)[0] - sx;
  if (tdbFxOn()) {
    const at = el("g", { transform: `translate(${sx} ${sy})`, class: `tdb-kelptrap${lite ? " lite" : ""}` }, $("tdb-fx"));
    const n = lite ? 7 : 16;
    at.innerHTML = `<ellipse rx="${rs}" ry="${rs * 0.4}" fill="${lite ? "#a98bff" : "#5ff0ff"}" class="bz-lz"/><ellipse rx="${rs}" ry="${rs * 0.4}" fill="none" stroke="${lite ? "#a98bff" : "#5ff0ff"}" stroke-width="3" class="kt-edge"/>`
      + Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2 + (i % 2) * 0.3, k = lite ? 0.9 : 0.35 + (i % 4) * 0.2, ex = Math.cos(a) * rs * k, ey = Math.sin(a) * rs * 0.4 * k, h = lite ? 0 : 50 + (i % 3) * 18;
        return lite ? `<path d="M0 0 Q${(ex * 0.5).toFixed(0)} ${(ey * 0.5 - 26).toFixed(0)} ${ex.toFixed(0)} ${ey.toFixed(0)}" stroke="#a98bff" stroke-width="6" fill="none" stroke-linecap="round" class="kt-root"/>`
          : `<g transform="translate(${ex.toFixed(0)} ${ey.toFixed(0)})"><g class="kt-stalk" style="animation-delay:${(i * 0.03).toFixed(2)}s"><path d="M0 0 C-8 ${-h * 0.35} 8 ${-h * 0.65} 0 ${-h}" stroke="${i % 2 ? "#8a5cff" : "#a98bff"}" stroke-width="4" fill="none" stroke-linecap="round"/>
            <path d="M0 ${-h * 0.5} c10 -6 16 -2 18 6 c-8 0 -12 -2 -18 -6 Z M0 ${-h * 0.8} c-10 -6 -16 -2 -18 6 c8 0 12 -2 18 -6 Z" fill="#8a5cff" opacity="0.7"/><circle cy="${-h}" r="4" fill="#5ff0ff"/></g></g>`; }).join("");
    setTimeout(() => at.remove(), lite ? 900 : 1600);
  }
  for (const e of tdb.enemies) if (e.hp > 0 && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) <= r) {
    e.stunT = Math.max(e.stunT, s.dur * ab); tdbTrap(e, "root");
    if (tdbVisible(e)) tdbDamage(e, t.stats.dmg * (lite ? 1 : 2.4), t);
    if (!lite) e.dist = Math.max(0, e.dist - 60); // (el corrent les arrossega cap enrere)
  }
  tdbNumber(...tdbS(x, y - 90), lite ? "🌿 arrels" : "🌊 bosc de kelp", lite ? "#a98bff" : "#5ff0ff", true);
}
// la tala (Tala selectiva de kelp): tres frondes cauen en fila pel camí, per davant de la més avançada
function tdbTala(t, s) {
  const lead = tdb.enemies.filter(tdbVisible).sort((a, b) => b.dist - a.dist)[0]; if (!lead) return;
  const P = tdbP(lead), K = TD_DEFENDERS[t.id].kelpnet;
  for (let i = 0; i < s.n; i++) { const d = Math.min(P.total, lead.dist + 40 + i * 90), [x, y] = P.at(d);
    tdb.later = [...(tdb.later || []), { at: tdb.time + i * 0.18, fn: () => { tdbZone(t, "kelpnet", [x, y], { ...K, html: TD_ZONE_ART.kelpnet }); const [sx, sy] = tdbS(x, y); tdbBurst("leaves", sx, sy - 30, 60, "#8ad06a"); } }]; }
  t.svg?.classList.remove("tala"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add("tala");
  tdbNumber(...tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 120 : 0)), "🌿 tala!", "#8ad06a", true);
}
// la fresa (Gran Barrera): tots els coralls deixen anar els ous alhora: esclat al voltant de cada un, i creixen
function tdbFresa(t, s) {
  const C = TD_DEFENDERS[t.id].coral, ab = t.stats.ability;
  for (const z of tdb.zones.filter(z => z.t === t && z.type === "coral")) {
    const R = z.r * s.radius, [sx, sy] = tdbS(z.x, z.y);
    tdbBurst("spawn", sx, sy - 10, tdbS(z.x + R, z.y)[0] - sx, "#ffb0c8");
    for (const e of tdb.enemies) if (tdbVisible(e) && Math.hypot(...tdbPos(e).map((v, i) => v - [z.x, z.y][i])) <= R) tdbDamage(e, t.stats.dmg * s.mult * (z.grow || 1) * Math.min(1.5, ab), t, true);
    z.grow = Math.min(C.growMax, (z.grow || 1) + 1); z.el.style.setProperty("--g", z.grow);
  }
  tdbNumber(...tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 120 : 0)), "🪸 fresa!", "#ffb0c8", true);
}
// L'escàner del Batiscaf: a la fase 3, el con de sempre però lila i amb un poc de mal; a la 4, escàner de fosa: un
// feix de llum que fa una volta sencera (cercle d'abast, feix que gira, anells que s'obrin) i marca i fa mal a totes
function tdbAbyssScan(t, s, ab, x, y, r, lite) {
  const [sx, sy] = tdbS(x, y), rs = tdbS(x + r, y)[0] - sx;
  if (tdbFxOn()) {
    const at = el("g", { transform: `translate(${sx} ${sy})`, class: `tdb-ascan${lite ? " lite" : ""}` }, $("tdb-fx"));
    at.innerHTML = lite ? `<path d="M0 -40 L${-rs * 0.7} ${rs * 0.55} L${rs * 0.7} ${rs * 0.55} Z" fill="#a98bff" opacity="0.2"/><path d="M0 -40 L${-rs * 0.7} ${rs * 0.55} L${rs * 0.7} ${rs * 0.55} Z" fill="none" stroke="#a98bff" stroke-width="3"/>`
      : `<circle r="${rs}" fill="#5ff0ff" class="bz-lz"/><circle r="${rs}" fill="none" stroke="#5ff0ff" stroke-width="4" class="as-edge"/>
        <g class="as-sweep"><path d="M0 0 L${rs} 0 A${rs} ${rs} 0 0 0 ${(rs * Math.cos(-0.6)).toFixed(1)} ${(rs * Math.sin(-0.6)).toFixed(1)} Z" fill="url(#tdb-asg)"/>
        <line x1="0" y1="0" x2="${rs}" y2="0" stroke="#eafdff" stroke-width="3"/></g>
        <defs><radialGradient id="tdb-asg"><stop offset="0" stop-color="#eafdff" stop-opacity="0.7"/><stop offset="1" stop-color="#a98bff" stop-opacity="0.15"/></radialGradient></defs>
        ${[0.35, 0.65, 1].map((k, i) => `<circle r="${(rs * k).toFixed(0)}" fill="none" stroke="#a98bff" stroke-width="2" class="as-ring" style="animation-delay:${i * 0.15}s"/>`).join("")}`;
    setTimeout(() => at.remove(), lite ? 700 : 1300);
  }
  for (const e of tdb.enemies) if (e.hp > 0 && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) <= r) {
    e.vuln = Math.max(e.vuln, s.vuln); e.vulnT = Math.max(e.vulnT, s.dur * ab); e.revealT = s.dur * ab;
    e.el?.classList.add("scanned"); setTimeout(() => e.el?.classList.remove("scanned"), s.dur * ab * 1000 / Math.max(1, tdb.speed));
    if (tdbVisible(e)) tdbDamage(e, t.stats.dmg * (lite ? 1 : 2), t);
    if (!lite) { const [ex, ey] = tdbS(...tdbPos(e)); tdbBurst("lum", ex, ey - e.size * 0.45, 26, "#5ff0ff"); }
  }
  tdbNumber(...tdbS(x, y - 80), lite ? "📡 escaneig" : "📡 escàner de fosa", lite ? "#a98bff" : "#5ff0ff", true);
}
// el HALT de tinta (Nàutil de Turing): un núvol de tinta fosca s'escampa des del nàutil per tot el mapa i se'n va
function tdbInk(x, y) {
  if (!tdbFxOn()) return;
  const [sx, sy] = tdbS(x, y - 50), g = el("g", { class: "tdb-ink", transform: `translate(${sx} ${sy})` }, $("tdb-fx"));
  g.innerHTML = `<circle r="1400" fill="#0a0418" class="ink-veil"/>` + Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2;
    return `<circle class="ink-blob" r="${60 + (i % 3) * 30}" fill="${i % 4 ? "#140830" : "#2a1060"}" style="--dx:${(Math.cos(a) * 620).toFixed(0)}px;--dy:${(Math.sin(a) * 380).toFixed(0)}px;animation-delay:${(i % 3) * 0.05}s"/>`; }).join("")
    + `<g class="ink-core"><circle r="40" fill="#08040e"/><text y="10" font-size="30" font-weight="900" text-anchor="middle" fill="#5ff0ff" font-family="ui-monospace, monospace">HALT</text></g>`;
  setTimeout(() => g.remove(), 1800);
}
// la Bioluminescència (Tapís de les fosses): tot el mapa s'encén un moment, de cian a lila
function tdbLumFlash() {
  if (!tdbFxOn()) return;
  const g = el("rect", { class: "tdb-lumflash", x: -2000, y: -2000, width: 6000, height: 6000 }, $("tdb-fx"));
  setTimeout(() => g.remove(), 1000);
}
function tdbBurst(kind, x, y, r, color, rot = 0) { // rot: graus (els que tenen direcció, com el ping del Catxalot)
  const g = el("g", { class: `tdb-burst ${kind}`, transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})` }, $("tdb-fx"));
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i, i / k * Math.PI * 2)).join("");
  g.style.setProperty("--r", r);
  g.innerHTML = {
    // el Processador abissal: remolí d'aigua fosca (espirals que giren cap a dins), venes de llum i un quadrat-qubit que s'enfonsa
    // la bioluminescència: un esclat de llum (estrela de raigs i un nucli blanc) damunt de cada distracció
    cavit: `<circle r="${r}" fill="#bff4ff" fill-opacity="0.12" stroke="${color}" stroke-width="3" class="bz-cav"/><circle r="${r * 0.5}" fill="#fff" class="bz-cavflash"/>`,
    spike: `<g class="bz-spike">${[-50, -25, 0, 25, 50].map(d => `<path d="M0 0 L${(Math.sin(d * Math.PI / 180) * r).toFixed(1)} ${(-Math.cos(d * Math.PI / 180) * r).toFixed(1)}" stroke="${color}" stroke-width="3" stroke-linecap="round"/>`).join("")}</g>`,
    lumring: `<circle r="${r}" fill="${color}" class="bz-lz"/><circle r="${r}" fill="none" stroke="${color}" stroke-width="5" class="bz-edge"/><circle r="${r * 0.7}" fill="none" stroke="#a98bff" stroke-width="3" class="bz-edge"/>`,
    lum: `<circle r="${r}" fill="${color}" opacity="0.35" class="bz-flash"/><g class="bz-qsq">${n(8, (i, a) => `<path d="M0 0 L${(Math.cos(a) * r).toFixed(0)} ${(Math.sin(a) * r).toFixed(0)}" stroke="${i % 2 ? "#a98bff" : "#eafdff"}" stroke-width="3" stroke-linecap="round"/>`)}</g><circle r="9" fill="#fff" class="bz-core"/>`,
    // la marea inversa: tres onades que s'obrin (arcs de cresta) i una ona de fons
    tide: `<circle r="${r}" fill="${color}" class="bz-lz"/>` + [0, 1, 2].map(i => `<g class="bz-tw" style="animation-delay:${i * 0.18}s">${n(10, (j, a) => `<path d="M${(Math.cos(a) * r).toFixed(0)} ${(Math.sin(a) * r).toFixed(0)} q${(Math.cos(a + 1.57) * 18).toFixed(0)} ${(Math.sin(a + 1.57) * 18 - 10).toFixed(0)} ${(Math.cos(a + 1.57) * 36).toFixed(0)} ${(Math.sin(a + 1.57) * 36).toFixed(0)}" stroke="${j % 2 ? "#a98bff" : color}" stroke-width="5" fill="none" stroke-linecap="round"/>`)}</g>`).join(""),
    // l'Eriçó Σ: corona de punxes que ixen disparades i una Σ de llum
    urchin: `<circle r="${r}" fill="${color}" class="bz-lz"/><circle r="${r}" fill="none" stroke="#a98bff" stroke-width="4" class="bz-edge"/>` + n(24, (i, a) => `<g style="--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r).toFixed(0)}px" class="bz-shard"><path transform="rotate(${(a * 180 / Math.PI).toFixed(0)})" d="M-10 0 L14 0" stroke="${i % 2 ? "#a98bff" : color}" stroke-width="4" stroke-linecap="round"/></g>`)
      + `<text class="bz-sig" font-size="${(r * 0.6).toFixed(0)}" font-weight="900" fill="${color}" text-anchor="middle" dy="0.35em">Σ</text>`,
    // la tala: fulles de kelp que cauen giravoltant
    leaves: n(7, (i, a) => `<g style="--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r * 0.6 + 20).toFixed(0)}px" class="bz-shard"><path transform="rotate(${(a * 57).toFixed(0)})" d="M0 0 C6 -10 4 -22 0 -28 C-4 -22 -6 -10 0 0 Z" fill="${i % 2 ? color : "#5aa04a"}"/></g>`),
    // la fresa del corall: ous roses i blancs que pugen i una ona rosa
    spawn: `<circle r="${r}" fill="${color}" class="bz-lz"/><circle r="${r}" fill="none" stroke="${color}" stroke-width="4" class="bz-edge"/>` + n(18, (i, a) => `<circle class="bz-egg" r="${(3 + (i % 3)).toFixed(0)}" fill="${i % 2 ? "#fff0f4" : color}" style="--dx:${(Math.cos(a) * r * 0.7).toFixed(0)}px;--dy:${(Math.sin(a) * r * 0.4 - 60 - (i % 4) * 14).toFixed(0)}px;animation-delay:${(i % 5) * 0.05}s"/>`),
    abyssLite: `<circle r="${r}" fill="#0a0620" opacity="0.45" class="bz-zone"/><circle r="${r}" fill="none" stroke="${color}" stroke-width="7" class="bz-edge"/>`,
    abyss: `<circle r="${r}" fill="#0a0620" opacity="0.55" class="bz-zone"/><circle r="${r}" fill="none" stroke="${color}" stroke-width="8" class="bz-edge"/>
      <g class="bz-swirl">${n(6, (i, a) => `<path d="M0 0 Q${(Math.cos(a) * r * 0.5).toFixed(0)} ${(Math.sin(a) * r * 0.5).toFixed(0)} ${(Math.cos(a + 1.2) * r).toFixed(0)} ${(Math.sin(a + 1.2) * r).toFixed(0)}" fill="none" stroke="${i % 2 ? "#5ff0ff" : color}" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`)}</g>
      <g class="bz-qsq"><rect x="-34" y="-34" width="68" height="68" rx="8" fill="none" stroke="#5ff0ff" stroke-width="5"/><rect x="-22" y="-22" width="44" height="44" rx="6" fill="none" stroke="${color}" stroke-width="4"/></g>
      <circle r="22" fill="#e8fdff" class="bz-core"/>` + n(10, (i, a) => `<circle class="bz-mote" r="5" fill="#5ff0ff" style="--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r).toFixed(0)}px"/>`),
    // el Leviatan: un ∞ de foscor que s'eixampla i les huit escates que ixen disparades cap a fora
    inf: `<circle r="${r}" fill="#1a0e3a" opacity="0.45" class="bz-zone"/><circle r="${r}" fill="none" stroke="#c58cff" stroke-width="10" class="bz-edge"/><circle r="${r}" fill="none" stroke="#fff" stroke-width="3" class="bz-edge"/>
      <circle r="${r}" fill="#2a1a5a" opacity="0.35" class="bz-flash"/><path class="bz-inf" d="M0 0 C-${r * 0.3} -${r * 0.4} -${r * 0.8} -${r * 0.4} -${r * 0.8} 0 C-${r * 0.8} ${r * 0.4} -${r * 0.3} ${r * 0.4} 0 0 C${r * 0.3} -${r * 0.4} ${r * 0.8} -${r * 0.4} ${r * 0.8} 0 C${r * 0.8} ${r * 0.4} ${r * 0.3} ${r * 0.4} 0 0" fill="none" stroke="${color}" stroke-width="8"/>` +
      n(8, (i, a) => `<g style="--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r).toFixed(0)}px" class="bz-shard"><path transform="rotate(${(a * 180 / Math.PI).toFixed(0)}) scale(2)" d="M-7 -9 L9 0 L-7 9 Z" fill="#c58cff" stroke="#fff" stroke-width="1.2"/></g>`),
    // la Balena: un brollador de bits que puja i cau, i una ona de dades
    data: `<circle r="${r}" fill="none" stroke="${color}" stroke-width="5" class="bz-wave"/>` + n(14, (i, a) => `<text class="bz-bit" style="--dx:${(Math.cos(a) * r * 0.8).toFixed(0)}px;--dy:${(Math.sin(a) * r * 0.5 - 40).toFixed(0)}px;animation-delay:${(i * 0.03).toFixed(2)}s" font-size="22" font-weight="800" fill="${color}" text-anchor="middle">${i % 2}</text>`),
    // el Bernat: la brossa ix volant de la paperera (boles de paper) amb el símbol de reciclar que gira
    gc: `<circle r="${r}" fill="${color}" opacity="0.18" class="bz-flash"/><g class="bz-rec"><path d="M-22 12 L0 -24 L22 12 Z" fill="none" stroke="${color}" stroke-width="6" stroke-linejoin="round"/><path d="M-8 -6 l8 -8 l4 8" stroke="${color}" stroke-width="4" fill="none"/></g>` +
      n(12, (i, a) => `<g class="bz-shard" style="--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r).toFixed(0)}px">${i % 3 === 0 ? `<rect x="-6" y="-10" width="12" height="20" rx="3" fill="#9aa8b8" stroke="#e8eef6" stroke-width="1.6"/>` : i % 3 === 1 ? `<path d="M-5 -12 H5 V-6 L8 0 V12 H-8 V0 L-5 -6 Z" fill="#3fdc8a" opacity="0.8" stroke="#bff7d8" stroke-width="1.4"/>` : `<circle r="10" fill="#e8eef6" stroke="#9aa8b8" stroke-width="2"/><path d="M-5 -3 l9 4 M-2 6 l6 -8" stroke="#9aa8b8" stroke-width="1.4"/>`}</g>`),
    // l'Anguila de corrent altern: un anell de llamps en zig-zag i espurnes
    zap: `<path class="bz-zap" d="${n(16, (i, a) => `${i ? "L" : "M"}${(Math.cos(a) * r * (i % 2 ? 0.75 : 1)).toFixed(1)} ${(Math.sin(a) * r * (i % 2 ? 0.75 : 1)).toFixed(1)} `)}Z" fill="none" stroke="#ffe27a" stroke-width="4" stroke-linejoin="round"/>` + n(8, (i, a) => `<g class="bz-shard" style="--dx:${(Math.cos(a) * r * 1.2).toFixed(0)}px;--dy:${(Math.sin(a) * r * 1.2).toFixed(0)}px"><path d="M-3 -6 L2 -1 L-2 0 L3 6" stroke="#fff" stroke-width="2" fill="none"/></g>`),
    // el Pop de Taylor: l'ona de so, tres arcs de cercle que s'obrin
    sound: [0, 1, 2].map(i => `<circle r="${(r * (0.45 + i * 0.28)).toFixed(0)}" fill="none" stroke="${color}" stroke-width="${4 - i}" stroke-dasharray="${(r * 0.5).toFixed(0)} ${(r * 0.25).toFixed(0)}" class="bz-wave bz-spin" style="animation-delay:${i * 0.07}s"/>`).join(""),
    // la Tortuga: la promesa (un hexàgon) es tanca de colp i el ⟳ gira: await
    await: `<path class="bz-hex" d="${n(6, (i, a) => `${i ? "L" : "M"}${(Math.cos(a) * r * 0.5).toFixed(1)} ${(Math.sin(a) * r * 0.5).toFixed(1)} `)}Z" fill="${color}" fill-opacity="0.25" stroke="${color}" stroke-width="4" stroke-linejoin="round"/><text class="bz-rec" font-size="30" font-weight="900" fill="#fff" text-anchor="middle" dy="0.35em">⟳</text>`,
    // el Catxalot: el ping del sonar, arcs cap a on mira, un darrere de l'altre
    sonar: [0, 1, 2].map(i => `<path class="bz-ping" style="animation-delay:${i * 0.12}s" d="M${(-r * 0.2).toFixed(0)} ${(-r * 0.6).toFixed(0)} Q${(-r * 0.75).toFixed(0)} 0 ${(-r * 0.2).toFixed(0)} ${(r * 0.6).toFixed(0)}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`).join(""),
    // el Pop de Taylor (crítica): la Σ gegant que es forma i esclata en anells
    sigma: `<text class="bz-sig" font-size="${(r * 0.9).toFixed(0)}" font-weight="900" fill="${color}" text-anchor="middle" dy="0.35em">Σ</text>` + [0.5, 0.8, 1].map((k, i) => `<circle r="${(r * k).toFixed(0)}" fill="none" stroke="${color}" stroke-width="3" class="bz-wave" style="animation-delay:${i * 0.08}s"/>`).join(""),
  }[kind];
  setTimeout(() => g.remove(), kind === "inf" || kind === "abyss" || kind === "abyssLite" || kind === "tide" ? 1400 : 1000);
}
// Balena big data: amb prou dades, un bolcat que colpeja totes les distraccions del mapa
function tdbData(b) {
  const B = TD_DEFENDERS[b.id].bigdata;
  b.data = (b.data || 0) + 1; tdbDataLevels(b);
  if (b.data < B.need || b.dumping) return;
  b.data = 0; b.dumping = true; tdbDataLevels(b);
  b.svg?.classList.remove("dump"); void b.svg?.getBoundingClientRect(); b.svg?.classList.add("dump");
  tdbNumber(...tdbS(...tdbTPos(b)).map((v, i) => v - (i ? 70 : 0)), "🐋 bolcat!", TD_GLOW.dad, true);
  tdbBurst("data", ...tdbS(...tdbTPos(b)).map((v, i) => v - (i ? 50 : 0)), 200, TD_GLOW.dad);
  for (const e of [...tdb.enemies]) if (e.hp > 0) tdbDamage(e, b.stats.dmg * B.mult, b, true);
  b.dumping = false;
}
// Acte 2: el que passa quan mor una distracció (el Kraken aprén la seua classe; el Bernat n'arreplega les restes)
function tdbOnKill(e, src) {
  if (e.counted) return; e.counted = true;
  if (src && typeof src === "object" && TD_DEFENDERS[src.id]?.role === "learn") {
    const n = ((src.learn ||= {})[e.type] = (src.learn[e.type] || 0) + 1);
    src.svg?.classList.remove("learnt"); void src.svg?.getBoundingClientRect(); src.svg?.classList.add("learnt");
    if (n <= 20) tdbNumber(...tdbS(...tdbTPos(src)).map((v, i) => v - (i ? 70 : 0)), `🧠 ${tdEnemy(e.type).look || tdEnemy(e.type).name} ×${n}`, TD_GLOW.dad);
  }
  for (const t of Object.values(tdb.towers)) { const G = TD_DEFENDERS[t.id].gc;
    if (G && Math.hypot(...tdbPos(e).map((v, i) => v - tdbTPos(t)[i])) <= t.stats.range) { t.gc = Math.min(G.max, (t.gc || 0) + 1); t.svg?.style.setProperty("--gc", (t.gc / G.max).toFixed(2)); t.svg?.classList.toggle("full", t.gc >= G.max); } }
}
// Turbina mareomotriu: una ona de vent naix al punt del camí més pròxim (dins de l'abast) i hi corre cap a l'entrada
// colpejant el que troba (va com el front de la Brigada, però és vent: tdbFronts)
function tdbWind(t, mult) {
  const T = TD_DEFENDERS[t.id].tidal, best = tdbWindSpot(t);
  if (!best) return;
  const g = el("g", { class: "tdb-front wind" }, $("tdb-lines"));
  g.innerHTML = `<g class="tdb-front-in"><ellipse rx="22" ry="44" fill="#bff4ff" opacity="0.14"/>${[-30, -10, 10, 30].map((y, i) => `<path class="tdb-gust" style="animation-delay:${-i * 0.15}s" d="M14 ${y} C2 ${y - 10} -10 ${y - 4} -12 ${y + 4} C-13 ${y + 10} -4 ${y + 12} 0 ${y + 6}" fill="none" stroke="#dff6ff" stroke-width="4" stroke-linecap="round"/>`).join("")}</g>`;
  (tdb.fronts ||= []).push({ t, P: best.P, d: best.d, end: Math.max(0, best.d - T.len), speed: T.speed, dps: t.stats.dmg * T.dps * mult, el: g, wind: true });
}
// Turbina mareomotriu: hi ha cap tram amb corrent dins de l'abast?
function tdbTideNear(t) {
  const W = tdb.world, C = (W.base || W).currents; if (!C) return false;
  const PP = tdbPath(W.path), off = PP.total - tdbPath((W.base || W).path).total, [tx, ty] = tdbTPos(t);
  for (const [a, b] of C) for (let d = a; d <= b; d += 30) { const [x, y] = PP.at(d + off); if (Math.hypot(x - tx, y - ty) <= t.stats.range) return true; }
  return false;
}
// Fork bomb / la plaga: a la meitat de la vida es dividix en dos, cada un amb la vida que li queda (i un poc més menut);
// les còpies es tornen a dividir fins a def.fork.gens vegades. Cada còpia lleva al cristall la meitat que la de dalt
function tdbFork(e) {
  e.gen = (e.gen || 0) + 1; e.maxHp = e.hp; e.livesK = (e.livesK || 1) / 2;
  const c = tdbSpawn(e.type, Math.max(0, e.dist - 40), false, tdbP(e), e.kind);
  Object.assign(c, { hp: e.hp, maxHp: e.hp, gen: e.gen, livesK: e.livesK, slowMult: e.slowMult, slowT: e.slowT });
  for (const o of [e, c]) {
    o.size = e.def.size * Math.pow(0.82, e.gen);
    const svg = o.el.querySelector("svg"), s2 = o.size;
    svg?.setAttribute("x", (-s2 / 2).toFixed(1)); svg?.setAttribute("y", (-s2 * 0.96).toFixed(1)); svg?.setAttribute("width", s2.toFixed(1)); svg?.setAttribute("height", s2.toFixed(1));
    o.el.querySelector(".tdb-hp")?.setAttribute("transform", `translate(0 ${(-s2 - 10).toFixed(1)})`);
  }
  const [x, y] = tdbS(...tdbPos(e));
  tdbFx("ring", x, y - e.size * 0.45, TD_ENEMY_GLOW[e.def.art || e.type] || "#ff7a2f", 70);
  tdbNumber(x, y - e.size - 14, "×2", "#ffb07a", true);
}
// La criatura ix del llibre de l'estudiant, vola fent un arc i creix fins al buit
const TDB_FLY = 520; // ms
function tdbSummonFromStudent(t) {
  const color = TD_RARITIES[TD_DEFENDERS[t.id].rar].color;
  const [x0, y0] = tdbS(...tdb.world.student), [x1, y1] = tdbS(...tdb.world.slots[t.slot]);
  const bx = x0 + 8, by = y0 + 24; // el llibre obert
  const mx = (bx + x1) / 2, my = Math.min(by, y1) - 160;
  const st = $("tdb-student");
  st.classList.remove("cast"); void st.getBBox(); st.classList.add("cast");
  setTimeout(() => st.classList.remove("cast"), 500);
  tdbFx("summon", bx, by - 30, color);
  t.cd += TDB_FLY / 1000;
  t.el.animate([
    { transform: `translate(${bx}px, ${by}px) scale(0.15)`, opacity: 0.4 },
    { transform: `translate(${mx}px, ${my}px) scale(0.55)`, opacity: 1, offset: 0.5 },
    { transform: `translate(${x1}px, ${y1}px) scale(1)`, opacity: 1 },
  ], { duration: TDB_FLY, easing: "ease-in-out" });
  // estela de llum darrere
  const trail = el("path", { d: `M${bx} ${by} Q${2 * mx - (bx + x1) / 2} ${2 * my - (by + y1) / 2} ${x1} ${y1}`, class: "tdb-trail", stroke: color, style: `color:${color}`, pathLength: 1 }, $("tdb-fx"));
  setTimeout(() => trail.remove(), TDB_FLY + 300);
  setTimeout(() => tdb && tdbFx("summon", x1, y1, color), TDB_FLY);
}
// L'ànima de l'enemic vola fins al cristall, que s'il·lumina en rebre-la
function tdbSoul(e) {
  if (!tdbFxOn()) return;
  const fx = $("tdb-fx");
  if (fx.querySelectorAll(".tdb-soul").length > 24) return;
  const [x0, y0] = tdbS(...tdbPos(e)), [x1, y1] = tdbS(...tdb.world.crystal);
  const c = TD_ENEMY_GLOW[e.def.art || e.type] || "#aab3c0";
  const g = el("g", { class: "tdb-soul" }, fx);
  g.innerHTML = `<circle r="${e.def.boss ? 16 : 9}" fill="${c}" opacity="0.35"/><circle r="${e.def.boss ? 8 : 4.5}" fill="#fff"/>`;
  const sy = y0 - e.size * 0.45, mx = (x0 + x1) / 2 + (Math.random() - 0.5) * 120, my = Math.min(sy, y1) - 120 - Math.random() * 80;
  const dur = 650 + Math.hypot(x1 - x0, y1 - y0) * 0.35;
  const a = g.animate([
    { transform: `translate(${x0}px, ${sy}px) scale(0.3)` },
    { transform: `translate(${x0}px, ${sy - 30}px) scale(1)`, offset: 0.15 },
    { transform: `translate(${mx}px, ${my}px) scale(1)`, offset: 0.55 },
    { transform: `translate(${x1}px, ${y1 - 10}px) scale(0.6)` },
  ], { duration: dur, easing: "ease-in", delay: 250, fill: "backwards" });
  a.onfinish = () => {
    g.remove();
    const cr = $("tdb-crystal");
    if (!cr) return;
    cr.style.setProperty("--soul", c);
    cr.classList.remove("feed"); void cr.getBBox(); cr.classList.add("feed");
  };
}
function tdbKill(e, byTower) {
  e.hp = 0;
  tdbDissolve(e);
  tdbSoul(e);
  tdb.kills++;
  // als mons de 100 onades les distraccions no donen maná (es guanya en passar l'onada); el de les criatures, sí
  tdb.mana += (tdb.idle ? 0 : e.def.mana) + (byTower ? TD_DEFENDERS[byTower.id].manaOnKill || 0 : 0);
  tdb.saber += e.def.saber * TD_DIFFICULTY.saber * (1 + 0.1 * td.upgrades.saber + tdArtBonus("saber")) * (tdb.idle && tdb.wave > TD_IDLE.extAt ? TD_IDLE.lateSaber : 1);
  if (e.def.splitInto) for (const off of [-18, 18]) tdbSpawn(e.def.splitInto, Math.max(0, e.dist + off), false, tdbP(e));
  if (e.def.blast) { const B = e.def.blast, [x, y] = tdbPos(e), [sx, sy] = tdbS(x, y); tdbBurst("cavit", sx, sy - 40, B.radius * 0.6, "#ffe27a"); tdbNumber(sx, sy - 120, "💥", "#ffe27a", true);
    for (const o of tdb.enemies) if (o !== e && o.hp > 0 && Math.hypot(...tdbPos(o).map((v, k) => v - [x, y][k])) <= B.radius) o.boostT = B.dur; }
  if (e.mark) tdbMarkJump(e);
  if (e.def.boss) tdbBossDown(e.type);
}
// Un cap derrotat dona el seu artefacte (o el puja de nivell si ja el tens)
function tdbBossDown(type) {
  const id = Object.keys(TD_ARTIFACTS).find(k => TD_ARTIFACTS[k].boss === type && (TD_ARTIFACTS[k].world || 1) === (tdb.world.base || tdb.world).id);
  if (!id) return;
  const had = td.artifacts[id] || 0;
  if (had >= 5) return;
  td.artifacts[id] = had + 1;
  if (!had && !td.equipped.some(o => tdArtSlot(o) === tdArtSlot(id))) td.equipped.push(id); // si el seu espai està lliure
  tdb.artifactsWon.push(id);
  tdSave();
  $("tdb-student")?.classList.add("cheer");
  setTimeout(() => $("tdb-student")?.classList.remove("cheer"), 1200);
  toast(`${TD_ARTIFACTS[id].icon} ${had ? `${TD_ARTIFACTS[id].name} puja al nivell ${had + 1}` : `Artefacte nou: ${TD_ARTIFACTS[id].name}`}`, "good");
}

// ---------------------------------------------------------------- atacs
// On és una criatura: al seu buit, o (el dron) on vola
const tdbTPos = t => t.fx != null ? [t.fx, t.fy] : tdb.world.slots[t.slot];
function tdbTargets(t, n = 1, mode = "first") {
  const [tx, ty] = tdbTPos(t);
  const inRange = tdb.enemies.filter(e => tdbCanHit(e, t) && Math.hypot(...tdbPos(e).map((v, i) => v - [tx, ty][i])) <= t.stats.range);
  if (mode === "smart") {
    const strong = inRange.filter(e => e.def.boss || e.maxHp >= 100);
    inRange.sort(strong.length ? (a, b) => b.hp - a.hp : (a, b) => b.def.speed - a.def.speed);
  } else if (mode === "strong") inRange.sort((a, b) => (!!a.mark - !!b.mark) || b.hp - a.hp); // el més fort sense anella
  else inRange.sort((a, b) => b.dist - a.dist); // el que està més a prop del cristall
  return inRange.slice(0, n);
}
// Habilitats que canvien el tir següent (la llança escalada, la llavor que arrela, la sobrecàrrega, la mel, el gran
// bramit): tdbSpecial ho apunta a t.boostShot i el tir d'eixe mateix atac ho porta (p.sp)
const TD_SHOT_SPECIALS = ["scale", "sprout", "overload", "honey", "roar"];
function tdbFire(t) {
  const r = tdbFire0(t);
  t.boostShot = null;
  if (r) tdbCorridorEcho(t);
  return r;
}
// Corredor biològic: s'unix a la criatura més pròxima (que no siga un altre corredor); quan aquella tira, un peix del
// corredor ix cap a la mateixa distracció
// (només s'unix a les que tiren: les que no disparen —es carreguen, xuclen, descarreguen al voltant, canten, estan
// gitades al camí, ixen a caminar— o el tir de les quals no fa res —foc, pont, reserva— no tenen eco)
const TD_CORRIDOR_NO = ["corridor", "capacitor", "filter", "biorock", "song", "trap", "walker", "line", "bridge", "reserve"];
function tdbCorridorOf(c) {
  const C = TD_DEFENDERS[c.id].corridor, [x, y] = tdbTPos(c); let best = null, bd = C.radius;
  for (const o of Object.values(tdb.towers)) { if (o === c || TD_CORRIDOR_NO.includes(TD_DEFENDERS[o.id].role)) continue;
    const dd = Math.hypot(...tdbTPos(o).map((v, i) => v - [x, y][i])); if (dd <= bd) { bd = dd; best = o; } }
  return best;
}
function tdbCorridorEcho(t) {
  if (TD_DEFENDERS[t.id].role === "corridor") return;
  for (const c of Object.values(tdb.towers)) {
    if (TD_DEFENDERS[c.id].role !== "corridor" || tdbCorridorOf(c) !== t) continue;
    const e = tdbTargets(t, 1)[0]; if (!e) continue;
    const [tx, ty] = tdbTPos(t), [cx, cy] = tdbTPos(c);
    tdbProjectile(c, e, c.stats.dmg * TD_DEFENDERS[c.id].corridor.echo, { from: [(tx + cx) / 2, (ty + cy) / 2 - 20], part: "c", cls: "echo" }); // (ix del mig del corredor, brillant)
    const [mx, my] = tdbS((tx + cx) / 2, (ty + cy) / 2 - 20); tdbBurst("spawn", mx, my, 24, "#7fe8a8");
  }
}
// dibuixa els corredors (es torna a fer en posar o vendre: tdbAuraMarks)
function tdbCorridorDraw() {
  const layer = $("tdb-lines"); if (!layer) return;
  layer.querySelectorAll(".tdb-corridor").forEach(n => n.remove());
  for (const c of Object.values(tdb.towers)) {
    if (TD_DEFENDERS[c.id].role !== "corridor") continue;
    const o = tdbCorridorOf(c); if (!o) continue;
    const [ax, ay] = tdbS(...tdbTPos(c)), [bx, by] = tdbS(...tdbTPos(o)), y0 = ay + 30, y1 = by + 30, d = `M${ax} ${y0} L${bx} ${y1}`;
    const g = el("g", { class: "tdb-corridor" }, layer);
    g.innerHTML = `<path d="${d}" stroke="#2f7a4a" stroke-width="22" stroke-linecap="round" opacity="0.45"/><path d="${d}" stroke="#7fe8a8" stroke-width="2" stroke-dasharray="2 12" stroke-linecap="round"/>
      ${[0.25, 0.5, 0.75].map(k => `<circle cx="${(ax + (bx - ax) * k).toFixed(1)}" cy="${(y0 + (y1 - y0) * k - 12).toFixed(1)}" r="4" fill="#f5d04a" stroke="#a8862a" stroke-width="1.2"/>`).join("")}
      ${[0, 1, 2].map(i => `<path class="cor-fish" style="offset-path:path('${d}');animation-delay:${-i * 1.1}s;animation-direction:${i % 2 ? "reverse" : "normal"}" d="M-6 0 q6 -4 12 0 q-6 4 -12 0 Z M-6 0 l-4 -3 v6 Z" fill="#cfe8e0"/>`).join("")}`;
  }
}
function tdbFire0(t) {
  const d = TD_DEFENDERS[t.id], ab = t.stats.ability;
  const n = d.role === "multi" ? d.targets + (ab > 1 ? 1 : 0) : d.role === "swarm" ? 2 : 1;
  const targets = tdbTargets(t, n, d.role === "smart" ? "smart" : d.role === "mark" || d.role === "sky" ? "strong" : "first");
  if (!targets.length) return false;
  if (d.sigma && t.rampOn != null) { // el Sumatori no solta la que ja està sumant mentre la tinga a l'abast
    const keep = tdbTargets(t, 99).find(e => e.uid === t.rampOn);
    if (keep) targets[0] = keep;
  }
  const nextSide = d.alt ? 1 - t.side : 0, th = TD_ART[t.id].throw || {};
  if (d.role === "swarm" && !(tdbPartReady(t, "l") && tdbPartReady(t, "r"))) { // les abelles encara no han tornat
    for (const k of ["l", "r"]) if (t.parts?.[k]?.out) tdbPartGrow(t, k);
    return false;
  }
  if (!th.c && !tdbPartReady(t, nextSide ? "r" : "l")) { // la peça encara no ha tornat a créixer: espera
    const P = t.parts[nextSide ? "r" : "l"];
    if (P.out) tdbPartGrow(t, nextSide ? "r" : "l");
    return false;
  }
  t.shots++;
  // animació: la peça que llança (alterna esquerra / dreta si en té dues)
  t.side = nextSide;
  t.svg.classList.remove("fire");
  void t.svg.getBoundingClientRect();
  t.svg.classList.add("fire");
  // especial cada N atacs
  if (d.special && d.role !== "bridge" && t.shots % d.special.every === 0) tdbSpecial(t, targets[0]); // (l'Ecoducte, per les que passen)
  if (d.role === "stacks") {
    t.stacks++;
    if (t.stacks >= d.stacks) { t.stacks = 0; tdbBlast(t); }
  }
  const part = (TD_ART[t.id].throw || {}).c ? "c" : t.side ? "r" : "l";
  if (d.role === "pulse") { tdbPulse(t); return true; }
  if (d.pulseEvery && t.shots % d.pulseEvery === 0) tdbPulse(t); // el Pi Mare: un anell del tronc, a més de la pinya
  if (d.role === "line" || d.role === "bridge" || d.role === "reserve") return true; // (la reserva ja hi és: el tir no fa res) // ja crema sempre / el pont ja hi és: el tir només fa l'animació
  if (d.role === "ramp") { // llei dels grans nombres: com més tirs seguits a la mateixa, més fort
    t.ramp = t.rampOn === targets[0].uid || (d.sigma && t.rampOn == null) ? Math.min(d.ramp.max, (t.ramp || 0) + 1) : d.sigma ? Math.floor((t.ramp || 0) / 2) : 0;
    t.rampOn = targets[0].uid;
    if (d.sigma) { // el Sumatori: el dany no para de pujar contra la mateixa; la Σ creix a part i, plena, la llança (sense reiniciar el dany)
      t.sig = (t.sig || 0) + 1;
      t.svg?.style.setProperty("--ramp", Math.min(6, t.sig));
      if (t.sig >= d.sigma.every) { tdbSigma(t, targets[0]); return true; }
    } else t.svg?.style.setProperty("--ramp", t.convT > 0 ? d.ramp.max : t.ramp);
  }
  if (d.role === "quant") { // ∀: un colp menut a totes les del mapa · ∃: una a l'atzar, colp enorme
    if (part === "l") {
      tdbPartOut(t, "l");
      const [sx, sy] = tdbThrowFrom(t, "l");
      tdbNumber(...tdbS(sx, sy - 30), "∀x", TD_GLOW.dad, true);
      for (const e of tdb.enemies.filter(tdbVisible)) {
        tdbBolt(tdbS(sx, sy), tdbS(...tdbPos(e)).map((v, i) => v - (i ? e.size * 0.45 : 0)), TD_GLOW.dad);
        tdbDamage(e, t.stats.dmg * d.quant.all, t);
      }
    } else {
      const pool = tdb.enemies.filter(tdbVisible), e = pool[Math.floor(Math.random() * pool.length)];
      if (e) tdbProjectile(t, e, t.stats.dmg * d.quant.one, { part: "r" });
    }
    return true;
  }
  if (d.role === "clock") { tdbClock(t); return true; }
  if (d.role === "bellow") { tdbBellow(t, t.boostShot === "roar"); return true; }
  if (d.role === "swarm") { // una abella a cada objectiu (si només n'hi ha un, les dues hi van)
    tdbProjectile(t, targets[0], t.stats.dmg, { part: "l" });
    tdbProjectile(t, targets[1] || targets[0], t.stats.dmg, { part: "r", sp: null }); // la mel la porta només una
    return true;
  }
  if (d.role === "hook") { // l'ham ix amb el fil lligat a la punta de la canya
    tdbProjectile(t, targets[0], t.stats.dmg, { part: "l" });
    (tdb.hooks ||= []).push({ t, p: tdb.projs[tdb.projs.length - 1], e: null });
    return true;
  }
  if (d.role === "punch") { // la Gamba pistola es gira cap a on dispara (el dibuix mira a l'esquerra) i tanca la pinça de colp
    const [hx, hy] = tdbS(...tdbTPos(t)), [ex, ey] = tdbS(...tdbPos(targets[0]));
    const m = t.svg?.querySelector(".shrimp"); if (m) m.style.transform = tdbTurnTo(Math.atan2(ey - (hy - 40), ex - hx) * 180 / Math.PI);
    const jet = t.svg?.querySelector(".jet"), at = jet && tdbElPos(jet); // el tret ix de la punta de la pinça, on mire
    tdbProjectile(t, targets[0], t.stats.dmg, at ? { from: tdbUnS(...at), part: "c" } : { part: "c" });
    return true;
  }
  if (d.aim) { // la fletxa es posa dins de la V (o l'agulla gira), s'encara a l'objectiu i dispara
    tdbAim(t, targets[0], part === "r");
    t.svg.classList.add("load");
    t.pending = { target: targets[0], wait: d.aimWait || 0.26, part, sp: t.boostShot };
    return true;
  }
  const near = (o, r) => tdb.enemies.filter(x => x !== o && tdbVisible(x) && Math.hypot(...tdbPos(x).map((v, i) => v - tdbPos(o)[i])) <= r);
  if (d.role === "fib") { // el Nàutil: 1, 1, 2, 3, 5, 8; el 8 travessa en línia
    const F = [1, 1, 2, 3, 5, 8], tg = targets[0];
    let k = F[(t.fib = ((t.fib ?? -1) + 1) % 6)];
    if (d.integral) { const A = tg.ints?.[t.slot] || 0, m = 1 + Math.min(A * d.integral.k, d.integral.max - 1); if (tg.ints) tg.ints[t.slot] = 0; k *= m; // (l'Espiral àuria: cada cambra també descarrega l'àrea)
      if (m >= 2) tdbNumber(...tdbS(...tdbPos(tg)).map((v, i) => v - (i ? tg.size + 14 : 0)), `∫ ×${m.toFixed(1)}`, "#ffc23f"); }
    if (k === 8) { const [sx, sy] = tdbThrowFrom(t, part), [ex, ey] = tdbPos(tg), L = Math.hypot(ex - sx, ey - sy) || 1;
      tdbProjectile(t, tg, t.stats.dmg * k / 3, { part, dir: [(ex - sx) / L, (ey - sy) / L] }); tdbNumber(...tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 70 : 0)), "8", TD_GLOW.alg, true); }
    else tdbProjectile(t, tg, t.stats.dmg * k / 3, { part });
    return true;
  }
  if (d.role === "taylor") { // el Pop de Taylor: cada braç a una distracció diferent; amb els huit, crític
    t.tay ||= new Set(); t.term = t.term || 0;
    const tg = tdbTargets(t, 99).find(e => !t.tay.has(e.uid)) || targets[0];
    if (t.term >= d.taylor.terms) { tdbProjectile(t, tg, t.stats.dmg * d.taylor.crit, { part: "c", big: true, wave: true }); tdbNumber(...tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 70 : 0)), "Σ exacta!", TD_GLOW.alg, true); t.term = 0; t.tay.clear(); }
    else { tdbProjectile(t, tg, t.stats.dmg, { part: "c", wave: true }); t.tay.add(tg.uid); t.term++; }
    t.svg?.querySelectorAll(".arm").forEach((a, i) => a.classList.toggle("lit", i < t.term));
    return true;
  }
  if (d.role === "async") { // la Tortuga: millor a una que encara no tinga cap promesa pendent
    const tg = tdbTargets(t, 99).find(e => !(e.promT > 0)) || targets[0];
    tdbProjectile(t, tg, t.stats.dmg, { part }); return true;
  }
  if (d.role === "kmeans") { // el Peix pallasso: al centre del grup més gran
    const all = tdbTargets(t, 99), tg = all.sort((a, b) => near(b, d.kmeans.radius).length - near(a, d.kmeans.radius).length)[0];
    tdbProjectile(t, tg, t.stats.dmg, { part }); return true;
  }
  if (d.role === "sonar") { // el Catxalot: un ping que revela totes i colpeja la més llunyana (més mal com més lluny)
    const [tx, ty] = tdbTPos(t), all = tdbTargets(t, 99), dist = e => Math.hypot(...tdbPos(e).map((v, i) => v - [tx, ty][i]));
    const tg = all.sort((a, b) => dist(b) - dist(a))[0];
    for (const e of tdb.enemies) e.revealT = Math.max(e.revealT || 0, 2);
    { const [px, py] = tdbS(tx, ty - 50), [qx, qy] = tdbS(...tdbPos(tg)); // els arcs del ping van cap a on mira (cap a l'objectiu)
      tdbBurst("sonar", px, py, 120, TD_GLOW.maq, Math.atan2(qy - py, qx - px) * 180 / Math.PI + 180); }
    { const [ex0, ey0] = tdbPos(tg), right = ex0 > tx, ang = Math.atan2(ey0 - ty, Math.abs(ex0 - tx)) * 180 / Math.PI; // es gira cap on dispara (mira a l'esquerra)
      t.svg?.style.setProperty("--fx", right ? -1 : 1); t.svg?.style.setProperty("--tilt", `${(Math.max(-35, Math.min(35, ang)) * (right ? -1 : 1)).toFixed(0)}deg`); }
    const [sx, sy] = tdbThrowFrom(t, "c", ".mouth"), [ex, ey] = tdbPos(tg), L = Math.hypot(ex - sx, ey - sy) || 1; // travessa tot el que troba
    tdbProjectile(t, tg, t.stats.dmg * (1 + Math.min(1, dist(tg) / t.stats.range)), { part: "c", dir: [(ex - sx) / L, (ey - sy) / L] });
    return true;
  }
  if (d.role === "tuna") { // el Banc de tonyines: ix per davant de la més avançada i recorre el camí cap a l'entrada
    const tg = targets.slice().sort((a, b) => b.dist - a.dist)[0], T = d.tuna, P = tdbP(tg), [x, y] = P.at(Math.min(P.total, tg.dist + T.ahead));
    t.svg?.classList.remove("hunt"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add("hunt");
    tdbTunRoll(t, { roll: { len: T.len, speed: T.speed, push: 0, stun: 0, mult: 1, r: 70 } }, x, y, false, { html: TD_ROLL_ART.tuna, cls: "tdb-tuna", label: null });
    if (T.frenzy && (t.shots || 0) % T.frenzy === 0) { // frenesí: darrere, una segona passada
      (tdb.later ||= []).push({ at: tdb.time + 0.35, fn: () => tdbTunRoll(t, { roll: { len: T.len, speed: T.speed * 1.15, push: 0, stun: 0, mult: 1, r: 70 } }, x, y, false, { html: TD_ROLL_ART.tuna, cls: "tdb-tuna frenzy", label: "🐟 frenesí!", color: "#ff8a7a" }) }); }
    return true;
  }
  if (d.role === "tidal") { // la Turbina: amb corrent a l'abast, més forta; cada volta, maná
    t.tide ??= tdbTideNear(t);
    t.svg?.classList.toggle("tide", t.tide); // amb corrent, el rotor gira més de pressa
    tdb.mana += d.tidal.mana;
    tdbWind(t, t.tide ? d.tidal.mult : 1);
    return true;
  }
  if (d.role === "gc" && (t.gc || 0) >= d.gc.max) { // el Bernat: la closca plena, ho llança tot
    t.gc = 0; t.svg?.style.setProperty("--gc", "0"); t.svg?.classList.remove("full");
    tdbProjectile(t, targets[0], t.stats.dmg * d.gc.mult, { part, gcDump: true, big: true });
    tdbBurst("gc", ...tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 60 : 0)), 70, TD_GLOW.prg); // la paperera es buida de colp
    tdbNumber(...tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 70 : 0)), "🗑 gc()", TD_GLOW.prg, true);
    return true;
  }
  if (d.scales) { // el Leviatan: dispara les escates d'una en una; sense escates, esclata i li tornen a créixer
    const S = d.scales;
    if (t.scRegrow > 0) return false;
    t.sc = t.sc ?? S.n;
    if (t.sc <= 0) {
      const [x, y] = tdbTPos(t), k = tdbS(x + 1, y)[0] - tdbS(x, y)[0]; tdbBurst("inf", ...tdbS(x, y - 50), S.radius * k, "#8e7dff"); // (en unitats de pantalla: es veu fins on arriba) tdbNumber(...tdbS(x, y - 140), "∞ esclat!", TD_GLOW.alg, true);
      for (const e of tdb.enemies) if (e.hp > 0 && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) <= S.radius) tdbDamage(e, t.stats.dmg * S.blast, t, true);
      t.sc = S.n; t.scRegrow = S.regrow; t.svg?.querySelectorAll(".sc").forEach(g => { g.classList.remove("gone"); g.classList.add("regrow"); });
      setTimeout(() => t.svg?.querySelectorAll(".sc").forEach(g => g.classList.remove("regrow")), S.regrow * 1000);
      return true;
    }
    const k = S.n - t.sc, from = tdbThrowFrom(t, "c", `.sc${k}`);
    t.svg?.querySelector(`.sc${k}`)?.classList.add("gone");
    t.sc--;
    tdbProjectile(t, targets[0], t.stats.dmg, { from, part: "c" });
    return true;
  }
  if (d.role === "learn") { // el Kraken: una ona curta al seu voltant (com la brama del cérvol)
    const [x, y] = tdbTPos(t), [sx, sy] = tdbS(x, y - 40);
    const g = el("g", { class: "tdb-pulse", transform: `translate(${sx} ${sy})` }, $("tdb-fx"));
    g.innerHTML = `<circle r="1" fill="none" stroke="${TD_GLOW.dad}" stroke-width="12" opacity="0.22"/><circle r="1" fill="none" stroke="#fff6c0" stroke-width="2" stroke-dasharray="4 10"/><polygon class="kpoly" fill="none" stroke="${TD_GLOW.dad}" stroke-width="1.6" opacity="0.6"/>${Array.from({ length: 10 }, () => `<circle class="kn" r="5" fill="#1a1608" stroke="${TD_GLOW.dad}" stroke-width="2.4"/>`).join("")}`;
    tdb.pulses.push({ t, x, y: y - 40, r: 12, max: t.stats.range, dmg: t.stats.dmg * tdbAuraMult(t), hit: new Set(), el: g, learn: true });
    return true;
  }
  if (d.role === "graph") { // l'Estrella de mar: llança els 5 nodes de les puntes alhora, cadascun a una distracció
    const tg = tdbTargets(t, 5);
    for (let k = 0; k < 5; k++) tdbProjectile(t, tg[k % tg.length], t.stats.dmg, { from: tdbThrowFrom(t, "l", `.n${k}`), part: "l" });
    tdbPartOut(t, "l");
    return true;
  }
  if (d.role === "integral") { // l'Hipocamp: a la que ha acumulat més àrea dins de l'abast, li descarrega tota l'àrea
    const tg = tdbTargets(t, 99).sort((a, b) => (b.ints?.[t.slot] || 0) - (a.ints?.[t.slot] || 0))[0], A = tg.ints?.[t.slot] || 0;
    if (tg.ints) tg.ints[t.slot] = 0;
    const k = 1 + Math.min(A * d.integral.k, d.integral.max - 1);
    if (k >= 2.5) tdbNumber(...tdbS(...tdbPos(tg)).map((v, i) => v - (i ? tg.size + 14 : 0)), `∫ ×${k.toFixed(1)}`, TD_GLOW.alg);
    tdbProjectile(t, tg, t.stats.dmg * k, { part });
    return true;
  }
  const merge = d.merge && t.shots % d.merge.every === 0; // el Coral git: cada 4 tirs, merge (no es dividix i pega més)
  if (merge) { tdbProjectile(t, targets[0], t.stats.dmg * d.merge.mult, { part, depth: 0 }); tdbNumber(...tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 70 : 0)), "merge", TD_GLOW.prg); return true; }
  const sprout = d.sproutEvery && t.shots % d.sproutEvery === 0; // la gla: cada 5 tirs, brota on cau
  const shoot = target => tdbProjectile(t, target, t.stats.dmg, { part, depth: d.depth || 0, bounces: d.role === "bounce" ? d.bounces + (ab > 1 ? 1 : 0) : 0, sprout });
  if (d.role === "burst") { t.burst = d.burst - 1; t.burstT = 0.12; t.burstTarget = targets[0]; shoot(targets[0]); }
  else targets.forEach(shoot);
  return true;
}
// Leviatan del límit: les de dins s'acosten a la velocitat 0 (sense arribar-hi); amb 5 s, al límit: reben el triple
function tdbLimitField(t, dt) {
  const L = TD_DEFENDERS[t.id].limit, [tx, ty] = tdbTPos(t);
  for (const e of tdb.enemies) if (e.hp > 0 && Math.hypot(...tdbPos(e).map((v, i) => v - [tx, ty][i])) <= t.stats.range) {
    e.lim = (e.lim || 0) + dt;
    tdbSlow(e, Math.min(L.max, 1 - 1 / (1 + e.lim * L.k)), 0.15);
    if (e.lim >= L.at) { e.vuln = Math.max(e.vuln, L.vuln); e.vulnT = Math.max(e.vulnT, 0.2);
      if (!e.atLim) { e.atLim = true; const [x, y] = tdbS(...tdbPos(e)); tdbNumber(x, y - e.size - 26, "lim → 0", TD_GLOW.alg, true); e.el?.classList.add("atlim"); } }
  }
}
// Tortuga async/await: un escut de la closca encés per cada promesa que té pendent (fins a 5)
function tdbPromLights(t) {
  const n = Math.min(5, tdb.enemies.filter(e => e.promT > 0 && e.promSrc === t && e.hp > 0).length);
  if (n === t.promN) return; t.promN = n;
  t.svg?.querySelectorAll(".prom").forEach((h, i) => h.classList.toggle("on", i < n));
}
// Balena: la panxa s'encén per nivells amb les dades
const tdbDataLevels = b => b.svg?.querySelectorAll(".lvl").forEach((l, i) => l.classList.toggle("on", i < Math.floor((b.data || 0) / TD_DEFENDERS[b.id].bigdata.need * 6 + 0.001)));
// Cranc try/catch: la que està a punt d'arribar al cristall, l'atrapa i la torna enrere (una cada tant)
function tdbTryCatch(t, dt) {
  const C = TD_DEFENDERS[t.id].catch;
  if ((t.catchT = (t.catchT ?? 2) - dt) > 0) return;
  const e = tdb.enemies.filter(e => e.hp > 0 && !e.def.boss && tdbP(e).total - e.dist < 160).sort((a, b) => b.dist - a.dist)[0];
  if (!e) return;
  t.catchT = C.every;
  const [x0, y0] = tdbS(...tdbPos(e)); tdbBolt(tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 60 : 0)), [x0, y0 - e.size * 0.45], TD_GLOW.prg);
  tdbNumber(x0, y0 - e.size - 26, "catch { }", TD_GLOW.prg, true);
  e.dist = Math.max(0, e.dist - C.back); e.stunT = Math.max(e.stunT || 0, C.stun);
}
// Hipocamp integral: cada distracció dins de l'abast suma el temps que hi passa (l'àrea); la panxa brilla amb la més gran
function tdbIntegrate(t, dt) {
  const d = TD_DEFENDERS[t.id], [tx, ty] = tdbTPos(t);
  let top = 0;
  for (const e of tdb.enemies) if (tdbVisible(e) && Math.hypot(...tdbPos(e).map((v, i) => v - [tx, ty][i])) <= t.stats.range) {
    const a = ((e.ints ||= {})[t.slot] = (e.ints[t.slot] || 0) + dt); if (a > top) top = a; }
  t.svg?.style.setProperty("--area", Math.min(1, top * d.integral.k / (d.integral.max - 1)).toFixed(2));
}
function tdbAim(t, target, flip = false) { // flip: la peça que dispara mira avall (la meitat blanca de l'agulla)
  const aim = t.svg?.querySelector(".aim");
  if (!aim) return;
  const [sx, sy] = tdbS(...tdb.world.slots[t.slot]), [ex, ey] = tdbS(...tdbPos(target));
  let a = Math.atan2(ey - (sy - 30), ex - sx) * 180 / Math.PI + 90 + (flip ? 180 : 0); // la fletxa mira cap amunt
  const prev = t.aimA ?? 0;
  a = prev + ((a - prev + 540) % 360 - 180); // el camí curt
  t.aimA = a;
  aim.style.transform = `rotate(${a}deg)`;
}
// Sumatori Σ: la Σ del mig (que ha crescut colp a colp) ix volant cap a l'objectiu; on cau, colp gran a tota la zona
// (també multiplicat pel dany acumulat). Després la Σ torna a créixer al seu lloc; el dany acumulat no es perd
function tdbSigma(t, target) {
  const sig = t.svg?.querySelector(".sig"), r = sig?.getBoundingClientRect(), ctm = $("tdb-svg").getScreenCTM();
  const from = r?.width && ctm ? (p => tdbM(p.x, p.y))(new DOMPoint(r.x + r.width / 2, r.y + r.height / 2).matrixTransform(ctm.inverse())) : tdbTPos(t);
  const D = TD_DEFENDERS[t.id];
  const sc = D.phase >= 4 ? "#5ff0ff" : D.phase >= 3 ? "#c58cff" : "#ff3b4e"; // (a l'Abisme, lila; la forma abissal, de llum i amb punxes)
  tdbProjectile(t, target, t.stats.dmg * D.sigma.blast * t.stats.ability * (1 + D.ramp.step * (t.ramp || 0)), { from, sigma: true, sp: null,
    html: (D.phase >= 4 ? `<g class="pj-urchin">${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<path d="M${(Math.cos(a) * 20).toFixed(1)} ${(Math.sin(a) * 20).toFixed(1)} L${(Math.cos(a) * 30).toFixed(1)} ${(Math.sin(a) * 30).toFixed(1)}" stroke="${i % 2 ? "#a98bff" : "#5ff0ff"}" stroke-width="2.4" stroke-linecap="round"/>`; }).join("")}</g>` : "")
      + tube("M-16 -22 H16 V-15 M-16 -22 L4 0 L-16 22 H16 V15", sc, 6) });
  t.sig = 0; t.svg?.style.setProperty("--ramp", 0); // la Σ torna a créixer; el dany acumulat (t.ramp) es queda
  sig?.classList.add("gone");
  setTimeout(() => { sig?.classList.remove("gone"); sig?.classList.add("regrow"); setTimeout(() => sig?.classList.remove("regrow"), 900); }, 1100);
}
function tdbProjectile(t, target, dmg, opts = {}) {
  const d = TD_DEFENDERS[t.id];
  const [sx, sy] = opts.from || tdbThrowFrom(t, opts.part || "l");
  // la peça que es llança desapareix de la criatura mentre vola (es torna a formar en arribar)
  if (!opts.from && opts.part && opts.part !== "c") tdbPartOut(t, opts.part);
  const p = { t, d, target, dmg, x: sx, y: sy, hit: new Set(), traveled: 0, ...opts };
  if (p.sp === undefined) p.sp = opts.from ? null : t.boostShot || null;
  if (p.sp === "scale") p.dmg *= d.special.mult; // la llança escalada
  if (d.role === "pierce") { // la llança va recta en la direcció de l'objectiu i travessa
    const [ex, ey] = tdbPos(target);
    const len = Math.hypot(ex - sx, ey - sy) || 1;
    p.dir = [(ex - sx) / len, (ey - sy) / len];
  }
  p.el = el("g", { class: `tdb-proj pj-${t.id}${opts.cls ? " " + opts.cls : ""}` }, $("tdb-proj"));
  const art = TD_ART[t.id];
  p.scale = (art.projScale || 1.25) * (p.sp === "scale" ? 2 : p.sp ? 1.35 : 1);
  if (p.sp) p.el.classList.add("sp-" + p.sp); // es veu que el tir porta l'habilitat
  if (p.sigma) p.scale = 1.7;
  p.el.innerHTML = `<g class="tdb-proj-in">${opts.html || (opts.part === "r" && art.projR ? art.projR : art.proj)}</g>`;
  tdb.projs.push(p);
}
function tdbHit(p, e) {
  const d = p.d, ab = p.t.stats.ability;
  if (d.light?.flash) tdbFlashAt(...tdbPos(e), d.light.r, d.light.flash); // (la Tremolosa: la descàrrega il·lumina on pega)
  if (p.sigma) { // la Σ cau: colp a tota la zona (més fort a la del mig)
    const [ex, ey] = tdbPos(e), R = d.sigma.radius * Math.min(1.4, ab), ph = d.phase;
    if (ph >= 4) tdbBurst("urchin", ...tdbS(ex, ey - e.size * 0.3), tdbS(ex + R, ey)[0] - tdbS(ex, ey)[0], "#5ff0ff"); // (l'Eriçó: corona de punxes)
    else tdbFx("ring", ...tdbS(ex, ey - e.size * 0.3), ph >= 3 ? "#a98bff" : "#ff3b4e", R);
    tdbNumber(...tdbS(ex, ey - e.size - 30), "Σ", ph >= 4 ? "#5ff0ff" : ph >= 3 ? "#a98bff" : "#ff3b4e", true);
    for (const o of tdb.enemies) if (o.hp > 0 && !o.convertT && Math.hypot(...tdbPos(o).map((v, i) => v - [ex, ey][i])) <= R) tdbDamage(o, p.dmg * tdbAuraMult(p.t) * (o === e ? 1 : 0.6), p.t, true);
    return;
  }
  let dmg = p.dmg * tdbAuraMult(p.t), color = TD_GLOW[d.subj] || "#fff", big = false;
  if (d.randDmg) dmg *= d.randDmg[0] + Math.random() * (d.randDmg[1] - d.randDmg[0]); // codi spaghetti: cada colp, a l'atzar (del 10 % al 100 %)
  if (d.role === "capacitor") { tdbDischarge(p.t, e, dmg); return; }
  if (p.sp === "sprout" || p.sp === "honey") tdbZone(p.t, p.sp, tdbPos(e));
  if (d.role === "swarm") { // verí: fa mal uns segons (no s'acumula: es renova)
    e.dot = Math.max(e.dotT > 0 ? e.dot : 0, d.poison.dps * ab * tdbAuraMult(p.t)); e.dotT = Math.max(e.dotT, d.poison.dur); e.poison = true; e.dotEl = d.el;
  }
  if (d.role === "hook") { // l'ham enganxa: tarda a recollir el fil (l'arrossega a poc a poc) i al final la pesca
    const reel = d.hook.reel / ab, [sx, sy] = tdb.world.slots[p.t.slot];
    e.hooked = { t: p.t, left: reel, total: reel, from: tdbPos(e), to: [sx + 18, sy + 22] }; // fins als peus de la canya
    e.el?.classList.add("hooked"); // forceja poquet (sense tremolar)
    const h = tdb.hooks?.find(h => h.p === p);
    if (h) h.e = e;
    return;
  }
  if (d.role === "mark") tdbMark(e, d.mark * p.t.stats.ability);
  if (d.role === "truth") { // la V pega fort; la F, poc, però frena
    if (p.part === "r") { dmg *= d.truth.f; tdbSlow(e, d.truth.slow, d.truth.slowDur * ab); } else { dmg *= d.truth.v; big = true; }
  }
  if (d.role === "ramp") dmg *= 1 + d.ramp.step * (p.t.convT > 0 ? d.ramp.max : p.t.ramp || 0);
  if (d.role === "tape") tdbWriteBit(e, p.part === "r" ? 1 : 0, d.tape, ab);
  if (p.sprout) tdbZone(p.t, "sprout", tdbPos(e), { radius: 80, slow: 0.45, dur: 1.5 });
  if (p.wave) { // el Pop de Taylor: l'ona de so esclata en zona
    const [ex, ey] = tdbPos(e); tdbBurst(p.big ? "sigma" : "sound", ...tdbS(ex, ey - e.size * 0.45), d.taylor.radius * (p.big ? 1.3 : 1), TD_GLOW.alg);
    for (const o of tdb.enemies) if (o !== e && o.hp > 0 && Math.hypot(...tdbPos(o).map((v, i) => v - [ex, ey][i])) <= d.taylor.radius) tdbDamage(o, dmg * (p.big ? d.taylor.crit / 2 : 0.5), p.t);
  }
  if (d.role === "learn") dmg *= 1 + Math.min(d.learn.max, d.learn.per * (p.t.learn?.[e.type] || 0)); // el Kraken ja coneix eixa classe
  if (d.role === "kmeans") for (const o of tdb.enemies) if (o !== e && tdbVisible(o) && Math.hypot(...tdbPos(o).map((v, i) => v - tdbPos(e)[i])) <= d.kmeans.radius) tdbDamage(o, dmg * d.kmeans.splash, p.t);
  if (p.gcDump) { tdbBurst("gc", ...tdbS(...tdbPos(e)).map((v, i) => v - (i ? e.size * 0.45 : 0)), d.gc.radius, TD_GLOW.prg); for (const o of tdb.enemies) if (o !== e && o.hp > 0 && Math.hypot(...tdbPos(o).map((v, i) => v - tdbPos(e)[i])) <= d.gc.radius) { tdbDamage(o, dmg * 0.5, p.t); if (d.gc.stun && !o.def.boss) o.stunT = Math.max(o.stunT || 0, d.gc.stun); }
    if (d.gc.stun && !e.def.boss) e.stunT = Math.max(e.stunT || 0, d.gc.stun);
    if (d.gc.trash) { const T = d.gc.trash, mine = tdb.zones.filter(z => z.t === p.t && z.type === "brossa"); if (mine.length >= T.max) { mine[0].life = 0; mine[0].el.remove(); }
      tdbZone(p.t, "brossa", tdbPos(e), { ...T, html: TD_ZONE_ART.brossa }); } }
  if (d.role === "async") { // l'Anguila: la meitat ara, la resta queda en promesa
    e.prom = (e.prom || 0) + dmg * d.async.later; e.promSrc = p.t;
    if (!(e.promT > 0)) { e.promT = d.async.delay; e.el?.classList.add("promised"); }
    dmg *= d.async.now;
  }
  if (d.role === "ac") { // l'Anguila de corrent altern: + i −; amb les dues, curtcircuit
    e.pol = (e.pol || 0) | (p.part === "r" ? 2 : 1);
    if (e.pol === 3) { e.pol = 0; const [x, y] = tdbPos(e);
      tdbBurst("zap", ...tdbS(x, y - e.size * 0.45), d.ac.radius, "#ffe27a"); tdbNumber(...tdbS(x, y - e.size - 26), "⚡ curt!", "#ffe27a", true);
      for (const o of tdb.enemies) if (o.hp > 0 && Math.hypot(...tdbPos(o).map((v, i) => v - [x, y][i])) <= d.ac.radius) tdbDamage(o, dmg * d.ac.mult, p.t, true); }
  }
  // l'Escullera artificial (tetràpode → tros d'escullera), la Tala de kelp (fronda → xarxa) i la Gran Barrera (corall que
  // arrela o creix): zones al camí amb el seu dibuix (TD_ZONE_ART)
  if (d.role === "reef" || d.role === "kelpnet") {
    const P = d[d.role], mine = tdb.zones.filter(z => z.t === p.t && z.type === d.role);
    if (mine.length >= P.max) { mine[0].life = 0; mine[0].el.remove(); }
    tdbZone(p.t, d.role, tdbPos(e), { ...P, zdps: d.role === "reef" ? p.t.stats.dmg * P.dps : 0, html: TD_ZONE_ART[d.role] });
    if (d.meadow && (p.t.shots || 0) % d.meadow.every === 0) { // el Bosc submarí: cada 3, també una mata de posidònia
      const M = d.meadow, mm = tdb.zones.filter(z => z.t === p.t && z.type === "posidonia");
      if (mm.length >= M.max) { mm[0].life = 0; mm[0].el.remove(); }
      const [ex, ey] = tdbPos(e); tdbZone(p.t, "posidonia", [ex + 30, ey], M);
    }
  }
  if (d.role === "thermo") tdbThermo(p.t, e);
  if (d.role === "punch") { // la Gamba pistola: el raig d'aigua i, un instant després, la bombolla de cavitació que esclata
    const K = d.punch, crit = Math.random() < K.crit * Math.min(1.5, ab), [x, y] = tdbPos(e), t = p.t, k = t.stats.dmg * K.bubble * (crit ? K.critMult : 1), R = K.radius * (crit ? 1.5 : 1);
    if (crit) { dmg *= K.critMult; big = true; tdbNumber(...tdbS(x, y - e.size - 30), "💥 crític!", "#ffd23f", true); }
    (tdb.later ||= []).push({ at: tdb.time + K.delay, fn: () => {
      const [sx, sy] = tdbS(x, y - e.size * 0.45); tdbBurst("cavit", sx, sy, R, crit ? "#ffd23f" : "#bff4ff");
      for (const o of tdb.enemies) if (o.hp > 0 && tdbCanHit(o, t) && Math.hypot(...tdbPos(o).map((v, i) => v - [x, y][i])) <= R) tdbDamage(o, k, t, crit);
    } });
  }
  if (d.role === "secchi") { // el disc de Secchi: on toca, una columna d'aigua clara (llum i més mal)
    const P = d.secchi, mine = tdb.zones.filter(z => z.t === p.t && z.type === "secchi");
    if (mine.length >= P.max) { mine[0].life = 0; mine[0].el.remove(); }
    tdbZone(p.t, "secchi", tdbPos(e), { ...P, html: TD_ZONE_ART.secchi });
  }
  if (d.role === "coral") {
    const C = d.coral, [ex, ey] = tdbPos(e), near = tdb.zones.find(z => z.t === p.t && z.type === "coral" && Math.hypot(z.x - ex, z.y - ey) <= z.r);
    if (near) { near.grow = Math.min(C.growMax, (near.grow || 1) + C.grow); near.el.style.setProperty("--g", near.grow); near.el.classList.remove("grew"); void near.el.getBoundingClientRect(); near.el.classList.add("grew"); }
    else { const mine = tdb.zones.filter(z => z.t === p.t && z.type === "coral"); if (mine.length >= C.max) { mine[0].life = 0; mine[0].el.remove(); }
      tdbZone(p.t, "coral", [ex, ey], { ...C, zdps: p.t.stats.dmg * C.dps, html: TD_ZONE_ART.coral }); const z = tdb.zones.at(-1); z.grow = 1; z.el.style.setProperty("--g", 1); }
  }
  if (d.role === "seedbed") { // la posidònia: on cau l'oliva, en brota una mata (com a molt 3 de seues)
    const mine = tdb.zones.filter(z => z.t === p.t && z.type === "posidonia");
    if (mine.length >= d.seedbed.max) { mine[0].life = 0; mine[0].el.remove(); }
    tdbZone(p.t, "posidonia", tdbPos(e), d.seedbed);
  }
  if (d.role === "crowd") { // el Banc de peixos: com més distraccions al mapa, més fort
    const n = tdb.enemies.filter(o => o.hp > 0).length; dmg *= 1 + Math.min(d.crowd.max, d.crowd.per * n);
    if (n >= 10) big = true;
  }
  if (d.role === "flora") tdbFlower(p.t, tdbPos(e));
  tdbMycLink(p.t, e);
  if (d.role === "crit" && Math.random() < d.crit) { dmg *= 2; color = "#ff8a1f"; big = true; }
  if (d.role === "scaling") dmg *= 1 + Math.min(d.maxScale, tdb.kills * d.perKill);
  if (d.role === "aoe") {
    const [x, y] = tdbPos(e);
    tdbFx("ring", ...tdbS(x, y), color, d.aoe * ab);
    for (const o of tdb.enemies) if (o.hp > 0 && !o.convertT && Math.hypot(...tdbPos(o).map((v, i) => v - [x, y][i])) <= d.aoe * ab) {
      if (d.slow) tdbSlow(o, d.slow, d.slowDur * ab);
      tdbDamage(o, dmg, p.t);
    }
    return;
  }
  if (d.role === "slow") { tdbSlow(e, d.slow, d.slowDur * ab); if (d.band) tdbBand(e, d.band[p.part === "r" ? "r" : "l"]); }
  if (d.role === "bounce" && d.slow) { tdbSlow(e, d.slow, d.slowDur * ab); e.el?.classList.add("tangled"); setTimeout(() => e.el?.classList.remove("tangled"), d.slowDur * 1000); } // enredada en un fideu
  if (d.role === "vuln") { e.vuln = Math.max(e.vuln, d.vuln); e.vulnT = d.vulnDur * ab; }
  if (d.role === "lasso") { e.stunT = Math.max(e.stunT, d.stun * ab); e.dot = d.dot; e.dotT = d.stun * ab; e.dotEl = d.el; }
  const willDie = e.hp - dmg * (1 + e.vuln) <= 0;
  if ((d.role === "execute" || d.execute) && !willDie && (e.hp - dmg * (1 + e.vuln)) / e.maxHp < d.execute * ab) {
    tdbNumber(...tdbS(...tdbPos(e)).map((v, i) => v - (i ? e.size : 0)), "det = 0", TD_GLOW.gold, true);
    tdbKill(e, p.t);
    return;
  }
  tdbDamage(e, dmg, p.t, big);
  // rebot: el raig salta a l'enemic més pròxim que encara no ha tocat
  if (p.bounces > 0) {
    const [x, y] = tdbPos(e);
    const near = tdb.enemies.filter(o => tdbVisible(o) && o !== e && !p.hit.has(o.uid))
      .map(o => [o, Math.hypot(...tdbPos(o).map((v, i) => v - [x, y][i]))]).filter(([, dd]) => dd < (d.random ? 280 : 180)).sort((a, b) => a[1] - b[1]);
    const next = d.random ? near[Math.floor(Math.random() * near.length)] : near[0]; // el spaghetti: a qualsevol (a l'atzar)
    if (next) { p.hit.add(e.uid); tdbProjectile(p.t, next[0], dmg * 0.85, { from: [x, y], bounces: p.bounces - 1, hit: p.hit, part: p.part }); }
  }
  // recursió: es dividix en dos projectils més menuts
  if (d.role === "split" && p.depth > 0) {
    const [x, y] = tdbPos(e);
    tdb.enemies.filter(o => tdbVisible(o) && o !== e).map(o => [o, Math.hypot(...tdbPos(o).map((v, i) => v - [x, y][i]))])
      .filter(([, dd]) => dd < 220).sort((a, b) => a[1] - b[1]).slice(0, d.splits)
      .forEach(([o]) => { tdbBolt(tdbS(x, y - e.size * 0.45), tdbS(...tdbPos(o)).map((v, i) => v - (i ? o.size * 0.45 : 0)), TD_GLOW.prg); tdbProjectile(p.t, o, dmg * 0.6, { from: [x, y], depth: p.depth - 1 }); });
  }
  if (d.role === "chain") tdbChain(p.t, e, dmg, p.sp === "overload");
  if (d.role === "graph") tdbGraph(p.t, e, dmg);
}
// Estrella de mar graf: el colp es propaga pel graf (recorregut en amplada): de la distracció tocada a les del costat
// (a menys de «edge»), amb la meitat de mal, i d'aquestes a les seues, amb la quarta part. Es veuen les arestes i els nodes.
function tdbGraph(t, e, dmg) {
  const G = TD_DEFENDERS[t.id].graph, seen = new Set([e]), g = el("g", { class: "tdb-graph" }, $("tdb-fx"));
  let front = [e], f = 1, s = "";
  for (let depth = 0; depth < G.depth && seen.size < G.max; depth++) {
    f *= G.decay; const next = [];
    for (const a of front) { const pa = tdbPos(a);
      for (const o of tdb.enemies) { if (seen.size >= G.max) break;
        if (seen.has(o) || !tdbVisible(o) || Math.hypot(...tdbPos(o).map((v, i) => v - pa[i])) > G.edge) continue;
        seen.add(o); next.push(o); tdbDamage(o, dmg * f, t);
        const [x0, y0] = tdbS(pa[0], pa[1] - a.size * 0.45), [x1, y1] = tdbS(...tdbPos(o)).map((v, i) => v - (i ? o.size * 0.45 : 0));
        s += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}"/><circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="${depth ? 5 : 7}"/>`; } }
    front = next;
  }
  g.innerHTML = s; setTimeout(() => g.remove(), 500);
}
// Estrella de Dijkstra: el camí mínim, de la distracció més pròxima a la més avançada saltant per les del mig (sempre a
// la que, dins del salt, s'acosta més a la meta); un fil de llum les unix i a totes els pega
function tdbDijkstra(t, s) {
  const [tx, ty] = tdbTPos(t), vis = tdb.enemies.filter(e => e.hp > 0 && tdbVisible(e));
  if (!vis.length) return;
  const dist = (a, b) => Math.hypot(...tdbPos(a).map((v, i) => v - tdbPos(b)[i]));
  const goal = vis.slice().sort((a, b) => b.dist - a.dist)[0];
  let cur = vis.slice().sort((a, b) => Math.hypot(...tdbPos(a).map((v, i) => v - [tx, ty][i])) - Math.hypot(...tdbPos(b).map((v, i) => v - [tx, ty][i])))[0];
  const chain = [cur];
  while (cur !== goal && chain.length < 14) {
    const nx = vis.filter(o => !chain.includes(o) && dist(cur, o) <= s.hop).sort((a, b) => dist(a, goal) - dist(b, goal))[0];
    if (!nx || dist(nx, goal) >= dist(cur, goal)) { if (dist(cur, goal) <= s.hop * 1.6) chain.push(goal); break; }
    chain.push(nx); cur = nx;
  }
  const pts = [tdbS(tx, ty - 60), ...chain.map(e => tdbS(...tdbPos(e)).map((v, i) => v - (i ? e.size * 0.45 : 0)))];
  const g = el("g", { class: "tdb-dijkstra" }, $("tdb-fx"));
  g.innerHTML = `<polyline points="${pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" ")}" class="dj-glow"/><polyline points="${pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" ")}" class="dj-line"/>`
    + pts.slice(1).map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i === chain.length - 1 ? 11 : 7}" class="dj-node" style="animation-delay:${(i * 0.06).toFixed(2)}s"/>`).join("");
  setTimeout(() => g.remove(), 900);
  chain.forEach((e, i) => (tdb.later ||= []).push({ at: tdb.time + i * 0.06, fn: () => { if (e.hp <= 0) return; tdbDamage(e, t.stats.dmg * s.mult * Math.min(1.5, t.stats.ability), t, true);
    if (s.mark) { e.vuln = Math.max(e.vuln || 0, s.mark); e.vulnT = Math.max(e.vulnT || 0, s.markDur); e.revealT = Math.max(e.revealT || 0, s.markDur); } } }));
  (tdb.flashes ||= []).push(...chain.map(e => { const [x, y] = tdbPos(e); return { x, y, r: 90, t: 0.8 }; }));
  tdbNumber(...tdbS(tx, ty - 120), `★ camí mínim (${chain.length})`, TD_GLOW.dad, true);
}
// Bosc submarí: el temporal. Una ona passa per damunt del bosc i totes les xarxes de kelp seues cauen de colp
function tdbTemporal(t, s) {
  const mine = tdb.zones.filter(z => z.t === t && z.type === "kelpnet" && z.life > 0), k = Math.min(1.5, t.stats.ability);
  const [tx, ty] = tdbTPos(t), [sx, sy] = tdbS(tx, ty - 40);
  if (tdbFxOn()) { const w = el("g", { class: "tdb-temporal", transform: `translate(${sx.toFixed(1)} ${sy.toFixed(1)})` }, $("tdb-fx"));
    w.innerHTML = `<g class="tmp-in"><path d="M-160 10 C-120 -40 -60 -40 -20 0 C20 40 80 40 120 -10 C140 -30 160 -30 170 -10" fill="none" stroke="#bff4ff" stroke-width="10" stroke-linecap="round" opacity="0.7"/><path d="M-160 30 C-120 -10 -60 -10 -20 24 C20 60 80 60 120 14" fill="none" stroke="#5ad8ff" stroke-width="6" stroke-linecap="round" opacity="0.5"/></g>`;
    setTimeout(() => w.remove(), 1000); }
  mine.forEach((z, i) => (tdb.later ||= []).push({ at: tdb.time + 0.25 + i * 0.12, fn: () => {
    const [zx, zy] = tdbS(z.x, z.y); tdbBurst("leaves", zx, zy - 30, z.r * 1.2, "#c89a40"); tdbBurst("cavit", zx, zy, z.r, "#bff4ff");
    for (const e of tdb.enemies) if (e.hp > 0 && Math.hypot(...tdbPos(e).map((v, j) => v - [z.x, z.y][j])) <= z.r * 1.3) {
      tdbDamage(e, t.stats.dmg * s.mult * k, t, true); if (!e.def.boss) e.stunT = Math.max(e.stunT || 0, s.stun); }
    z.life = 0; z.el.remove(); } }));
  tdbNumber(sx, sy - 80, mine.length ? `🌊 temporal! (${mine.length})` : "🌊 temporal!", "#bff4ff", true);
}
// Observatori submarí: la cinta il·luminada al llarg d'un tram del camí (es posa a tdbPlaceMarine)
function tdbObsSpot(t) {
  const [tx, ty] = tdbTPos(t); let best = null;
  for (const P of tdb.paths) for (let d = 0; d <= P.total; d += 15) { const [x, y] = P.at(d), dd = Math.hypot(x - tx, y - ty); if (dd <= t.stats.range && (!best || dd < best.dd)) best = { P, d, dd }; }
  return best;
}
function tdbObserve(t) {
  const O = t.obs; if (!O) return; const Q = TD_DEFENDERS[t.id].obs;
  for (const e of tdb.enemies) if (e.hp > 0 && tdbP(e) === O.P && e.dist >= O.d0 && e.dist <= O.d1) {
    tdbSlow(e, Q.slow, 0.3); e.revealT = Math.max(e.revealT || 0, 0.3);
    if (!e.mark) tdbMark(e, Q.mark * Math.min(1.5, t.stats.ability)); }
}
// ---- màquina
// Bobina de Tesla: el raig salta de la distracció tocada a la més pròxima (sense repetir), perdent força a cada salt.
// Els salts van en temps de joc (tdb.chains), un cada 0,09 s. Cada enllaç és un llamp viu que espurneja i segueix les
// dues distraccions mentre dura (TD_CHAIN_ARC s), i a cada distracció tocada li queda una espurna.
const TD_CHAIN_ARC = 0.55, TD_OVER_COLOR = "#a64dff"; // la sobrecàrrega, de color violeta
function tdbChain(t, first, dmg, over = false) {
  const d = TD_DEFENDERS[t.id], c = d.chain, S = d.special;
  const g = el("g", { class: `tdb-chain${over ? " over" : ""}${d.abyss ? " abyss" : ""}` }, $("tdb-fx"));
  // sobrecàrrega: més salts, sense perdre força, i cada tocada queda parada un moment
  if (over) { first.stunT = Math.max(first.stunT, S.stun); tdbNumber(...tdbS(...tdbPos(first)).map((v, i) => v - (i ? first.size : 0)), "⚡ sobrecàrrega", TD_OVER_COLOR, true); }
  const tick = d.tick && t.shots % d.tick === 0; // el processador: cada 4 tics del rellotge, el raig salta el doble
  if (tick) { g.classList.add("tick"); t.svg?.classList.remove("tick"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add("tick"); const sv = t.svg; setTimeout(() => sv?.classList.remove("tick"), 450); }
  (tdb.chains ||= []).push({ t, cur: first, hit: new Set([first]), k: 0, jumps: ((over ? S.jumps : c.jumps) + (t.stats.ability > 1 ? 1 : 0)) * (tick ? 2 : 1), dmg, big: over,
    falloff: over ? 1 : c.falloff, wait: 0.06, links: [], zaps: [{ e: first, life: TD_CHAIN_ARC, p: tdbPos(first) }], g, flick: 0 });
}
function tdbChains(dt) {
  for (const ch of tdb.chains) {
    if (!ch.done && (ch.wait -= dt) <= 0) {
      const c = TD_DEFENDERS[ch.t.id].chain, [x, y] = tdbPos(ch.cur);
      const next = ch.k < ch.jumps && tdb.enemies.filter(o => tdbVisible(o) && !ch.hit.has(o))
        .map(o => [o, Math.hypot(...tdbPos(o).map((v, i) => v - [x, y][i]))]).filter(([, dd]) => dd < c.radius * (ch.big ? 1.4 : 1)).sort((a, b) => a[1] - b[1])[0]?.[0];
      if (!next) ch.done = true;
      else {
        ch.k++;
        ch.hit.add(next);
        ch.links.push({ a: ch.cur, b: next, life: TD_CHAIN_ARC, pa: tdbPos(ch.cur), pb: tdbPos(next) });
        tdbDamage(next, ch.dmg * ch.falloff ** ch.k, ch.t, ch.big);
        if (ch.big) next.stunT = Math.max(next.stunT, TD_DEFENDERS.tesla.special.stun);
        ch.zaps.push({ e: next, life: TD_CHAIN_ARC, p: tdbPos(next) });
        ch.cur = next;
        ch.wait = 0.09;
      }
    }
    for (const l of [...ch.links, ...ch.zaps]) l.life -= dt;
    ch.links = ch.links.filter(l => l.life > 0);
    ch.zaps = ch.zaps.filter(z => z.life > 0);
    if ((ch.flick -= dt) <= 0) { ch.flick = 0.05; tdbChainDraw(ch); } // el llamp canvia de forma (espurneja)
    if (ch.done && !ch.links.length && !ch.zaps.length) { ch.g.remove(); ch.over = true; }
  }
  tdb.chains = tdb.chains.filter(ch => !ch.over);
}
// Punt de cada enllaç: el centre de la distracció (si ja ha caigut, on era)
function tdbChainEnd(e, keep) {
  if (e.hp > 0) keep.splice(0, 2, ...tdbPos(e));
  return tdbS(keep[0], keep[1] - e.size * 0.45);
}
function tdbChainDraw(ch) {
  if (!tdbFxOn()) { ch.g.innerHTML = ""; return; }
  ch.g.innerHTML = ch.links.map(l => {
    const [x0, y0] = tdbChainEnd(l.a, l.pa), [x1, y1] = tdbChainEnd(l.b, l.pb), k = l.life / TD_CHAIN_ARC;
    const L = Math.hypot(x1 - x0, y1 - y0), main = tdbZig(x0, y0, x1, y1, Math.max(3, Math.round(L / 14)), Math.min(30, L * 0.3)),
      fork = tdbZig(...tdbForkFrom(x0, y0, x1, y1, Math.min(26, L * 0.5)), 3, 10);
    const ph = TD_DEFENDERS[ch.t.id]?.phase; // (la Matrícula de l'Abisme: el raig va cap al lila de fase en fase)
    const w = ch.big ? 1.9 : 1, C = ch.big ? [TD_OVER_COLOR, "#d9a8ff", "#c07aff"] : ph != null ? TD_MH_PHASES[ph].bolt : [TD_GLOW.maq, "#e8fbff", "#b8f0ff"]; // la sobrecàrrega, més gros i violeta
    return `<g opacity="${Math.min(1, k * 1.8).toFixed(2)}"><polyline points="${main}" fill="none" stroke="${C[0]}" stroke-width="${9 * w}" opacity="0.3" stroke-linejoin="round"/>
      <polyline points="${main}" fill="none" stroke="${C[1]}" stroke-width="${2.6 * w}" stroke-linejoin="round"/><polyline points="${fork}" fill="none" stroke="${C[2]}" stroke-width="1.4" stroke-linejoin="round"/></g>`;
  }).join("") + ch.zaps.map(z => { // espurna damunt de cada distracció tocada, que la seguix
    const [x, y] = tdbChainEnd(z.e, z.p), k = z.life / TD_CHAIN_ARC, r = (z.e.size * 0.36).toFixed(0);
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" opacity="${Math.min(1, k * 1.6).toFixed(2)}"><circle r="${r}" fill="${ch.big ? TD_OVER_COLOR : TD_DEFENDERS[ch.t.id]?.phase != null ? TD_MH_PHASES[TD_DEFENDERS[ch.t.id].phase].bolt[0] : TD_GLOW.maq}" opacity="${ch.big ? 0.35 : 0.22}"/>
      <polyline points="${tdbZig(-r * 0.7, -r * 0.8, r * 0.6, r * 0.8, 3, 8)}" fill="none" stroke="${ch.big ? "#d9a8ff" : "#e8fbff"}" stroke-width="1.8"/></g>`;
  }).join("");
}
function tdbZig(x0, y0, x1, y1, n, amp) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  return Array.from({ length: n + 1 }, (_, i) => { const t = i / n, j = i && i < n ? (Math.random() - 0.5) * amp : 0; return `${(x0 + dx * t + nx * j).toFixed(1)},${(y0 + dy * t + ny * j).toFixed(1)}`; }).join(" ");
}
function tdbForkFrom(x0, y0, x1, y1, len = 26) { // una branca curta que ix d'un punt del llamp
  const t = 0.3 + Math.random() * 0.4, mx = x0 + (x1 - x0) * t, my = y0 + (y1 - y0) * t, a = Math.random() * Math.PI * 2;
  return [mx, my, mx + Math.cos(a) * len, my + Math.sin(a) * len];
}
// Rellotge de CPU: a cada tic l'ona quadrada de la cara baixa al camí i el recorre (cada tram dins de l'abast, des
// del punt més pròxim cap als dos costats); colpeja totes les distraccions del tram. Cada `every` tics, tic doble.
function tdbClock(t) {
  const d = TD_DEFENDERS[t.id], double = (t.ticks = (t.ticks || 0) + 1) % d.every === 0;
  tdbPartOut(t, "l");
  if (double) { t.svg?.classList.remove("tick2"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add("tick2"); }
  const color = double ? TD_GLOW.gold : TD_GLOW.maq, [x, y] = tdb.world.slots[t.slot], R = t.stats.range;
  for (const P of tdb.paths) { // l'ona recorre cada camí (on dos camins comparteixen tram, es dibuixa igual)
  // trams del camí dins de l'abast
  const runs = []; let run = null;
  for (let dd = 0; dd <= P.total + 6; dd += 6) {
    const [px, py] = P.at(dd), inside = dd <= P.total && Math.hypot(px - x, py - y) <= R;
    if (inside) { if (!run) run = { a: dd, b: dd, best: dd, r: Infinity }; run.b = dd; const r = Math.hypot(px - x, py - y); if (r < run.r) { run.r = r; run.best = dd; } }
    else if (run) { runs.push(run); run = null; }
  }
  const half = 16, A = double ? 15 : 11;
  for (const r of runs) for (const dir of [1, -1]) { // des del punt més pròxim cap a cada costat
    const end = dir > 0 ? r.b : r.a, pts = [];
    let sign = 1;
    for (let dd = r.best; dir > 0 ? dd < end : dd > end; dd += dir * half) {
      const n = Math.min(half, Math.abs(end - dd)), [ax, ay] = P.at(dd), [bx, by] = P.at(dd + dir * n);
      const L = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / L, ny = (bx - ax) / L;
      pts.push(tdbS(ax + nx * A * sign, ay + ny * A * sign), tdbS(bx + nx * A * sign, by + ny * A * sign));
      sign = -sign;
      pts.push(tdbS(bx + nx * A * sign, by + ny * A * sign));
    }
    if (pts.length < 2) continue;
    const g = el("g", { class: `tdb-clockwave${double ? " double" : ""}` }, $("tdb-lines"));
    const pl = pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" ");
    g.innerHTML = `<polyline points="${pl}" pathLength="1" fill="none" stroke="${color}" stroke-width="${double ? 11 : 8}" opacity="0.3" stroke-linejoin="miter"/>
      <polyline points="${pl}" pathLength="1" fill="none" stroke="#e8fbff" stroke-width="${double ? 3.4 : 2.4}" stroke-linejoin="miter"/>`;
    setTimeout(() => g.remove(), 600);
  }
  }
  const mult = (double ? 2 : 1) * tdbAuraMult(t);
  for (const e of tdb.enemies) if (tdbVisible(e) && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) <= R) tdbDamage(e, t.stats.dmg * mult, t, double);
}
// Canya de pescar: el fil va de la punta de la canya (.tip) a l'ham mentre vola i, quan enganxa, a la distracció
// mentre l'arrossega. Quan acaba d'estirar (o cau), el fil desapareix.
function tdbTipPos(t) {
  const r = t.svg?.querySelector(".tip")?.getBoundingClientRect(), ctm = $("tdb-svg").getScreenCTM();
  if (!r || !ctm) return null;
  const q = new DOMPoint(r.x + r.width / 2, r.y + r.height / 2).matrixTransform(ctm.inverse());
  return [q.x, q.y];
}
function tdbHooksDraw() {
  const layer = $("tdb-proj");
  for (const h of tdb.hooks) {
    const flying = !h.e && !h.p.done, pulling = h.e && h.e.hp > 0 && !!h.e.hooked;
    if (!flying && !pulling) { h.el?.remove(); h.over = true; continue; }
    const a = tdbTipPos(h.t);
    if (!a) continue;
    const b = flying ? tdbS(h.p.x, h.p.y) : tdbS(...tdbPos(h.e)).map((v, i) => v - (i ? h.e.size * 0.4 : 0));
    h.el ||= el("path", { class: "tdb-fil", fill: "none", stroke: "#bff7f0", "stroke-width": "1.6", opacity: "0.9" }, layer);
    const mx = (a[0] + b[0]) / 2, my = Math.max(a[1], b[1]) + (pulling ? 6 : 24); // panxa del fil (tens quan estira)
    h.el.setAttribute("d", `M${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`);
  }
  tdb.hooks = tdb.hooks.filter(h => !h.over);
  for (const t of Object.values(tdb.towers)) if (TD_DEFENDERS[t.id].role === "hook") // el fil de la canya penja només si l'ham hi és
    t.svg?.querySelector(".fil")?.setAttribute("opacity", tdb.hooks.some(h => h.t === t) ? "0" : "0.8");
}
// Pescat: la distracció ix volant cap a la punta de la canya i desapareix (els caps no: perden part de la vida)
function tdbCatch(e) {
  const t = e.hooked.t, d = TD_DEFENDERS[t.id];
  e.el?.classList.remove("hooked");
  const [x, y] = tdbS(...tdbPos(e));
  tdbFx("ring", x, y - e.size * 0.4, TD_GLOW.fau, 46);
  if (e.def.boss) { // un cap no cap a la cistella: torna al camí on era, amb menys vida
    e.hooked = null; // (no ha avançat mentre estava enganxat: torna on era)
    tdbDamage(e, e.maxHp * d.hook.boss, null, true); return; // la pesca no depén de l'element
  }
  e.hooked = null;
  const tip = tdbTipPos(t), ghost = e.el?.cloneNode(true);
  if (ghost && tip) { // el peix ix del camí cap a la canya
    ghost.classList.add("tdb-pescat"); $("tdb-proj").append(ghost);
    ghost.style.setProperty("--dx", `${(tip[0] - x).toFixed(0)}px`); ghost.style.setProperty("--dy", `${(tip[1] - y).toFixed(0)}px`);
    setTimeout(() => ghost.remove(), 700);
  }
  tdbDamage(e, e.hp, null, true);
}
// Cérvol de la brama: brama i ix una ona (tres anells de llum) que s'expandix per tot el mapa; quan l'anell arriba a
// una distracció, li fa mal i la fa recular (en temps de joc: tdb.waves)
const TD_WAVE_SPEED = 620, TD_WAVE_MAX = 1500;
function tdbBellow(t, roar = false) {
  const d = TD_DEFENDERS[t.id], [x, y] = tdb.world.slots[t.slot];
  const g = el("g", { class: `tdb-wave${roar ? " roar" : ""}` }, $("tdb-fx"));
  // el gran bramit: cinc anells més gruixuts, d'or, i un esclat al tòtem
  g.innerHTML = (roar ? [0, 1, 2, 3, 4] : [0, 1, 2]).map(i => `<circle r="0" fill="none" stroke="${roar ? (i % 2 ? "#fff3c0" : TD_GLOW.gold) : i === 1 ? "#e8ffd8" : TD_GLOW.fau}" stroke-width="${(6 - i * 1.1) * (roar ? 2 : 1)}"/>`).join("");
  if (roar) {
    tdbFx("blast", ...tdbS(x, y - 60), TD_GLOW.gold, 170);
    tdbNumber(...tdbS(x, y - 150), "🦌 gran bramit", TD_GLOW.gold, true);
    t.svg?.classList.remove("roar"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add("roar");
  }
  (tdb.waves ||= []).push({ t, d, x, y, r: 0, hit: new Set(), g, roar });
}
function tdbWaves(dt) {
  for (const w of tdb.waves) {
    w.r += TD_WAVE_SPEED * dt;
    const ab = w.t.stats.ability;
    for (const e of tdb.enemies) if (tdbVisible(e) && !w.hit.has(e.uid) && Math.hypot(...tdbPos(e).map((v, i) => v - [w.x, w.y][i])) <= w.r) {
      w.hit.add(e.uid);
      const R = w.roar ? w.d.special : null; // el gran bramit: més mal, més empenta i més temps parades
      e.dist = Math.max(0, e.dist - w.d.bellow.push * ab * (R ? R.push : 1) * (e.def.boss ? 0.5 : 1));
      e.stunT = Math.max(e.stunT, R ? R.stun : w.d.bellow.stun);
      tdbDamage(e, w.t.stats.dmg * (R ? R.mult : 1) * (w.t.echo || 1) * tdbAuraMult(w.t), w.t, true);
    }
    // els tres anells, un darrere de l'altre, es fan transparents en allunyar-se
    const [cx, cy] = tdbS(w.x, w.y), k = tdbS(w.x + 1, w.y)[0] - cx;
    [...w.g.children].forEach((c, i) => {
      const r = Math.max(0, w.r - i * (w.roar ? 34 : 46)) * k;
      c.setAttribute("cx", cx.toFixed(1)); c.setAttribute("cy", cy.toFixed(1)); c.setAttribute("r", r.toFixed(1));
      c.setAttribute("opacity", Math.max(0, 1 - w.r / TD_WAVE_MAX).toFixed(2));
    });
    if (w.r > TD_WAVE_MAX) { w.g.remove(); w.over = true; }
  }
  tdb.waves = tdb.waves.filter(w => !w.over);
}
// Condensador (com la Guspira del Clash Royale): no dispara mentre es carrega. La càrrega puja entre les plaques i
// l'electró del mig creix amb ella (--q); quan està ple i té algú a tir, el llança d'un colp, com un canó, i a l'impacte
// esclata en zona: llamps a cada distracció del voltant (blast × el dany) que les deixen parades un moment.
function tdbCapacitor(t, dt) {
  const c = TD_DEFENDERS[t.id].charge;
  tdbCapAim(t);
  if ((t.charge ?? 0) < 1) {
    t.charge = Math.min(1, (t.charge ?? 0) + dt * t.stats.rate);
    t.svg?.style.setProperty("--q", t.charge.toFixed(3));
    t.svg?.classList.toggle("full", t.charge >= 1);
    return;
  }
  const tg = tdbTargets(t)[0];
  if (!tg) return; // ple: espera algú a tir
  t.charge = 0;
  t.svg?.style.setProperty("--q", "0");
  t.svg?.classList.remove("full", "discharge"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add("discharge");
  tdbProjectile(t, tg, t.stats.dmg * c.blast, { part: "c", from: tdbThrowFrom(t, "l") }); // ix d'on està l'electró (gira amb el cos)
}
// Mentre es carrega, apunta: un raig fi de l'electró a la distracció que té a tir (cada vegada més intens) i una mira
// damunt d'ella que es tanca a mesura que puja la càrrega; ple, la mira es queda tancada i fa pampallugues
function tdbCapAim(t) {
  // segueix també les que s'acosten (fins a 1,8 × l'abast); fora de tir, la mira és més tènue
  const q = t.charge ?? 0, [tx, ty] = tdb.world.slots[t.slot], far = e => Math.hypot(...tdbPos(e).map((v, i) => v - [tx, ty][i]));
  const tg = tdbTargets(t)[0] || tdb.enemies.filter(e => tdbVisible(e) && far(e) <= t.stats.range * 1.8).sort((a, b) => far(a) - far(b))[0];
  if (!tg) { t.aimEl?.remove(); t.aimEl = null; return; }
  tdbAim(t, tg); // el condensador gira sencer cap a ella
  const inRange = far(tg) <= t.stats.range;
  if (!t.aimEl) t.aimEl = el("g", { class: "tdb-capaim" }, $("tdb-fx"));
  const [x0, y0] = tdbS(...tdbThrowFrom(t, "l")), [ex, ey] = tdbPos(tg), [x1, y1] = tdbS(ex, ey - tg.size * 0.45);
  const r = 34 - 18 * q, C = TD_GLOW.maq, o = ((0.55 + 0.45 * q) * (inRange ? 1 : 0.45)).toFixed(2);
  t.aimEl.classList.toggle("full", q >= 1 && inRange);
  t.aimEl.innerHTML = `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="${C}" stroke-width="${(1.6 + 1.8 * q).toFixed(1)}" stroke-dasharray="7 6" opacity="${o}" class="tdb-capaim-ray"/>
    <g transform="translate(${x1.toFixed(1)} ${y1.toFixed(1)})" opacity="${o}"><circle r="${r.toFixed(1)}" fill="none" stroke="${C}" stroke-width="2.4"/>
    ${[0, 90, 180, 270].map(a => `<path d="M0 ${(-r - 7).toFixed(1)} V${(-r + 6).toFixed(1)}" transform="rotate(${a})" stroke="#e8fbff" stroke-width="2.4" stroke-linecap="round"/>`).join("")}
    <circle r="2.6" fill="#e8fbff"/></g>`;
}
function tdbDischarge(t, e, dmg) {
  const c = TD_DEFENDERS[t.id].charge, [x, y] = tdbPos(e), r = c.radius * t.stats.ability;
  const [sx, sy] = tdbS(x, y - e.size * 0.45);
  tdbFx("blast", sx, sy, TD_GLOW.maq, r);
  for (const o of tdb.enemies) if (tdbVisible(o) && Math.hypot(...tdbPos(o).map((v, i) => v - [x, y][i])) <= r) {
    if (o !== e) tdbBolt([sx, sy], tdbS(...tdbPos(o)).map((v, i) => v - (i ? o.size * 0.45 : 0)), TD_GLOW.maq);
    o.stunT = Math.max(o.stunT, c.stun * t.stats.ability);
    tdbDamage(o, dmg, t, true);
  }
}
// ---- bosc
// Anells del tronc: un anell gran ix del centre de la criatura i s'eixampla fins a l'abast; fa mal (una vegada) a cada
// distracció que travessa
function tdbPulse(t) {
  const pc = TD_ART[t.id].throw?.pulse; // d'on ix l'anell (el Pi Mare: del tronc tallat, al mig)
  const [x, y] = pc ? (() => { const [sx0, sy0] = tdbS(...tdb.world.slots[t.slot]), k = 124 / 132; return tdbM(sx0 - 62 + (pc[0] + 6) * k, sy0 + TDB_TOWER_Y + (pc[1] + 10) * k); })() : tdbThrowFrom(t, "c");
  const max = t.stats.range, [sx, sy] = tdbS(x, y);
  const g = el("g", { class: "tdb-pulse", transform: `translate(${sx} ${sy})` }, $("tdb-fx"));
  const ph = TD_DEFENDERS[t.id].phase, pc1 = ph == null ? TD_GLOW.mnt : TD_MH_PHASES[ph].bolt[0], pc2 = ph == null ? "#e8ffb0" : ph >= 4 ? "#5ff0ff" : TD_MH_PHASES[ph].bolt[1]; // (a l'Abisme, del color de la fase)
  g.innerHTML = `<circle r="1" fill="none" stroke="${pc1}" stroke-width="10" opacity="0.25"/><circle r="1" fill="none" stroke="${pc2}" stroke-width="3.5"/>`;
  tdb.pulses.push({ t, x, y, r: 12, max, dmg: t.stats.dmg * tdbAuraMult(t), hit: new Set(), el: g });
}
function tdbPulses(dt) {
  for (const p of tdb.pulses) {
    p.r += TD_DEFENDERS[p.t.id].pulse * dt;
    const k = Math.min(1, p.r / p.max);
    if (p.learn) { // el Kraken: les neurones de l'ona, en cercle, unides entre elles
      const pts = Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2 + p.r / 160; return [Math.cos(a) * p.r, Math.sin(a) * p.r]; });
      p.el.querySelectorAll(".kn").forEach((c, i) => { c.setAttribute("cx", pts[i][0].toFixed(1)); c.setAttribute("cy", pts[i][1].toFixed(1)); });
      p.el.querySelector(".kpoly").setAttribute("points", pts.map(q => q.map(v => v.toFixed(1)).join(",")).join(" "));
      [...p.el.children].slice(0, 2).forEach(c => c.setAttribute("r", p.r.toFixed(1)));
    } else for (const c of p.el.children) c.setAttribute("r", p.r.toFixed(1));
    p.el.setAttribute("opacity", (1 - k * k).toFixed(2));
    for (const e of tdb.enemies) {
      if (e.hp <= 0 || e.convertT || p.hit.has(e)) continue;
      const [ex, ey] = tdbPos(e);
      if (Math.hypot(ex - p.x, ey - p.y) <= p.r + e.size * 0.3) { p.hit.add(e); const L = p.learn && TD_DEFENDERS[p.t.id].learn; // el Kraken ja coneix eixa classe
        tdbDamage(e, p.dmg * (L ? 1 + Math.min(L.max, L.per * (p.t.learn?.[e.type] || 0)) : 1), p.t); }
    }
    if (p.r >= p.max) p.el.remove();
  }
  tdb.pulses = tdb.pulses.filter(p => p.r < p.max);
}
// Atrapats: arrels que pugen des de terra i s'enrosquen al cos, o resina d'ambre que els cobrix de baix a dalt.
// Es dibuixa dins del dibuix de la distracció (viewBox 0-100, base a y = 96); l'enemic forceja mentre dura.
function tdbTrap(e, kind) {
  const svg = e.el.querySelector("svg");
  if (!svg) return;
  svg.querySelector(".tdb-trap")?.remove();
  const roots = [[22, 1], [38, -1], [62, 1], [78, -1]].map(([x, d], i) =>
    `<path class="tdb-root" style="animation-delay:${i * 0.06}s" d="M${x} 99 C${x + d * 6} 80 ${50 - d * 26} 74 ${50 + d * 4} 62 S${50 + d * 22} 44 ${50 + d * 10} 36" pathLength="100"/>`).join("");
  svg.insertAdjacentHTML(kind === "resin" ? "beforeend" : "beforeend", kind === "root"
    ? `<g class="tdb-trap root">${roots}${[[30, 96], [70, 96], [50, 98]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="3" fill="#2a1a0c"/>`).join("")}</g>`
    : `<g class="tdb-trap resin"><path d="M8 98 C6 74 18 58 30 62 C36 48 48 44 56 52 C66 44 82 52 80 64 C94 66 96 84 92 98 Z" fill="#e8a64a" opacity="0.55" stroke="#ffd27a" stroke-width="2.4"/>
        <path d="M24 70 Q30 64 36 68 M62 60 Q68 56 72 62" stroke="#fff3c8" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.8"/>
        <path d="M30 98 Q31 104 29 108 M72 98 Q73 103 71 106" stroke="#e8a64a" stroke-width="4" fill="none" stroke-linecap="round" class="tdb-drip"/></g>`);
  e.trapped = true;
}
function tdbUntrap(e) {
  const g = e.el.querySelector(".tdb-trap");
  e.trapped = false;
  if (!g) return;
  g.classList.add("off"); // les arrels es retiren / la resina es trenca
  setTimeout(() => g.remove(), 300);
}
// Té eixe element (el primer o el segon: l'Ós de la mel és físic i natura)
const tdbHasEl = (id, el) => TD_DEFENDERS[id].el === el || TD_DEFENDERS[id].el2 === el;
// Carrasca: les criatures del voltant (no ella mateixa) fan més dany
function tdbAuraMult(t) {
  let m = 1;
  const [x, y] = tdb.world.slots[t.slot];
  for (const o of Object.values(tdb.towers)) {
    const a = TD_DEFENDERS[o.id].aura;
    if (a && o !== t && (!a.el || tdbHasEl(t.id, a.el)) && Math.hypot(tdb.world.slots[o.slot][0] - x, tdb.world.slots[o.slot][1] - y) <= a.radius) m += a.dmg * Math.min(1.5, o.stats.ability);
    if (TD_DEFENDERS[o.id].amp && tdbAmpOf(o) === t) m += TD_DEFENDERS[o.id].amp.mult * Math.min(1.5, o.stats.ability); // la Tremolosa
  }
  return m;
}
// Tremolosa transistor: amplifica una sola criatura, la del costat (dins de l'abast del cable) que més mal fa per segon
function tdbAmpOf(o) {
  const A = TD_DEFENDERS[o.id].amp, [x, y] = tdb.world.slots[o.slot];
  let best = null, bv = 0;
  for (const t of Object.values(tdb.towers)) {
    if (t === o || TD_DEFENDERS[t.id].amp || Math.hypot(tdb.world.slots[t.slot][0] - x, tdb.world.slots[t.slot][1] - y) > A.radius) continue;
    const v = t.stats.dmg * t.stats.rate; if (v > bv) { bv = v; best = t; }
  }
  return best;
}
// Les criatures que reben l'aura brillen de verd (es recalcula en posar o vendre)
// Les arrels de la Carrasca ixen de terra fins a les criatures del voltant i s'hi lliguen; mentre hi estan, aquelles
// tenen una aura verda (i fan més dany). Es tornen a dibuixar en posar, millorar o vendre.
function tdbAuraMarks(instant = false) {
  tdbCorridorDraw(); // (els corredors biològics)
  const layer = $("tdb-lines"), keep = new Set(); // les arrels que ja hi són no es tornen a fer créixer
  for (const t of Object.values(tdb.towers)) {
    const on = tdbAuraMult(t) > 1;
    t.el?.classList.toggle("tdb-aura", on);
    if (on && t.el && !t.el.querySelector(".tdb-aura-ring")) t.el.insertAdjacentHTML("afterbegin", `<ellipse class="tdb-aura-ring" cy="34" rx="66" ry="23"/>`);
    if (!on) t.el?.querySelector(".tdb-aura-ring")?.remove();
  }
  if (!layer) return;
  for (const c of Object.values(tdb.towers)) {
    const a = TD_DEFENDERS[c.id].aura;
    if (!a) continue;
    const [cx, cy] = tdbS(...tdb.world.slots[c.slot]);
    for (const o of Object.values(tdb.towers)) {
      if (o === c || (a.el && !tdbHasEl(o.id, a.el)) || Math.hypot(...tdb.world.slots[o.slot].map((v, i) => v - tdb.world.slots[c.slot][i])) > a.radius) continue;
      const key = `${c.uid}-${o.uid}`;
      keep.add(key);
      if (layer.querySelector(`[data-roots="${key}"]`)) continue;
      const [ox, oy] = tdbS(...tdb.world.slots[o.slot]), y0 = cy + 34, y1 = oy + 34, mx = (cx + ox) / 2, my = (y0 + y1) / 2;
      const g = el("g", { class: `tdb-auraroots${instant ? " grown" : ""}`, "data-roots": key }, layer);
      g.innerHTML = [-1, 1].map(s => `<path d="M${cx} ${y0} Q${mx + s * 18} ${my + s * 26} ${ox} ${y1} q${s * 14} -6 ${s * 6} -18 q${-s * 10} -8 ${-s * 18} 2" pathLength="100" class="tdb-auraroot"/>`).join("");
    }
  }
  // Tremolosa: un cable elèctric (en zig-zag, amb el corrent que hi corre) de la seua base a la criatura que amplifica
  for (const m of Object.values(tdb.towers)) {
    if (!TD_DEFENDERS[m.id].amp) continue;
    const o = tdbAmpOf(m); if (!o) continue;
    const key = `a${m.uid}-${o.uid}`; keep.add(key);
    if (layer.querySelector(`[data-roots="${key}"]`)) continue;
    const [cx, cy] = tdbS(...tdb.world.slots[m.slot]), [ox, oy] = tdbS(...tdb.world.slots[o.slot]), y0 = cy + 34, y1 = oy + 34;
    const n = 9, pts = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, x = cx + (ox - cx) * t, y = y0 + (y1 - y0) * t, z = i % n ? (i % 2 ? 9 : -9) : 0, L = Math.hypot(ox - cx, y1 - y0) || 1; return `${(x - (y1 - y0) / L * z).toFixed(1)},${(y + (ox - cx) / L * z).toFixed(1)}`; });
    const g = el("g", { class: `tdb-auraroots tdb-amp${instant ? " grown" : ""}`, "data-roots": key }, layer);
    g.innerHTML = `<polyline points="${pts.join(" ")}" pathLength="100" class="tdb-auraroot"/><polyline points="${pts.join(" ")}" class="tdb-ampflow"/>`;
  }
  // Micorriza: la xarxa de fongs, de la seua base a la de cada criatura connectada (fils lila, com d'arrels)
  for (const m of Object.values(tdb.towers)) {
    if (TD_DEFENDERS[m.id].role !== "link") continue;
    const [cx, cy] = tdbS(...tdb.world.slots[m.slot]);
    for (const o of tdbMycOf(m)) {
      const key = `m${m.uid}-${o.uid}`;
      keep.add(key);
      if (layer.querySelector(`[data-roots="${key}"]`)) continue;
      const [ox, oy] = tdbS(...tdb.world.slots[o.slot]), y0 = cy + 34, y1 = oy + 34, mx = (cx + ox) / 2, my = (y0 + y1) / 2 + 22;
      const ph = TD_DEFENDERS[m.id].phase; // (a l'Abisme: blau-lila, lila i, a la 4, fils de llum cian)
      const g = el("g", { class: `tdb-auraroots tdb-myc${ph != null ? ` ph${ph}` : ""}${instant ? " grown" : ""}`, "data-roots": key }, layer);
      g.innerHTML = `<path d="M${cx} ${y0} Q${mx} ${my} ${ox} ${y1}" pathLength="100" class="tdb-auraroot"/><path d="M${cx} ${y0} Q${mx + 14} ${my - 16} ${ox} ${y1}" pathLength="100" class="tdb-auraroot thin"/>`;
    }
  }
  layer.querySelectorAll(".tdb-auraroots").forEach(n => { if (!keep.has(n.dataset.roots)) n.remove(); }); // les de criatures que ja no hi són
}
// Contrafoc: no dispara. A cada tram de camí que té dins de l'abast (el de dalt i el de baix, si està entre dos) hi
// deixa una línia recta de foc que travessa el camí i crema sempre: tota distracció que la creua es crema mentre hi és.
// On es posa és estratègic (un buit entre trams en cobrix més). El Projecte en pot fer una de temporal.
function tdbLineAt(t, x, y, ang, len, dps, dur = Infinity) {
  const L = TD_DEFENDERS.contrafoc.line;
  const l = { t, x, y, ang, len, half: L.width / 2 * Math.min(1.4, t.stats.ability), dps, dur, arm: t.lineFrom?.(x, y) };
  tdbDrawLine(l, $("tdb-lines"));
  tdb.lines.push(l);
  return l;
}
const tdbLineDist = (l, px, py) => { // distància d'un punt a la línia (segment)
  const dx = Math.cos(l.ang), dy = Math.sin(l.ang), u = Math.max(-l.len / 2, Math.min(l.len / 2, (px - l.x) * dx + (py - l.y) * dy));
  return Math.hypot(px - (l.x + dx * u), py - (l.y + dy * u));
};
function tdbDrawLine(l, layer) {
  const [sx, sy] = tdbS(l.x, l.y), a = l.ang * 180 / Math.PI + (tdb.portrait ? 90 : 0);
  const n = Math.max(5, Math.round(l.len / 45)), flames = Array.from({ length: n }, (_, i) => { const u = (i / (n - 1) - 0.5) * l.len;
    return `<g transform="translate(${u.toFixed(0)} 0) rotate(${(-a).toFixed(0)})"><path class="tdb-burn-f" style="animation-delay:${(-i * 0.13).toFixed(2)}s" d="M0 -26 C11 -10 11 4 0 9 C-11 4 -11 -10 0 -26 Z" fill="#ff8a3a" stroke="#ffc23f" stroke-width="2"/><path d="M0 -10 C4 -5 4 0 0 4 C-4 0 -4 -5 0 -10 Z" fill="#fff3c0"/></g>`; }).join("");
  const ph = TD_DEFENDERS[l.t?.id]?.phase; // (la Fumarola de l'Abisme: del color de la fase)
  l.el = el("g", { class: `tdb-fireline${ph != null ? ` ph${ph}` : ""}`, transform: `translate(${sx} ${sy}) rotate(${a.toFixed(1)})` }, layer);
 // el braç de la creu: terra cremada des de la plataforma fins al carrer
  const arm = l.arm ? `<path d="M${(-l.arm).toFixed(0)} 0 H${(-l.len / 2).toFixed(0)}" stroke="#1a0c04" stroke-width="12" stroke-linecap="round" opacity="0.55"/><path d="M${(-l.arm).toFixed(0)} 0 H${(-l.len / 2).toFixed(0)}" stroke="#ff8a3a" stroke-width="2" stroke-dasharray="4 14" opacity="0.6" class="tdb-embers"/>` : "";
  l.el.innerHTML = arm + `<rect x="${-l.len / 2 - 10}" y="${-l.half}" width="${l.len + 20}" height="${l.half * 2}" rx="${l.half}" fill="#ff6a1a" opacity="0.14"/>
    <path d="M${-l.len / 2} 0 H${l.len / 2}" stroke="#2a1206" stroke-width="16" stroke-linecap="round" opacity="0.75"/>
    <path d="M${-l.len / 2} 0 H${l.len / 2}" stroke="#ff8a3a" stroke-width="5" stroke-linecap="round" class="tdb-embers"/>${flames}`;
}
// On posa les línies el Contrafoc (el tallafocs): fa una creu des del seu buit (amunt, avall, esquerra i dreta) i cada
// braç s'allarga fins al primer carrer que troba dins de l'abast; allí, una línia de foc que travessa el carrer. Els braços
// que no arriben a cap carrer no posen res (com a molt 4, una per braç). L'Ecoducte fa servir el braç més curt.
function tdbFireSpots(slot, range) {
  const [x, y] = tdb.world.slots[slot], out = [];
  for (const [rx, ry] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    let best = null;
    for (const P of tdb.paths) for (const s of P.segs) {
      const dx = s.x1 - s.x0, dy = s.y1 - s.y0, den = rx * dy - ry * dx;
      if (Math.abs(den) < 1e-6 * s.len || Math.abs(den / s.len) < 0.3) continue; // paral·lel al braç: no el creua
      const tr = ((s.x0 - x) * dy - (s.y0 - y) * dx) / den, u = ((s.x0 - x) * ry - (s.y0 - y) * rx) / den; // distància pel braç i punt del tram
      if (tr <= 0 || tr > range || u < 0 || u > 1) continue;
      if (!best || tr < best.dist) best = { x: x + rx * tr, y: y + ry * tr, ang: Math.atan2(ry, rx), dist: tr, from: [x, y] };
    }
    if (best && !out.some(o => Math.hypot(o.x - best.x, o.y - best.y) < 60)) out.push(best);
  }
  return out.sort((p, q) => p.dist - q.dist);
}
// Quan el camí canvia (el mapa s'amplia), el Contrafoc torna a posar les línies
function tdbRelines() {
  for (const t of Object.values(tdb.towers)) if (TD_DEFENDERS[t.id].role === "bridge") { t.bridge?.el?.remove(); tdbPlaceBridge(t); }
  for (const t of Object.values(tdb.towers)) if (t.zone || t.tape || t.windEl || t.obs) { tdbClearMarine(t); tdbPlaceMarine(t); }
  for (const t of Object.values(tdb.towers)) if (TD_DEFENDERS[t.id].role === "line") {
    (t.lines || []).forEach(l => l.el?.remove());
    tdb.lines = tdb.lines.filter(l => !t.lines?.includes(l));
    tdbPlaceLine(t);
  }
}
// ---- Cúpula de kelp (acte 2): la reserva marina i el transecte es posen al tram de camí més pròxim dins de l'abast
// (el primer creuament dels braços, com el Contrafoc)
function tdbPlaceMarine(t) {
  const d = TD_DEFENDERS[t.id];
  if (d.role === "tidal") { tdbWindPreview(t); return; }
  if (d.role === "observatory") { // la cinta il·luminada, centrada al punt del camí més pròxim
    const B = tdbObsSpot(t); if (!B) return; const Q = d.obs, d0 = Math.max(0, B.d - Q.len / 2), d1 = Math.min(B.P.total, B.d + Q.len / 2), pts = [];
    for (let k = d0; k <= d1; k += 12) pts.push(tdbS(...B.P.at(k)).map(v => v.toFixed(1)).join(","));
    const lamps = []; for (let k = d0 + 30; k <= d1 - 20; k += 75) lamps.push(B.P.at(k));
    t.obs = { P: B.P, d0, d1, lamps, el: el("g", { class: "tdb-obs" }, $("tdb-lines")) };
    t.obs.el.innerHTML = `<polyline points="${pts.join(" ")}" class="obs-glow"/><polyline points="${pts.join(" ")}" class="obs-tape"/><polyline points="${pts.join(" ")}" class="obs-ticks"/>`
      + lamps.map(([x, y], i) => { const [sx, sy] = tdbS(x, y); return `<g transform="translate(${sx.toFixed(1)} ${sy.toFixed(1)})"><circle r="18" class="obs-halo" style="animation-delay:-${(i * 0.4).toFixed(1)}s"/><circle r="6" fill="#fff6d0" stroke="#e8a64a" stroke-width="2"/></g>`; }).join("");
    return; }
  if (d.role !== "reserve" && d.role !== "transect") return;
  const s = tdbFireSpots(t.slot, t.stats.range)[0];
  if (!s) return;
  if (d.role === "reserve") { tdbZone(t, "reserve", [s.x, s.y], { ...d.reserve, dur: Infinity }); t.zone = tdb.zones.at(-1); return; }
  // el transecte: una cinta mètrica groga, de vora a vora del camí, amb un flotador a cada punta
  const T = d.transect, [sx, sy] = tdbS(s.x, s.y), a = s.ang * 180 / Math.PI + (tdb.portrait ? 90 : 0);
  t.tape = { x: s.x, y: s.y, ang: s.ang, len: T.len, half: T.width / 2 };
  t.tape.el = el("g", { class: "tdb-tape", transform: `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${a.toFixed(1)})` }, $("tdb-lines"));
  t.tape.el.innerHTML = `<path d="M${-T.len / 2} 0 H${T.len / 2}" stroke="#2a2016" stroke-width="9" opacity="0.5"/><path d="M${-T.len / 2} 0 H${T.len / 2}" stroke="#f5d04a" stroke-width="6"/>
    ${Array.from({ length: Math.floor(T.len / 14) }, (_, i) => `<path d="M${-T.len / 2 + 7 + i * 14} -3 V${i % 2 ? 0 : 3}" stroke="#2a2016" stroke-width="1.6"/>`).join("")}
    ${[-1, 1].map(k => `<ellipse cx="${k * T.len / 2}" rx="9" ry="7" fill="#ff7a2a" stroke="#ffc23f" stroke-width="2"/>`).join("")}`;
}
// Turbina: on naixerà cada ona de vent i fins on correrà (una fletxa discontínua de vent damunt del camí)
function tdbWindSpot(t) {
  const [tx, ty] = tdbTPos(t); let best = null;
  for (const P of tdb.paths) for (let d = 0; d <= P.total; d += 20) { const [x, y] = P.at(d), dd = Math.hypot(x - tx, y - ty); if (dd <= t.stats.range && (!best || dd < best.dd)) best = { P, d, dd }; }
  return best;
}
function tdbWindPreview(t) {
  t.windEl?.remove(); t.windEl = null;
  const W = tdbWindSpot(t); if (!W) return;
  const L = TD_DEFENDERS[t.id].tidal.len, pts = [];
  for (let d = W.d; d >= Math.max(0, W.d - L); d -= 15) pts.push(tdbS(...W.P.at(d)).map(v => v.toFixed(1)).join(","));
  const [ax, ay] = tdbS(...W.P.at(Math.max(0, W.d - L))), [bx, by] = tdbS(...W.P.at(Math.max(0, W.d - L) + 8)), ang = Math.atan2(ay - by, ax - bx) * 180 / Math.PI;
  const [sx, sy] = tdbS(...W.P.at(W.d));
  t.windEl = el("g", { class: "tdb-windprev" }, $("tdb-lines"));
  t.windEl.innerHTML = `<polyline points="${pts.join(" ")}" fill="none" stroke="#dff6ff" stroke-width="5" stroke-dasharray="10 14" stroke-linecap="round"/>
    <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="12" fill="none" stroke="#dff6ff" stroke-width="3"/>
    <path transform="translate(${ax.toFixed(1)} ${ay.toFixed(1)}) rotate(${ang.toFixed(0)})" d="M-14 -11 L4 0 L-14 11" fill="none" stroke="#dff6ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function tdbClearMarine(t) {
  t.windEl?.remove(); t.windEl = null;
  if (t.zone) { t.zone.life = 0; t.zone.el.remove(); t.zone = null; }
  t.tape?.el?.remove(); t.tape = null;
  t.obs?.el?.remove(); t.obs = null;
}
// el transecte anota (marca) tota distracció que creua la cinta, i la cinta l'entrebanca (la frena mentre la creua)
function tdbTapes() {
  for (const t of Object.values(tdb.towers)) if (t.tape) { const T = TD_DEFENDERS[t.id].transect;
    for (const e of tdb.enemies) if (e.hp > 0 && tdbLineDist(t.tape, ...tdbPos(e)) <= t.tape.half) {
      tdbSlow(e, T.slow, T.slowDur);
      if (!e.mark) tdbMark(e, T.mark * Math.min(1.5, t.stats.ability)); } }
}
function tdbPlaceLine(t) {
  const L = TD_DEFENDERS.contrafoc.line;
  const [fx, fy] = tdb.world.slots[t.slot];
  t.lineFrom = (x, y) => Math.max(0, Math.hypot(x - fx, y - fy) - 40); // fins on arriba el braç (des de la vora de la plataforma)
  t.lines = tdbFireSpots(t.slot, t.stats.range).map(s => tdbLineAt(t, s.x, s.y, s.ang, L.len, t.stats.dmg * L.dps));
}
function tdbLines(dt) {
  for (const l of tdb.lines) {
    if (l.dur !== Infinity) l.dur -= dt;
    if (l.t.lines?.includes(l)) l.dps = l.t.stats.dmg * TD_DEFENDERS.contrafoc.line.dps * tdbAuraMult(l.t); // puja amb les millores
    for (const e of tdb.enemies) if (e.hp > 0 && !e.convertT && tdbLineDist(l, ...tdbPos(e)) <= l.half) {
      e.burnFx = (e.burnFx || 0) - dt;
      if (e.burnFx <= 0) { e.burnFx = 0.4; e.el.classList.remove("burning"); void e.el.getBoundingClientRect(); e.el.classList.add("burning"); }
      tdbDamage(e, l.dps * dt, l.t, false, dt); // el número del cremat, junt cada mig segon, del color del foc
    }
    if (l.dur <= 0) l.el?.remove();
  }
  tdb.lines = tdb.lines.filter(l => l.dur > 0);
}
// Anellador: l'anella marca la distracció (rep més dany de tots); quan mor, salta a la més pròxima
function tdbMark(e, amount) {
  if (!e.el) return;
  if (e.mark >= amount) return;
  e.mark = amount;
  const svg = e.el.querySelector("svg");
  if (svg && !svg.querySelector(".tdb-mark")) { // l'anella es posa a la pota (o a la tija) de la distracció, dins del seu dibuix
    const [x, y, k] = TD_MARK_SPOT[e.type] || TD_MARK_SPOT[e.def.art] || [50, 62, 0.8];
    svg.insertAdjacentHTML("beforeend", `<g class="tdb-mark" style="transform-origin:${x}px ${y}px">${anella(x, y, k)}</g>`);
  }
}
// On es posa l'anella a cada distracció del bosc (x, y, mida al viewBox 0-100 del dibuix): potes i tiges
const TD_MARK_SPOT = { notificacio: [44, 75, 0.5], procrastinacio: [23, 68, 0.5], son: [49, 84, 0.55], scroll: [50, 86, 0.6],
  scrollet: [50, 86, 0.6], meme: [58, 89, 0.5], series: [50, 84, 0.6], diumenge: [38, 84, 0.6] };
function tdbMarkJump(e) {
  const [x, y] = tdbPos(e);
  const next = tdb.enemies.filter(o => o !== e && o.hp > 0 && !o.mark && !o.convertT)
    .map(o => [o, Math.hypot(...tdbPos(o).map((v, i) => v - [x, y][i]))]).filter(([, d]) => d < 260).sort((a, b) => a[1] - b[1])[0];
  if (!next) return;
  tdbBolt(tdbS(x, y - e.size * 0.45), tdbS(...tdbPos(next[0])).map((v, i) => v - (i ? next[0].size * 0.45 : 0)), "#d8dde6");
  tdbMark(next[0], e.mark);
}
// Àguila imperial: totes les de l'abast duen la seua anella (més dany de totes) i van més lentes mentre vola damunt
function tdbSky(t, dt) {
  if (t.lock) return;
  const S = TD_DEFENDERS[t.id].sky, ab = t.stats.ability, [tx, ty] = tdbTPos(t);
  for (const e of tdb.enemies) {
    if (e.hp <= 0 || e.convertT) continue;
    const inside = Math.hypot(...tdbPos(e).map((v, i) => v - [tx, ty][i])) <= t.stats.range * (S.radius || 1); // l'anella arriba més lluny que les plomes
    if (inside) { e.sky = Math.max(e.skyT > 0 ? e.sky : 0, S.mark * ab); e.skySlow = Math.min(0.6, S.slow * ab); e.skyT = 0.25; }
    else if (e.skyT > 0) e.skyT -= dt;
    e.el?.classList.toggle("sky", e.skyT > 0);
  }
}
function tdbSlow(e, amount, dur) { e.slowMult = Math.min(e.slowMult, 1 - amount); e.slowT = Math.max(e.slowT, dur); }
// Resistència: la banda de color s'estreny al voltant de la distracció i hi queda mentre la frena (es lleva en acabar)
function tdbBand(e, color) {
  if (!e.el) return;
  e.band?.remove();
  const s = e.size, r = (s * 0.5).toFixed(1);
  e.band = el("g", { class: "tdb-band", transform: `translate(0 ${(-s * 0.48).toFixed(1)})` }, e.el);
  e.band.innerHTML = `<g class="tdb-band-in"><circle r="${r}" fill="none" stroke="${color}" stroke-width="7" opacity="0.85"/>
    <circle r="${r}" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 9" class="tdb-band-run" opacity="0.8"/></g>`;
}

// Zones a terra (capa de baix): el plançó que naix on arrela la sàmara i el toll de mel del rusc. Frenen el que hi passa.
function tdbZone(t, type, [x, y], params = null) {
  const S = params || TD_DEFENDERS[t.id].special, k = Math.min(1.5, t.stats.ability), r = S.radius * k;
  const z = { type, t, x, y, r, slow: S.slow, life: S.dur * k, max: S.dur * k, dps: S.zdps || 0, stun: S.stun || 0, hitMult: S.hitMult ?? 1, vuln: S.vuln || 0, light: S.light || 0, hit: new Set() };
  const [sx, sy] = tdbS(x, y), rs = tdbS(x + r, y)[0] - sx;
  z.el = el("g", { class: `tdb-zone ${type}`, transform: `translate(${sx.toFixed(1)} ${sy.toFixed(1)})` }, $("tdb-lines"));
  z.el.innerHTML = S.html ? S.html(rs, z) // (les criatures noves porten el seu dibuix de zona: TD_ZONE_ART)
    : type === "posidonia" // una mata de posidònia que brota i creix on ha caigut l'oliva
    ? `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="#3a6a2a" opacity="0.18"/><g class="tdb-posi">${[-14, -7, 0, 7, 14].map((dx, i) => `<path d="M${dx * 0.5} 2 C${dx} -14 ${dx * 1.4} -26 ${dx * 1.9} -${34 + (i % 2) * 10}" stroke="${["#4fa35a", "#6ac25a", "#8fd45a"][i % 3]}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}<ellipse cy="3" rx="12" ry="4" fill="#5a3a1a"/></g>`
    : type === "reserve" // el tros de reserva marina: la corda amb flotadors grocs que el delimita
    ? `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="#f5d04a" opacity="0.08" stroke="#f5d04a" stroke-width="3" stroke-dasharray="4 12" stroke-linecap="round"/>${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<circle cx="${(Math.cos(a) * rs).toFixed(1)}" cy="${(Math.sin(a) * rs * 0.42).toFixed(1)}" r="5" fill="#f5d04a" stroke="#a8862a" stroke-width="1.4"/>`; }).join("")}`
    : type === "honey"
    ? `<path d="M${-rs} 0 C${-rs} ${-rs * 0.42} ${-rs * 0.3} ${-rs * 0.5} 0 ${-rs * 0.44} C${rs * 0.5} ${-rs * 0.52} ${rs} ${-rs * 0.36} ${rs * 0.96} 0 C${rs} ${rs * 0.4} ${rs * 0.3} ${rs * 0.46} 0 ${rs * 0.4} C${-rs * 0.5} ${rs * 0.5} ${-rs} ${rs * 0.36} ${-rs} 0 Z" fill="#e8a020" opacity="0.7" stroke="#ffd04a" stroke-width="3"/>
       <ellipse cx="${-rs * 0.3}" cy="${-rs * 0.14}" rx="${rs * 0.26}" ry="${rs * 0.08}" fill="#fff3c0" opacity="0.7"/><circle cx="${rs * 0.4}" cy="${rs * 0.1}" r="${rs * 0.07}" fill="#fff3c0" opacity="0.6"/>`
    : `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="${TD_GLOW.mnt}" opacity="0.13" stroke="${TD_GLOW.mnt}" stroke-width="2" stroke-dasharray="6 8"/>
       <g class="tdb-sprout"><path d="M0 4 V-30" stroke="#8ad06a" stroke-width="4" stroke-linecap="round"/><path d="M0 -14 C-16 -16 -22 -28 -20 -34 C-10 -32 -2 -24 0 -14 Z" fill="#7cd36a"/>
       <path d="M0 -22 C14 -24 22 -36 20 -42 C10 -40 2 -32 0 -22 Z" fill="#a8ec7a"/><ellipse cy="4" rx="10" ry="3" fill="#2a1a0c"/></g>`;
  tdb.zones.push(z);
}
// Brigada forestal: de cada línia de foc ix un front que avança pel camí cap a l'entrada i crema el que troba
function tdbFront(t) {
  const F = TD_DEFENDERS[t.id].front, ab = t.stats.ability, made = [];
  for (const l of t.lines || []) for (const P of tdb.paths) for (const sg of P.segs) {
    const dx = sg.x1 - sg.x0, dy = sg.y1 - sg.y0, u = ((l.x - sg.x0) * dx + (l.y - sg.y0) * dy) / (sg.len * sg.len);
    if (u < 0 || u > 1 || Math.hypot(sg.x0 + dx * u - l.x, sg.y0 + dy * u - l.y) > 8) continue;
    if (made.some(([x, y]) => Math.hypot(x - l.x, y - l.y) < 20)) continue; // dos camins que compartixen tram: un sol front
    made.push([l.x, l.y]);
    const ph = TD_DEFENDERS[t.id].phase, d = sg.from + u * sg.len, g = el("g", { class: `tdb-front${ph != null ? ` ph${ph}` : ""}${TD_DEFENDERS[t.id].special?.abyss ? " tdb-erupt" : ""}` }, $("tdb-lines"));
    // una paret de flames de vora a vora del camí (com la línia), que avança
    if (TD_DEFENDERS[t.id].special?.abyss) g.innerHTML = `<g class="tdb-front-in"><ellipse rx="34" ry="56" fill="#7a4bff" opacity="0.25"/>${[-40, -20, 0, 20, 40].map((y, i) => `<g transform="translate(${i % 2 ? 8 : 0} ${y})"><circle class="er-smoke" r="${16 - Math.abs(y) / 6}" fill="#08040e" stroke="#a98bff" stroke-width="2" style="animation-delay:${(-i * 0.15).toFixed(2)}s"/><path d="M-8 2 L-2 -4 L2 2 L8 -3" stroke="#5ff0ff" stroke-width="2" fill="none"/></g>`).join("")}</g>`;
    else g.innerHTML = `<g class="tdb-front-in"><ellipse rx="26" ry="46" fill="#ff6a1a" opacity="0.28"/>` + [-36, -18, 0, 18, 36].map((y, i) => `<g transform="translate(${i % 2 ? 6 : 0} ${y}) rotate(-90)"><path class="tdb-burn-f" style="animation-delay:${-i * 0.11}s" d="M0 -30 C12 -12 12 6 0 11 C-12 6 -12 -12 0 -30 Z" fill="#ff6a1a" stroke="#ffc23f" stroke-width="2.2"/><path d="M0 -12 C4 -7 4 0 0 4 C-4 0 -4 -7 0 -12 Z" fill="#fff3c0"/></g>`).join("") + `</g>`;
    (tdb.fronts ||= []).push({ t, P, d, end: Math.max(0, d - F.len * Math.min(1.5, ab)), speed: F.speed, dps: t.stats.dmg * F.dps * ab, el: g });
  }
  const ph = TD_DEFENDERS[t.id].phase;
  if (made.length) tdbNumber(...tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 70 : 0)), ph >= 4 ? "🌋 erupció!" : "🔥 front!", ph >= 3 ? "#a98bff" : "#ff8a3a", true);
}
function tdbFronts(dt) {
  for (const f of tdb.fronts || []) {
    f.d -= f.speed * dt;
    const [x, y] = f.P.at(f.d), [sx, sy] = tdbS(x, y), [bx, by] = tdbS(...f.P.at(f.d + 6));
    // les flames miren cap on va el front (cap a l'entrada); darrere deixa brases que s'apaguen
    f.el.setAttribute("transform", `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${(Math.atan2(sy - by, sx - bx) * 180 / Math.PI).toFixed(1)})`);
    if (!f.wind && (f.ember = (f.ember || 0) + f.speed * dt) > 26) { // (el vent no deixa brases)
      f.ember = 0;
      const em = el("ellipse", { class: "tdb-ember", cx: sx.toFixed(1), cy: sy.toFixed(1), rx: 16, ry: 30, fill: TD_DEFENDERS[f.t.id]?.phase >= 3 ? "#7a4bff" : "#ff5a1a", transform: `rotate(${(Math.atan2(sy - by, sx - bx) * 180 / Math.PI).toFixed(1)} ${sx.toFixed(1)} ${sy.toFixed(1)})` }, $("tdb-lines"));
      setTimeout(() => em.remove(), 1400);
    }
    if (f.roll) { for (const e of tdb.enemies) if (e.hp > 0 && !f.hit.has(e) && tdbVisible(e) && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) < (f.roll.r || (f.roll.mark ? 95 : 60))) { // (la bola de l'Ós d'aigua; l'ombra de la manta, més ampla)
      f.hit.add(e); e.dist = Math.max(0, e.dist - f.roll.push); if (!e.def.boss || !f.roll.integral) e.stunT = Math.max(e.stunT, f.roll.stun);
      let m = f.roll.mult;
      if (f.roll.integral) { const I = f.roll.integral, A = e.ints?.[f.t.slot] || 0; if (e.ints) e.ints[f.t.slot] = 0; const k = 1 + Math.min(A * I.k, I.max - 1); m *= k;
        if (k >= 2) { const [nx, ny] = tdbS(...tdbPos(e)); tdbNumber(nx, ny - e.size - 14, `φ ×${k.toFixed(1)}`, "#ffc23f"); } }
      tdbDamage(e, f.t.stats.dmg * m, f.t, true);
      if (f.roll.mark) { const S = TD_DEFENDERS[f.t.id].sky; e.skyT = Math.max(e.skyT || 0, 3); e.sky = Math.max(e.sky || 0, S?.mark || 0); }
      const [ex, ey] = tdbS(...tdbPos(e)); tdbBurst("lum", ex, ey - e.size * 0.45, 24, "#a98bff"); } }
    else for (const e of tdb.enemies) if (e.hp > 0 && !e.convertT && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) < 55) tdbDamage(e, f.dps * dt, f.t, false, dt);
    if (f.d <= f.end) { f.el.classList.add("out"); setTimeout(() => f.el.remove(), 400); f.done = true; }
  }
  if (tdb.fronts) tdb.fronts = tdb.fronts.filter(f => !f.done);
}
function tdbZones(dt) {
  for (const z of tdb.zones) {
    z.life -= dt;
    if (z.move && (z.move.left -= dt) > 0) { // (la termoclina que avança pel camí; cada 0,5 s pot tornar a pegar)
      z.d = Math.max(0, Math.min(z.P.total, z.d + z.move.v * dt)); [z.x, z.y] = z.P.at(z.d);
      const [sx, sy] = tdbS(z.x, z.y); z.el.setAttribute("transform", `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`);
      if ((z.move.reset = (z.move.reset || 0) - dt) <= 0) { z.move.reset = 0.5; z.hit.clear(); }
    } else if (z.move) { z.move = null; z.el.classList.remove("go"); }
    if (z.boostT > 0 && (z.boostT -= dt) <= 0) z.el.classList.remove("bloom");
    { const G = z.type === "kelpnet" && TD_DEFENDERS[z.t.id]?.kelpGrow; // el Bosc submarí: la xarxa creix mentre dura i torna a enredar
      if (G) { z.age = (z.age || 0) + dt; z.grow = 1 + Math.min(G.max - 1, z.age / G.full * (G.max - 1)); z.el.style.setProperty("--kg", z.grow.toFixed(2));
        if ((z.rehit = (z.rehit ?? G.every) - dt) <= 0) { z.rehit = G.every; z.hit.clear(); } } }
    for (const e of tdb.enemies) if (tdbVisible(e) && Math.hypot(...tdbPos(e).map((v, i) => v - [z.x, z.y][i])) <= z.r) {
      tdbSlow(e, z.slow, 0.25);
      if (z.type === "posidonia") tdbDamage(e, z.t.stats.dmg * (TD_DEFENDERS[z.t.id].seedbed || TD_DEFENDERS[z.t.id].meadow).dps * dt, z.t, false, dt); // la mata fueteja
      if (z.type === "reserve") { const R = TD_DEFENDERS[z.t.id].reserve; e.vuln = Math.max(e.vuln, R.weak); e.vulnT = Math.max(e.vulnT, 0.3); }
      if (z.vuln) { e.vuln = Math.max(e.vuln, z.vuln); e.vulnT = Math.max(e.vulnT, 0.3); } // (el disc de Secchi: on l'aigua és clara)
      if (z.dps) tdbDamage(e, z.dps * (z.grow || 1) * dt, z.t, false, dt); // (zones noves: mal continu, i el corall com més ha crescut)
      if (z.stun && !z.hit.has(e)) { z.hit.add(e); e.stunT = Math.max(e.stunT, z.stun); tdbDamage(e, z.t.stats.dmg * z.hitMult * (z.grow || 1), z.t, true); } // (la xarxa de kelp: la primera vegada, para i pega)
      if (z.type === "flower") tdbDamage(e, z.t.stats.dmg * TD_DEFENDERS.microreserva.flora.dps * (z.boostT > 0 ? TD_DEFENDERS.microreserva.special.mult : 1) * dt, z.t, false, dt); // la flor fa mal al que passa
    }
    z.el.setAttribute("opacity", Math.min(1, z.life / 0.6).toFixed(2)); // s'apaga al final
    if (z.life <= 0) z.el.remove();
  }
  tdb.zones = tdb.zones.filter(z => z.life > 0);
}
// ---- Lògica i dades i Conservació
// Montecarlo: millores a l'atzar (t.buff = { kind, left }); les estadístiques es tornen a calcular amb la millora
const TD_BUFFS = { dany: ["⚔️", "#ff8a6a"], ritme: ["⏩", "#5ad8ff"], abast: ["🎯", "#7fff9a"], especial: ["✨", "#ffc23f"] };
function tdbApplyBuff(t) {
  const s = tdStats(t.id, t.up), b = t.buff?.kind;
  if (b === "dany") s.dmg *= 1.6;
  if (b === "ritme") s.rate *= 1.5;
  if (b === "abast") s.range *= 1.3;
  if (b === "especial" && !TD_DEFENDERS[t.id].special) s.dmg *= 1.3; // sense especial: una mica més de dany
  t.stats = s;
  t.el?.querySelector(".tdb-buff")?.remove();
  if (b && t.el) t.el.insertAdjacentHTML("beforeend", `<g class="tdb-buff"><circle cx="46" cy="-58" r="17" fill="#141826" stroke="${TD_BUFFS[b][1]}" stroke-width="3"/><text x="46" y="-51" text-anchor="middle" font-size="19">${TD_BUFFS[b][0]}</text></g>`);
}
function tdbRoll(t, n) { // tira els daus: n aliades a l'atzar (totes, amb n = Infinity) reben una millora a l'atzar
  const D = TD_DEFENDERS[t.id].buff || TD_DEFENDERS.montecarlo.buff, pool = Object.values(tdb.towers).filter(o => o.id !== "montecarlo" && TD_DEFENDERS[o.id].role !== "bridge");
  const kinds = Object.keys(TD_BUFFS);
  for (const o of pool.sort(() => Math.random() - 0.5).slice(0, n)) {
    const kind = kinds[Math.floor(Math.random() * kinds.length)], sp = TD_DEFENDERS[o.id].special;
    o.buff = { kind, left: D.dur * Math.min(1.5, t.stats.ability) };
    if (kind === "especial" && sp) o.shots += sp.every - 1 - (o.shots % sp.every); // el pròxim tir, l'especial
    tdbApplyBuff(o);
    const [x, y] = tdbS(...tdb.world.slots[o.slot]);
    tdbFx("ring", x, y - 40, TD_BUFFS[kind][1], 50);
  }
  if (t.svg) { t.svg.classList.remove("roll"); void t.svg.getBoundingClientRect(); t.svg.classList.add("roll"); }
}
// Micorriza: les criatures connectades (a prop de la seua base) i el colp extra quan una d'elles pega
const tdbMycOf = m => Object.values(tdb.towers).filter(o => o !== m && TD_DEFENDERS[o.id].role !== "link" && o.slot != null && tdb.world.slots[o.slot]
  && Math.hypot(...tdb.world.slots[o.slot].map((v, i) => v - tdb.world.slots[m.slot][i])) <= TD_DEFENDERS[m.id].link.radius);
function tdbMycLink(t, e) {
  if (!t.svg || e.hp <= 0) return; // (no els colps de l'eco del Projecte)
  for (const m of Object.values(tdb.towers)) {
    if (TD_DEFENDERS[m.id].role !== "link" || m === t || !tdbMycOf(m).includes(t)) continue;
    const L = TD_DEFENDERS[m.id].link;
    m.linkAt ||= {};
    if (tdb.time - (m.linkAt[t.uid] || -9) < L.cd) continue;
    m.linkAt[t.uid] = tdb.time;
    tdbDamage(e, m.stats.dmg * L.mult * tdbAuraMult(m), m);
    const [ex, ey] = tdbS(...tdbPos(e));
    const ph = TD_DEFENDERS[m.id].phase, mc = ph == null ? TD_GLOW.cns : ph >= 4 ? "#5ff0ff" : TD_MH_PHASES[ph].bolt[0]; // (a l'Abisme, del color de la fase)
    tdbFx("ring", ex, ey - e.size * 0.2, mc, 34);
    tdbMycThread(t, [ex, ey - e.size * 0.3], ph);
  }
}
// El fil de fong del colp: de la criatura que ha pegat (on siga: el dron i l'àguila, on volen) fins a la distracció
function tdbMycThread(t, [x1, y1], ph = null) {
  const layer = $("tdb-fx");
  if (!layer || !tdbFxOn()) return;
  let [x0, y0] = tdbS(...tdbTPos(t));
  if (t.alt) y0 -= tdb.portrait ? t.alt : Math.min(t.alt, Math.max(0, y0 - 90)); // els que volen: des d'on es veuen
  const mx = (x0 + x1) / 2, my = Math.max(y0, y1) + 40;
  const g = el("path", { class: `tdb-mycthread${ph != null ? ` ph${ph}` : ""}`, d: `M${x0.toFixed(1)} ${y0.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`, pathLength: 100 }, layer);
  setTimeout(() => g.remove(), 600);
}
// Ecoducte: el pont creua el tram de camí que més li queda dins de l'abast; les que hi passen per davall paguen
function tdbPlaceBridge(t) {
  const s = tdbFireSpots(t.slot, t.stats.range)[0], B = TD_DEFENDERS[t.id].bridge;
  t.bridge = s ? { x: s.x, y: s.y, ang: s.ang, len: 150, half: B.width / 2 } : null;
  if (t.bridge) tdbDrawBridge(t);
}
function tdbDrawBridge(t) {
  const b = t.bridge, layer = $("tdb-over");
  if (!layer) return;
  b.el?.remove();
  const [sx, sy] = tdbS(b.x, b.y), a = (b.ang * 180 / Math.PI + (tdb.portrait ? 90 : 0)).toFixed(1), L = b.len / 2, h = b.half;
  b.el = el("g", { class: "tdb-bridge", transform: `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${a})` }, layer);
  b.el.innerHTML = `<rect x="${-L - 10}" y="${-h - 8}" width="${b.len + 20}" height="${2 * h + 16}" rx="10" fill="#000" opacity="0.25"/>
    <rect x="${-L}" y="${-h}" width="${b.len}" height="${2 * h}" rx="8" fill="#2a3a22" stroke="${TD_GLOW.cns}" stroke-width="4" opacity="0.88"/>
    ${[-1, 1].map(k => `<path d="M${-L} ${k * (h - 6)} H${L}" stroke="#8a6a4a" stroke-width="5" opacity="0.9"/>`).join("")}
    ${Array.from({ length: 7 }, (_, i) => `<circle cx="${(-L + 16 + i * 20).toFixed(0)}" cy="${(i % 2 ? -1 : 1) * 12}" r="${7 + (i % 3) * 2}" fill="${TD_GLOW.mnt}" opacity="0.55"/>`).join("")}
    <g class="tdb-bridge-deer" opacity="0"><path d="M-6 -6 V6 M6 -6 V6 M-8 -6 H8 M8 -6 L14 -14 M14 -14 l-4 -6 M14 -14 l4 -6" stroke="#fff3d8" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
}
function tdbBridges() {
  for (const t of Object.values(tdb.towers)) {
    const b = t.bridge;
    if (!b) continue;
    const B = TD_DEFENDERS[t.id].bridge;
    for (const e of tdb.enemies) {
      if (!tdbVisible(e) || tdbLineDist({ ...b, len: b.len }, ...tdbPos(e)) > b.half) continue;
      if ((e.taxed ||= new Set()).has(t.uid)) continue;
      e.taxed.add(t.uid);
      tdbDamage(e, e.hp * tdBridgeTax(t.stats.dmg) * (e.def.boss || e.def.giant ? B.big : 1), t);
      t.crossed = (t.crossed || 0) + 1;
      if (t.crossed % TD_DEFENDERS[t.id].special.every === 0) tdbSpecial(t, e);
    }
  }
}
// Microreserva: una flor al camí (dura un temps i es marcix; com a molt `max` de cada criatura; si n'hi ha una al costat, es renova)
function tdbFlower(t, [x, y]) {
  const F = TD_DEFENDERS.microreserva.flora, mine = tdb.zones.filter(z => z.type === "flower" && z.t.id === t.id && z.life > 0);
  const near = mine.find(z => Math.hypot(z.x - x, z.y - y) < 50);
  if (near) { near.life = near.max; return; }
  if (mine.length >= F.max) { const old = mine.sort((a, b) => a.life - b.life)[0]; old.life = 0; old.el.remove(); }
  const k = Math.min(1.5, t.stats.ability), r = F.radius * k, [sx, sy] = tdbS(x, y);
  const z = { type: "flower", t, x, y, r, slow: F.slow, life: F.life, max: F.life, boostT: 0 };
  z.el = el("g", { class: "tdb-zone flower", transform: `translate(${sx.toFixed(1)} ${sy.toFixed(1)})` }, $("tdb-lines"));
  const cols = ["#ff9ad8", "#c58cff", "#ffd84a"];
  z.el.innerHTML = `<ellipse rx="${r}" ry="${r * 0.42}" fill="#c58cff" opacity="0.14" stroke="#c58cff" stroke-width="2" stroke-dasharray="4 7"/>
    <g class="tdb-flowers">${[[-r * 0.45, 4], [0, -6], [r * 0.45, 2]].map(([fx, fy], i) => FLOR(fx.toFixed(1), fy, 1.8 + (i === 1) * 0.4, cols[(i + tdb.uid) % 3])).join("")}</g>`;
  tdb.zones.push(z);
}
// Màquina de Turing: escriu un bit a la distracció. 1: rep el doble de mal uns segons; 0: va més lenta
function tdbWriteBit(e, bit, T, ab) {
  const dur = T.dur * Math.min(1.5, ab);
  if (bit) { e.vuln = Math.max(e.vuln, T.vuln); e.vulnT = Math.max(e.vulnT, dur); } else tdbSlow(e, T.slow, dur);
  if (!e.el) return;
  e.el.querySelector(".tdb-bit")?.remove();
  const g = el("g", { class: `tdb-bit b${bit}`, transform: `translate(${(e.size * 0.42).toFixed(0)} ${(-e.size * 0.95).toFixed(0)})` }, e.el);
  g.innerHTML = `<rect x="-11" y="-13" width="22" height="24" rx="4" fill="#140c0c" stroke="${bit ? "#ff8a7a" : "#7fd8ff"}" stroke-width="2.4"/><text y="6" text-anchor="middle" font-size="17" font-weight="900" font-family="ui-monospace, monospace" fill="${bit ? "#ff8a7a" : "#7fd8ff"}">${bit}</text>`;
  clearTimeout(e.bitTimer);
  e.bitTimer = setTimeout(() => g.remove(), dur * 1000 / Math.max(1, tdb?.speed || 1));
}
// Ós de la mel: ix del cau, va al camí més pròxim, corre en contra de les distraccions mossegant-les (la mel les
// enverina), torna i descansa menjant mel. t.w = { mode, x, y, P, d0, d, walked, rest, biteT }
function tdbWalker(t, dt) {
  const D = TD_DEFENDERS[t.id], W = D.walker, home = tdb.world.slots[t.slot];
  const w = t.w ||= { mode: "rest", x: home[0], y: home[1] + 20, rest: 0.5, biteT: 0, face: 1 };
  const sp = W.speed * Math.min(1.4, t.stats.ability) * (t.stats.rate / D.rate);
  const moveTo = (tx, ty) => { const dx = tx - w.x, dy = ty - w.y, L = Math.hypot(dx, dy), k = Math.min(1, sp * dt / (L || 1)); if (Math.abs(dx) > 1) w.face = dx > 0 ? 1 : -1; w.x += dx * k; w.y += dy * k; return L <= sp * dt; };
  t.svg?.classList.toggle("eat", w.mode === "rest");
  t.svg?.classList.toggle("go", w.mode !== "rest");
  if (w.mode === "rest") {
    if ((w.rest -= dt) > 0 || !tdb.enemies.some(tdbVisible)) return;
    let best = null; // el punt del camí més pròxim al cau
    for (const P of tdb.paths) for (let d = 0; d <= P.total; d += 12) { const q = P.at(d), r = Math.hypot(q[0] - home[0], q[1] - home[1]); if (!best || r < best.r) best = { r, P, d }; }
    Object.assign(w, { mode: "out", P: best.P, d0: best.d, d: best.d, walked: 0 });
  }
  if (w.mode === "out" && moveTo(...w.P.at(w.d0))) w.mode = "run";
  if (w.mode === "run" || w.mode === "back") {
    const step = sp * dt * (w.mode === "run" ? -1 : 1);
    w.d = Math.max(0, Math.min(w.d0, w.d + step)); w.walked += Math.abs(step);
    const [nx, ny] = w.P.at(w.d);
    if (Math.abs(nx - w.x) > 0.5) w.face = nx > w.x ? 1 : -1;
    w.x = nx; w.y = ny;
    if (w.mode === "run" && (w.walked >= W.reach * Math.min(1.4, t.stats.ability) || w.d <= 0)) w.mode = "back";
    if (w.mode === "back" && w.d >= w.d0) w.mode = "home";
  }
  if (w.mode === "home" && moveTo(home[0], home[1] + 20)) { w.mode = "rest"; w.rest = W.rest; }
  // mossos: a les que té davant (les que corre i també en tornar)
  if ((w.biteT -= dt) <= 0 && w.mode !== "rest") {
    const e = tdb.enemies.filter(o => tdbVisible(o) && Math.hypot(...tdbPos(o).map((v, i) => v - [w.x, w.y][i])) <= W.radius).sort((a, b) => b.hp - a.hp)[0];
    if (e) {
      w.biteT = W.bite;
      tdbDamage(e, t.stats.dmg, t);
      if (W.poison) { e.dot = Math.max(e.dotT > 0 ? e.dot : 0, t.stats.dmg * W.poison.dps); e.dotT = Math.max(e.dotT, W.poison.dur); e.poison = true; e.dotEl = "natura"; }
      t.svg?.classList.remove("bite"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add("bite");
      t.shots++;
      if (D.special && t.shots % D.special.every === 0) tdbSpecial(t, e);
    }
  }
}
// Roseta CTD: on cau la sonda (davant de la primera), una termoclina: cortina d'aigua freda que travessa el camí
function tdbThermo(t, e) {
  const T = TD_DEFENDERS[t.id].thermo, P = tdbP(e), d = Math.min(P.total, e.dist + 40), [x, y] = P.at(d), [x2, y2] = P.at(Math.min(P.total, d + 6));
  const [sx, sy] = tdbS(x, y), [sx2, sy2] = tdbS(x2, y2), ang = Math.atan2(sy2 - sy, sx2 - sx) * 180 / Math.PI;
  const mine = tdb.zones.filter(z => z.t === t && z.type === "thermo");
  if (mine.length >= T.max) { mine[0].life = 0; mine[0].el.remove(); }
  tdbZone(t, "thermo", [x, y], { ...T, zdps: t.stats.dmg * T.zdps, html: rs => TD_ZONE_ART.thermo(rs, ang) });
  Object.assign(tdb.zones.at(-1), { P, d });
  tdbBurst("tide", sx, sy, 40, "#7fd4ff");
}
// especial: les cortines avancen pel camí cap a l'entrada (en contra de les distraccions) i les tornen a gelar
function tdbThermoGo(t, s) {
  const ab = Math.min(1.5, t.stats.ability);
  for (const z of tdb.zones.filter(z => z.t === t && z.type === "thermo")) { z.move = { v: -s.speed, left: s.dur * ab }; z.life = Math.max(z.life, s.dur * ab + 0.6); z.hit.clear(); z.el.classList.add("go"); }
  const [tx, ty] = tdbS(...tdbTPos(t)); tdbNumber(tx, ty - 90, "🌡️ termoclina!", "#7fd4ff", true);
}
// posició (en coordenades del combat) del centre d'un element del dibuix (la boca del Tauró, etc.)
function tdbElPos(n) {
  const fx = $("tdb-fx"), r = n.getBoundingClientRect(), m = fx.getScreenCTM();
  if (!m || !r.width && !r.height) return null;
  const q = new DOMPoint(r.x + r.width / 2, r.y + r.height / 2).matrixTransform(m.inverse()); return [q.x, q.y];
}
// Gir complet d'un dibuix de perfil que mira a l'esquerra cap a un angle (graus, 0 = dreta): apunta el cap cap allà i, si
// mira cap a l'esquerra, no queda de panxa amunt (la Gamba pistola i el Tauró balena)
const tdbTurnTo = a => `rotate(${a.toFixed(1)}deg) scale(-1, ${Math.abs(a) > 90 ? -1 : 1})`;
// de coordenades de la vista a les del combat (al revés que tdbS)
const tdbUnS = (sx, sy) => tdb.portrait ? [sy, 900 - sx] : [sx, sy];
// Tauró balena: es gira cap a la presa, obri la boca ampla i xucla. Davant de la boca es fa un
// remolí d'aigua que estira cap endins; les que xucla reben mal i s'acosten; les menudes fluixes se les empassa: la
// distracció de veritat ix del camí i vola girant i encongint-se fins a la boca (e.suck). Especial «glup»: més i més fàcil
function tdbFilter(t, dt) {
  const D = TD_DEFENDERS[t.id], F = D.filter;
  if ((t.cd -= dt) > 0) return;
  const [tx, ty] = tdbTPos(t), dist = e => Math.hypot(...tdbPos(e).map((v, i) => v - [tx, ty][i]));
  const near = tdb.enemies.filter(e => !e.suck && tdbCanHit(e, t) && dist(e) <= t.stats.range).sort((a, b) => dist(a) - dist(b));
  if (!near.length) { t.cd = 0; return; }
  t.cd = 1 / t.stats.rate; t.shots = (t.shots || 0) + 1;
  const S = D.special, big = S && t.shots % S.every === 0, n = big ? S.n : F.n, sw = (big ? S.swallow : F.swallow) * Math.min(1.5, t.stats.ability);
  const prey = near.slice(0, n), [hx, hy] = tdbS(tx, ty), cx = prey.reduce((a, e) => a + tdbS(...tdbPos(e))[0], 0) / prey.length, cy = prey.reduce((a, e) => a + tdbS(...tdbPos(e))[1], 0) / prey.length;
  // es gira: el dibuix (de perfil) mira a l'esquerra; ara, cap al costat de les preses, i s'inclina cap a elles
  const ang = Math.atan2(cy - (hy - 40), cx - hx) * 180 / Math.PI;
  const sh = t.svg?.querySelector(".shark"); if (sh) sh.style.transform = tdbTurnTo(ang);
  t.svg?.classList.remove("gulp", "glup", "chew"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add(big ? "glup" : "gulp");
  (tdb.later ||= []).push({ at: tdb.time + 0.35, fn: () => {
    const mouth = t.svg?.querySelector(".mouth"), [mx, my] = (mouth && tdbElPos(mouth)) || [hx - 40, hy - 40];
    // el remolí davant de la boca, mirant cap a les preses
    const vx = el("g", { class: `tdb-vortex${big ? " big" : ""}`, transform: `translate(${mx.toFixed(1)} ${my.toFixed(1)}) rotate(${ang.toFixed(1)})` }, $("tdb-fx"));
    const L = Math.min(260, Math.hypot(cx - mx, cy - my) + 40), W = big ? 120 : 80;
    vx.innerHTML = `<path d="M0 -8 L${L} ${-W} Q${L + 30} 0 ${L} ${W} L0 8 Z" class="vx-cone"/>` +
      Array.from({ length: big ? 7 : 5 }, (_, i) => { const x = L * (0.2 + i * 0.14), w = Math.max(10, W * (x / L) * 0.85); return `<ellipse cx="${x.toFixed(0)}" rx="${(w * 0.3).toFixed(0)}" ry="${w.toFixed(0)}" class="vx-ring" style="animation-delay:${(-i * 0.12).toFixed(2)}s"/>`; }).join("") +
      Array.from({ length: big ? 16 : 10 }, (_, i) => `<circle cx="${(L * (0.3 + (i * 37 % 70) / 100)).toFixed(0)}" cy="${(((i * 53) % 100) / 50 - 1) * W * 0.8}" r="${2 + i % 3}" class="vx-plk" style="animation-delay:${(i * 0.05).toFixed(2)}s"/>`).join("");
    setTimeout(() => vx.remove(), 1100);
    let ate = 0;
    for (const e of prey) {
      if (e.hp <= 0 || e.suck) continue;
      const small = !e.def.boss && !e.def.giant;
      if (small && (e.hp - t.stats.dmg * (1 + e.vuln)) / e.maxHp < sw) { // se l'empassa: la distracció vola fins a la boca
        const from = tdbPos(e), to = tdbUnS(mx, my), c = [(from[0] + to[0]) / 2 + (to[1] - from[1]) * 0.35, (from[1] + to[1]) / 2 - (to[0] - from[0]) * 0.35];
        e.suck = { t, from, to, c, left: 0.8, total: 0.8 }; e.el?.classList.add("sucking"); ate++;
      } else {
        e.dist = Math.max(0, e.dist - F.pull); tdbDamage(e, t.stats.dmg * (big ? 1.5 : 1), t, big);
        e.el?.classList.remove("sucked"); void e.el?.getBoundingClientRect(); e.el?.classList.add("sucked");
      }
    }
    if (ate) setTimeout(() => { t.svg?.classList.remove("chew"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add("chew"); tdbNumber(mx, my - 30, ate > 1 ? `🦈 glup ×${ate}!` : "🦈 glup!", "#7fd4ff", true); }, 800);
    if (big) tdbNumber(hx, hy - 120, "🦈 GLOP!", "#7fd4ff", true);
  } });
}
// Biorock: descarrega a totes les de l'abast alhora (un llamp des de l'estructura a cada una); com més descàrregues, més
// calç i més mal (--calc). Especial «calcifica»: les deixa cobertes de calç, parades
function tdbBiorock(t, dt) {
  const D = TD_DEFENDERS[t.id], B = D.biorock;
  if ((t.cd -= dt) > 0) return;
  const [tx, ty] = tdbTPos(t), all = tdb.enemies.filter(e => tdbCanHit(e, t) && Math.hypot(...tdbPos(e).map((v, i) => v - [tx, ty][i])) <= t.stats.range);
  if (!all.length) { t.cd = 0; return; }
  t.cd = 1 / t.stats.rate; t.shots = (t.shots || 0) + 1;
  const calc = Math.min(B.max, Math.floor(t.shots / B.per) * B.step); t.svg?.style.setProperty("--calc", (calc / B.max).toFixed(2));
  const S = D.special, cal = S && t.shots % S.every === 0, [hx, hy] = tdbS(tx, ty - 50);
  t.svg?.classList.remove("zap"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add("zap");
  for (const e of all) {
    const [ex, ey] = tdbS(...tdbPos(e)); tdbBolt([hx, hy], [ex, ey - e.size * 0.45], cal ? "#f4f6f8" : "#7fd4ff");
    tdbDamage(e, t.stats.dmg * (1 + calc) * (cal ? S.mult : 1), t, cal);
    if (cal) { e.stunT = Math.max(e.stunT, S.stun * Math.min(1.5, t.stats.ability)); e.el?.classList.remove("calcified"); void e.el?.getBoundingClientRect(); e.el?.classList.add("calcified"); setTimeout(() => e.el?.classList.remove("calcified"), S.stun * 1000); }
  }
  if (cal) tdbNumber(hx, hy - 60, "🪸 calcifica!", "#f4f6f8", true);
}
// Santuari de cetacis: la mare canta i el cant fa una ona que frena i pega a totes les de l'abast. Especial «balenes»
function tdbSong(t, dt) {
  const D = TD_DEFENDERS[t.id], S = D.song;
  if ((t.cd -= dt) > 0) return;
  const [tx, ty] = tdbTPos(t), all = tdb.enemies.filter(e => tdbSeeable(e) && Math.hypot(...tdbPos(e).map((v, i) => v - [tx, ty][i])) <= t.stats.range);
  if (!all.length) { t.cd = 0; return; }
  t.cd = 1 / t.stats.rate; t.shots = (t.shots || 0) + 1;
  const [hx, hy] = tdbS(tx, ty - 40), rs = Math.abs(tdbS(tx + t.stats.range, ty)[0] - tdbS(tx, ty)[0]) || t.stats.range;
  t.svg?.classList.remove("sing"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add("sing");
  const g = el("g", { class: "tdb-song", transform: `translate(${hx.toFixed(1)} ${hy.toFixed(1)})` }, $("tdb-fx"));
  g.innerHTML = [0, 1, 2].map(i => `<circle r="${rs}" style="animation-delay:${i * 0.18}s"/>`).join("") + [0, 1, 2, 3].map(i => `<text class="note" x="${-30 + i * 20}" y="-20" style="animation-delay:${i * 0.15}s">${i % 2 ? "♪" : "♫"}</text>`).join("");
  setTimeout(() => g.remove(), 1500);
  for (const e of all) { tdbSlow(e, S.slow, S.dur * Math.min(1.5, t.stats.ability)); tdbDamage(e, t.stats.dmg, t, false); }
  if (D.special && t.shots % D.special.every === 0) tdbWhales(t, D.special);
}
// la migració: una balena geperuda passa per tot el camí, del cristall a l'entrada, i fa recular i pega a les que troba
function tdbWhales(t, s) {
  const ab = Math.min(1.5, t.stats.ability);
  for (const P of tdb.paths) {
    const g = el("g", { class: "tdb-whale" }, $("tdb-fx")), hit = new Set(); g.innerHTML = `<g class="wh-in">${TD_ART.santuari.whale}</g>`;
    let d = P.total;
    const step = () => {
      if (!g.isConnected) return;
      d -= s.speed * 0.033;
      if (d <= 0 || !tdb.enemies) { g.classList.add("out"); setTimeout(() => g.remove(), 500); return; }
      const [x, y] = P.at(d), [x2, y2] = P.at(Math.max(0, d - 8)), [sx, sy] = tdbS(x, y), [sx2, sy2] = tdbS(x2, y2), a = Math.atan2(sy2 - sy, sx2 - sx) * 180 / Math.PI;
      g.setAttribute("transform", `translate(${sx.toFixed(1)} ${(sy - 20).toFixed(1)}) rotate(${a.toFixed(1)}) scale(-1, ${Math.abs(a) > 90 ? -1 : 1})`);
      for (const e of tdb.enemies) if (e.hp > 0 && !hit.has(e) && tdbSeeable(e) && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) <= s.width) {
        hit.add(e); e.dist = Math.max(0, e.dist - s.push * ab); tdbDamage(e, t.stats.dmg * s.mult, t, true); const [ex, ey] = tdbS(...tdbPos(e)); tdbBurst("tide", ex, ey - 20, 40, "#7fd4ff"); }
      (tdb.later ||= []).push({ at: tdb.time + 0.033, fn: step });
    };
    step();
  }
  const [hx, hy] = tdbS(...tdbTPos(t)); tdbNumber(hx, hy - 120, "🐋 migració!", "#7fd4ff", true);
}
// Escórpora: ix del forat i va al punt del camí més pròxim, s'hi gita (camuflada) i punxa el que li passa per damunt
function tdbLurk(t, dt) {
  const D = TD_DEFENDERS[t.id], T = D.trap, home = tdb.world.slots[t.slot];
  if (!t.w) { let best = null; for (const P of tdb.paths) for (let d = 0; d <= P.total; d += 10) { const q = P.at(d), r = Math.hypot(q[0] - home[0], q[1] - home[1]); if (!best || r < best.r) best = { r, q }; }
    t.w = { x: home[0], y: home[1] + 20, face: 1, to: best && best.r <= t.stats.range + 40 ? best.q : [home[0], home[1] + 20] }; }
  const w = t.w, [gx, gy] = w.to, dx = gx - w.x, dy = gy - w.y, L = Math.hypot(dx, dy);
  if (L > 1) { const k = Math.min(1, T.speed * dt / L); w.x += dx * k; w.y += dy * k; t.svg?.classList.add("go"); return; }
  t.svg?.classList.remove("go");
  const ab = Math.min(1.5, t.stats.ability);
  for (const e of tdb.enemies) {
    if (e.hp <= 0 || e.convertT || Math.hypot(...tdbPos(e).map((v, i) => v - [w.x, w.y][i])) > T.radius) continue;
    e.trapT ||= {};
    if ((e.trapT[t.uid] || 0) > tdb.time) continue;
    e.trapT[t.uid] = tdb.time + 1 / t.stats.rate;
    let dmg = t.stats.dmg; e.trapped ||= new Set();
    if (!e.trapped.has(t.uid)) { e.trapped.add(t.uid); dmg *= T.first; }
    if (e.dark) dmg *= T.dark;
    tdbDamage(e, dmg, t, dmg > t.stats.dmg * 1.5);
    e.dot = Math.max(e.dotT > 0 ? e.dot : 0, t.stats.dmg * T.poison.dps * ab); e.dotT = Math.max(e.dotT, T.poison.dur); e.poison = true; e.dotEl = "ombra";
    t.svg?.classList.remove("sting"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add("sting");
    const [ex, ey] = tdbS(...tdbPos(e)); tdbBurst("spike", ex, ey - 6, 26, "#ff9a7a");
  }
}
// Gamba pistola: l'ona de cavitació, una filera de bombolles que esclaten una darrere l'altra cap a on mira
function tdbCavitation(t, s, target) {
  const [tx, ty] = tdbTPos(t), [ex, ey] = target ? tdbPos(target) : [tx - 100, ty], a = Math.atan2(ey - ty, ex - tx), len = t.stats.range * s.len, ab = Math.min(1.5, t.stats.ability);
  t.svg?.classList.remove("cav"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add("cav");
  const hit = new Set(), n = 9;
  for (let i = 1; i <= n; i++) (tdb.later ||= []).push({ at: tdb.time + i * 0.06, fn: () => {
    const x = tx + Math.cos(a) * len * i / n, y = ty + Math.sin(a) * len * i / n, [sx, sy] = tdbS(x, y);
    tdbBurst("cavit", sx, sy, s.width, "#bff4ff"); tdbFlashAt(x, y, 80, 0.3);
    for (const e of tdb.enemies) if (e.hp > 0 && !hit.has(e) && tdbCanHit(e, t) && Math.hypot(...tdbPos(e).map((v, k) => v - [x, y][k])) <= s.width) {
      hit.add(e); tdbDamage(e, t.stats.dmg * s.mult, t, true); e.stunT = Math.max(e.stunT, s.stun * ab); }
  } });
  const [hx, hy] = tdbS(tx, ty); tdbNumber(hx, hy - 110, "💥 cavitació!", "#bff4ff", true);
}
// El ROV agafa la més forta que veu, l'arrossega enrere pel camí i la deixa parada
function tdbGrab(t, s) {
  const [rx, ry] = t.w ? [t.w.x, t.w.y] : tdbTPos(t), ab = Math.min(1.5, t.stats.ability);
  const e = tdb.enemies.filter(o => tdbVisible(o) && Math.hypot(...tdbPos(o).map((v, i) => v - [rx, ry][i])) <= s.radius).sort((a, b) => b.hp - a.hp)[0];
  if (!e) return;
  const [ax, ay] = tdbS(rx, ry), [ex, ey] = tdbS(...tdbPos(e));
  const g = el("g", { class: "tdb-tether" }, $("tdb-fx"));
  g.innerHTML = `<line x1="${ax}" y1="${ay - 20}" x2="${ex}" y2="${ey - e.size * 0.45}" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/><circle cx="${ex}" cy="${ey - e.size * 0.45}" r="10" fill="none" stroke="#ffd23f" stroke-width="3"/>`;
  setTimeout(() => g.remove(), 700);
  e.dist = Math.max(0, e.dist - s.push * ab); e.stunT = Math.max(e.stunT, s.stun * ab);
  tdbDamage(e, t.stats.dmg * s.mult, t, true);
  t.svg?.classList.remove("grab"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add("grab");
  tdbNumber(ex, ey - e.size - 24, "🦾 pinça!", "#ffd23f", true);
}
function tdbSpecial(t, target) {
  const s = TD_DEFENDERS[t.id].special, ab = t.stats.ability;
  const [tx, ty] = tdb.world.slots[t.slot];
  if (s.type === "grab") { tdbGrab(t, s); return; }
  if (s.type === "termo") { tdbThermoGo(t, s); return; }
  if (s.type === "cavitacio") { tdbCavitation(t, s, target); return; }
  if (s.type === "migra") { // el Corredor: un banc de peixos que ixen alhora cap a distraccions diferents
    // el banc: uns quants peixos ixen del corredor, fan rotllana i després es reparteixen cap a les distraccions
    const ally = tdbCorridorOf(t), [tx, ty] = tdbTPos(t), [ox, oy] = ally ? tdbTPos(ally) : [tx, ty], c = [(tx + ox) / 2, (ty + oy) / 2 - 50], [sx, sy] = tdbS(...c);
    const g = el("g", { class: "tdb-migra", transform: `translate(${sx.toFixed(1)} ${sy.toFixed(1)})` }, $("tdb-fx"));
    g.innerHTML = `<g class="sc-spin">${Array.from({ length: 22 }, (_, i) => { const a = i / 22 * 360 + (i % 2) * 8, r = 40 + (i % 4) * 18; return `<g transform="rotate(${a.toFixed(0)}) translate(${r} 0) rotate(90) scale(1.7)"><path d="M10 0 q-10 -6 -20 0 q10 6 20 0 Z M-10 0 l-6 -5 v10 Z" fill="${i % 3 ? "#cfe8e0" : "#9ad8ff"}" stroke="#5a8a80" stroke-width="0.8"/><circle cx="5" cy="-1" r="1" fill="#0a1220"/></g>`; }).join("")}</g>`;
    setTimeout(() => g.remove(), 1500);
    const pool = tdb.enemies.filter(e => tdbVisible(e)).sort((a, b) => b.dist - a.dist), targets = Array.from({ length: s.n }, (_, i) => pool[i % Math.max(1, pool.length)]).filter(Boolean);
    targets.forEach((e, i) => (tdb.later ||= []).push({ at: tdb.time + 0.7 + i * 0.05, fn: () => { if (e.hp > 0) tdbProjectile(t, e, t.stats.dmg * s.mult, { from: [c[0] + Math.cos(i) * 30, c[1] + Math.sin(i) * 30], part: "c", cls: "echo" }); } }));
    tdbNumber(sx, sy - 60, "🐟 migració!", "#7fe8a8", true); return; }
  if (TD_SHOT_SPECIALS.includes(s.type)) {
    if (t.svg) { t.boostShot = s.type; return; } // la criatura: el tir d'ara porta l'habilitat
    // el Projecte (sense dibuix propi): la fa ell mateix des del seu lloc, amb l'empenta de l'eco
    const from = [tx, ty - 60], dmg = t.stats.dmg * (t.echo || 1);
    if (s.type === "scale") tdbProjectile(t, target, dmg, { from, sp: "scale" });
    else if (s.type === "overload") { tdbBolt(tdbS(...from), tdbS(...tdbPos(target)).map((v, i) => v - (i ? target.size * 0.45 : 0)), TD_OVER_COLOR); tdbDamage(target, dmg, t, true); tdbChain(t, target, dmg, true); }
    else if (s.type === "roar") tdbBellow(t, true);
    else tdbZone(t, s.type, tdbPos(target)); // el plançó o la mel, directament al camí
    return;
  }
  if (s.type === "tala") { tdbTala(t, s); return; }
  if (s.type === "aurea") { // l'Espiral àuria: l'espiral daurada roda pel camí des de davant de la més avançada de l'abast
    const tg = tdbTargets(t, 99).sort((a, b) => b.dist - a.dist)[0] || target, P = tdbP(tg), [x, y] = P.at(Math.min(P.total, tg.dist + 60));
    tdbTunRoll(t, { roll: { len: s.len, speed: s.speed, push: 0, stun: s.stun, mult: s.mult, r: 70, integral: TD_DEFENDERS[t.id].integral } }, x, y, false,
      { html: TD_ROLL_ART.aurea, cls: "tdb-aurea", label: "φ espiral àuria!", color: "#ffc23f" });
    return; }
  if (s.type === "dijkstra") { tdbDijkstra(t, s); return; }
  if (s.type === "obsflash") { // l'Observatori: tots els llums de la cinta fan un flaix; el que hi ha a la cinta queda parat
    const O = t.obs; if (!O) return;
    for (const [x, y] of O.lamps) { (tdb.flashes ||= []).push({ x, y, r: 160, t: 1 }); const [sx, sy] = tdbS(x, y); tdbBurst("lum", sx, sy, 90, "#fff2b0"); }
    O.el.classList.remove("flash"); void O.el.getBoundingClientRect(); O.el.classList.add("flash");
    for (const e of tdb.enemies) if (e.hp > 0 && tdbP(e) === O.P && e.dist >= O.d0 && e.dist <= O.d1) { if (!e.def.boss) e.stunT = Math.max(e.stunT || 0, s.stun); tdbDamage(e, t.stats.dmg * s.mult, t, true); }
    tdbNumber(...tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 90 : 0)), "📸 flaix!", "#fff2b0", true); return; }
  if (s.type === "temporal") { tdbTemporal(t, s); return; }
  if (s.type === "fresa") { tdbFresa(t, s); return; }
  if (s.type === "halt") { // HALT: totes les del mapa es queden parades
    const ph = TD_DEFENDERS[t.id].phase;
    if (ph >= 3) { // (a l'Abisme: lila i un poc de mal; la 4, HALT de tinta: núvol de tinta per tot el mapa, més parades i més febles)
      if (s.abyss) tdbInk(tx, ty); else tdbBurst("abyssLite", ...tdbS(tx, ty - 60), 260, "#a98bff");
      tdbNumber(...tdbS(tx, ty - 120), s.abyss ? "HALT 🦑" : "HALT", s.abyss ? "#5ff0ff" : "#a98bff", true);
      for (const e of tdb.enemies.filter(tdbVisible)) {
        e.stunT = Math.max(e.stunT, s.stun * Math.min(1.5, ab)); e.el?.classList.add("collapsed"); setTimeout(() => e.el?.classList.remove("collapsed"), 900);
        tdbDamage(e, t.stats.dmg * (s.abyss ? 1.2 : 0.6), t);
        if (s.vuln) { e.vuln = Math.max(e.vuln, s.vuln); e.vulnT = Math.max(e.vulnT || 0, s.stun * Math.min(1.5, ab)); }
      }
      return;
    }
    tdbNumber(...tdbS(tx, ty - 120), "HALT", "#ff3b4e", true);
    for (const e of tdb.enemies.filter(tdbVisible)) { e.stunT = Math.max(e.stunT, s.stun * Math.min(1.5, ab)); e.el?.classList.add("collapsed"); setTimeout(() => e.el?.classList.remove("collapsed"), 700); }
    return;
  }
  if (s.type === "growl") { // l'ós grunyix: les del voltant reculen pel camí i es queden parades un moment
    const [x, y] = t.w ? [t.w.x, t.w.y] : tdbPos(target), ph = TD_DEFENDERS[t.id].phase;
    if (s.roll) { tdbTunRoll(t, s, x, y); return; } // (l'Ós d'aigua: criptobiosi)
    if (ph === 3) { // (potenciada: lila, només l'abast, i un poc de mal)
      const [sx, sy] = tdbS(x, y - 30); tdbBurst("abyssLite", sx, sy, tdbS(x + s.radius, y)[0] - tdbS(x, y)[0], "#a98bff");
      for (const e of tdb.enemies) if (tdbVisible(e) && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) <= s.radius) { e.dist = Math.max(0, e.dist - s.push); e.stunT = Math.max(e.stunT, s.stun); tdbDamage(e, t.stats.dmg * 0.6, t); }
      tdbNumber(...tdbS(x, y - 90), "🐻 grrr!", "#a98bff", true);
      return;
    }
    tdbFx("ring", ...tdbS(x, y - 30), "#e8a64a", s.radius);
    for (const e of tdb.enemies) if (tdbVisible(e) && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) <= s.radius) { e.dist = Math.max(0, e.dist - s.push); e.stunT = Math.max(e.stunT, s.stun); }
    tdbNumber(...tdbS(x, y - 90), "🐻 grrr!", "#e8a64a", true);
    return;
  }
  if (s.type === "converge") { // la mitjana convergix: uns segons pega al màxim (l'eco del Projecte, un colp al màxim)
    const D = TD_DEFENDERS.grans.ramp;
    if (!t.svg) { tdbDamage(target, t.stats.dmg * (1 + D.step * D.max), t, true); return; }
    t.convT = s.dur * Math.min(1.5, ab); t.svg.style.setProperty("--ramp", D.max);
    tdbNumber(...tdbS(tx, ty - 120), "n → ∞", TD_GLOW.dad, true);
    return;
  }
  if (s.type === "forall") { // ∀ triple: a totes les del mapa
    tdbNumber(...tdbS(tx, ty - 120), "∀x ∀y ∀z", TD_GLOW.dad, true);
    for (const e of tdb.enemies.filter(tdbVisible)) {
      tdbBolt(tdbS(tx, ty - 80), tdbS(...tdbPos(e)).map((v, i) => v - (i ? e.size * 0.45 : 0)), "#fff3c0");
      tdbDamage(e, t.stats.dmg * TD_DEFENDERS.quantif.quant.all * s.mult * (t.echo || 1), t, true);
    }
    return;
  }
  if (s.type === "simulate") { tdbNumber(...tdbS(tx, ty - 120), "🎲 simulació", TD_GLOW.myth, true); tdbRoll(t, Infinity); return; }
  if (s.type === "spores") { // esporada: totes les del seu abast (la Xarxa del Bosc: de l'abast de cada criatura), colpejades i frenades
    const [x, y] = tdb.world.slots[t.slot], hit = new Set();
    const spots = s.all ? Object.values(tdb.towers).map(o => [tdb.world.slots[o.slot], o.stats.range]) : [[[x, y], t.stats.range]];
    const ph = TD_DEFENDERS[t.id].phase; // (a l'Abisme: la 3, cercles lila; la 4, bioluminescència)
    if (s.abyss) tdbLumFlash();
    for (const [[sx, sy], r] of spots) {
      if (s.abyss) tdbBurst("lumring", ...tdbS(sx, sy - 30), tdbS(sx + Math.min(r, 260), sy)[0] - tdbS(sx, sy)[0], "#5ff0ff");
      else tdbFx("ring", ...tdbS(sx, sy - 30), ph != null ? "#a98bff" : TD_GLOW.cns, Math.min(r, 260));
      for (const e of tdb.enemies) if (!hit.has(e) && tdbVisible(e) && Math.hypot(...tdbPos(e).map((v, i) => v - [sx, sy][i])) <= r) {
        hit.add(e); tdbDamage(e, t.stats.dmg * s.mult, t, true); tdbSlow(e, s.slow, s.dur * Math.min(1.5, ab));
        if (s.abyss) { const [ex, ey] = tdbS(...tdbPos(e)); tdbBurst("lum", ex, ey - e.size * 0.45, 34, "#5ff0ff"); e.el?.classList.add("collapsed"); setTimeout(() => e.el?.classList.remove("collapsed"), 900); }
      }
    }
    tdbNumber(...tdbS(x, y - 120), s.abyss ? "✨ bioluminescència" : s.all ? "🍄 esporada del bosc" : "🍄 esporada", s.abyss ? "#5ff0ff" : ph != null ? "#a98bff" : TD_GLOW.cns, true);
    return;
  }
  if (s.type === "invert") { // A⁻¹: les del seu abast caminen cap enrere uns segons
    const [x, y] = tdb.world.slots[t.slot], ph = TD_DEFENDERS[t.id].phase;
    if (ph >= 3) { // (a l'Abisme: lila i un poc de mal; la 4, marea inversa: onades i més mal)
      const [sx, sy] = tdbS(x, y - 30), rs = tdbS(x + t.stats.range, y)[0] - tdbS(x, y)[0];
      tdbBurst(s.abyss ? "tide" : "abyssLite", sx, sy, rs, s.abyss ? "#5ff0ff" : "#a98bff");
      for (const e of tdb.enemies) if (tdbVisible(e) && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) <= t.stats.range) {
        e.revT = s.dur * Math.min(1.5, ab); e.el?.classList.remove("warped"); void e.el?.getBoundingClientRect(); e.el?.classList.add("warped");
        tdbDamage(e, t.stats.dmg * (s.abyss ? 1.4 : 0.6), t);
      }
      tdbNumber(...tdbS(x, y - 120), s.abyss ? "🌊 A⁻¹" : "A⁻¹", s.abyss ? "#5ff0ff" : "#a98bff", true);
      return;
    }
    for (const e of tdb.enemies) if (tdbVisible(e) && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) <= t.stats.range) { e.revT = s.dur * Math.min(1.5, ab); e.el?.classList.remove("warped"); void e.el?.getBoundingClientRect(); e.el?.classList.add("warped"); }
    tdbNumber(...tdbS(x, y - 120), "A⁻¹", TD_GLOW.alg, true);
    return;
  }
  if (s.type === "fauna") { // els animals creuen el pont: les de davall (o, l'eco, les del voltant de l'objectiu) es queden parades
    const b = t.bridge, [x, y] = b ? [b.x, b.y] : tdbPos(target), r = b ? b.half * 1.6 : 120;
    for (const e of tdb.enemies) if (tdbVisible(e) && (b ? tdbLineDist(b, ...tdbPos(e)) <= r : Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) <= r)) e.stunT = Math.max(e.stunT, s.stun * Math.min(1.5, ab));
    const deer = b?.el?.querySelector(".tdb-bridge-deer");
    if (deer) { deer.classList.remove("run"); void deer.getBoundingClientRect(); deer.classList.add("run"); }
    tdbNumber(...tdbS(x, y - 90), "🦌 pas de fauna", TD_GLOW.cns, true);
    return;
  }
  if (s.type === "bloom") { // floració: les flors fan el doble un moment i en naixen més al camí, dins de l'abast
    for (const z of tdb.zones) if (z.type === "flower" && z.t.id === t.id) { z.boostT = s.dur; z.el.classList.add("bloom"); }
    const [x, y] = tdb.world.slots[t.slot], spots = [];
    for (const P of tdb.paths) for (let k = 0; k < 40; k++) { const q = P.at(Math.random() * P.total); if (Math.hypot(q[0] - x, q[1] - y) <= t.stats.range) spots.push(q); }
    spots.sort(() => Math.random() - 0.5).slice(0, s.extra).forEach(q => tdbFlower(t, q));
    tdbNumber(...tdbS(x, y - 120), "🌸 floració", "#ff9ad8", true);
    return;
  }
  if (s.type === "freeze") {
    const [x, y] = tdbPos(target);
    tdbFx("freeze", ...tdbS(x, y), "#9fe0ff", s.radius * ab);
    for (const e of tdb.enemies) if (e.hp > 0 && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) <= s.radius * ab) {
      e.stunT = Math.max(e.stunT, s.dur * ab);
      if (TD_DEFENDERS[t.id].subj === "mnt") tdbTrap(e, "resin"); // la resina dels anells els deixa enganxats
    }
  } else if (s.type === "root") { // la gla cau i en brollen arrels que atrapen
    const [x, y] = tdbPos(target), r = s.radius * Math.min(1.5, ab), ph = TD_DEFENDERS[t.id].phase;
    if (ph >= 3) { tdbKelpTrap(t, s, ab, x, y, r, ph === 3); return; } // (a l'Abisme: lila; la 4, el bosc de kelp)
    const g = tdbFx("roots", ...tdbS(x, y), TD_GLOW.mnt, r);
    if (g) g.innerHTML = `<ellipse rx="${r}" ry="${r * 0.4}" fill="${TD_GLOW.mnt}" opacity="0.14"/>${Array.from({ length: 7 }, (_, i) => { const a = i / 7 * Math.PI * 2, ex = Math.cos(a) * r * 0.9, ey = Math.sin(a) * r * 0.36;
      return `<path d="M0 0 Q${(ex * 0.5 + ey * 0.4).toFixed(0)} ${(ey * 0.5 - 26).toFixed(0)} ${ex.toFixed(0)} ${ey.toFixed(0)}" stroke="#c98a4a" stroke-width="6" fill="none" stroke-linecap="round"/>`; }).join("")}`;
    for (const e of tdb.enemies) if (e.hp > 0 && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) <= r) { e.stunT = Math.max(e.stunT, s.dur * ab); tdbTrap(e, "root"); }
  } else if (s.type === "echo") { // fa l'especial d'una altra criatura del mapa, més fort
    const others = Object.values(tdb.towers).filter(o => o !== t && (TD_DEFENDERS[o.id].special?.type && TD_DEFENDERS[o.id].special.type !== "echo" || ["line", "mark", "stacks"].includes(TD_DEFENDERS[o.id].role)));
    const o = others[Math.floor(Math.random() * others.length)];
    const boost = s.boost * ab;
    tdbNumber(...tdbS(tx, ty - 120), o ? `🧩 ${TD_DEFENDERS[o.id].name}` : "🧩 projecte", TD_GLOW.myth, true);
    if (!o) { tdbDamage(target, t.stats.dmg * 3 * boost, t, true); return; }
    const od = TD_DEFENDERS[o.id], fake = { ...o, slot: t.slot, svg: null, lineFrom: null, lines: null, // (sense el braç de terra cremada del Contrafoc: la línia temporal no ix de cap plataforma)
      echo: s.boost, stats: { ...t.stats, dmg: o.stats.dmg, ability: o.stats.ability * s.boost } };
    tdbBolt(tdbS(...tdb.world.slots[o.slot]).map((v, i) => v - (i ? 60 : 0)), tdbS(tx, ty - 60), TD_GLOW.myth);
    if (od.special && od.special.type !== "echo") tdbSpecial(fake, target);
    else if (od.role === "line") { // una línia de foc de 4 s que travessa el camí davant de l'objectiu
      const d0 = target.dist + 40, [lx, ly] = tdbP(target).at(d0), [lx2, ly2] = tdbP(target).at(d0 + 2);
      tdbLineAt(fake, lx, ly, Math.atan2(ly2 - ly, lx2 - lx) + Math.PI / 2, TD_DEFENDERS.contrafoc.line.len, o.stats.dmg * TD_DEFENDERS.contrafoc.line.dps * s.boost, 4 * s.boost);
    }
    else if (od.role === "mark") tdbMark(target, od.mark * s.boost);
    else if (od.role === "stacks") tdbBlast({ ...fake, stats: { ...fake.stats, dmg: o.stats.dmg * s.boost / od.blast * 4 } });
  } else if (s.type === "scan") { // el dron escaneja: les del con queden marcades (més dany i visibles)
    const [x, y] = tdbTPos(t), r = s.radius * Math.min(1.5, ab), ph = TD_DEFENDERS[t.id].phase;
    if (ph >= 3) { tdbAbyssScan(t, s, ab, x, y, r, ph === 3); return; } // (a l'Abisme: lila; la 4, l'escàner de fosa)
    const g = tdbFx("scan", ...tdbS(x, y), "#4fd1c5", r);
    if (g) g.innerHTML = `<path d="M0 -40 L${-r * 0.7} ${r * 0.55} L${r * 0.7} ${r * 0.55} Z" fill="#4fd1c5" opacity="0.16"/>${[0.2, 0.4, 0.6, 0.8].map(k => `<path d="M${-r * 0.7 * k} ${-40 + (r * 0.55 + 40) * k} H${r * 0.7 * k}" stroke="#bff7f0" stroke-width="2" opacity="0.6"/>`).join("")}`;
    for (const e of tdb.enemies) if (e.hp > 0 && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) <= r) {
      e.vuln = Math.max(e.vuln, s.vuln); e.vulnT = Math.max(e.vulnT, s.dur * ab); e.revealT = s.dur * ab;
      e.el?.classList.add("scanned"); setTimeout(() => e.el?.classList.remove("scanned"), s.dur * ab * 1000 / Math.max(1, tdb.speed));
    }
    tdbNumber(...tdbS(x, y - 80), "📡 escaneig", "#4fd1c5", true);
  } else if (s.type === "collapse") { // el qubit col·lapsa: un quadrat de llum ix del xip, un llamp a cada distracció i es queden parades
    const [x, y] = tdbTPos(t), [sx, sy] = tdbS(x, y);
    if (s.abyss) { tdbAbyssCollapse(t, s, ab, x, y, sx, sy); return; }
    if (TD_DEFENDERS[t.id].phase === 3) { tdbAbyssCollapse(t, s, ab, x, y, sx, sy, true); return; } // (potenciada: ja del color de l'abissal, només l'abast)
    const g = el("g", { class: "tdb-collapse", transform: `translate(${sx} ${sy - 50})` }, $("tdb-fx"));
    g.innerHTML = [0, 1, 2].map(i => `<rect class="tdb-collapse-sq" x="-40" y="-40" width="80" height="80" rx="6" fill="none" stroke="${i % 2 ? "#5ad8ff" : TD_DEFENDERS[t.id].phase != null ? "#9a8cff" : "#ff3b4e"}" stroke-width="5" style="animation-delay:${i * 0.12}s"/>`).join("")
      + `<circle r="26" fill="#fff" class="tdb-collapse-core"/>`;
    setTimeout(() => g.remove(), 900);
    t.svg?.classList.remove("collapse"); void t.svg?.getBoundingClientRect(); t.svg?.classList.add("collapse");
    for (const e of tdb.enemies) if (tdbVisible(e) && Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i])) <= t.stats.range * (s.area || 1)) { // (el col·lapse arriba més lluny que el tir)
      e.stunT = Math.max(e.stunT, s.stun * ab); e.el?.classList.add("collapsed"); setTimeout(() => e.el?.classList.remove("collapsed"), 700);
      tdbBolt([sx, sy - 50], tdbS(...tdbPos(e)).map((v, i) => v - (i ? e.size * 0.45 : 0)), TD_DEFENDERS[t.id].phase != null ? "#9a8cff" : "#ff3b4e");
    }
    tdbNumber(...tdbS(x, y - 120), "⟨ψ| col·lapse", "#ff3b4e", true);
  } else if (s.type === "goto") { // GOTO: la més avançada salta a un lloc a l'atzar del seu camí (pot ser abans o després!)
    const ph = TD_DEFENDERS[t.id].phase, gc = ph >= 4 ? "#5ff0ff" : ph >= 3 ? "#a98bff" : "#3fdc8a"; // (a l'Abisme: lila; la 4, les 3 més avançades)
    for (const e of tdb.enemies.filter(o => tdbVisible(o)).sort((a, b) => b.dist - a.dist).slice(0, s.n || 1)) {
      if (ph >= 3) tdbDamage(e, t.stats.dmg * (ph >= 4 ? 1.2 : 0.6), t);
      // GOTO: es desfà en píxels on és, un fil de codi fa un arc fins al lloc nou i torna a aparéixer allà
      const P = tdbP(e), a = tdbS(...tdbPos(e));
      e.dist = Math.random() * P.total * s.upTo;
      const b = tdbS(...tdbPos(e)), pts = Array.from({ length: 9 }, (_, i) => [a[0] + (b[0] - a[0]) * i / 8, a[1] + (b[1] - a[1]) * i / 8]);
      const g = el("g", { class: "tdb-goto" }, $("tdb-fx"));
      g.innerHTML = `<polyline points="${pts.map(([x, y], i) => `${x.toFixed(0)},${(y - 40 - Math.sin(i / 8 * Math.PI) * 120).toFixed(0)}`).join(" ")}" fill="none" stroke="${gc}" stroke-width="4" stroke-dasharray="10 8" class="tdb-goto-line"/>
        ${[0, 1].map(j => { const [x, y] = j ? pts[8] : pts[0]; return `<g transform="translate(${x} ${y - 30})">${Array.from({ length: 10 }, (_, i) => `<rect class="tdb-goto-px" x="${(i % 4) * 9 - 18}" y="${Math.floor(i / 4) * 9 - 14}" width="7" height="7" fill="${j ? gc : ph != null ? "#a98bff" : "#ff3b4e"}" style="animation-delay:${(i * 0.03 + j * 0.35).toFixed(2)}s"/>`).join("")}</g>`; }).join("")}
        <text x="${pts[4][0]}" y="${pts[4][1] - 180}" text-anchor="middle" class="tdb-goto-txt" style="fill:${gc}">goto rand();</text>`;
      setTimeout(() => g.remove(), 1100);
      e.el?.classList.remove("warped"); void e.el?.getBoundingClientRect(); e.el?.classList.add("warped");
    }
  } else if (s.type === "align") {
    const R = t.stats.range * (s.area || 1); // la paràlisi arriba molt més lluny que el seu tir
    tdbFx("ring", ...tdbS(tx, ty), TD_GLOW.myth, R);
    for (const e of tdb.enemies) if (tdbVisible(e) && Math.hypot(...tdbPos(e).map((v, i) => v - [tx, ty][i])) <= R) {
      e.stunT = Math.max(e.stunT, s.dur * ab); e.vuln = Math.max(e.vuln, s.vuln); e.vulnT = s.vulnDur * ab;
    }
    tdbNumber(...tdbS(tx, ty - 120), "λ · diagonalitzat", TD_GLOW.myth, true);
  } else if (s.type === "vm") {
    // la màquina virtual: les més fluixes de l'abast (no els caps) entren dins d'una finestra i lluiten per tu
    const [tx, ty] = tdbTPos(t);
    for (const e of tdbTargets(t, 20).filter(e => !e.def.boss && !e.def.giant && !e.convertT).sort((a, b) => a.hp - b.hp).slice(0, s.n)) { // ni caps ni gegants
      e.convertT = Infinity; e.vm = { dps: s.dps * ab * (t.stats.dmg / TD_DEFENDERS.vm.dmg), drain: s.drain };
      const ph = TD_DEFENDERS[t.id].phase, vc = ph >= 4 ? "#5ff0ff" : ph >= 3 ? "#a98bff" : TD_GLOW.prg; // (a l'Abisme: lila; la 4, peixos de fanalet)
      e.el.classList.add("converted", "vm"); if (ph >= 3) e.el.classList.add(ph >= 4 ? "vm-abyss" : "vm-lila");
      const [ex, ey] = tdbS(...tdbPos(e));
      tdbBolt(tdbS(tx, ty - 40), [ex, ey - e.size * 0.45], vc);
      if (ph >= 4) tdbBurst("lum", ex, ey - e.size * 0.45, 34, vc); else tdbFx("ring", ex, ey - e.size * 0.45, vc, 44);
      tdbNumber(ex, ey - e.size, ph >= 4 ? "🐟 virtualitzada" : "virtualitzada", vc, true);
    }
  } else if (s.type === "front") {
    tdbFront(t);
  } else if (s.type === "screech") {
    // el xiscle de l'àguila: totes les que duen la seua anella es queden quietes
    const [tx, ty] = tdbS(...tdbTPos(t)), ph = TD_DEFENDERS[t.id].phase;
    if (s.shade) { tdbShade(t, s); return; } // (l'Àguila de mar: l'ombra de la manta)
    if (ph === 3) { // (potenciada: lila i un poc de mal a les marcades)
      tdbBurst("abyssLite", tx, ty - 60, t.stats.range * 0.9, "#a98bff"); tdbNumber(tx, ty - 110, "xiscle!", "#a98bff", true);
      t.svg?.classList.add("cry"); setTimeout(() => t.svg?.classList.remove("cry"), 700);
      for (const e of tdb.enemies) if (e.hp > 0 && e.skyT > 0) { e.stunT = Math.max(e.stunT, s.dur * ab); if (tdbVisible(e)) tdbDamage(e, t.stats.dmg * 0.6, t); }
      return;
    }
    tdbFx("ring", tx, ty - 60, "#ffd27a", t.stats.range * 0.9);
    tdbNumber(tx, ty - 110, "xiscle!", "#ffd27a", true);
    t.svg?.classList.add("cry"); setTimeout(() => t.svg?.classList.remove("cry"), 700); // obri el bec
    for (const e of tdb.enemies) if (e.hp > 0 && e.skyT > 0) e.stunT = Math.max(e.stunT, s.dur * ab);
  } else if (s.type === "convert") {
    const weak = tdbTargets(t, 20).filter(e => !e.def.boss).sort((a, b) => a.hp - b.hp)[0]; // (els gegants, sí: ja no moren en acabar)
    if (weak) {
      // la roda dentada de dalt ix volant, colpeja l'enemic i el compila; després es torna a formar
      const gear = t.svg?.querySelector(".gear"), ctm = $("tdb-svg").getScreenCTM();
      const gr = gear?.getBoundingClientRect();
      const [ex, ey] = tdbS(...tdbPos(weak));
      const hitIt = () => {
        if (weak.hp <= 0) return;
        weak.convertT = s.dur * ab;
        weak.el.classList.add("converted");
        tdbFx("ring", ex, ey - weak.size * 0.45, TD_GLOW.gold, 40);
        tdbNumber(ex, ey - weak.size, "compilat!", TD_GLOW.gold, true);
      };
      if (!gear || !gr?.width || !ctm) { hitIt(); return; }
      const p0 = new DOMPoint(gr.x + gr.width / 2, gr.y + gr.height / 2).matrixTransform(ctm.inverse());
      const k = gr.width / (ctm.a || 1) / 26; // mida de la roda en unitats del mapa
      const fly = el("g", { class: "tdb-gearfly" }, $("tdb-fx"));
      fly.innerHTML = `<g transform="scale(${k.toFixed(2)})"><circle r="12" fill="none" stroke="${TD_GLOW.gold}" stroke-width="6" stroke-dasharray="4.4 3"/><circle r="7" fill="none" stroke="#fff" stroke-width="2"/></g>`;
      gear.classList.add("gone");
      const a = fly.animate([
        { transform: `translate(${p0.x}px, ${p0.y}px) rotate(0deg)` },
        { transform: `translate(${(p0.x + ex) / 2}px, ${Math.min(p0.y, ey) - 90}px) rotate(360deg)`, offset: 0.5 },
        { transform: `translate(${ex}px, ${ey - weak.size * 0.45}px) rotate(720deg)` },
      ], { duration: 520 / (tdb.speed * tdDevSpeed), easing: "ease-in" });
      a.onfinish = () => { fly.remove(); hitIt(); gear.classList.remove("gone"); gear.classList.add("regrow"); setTimeout(() => gear.classList.remove("regrow"), 600); };
    }
  }
}
// Dron de mostreig: ix del seu buit i vola per tot el mapa fins a posar-se damunt de la distracció més avançada (la
// segueix); si no n'hi ha cap, torna a la seua plataforma. Dispara des d'on és (tdbTPos)
function tdbDrone(t, dt) {
  const d = TD_DEFENDERS[t.id], home = tdb.world.slots[t.slot];
  if (t.fx == null) [t.fx, t.fy] = home;
  const e = tdb.enemies.filter(tdbVisible).sort((a, b) => b.dist - a.dist)[0];
  let [gx, gy] = e ? tdbPos(e) : home;
  // l'àguila no es queda quieta damunt: fa voltes grans al voltant de la més avançada (el centre es mou amb ella), com
  // un ocell que plana; el gir canvia de sentit de tant en tant
  if (d.circle && e) {
    t.orbDir ??= 1;
    if (Math.random() < dt / 9) t.orbDir *= -1;
    t.orbA = (t.orbA || 0) + t.orbDir * d.circle.speed * dt;
    gx += Math.cos(t.orbA) * d.circle.r; gy += Math.sin(t.orbA) * d.circle.r * 0.62;
  }
  const dx = gx - t.fx, dy = gy - t.fy, dd = Math.hypot(dx, dy), step = d.fly * dt;
  if (dd > 1) { const k = Math.min(1, step / dd); t.fx += dx * k; t.fy += dy * k; }
  t.tilt = dd > 4 ? Math.max(-14, Math.min(14, dx / Math.max(dd, 1) * 14)) : 0; // s'inclina cap on va
  if (Math.abs(dx) > 3) t.face = dx < 0 ? 1 : -1; // l'àguila (de perfil, mira a l'esquerra) es gira cap on va
  // alçada: s'enlaira quan ix a caçar i aterra a la plataforma quan torna; dispara des de dalt cap avall
  const want = e || Math.hypot(t.fx - home[0], t.fy - home[1]) > 30 ? d.height : 0;
  t.alt = (t.alt || 0) + Math.sign(want - (t.alt || 0)) * Math.min(Math.abs(want - (t.alt || 0)), 260 * dt);
}
// Stack Overflow: el desbordament explota per tot el mapa
// Stack Overflow, la definitiva: damunt de la criatura s'apilen marcs de la pila a tota velocitat (push, push…), la torre
// trontolla, salta «StackOverflowError» en roig i la pila es desborda: cada bloc ix volant en arc cap a una distracció
// del mapa i hi pega quan arriba (el dany, en temps de joc, en arribar)
const TDB_STACK = { build: 1, fly: 0.6 };
function tdbBlast(t) {
  const d = TD_DEFENDERS[t.id], dmg = t.stats.dmg * d.blast * t.stats.ability;
  const targets = [...tdb.enemies].filter(e => e.hp > 0 && !e.convertT);
  const [sx, sy] = tdbS(...tdb.world.slots[t.slot]), top = sy - 34, sp = Math.max(1, tdb.speed || 1);
  const hitAll = () => {
    for (const e of targets) if (e.hp > 0) tdbDamage(e, dmg, t, true);
  };
  (tdb.later ||= []).push({ at: tdb.time + TDB_STACK.build + TDB_STACK.fly, fn: hitAll });
  if (!tdbFxOn()) return;
  const N = 12, g = el("g", { class: "tdb-overflow", transform: `translate(${sx.toFixed(0)} ${top.toFixed(0)})`, style: `--sp:${sp}` }, $("tdb-fx"));
  const cols = ["#3fdc8a", "#3fdc8a", "#7fffb0", "#ff8a1f"];
  // la pila: N marcs que van apareixent de baix a dalt, cada vegada més torts
  g.innerHTML = `<g class="ov-stack">${Array.from({ length: N }, (_, i) => `<g class="ov-frame" style="animation-delay:${(i * TDB_STACK.build / N / sp).toFixed(3)}s; --tilt:${((i % 2 ? 1 : -1) * i * 0.7).toFixed(1)}deg">
      <rect x="-44" y="${-i * 18 - 16}" width="88" height="15" rx="3" fill="#0c2018" stroke="${cols[i % 4]}" stroke-width="3"/>
      <text x="0" y="${-i * 18 - 4.5}" text-anchor="middle" font-size="11" font-weight="800" font-family="ui-monospace, monospace" fill="#bfffd8">f(${i + 1})</text></g>`).join("")}</g>
    <text class="ov-err" x="0" y="${-N * 18 - 34}" text-anchor="middle" font-size="26" font-weight="900" font-family="ui-monospace, monospace" fill="#ff3b4e" stroke="#000" stroke-width="5" paint-order="stroke">StackOverflowError</text>`;
  setTimeout(() => { // es desborda: tremolor i els blocs ixen volant cap a les distraccions
    if (!g.isConnected) return;
    $("tdb-map").classList.remove("shake"); void $("tdb-map").offsetWidth; $("tdb-map").classList.add("shake");
    g.querySelector(".ov-stack")?.classList.add("spill");
    targets.slice(0, 24).forEach((e, i) => {
      if (e.hp <= 0) return;
      const [ex, ey] = tdbS(...tdbPos(e)), from = [sx + (i % 3 - 1) * 20, top - (i % N) * 18], mid = [(from[0] + ex) / 2, Math.min(from[1], ey) - 160];
      const b = el("g", { class: "ov-block" }, $("tdb-fx"));
      b.innerHTML = `<rect x="-24" y="-7" width="48" height="14" rx="3" fill="#0c2018" stroke="${cols[i % 4]}" stroke-width="3"/><rect x="-24" y="-7" width="48" height="14" rx="3" fill="${cols[i % 4]}" opacity="0.25"/>`;
      const dur = TDB_STACK.fly * 1000 / sp;
      b.animate([
        { transform: `translate(${from[0]}px, ${from[1]}px) rotate(0deg)` },
        { transform: `translate(${mid[0]}px, ${mid[1]}px) rotate(${i % 2 ? 200 : -200}deg)`, offset: 0.5 },
        { transform: `translate(${ex}px, ${ey - e.size * 0.45}px) rotate(${i % 2 ? 400 : -400}deg)` },
      ], { duration: dur, easing: "cubic-bezier(.3,.1,.6,1)", fill: "forwards" });
      setTimeout(() => { b.remove(); tdbFx("ring", ex, ey - e.size * 0.45, cols[i % 4], 46); }, dur);
    });
    setTimeout(() => g.remove(), 500 / sp);
  }, TDB_STACK.build * 1000 / sp);
}

// Peces en vol de cada costat: quan torna l'última, la peça es torna a formar
// Peces que es llancen (al / ar): en llançar-la, desapareix del cos i torna a créixer de manera que acabe just al tir
// següent (quan creix una, ix la següent bala), i no es pot disparar una peça que no ha acabat de créixer.
function tdbPartOut(t, part) {
  const period = 1 / t.stats.rate, R = tdRegrowTime(t.id); // acaba de créixer just quan ix el tir següent
  t.parts = t.parts || {};
  t.parts[part] = { out: true, growIn: Math.max(0.05, period - R), ready: 0 };
  t.svg?.classList.remove(`regrow-${part}`);
  t.svg?.classList.add(`thrown-${part}`);
}
function tdbPartGrow(t, part) { // comença a créixer: estarà a punt quan acabe l'animació
  const P = t.parts[part];
  P.out = false; P.growIn = 0; P.ready = tdRegrowTime(t.id);
  if (!t.svg) return;
  t.svg.classList.remove(`thrown-${part}`, `regrow-${part}`);
  void t.svg.getBoundingClientRect();
  t.svg.classList.add(`regrow-${part}`);
}
function tdbParts(t, dt) {
  for (const part in t.parts || {}) {
    const P = t.parts[part];
    if (P.out && (P.growIn -= dt) <= 0) tdbPartGrow(t, part);
    else if (P.ready > 0) P.ready -= dt;
  }
}
const tdbPartReady = (t, part) => { const P = t.parts?.[part]; return !P || (!P.out && P.ready <= 0); };

// ---------------------------------------------------------------- efectes
// La distracció es dissol: el dibuix s'apaga i en surten partícules del seu color
function tdbDissolve(e) {
  const el = e.el;
  if (!tdbFxOn()) { el.remove(); return; }
  const [x, y] = tdbS(...tdbPos(e));
  el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); // on ha mort, encara que no s'haja pintat mai
  el.classList.add("dying");
  setTimeout(() => el.remove(), 420);
  const c = TD_ENEMY_GLOW[e.def.art || e.type] || "#aab3c0";
  const g = tdbFx("dissolve", x, y - e.size * 0.45, c);
  if (g) g.innerHTML = Array.from({ length: e.def.boss ? 18 : 9 }, (_, i) => {
    const a = i / (e.def.boss ? 18 : 9) * Math.PI * 2, rr = e.size * 0.25;
    return `<rect x="${(Math.cos(a) * rr).toFixed(1)}" y="${(Math.sin(a) * rr).toFixed(1)}" width="7" height="7" fill="${c}" style="--dx:${(Math.cos(a) * 30).toFixed(0)}px;--dy:${(Math.sin(a) * 20 - 30).toFixed(0)}px"/>`;
  }).join("");
}
function tdbNumber(x, y, text, color, big = false, cls = "") {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  if (!tdbSeen() && !tdbPortalSeen()) return; // el dany sí que es veu pel portal; si no es mira enlloc, res
  const fx = $("tdb-fx");
  if (fx.childElementCount > 60) return;
  const t = el("text", { x, y, class: `tdb-num${big ? " big" : ""}${cls ? " " + cls : ""}`, fill: color }, fx);
  t.textContent = text;
  setTimeout(() => t.remove(), 800);
}
// Rajolí en zig-zag entre dos punts (pantalla) que s'esvaïx
function tdbBolt([x0, y0], [x1, y1], color) {
  if (!tdbFxOn()) return;
  const n = 6, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const pts = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, j = i && i < n ? (Math.random() - 0.5) * 26 : 0; return `${(x0 + dx * t + nx * j).toFixed(1)},${(y0 + dy * t + ny * j).toFixed(1)}`; }).join(" ");
  const g = el("g", { class: "tdb-bolt" }, $("tdb-fx"));
  g.innerHTML = `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="7" opacity="0.35" stroke-linejoin="round"/><polyline points="${pts}" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>`;
  setTimeout(() => g.remove(), 320);
}
function tdbFx(kind, x, y, color, r = 60) {
  if (!Number.isFinite(x) || !Number.isFinite(y) || !tdbFxOn()) return null;
  // el translate va en un grup de fora: si anara en el mateix, l'escala de l'animació (td-fx) també el multiplicaria
  // i l'efecte naixeria lluny i viatjaria fins al seu lloc
  const at = el("g", { transform: `translate(${x} ${y})` }, $("tdb-fx")), g = el("g", { class: `tdb-fx-${kind}` }, at);
  if (kind === "pop") g.innerHTML = [0, 60, 120, 180, 240, 300].map(a => `<line x1="0" y1="0" x2="${Math.cos(a * Math.PI / 180) * 26}" y2="${Math.sin(a * Math.PI / 180) * 26}" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`).join("");
  else if (kind === "summon") g.innerHTML = `<ellipse rx="70" ry="24" cy="34" fill="none" stroke="${color}" stroke-width="4"/><ellipse rx="40" ry="14" cy="34" fill="${color}" opacity="0.3"/>`;
  else g.innerHTML = `<circle r="${r}" fill="${color}" opacity="${kind === "blast" ? 0.18 : 0.12}" stroke="${color}" stroke-width="${kind === "freeze" ? 4 : 3}"/>`;
  setTimeout(() => at.remove(), kind === "blast" ? 700 : kind === "dissolve" ? 800 : 500);
  return g;
}

// ---------------------------------------------------------------- bucle
function tdbLoop(now) {
  const B = tdb;
  if (!B || (!B.idle && $("td-battle").hidden)) return; // els mons de 100 onades continuen encara que no es miren
  const dt = Math.min((now - B.last) / 1000, 0.1);
  B.last = now;
  if (!B.over && !tdbViewing() && !document.hidden && (B.started || B.wave > 0 || !B.idle || B.demo)) { // (amagat, l'avança el rellotge de visibilitychange)
    let speed = B.speed * tdDevSpeed;
    if (B.bank > 0) { const extra = dt * speed * (TD_IDLE.offlineBoost - 1); B.bank = Math.max(0, B.bank - extra); speed *= TD_IDLE.offlineBoost; } // temps guardat
    let left = dt * speed;
    while (left > 0 && tdb === B && !B.over) { const step = Math.min(left, 0.05); tdbUpdate(step); left -= step; }
  }
  if (tdb !== B) return;
  // pintar: cada fotograma si es mira el combat; pel portal, 6 vegades per segon; si no es veu, gens
  const seen = tdbSeen();
  document.body.classList.toggle("tdb-away", !seen);
  if (seen || (tdbPortalSeen() && now - (B.drawn || 0) > 160)) { B.drawn = now; tdbRender(); }
  requestAnimationFrame(tdbLoop);
}
function tdbUpdate(dt) {
  tdb.time += dt;
  if (tdb.blackoutT > 0 && (tdb.blackoutT -= dt) <= 0) $("tdb-svg")?.classList.remove("blackout");
  tdbBubbles(dt);
  tdbDarkUpdate(dt);
  // coses que han de passar d'ací a un moment, en temps de joc (p. ej. els blocs de l'Stack Overflow quan arriben)
  if (tdb.later?.length) { const now = tdb.later.filter(l => l.at <= tdb.time); tdb.later = tdb.later.filter(l => l.at > tdb.time); now.forEach(l => l.fn()); }
  // pausa entre onades (als mons de 100 onades, la següent comença sola)
  if (!tdb.waveRunning && (tdb.wave > 0 || tdb.started) && tdb.pause > 0 && !tdb.hold) { // (parat per a reorganitzar: espera a «Continuar»)
    tdb.pause -= dt;
    if (tdb.pause <= 0) tdbStartWave();
  }
  // aparicions
  if (tdb.spawnQueue.length) {
    tdb.spawnT -= dt;
    while (tdb.spawnQueue.length && tdb.spawnT <= 0) {
      const [type, gap, kind] = tdb.spawnQueue.shift();
      tdbSpawn(type, 0, false, null, kind);
      tdb.spawnT += gap;
    }
  }
  if (tdb.rushT > 0) tdb.rushT -= dt;
  if (tdb.lines.length) tdbLines(dt);
  tdbBridges();
  if (tdb.pulses.length) tdbPulses(dt);
  if (tdb.chains?.length) tdbChains(dt);
  if (tdb.waves?.length) tdbWaves(dt);
  if (tdb.zones?.length) tdbZones(dt);
  if (tdb.fronts?.length) tdbFronts(dt);
  tdbTapes();
  if (tdb.oils?.length) { for (const o of tdb.oils) o.t -= dt; tdb.oils = tdb.oils.filter(o => o.t > 0); }
  // enemics
  for (const e of tdb.enemies) {
    if (e.hp <= 0) continue;
    for (const k of ["slowT", "vulnT", "dotT", "stunT", "revealT"]) if (e[k] > 0) e[k] -= dt;
    if (e.slowT <= 0) { e.slowMult = 1; if (e.band) { e.band.remove(); e.band = null; } }
    if (e.vulnT <= 0) e.vuln = 0;
    if (e.dotT > 0) tdbDamage(e, e.dot * dt, e.dotEl || null, false, dt);
    else e.poison = false;
    if (e.hp <= 0) continue;
    // aliat compilat: torna enrere i fa mal als que toca
    if (e.convertT > 0) {
      e.convertT -= dt;
      e.dist = Math.max(0, e.dist - 70 * dt);
      const [x, y] = tdbPos(e);
      let touch = 0;
      for (const o of tdb.enemies) if (o !== e && o.hp > 0 && !o.convertT && Math.hypot(...tdbPos(o).map((v, i) => v - [x, y][i])) < 50) { touch++; tdbDamage(o, (e.vm ? e.vm.dps : 30) * dt, e.vm ? "buit" : "arca"); } // el compilat: dany de codi
      if (e.vm) { // la virtualitzada lluita fins que se li acaba la vida (en perd sempre un poc, i més com més en toca)
        e.hp -= e.maxHp * e.vm.drain * dt * (1 + touch * 0.5);
        if (e.hpBar) e.hpBar.setAttribute("width", (50 * Math.max(0, e.hp) / e.maxHp).toFixed(1));
        if (e.hp <= 0) { tdbKill(e); continue; }
      }
      // en acabar, torna a ser una distracció (abans moria: els gegants queien d'un colp)
      if (e.convertT <= 0) { e.convertT = 0; e.el.classList.remove("converted"); }
      continue;
    }
    if (e.suck) { if ((e.suck.left -= dt) <= 0) { const t = e.suck.t; e.suck = null; tdbKill(e, t); } continue; } // (cap a la boca del Tauró)
    tdbEnemyAbility(e, dt);
    if (e.hooked) { // enganxat a l'ham: el fil el porta fins a la canya i, quan arriba, és pescat
      if ((e.hooked.left -= dt) <= 0) tdbCatch(e);
      continue;
    }
    if (e.stunT > 0) continue;
    if (e.revT > 0) e.revT -= dt; // A⁻¹: camina cap enrere
    e.dist += (e.revT > 0 ? -0.8 : 1) * e.def.speed * tdbSpeedMult(e) * e.slowMult * (e.skyT > 0 ? 1 - e.skySlow : 1) * (tdb.rushT > 0 ? 1.35 : 1) * (1 - tdArtBonus("slowAll")) * dt;
    if (e.dist >= tdbP(e).total) {
      e.hp = 0;
      e.el.remove();
      // un cap que arriba al cristall el trenca: es perd el món, siguen les vides que siguen
      // (als mons de 100 onades, els caps i els gegants lleven 10 vides, com abans: no el trenquen de colp)
      if (e.def.boss && !tdb.idle && !tdb.god) { tdb.lives = 0; tdbShatter(e); return; }
      // l'estol de Spam (estornells): si n'arriben prou junts, cada un lleva el doble; les còpies del Fork bomb, la meitat
      const flock = e.def.flock && tdb.enemies.filter(o => o !== e && o.type === e.type && o.hp > 0 && e.dist - o.dist < e.def.flock.near).length >= e.def.flock.min;
      if (flock) { const [cx, cy] = tdbS(...tdb.world.crystal); tdbNumber(cx, cy - 70, "×2", "#ff6a6a", true); }
      if (!tdb.god) tdb.lives -= Math.max(1, Math.round((tdb.idle && (e.def.boss || e.def.giant) ? TD_IDLE.bossLives : e.def.lives * (e.def.boss || e.def.giant ? 1 : 1 + tdb.wave / TD_LIVES_WAVE)) * (e.livesK || 1) * (flock ? 2 : 1) * tdLivesMult(tdb.world)));
      $("tdb-student")?.classList.add("hurt");
      setTimeout(() => $("tdb-student")?.classList.remove("hurt"), 500);
      if (tdb.lives <= 0) { tdb.lives = 0; if (tdb.idle) tdbWaveLost(); else tdbFinish(false); return; }
    }
  }
  tdb.enemies = tdb.enemies.filter(e => e.hp > 0);
  if (tdb.rumors) tdb.rumors = tdb.rumors.filter(e => e.hp > 0);
  // criatures
  for (const t of Object.values(tdb.towers)) {
    if (t.sleepT > 0) { t.sleepT -= dt; continue; }
    if (t.lock) { // xifrada pel Ransomware: no fa res fins que li baixes prou la vida (o mor)
      const L = tdb.enemies.find(o => o.uid === t.lock.uid && o.hp > 0);
      if (L && L.hp > t.lock.until) continue;
      t.lock = null; t.el?.querySelector(".tdb-lock")?.remove();
    }
    if (t.burst > 0) {
      t.burstT -= dt;
      if (t.burstT <= 0) {
        const target = t.burstTarget?.hp > 0 ? t.burstTarget : tdbTargets(t)[0];
        if (target) tdbProjectile(t, target, t.stats.dmg, { part: "l" });
        t.burst--; t.burstT = 0.12;
      }
    }
    if (t.pending) {
      t.pending.wait -= dt;
      if (t.pending.wait <= 0) {
        const { target, part, sp } = t.pending;
        t.pending = null;
        const tg = target.hp > 0 ? target : tdbTargets(t)[0];
        if (tg) tdbProjectile(t, tg, t.stats.dmg, { part, sp });
        t.svg?.classList.remove("load");
        if (!TD_DEFENDERS[t.id].aimHold) t.aimBack = 0.45;
      }
    }
    if (t.aimBack > 0 && (t.aimBack -= dt) <= 0) { // la V torna a estar dreta
      t.aimA = 0;
      const aim = t.svg?.querySelector(".aim");
      if (aim) aim.style.transform = "rotate(0deg)";
    }
    tdbParts(t, dt);
    if (t.buff && (t.buff.left -= dt) <= 0) { t.buff = null; tdbApplyBuff(t); }
    if (t.convT > 0 && (t.convT -= dt) <= 0) t.svg?.style.setProperty("--ramp", t.ramp || 0);
    if (TD_DEFENDERS[t.id].role === "buffer" && (t.buffT = (t.buffT ?? TD_DEFENDERS[t.id].buff.every) - dt) <= 0 && (tdb.waveRunning || tdb.demo)) { t.buffT = TD_DEFENDERS[t.id].buff.every; tdbRoll(t, TD_DEFENDERS[t.id].buff.n); }
    if (TD_DEFENDERS[t.id].role === "drone" || TD_DEFENDERS[t.id].role === "sky") tdbDrone(t, dt); // el dron i l'àguila volen
    if (TD_DEFENDERS[t.id].role === "sky") tdbSky(t, dt);
    if (TD_DEFENDERS[t.id].role === "capacitor") { tdbCapacitor(t, dt); continue; } // no dispara: es carrega
    if (TD_DEFENDERS[t.id].role === "filter") { tdbFilter(t, dt); continue; } // el Tauró balena: xucla, no tira
    if (TD_DEFENDERS[t.id].role === "biorock") { tdbBiorock(t, dt); continue; } // el Biorock: descàrrega a tot l'abast
    if (TD_DEFENDERS[t.id].role === "song") { tdbSong(t, dt); continue; } // el Santuari: el cant de la balena
    if (TD_DEFENDERS[t.id].role === "trap") { tdbLurk(t, dt); continue; } // l'Escórpora: gitada al camí
    if (TD_DEFENDERS[t.id].role === "walker") { tdbWalker(t, dt); continue; } // l'ós i el ROV: ixen a córrer pel camí
    if (TD_DEFENDERS[t.id].integral) tdbIntegrate(t, dt); // (l'Hipocamp i l'Espiral àuria)
    if (TD_DEFENDERS[t.id].role === "limit") { tdbLimitField(t, dt); if (t.scRegrow > 0) t.scRegrow -= dt; }
    if (TD_DEFENDERS[t.id].role === "async") tdbPromLights(t);
    if (TD_DEFENDERS[t.id].catch) tdbTryCatch(t, dt); // (el Cranc try/catch i el Cranc reial)
    if (TD_DEFENDERS[t.id].role === "observatory") tdbObserve(t);
    if (TD_DEFENDERS[t.id].role === "crowd") t.svg?.style.setProperty("--crowd", Math.min(1, tdb.enemies.length / 25).toFixed(2));
    t.cd -= dt * (t.lagT > 0 ? t.lagMult : 1); if (t.lagT > 0) t.lagT -= dt; // (el «lag» del Router caigut)
    if (t.cd <= 0 && tdbFire(t)) t.cd = 1 / t.stats.rate;
    else if (t.cd < 0) t.cd = 0;
  }
  // projectils
  const speed0 = TD_BATTLE.projSpeed;
  for (const p of tdb.projs) {
    const speed = speed0 * (p.d.projSpeed || 1); // la sàmara baixa a poc a poc, girant
    if (p.dir) { // llança que travessa
      p.x += p.dir[0] * speed * dt; p.y += p.dir[1] * speed * dt; p.traveled += speed * dt;
      for (const e of tdb.enemies) if (tdbCanHit(e, p.t) && !p.hit.has(e.uid) && Math.hypot(...tdbPos(e).map((v, i) => v - [p.x, p.y][i])) < 40) { p.hit.add(e.uid); tdbHit(p, e); }
      if (p.traveled > p.t.stats.range * (p.sp === "scale" ? 2 : 1.3)) p.done = true;
      continue;
    }
    if (!p.target || p.target.hp <= 0) { // l'objectiu ja no hi és: les que planegen (sàmara) busquen una altra
      const next = p.d.fall && tdbTargets(p.t)[0];
      if (next) p.target = next; else { p.done = true; continue; }
    }
    const [ex, ey] = tdbPos(p.target);
    const ty = ey - p.target.size * 0.45;
    const dx = ex - p.x, dy = ty - p.y, dd = Math.hypot(dx, dy);
    if (dd < speed * dt + 8) { p.done = true; tdbHit(p, p.target); continue; }
    p.x += dx / dd * speed * dt; p.y += dy / dd * speed * dt; p.ang = Math.atan2(dy, dx);
  }
  for (const p of tdb.projs) if (p.done) {
    if (p.d.fall) { // no desapareix en l'aire: cau a terra girant i s'apaga
      const inner = p.el.firstElementChild;
      inner?.classList.add("tdb-falling");
      setTimeout(() => p.el.remove(), 900);
    } else p.el.remove();
  }
  tdb.projs = tdb.projs.filter(p => !p.done);
  // fi de l'onada
  if (tdb.waveRunning && !tdb.spawnQueue.length && !tdb.enemies.length) tdbWaveDone();
}
// Velocitat pròpia: els Reels sense escut corren; la data d'entrega va més ràpid com menys vida li queda
// Abisme: la corrent del tram on està (els trams es compten sobre el camí del món sense l'ampliació de l'onada 50)
function tdbCurrentAt(e) {
  const W = tdb.world, C = (W.base || W).currents;
  if (!C) return 0;
  if (W._curOff == null) W._curOff = tdbPath(W.path).total - tdbPath((W.base || W).path).total;
  const d = e.dist - W._curOff, c = C.find(([a, b]) => d >= a && d <= b);
  return c ? c[2] : 0;
}
function tdbSpeedMult(e) {
  const d = e.def;
  let k = 1;
  if (d.shield && e.shield <= 0) k *= d.shield.rush;
  if (d.deadline) k *= 1 + d.deadline.max * (1 - Math.max(0, e.hp) / e.maxHp);
  const cur = tdbCurrentAt(e);
  if (cur) k *= d.drift ? Math.max(0.25, 1 + (cur - 1) * d.drift.mult) : cur; // la bossa de plàstic, el doble
  if (e.oilT > 0) k *= tdEnemy("tacaoli").oil.mult;
  if (e.boostT > 0) k *= tdEnemy("bombona").blast.mult; // l'esclat de la Bombona
  if (d.darkRush && e.dark) k *= d.darkRush; // el Senyal fantasma, a les fosques
  if (tdb.rumors?.length && !d.rumor) { // el Rumor (l'escarabat piloter): les del voltant van més de pressa
    const [x, y] = tdbPos(e);
    for (const r of tdb.rumors) if (r.hp > 0 && !r.convertT && Math.hypot(...tdbPos(r).map((v, i) => v - [x, y][i])) <= r.def.rumor.radius) { k *= r.def.rumor.mult; break; }
  }
  return k;
}
function tdbEnemyAbility(e, dt) {
  const d = e.def;
  if (d.sleep && !tdHasArtifact("auriculars")) {
    e.abilityT += dt;
    if (e.abilityT >= d.sleep.every) {
      e.abilityT = 0;
      const [x, y] = tdbPos(e);
      const t = Object.values(tdb.towers).map(t => [t, Math.hypot(tdb.world.slots[t.slot][0] - x, tdb.world.slots[t.slot][1] - y)])
        .filter(([, dd]) => dd < d.sleep.radius).sort((a, b) => a[1] - b[1])[0];
      if (t) t[0].sleepT = d.sleep.dur;
    }
  }
  if (e.flickT > 0 && (e.flickT -= dt) <= 0) e.el?.classList.remove("flick");
  if (e.promT > 0 && (e.promT -= dt) <= 0 && e.hp > 0) { // await: es resolen les promeses pendents
    const v = e.prom; e.prom = 0; e.el?.classList.remove("promised");
    const [x, y] = tdbS(...tdbPos(e)); tdbNumber(x, y - e.size - 26, "await", TD_GLOW.prg, true); tdbBurst("await", x, y - e.size * 0.45, 70, TD_GLOW.prg);
    tdbDamage(e, v, e.promSrc, true);
  }
  if (e.oilT > 0) e.oilT -= dt;
  const near = (r) => { const [x, y] = tdbPos(e); return Object.values(tdb.towers).map(t => [t, Math.hypot(tdb.world.slots[t.slot][0] - x, tdb.world.slots[t.slot][1] - y)]).filter(([, dd]) => dd < r); };
  if (d.spark) { // el Cable trencat: espurnes que deixen parades les criatures de prop
    e.sparkT = (e.sparkT || 0) + dt;
    if (e.sparkT >= d.spark.every) { e.sparkT = 0; const [sx, sy] = tdbS(...tdbPos(e)); tdbFx("ring", sx, sy - e.size * 0.3, "#ffe27a", d.spark.radius);
      for (const [t] of near(d.spark.radius)) { t.sleepT = Math.max(t.sleepT, d.spark.dur); tdbFx("pop", ...tdbS(...tdb.world.slots[t.slot]), "#ffe27a"); } }
  }
  if (d.dive && !e.dived && e.hp < e.maxHp * d.dive.at) { // la Murena: s'amaga a l'escletxa i ix molt més avant
    e.dived = true; const [x0, y0] = tdbS(...tdbPos(e)); tdbFx("ring", x0, y0, "#4ad8ff", 60);
    e.dist = Math.min(tdbP(e).total - 40, e.dist + d.dive.jump); e.el?.classList.add("dive"); setTimeout(() => e.el?.classList.remove("dive"), 600);
  }
  if (d.oil) { // la Taca d'oli: deixa oli pel camí; les que hi passen van més ràpid
    e.oilDrop = (e.oilDrop || 0) + dt;
    if (e.oilDrop >= d.oil.every) { e.oilDrop = 0; (tdb.oils ||= []).push({ d: e.dist, P: tdbP(e), t: d.oil.dur * 2 });
      const [ox, oy] = tdbS(...tdbPos(e)); const g = el("ellipse", { class: "tdb-oil", cx: ox.toFixed(1), cy: oy.toFixed(1), rx: 46, ry: 18, fill: "#1a1408" }, $("tdb-lines")); setTimeout(() => g.remove(), d.oil.dur * 2000); }
    for (const o of tdb.enemies) if (o !== e && o.hp > 0) for (const s of tdb.oils || []) if (s.P === tdbP(o) && Math.abs(o.dist - s.d) < d.oil.radius) o.oilT = d.oil.dur;
  }
  if (d.net) { // la Xarxa fantasma: atrapa la criatura més pròxima
    e.netT = (e.netT || 0) + dt;
    if (e.netT >= d.net.every) { e.netT = 0; const t = near(d.net.radius).sort((a, b) => a[1] - b[1])[0]?.[0];
      if (t) { t.sleepT = Math.max(t.sleepT, d.net.dur); t.netT = d.net.dur; t.el.classList.add("netted"); setTimeout(() => t.el?.classList.remove("netted"), d.net.dur * 1000); } }
  }
  if (e.boostT > 0) e.boostT -= dt;
  if (d.lag) { // el Router caigut: «lag», les criatures de prop disparen a la meitat de ritme
    e.lagE = (e.lagE || 0) + dt;
    if (e.lagE >= d.lag.every) { e.lagE = 0; const [sx, sy] = tdbS(...tdbPos(e)); tdbFx("ring", sx, sy - e.size * 0.3, "#7fd1ff", d.lag.radius);
      for (const [t] of near(d.lag.radius)) { t.lagT = d.lag.dur; t.lagMult = d.lag.mult; t.el?.classList.add("lagged"); setTimeout(() => t.el?.classList.remove("lagged"), d.lag.dur * 1000); } }
  }
  if (d.bubbleShield) { // la Fumarola del Silenci: embolica les del voltant en una bombolla que para un colp
    e.bsT = (e.bsT || 0) + dt;
    if (e.bsT >= d.bubbleShield.every) { e.bsT = 0; const [x, y] = tdbPos(e);
      tdb.enemies.filter(o => o !== e && o.hp > 0 && !(o.shield > 0) && Math.hypot(...tdbPos(o).map((v, k) => v - [x, y][k])) <= d.bubbleShield.radius).slice(0, d.bubbleShield.n).forEach(o => {
        o.shield = 1; const s2 = o.size; o.el?.insertAdjacentHTML("beforeend", `<g class="tdb-shieldb bubble"><ellipse cy="${(-s2 * 0.45).toFixed(1)}" rx="${(s2 * 0.6).toFixed(1)}" ry="${(s2 * 0.6).toFixed(1)}" fill="#bff4ff" opacity="0.18" stroke="#e6fbff" stroke-width="3"/><circle cx="${(-s2 * 0.2).toFixed(1)}" cy="${(-s2 * 0.75).toFixed(1)}" r="${(s2 * 0.08).toFixed(1)}" fill="#fff" opacity="0.8"/></g>`); }); }
  }
  if (d.healPct) { // l'Illa de plàstic: les del voltant recuperen vida
    const [x, y] = tdbPos(e);
    for (const o of tdb.enemies) if (o !== e && o.hp > 0 && !o.convertT && Math.hypot(...tdbPos(o).map((v, k) => v - [x, y][k])) < d.healPct.radius) o.hp = Math.min(o.maxHp, o.hp + o.maxHp * d.healPct.pct * dt);
  }
  if (d.blackout) { // l'Apagada: apaga les llums de les criatures uns segons
    e.boT = (e.boT || 0) + dt;
    if (e.boT >= d.blackout.every) { e.boT = 0; tdb.blackoutT = d.blackout.dur; $("tdb-svg")?.classList.add("blackout"); const [sx, sy] = tdbS(...tdbPos(e)); tdbNumber(sx, sy - e.size - 30, "💡✖", "#ffe27a", true); }
  }
  if (d.lure || d.ink) { // el Rap (l'esquer) i el Calamar (petroli): criatures que no disparen uns segons
    const A = d.lure || d.ink, key = d.lure ? "lureT" : "inkT";
    e[key] = (e[key] || 0) + dt;
    if (e[key] >= A.every) { e[key] = 0; const [ex, ey] = tdbS(...tdbPos(e));
      for (const [t] of near(A.radius).sort((a, b) => a[1] - b[1]).slice(0, A.n || 1)) {
        t.sleepT = Math.max(t.sleepT, A.dur); const cls = d.lure ? "lured" : "inked"; t.el?.classList.add(cls); setTimeout(() => t.el?.classList.remove(cls), A.dur * 1000);
        const [tx, ty] = tdbS(...tdb.world.slots[t.slot]), g = el("g", { class: d.lure ? "tdb-lure" : "tdb-ink" }, $("tdb-fx"));
        g.innerHTML = d.lure ? `<path d="M${ex} ${ey - e.size * 0.8} Q${(ex + tx) / 2} ${Math.min(ey, ty) - 120} ${tx} ${ty - 50}" stroke="#ffe27a" stroke-width="2" stroke-dasharray="3 7" fill="none"/><circle cx="${tx}" cy="${ty - 50}" r="16" fill="#ffe27a" opacity="0.5"/>`
          : `<path d="M${ex} ${ey - e.size * 0.5} Q${(ex + tx) / 2} ${Math.min(ey, ty) - 100} ${tx} ${ty - 40}" stroke="#14100a" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.8"/><circle cx="${tx}" cy="${ty - 40}" r="34" fill="#14100a" opacity="0.75"/>`;
        setTimeout(() => g.remove(), 900); } }
  }
  if (d.heal) {
    const [x, y] = tdbPos(e);
    for (const o of tdb.enemies) if (o.hp > 0 && !o.convertT && Math.hypot(...tdbPos(o).map((v, i) => v - [x, y][i])) < d.heal.radius) o.hp = Math.min(o.maxHp, o.hp + d.heal.hps * dt);
  }
  if (d.rush) {
    e.abilityT += dt;
    if (e.abilityT >= d.rush.every) { e.abilityT = 0; tdb.rushT = d.rush.dur; }
  }
  // pestanyes / formiga reina: en va deixant de menudes darrere, pel mateix camí
  if (d.spawn && (e.spawned || 0) < d.spawn.max) {
    e.spawnT = (e.spawnT || 0) + dt;
    if (e.spawnT >= d.spawn.every) { e.spawnT = 0; e.spawned = (e.spawned || 0) + 1; tdbSpawn(d.spawn.type, Math.max(0, e.dist - 30), false, tdbP(e)); }
  }
  // Videojoc / llebre: salt cap avant pel camí (es desfà en píxels on era)
  if (d.blink) {
    e.blinkT = (e.blinkT || 0) + dt;
    if (e.blinkT >= d.blink.every) {
      e.blinkT = 0;
      const [x0, y0] = tdbS(...tdbPos(e));
      e.dist = Math.min(tdbP(e).total - 60, e.dist + d.blink.dist);
      tdbFx("ring", x0, y0 - e.size * 0.4, TD_ENEMY_GLOW[e.def.art || e.type] || "#fff", 30);
      e.el?.classList.remove("warped"); void e.el?.getBoundingClientRect(); e.el?.classList.add("warped");
    }
  }
  // Ransomware / processionària: xifra una criatura a l'atzar (fins que perd un 20 % de vida; llavors, una altra)
  if (d.lock && !Object.values(tdb.towers).some(t => t.lock?.uid === e.uid)) {
    e.lockT = (e.lockT || 0) + dt;
    const pool = Object.values(tdb.towers).filter(t => !t.lock);
    if (e.lockT >= d.lock.every && pool.length) {
      e.lockT = 0;
      const t = pool[Math.floor(Math.random() * pool.length)];
      t.lock = { uid: e.uid, until: e.hp - e.maxHp * d.lock.hp };
      const forest = tdBase(tdRoom) === "forestal";
      t.el?.insertAdjacentHTML("beforeend", forest
        ? `<g class="tdb-lock"><ellipse cx="0" cy="-30" rx="54" ry="64" fill="#f4f0e4" opacity="0.55"/>${[-40, -20, 0, 20].map(y => `<path d="M-48 ${y - 30} Q0 ${y - 22} 48 ${y - 34}" stroke="#fff" stroke-width="2" fill="none" opacity="0.7"/>`).join("")}</g>`
        : `<g class="tdb-lock"><rect x="-22" y="-58" width="44" height="36" rx="6" fill="#ff3b4e" stroke="#fff" stroke-width="3"/><path d="M-12 -58 V-70 A12 12 0 0 1 12 -70 V-58" stroke="#fff" stroke-width="5" fill="none"/><circle cy="-42" r="5" fill="#fff"/></g>`);
      tdbNumber(...tdbS(...tdb.world.slots[t.slot]).map((v, i) => v - (i ? 90 : 0)), forest ? "🕸 embolicada" : "🔒 xifrada", "#ff3b4e", true);
    }
  }
  // l'Algoritme / la papallona: canvia de debilitat i de fortalesa
  if (d.shift) {
    e.shiftT = (e.shiftT ?? d.shift.every) + dt;
    if (e.shiftT >= d.shift.every) { e.shiftT = 0; tdbShift(e); }
  }
}
// Món 6: tempesta que tapa el mapa mentre el camí canvia (el nou no s'avisa: es veu quan s'esvaix). A les dunes,
// arena; a la sala del TFG, una ventada de fulls. El dibuix es refà al moment més tapat
function tdbStorm() {
  const forest = tdBase(tdb.world.mode) === "forestal", box = $("td-battle");
  box.querySelector(".tdb-storm")?.remove();
  const st = document.createElement("div");
  st.className = `tdb-storm${forest ? " sand" : " paper"}`;
  let parts = "";
  for (let i = 0; i < 70; i++) {
    const y = Math.random() * 100, d = (0.5 + Math.random() * 0.9).toFixed(2), dl = (Math.random() * 0.9).toFixed(2), sz = forest ? 2 + Math.random() * 5 : 10 + Math.random() * 14;
    parts += `<i style="top:${y.toFixed(1)}%;--d:${d}s;--dl:${dl}s;--s:${sz.toFixed(1)}px;--r:${Math.round(Math.random() * 360)}deg"></i>`;
  }
  st.innerHTML = `<div class="tdb-storm-fog"></div>${parts}`;
  box.appendChild(st);
  setTimeout(() => { if (tdb) { tdbBuildView(); tdbRelines(); } }, 900);
  setTimeout(() => st.remove(), 2200);
}
// Cada membre del Tribunal du damunt la icona de l'element al qual és feble, i el cos d'eixe color
function tdbTrioTag(e) {
  const E = TD_ELEMENTS[e.def.weak];
  const tag = el("g", { class: "tdb-shift" }, e.el);
  tag.innerHTML = `<g class="tdb-shift-in" transform="translate(${(e.size * 0.42).toFixed(0)} ${(-e.size * 0.82).toFixed(0)})"><circle r="19" fill="#0b0f17" stroke="${E.color}" stroke-width="3"/>
    <text y="7" text-anchor="middle" font-size="20">${E.icon}</text><title>Feble a ${E.name} i fort contra ${TD_ELEMENTS[e.def.strong].name}</title></g>`;
  e.el.style.setProperty("--shift", E.color);
}
// Tria una debilitat i una fortalesa noves (diferents de les d'ara) entre els elements de les criatures; la icona de
// damunt del cap mostra la debilitat, i el cos agafa el seu color
function tdbShift(e) {
  const els = Object.keys(TD_ELEMENTS).filter(k => !TD_ELEMENTS[k].always);
  const pick = not => { const o = els.filter(k => !not.includes(k)); return o[Math.floor(Math.random() * o.length)]; };
  const weak = pick([e.def.weak]), strong = pick([weak, e.def.strong]);
  e.def = { ...e.def, weak, strong };
  const E = TD_ELEMENTS[weak];
  let tag = e.el.querySelector(".tdb-shift");
  if (!tag) tag = el("g", { class: "tdb-shift" }, e.el);
  tag.innerHTML = `<g class="tdb-shift-in" transform="translate(${(e.size * 0.42).toFixed(0)} ${(-e.size * 0.82).toFixed(0)})"><circle r="21" fill="#0b0f17" stroke="${E.color}" stroke-width="3"/>
    <text y="7" text-anchor="middle" font-size="22">${E.icon}</text><title>Ara és feble a ${E.name} i forta contra ${TD_ELEMENTS[strong].name}</title></g>`;
  e.el.style.setProperty("--shift", E.color);
  e.el.classList.remove("shifted"); void e.el.getBoundingClientRect(); e.el.classList.add("shifted");
}

// ---------------------------------------------------------------- onades
function tdbStartWave() {
  if (tdb.over || tdb.waveRunning || tdb.wave >= tdbWaveCount()) return;
  const id = (tdb.world.base || tdb.world).id;
  // passada l'onada 50, el mapa s'amplia: un tros de camí nou i 4 buits més (les criatures es queden on eren)
  if (tdb.idle && tdb.wave >= TD_IDLE.extAt && tdb.world.ext && !tdb.world.extended && !(tdb.world.base || tdb.world).layouts) {
    tdb.world = tdWorldExtended(tdb.world);
    tdb.paths = tdbWorldPaths(tdb.world).map(tdbPath);
    tdbBuildView();
    tdbRelines();
    if (!$("td-battle").hidden) toast("🗺️ El mapa s'amplia: camí més llarg i 4 buits nous", "good");
  }
  // món 6: cada 10 onades el camí canvia al de l'altre traçat
  const L0 = (tdb.world.base || tdb.world).layouts;
  const turn = L0 && tdb.idle && tdb.wave > 0 && tdb.wave % 10 === 0; // a l'onada 11, 21, 31…: un traçat nou a l'atzar
  const nw = L0 && tdb.idle ? tdWorldForWave(tdb.world, tdb.wave + 1, turn ? tdLayoutPick(tdb.world, tdb.world.layoutI || 0) : tdb.world.layoutI || 0) : tdb.world;
  if (L0 && nw.extended && !tdb.world.extended && !turn) { // a la 51 sense canvi de traçat: només s'amplia
    tdb.world = nw; tdb.paths = tdbWorldPaths(tdb.world).map(tdbPath); tdbBuildView(); tdbRelines();
    if (!$("td-battle").hidden) toast("🗺️ El mapa s'amplia: camí més llarg i 4 buits nous", "good");
  } else if (L0 && turn) {
    tdb.world = nw;
    tdb.paths = tdbWorldPaths(tdb.world).map(tdbPath);
    tdbRelines();
    if ($("td-battle").hidden) tdbBuildView();
    else tdbStorm(); // una tempesta d'arena (de papers, al TFG) tapa la pantalla i, quan s'esvaix, el camí ja és l'altre
  }
  tdb.wave++;
  tdb.started = true;
  tdb.waveRunning = true;
  tdb.pause = 0;
  tdb.spawnQueue = [];
  if (tdb.idle) {
    tdb.lives = tdbMaxLives(); // cada onada, el cristall sencer
    tdbSnap();
    for (const [type, count, gap, kind] of tdWaveSpec(tdb.world, tdb.wave)) for (let i = 0; i < count; i++) tdb.spawnQueue.push([type, gap, kind]);
  } else for (const [type, count, gap] of tdb.world.waves[tdb.wave - 1]) for (let i = 0; i < count; i++) tdb.spawnQueue.push([type, gap]);
  tdb.spawnT = 0.3;
  const w = tdRun(id);
  w.best = Math.max(w.best, tdb.wave - 1);
  tdbBanner(`Onada ${tdb.wave}${tdb.idle ? ` / ${TD_IDLE.waves}` : ""}`);
}
function tdbWaveDone() {
  tdb.waveRunning = false;
  const n = tdb.wave, id = (tdb.world.base || tdb.world).id, w = tdRun(id);
  tdb.saber += TD_BATTLE.waveBonusSaber * n * (tdb.idle && n > TD_IDLE.extAt ? TD_IDLE.lateSaber : 1);
  const wasBest = w.best;
  w.best = Math.max(w.best, n);
  if (tdb.idle) {
    const mana = tdbWaveMana(n);
    tdb.mana += mana;
    tdbBank();
    // els caps amb nom: la primera vegada que cauen, pergamins de cada camp de la sala
    const perg = TD_IDLE.bossScrolls[n];
    if (perg && !(w.scrolls ||= []).includes(n)) {
      w.scrolls.push(n);
      for (const s of tdFieldsOf(tdb.world.mode)) td.pergamins[s] += perg;
      toast(`📜 Caps derrotats! +${perg} pergamins de cada camp`, "good");
    }
    if (wasBest < TD_IDLE.openAt && n >= TD_IDLE.openAt) {
      const next = TD_WORLDS.find(o => o.needs === id && !o.soon);
      toast(next ? `🌀 Onada ${n}: s'obri «${next.name}» i ja pots anar a ×4` : `⏭ Onada ${n}: ja pots anar a ×4`, "good");
      tdbSpeedBtn();
    }
    if (!$("td-battle").hidden) tdbNumber(...tdbS(...tdb.world.crystal), `+${mana} 🔮`, "#b48cff", true);
  }
  tdSave();
  if (n >= tdbWaveCount()) { tdbFinish(true); return; }
  tdb.pause = tdb.idle ? 3 : TD_BATTLE.wavePause;
}
function tdbBanner(text) {
  const b = $("tdb-banner");
  b.textContent = text;
  b.classList.remove("show");
  void b.offsetWidth;
  b.classList.add("show");
}
// Fi del combat: el saber guanyat es queda sempre (també si perds o ixes)
// El cristall es trenca: tremola, esclata en trossos que salten i cauen, i després ix el final de la partida
function tdbShatter(e) {
  tdb.over = true; tdb.shattering = true; // ja no es mou res
  tdbHud?.();
  const cr = $("tdb-crystal"), [cx, cy] = tdbS(...tdb.world.crystal), forest = tdBase(tdb.world.mode) === "forestal";
  const C = forest ? ["#1f6a3e", "#9ff07a"] : ["#0b2a3a", "#7fe8ff"];
  cr.classList.add("shatter");
  toast(`💥 ${e.def.name} ha trencat el cristall!`, "bad");
  const g = el("g", { class: "tdb-shards", transform: `translate(${cx} ${cy})` }, $("tdb-fx"));
  g.innerHTML = `<circle r="20" fill="#fff" class="tdb-shard-flash"/>` + Array.from({ length: 14 }, (_, i) => {
    const a = i / 14 * Math.PI * 2 + Math.random() * 0.3, d = 90 + Math.random() * 110, r = 6 + Math.random() * 12;
    return `<g class="tdb-shard" style="--dx:${(Math.cos(a) * d).toFixed(0)}px;--dy:${(Math.sin(a) * d - 30).toFixed(0)}px;--rot:${Math.round(Math.random() * 540 - 270)}deg;animation-delay:${(0.35 + Math.random() * 0.1).toFixed(2)}s">
      <path d="M0 ${-r} L${r * 0.7} ${r * 0.2} L${-r * 0.4} ${r}" fill="${C[0]}" stroke="${C[1]}" stroke-width="2.5" stroke-linejoin="round"/></g>`; }).join("");
  const B = tdb;
  if (B.idle) { setTimeout(() => { if (tdb === B && !B.ended) { $("tdb-crystal")?.classList.remove("shatter"); tdbWaveLost(); } }, 1500); return; }
  setTimeout(() => { if (tdb === B && !B.ended) { B.ended = true; tdbFinish(false); } }, 1500);
}
function tdbFinish(won, quiet = false) {
  tdb.over = true; tdb.won = won;
  const id = (tdb.world.base || tdb.world).id;
  if (won) {
    tdb.saber += TD_BATTLE.worldBonusSaber;
    tdRun(id).clears++;
    if (tdb.idle && (id === 6 || id === 106) && tdRun(id).clears === 1) {
      toast("👥 Desbloquejat: un 7é buit a l'equip d'aquesta sala (al grimori)", "good");
      if (tdLoan2Open()) toast("🤝 Desbloquejat: el segon buit de préstec (al correu de la sala)", "good");
    }
    if (tdb.idle && (id === 5 || id === 105) && tdRun(id).clears === 1) toast(`∞ Desbloquejat: als combats d'aquesta sala, després del ×2, pots pagar ${fmtNum(TD_NOLIMIT_COST)} de maná per a posar totes les criatures iguals que vulgues`, "good");
    // onada 100: la recepta (o la pedra) de Matrícula d'Honor del món
    if (tdb.idle) for (const [k, F] of Object.entries(TD_FORGE)) if (F.world === id) {
      if (!td.forge.includes(k)) { td.forge.push(k); toast(`${F.key}! Ves a l'altar → Fusió`, "good"); }
      else if (td.owned[k]) { // ja la tens: una còpia més (una còpia per estrela)
        const r = tdGrant(k);
        toast(r.saber ? `🎓 ${TD_DEFENDERS[k].name} ja té ★5: +${fmtNum(r.saber)} de saber` : `🎓 Còpia de ${TD_DEFENDERS[k].name}${tdCanAscend(k) ? ": ja pots pujar-la d'estrela al grimori" : ""}`, "good");
      }
    }
  }
  const saber = Math.round(tdb.saber) + (tdb.saberTotal || 0);
  td.saber += Math.round(tdb.saber);
  tdb.saber = 0;
  if (tdb.idle) { delete tdRun(id).run; td.idle = { world: 0, at: 0 }; } // món acabat: la pròxima vegada, des de zero
  tdSave();
  if (quiet) return;
  if (tdb.idle && $("td-battle").hidden) { toast(`🏆 Has acabat les ${TD_IDLE.waves} onades de «${tdb.world.name}»!`, "good"); return; }
  $("tdb-end-title").textContent = won ? "🏆 Món superat!" : "💥 El cristall s'ha trencat";
  $("tdb-end-body").innerHTML = `<p>Has arribat a l'onada <strong>${tdb.wave} / ${tdbWaveCount()}</strong> i has eliminat <strong>${tdb.kills}</strong> distraccions.</p>
    <p class="tdb-end-saber">✨ +${fmtNum(saber)} de saber</p>
    ${tdb.artifactsWon.map(id => `<p>${TD_ARTIFACTS[id].icon} ${TD_ARTIFACTS[id].name} (nivell ${td.artifacts[id]})</p>`).join("")}
    <p class="muted">Amb el saber pots pujar de nivell les criatures al grimori.</p>`;
  $("tdb-end").hidden = false;
}

// ---------------------------------------------------------------- pintar
function tdbRender() {
  for (const e of tdb.enemies) {
    const [x, y] = tdbS(...tdbPos(e));
    e.el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    e.hpBar.setAttribute("width", Math.max(0, 50 * e.hp / e.maxHp).toFixed(1));
    // si la barra de vida (i la icona de l'Algoritme) quedaria fora per dalt, va davall dels peus
    const low = y - e.size - 16 < 0;
    if (low !== e.barLow) {
      e.barLow = low;
      e.hpBar.parentNode.setAttribute("transform", `translate(0 ${low ? 14 : -e.size - 10})`);
      e.el.classList.toggle("bar-low", low);
    }
    e.el.classList.toggle("stealth", !!e.def.stealth && e.dist < e.def.stealth * tdbP(e).total);
    e.el.classList.toggle("stunned", e.stunT > 0);
    e.el.classList.toggle("poisoned", !!e.poison && e.dotT > 0);
    if (e.trapped && e.stunT <= 0) tdbUntrap(e);
    e.el.classList.toggle("trapped", !!e.trapped);
    e.el.classList.toggle("slowed", e.slowT > 0);
    e.el.classList.toggle("rushed", tdb.rushT > 0);
  }
  if (tdb.hooks?.length) tdbHooksDraw();
  for (const p of tdb.projs) {
    const [x, y] = tdbS(p.x, p.y);
    const ang = p.dir ? Math.atan2(p.dir[1], p.dir[0]) : p.ang || 0;
    const rot = (ang * 180 / Math.PI + (tdb.portrait ? 90 : 0)) || 0;
    // les peces simètriques (+, punts, ×) no giren; les fletxes i llances, sí
    const turn = ["vector", "ifelse", "determinant", "compilador", "bruixola", "aguila", "bancpeixos", "catxalot", "poptaylor"].includes(p.t.id) ? rot : 0;
    p.el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn.toFixed(0)}) scale(${p.scale})`);
  }
  for (const t of Object.values(tdb.towers)) {
    if (t.fx != null) { // el dron vola (el cercle de runes es queda al buit): es mou el grup .fly, en unitats del dibuix
      if (!t.fly?.isConnected || !t.el.contains(t.fly)) t.fly = t.el.querySelector(".fly"); // si el dibuix s'ha refet (en tornar a la sala, millores…), el grup antic ja no està
      const fly = t.fly;
      if (fly) {
        const [hx, hy] = tdbS(...tdb.world.slots[t.slot]), [x, y] = tdbS(t.fx, t.fy), k = 124 / 132;
        const alt = tdb.portrait ? (t.alt || 0) : Math.min(t.alt || 0, Math.max(0, y - 90)); // que no se'n vaja per dalt de la pantalla
        const side = TD_DEFENDERS[t.id].role === "sky" ? ` translate(60 0) scale(${t.face || 1} 1) translate(-60 0)` : ""; // l'àguila, de perfil, mira cap on va
        fly.setAttribute("transform", `translate(${((x - hx) / k).toFixed(1)} ${((y - hy - alt) / k).toFixed(1)}) rotate(${((t.tilt || 0) * (side ? 0.4 : 1)).toFixed(1)} 60 60)${side}`);
        if (side) fly.classList.toggle("landed", (t.alt || 0) < 12); // a la roca, amb les ales plegades
        fly.querySelector(".fly-shadow")?.setAttribute("transform", `translate(0 ${(alt / k).toFixed(1)}) scale(${(1 - Math.min(0.5, alt / 400)).toFixed(2)})`);
      }
    }
    if (t.w) { // l'ós: el grup .walk es mou pel mapa (unitats del dibuix: 124 px per 132), mirant cap on va
      if (!t.walkEl?.isConnected || !t.el.contains(t.walkEl)) t.walkEl = t.el.querySelector(".walk");
      if (t.walkEl) {
        const [hx, hy] = tdbS(...tdb.world.slots[t.slot]), [x, y] = tdbS(t.w.x, t.w.y), k = 124 / 132, [ox, oy] = TD_DEFENDERS[t.id].o || TD_DEFENDERS[t.id].walker?.o || [42, 98], f = t.w.face;
        t.walkEl.setAttribute("transform", `translate(${((x - hx) / k).toFixed(1)} ${((y - hy - 20) / k).toFixed(1)}) translate(${ox} ${oy}) scale(${f} 1) translate(${-ox} ${-oy})`);
      }
    }
    t.el.classList.toggle("asleep", t.sleepT > 0);
    if (TD_DEFENDERS[t.id].role === "stacks") t.el.style.setProperty("--stacks", t.stacks);
  }
  tdbHud();
}
function tdbHud() {
  if ($("tdb-statsbox") && !$("tdb-statsbox").hidden && tdb.time - (tdb.statsAt || 0) >= 1) { tdb.statsAt = tdb.time; tdbStats(false); }
  $("tdb-world").textContent = `${tdWorldNum(tdb.world)}. ${tdb.world.name}`;
  $("tdb-wave").textContent = `${Math.max(1, tdb.wave)} / ${tdbWaveCount()}`;
  const bank = $("tdb-bank"), lost = $("tdb-lost");
  if (bank) { bank.hidden = !(tdb.bank > 0); if (tdb.bank > 0) bank.textContent = `⏳ ×${TD_IDLE.offlineBoost} ${Math.ceil(tdb.bank / 60)} min`; }
  if (lost) lost.hidden = !tdb.lost;
  $("tdb-lives").textContent = tdb.god ? "∞" : Math.max(0, tdb.lives);
  $("tdb-lives-map") && ($("tdb-lives-map").textContent = tdb.god ? "∞" : tdb.lives);
  $("tdb-mana").textContent = Math.floor(tdb.mana);
  $("tdb-saber").textContent = fmtNum(Math.round(tdb.saber));
  const next = $("tdb-next");
  if (tdb.over) next.hidden = true;
  else if (tdb.wave === 0 && !tdb.started) { next.hidden = false; next.textContent = "▶ Començar"; }
  else if (!tdb.waveRunning && tdb.hold) { next.hidden = false; next.textContent = "▶ Continuar"; }
  else if (!tdb.waveRunning && tdb.pause > 0) { next.hidden = false; next.textContent = `▶ Ja! (${Math.ceil(tdb.pause)})`; }
  else next.hidden = true;
  const hold = $("tdb-hold");
  if (hold) { // parar en acabar l'onada: per a tornar a muntar l'equip amb calma
    hold.hidden = tdb.over || !tdb.idle || !tdb.started || (!tdb.waveRunning && tdb.hold);
    hold.classList.toggle("on", !!tdb.hold);
    hold.textContent = tdb.hold ? "⏸ Pararà en acabar" : "⏸ Parar a la següent";
    hold.setAttribute("aria-pressed", !!tdb.hold);
  }
  // cartes: les que no et pots permetre, apagades
  document.querySelectorAll("#tdb-deck [data-card]").forEach(c => c.classList.toggle("poor", tdb.mana < TD_DEFENDERS[c.dataset.card].cost));
  const dblBtn = document.querySelector('#tdb-deck [data-pick="dbl"]'); if (dblBtn) dblBtn.disabled = tdb.mana < TD_LIMIT_DOUBLE_COST;
  const up5Btn = document.querySelector('#tdb-deck [data-pick="up5"]'); if (up5Btn) up5Btn.disabled = tdb.mana < TD_UP5_COST;
  const nlBtn = document.querySelector('#tdb-deck [data-pick="nolim"]'); if (nlBtn) nlBtn.disabled = tdb.mana < TD_NOLIMIT_COST;
  const pb = document.querySelector("#tdb-deck [data-place]");
  if (pb && tdb.pickId && pb.disabled !== tdb.mana < TD_DEFENDERS[tdb.pickId].cost) $("tdb-deck").querySelector(".tdb-pick-info").outerHTML = tdbPickInfo();
  if (tdb.selectedTower) tdbTowerPanel();
}

// ---------------------------------------------------------------- selector (en tocar un buit buit) i panell de la criatura
// L'equip no està sempre a la vista: ix quan toques un buit buit. En passar per damunt d'una criatura (o enfocar-la),
// el buit mostra el seu abast; en tocar-la, es posa.
function tdbRenderDeck() {
  // primer ◆5 (5.000) i, després, ×2 de límit (10.000)
  const dbl = !tdb.idle ? "" : !tdb.up5 ? `<button class="secondary small tdb-dbl" data-pick="up5" ${tdb.mana < TD_UP5_COST ? "disabled" : ""} title="Les criatures d'aquest món es poden potenciar fins a ◆◆◆◆◆">◆5 · 🔮 ${fmtNum(TD_UP5_COST)}</button>`
    : !tdb.dbl ? `<button class="secondary small tdb-dbl" data-pick="dbl" ${tdb.mana < TD_LIMIT_DOUBLE_COST ? "disabled" : ""} title="Dobla quantes criatures iguals es poden posar en aquest món">×2 límit · 🔮 ${fmtNum(TD_LIMIT_DOUBLE_COST)}</button>`
    : !tdb.nolim && tdNoLimitOpen(tdb.world.mode) ? `<button class="secondary small tdb-dbl" data-pick="nolim" ${tdb.mana < TD_NOLIMIT_COST ? "disabled" : ""} title="Sense límit de criatures iguals en aquest món">∞ límit · 🔮 ${fmtNum(TD_NOLIMIT_COST)}</button>` : "";
  $("tdb-deck").innerHTML = `<div class="tdb-pick-head"><span>Tria una criatura per al buit</span><span class="tdb-pick-tools">${dbl}<button class="secondary small tdb-peek-btn" data-pick="peek" aria-label="Veure el mapa" title="Veure el mapa">👁</button><button class="secondary small" data-pick="close" aria-label="Tancar">✕</button></span></div>
    <div class="tdb-pick-cards">${tdDeck(tdb.world.mode).map(id => {
      const d = TD_DEFENDERS[id], lentL = !td.owned[id] ? tdLoanOf(id) : null, lent = !!lentL;
      const n = tdbPlaced(id), lim = tdbLimit(id), full = n >= lim;
      return `<button class="tdb-card rar-${d.rar}${tdb.pickId === id ? " sel" : ""}${tdb.mana < d.cost ? " poor" : ""}${lent ? " lent" : ""}${full ? " full" : ""}" data-card="${id}" aria-pressed="${tdb.pickId === id}" title="${d.name} · ${TD_ELEMENTS[d.el].name}${d.el2 ? " + " + TD_ELEMENTS[d.el2].name : ""}${lent ? ` · prestada per ${PLAYERS[lentL.from].name}` : ""}">
        ${lent ? `<span class="tdb-card-lent" aria-hidden="true">🤝</span>` : ""}${tdElemDot(id)}<span class="tdb-card-art">${tdCreatureSvg(id)}</span><span class="tdb-card-name">${d.name}</span><span class="tdb-card-cost">🔮 ${d.cost}</span><span class="tdb-card-lim" title="Posades / màxim al mapa">${n}/${lim}</span></button>`;
    }).join("")}</div>${tdbPickInfo()}`;
}
// Fitxa de la criatura triada: el que fa i les dades, abans d'invocar-la
function tdbPickInfo() {
  const id = tdb.pickId;
  if (!id) return "";
  const d = TD_DEFENDERS[id], s = tdStats(id), full = tdbFull(id), can = tdb.mana >= d.cost && !full;
  return `<div class="tdb-pick-info"><div class="tdb-panel-info"><strong>${d.name}</strong> ${tdElemTag(d.el, d.el2)} <span class="td-stars">${"★".repeat(s.stars)}</span> · Nv. ${s.level}
      <div class="muted">⚔️ ${tdDmgText(id, s.dmg)} · ⏱ ${s.rate.toFixed(1)}/s · 🎯 ${Math.round(s.range)} · ${fmtNum(s.dmg * s.rate * (d.randDmg ? (d.randDmg[0] + d.randDmg[1]) / 2 : 1))} de dany/s</div><div class="tdb-panel-desc">${d.desc}</div></div>
    <button data-place="${id}" ${can ? "" : "disabled"}>${full ? `Màxim al mapa (${tdbLimit(id)})` : can ? `✨ Invocar · 🔮 ${d.cost}` : `🔮 Et falten ${Math.ceil(d.cost - tdb.mana)}`}</button></div>`;
}
function tdbOpenPicker(slot) {
  tdbCloseBottom();
  tdb.pickSlot = slot;
  document.querySelector(`#tdb-slots [data-slot="${slot}"]`)?.classList.add("picking");
  tdbRenderDeck();
  tdbHud();
  $("tdb-deck").hidden = false;
  const team = tdDeck(tdb.world.mode);
  tdbSelectCard(team.find(id => TD_DEFENDERS[id].cost <= tdb.mana) || team[0]);
}
// Triar una carta: es veu la fitxa, l'abast i la criatura en transparència al buit; s'invoca amb el botó
function tdbSelectCard(id) {
  tdb.pickId = id;
  tdbRenderDeck();
  tdbPreview(id);
}
function tdbPreview(id) {
  if (tdb.pickSlot == null || !id) return tdbShowRange(null);
  tdbShowRange({ slot: tdb.pickSlot, stats: tdStats(id) }, true);
  if (TD_DEFENDERS[id].role === "line") { // on anirien les línies de foc des d'este buit
    for (const f of tdbFireSpots(tdb.pickSlot, tdStats(id).range)) {
      const [sx, sy] = tdbS(f.x, f.y), a = f.ang * 180 / Math.PI + (tdb.portrait ? 90 : 0), L = TD_DEFENDERS.contrafoc.line.len;
      el("path", { d: `M${-L / 2} 0 H${L / 2}`, transform: `translate(${sx} ${sy}) rotate(${a})`, class: "tdb-line-preview" }, $("tdb-range"));
    }
  }
  if (TD_DEFENDERS[id].role === "tidal") { // la Turbina: d'on naixerà l'ona de vent i fins on correrà
    const fake = { id, slot: tdb.pickSlot, stats: tdStats(id) }; tdbWindPreview(fake);
    if (fake.windEl) $("tdb-range").appendChild(fake.windEl);
  }
  const [x, y] = tdbS(...tdb.world.slots[tdb.pickSlot]);
  const g = el("g", { class: "tdb-ghost", transform: `translate(${x} ${y})` }, $("tdb-range"));
  g.innerHTML = tdCreatureSvg(id).replace("<svg ", `<svg x="-62" y="${TDB_TOWER_Y}" width="124" height="124" `);
}
function tdbCloseBottom() {
  document.querySelector(".tdb-bottom")?.classList.remove("peek");
  tdb.pickSlot = null;
  tdb.pickId = null;
  tdb.selectedTower = null;
  document.querySelectorAll("#tdb-slots .picking").forEach(e => e.classList.remove("picking"));
  $("tdb-deck").hidden = true;
  $("tdb-panel").hidden = true;
  $("tdb-panel").dataset.html = "";
  tdbShowRange(null);
}
function tdbShowRange(t, preview = false) {
  const g = $("tdb-range");
  g.innerHTML = "";
  if (!t) return;
  const [x, y] = tdbS(...tdb.world.slots[t.slot]);
  el("circle", { cx: x, cy: y, r: t.stats.range, class: `tdb-range-circle${preview ? " preview" : ""}` }, g);
}
function tdbTowerPanel() {
  const t = tdb.selectedTower, d = TD_DEFENDERS[t.id], cost = tdbUpCost(t);
  const p = $("tdb-panel");
  const html = `<div class="tdb-panel-art rar-${d.rar}">${tdCreatureSvg(t.id)}</div>
    <div class="tdb-panel-info"><strong>${d.name}</strong> <span class="td-stars">${"★".repeat(t.stats.stars)}</span> · Nv. ${t.stats.level} · ${tdbDiamonds(t.up)}
      <div class="muted">⚔️ ${tdDmgText(t.id, t.stats.dmg)} · ⏱ ${t.stats.rate.toFixed(1)}/s · 🎯 ${Math.round(t.stats.range)}</div><div class="tdb-panel-desc">${d.desc}</div></div>
    <div class="tdb-panel-btns">
      ${cost != null ? `<button data-tp="up" ${tdb.mana < cost ? "disabled" : ""}>⬆ Potenciar · 🔮 ${cost}</button>`
        : !tdb.up5 && tdb.idle ? `<button data-tp="up5" ${tdb.mana < TD_UP5_COST ? "disabled" : ""} title="Totes les criatures d'aquest món, fins a ◆◆◆◆◆">◆5 per a totes · 🔮 ${fmtNum(TD_UP5_COST)}</button>` : `<button disabled>${"◆".repeat(t.up + 1)} Al màxim</button>`}
      <button class="secondary" data-tp="sell">♻ Retirar · +${Math.round(t.spent * TD_BATTLE.sellBack)} 🔮</button>
      <button class="secondary small" data-tp="close" aria-label="Tancar">✕</button></div>`;
  // només es torna a pintar si ha canviat (si es pinta a cada fotograma, els botons no reben el clic)
  if (p.dataset.html !== html) { p.innerHTML = html; p.dataset.html = html; }
}
function tdbClickMap(ev) {
  if (!tdb || tdb.over) return;
  const slotEl = ev.target.closest("[data-slot]");
  if (!slotEl) { tdbCloseBottom(); return; }
  const slot = Number(slotEl.dataset.slot), t = tdb.towers[slot];
  if (t) {
    tdbCloseBottom();
    tdb.selectedTower = t;
    tdbTowerPanel();
    $("tdb-panel").hidden = false;
    tdbShowRange(t);
    return;
  }
  if (tdb.pickSlot === slot) { tdbCloseBottom(); return; }
  tdbOpenPicker(slot);
}

// Bestiari dins del combat: les distraccions d'aquest món (les que ja has vist), amb a què són febles i contra què són fortes
function tdbBestiary() {
  const box = $("tdb-bestiary");
  if (!box.hidden) { box.hidden = true; return; }
  const src = tdb.world.base || tdb.world, ids = [];
  for (const t of [...tdWorldTypes(src), ...tdWorldBosses(src)]) {
    ids.push(t);
    const kid = TD_ENEMIES[t].splitInto || TD_ENEMIES[t].spawn?.type;
    if (kid) ids.push(kid);
  }
  const tag = (el, k) => el ? `${tdElemTag(el)} <span class="muted">×${String(k).replace(".", ",")}</span>` : `<span class="muted">—</span>`;
  box.innerHTML = `<div class="td-card tdb-best-card" role="dialog" aria-label="Bestiari del món"><button class="small secondary hub-card-close" data-best="close" aria-label="Tancar">✕</button>
    <h2>📖 Distraccions de ${src.name}</h2><div class="tdb-best-grid">${[...new Set(ids)].map(id => {
      const e = tdEnemy(id);
      if (!td.seen.includes(id)) return `<div class="tdb-best-item locked"><div class="tdb-best-art">${tdEnemySvg(TD_ENEMIES[id].art || id)}</div><strong>???</strong><span class="muted">Encara no l'has vista</span></div>`;
      return `<div class="tdb-best-item${e.boss ? " boss" : ""}"><div class="tdb-best-art">${tdEnemySvg(e.art || id)}</div><strong>${e.name}${e.boss ? ' <span class="tdb-best-boss">CAP</span>' : ""}</strong>
        <div><span class="tdb-best-k">Feble a</span> ${id === "algoritme" ? '<span class="muted">canvia (la icona de damunt)</span>' : tag(e.weak, TD_ELEM_WEAK)}</div>
        <div><span class="tdb-best-k">Forta contra</span> ${tag(e.strong, TD_ELEM_STRONG)}</div><p class="muted">${e.desc || ""}</p></div>`;
    }).join("")}</div></div>`;
  box.hidden = false;
}
// Estadística: quant de dany ha fet cada criatura en aquest món (des que el vas començar; es guarda amb l'onada)
function tdbStats(toggle = true) {
  const box = $("tdb-statsbox");
  if (toggle && !box.hidden) { box.hidden = true; return; }
  const rows = Object.entries(tdb.dmg || {}).filter(([id, v]) => TD_DEFENDERS[id] && v > 0).sort((a, b) => b[1] - a[1]);
  const total = rows.reduce((a, [, v]) => a + v, 0) || 1, top = rows[0]?.[1] || 1;
  const placed = id => Object.values(tdb.towers).filter(t => t.id === id).length;
  box.innerHTML = `<div class="td-card tdb-best-card tdb-stats-card" role="dialog" aria-label="Dany per criatura"><button class="small secondary hub-card-close" data-best="close" aria-label="Tancar">✕</button>
    <h2>📊 Dany en ${(tdb.world.base || tdb.world).name}</h2><p class="muted">Tot el dany que ha fet cada criatura des que vas començar el món (onada ${Math.max(1, tdb.wave)}).</p>
    ${rows.length ? `<ol class="tdb-stats-list">${rows.map(([id, v], i) => { const d = TD_DEFENDERS[id];
      return `<li class="rar-${d.rar}"><span class="tdb-stats-pos">${i + 1}</span><span class="tdb-stats-art">${tdCreatureSvg(id)}</span>
        <span class="tdb-stats-main"><span class="tdb-stats-name"><strong>${d.name}</strong>${placed(id) > 1 ? ` <span class="muted">×${placed(id)}</span>` : ""}</span>
        <span class="tdb-stats-bar"><i style="transform:scaleX(${(v / top).toFixed(3)})"></i></span></span>
        <span class="tdb-stats-num"><strong>${fmtNum(Math.round(v))}</strong><span class="muted">${Math.round(v / total * 100)} %</span></span></li>`; }).join("")}</ol>`
      : `<p class="muted">Encara cap criatura ha fet dany.</p>`}</div>`;
  box.hidden = false;
}
function initTdBattle() {
  $("tdb-statsbox").addEventListener("click", ev => { if (ev.target === ev.currentTarget || ev.target.closest('[data-best="close"]')) $("tdb-statsbox").hidden = true; });
  $("tdb-stats").addEventListener("click", () => tdbStats());
  $("tdb-bestiary").addEventListener("click", ev => { if (ev.target === ev.currentTarget || ev.target.closest('[data-best="close"]')) $("tdb-bestiary").hidden = true; });
  $("tdb-svg").addEventListener("click", tdbClickMap);
  $("tdb-deck").addEventListener("click", ev => {
    const sheet = ev.currentTarget.closest(".tdb-bottom");
    if (sheet.classList.contains("peek") && !ev.target.closest('[data-pick="close"]')) { sheet.classList.remove("peek"); return; } // amagat: el toc el torna a obrir
    if (ev.target.closest('[data-pick="close"]')) { tdbCloseBottom(); return; }
    if (ev.target.closest('[data-pick="peek"]')) { ev.currentTarget.closest(".tdb-bottom").classList.add("peek"); return; }
    if (ev.target.closest('[data-pick="up5"]')) { tdbBuyUp5(); tdbRenderDeck(); return; }
    if (ev.target.closest('[data-pick="nolim"]')) {
      if (tdb.nolim || !tdb.dbl || tdb.mana < TD_NOLIMIT_COST) return;
      tdb.mana -= TD_NOLIMIT_COST; tdb.nolim = true;
      toast("∞ Ja pots posar totes les criatures iguals que vulgues en aquest món", "good"); tdbRenderDeck(); tdbHud(); return;
    }
    if (ev.target.closest('[data-pick="dbl"]')) {
      if (tdb.dbl || tdb.mana < TD_LIMIT_DOUBLE_COST) return;
      tdb.mana -= TD_LIMIT_DOUBLE_COST; tdb.dbl = true;
      toast("✨ Límit de criatures iguals doblat en aquest món", "good"); tdbRenderDeck(); tdbHud(); return;
    }
    const c = ev.target.closest("[data-card], [data-place]");
    if (!c || tdb.pickSlot == null) return;
    const id = c.dataset.card || c.dataset.place;
    // primer toc: fitxa i previsualització; segon toc a la mateixa carta (o el botó): invocar
    if (c.dataset.card && tdb.pickId !== id) { tdbSelectCard(id); return; }
    if (tdbFull(id)) { toast(`Ja n'hi ha ${tdbLimit(id)} al mapa (el màxim de ${TD_RARITIES[TD_DEFENDERS[id].rar].name.toLowerCase()})`, "bad"); return; }
    if (tdb.mana < TD_DEFENDERS[id].cost) { toast("🔮 No tens prou maná", "bad"); return; }
    const slot = tdb.pickSlot;
    tdbCloseBottom();
    tdbPlace(slot, id);
  });
  $("tdb-panel").addEventListener("click", ev => {
    const b = ev.target.closest("[data-tp]");
    if (!b || !tdb.selectedTower) return;
    if (b.dataset.tp === "up") tdbUpgrade(tdb.selectedTower);
    if (b.dataset.tp === "up5") tdbBuyUp5();
    if (b.dataset.tp === "sell") tdbSell(tdb.selectedTower);
    if (b.dataset.tp === "close" || b.dataset.tp === "sell") tdbCloseBottom();
    else if (tdb.selectedTower) tdbShowRange(tdb.selectedTower);
  });
  $("tdb-next").addEventListener("click", () => {
    tdb.hold = false;
    tdbStartWave();
  });
  $("tdb-hold").addEventListener("click", () => { tdb.hold = !tdb.hold; tdbHud(); });
  $("tdb-best").addEventListener("click", tdbBestiary);
  // mentre es tria on posar una criatura, el full de baix s'amaga quan el ratolí passa pel mapa (o amb l'ull, al mòbil)
  const bottom = document.querySelector(".tdb-bottom");
  $("tdb-map").addEventListener("pointermove", ev => { if (ev.pointerType === "mouse" && !$("tdb-deck").hidden && !bottom.contains(ev.target)) bottom.classList.add("peek"); });
  bottom.addEventListener("pointerenter", () => bottom.classList.remove("peek"));
  $("tdb-speed").addEventListener("click", () => {
    const sp = tdbSpeeds();
    tdb.speed = sp[(sp.indexOf(tdb.speed) + 1) % sp.length] || 1;
    if (tdb.idle && tdRun((tdb.world.base || tdb.world).id).run) tdRun((tdb.world.base || tdb.world).id).run.speed = tdb.speed;
    tdbSpeedBtn();
  });
  // eixir: el combat dels mons de 100 onades continua sol (es veu pel portal de la sala)
  $("tdb-exit").addEventListener("click", () => tdCloseBattle());
  $("tdb-end-lobby").addEventListener("click", () => { if (tdb?.idle) { tdStopBattle(); tdOpenLobby(tdRoom); } else tdCloseBattle(); });
  $("tdb-end-retry").addEventListener("click", () => { const w = (tdb.world.base || tdb.world).id; if (tdb.idle) tdStopBattle(); else tdCloseBattle(false); tdOpenBattle(w); });
  // amb el joc amagat (una altra pestanya o finestra) el combat continua: el navegador para els fotogrames, així que
  // un rellotge el fa avançar a trossos (el temps real que ha passat). Si el navegador el congela del tot (mòbil
  // bloquejat), el temps que falta es guarda i després va més ràpid, com amb el joc tancat
  let hiddenTimer = 0;
  const hiddenTick = () => {
    const B = tdb;
    if (!B?.idle) return;
    const now = Date.now(), dt = Math.min(120, (now - (B.hiddenAt || now)) / 1000);
    B.hiddenAt = now;
    if (!B.over && !tdbViewing() && (B.started || B.wave > 0)) {
      let left = dt * B.speed * tdDevSpeed;
      while (left > 0 && tdb === B && !B.over) { const step = Math.min(left, 0.05); tdbUpdate(step); left -= step; }
    }
    if ((B.savedAt || 0) < now - 60000) { B.savedAt = now; td.idle = { world: (B.world.base || B.world).id, at: now }; tdSave(); }
  };
  document.addEventListener("visibilitychange", () => {
    clearInterval(hiddenTimer);
    if (!tdb?.idle) return;
    if (document.hidden) {
      tdb.hiddenAt = Date.now(); tdb.savedAt = Date.now();
      td.idle = { world: (tdb.world.base || tdb.world).id, at: Date.now() }; tdSave();
      hiddenTimer = setInterval(hiddenTick, 1000);
    } else if (tdb.hiddenAt) {
      if (Date.now() - tdb.hiddenAt > 5000) tdbOffline(tdb.hiddenAt); // congelat: el que falta, guardat
      tdb.last = performance.now(); tdb.hiddenAt = 0;
    }
  });
  addEventListener("pagehide", () => { if (tdb?.idle) { tdbBank(); td.idle = { world: (tdb.world.base || tdb.world).id, at: Date.now() }; tdSave(); } });
  setTimeout(() => { if (typeof tdResumeActive === "function") tdResumeActive(); }, 1200); // el món que estava en marxa continua
  // si es gira la pantalla, es torna a pintar el mapa
  let lastPortrait = null;
  addEventListener("resize", () => {
    if (!tdBattleOpen()) return;
    const p = innerWidth < innerHeight * 0.9;
    if (p !== lastPortrait && p !== tdb.portrait) { lastPortrait = p; tdbBuildView(); }
  });
}
