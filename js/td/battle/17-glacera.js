// ===== ESTUDI: BATALLA · la Glacera (planeta 4): les mecàniques dels mons, els enemics i les criatures (l'ordre dels <script> importa) =====
// Norma de Marc (23/12): res actiu. Cap mecànica demana tocar ni prémer res durant l'onada.
// S'enganxa als punts de sempre: tdbGlacTick i tdbGlacEnemy (08-bucle.js), tdbIcePush, tdbStuck i tdbGlacKill (04-criatures.js),
// TDB_PARC (el tir de cada criatura, 10-parc.js) (els fons: 18-glacera-fons.js)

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
  if (P.llarg && tdb.llac?.desfet) return !!tdb.iceTmp?.some(T => T.P === P && e.dist >= T.a && e.dist <= T.b); // (el llac desfet)
  if (tdb.desfets?.some(T => T.P === P && e.dist >= T.a && e.dist <= T.b)) return false; // (la Cabana refugi l'ha desfet)
  return tdbIceIv(P).some(([a, b]) => e.dist >= a && e.dist <= b) || !!tdb.iceTmp?.some(T => T.P === P && e.dist >= T.a && e.dist <= T.b);
}
function tdbGlacTick(dt) {
  if (tdbGlacW().torb) tdbTorbTick(dt);
  if (tdbGlacW().prim) tdbPrimTick(dt);
  if (tdbGlacW().allau) tdbAllauTick(dt);
  if (tdbGlacW().aurora) tdbAurTick(dt);
  if (tdbGlacW().llac) tdbLlacTick(dt);
  if (tdb.obrits?.length) tdbObritsTick();
  if (tdb.bruts?.length) tdbBrutsTick();
  if (tdb.iceTmp?.length) for (const T of [...tdb.iceTmp]) if (tdb.time > T.until || !T.el.isConnected) { T.el.classList.add("gone"); tdbT(() => T.el.remove(), 400); tdb.iceTmp = tdb.iceTmp.filter(o => o !== T); }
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
  tdbPrimEnemy(e, d, dt); // (els del món 3)
  tdbAllauEnemy(e, d, dt); // (els del món 4)
  tdbAurEnemy(e, d, dt); // (els del món 5)
  tdbCorEnemy(e, d, dt); // (els del món 6)
  if (d.reboot && (e.rbT = (e.rbT || 0) + dt) >= d.reboot.every) { // la Pantalla blava: les criatures de prop es reinicien
    e.rbT = 0; const [sx, sy] = tdbS(...tdbPos(e)); tdbFx("ring", sx, sy - e.size * 0.4, "#4a9aff", d.reboot.radius); tdbTellE(e, ":( reinici", "#9fc8ff");
    for (const t of tdbNearT(e, d.reboot.radius)) { t.sleepT = Math.max(t.sleepT, d.reboot.dur); t.shots -= t.shots % (TD_DEFENDERS[t.id].special?.every || 1); t.el?.classList.add("rebooting"); tdbT(() => t.el?.classList.remove("rebooting"), d.reboot.dur * 1000); }
  }
  if (d.bore && (e.boT2 = (e.boT2 || 0) + dt) >= d.bore.every) { // l'Escarabat perforador: serradures i ritme molt més lent
    const L = tdbNearT(e, d.bore.radius).slice(0, d.bore.n); if (!L.length) return;
    e.boT2 = 0; tdbTellE(e, "crec-crec", "#e8b070");
    for (const t of L) { t.lagT = d.bore.dur; t.lagMult = d.bore.mult;
      const [x, y] = tdbS(...tdb.world.slots[t.slot]), g = el("g", { class: "tdb-bore", transform: `translate(${x.toFixed(0)} ${y.toFixed(0)})` }, $("tdb-fx")); g.style.setProperty("--dur", `${d.bore.dur}s`);
      g.innerHTML = `${[[-20, -30], [14, -52], [22, -14]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="6" fill="#1a0e06" stroke="#e8b070" stroke-width="2"/>${[0, 1, 2].map(k => `<circle class="bo-d" cx="${a + k * 4 - 4}" cy="${b + 6}" r="2.4" fill="#e8c890" style="animation-delay:calc(${(i * 0.2 + k * 0.25).toFixed(2)}s / var(--tv, 1))"/>`).join("")}`).join("")}`;
      tdbT(() => g.remove(), d.bore.dur * 1000); }
  }
}
function tdbGlacKill(e) { // quan en cau una
  tdbGmArxiva(e); // (la Gran Arxivera)
  tdbCorKill(e); // (el Desgel es partix)
  if (e.def.cadena && !(e.arxT > tdb.time) && !(e.forgetT > 0)) for (let i = 0; i < e.def.cadena.n; i++) tdbSpawn(e.type, Math.max(0, e.dist - 26 - i * 26), false, tdbP(e), "mini");
  if (!e.def.boss && !e.def.giant && !e.kind) tdb.ultima = e.type; // (la que torna a enviar el Reenviat)
  if (e.def.clavilla && e.bas && !(e.forgetT > 0)) e.bas.clav += e.def.clavilla;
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
  tdbT(() => g.remove(), big ? 800 : 420);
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
    R.d -= (R.v || 330) * (R.patina && R.gel ? R.patina : 1) * dt; const on = R.d <= R.P.total;
    if (R.d <= R.end || tdb.towers[R.t.slot] !== R.t || !R.el.isConnected) { R.el.classList.add("gone"); tdbT(() => R.el.remove(), 300); tdb.renos = tdb.renos.filter(o => o !== R); R.done?.(); continue; }
    const [x, y] = R.P.at(Math.min(R.P.total, R.d)), [x2, y2] = R.P.at(Math.max(0, Math.min(R.P.total, R.d) - 8)), [sx, sy] = tdbS(x, y), [ax, ay] = tdbS(x2, y2);
    if (Math.abs(ax - sx) > 1) R.m = ax > sx ? -1 : 1;
    const gel = R.gel = (R.ice || R.patina) && tdbIceIv(R.P).some(([a, b]) => R.d >= a && R.d <= b); if (R.ice) R.el.classList.toggle("gel", gel);
    const rot = R.ice && Math.abs(ay - sy) > 2 ? (ay > sy ? -1 : 1) * (R.m || 1) * 62 : 0; // (el trineu s'inclina en pujar i baixar)
    R.el.style.opacity = on ? 1 : 0; R.el.setAttribute("transform", `translate(${sx.toFixed(0)} ${(sy + R.side).toFixed(0)}) rotate(${rot}) scale(${R.m || 1} 1)`);
    if (on) for (const e of tdb.enemies) if (e.hp > 0 && !e.def.pile && !R.hit.has(e) && tdbDistTo(e, x, y) < 34) { tdbDamage(e, R.dmg * (gel && R.ice ? R.ice : 1) * Math.max(0.3, (R.fall || 1) ** R.hit.size), R.t, gel); R.hit.add(e); if (R.s) tdbSlow(e, R.s.slow, R.s.dur); if (R.devora) tdbGmDevora(R.t, e, R.devora);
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
    if (tdbFxOn()) { const g = el("path", { class: "tdb-revert", d: `M${x0.toFixed(0)} ${(y0 - 30).toFixed(0)} Q${((x0 + x1) / 2).toFixed(0)} ${(Math.min(y0, y1) - 110).toFixed(0)} ${x1.toFixed(0)} ${(y1 - 30).toFixed(0)}`, pathLength: 1 }, $("tdb-fx")); tdbT(() => g.remove(), 700); }
    tdbNumber(x1, y1 - sz - 24, "git checkout", TD_GLOW.prg, true); tdbDamage(e, tdbDm(t) * s.mult * ab, t, true); });
}
// el Trineu maglev: ix de la part del camí més avançada del seu abast, on hi ha distraccions
function tdbSled(t, e, n) {
  const M = TD_DEFENDERS.maglev.mag, w = tdb.llac?.desfet && tdb.enemies.filter(o => o.nada && o.hp > 0).sort((a, b) => b.dist - a.dist)[0], P = tdbP(w || e), d0 = w ? P.surt : Math.min(P.total - 10, e.dist + 120); // (w: n'hi ha nadant al llac del Cor; el creua sencer i les arrossega)
  t.svg?.classList.add("fora");
  for (let k = 0; k < n; k++) { const g = el("g", { class: "tdb-sled" }, $("tdb-fx")); g.innerHTML = `<g transform="scale(0.9)">${TD_ART.maglev.sled}</g>`;
    (tdb.renos ||= []).push({ t, P, d: d0 + k * 74, end: w ? P.fork : Math.max(6, d0 - M.len), side: 0, dmg: tdbDm(t), hit: new Set(), el: g, v: M.speed, ice: M.ice, fall: M.fall, knock: M.knock * (w ? TD_DEFENDERS.maglev.llac?.creua || 1 : 1), boss: M.boss, done: k === n - 1 ? () => t.svg?.classList.remove("fora") : null }); }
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
      g.innerHTML = `<circle r="7" fill="#04100c" stroke="${TD_GLOW.prg}" stroke-width="3"/><circle r="2.4" fill="#fff"/><text y="22" text-anchor="middle">${(o.uid * 7919 % 0xffffff).toString(16).padStart(6, "0")}</text>`; tdbT(() => g.remove(), 2600); } };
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
    for (let i = 0; i < Math.min(TD_BROTS.length, (t.brots || 0) + (t.aurG > 0 ? 1 : 0)); i++) { const [a, b] = TD_BROTS[i], [sx, sy] = tdbS(x, y), from = tdbM(sx + a, sy + b - 34), o = L[(i + 1) % L.length] || e;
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
  comboi: (t, s, target) => { t.skip = true; tdbSled(t, target, s.n); tdbSay(t, "comboi!", TD_GLOW.maq); tdbAllauJa(); },
  capes: (t, s, target, ab) => { t.skip = true; const C = t.capes?.length ? t.capes : [null, null, null], L = tdbInRange(t).filter(o => !o.def.pile).sort((a, b) => b.hp - a.hp), from = tdbThrowFrom(t, "c"); if (!L.length) L.push(target); tdbRestart(t.svg, "llig"); tdbSay(t, `${C.length} capes`, TD_GLOW.dad);
    C.forEach((c, i) => tdbLater(i * 0.09 + 0.001, () => { if (!tdb || tdb.over) return; const o = L.slice(0, 3)[i % Math.min(3, L.length)]; const q = o.hp > 0 ? o : tdbTargets(t)[0]; if (q) tdbProjectile(t, q, tdbTestiDmg(t, c) * s.mult * ab, { from: [from[0], from[1] + (i - 2) * 9], html: `<g style="--cc:${c?.[1] || "#9adcf0"}">${TD_ART.testimoni.proj}</g>` }); })); },
  rebrot: (t, s, target, ab) => { t.skip = true; const [x, y] = tdbS(...tdbTPos(t)); tdbBurst("arrels", x, y + 30, t.stats.range, TD_GLOW.mnt); tdbRestart(t.svg, "batega"); tdbSay(t, "una sola arrel", TD_GLOW.mnt);
    for (const o of tdbInRange(t)) { tdbDamage(o, tdbDm(t) * s.mult * ab * (1 + (t.brots || 0) * 0.1), t, true); o.stunT = Math.max(o.stunT, o.def.boss || o.def.giant ? s.stun / 3 : s.stun); } },
  foguera: (t, s, target, ab) => { t.skip = true; const [x, y] = tdbS(...tdbTPos(t)); tdbBurst("caliu", x, y - 20, t.stats.range, "#ff9a3a"); tdbRestart(t.svg, "aviva"); tdbSay(t, "més llenya!", "#ff9a3a"); tdbDesfa(t, s.fon);
    for (const o of tdbInRange(t)) { tdbDamage(o, tdbDm(t) * s.mult * ab, t, true); if (o.hp > 0) tdbCrema(t, o, s.dps, s.dur); } },
  cercle: (t, s, target, ab) => { t.skip = true; const o = tdbInRange(t).filter(q => !q.def.pile).sort((a, b) => b.hp - a.hp)[0] || target, n = tdbPack(t); tdbRestart(t.svg, "udola"); tdbSay(t, "auuuuu!", TD_GLOW.fau);
    const [sx, sy] = tdbS(...tdbPos(o)); if (tdbFxOn()) { const g = el("g", { class: "tdb-cercle", transform: `translate(${sx.toFixed(0)} ${sy.toFixed(0)})` }, $("tdb-fx")); g.innerHTML = `<g class="ce-g">${Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, X = Math.cos(a) * 78, Y = Math.sin(a) * 40; return `<g transform="translate(${X.toFixed(0)} ${Y.toFixed(0)}) scale(${X > 0 ? 1 : -1} 1)">${TD_ART.llops.proj}</g>`; }).join("")}</g>`; tdbT(() => g.remove(), 900); }
    o.stunT = Math.max(o.stunT, o.def.boss || o.def.giant ? s.stun / 3 : s.stun); o.vuln = Math.max(o.vuln, s.vuln); o.vulnT = Math.max(o.vulnT, s.dur);
    tdbLater(0.4, () => { if (tdb && !tdb.over && o.hp > 0) tdbDamage(o, tdbDm(t) * n * s.mult * ab, t, true); }); },
  estampida: (t, s, target, ab) => { t.skip = true; const [x, y] = tdbS(...tdbTPos(t)); tdbRestart(t.svg, "envist"); tdbSay(t, "estampida!", TD_GLOW.cns); tdbShakeMap?.(6, 420);
    if (tdbFxOn()) { const R = t.stats.range, g = el("g", { class: "tdb-estamp", transform: `translate(${x.toFixed(0)} ${y.toFixed(0)})` }, $("tdb-fx")); g.innerHTML = Array.from({ length: 6 }, (_, i) => { const a = i / 6 * Math.PI * 2 + 0.3, X = Math.cos(a), Y = Math.sin(a); return `<g class="es-b" style="--dx:${(X * R * 0.85).toFixed(0)}px;--dy:${(Y * R * 0.85).toFixed(0)}px"><g transform="scale(${X > 0 ? -1.2 : 1.2} 1.2)">${TD_ART.mesquers.proj}</g></g>`; }).join(""); tdbT(() => g.remove(), 850); }
    tdbLater(0.3, () => { if (!tdb || tdb.over) return; for (const o of tdbInRange(t)) { tdbDamage(o, tdbDm(t) * s.mult * ab, t, true); o.dist = Math.max(0, o.dist - (o.def.boss || o.def.giant ? s.boss : s.back)); } }); },
});

