// ===== ESTUDI: COMBAT · els rols de la Terra, l'Abisme i el gratacel (un tros de js/td/battle/: l'ordre dels <script> importa) =====
// Cada rol, amb el que fa en disparar i en tocar (el contracte: 05b-contracte.js). Els del parc, a 10-parc.js; els de la Glacera, a 17 i 19.

// ---- ajudes
const tdbSobre = (t, text, color, big = false) => tdbNumber(...tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 70 : 0)), text, color, big); // un text damunt de la criatura
const tdbVora = (o, r) => tdb.enemies.filter(x => x !== o && tdbVisible(x) && Math.hypot(...tdbPos(x).map((v, i) => v - tdbPos(o)[i])) <= r);
// abans de posar una zona més: si la criatura ja en té el màxim d'este tipus, la més vella se'n va
function tdbZonaLloc(t, type, max) {
  const mine = tdb.zones.filter(z => z.t === t && z.type === type);
  if (mine.length >= max) { mine[0].life = 0; mine[0].el.remove(); mine[0].front?.remove(); }
}
const tdbAreaDe = (o, t) => o.ints?.[t.slot] || 0; // l'àrea que ha acumulat dins de l'abast (Hipocamp, Espiral àuria)
// l'Escullera artificial (tetràpode → tros d'escullera) i la Tala de kelp (fronda → xarxa): zones al camí amb el seu dibuix (TD_ZONE_ART)
const tdbColpZona = rol => ({ d, t, e }) => {
  const P = d[rol];
  tdbZonaLloc(t, rol, P.max);
  tdbZone(t, rol, tdbPos(e), { ...P, zdps: rol === "reef" ? t.stats.dmg * P.dps : 0, html: TD_ZONE_ART[rol], front: TD_ZONE_ART[rol + "Front"] });
  if (d.meadow && (t.shots || 0) % d.meadow.every === 0) { // el Bosc submarí: cada 3, també una mata de posidònia
    tdbZonaLloc(t, "posidonia", d.meadow.max);
    const [ex, ey] = tdbPos(e); tdbZone(t, "posidonia", [ex + 30, ey], d.meadow);
  }
};

// ---- sense peça: polsos, raigs i boira
tdRols({
  observatory: { pols: t => tdbObsPulse(t) }, // (rework 07/12: ja no llança discs, fa polsos)
  dragon: { pols: t => tdbDragonShot(t) },
  ring: { pols: t => tdbRingPulse(t) }, // l'Anell de corrent: un pols de camp, + o −
  hydra: { pols: t => tdbHydraShot(t) }, // la Hidra: tres caps, tres raigs que travessen
  fog: { pols: (t, e) => tdbFog(t, e) }, // el Narval blanc: boira al camí
});

