// ===== ESTUDI: BATALLA · la Glacera (planeta 4): les mecàniques dels mons, els enemics i les criatures (l'ordre dels <script> importa) =====
// Norma de Marc (23/12): res actiu. Cap mecànica demana tocar ni prémer res durant l'onada.
// S'enganxa als punts de sempre: tdbGlacTick i tdbGlacEnemy (08-bucle.js), tdbIcePush, tdbStuck i tdbGlacKill (04-criatures.js),
// TDB_PARC (el tir de cada criatura, 10-parc.js) i tdbGlacBackground (03-fons.js)

// ---- món 1, la Pista: els trams gelats del camí
// fast: com corren damunt del gel · push: el que torna arrere amb cada colp (els caps i gegants, bossPush) · regen i cap: el màxim
// que se'l pot espentar per segon (la part del que avança) i de colp, perquè moltes criatures ràpides no el deixen clavat
const TD_ICE = { fast: 1.35, push: 13, bossPush: 4, regen: 0.55, cap: 42 };
const tdbGlacW = () => tdb.world.base || tdb.world;
const tdbGlacOn = () => !!tdbGlacW().glac || !!tdb.iceTmp?.length || !!tdb.murs?.length || !!tdb.desfets?.length || !!tdb.tanques?.length || !!tdb.renos?.length || Object.values(tdb.towers).some(t => tdPlanetOf(TD_DEFENDERS[t.id].mode) === "glacera");
// els trams de cada camí que passen per damunt d'una línia de gel (es calcula una vegada per camí)
function tdbIceIv(P) {
  if (P.iceIv) return P.iceIv;
  const I = tdbGlacW().ice || [], near = (x, y) => I.some(L => L.some((a, i) => { const b = L[i + 1]; if (!b) return false; const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(a[0] + dx * t - x, a[1] + dy * t - y) < 24; }));
  const out = []; let from = null;
  for (let d = 0; d <= P.total; d += 8) { const on = near(...P.at(d)); if (on && from == null) from = d; if (!on && from != null) { out.push([from, d]); from = null; } }
  if (from != null) out.push([from, P.total]);
  return P.iceIv = out;
}
function tdbOnIce(e) {
  const P = tdbP(e);
  if (tdb.desfets?.some(T => T.P === P && e.dist >= T.a && e.dist <= T.b)) return false; // (la Cabana refugi l'ha desfet)
  return tdbIceIv(P).some(([a, b]) => e.dist >= a && e.dist <= b) || !!tdb.iceTmp?.some(T => T.P === P && e.dist >= T.a && e.dist <= T.b);
}
function tdbGlacTick(dt) {
  if (tdbGlacW().torb) tdbTorbTick(dt);
  if (tdb.bruts?.length) tdbBrutsTick();
  if (tdb.iceTmp?.length) for (const T of [...tdb.iceTmp]) if (tdb.time > T.until || !T.el.isConnected) { T.el.classList.add("gone"); setTimeout(() => T.el.remove(), 400); tdb.iceTmp = tdb.iceTmp.filter(o => o !== T); }
  if (tdb.desfets?.length) tdbDesfetsTick();
  if (tdb.murs?.length) tdbMursTick();
  for (const e of tdb.enemies) {
    const on = e.hp > 0 && !e.def.fake && tdbOnIce(e);
    if (on !== !!e.onIce) { e.onIce = on; e.el?.classList.toggle("skate", on); }
    if (e.iceB !== undefined) e.iceB = Math.min(TD_ICE.cap, e.iceB + e.def.speed * TD_ICE.fast * Math.min(0.8, TD_ICE.regen * (1 + (tdb.icePushK || 0))) * dt);
  }
  if ((tdb.coolT = (tdb.coolT || 0) - dt) <= 0) { tdb.coolT = 0.5; tdbCoolAll(); }
  tdbLlegTick(dt); tdbTanquesTick(); if (tdb.renos?.length) tdbRenosTick(dt);
  if (tdb.demo) for (const t of Object.values(tdb.towers)) if (TD_DEFENDERS[t.id].liquen && (t.growT = (t.growT ?? 3) - dt) <= 0) { t.growT = 3; if (t.grow >= TD_DEFENDERS[t.id].liquen.max) t.grow = -1; tdbLiquenWave(t); } // (al grimori no hi ha onades: creix amb el temps)
}
// un colp damunt del gel: patina arrere
function tdbIcePush(e) {
  const m = 1 + (tdb.icePushK ??= tdArtBonus("icePush")), k = Math.min(e.iceB ??= TD_ICE.cap, (e.def.boss || e.def.giant ? TD_ICE.bossPush : TD_ICE.push) * m); // (les Branquies de gebre i el Gorro de llana)
  if (k < 1) return;
  e.iceB -= k; e.dist = Math.max(0, e.dist - k);
}
// un tros de camí que es gela uns segons (la Gota de desgel)
function tdbIceTmp(P, d, len, dur, own = false) { // own: el gela una criatura (els bedolls no se'l beuen)
  const a = Math.max(0, d - len / 2), b = Math.min(P.total, d + len / 2), pts = []; for (let s = a; s <= b; s += 10) pts.push(tdbS(...P.at(s)).map(v => v.toFixed(0)).join(","));
  const g = el("g", { class: "tdb-icetmp" }, $("tdb-lines")), L = (w, at) => `<polyline points="${pts.join(" ")}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${at}/>`;
  g.innerHTML = L(66, 'stroke="#e8f9ff" opacity="0.75"') + L(56, 'stroke="#7fd0ea"') + L(5, 'stroke="#fff" stroke-dasharray="22 40" opacity="0.8" transform="translate(-6 -12)"');
  (tdb.iceTmp ||= []).push({ P, a, b, until: tdb.time + dur, el: g, own });
  if (tdb.iceTmp.length > 8) tdb.iceTmp[0].until = 0;
}

// ---- els enemics
// el bloc de gel que porta el Cursor (s: la mida de la distracció)
const tdbIceShell = s => { const k = s / 82, q = v => (v * k).toFixed(1);
  return `<g class="tdb-shieldb ice"><path d="M${q(-34)} ${q(2)} L${q(-39)} ${q(-46)} L${q(-22)} ${q(-82)} L${q(16)} ${q(-86)} L${q(37)} ${q(-56)} L${q(35)} ${q(2)} Z" fill="#a8ecff" fill-opacity="0.3" stroke="#e8fbff" stroke-width="3" stroke-linejoin="round"/>
    <path d="M${q(-22)} ${q(-82)} L${q(-10)} ${q(-62)} L${q(37)} ${q(-56)} M${q(-10)} ${q(-62)} L${q(-39)} ${q(-46)}" fill="none" stroke="#e8fbff" stroke-width="1.6" opacity="0.7"/><path d="M${q(-29)} ${q(-38)} V${q(-12)}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
    <path class="cr" d="M${q(12)} ${q(-84)} L${q(2)} ${q(-52)} L${q(14)} ${q(-38)} L${q(-2)} ${q(-14)} L${q(6)} ${q(2)}" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round" opacity="0"/></g>`; };