// ---- les mítiques (23/12)
const tdbGz = (cls, sx, sy, html, ms, layer = "tdb-fx") => { if (!tdbFxOn()) return; const g = el("g", { class: `gzm ${cls}`, transform: `translate(${sx.toFixed(0)} ${sy.toFixed(0)})` }, $(layer)); g.innerHTML = html; tdbT(() => g.remove(), ms); return g; };
const tdbReal = t => tdbInRange(t).filter(o => !o.def.pile);
const tdbLive = () => tdb && !tdb.over;
const tdbHold = (o, s) => { o.stunT = Math.max(o.stunT, o.def.boss || o.def.giant ? s / 3 : s); };
// la distracció amb més companyia al voltant (com a molt mira 24 candidates)
const tdbCrowdest = (L, r) => { let best = null, bn = -1; for (const o of L.slice(0, 24)) { const [x, y] = tdbPos(o), n = L.reduce((s, q) => s + (tdbDistTo(q, x, y) <= r), 0); if (n > bn) { bn = n; best = o; } } return best; };
// el Mamut: una fila (o una columna) de la matriu, damunt del mapa, de punta a punta del seu abast
function tdbMatriu(t, e, col) {
  const M = TD_DEFENDERS.mamut.mat, [tx, ty] = tdbS(...tdbTPos(t)), [x, y] = tdbS(...tdbPos(e)), R = t.stats.range, sx = col ? x : tx, sy = col ? ty : y, n = Math.floor(R / 62), k = (t.shots >> 1) % 3;
  tdbGz(`mt-banda${col ? " col" : ""}`, sx, sy, `<g${col ? ' transform="rotate(90)"' : ""}><rect x="${-R}" y="-${M.w}" width="${R * 2}" height="${M.w * 2}" fill="${TD_GLOW.alg}" opacity="0.2"/>${Array.from({ length: n * 2 + 1 }, (_, i) => `<rect class="mt-c" style="animation-delay:calc(${(Math.abs(i - n) * 0.025).toFixed(3)}s / var(--tv, 1))" x="${(i - n) * 62 - 27}" y="-${M.w - 5}" width="54" height="${M.w * 2 - 10}" rx="8" fill="${TD_GLOW.alg}"/>`).join("")}<path d="M${-R + 14} -${M.w} H${-R} V${M.w} H${-R + 14} M${R - 14} -${M.w} H${R} V${M.w} H${R - 14}" stroke="#fff" stroke-width="5" fill="none"/></g>`, 520, "tdb-lines");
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
const tdbCortina = (w, h, c, n) => Array.from({ length: n }, (_, i) => { const x = -w + (i + 0.5) * 2 * w / n, a = w / n * 1.25, y = Math.sin(i * 1.7) * h * 0.07; return `<path class="au-c" style="animation-delay:calc(${(i * 0.045).toFixed(2)}s / var(--tv, 1))" d="M${(x - a).toFixed(0)} ${y.toFixed(0)} C${(x - a - 10).toFixed(0)} ${(-h * 0.4).toFixed(0)} ${(x - a + 12).toFixed(0)} ${(-h * 0.7).toFixed(0)} ${(x - a).toFixed(0)} ${(-h).toFixed(0)} L${(x + a).toFixed(0)} ${(-h * 0.93).toFixed(0)} C${(x + a + 12).toFixed(0)} ${(-h * 0.6).toFixed(0)} ${(x + a - 10).toFixed(0)} ${(-h * 0.35).toFixed(0)} ${(x + a).toFixed(0)} ${(y + 5).toFixed(0)} Z" fill="${c[i % c.length]}" opacity="${0.3 + i % 2 * 0.16}"/>`; }).join("") + `<ellipse rx="${w}" ry="${(w * 0.36).toFixed(0)}" fill="none" stroke="${c[0]}" stroke-width="5" opacity="0.9"/>`;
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
  for (const T of [...tdb.desfets]) { if (tdb.time > T.until || !T.el.isConnected) { T.el.classList.add("gone"); tdbT(() => T.el.remove(), 500); tdb.desfets = tdb.desfets.filter(o => o !== T); continue; }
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
    if (tdb.time > q.until || tdb.towers[q.t.slot] !== q.t || !q.g.isConnected) { q.g.classList.add("gone"); tdbT(() => q.g.remove(), 400); tdb.forats = tdb.forats.filter(o => o !== q); continue; }
    const F = q.F; for (const o of tdb.enemies) if (o.hp > 0 && !o.def.pile && !q.hit.has(o) && tdbDistTo(o, q.x, q.y) < F.r) { q.hit.add(o); tdbHold(o, F.hold); tdbBurst("neu", ...tdbS(q.x, q.y), 40, "#7fd0ea"); tdbDamage(o, tdbDm(q.t) * F.k, q.t); }
  }
}
function tdbUrpa(x, y, big = 1) { const [sx, sy] = tdbS(x, y); tdbGz("os-urpa", sx, sy, `<g transform="scale(${big})">${[-22, 0, 22].map((a, i) => `<path class="ur" style="animation-delay:calc(${i * 0.03}s / var(--tv, 1))" pathLength="1" d="M${a + 20} -52 Q${a + 6} -14 ${a - 16} 26" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>`).join("")}${Array.from({ length: 6 }, (_, i) => { const a = i * 1.05; return `<path class="gz-shard" style="--dx:${(Math.cos(a) * 70).toFixed(0)}px;--dy:${(Math.sin(a) * 44).toFixed(0)}px;--ro:${i * 60}deg" d="M0 -12 L9 6 L-8 8 Z" fill="${i % 2 ? "#e8f9ff" : "#7fd0ea"}"/>`; }).join("")}</g>`, 560); }
// el Banc de llavors: una criatura germinada (t.germ: fins quan) fa més mal i porta la planta als peus. tdbAuraMult ho suma
function tdbGermina(o, src) {
  const G = TD_DEFENDERS.llavors.banc; o.germ = tdb.time + G.dur; o.germK = G.k * Math.min(1.5, src.stats.ability); o.el?.querySelector(".tdb-germ")?.remove();
  o.el?.insertAdjacentHTML("beforeend", `<g class="tdb-germ"><ellipse cy="40" rx="52" ry="17" fill="none" stroke="#8fe07a" stroke-width="3" stroke-dasharray="10 8"/>${[[-46, 40, 0.9], [46, 42, 1], [-20, 54, 0.7], [22, 55, 0.75]].map(([x, y, s], i) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="brot" style="animation-delay:calc(${i * 0.07}s / var(--tv, 1))">${TD_ART.llavors.brot}</g></g>`).join("")}</g>`);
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
    L.forEach((o, i) => { const p = tdbOdds(t, o), hit = t.aurG > 0 || Math.random() < p; if (!i) { const n = t.svg?.querySelector(".pct"); if (n) n.textContent = `${Math.round(p * 100)}%`; }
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
    tdbGz("mt-graella", x, y, `<path d="M-108 -118 H-124 V118 H-108 M108 -118 H124 V118 H108" stroke="#fff" stroke-width="6" fill="none"/>${[0, 1, 2].map(j => [0, 1, 2].map(i => `<g transform="translate(${(i - 1) * 76} ${(j - 1) * 76})"><g class="mt-peu" style="animation-delay:calc(${((i + j * 3) * 0.05).toFixed(2)}s / var(--tv, 1))"><rect x="-35" y="-35" width="70" height="70" rx="9" fill="${i === j ? "#fff" : TD_GLOW.alg}" opacity="${i === j ? 0.85 : 0.6}"/><path d="M-17 14 C-21 -8 -13 -20 0 -20 C13 -20 21 -8 17 14 Z" fill="#2a1a40"/>${[-11, 0, 11].map(q => `<ellipse cx="${q}" cy="17" rx="4.6" ry="5.6" fill="#2a1a40"/>`).join("")}</g></g>`).join("")).join("")}`, 1100);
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
// (els fons de cada món: 18-glacera-fons.js)

// ---- món 2, el Torb: cada 18 s una ràfega escombra el mapa i congela 3 criatures a l'atzar durant 4 s. Les de foc, mai. Tot passiu.
// warn: quant abans s'enfosquix el cel · blow: el que dura el vent. El rellotge només corre amb distraccions al mapa
const TD_TORB = { every: 18, warn: 3, dur: 4, n: 3, blow: 4 };
const tdbTorbHas = k => Object.values(tdb.towers).map(t => TD_DEFENDERS[t.id].torb?.[k]).find(Boolean);
function tdbTorbLayer(cls) { // la neu que passa: una capa damunt del mapa, que només es mou amb transform (18-glacera.css)
  const map = $("tdb-map"); if (!map || !tdbSeen()) return; let L = $("tdb-torb");
  if (!L) { if (!cls) return; L = document.createElement("div"); L.id = "tdb-torb"; L.innerHTML = '<i class="cel"></i><i class="neu a"></i><i class="neu b"></i><b></b>'; $("tdb-svg").after(L); void L.offsetWidth; }
  if (L.dataset.k !== cls) { L.dataset.k = cls; L.className = cls; L.querySelector("b").textContent = cls === "ve" ? "🌨️ Ve el torb…" : cls === "bufa" ? "❄️ El torb!" : ""; if (!cls) tdbT(() => { if (!L.dataset.k) L.remove(); }, 900); }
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
function tdbBrutsTick() { for (const T of [...tdb.bruts]) if (tdb.time > T.until || !T.el.isConnected) { T.el.classList.add("gone"); tdbT(() => T.el.remove(), 400); tdb.bruts = tdb.bruts.filter(o => o !== T); } }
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
  if (d.perdut && e.goneT > 0 && (e.goneT -= dt) <= 0) { e.goneT = 0; e.dist = Math.min(tdbP(e).total - 60, e.dist + d.perdut.jump * (d.giant ? 0.4 : 1)); e.el?.classList.remove("gone404"); tdbRestart(e.el, "torna404"); }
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
      tdbGz("buf", sx, sy - e.size * 0.4, [0, 1, 2].map(i => `<circle class="bu" r="${60 + i * 70}" fill="none" stroke="${["#ffe0b8", "#ffb06a", "#ff8a4a"][i]}" stroke-width="${9 - i * 2}" stroke-dasharray="46 30" style="animation-delay:calc(${i * 0.09}s / var(--tv, 1))"/>`).join(""), 800);
      for (const o of L) { o.dist = Math.min(tdbP(o).total - 60, o.dist + d.bufa.push * (o.def.boss || o.def.giant ? 0.3 : 1)); tdbRestart(o.el, "warped"); } } }
}