// ---- els que només canvien el tir
const tdbNoFaRes = () => {};
tdRolsTir({
  gear: tdbGearShot, // l'Engranatge π: la dent de dalt, i gira 60°
  fractal: tdbFractalShot,
  torre: tdbTowerClockShot, // el Rellotge de la torre: la marca de l'hora
  git: tdbGitShot, // el Git de la ciutat: un commit
  accel: tdbAccelShot, // l'Accelerador: una partícula, i més velocitat
  semafor: tdbSemaforShot, // el Semàfor lògic: una llum
  radar: (t, e, objs, part, d) => { tdbProjectile(t, e, t.stats.dmg * tdbRadarK(d, e), { part: "l" }); tdbRadarShow(t, e); }, // la multa, segons la velocitat
  heat: tdbHeatShot, // el Mapa de calor: un píxel
  besso: tdbBessoShot, // el Bessó digital: com la criatura que clona
  abac: tdbAbacShot, // l'Àbac: una boleta
  pulse: t => tdbPulse(t),
  clock: t => tdbClock(t),
  bellow: t => tdbBellow(t, t.boostShot === "roar"),
  // ja cremen, ja hi són: el tir només fa l'animació
  line: tdbNoFaRes, bridge: tdbNoFaRes, reserve: tdbNoFaRes,
  quant: (t, e0, objs, part, d) => { // ∀: un colp menut a totes les del mapa · ∃: una a l'atzar, colp enorme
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
  },
  fib: (t, tg, objs, part, d) => { // el Nàutil: 1, 1, 2, 3, 5, 8; el 8 travessa en línia
    let k = [1, 1, 2, 3, 5, 8][(t.fib = ((t.fib ?? -1) + 1) % 6)];
    if (d.integral) { const m = 1 + Math.min(tdbAreaDe(tg, t) * d.integral.k, d.integral.max - 1); if (tg.ints) tg.ints[t.slot] = 0; k *= m; // (l'Espiral àuria: cada cambra també descarrega l'àrea)
      if (m >= 2) tdbNumber(...tdbS(...tdbPos(tg)).map((v, i) => v - (i ? tg.size + 14 : 0)), `∫ ×${m.toFixed(1)}`, "#ffc23f"); }
    if (k === 8) { const [sx, sy] = tdbThrowFrom(t, part), [ex, ey] = tdbPos(tg), L = Math.hypot(ex - sx, ey - sy) || 1;
      tdbProjectile(t, tg, t.stats.dmg * k / 3, { part, dir: [(ex - sx) / L, (ey - sy) / L] }); tdbSobre(t, "8", TD_GLOW.alg, true); }
    else tdbProjectile(t, tg, t.stats.dmg * k / 3, { part });
  },
  integral: (t, e, objs, part, d) => { // l'Hipocamp: a la que ha acumulat més àrea dins de l'abast, li descarrega tota l'àrea
    const tg = tdbTargets(t, 99).sort((a, b) => tdbAreaDe(b, t) - tdbAreaDe(a, t))[0], k = 1 + Math.min(tdbAreaDe(tg, t) * d.integral.k, d.integral.max - 1);
    if (tg.ints) tg.ints[t.slot] = 0;
    if (k >= 2.5) tdbNumber(...tdbS(...tdbPos(tg)).map((v, i) => v - (i ? tg.size + 14 : 0)), `∫ ×${k.toFixed(1)}`, TD_GLOW.alg);
    tdbProjectile(t, tg, t.stats.dmg * k, { part });
  },
  sonar: t => { // el Catxalot: un ping que revela totes i colpeja la més llunyana (més mal com més lluny)
    const [tx, ty] = tdbTPos(t), all = tdbTargets(t, 99), dist = e => tdbDistTo(e, tx, ty);
    const tg = all.sort((a, b) => dist(b) - dist(a))[0];
    for (const e of tdb.enemies) e.revealT = Math.max(e.revealT || 0, 2);
    { const [px, py] = tdbS(tx, ty - 50), [qx, qy] = tdbS(...tdbPos(tg)); // els arcs del ping van cap a on mira (cap a l'objectiu)
      tdbBurst("sonar", px, py, 120, TD_GLOW.maq, Math.atan2(qy - py, qx - px) * 180 / Math.PI + 180); }
    { const [ex0, ey0] = tdbPos(tg), right = ex0 > tx, ang = Math.atan2(ey0 - ty, Math.abs(ex0 - tx)) * 180 / Math.PI; // es gira cap on dispara (mira a l'esquerra)
      t.svg?.style.setProperty("--fx", right ? -1 : 1); t.svg?.style.setProperty("--tilt", `${(Math.max(-35, Math.min(35, ang)) * (right ? -1 : 1)).toFixed(0)}deg`); }
    const [sx, sy] = tdbThrowFrom(t, "c", ".mouth"), [ex, ey] = tdbPos(tg), L = Math.hypot(ex - sx, ey - sy) || 1; // travessa tot el que troba
    tdbProjectile(t, tg, t.stats.dmg * (1 + Math.min(1, dist(tg) / t.stats.range)), { part: "c", dir: [(ex - sx) / L, (ey - sy) / L] });
  },
  tuna: (t, e, objs, part, d) => { // el Banc de tonyines: ix per davant de la més avançada i recorre el camí cap a l'entrada
    const tg = objs.slice().sort((a, b) => b.dist - a.dist)[0], T = d.tuna, P = tdbP(tg), [x, y] = P.at(Math.min(P.total, tg.dist + T.ahead));
    const passada = (speed, extra) => tdbTunRoll(t, { roll: { len: T.len, speed, push: 0, stun: 0, mult: 1, r: 70 } }, x, y, false, { html: TD_ROLL_ART.tuna, ...extra });
    tdbRestart(t.svg, "hunt");
    passada(T.speed, { cls: "tdb-tuna", label: null });
    if (d.special && d.metro && (t.shots || 0) % d.special.every === 0) tdbSpecial(t, tg); // (15/12) imbuïda a la Metròpoli: el murmuri
    if (T.frenzy && (t.shots || 0) % T.frenzy === 0) // frenesí: darrere, una segona passada
      tdbLater(0.35, () => passada(T.speed * 1.15, { cls: "tdb-tuna frenzy", label: "🐟 frenesí!", color: "#ff8a7a" }));
  },
  tidal: (t, e, objs, part, d) => {
    if (d.geo) { // la Central geotèrmica: ona de calor, +40 % per fumarola de prop (s'acumula), maná
      t.shots = (t.shots || 0) + 1; tdb.mana += d.tidal.mana;
      if (d.special && t.shots % d.special.every === 0) tdbSpecial(t, null);
      const n = tdbGeoVents(t); t.svg?.classList.toggle("tide", n > 0);
      tdbWind(t, 1 + d.geo.vent * n);
      return;
    }
    t.tide ??= tdbTideNear(t); // la Turbina: amb corrent a l'abast, més forta; cada volta, maná
    t.svg?.classList.toggle("tide", t.tide); // amb corrent, el rotor gira més de pressa
    tdb.mana += d.tidal.mana;
    tdbWind(t, t.tide ? d.tidal.mult : 1);
  },
  limit: (t, e, objs, part, d) => { // el Leviatan: dispara les escates d'una en una; sense escates, esclata i li tornen a créixer
    const S = d.scales; if (!S) return TDB_SEGUIX;
    if (t.scRegrow > 0) return TDB_ESPERA;
    t.sc = t.sc ?? S.n;
    if (t.sc <= 0) {
      const [x, y] = tdbTPos(t), k = tdbS(x + 1, y)[0] - tdbS(x, y)[0]; tdbBurst("inf", ...tdbS(x, y - 50), S.radius * k, "#8e7dff"); // (en unitats de pantalla: es veu fins on arriba)
      for (const o of tdb.enemies) if (o.hp > 0 && tdbDistTo(o, x, y) <= S.radius) tdbDamage(o, t.stats.dmg * S.blast, t, true);
      t.sc = S.n; t.scRegrow = S.regrow; t.svg?.querySelectorAll(".sc").forEach(g => { g.classList.remove("gone"); g.classList.add("regrow"); });
      tdbT(() => t.svg?.querySelectorAll(".sc").forEach(g => g.classList.remove("regrow")), S.regrow * 1000);
      return;
    }
    const k = S.n - t.sc, from = tdbThrowFrom(t, "c", `.sc${k}`);
    t.svg?.querySelector(`.sc${k}`)?.classList.add("gone");
    t.sc--;
    tdbProjectile(t, e, t.stats.dmg, { from, part: "c" });
  },
});