// la Barra al 99 %: en quedar-li un 1 % de vida, s'encalla uns segons i no se la pot acabar
function tdbStuck(e, amount) {
  const S = e.def.stuck, min = e.maxHp * S.at;
  if (e.stuckT == null) { if (e.hp - amount > min) return false; e.stuckT = tdb.time + S.dur; e.hp = min; e.hpBar?.setAttribute("width", "1"); e.el?.classList.add("stuck99"); tdbTellE(e, "99 %…", "#7fe8ff"); return true; }
  return tdb.time < e.stuckT;
}
const tdbTellE = (e, txt, c) => { const [sx, sy] = tdbS(...tdbPos(e)); tdbNumber(sx, sy - e.size - 24, txt, c, true); };
const tdbNearT = (e, R) => { const [x, y] = tdbPos(e); return Object.values(tdb.towers).filter(tdbFree).map(t => [t, Math.hypot(tdb.world.slots[t.slot][0] - x, tdb.world.slots[t.slot][1] - y)]).filter(([, d]) => d < R).sort((a, b) => a[1] - b[1]).map(o => o[0]); };
function tdbGlacEnemy(e, d, dt) {
  tdbTorbEnemy(e, d, dt); // (els del món 2)
  if (d.reboot && (e.rbT = (e.rbT || 0) + dt) >= d.reboot.every) { // la Pantalla blava: les criatures de prop es reinicien
    e.rbT = 0; const [sx, sy] = tdbS(...tdbPos(e)); tdbFx("ring", sx, sy - e.size * 0.4, "#4a9aff", d.reboot.radius); tdbTellE(e, ":( reinici", "#9fc8ff");
    for (const t of tdbNearT(e, d.reboot.radius)) { t.sleepT = Math.max(t.sleepT, d.reboot.dur); t.shots -= t.shots % (TD_DEFENDERS[t.id].special?.every || 1); t.el?.classList.add("rebooting"); setTimeout(() => t.el?.classList.remove("rebooting"), d.reboot.dur * 1000); }
  }
  if (d.bore && (e.boT2 = (e.boT2 || 0) + dt) >= d.bore.every) { // l'Escarabat perforador: serradures i ritme molt més lent
    const L = tdbNearT(e, d.bore.radius).slice(0, d.bore.n); if (!L.length) return;
    e.boT2 = 0; tdbTellE(e, "crec-crec", "#e8b070");
    for (const t of L) { t.lagT = d.bore.dur; t.lagMult = d.bore.mult;
      const [x, y] = tdbS(...tdb.world.slots[t.slot]), g = el("g", { class: "tdb-bore", transform: `translate(${x.toFixed(0)} ${y.toFixed(0)})` }, $("tdb-fx")); g.style.setProperty("--dur", `${d.bore.dur}s`);
      g.innerHTML = `${[[-20, -30], [14, -52], [22, -14]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="6" fill="#1a0e06" stroke="#e8b070" stroke-width="2"/>${[0, 1, 2].map(k => `<circle class="bo-d" cx="${a + k * 4 - 4}" cy="${b + 6}" r="2.4" fill="#e8c890" style="animation-delay:${(i * 0.2 + k * 0.25).toFixed(2)}s"/>`).join("")}`).join("")}`;
      setTimeout(() => g.remove(), d.bore.dur * 1000); }
  }
}
function tdbGlacKill(e) { // quan en cau una
  if (e.def.bruta && !(e.forgetT > 0)) tdbBruta(tdbP(e), e.dist, e.def.bruta);
  if (e.def.thaw && !(e.forgetT > 0)) tdbIceTmp(tdbP(e), e.dist, e.def.thaw.len, e.def.thaw.dur);
  if (!tdb.enemies.some(o => o.def.absorb)) return;
  const [x, y] = tdbPos(e);
  for (const o of tdb.enemies) if (o !== e && o.hp > 0 && o.def.absorb && (o.growK || 1) < o.def.absorb.max && tdbDistTo(o, x, y) <= o.def.absorb.radius) { // el Toll que creix se la beu
    const A = o.def.absorb, k = Math.min(A.max, (o.growK || 1) + A.hp), add = o.maxHp / (o.growK || 1) * (k - (o.growK || 1));
    o.growK = k; o.maxHp += add; o.hp += add; tdbGrowArt(o, 1 + (k - 1) * 0.7); tdbTellE(o, "glup!", "#7fd0ea");
  }
}

// ---- les criatures. El Dissipador refreda les del voltant (t.coolK: el ritme de més; no se suma)
function tdbCoolAll() {
  const T = Object.values(tdb.towers), D = T.filter(t => TD_DEFENDERS[t.id].cool);
  for (const t of T) {
    const [x, y] = tdb.world.slots[t.slot] || [0, 0];
    const k = D.reduce((m, o) => { const C = TD_DEFENDERS[o.id].cool, [a, b] = tdb.world.slots[o.slot]; return o !== t && Math.hypot(a - x, b - y) <= C.radius ? Math.max(m, C.k * Math.min(1.5, o.stats.ability || 1)) : m; }, 0);
    if (!!k !== !!t.coolK && t.el) { t.el.querySelector(".tdb-cool")?.remove();
      if (k) t.el.insertAdjacentHTML("afterbegin", `<g class="tdb-cool"><ellipse cy="34" rx="58" ry="20" fill="#a8ecff" opacity="0.16"/><ellipse cy="34" rx="58" ry="20" fill="none" stroke="#a8ecff" stroke-width="2.4" stroke-dasharray="3 11" stroke-linecap="round"/></g>`); }
    t.coolK = k;
  }
}
// el Líquen: creix una vegada per onada
function tdbLiquen(t, n) { const L = TD_DEFENDERS[t.id].liquen; t.grow = Math.min(L.max, n); if (t.svg) { t.svg.classList.remove("lq0", "lq1", "lq2", "lq3"); t.svg.classList.add(`lq${Math.min(3, Math.floor(t.grow / L.max * 3.01))}`); } }
function tdbLiquenWave(t) {
  tdbLiquen(t, (t.grow ?? -1) + 1); const L = TD_DEFENDERS[t.id].liquen, [x, y] = tdbS(...tdb.world.slots[t.slot]);
  tdb.mana += L.mana; tdbNumber(x, y - 90, `+${L.mana} maná`, "#a8f0ff"); tdbRestart(t.svg, "creix");
}
const tdbLast = () => tdb.projs[tdb.projs.length - 1];
Object.assign(TDB_PARC, {
  // Floc de Koch: ×4/3 a cada tir, i al quart es desfà
  koch(t, e) {
    const K = TD_DEFENDERS.flockoch.koch, n = t.koch || 0;
    tdbProjectile(t, e, t.stats.dmg * K.k ** n, { from: tdbThrowFrom(t, "c"), html: TD_ART.flockoch.projs[n] });
    t.koch = n >= K.max ? 0 : n + 1;
    if (t.svg) { t.svg.classList.remove("kc0", "kc1", "kc2", "kc3"); t.svg.classList.add(`kc${t.koch}`); tdbRestart(t.svg, t.koch ? "neix" : "desfa", "neix", "desfa"); }
  },
  // Pingüí del terminal: ls, cd, rm
  terminal(t, e) {
    const k = (t.shots - 1) % 3, T = TD_DEFENDERS.pingui.term;
    tdbProjectile(t, e, t.stats.dmg * (k === 2 ? T.mult : 1), { from: tdbPc(t, 3, k), html: TD_ART.pingui.projs[k] });
    if (k === 2) tdbLast().scale *= 1.25;
  },
  fred(t, e) { tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, 1) }); },
  // Avet nevat: el grapat de neu esguita les del voltant
  neu(t, e) {
    const N = TD_DEFENDERS.avetnevat.neu;
    tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, N.n) });
    tdbLast().onHit = (p, o) => { const [x, y] = tdbPos(o); tdbBurst("neu", ...tdbS(x, y - o.size * 0.45), N.radius * 0.7, "#dff8ff");
      for (const k of tdb.enemies) if (k !== o && k.hp > 0 && tdbDistTo(k, x, y) <= N.radius) tdbDamage(k, p.dmg * N.k, t); };
  },
  // Raquetes de neu: cada colp a la mateixa, més mal
  rastre(t, e) {
    const R = TD_DEFENDERS.raquetes.rastre, n = t.rasOn === e.uid ? t.rasN = Math.min(R.max, (t.rasN || 0) + 1) : t.rasN = 0; t.rasOn = e.uid;
    tdbProjectile(t, e, t.stats.dmg * (1 + n * R.per), { from: tdbPc(t, 2) });
    if (n === R.max) tdbRestart(t.svg, "rastre");
  },
  // Llebre àrtica: el bot, el rebot i la marca
  bot(t, e) {
    const B = TD_DEFENDERS.llebreartica.bot, A = TD_ART.llebreartica, [tx] = tdbS(...tdbTPos(t)), look = (x0, o) => `<g transform="scale(${tdbS(...tdbPos(o))[0] > x0 ? -1 : 1} 1)">${A.proj}</g>`;
    tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, 1), html: look(tx, e) });
    const hop = left => (p, o) => { tdbMark(o, B.mark * Math.min(1.5, t.stats.ability)); if (left <= 0) return;
      const [x, y] = tdbPos(o), next = tdb.enemies.filter(k => k !== o && tdbVisible(k) && !k.def.pile && tdbDistTo(k, x, y) <= B.radius).sort((a, b) => tdbDistTo(a, x, y) - tdbDistTo(b, x, y))[0];
      if (!next) return;
      tdbLater(0.01, () => { if (!tdb || tdb.over || next.hp <= 0) return; tdbProjectile(t, next, p.dmg * B.k, { from: [x, y - o.size * 0.5], html: look(tdbS(x, y)[0], next) }); tdbLast().onHit = hop(left - 1); }); };
    tdbLast().onHit = hop(B.jumps + (t.stats.ability > 1.3 ? 1 : 0));
  },
  liquen(t, e) { const L = TD_DEFENDERS.liquen.liquen; if (t.grow == null) tdbLiquen(t, 0); tdbProjectile(t, e, t.stats.dmg * (1 + (t.grow || 0) * L.per), { from: tdbPc(t, 3) }); },
});

// ---- les èpiques (23/12)
const tdbDm = t => t.stats.dmg * tdbAuraMult(t);
const tdbOld = t => tdbInRange(t).filter(o => !o.def.pile).sort((a, b) => a.uid - b.uid); // (de la que fa més temps que va entrar a la més nova)
// la Guineu: el sector (o la volta sencera), dibuixat com un radar de coordenades polars
function tdbPolarFx(t, a, half, big) {
  if (!tdbFxOn()) return;
  const [x, y] = tdbS(...tdbTPos(t)), R = t.stats.range, g = el("g", { class: `tdb-polar${big ? " volta" : ""}`, transform: `translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(a * 57.2958).toFixed(1)})` }, $("tdb-lines"));
  const h = half * Math.PI / 180, p = (r, q) => `${(Math.cos(q) * r).toFixed(0)} ${(Math.sin(q) * r).toFixed(0)}`, c = TD_GLOW.alg;
  g.innerHTML = `<path class="po-s" d="M0 0 L${p(R, -h)} A${R} ${R} 0 0 1 ${p(R, h)} Z" fill="${c}" opacity="0.3"/>${[0.34, 0.67, 1].map(k => `<path d="M${p(R * k, -h)} A${(R * k).toFixed(0)} ${(R * k).toFixed(0)} 0 0 1 ${p(R * k, h)}" fill="none" stroke="${k === 1 ? "#fff" : c}" stroke-width="${k === 1 ? 4 : 2}"/>`).join("")}<path d="M0 0 H${R}" stroke="#fff" stroke-width="2.4" stroke-dasharray="8 6"/>`;
  setTimeout(() => g.remove(), big ? 800 : 420);
}
const tdbAngTo = (t, o) => { const [x, y] = tdbS(...tdbTPos(t)), [a, b] = tdbS(...tdbPos(o)); return Math.atan2(b - y, a - x); };
// el Superconductor: la descàrrega que passa d'una a l'altra sense perdre mal
function tdbSuper(t, e, jumps, k = 1) {
  const S = TD_DEFENDERS.superconductor.sup, hit = new Set([e]); let from = tdbThrowFrom(t, "c"), cur = e; if (e.onIce) jumps++; // (damunt del gel, un salt més)
  for (let i = 0; cur && i <= jumps; i++) {
    const [x, y] = tdbPos(cur), to = [x, y - cur.size * 0.45]; if (tdbFxOn()) { tdbBolt(tdbS(...from), tdbS(...to), i ? "#e8fbff" : TD_GLOW.maq); tdbFx("pop", ...tdbS(...to), TD_GLOW.maq); }
    hit.add(cur); const dead = cur; from = to; cur = tdb.enemies.filter(o => !hit.has(o) && tdbVisible(o) && !o.def.pile && tdbDistTo(o, x, y) <= S.radius).sort((a, b) => tdbDistTo(a, x, y) - tdbDistTo(b, x, y))[0];
    tdbDamage(dead, tdbDm(t) * k, t, jumps > S.jumps);
  }
}
// el Mussol: A (més de mitja vida) ⊕ B (marcada)
const tdbXor = o => (o.hp > o.maxHp / 2) !== (o.mark > 0 || o.vuln > 0);
// el Linx: les que encara no l'han vist
const tdbUnseen = t => tdbInRange(t).filter(o => !o.def.pile && !o.linx?.has(t.uid)).sort((a, b) => b.hp - a.hp);
function tdbLinxJump(t, e, k, opts = {}) {
  const A = TD_ART.linx, [x] = tdbS(...tdbTPos(t));
  tdbProjectile(t, e, t.stats.dmg * k, { html: `<g transform="scale(${tdbS(...tdbPos(e))[0] > x ? -1 : 1} 1)">${A.proj}</g>`, big: k > 1, ...opts });
  if (k > 1) { tdbLast().onHit = (p, o) => tdbTellE(o, "sorpresa!", TD_GLOW.fau); tdbLast().scale *= 1.15; }
  (e.linx ||= new Set()).add(t.uid);
}
Object.assign(TDB_PARC, {
  polar(t, e) {
    if (t.skip) { t.skip = false; return; } // (ja ha fet la volta completa)
    const h = TD_DEFENDERS.guineu.polar.half, a = tdbAngTo(t, e); tdbPolarFx(t, a, h);
    for (const o of tdbInRange(t)) { let q = Math.abs(tdbAngTo(t, o) - a); if (q > Math.PI) q = 2 * Math.PI - q; if (q <= h * Math.PI / 180) tdbDamage(o, tdbDm(t), t); }
  },
  cua(t, e) {
    if (t.skip) { t.skip = false; return; }
    const o = tdbOld(t)[0] || e, A = TD_ART.gossos, [x] = tdbS(...tdbTPos(t));
    tdbProjectile(t, o, t.stats.dmg, { from: tdbPc(t, 3), html: `<g transform="scale(${tdbS(...tdbPos(o))[0] > x ? -1 : 1} 1)">${A.proj}</g>` });
  },
  super(t, e) { if (t.skip) { t.skip = false; return; } tdbSuper(t, e, TD_DEFENDERS.superconductor.sup.jumps); tdbPc(t, 1); },
  xor(t, e) {
    if (t.skip) { t.skip = false; return; }
    const all = tdbInRange(t).filter(o => !o.def.pile).sort((a, b) => b.dist - a.dist), o = all.find(tdbXor) || e, k = (t.shots - 1) % 2; // (si en veu una que complix la condició, tria eixa)
    tdbProjectile(t, o, t.stats.dmg, { from: tdbPc(t, 2), html: TD_ART.mussol.projs[k] });
    tdbLast().onHit = (p, q) => { if (tdbXor(q)) { p.dmg *= TD_DEFENDERS.mussol.xor.k; tdbTellE(q, "A ⊕ B", TD_GLOW.dad); } };
  },
  sonda(t, e) {
    const S = TD_DEFENDERS.sondaneu.sonda; if (t.skip) { t.skip = false; return; }
    tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, 1) });
    tdbLast().onHit = (p, o) => { o.vuln = Math.max(o.vuln, Math.min(S.max, (o.vulnT > 0 ? o.vuln : 0) + S.per)); o.vulnT = Math.max(o.vulnT, S.dur * Math.min(1.5, t.stats.ability)); };
  },
  linx(t, e) {
    if (t.skip) { t.skip = false; return; }
    const n = tdbUnseen(t)[0]; tdbLinxJump(t, n || e, n ? TD_DEFENDERS.linx.linx.first : 1, { from: tdbPc(t, 1) });
  },
});
Object.assign(TD_SPECIAL_FX, {
  volta: (t, s, target, ab) => { t.skip = true; const a = tdbAngTo(t, target); tdbPolarFx(t, a, 179.9, true); tdbRestart(t.svg, "volta");
    for (const o of tdbInRange(t)) tdbDamage(o, tdbDm(t) * s.mult * ab, t, true); const [x, y] = tdbS(...tdbTPos(t)); tdbNumber(x, y - 112, "θ = 360°", TD_GLOW.alg, true); },
  buidacua: (t, s, target, ab) => { t.skip = true; const L = tdbOld(t); if (!L.length) L.push(target); const [x, y] = tdbS(...tdbTPos(t));
    for (let k = 0; k < s.n; k++) { const o = L[k % L.length]; tdbProjectile(t, o, t.stats.dmg * s.mult * ab, { from: tdbPc(t, 3, k), html: `<g transform="scale(${tdbS(...tdbPos(o))[0] > x ? -1 : 1} 1)">${TD_ART.gossos.proj}</g>` }); }
    tdbNumber(x, y - 112, "flush()", TD_GLOW.prg, true); },
  zeroohm: (t, s, target, ab) => { t.skip = true; tdbSuper(t, target, s.jumps, Math.min(1.6, ab)); tdbRestart(t.svg, "zero"); const [x, y] = tdbS(...tdbTPos(t)); tdbNumber(x, y - 112, "0 Ω", TD_GLOW.maq, true); },
  udol: (t, s, target, ab) => { t.skip = true; const [x, y] = tdbPos(target), [sx, sy] = tdbS(x, y); tdbBurst("eco", sx, sy - target.size * 0.4, s.radius, TD_GLOW.dad); tdbRestart(t.svg, "udol");
    for (const o of tdb.enemies.filter(q => q.hp > 0 && tdbDistTo(q, x, y) <= s.radius)) { const v = tdbXor(o); if (v) tdbTellE(o, "A ⊕ B", TD_GLOW.dad); tdbDamage(o, tdbDm(t) * s.mult * (v ? TD_DEFENDERS.mussol.xor.k : 1) * ab, t, true); } },
  allaueta: (t, s, target, ab) => {
    for (const T of (tdb.tanques || []).filter(q => q.t === t)) { const [sx, sy] = tdbS(T.x, T.y); tdbBurst("neu", sx, sy - 20, 90, "#dff8ff"); tdbRestart(T.g, "cau");
      for (const o of tdb.enemies.filter(q => q.hp > 0 && !q.def.pile && tdbDistTo(q, T.x, T.y) <= s.radius)) { tdbDamage(o, tdbDm(t) * s.mult * ab, t, true); o.dist = Math.max(0, o.dist - (o.def.boss || o.def.giant ? s.boss : s.back)); } }
    tdbShakeMap?.(3, 160); },
  puntfeble: (t, s, target, ab) => { t.skip = true; const o = tdbInRange(t).filter(q => !q.def.pile).sort((a, b) => b.hp - a.hp)[0] || target;
    tdbProjectile(t, o, t.stats.dmg * s.mult * ab, { from: tdbPc(t, 1), big: true }); tdbLast().scale *= 1.4; tdbLast().onHit = (p, q) => tdbTellE(q, "punt feble!", TD_GLOW.pin); },
  emboscada: (t, s, target, ab) => { t.skip = true; const all = tdbInRange(t).filter(q => !q.def.pile).sort((a, b) => b.hp - a.hp), from = tdbPc(t, 1); if (!all.length) all.push(target);
    for (const o of all.slice(0, s.n)) tdbLinxJump(t, o, TD_DEFENDERS.linx.linx.first * Math.min(1.5, ab), { from }); },
  // la rabera: quatre rens que corren pel camí cap a l'entrada
  migracio: (t, s, target, ab) => { const P = tdbP(target), d0 = Math.min(P.total - 20, target.dist + 190);
    for (let k = 0; k < s.n; k++) { const g = el("g", { class: "tdb-reno" }, $("tdb-fx")); g.innerHTML = `<g class="rn-in"><g transform="scale(0.72) translate(-60 -100)">${TD_ART.ren.corre}</g></g>`;
      (tdb.renos ||= []).push({ t, P, d: d0 + k * 62, end: Math.max(10, d0 - s.len), side: k % 2 ? 15 : -15, dmg: tdbDm(t) * s.mult * ab, s, hit: new Set(), el: g }); }
    tdbTellE(target, "🦌 migració", TD_GLOW.cns); tdbRestart(t.svg, "crida"); },
});
// els que corren pel camí cap a l'entrada: els rens i el trineu (v: velocitat; ice: mal de més al gel; knock: espenta)
function tdbRenosTick(dt) {
  for (const R of [...tdb.renos]) {
    R.d -= (R.v || 330) * dt; const on = R.d <= R.P.total;
    if (R.d <= R.end || tdb.towers[R.t.slot] !== R.t || !R.el.isConnected) { R.el.classList.add("gone"); setTimeout(() => R.el.remove(), 300); tdb.renos = tdb.renos.filter(o => o !== R); R.done?.(); continue; }
    const [x, y] = R.P.at(Math.min(R.P.total, R.d)), [x2, y2] = R.P.at(Math.max(0, Math.min(R.P.total, R.d) - 8)), [sx, sy] = tdbS(x, y), [ax, ay] = tdbS(x2, y2);
    if (Math.abs(ax - sx) > 1) R.m = ax > sx ? -1 : 1;
    const gel = R.ice && tdbIceIv(R.P).some(([a, b]) => R.d >= a && R.d <= b); if (R.ice) R.el.classList.toggle("gel", gel);
    const rot = R.ice && Math.abs(ay - sy) > 2 ? (ay > sy ? -1 : 1) * (R.m || 1) * 62 : 0; // (el trineu s'inclina en pujar i baixar)
    R.el.style.opacity = on ? 1 : 0; R.el.setAttribute("transform", `translate(${sx.toFixed(0)} ${(sy + R.side).toFixed(0)}) rotate(${rot}) scale(${R.m || 1} 1)`);
    if (on) for (const e of tdb.enemies) if (e.hp > 0 && !e.def.pile && !R.hit.has(e) && tdbDistTo(e, x, y) < 34) { tdbDamage(e, R.dmg * (gel ? R.ice : 1) * Math.max(0.3, (R.fall || 1) ** R.hit.size), R.t, gel); R.hit.add(e); if (R.s) tdbSlow(e, R.s.slow, R.s.dur);
      if (R.knock && e.hp > 0) e.dist = Math.max(0, e.dist - (e.def.boss || e.def.giant ? R.boss : R.knock)); }
  }
}
// les tanques de la Barrera d'allaus: als llocs on el camí li passa més a prop. Cada distracció s'hi para una vegada
function tdbTancaHtml(ang) {
  return `<g transform="rotate(${ang.toFixed(0)})"><path d="M-6 -46 Q-26 0 -6 46 L4 46 V-46 Z" fill="#e8f8ff" stroke="#8fc0dc" stroke-width="2"/>${[-40, -20, 0, 20, 40].map(y => `<rect x="-2" y="${y - 7}" width="9" height="14" rx="1.5" fill="#a87244" stroke="#4a2c18" stroke-width="1.6"/>`).join("")}<path d="M2.5 -46 V46" stroke="#4a2c18" stroke-width="2.6"/></g>`; }
const tdbTancaSpots = (slot, range, n) => { // (primer els llocs sense gel: allà sí que les para)
  const ice = f => tdb.paths.some(P => tdbIceIv(P).some(([a, b]) => { for (let d = a; d <= b; d += 12) { const [x, y] = P.at(d); if (Math.hypot(x - f.x, y - f.y) < 26) return true; } return false; }));
  return tdbFireSpots(slot, range).map(f => [ice(f), f]).sort((a, b) => a[0] - b[0]).slice(0, n).map(o => o[1]); };
function tdbTanquesTick() {
  for (const t of Object.values(tdb.towers)) { const T = TD_DEFENDERS[t.id].tanca; if (!T || (tdb.tanques ||= []).some(q => q.t === t && q.g.isConnected)) continue;
    tdb.tanques = tdb.tanques.filter(q => q.t !== t);
    for (const f of tdbTancaSpots(t.slot, t.stats.range, T.n)) { const [sx, sy] = tdbS(f.x, f.y), g = el("g", { class: "tdb-tanca", transform: `translate(${sx.toFixed(0)} ${sy.toFixed(0)})` }, $("tdb-lines"));
      g.innerHTML = tdbTancaHtml(tdbTancaAng(f)); tdb.tanques.push({ t, x: f.x, y: f.y, g, on: new Set() }); } }
  if (!tdb.tanques?.length) return;
  for (const q of [...tdb.tanques]) {
    if (tdb.towers[q.t.slot] !== q.t) { q.g.remove(); tdb.tanques = tdb.tanques.filter(o => o !== q); continue; }
    const T = TD_DEFENDERS[q.t.id].tanca;
    for (const e of tdb.enemies) if (e.hp > 0 && !e.def.pile && !q.on.has(e.uid) && tdbDistTo(e, q.x, q.y) < 20) { q.on.add(e.uid); e.stunT = Math.max(e.stunT, e.def.boss || e.def.giant ? T.boss : T.hold); tdbRestart(q.g, "xoc"); tdbDamage(e, tdbDm(q.t) * T.k, q.t); }
  }
}
// l'angle del camí en eixe punt, a la pantalla (la tanca, de través)
function tdbTancaAng(f) { let best = [1e9, 0]; for (const P of tdb.paths) for (let d = 0; d < P.total - 6; d += 8) { const [x, y] = P.at(d), k = Math.hypot(x - f.x, y - f.y); if (k < best[0]) { const a = tdbS(x, y), b = tdbS(...P.at(d + 6)); best = [k, Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI]; } } return best[1]; }
TD_STRUCTS.tanca = { match: D => !!D.tanca, html: (slot, st, D) => tdbTancaSpots(slot, st.range, D.tanca.n).map(f => { const [x, y] = tdbS(f.x, f.y); return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="44" class="parc-prev sm" fill="none" stroke-width="4"/>`; }).join("") };