// ---- món 3, el Gel prim: cada bassa aguanta un pes. Es va clavillant i, si se'n passa, es trenca: les que hi són nedaran a mitja velocitat i
// perdran vida mentre no es torne a fer. Tot passiu. El dibuix (la bassa sana i la trencada), a 18-glacera-fons.js
// pes: el que aguanta (i un poc més cada onada) · refa: el que tarda a refer-se · respir: el que tarda a poder-se trencar una altra vegada
const TD_PRIM = { pes: 7, onada: 0.09, refa: 10, respir: 4, nada: 0.5, dps: 0.03, boss: 0.005, cicatriu: 0.45 };
const tdbPes = e => e.def.pes !== undefined ? e.def.pes * (e.def.giant ? 2.5 : 1) : (e.def.boss ? 5 : e.def.giant ? 4 : 1) + (e.pesK || 0);
function tdbPrimInit() { // els trams de cada camí que passen per cada bassa
  const N = (x, y, [a, b, p, q]) => ((x - a) / p) ** 2 + ((y - b) / q) ** 2 <= 1.02;
  return tdb.basses = tdbGlacW().basses.map((B, i) => ({ i, B, clav: 0, off: 0, ok: 0, iv: new Map(tdb.paths.map(P => { let a = null, b = null; for (let d = 0; d <= P.total; d += 8) if (N(...P.at(d), B)) { a ??= d; b = d; } return [P, a == null ? null : [a, b]]; })) }));
}
function tdbPrimTick(dt) {
  const L = tdb.basses && tdb.basses[0].iv.has(tdb.paths[0]) ? tdb.basses : tdbPrimInit(), T = Object.values(tdb.towers).map(t => TD_DEFENDERS[t.id].prim).filter(Boolean);
  const max = (TD_PRIM.pes + TD_PRIM.onada * (tdb.wave || 0)) * (1 - Math.min(0.6, tdArtBonus("gelpes")));
  for (const S of L) S.pes = 0;
  for (const e of tdb.enemies) { const S = e.hp > 0 && !e.def.fake && !e.hooked && !e.suck ? L.find(S => { const v = S.iv.get(tdbP(e)); return v && e.dist >= v[0] && e.dist <= v[1]; }) : null;
    if (S && S !== e.bas && e.def.proa && S.off <= tdb.time) { e.bas = S; tdbPrimTrenca(S, T); e.shield = e.def.proa.hits; e.el?.querySelector(".tdb-shieldb")?.remove(); e.el?.insertAdjacentHTML("beforeend", tdbIceShell(e.size)); tdbTellE(e, "crec!", "#dff8ff"); }
    e.bas = S; if (S) S.pes += tdbPes(e);
    const nada = !!S && S.off > tdb.time && !e.def.sura; if (nada !== !!e.nada) { e.nada = nada; e.el?.classList.toggle("nada", nada); if (nada) { const [x, y] = tdbS(...tdbPos(e)); tdbBurst("neu", x, y, 36, "#7fd0ea"); } }
    if (nada) tdbDamage(e, e.maxHp * (e.def.boss || e.def.giant ? TD_PRIM.boss : TD_PRIM.dps) * dt, null, false, dt); }
  for (const S of L) {
    if (S.off && S.off <= tdb.time) { S.off = 0; S.ok = tdb.time + TD_PRIM.respir; S.clav = 0; }
    if (!S.off) { S.clav = Math.max(0, S.clav - TD_PRIM.cicatriu * dt); if (tdb.time > S.ok && S.pes + S.clav >= max) tdbPrimTrenca(S, T); }
    tdbPrimDraw(S, S.off ? "off" : `c${Math.min(4, Math.floor((S.pes + S.clav) / max * 5))}`);
  }
}
function tdbPrimTrenca(S, T) {
  S.off = tdb.time + TD_PRIM.refa * Math.min(1, ...T.map(p => p.refa || 1)); const [x, y] = tdbS(S.B[0], S.B[1]); tdbNumber(x, y - 60, "CRAC!", "#e8fbff", true); tdbBurst("gelcrac", x, y, 130, "#dff8ff"); tdbShakeMap?.(6, 350);
  const g = Math.max(0, ...T.map(p => p.gela || 0)); if (g) for (const e of tdb.enemies) if (e.bas === S && e.hp > 0 && !e.def.sura) tdbCongela(e, g);
}
function tdbPrimDraw(S, k) { // (el fons es torna a fer en canviar la mida: es busca el dibuix una altra vegada)
  if (!tdbSeen()) return; if (!S.el?.isConnected) { S.el = document.querySelector(`#tdb-bg .tdb-bas[data-b="${S.i}"]`); S.k = null; }
  if (S.el && S.k !== k) { S.k = k; S.el.setAttribute("class", `tdb-bas ${k}`); }
}
function tdbPrimHit(e, t) { const c = TD_DEFENDERS[t.id]?.prim?.cop; if (c && !e.bas.off) e.bas.clav += c; }
function tdbPrimEnemy(e, d, dt) {
  if (d.copies && (e.coT = (e.coT || 0) + dt) >= d.copies.every && tdb.enemies.filter(o => o.kind === "copia" && o.hp > 0).length < d.copies.max) { e.coT = 0; const k = tdbSpawn(e.type, Math.max(0, e.dist - 70), false, tdbP(e), "copia"); k.el?.classList.add("copia"); tdbTellE(e, "Ctrl+C", "#7fe8ff"); }
  if (d.engolix && (e.enT = (e.enT || 0) + dt) >= d.engolix.every) { const G = d.engolix, [x, y] = tdbPos(e), o = tdb.enemies.find(o => o !== e && o.hp > 0 && !o.def.boss && !o.def.giant && !o.convertT && !o.hooked && !o.suck && tdbDistTo(o, x, y) <= G.radius);
    if (o) { e.enT = 0; const [a, b] = tdbS(...tdbPos(o)), [sx, sy] = tdbS(x, y); tdbGz("glop", sx, sy - e.size * 0.3, `<circle class="gp" r="17" fill="#ffd27a" style="--gx:${(a - sx).toFixed(0)}px;--gy:${(b - sy).toFixed(0)}px"/>`, 450); o.hp = 0; o.el?.remove(); tdbRestart(e.el, "bufant");
      const k0 = e.growK || 1, k = Math.min(G.max, k0 + G.hp), add = e.maxHp / k0 * (k - k0); e.growK = k; e.maxHp += add; e.hp += add; e.pesK = Math.min(8, (e.pesK || 0) + G.pes); if (add) tdbGrowArt(e, 1 + (k - 1) * 0.6); tdbTellE(e, "nyam!", "#ffd27a"); } }
  if (d.obri && !(e.stunT > 0) && (e.obT = (e.obT || 0) + dt) >= d.obri.every) { const P = tdbP(e), a = e.dist, b = Math.min(P.total - 60, a + d.obri.jump); if (b > a) { e.obT = 0;
    const g = el("g", { class: "tdb-obrit" }, $("tdb-lines")); g.innerHTML = [a, b].map(s => { const [x, y] = tdbS(...P.at(s)); return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><path d="M-46 4 L-30 -14 L-12 -8 L2 -20 L20 -9 L46 -12 L34 6 L44 16 L16 13 L2 22 L-16 12 L-36 18 Z" fill="#04182a" stroke="#dff8ff" stroke-width="4" stroke-linejoin="round"/><path d="M-26 0 L-8 2 L4 -4 L26 0" stroke="#5fe0ff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`; }).join("");
    (tdb.obrits ||= []).push({ P, a, b, until: tdb.time + d.obri.dur, el: g, src: e }); e.dist = b; tdbRestart(e.el, "torna404"); tdbTellE(e, "crrrac", "#5fe0ff"); if (e.bas) e.bas.clav += d.obri.clavilla; } }
}
function tdbObritsTick() { // els clavills de l'Esquerda: la que hi passa ix per l'altre (una vegada cada una)
  for (const O of [...tdb.obrits]) { if (tdb.time > O.until || !O.el.isConnected) { O.el.classList.add("gone"); tdbT(() => O.el.remove(), 400); tdb.obrits = tdb.obrits.filter(o => o !== O); continue; }
    for (const e of tdb.enemies) if (e.hp > 0 && e !== O.src && !e.def.boss && !e.def.giant && tdbP(e) === O.P && Math.abs(e.dist - O.a) < 10 && e.botat !== O) { e.botat = O; e.dist = O.b; tdbRestart(e.el, "torna404"); } }
}

// ---- món 4, l'Allau: cada colp de les criatures amuntega neu dalt del canal més pròxim i, quan és ple, cau sola. Soterra les distraccions que hi
// troba (parades, i un tros de vida) i les criatures dels buits marcats. Tot passiu
// ple: la càrrega que cal (1 = tota la vida d'una distracció) i onada, el que puja per onada · avis: el que tremola abans · baixa: el que tarda a caure
const TD_ALLAU = { ple: 14, onada: 0.25, avis: 1.2, baixa: 1.15, hold: 3, k: 0.2, boss: 0.04, dur: 5, respir: 4 };
const tdbCanalX = (c, y) => { const k = (y + 340) / 1688; return [c[0] + (c[2] - c[0]) * k, c[1] + (c[3] - c[1]) * k]; };
const tdbDinsCanal = (c, x, y) => { const [l, r] = tdbCanalX(c, y); return x > l && x < r; };
const tdbAllauHas = k => Object.values(tdb.towers).filter(t => TD_DEFENDERS[t.id].allau?.[k]);
function tdbAllauCarga(e, n) {
  const x = tdbPos(e)[0], C = tdb.canals.reduce((a, b) => Math.abs((a.c[0] + a.c[1]) / 2 - x) <= Math.abs((b.c[0] + b.c[1]) / 2 - x) ? a : b);
  if (C.cau || tdb.time < C.ok) return; C.n += Math.min(n, Math.max(0, e.hp)) / e.maxHp * (e.def.boss || e.def.giant ? 6 : e.kind ? 0.35 : 1) * (tdb.allauK || 1);
}
function tdbAllauTick(dt) {
  const L = tdb.canals ||= tdbGlacW().canals.map((c, i) => ({ i, c, n: 0, ok: 0, cau: 0 }));
  if ((tdb.allauT = (tdb.allauT || 0) - dt) <= 0) { tdb.allauT = 0.5; const B = tdbAllauHas("carga")[0]; tdb.allauK = (B ? TD_DEFENDERS[B.id].allau.carga : 1) / (1 - Math.min(0.4, tdArtBonus("soterra") / 2)); tdb.allauPle = TD_ALLAU.ple + TD_ALLAU.onada * (tdb.wave || 0); }
  for (const C of L) {
    if (!C.cau && C.n >= tdb.allauPle) { C.cau = tdb.time + TD_ALLAU.avis; C.vist = false; }
    if (C.cau && tdb.time >= C.cau) tdbAllauCau(C);
    tdbAllauDraw(C, C.cau ? tdb.time < C.cau ? "l4 ara" : "l0" : `l${Math.min(4, Math.floor(C.n / tdb.allauPle * 5))}`);
  }
  for (const t of Object.values(tdb.towers)) if (t.munt && !(t.sleepT > 0)) tdbDesenterra(t);
  for (const t of tdbAllauHas("torna")) if (tdb.time > (t.tornaAt || 0)) { const o = Object.values(tdb.towers).find(o => o.munt && o !== t); if (o) { t.tornaAt = tdb.time + TD_DEFENDERS[t.id].allau.torna; o.sleepT = 0; tdbDesenterra(o); tdbSay(o, "git restore", TD_GLOW.prg); } }
}
function tdbAllauJa() { // (el comboi del Trineu maglev)
  if (!tdb.canals) return; const C = tdb.canals.filter(C => !C.cau && C.n >= tdb.allauPle / 2).sort((a, b) => b.n - a.n)[0]; if (C) C.n = tdb.allauPle;
}
function tdbAllauCau(C) { // el front baixa per la vista; el que troba queda soterrat
  const [, vy, , vh] = (tdb.world.extended && tdb.world.ext?.view) || tdb.world.view;
  if (!C.vist) { C.vist = true; C.toc = new Set(); C.y0 = vy; C.vh = vh; C.dob = Math.max(1, ...tdbAllauHas("doble").map(t => TD_DEFENDERS[t.id].allau.doble)); tdbAllauFx(C); tdbShakeMap?.(8, 900);
    for (const t of Object.values(tdb.towers)) if (t.arbre) { t.arbre = false; if (!t.munt) t.sleepT = 0; t.el?.querySelector(".tdb-arbre")?.remove(); } } // (s'emporta els arbres del Bosc borratxo)
  const y = C.y0 + C.vh * (tdb.time - C.cau) / TD_ALLAU.baixa;
  for (const e of tdb.enemies) if (e.hp > 0 && !e.def.fake && !C.toc.has(e)) { const [a, b] = tdbPos(e); if (b > y || !tdbDinsCanal(C.c, a, b)) continue; C.toc.add(e);
    if (e.def.roda) { e.roda0 = e.dist; tdbTellE(e, "pffff", "#dff4ff"); }
    tdbHold(e, TD_ALLAU.hold); const gran = e.def.boss || e.def.giant, dur = gran ? TD_ALLAU.hold / 3 : TD_ALLAU.hold, s = e.size; e.el?.querySelector(".tdb-munt")?.remove();
    e.el?.insertAdjacentHTML("beforeend", `<g class="tdb-munt">${tdbMunt(s * 0.62)}</g>`); const g = e.el?.querySelector(".tdb-munt"); tdbLater(dur, () => g?.remove());
    tdbDamage(e, e.maxHp * (gran ? TD_ALLAU.boss : TD_ALLAU.k) * C.dob, null, true); }
  for (const t of Object.values(tdb.towers)) if (!C.toc.has(t)) { const [a, b] = tdb.world.slots[t.slot]; if (b > y || !tdbDinsCanal(C.c, a, b)) continue; C.toc.add(t); if (!tdbFree(t)) continue;
    let d = TD_ALLAU.dur * (1 - Math.min(0.8, tdArtBonus("soterra"))); if (tdbAllauHas("troba").some(o => o !== t && Math.hypot(tdb.world.slots[o.slot][0] - a, tdb.world.slots[o.slot][1] - b) <= TD_DEFENDERS[o.id].allau.troba)) d = Math.min(d, 1.5);
    t.sleepT = Math.max(t.sleepT, d); t.munt = true; t.el?.classList.add("soterrada"); t.el?.querySelector(".tdb-munt")?.remove(); t.el?.insertAdjacentHTML("beforeend", `<g class="tdb-munt" transform="translate(0 46)">${tdbMunt(62)}</g>`); }
  if (y > C.y0 + C.vh) { C.cau = 0; C.n = 0; C.ok = tdb.time + TD_ALLAU.respir; }
}
const tdbMunt = w => { const q = v => (v * w).toFixed(1); return `<g class="mu"><path d="M${q(-1)} ${q(0.12)} Q${q(-0.95)} ${q(-0.5)} ${q(-0.45)} ${q(-0.62)} Q${q(-0.2)} ${q(-1.02)} ${q(0.2)} ${q(-0.8)} Q${q(0.7)} ${q(-0.78)} ${q(0.8)} ${q(-0.36)} Q${q(1.08)} ${q(-0.1)} ${q(1)} ${q(0.12)} Q0 ${q(0.3)} ${q(-1)} ${q(0.12)} Z" fill="#f2f9ff" stroke="#a4c4dc" stroke-width="2.4"/><path d="M${q(-0.7)} ${q(-0.12)} Q${q(-0.4)} ${q(-0.36)} ${q(-0.1)} ${q(-0.2)} M${q(0.2)} ${q(-0.42)} Q${q(0.45)} ${q(-0.56)} ${q(0.62)} ${q(-0.34)}" stroke="#b4d0e4" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M${q(0.3)} ${q(-0.06)} l${q(0.16)} ${q(-0.14)} l${q(0.2)} ${q(0.06)} l${q(-0.04)} ${q(0.16)} Z" fill="#8a94a4"/></g>`; };
function tdbDesenterra(t) { t.munt = false; t.el?.classList.remove("soterrada"); const g = t.el?.querySelector(".tdb-munt"); if (!g) return; g.remove(); const [x, y] = tdbS(...tdbTPos(t)); tdbBurst("neu", x, y + 6, 54, "#eaf6ff"); }
function tdbAllauFx(C) { // el núvol de neu que baixa (un sol grup que es mou amb transform)
  if (!tdbFxOn()) return; const [l, r] = tdbCanalX(C.c, C.y0 + C.vh / 2), x = (l + r) / 2, w = (r - l) / 2, gli = tdBase(tdbGlacW().mode) !== "forestal", T = gli ? ["#a87a48", "#5a3c20"] : ["#6a4630", "#3c2f2e"];
  const g = el("g", { class: "gzm allau", transform: tdb.portrait ? "translate(900 0) rotate(90)" : "" }, $("tdb-fx")), R = Math.random;
  g.innerHTML = `<g class="al" style="--a:${(C.y0 - 60).toFixed(0)}px;--b:${(C.y0 + C.vh + 420).toFixed(0)}px"><linearGradient id="tdb-alcua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4f1fb" stop-opacity="0"/><stop offset="1" stop-color="#e4f1fb" stop-opacity="0.75"/></linearGradient><path d="M${x - w} -420 L${x - w * 1.05} -40 Q${x - w * 0.5} 60 ${x} 34 Q${x + w * 0.5} 66 ${x + w * 1.05} -40 L${x + w} -420 Z" fill="url(#tdb-alcua)"/>${Array.from({ length: 24 }, (_, i) => { const k = i / 23, a = x - w + R() * 2 * w, b = 20 - R() * 330 * k; return `<circle cx="${a.toFixed(0)}" cy="${b.toFixed(0)}" r="${(34 + R() * 34).toFixed(0)}" fill="${i % 3 ? "#fff" : "#d4e8f6"}" opacity="${(0.95 - k * 0.5).toFixed(2)}"/>`; }).join("")}${Array.from({ length: 9 }, (_, i) => `<g transform="translate(${(x - w * 0.9 + R() * w * 1.8).toFixed(0)} ${(30 - R() * 170).toFixed(0)}) rotate(${(R() * 360).toFixed(0)})">${i % 3 ? `<rect x="-17" y="-13" width="${gli ? 34 : 60}" height="${gli ? 27 : 12}" rx="${gli ? 2 : 6}" fill="${T[0]}" stroke="${T[1]}" stroke-width="3"/>` : `<path d="M-20 12 L-14 -12 L8 -18 L22 2 L10 16 Z" fill="${gli ? "#a8d4ea" : "#7a6a68"}" stroke="${gli ? "#fff" : "#3c2f2e"}" stroke-width="3"/>`}</g>`).join("")}</g>`;
  tdbT(() => g.remove(), 1700);
}
function tdbAllauDraw(C, k) {
  if (!tdbSeen()) return; if (!C.el?.isConnected) { C.el = document.querySelector(`#tdb-bg .tdb-carga[data-c="${C.i}"]`); C.k = null; }
  if (C.el && C.k !== k) { C.k = k; C.el.setAttribute("class", `tdb-carga ${k}`); }
}
const tdbRoda = e => Math.max(0, Math.min(1, (e.dist - (e.roda0 || 0)) / e.def.roda.len));
function tdbAllauEnemy(e, d, dt) {
  if (d.reenvia && (e.reT = (e.reT || 0) + dt) >= d.reenvia.every && tdb.ultima) { e.reT = 0; const o = tdbSpawn(tdb.ultima, 0, false, tdbP(e), "fw"); o.hp *= d.reenvia.hp; o.hpBar?.setAttribute("width", (50 * d.reenvia.hp).toFixed(1)); tdbRestart(e.el, "bufant"); tdbTellE(e, "FW:", "#ffb03f"); }
  if (d.roda) { const k = Math.round((1 + d.roda.size * tdbRoda(e)) * 50) / 50; if (k !== e.rodaK) { e.rodaK = k; tdbGrowArt(e, k); } }
  if (d.llisca) { if (!e.lliscat && e.hp < e.maxHp * d.llisca.at) { e.lliscat = true; e.llT = 0.9; e.el?.classList.add("llisca"); tdbTellE(e, "xuuuf!", "#c8e08a"); } if (e.llT > 0) { e.llT -= dt; e.dist = Math.min(tdbP(e).total - 60, e.dist + d.llisca.len / 0.9 * dt); if (e.llT <= 0) e.el?.classList.remove("llisca"); } }
  if (d.tomba && !(e.stunT > 0) && (e.toT = (e.toT || 0) + dt) >= d.tomba.every) { const t = tdbNearT(e, d.tomba.radius).find(t => !t.munt && !t.arbre); if (t) { e.toT = 0; t.arbre = true; t.sleepT = Math.max(t.sleepT, d.tomba.dur); tdbTellE(e, "hic!", "#8fd48a");
    t.el?.insertAdjacentHTML("beforeend", `<g class="tdb-arbre"><g class="ab"><path d="M-62 26 H-34" stroke="#6a4630" stroke-width="14" stroke-linecap="round"/><path d="M66 22 L30 -2 V8 L2 -12 V2 L-38 -14 V56 L2 44 V56 L30 38 V48 Z" fill="#3a8052" stroke="#c4f4b4" stroke-width="3" stroke-linejoin="round"/><path d="M66 22 L46 9 Q42 22 46 35 Z M2 -12 L18 0 L4 8 Z" fill="#fff"/></g></g>`);
    const g = t.el?.querySelector(".tdb-arbre"); tdbLater(d.tomba.dur, () => { if (g?.isConnected) { g.remove(); t.arbre = false; } }); } }
}

// ---- món 5, l'Aurora: una cortina de llum passeja d'un costat a l'altre i canvia de color a cada volta. A les criatures que té davall, si són
// d'un tipus del seu color, les fa pegar més; a les altres, menys. Tot passiu
// w: mitja amplària · v: el que avança per segon · bo i mal: el que guanyen i el que perden
const TD_AURORA = { w: 330, v: 125, bo: 0.4, mal: 0.15, ordre: ["blau", "verd", "roig"], nom: { blau: "llum blava", verd: "llum verda", roig: "llum roja" }, tipus: { gel: "blau", aigua: "blau", natura: "verd", electric: "verd", llum: "verd", foc: "roig", fisic: "roig", arca: "roig", buit: "roig", neo: "roig", ombra: "roig" } };
const tdbAurEs = (id, c) => { const D = TD_DEFENDERS[id]; return !!D && (TD_AURORA.tipus[D.el] === c || (!!D.el2 && TD_AURORA.tipus[D.el2] === c)); };
function tdbAurTick(dt) {
  const [vx, , vw] = tdbGlacW().view, G = Object.values(tdb.towers).find(t => TD_DEFENDERS[t.id].aurora?.segueix), S = TD_DEFENDERS.guineuaurora.aurora.segueix, gx = G ? Math.max(vx + 330 + S, Math.min(vx + vw - 330 - S, tdb.world.slots[G.slot][0])) : 0, a = G ? gx - S : vx + 330, b = G ? gx + S : vx + vw - 330; // (la Guineu de l'aurora: la cortina va darrere d'ella)  (sempre damunt del mapa del principi, encara que haja crescut)
  const A = tdb.aur ||= { x: a, s: 1, i: 0, c: TD_AURORA.ordre[0], t: 0, a0: 1 };
  A.x += A.s * TD_AURORA.v * dt; if ((A.x > b && A.s > 0) || (A.x < a && A.s < 0)) { if (!G) A.x = Math.max(a, Math.min(b, A.x)); A.s = -A.s; A.i = (A.i + 1) % 3; A.c = TD_AURORA.ordre[A.i]; A.nou = tdb.time; }
  if ((A.t -= dt) <= 0) { A.t = 0.12; tdbAurTorres(A); }
  tdbAurDraw(A);
}
function tdbAurTorres(A) {
  const T = Object.values(tdb.towers), k = tdArtBonus("aurora"), bo = 1 + TD_AURORA.bo * (1 + k), mal = k > 0 ? 1 + TD_AURORA.bo * Math.min(0.9, k) : 1 - TD_AURORA.mal, S = t => tdb.world.slots[t.slot], lluny = (t, o) => Math.hypot(S(t)[0] - S(o)[0], S(t)[1] - S(o)[1]);
  const G = T.map(t => { const D = TD_DEFENDERS[t.id].aurora; return Math.abs(S(t)[0] - A.x) > TD_AURORA.w ? 0 : D?.sempre || tdbAurEs(t.id, A.c) ? 1 : -1; });
  T.forEach((t, i) => { const D = TD_DEFENDERS[t.id].aurora; if (D?.encomana && G[i] > 0) { let m = -1; T.forEach((o, j) => { if (o !== t && G[j] <= 0 && lluny(t, o) <= D.encomana && (m < 0 || lluny(t, o) < lluny(t, T[m]))) m = j; }); if (m >= 0) G[m] = 1; } }); // (el Superconductor)
  const guarda = T.filter(t => TD_DEFENDERS[t.id].aurora?.guarda);
  T.forEach((t, i) => {
    if (G[i] > 0) { const g = guarda.find(o => lluny(o, t) <= TD_DEFENDERS[o.id].aurora.guarda); t.aurFins = tdb.time + (g ? TD_DEFENDERS[g.id].aurora.dur : 0); t.aurC = A.c; }
    const g = G[i] > 0 || t.aurFins > tdb.time ? 1 : G[i], c = g > 0 ? t.aurC : A.c; if (g === (t.aurG || 0) && (!g || c === t.aurV) && (!g || t.el?.querySelector(".tdb-auro"))) { t.aurK = g > 0 ? bo : g < 0 ? mal : 0; return; }
    t.aurG = g; t.aurV = c; t.aurK = g > 0 ? bo : g < 0 ? mal : 0; t.el?.querySelector(".tdb-auro")?.remove(); if (!g) return;
    t.el?.insertAdjacentHTML("afterbegin", `<g class="tdb-auro ${g > 0 ? "bo" : "mal"}" style="--ac:${TD_AURORA_COL[c][0]}"><ellipse class="ao" cy="26" rx="62" ry="25"/>${g > 0 ? `<path d="M47 -34 l11 -14 l11 14 M47 -21 l11 -14 l11 14"/>` : mal < 1 ? `<path d="M48 -40 l10 12 l10 -12"/>` : `<path d="M47 -28 l11 -14 l11 14"/>`}</g>`);
  });
}
// el que canvia segons la distracció: al Píxel mort la llum no li fa res i la Contrasenya només vol un color
function tdbAurDany(e, t) { return (e.def.apagat && t.aurK ? 1 / t.aurK : 1) * (e.demana && !tdbAurEs(t.id, e.demana) ? e.def.demana.k : 1); }
function tdbAurDraw(A) { // una capa a banda (entre el fons i el combat) que només es mou amb transform: el fons no es torna a pintar
  if (!tdbSeen()) return; let L = $("tdb-aur"); const V = tdb.view, clau = V.join() + tdb.portrait;
  if (!L || L.dataset.k !== clau) { L?.remove(); const [, vy, , vh] = (tdb.world.extended && tdb.world.ext?.view) || tdbGlacW().view; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    L = document.createElement("div"); L.id = "tdb-aur"; L.dataset.k = clau; L.innerHTML = `<div class="m"><svg viewBox="${V.join(" ")}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g transform="${tdb.portrait ? "translate(900 0) rotate(90)" : ""}">${tdbCortinaFons({ f: v => v.toFixed(0), rnd, vy, vh }, TD_AURORA.w)}</g></svg></div>`; $("tdb-svg").before(L); $("tdb-aurt")?.remove(); const b = document.createElement("b"); b.id = "tdb-aurt"; $("tdb-svg").after(b); A.mida = 0; A.cv = null; }
  if (!((A.mida = (A.mida || 0) - 1) > 0)) { A.mida = 30; A.px = Math.min(L.clientWidth / V[2], L.clientHeight / V[3]) || 0; } // (la mida, dues vegades per segon)
  if (A.cv !== A.c) { A.cv = A.c; L.style.setProperty("--ac", TD_AURORA_COL[A.c][0]); L.style.setProperty("--ad", TD_AURORA_COL[A.c][1]); const b = $("tdb-aurt"); b.style.setProperty("--ac", TD_AURORA_COL[A.c][0]); b.textContent = `🌌 ${TD_AURORA.nom[A.c][0].toUpperCase()}${TD_AURORA.nom[A.c].slice(1)}: ${Object.entries(TD_AURORA.tipus).filter(([k, c]) => c === A.c && !TD_ELEMENTS[k].always && !["neo", "aigua"].includes(k)).map(([k]) => TD_ELEMENTS[k].icon).join(" ")}`; }
  const p = (A.x * A.px).toFixed(1); L.firstElementChild.style.transform = tdb.portrait ? `translate3d(0, ${p}px, 0)` : `translate3d(${p}px, 0, 0)`; L.firstElementChild.style.opacity = Math.min(1, (tdb.time - (A.nou || 0)) / 0.8).toFixed(2);
}
function tdbAurEnemy(e, d, dt) {
  if (d.bota && !(e.stunT > 0) && (e.boT = (e.boT || 0) + dt) >= d.bota.every && tdb.paths.length > 1) { e.boT = 0; const P = tdbP(e), Q = tdb.paths[(tdb.paths.indexOf(P) + 1) % tdb.paths.length], [x0, y0] = tdbS(...tdbPos(e)); e.P = Q; e.dist = Math.min(Q.total - 80, Q.total * e.dist / P.total); const [x1, y1] = tdbS(...tdbPos(e)), h = e.size * 0.45;
    tdbGz("rastre", 0, 0, ["#ff5a8a", "#ffd23f", "#4dffb0"].map((c, i) => `<path pathLength="1" style="animation-delay:calc(${i * 0.05}s / var(--tv, 1))" d="M${x0.toFixed(0)} ${(y0 - h + i * 9 - 9).toFixed(0)} L${x1.toFixed(0)} ${(y1 - h + i * 9 - 9).toFixed(0)}" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"/>`).join(""), 700); tdbRestart(e.el, "torna404"); tdbTellE(e, "boing!", "#c58bff"); }
  if (d.demana && (e.demana === undefined || (e.deT = (e.deT || 0) + dt) >= d.demana.every)) { e.deT = 0; const O = TD_AURORA.ordre; e.demana = O[(O.indexOf(e.demana) + 1 + (Math.random() < 0.5 ? 0 : 1)) % 3]; e.el?.style.setProperty("--demana", TD_AURORA_COL[e.demana][0]); tdbTellE(e, TD_AURORA.nom[e.demana] + "?", TD_AURORA_COL[e.demana][0]); }
  if (d.contagi && (e.cnT = (e.cnT || 0) + dt) >= 0.5) { const [x, y] = tdbPos(e); for (const o of tdb.enemies) if (o !== e && o.hp > 0 && !o.def.boss) { const on = tdbDistTo(o, x, y) <= d.contagi.radius; if (on) { o.hp = Math.min(o.maxHp, o.hp + o.maxHp * d.contagi.hp * e.cnT * (o.def.giant ? 0.3 : 1)); o.hpBar?.setAttribute("width", (50 * o.hp / o.maxHp).toFixed(1)); } if (on !== !!o.malalt) { o.malalt = on; o.el?.classList.toggle("malalt", on); } } e.cnT = 0; }
}
function tdbRevifa(e) { // s'apaga, queda la cendra i torna a eixir de terra
  e.revifat = true; e.hp = e.maxHp * e.def.revifa.hp; e.hpBar?.setAttribute("width", (50 * e.def.revifa.hp).toFixed(1)); e.goneT = e.def.revifa.wait; e.stunT = Math.max(e.stunT, e.def.revifa.wait); e.dot = 0; e.dotT = 0;
  tdbRestart(e.el, "revifa"); tdbLater(e.def.revifa.wait, () => { if (!tdbLive() || e.hp <= 0) return; e.goneT = 0; tdbTellE(e, "grrr…", "#ff7a3f"); const [x, y] = tdbS(...tdbPos(e)); tdbBurst("neu", x, y, 70, "#ffd0a0"); });
}