// ---- els que tenen tir i colp propis
tdRols({
  ping: { // el Satèl·lit de ping: ix de la punta de la parabòlica; el ping arriba, i la resposta, després
    dispara: (t, e) => { tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c", ".tip") }); tdbRestart(t.svg, "pinging"); },
    colp: c => { tdbPingHit(c.p, c.e); return true; },
  },
  swarm: { // les abelles: una a cada objectiu (si només n'hi ha un, les dues hi van)
    objectius: [2, "first"],
    apunt: t => { if (tdbPartReady(t, "l") && tdbPartReady(t, "r")) return true; // encara no han tornat
      for (const k of ["l", "r"]) if (t.parts?.[k]?.out) tdbPartGrow(t, k);
      return false; },
    dispara: (t, e, objs) => { tdbProjectile(t, e, t.stats.dmg, { part: "l" }); tdbProjectile(t, objs[1] || e, t.stats.dmg, { part: "r", sp: null }); }, // la mel la porta només una
    colp: ({ e, d, t, ab }) => { // verí: fa mal uns segons (no s'acumula: es renova)
      e.dot = Math.max(e.dotT > 0 ? e.dot : 0, d.poison.dps * ab * tdbAuraMult(t)); e.dotT = Math.max(e.dotT, d.poison.dur); e.poison = true; e.dotEl = d.el; },
  },
  hook: { // l'ham ix amb el fil lligat a la punta de la canya
    dispara: (t, e) => { tdbProjectile(t, e, t.stats.dmg, { part: "l" }); (tdb.hooks ||= []).push({ t, p: tdb.projs[tdb.projs.length - 1], e: null }); },
    colp: ({ p, e, d, t, ab }) => { // i enganxa: tarda a recollir el fil (l'arrossega a poc a poc) i al final la pesca
      const reel = d.hook.reel / ab, [sx, sy] = tdb.world.slots[t.slot];
      e.hooked = { t, left: reel, total: reel, from: tdbPos(e), to: [sx + 18, sy + 22] }; // fins als peus de la canya
      e.el?.classList.add("hooked"); // forceja poquet (sense tremolar)
      const h = tdb.hooks?.find(h => h.p === p); if (h) h.e = e;
      return true;
    },
  },
  punch: { // la Gamba pistola es gira cap a on dispara (el dibuix mira a l'esquerra) i tanca la pinça de colp
    dispara: (t, e) => {
      const [hx, hy] = tdbS(...tdbTPos(t)), [ex, ey] = tdbS(...tdbPos(e));
      const m = t.svg?.querySelector(".shrimp"); if (m) m.style.transform = tdbTurnTo(Math.atan2(ey - (hy - 40), ex - hx) * 180 / Math.PI);
      const jet = t.svg?.querySelector(".jet"), at = jet && tdbElPos(jet); // el tret ix de la punta de la pinça, on mire
      tdbProjectile(t, e, t.stats.dmg, at ? { from: tdbUnS(...at), part: "c" } : { part: "c" });
    },
    colp: c => { // el raig d'aigua i, un instant després, la bombolla de cavitació que esclata
      const { e, t, ab } = c, K = c.d.punch, crit = Math.random() < K.crit * Math.min(1.5, ab), [x, y] = tdbPos(e), k = t.stats.dmg * K.bubble * (crit ? K.critMult : 1), R = K.radius * (crit ? 1.5 : 1);
      if (crit) { c.dmg *= K.critMult; c.big = true; tdbNumber(...tdbS(x, y - e.size - 30), "💥 crític!", "#ffd23f", true); }
      tdbLater(K.delay, () => {
        const [sx, sy] = tdbS(x, y - e.size * 0.45); tdbBurst("cavit", sx, sy, R, crit ? "#ffd23f" : "#bff4ff");
        for (const o of tdb.enemies) if (o.hp > 0 && tdbSeeable(o) && tdbDistTo(o, x, y) <= R) tdbDamage(o, k, t, crit);
      });
    },
  },
  ramp: { // llei dels grans nombres: com més tirs seguits a la mateixa, més fort
    dispara: (t, e, objs, part, d) => {
      t.ramp = t.rampOn === e.uid || (d.sigma && t.rampOn == null) ? Math.min(d.ramp.max, (t.ramp || 0) + 1) : d.sigma ? Math.floor((t.ramp || 0) / 2) : 0;
      t.rampOn = e.uid;
      if (d.sigma) { // el Sumatori: el dany no para de pujar contra la mateixa; la Σ creix a part i, plena, la llança (sense reiniciar el dany)
        t.sig = (t.sig || 0) + 1;
        t.svg?.style.setProperty("--ramp", Math.min(6, t.sig));
        if (t.sig >= d.sigma.every) return void tdbSigma(t, e);
      } else t.svg?.style.setProperty("--ramp", t.convT > 0 ? d.ramp.max : t.ramp);
      return TDB_SEGUIX;
    },
    colp: c => { c.dmg *= 1 + c.d.ramp.step * (c.t.convT > 0 ? c.d.ramp.max : c.t.ramp || 0); },
  },
  taylor: { // el Pop de Taylor: cada braç a una distracció diferent; amb els huit, crític
    dispara: (t, e, objs, part, d) => {
      t.tay ||= new Set(); t.term = t.term || 0;
      const tg = tdbTargets(t, 99).find(o => !t.tay.has(o.uid)) || e;
      if (t.term >= d.taylor.terms) { tdbProjectile(t, tg, t.stats.dmg * d.taylor.crit, { part: "c", big: true, wave: true }); tdbSobre(t, "Σ exacta!", TD_GLOW.alg, true); t.term = 0; t.tay.clear(); }
      else { tdbProjectile(t, tg, t.stats.dmg, { part: "c", wave: true }); t.tay.add(tg.uid); t.term++; }
      t.svg?.querySelectorAll(".arm").forEach((a, i) => a.classList.toggle("lit", i < t.term));
    },
    colp: ({ p, e, d, t, dmg }) => { if (!p.wave) return; // l'ona de so esclata en zona
      const [ex, ey] = tdbPos(e); tdbBurst(p.big ? "sigma" : "sound", ...tdbS(ex, ey - e.size * 0.45), d.taylor.radius * (p.big ? 1.3 : 1), TD_GLOW.alg);
      for (const o of tdb.enemies) if (o !== e && o.hp > 0 && tdbDistTo(o, ex, ey) <= d.taylor.radius) tdbDamage(o, dmg * (p.big ? d.taylor.crit / 2 : 0.5), t); },
  },
  async: { // la Tortuga: millor a una que encara no tinga cap promesa pendent; la meitat ara, la resta queda en promesa
    dispara: (t, e, objs, part) => tdbProjectile(t, tdbTargets(t, 99).find(o => !(o.promT > 0)) || e, t.stats.dmg, { part }),
    colp: c => { const { e, d } = c;
      e.prom = (e.prom || 0) + c.dmg * d.async.later; e.promSrc = c.t;
      if (!(e.promT > 0)) { e.promT = d.async.delay; e.el?.classList.add("promised"); }
      c.dmg *= d.async.now; },
  },
  kmeans: { // el Peix pallasso: al centre del grup més gran
    dispara: (t, e, objs, part, d) => { const n = o => tdbVora(o, d.kmeans.radius).length; tdbProjectile(t, tdbTargets(t, 99).sort((a, b) => n(b) - n(a))[0], t.stats.dmg, { part }); },
    colp: ({ e, d, t, dmg }) => { for (const o of tdb.enemies) if (o !== e && tdbSeeable(o) && Math.hypot(...tdbPos(o).map((v, i) => v - tdbPos(e)[i])) <= d.kmeans.radius) tdbDamage(o, dmg * d.kmeans.splash, t); },
  },
  gc: { // el Bernat: la closca plena, ho llança tot
    dispara: (t, e, objs, part, d) => {
      if ((t.gc || 0) < d.gc.max) return TDB_SEGUIX;
      t.gc = 0; t.svg?.style.setProperty("--gc", "0"); t.svg?.classList.remove("full");
      tdbProjectile(t, e, t.stats.dmg * d.gc.mult, { part, gcDump: true, big: true });
      tdbBurst("gc", ...tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 60 : 0)), 70, TD_GLOW.prg); // la paperera es buida de colp
      tdbSobre(t, "🗑 gc()", TD_GLOW.prg, true);
    },
    colp: ({ p, e, d, t, dmg }) => { if (!p.gcDump) return;
      const G = d.gc, para = o => { if (G.stun && !o.def.boss) o.stunT = Math.max(o.stunT || 0, G.stun); };
      tdbBurst("gc", ...tdbS(...tdbPos(e)).map((v, i) => v - (i ? e.size * 0.45 : 0)), G.radius, TD_GLOW.prg);
      for (const o of tdb.enemies) if (o !== e && o.hp > 0 && Math.hypot(...tdbPos(o).map((v, i) => v - tdbPos(e)[i])) <= G.radius) { tdbDamage(o, dmg * 0.5, t); para(o); }
      para(e);
      if (G.trash) { tdbZonaLloc(t, "brossa", G.trash.max); tdbZone(t, "brossa", tdbPos(e), { ...G.trash, html: TD_ZONE_ART.brossa }); } },
  },
  learn: { // el Kraken: una ona curta al seu voltant (com la brama del cérvol); el que ja coneix de cada classe, a l'ona (tdbPulses)
    dispara: t => {
      const [x, y] = tdbTPos(t), [sx, sy] = tdbS(x, y - 40);
      const g = el("g", { class: "tdb-pulse", transform: `translate(${sx} ${sy})` }, $("tdb-fx"));
      g.innerHTML = `<circle r="1" fill="none" stroke="${TD_GLOW.dad}" stroke-width="12" opacity="0.22"/><circle r="1" fill="none" stroke="#fff6c0" stroke-width="2" stroke-dasharray="4 10"/><polygon class="kpoly" fill="none" stroke="${TD_GLOW.dad}" stroke-width="1.6" opacity="0.6"/>${Array.from({ length: 10 }, () => `<circle class="kn" r="5" fill="#1a1608" stroke="${TD_GLOW.dad}" stroke-width="2.4"/>`).join("")}`;
      tdb.pulses.push({ t, x, y: y - 40, r: 12, max: t.stats.range, dmg: t.stats.dmg * tdbAuraMult(t), hit: new Set(), el: g, learn: true });
    },
  },
  graph: { // l'Estrella de mar: llança els 5 nodes de les puntes alhora, cadascun a una distracció
    dispara: t => { const tg = tdbTargets(t, 5);
      for (let k = 0; k < 5; k++) tdbProjectile(t, tg[k % tg.length], t.stats.dmg, { from: tdbThrowFrom(t, "l", `.n${k}`), part: "l" });
      tdbPartOut(t, "l"); },
    despres: c => tdbGraph(c.t, c.e, c.dmg),
  },
  split: { // el Coral git i la recursió: en tocar, es dividix en projectils més menuts
    dispara: (t, e, objs, part, d) => { // cada 4 tirs, merge (no es dividix i pega més)
      if (!d.merge || t.shots % d.merge.every !== 0) return TDB_SEGUIX;
      tdbProjectile(t, e, t.stats.dmg * d.merge.mult, { part, depth: 0 }); tdbSobre(t, "merge", TD_GLOW.prg); },
    despres: ({ p, e, d, t, dmg }) => { if (!(p.depth > 0)) return;
      const [x, y] = tdbPos(e);
      tdb.enemies.filter(o => tdbVisible(o) && o !== e).map(o => [o, tdbDistTo(o, x, y)])
        .filter(([, dd]) => dd < 220).sort((a, b) => a[1] - b[1]).slice(0, d.splits)
        .forEach(([o]) => { tdbBolt(tdbS(x, y - e.size * 0.45), tdbS(...tdbPos(o)).map((v, i) => v - (i ? o.size * 0.45 : 0)), TD_GLOW.prg); tdbProjectile(t, o, dmg * 0.6, { from: [x, y], depth: p.depth - 1 }); }); },
  },
});

