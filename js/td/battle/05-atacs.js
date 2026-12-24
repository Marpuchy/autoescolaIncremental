// ===== ESTUDI: COMBAT · atacs: objectius, tirs, projectils i colps (un tros de js/td/battle/: l'ordre dels <script> importa) =====
// ---------------------------------------------------------------- atacs
// On és una criatura: al seu buit, o (el dron) on vola
const tdbTPos = t => t.fx != null ? [t.fx, t.fy] : tdb.world.slots[t.slot];
function tdbTargets(t, n = 1, mode = "first") {
  const [tx, ty] = tdbTPos(t);
  const R = t.blind ? Math.min(t.stats.range, t.blind) : t.stats.range, noFake = tdb.holoSkip ??= tdArtBonus("holoSkip") > 0; // (15/12) a l'apagada amb la pell de neó o de cuques; les branquies de pantalla i el pal de selfie
  const inRange = tdb.enemies.filter(e => !e.def.pile && !(noFake && e.def.fake) && tdbCanHit(e, t) && tdbDistTo(e, tx, ty) <= R); // (la ferralla del món 4 de la Metròpoli: només el mal en zona)
  if (mode === "smart") {
    const strong = inRange.filter(e => e.def.boss || e.maxHp >= 100);
    inRange.sort(strong.length ? (a, b) => b.hp - a.hp : (a, b) => b.def.speed - a.def.speed);
  } else if (mode === "strong") inRange.sort((a, b) => (!!a.mark - !!b.mark) || b.hp - a.hp); // el més fort sense anella
  else inRange.sort((a, b) => b.dist - a.dist); // el que està més a prop del cristall
  return inRange.slice(0, n);
}
// Habilitats que canvien el tir següent (la llança escalada, la llavor que arrela, la sobrecàrrega, la mel, el gran
// bramit): tdbSpecial ho apunta a t.boostShot i el tir d'eixe mateix atac ho porta (p.sp)
// (15/12) les que es giren cap a l'objectiu (def.face): el cap, cap a la distracció (--face, a la criatura)
function tdbFace(t, e) {
  if (!t.svg || !e) return;
  const [tx, ty] = tdbS(...tdbTPos(t)), [ex, ey] = tdbS(...tdbPos(e));
  t.svg.style.setProperty("--face", `${(Math.atan2(ey - e.size * 0.4 - (ty - 60), ex - tx) * 180 / Math.PI + 90).toFixed(0)}deg`);
}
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
  if (d.mtShot && tdbMtShot(t, targets)) return true; // (15/12) les de l'Abisme a la Metròpoli, fases 3-4: el seu tir propi
  // (08/12: cap criatura no dispara si no en veu cap; el mal de zona que ja hi ha, sí que arriba a les de fosques)
  if (d.role === "observatory") { tdbObsPulse(t); return true; } // (rework 07/12: ja no llança discs, fa polsos)
  if (d.role === "dragon") { tdbDragonShot(t); return true; }
  if (d.role === "ring") { tdbRingPulse(t); return true; }
  if (d.role === "hydra") { tdbHydraShot(t); return true; }
  if (d.role === "fog") { tdbFog(t, targets[0]); return true; } // (el Narval blanc: boira al camí) // (la Hidra: tres caps, tres raigs que travessen) // (l'Anell de corrent: un pols de camp, + o −)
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
  if (d.face) tdbFace(t, targets[0]); // (15/12) les que es giren cap a on disparen (def.face)
  // animació: la peça que llança (alterna esquerra / dreta si en té dues)
  t.side = nextSide;
  tdbRestart(t.svg, "fire");
  // especial cada N atacs
  if (d.special && !d.special.manual && d.role !== "bridge" && t.shots % d.special.every === 0) tdbSpecial(t, targets[0]); // (l'Ecoducte, per les que passen)
  if (d.role === "stacks") {
    t.stacks++;
    if (t.stacks >= d.stacks) { t.stacks = 0; tdbBlast(t); }
  }
  const part = (TD_ART[t.id].throw || {}).c ? "c" : t.side ? "r" : "l";
  if (d.uqShot) { TDB_UQ_SHOT[d.uqShot](t, targets[0], part); return true; } // (22/12) les Úniques: el tir amb el seu gest
  if (d.role === "gear") { tdbGearShot(t, targets[0]); return true; }
  if (d.role === "fractal") { tdbFractalShot(t, targets[0]); return true; }
  if (d.role === "torre") { tdbTowerClockShot(t, targets[0]); return true; } // (el Rellotge de la torre: la marca de l'hora)
  if (d.role === "ping") { tdbProjectile(t, targets[0], t.stats.dmg, { from: tdbThrowFrom(t, "c", ".tip") }); // (des de la punta de la parabòlica, on siga el satèl·lit)
    tdbRestart(t.svg, "pinging"); return true; } // (el Satèl·lit de ping)
  if (d.role === "git") { tdbGitShot(t, targets[0]); return true; } // (el Git de la ciutat: un commit)
  if (d.role === "accel") { tdbAccelShot(t, targets[0]); return true; } // (l'Accelerador: una partícula, i més velocitat)
  if (d.role === "semafor") { tdbSemaforShot(t, targets[0]); return true; } // (el Semàfor lògic: una llum)
  if (d.role === "radar") { tdbProjectile(t, targets[0], t.stats.dmg * tdbRadarK(d, targets[0]), { part: "l" }); tdbRadarShow(t, targets[0]); return true; } // (el Radar: la multa, segons la velocitat)
  if (d.role === "heat") { tdbHeatShot(t, targets[0]); return true; } // (el Mapa de calor: un píxel)
  if (TDB_PARC[d.role]) { TDB_PARC[d.role](t, targets[0], targets); return true; } // (les del parc de la Metròpoli, 10-parc.js)
  if (d.role === "besso") { tdbBessoShot(t, targets[0]); return true; } // (el Bessó digital: com la criatura que clona)
  if (d.role === "abac") { tdbAbacShot(t, targets[0]); return true; } // (l'Àbac: una boleta) // (l'Engranatge π: la dent de dalt, i gira 60°)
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
    const [tx, ty] = tdbTPos(t), all = tdbTargets(t, 99), dist = e => tdbDistTo(e, tx, ty);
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
    tdbRestart(t.svg, "hunt");
    tdbTunRoll(t, { roll: { len: T.len, speed: T.speed, push: 0, stun: 0, mult: 1, r: 70 } }, x, y, false, { html: TD_ROLL_ART.tuna, cls: "tdb-tuna", label: null });
    if (d.special && d.metro && (t.shots || 0) % d.special.every === 0) tdbSpecial(t, tg); // (15/12) imbuïda a la Metròpoli: el murmuri
    if (T.frenzy && (t.shots || 0) % T.frenzy === 0) { // frenesí: darrere, una segona passada
      (tdb.later ||= []).push({ at: tdb.time + 0.35, fn: () => tdbTunRoll(t, { roll: { len: T.len, speed: T.speed * 1.15, push: 0, stun: 0, mult: 1, r: 70 } }, x, y, false, { html: TD_ROLL_ART.tuna, cls: "tdb-tuna frenzy", label: "🐟 frenesí!", color: "#ff8a7a" }) }); }
    return true;
  }
  if (d.role === "tidal" && d.geo) { // la Central geotèrmica: ona de calor, +40 % per fumarola de prop (s'acumula), maná
    t.shots = (t.shots || 0) + 1; tdb.mana += d.tidal.mana;
    if (d.special && t.shots % d.special.every === 0) tdbSpecial(t, null);
    const n = tdbGeoVents(t); t.svg?.classList.toggle("tide", n > 0);
    tdbWind(t, 1 + d.geo.vent * n);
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
      for (const e of tdb.enemies) if (e.hp > 0 && tdbDistTo(e, x, y) <= S.radius) tdbDamage(e, t.stats.dmg * S.blast, t, true);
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
  for (const e of tdb.enemies) if (e.hp > 0 && tdbDistTo(e, tx, ty) <= t.stats.range) {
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
  for (const e of tdb.enemies) if (tdbVisible(e) && tdbDistTo(e, tx, ty) <= t.stats.range) {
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
  if (d.cable) p.from0 = [sx, sy]; // (el Braç robòtic: d'on ix el cable)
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
  p.el.append(tdbTpl(`<g class="tdb-proj-in">${opts.html || (opts.part === "r" && art.projR ? art.projR : art.proj)}</g>`).firstChild);
  tdb.projs.push(p);
}
function tdbHit(p, e) {
  const d = p.d, ab = p.t.stats.ability;
  if (p.onHit) p.onHit(p, e); // (les del parc: l'empenta, la picada en zona…)
  if (p.sem != null) tdbSemaforHit(p, e); // (el Semàfor lògic: la llum roja, la condició AND)
  if (d.debug) tdbBreakpoint(p.t, e);
  if (p.gitPair) { if (++p.gitPair.n === 2) tdbGitResolve(p.t, p.gitPair.A, p.gitPair.B); return; } // (el Git: les dues boles daurades del merge)
  if (d.role === "ping") { tdbPingHit(p, e); return; } // (el Satèl·lit: el ping arriba; la resposta, després) // (el Dron depurador: el breakpoint es queda al camí)
  if (d.fractal && (p.frac || 0) < d.fractal.levels - 1) tdbFractalSplit(p, e); // (el Fractal de neó: es dividix en tres)
  if (d.light?.flash) tdbFlashAt(...tdbPos(e), d.light.r, d.light.flash); // (la Tremolosa: la descàrrega il·lumina on pega)
  if (p.sigma) { // la Σ cau: colp a tota la zona (més fort a la del mig)
    const [ex, ey] = tdbPos(e), R = d.sigma.radius * Math.min(1.4, ab), ph = d.phase;
    if (ph >= 4) tdbBurst("urchin", ...tdbS(ex, ey - e.size * 0.3), tdbS(ex + R, ey)[0] - tdbS(ex, ey)[0], "#5ff0ff"); // (l'Eriçó: corona de punxes)
    else tdbFx("ring", ...tdbS(ex, ey - e.size * 0.3), ph >= 3 ? "#a98bff" : "#ff3b4e", R);
    tdbNumber(...tdbS(ex, ey - e.size - 30), "Σ", ph >= 4 ? "#5ff0ff" : ph >= 3 ? "#a98bff" : "#ff3b4e", true);
    for (const o of tdb.enemies) if (o.hp > 0 && !o.convertT && tdbDistTo(o, ex, ey) <= R) tdbDamage(o, p.dmg * tdbAuraMult(p.t) * (o === e ? 1 : 0.6), p.t, true);
    return;
  }
  let dmg = p.dmg * tdbAuraMult(p.t), color = TD_GLOW[d.subj] || "#fff", big = false;
  if (d.ramp?.per) { // (la Llei dels grans nombres té un altre ramp, amb step: sense mirar-ho, el seu mal era NaN) l'Espiral àuria: cada colp a la mateixa distracció fa més mal (+per, fins a max colps)
    const h = (e.ramp ||= {}), n = h[p.t.uid] = (h[p.t.uid] || 0) + 1; dmg *= 1 + d.ramp.per * Math.min(n - 1, d.ramp.max);
    if (n > 1 && n % 3 === 0) tdbNumber(...tdbS(...tdbPos(e)).map((v, i) => v - (i ? e.size + 40 : 0)), `🌀 ×${(1 + d.ramp.per * Math.min(n - 1, d.ramp.max)).toFixed(1)}`, "#ffc23f"); }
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
    for (const o of tdb.enemies) if (o !== e && o.hp > 0 && tdbDistTo(o, ex, ey) <= d.taylor.radius) tdbDamage(o, dmg * (p.big ? d.taylor.crit / 2 : 0.5), p.t);
  }
  if (d.role === "learn") dmg *= 1 + Math.min(d.learn.max, d.learn.per * (p.t.learn?.[e.type] || 0)); // el Kraken ja coneix eixa classe
  if (d.giftBlast) tdbUqGiftHit(p, e, dmg); // (20/12) el regal del Tió esclata
  if (d.role === "kmeans") for (const o of tdb.enemies) if (o !== e && tdbSeeable(o) && Math.hypot(...tdbPos(o).map((v, i) => v - tdbPos(e)[i])) <= d.kmeans.radius) tdbDamage(o, dmg * d.kmeans.splash, p.t);
  if (p.gcDump) { tdbBurst("gc", ...tdbS(...tdbPos(e)).map((v, i) => v - (i ? e.size * 0.45 : 0)), d.gc.radius, TD_GLOW.prg); for (const o of tdb.enemies) if (o !== e && o.hp > 0 && Math.hypot(...tdbPos(o).map((v, i) => v - tdbPos(e)[i])) <= d.gc.radius) { tdbDamage(o, dmg * 0.5, p.t); if (d.gc.stun && !o.def.boss) o.stunT = Math.max(o.stunT || 0, d.gc.stun); }
    if (d.gc.stun && !e.def.boss) e.stunT = Math.max(e.stunT || 0, d.gc.stun);
    if (d.gc.trash) { const T = d.gc.trash, mine = tdb.zones.filter(z => z.t === p.t && z.type === "brossa"); if (mine.length >= T.max) { mine[0].life = 0; mine[0].el.remove(); mine[0].front?.remove(); }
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
      for (const o of tdb.enemies) if (o.hp > 0 && tdbDistTo(o, x, y) <= d.ac.radius) tdbDamage(o, dmg * d.ac.mult, p.t, true); }
  }
  // l'Escullera artificial (tetràpode → tros d'escullera), la Tala de kelp (fronda → xarxa) i la Gran Barrera (corall que
  // arrela o creix): zones al camí amb el seu dibuix (TD_ZONE_ART)
  if (d.role === "reef" || d.role === "kelpnet") {
    const P = d[d.role], mine = tdb.zones.filter(z => z.t === p.t && z.type === d.role);
    if (mine.length >= P.max) { mine[0].life = 0; mine[0].el.remove(); mine[0].front?.remove(); }
    tdbZone(p.t, d.role, tdbPos(e), { ...P, zdps: d.role === "reef" ? p.t.stats.dmg * P.dps : 0, html: TD_ZONE_ART[d.role], front: TD_ZONE_ART[d.role + "Front"] });
    if (d.meadow && (p.t.shots || 0) % d.meadow.every === 0) { // el Bosc submarí: cada 3, també una mata de posidònia
      const M = d.meadow, mm = tdb.zones.filter(z => z.t === p.t && z.type === "posidonia");
      if (mm.length >= M.max) { mm[0].life = 0; mm[0].el.remove(); mm[0].front?.remove(); }
      const [ex, ey] = tdbPos(e); tdbZone(p.t, "posidonia", [ex + 30, ey], M);
    }
  }
  if (d.role === "thermo") tdbThermo(p.t, e);
  if (d.role === "punch") { // la Gamba pistola: el raig d'aigua i, un instant després, la bombolla de cavitació que esclata
    const K = d.punch, crit = Math.random() < K.crit * Math.min(1.5, ab), [x, y] = tdbPos(e), t = p.t, k = t.stats.dmg * K.bubble * (crit ? K.critMult : 1), R = K.radius * (crit ? 1.5 : 1);
    if (crit) { dmg *= K.critMult; big = true; tdbNumber(...tdbS(x, y - e.size - 30), "💥 crític!", "#ffd23f", true); }
    (tdb.later ||= []).push({ at: tdb.time + K.delay, fn: () => {
      const [sx, sy] = tdbS(x, y - e.size * 0.45); tdbBurst("cavit", sx, sy, R, crit ? "#ffd23f" : "#bff4ff");
      for (const o of tdb.enemies) if (o.hp > 0 && tdbSeeable(o) && tdbDistTo(o, x, y) <= R) tdbDamage(o, k, t, crit);
    } });
  }
  if (d.role === "secchi") { // el disc de Secchi: on toca, una columna d'aigua clara (llum i més mal)
    const P = d.secchi, mine = tdb.zones.filter(z => z.t === p.t && z.type === "secchi");
    if (mine.length >= P.max) { mine[0].life = 0; mine[0].el.remove(); mine[0].front?.remove(); }
    tdbZone(p.t, "secchi", tdbPos(e), { ...P, html: TD_ZONE_ART.secchi });
  }
  if (d.role === "coral") {
    const C = d.coral, [ex, ey] = tdbPos(e), near = tdb.zones.find(z => z.t === p.t && z.type === "coral" && Math.hypot(z.x - ex, z.y - ey) <= z.r);
    if (near) { near.grow = Math.min(C.growMax, (near.grow || 1) + C.grow); near.el.style.setProperty("--g", near.grow); tdbRestart(near.el, "grew"); }
    else { const mine = tdb.zones.filter(z => z.t === p.t && z.type === "coral"); if (mine.length >= C.max) { mine[0].life = 0; mine[0].el.remove(); mine[0].front?.remove(); }
      tdbZone(p.t, "coral", [ex, ey], { ...C, zdps: p.t.stats.dmg * C.dps, html: TD_ZONE_ART.coral }); const z = tdb.zones.at(-1); z.grow = 1; z.el.style.setProperty("--g", 1); }
  }
  if (d.role === "seedbed") { // la posidònia: on cau l'oliva, en brota una mata (com a molt 3 de seues)
    const mine = tdb.zones.filter(z => z.t === p.t && z.type === "posidonia");
    if (mine.length >= d.seedbed.max) { mine[0].life = 0; mine[0].el.remove(); mine[0].front?.remove(); }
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
    for (const o of tdb.enemies) if (o.hp > 0 && !o.convertT && tdbDistTo(o, x, y) <= d.aoe * ab) {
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
      .map(o => [o, tdbDistTo(o, x, y)]).filter(([, dd]) => dd < (d.random ? 280 : 180)).sort((a, b) => a[1] - b[1]);
    const next = d.random ? near[Math.floor(Math.random() * near.length)] : near[0]; // el spaghetti: a qualsevol (a l'atzar)
    if (next) { p.hit.add(e.uid); tdbProjectile(p.t, next[0], dmg * 0.85, { from: [x, y], bounces: p.bounces - 1, hit: p.hit, part: p.part }); }
  }
  // recursió: es dividix en dos projectils més menuts
  if (d.role === "split" && p.depth > 0) {
    const [x, y] = tdbPos(e);
    tdb.enemies.filter(o => tdbVisible(o) && o !== e).map(o => [o, tdbDistTo(o, x, y)])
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
  let cur = vis.slice().sort((a, b) => tdbDistTo(a, tx, ty) - tdbDistTo(b, tx, ty))[0];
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
    for (const e of tdb.enemies) if (e.hp > 0 && tdbDistTo(e, z.x, z.y) <= z.r * 1.3) {
      tdbDamage(e, t.stats.dmg * s.mult * k, t, true); if (!e.def.boss) e.stunT = Math.max(e.stunT || 0, s.stun); }
    z.life = 0; z.el.remove(); z.front?.remove(); } }));
  tdbNumber(sx, sy - 80, mine.length ? `🌊 temporal! (${mine.length})` : "🌊 temporal!", "#bff4ff", true);
}
// Observatori submarí: la cinta il·luminada al llarg d'un tram del camí (es posa a tdbPlaceMarine)
const tdbInObs = (O, e) => O.segs.some(g => tdbP(e) === g.P && e.dist >= g.d0 && e.dist <= g.d1); // dins d'algun tram de la cinta
function tdbObserve(t) {
  const O = t.obs; if (!O) return; const Q = TD_DEFENDERS[t.id].obs;
  for (const e of tdb.enemies) if (e.hp > 0 && tdbInObs(O, e)) {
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
  if (tick) { g.classList.add("tick"); tdbRestart(t.svg, "tick"); const sv = t.svg; setTimeout(() => sv?.classList.remove("tick"), 450); }
  (tdb.chains ||= []).push({ t, cur: first, hit: new Set([first]), k: 0, jumps: ((over ? S.jumps : c.jumps) + (t.stats.ability > 1 ? 1 : 0)) * (tick ? 2 : 1), dmg, big: over,
    falloff: over ? 1 : c.falloff, wait: 0.06, links: [], zaps: [{ e: first, life: TD_CHAIN_ARC, p: tdbPos(first) }], g, flick: 0 });
}
function tdbChains(dt) {
  for (const ch of tdb.chains) {
    if (!ch.done && (ch.wait -= dt) <= 0) {
      const c = TD_DEFENDERS[ch.t.id].chain, [x, y] = tdbPos(ch.cur);
      const next = ch.k < ch.jumps && tdb.enemies.filter(o => tdbVisible(o) && !ch.hit.has(o))
        .map(o => [o, tdbDistTo(o, x, y)]).filter(([, dd]) => dd < c.radius * (ch.big ? 1.4 : 1)).sort((a, b) => a[1] - b[1])[0]?.[0];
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
// el resplandor de les arrels màgiques: davall de cada una, la mateixa línia ampla i quasi transparent (un drop-shadow en línies tan
// llargues es tornava a calcular sencer a cada fotograma: al bosc, la mitat del temps de pintar)
const tdbHalo = html => html.replace(/<(?:path|polyline) [^>]*class="tdb-auraroot"\/>/g, m => m.replace('"tdb-auraroot"', '"tdb-auraroot halo"') + m);
// Punt de cada enllaç: el centre de la distracció (si ja ha caigut, on era)
function tdbChainEnd(e, keep) {
  if (e.hp > 0) keep.splice(0, 2, ...tdbPos(e));
  return tdbS(keep[0], keep[1] - e.size * 0.45);
}
// (14/12) el Rat penat del pont: els rebots són ones de so (una ona sinusoïdal i anells a cada distracció), no raigs
function tdbSonicDraw(ch) {
  const C = TD_DEFENDERS[ch.t.id].chainC;
  ch.g.innerHTML = ch.links.map(l => {
    const [x0, y0] = tdbChainEnd(l.a, l.pa), [x1, y1] = tdbChainEnd(l.b, l.pb), k = l.life / TD_CHAIN_ARC, L = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / L, uy = (y1 - y0) / L;
    const n = Math.max(8, Math.round(L / 8)), ph = (1 - k) * 9, pts = Array.from({ length: n + 1 }, (_, i) => { const u = i / n, a = Math.sin(u * L / 14 - ph) * 7 * Math.sin(u * Math.PI);
      return `${(x0 + ux * u * L - uy * a).toFixed(1)},${(y0 + uy * u * L + ux * a).toFixed(1)}`; }).join(" ");
    return `<g opacity="${Math.min(1, k * 1.8).toFixed(2)}"><polyline points="${pts}" fill="none" stroke="${C[0]}" stroke-width="9" opacity="0.25" stroke-linejoin="round"/><polyline points="${pts}" fill="none" stroke="${C[1]}" stroke-width="2.4" stroke-linejoin="round"/></g>`;
  }).join("") + ch.zaps.map(z => { const [x, y] = tdbChainEnd(z.e, z.p), k = z.life / TD_CHAIN_ARC, r = z.e.size * 0.4;
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" opacity="${Math.min(1, k * 1.6).toFixed(2)}">${[0.5, 0.85, 1.2].map(q => `<circle r="${(r * q * (1.6 - k * 0.6)).toFixed(1)}" fill="none" stroke="${C[q < 0.6 ? 1 : 0]}" stroke-width="2" stroke-dasharray="6 4"/>`).join("")}</g>`; }).join("");
}
function tdbChainDraw(ch) {
  const ara = performance.now(); if (ara - (ch.at || 0) < 30) return; ch.at = ara; // (els raigs tremolen: 30 vegades per segon en tenen prou)
  if (!tdbFxOn()) { ch.g.innerHTML = ""; return; }
  if (TD_DEFENDERS[ch.t.id]?.sonic) { tdbSonicDraw(ch); return; }
  ch.g.innerHTML = ch.links.map(l => {
    const [x0, y0] = tdbChainEnd(l.a, l.pa), [x1, y1] = tdbChainEnd(l.b, l.pb), k = l.life / TD_CHAIN_ARC;
    const L = Math.hypot(x1 - x0, y1 - y0), main = tdbZig(x0, y0, x1, y1, Math.max(3, Math.round(L / 14)), Math.min(30, L * 0.3)),
      fork = tdbZig(...tdbForkFrom(x0, y0, x1, y1, Math.min(26, L * 0.5)), 3, 10);
    const ph = TD_DEFENDERS[ch.t.id]?.phase; // (la Matrícula de l'Abisme: el raig va cap al lila de fase en fase)
    const w = ch.big ? 1.9 : 1, C = ch.big ? [TD_OVER_COLOR, "#d9a8ff", "#c07aff"] : ph != null ? TD_MH_PHASES[ph].bolt : (TD_DEFENDERS[ch.t.id]?.chainC || [TD_GLOW.maq, "#e8fbff", "#b8f0ff"]); // la sobrecàrrega, més gros i violeta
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
  if (double) { tdbRestart(t.svg, "tick2"); }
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
  for (const e of tdb.enemies) if (tdbSeeable(e) && tdbDistTo(e, x, y) <= R) tdbDamage(e, t.stats.dmg * mult, t, double);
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
  g.innerHTML = (roar ? [0, 1, 2, 3, 4] : [0, 1, 2]).map(i => `<circle r="0" fill="none" stroke="${roar ? (i % 2 ? "#fff3c0" : TD_GLOW.gold) : i === 1 ? "#e8ffd8" : TD_GLOW.fau}" stroke-width="${(6 - i * 1.1) * (roar ? 2 : 1)}"/>`).join("") + `<circle data-h="0" r="0" fill="none" stroke="${roar ? TD_GLOW.gold : TD_GLOW.fau}" stroke-width="${roar ? 30 : 18}" stroke-opacity="0.22"/>`; // (l'última, el resplandor de la primera)
  if (roar) {
    tdbFx("blast", ...tdbS(x, y - 60), TD_GLOW.gold, 170);
    tdbNumber(...tdbS(x, y - 150), "🦌 gran bramit", TD_GLOW.gold, true);
    tdbRestart(t.svg, "roar");
  }
  (tdb.waves ||= []).push({ t, d, x, y, r: 0, hit: new Set(), g, roar });
}
function tdbWaves(dt) {
  for (const w of tdb.waves) {
    w.r += TD_WAVE_SPEED * dt;
    const ab = w.t.stats.ability;
    for (const e of tdb.enemies) if (tdbSeeable(e) && !w.hit.has(e.uid) && tdbDistTo(e, w.x, w.y) <= w.r) {
      w.hit.add(e.uid);
      const R = w.roar ? w.d.special : null; // el gran bramit: més mal, més empenta i més temps parades
      e.dist = Math.max(0, e.dist - w.d.bellow.push * ab * (R ? R.push : 1) * (e.def.boss ? 0.5 : 1));
      e.stunT = Math.max(e.stunT, R ? R.stun : w.d.bellow.stun);
      tdbDamage(e, w.t.stats.dmg * (R ? R.mult : 1) * (w.t.echo || 1) * tdbAuraMult(w.t), w.t, true);
    }
    // els tres anells, un darrere de l'altre, es fan transparents en allunyar-se
    const [cx, cy] = tdbS(w.x, w.y), k = tdbS(w.x + 1, w.y)[0] - cx;
    [...w.g.children].forEach((c, i) => {
      const r = Math.max(0, w.r - (c.dataset.h ?? i) * (w.roar ? 34 : 46)) * k;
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
  tdbRestart(t.svg, "discharge", "full");
  tdbProjectile(t, tg, t.stats.dmg * c.blast, { part: "c", from: tdbThrowFrom(t, "l") }); // ix d'on està l'electró (gira amb el cos)
}
// Mentre es carrega, apunta: un raig fi de l'electró a la distracció que té a tir (cada vegada més intens) i una mira
// damunt d'ella que es tanca a mesura que puja la càrrega; ple, la mira es queda tancada i fa pampallugues
function tdbCapAim(t) {
  // segueix també les que s'acosten (fins a 1,8 × l'abast); fora de tir, la mira és més tènue
  const q = t.charge ?? 0, [tx, ty] = tdb.world.slots[t.slot], far = e => tdbDistTo(e, tx, ty);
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
  for (const o of tdb.enemies) if (tdbSeeable(o) && tdbDistTo(o, x, y) <= r) {
    if (o !== e) tdbBolt([sx, sy], tdbS(...tdbPos(o)).map((v, i) => v - (i ? o.size * 0.45 : 0)), TD_GLOW.maq);
    o.stunT = Math.max(o.stunT, c.stun * t.stats.ability);
    tdbDamage(o, dmg, t, true);
  }
}
// ---- bosc
// Anells del tronc: un anell gran ix del centre de la criatura i s'eixampla fins a l'abast; fa mal (una vegada) a cada
// distracció que travessa
// L'Observatori (rework 07/12): les quatre esferes fan, per orde, un pols menut cadascuna (des de l'esfera, abast
// curt) i a la cinquena, totes alhora: un pols gran des del far (tot l'abast, ×mult) i el flaix de la cinta.
// Observatori (rework 07/12): els polsos ixen dels llums de la cinta, al camí. Per orde: a cada tir esclata el llum k de
// cada tram (k = 0..3) i, en acabar la volta, el gran: tots els llums alhora i el far. Els polsos d'un mateix tir
// comparteixen el conjunt hit (cada distracció, un sol cop).
// Peix drac negre (07/12): raig de llum blanca instantani des de la llumeta del fil de la barbeta (.lure) a la més avançada de les que estan a
// fosques (si no n'hi ha cap, a la més avançada); obri la boca. Cada special.every, el raig llarg.
function tdbDragonShot(t) {
  const d = TD_DEFENDERS[t.id], all = tdbTargets(t, 99), e = all.find(o => o.dark) || all[0]; if (!e) return;
  t.shots++;
  const [x0, y0] = tdbThrowFrom(t, "c", ".lure"), [ex, ey] = tdbPos(e), [sx, sy] = tdbS(x0, y0), [tx, ty] = tdbS(ex, ey - e.size * 0.4);
  t.dracAim = { a: Math.atan2(ty - sy, tx - sx) * 180 / Math.PI, until: tdb.time + 1.4 }; // (el coll i el cap s'hi giren: tdbDracAnim)
  tdbRestart(t.svg, "snap");
  const big = d.special && t.shots % d.special.every === 0;
  if (big) { tdbSpecial(t, e); return; }
  tdbRedBeam(sx, sy, tx, ty, false);
  tdbDamage(e, t.stats.dmg * tdbAuraMult(t), t);
}
// la Central geotèrmica (MH, món 5, evolució de la Turbina): com la Turbina (rol tidal, tdbWind), però l'ona és de calor;
// es connecta amb cables a les fumaroles del mapa a prop (tdbGeoLinks, 06-rols) i fa +geo.vent per cada una (s'acumula).
// quantes fumaroles del mapa (món 5) té la Central a prop (geo.ventR): cada una, +geo.vent de mal a les ones
const tdbGeoVents = t => tdbGeoLinks(t).length;
// l'especial de la Central: fa esclatar les fumaroles a les que està connectada (o, si no en té cap, la mateixa
// central): cada una crema les del voltant (×mult), les para i il·lumina
function tdbGeoErupt(t) {
  const D = TD_DEFENDERS[t.id], G = D.geo, S = D.special, links = tdbGeoLinks(t), at = links.length ? links : [tdbTPos(t)];
  const R = G.blastR, dmg = t.stats.dmg * tdbAuraMult(t) * S.mult * (1 + G.vent * links.length), dur = 0.8;
  for (const [x, y] of at) {
    tdbFlashAt(x, y, G.light * 1.4, 1.6);
    const [sx, sy] = tdbS(x, y), g = el("g", { class: "tdb-geo big", transform: `translate(${sx.toFixed(0)} ${sy.toFixed(0)})` }, $("tdb-fx"));
    g.innerHTML = `<animate attributeName="opacity" values="1;1;0" keyTimes="0;0.55;1" dur="${dur + 0.2}s" fill="freeze"/><circle r="${R}" fill="#ff7a2a" opacity="0.08"/>
      <circle r="20" fill="none" stroke="#ff8a3a" stroke-width="18" opacity="0.35"><animate attributeName="r" from="24" to="${R}" dur="${dur}s" fill="freeze"/></circle>
      <circle r="20" fill="none" stroke="#ffe0a0" stroke-width="4"><animate attributeName="r" from="24" to="${R}" dur="${dur}s" fill="freeze"/></circle>
      ${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<circle r="6" fill="#ffb347"><animate attributeName="cx" from="0" to="${(Math.cos(a) * R * 0.7).toFixed(0)}" dur="${dur}s" fill="freeze"/><animate attributeName="cy" from="-20" to="${(Math.sin(a) * R * 0.7 - 30).toFixed(0)}" dur="${dur}s" fill="freeze"/></circle>`; }).join("")}`;
    setTimeout(() => g.remove(), dur * 1000 + 300);
    for (const e of tdb.enemies) if (e.hp > 0 && tdbSeeable(e) && tdbDistTo(e, x, y) <= R) { tdbDamage(e, dmg / at.length, t, true); if (!e.def.boss) e.stunT = Math.max(e.stunT || 0, S.stun); }
    tdbNumber(sx, sy - 70, "🌋 erupció!", "#ffb347", true);
  }
}
// el Narval blanc de la boira (MH, món 6; abans la Balena del remolí): bufa boira blanca al camí on hi ha la
// distracció. És la negació (¬): les que hi entren obliden les seues habilitats (tdbForget), reben més mal (fog.vuln) i
// hi perden vida. Especial: la boira gegant (més gran, dura més i fa més mal)
function tdbFog(t, e) {
  const D = TD_DEFENDERS[t.id], S = D.special;
  t.shots = (t.shots || 0) + 1;
  const special = S && t.shots % S.every === 0;
  tdbFogCharge(t);
  if (!e) { if (special) tdbSpecial(t, e); return; }
  // es gira cap a la distracció (de colp, sense animació) i ataca
  const [x] = tdbPos(e), [hx] = tdb.world.slots[t.slot];
  tdbFogFace(t, x - hx);
  if (special) tdbSpecial(t, e); else tdbNeoDo(t, "atk", e, o => tdbFogBlow(t, o)); // (15-neo.js: el Narval radioactiu agafa aire)
}
function tdbFogBlow(t, e) {
  const F = TD_DEFENDERS[t.id].fog, [x, y] = tdbPos(e);
  tdbZone(t, "fog", [x, y], { radius: F.radius, slow: F.slow, dur: F.dur, vuln: F.vuln, zdps: t.stats.dmg * F.dps * tdbAuraMult(t), html: F.rad ? tdbRadCloud : tdbFogCloud }); // (el Narval radioactiu: núvol verd)
  tdb.zones.at(-1).forget = F.forget;
  if (t.svg) tdbRestart(t.svg, "fire");
}
// es gira cap a on pega (el dibuix mira a l'esquerra: si la distracció és a la dreta, es dona la volta) i s'hi queda
// mirant fins al tir següent (t.faceR: es torna a posar si es redibuixa)
// l'ullal es carrega de llum a cada atac fins a l'atac psíquic (data-ch: 0-4; es torna a posar si es redibuixa)
const tdbFogCharge = t => { if (t.svg) t.svg.dataset.ch = String((t.shots || 0) % (TD_DEFENDERS[t.id].special?.every || 5)); };
// (torna si s'ha hagut de girar)
const tdbFogFace = (t, dx) => { if (Math.abs(dx) <= 8 || !!t.faceR === dx > 0) return false; t.faceR = dx > 0; t.svg?.classList.toggle("faceR", t.faceR); return true; };
// la boira: un núvol de veritat (bonys de diferents mides, amb el filtre de textura #tdb-fogtex) i el ¬ que s'esvaïx
function tdbFogCloud(rs) {
  tdbFogDefs();
  const puffs = [[0, -0.18, 0.42], [-0.42, -0.05, 0.34], [0.44, -0.04, 0.36], [-0.72, 0.1, 0.24], [0.74, 0.1, 0.26], [-0.22, 0.12, 0.34], [0.24, 0.13, 0.32], [0, 0.2, 0.3], [-0.5, -0.24, 0.22], [0.48, -0.26, 0.2]];
  const layer = (dy, fill, op, k = 1) => puffs.map(([dx, py, pr], i) => `<circle class="fp fp${i % 3}" cx="${(dx * rs).toFixed(0)}" cy="${((py * 0.62 + dy) * rs).toFixed(0)}" r="${(pr * rs * k).toFixed(0)}" fill="${fill}" opacity="${op}"/>`).join("");
  return `<g class="fogz"><g filter="url(#tdb-fogtex)">${layer(0.08, "#8a98b8", 0.35, 1.05)}${layer(0, "url(#tdb-fogfill)", 0.62)}</g>
    <text class="fgneg" y="${(-rs * 0.12).toFixed(0)}" text-anchor="middle" font-size="${(rs * 0.45).toFixed(0)}" font-weight="800" fill="#ffffff">¬</text></g>`;
}
function tdbFogDefs() {
  if ($("tdb-fogtex")) return;
  const d = el("defs", {}, $("tdb-svg"));
  d.innerHTML = `<filter id="tdb-fogtex" x="-25%" y="-35%" width="150%" height="170%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="1.6"/></filter>
    <radialGradient id="tdb-fogfill" cx="0.45" cy="0.3" r="0.8"><stop offset="0" stop-color="#ffffff"/><stop offset="0.6" stop-color="#e6ecf8"/><stop offset="1" stop-color="#b8c4dc"/></radialGradient>`;
}
// (16/12) el cercle màgic del Narval, a part: el Narval radioactiu de la Metròpoli el fa servir igual, però verd
const TD_PSY_PAL = { a: "#c89aff", b: "#a86bff", c: "#efe0ff", d: "#e0b8ff", sym: "¬", runes: "¬∧∨→↔∀∃⊤⊥" };
function tdbPsyCircle(k, P = TD_PSY_PAL) { const runes = P.runes;
  const ring = (r, n, cls, size) => `<g class="${cls}"><circle r="${r}" fill="none" stroke="${P.a}" stroke-width="2.4"/><circle r="${r - 9}" fill="none" stroke="${P.b}" stroke-width="1.2"/>
    ${Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, rr = r - 4.5; return `<text x="${(Math.cos(a) * rr).toFixed(1)}" y="${(Math.sin(a) * rr + size * 0.35).toFixed(1)}" font-size="${size}" text-anchor="middle" fill="${P.c}" transform="rotate(${(a * 180 / Math.PI + 90).toFixed(0)} ${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)})">${runes[i % runes.length]}</text>`; }).join("")}</g>`;
  const hex = [0, 1].map(k => `<path d="${[0, 1, 2].map(i => { const a = (i / 3 + k / 6) * Math.PI * 2 - Math.PI / 2; return `${i ? "L" : "M"}${(Math.cos(a) * 34).toFixed(1)} ${(Math.sin(a) * 34).toFixed(1)}`; }).join(" ")} Z" fill="none" stroke="${P.d}" stroke-width="2"/>`).join("");
  return `<g transform="scale(${k.toFixed(3)})"><g class="psc"><circle class="psglow" r="70" fill="${P.b}" opacity="0.18"/>${ring(68, 16, "psr1", 10)}${ring(46, 10, "psr2", 9)}<g class="pshex">${hex}</g>
    <text class="psneg" text-anchor="middle" y="9" font-size="26" font-weight="900" fill="#ffffff">${P.sym}</text></g>
    ${[0, 1].map(i => `<circle class="pswave" style="animation-delay:${0.6 + i * 0.16}s" r="70" fill="${P.a}" fill-opacity="0.25" stroke="${i ? P.d : P.b}" stroke-width="${4 - i}"/>`).join("")}</g>`;
}
// l'atac psíquic (especial del Narval blanc): damunt de la distracció s'obri un cercle màgic (anells de runes lògiques
// que giren i un hexagrama) que ocupa just la zona de l'atac i esclata. Fa mal a totes les distraccions de dins (també a
// les de la foscor: és psíquic) i les adorm un moment (els caps, la meitat)
function tdbPsychic(t, s, target) {
  const e0 = target?.hp > 0 ? target : tdb.enemies.find(o => o.hp > 0);
  if (!e0) return;
  const [ex, ey] = tdbPos(e0);
  if (t.svg) tdbRestart(t.svg, "psy");
  // el cercle ocupa just la zona on fa efecte (s.radius, en unitats del mapa)
  const [sx, sy] = tdbS(ex, ey), rs = tdbS(ex + s.radius, ey)[0] - sx, k = rs / 70, runes = "¬∧∨→↔∀∃⊤⊥";
  const g = el("g", { class: "tdb-psy", transform: `translate(${sx.toFixed(1)} ${sy.toFixed(1)})` }, $("tdb-fx"));
  g.innerHTML = tdbPsyCircle(k);
  setTimeout(() => g.remove(), 1900);
  const dmg = t.stats.dmg * s.mult * tdbAuraMult(t);
  for (const e of [...tdb.enemies]) {
    if (e.hp <= 0 || tdbDistTo(e, ex, ey) > s.radius) continue;
    e.stunT = Math.max(e.stunT || 0, s.stun * (e.def.boss ? 0.5 : 1));
    const [x, y] = tdbS(...tdbPos(e)); tdbNumber(x, y - e.size - 6, "z z", "#e0b8ff");
    tdbDamage(e, dmg, t, true);
  }
  tdbNumber(sx, sy - 80, "¬ psique!", "#e0b8ff", true);
}
// Oblidar (la boira del Narval blanc): mentre dura (e.forgetT), la distracció no fa servir les seues habilitats
// (tdbEnemyAbility no corre, ni el que canvia la velocitat, ni partir-se o bifurcar-se en morir) i l'escut se'n va.
// Els caps, la meitat de temps
function tdbForget(e, dur) {
  if (e.def.boss) dur *= 0.5;
  if (!(e.forgetT > 0)) {
    if (e.shield > 0) { e.shield = 0; e.el?.querySelector(".tdb-shieldb")?.remove(); }
    e.hideT = 0; // (el Cranc ermità ix de la closca)
    e.el?.classList.add("forgot");
    const [x, y] = tdbS(...tdbPos(e)); tdbNumber(x, y - e.size, "¬", "#eef4ff", true);
  }
  e.forgetT = Math.max(e.forgetT || 0, dur);
}
function tdbForgetTick(dt) {
  for (const e of tdb.enemies) if (e.forgetT > 0 && (e.forgetT -= dt) <= 0) { e.forgetT = 0; e.el?.classList.remove("forgot"); }
}
// el que queda d'una distracció que ha oblidat: només el que és (per a la velocitat)
const TD_FORGET_KEEP = ["name", "hp", "speed", "lives", "mana", "saber", "size", "boss", "giant"];
const tdbForgetDef = e => e.forgetPlain ||= Object.fromEntries(TD_FORGET_KEEP.filter(k => k in e.def).map(k => [k, e.def[k]]));
// la Hidra de les xemeneies (MH, món 5): tres caps; cada un apunta a una distracció diferent (primer, les de fosques) i el
// raig travessa totes les de la línia. Amb les fumaroles en erupció, cada cap dispara dues vegades. Cada special.every, el
// raig triple: els tres caps a la mateixa, ample i ×mult (TD_SPECIAL_FX.tripleraig).
function tdbHydraBeam(t, h, e, mult, width) {
  const d = TD_DEFENDERS[t.id], [x0, y0] = tdbThrowFrom(t, "c", `.lure${h}`), [ex, ey] = tdbPos(e), L = Math.hypot(ex - x0, ey - y0) || 1, ux = (ex - x0) / L, uy = (ey - y0) / L, R = t.stats.range * 1.1;
  for (const o of tdb.enemies) { if (o.hp <= 0 || !tdbSeeable(o)) continue; const [px, py] = tdbPos(o), along = (px - x0) * ux + (py - y0) * uy;
    if (along > 0 && along < R && Math.abs((px - x0) * uy - (py - y0) * ux) <= width + o.size * 0.3) tdbDamage(o, t.stats.dmg * mult * tdbAuraMult(t) * (o.dark ? d.darkBonus || 1 : 1), t, mult > 1); }
  const [sx, sy] = tdbS(x0, y0), [fx, fy] = tdbS(x0 + ux * R, y0 + uy * R); tdbRedBeam(sx, sy, fx, fy, mult > 1, mult > 1 && !d.laser, !!d.laser); // (el triple, de color de foc; la Hidra biònica, làser roig)
  // el cap s'hi gira (fins a ±40° del seu repòs; els caps 0 i 1 miren a l'esquerra, el 2 a la dreta)
  const ang = Math.atan2(fy - sy, fx - sx) * 180 / Math.PI, rest = h === 2 ? 0 : 180, dlt = ((ang - rest + 540) % 360) - 180;
  t.svg?.querySelector(`.aim${h}`)?.style.setProperty("--aim", `${Math.max(-40, Math.min(40, dlt)).toFixed(0)}deg`);
}
function tdbHydraShot(t, again = false) {
  const d = TD_DEFENDERS[t.id], H = d.hydra, all = tdbTargets(t, 99); if (!all.length) return;
  if (!again) { t.shots = (t.shots || 0) + 1; if (d.special && t.shots % d.special.every === 0) { tdbSpecial(t, all.find(o => o.dark) || all[0]); return; } }
  const raigs = () => { const l = again ? all : tdbTargets(t, 99), pick = [...l.filter(o => o.dark), ...l.filter(o => !o.dark)]; if (!pick.length) return;
    for (let h = 0; h < H.heads; h++) tdbHydraBeam(t, h, pick[h % pick.length], 1, H.width); };
  if (tdbNeo(t)) tdbNeoDo(t, "atk", null, raigs); else { raigs(); if (t.svg) tdbRestart(t.svg, "snap"); } // (la biònica carrega els làsers)
  if (!again && typeof tdbVentOn === "function" && tdbVentOn()) setTimeout(() => { if (tdb && t.svg?.isConnected) tdbHydraShot(t, true); }, 220); // (en erupció, doble)
}
function tdbRedBeam(sx, sy, tx, ty, big, fire = false, laser = false) {
  const g = el("g", { class: `tdb-redbeam${big ? " big" : ""}${fire ? " fire" : ""}${laser ? " laser" : ""}` }, $("tdb-fx"));
  g.innerHTML = `<line x1="${sx.toFixed(0)}" y1="${sy.toFixed(0)}" x2="${tx.toFixed(0)}" y2="${ty.toFixed(0)}" class="rb-glow"/><line x1="${sx.toFixed(0)}" y1="${sy.toFixed(0)}" x2="${tx.toFixed(0)}" y2="${ty.toFixed(0)}" class="rb-core"/><circle cx="${tx.toFixed(0)}" cy="${ty.toFixed(0)}" r="${big ? 14 : 8}" class="rb-hit"/>`;
  setTimeout(() => g.remove(), big ? 500 : 320);
}
function tdbObsPulse(t) { // (a la forma 2 de la Metròpoli no té especial: només els polsos menuts)
  const d = TD_DEFENDERS[t.id], P = d.obsPulse, O = t.obs; if (!O?.segs.length) return;
  const n = d.obs.lamps, k = t.obsI = ((t.obsI ?? -1) + 1) % (n + (d.special ? 1 : 0)), big = !!d.special && k === n, hit = new Set(), els = O.el.querySelectorAll(".obs-lamp");
  const dmg = t.stats.dmg * tdbAuraMult(t) * (big ? d.special.mult : P.small), max = t.stats.range * (big ? P.bigR : P.smallR);
  O.lamps.forEach(([x, y], i) => {
    if (!big && i % n !== k) return;
    const [sx, sy] = tdbS(x, y), g = el("g", { class: `tdb-pulse tdb-obspulse${big ? " big" : ""}`, transform: `translate(${sx} ${sy})` }, $("tdb-fx"));
    g.innerHTML = big ? `<circle r="1" fill="none" stroke="#ffd86a" stroke-width="16" opacity="0.22"/><circle r="1" fill="none" stroke="#fff6d0" stroke-width="5"/><circle r="1" fill="none" stroke="#ffb347" stroke-width="2" stroke-dasharray="6 10"/>`
      : `<circle r="1" fill="none" stroke="#ffd86a" stroke-width="8" opacity="0.25"/><circle r="1" fill="none" stroke="#fff2b0" stroke-width="2.5"/>`;
    tdb.pulses.push({ t, x, y, r: 6, max, dmg, hit, el: g });
    if (els[i]) tdbRestart(els[i], "pop");
  });
  if (big) { tdbRestart(t.svg, "popall"); if (d.special.type === "obsflash") TD_SPECIAL_FX.obsflash(t, d.special); else tdbSpecial(t, null); } // (el flaix de la cinta va amb el pols gran; imbuïda a la Metròpoli, el focus)
}
function tdbPulse(t) {
  const pc = TD_ART[t.id].throw?.pulse; // d'on ix l'anell (el Pi Mare: del tronc tallat, al mig)
  const [x, y] = pc ? (() => { const [sx0, sy0] = tdbS(...tdb.world.slots[t.slot]), k = 124 / 132; return tdbM(sx0 - 62 + (pc[0] + 6) * k, sy0 + TDB_TOWER_Y + (pc[1] + 10) * k); })() : tdbThrowFrom(t, "c");
  const max = t.stats.range, [sx, sy] = tdbS(x, y);
  const g = el("g", { class: "tdb-pulse", transform: `translate(${sx} ${sy})` }, $("tdb-fx"));
  const ph = TD_DEFENDERS[t.id].phase, pc1 = ph == null ? TD_GLOW.mnt : TD_MH_PHASES[ph].bolt[0], pc2 = ph == null ? "#e8ffb0" : ph >= 4 ? "#5ff0ff" : TD_MH_PHASES[ph].bolt[1]; // (a l'Abisme, del color de la fase)
  g.innerHTML = `<circle r="1" fill="none" stroke="${pc1}" stroke-width="10" opacity="0.25"/><circle r="1" fill="none" stroke="${pc2}" stroke-width="3.5"/>`;
  tdb.pulses.push({ t, x, y, r: 12, max, dmg: t.stats.dmg * tdbAuraMult(t), hit: new Set(), el: g });
}
// l'Anell de corrent (MH, món 4): cada descàrrega, un pols de camp que ix de l'anell i pega a totes les de l'abast,
// alternant la polaritat (+ roig, − blau). La que en té les dues fa curtcircuit: esclata i fa mal a les del voltant.
// Cada special.every, la tempesta: el pols arriba `grow` més lluny, fa `mult` de mal i les deixa parades `stun` s.
const TD_RING_COL = ["#ff5a4a", "#5ad8ff"];
// la força de la neteja (l'Estació i la Clínica): creix amb l'habilitat, el nivell de la carta (+4 % per nivell) i cada
// millora al combat (+12 % per ◆)
const tdbCleanPow = c => Math.min(1.5, c.stats.ability) * (1 + 0.04 * ((c.stats.level || 1) - 1)) * (1 + 0.12 * (c.up || 0));
// Les netejades s'acumulen (08/12): cada una és una capa amb el seu temps (o.cleans); fins a TD_CLEAN_MAX alhora (la
// més vella cau). El bonus és la suma de les capes vives. o.cleanUntil queda com el final de la darrera (per al dibuix).
const TD_CLEAN_MAX = 3;
const tdbCleansOf = o => (o.cleans || []).filter(c => c.until > tdb.time);
function tdbCleanAdd(o, t, dur) {
  const L = tdbCleansOf(o); L.push({ by: t, until: tdb.time + dur }); L.sort((a, b) => b.until - a.until);
  o.cleans = L.slice(0, TD_CLEAN_MAX); o.cleanAt = tdb.time; o.cleanBy = t; o.cleanUntil = o.cleans[0].until;
  return o.cleans.length;
}
const tdbCleanBonus = (o, k) => o.cleans ? tdbCleansOf(o).reduce((s, c) => s + (TD_DEFENDERS[c.by.id]?.clean?.[k] || 0) * tdbCleanPow(c.by), 0) : 0;
function tdbRingPulse(t, storm = false) { // (storm: la tempesta, des de TD_SPECIAL_FX)
  const D = TD_DEFENDERS[t.id], P = D.polar, S = D.special;
  if (!storm) { t.shots = (t.shots || 0) + 1; if (S && t.shots % S.every === 0) { tdbSpecial(t, null); return; } }
  const big = storm, k = t.shots % 2, col = big ? "#ffe27a" : TD_RING_COL[k];
  const [x, y] = tdbTPos(t), R = t.stats.range * (big ? S.grow : 1), dmg = t.stats.dmg * tdbAuraMult(t) * (big ? S.mult : 1);
  const [sx, sy] = tdbS(x, y).map((v, i) => v - (i ? 40 : 0)), g = el("g", { class: `tdb-ring${big ? " big" : ""}`, transform: `translate(${sx.toFixed(1)} ${sy.toFixed(1)})` }, $("tdb-fx"));
  const rr = R, dur = big ? 0.7 : 0.45; // (el mapa i la capa tenen la mateixa escala)
  g.innerHTML = `<animate attributeName="opacity" values="1;1;0" keyTimes="0;0.6;1" dur="${dur + 0.2}s" fill="freeze"/><circle r="${rr.toFixed(0)}" fill="${col}" opacity="0.06"/><circle class="rg-w" r="20" fill="none" stroke="${col}" stroke-width="${big ? 16 : 10}" opacity="0.3"><animate attributeName="r" from="30" to="${rr.toFixed(0)}" dur="${dur}s" fill="freeze"/></circle>
    <circle r="20" fill="none" stroke="#fff" stroke-width="${big ? 4 : 2.6}" stroke-dasharray="14 10"><animate attributeName="r" from="30" to="${rr.toFixed(0)}" dur="${dur}s" fill="freeze"/></circle>
    <text y="-${(rr * 0.5).toFixed(0)}" text-anchor="middle" font-size="${big ? 34 : 26}" font-weight="700" fill="${col}" opacity="0.8">${big ? "⚡" : k ? "+" : "−"}</text>`;
  setTimeout(() => g.remove(), dur * 1000 + 250);
  if (t.svg) { t.svg.classList.toggle("pol-n", !k); tdbRestart(t.svg, "zap"); }
  let n = 0;
  for (const e of tdb.enemies) {
    if (e.hp <= 0 || !tdbSeeable(e) || tdbDistTo(e, x, y) > R) continue;
    if (n++ < 6) tdbBolt([sx, sy], tdbS(...tdbPos(e)).map((v, i) => v - (i ? e.size * 0.45 : 0)), col);
    tdbDamage(e, dmg, t, big);
    if (big && !e.def.boss) e.stunT = Math.max(e.stunT || 0, S.stun);
    if (e.hp <= 0) continue;
    e.pol = (e.pol || 0) | (k ? 1 : 2);
    if (e.pol === 3) { e.pol = 0; const [ex, ey] = tdbPos(e);
      tdbBurst("zap", ...tdbS(ex, ey - e.size * 0.45), P.radius, "#ffe27a"); tdbNumber(...tdbS(ex, ey - e.size - 26), "⚡ curt!", "#ffe27a", true);
      for (const o of tdb.enemies) if (o.hp > 0 && tdbDistTo(o, ex, ey) <= P.radius) tdbDamage(o, dmg * P.mult, t, true); }
  }
  if (big) tdbNumber(sx, sy - 60, "⚡ tempesta!", "#ffe27a", true);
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
    if (TD_DEFENDERS[o.id].amp && tdbAmpsOf(o).includes(t)) m += TD_DEFENDERS[o.id].amp.mult * Math.min(1.5, o.stats.ability); // la Tremolosa
  }
  if (TD_DEFENDERS[t.id].torb?.k && tdb.torbOn > tdb.time) m *= TD_DEFENDERS[t.id].torb.k; // (l'Esperit de la muntanya, mentre bufa el torb)
  if (t.aurK) m *= t.aurK; // (la cortina de l'Aurora)
  if (t.germ > tdb.time) m += t.germK; // (el Banc de llavors del món)
  m += tdbCleanBonus(t, "dmg"); // (l'Estació de neteja i la Clínica: les netejades s'acumulen)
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
// les que amplifica (la Tremolosa, 1; l'Anell de corrent, amp.n: les que més mal fan del voltant)
function tdbAmpsOf(o) {
  const A = TD_DEFENDERS[o.id].amp, n = A.n || 1; if (n === 1) { const b = tdbAmpOf(o); return b ? [b] : []; }
  const [x, y] = tdb.world.slots[o.slot];
  return Object.values(tdb.towers).filter(t => t !== o && !TD_DEFENDERS[t.id].amp && Math.hypot(tdb.world.slots[t.slot][0] - x, tdb.world.slots[t.slot][1] - y) <= A.radius && t.stats.dmg * t.stats.rate > 0)
    .sort((a, b) => b.stats.dmg * b.stats.rate - a.stats.dmg * a.stats.rate).slice(0, n);
}
// Les criatures que reben l'aura brillen de verd (es recalcula en posar o vendre)
// Les arrels de la Carrasca ixen de terra fins a les criatures del voltant i s'hi lliguen; mentre hi estan, aquelles
// tenen una aura verda (i fan més dany). Es tornen a dibuixar en posar, millorar o vendre.
// Granoteta reina (22/12, ho va demanar Marc): en lloc d'arrels, un canal d'aigua que ix de la seua bassa fins a cada súbdita, amb un
// fil d'or que hi corre, ones on passa i una coroneta damunt d'un coixí d'aigua als peus de la que millora
function tdbReinaLink(layer, key, instant, x0, y0, x1, y1) {
  const L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L, ny = (x1 - x0) / L, b = Math.min(34, L * 0.13), f = n => n.toFixed(1);
  // una S suau: dos corbes que es compensen
  const xm = (x0 + x1) / 2, ym = (y0 + y1) / 2, d = `M${f(x0)} ${f(y0)} Q${f((x0 + xm) / 2 + nx * b)} ${f((y0 + ym) / 2 + ny * b)} ${f(xm)} ${f(ym)} T${f(x1)} ${f(y1)}`;
  const g = el("g", { class: `tdb-auraroots tdb-reina${instant ? " grown" : ""}`, "data-roots": key }, layer);
  g.innerHTML = `<path d="${d}" pathLength="100" class="rl rl-vora"/><path d="${d}" pathLength="100" class="rl rl-aigua"/><path d="${d}" pathLength="100" class="rl rl-llum"/><path d="${d}" class="rl-or"/>
    ${[0.25, 0.5, 0.75].map((t, i) => { const s = Math.sin(t * Math.PI * 2) * b * 0.5; return `<g transform="translate(${f(x0 + (x1 - x0) * t + nx * s)} ${f(y0 + (y1 - y0) * t + ny * s)})"><ellipse class="rl-ona" style="animation-delay:${i * 0.7}s" rx="17" ry="7"/></g>`; }).join("")}
    <g transform="translate(${f(x1)} ${f(y1)})" class="rl-fi"><ellipse rx="27" ry="10" class="rl-bassa"/><g transform="translate(0 7)"><path d="M-11 4 L-13 -8 L-6 -2 L0 -11 L6 -2 L13 -8 L11 4 Z" fill="#f2c84a" stroke="#8a5e12" stroke-width="1.6" stroke-linejoin="round"/><circle cy="-11" r="2" fill="#bff4ff"/><circle cx="-13" cy="-8" r="1.6" fill="#ff9ac0"/><circle cx="13" cy="-8" r="1.6" fill="#ff9ac0"/></g></g>`;
}
function tdbAuraMarks(instant = false) {
  tdbCorridorDraw(); // (els corredors biològics)
  const layer = $("tdb-lines"), keep = new Set(); // les arrels que ja hi són no es tornen a fer créixer
  for (const t of Object.values(tdb.towers)) {
    const on = tdbAuraMult(t) > 1;
    t.el?.classList.toggle("tdb-aura", on);
    t.el?.classList.toggle("tdb-warm", on && Object.values(tdb.towers).some(o => o !== t && TD_DEFENDERS[o.id].aura?.warm && Math.hypot(...tdb.world.slots[o.slot].map((v, i) => v - tdb.world.slots[t.slot][i])) <= TD_DEFENDERS[o.id].aura.radius));
    if (on && t.el && !t.el.querySelector(".tdb-aura-ring")) t.el.insertAdjacentHTML("afterbegin", `<ellipse class="tdb-aura-ring" cy="34" rx="66" ry="23"/>`);
    if (!on) t.el?.querySelector(".tdb-aura-ring")?.remove();
  }
  if (!layer) return;
  for (const c of Object.values(tdb.towers)) {
    const a = TD_DEFENDERS[c.id].aura;
    if (!a || a.warm) continue; // (el caliu de la Cabana refugi no té arrels)
    const [cx, cy] = tdbS(...tdb.world.slots[c.slot]);
    for (const o of Object.values(tdb.towers)) {
      if (o === c || (a.el && !tdbHasEl(o.id, a.el)) || Math.hypot(...tdb.world.slots[o.slot].map((v, i) => v - tdb.world.slots[c.slot][i])) > a.radius) continue;
      const key = `${c.uid}-${o.uid}`;
      keep.add(key);
      if (layer.querySelector(`[data-roots="${key}"]`)) continue;
      const [ox, oy] = tdbS(...tdb.world.slots[o.slot]), y0 = cy + 34, y1 = oy + 34, mx = (cx + ox) / 2, my = (y0 + y1) / 2;
      if (TD_DEFENDERS[c.id].calc) { // la Reserva de la fosa: una barra de ferro (com les del biorock) coberta de calç blanca
        const g = el("g", { class: "tdb-auraroots tdb-calcbar grown", "data-roots": key }, layer), d = `M${cx} ${y0} Q${mx} ${my + 18} ${ox} ${y1}`;
        const pts = Array.from({ length: 9 }, (_, i) => { const t2 = (i + 0.5) / 9, x = (1 - t2) ** 2 * cx + 2 * (1 - t2) * t2 * mx + t2 * t2 * ox, y = (1 - t2) ** 2 * y0 + 2 * (1 - t2) * t2 * (my + 18) + t2 * t2 * y1; return [x, y]; });
        g.innerHTML = `<path d="${d}" class="cb-bar"/><path d="${d}" class="cb-calc"/>${pts.map(([x, y], i) => `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(4 + (i % 3) * 1.6).toFixed(1)}" ry="${(3 + (i % 2) * 1.4).toFixed(1)}" class="cb-nod"/>`).join("")}`;
        continue; }
      if (TD_DEFENDERS[c.id].geo || TD_DEFENDERS[c.id].cable) { // (.cable: la Central nuclear) la Central geotèrmica: cables elèctrics (negres, amb el corrent groc que hi corre) en lloc d'arrels
        const g = el("g", { class: "tdb-auraroots tdb-geocable grown", "data-roots": key }, layer), d = `M${cx} ${y0} Q${mx} ${my + 30} ${ox} ${y1}`;
        g.innerHTML = `<path d="${d}" class="gv-cable"/><path d="${d}" transform="translate(3 4)" class="gv-cable thin"/><path d="${d}" class="gv-current"/>
          ${[[cx, y0], [ox, y1]].map(([x, y]) => `<rect x="${x - 6}" y="${y - 4}" width="12" height="8" rx="2" class="gv-box"/>`).join("")}`;
        continue; }
      if (c.id === "granreina") { tdbReinaLink(layer, key, instant, cx, y0, ox, y1); continue; } // (22/12: no són arrels)
      const g = el("g", { class: `tdb-auraroots${instant ? " grown" : ""}`, "data-roots": key }, layer);
      g.innerHTML = tdbHalo([-1, 1].map(s => `<path d="M${cx} ${y0} Q${mx + s * 18} ${my + s * 26} ${ox} ${y1} q${s * 14} -6 ${s * 6} -18 q${-s * 10} -8 ${-s * 18} 2" pathLength="100" class="tdb-auraroot"/>`).join(""));
    }
  }
  // Tremolosa: un cable elèctric (en zig-zag, amb el corrent que hi corre) de la seua base a la criatura que amplifica
  for (const m of Object.values(tdb.towers)) {
    if (!TD_DEFENDERS[m.id].amp) continue;
    for (const o of tdbAmpsOf(m)) {
    const key = `a${m.uid}-${o.uid}`; keep.add(key);
    if (layer.querySelector(`[data-roots="${key}"]`)) continue;
    const [cx, cy] = tdbS(...tdb.world.slots[m.slot]), [ox, oy] = tdbS(...tdb.world.slots[o.slot]), y0 = cy + 34, y1 = oy + 34;
    const n = 9, pts = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, x = cx + (ox - cx) * t, y = y0 + (y1 - y0) * t, z = i % n ? (i % 2 ? 9 : -9) : 0, L = Math.hypot(ox - cx, y1 - y0) || 1; return `${(x - (y1 - y0) / L * z).toFixed(1)},${(y + (ox - cx) / L * z).toFixed(1)}`; });
    const g = el("g", { class: `tdb-auraroots tdb-amp${instant ? " grown" : ""}`, "data-roots": key }, layer);
    g.innerHTML = tdbHalo(`<polyline points="${pts.join(" ")}" pathLength="100" class="tdb-auraroot"/><polyline points="${pts.join(" ")}" class="tdb-ampflow"/>`);
  } }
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
      g.innerHTML = tdbHalo(`<path d="M${cx} ${y0} Q${mx} ${my} ${ox} ${y1}" pathLength="100" class="tdb-auraroot"/><path d="M${cx} ${y0} Q${mx + 14} ${my - 16} ${ox} ${y1}" pathLength="100" class="tdb-auraroot thin"/>`);
    }
  }
  // les que només milloren per la reina porten l'anell d'aigua i or, no el de fulles
  { const qs = Object.values(tdb.towers).filter(t => t.id === "granreina"), by = (c, o) => { const A = TD_DEFENDERS[c.id].aura; return A && c !== o && (!A.el || tdbHasEl(o.id, A.el)) && Math.hypot(tdb.world.slots[o.slot][0] - tdb.world.slots[c.slot][0], tdb.world.slots[o.slot][1] - tdb.world.slots[c.slot][1]) <= A.radius; };
    for (const t of Object.values(tdb.towers)) t.el?.classList.toggle("tdb-aura-reina", qs.some(q => by(q, t)) && !Object.values(tdb.towers).some(c => c.id !== "granreina" && by(c, t))); }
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
// ---- ESTRUCTURES: les criatures que posen coses al camí des del seu buit (el Contrafoc, l'Ecoducte, la Reserva, el
// Transecte, l'Escala mecànica…). Totes troben on van amb tdbFireSpots i cada una diu com es veu abans d'invocar-la a
// TD_STRUCTS (la previsualització de tdbPreview). Una estructura nova només ha d'afegir-hi la seua entrada.
//
// On van: des del buit ix una estrela de braços (amunt, avall, esquerra, dreta i, des del 10/12, les quatre diagonals) i
// cada braç s'allarga fins al primer tram del camí que troba dins de l'abast: allí, una estructura. Els braços que no hi
// arriben no posen res. Els diagonals només compten trams diagonals (els camins rectes, com els de fins ara, donen els
// mateixos llocs que abans); així també valen els camins diagonals que vinguen. L'Ecoducte fa servir el braç més curt.
const TDB_ARMS = [[1, 0], [-1, 0], [0, 1], [0, -1]], TDB_DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, y]) => [x / Math.SQRT2, y / Math.SQRT2]);
function tdbFireSpots(slot, range) {
  const [x, y] = tdb.world.slots[slot], out = [];
  for (const [rx, ry, diag] of [...TDB_ARMS, ...TDB_DIAG.map(a => [...a, true])]) {
    let best = null;
    for (const P of tdb.paths) for (const s of P.segs) {
      const dx = s.x1 - s.x0, dy = s.y1 - s.y0, den = rx * dy - ry * dx;
      if (diag && Math.min(Math.abs(dx), Math.abs(dy)) < 0.2 * s.len) continue; // el braç diagonal només per als trams diagonals
      if (Math.abs(den) < 1e-6 * s.len || Math.abs(den / s.len) < 0.3) continue; // paral·lel al braç: no el creua
      const tr = ((s.x0 - x) * dy - (s.y0 - y) * dx) / den, u = ((s.x0 - x) * ry - (s.y0 - y) * rx) / den; // distància pel braç i punt del tram
      if (tr <= 0 || tr > range || u < 0 || u > 1) continue;
      if (!best || tr < best.dist) best = { x: x + rx * tr, y: y + ry * tr, ang: Math.atan2(ry, rx), dist: tr, from: [x, y] };
    }
    if (best && !out.some(o => Math.hypot(o.x - best.x, o.y - best.y) < 60)) out.push(best);
  }
  return out.sort((p, q) => p.dist - q.dist);
}
// la previsualització de cada estructura: match(D) diu si la criatura en posa; html(slot, st, D) torna el que es veurà
const tdbSpotAt = f => { const [sx, sy] = tdbS(f.x, f.y); return [sx.toFixed(0), sy.toFixed(0), (f.ang * 180 / Math.PI + (tdb.portrait ? 90 : 0)).toFixed(0)]; };
const TD_STRUCTS = {
  // el Contrafoc: les línies de foc
  line: { match: D => D.role === "line", html: (slot, st, D) => tdbFireSpots(slot, st.range).map(f => { const [sx, sy, a] = tdbSpotAt(f), L = D.line.len;
    return `<path d="M${-L / 2} 0 H${L / 2}" transform="translate(${sx} ${sy}) rotate(${a})" class="tdb-line-preview"/>`; }).join("") },
  // l'Observatori: els seus trams de llum
  observatory: { match: D => D.role === "observatory", html: (slot, st, D) => tdbObsHtml(tdbObsSegs(slot, st.range, D), true) },
  // l'Ecoducte (el pont), la Reserva (la zona; la de la fosa, totes) i el Transecte (la cinta)
  marine: { match: D => ["bridge", "reserve", "transect"].includes(D.role), html: (slot, st, D) => (D.reserve?.multi ? tdbFireSpots(slot, st.range) : [tdbFireSpots(slot, st.range)[0]]).filter(Boolean).map(f => {
    const [sx, sy, a] = tdbSpotAt(f), R = D.reserve ? (D.reserve.radius * Math.min(1.5, st.ability)).toFixed(0) : 0;
    if (D.role === "bridge") return `<rect x="-75" y="${-D.bridge.width / 2}" width="150" height="${D.bridge.width}" rx="10" transform="translate(${sx} ${sy}) rotate(${a})" class="sp-shape"/>`;
    if (D.role === "transect") return `<path d="M${-D.transect.len / 2} 0 H${D.transect.len / 2}" transform="translate(${sx} ${sy}) rotate(${a})" class="sp-shape line"/>`;
    if (D.reserve.river) return `<rect x="${-TD_RIVER.across / 2}" y="${-TD_RIVER.along / 2}" width="${TD_RIVER.across}" height="${TD_RIVER.along}" rx="8" transform="translate(${sx} ${sy}) rotate(${a})" class="sp-shape"/>`; // (el Riu renaturalitzat)
    if (!D.reserve.elec) return `<circle cx="${sx}" cy="${sy}" r="${R}" class="sp-shape"/>`;
    return `<ellipse cx="${sx}" cy="${sy}" rx="${R}" ry="${(R * TD_RES_OVAL).toFixed(0)}" class="sp-shape sp-res"/>` // (la Reserva de la fosa: l'oval que ocuparà, amb la corda de boies)
      + `<g transform="translate(${sx} ${sy})">${tdbElecHtml(+R, true)}${Array.from({ length: 10 }, (_, i) => { const q = i / 10 * 6.283; return `<circle cx="${(Math.cos(q) * R).toFixed(0)}" cy="${(Math.sin(q) * R * TD_RES_OVAL).toFixed(0)}" r="6" class="sp-buoy"/>`; }).join("")}<g class="sp-reef"><path d="M-26 8 C-26 -14 -14 -24 0 -24 C14 -24 26 -14 26 8 M-16 8 C-16 -6 -8 -14 0 -14 C8 -14 16 -6 16 8 M-26 -4 H26" /></g></g>`;
  }).join("") },
  // l'Escala mecànica: els trams en contra
  escala: { match: D => D.special?.type === "escala", html: (slot, st, D) => tdbEscalaSpots(slot, st.range, D.special.len).map(E =>
    `<polyline points="${E.pl}" class="esc-prev" fill="none" stroke-width="64" stroke-linejoin="round"/><polyline points="${E.pl}" class="esc-prev-steps" fill="none" stroke-width="56" stroke-dasharray="6 14"/>`).join("") },
};
// Quan el camí canvia (el mapa s'amplia), el Contrafoc torna a posar les línies
function tdbRelines() {
  if (typeof tdbParcRelines === "function") tdbParcRelines();
  if (typeof tdbMetroRelines === "function") tdbMetroRelines(); // (els semàfors i els anuncis de la Metròpoli, al camí nou) // (les arrels i l'heura del parc)
  for (const t of Object.values(tdb.towers)) if (TD_DEFENDERS[t.id].role === "bridge") { t.bridge?.el?.remove(); tdbPlaceBridge(t); }
  for (const t of Object.values(tdb.towers)) if (t.zone || t.tape || t.windEl || t.obs) { tdbClearMarine(t); tdbPlaceMarine(t); }
  for (const t of Object.values(tdb.towers)) if (TD_DEFENDERS[t.id].role === "line") {
    (t.lines || []).forEach(l => l.el?.remove());
    tdb.lines = tdb.lines.filter(l => !t.lines?.includes(l));
    tdbPlaceLine(t);
  }
}

// ---- la Metròpoli
// Engranatge π: llança la dent de dalt (la que hi ha després de t.shots − 1 girs de 60°) i gira 60° més. La dent
// llançada fa la volta amb l'engranatge i torna a créixer en cinc tirs, just abans de tornar a dalt
function tdbGearShot(t, e) {
  const s = t.shots - 1, i = (6 - (s % 6)) % 6;
  tdbProjectile(t, e, t.stats.dmg, { part: "c" });
  const g = t.svg?.querySelector(`.gt.t${i} .gti`);
  if (g) tdbRegrow(g, "grow", 5 / t.stats.rate);
  tdbGearTurn(t);
}
function tdbGearTurn(t, snap = false) {
  const w = t.svg?.querySelector(".gw"); if (!w) return;
  if (snap) w.style.transition = "none";
  w.style.transform = `rotate(${(t.shots || 0) * 60}deg)`;
  if (snap) { void w.getBoundingClientRect(); w.style.transition = ""; }
}
// la volta sencera (2π): escup les sis dents alhora, que ixen girant cap a fora i peguen a tot el que hi ha al voltant
function tdbGearBurst(t, s) {
  const [x, y] = tdbTPos(t), [sx, sy] = tdbS(x, y - 50), R = s.radius * Math.min(1.4, t.stats.ability);
  tdbBurst("gear", sx, sy, tdbS(x + R, y)[0] - tdbS(x, y)[0], TD_GLOW.alg, (t.shots || 0) * 60);
  tdbNumber(sx, sy - 70, "2π", TD_GLOW.alg, true);
  for (const e of tdb.enemies) if (e.hp > 0 && !e.convertT && tdbDistTo(e, x, y) <= R) tdbDamage(e, t.stats.dmg * s.mult, t, true);
  for (const g of t.svg?.querySelectorAll(".gti") || []) tdbRegrow(g, "grow", 1 / t.stats.rate);
}
// Àbac de neó: llança la boleta de més a la dreta de la vareta que toca (de dalt a baix); quan en buida una, s'omple de colp
function tdbAbacShot(t, e) {
  const k = (t.shots - 1) % 30, v = Math.floor(k / 10), i = 9 - (k % 10), sel = `.v${v} .i${i}`;
  tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c", sel) });
  t.svg?.querySelector(sel)?.classList.add("out");
  if (i === 0) setTimeout(() => { const r = t.svg?.querySelector(`.v${v}`); if (!r) return; r.querySelectorAll(".out").forEach(b => b.classList.remove("out"));
    tdbRestart(r, "refill"); }, 250);
}
// Fractal de neó: el triangle que pega es dividix en tres de més menuts que salten a les veïnes (les que encara no ha tocat
// eixa branca); cada nivell, el 60 % del mal i un poc més menut
function tdbFractalSplit(p, e) {
  const F = p.d.fractal, lv = (p.frac || 0) + 1, [x, y] = tdbPos(e), seen = new Set([...(p.fracSeen || []), e.uid]);
  const [sx, sy] = tdbS(x, y - e.size * 0.45); tdbBurst("frac", sx, sy, 30 - lv * 6, TD_GLOW.alg);
  const near = tdb.enemies.filter(o => o.hp > 0 && !o.convertT && !seen.has(o.uid) && tdbDistTo(o, x, y) <= F.radius).sort((a, b) => tdbDistTo(a, x, y) - tdbDistTo(b, x, y)).slice(0, 3);
  for (const o of near) {
    tdbProjectile(p.t, o, p.dmg * F.mult, { from: [x, y - e.size * 0.45], cls: `frac${lv}` });
    const q = tdb.projs[tdb.projs.length - 1]; q.frac = lv; q.fracSeen = [...seen, ...near.map(n => n.uid)]; q.scale *= Math.pow(0.72, lv);
  }
}
// el Fractal llança, d'un en un, els triangles del mig (el gran i els tres menuts); el que ix desapareix i torna a créixer
function tdbFractalShot(t, e) {
  const k = (t.shots - 1) % 4, sel = `.inn.k${k}`;
  tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c", sel) });
  const q = tdb.projs[tdb.projs.length - 1]; q.frac = 0; if (k) q.scale *= 0.6; // (els menuts, més menuts)
  const g = t.svg?.querySelector(sel);
  if (g) tdbRegrow(g, "grow", 3.6 / t.stats.rate);
}
// Rellotge de la torre: llança la marca on apunta l'agulla llarga (desapareix i torna a créixer en una volta) i l'agulla
// avança una hora. A la volta sencera, l'especial «rebobina» (tdbRewind)
function tdbTowerClockShot(t, e) {
  tdb.rewind = true;
  const k = (t.shots - 1) % 12, sel = `.tk.k${k}`;
  tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c", sel) });
  const g = t.svg?.querySelector(sel);
  if (g) tdbRegrow(g, "grow", 11 / t.stats.rate);
  tdbTowerHands(t); tdbRestart(t.svg, "dong"); // (la campana sona)
}
function tdbTowerHands(t, snap = false) {
  const m = t.svg?.querySelector(".mh"), h = t.svg?.querySelector(".hh"); if (!m) return;
  for (const g of [m, h]) if (g && snap) g.style.transition = "none";
  m.style.transform = `rotate(${(t.shots || 0) * 30}deg)`; if (h) h.style.transform = `rotate(${(t.shots || 0) * 2.5}deg)`;
  if (snap) { void m.getBoundingClientRect(); m.style.transition = ""; if (h) h.style.transition = ""; }
}
// la volta: totes les distraccions tornen on eren fa «secs» segons (els caps, només una part del tros)
function tdbRewind(t, s) {
  const [x, y] = tdbTPos(t), [sx, sy] = tdbS(x, y - 60);
  tdbBurst("rewind", sx, sy, 70, TD_GLOW.alg); tdbNumber(sx, sy - 80, "⟲ 12 s", TD_GLOW.alg, true);
  const when = tdb.time - s.secs;
  for (const e of tdb.enemies) {
    if (e.hp <= 0 || !e.hist?.length || tdbDistTo(e, x, y) > t.stats.range) continue; // (16/12) només les del seu abast
    const old = (e.hist.find(h => h[0] >= when) || e.hist[0])[1], back = Math.max(0, e.dist - old) * (e.def.boss ? s.bossK : 1);
    if (back < 4) continue;
    e.dist -= back; e.hist = e.hist.filter(h => h[1] <= e.dist);
    tdbRestart(e.el, "rewound");
  }
}
// Dron depurador: el breakpoint que pega es queda clavat al camí, un poc darrere de la distracció; la primera que hi
// passa s'atura (tdbBreakpointsTick). Tres per dron com a molt: el més vell desapareix
function tdbBreakpoint(t, e) {
  const D = TD_DEFENDERS[t.id].debug, P = tdbP(e), d = Math.max(0, e.dist - 26), [x, y] = tdbS(...P.at(d));
  const mine = (tdb.bps ||= []).filter(b => b.t === t); if (mine.length >= D.max) tdbBreakpointOff(mine[0]);
  const g = el("g", { class: "tdb-bp", transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` }, $("tdb-lines"));
  g.innerHTML = `<circle r="18" fill="#ff3b4e" opacity="0.18" class="bp-glow"/><circle r="8" fill="#ff3b4e" stroke="#fff" stroke-width="2"/><path d="M-26 0 H-12 M12 0 H26" stroke="#ff3b4e" stroke-width="2" stroke-dasharray="3 3" opacity="0.7"/>`;
  tdb.bps.push({ t, P, d, D, el: g, until: tdb.time + D.life }); // (D: el Bessó pot haver canviat de forma quan algú el xafe)
}
function tdbBreakpointOff(b) { b.el?.classList.add("gone"); setTimeout(() => b.el?.remove(), 300); tdb.bps = tdb.bps.filter(o => o !== b); }
function tdbBreakpointsTick() {
  for (const b of [...(tdb.bps || [])]) {
    if (tdb.time > b.until || !tdb.towers[b.t.slot]) { tdbBreakpointOff(b); continue; }
    const e = tdb.enemies.find(o => o.hp > 0 && tdbP(o) === b.P && o.dist >= b.d - 6 && o.dist <= b.d + 14 && !(o.forgetT > 0));
    if (!e) continue;
    const D = b.D; e.stunT = Math.max(e.stunT, e.def.boss ? D.bossStun : D.stun);
    const [sx, sy] = tdbS(...tdbPos(e)); tdbNumber(sx, sy - e.size - 18, "⏸ breakpoint", "#ff3b4e"); tdbRestart(e.el, "paused");
    tdbBreakpointOff(b);
  }
}
// Satèl·lit de ping: el senyal arriba a la distracció i, passada la latència (com més lluny, més), cau del cel el colp de
// resposta, més fort com més lluny estava
function tdbPingHit(p, e) {
  const P = p.d.ping, [tx, ty] = tdbTPos(p.t), dd = tdbDistTo(e, tx, ty), k = Math.min(1, dd / P.ref);
  const ms = Math.round(40 + k * P.lat), [sx, sy] = tdbS(...tdbPos(e)); tdbNumber(sx, sy - e.size - 14, `ping ${ms} ms`, TD_GLOW.prg);
  (tdb.pings ||= []).push({ t: p.t, e, at: tdb.time + ms / 1000, dmg: p.dmg * (1 + k * P.k), ms });
}
function tdbPingsTick() {
  for (const q of [...tdb.pings]) {
    if (tdb.time < q.at) continue;
    tdb.pings = tdb.pings.filter(o => o !== q);
    if (q.e.hp <= 0) continue;
    const [sx, sy] = tdbS(...tdbPos(q.e)); tdbBurst("pong", sx, sy - q.e.size * 0.4, 40, TD_GLOW.prg);
    tdbDamage(q.e, q.dmg, q.t, true); tdbNumber(sx, sy - q.e.size - 34, "pong!", "#bfffd8", true);
  }
}
// Git de la ciutat: llança els commits d'un en un (desapareixen del graf i tornen a créixer)
function tdbGitShot(t, e) {
  const k = (t.shots - 1) % 7, sel = `.cm.k${k}`;
  tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c", sel) });
  const g = t.svg?.querySelector(sel);
  if (g) tdbRegrow(g, "grow", 6 / t.stats.rate);
}
// una línia de branca de git entre dos punts (es dibuixa i s'esvaïx)
function tdbLink(x1, y1, x2, y2, color, straight = false) { // (straight: recte, sense fer arc; l'Accelerador de partícules)
  const g = el("path", { class: `tdb-link${straight ? " straight" : ""}`, d: straight ? `M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}` : `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${((x1 + x2) / 2).toFixed(1)} ${(Math.min(y1, y2) - 60).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, stroke: color, fill: "none", pathLength: "1" }, $("tdb-proj"));
  setTimeout(() => g.remove(), 700);
}
// el merge apunta a dues distraccions (la més avançada de l'abast i la més pròxima a ella, a «radius»):
// · si són iguals (el mateix tipus), es fusionen: la més avançada desapareix (mor)
// · si són diferents, mor la que té menys vida, però hi ha conflicte: a la que en té més li lleva tota la vida que li quedava a la menuda
function tdbGitMerge(t, s) {
  const [tx, ty] = tdbTPos(t), ok = e => e.hp > 0 && !e.convertT && !(e.forgetT > 0) && tdbVisible(e);
  const A = tdb.enemies.filter(e => ok(e) && tdbDistTo(e, tx, ty) <= t.stats.range).sort((a, b) => b.dist - a.dist)[0]; if (!A) return;
  const [ax, ay] = tdbPos(A), B = tdb.enemies.filter(e => e !== A && ok(e) && tdbDistTo(e, ax, ay) <= s.radius).sort((a, b) => tdbDistTo(a, ax, ay) - tdbDistTo(b, ax, ay))[0];
  if (!B) return;
  // llança dues boles daurades alhora, una a cada una; quan arriben les dues, el merge (tdbGitResolve)
  const pair = { n: 0, A, B }, orb = `<circle r="13" fill="#ffd23f" opacity="0.3"/><circle r="8" fill="#ffe27a" stroke="#fff" stroke-width="2"/><circle cx="-2.5" cy="-2.5" r="2.4" fill="#fff"/>`;
  const from = tdbThrowFrom(t, "c", ".cm.k3");
  for (const e of [A, B]) tdbProjectile(t, e, 0, { from, html: orb, cls: "gitgold", gitPair: pair, sp: null });
  tdbRestart(t.svg, "merging");
}
function tdbGitResolve(t, A, B) {
  if (A.hp <= 0 || B.hp <= 0) return; // (si una ja ha caigut pel camí, no hi ha merge)
  const same = A.type === B.type, dies = same ? A : (A.hp <= B.hp ? A : B), keeps = dies === A ? B : A;
  if (dies.def.boss) return; // (un cap no desapareix per un merge)
  const [dx, dy] = tdbS(...tdbPos(dies)), [kx, ky] = tdbS(...tdbPos(keeps));
  tdbLink(dx, dy - dies.size * 0.45, kx, ky - keeps.size * 0.45, TD_GLOW.prg); // les dues branques que s'ajunten
  const lost = dies.hp;
  tdbKill(dies, t);
  if (same) { tdbBurst("merge", kx, ky - keeps.size * 0.45, 46, TD_GLOW.prg); tdbNumber(kx, ky - keeps.size - 30, "git merge ✓", "#3fdc8a", true); return; }
  tdbBurst("merge", kx, ky - keeps.size * 0.45, 54, "#ff8a6a"); tdbNumber(kx, ky - keeps.size - 30, "git merge: CONFLICT", "#ff8a6a", true);
  keeps.hp -= lost; tdbNumber(kx, ky - keeps.size - 8, `−${Math.round(lost)}`, "#ff8a6a", true); // (tota la vida que li quedava a la menuda, sense escuts ni esquives)
  if (keeps.hp <= 0) tdbKill(keeps, t);
  if (keeps.el && keeps.hp > 0) {
    keeps.el.querySelector(".tdb-conflict")?.remove();
    const g = el("g", { class: "tdb-conflict" }, keeps.el), y = -keeps.size - 22;
    g.innerHTML = `<text x="-30" y="${y}" text-anchor="end" fill="#ff8a6a">&lt;&lt;&lt;&lt;</text><text x="30" y="${y}" fill="#ffd23f">&gt;&gt;&gt;&gt;</text>`;
    setTimeout(() => g.remove(), 1800);
  }
}
// Accelerador de partícules: llança una partícula des de l'anell i les que hi giren van més ràpid (cada tir, una volta
// més ràpida); al vuité, la col·lisió (l'especial «colisio», tdbCollide) i tornen a començar a poc a poc
function tdbAccelShot(t, e) {
  const every = TD_DEFENDERS[t.id].special.every, k = t.shots % every; // (0 = acaba de xocar)
  tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c", ".pt.pa") });
  tdbAccelLap(t, k / every);
}
function tdbAccelLap(t, f) {
  if (!t.svg) return;
  t.svg.style.setProperty("--lap", `${(2.2 - f * 1.95).toFixed(2)}s`); // de 2,2 s per volta a 0,25 s
  t.svg.classList.toggle("light", f >= 0.86);
}
// la col·lisió: les partícules xoquen al mig de l'anell (flaix) i l'esclat cau damunt del grup més gran de l'abast
function tdbCollide(t, s) {
  const [tx, ty] = tdbTPos(t), cand = tdb.enemies.filter(e => e.hp > 0 && tdbVisible(e) && tdbDistTo(e, tx, ty) <= t.stats.range);
  tdbRestart(t.svg, "collide");
  if (!cand.length) return;
  let best = cand[0], bn = 0;
  for (const e of cand) { const [x, y] = tdbPos(e), n = cand.filter(o => tdbDistTo(o, x, y) <= s.radius).length; if (n > bn) { bn = n; best = e; } }
  const [bx, by] = tdbPos(best), [sx, sy] = tdbS(bx, by - best.size * 0.4), [ox, oy] = tdbS(tx, ty - 60);
  tdbLink(ox, oy, sx, sy, "#ffe27a", true); // (14/12) el feix va recte, directe a la col·lisió
  setTimeout(() => { if (!tdb || tdb.over) return; tdbBurst("collide", sx, sy, s.radius, "#ffe27a"); tdbShakeMap?.(6, 260); tdbNumber(sx, sy - 70, "E = mc²", "#fff6c0", true); }, 180);
  for (const e of cand) if (tdbDistTo(e, bx, by) <= s.radius) tdbDamage(e, t.stats.dmg * s.mult * t.stats.ability, t, true);
}

// ---- Dades del gratacel
// Semàfor lògic: llança les llums per torns (roja, àmbar, verda); la roja és la condició AND: ràpida I feble → parada
const TDB_SEM = ["#ff3b4e", "#ffb347", "#3fdc8a"];
function tdbSemaforShot(t, e) {
  const k = (t.shots - 1) % 3, sel = `.lt.l${k}`;
  tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c", sel), cls: `sem${k}` });
  const q = tdb.projs[tdb.projs.length - 1]; q.sem = k; if (q.el) q.el.style.color = TDB_SEM[k];
  const g = t.svg?.querySelector(sel);
  if (g) tdbRegrow(g, "grow", 2.6 / t.stats.rate);
}
function tdbSemaforHit(p, e) {
  if (p.sem !== 0 || e.hp <= 0) return;
  const S = p.d.semafor, ok = e.def.speed * tdbSpeedMult(e) >= S.fast && e.hp <= e.maxHp * S.weak, [sx, sy] = tdbS(...tdbPos(e));
  e.stunT = Math.max(e.stunT, ok ? (e.def.boss ? S.stop / 3 : S.stop) : S.soft);
  tdbNumber(sx, sy - e.size - 20, ok ? "ràpida ∧ feble: ROIG" : "roig", ok ? "#ff3b4e" : "#ff8a8a", ok);
}
// Radar de velocitat: més mal com més corre (la velocitat d'ara, amb tot el que l'alenteix o l'accelera)
function tdbRadarK(d, e) { const v = e.def.speed * tdbSpeedMult(e); return Math.min(d.radar.max, Math.max(0.6, 1 + (v - d.radar.ref) / d.radar.ref * d.radar.k)); }
function tdbRadarShow(t, e) { const k = t.svg?.querySelector(".kmh"); if (k) k.textContent = Math.round(e.def.speed * tdbSpeedMult(e) * 1.4); tdbRestart(t.svg, "flash"); }
// la multa: flaix a la més ràpida de l'abast, ×mult i mitja velocitat uns segons
function tdbMulta(t, s) {
  const [tx, ty] = tdbTPos(t), e = tdb.enemies.filter(o => o.hp > 0 && tdbVisible(o) && tdbDistTo(o, tx, ty) <= t.stats.range).sort((a, b) => b.def.speed * tdbSpeedMult(b) - a.def.speed * tdbSpeedMult(a))[0];
  if (!e) return;
  const kmh = Math.round(e.def.speed * tdbSpeedMult(e) * 1.4), [sx, sy] = tdbS(...tdbPos(e));
  tdbRestart(t.svg, "flash"); tdbBurst("multa", sx, sy - e.size * 0.45, 46, "#fff6c0");
  tdbDamage(e, t.stats.dmg * s.mult * t.stats.ability, t, true);
  e.fineT = s.dur; e.fineK = s.slow;
  tdbNumber(sx, sy - e.size - 30, `MULTA · ${kmh} km/h`, "#ff3b4e", true);
}
// Mapa de calor: el trànsit de cada tros de camí (tdb.heat; cada distracció que hi entra suma 1, 08-bucle.js)
function tdbHeatAt(e, cell) { const i = tdb.paths.indexOf(tdbP(e)); return tdb.heat?.get(`${i}:${Math.floor(e.dist / cell)}`) || 0; }
function tdbHeatShot(t, e) {
  const H = TD_DEFENDERS[t.id].heat, k = Math.min(H.max, tdbHeatAt(e, H.cell) / H.full), n = (t.shots - 1) % 20, sel = `.px.p${n}`;
  tdbProjectile(t, e, t.stats.dmg * (1 + k), { from: tdbThrowFrom(t, "c", sel) });
  const S = TD_DEFENDERS[t.id].semafor; if (S?.every && t.shots % S.every === 0) { const q = tdb.projs[tdb.projs.length - 1]; q.sem = 0; if (q.el) q.el.style.color = TDB_SEM[0]; } // (la Ciutat intel·ligent: la llum roja)
  const g = t.svg?.querySelector(sel);
  if (g) tdbRegrow(g, "grow", 8 / t.stats.rate);
}
const TDB_HEAT = ["#2a6aff", "#3fd8ff", "#7fff6a", "#ffe14a", "#ff8a3a", "#ff3b4e"];
// la capa del mapa: els trossos del camí dins de l'abast, pintats segons el trànsit (es repinta cada mig segon)
function tdbHeatDraw(t) {
  const H = TD_DEFENDERS[t.id].heat, [tx, ty] = tdbTPos(t);
  let g = $("tdb-lines").querySelector(`.tdb-heat[data-s="${t.slot}"]`);
  if (!g) { g = el("g", { class: "tdb-heat", "data-s": t.slot }, $("tdb-lines")); }
  let html = "";
  tdb.paths.forEach((P, i) => { for (let d = 0; d < P.total; d += H.cell) { const [x, y] = P.at(d + H.cell / 2); if (Math.hypot(x - tx, y - ty) > t.stats.range) continue;
    const h = Math.min(1, (tdb.heat?.get(`${i}:${Math.floor(d / H.cell)}`) || 0) / H.full); if (h < 0.04) continue;
    const [sx, sy] = tdbS(x, y); html += `<rect x="${(sx - 20).toFixed(0)}" y="${(sy - 20).toFixed(0)}" width="40" height="40" rx="6" fill="${TDB_HEAT[Math.min(5, Math.floor(h * 6))]}" opacity="${(0.12 + h * 0.3).toFixed(2)}"/>`; } });
  g.innerHTML = html;
}
// els trams roents esclaten: ×mult a les que hi ha damunt
function tdbCalor(t, s) {
  const H = TD_DEFENDERS[t.id].heat, [tx, ty] = tdbTPos(t);
  for (const e of tdb.enemies) if (e.hp > 0 && tdbDistTo(e, tx, ty) <= t.stats.range && tdbHeatAt(e, H.cell) / H.full >= s.hot) {
    const [sx, sy] = tdbS(...tdbPos(e)); tdbBurst("heat", sx, sy - 10, 34, "#ff8a3a"); tdbDamage(e, t.stats.dmg * s.mult * t.stats.ability, t, true);
  }
  tdbRestart(t.svg, "erupt");
}
// (16/12) Bessó digital: imita del tot la criatura més forta del seu abast (dany per segon), sense esperar: es fa
// ella en holograma (el seu dibuix, si vola, vola; els seus tirs, la seua habilitat i tot) amb el dany ×boost. Es torna a
// triar a cada onada, en posar-lo i quan la que imita ja no hi és. Mentre imita, t.id és el de la imitada i t.realId,
// «besso» (es guarda, es puja i es ven com a Bessó: tdbSnap, tdbUpCost, tdbApplyBuff)
function tdbBessoPick(t) {
  const real = t.realId || t.id, own = tdStats(real, t.up, tdbPl()), [tx, ty] = tdb.world.slots[t.slot];
  const c = Object.values(tdb.towers).filter(o => o !== t && !o.realId && TD_DEFENDERS[o.id].role !== "besso" && Math.hypot(...tdbTPos(o).map((v, i) => v - [tx, ty][i])) <= own.range * 1.3)
    .sort((a, b) => b.stats.dmg * b.stats.rate - a.stats.dmg * a.stats.rate)[0] || null;
  if (c === t.clone && (c ? t.realId : !t.realId)) return;
  tdbBessoBecome(t, c);
  if (c && tdbSeen?.()) { const [sx, sy] = tdbS(tx, ty - 90); tdbNumber(sx, sy, `imita: ${TD_DEFENDERS[c.id].name}`, TD_GLOW.dad, true); }
}
function tdbBessoBecome(t, c) {
  const real = t.realId || t.id;
  t.lines?.forEach(l => l.el?.remove()); if (t.lines) { tdb.lines = tdb.lines.filter(l => !t.lines.includes(l)); t.lines = null; }
  t.bridge?.el?.remove(); t.bridge = null; tdbClearMarine(t); // (el que havia posat la d'abans, fora)
  for (const k of ["fx", "fy", "alt", "w", "orbA", "patD", "patLo", "patHi", "throwAt", "charge", "grow", "parcOn", "zones", "zone"]) delete t[k];
  t.clone = c; t.shots = 0; t.cd = 0.3;
  if (c) { t.realId = real; t.id = c.id; } else { t.id = real; delete t.realId; }
  tdbApplyBuff(t); tdbDrawTower(t);
  if (c) { const D = TD_DEFENDERS[c.id]; if (D.role === "line") tdbPlaceLine(t); if (D.role === "bridge") tdbPlaceBridge(t); tdbPlaceMarine(t); }
  tdbAuraMarks();
}
function tdbBessoHolo(t) { // l'holograma de la que clona (o el cub ratllat, si cap)
  const c = t.clone, h = t.svg?.querySelector(".holo"), cube = t.svg?.querySelector(".holo-cube");
  if (h) h.innerHTML = c ? `<g transform="translate(54 22) scale(0.42)">${TD_ART[c.id].svg}</g>` : "";
  cube?.setAttribute("opacity", c ? 0 : 1);
  t.svg?.classList.toggle("cloning", !!c);
}
function tdbBessoShot(t, e) {
  const c = t.clone && tdb.towers[t.clone.slot] === t.clone ? t.clone : null;
  if (!c) { if (!t.pickedOnce) { t.pickedOnce = true; tdbBessoPick(t); } if (!t.realId) tdbProjectile(t, e, t.stats.dmg, { part: "c" }); return; }
  const D = TD_DEFENDERS[c.id], B = TD_DEFENDERS[t.id].besso;
  tdbProjectile(t, e, Math.max(c.stats.dmg, t.stats.dmg) * B.boost, { from: tdbThrowFrom(t, "c", ".holo"), html: TD_ART[c.id].proj || TD_ART[t.id].proj, cls: "holoshot" });
  const q = tdb.projs[tdb.projs.length - 1]; q.d = D; // (en pegar, fa el que faria ella)
  t.cloneShots++;
  if (D.special && t.cloneShots % D.special.every === 0) { const id = t.id; try { t.id = c.id; tdbSpecial(t, e); } catch (err) { /* (alguna habilitat no es pot clonar) */ } finally { t.id = id; } }
}
