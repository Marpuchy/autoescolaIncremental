// ===== ESTUDI: BATALLA · les mecàniques dels mons 2-6 de la Metròpoli (402-406 i 502-506) =====
// Cada mecànica s'encén amb una propietat del món (lights, holos, scrap, blackout; el 6 les junta) i s'enganxa a:
// tdbMetroK (la velocitat de cada distracció, des de tdbSpeedMult), tdbMetroTick (cada fotograma, des de tdbUpdate) i
// tdbMetroEnemy (cada distracció, cada fotograma: les habilitats dels enemics i caps nous).
const tdbMW = () => tdb.world.base || tdb.world;
// ---- Món 6: la Torre central. layouts + floors: cada 10 onades es puja a la planta següent (un traçat nou, per ordre)
function tdbFloorUp() {
  const n = (tdb.world.base || tdb.world).layouts.length, i = tdb.world.layoutI || 0;
  tdbBuildView();
  const [cx, cy] = tdbS(...tdb.world.crystal);
  tdbNumber(cx - 300, cy - 200, i === n - 1 ? "🏙️ EL NUCLI DE LA TORRE" : `🛗 PLANTA ${i + 1}`, "#ffd23f", true);
  $("tdb-map")?.classList.remove("floorup"); void $("tdb-map")?.offsetWidth; $("tdb-map")?.classList.add("floorup");
}

// ---- (14/12) els semàfors i els anuncis són punts del mapa ([x, y, …]): valen per a tots els camins que hi passen (els
// mons tenen dues entrades, i la Torre canvia de camí a cada planta). tdbMetroPts: on cau cada punt de cada camí (la
// distància d per al camí i), o res si el camí no hi passa
function tdbMetroPts(list) {
  return list.map(([x, y]) => tdb.paths.map(P => { let best = null;
    for (let d = 0; d <= P.total; d += 4) { const [px, py] = P.at(d), q = Math.hypot(px - x, py - y); if (q < 9 && (!best || q < best.q)) best = { d, q }; }
    return best ? best.d : null; }));
}
function tdbMetroPrep() { // (es refà quan canvien els camins: tdbMetroRelines)
  const W = tdbMW();
  if (W.lights && !tdb.lightPts) tdb.lightPts = tdbMetroPts(W.lights);
  if (W.holos && !tdb.holoPts) tdb.holoPts = tdbMetroPts(W.holos);
}
function tdbMetroRelines() { tdb.lightPts = tdb.holoPts = null; $("tdb-lines")?.querySelectorAll(".tdb-lights, .tdb-holos").forEach(g => g.remove()); tdbMetroDraw(); }
// el que es veu des que s'obri el mapa (abans de la primera onada)
function tdbMetroDraw() {
  const W = tdbMW(); tdbMetroPrep();
  if (W.lights) tdbSemDraw();
  if (W.holos) tdbHolosDraw();
  if (W.blackout) { tdb.blackWas = undefined; tdbBlackDraw(tdbBlackOn()); }
}
// la direcció del camí al punt (per a girar la línia d'aturada)
function tdbMetroDir(i, j, pts) { const k = pts[i].findIndex(d => d != null), P = tdb.paths[k], d = pts[i][k]; const [x, y] = tdbS(...P.at(d)), [x2, y2] = tdbS(...P.at(Math.min(P.total, d + 4)));
  return { x, y, a: Math.atan2(y2 - y, x2 - x) * 180 / Math.PI, P, d }; }