// ---- els que tiren normal i fan alguna cosa en tocar
tdRols({
  smart: { objectius: [1, "smart"] },
  sky: { objectius: [1, "strong"] },
  mark: { objectius: [1, "strong"], colp: ({ e, d, t }) => { tdbMark(e, d.mark * t.stats.ability); } },
  bridge: { especialPropi: true }, // (l'Ecoducte: l'habilitat, per les que passen)
  pierce: { recte: true }, // la llança va recta en la direcció de l'objectiu i travessa
  stacks: { cadaTir: t => { if (++t.stacks >= TD_DEFENDERS[t.id].stacks) { t.stacks = 0; tdbBlast(t); } } },
  capacitor: { colp: c => { tdbDischarge(c.t, c.e, c.dmg); return true; } },
  truth: { colp: c => { const T = c.d.truth; // la V pega fort; la F, poc, però frena
    if (c.p.part === "r") { c.dmg *= T.f; tdbSlow(c.e, T.slow, T.slowDur * c.ab); } else { c.dmg *= T.v; c.big = true; } } },
  tape: { colp: ({ p, e, d, ab }) => { tdbWriteBit(e, p.part === "r" ? 1 : 0, d.tape, ab); } },
  ac: { colp: ({ p, e, d, t, dmg }) => { // l'Anguila de corrent altern: + i −; amb les dues, curtcircuit
    e.pol = (e.pol || 0) | (p.part === "r" ? 2 : 1); if (e.pol !== 3) return;
    e.pol = 0; const [x, y] = tdbPos(e);
    tdbBurst("zap", ...tdbS(x, y - e.size * 0.45), d.ac.radius, "#ffe27a"); tdbNumber(...tdbS(x, y - e.size - 26), "⚡ curt!", "#ffe27a", true);
    for (const o of tdb.enemies) if (o.hp > 0 && tdbDistTo(o, x, y) <= d.ac.radius) tdbDamage(o, dmg * d.ac.mult, t, true); } },
  reef: { colp: tdbColpZona("reef") },
  kelpnet: { colp: tdbColpZona("kelpnet") },
  thermo: { colp: c => { tdbThermo(c.t, c.e); } },
  secchi: { colp: ({ e, d, t }) => { tdbZonaLloc(t, "secchi", d.secchi.max); tdbZone(t, "secchi", tdbPos(e), { ...d.secchi, html: TD_ZONE_ART.secchi }); } }, // on toca, una columna d'aigua clara (llum i més mal)
  seedbed: { colp: ({ e, d, t }) => { tdbZonaLloc(t, "posidonia", d.seedbed.max); tdbZone(t, "posidonia", tdbPos(e), d.seedbed); } }, // la posidònia: on cau l'oliva, en brota una mata
  coral: { colp: ({ e, d, t }) => { // la Gran Barrera: el corall arrela o, si ja n'hi ha un a prop, creix
    const C = d.coral, [ex, ey] = tdbPos(e), prop = tdb.zones.find(z => z.t === t && z.type === "coral" && Math.hypot(z.x - ex, z.y - ey) <= z.r);
    if (prop) { prop.grow = Math.min(C.growMax, (prop.grow || 1) + C.grow); prop.el.style.setProperty("--g", prop.grow); tdbRestart(prop.el, "grew"); return; }
    tdbZonaLloc(t, "coral", C.max);
    tdbZone(t, "coral", [ex, ey], { ...C, zdps: t.stats.dmg * C.dps, html: TD_ZONE_ART.coral }); const z = tdb.zones.at(-1); z.grow = 1; z.el.style.setProperty("--g", 1); } },
  crowd: { colp: c => { const n = tdb.enemies.filter(o => o.hp > 0).length; // el Banc de peixos: com més distraccions al mapa, més fort
    c.dmg *= 1 + Math.min(c.d.crowd.max, c.d.crowd.per * n); if (n >= 10) c.big = true; } },
  flora: { colp: c => { tdbFlower(c.t, tdbPos(c.e)); } },
  aoe: { estat: ({ e, d, t, ab, dmg, color }) => {
    const [x, y] = tdbPos(e);
    tdbFx("ring", ...tdbS(x, y), color, d.aoe * ab);
    for (const o of tdb.enemies) if (o.hp > 0 && !o.convertT && tdbDistTo(o, x, y) <= d.aoe * ab) {
      if (d.slow) tdbSlow(o, d.slow, d.slowDur * ab);
      tdbDamage(o, dmg, t);
    }
    return true; } },
  slow: { estat: ({ p, e, d, ab }) => { tdbSlow(e, d.slow, d.slowDur * ab); if (d.band) tdbBand(e, d.band[p.part === "r" ? "r" : "l"]); } },
  bounce: { estat: ({ e, d, ab }) => { if (d.slow) { tdbSlow(e, d.slow, d.slowDur * ab); e.el?.classList.add("tangled"); tdbT(() => e.el?.classList.remove("tangled"), d.slowDur * 1000); } } }, // enredada en un fideu
  chain: { despres: c => tdbChain(c.t, c.e, c.dmg, c.p.sp === "overload") },
});