// ---- les llegendàries (23/12): tot amb la seua animació, res dels efectes genèrics
// l'Iceberg: el que hi ha davall de l'aigua (t.fons) es veu pujar dins del dibuix (--fons)
function tdbBergIce(src, v) { for (const t of Object.values(tdb.towers)) { const B = TD_DEFENDERS[t.id].berg; if (B && t !== src) { t.fons = Math.min(Math.max(t.fons || 0, t.stats.dmg * B.max), (t.fons || 0) + v * B.gel); t.bergNew = true; } } } // (el que peguen les altres damunt del gel també s'afona ací)
const tdbBergShow = t => t.svg?.style.setProperty("--fons", Math.min(1, (t.fons || 0) / (t.stats.dmg * 3.6)).toFixed(3));
// el Commit congelat: el glaçó damunt de la distracció i, quan es trenca, on estava apuntada
function tdbCheckout(t, e, s, ab) {
  const c = e.commits?.[t.uid], sz = e.size, back = Math.min(e.def.boss || e.def.giant ? s.boss : s.back, Math.max(30, e.dist - (c ?? 0)));
  e.el?.insertAdjacentHTML("beforeend", tdbIceShell(sz * 0.95).replace("tdb-shieldb ice", "tdb-glaco")); e.stunT = Math.max(e.stunT, s.freeze); e.frozenT = tdb.time + s.freeze;
  tdbLater(s.freeze, () => { if (!tdb || tdb.over || e.hp <= 0) return; e.el?.querySelector(".tdb-glaco")?.remove();
    const [x0, y0] = tdbS(...tdbPos(e)); e.dist = Math.max(0, e.dist - back); const [x1, y1] = tdbS(...tdbPos(e));
    tdbBurst("gelcrac", x0, y0 - sz * 0.45, 50, "#a8ecff"); tdbBurst("revert", x1, y1 - sz * 0.45, sz * 0.7, TD_GLOW.prg);
    if (tdbFxOn()) { const g = el("path", { class: "tdb-revert", d: `M${x0.toFixed(0)} ${(y0 - 30).toFixed(0)} Q${((x0 + x1) / 2).toFixed(0)} ${(Math.min(y0, y1) - 110).toFixed(0)} ${x1.toFixed(0)} ${(y1 - 30).toFixed(0)}`, pathLength: 1 }, $("tdb-fx")); setTimeout(() => g.remove(), 700); }
    tdbNumber(x1, y1 - sz - 24, "git checkout", TD_GLOW.prg, true); tdbDamage(e, tdbDm(t) * s.mult * ab, t, true); });
}
// el Trineu maglev: ix de la part del camí més avançada del seu abast, on hi ha distraccions
function tdbSled(t, e, n) {
  const M = TD_DEFENDERS.maglev.mag, P = tdbP(e), d0 = Math.min(P.total - 10, e.dist + 120);
  t.svg?.classList.add("fora");
  for (let k = 0; k < n; k++) { const g = el("g", { class: "tdb-sled" }, $("tdb-fx")); g.innerHTML = `<g transform="scale(0.9)">${TD_ART.maglev.sled}</g>`;
    (tdb.renos ||= []).push({ t, P, d: d0 + k * 74, end: Math.max(6, d0 - M.len), side: 0, dmg: tdbDm(t), hit: new Set(), el: g, v: M.speed, ice: M.ice, fall: M.fall, knock: M.knock, boss: M.boss, done: k === n - 1 ? () => t.svg?.classList.remove("fora") : null }); }
}
// el Testimoni de gel: els millors colps dels últims segons (t.capes: [valor, color, quan])
function tdbTestiNote(src, v) {
  if (TD_DEFENDERS[src.id]?.testi || src.slot == null) return;
  for (const t of Object.values(tdb.towers)) { const T = TD_DEFENDERS[t.id].testi; if (!T) continue; const L = t.capes ||= [];
    if (L.length >= T.n && v <= L[L.length - 1][0]) continue;
    L.push([v, TD_ELEMENTS[TD_DEFENDERS[src.id]?.el]?.color || "#fff", tdb.time]); L.sort((a, b) => b[0] - a[0]); L.length = Math.min(L.length, T.n); t.capesNew = true; }
}
const tdbTestiDmg = (t, c) => { const T = TD_DEFENDERS.testimoni.testi; return Math.min(t.stats.dmg * T.max, t.stats.dmg + (c ? c[0] * T.k : 0)); };
function tdbTestiShow(t) { t.capesNew = false; t.svg?.querySelectorAll(".capa").forEach((n, i) => n.style.setProperty("--cc", t.capes?.[i]?.[1] || "#9adcf0")); }
// el Bosc de bedolls: els rebrots, al voltant de l'arbre mare, units per l'arrel
const TD_BROTS = [[-74, 26], [72, 32], [-46, -44], [52, -40]];
function tdbBedDraw(t) {
  t.el?.querySelectorAll(".tdb-brots").forEach(n => n.remove()); t.brotEls = null; const n = t.brots || 0; t.brotsN = n; if (!t.el || !n) return;
  t.el.insertAdjacentHTML("beforeend", `<g class="tdb-brots">${TD_BROTS.slice(0, n).map(([x, y], i) => `<path class="arrel" d="M0 32 Q${x / 2} ${y + 34} ${x} ${y + 22}"/><g transform="translate(${x} ${y + 22}) scale(0.62)"><g class="brot b${i}">${TD_ART.bedolls.brot}</g></g>`).join("")}</g>`);
}
// les arrels es beuen els tolls de gel que deixen les gotes i ho tornen en fulles
function tdbBeu(t) {
  const [x, y] = tdb.world.slots[t.slot], q = tdb.iceTmp.find(T => !T.own && !T.beu && Math.hypot(T.P.at((T.a + T.b) / 2)[0] - x, T.P.at((T.a + T.b) / 2)[1] - y) <= t.stats.range); if (!q) return;
  q.beu = true; q.until = Math.min(q.until, tdb.time + 0.7); const [sx, sy] = tdbS(x, y), [a, b] = tdbS(...q.P.at((q.a + q.b) / 2));
  tdbGz("bd-beu", sx, sy + 30, `<path pathLength="1" d="M${(a - sx).toFixed(0)} ${(b - sy - 30).toFixed(0)} Q${((a - sx) / 2 + 24).toFixed(0)} ${((b - sy) / 2 + 26).toFixed(0)} 0 0"/>`, 900, "tdb-lines");
  tdbLater(0.7, () => { if (!tdbLive() || tdb.towers[t.slot] !== t) return; tdbRestart(t.svg, "batega"); const L = tdbReal(t).sort((u, v) => v.dist - u.dist); for (let i = 0; i < TD_DEFENDERS.bedolls.bed.beu && L.length; i++) tdbProjectile(t, L[i % L.length], t.stats.dmg * 0.6, { from: tdbThrowFrom(t, "c") }); });
}
function tdbBedWave(t) { t.brots = Math.min(TD_DEFENDERS.bedolls.bed.max, (t.brots ?? -1) + 1); }
// la Manada: quants llops hi ha ara
function tdbPack(t) { const M = TD_DEFENDERS.llops.manada, [x, y] = tdb.world.slots[t.slot]; return Math.min(M.max, M.base + Object.values(tdb.towers).filter(o => o !== t && Math.hypot(tdb.world.slots[o.slot][0] - x, tdb.world.slots[o.slot][1] - y) <= M.radius).length); }
function tdbWolves(t, e, n, k, extra) {
  const [tx] = tdbS(...tdbTPos(t)), from = tdbPc(t, 1), m = tdbS(...tdbPos(e))[0] > tx ? -1 : 1;
  for (let i = 0; i < n; i++) tdbLater(i * 0.07 + 0.001, () => { if (!tdb || tdb.over) return; const o = e.hp > 0 ? e : tdbTargets(t)[0]; if (!o) return;
    tdbProjectile(t, o, t.stats.dmg * k, { from: [from[0] + (i % 3 - 1) * 16, from[1] + (i % 2 ? 14 : -8)], html: `<g transform="scale(${m} 1)">${TD_ART.llops.proj}</g>` }); if (extra) tdbLast().onHit = extra; });
}
function tdbLlegTick(dt) {
  const T = Object.values(tdb.towers); tdb.testiOn = T.some(t => TD_DEFENDERS[t.id].testi); tdb.bergOn = T.some(t => TD_DEFENDERS[t.id].berg); tdbMiticTick(dt, T);
  for (const t of T) { const D = TD_DEFENDERS[t.id];
    if (t.bergNew && (t.bergT = (t.bergT || 0) - dt) <= 0) { t.bergT = 0.4; t.bergNew = false; tdbBergShow(t); }
    if (D.bed && tdb.iceTmp?.length) tdbBeu(t);
    if (D.testi && t.capes) { const n = t.capes.length; t.capes = t.capes.filter(c => tdb.time - c[2] < D.testi.dur); if (n !== t.capes.length || t.capesNew) tdbTestiShow(t); }
    if (D.bed) { if (tdb.demo && (t.growT = (t.growT ?? 2.5) - dt) <= 0) { t.growT = 2.5; t.brots = ((t.brots || 0) + 1) % 5; } t.brots ??= 0; if (t.brotsN !== t.brots || (t.brots && !t.el?.querySelector(".tdb-brots"))) tdbBedDraw(t); }
    if (D.manada && (t.packT = (t.packT || 0) - dt) <= 0) { t.packT = 0.5; const n = tdbPack(t); if (n !== t.packN) { t.packN = n; t.svg?.querySelectorAll(".ulls-nit").forEach((g, i) => g.classList.toggle("on", i < n - 2)); } }
    if (D.rogle && (t.rogT = (t.rogT || 0) - dt) <= 0) { t.rogT = 0.4; const [x, y] = tdb.world.slots[t.slot];
      for (const o of T) if (o !== t && Math.hypot(tdb.world.slots[o.slot][0] - x, tdb.world.slots[o.slot][1] - y) <= D.rogle.radius) { o.protectUntil = Math.max(o.protectUntil || 0, tdb.time + 0.8); o.sleepT = 0; o.lagT = 0; } }
  }
}
Object.assign(TDB_PARC, {
  iceberg(t, e) {
    if (t.skip) { t.skip = false; return; }
    const B = TD_DEFENDERS.iceberg.berg; t.fons = (t.fons || 0) + tdbDm(t) * (1 - B.tip); tdbBergShow(t);
    tdbProjectile(t, e, t.stats.dmg * B.tip, { from: tdbPc(t, 1) });
  },
  commit(t, e) {
    if (t.skip) { t.skip = false; return; }
    tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, 1) });
    tdbLast().onHit = (p, o) => { if (o.commits?.[t.uid] != null) return; (o.commits ||= {})[t.uid] = Math.max(0, o.dist - 40); if (tdbFxOn()) { const [sx, sy] = tdbS(...tdbP(o).at(Math.max(0, o.dist - 40))), g = el("g", { class: "tdb-hash", transform: `translate(${sx.toFixed(0)} ${sy.toFixed(0)})` }, $("tdb-lines"));
      g.innerHTML = `<circle r="7" fill="#04100c" stroke="${TD_GLOW.prg}" stroke-width="3"/><circle r="2.4" fill="#fff"/><text y="22" text-anchor="middle">${(o.uid * 7919 % 0xffffff).toString(16).padStart(6, "0")}</text>`; setTimeout(() => g.remove(), 2600); } };
  },
  maglev(t, e) { if (t.skip) { t.skip = false; return; } tdbSled(t, e, 1); },
  testimoni(t, e) {
    if (t.skip) { t.skip = false; return; }
    const n = t.capes?.length || 0, i = n ? (t.capaI = ((t.capaI ?? -1) + 1) % n) : 0, c = t.capes?.[i];
    const cap = t.svg?.querySelector(`.capa.c${i}`); if (cap) tdbRestart(cap, "ix");
    tdbProjectile(t, e, tdbTestiDmg(t, c), { from: tdbThrowFrom(t, "c"), html: `<g style="--cc:${c?.[1] || "#9adcf0"}">${TD_ART.testimoni.proj}</g>` });
  },
  bedoll(t, e) {
    if (t.skip) { t.skip = false; return; }
    const B = TD_DEFENDERS.bedolls.bed, [x, y] = tdbTPos(t);
    tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, 4) });
    const L = tdbInRange(t).filter(o => !o.def.pile);
    for (let i = 0; i < (t.brots || 0); i++) { const [a, b] = TD_BROTS[i], [sx, sy] = tdbS(x, y), from = tdbM(sx + a, sy + b - 34), o = L[(i + 1) % L.length] || e;
      tdbProjectile(t, o, t.stats.dmg * B.k, { from }); tdbLast().scale *= 0.7; const g = t.el?.querySelector(`.brot.b${i}`); if (g) tdbRestart(g, "tira"); }
  },
  caliu(t, e) {
    if (t.skip) { t.skip = false; return; }
    const C = TD_DEFENDERS.cabana.caliu; tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, 1) });
    tdbLast().onHit = (p, o) => tdbCrema(t, o, C.dps, C.dur);
  },
  llops(t, e) { if (t.skip) { t.skip = false; return; } tdbWolves(t, e, tdbPack(t), 1); },
  bou(t, e) {
    if (t.skip) { t.skip = false; return; }
    const B = TD_DEFENDERS.mesquers.bou, k = (t.shots - 1) % 2, m = tdbS(...tdbPos(e))[0] > tdbS(...tdbTPos(t))[0] ? -1 : 1;
    tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, 2), html: `<g transform="scale(${m} 1)">${TD_ART.mesquers.proj}</g>` });
    tdbLast().onHit = (p, o) => { o.dist = Math.max(0, o.dist - (o.def.boss || o.def.giant ? B.boss : B.knock)); tdbBurst("neu", ...tdbS(...tdbPos(o)), 34, "#dff8ff"); };
  },
});
const tdbCrema = (t, o, dps, dur) => { o.dot = Math.max(o.dotT > 0 ? o.dot : 0, tdbDm(t) * dps); o.dotT = Math.max(o.dotT, dur * Math.min(1.5, t.stats.ability)); o.dotEl = "foc"; tdbRestart(o.el, "burning"); };
const tdbSay = (t, txt, c) => { const [x, y] = tdbS(...tdbTPos(t)); tdbNumber(x, y - 114, txt, c, true); };
Object.assign(TD_SPECIAL_FX, {
  bolca: (t, s, target, ab) => { t.skip = true; const L = tdbInRange(t).filter(o => !o.def.pile).sort((a, b) => b.hp - a.hp), v = ((t.fons || 0) + tdbDm(t)) * ab; t.fons = 0; tdbRestart(t.svg, "bolca"); tdbSay(t, `∫ = ${Math.round(v)}`, TD_GLOW.alg);
    const [x, y] = tdbS(...tdbTPos(t)); tdbBurst("onagel", x, y + 20, t.stats.range, "#a8ecff"); tdbShakeMap?.(4, 260);
    if (L[0]) tdbIceTmp(tdbP(L[0]), L[0].dist, s.gela, s.dur, true);
    tdbLater(0.35, () => { if (!tdb || tdb.over) return; tdbBergShow(t); L.forEach((o, i) => { if (o.hp > 0) tdbDamage(o, v * (i ? TD_DEFENDERS.iceberg.berg.side : 1), t, !i); }); }); },
  checkout: (t, s, target, ab) => { t.skip = true; const o = tdbInRange(t).filter(q => !q.def.pile && !(q.frozenT > tdb.time)).sort((a, b) => b.dist - a.dist)[0] || target; tdbRestart(t.svg, "checkout"); tdbCheckout(t, o, s, ab); },
  comboi: (t, s, target) => { t.skip = true; tdbSled(t, target, s.n); tdbSay(t, "comboi!", TD_GLOW.maq); },
  capes: (t, s, target, ab) => { t.skip = true; const C = t.capes?.length ? t.capes : [null, null, null], L = tdbInRange(t).filter(o => !o.def.pile).sort((a, b) => b.hp - a.hp), from = tdbThrowFrom(t, "c"); if (!L.length) L.push(target); tdbRestart(t.svg, "llig"); tdbSay(t, `${C.length} capes`, TD_GLOW.dad);
    C.forEach((c, i) => tdbLater(i * 0.09 + 0.001, () => { if (!tdb || tdb.over) return; const o = L.slice(0, 3)[i % Math.min(3, L.length)]; const q = o.hp > 0 ? o : tdbTargets(t)[0]; if (q) tdbProjectile(t, q, tdbTestiDmg(t, c) * s.mult * ab, { from: [from[0], from[1] + (i - 2) * 9], html: `<g style="--cc:${c?.[1] || "#9adcf0"}">${TD_ART.testimoni.proj}</g>` }); })); },
  rebrot: (t, s, target, ab) => { t.skip = true; const [x, y] = tdbS(...tdbTPos(t)); tdbBurst("arrels", x, y + 30, t.stats.range, TD_GLOW.mnt); tdbRestart(t.svg, "batega"); tdbSay(t, "una sola arrel", TD_GLOW.mnt);
    for (const o of tdbInRange(t)) { tdbDamage(o, tdbDm(t) * s.mult * ab * (1 + (t.brots || 0) * 0.1), t, true); o.stunT = Math.max(o.stunT, o.def.boss || o.def.giant ? s.stun / 3 : s.stun); } },
  foguera: (t, s, target, ab) => { t.skip = true; const [x, y] = tdbS(...tdbTPos(t)); tdbBurst("caliu", x, y - 20, t.stats.range, "#ff9a3a"); tdbRestart(t.svg, "aviva"); tdbSay(t, "més llenya!", "#ff9a3a"); tdbDesfa(t, s.fon);
    for (const o of tdbInRange(t)) { tdbDamage(o, tdbDm(t) * s.mult * ab, t, true); if (o.hp > 0) tdbCrema(t, o, s.dps, s.dur); } },
  cercle: (t, s, target, ab) => { t.skip = true; const o = tdbInRange(t).filter(q => !q.def.pile).sort((a, b) => b.hp - a.hp)[0] || target, n = tdbPack(t); tdbRestart(t.svg, "udola"); tdbSay(t, "auuuuu!", TD_GLOW.fau);
    const [sx, sy] = tdbS(...tdbPos(o)); if (tdbFxOn()) { const g = el("g", { class: "tdb-cercle", transform: `translate(${sx.toFixed(0)} ${sy.toFixed(0)})` }, $("tdb-fx")); g.innerHTML = `<g class="ce-g">${Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, X = Math.cos(a) * 78, Y = Math.sin(a) * 40; return `<g transform="translate(${X.toFixed(0)} ${Y.toFixed(0)}) scale(${X > 0 ? 1 : -1} 1)">${TD_ART.llops.proj}</g>`; }).join("")}</g>`; setTimeout(() => g.remove(), 900); }
    o.stunT = Math.max(o.stunT, o.def.boss || o.def.giant ? s.stun / 3 : s.stun); o.vuln = Math.max(o.vuln, s.vuln); o.vulnT = Math.max(o.vulnT, s.dur);
    tdbLater(0.4, () => { if (tdb && !tdb.over && o.hp > 0) tdbDamage(o, tdbDm(t) * n * s.mult * ab, t, true); }); },
  estampida: (t, s, target, ab) => { t.skip = true; const [x, y] = tdbS(...tdbTPos(t)); tdbRestart(t.svg, "envist"); tdbSay(t, "estampida!", TD_GLOW.cns); tdbShakeMap?.(6, 420);
    if (tdbFxOn()) { const R = t.stats.range, g = el("g", { class: "tdb-estamp", transform: `translate(${x.toFixed(0)} ${y.toFixed(0)})` }, $("tdb-fx")); g.innerHTML = Array.from({ length: 6 }, (_, i) => { const a = i / 6 * Math.PI * 2 + 0.3, X = Math.cos(a), Y = Math.sin(a); return `<g class="es-b" style="--dx:${(X * R * 0.85).toFixed(0)}px;--dy:${(Y * R * 0.85).toFixed(0)}px"><g transform="scale(${X > 0 ? -1.2 : 1.2} 1.2)">${TD_ART.mesquers.proj}</g></g>`; }).join(""); setTimeout(() => g.remove(), 850); }
    tdbLater(0.3, () => { if (!tdb || tdb.over) return; for (const o of tdbInRange(t)) { tdbDamage(o, tdbDm(t) * s.mult * ab, t, true); o.dist = Math.max(0, o.dist - (o.def.boss || o.def.giant ? s.boss : s.back)); } }); },
});