// ---- Món 2: els Semàfors. lights: [x, y, cada, roig]: un semàfor a cada punt; en roig, les que arriben a la línia s'hi
// paren (i s'amunteguen); en verd, ixen de colp (més ràpides un moment). Les que tenen runRed se'l salten.
// (15/12) l'esprai de grafiti i el casc de bici: el roig dura més (tdb.redEx s)
const tdbRedEx = () => tdb.redEx ??= tdArtBonus("redLong");
function tdbLightRed(i, L) { const x = tdbRedEx(); return ((tdb.time + i * 1.7) % (L[2] + x)) < L[3] + x; }
function tdbLightsK(e) {
  const W = tdbMW();
  if (e.greenT > 0) return 1.25;
  if (e.def.runRed && !tdbRedLocked(e)) return 1 - Math.min(0.6, 0.3 * tdbRedEx()); // (dins del núvol del Narval radioactiu, no se'l salten) // (i les que se'l salten, més lentes)
  tdbMetroPrep();
  const pi = tdb.paths.indexOf(tdbP(e));
  for (let i = 0; i < W.lights.length; i++) {
    const d = tdb.lightPts[i]?.[pi];
    if (d != null && e.dist >= d - 46 && e.dist <= d && tdbLightRed(i, W.lights[i])) { e.atRed = true; return 0; }
  }
  if (e.atRed) { e.atRed = false; e.greenT = 1.1; }
  return 1;
}
function tdbSemDraw() {
  const W = tdbMW(); tdbMetroPrep();
  let g = $("tdb-lines").querySelector(".tdb-lights");
  if (!g) {
    g = el("g", { class: "tdb-lights" }, $("tdb-lines"));
    g.innerHTML = W.lights.map((L, i) => {
      if (!tdb.lightPts[i].some(d => d != null)) return ""; // (a la Torre, en aquesta planta no hi passa cap camí)
      const { x, y, a } = tdbMetroDir(i, 0, tdb.lightPts);
      return `<g class="tl" data-i="${i}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(0)})">
        <path d="M0 -36 V36" class="tl-stop"/><g transform="translate(-14 -58) rotate(${(-a).toFixed(0)})"><path d="M0 0 V34" class="tl-pole"/>
        <rect x="-11" y="-46" width="22" height="48" rx="6" class="tl-box"/><circle cx="0" cy="-34" r="6" class="tl-r"/><circle cx="0" cy="-20" r="6" class="tl-a"/><circle cx="0" cy="-6" r="6" class="tl-g"/></g></g>`;
    }).join("");
  }
  g.querySelectorAll(".tl").forEach(n => { const i = +n.dataset.i, L = W.lights[i], red = tdbLightRed(i, L), per = L[2] + tdbRedEx(), amber = !red && ((tdb.time + i * 1.7) % per) > per - 0.8;
    n.setAttribute("class", `tl ${red ? "red" : amber ? "amber" : "green"}`); });
}

