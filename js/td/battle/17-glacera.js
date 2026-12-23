// ===== ESTUDI: BATALLA · la Glacera (planeta 4): les mecàniques dels mons, els enemics i les criatures (l'ordre dels <script> importa) =====
// Norma de Marc (23/12): res actiu. Cap mecànica demana tocar ni prémer res durant l'onada.
// S'enganxa als punts de sempre: tdbGlacTick i tdbGlacEnemy (08-bucle.js), tdbIcePush, tdbStuck i tdbGlacKill (04-criatures.js),
// TDB_PARC (el tir de cada criatura, 10-parc.js) i tdbGlacBackground (03-fons.js)

// ---- món 1, la Pista: els trams gelats del camí
// fast: com corren damunt del gel · push: el que torna arrere amb cada colp (els caps i gegants, bossPush) · regen i cap: el màxim
// que se'l pot espentar per segon (la part del que avança) i de colp, perquè moltes criatures ràpides no el deixen clavat
const TD_ICE = { fast: 1.35, push: 13, bossPush: 4, regen: 0.55, cap: 42 };
const tdbGlacW = () => tdb.world.base || tdb.world;
const tdbGlacOn = () => !!tdbGlacW().glac || !!tdb.iceTmp?.length || Object.values(tdb.towers).some(t => TD_DEFENDERS[t.id].cool || TD_DEFENDERS[t.id].liquen);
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
  return tdbIceIv(P).some(([a, b]) => e.dist >= a && e.dist <= b) || !!tdb.iceTmp?.some(T => T.P === P && e.dist >= T.a && e.dist <= T.b);
}
function tdbGlacTick(dt) {
  if (tdb.iceTmp?.length) for (const T of [...tdb.iceTmp]) if (tdb.time > T.until || !T.el.isConnected) { T.el.classList.add("gone"); setTimeout(() => T.el.remove(), 400); tdb.iceTmp = tdb.iceTmp.filter(o => o !== T); }
  for (const e of tdb.enemies) {
    const on = e.hp > 0 && !e.def.fake && tdbOnIce(e);
    if (on !== !!e.onIce) { e.onIce = on; e.el?.classList.toggle("skate", on); }
    if (e.iceB !== undefined) e.iceB = Math.min(TD_ICE.cap, e.iceB + e.def.speed * TD_ICE.fast * TD_ICE.regen * dt);
  }
  if ((tdb.coolT = (tdb.coolT || 0) - dt) <= 0) { tdb.coolT = 0.5; tdbCoolAll(); }
  if (tdb.demo) for (const t of Object.values(tdb.towers)) if (TD_DEFENDERS[t.id].liquen && (t.growT = (t.growT ?? 3) - dt) <= 0) { t.growT = 3; if (t.grow >= TD_DEFENDERS[t.id].liquen.max) t.grow = -1; tdbLiquenWave(t); } // (al grimori no hi ha onades: creix amb el temps)
}
// un colp damunt del gel: patina arrere
function tdbIcePush(e) {
  const k = Math.min(e.iceB ??= TD_ICE.cap, e.def.boss || e.def.giant ? TD_ICE.bossPush : TD_ICE.push);
  if (k < 1) return;
  e.iceB -= k; e.dist = Math.max(0, e.dist - k);
}
// un tros de camí que es gela uns segons (la Gota de desgel)
function tdbIceTmp(P, d, len, dur) {
  const a = Math.max(0, d - len / 2), b = Math.min(P.total, d + len / 2), pts = []; for (let s = a; s <= b; s += 10) pts.push(tdbS(...P.at(s)).map(v => v.toFixed(0)).join(","));
  const g = el("g", { class: "tdb-icetmp" }, $("tdb-lines")), L = (w, at) => `<polyline points="${pts.join(" ")}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${at}/>`;
  g.innerHTML = L(66, 'stroke="#e8f9ff" opacity="0.75"') + L(56, 'stroke="#7fd0ea"') + L(5, 'stroke="#fff" stroke-dasharray="22 40" opacity="0.8" transform="translate(-6 -12)"');
  (tdb.iceTmp ||= []).push({ P, a, b, until: tdb.time + dur, el: g });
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
    deco = pools + spots(15, 48).sort((a, b) => a[1] - b[1]).map(([x, y], i) => `<g transform="translate(${f(x)} ${f(y + 34)}) rotate(${i % 3 === 1 ? f((rnd() - 0.5) * 34) : 0})">${tree(104 + rnd() * 44)}</g>`).join("");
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