// ---- les mítiques (23/12)
const tdbGz = (cls, sx, sy, html, ms, layer = "tdb-fx") => { if (!tdbFxOn()) return; const g = el("g", { class: `gzm ${cls}`, transform: `translate(${sx.toFixed(0)} ${sy.toFixed(0)})` }, $(layer)); g.innerHTML = html; setTimeout(() => g.remove(), ms); return g; };
const tdbReal = t => tdbInRange(t).filter(o => !o.def.pile);
const tdbLive = () => tdb && !tdb.over;
const tdbHold = (o, s) => { o.stunT = Math.max(o.stunT, o.def.boss || o.def.giant ? s / 3 : s); };
// la distracció amb més companyia al voltant (com a molt mira 24 candidates)
const tdbCrowdest = (L, r) => { let best = null, bn = -1; for (const o of L.slice(0, 24)) { const [x, y] = tdbPos(o), n = L.reduce((s, q) => s + (tdbDistTo(q, x, y) <= r), 0); if (n > bn) { bn = n; best = o; } } return best; };
// el Mamut: una fila (o una columna) de la matriu, damunt del mapa, de punta a punta del seu abast
function tdbMatriu(t, e, col) {
  const M = TD_DEFENDERS.mamut.mat, [tx, ty] = tdbS(...tdbTPos(t)), [x, y] = tdbS(...tdbPos(e)), R = t.stats.range, sx = col ? x : tx, sy = col ? ty : y, n = Math.floor(R / 62), k = (t.shots >> 1) % 3;
  tdbGz(`mt-banda${col ? " col" : ""}`, sx, sy, `<g${col ? ' transform="rotate(90)"' : ""}><rect x="${-R}" y="-${M.w}" width="${R * 2}" height="${M.w * 2}" fill="${TD_GLOW.alg}" opacity="0.2"/>${Array.from({ length: n * 2 + 1 }, (_, i) => `<rect class="mt-c" style="animation-delay:${(Math.abs(i - n) * 0.025).toFixed(3)}s" x="${(i - n) * 62 - 27}" y="-${M.w - 5}" width="54" height="${M.w * 2 - 10}" rx="8" fill="${TD_GLOW.alg}"/>`).join("")}<path d="M${-R + 14} -${M.w} H${-R} V${M.w} H${-R + 14} M${R - 14} -${M.w} H${R} V${M.w} H${R - 14}" stroke="#fff" stroke-width="5" fill="none"/></g>`, 520, "tdb-lines");
  t.svg?.querySelectorAll(".cel-la").forEach(g => g.classList.toggle("on", g.classList.contains((col ? "q" : "f") + k)));
  for (const o of tdbInRange(t)) { const [a, b] = tdbS(...tdbPos(o)); if (Math.abs(col ? a - x : b - y) <= M.w) tdbDamage(o, tdbDm(t), t); }
}
// l'Ieti: cada colp es crida a si mateix dues vegades, més menut, fins al cas base
function tdbRecur(t, e, n, k, from, seen) {
  const R = TD_DEFENDERS.ieti.rec, m = tdbS(...tdbPos(e))[0] > tdbS(...from)[0] ? -1 : 1;
  tdbProjectile(t, e, t.stats.dmg * k, { from, html: `<g transform="scale(${m} 1)">${TD_ART.ieti.proj}</g>`, cls: "voltes" }); const p = tdbLast(); p.scale *= 0.62 + 0.26 * n; seen.add(e);
  p.onHit = (q, o) => { if (n <= 0) return; const [x, y] = tdbPos(o), L = tdb.enemies.filter(z => z !== o && tdbVisible(z) && !z.def.pile && tdbDistTo(z, x, y) <= R.radius).sort((a, b) => seen.has(a) - seen.has(b) || tdbDistTo(a, x, y) - tdbDistTo(b, x, y)).slice(0, 2);
    tdbLater(0.01, () => { if (tdbLive()) for (const z of L) if (z.hp > 0) tdbRecur(t, z, n - 1, k * R.k, [x, y - o.size * 0.5], seen); }); };
}
// el Generador d'aurora: el cel (t.cel) el tria ell segons el que veu
const TD_CELS = { verd: ["#4dffb0", "cel verd"], violeta: ["#c58bff", "cel violeta"], roig: ["#ff6a8a", "cel roig"] };
function tdbCel(t, L) { const k = L.some(o => o.def.boss || o.def.giant) ? "violeta" : L.length >= TD_DEFENDERS.aurora.cel.many ? "roig" : "verd"; if (k !== t.cel) { t.cel = k; t.svg?.style.setProperty("--cel", TD_CELS[k][0]); if (t.shots > 1) tdbSay(t, TD_CELS[k][1], TD_CELS[k][0]); } return k; }
function tdbCelFx(t, o, k) { const C = TD_DEFENDERS.aurora.cel; if (o.hp <= 0) return; if (k === "verd") tdbSlow(o, C.slow, C.dur); else if (k === "violeta") { o.vuln = Math.max(o.vuln, C.vuln); o.vulnT = Math.max(o.vulnT, C.dur); } else tdbCrema(t, o, C.dps, C.dur); }
const tdbCortina = (w, h, c, n) => Array.from({ length: n }, (_, i) => { const x = -w + (i + 0.5) * 2 * w / n, a = w / n * 1.25, y = Math.sin(i * 1.7) * h * 0.07; return `<path class="au-c" style="animation-delay:${(i * 0.045).toFixed(2)}s" d="M${(x - a).toFixed(0)} ${y.toFixed(0)} C${(x - a - 10).toFixed(0)} ${(-h * 0.4).toFixed(0)} ${(x - a + 12).toFixed(0)} ${(-h * 0.7).toFixed(0)} ${(x - a).toFixed(0)} ${(-h).toFixed(0)} L${(x + a).toFixed(0)} ${(-h * 0.93).toFixed(0)} C${(x + a + 12).toFixed(0)} ${(-h * 0.6).toFixed(0)} ${(x + a - 10).toFixed(0)} ${(-h * 0.35).toFixed(0)} ${(x + a).toFixed(0)} ${(y + 5).toFixed(0)} Z" fill="${c[i % c.length]}" opacity="${0.3 + i % 2 * 0.16}"/>`; }).join("") + `<ellipse rx="${w}" ry="${(w * 0.36).toFixed(0)}" fill="none" stroke="${c[0]}" stroke-width="5" opacity="0.9"/>`;
// l'Oracle: la probabilitat d'encertar cada classe de distracció (el que n'ha vist, i les onades)
function tdbOdds(t, o) { const O = TD_DEFENDERS.oracle.ora; return Math.min(1, O.base + ((t.vist?.[o.type ?? o.def.name] || 0) * O.per + (tdb.wave || 0) * O.wave) * Math.min(1.5, t.stats.ability)); }
// els murs de l'Esperit: mentre el pic tapa el camí, les que hi arriben s'hi paren (els caps, només un instant)
function tdbMursTick() {
  tdb.murs = tdb.murs.filter(M => tdb.time < M.until);
  for (const M of tdb.murs) for (const e of tdb.enemies) if (e.hp > 0 && !e.def.pile && tdbP(e) === M.P && e.dist <= M.d + 6 && e.dist > M.d - 40) {
    const n = M.hold.get(e.uid) || 0, max = e.def.boss || e.def.giant ? 0.5 : 9; if (n < max) { M.hold.set(e.uid, n + 0.05); e.stunT = Math.max(e.stunT, 0.1); } }
}
// la Cabana desfà el gel dels trams que té prop: durant uns segons és neu bruta, que frena
function tdbDesfa(t, F) {
  const [x, y] = tdb.world.slots[t.slot]; let n = 0;
  for (const T of tdb.iceTmp || []) if (!T.own && Math.hypot(T.P.at((T.a + T.b) / 2)[0] - x, T.P.at((T.a + T.b) / 2)[1] - y) <= t.stats.range) T.until = 0;
  for (const P of tdb.paths) for (const [a, b] of tdbIceIv(P)) { let from = null;
    for (let d = a; d <= b + 12; d += 12) { const [u, v] = P.at(Math.min(d, b)), on = d <= b && Math.hypot(u - x, v - y) <= t.stats.range;
      if (on && from == null) from = d; if (!on && from != null) { if (d - from > 30 && !(tdb.desfets || []).some(q => q.P === P && q.a <= from + 20 && q.b >= from + 20 && (q.until = tdb.time + F.dur))) tdbDesfet(P, from, d - 12, F, n++); from = null; } } }
}
function tdbDesfet(P, a, b, F, n) {
  const pts = []; for (let s = a; s <= b; s += 12) pts.push(tdbS(...P.at(s)).map(v => v.toFixed(0)).join(","));
  const g = el("g", { class: "tdb-desfet" }, $("tdb-lines")), L = (w, at) => `<polyline points="${pts.join(" ")}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${at}/>`;
  g.innerHTML = L(80, 'stroke="#6f94ab"') + L(56, 'stroke="#5a7f98"') + L(30, 'stroke="#8fb8cc" stroke-dasharray="10 34" opacity="0.7"') + L(8, 'stroke="#ffb86a" stroke-dasharray="4 40" opacity="0.6"');
  (tdb.desfets ||= []).push({ P, a, b, F, until: tdb.time + F.dur, el: g });
}
function tdbDesfetsTick() {
  for (const T of [...tdb.desfets]) { if (tdb.time > T.until || !T.el.isConnected) { T.el.classList.add("gone"); setTimeout(() => T.el.remove(), 500); tdb.desfets = tdb.desfets.filter(o => o !== T); continue; }
    for (const e of tdb.enemies) if (e.hp > 0 && tdbP(e) === T.P && e.dist >= T.a && e.dist <= T.b) tdbSlow(e, T.F.slow, 0.3); }
}
// l'Esperit de la muntanya: la neu (una nevada per onada)
const tdbNevades = t => Math.min(TD_DEFENDERS.esperit.cim.max, tdb.demo ? t.shots : Math.max(0, tdb.wave || 0));
function tdbVentisca(t) { // res no l'agafa: es desfà en ventisca i es torna a fer
  const A = TD_DEFENDERS.esperit.cim, [x, y] = tdbS(...tdbTPos(t)); t.sleepT = 0; t.lagT = 0; t.protectUntil = tdb.time + A.safe; tdbRestart(t.svg, "ventisca"); tdbSay(t, "ventisca!", "#a8ecff"); const R = t.stats.range;
  tdbGz("es-vent", x, y, `<g class="ev">${Array.from({ length: 9 }, (_, i) => { const a = i * 0.7, r = R * (0.3 + i * 0.078); return `<path d="M${(Math.cos(a) * r).toFixed(0)} ${(Math.sin(a) * r * 0.6).toFixed(0)} A${r.toFixed(0)} ${(r * 0.6).toFixed(0)} 0 0 1 ${(Math.cos(a + 1.9) * r).toFixed(0)} ${(Math.sin(a + 1.9) * r * 0.6).toFixed(0)}" stroke="${i % 2 ? "#fff" : "#a8ecff"}" stroke-width="${9 - i % 3 * 2}"/>`; }).join("")}</g>`, 900);
  for (const o of tdbInRange(t)) tdbDamage(o, tdbDm(t) * A.mult, t, true);
}
// congelada un moment, dins d'un glaçó
function tdbCongela(o, dur) {
  if (o.hp <= 0 || o.frozenT > tdb.time) return; tdbHold(o, dur); o.frozenT = tdb.time + dur; o.el?.insertAdjacentHTML("beforeend", tdbIceShell(o.size * 0.95).replace("tdb-shieldb ice", "tdb-glaco"));
  tdbLater(o.def.boss || o.def.giant ? dur / 3 : dur, () => { const g = o.el?.querySelector(".tdb-glaco"); if (!g) return; g.remove(); if (tdbLive() && o.hp > 0) { const [x, y] = tdbS(...tdbPos(o)); tdbBurst("gelcrac", x, y - o.size * 0.45, 40, "#a8ecff"); } });
}
// l'Ós: el forat que deixa a la placa; la que hi passa, cau a l'aigua
function tdbForat(t, x, y, F = TD_DEFENDERS.osblanc.forat) {
  const L = tdb.forats ||= [], mine = L.filter(q => q.t === t); if (mine.length >= F.n) mine[0].until = 0;
  const [sx, sy] = tdbS(x, y), g = el("g", { class: "tdb-forat", transform: `translate(${sx.toFixed(0)} ${sy.toFixed(0)})` }, $("tdb-lines")), p = k => Array.from({ length: 9 }, (_, i) => { const a = i / 9 * 6.283, q = (0.84 + (i * 7 % 5) * 0.06) * k; return `${(Math.cos(a) * 44 * q).toFixed(0)} ${(Math.sin(a) * 26 * q).toFixed(0)}`; }).join(" L");
  g.innerHTML = `<path d="M${p(1.16)} Z" fill="#e8f9ff"/><path d="M${p(0.96)} Z" fill="#0c3a5c"/><path d="M-20 -4 q8 -6 16 0 t16 0 M-10 8 q7 -5 14 0" stroke="#7fd0ea" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M48 6 L74 14 L88 8 M-50 4 L-72 -6 L-86 0 M12 -30 L20 -46 M-16 30 L-24 44" stroke="#e8f9ff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  L.push({ t, x, y, g, F, until: tdb.time + F.dur, hit: new Set(tdb.enemies.filter(o => tdbDistTo(o, x, y) < F.r)) });
}
function tdbForatsTick() {
  for (const q of [...tdb.forats]) {
    if (tdb.time > q.until || tdb.towers[q.t.slot] !== q.t || !q.g.isConnected) { q.g.classList.add("gone"); setTimeout(() => q.g.remove(), 400); tdb.forats = tdb.forats.filter(o => o !== q); continue; }
    const F = q.F; for (const o of tdb.enemies) if (o.hp > 0 && !o.def.pile && !q.hit.has(o) && tdbDistTo(o, q.x, q.y) < F.r) { q.hit.add(o); tdbHold(o, F.hold); tdbBurst("neu", ...tdbS(q.x, q.y), 40, "#7fd0ea"); tdbDamage(o, tdbDm(q.t) * F.k, q.t); }
  }
}
function tdbUrpa(x, y, big = 1) { const [sx, sy] = tdbS(x, y); tdbGz("os-urpa", sx, sy, `<g transform="scale(${big})">${[-22, 0, 22].map((a, i) => `<path class="ur" style="animation-delay:${i * 0.03}s" pathLength="1" d="M${a + 20} -52 Q${a + 6} -14 ${a - 16} 26" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>`).join("")}${Array.from({ length: 6 }, (_, i) => { const a = i * 1.05; return `<path class="gz-shard" style="--dx:${(Math.cos(a) * 70).toFixed(0)}px;--dy:${(Math.sin(a) * 44).toFixed(0)}px;--ro:${i * 60}deg" d="M0 -12 L9 6 L-8 8 Z" fill="${i % 2 ? "#e8f9ff" : "#7fd0ea"}"/>`; }).join("")}</g>`, 560); }
// el Banc de llavors: una criatura germinada (t.germ: fins quan) fa més mal i porta la planta als peus. tdbAuraMult ho suma
function tdbGermina(o, src) {
  const G = TD_DEFENDERS.llavors.banc; o.germ = tdb.time + G.dur; o.germK = G.k * Math.min(1.5, src.stats.ability); o.el?.querySelector(".tdb-germ")?.remove();
  o.el?.insertAdjacentHTML("beforeend", `<g class="tdb-germ"><ellipse cy="40" rx="52" ry="17" fill="none" stroke="#8fe07a" stroke-width="3" stroke-dasharray="10 8"/>${[[-46, 40, 0.9], [46, 42, 1], [-20, 54, 0.7], [22, 55, 0.75]].map(([x, y, s], i) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="brot" style="animation-delay:${i * 0.07}s">${TD_ART.llavors.brot}</g></g>`).join("")}</g>`);
}
function tdbMiticTick(dt, T) {
  if (tdb.forats?.length) tdbForatsTick();
  for (const t of T) { const D = TD_DEFENDERS[t.id];
    if (t.germ && tdb.time > t.germ) { t.germ = 0; t.el?.querySelector(".tdb-germ")?.remove(); }
    if (D.cim) { const n = tdbNevades(t); if (n !== t.neuN) { t.neuN = n; t.svg?.querySelectorAll(".neu").forEach((g, i) => g.classList.toggle("on", i <= n / D.cim.max * 2.01)); } if (t.sleepT > 0 || t.lagT > 0) tdbVentisca(t); }
    if (D.banc && tdb.time > (t.bancAt || 0)) { const [x, y] = tdb.world.slots[t.slot], o = T.find(q => q !== t && (q.sleepT > 0 || q.lagT > 0) && Math.hypot(tdb.world.slots[q.slot][0] - x, tdb.world.slots[q.slot][1] - y) <= D.banc.radius);
      if (o) { t.bancAt = tdb.time + D.banc.cd; o.sleepT = 0; o.lagT = 0; o.protectUntil = Math.max(o.protectUntil || 0, tdb.time + D.banc.safe); tdbGermina(o, t); tdbRestart(t.svg, "obri"); tdbSay(o, "torna a nàixer", TD_GLOW.cns); } }
  }
}
Object.assign(TDB_PARC, {
  matriu(t, e) { if (t.skip) { t.skip = false; return; } tdbMatriu(t, e, t.shots % 2 === 0); },
  recursiu(t, e) { if (t.skip) { t.skip = false; return; } tdbRecur(t, e, TD_DEFENDERS.ieti.rec.n, 1, tdbThrowFrom(t, "c"), new Set()); },
  aurora(t, e) {
    if (t.skip) { t.skip = false; return; }
    const C = TD_DEFENDERS.aurora.cel, k = tdbCel(t, tdbReal(t)), [x, y] = tdbPos(e), [sx, sy] = tdbS(x, y); tdbGz("au", sx, sy, tdbCortina(C.radius, 190, [TD_CELS[k][0], "#dffff4"], 6), 760);
    for (const o of tdb.enemies) if (o.hp > 0 && tdbDistTo(o, x, y) <= C.radius) { tdbDamage(o, tdbDm(t), t); tdbCelFx(t, o, k); }
  },
  oracle(t, e) {
    if (t.skip) { t.skip = false; return; }
    const O = TD_DEFENDERS.oracle.ora, L = tdbReal(t).sort((a, b) => b.dist - a.dist).slice(0, O.n); if (!L.length) L.push(e);
    L.forEach((o, i) => { const p = tdbOdds(t, o), hit = Math.random() < p; if (!i) { const n = t.svg?.querySelector(".pct"); if (n) n.textContent = `${Math.round(p * 100)}%`; }
      tdbProjectile(t, o, t.stats.dmg * (hit ? O.hit : O.miss), { from: tdbPc(t, 3, i), html: TD_ART.oracle.projs[i % 3] });
      tdbLast().onHit = (q, z) => { const id = z.type ?? z.def.name; (t.vist ||= {})[id] = (t.vist[id] || 0) + 1; if (hit) tdbGz("or-ok", ...tdbS(...tdbPos(z)).map((v, j) => v - (j ? z.size * 0.45 : 0)), `<path d="M0 -44 L10 -10 L44 0 L10 10 L0 44 L-10 10 L-44 0 L-10 -10 Z" fill="#fff0a0"/>`, 360); }; });
  },
  esperit(t, e) {
    if (t.skip) { t.skip = false; return; }
    const A = TD_DEFENDERS.esperit.cim, L = tdbReal(t).sort((a, b) => b.dist - a.dist), k = 1 + tdbNevades(t) * A.per; if (!L.length) L.push(e);
    for (let i = 0; i < A.n; i++) { tdbProjectile(t, L[i % L.length], t.stats.dmg * k, { from: tdbPc(t, 3, i) });
      tdbLast().onHit = (p, o) => { if ((o.fred = (o.fred || 0) + 1) < A.fred) return; o.fred = 0; tdbCongela(o, A.hold); }; }
  },
  sondeig(t, e) {
    if (t.skip) { t.skip = false; return; }
    const S = TD_DEFENDERS.globus.puja; t.alt = Math.min(S.max, (t.alt || 0) + 1); t.svg?.style.setProperty("--alt", (t.alt / S.max).toFixed(2));
    const [x, y] = tdbPos(e); tdbPc(t, 1); tdbProjectile(t, e, t.stats.dmg * (1 + t.alt * S.per), { from: tdbM(...(([a, b]) => [a + 30, b - 420])(tdbS(x, y))) });
    tdbLast().onHit = (p, o) => { const [a, b] = tdbPos(o); tdbBurst("neu", ...tdbS(a, b), 50, "#ffd0a0"); for (const z of tdb.enemies) if (z !== o && z.hp > 0 && tdbDistTo(z, a, b) <= S.radius) tdbDamage(z, p.dmg * tdbAuraMult(t) * S.side, t); };
  },
  urpada(t, e) {
    if (t.skip) { t.skip = false; return; }
    const U = TD_DEFENDERS.osblanc.urpa, [x, y] = tdbPos(e);
    tdbLater(0.14, () => { if (!tdbLive()) return; tdbUrpa(x, y); tdbForat(t, x, y); for (const o of tdb.enemies) if (o.hp > 0 && tdbDistTo(o, x, y) <= U.radius) tdbDamage(o, tdbDm(t) * (o === e ? 1 : U.side) * (o.onIce ? U.ice : 1), t, !!o.onIce); });
  },
  llavor(t, e) {
    if (t.skip) { t.skip = false; return; }
    const B = TD_DEFENDERS.llavors.brota, L = tdbReal(t).sort((a, b) => b.dist - a.dist); if (!L.length) L.push(e);
    for (let i = 0; i < B.n; i++) { tdbProjectile(t, L[i % L.length], t.stats.dmg, { from: tdbPc(t, 3, i), html: TD_ART.llavors.projs[i] });
      tdbLast().onHit = (p, o) => { const [sx, sy] = tdbS(...tdbPos(o)); tdbLater(B.wait, () => { if (!tdbLive()) return; const [x, y] = o.hp > 0 ? tdbPos(o) : tdbM(sx, sy); tdbGz("ll-brot", ...tdbS(x, y), `<g class="brot">${TD_ART.llavors.brot}</g>`, 620);
        for (const z of tdb.enemies) if (z.hp > 0 && tdbDistTo(z, x, y) <= B.radius) tdbDamage(z, tdbDm(t) * B.k, t); }); }; }
  },
});
Object.assign(TD_SPECIAL_FX, {
  producte: (t, s, target, ab) => { t.skip = true; const c = tdbCrowdest(tdbReal(t), 110) || target, [x, y] = tdbS(...tdbPos(c)), w = 38; tdbRestart(t.svg, "alca"); tdbSay(t, "det ≠ 0", TD_GLOW.alg); const gel = [];
    tdbGz("mt-graella", x, y, `<path d="M-108 -118 H-124 V118 H-108 M108 -118 H124 V118 H108" stroke="#fff" stroke-width="6" fill="none"/>${[0, 1, 2].map(j => [0, 1, 2].map(i => `<g transform="translate(${(i - 1) * 76} ${(j - 1) * 76})"><g class="mt-peu" style="animation-delay:${((i + j * 3) * 0.05).toFixed(2)}s"><rect x="-35" y="-35" width="70" height="70" rx="9" fill="${i === j ? "#fff" : TD_GLOW.alg}" opacity="${i === j ? 0.85 : 0.6}"/><path d="M-17 14 C-21 -8 -13 -20 0 -20 C13 -20 21 -8 17 14 Z" fill="#2a1a40"/>${[-11, 0, 11].map(q => `<ellipse cx="${q}" cy="17" rx="4.6" ry="5.6" fill="#2a1a40"/>`).join("")}</g></g>`).join("")).join("")}`, 1100);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) tdbLater(0.12 + (i + j * 3) * 0.05, () => { if (!tdbLive()) return; if (i === j) tdbShakeMap?.(4, 160); for (const o of [...tdb.enemies]) { if (o.hp <= 0) continue; const [a, b] = tdbS(...tdbPos(o)); if (Math.abs(a - x - (i - 1) * 76) <= w && Math.abs(b - y - (j - 1) * 76) <= w) { if (o.onIce && gel.length < s.forat.n && gel.every(q => tdbDistTo(o, ...q) > 90)) { const q = tdbPos(o); gel.push(q); tdbForat(t, ...q, s.forat); } tdbDamage(o, tdbDm(t) * s.mult * (i === j ? 2 : 1) * (o.onIce ? s.ice : 1) * ab, t, true); tdbHold(o, s.stun); } } }); },
  pila: (t, s, target, ab) => { t.skip = true; const o = tdbReal(t).sort((a, b) => b.hp - a.hp)[0] || target; tdbRestart(t.svg, "crida"); tdbSay(t, "ieti(ieti(ieti…))", TD_GLOW.prg);
    s.steps.forEach((k, i) => tdbLater(0.02 + i * 0.13, () => { if (!tdbLive()) return; const z = o.hp > 0 ? o : tdbReal(t)[0]; if (!z) return; tdbProjectile(t, z, t.stats.dmg * k * ab, { from: tdbThrowFrom(t, "c"), html: TD_ART.ieti.proj, cls: "voltes" }); tdbLast().scale *= 0.5 + i * 0.35;
      if (i === s.steps.length - 1) tdbLast().onHit = (p, q) => { tdbTellE(q, "return", TD_GLOW.prg); tdbShakeMap?.(4, 200); const [a, b] = tdbPos(q); tdbBurst("neu", ...tdbS(a, b), 90, "#dff8ff"); for (const r of tdb.enemies) if (r !== q && r.hp > 0 && tdbDistTo(r, a, b) <= s.radius) tdbDamage(r, p.dmg * tdbAuraMult(t) * 0.5, t, true); }; })); },
  tempestasolar: (t, s, target, ab) => { t.skip = true; const [x, y] = tdbS(...tdbTPos(t)), R = t.stats.range; tdbRestart(t.svg, "tempesta"); tdbSay(t, "tempesta solar", "#4dffb0");
    tdbGz("au gran", x, y + 30, tdbCortina(R, R * 0.95, ["#4dffb0", "#c58bff", "#ff6a8a"], 12), 1300);
    tdbLater(0.3, () => { if (tdbLive()) for (const o of tdbInRange(t)) tdbDamage(o, tdbDm(t) * s.mult * ab, t, true); });
    tdbLater(0.55, () => { if (!tdbLive()) return; for (const o of [...tdb.enemies]) if (o.hp > 0) for (const k in TD_CELS) tdbCelFx(t, o, k); });
    const V = (tdb.world.extended && tdb.world.ext?.view) || tdb.world.view || [0, 0, 1600, 900], [a, b] = tdbS(V[0], V[1]), [c, d] = tdbS(V[0] + V[2], V[1] + V[3]), w = Math.abs(c - a) / 2, h = Math.abs(d - b);
    if (!tdb.demo) tdbGz("au gran cel", (a + c) / 2, Math.min(b, d) + h * 0.5, tdbCortina(w, h * 0.55, ["#4dffb0", "#c58bff", "#ff6a8a"], 10).replace(/<ellipse.*$/, ""), 1500, "tdb-lines"); },
  profecia: (t, s, target, ab) => { t.skip = true; const L = tdb.enemies.filter(o => o.hp > 0 && !o.def.pile && tdbVisible(o)).sort((a, b) => b.hp - a.hp).slice(0, s.n); if (!L.length) L.push(target); tdbRestart(t.svg, "veu"); tdbSay(t, "ja ho havia vist", TD_GLOW.dad);
    for (const o of L) { const P = tdbP(o), [x, y] = P.at(Math.min(P.total, o.dist + o.def.speed * (o.stunT > 0 ? 0 : o.slowT > 0 ? o.slowMult : 1) * (o.onIce ? TD_ICE.fast : 1) * s.wait)), [sx, sy] = tdbS(x, y);
      tdbGz("or-cau", sx, sy, `<ellipse class="or-m" rx="58" ry="30" fill="none" stroke="${TD_GLOW.dad}" stroke-width="5" stroke-dasharray="16 10"/><path class="or-r" d="M-15 0 L-7 -420 H7 L15 0 Q0 10 -15 0 Z" fill="#ffe98a" fill-opacity="0.75"/><path class="or-r" d="M-5 0 L-2.5 -420 H2.5 L5 0 Z" fill="#fff"/>`, s.wait * 1000 + 420);
      tdbLater(s.wait, () => { if (tdbLive()) for (const z of tdb.enemies) if (z.hp > 0 && tdbDistTo(z, x, y) <= s.radius) tdbDamage(z, tdbDm(t) * s.mult * ab, t, true); }); } },
  cims: (t, s, target, ab) => { t.skip = true; const L = tdbReal(t).sort((a, b) => b.hp - a.hp).slice(0, s.n); if (!L.length) L.push(target); tdbRestart(t.svg, "colpeja"); tdbSay(t, "la muntanya s'alça", "#a8ecff"); tdbShakeMap?.(5, 300); const k = 1 + tdbNevades(t) * TD_DEFENDERS.esperit.cim.per;
    L.forEach((o, i) => tdbLater(0.1 + i * 0.08, () => { if (!tdbLive()) return; const [x, y] = tdbPos(o), mur = i < s.murs; if (mur) { (tdb.murs ||= []).push({ P: tdbP(o), d: o.dist, until: tdb.time + s.tapa, hold: new Map() }); tdbIceTmp(tdbP(o), o.dist - 70, s.gela, s.dur, true); }
      tdbGz(`es-pic${mur ? " mur" : ""}`, ...tdbS(x, y), `<g class="ep"><g transform="translate(-24 6) scale(0.6)">${TD_ART.esperit.pic}</g><g transform="translate(25 8) scale(0.5)">${TD_ART.esperit.pic}</g><g transform="scale(1.35)">${TD_ART.esperit.pic}</g></g>`, mur ? s.tapa * 1000 + 300 : 950); for (const z of tdb.enemies) if (z.hp > 0 && tdbDistTo(z, x, y) <= s.radius) { tdbDamage(z, tdbDm(t) * k * s.mult * (z === o ? 1 : 0.4) * ab, t, true); tdbHold(z, s.stun); } })); },
  esclata: (t, s, target, ab) => { t.skip = true; const c = tdbCrowdest(tdbReal(t), s.radius) || target, [x, y] = tdbPos(c), [sx, sy] = tdbS(x, y); t.alt = 0; tdbRestart(t.svg, "peta"); t.svg?.style.setProperty("--alt", "0"); tdbSay(t, "30 km: pop!", TD_GLOW.pin);
    tdbGz("gl-cau", sx, sy, `<ellipse class="or-m" rx="${s.radius}" ry="${s.radius * 0.6}" fill="none" stroke="#ff7a3a" stroke-width="5" stroke-dasharray="20 12"/><g class="gl-s"><g transform="scale(3)">${TD_ART.globus.proj}</g></g>`, 1000);
    tdbLater(0.62, () => { if (!tdbLive()) return; tdbBurst("neu", sx, sy, s.radius * 0.7, "#ffd0a0"); tdbShakeMap?.(5, 220); for (const o of tdb.enemies) if (o.hp > 0 && tdbDistTo(o, x, y) <= s.radius) { tdbDamage(o, tdbDm(t) * s.mult * ab, t, true); o.vuln = Math.max(o.vuln, s.vuln); o.vulnT = Math.max(o.vulnT, s.dur); } }); },
  trencament: (t, s, target, ab) => { t.skip = true; tdbRestart(t.svg, "alca"); tdbSay(t, "crac!", TD_GLOW.fau);
    tdbLater(0.42, () => { if (!tdbLive()) return; const [x, y] = tdbS(...tdbTPos(t)), L = tdbInRange(t).sort((a, b) => b.hp - a.hp); tdbShakeMap?.(7, 360);
      tdbGz("os-clav", x, y + 30, L.slice(0, 9).map((o, i) => { const [a, b] = tdbS(...tdbPos(o)), X = a - x, Y = b - y - 30, l = Math.hypot(X, Y) || 1, q = (k, z) => `${(X * k - Y / l * z).toFixed(0)} ${(Y * k + X / l * z).toFixed(0)}`, d = `M0 0 L${q(0.2, 16)} L${q(0.38, -14)} L${q(0.58, 18)} L${q(0.8, -10)} L${q(1, 0)}`; return `<path class="cl" pathLength="1" d="${d}" stroke="#e8f9ff" stroke-width="13"/><path class="cl" pathLength="1" d="${d}" stroke="#0c3a5c" stroke-width="6"/>`; }).join(""), 900, "tdb-lines");
      L.forEach((o, i) => { if (i < 3) { const [a, b] = tdbPos(o); tdbForat(t, a, b); } tdbDamage(o, tdbDm(t) * s.mult * (o.onIce ? TD_DEFENDERS.osblanc.urpa.ice : 1) * ab, t, true); tdbHold(o, s.hold); }); }); },
  germina: (t, s, target, ab) => { tdbRestart(t.svg, "obri"); const L = Object.values(tdb.towers).filter(o => o !== t && o.stats.dmg > 0).sort((a, b) => (b.dealt || 0) - (a.dealt || 0) || b.stats.dmg * b.stats.rate - a.stats.dmg * a.stats.rate).slice(0, s.n); for (const o of L) tdbGermina(o, t);
    tdbSay(t, "1.300.000 llavors", TD_GLOW.cns); const E = tdbReal(t).sort((a, b) => b.hp - a.hp); if (!E.length) E.push(target); for (let i = 0; i < s.seeds; i++) tdbLater(0.12 + i * 0.05, () => { const o = E[i % E.length]; if (tdbLive() && o.hp > 0) tdbProjectile(t, o, t.stats.dmg * s.mult * ab, { from: tdbThrowFrom(t, "c"), html: TD_ART.llavors.projs[i % 3] }); }); },
});

// ---- els fons. El camí és neu xafada i, als trams de gel, una pista polida amb les marques dels patins
function tdbIceArt(world) {
  const I = (world.base || world).ice; if (!I) return "";
  let s = "";
  for (const pts of I) {
    const PP = tdbPath(pts), run = o => { const q = []; for (let d = 0; d <= PP.total; d += 10) { const [x, y] = PP.at(d), [x2, y2] = PP.at(Math.min(PP.total, d + 6)), l = Math.hypot(x2 - x, y2 - y); if (l < 1) continue; q.push(`${(x - (y2 - y) / l * o).toFixed(0)},${(y + (x2 - x) / l * o).toFixed(0)}`); } return q.join(" "); };
    const L = (p, w, at) => `<polyline points="${p}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${at}/>`;
    s += `<g pointer-events="none">${L(run(0), 92, 'stroke="#e8f9ff"')}${L(run(0), 82, 'stroke="#5fb8dc"')}${L(run(0), 62, 'stroke="#86d4ec"')}${L(run(-14), 7, 'stroke="#fff" stroke-dasharray="60 90" opacity="0.65"')}${L(run(-2), 3, 'stroke="#fff" stroke-dasharray="26 70" opacity="0.5"')}
      ${L(run(16), 2, 'stroke="#2f7ba6" stroke-dasharray="90 34" opacity="0.7"')}${L(run(23), 2, 'stroke="#2f7ba6" stroke-dasharray="70 52" opacity="0.7"')}</g>`;
  }
  return s;
}
function tdbGlacBackground(world) {
  if ((world.base || world).torb || (world.base || world).prim) return tdbTorbBackground(world);
  const forest = tdBase(world.mode) === "forestal", { lines, rnd, free, f } = tdbSeaKit(world, forest ? 701 : 601), [cx, cy] = world.crystal;
  const [vx, vy, vw, vh] = (world.extended && world.ext?.view) || world.view || [0, 0, 1600, 900];
  const spots = (n, m) => { const out = []; for (let i = 0; i < 1400 && out.length < n * vw * vh / 1.9e6; i++) { const x = vx - 60 + rnd() * (vw + 120), y = vy - 30 + rnd() * (vh + 90); if (free(x, y, m) && out.every(([a, b]) => Math.hypot(a - x, b - y) > m * 2.3)) out.push([x, y]); } return out; };
  const pick = a => a[Math.floor(rnd() * a.length)];
  // plaques de neu (o de gel) amples i planes, en cares
  const blob = (x, y, a, b, c) => { const n = 9, p = Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2, k = 0.75 + rnd() * 0.35; return `${f(x + Math.cos(t) * a * k)} ${f(y + Math.sin(t) * b * k)}`; }); return `<path d="M${p.join(" L")} Z" fill="${c}"/>`; };
  const COL = forest ? ["#2c5470", "#335e7c", "#284c67"] : ["#154268", "#1b4e78", "#113858"];
  const plates = Array.from({ length: 52 }, () => blob(vx - 200 + rnd() * (vw + 400), vy - 100 + rnd() * (vh + 200), 110 + rnd() * 190, 60 + rnd() * 110, pick(COL))).join("");
  let deco = "";
  if (forest) {
    const tree = h => { let s = `<ellipse cx="14" cy="6" rx="${f(h * 0.32)}" ry="${f(h * 0.1)}" fill="#0c1e2e" opacity="0.5"/><rect x="-5" y="${f(-h * 0.14)}" width="10" height="${f(h * 0.15)}" fill="#3a2a24"/>`;
      for (let i = 0; i < 4; i++) { const y = -h * (0.1 + i * 0.2), w = h * (0.29 - i * 0.055), t = y - h * 0.32; s += `<path d="M0 ${f(t)} L${f(w)} ${f(y)} Q0 ${f(y + 12)} ${f(-w)} ${f(y)} Z" fill="${i % 2 ? "#1d4a48" : "#173e40"}"/><path d="M0 ${f(t)} L${f(w * 0.6)} ${f(y - h * 0.12)} Q${f(w * 0.2)} ${f(y - h * 0.06)} 0 ${f(y - h * 0.11)} Q${f(-w * 0.3)} ${f(y - h * 0.05)} ${f(-w * 0.62)} ${f(y - h * 0.12)} Z" fill="#cfe6f2"/>`; } return s; };
    const pools = spots(6, 60).map(([x, y]) => { const a = 46 + rnd() * 26; return `<g transform="translate(${f(x)} ${f(y)})"><ellipse rx="${f(a)}" ry="${f(a * 0.52)}" fill="#6a5a48"/><ellipse rx="${f(a * 0.9)}" ry="${f(a * 0.44)}" fill="#1c4a68"/><path d="M${f(-a * 0.5)} -4 q${f(a * 0.3)} -9 ${f(a * 0.7)} -4" stroke="#7fd0ea" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7"/></g>`; }).join("");
    // els arbres, de dalt a baix (els de davant tapen); prop de les basses tomben: el terra es desfà
    deco = pools + spots(15, 48).sort((a, b) => tdb?.portrait ? a[0] - b[0] : a[1] - b[1]).map(([x, y], i) => `<g transform="${tdb?.portrait ? `translate(${f(x + 34)} ${f(y)}) rotate(-90)` : `translate(${f(x)} ${f(y + 34)})`} rotate(${i % 3 === 1 ? f((rnd() - 0.5) * 34) : 0})">${tree(104 + rnd() * 44)}</g>`).join("");
  } else {
    const crack = (x, y) => { let d = `M${f(x)} ${f(y)}`, a = rnd() * 6; for (let k = 0; k < 5; k++) { a += (rnd() - 0.5) * 1.3; x += Math.cos(a) * 60; y += Math.sin(a) * 34; d += ` L${f(x)} ${f(y)}`; } return `<path d="${d}" stroke="#0a2440" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" stroke="#5fb0d0" stroke-width="1.8" fill="none" transform="translate(-2 -4)" opacity="0.7" stroke-linejoin="round"/>`; };
    const cracks = Array.from({ length: 18 }, () => crack(vx + rnd() * vw, vy + rnd() * vh)).join("");
    // servidors i bobines de cinta atrapats davall del gel: apagats, amb un reflex per damunt
    const buried = spots(9, 58).map(([x, y], n) => { const w = 62, h = 84, r = (rnd() - 0.5) * 50;
      const art = n % 3 === 2 ? `<circle r="40" fill="#0c2c48"/><circle r="40" fill="none" stroke="#3a7ca4" stroke-width="3"/>${[0, 120, 240].map(a => `<circle cx="${f(Math.cos(a * Math.PI / 180) * 21)}" cy="${f(Math.sin(a * Math.PI / 180) * 21)}" r="10" fill="#1b4e78"/>`).join("")}<circle r="6" fill="#3a7ca4"/>`
        : `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="5" fill="#0c2c48" stroke="#3a7ca4" stroke-width="3"/>${[0, 1, 2, 3].map(i => `<path d="M${-w / 2 + 8} ${-h / 2 + 15 + i * 18} H${w / 2 - 20}" stroke="#2a628a" stroke-width="7"/><circle ${n === 1 && i === 1 ? 'class="tdb-led" fill="#7fffb0"' : 'fill="#2a628a"'} cx="${w / 2 - 10}" cy="${-h / 2 + 15 + i * 18}" r="3.4"/>`).join("")}`;
      return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r)})">${art}<path d="M-34 -30 L-10 -44 M-30 -14 L6 -40" stroke="#bfeefc" stroke-width="4" stroke-linecap="round" opacity="0.35"/></g>`; }).join("");
    const shards = spots(8, 40).map(([x, y]) => `<g transform="translate(${f(x)} ${f(y + 20)})"><ellipse cx="6" cy="4" rx="38" ry="11" fill="#061a30" opacity="0.5"/><path d="M-30 4 L-24 -34 L-10 -8 L2 -62 L16 -12 L28 -28 L32 4 Z" fill="#2f86ae"/><path d="M2 -62 L16 -12 L12 4 L-2 4 Z" fill="#8fdcf4"/><path d="M-24 -34 L-10 -8 L-12 4 L-20 4 Z M28 -28 L32 4 L22 4 Z" fill="#5fb8dc"/></g>`).join("");
    deco = cracks + buried + shards;
  }
  const col = forest ? { base: "#25475f", glow: "#ffc86a", edge: "#6f94ab", snow: "#8fb2c6", mid: "#7c9fb4", sh: "#0c1e2e" } : { base: "#0f3352", glow: "#7fe8ff", edge: "#3f88ae", snow: "#6fa4c4", mid: "#5c93b6", sh: "#04162a" };
  return `<rect x="-2600" y="-1600" width="6800" height="4200" fill="${col.base}"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="${vx + vw / 2}" cy="${vy + vh / 2}" r="${f(vw * 0.72)}"><stop offset="0.45" stop-color="#020a18" stop-opacity="0"/><stop offset="0.9" stop-color="#020a18" stop-opacity="0.55"/></radialGradient>
    <radialGradient id="tdb-pearl" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="320"><stop offset="0" stop-color="${col.glow}" stop-opacity="0.26"/><stop offset="1" stop-color="${col.glow}" stop-opacity="0"/></radialGradient>
    ${plates}${deco}<circle cx="${cx}" cy="${cy}" r="320" fill="url(#tdb-pearl)"/>
    ${lines(106, `stroke="${col.sh}" opacity="0.45" transform="translate(6 14)"`)}${lines(100, `stroke="${col.edge}"`)}${lines(86, `stroke="${col.snow}"`)}${lines(50, `stroke="${col.mid}" stroke-dasharray="46 16 22 12"`)}
    ${tdbIceArt(world)}<rect x="-2600" y="-1600" width="6800" height="4200" fill="url(#tdb-vig)" pointer-events="none"/>`;
}

// ---- món 2, el Torb: dues valls blanques i, al mig, la serra que les separa. Tot està mig colgat i inclinat cap on bufa el vent.
// Informàtica: les antenes de l'arxiu, tortes, i armaris fins a la meitat de neu. Forestal: pins doblegats pel vent, tanques i troncs
// una bassa del Gel prim: la vora de neu, l'aigua fosca que es veu per davall, bombolles i clavills al gel, i el camí, que ací és de gel clar
function tdbBassa([x, y, rx, ry], i, { rnd, f, lines, forest, V }) {
  const n = 14, R = Array.from({ length: n }, () => 0.92 + rnd() * 0.16), ring = (k, dx = 0, dy = 0) => { const P = R.map((r, j) => { const a = j / n * Math.PI * 2; return [x + dx + Math.cos(a) * rx * r * k, y + dy + Math.sin(a) * ry * r * k]; });
    let d = ""; P.forEach((p, j) => { const q = P[(j + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; d += j ? ` Q${f(p[0])} ${f(p[1])} ${f(m[0])} ${f(m[1])}` : `M${f(m[0])} ${f(m[1])}`; }); const p = P[0], q = P[1]; return `${d} Q${f(p[0])} ${f(p[1])} ${f((p[0] + q[0]) / 2)} ${f((p[1] + q[1]) / 2)} Z`; };
  const cl = (a, k, w) => { let px = x + Math.cos(a) * rx * 0.12, py = y + Math.sin(a) * ry * 0.12, d = `M${f(px)} ${f(py)}`; for (let j = 0; j < k; j++) { const b = a + (rnd() - 0.5) * 1.1; px += Math.cos(b) * rx * 0.2; py += Math.sin(b) * ry * 0.2; d += ` L${f(px)} ${f(py)}`; if (j === 1) d += ` l${f(Math.cos(b + 0.9) * 34)} ${f(Math.sin(b + 0.9) * 26)} M${f(px)} ${f(py)}`; } return `<path d="${d}" stroke="#e8fbff" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`; };
  const aigua = forest ? ["#1e5a6c", "#2f7f92", "#14424f"] : ["#14507c", "#2a78ac", "#0c3a5e"];
  return `<path d="${ring(1.13)}" fill="${forest ? "#dbeaf2" : "#c4e2f2"}"/><path d="${ring(1.03)}" fill="${aigua[2]}"/><path d="${ring(1)}" fill="${aigua[0]}"/><path d="${ring(0.72, V ? 14 : -10, -14)}" fill="${aigua[1]}" opacity="0.55"/>
    <clipPath id="tdb-bas${i}"><path d="${ring(1)}"/></clipPath><g clip-path="url(#tdb-bas${i})">${Array.from({ length: 5 }, (_, j) => { const a = -0.9 + j * 0.42; return `<path d="M${f(x - rx + j * rx * 0.46)} ${f(y + ry)} L${f(x - rx * 0.6 + j * rx * 0.46)} ${f(y - ry)}" stroke="#fff" stroke-width="${j % 2 ? 26 : 10}" opacity="0.07"/>`; }).join("")}
      ${lines(94, `stroke="${aigua[2]}" opacity="0.55"`)}${lines(80, 'stroke="#a8e0f4" opacity="0.5"')}${lines(66, 'stroke="#d6f4ff" opacity="0.34"')}</g>
    <g class="tdb-clav" data-b="${i}">${[0.4, 1.7, 2.7, 3.8, 5.2].map((a, j) => cl(a + rnd() * 0.4, 3 + j % 2, j % 2 ? 2.6 : 3.8)).join("")}</g>
    ${Array.from({ length: 9 }, () => { const a = rnd() * 6.28, r = 0.5 + rnd() * 0.36, s = 5 + rnd() * 9; return `<ellipse cx="${f(x + Math.cos(a) * rx * r)}" cy="${f(y + Math.sin(a) * ry * r)}" rx="${f(s)}" ry="${f(s * 0.62)}" fill="#e8fbff" opacity="0.5"/>`; }).join("")}`;
}
function tdbTorbBackground(world) {
  const forest = tdBase(world.mode) === "forestal", K = tdbSeaKit(world, (forest ? 700 : 600) + ((world.base || world).prim ? 3 : 2)), { lines, rnd, f } = K, [cx, cy] = world.crystal;
  const [vx, vy, vw, vh] = (world.extended && world.ext?.view) || world.view, my = 500, basses = (world.base || world).basses || []; // (basses: el Gel prim)
  const free = (x, y, m) => K.free(x, y, m) && basses.every(([a, b, p, q]) => ((x - a) / (p + m)) ** 2 + ((y - b) / (q + m)) ** 2 > 1);
  // al mòbil el mapa va girat: el que està dret es torna a posar dret (dr) i es comprova el lloc que ocupa de veritat (fr, desplaçament en pantalla)
  const V = tdb?.portrait, fr = (x, y, dx, dy, m) => free(x + (V ? dy : dx), y + (V ? -dx : dy), m), dr = (x, y, k) => V ? `translate(${f(x + k)} ${f(y)}) rotate(-90)` : `translate(${f(x)} ${f(y + k)})`;
  const pick = a => a[Math.floor(rnd() * a.length)], used = [];
  const spot = (n, m, test, sep = 2.2) => { const out = []; for (let i = 0; i < 1600 && out.length < n; i++) { const x = vx - 40 + rnd() * (vw + 80), y = vy - 20 + rnd() * (vh + 60); if (test(x, y) && free(x, y, m) && used.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.5) > m * sep)) { out.push([x, y]); used.push([x, y]); } } return out.sort((a, b) => V ? a[0] - b[0] : a[1] - b[1]); };
  const col = forest ? { base: "#3a5a72", pl: ["#42657e", "#4a6e88", "#355369"], glow: "#ffc86a", edge: "#8fb4c8", snow: "#c4dcea", mid: "#aecbdc", sh: "#14283a", roca: ["#41596b", "#2c4152"], neu: "#eaf6fd" }
    : { base: "#24496a", pl: ["#2c5478", "#345f86", "#1f4060"], glow: "#7fe8ff", edge: "#6fa8c8", snow: "#b4d8ea", mid: "#9cc6dc", sh: "#081a2e", roca: ["#2f5070", "#1c3650"], neu: "#e4f6ff" };
  const blob = (x, y, a, b, c) => { const n = 9, p = Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2, k = 0.75 + rnd() * 0.35; return `${f(x + Math.cos(t) * a * k)} ${f(y + Math.sin(t) * b * k)}`; }); return `<path d="M${p.join(" L")} Z" fill="${c}"/>`; };
  const plates = Array.from({ length: 58 }, () => blob(vx - 200 + rnd() * (vw + 400), vy - 100 + rnd() * (vh + 200), 130 + rnd() * 210, 44 + rnd() * 80, pick(col.pl))).join("");
  // la terra més clara de cada vall i la franja fosca de la serra
  const serra = `<path d="M${vx - 200} ${my - 70} Q${vx + vw * 0.25} ${my - 120} ${vx + vw * 0.45} ${my - 60} T${cx - 260} ${my} Q${vx + vw * 0.5} ${my + 130} ${vx + vw * 0.25} ${my + 80} T${vx - 200} ${my + 90} Z" fill="${col.sh}" opacity="0.28"/>`;
  const pic = (h, w) => `<ellipse cx="10" cy="4" rx="${f(w * 1.1)}" ry="${f(h * 0.13)}" fill="${col.sh}" opacity="0.5"/><path d="M${f(-w)} 0 L${f(-w * 0.42)} ${f(-h * 0.62)} L${f(-w * 0.24)} ${f(-h * 0.55)} L${f(w * 0.06)} ${f(-h)} L${f(w * 0.4)} ${f(-h * 0.52)} L${f(w * 0.6)} ${f(-h * 0.58)} L${f(w)} 0 Q0 ${f(h * 0.1)} ${f(-w)} 0 Z" fill="${col.roca[0]}"/><path d="M${f(w * 0.06)} ${f(-h)} L${f(w * 0.4)} ${f(-h * 0.52)} L${f(w * 0.6)} ${f(-h * 0.58)} L${f(w)} 0 L${f(w * 0.3)} ${f(h * 0.04)} L${f(w * 0.12)} ${f(-h * 0.5)} Z" fill="${col.roca[1]}"/><path d="M${f(w * 0.06)} ${f(-h)} L${f(w * 0.3)} ${f(-h * 0.66)} L${f(w * 0.17)} ${f(-h * 0.6)} L${f(w * 0.08)} ${f(-h * 0.46)} L${f(-w * 0.08)} ${f(-h * 0.6)} L${f(-w * 0.22)} ${f(-h * 0.44)} L${f(-w * 0.2)} ${f(-h * 0.6)} Z M${f(-w * 0.42)} ${f(-h * 0.62)} L${f(-w * 0.3)} ${f(-h * 0.58)} L${f(-w * 0.44)} ${f(-h * 0.38)} L${f(-w * 0.62)} ${f(-h * 0.36)} Z" fill="${col.neu}"/>`;
  const pics = basses.length ? "" : spot(15, 62, (x, y) => Math.abs(y - my) < 120 && x > -340 && x < cx - 220 && fr(x, y, 0, -62, 6) && fr(x, y, 0, -112, 14) && fr(x, y, 0, 30, 20) && fr(x, y, -70, 20, 6) && fr(x, y, 70, 20, 6), 1.7).map(([x, y]) => { const h = 118 + rnd() * 58; return `<g transform="${dr(x, y, 48)}">${pic(h, h * 0.72)}</g>`; }).join("");
  // montonets de neu amb la cresta que s'emporta el vent (tot cap a la dreta)
  const duna = () => { const w = 60 + rnd() * 50; return `<path d="M${f(-w)} 10 Q${f(-w * 0.3)} ${f(-w * 0.42)} ${f(w * 0.4)} ${f(-w * 0.3)} Q${f(w * 0.2)} ${f(-w * 0.1)} ${f(w)} 12 Q0 22 ${f(-w)} 10 Z" fill="${col.neu}" opacity="0.8"/><path d="M${f(w * 0.4)} ${f(-w * 0.3)} Q${f(w * 0.2)} ${f(-w * 0.1)} ${f(w)} 12 Q${f(w * 0.3)} 18 0 17 Q${f(w * 0.1)} ${f(-w * 0.08)} ${f(w * 0.4)} ${f(-w * 0.3)} Z" fill="${col.edge}" opacity="0.6"/><path d="M${f(w * 0.5)} ${f(-w * 0.34)} h${f(w * 0.5)} M${f(w * 0.46)} ${f(-w * 0.2)} h${f(w * 0.34)}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.55"/>`; };
  const peu = (w, h = 20) => `<path d="M${-w} 8 Q${f(-w * 0.4)} ${-h} ${f(w * 0.2)} ${f(-h * 0.7)} Q${f(w * 0.7)} ${f(-h * 0.5)} ${w} 8 Q0 18 ${-w} 8 Z" fill="${col.neu}"/>`;
  const antena = () => `<ellipse cx="14" cy="6" rx="46" ry="10" fill="${col.sh}" opacity="0.45"/><g transform="rotate(${f(8 + rnd() * 9)})"><path d="M-15 0 L-3 -128 H3 L15 0 M-12 -30 L10 -58 M12 -30 L-10 -58 M-8 -74 L6 -98 M8 -74 L-6 -98" stroke="#6f94ae" stroke-width="4.4" fill="none" stroke-linejoin="round"/><path d="M0 -128 V-156" stroke="#6f94ae" stroke-width="4"/><circle class="tdb-led" cy="-158" r="6" fill="#ff6a5a"/><g transform="translate(6 -92) rotate(-24)"><path d="M0 -24 A24 24 0 0 0 0 24 Z" fill="#c8e2f0" stroke="#4a7088" stroke-width="3"/><path d="M0 0 H16" stroke="#4a7088" stroke-width="4"/></g></g>${peu(44)}`;
  const armari = n => `<ellipse cx="12" cy="6" rx="52" ry="11" fill="${col.sh}" opacity="0.45"/><g transform="rotate(${f((rnd() - 0.3) * 16)})"><path d="M-27 6 V-78 H27 V6 Z" fill="#123049" stroke="#5a94b8" stroke-width="3.4"/>${[0, 1, 2].map(i => `<path d="M-19 ${-64 + i * 19} H8" stroke="#2f658a" stroke-width="8"/><circle ${i === n % 3 ? 'class="tdb-led" fill="#7fffb0"' : 'fill="#2f658a"'} cx="18" cy="${-64 + i * 19}" r="3.8"/>`).join("")}<path d="M-31 -74 Q-20 -92 0 -87 Q22 -94 31 -76 Q10 -70 -31 -74 Z" fill="${col.neu}"/></g>${peu(54, 30)}`;
  const pi = () => { const h = 116 + rnd() * 40, k = h * (0.2 + rnd() * 0.12); let s = `<ellipse cx="${f(k * 0.7)}" cy="6" rx="${f(h * 0.36)}" ry="${f(h * 0.09)}" fill="${col.sh}" opacity="0.45"/><path d="M-5 2 Q0 ${f(-h * 0.3)} ${f(k * 0.3)} ${f(-h * 0.5)}" stroke="#4a342a" stroke-width="10" fill="none"/>`;
    for (let i = 0; i < 4; i++) { const t = i / 3, y = -h * (0.16 + t * 0.56), x = k * t * t * 1.05, w = h * (0.27 - t * 0.14), top = y - h * 0.29, tx = x + k * 0.34; s += `<path d="M${f(tx)} ${f(top)} L${f(x + w * 1.2)} ${f(y + 5)} Q${f(x)} ${f(y + 13)} ${f(x - w * 0.8)} ${f(y - 3)} Z" fill="${i % 2 ? "#2a5a54" : "#214c4a"}"/><path d="M${f(tx)} ${f(top)} L${f(x - w * 0.8)} ${f(y - 3)} Q${f(x - w * 0.3)} ${f(y - 2)} ${f(x - w * 0.12)} ${f(y - h * 0.1)} Z" fill="${col.neu}"/>`; } return s + peu(h * 0.24, 12); };
  const tanca = () => `<ellipse cx="6" cy="6" rx="66" ry="8" fill="${col.sh}" opacity="0.4"/><g transform="rotate(5)" stroke-linecap="round"><path d="M-54 -34 L58 -26 M-54 -16 L58 -10" stroke="#8a6448" stroke-width="7"/>${[-44, -8, 28].map(x => `<path d="M${x} 4 L${x + 5} -46" stroke="#6a4a34" stroke-width="9"/>`).join("")}<path d="M-56 -39 L10 -34" stroke="${col.neu}" stroke-width="7"/></g>${peu(62, 16)}`;
  const dalt = (x, y) => (basses.length || Math.abs(y - my) > 150 || x < -340) && fr(x, y, 10, -70, 14) && fr(x, y, 20, -25, 24) && fr(x, y, 0, 34, 24);
  const grans = spot(forest ? 20 : 13, 50, dalt).map(([x, y], i) => `<g transform="${dr(x, y, 32)}">${forest ? i % 5 === 3 ? tanca() : pi() : i % 3 === 0 ? antena() : armari(i)}</g>`).join("");
  const dunes = spot(22, 34, (x, y) => fr(x, y, 50, 0, 16) && fr(x, y, -50, 0, 16)).map(([x, y]) => `<g transform="${dr(x, y, 8)}">${duna()}</g>`).join("");
  const vent = Array.from({ length: 46 }, () => { const x = vx + rnd() * vw, y = vy + rnd() * vh, w = 90 + rnd() * 220; return `<path d="M${f(x)} ${f(y)} q${f(w * 0.5)} ${f(-10 - rnd() * 10)} ${f(w)} 4" stroke="#fff" stroke-width="${f(2 + rnd() * 3)}" fill="none" stroke-linecap="round" opacity="${(0.1 + rnd() * 0.16).toFixed(2)}"/>`; }).join("");
  return `<rect x="-3000" y="-1800" width="7600" height="4800" fill="${col.base}"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="${vx + vw / 2}" cy="${vy + vh / 2}" r="${f(vw * 0.72)}"><stop offset="0.45" stop-color="#04101e" stop-opacity="0"/><stop offset="0.9" stop-color="#04101e" stop-opacity="0.5"/></radialGradient>
    <radialGradient id="tdb-pearl" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="320"><stop offset="0" stop-color="${col.glow}" stop-opacity="0.3"/><stop offset="1" stop-color="${col.glow}" stop-opacity="0"/></radialGradient>
    ${plates}${basses.length ? "" : serra}<circle cx="${cx}" cy="${cy}" r="320" fill="url(#tdb-pearl)"/>
    ${lines(110, `stroke="${col.sh}" opacity="0.4" transform="translate(6 14)"`)}${lines(104, `stroke="${col.neu}" opacity="0.75"`)}${lines(90, `stroke="${col.edge}"`)}${lines(80, `stroke="${col.mid}"`)}${lines(42, `stroke="${col.snow}" stroke-dasharray="70 26 34 18" opacity="0.8"`)}
    ${basses.map((b, i) => tdbBassa(b, i, { rnd, f, lines, forest, V })).join("")}${dunes}${pics}${grans}${basses.length ? "" : vent}<rect x="-3000" y="-1800" width="7600" height="4800" fill="url(#tdb-vig)" pointer-events="none"/>`;
}

