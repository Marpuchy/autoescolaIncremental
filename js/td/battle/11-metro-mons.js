// ===== ESTUDI: BATALLA · les mecàniques dels mons 2-6 de la Metròpoli (402-406 i 502-506) =====
// Cada mecànica s'encén amb una propietat del món (lights, holos, scrap, blackout; el 6 les junta) i s'enganxa a:
// tdbMetroK (la velocitat de cada distracció, des de tdbSpeedMult), tdbMetroTick (cada fotograma, des de tdbUpdate) i
// tdbMetroEnemy (cada distracció, cada fotograma: les habilitats dels enemics i caps nous).
const tdbMW = () => tdb.world.base || tdb.world;
// la distància d del camí del món base, en el camí d'ara (a l'onada 50 el camí s'allarga pel principi)
function tdbMetroOff() { const W = tdb.world; if (W._mOff == null) W._mOff = W.base ? tdbPath(W.path).total - tdbPath(W.base.path).total : 0; return W._mOff; }

// ---- Món 2: els Semàfors. lights: [d, cada, roig]: un semàfor a la distància d; en roig, les que arriben a la línia
// s'hi paren (i s'amunteguen); en verd, ixen de colp (més ràpides un moment). Les que tenen runRed se'l salten.
function tdbLightRed(i, L) { return ((tdb.time + i * 1.7) % L[1]) < L[2]; }
function tdbLightsK(e) {
  const W = tdbMW();
  if (e.greenT > 0) return 1.25;
  if (e.def.runRed || tdb.paths.indexOf(tdbP(e)) > 0) return 1;
  const off = tdbMetroOff();
  for (let i = 0; i < W.lights.length; i++) {
    const L = W.lights[i], d = L[0] + off;
    if (e.dist >= d - 46 && e.dist <= d && tdbLightRed(i, L)) { e.atRed = true; return 0; }
  }
  if (e.atRed) { e.atRed = false; e.greenT = 1.1; }
  return 1;
}
function tdbSemDraw() {
  const W = tdbMW(), off = tdbMetroOff(), P = tdb.paths[0];
  let g = $("tdb-lines").querySelector(".tdb-lights");
  if (!g) {
    g = el("g", { class: "tdb-lights" }, $("tdb-lines"));
    g.innerHTML = W.lights.map((L, i) => {
      const d = L[0] + off, [x, y] = tdbS(...P.at(d)), [x2, y2] = tdbS(...P.at(d + 4)), a = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI;
      return `<g class="tl" data-i="${i}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(0)})">
        <path d="M0 -36 V36" class="tl-stop"/><g transform="translate(-14 -58) rotate(${(-a).toFixed(0)})"><path d="M0 0 V34" class="tl-pole"/>
        <rect x="-11" y="-46" width="22" height="48" rx="6" class="tl-box"/><circle cx="0" cy="-34" r="6" class="tl-r"/><circle cx="0" cy="-20" r="6" class="tl-a"/><circle cx="0" cy="-6" r="6" class="tl-g"/></g></g>`;
    }).join("");
  }
  g.querySelectorAll(".tl").forEach(n => { const i = +n.dataset.i, L = W.lights[i], red = tdbLightRed(i, L), amber = !red && ((tdb.time + i * 1.7) % L[1]) > L[1] - 0.8;
    n.setAttribute("class", `tl ${red ? "red" : amber ? "amber" : "green"}`); });
}

