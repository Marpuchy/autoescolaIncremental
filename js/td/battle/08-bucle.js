// ===== ESTUDI: COMBAT · efectes, bucle, onades, pintar, selector i initTdBattle (un tros de js/td/battle/: l'ordre dels <script> importa) =====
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
  if (fx.childElementCount > tdbFxMax()) return;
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
// un fotograma (el crida tdbRun, finestra.js); torna false quan el combat ja no ha de continuar
function tdbLoop(now) {
  const B = tdb;
  if (!B || (!B.idle && $("td-battle").hidden)) return false; // els mons de 100 onades continuen encara que no es miren
  if (now < (B.stopUntil || 0)) { B.last = now; return; } // pausa d'impacte (mort d'un cap)
  tdbQTick(now, now - B.last);
  const dt = Math.min((now - B.last) / 1000, 0.1);
  B.last = now;
  if (!B.over && !tdbViewing() && !(document.hidden && !tdPipWin) && (B.started || B.wave > 0 || !B.idle || B.demo)) { // (amagat, l'avança el rellotge de visibilitychange)
    let speed = B.speed * tdDevSpeed * (now < (B.slowUntil || 0) ? B.slowK : 1); // (la càmera lenta en caure un cap, 09-celebra.js)
    if (B.bank > 0) { const extra = dt * speed * (TD_IDLE.offlineBoost - 1); B.bank = Math.max(0, B.bank - extra); speed *= TD_IDLE.offlineBoost; } // temps guardat
    let left = dt * speed;
    while (left > 0 && tdb === B && !B.over) { const step = Math.min(left, 0.05); tdbUpdate(step); left -= step; }
  }
  if (tdb !== B) return !!tdb;
  // pintar: cada fotograma si es mira el combat; pel portal, 6 vegades per segon; si no es veu, gens
  const seen = tdbSeen();
  document.body.classList.toggle("tdb-away", !seen);
  if (seen || (tdbPortalSeen() && now - (B.drawn || 0) > 160)) { B.drawn = now; tdbRender(); if (!seen) tdbPortalSnap(); }
}
function tdbUpdate(dt) {
  tdb.time += dt;
  if (tdb.blackoutT > 0 && (tdb.blackoutT -= dt) <= 0) $("tdb-svg")?.classList.remove("blackout");
  tdbBubbles(dt);
  tdbDarkUpdate(dt);
  tdbTideTick(dt); // (la marea del món 4)
  tdbVentTick(dt); // (les erupcions dels mons 5 i 6)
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
  if (tdb.escales?.length) for (const E of [...tdb.escales]) if (tdb.time > E.until || !tdb.towers[E.t.slot]) tdbEscalaOff(E); // (els trams de l'Escala mecànica s'acaben)
  if (tdbGlacOn()) tdbGlacTick(dt); // (les mecàniques dels mons de la Glacera i les seues criatures: 17-glacera.js)
  if ((tdb.world.base || tdb.world).metro) tdbMetroTick(dt); // (les mecàniques dels mons de la Metròpoli)
  tdbUqTick(dt); // (22/12) el que llancen les Úniques, i les coronetes del decret
  if (tdb.later?.length) tdbLaterTick(); // (14/12) el que ha de passar d'ací a uns segons de joc (el robatori del Mapatxe, les bales de ferralla)
  if (tdb.parc?.length) tdbParcTick(dt); // (les arrels, l'heura i les fulles daurades del parc)
  if (tdb.bigues?.length) tdbBiguesTick(); // (les bigues de la Grua torre, en tocar terra)
  if (tdb.bps?.length) tdbBreakpointsTick();
  if ((tdb.heatDrawT = (tdb.heatDrawT || 0) + dt) >= 0.5) { tdb.heatDrawT = 0; for (const t of Object.values(tdb.towers)) if (TD_DEFENDERS[t.id].role === "heat") tdbHeatDraw(t); } // (el Mapa de calor, damunt del camí)
  if (tdb.pings?.length) tdbPingsTick(); // (les respostes del Satèl·lit de ping) // (els breakpoints del Dron depurador)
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
      for (const o of tdb.enemies) if (o !== e && o.hp > 0 && !o.convertT && tdbDistTo(o, x, y) < 50) { touch++; tdbDamage(o, (e.vm ? e.vm.dps : 30) * dt, e.vm ? "buit" : "arca"); } // el compilat: dany de codi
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
    if (!(e.forgetT > 0)) tdbEnemyAbility(e, dt); // (la boira del Narval blanc: ha oblidat les habilitats)
    if (e.hooked) { // enganxat a l'ham: el fil el porta fins a la canya i, quan arriba, és pescat
      if ((e.hooked.left -= dt) <= 0) tdbCatch(e);
      continue;
    }
    if (e.stunT > 0 && !e.onIce) continue; // (damunt del gel, ni parades: patinen)
    if (e.revT > 0) e.revT -= dt; // A⁻¹: camina cap enrere
    e.dist += (e.revT > 0 ? -0.8 : 1) * e.def.speed * tdbSpeedMult(e) * (e.onIce ? TD_ICE.fast : e.slowMult * (e.skyT > 0 ? 1 - e.skySlow : 1)) * (tdb.rushT > 0 ? 1.35 : 1) * (1 - tdArtBonus("slowAll")) * dt;
    if (e.fineT > 0) e.fineT -= dt; // (la multa del Radar s'acaba)
    { const c = Math.floor(e.dist / 40); if (c !== e.heatC) { e.heatC = c; const k = `${tdb.paths.indexOf(tdbP(e))}:${c}`; (tdb.heat ||= new Map()).set(k, (tdb.heat.get(k) || 0) + 1); } } // (el Mapa de calor: el trànsit de cada tros)
    if (tdb.rewind && tdb.time - (e.histT ?? -9) >= 0.5) { e.histT = tdb.time; (e.hist ||= []).push([tdb.time, e.dist]); if (e.hist.length > 30) e.hist.shift(); } // (el Rellotge de la torre: on era cada mig segon)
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
      tdbCrystalHit();
      if (tdb.lives <= 0) { tdb.lives = 0; if (tdb.idle) tdbWaveLost(); else tdbFinish(false); return; }
    }
  }
  tdb.enemies = tdb.enemies.filter(e => e.hp > 0);
  if (tdb.rumors) tdb.rumors = tdb.rumors.filter(e => e.hp > 0);
  // criatures
  for (const t of Object.values(tdb.towers)) {
    if (!tdbFree(t)) { t.sleepT = 0; t.lagT = 0; } // (protegida per la Clínica de l'escull o immune, com l'Espiral àuria)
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
    if (t.realId && tdb.towers[t.clone?.slot] !== t.clone) tdbBessoPick(t); // (16/12) la que imitava el Bessó ja no hi és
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
    else if (TD_DEFENDERS[t.id].roam) tdbRoam(t, dt); // (la Metròpoli: el Dron depurador i el Satèl·lit de ping van volant pel mapa)
    if (TD_DEFENDERS[t.id].role === "sky") tdbSky(t, dt);
    if (TD_DEFENDERS[t.id].role === "capacitor") { tdbCapacitor(t, dt); continue; } // no dispara: es carrega
    if (TD_DEFENDERS[t.id].role === "filter") { tdbFilter(t, dt); continue; } // el Tauró balena: xucla, no tira
    if (TD_DEFENDERS[t.id].role === "biorock") { tdbBiorock(t, dt); continue; } // el Biorock: descàrrega a tot l'abast
    if (TD_DEFENDERS[t.id].role === "song") { tdbSong(t, dt); continue; } // el Santuari: el cant de la balena
    if (TD_DEFENDERS[t.id].role === "trap") { tdbLurk(t, dt); continue; } // l'Escórpora: gitada al camí
    if (TD_DEFENDERS[t.id].role === "walker") { tdbWalker(t, dt); continue; } // l'ós i el ROV: ixen a córrer pel camí
    if (TD_DEFENDERS[t.id].role === "cleaner") { tdbCleaner(t, dt); if (TD_DEFENDERS[t.id].mtT) tdbMhMetroTick(t, dt); continue; } // (la Farmàcia de guàrdia sí que llança: les càpsules) // l'Estació de neteja: no ataca, potencia
    if (TD_DEFENDERS[t.id].integral) tdbIntegrate(t, dt); // (l'Hipocamp i l'Espiral àuria)
    if (TD_DEFENDERS[t.id].role === "limit") { tdbLimitField(t, dt); if (t.scRegrow > 0) t.scRegrow -= dt; }
    if (TD_DEFENDERS[t.id].role === "async") tdbPromLights(t);
    if (TD_DEFENDERS[t.id].catch) tdbTryCatch(t, dt); // (el Cranc try/catch i el Cranc reial)
    if (TD_DEFENDERS[t.id].role === "observatory") tdbObserve(t);
    if (TD_DEFENDERS[t.id].role === "crowd") t.svg?.style.setProperty("--crowd", Math.min(1, tdb.enemies.length / 25).toFixed(2));
    if (TD_DEFENDERS[t.id].parcT) tdbParcTower(t, dt); // (les del parc: el cérvol nerviós, l'índex de l'aire, l'horta…)
    t.cd -= dt * tdbTideMult(t) * (t.lagT > 0 ? t.lagMult : 1) * (1 + tdbCleanBonus(t, "rate")) * (1 + (t.coolK || 0)) * (1 - (t.zeroK || 0)) * (t.llacR || 1); if (t.lagT > 0) t.lagT -= dt; // (el «lag» del Router caigut; la neteja, més de pressa)
    if (t.cd <= 0 && tdbFire(t)) t.cd = 1 / t.stats.rate;
    else if (t.cd < 0) t.cd = 0;
  }
  // projectils
  const speed0 = TD_BATTLE.projSpeed;
  for (const p of tdb.projs) {
    const speed = speed0 * (p.d.projSpeed || 1); // la sàmara baixa a poc a poc, girant
    if (p.dir) { // llança que travessa
      p.x += p.dir[0] * speed * dt; p.y += p.dir[1] * speed * dt; p.traveled += speed * dt;
      for (const e of tdb.enemies) if (tdbSeeable(e) && !p.hit.has(e.uid) && tdbDistTo(e, p.x, p.y) < 40) { p.hit.add(e.uid); tdbHit(p, e); }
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
    if (p.cable) { const c = p.cable; c.classList.add("back"); setTimeout(() => c.remove(), 260); } // (el cable del Braç robòtic: es recull)
  }
  tdb.projs = tdb.projs.filter(p => !p.done);
  // fi de l'onada
  if (tdb.waveRunning && !tdb.spawnQueue.length && !tdb.enemies.some(e => !e.def.fake)) tdbWaveDone(); // (els hologrames no fan esperar)
}
// Velocitat pròpia: els Reels sense escut corren; la data d'entrega va més ràpid com menys vida li queda
// Abisme: la corrent del tram on està (els trams es compten sobre el camí del món sense l'ampliació de l'onada 50)
// (món 6: currentsEnd, els trams compten des del final del camí, perquè valguen per a les dues entrades)
const tdbCurrentsOf = () => { const B = tdb.world.base || tdb.world; return B.currentsEnd || B.currents || null; };
function tdbCurrentIdx(e) {
  const B = tdb.world.base || tdb.world; if (!B.currentsEnd) return -1;
  const d = tdbP(e).total - e.dist; return B.currentsEnd.findIndex(([a, b]) => d >= a && d <= b);
}
function tdbCurrentAt(e) {
  const W = tdb.world, B = W.base || W;
  if (B.currentsEnd) { const i = tdbCurrentIdx(e); return i >= 0 ? B.currentsEnd[i][2] : 0; }
  const C = B.currents;
  if (!C) return 0;
  if (W._curOff == null) W._curOff = tdbPath(W.path).total - tdbPath((W.base || W).path).total;
  const d = e.dist - W._curOff, c = C.find(([a, b]) => d >= a && d <= b);
  return c ? c[2] : 0;
}
// el braç del ROV: dues barres articulades que s'estiren del morro fins a la presa i la pinça que s'hi tanca (w.armP)
function tdbRovArm(t) {
  const w = t.w, p = w.armP, e = w.grip?.e || w.armE;
  if (w.grip) w.armE = w.grip.e;
  if (!p || !e) { if (t.armEl) t.armEl.style.display = "none"; return; }
  if (!t.armEl?.isConnected) { t.armEl = el("g", { class: "tdb-rov-arm" }, $("tdb-fx"));
    t.armEl.innerHTML = `<path class="arm-o" fill="none" stroke="#0a1220" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path class="arm-i" fill="none" stroke="#9aa4b4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path class="arm-c" fill="none" stroke="#f2c200" stroke-width="1.6" stroke-dasharray="3 4"/><circle class="arm-j" r="4.5" fill="#ffd23f" stroke="#0a1220" stroke-width="2"/>
      <g class="arm-claw"><path class="jaw j1" d="M0 0 L10 -7 L17 -2" fill="none" stroke="#d8dee8" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path class="jaw j2" d="M0 0 L10 7 L17 2" fill="none" stroke="#d8dee8" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle r="3.6" fill="#ffd23f"/></g>`; }
  t.armEl.style.display = "";
  const [rx, ry0] = tdbS(w.x, w.y), ry = ry0 - 20, [ex, ey0] = tdbS(...tdbPos(e)), ey = ey0 - e.size * 0.4;
  const a0 = Math.atan2(ey - ry, ex - rx), sx = rx + Math.cos(a0) * 24, sy = ry + Math.sin(a0) * 24; // l'espatla, al morro
  const ease = 1 - (1 - p) ** 3, L = Math.hypot(ex - sx, ey - sy) - 8, cx = sx + Math.cos(a0) * L * ease, cy = sy + Math.sin(a0) * L * ease;
  const bend = Math.max(6, 26 * (1 - ease * 0.6)), mx = (sx + cx) / 2 - Math.sin(a0) * bend, my = (sy + cy) / 2 + Math.cos(a0) * bend; // el colze, doblegat
  const d = `M${sx.toFixed(1)} ${sy.toFixed(1)} L${mx.toFixed(1)} ${my.toFixed(1)} L${cx.toFixed(1)} ${cy.toFixed(1)}`;
  for (const q of t.armEl.querySelectorAll(".arm-o, .arm-i, .arm-c")) q.setAttribute("d", d);
  t.armEl.querySelector(".arm-j").setAttribute("transform", `translate(${mx.toFixed(1)} ${my.toFixed(1)})`);
  const open = w.grip && p >= 1 ? 0.15 : 1 - ease * 0.3; // oberta mentre s'estira, tancada en estrényer
  const c = t.armEl.querySelector(".arm-claw"); c.setAttribute("transform", `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${(a0 * 180 / Math.PI).toFixed(1)})`);
  c.querySelector(".j1").setAttribute("transform", `rotate(${(-28 * open).toFixed(1)})`); c.querySelector(".j2").setAttribute("transform", `rotate(${(28 * open).toFixed(1)})`);
}
// el Peix drac negre (07/12): el cos neda sempre (ones que corren per l'espiral) i el coll i el cap es giren cap on
// apunta (t.dracAim, en pantalla; un moment després de cada tret) o es gronxen quiets. φ va suau cap a l'objectiu.
// (30 vegades per segon com a molt; l'angle és el de pantalla)
function tdbDracAnim(t) {
  if (!t.svg) return;
  const now = performance.now(); if (now - (t.dracAt || 0) < 33) return; const step = Math.min(0.1, (now - (t.dracAt || now)) / 1000 || 0.033); t.dracAt = now;
  if (!t.dracEls?.head?.isConnected) t.dracEls = { body: [...t.svg.querySelectorAll(".db")], line: [...t.svg.querySelectorAll(".dbl")], fin: t.svg.querySelector(".dfin"), dots: t.svg.querySelector(".ddots"), dotsOff: t.svg.querySelector(".ddots-off"), head: t.svg.querySelector(".dhead") };
  const E = t.dracEls; if (!E.head) return;
  // (segueix la presa que té a l'abast abans i tot de disparar, perquè el raig isca del fil ja girat)
  if (TD_DEFENDERS[t.id].role === "dragon" && t.svg) { const all = tdbTargets(t, 99), e = all.find(o => o.dark) || all[0];
    if (e) { const [hx, hy] = tdbS(...tdbTPos(t)), [ex, ey] = tdbS(...tdbPos(e)); t.dracAim = { a: Math.atan2(ey - e.size * 0.4 - (hy - 80), ex - (hx - 15)) * 180 / Math.PI, until: tdb.time + 0.6 }; } }
  const T = (tdb.time || 0) + (t.slot || 0) * 1.7, aiming = t.dracAim && tdb.time < t.dracAim.until;
  // (07/12) si la presa és a la dreta, el dibuix es gira sencer (en espill, amb transició: .drac) i l'angle es mira en espill
  if (aiming) { const c = Math.cos(t.dracAim.a * Math.PI / 180); if (c > 0.25) t.dracRight = true; else if (c < -0.25) t.dracRight = false; }
  const fish = t.svg.querySelector(".drac"); if (fish && fish.dataset.r !== String(!!t.dracRight)) { fish.dataset.r = String(!!t.dracRight); fish.style.transform = t.dracRight ? "scaleX(-1)" : ""; }
  const want = aiming ? (t.dracRight ? 180 - t.dracAim.a : t.dracAim.a) : 186 + 8 * Math.sin(T * 0.7);
  const cur = t.dracPhi ?? 186, d = ((((want - cur) % 360) + 540) % 360) - 180; t.dracPhi = cur + d * Math.min(1, step * (aiming ? 9 : 2));
  const S = TD_DEFENDERS[t.id].special, charge = S ? (t.shots % S.every) / (S.every - 1) : 1; // (els fotòfors de l'esquena s'encenen amb la càrrega de l'especial)
  const P = TD_ART[t.id].pose(T, t.dracPhi, charge);
  for (const b of E.body) b.setAttribute("d", P.body);
  for (const b of E.line || []) b.setAttribute("d", P.line);
  E.fin?.setAttribute("d", P.fins); E.dots?.setAttribute("d", P.dots); E.dotsOff?.setAttribute("d", P.dotsOff); E.head.setAttribute("transform", P.head);
}
function tdbSpeedMult(e) {
  const d = e.forgetT > 0 ? tdbForgetDef(e) : e.def;
  let k = 1;
  if (d.shield && e.shield <= 0) k *= d.shield.rush;
  if (tdb.escales?.length) k *= tdbEscalaK(e);
  if ((tdb.world.base || tdb.world).metro) k *= tdbMetroK(e) * tdbMetroSpeed(e); // (la Metròpoli: els semàfors, el patinet…)
  if (e.fineT > 0) k *= e.fineK; // (la multa del Radar de velocitat) // (l'Escala mecànica: el tram en contra)
  if (d.deadline) k *= 1 + d.deadline.max * (1 - Math.max(0, e.hp) / e.maxHp);
  const cur = d.noCurrent ? 0 : tdbCurrentAt(e); // (l'Àncora perduda: les corrents no li fan res)
  if (cur) k *= d.drift ? Math.max(0.25, 1 + (cur - 1) * d.drift.mult) : cur; // la bossa de plàstic, el doble
  if (cur && d.currentRush) k *= d.currentRush; // el Vòrtex de dades: a les corrents, encara més
  if (e.oilT > 0) k *= tdEnemy("tacaoli").oil.mult;
  if (e.boostT > 0) k *= tdEnemy("bombona").blast.mult; // l'esclat de la Bombona
  if (tdb.bruts?.length) k *= tdbBrutK(e); // la neu bruta del Sutge
  if (d.roda) k *= 1 + d.roda.speed * tdbRoda(e); // L'Efecte bola de neu
  if (e.nada) k *= TD_PRIM.nada; // a l'aigua gelada del Gel prim
  if (d.recta) k *= e.rectaK || 1; // la Moto de neu, a les rectes
  if (e.gripUntil > tdb.time) k *= e.gripSlow; // la pinça del ROV
  if (d.darkRush && e.dark) k *= d.darkRush; // el Senyal fantasma, a les fosques
  if (e.hideT > 0) k *= d.hermit.slow; // el Cranc ermità, dins de la closca
  if (tdb.slicks?.length && !d.slick) { for (const sl of tdb.slicks) if (sl.P === tdbP(e) && Math.abs(e.dist - sl.d) < sl.len / 2) { k *= sl.mult; break; } } // el petroli del Vessament
  if (tdb.rumors?.length && !d.rumor) { // el Rumor (l'escarabat piloter): les del voltant van més de pressa
    const [x, y] = tdbPos(e);
    for (const r of tdb.rumors) if (r.hp > 0 && !r.convertT && !(r.forgetT > 0) && tdbDistTo(r, x, y) <= r.def.rumor.radius) { k *= r.def.rumor.mult; break; }
  }
  return k;
}
function tdbEnemyAbility(e, dt) {
  const d = e.def;
  if (d.xmas) tdXmasFace(e, dt); // (els joguets miren cap on van: nadal-mon.js)
  if (d.fake) return; // (els hologrames de la Metròpoli només són la imatge: cap habilitat)
  if (d.sleep && !tdHasArtifact("auriculars")) {
    e.abilityT += dt;
    if (e.abilityT >= d.sleep.every) {
      e.abilityT = 0;
      const [x, y] = tdbPos(e);
      const t = Object.values(tdb.towers).filter(tdbFree).map(t => [t, Math.hypot(tdb.world.slots[t.slot][0] - x, tdb.world.slots[t.slot][1] - y)])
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
  const near = (r) => { const [x, y] = tdbPos(e); return Object.values(tdb.towers).filter(tdbFree).map(t => [t, Math.hypot(tdb.world.slots[t.slot][0] - x, tdb.world.slots[t.slot][1] - y)]).filter(([, dd]) => dd < r); };
  if (d.spark) { // el Cable trencat: espurnes que deixen parades les criatures de prop
    e.sparkT = (e.sparkT || 0) + dt;
    if (e.sparkT >= d.spark.every) { e.sparkT = 0; const [sx, sy] = tdbS(...tdbPos(e)); tdbFx("ring", sx, sy - e.size * 0.3, "#ffe27a", d.spark.radius);
      for (const [t] of near(d.spark.radius)) { t.sleepT = Math.max(t.sleepT, d.spark.dur); tdbFx("pop", ...tdbS(...tdb.world.slots[t.slot]), "#ffe27a"); } }
  }
  tdbGlacEnemy(e, d, dt); // (17-glacera.js)
  tdbMetroEnemy(e, d, dt); // (els enemics i caps dels mons 2-6 de la Metròpoli, 11-metro-mons.js)
  if (d.static) { // el Televisor de tub: fa neu i les criatures de prop es queden enceguides (no disparen)
    e.staticT = (e.staticT || 0) + dt;
    if (e.staticT >= d.static.every) { e.staticT = 0; const [sx, sy] = tdbS(...tdbPos(e)); tdbFx("ring", sx, sy - e.size * 0.4, "#d8dde6", d.static.radius);
      tdbNumber(sx, sy - e.size - 24, "📺 neu", "#d8dde6");
      for (const [t] of near(d.static.radius)) { t.sleepT = Math.max(t.sleepT, d.static.dur); t.el?.classList.add("tvstatic"); setTimeout(() => t.el?.classList.remove("tvstatic"), d.static.dur * 1000); } }
  }
  if (d.needy) { // el Tamagotchi oblidat: si fa estona que no li pegues, creix i guanya vida
    const N = d.needy; e.hitAt ??= tdb.time;
    if (tdb.time - e.hitAt >= N.after && (e.growK || 1) < N.max && (e.needT = (e.needT || 0) + dt) >= N.every) {
      e.needT = 0; const k = Math.min(N.max, (e.growK || 1) * (1 + N.grow)), r = k / (e.growK || 1); e.growK = k;
      e.maxHp *= r; e.hp *= r; tdbGrowArt(e, k);
      const [sx, sy] = tdbS(...tdbPos(e)); tdbNumber(sx, sy - e.size * k - 20, "💔 fes-me cas!", "#ff9ad8");
    }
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
  if (d.hermit) { // el Cranc ermità (i l'Ermità del Silenci): cada poc es fica a la closca
    if (e.hideT > 0) { if ((e.hideT -= dt) <= 0) e.el?.classList.remove("hide"); }
    else if ((e.hermT = (e.hermT || 0) + dt) >= d.hermit.every) { e.hermT = 0; e.hideT = d.hermit.dur; e.el?.classList.add("hide"); }
  }
  if (d.stain) { // la Taca de quitrà: taca les criatures per on passa (disparen més a poc a poc, com amb el «lag»)
    for (const [t] of near(d.stain.radius)) if (tdb.time - (t.stainAt || -99) >= d.stain.cd && !(t.protectUntil > tdb.time)) {
      t.stainAt = tdb.time; t.lagT = d.stain.dur; t.lagMult = d.stain.mult; t.el?.classList.add("stained"); setTimeout(() => t.el?.classList.remove("stained"), d.stain.dur * 1000);
      const [sx, sy] = tdbS(...tdb.world.slots[t.slot]); tdbNumber(sx, sy - 70, d.stain.txt || "🛢️ tacada", d.stain.col || "#3a3a3a"); }
  }
  if (d.eruptCall) { // el Silenci, la Reina de la Marea Negra: fan entrar en erupció totes les fumaroles
    const V = tdbVentsOf(); if (V && (e.ecT = (e.ecT || 0) + dt) >= d.eruptCall.every) { e.ecT = 0; tdb.ventForceT = V.on; } }
  if (d.loop) { // el Bucle infinit: en entrar en una corrent a favor, fa una volta enrere (una vegada per corrent)
    const ci = tdbCurrentIdx(e), C = ci >= 0 && tdbCurrentsOf()[ci];
    if (C && C[2] > 1 && !(e.loops ||= new Set()).has(ci)) { e.loops.add(ci); e.revT = d.loop.back; tdbRestart(e.el, "warped"); const [sx, sy] = tdbS(...tdbPos(e)); tdbNumber(sx, sy - e.size - 20, "🔁", "#7fe8ff"); } }
  if (d.tideFlip) { // el Mareògraf trencat: gira la marea
    if ((e.tfT = (e.tfT || 0) + dt) >= d.tideFlip.every) { e.tfT = 0; tdb.tideFlip = !tdb.tideFlip; }
  }
  if (d.slick) { // el Vessament: va deixant petroli al camí
    if ((e.skT = (e.skT || 0) + dt) >= d.slick.every) { e.skT = 0; (tdb.slicks ||= []).push({ P: tdbP(e), d: e.dist, len: d.slick.len, mult: d.slick.mult, until: tdb.time + d.slick.dur }); tdbSlicksDraw(); }
  }
  if (d.tideHeal && tdb.tideHigh) e.hp = Math.min(e.maxHp, e.hp + e.maxHp * d.tideHeal.pct * dt); // la Tortuga d'escombraries, amb la marea alta
  if (d.lag) { // el Router caigut: «lag», les criatures de prop disparen a la meitat de ritme
    e.lagE = (e.lagE || 0) + dt;
    if (e.lagE >= d.lag.every) { e.lagE = 0; const [sx, sy] = tdbS(...tdbPos(e)); tdbFx("ring", sx, sy - e.size * 0.3, d.heat ? "#ff8a3a" : "#7fd1ff", d.lag.radius);
      for (const [t] of near(d.lag.radius)) { t.lagT = d.lag.dur; t.lagMult = d.lag.mult; t.el?.classList.add("lagged"); setTimeout(() => t.el?.classList.remove("lagged"), d.lag.dur * 1000); } }
  }
  if (d.crust && !(e.shield > 0)) { // l'Escòria: en passar per una fumarola, es cobrix de crosta (una vegada per fumarola)
    const k = tdbNearVent(e, d.crust.radius); if (k >= 0 && e.crustAt !== k) { e.crustAt = k; tdbCrust(e, d.crust.hits); } }
  if (d.bubbleShield) { // la Fumarola del Silenci: embolica les del voltant en una bombolla que para un colp
    e.bsT = (e.bsT || 0) + dt;
    if (e.bsT >= d.bubbleShield.every) { e.bsT = 0; const [x, y] = tdbPos(e);
      tdb.enemies.filter(o => o !== e && o.hp > 0 && !(o.shield > 0) && tdbDistTo(o, x, y) <= d.bubbleShield.radius).slice(0, d.bubbleShield.n).forEach(o => {
        if (d.bubbleShield.crust) { tdbCrust(o, d.bubbleShield.crust); return; } // (el Fumador negre: crosta en lloc de bombolla)
        o.shield = 1; const s2 = o.size; o.el?.insertAdjacentHTML("beforeend", `<g class="tdb-shieldb bubble"><ellipse cy="${(-s2 * 0.45).toFixed(1)}" rx="${(s2 * 0.6).toFixed(1)}" ry="${(s2 * 0.6).toFixed(1)}" fill="#bff4ff" opacity="0.18" stroke="#e6fbff" stroke-width="3"/><circle cx="${(-s2 * 0.2).toFixed(1)}" cy="${(-s2 * 0.75).toFixed(1)}" r="${(s2 * 0.08).toFixed(1)}" fill="#fff" opacity="0.8"/></g>`); }); }
  }
  if (d.healPct) { // l'Illa de plàstic: les del voltant recuperen vida
    const [x, y] = tdbPos(e);
    for (const o of tdb.enemies) if (o !== e && o.hp > 0 && !o.convertT && !(d.healPct.others && o.type === e.type) && tdbDistTo(o, x, y) < d.healPct.radius) o.hp = Math.min(o.maxHp, o.hp + o.maxHp * d.healPct.pct * dt);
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
    for (const o of tdb.enemies) if (o.hp > 0 && !o.convertT && tdbDistTo(o, x, y) < d.heal.radius) o.hp = Math.min(o.maxHp, o.hp + d.heal.hps * dt);
  }
  if (d.rush) {
    e.abilityT += dt;
    if (e.abilityT >= d.rush.every) { e.abilityT = 0; tdb.rushT = d.rush.dur; }
  }
  // pestanyes / formiga reina: en va deixant de menudes darrere, pel mateix camí
  if (d.spawn && (e.spawned || 0) < d.spawn.max) {
    e.spawnT = (e.spawnT || 0) + dt;
    if (d.spawn.darkOnly && !e.dark) e.spawnT = 0; // (la Glitch mare: només es trenca a fosques)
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
      tdbRestart(e.el, "warped");
    }
  }
  // Ransomware / processionària: xifra una criatura a l'atzar (fins que perd un 20 % de vida; llavors, una altra)
  if (d.lock && !Object.values(tdb.towers).some(t => t.lock?.uid === e.uid)) {
    e.lockT = (e.lockT || 0) + dt;
    const pool = Object.values(tdb.towers).filter(t => !t.lock && tdbFree(t));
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
  const els = Object.keys(TD_ELEMENTS).filter(k => !TD_ELEMENTS[k].always && !TD_ELEMENTS[k].later);
  const pick = not => { const o = els.filter(k => !not.includes(k)); return o[Math.floor(Math.random() * o.length)]; };
  const weak = pick([e.def.weak]), strong = pick([weak, e.def.strong]);
  e.def = { ...e.def, weak, strong };
  const E = TD_ELEMENTS[weak];
  let tag = e.el.querySelector(".tdb-shift");
  if (!tag) tag = el("g", { class: "tdb-shift" }, e.el);
  tag.innerHTML = `<g class="tdb-shift-in" transform="translate(${(e.size * 0.42).toFixed(0)} ${(-e.size * 0.82).toFixed(0)})"><circle r="21" fill="#0b0f17" stroke="${E.color}" stroke-width="3"/>
    <text y="7" text-anchor="middle" font-size="22">${E.icon}</text><title>Ara és feble a ${E.name} i forta contra ${TD_ELEMENTS[strong].name}</title></g>`;
  e.el.style.setProperty("--shift", E.color);
  tdbRestart(e.el, "shifted");
}

// ---------------------------------------------------------------- onades
function tdbStartWave() {
  if (tdb.over || tdb.waveRunning || tdb.wave >= tdbWaveCount()) return;
  const id = (tdb.world.base || tdb.world).id;
  // passada l'onada 50, el mapa s'amplia: un tros de camí nou i 4 buits més (les criatures es queden on eren)
  if (tdb.idle && tdb.wave >= TD_IDLE.extAt && tdb.world.ext && !tdb.world.extended && !(tdb.world.base || tdb.world).layouts) {
    tdb.world = tdWorldExtended(tdb.world);
    tdb.paths = tdbCamins(tdb.world);
    tdbBuildView();
    tdbRelines();
    if (!$("td-battle").hidden) toast("🗺️ El mapa s'amplia: camí més llarg i 4 buits nous", "good");
  }
  // món 6: cada 10 onades el camí canvia al de l'altre traçat
  const L0 = (tdb.world.base || tdb.world).layouts;
  // a l'onada 11, 21, 31…: un traçat nou a l'atzar (a la Torre, la planta de dalt; ja al nucli, cap)
  const turn = L0 && tdb.idle && tdb.wave > 0 && tdb.wave % 10 === 0 && !((tdb.world.base || tdb.world).floors && (tdb.world.layoutI || 0) >= L0.length - 1);
  const nw = L0 && tdb.idle ? tdWorldForWave(tdb.world, tdb.wave + 1, turn ? tdLayoutPick(tdb.world, tdb.world.layoutI || 0) : tdb.world.layoutI || 0) : tdb.world;
  if (L0 && nw.extended && !tdb.world.extended && !turn) { // a la 51 sense canvi de traçat: només s'amplia
    tdb.world = nw; tdb.paths = tdbCamins(tdb.world); tdbBuildView(); tdbRelines();
    if (!$("td-battle").hidden) toast("🗺️ El mapa s'amplia: camí més llarg i 4 buits nous", "good");
  } else if (L0 && turn) {
    tdb.world = nw;
    tdb.paths = tdbCamins(tdb.world);
    tdbRelines();
    if ($("td-battle").hidden) tdbBuildView();
    else if ((tdb.world.base || tdb.world).floors) tdbFloorUp(); // (la Torre: es puja a la planta següent)
    else tdbStorm(); // una tempesta d'arena (de papers, al TFG) tapa la pantalla i, quan s'esvaix, el camí ja és l'altre
  }
  tdb.wave++;
  for (const t of Object.values(tdb.towers)) if (TD_DEFENDERS[t.realId || t.id].role === "besso") tdbBessoPick(t); // (el Bessó digital torna a triar cada onada)
  tdb.waveStartT = tdb.time; // (els apagons de la Metròpoli compten des d'ací)
  tdbParcWave(); // (el parc: la collita de l'horta, les arrels i l'heura creixen)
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
  tdbBanner(`Onada ${tdb.wave}${tdb.idle ? ` / ${tdbWaveCount()}` : ""}`);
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
  if (typeof tdSuitCheer === "function") tdSuitCheer(); // (el vestit de Nadal)
  if (n >= tdbWaveCount()) { tdbLevelCelebrate(P => tdbFinish(true, false, P)); return; } // (el premi, amb la seua animació, l'obri el jugador: tdbEndPrize)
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
  tdbDespres(() => { if (tdb === B && !B.ended) { B.ended = true; tdbFinish(false); } }, 1500);
}
function tdbFinish(won, quiet = false, prize = null) {
  tdb.over = true; tdb.won = won;
  const id = (tdb.world.base || tdb.world).id;
  const news = []; // (el que es desbloqueja: s'ensenya al final amb el premi, i no en un avís que se'n va sol)
  if (won) {
    tdb.saber += TD_BATTLE.worldBonusSaber;
    tdRun(id).clears++;
    if (tdb.idle && (id === 6 || id === 106) && tdRun(id).clears === 1) {
      news.push("👥 Desbloquejat: un 7é buit a l'equip d'aquesta sala (al grimori)");
      if (tdLoan2Open()) news.push("🤝 Desbloquejat: el segon buit de préstec (al correu de la sala)");
    }
    if (tdb.idle && (id === 406 || id === 506) && tdRun(id).clears === 1 && tdCrysUnlock(tdb.world.mode)) // (16/12) el món 6 de la Metròpoli
      news.push(`💎 Desbloquejat: el cristall és el mateix a tots els planetes (el millor de cada millora), cada millora pot pujar 30 nivells més i a l'equip hi caben ${tdTeamMax(tdb.world.mode)} criatures a tots els planetes · +${fmtNum(TD_CRYS_SABER)} de saber`);
    if (tdb.idle && (id === 5 || id === 105) && tdRun(id).clears === 1) news.push(`∞ Desbloquejat: als combats d'aquesta sala, després del ×2, pots pagar ${fmtNum(TD_NOLIMIT_COST)} de maná per a posar totes les criatures iguals que vulgues`);
    if (tdb.idle && (id === 606 || id === 706) && tdRun(id).clears === 1) news.push("👕 Desbloquejat: l'armari d'aparença. A l'estudiant, tria què es veu; el que portes a l'equip dona l'efecte encara que no es veja"); // (24/12)
    // onada 100: la recepta (o la pedra) de Matrícula d'Honor del món
    if (tdb.idle) for (const [k, F] of Object.entries(TD_FORGE)) if (F.world === id) {
      if (!td.forge.includes(k)) { td.forge.push(k); news.push("Ves a l'altar → Fusió"); }
      else if (td.owned[k]) { // ja la tens: una còpia més (una còpia per estrela)
        const r = tdGrant(k);
        news.push(r.saber ? `🎓 ${TD_DEFENDERS[k].name} ja té ★5: +${fmtNum(r.saber)} de saber` : `🎓 Còpia de ${TD_DEFENDERS[k].name}${tdCanAscend(k) ? ": ja pots pujar-la d'estrela al grimori" : ""}`);
      }
    }
  }
  const saber = Math.round(tdb.saber) + (tdb.saberTotal || 0);
  td.saber += Math.round(tdb.saber);
  tdb.saber = 0;
  if (tdb.idle) { delete tdRun(id).run; td.idle = { world: 0, at: 0 }; } // món acabat: la pròxima vegada, des de zero
  tdSave();
  if (quiet) { news.forEach(t => toast(t, "good")); return; }
  tdb.end = { saber, prize, news, wait: !!(won && prize && tdb.lastKill && !matchMedia("(prefers-reduced-motion: reduce)").matches) };
  tdbEndCard();
  if (tdb.idle && $("td-battle").hidden) { toast(`🏆 Has acabat les ${tdbWaveCount()} onades de «${tdb.world.name}»!`, "good"); return; }
  const B = tdb; if (!won) $("tdb-end").hidden = false; else tdbDespres(() => { if (tdb === B && !$("td-battle").hidden) $("tdb-end").hidden = false; }, 700); // (que es veja caure l'última)
}
// La targeta del final. Amb un premi per arreplegar (end.wait), primer només el botó del premi; després de l'animació, tota
let tdbEndBack = "";
function tdbEndCard() {
  const { saber, prize, news, wait } = tdb.end, back = $("tdb-end-lobby");
  tdbEndBack ||= back.textContent;
  $("tdb-end-title").textContent = tdb.won ? "🏆 Món superat!" : "💥 El cristall s'ha trencat";
  back.textContent = wait ? "🎁 Arreplegar el premi" : tdbEndBack; $("tdb-end-retry").hidden = wait;
  const res = `<p>Has arribat a l'onada <strong>${tdb.wave} / ${tdbWaveCount()}</strong> i has eliminat <strong>${tdb.kills}</strong> distraccions.</p>`;
  $("tdb-end-body").innerHTML = wait ? `${res}<p>El premi t'espera: obri'l quan vulgues.</p>` : `${prize ? `<div class="tdb-end-prize"><span class="tdb-end-prize-icon">${prize.icon}</span><span>${prize.name}</span></div>` : ""}${news.map(t => `<p>${t}</p>`).join("")}${res}
    <p class="tdb-end-saber">✨ +${fmtNum(saber)} de saber</p>
    ${tdb.artifactsWon.map(id => `<p>${TD_ARTIFACTS[id].icon} ${TD_ARTIFACTS[id].name} (nivell ${td.artifacts[id]})</p>`).join("")}
    <p class="muted">Amb el saber pots pujar de nivell les criatures al grimori.</p>`;
}
// el botó del premi: s'amaga la targeta, ix l'animació i torna la targeta amb el premi. Torna true si n'hi havia un
function tdbEndPrize() {
  if (!tdb?.end?.wait) return false;
  if (tdb.end.busy) return true;
  const B = tdb; B.end.busy = true; $("tdb-end").hidden = true;
  tdbPrizeShow(B.end.prize, () => { B.end.wait = false; tdbEndCard(); $("tdb-end").hidden = false; $("tdb-end-lobby").focus({ preventScroll: true }); });
  return true;
}

// ---------------------------------------------------------------- pintar
// una classe que depén de l'estat, mirada a cada fotograma: només es toca el DOM quan canvia
function tdbFlag(o, n, cls, on) { const F = o.flags ||= {}; on = !!on; if (F[cls] === on && F["_" + cls] === n) return; F[cls] = on; F["_" + cls] = n; n.classList.toggle(cls, on); }
function tdbRender() {
  tdbLightsDraw();
  for (const e of tdb.enemies) {
    const [x, y] = tdbS(...tdbPos(e));
    e.el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    if (e.hp !== e.hpDrawn) { e.hpDrawn = e.hp; e.hpBar.setAttribute("width", Math.max(0, 50 * e.hp / e.maxHp).toFixed(1)); }
    // si la barra de vida (i la icona de l'Algoritme) quedaria fora per dalt, va davall dels peus
    const low = y - e.size - 16 < 0;
    if (low !== e.barLow) {
      e.barLow = low;
      e.hpBar.parentNode.setAttribute("transform", `translate(0 ${low ? 14 : -e.size - 10})`);
      e.el.classList.toggle("bar-low", low);
    }
    tdbFlag(e, e.el, "stealth", !!e.def.stealth && e.dist < e.def.stealth * tdbP(e).total);
    tdbFlag(e, e.el, "stunned", e.stunT > 0);
    tdbFlag(e, e.el, "poisoned", !!e.poison && e.dotT > 0);
    if (e.trapped && e.stunT <= 0) tdbUntrap(e);
    tdbFlag(e, e.el, "trapped", !!e.trapped);
    tdbFlag(e, e.el, "slowed", e.slowT > 0);
    tdbFlag(e, e.el, "rushed", tdb.rushT > 0);
  }
  if (tdb.hooks?.length) tdbHooksDraw();
  for (const p of tdb.projs) {
    const [x, y] = tdbS(p.x, p.y);
    const ang = p.dir ? Math.atan2(p.dir[1], p.dir[0]) : p.ang || 0;
    const rot = (ang * 180 / Math.PI + (tdb.portrait ? 90 : 0)) || 0;
    // les peces simètriques (+, punts, ×) no giren; les fletxes i llances, sí
    const turn = ["bracrobot", "vector", "ifelse", "determinant", "compilador", "bruixola", "aguila", "bancpeixos", "catxalot", "poptaylor", "sondaneu"].includes(p.t.id) ? rot : 0;
    p.el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn.toFixed(0)}) scale(${p.scale})`);
    if (p.d.cable && p.from0) { // el Braç robòtic: la pinza ix lligada al canell per un cable
      if (!p.cable) { p.cable = el("path", { class: "tdb-cable", fill: "none", pathLength: "1" }); $("tdb-proj").prepend(p.cable); }
      const [ax, ay] = tdbS(...p.from0); p.cable.setAttribute("d", `M${ax.toFixed(1)} ${ay.toFixed(1)} L${x.toFixed(1)} ${y.toFixed(1)}`);
    }
  }
  for (const t of Object.values(tdb.towers)) {
    if (t.fx != null) { // el dron vola (el cercle de runes es queda al buit): es mou el grup .fly, en unitats del dibuix
      if (!t.fly?.isConnected || !t.el.contains(t.fly)) t.fly = t.el.querySelector(".fly"); // si el dibuix s'ha refet (en tornar a la sala, millores…), el grup antic ja no està
      const fly = t.fly;
      if (fly) {
        const [hx, hy] = tdbS(...tdb.world.slots[t.slot]), [x, y] = tdbS(t.fx, t.fy), k = 124 / 132;
        const alt = tdb.portrait ? (t.alt || 0) : Math.min(t.alt || 0, Math.max(0, y - 90)); // que no se'n vaja per dalt de la pantalla
        const side = TD_DEFENDERS[t.id].role === "sky" ? ` translate(60 0) scale(${t.face || 1} 1) translate(-60 0)` : ""; // l'àguila, de perfil, mira cap on va
        fly.setAttribute("transform", `translate(${((x - hx) / k).toFixed(2)} ${((y - hy - alt) / k).toFixed(2)}) rotate(${((t.tilt || 0) * (side ? 0.4 : 1)).toFixed(1)} 60 60)${side}`);
        if (side) fly.classList.toggle("landed", (t.alt || 0) < 12); // a la roca, amb les ales plegades
        fly.querySelector(".fly-shadow")?.setAttribute("transform", `translate(0 ${(alt / k).toFixed(1)}) scale(${(1 - Math.min(0.5, alt / 400)).toFixed(2)})`);
      }
    }
    if (t.w) { // l'ós: el grup .walk es mou pel mapa (unitats del dibuix: 124 px per 132), mirant cap on va
      if (!t.walkEl?.isConnected || !t.el.contains(t.walkEl)) t.walkEl = t.el.querySelector(".walk");
      if (t.walkEl) {
        const [hx, hy] = tdbS(...tdb.world.slots[t.slot]), [x, y] = tdbS(t.w.x, t.w.y), k = 124 / 132, [ox, oy] = TD_DEFENDERS[t.id].o || TD_DEFENDERS[t.id].walker?.o || [42, 98], f = t.w.face;
        // el ROV gira sencer cap on va (l'angle, mesurat en pantalla: en vertical el mapa va girat); l'ós, només de costat
        const turn = TD_DEFENDERS[t.id].patrol ? (() => { const [ax, ay] = tdbS(t.w.x + Math.cos(t.w.ang), t.w.y + Math.sin(t.w.ang)), a = Math.atan2(ay - y, ax - x) * 180 / Math.PI;
          return `rotate(${a.toFixed(1)}) scale(1 ${Math.abs(a) > 90 ? -1 : 1})`; })() : `scale(${f} 1)`;
        t.walkEl.setAttribute("transform", `translate(${((x - hx) / k).toFixed(1)} ${((y - hy - 20) / k).toFixed(1)}) translate(${ox} ${oy}) ${turn} translate(${-ox} ${-oy})`);
      }
      if (TD_DEFENDERS[t.id].patrol) tdbRovArm(t);
    }
    if (TD_ART[t.id]?.pose) tdbDracAnim(t);
    if (t.cls) tdbCleanerDraw(t);
    t.svg?.classList.toggle("tdb-clean-on", t.cleanUntil > tdb.time); t.el?.classList.toggle("protected", t.protectUntil > tdb.time); // (a tope per l'Estació de neteja)
    if (t.cleanUntil > tdb.time && performance.now() - (t.cleanFxAt || 0) > 700) { t.cleanFxAt = performance.now(); // (i una bombolleta de tant en tant)
      const [bx, by] = tdbS(...tdbTPos(t)), g = el("circle", { class: "tdb-cleanbub", cx: (bx + (Math.random() - 0.5) * 36).toFixed(0), cy: (by + 14).toFixed(0), r: (2 + Math.random() * 2).toFixed(1) }, $("tdb-fx"));
      setTimeout(() => g.remove(), 1400); } // (ix de davall de la criatura i puja)
    t.el.classList.toggle("asleep", t.sleepT > 0);
    if (TD_DEFENDERS[t.id].role === "stacks") t.el.style.setProperty("--stacks", t.stacks);
  }
  tdbHud();
}
// escriu un text del marcador només si ha canviat (el marcador es pinta a cada fotograma)
const tdbTxt = (id, v) => { const n = $(id); if (n && n.textContent !== String(v)) n.textContent = v; };
function tdbHud() {
  if ($("tdb-statsbox") && !$("tdb-statsbox").hidden && tdb.time - (tdb.statsAt || 0) >= 1) { tdb.statsAt = tdb.time; tdbStats(false); }
  tdbTxt("tdb-world", `${(tdb.world.base || tdb.world).event ? "🎄" : `${tdWorldNum(tdb.world)}.`} ${tdb.world.name}`);
  tdbTxt("tdb-wave", `${Math.max(1, tdb.wave)} / ${tdbWaveCount()}`);
  const bank = $("tdb-bank"), lost = $("tdb-lost");
  if (bank) { bank.hidden = !(tdb.bank > 0); if (tdb.bank > 0) bank.textContent = `⏳ ×${TD_IDLE.offlineBoost} ${Math.ceil(tdb.bank / 60)} min`; }
  if (lost) lost.hidden = !tdb.lost;
  tdbTxt("tdb-lives", tdb.god ? "∞" : Math.max(0, tdb.lives));
  $("tdb-lives-map") && (tdbTxt("tdb-lives-map", tdb.god ? "∞" : tdb.lives));
  tdbTxt("tdb-mana", Math.floor(tdb.mana));
  tdbTxt("tdb-saber", fmtNum(Math.round(tdb.saber)));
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
  // cartes: les que no et pots permetre, apagades (només quan canvia el maná)
  const key = `${Math.floor(tdb.mana)}|${tdb.pickId || ""}`; if (key === tdb.hudKey && !tdb.selectedTower) return; tdb.hudKey = key;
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
  tdb.hudKey = null; // (cartes noves: el marcador les revisa al fotograma següent)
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
  const d = TD_DEFENDERS[id], s = tdStats(id, 0, tdbPl()), full = tdbFull(id), can = tdb.mana >= d.cost && !full;
  return `<div class="tdb-pick-info"><div class="tdb-panel-info"><strong>${d.name}</strong> ${tdElemTag(d.el, d.el2)} <span class="td-stars">${"★".repeat(s.stars)}</span> · Nv. ${s.level}
      <div class="muted">⚔️ ${tdDmgText(id, s.dmg)} · ⏱ ${s.rate.toFixed(1)}/s · 🎯 ${Math.round(s.range)} · ${fmtNum(s.dmg * s.rate * (d.randDmg ? (d.randDmg[0] + d.randDmg[1]) / 2 : 1))} de dany/s</div><div class="tdb-panel-desc">${d.desc}</div></div>
    <button data-place="${id}" ${can ? "" : "disabled"}>${full ? `Màxim al mapa (${tdbLimit(id)})` : can ? `✨ Invocar · 🔮 ${d.cost}` : `🔮 Et falten ${Math.ceil(d.cost - tdb.mana)}`}</button></div>`;
}
function tdbOpenPicker(slot) {
  if (tdbSandShut(slot)) { const [sx, sy] = tdbS(...tdb.world.slots[slot]); tdbNumber(sx, sy - 40, "🌊 Sota l'aigua: espera la marea baixa", "#9fe4ff", true); return; }
  tdbCloseBottom();
  tdb.pickSlot = slot; tdb.pickAt = performance.now(); // (el full no s'amaga just després d'obrir-lo)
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
  tdbShowRange({ slot: tdb.pickSlot, stats: tdStats(id, 0, tdbPl()) }, true);
  // (07/12) les que posen estructures fixes (TD_STRUCTS, 05-atacs.js): on aniran, abans d'invocar-les
  const D = TD_DEFENDERS[id], st = tdStats(id, 0, tdbPl()), prev = el("g", { class: "tdb-struct-preview" }, $("tdb-range"));
  prev.innerHTML = Object.values(TD_STRUCTS).filter(S => S.match(D)).map(S => S.html(tdb.pickSlot, st, D)).join("");
  if (TD_DEFENDERS[id].role === "tidal") { // la Turbina: d'on naixerà l'ona de vent i fins on correrà
    const fake = { id, slot: tdb.pickSlot, stats: tdStats(id, 0, tdbPl()) }; tdbWindPreview(fake);
    if (fake.windEl) { if (TD_DEFENDERS[id].geo) fake.windEl.insertAdjacentHTML("beforeend", tdbGeoCablesHtml(fake, true)); $("tdb-range").appendChild(fake.windEl); }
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
  if (tdbSandShut(slot)) { tdbCloseBottom(); const [sx, sy] = tdbS(...tdb.world.slots[slot]); tdbNumber(sx, sy - 40, "🌊 Sota l'aigua: espera la marea baixa", "#9fe4ff", true); return; }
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
  const placed = tdbPlaced;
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
    if (b.dataset.tp === "sell" && !tdbSandShut(tdb.selectedTower.slot)) tdbSell(tdb.selectedTower);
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
  // (08/12) amb calma: només si el ratolí es queda un moment al mapa (0,6 s) i lluny del full (80 px per damunt); si torna
  // al full abans, no s'amaga. Abans s'amagava al primer moviment i, en anar a fer clic a un buit, el full baixava de colp
  let peekT = 0;
  $("tdb-map").addEventListener("pointermove", ev => {
    if (ev.pointerType !== "mouse" || $("tdb-deck").hidden || bottom.contains(ev.target) || bottom.classList.contains("peek") || performance.now() - (tdb.pickAt || 0) < 1200) return;
    if (ev.clientY > bottom.getBoundingClientRect().top - 80) { clearTimeout(peekT); peekT = 0; return; }
    if (!peekT) peekT = setTimeout(() => { peekT = 0; if (!$("tdb-deck").hidden) bottom.classList.add("peek"); }, 600);
  });
  bottom.addEventListener("pointerenter", () => { clearTimeout(peekT); peekT = 0; bottom.classList.remove("peek"); });
  $("tdb-speed").addEventListener("click", () => {
    const sp = tdbSpeeds();
    tdb.speed = sp[(sp.indexOf(tdb.speed) + 1) % sp.length] || 1;
    if (tdb.idle && tdRun((tdb.world.base || tdb.world).id).run) tdRun((tdb.world.base || tdb.world).id).run.speed = tdb.speed;
    tdbSpeedBtn();
  });
  // eixir: el combat dels mons de 100 onades continua sol (es veu pel portal de la sala)
  $("tdb-exit").addEventListener("click", () => tdCloseBattle());
  $("tdb-end-lobby").addEventListener("click", () => { if (tdbEndPrize()) return; if (tdb?.idle) { const ev = (tdb.world.base || tdb.world).event; tdStopBattle(); if (ev) tdCloseBattle(); else tdOpenLobby(tdRoom); } else tdCloseBattle(); });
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
    if (!tdb?.idle || tdPipWin) return; // (a la finestra flotant, el combat continua: no és temps de fora)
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
    const p = tdbWin().innerWidth < tdbWin().innerHeight * 0.9;
    if (p !== lastPortrait && p !== tdb.portrait) { lastPortrait = p; tdbBuildView(); }
  });
}