// ---- Món 3: els Hologrames. holos: [x, y, cada]: anuncis hologràfics al costat del camí; cada «cada» segons en fan dos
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
  const W = tdbMW(); tdbMetroPrep();
  if ($("tdb-lines").querySelector(".tdb-holos")) return;
  const g = el("g", { class: "tdb-holos" }, $("tdb-lines"));
  g.innerHTML = W.holos.map((H, i) => { if (!tdb.holoPts[i].some(d => d != null)) return `<g class="hb"></g>`;
    const { x, y, a } = tdbMetroDir(i, 0, tdb.holoPts), r = (a - 90) * Math.PI / 180, bx = x + Math.cos(r) * 70, by = y + Math.sin(r) * 70;
    return `<g class="hb" transform="translate(${bx.toFixed(0)} ${by.toFixed(0)})"><path d="M0 0 V26" class="hb-pole"/><rect x="-34" y="-30" width="68" height="34" rx="4" class="hb-box"/>
      <path d="M-26 -20 H6 M-26 -12 H18 M-26 -4 H-2" class="hb-txt"/><circle cx="22" cy="-18" r="6" class="hb-dot"/>
      <path d="M0 4 L${(x - bx).toFixed(0)} ${(y - by).toFixed(0)}" class="hb-beam"/></g>`; }).join("");
}
function tdbHolosTick(dt) {
  const W = tdbMW();
  tdbHolosDraw();
  if (tdb.waveRunning) W.holos.forEach((H, i) => {
    tdb.holoT ||= []; if ((tdb.holoT[i] = (tdb.holoT[i] ?? H[2] * 0.5) - dt) > 0) return; tdb.holoT[i] = H[2];
    const k = tdb.holoPts[i].findIndex(d => d != null); if (k < 0) return;
    const real = tdb.enemies.filter(e => !e.def.fake && !e.def.boss), types = real.length ? real.map(e => e.type) : ["notificacio"];
    for (let j = 0; j < 2; j++) tdbHoloSpawn(types[Math.floor(Math.random() * types.length)], tdb.holoPts[i][k] - 30 + j * 60, tdb.paths[k]);
    const n = $("tdb-lines").querySelectorAll(".tdb-holos .hb")[i]; tdbRestart(n, "on");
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

// ---- Món 5: els Apagons. blackout: { every, start, dur, repeat, gens: [[x, y, r]] }: a les onades múltiples de «every»,
// apagada (comença als «start» s de l'onada, dura «dur» i torna cada «repeat»): el mapa es fa fosc i les criatures que no
// estan al costat d'un generador (dins del seu radi) no disparen. Els generadors són fixos i es veuen sempre.
function tdbBlackOn() {
  const B = tdbMW().blackout;
  if (!B || !tdb.waveRunning) return !!(tdb.forceBlackT > tdb.time);
  if (tdb.forceBlackT > tdb.time) return true;
  if (tdb.wave % B.every) return false;
  const t = tdb.time - (tdb.waveStartT ?? tdb.time), k = 1 + Math.min(0.6, tdb.genSlow ??= tdArtBonus("genSlow")); // (15/12) la pell de circuit i la de molsa urbana
  return t >= B.start * k && (t - B.start * k) % (B.repeat * k) < B.dur;
}
const tdbPowered = (x, y) => (tdbMW().blackout?.gens || []).some(([gx, gy, r]) => Math.hypot(x - gx, y - gy) <= r);
function tdbBlackDraw(on) {
  const B = tdbMW().blackout;
  let g = $("tdb-fx").querySelector(".tdb-black");
  if (!g) {
    const A = tdbS(-600, -400), Bq = tdbS(2200, 1400), id = "blk-mask"; // (al mòbil el mapa està girat: cantonades en qualsevol ordre)
    const x0 = Math.min(A[0], Bq[0]), y0 = Math.min(A[1], Bq[1]), x1 = Math.max(A[0], Bq[0]), y1 = Math.max(A[1], Bq[1]);
    const rS = (x, y, r) => { const [sx, sy] = tdbS(x, y), [ex, ey] = tdbS(x + r, y); return Math.hypot(ex - sx, ey - sy); };
    g = el("g", { class: "tdb-black" }, $("tdb-fx"));
    const holes = B.gens.map(([x, y, r]) => { const [sx, sy] = tdbS(x, y); return `<circle cx="${sx.toFixed(0)}" cy="${sy.toFixed(0)}" r="${rS(x, y, r).toFixed(0)}" fill="black"/>`; }).join("");
    g.innerHTML = `<defs><mask id="${id}"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="white"/>${holes}</mask></defs>
      <rect class="blk" x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" mask="url(#${id})"/>`;
    const gl = el("g", { class: "tdb-gens" }, $("tdb-lines"));
    gl.innerHTML = B.gens.map(([x, y, r]) => { const [sx, sy] = tdbS(x, y);
      return `<g transform="translate(${sx.toFixed(0)} ${sy.toFixed(0)})"><circle r="${rS(x, y, r).toFixed(0)}" class="gen-r"/><rect x="-20" y="-30" width="40" height="34" rx="5" class="gen-box"/>
        <path d="M2 -24 L-6 -10 H1 L-3 0 L8 -15 H1 Z" class="gen-bolt"/><circle cx="-12" cy="-22" r="2.4" class="gen-led"/></g>`; }).join("");
  }
  if (on !== tdb.blackWas) { tdb.blackWas = on; g.classList.toggle("on", on); $("tdb-lines").querySelector(".tdb-gens")?.classList.toggle("on", on);
    if (on) { const [cx, cy] = tdbS(...tdb.world.crystal); tdbNumber(cx - 200, cy - 120, "⚡ APAGADA", "#ffd23f", true); } }
}
function tdbBlackTick(dt) {
  const on = tdbBlackOn();
  tdbBlackDraw(on);
  for (const t of Object.values(tdb.towers)) {
    const off = on && !tdbPowered(...tdbTPos(t)) && !tdbMhPowered(t), sight = tdb.blackSight ??= tdArtBonus("blackSight"); // (15/12) amb la pell de neó o de cuques, veuen de prop
    t.blind = off && sight > 0 ? sight : 0;
    if (off && !t.blind && tdbFree(t)) t.sleepT = Math.max(t.sleepT || 0, 0.1);
    t.el?.classList.toggle("unpowered", off);
  }
  for (const e of tdb.enemies) if (e.def.thief) { // el Lladre de coure: a fosques no es veu (fora dels generadors)
    const sh = on && !tdbPowered(...tdbPos(e)); if (sh !== !!e.shadow) { e.shadow = sh; e.el?.classList.toggle("shadow", sh); }
  }
}

// el Guàrdia de seguretat: les del voltant reben menys mal (e.guarded, el mira tdbDamage)
function tdbGuardsTick(dt) {
  if ((tdb.guardT = (tdb.guardT || 0) - dt) > 0) return; tdb.guardT = 0.25;
  const G = tdb.enemies.filter(e => e.def.guard && !e.def.fake && e.hp > 0);
  for (const e of tdb.enemies) { const k = G.some(g => g !== e && tdbP(g) === tdbP(e) && Math.abs(g.dist - e.dist) <= g.def.guard.radius) ? G[0].def.guard.armor : 0;
    if (!!k !== !!e.guarded) e.el?.classList.toggle("guarded", !!k); e.guarded = k; }
}

// ---- cada fotograma
function tdbMetroTick(dt) {
  const W = tdbMW();
  if ($("tdb-lines")?.querySelector(".tdb-smart")) tdbSmartGone(); // (els semàfors de la Ciutat intel·ligent, si l'han venuda)
  if (W.lights) tdbSemDraw();
  if (W.holos) tdbHolosTick(dt);
  if (tdb.enemies.some(e => e.def.fake)) tdbFakesTick(dt);
  if (W.scrap || tdb.enemies.some(e => e.def.pile)) tdbPilesTick(dt);
  if (W.blackout || tdb.forceBlackT) tdbBlackTick(dt);
  if (tdb.enemies.some(e => e.def.guard) || tdb.guardT) tdbGuardsTick(dt);
}
// la velocitat (des de tdbSpeedMult)
function tdbMetroK(e) {
  const W = tdbMW(); let k = 1;
  if (W.lights) k *= tdbLightsK(e);
  if (e.def.thief && e.shadow) k *= e.def.thief.fast; // (el Lladre de coure, a fosques, corre més)
  if (e.def.pile) return 0; // (la ferralla, quieta)
  return k;
}
// cada distracció
function tdbMetroEnemy(e, d, dt) {
  if (e.greenT > 0) e.greenT -= dt;
  if (d.mirror || d.likes || d.magnet || d.shed || d.surge || d.night || d.lift) tdbMetroBosses(e, d, dt);
  // el Patinet elèctric: cada poc, una acceleració
  if (d.dash) { if ((e.dashT = (e.dashT ?? d.dash.every) - dt) <= 0) { e.dashT = d.dash.every; e.boostDash = d.dash.dur; } if (e.boostDash > 0) e.boostDash -= dt; }
  // l'Embús de l'hora punta: el clàxon empeny cap avant les del voltant
  if (d.honk && (e.honkT = (e.honkT || 0) + dt) >= d.honk.every) {
    e.honkT = 0; const [x, y] = tdbPos(e), [sx, sy] = tdbS(x, y);
    tdbFx("ring", sx, sy - e.size * 0.4, d.honk.color || "#ffb347", d.honk.radius); tdbNumber(sx, sy - e.size - 24, d.honk.say || "📯 pii-piiii!", d.honk.color || "#ffb347", true);
    for (const o of tdb.enemies) if (o !== e && o.hp > 0 && tdbP(o) === tdbP(e) && tdbDistTo(o, x, y) <= d.honk.radius) o.dist = Math.min(tdbP(o).total - 20, o.dist + d.honk.push);
  }
  // el Repartidor amb pressa: drecera, avança de colp
  if (d.shortcut && (e.cutT = (e.cutT || 0) + dt) >= d.shortcut.every) {
    e.cutT = 0; const [sx, sy] = tdbS(...tdbPos(e));
    tdbBurst("rafega", sx, sy - e.size * 0.4, 80, d.shortcut.color || "#4ab8ff"); e.dist = Math.min(tdbP(e).total - 60, e.dist + d.shortcut.jump);
    const [nx, ny] = tdbS(...tdbPos(e)); tdbNumber(nx, ny - e.size - 24, d.shortcut.say || "📦 drecera!", d.shortcut.color || "#4ab8ff", true);
  }
}
// (dins de tdbMetroEnemy) l'Algoritme de recomanacions i l'Influencer
function tdbMetroBosses(e, d, dt) {
  if (d.lift && (e.liftCd = (e.liftCd || 0) + dt) >= d.lift.every) { // l'Ascensor espatllat: puja (avança) i, mentre puja, no se li pot fer res
    e.liftCd = 0; e.liftT = tdb.time + d.lift.dur; /* (24/12: l'hora en què acaba, no un compte arrere: atordit no baixava i es quedava immortal) */ e.dist = Math.min(tdbP(e).total - 80, e.dist + d.lift.up); e.el?.classList.add("lifting"); setTimeout(() => e.el?.classList.remove("lifting"), d.lift.dur * 1000);
    const [sx, sy] = tdbS(...tdbPos(e)); tdbNumber(sx, sy - e.size - 24, "🛗 ding!", "#ffd23f", true);
  }
  if (d.surge && (e.surgeT = (e.surgeT || 0) + dt) >= d.surge.every) { // la Subestació avariada: una apagada de més
    e.surgeT = 0; tdb.forceBlackT = tdb.time + d.surge.dur; const [sx, sy] = tdbS(...tdbPos(e)); tdbNumber(sx, sy - e.size - 24, "💥 curtcircuit!", "#ffd23f", true);
  }
  if (d.night && (e.nightT = (e.nightT || 0) + dt) >= 0.5) { // la Nit sense llum: les criatures de prop (sense generador) s'apaguen
    e.nightT = 0; const [x, y] = tdbPos(e);
    for (const t of Object.values(tdb.towers)) { const [tx, ty] = tdbTPos(t); if (Math.hypot(tx - x, ty - y) <= d.night.radius && !tdbPowered(tx, ty) && tdbFree(t)) t.sleepT = Math.max(t.sleepT || 0, 0.6); }
  }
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
    tdbNumber(sx, sy - e.size - 24, `${d.likes.say || "❤"} ×${d.likes.hits}`, "#ff9ad8", true);
  }
}
const tdbMetroSpeed = e => (e.boostDash > 0 ? e.def.dash.mult : 1);