// ---- Món 3: els Hologrames. holos: [d, cada]: anuncis hologràfics al costat del camí; cada «cada» segons en fan dos
// distraccions falses (def.fake) a eixe punt del camí. Les criatures hi disparen (un colp i s'esvaïxen): tirs perduts.
// No donen res (ni maná, ni saber, ni ferralla), no lleven vides, no fan esperar l'onada i s'apaguen als 6 s.
function tdbHoloSpawn(type, d, P = tdb.paths[0], src = null) {
  const e = tdbSpawn(type, Math.max(0, Math.min(P.total - 90, d)), false, P);
  e.def = { ...e.def, fake: true, lives: 0, mana: 0, saber: 0, boss: false, giant: false }; e.hp = e.maxHp = 1; e.fakeT = 6;
  e.el.classList.add("holo"); e.el.classList.remove("boss");
  if (src) { e.size = src.size; e.el.querySelector("svg")?.setAttribute("opacity", "0.9"); }
  return e;
}
function tdbHolosDraw() {
  const W = tdbMW(), off = tdbMetroOff(), P = tdb.paths[0];
  if ($("tdb-lines").querySelector(".tdb-holos")) return;
  const g = el("g", { class: "tdb-holos" }, $("tdb-lines"));
  g.innerHTML = W.holos.map(([d], i) => { const [x, y] = tdbS(...P.at(d + off)), [x2, y2] = tdbS(...P.at(d + off + 4)), nx = -(y2 - y), ny = x2 - x, L = Math.hypot(nx, ny) || 1;
    const bx = x + nx / L * 70, by = y + ny / L * 70;
    return `<g class="hb" transform="translate(${bx.toFixed(0)} ${by.toFixed(0)})"><path d="M0 0 V26" class="hb-pole"/><rect x="-34" y="-30" width="68" height="34" rx="4" class="hb-box"/>
      <path d="M-26 -20 H6 M-26 -12 H18 M-26 -4 H-2" class="hb-txt"/><circle cx="22" cy="-18" r="6" class="hb-dot"/>
      <path d="M0 4 L${(x - bx).toFixed(0)} ${(y - by).toFixed(0)}" class="hb-beam"/></g>`; }).join("");
}
function tdbHolosTick(dt) {
  const W = tdbMW(), off = tdbMetroOff();
  tdbHolosDraw();
  if (tdb.waveRunning) W.holos.forEach(([d, every], i) => {
    tdb.holoT ||= []; if ((tdb.holoT[i] = (tdb.holoT[i] ?? every * 0.5) - dt) > 0) return; tdb.holoT[i] = every;
    const real = tdb.enemies.filter(e => !e.def.fake && !e.def.boss), types = real.length ? real.map(e => e.type) : ["notificacio"];
    for (let k = 0; k < 2; k++) tdbHoloSpawn(types[Math.floor(Math.random() * types.length)], d + off - 30 + k * 60);
    $("tdb-lines").querySelectorAll(".tdb-holos .hb")[i]?.classList.remove("on"); void $("tdb-lines").offsetWidth; $("tdb-lines").querySelectorAll(".tdb-holos .hb")[i]?.classList.add("on");
  });
}
// les falses s'apaguen soles (i quan s'acaba l'onada)
function tdbFakesTick(dt) {
  for (const e of [...tdb.enemies]) if (e.def.fake && ((e.fakeT -= dt) <= 0 || !tdb.waveRunning || e.dist > tdbP(e).total - 80)) tdbFakeOff(e);
}
function tdbFakeOff(e) { e.hp = 0; e.counted = true; e.el?.classList.add("holo-off"); const g = e.el; setTimeout(() => g?.remove(), 300); tdb.enemies = tdb.enemies.filter(o => o !== e); }

// ---- Món 4: la Ferralla que es reconstruïx. scrap: { dur, k }: cada distracció que mor (no els caps, ni les gegants, ni
// les falses, ni les que en són: noPile) deixa un munt de ferralla al camí (una «distracció» quieta, `ferralla`, amb
// def.pile: els tirs d'un a un no la veuen, tdbTargets; el mal en zona, sí). Si en «dur» segons no l'han trencada, es
// torna a muntar: ix un Robot de ferralla. El munt sí que fa esperar l'onada (o el trenques o es munta).
function tdbScrapDrop(e) {
  const d = e.def;
  if (d.boss || d.giant || d.fake || d.pile || d.noPile || e.kind === "giant") return;
  tdbScrapPile(tdbP(e), e.dist, e.maxHp);
}
function tdbScrapPile(P, dist, hp) {
  const S = tdbMW().scrap, p = tdbSpawn("ferralla", dist, false, P);
  p.hp = p.maxHp = Math.max(8, hp * S.k); p.pileT = S.dur; p.el.classList.add("pile");
  return p;
}
function tdbPilesTick(dt) {
  for (const p of [...tdb.enemies]) if (p.def.pile && p.hp > 0) {
    p.pileT -= dt;
    if (p.pileT < 1.2) p.el?.classList.add("shake");
    if (p.pileT <= 0) tdbPileRise(p);
  }
}
function tdbPileRise(p) { // es torna a muntar
  const [sx, sy] = tdbS(...tdbPos(p));
  tdbFakeOff(p); tdbBurst("rafega", sx, sy - 20, 50, "#e8c070");
  const r = tdbSpawn("robotferralla", p.dist, false, tdbP(p));
  tdbNumber(sx, sy - 60, "🔩 es munta!", "#e8c070", true);
  return r;
}