// ---- el que fan sempre, disparen o no
const tdbNomes = fn => ({ viu: (t, d, dt) => { fn(t, dt); return true; } }); // (no disparen: tot el que fan és açò)
tdRols({
  capacitor: tdbNomes((t, dt) => tdbCapacitor(t, dt)), // es carrega
  biorock: tdbNomes((t, dt) => tdbBiorock(t, dt)), // el Biorock: descàrrega a tot l'abast
  song: tdbNomes((t, dt) => tdbSong(t, dt)), // el Santuari: el cant de la balena
  trap: tdbNomes((t, dt) => tdbLurk(t, dt)), // l'Escórpora: gitada al camí
  walker: tdbNomes((t, dt) => tdbWalker(t, dt)), // l'ós i el ROV: ixen a córrer pel camí
  cleaner: tdbNomes((t, dt) => { tdbCleaner(t, dt); if (TD_DEFENDERS[t.id].mtT) tdbMhMetroTick(t, dt); }), // l'Estació de neteja: no ataca, potencia (la Farmàcia de guàrdia sí que llança: les càpsules)
  sky: { viu: (t, d, dt) => { tdbSky(t, dt); } },
  buffer: { viu: (t, d, dt) => { if ((t.buffT = (t.buffT ?? d.buff.every) - dt) <= 0 && (tdb.waveRunning || tdb.demo)) { t.buffT = d.buff.every; tdbRoll(t, d.buff.n); } } },
  limit: { viu: (t, d, dt) => { tdbLimitField(t, dt); if (t.scRegrow > 0) t.scRegrow -= dt; } },
  async: { viu: t => { tdbPromLights(t); } },
  observatory: { viu: t => { tdbObserve(t); } },
  crowd: { viu: t => { t.svg?.style.setProperty("--crowd", Math.min(1, tdb.enemies.length / 25).toFixed(2)); } },
});
// (30/12) en vendre el Mapa de calor, els trossos pintats se'n van amb ell
tdRols({ heat: { treu: t => $("tdb-lines").querySelector(`.tdb-heat[data-s="${t.slot}"]`)?.remove() } });