// ---- món 2, el Torb: cada 18 s una ràfega escombra el mapa i congela 3 criatures a l'atzar durant 4 s. Les de foc, mai. Tot passiu.
// warn: quant abans s'enfosquix el cel · blow: el que dura el vent. El rellotge només corre amb distraccions al mapa
const TD_TORB = { every: 18, warn: 3, dur: 4, n: 3, blow: 4 };
const tdbTorbHas = k => Object.values(tdb.towers).map(t => TD_DEFENDERS[t.id].torb?.[k]).find(Boolean);
function tdbTorbLayer(cls) { // la neu que passa: una capa damunt del mapa, que només es mou amb transform (18-glacera.css)
  const map = $("tdb-map"); if (!map || !tdbSeen()) return; let L = $("tdb-torb");
  if (!L) { if (!cls) return; L = document.createElement("div"); L.id = "tdb-torb"; L.innerHTML = '<i class="cel"></i><i class="neu a"></i><i class="neu b"></i><b></b>'; $("tdb-svg").after(L); void L.offsetWidth; }
  if (L.dataset.k !== cls) { L.dataset.k = cls; L.className = cls; L.querySelector("b").textContent = cls === "ve" ? "🌨️ Ve el torb…" : cls === "bufa" ? "❄️ El torb!" : ""; if (!cls) setTimeout(() => { if (!L.dataset.k) L.remove(); }, 900); }
}
function tdbTorbTick(dt) {
  for (const t of Object.values(tdb.towers)) if (t.torbat && (!(t.sleepT > 0) || !t.el?.isConnected)) tdbTorbThaw(t);
  if (tdb.torbOn > tdb.time) { tdbTorbLayer("bufa"); return; }
  if (!tdb.enemies.length && !tdb.spawnQueue.length) { tdbTorbLayer(""); return; }
  tdb.torbT = (tdb.torbT || 0) + dt;
  const left = TD_TORB.every - tdb.torbT; tdbTorbLayer(left <= (tdbTorbHas("warn") || TD_TORB.warn) ? "ve" : "");
  if (left > 0) return;
  tdb.torbT = 0; tdb.torbOn = tdb.time + TD_TORB.blow; tdbTorbLayer("bufa");
  const T = Object.values(tdb.towers), W = T.filter(t => TD_DEFENDERS[t.id].torb?.warm).map(t => [tdb.world.slots[t.slot], TD_DEFENDERS[t.id].torb.warm]);
  const L = T.filter(t => { const [x, y] = tdb.world.slots[t.slot]; return tdbFree(t) && !tdbHasEl(t.id, "foc") && !W.some(([[a, b], r]) => Math.hypot(a - x, b - y) <= r); });
  const k = 1 - Math.min(0.8, tdArtBonus("desglac"));
  for (let n = TD_TORB.n - (tdbTorbHas("less") || 0); n > 0 && L.length; n--) { const t = L.splice(Math.floor(Math.random() * L.length), 1)[0]; tdbTorbFreeze(t, TD_TORB.dur * k * (TD_DEFENDERS[t.id].torb?.thaw || 1)); }
  for (const e of tdb.enemies) if (e.hp > 0) { if (e.def.muralla) tdbMurall(e, true); if (e.def.bufa) { e.stunT = Math.max(e.stunT, TD_TORB.blow); tdbTellE(e, "brrr…", "#a8ecff"); } }
}
function tdbTorbFreeze(t, dur) {
  t.sleepT = Math.max(t.sleepT, dur); t.torbat = true; t.el?.classList.add("torbat"); t.el?.querySelector(".tdb-torbg")?.remove();
  t.el?.insertAdjacentHTML("beforeend", `<g class="tdb-torbg"><g transform="translate(0 40)">${tdbIceShell(112).replace("tdb-shieldb ice", "gel")}<path d="M-54 6 Q-30 -12 0 -4 Q32 -14 54 6 Q0 18 -54 6 Z" fill="#f2fbff" stroke="#a8d8ee" stroke-width="2"/></g></g>`);
}
function tdbTorbThaw(t) {
  t.torbat = false; t.el?.classList.remove("torbat"); const g = t.el?.querySelector(".tdb-torbg"); if (!g) return; g.remove();
  const [x, y] = tdbS(...tdbTPos(t)); tdbBurst("gelcrac", x, y - 14, 54, "#a8ecff");
}
// la neu bruta que deixa el Sutge: un tros de camí on les altres van més de pressa
function tdbBruta(P, d, B) {
  const a = Math.max(0, d - B.len / 2), b = Math.min(P.total, d + B.len / 2), pts = []; for (let s = a; s <= b; s += 10) pts.push(tdbS(...P.at(s)).map(v => v.toFixed(0)).join(","));
  const g = el("g", { class: "tdb-icetmp" }, $("tdb-lines")), L = (w, at) => `<polyline points="${pts.join(" ")}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${at}/>`;
  g.innerHTML = L(64, 'stroke="#5a6068" opacity="0.55"') + L(44, 'stroke="#3a3c44" opacity="0.6"') + L(26, 'stroke="#1e1c20" stroke-dasharray="3 27" opacity="0.8"') + L(8, 'stroke="#ff9a5a" stroke-dasharray="1 46" opacity="0.8"');
  (tdb.bruts ||= []).push({ P, a, b, k: B.mult, until: tdb.time + B.dur, el: g }); if (tdb.bruts.length > 8) tdb.bruts[0].until = 0;
}
const tdbBrutK = e => { const P = tdbP(e); let k = 1; for (const T of tdb.bruts) if (T.P === P && e.dist >= T.a && e.dist <= T.b) k = Math.max(k, T.k); return k; };
function tdbBrutsTick() { for (const T of [...tdb.bruts]) if (tdb.time > T.until || !T.el.isConnected) { T.el.classList.add("gone"); setTimeout(() => T.el.remove(), 400); tdb.bruts = tdb.bruts.filter(o => o !== T); } }
// la muralla del Mur de gel: es trenca en tres passos; el torb la torna a alçar
function tdbMurall(e, again = false) {
  e.murHp = e.murMax = e.maxHp * e.def.muralla.hp; e.el?.querySelector(".tdb-muralla")?.remove(); const s = e.size, w = s * 0.62;
  e.el?.insertAdjacentHTML("beforeend", `<g class="tdb-muralla${again ? " alca" : ""}"><g class="mm">${[0, 1, 2].map(r => [0, 1, 2].map(c => { const bw = w * 2 / 3, x = -w + c * bw + (r % 2 ? bw * 0.22 : -bw * 0.1), y = -s * 0.115 * (r + 1) + s * 0.02; return `<rect class="p${(r * 2 + c) % 3}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw * 0.95).toFixed(1)}" height="${(s * 0.105).toFixed(1)}" rx="4" fill="${["#5fb0d4", "#8fd4ee", "#3f8cb4"][(r + c) % 3]}" stroke="#e8fbff" stroke-width="2.4"/>`; }).join("")).join("")}</g></g>`);
  if (again) tdbTellE(e, "s'alça!", "#a8ecff");
}
function tdbMurHit(e, n, tick) {
  e.murHp -= n; const [x, y] = tdbS(...tdbPos(e)), g = e.el?.querySelector(".tdb-muralla"), k = Math.max(0, e.murHp) / e.murMax;
  g?.classList.toggle("c1", k < 0.67); g?.classList.toggle("c2", k < 0.34); if (!tick) tdbNumber(x, y - e.size, Math.round(n), "#a8ecff");
  if (e.murHp > 0) return; e.murHp = 0; g?.remove(); tdbNumber(x, y - e.size - 20, "crac!", "#dff8ff", true); tdbBurst("gelcrac", x, y - e.size * 0.4, 80, "#a8ecff");
}
function tdbTorbEnemy(e, d, dt) {
  if (d.muralla && e.murMax === undefined) tdbMurall(e);
  if (e.goneT > 0 && (e.goneT -= dt) <= 0) { e.goneT = 0; e.dist = Math.min(tdbP(e).total - 60, e.dist + d.perdut.jump * (d.giant ? 0.4 : 1)); e.el?.classList.remove("gone404"); tdbRestart(e.el, "torna404"); }
  else if (d.perdut && !(e.goneT > 0) && !(e.stunT > 0) && (e.goT = (e.goT ?? Math.random() * 3) + dt) >= d.perdut.every) { e.goT = 0; e.goneT = d.perdut.dur; e.el?.classList.add("gone404"); tdbTellE(e, "404", "#8fb8ff"); }
  if (d.captcha && (e.capT = (e.capT || 0) + dt) >= d.captcha.every) {
    const t = tdbNearT(e, d.captcha.radius)[0]; if (t) { e.capT = 0; t.sleepT = Math.max(t.sleepT, d.captcha.dur); tdbTellE(e, "ets un robot?", "#9ac4ff");
      t.el?.querySelector(".tdb-captcha")?.remove(); t.el?.classList.add("encaptcha");
      t.el?.insertAdjacentHTML("beforeend", `<g class="tdb-captcha"><rect x="-46" y="-78" width="92" height="66" rx="6" fill="#f2f6fc" stroke="#2f6fe0" stroke-width="3"/><path d="M-46 -72 q0 -6 6 -6 h80 q6 0 6 6 v10 h-92 Z" fill="#2f6fe0"/>${[0, 1, 2, 3].map(i => `<g transform="translate(${-39 + i * 20} -56)"><rect width="18" height="22" rx="2" fill="${i % 2 ? "#a8c0d8" : "#8fb0a8"}"/><rect x="6" y="3" width="6" height="16" rx="2" fill="#1c2430"/><circle cx="9" cy="7" r="1.8" fill="#ff4a4a"/><circle cx="9" cy="15" r="1.8" fill="#3fdc6a"/><path class="tic t${i}" d="M3 11 l5 5 l9 -11" stroke="#2f6fe0" stroke-width="4" fill="none" stroke-linecap="round"/></g>`).join("")}<path d="M-38 -23 H20" stroke="#9aa8bc" stroke-width="5" stroke-linecap="round"/></g>`);
      const g = t.el?.querySelector(".tdb-captcha"); tdbLater(d.captcha.dur, () => { g?.remove(); if (t.el && !t.el.querySelector(".tdb-captcha")) t.el.classList.remove("encaptcha"); }); } }
  if (d.mira && (e.miT = (e.miT || 0) - dt) <= 0) { e.miT = 0.15; const P = tdbP(e), a = tdbS(...P.at(e.dist))[0], b = tdbS(...P.at(e.dist + 8))[0]; if (Math.abs(a - b) > 3 && e.miR !== b > a) { e.miR = b > a; e.el?.classList.toggle("adreta", e.miR); } }
  if (d.recta) { const P = tdbP(e), [x, y] = P.at(e.dist), [a, b] = P.at(Math.min(P.total, e.dist + 6)), dir = Math.abs(a - x) > Math.abs(b - y) ? (a > x ? 0 : 2) : b > y ? 1 : 3;
    if (dir !== e.recDir) { if (e.recDir != null) { tdbTellE(e, "nyiiic", "#ffd23f"); tdbRestart(e.el, "frena"); } e.recDir = dir; e.recD = e.dist; } e.rectaK = Math.min(d.recta.max, d.recta.min + Math.max(0, e.dist - e.recD) * d.recta.per); }
  if (d.bufa && !(e.stunT > 0) && (e.buT = (e.buT || 0) + dt) >= d.bufa.every) {
    const [x, y] = tdbPos(e), L = tdb.enemies.filter(o => o !== e && o.hp > 0 && !(o.stunT > 0) && tdbDistTo(o, x, y) <= d.bufa.radius); if (L.length) { e.buT = 0; tdbRestart(e.el, "bufant"); const [sx, sy] = tdbS(x, y);
      tdbGz("buf", sx, sy - e.size * 0.4, [0, 1, 2].map(i => `<circle class="bu" r="${60 + i * 70}" fill="none" stroke="${["#ffe0b8", "#ffb06a", "#ff8a4a"][i]}" stroke-width="${9 - i * 2}" stroke-dasharray="46 30" style="animation-delay:${i * 0.09}s"/>`).join(""), 800);
      for (const o of L) { o.dist = Math.min(tdbP(o).total - 60, o.dist + d.bufa.push * (o.def.boss || o.def.giant ? 0.3 : 1)); tdbRestart(o.el, "warped"); } } }
}