// ---- cada fotograma
function tdbMetroTick(dt) {
  const W = tdbMW();
  if (W.lights) tdbSemDraw();
  if (W.holos) tdbHolosTick(dt);
  if (tdb.enemies.some(e => e.def.fake)) tdbFakesTick(dt);
  if (W.scrap || tdb.enemies.some(e => e.def.pile)) tdbPilesTick(dt);
}
// la velocitat (des de tdbSpeedMult)
function tdbMetroK(e) {
  const W = tdbMW(); let k = 1;
  if (W.lights) k *= tdbLightsK(e);
  if (e.def.pile) return 0; // (la ferralla, quieta)
  return k;
}
// cada distracció
function tdbMetroEnemy(e, d, dt) {
  if (e.greenT > 0) e.greenT -= dt;
  if (d.mirror || d.likes || d.magnet || d.shed) tdbMetroBosses(e, d, dt);
  // el Patinet elèctric: cada poc, una acceleració
  if (d.dash) { if ((e.dashT = (e.dashT ?? d.dash.every) - dt) <= 0) { e.dashT = d.dash.every; e.boostDash = d.dash.dur; } if (e.boostDash > 0) e.boostDash -= dt; }
  // l'Embús de l'hora punta: el clàxon empeny cap avant les del voltant
  if (d.honk && (e.honkT = (e.honkT || 0) + dt) >= d.honk.every) {
    e.honkT = 0; const [x, y] = tdbPos(e), [sx, sy] = tdbS(x, y);
    tdbFx("ring", sx, sy - e.size * 0.4, "#ffb347", d.honk.radius); tdbNumber(sx, sy - e.size - 24, "📯 pii-piiii!", "#ffb347", true);
    for (const o of tdb.enemies) if (o !== e && o.hp > 0 && tdbP(o) === tdbP(e) && tdbDistTo(o, x, y) <= d.honk.radius) o.dist = Math.min(tdbP(o).total - 20, o.dist + d.honk.push);
  }
  // el Repartidor amb pressa: drecera, avança de colp
  if (d.shortcut && (e.cutT = (e.cutT || 0) + dt) >= d.shortcut.every) {
    e.cutT = 0; const [sx, sy] = tdbS(...tdbPos(e));
    tdbBurst("rafega", sx, sy - e.size * 0.4, 80, "#4ab8ff"); e.dist = Math.min(tdbP(e).total - 60, e.dist + d.shortcut.jump);
    const [nx, ny] = tdbS(...tdbPos(e)); tdbNumber(nx, ny - e.size - 24, "📦 drecera!", "#4ab8ff", true);
  }
}
// (dins de tdbMetroEnemy) l'Algoritme de recomanacions i l'Influencer
function tdbMetroBosses(e, d, dt) {
  if (d.magnet && (e.magT = (e.magT || 0) + dt) >= d.magnet.every) { // la Grua magnètica: la ferralla del voltant es munta ara mateix
    e.magT = 0; const [x, y] = tdbPos(e), [sx, sy] = tdbS(x, y); tdbFx("ring", sx, sy - e.size * 0.4, "#e8c070", d.magnet.radius); tdbNumber(sx, sy - e.size - 24, "🧲 imant!", "#e8c070", true);
    for (const p of tdb.enemies.filter(o => o.def.pile && o.hp > 0 && tdbDistTo(o, x, y) <= d.magnet.radius)) tdbPileRise(p);
  }
  if (d.shed) { // el Gòlem de ferralla: a cada quart de vida que perd, se'n desprenen munts de ferralla
    e.shedI ??= 0;
    while (e.shedI < d.shed.at.length && e.hp <= e.maxHp * d.shed.at[e.shedI]) { e.shedI++;
      for (let k = 0; k < d.shed.n; k++) tdbScrapPile(tdbP(e), Math.max(0, e.dist - 50 - k * 45), e.maxHp * 0.02);
      const [sx, sy] = tdbS(...tdbPos(e)); tdbNumber(sx, sy - e.size - 24, "🔩 es desfà!", "#e8c070", true); }
  }
  if (d.mirror && (e.mirT = (e.mirT || 0) + dt) >= d.mirror.every) { // l'Algoritme: et recomana més del mateix (còpies falses d'ell)
    e.mirT = 0; const [sx, sy] = tdbS(...tdbPos(e)); tdbNumber(sx, sy - e.size - 24, "▶ et pot interessar", "#c58cff", true);
    for (let k = 0; k < d.mirror.n; k++) tdbHoloSpawn(e.type, e.dist + (k ? 70 : -70), tdbP(e), e);
  }
  if (d.likes && (e.likeT = (e.likeT || 0) + dt) >= d.likes.every) { // l'Influencer: els likes el protegixen
    e.likeT = 0; const [sx, sy] = tdbS(...tdbPos(e)); e.shield = d.likes.hits;
    if (!e.el.querySelector(".tdb-shieldb")) e.el.insertAdjacentHTML("beforeend", `<g class="tdb-shieldb"><ellipse cy="${(-e.size * 0.45).toFixed(1)}" rx="${(e.size * 0.56).toFixed(1)}" ry="${(e.size * 0.56).toFixed(1)}" fill="#ff5ab0" opacity="0.12" stroke="#ff9ad8" stroke-width="3" stroke-dasharray="6 5"/></g>`);
    tdbNumber(sx, sy - e.size - 24, `❤ ×${d.likes.hits}`, "#ff9ad8", true);
  }
}
const tdbMetroSpeed = e => (e.boostDash > 0 ? e.def.dash.mult : 1);
