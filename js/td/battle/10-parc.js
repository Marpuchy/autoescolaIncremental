// ===== ESTUDI: BATALLA · les criatures del parc de la Metròpoli (Forestal, mode "mtf") =====
// Els rols i les habilitats propis del parc. Es carrega després de 08-bucle.js i s'enganxa als punts de sempre:
// TDB_PARC (el tir, des de tdbFire0), TD_SPECIAL_FX (les habilitats), TD_STRUCTS (la previsualització en col·locar),
// tdbParcTower (cada criatura, cada fotograma), tdbParcTick (les coses que posen al camí), tdbParcWave (inici d'onada)
// i tdbParcKill (quan en mor una).

// la peça k del cos (.pc.kN) ix volant i torna a créixer en `period` tirs (tdbPc torna d'on ix el tir)
function tdbPc(t, n, k = (t.shots - 1) % n, period = n) {
  const sel = `.pc.k${k}`, g = t.svg?.querySelector(sel);
  if (g) { g.classList.remove("pcgrow"); void g.getBoundingClientRect(); g.style.animationDuration = `${(period / t.stats.rate).toFixed(2)}s`; g.classList.add("pcgrow"); }
  return tdbThrowFrom(t, "c", g ? sel : null);
}
const tdbInRange = (t, R = t.stats.range) => { const [tx, ty] = tdbTPos(t); return tdb.enemies.filter(e => e.hp > 0 && tdbVisible(e) && tdbDistTo(e, tx, ty) <= R); };
const tdbParcNum = (e, txt, c, big = true) => { const [sx, sy] = tdbS(...tdbPos(e)); tdbNumber(sx, sy - e.size - 26, txt, c, big); };

// ---- els tirs
const TDB_PARC = {
  // el tir bàsic del parc: una peça del cos (llavor, fulla, ploma, envàs…); amb `knock`, empenta; amb `splash`, en zona
  pcs(t, e) {
    const D = TD_DEFENDERS[t.id];
    tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, D.pcs) });
    const q = tdb.projs[tdb.projs.length - 1];
    if (D.knock) q.onHit = (p, o) => { o.dist = Math.max(0, o.dist - (o.def.boss ? D.knock / 3 : D.knock)); };
    if (D.splash) q.onHit = (p, o) => { const [x, y] = tdbPos(o);
      for (const k of tdb.enemies) if (k !== o && k.hp > 0 && tdbDistTo(k, x, y) <= D.splash.radius) tdbDamage(k, p.dmg * D.splash.k, t);
      tdbBurst(D.horta ? "horta" : "bees", ...tdbS(x, y - o.size * 0.45), D.splash.radius * 0.8, D.horta ? "#ff4a3a" : "#ffd23f"); };
  },
  // l'Estació de qualitat de l'aire: l'índex puja amb les que té a l'abast; en roig, alerta
  aqi(t, e) {
    const A = TD_DEFENDERS[t.id].aqi, k = tdbAqi(t);
    tdbProjectile(t, e, t.stats.dmg * (1 + k * A.k), { from: tdbThrowFrom(t, "c", `.pc.k${Math.min(5, Math.floor(k * 6))}`) });
    if (k >= A.alarm && tdb.time >= (t.alarmAt || 0)) tdbAqiAlarm(t, A);
  },
  // el Sismògraf: sacsejada en zona; més mal com més vida hi ha en total dins de l'abast
  sismo(t, e) {
    const S = TD_DEFENDERS[t.id].sismo, all = tdbInRange(t), sum = all.reduce((a, o) => a + o.hp, 0);
    const k = Math.min(S.max, 1 + sum / (t.stats.dmg * S.ref)), [x, y] = tdbPos(e);
    tdbPc(t, 1);
    tdbBurst("sismo", ...tdbS(x, y), S.radius, "#ff8a6a");
    for (const o of all) if (tdbDistTo(o, x, y) <= S.radius) tdbDamage(o, t.stats.dmg * k, t);
    t.svg?.style.setProperty("--amp", Math.min(1, (k - 1) / (S.max - 1)).toFixed(2));
    if (k >= 2) { const [sx, sy] = tdbS(x, y); tdbNumber(sx, sy - 60, `×${k.toFixed(1)}`, "#ff8a6a", k >= 3); }
  },
  // el Cérvol: les banyes, una i una
  cervol(t, e) { tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, 2, (t.shots - 1) % 2, 2) }); },
  // la Compactadora: el cub de ferralla, a la més forta; s'endú tota la ferralla que ha arreplegat
  compacta(t) {
    const C = TD_DEFENDERS[t.id].compacta, e = tdbInRange(t).filter(o => !o.def.pile).sort((a, b) => b.hp - a.hp)[0];
    if (!e) return;
    const n = t.scrap || 0;
    tdbProjectile(t, e, t.stats.dmg * (1 + n * C.k), { from: tdbPc(t, 1) });
    const q = tdb.projs[tdb.projs.length - 1]; q.scale = 1 + Math.min(1, n / C.max) * 0.8;
    if (n) tdbParcNum(e, `ferralla ×${n}`, "#e8c070", n >= 10);
    t.scrap = 0; tdbScrapShow(t); tdbRestart(t.svg, "press");
  },
};

// ---- les habilitats
Object.assign(TD_SPECIAL_FX, {
  // Arrel trencaasfalt: les arrels esclaten davall de les que hi ha damunt
  trenca: (t, s, target, ab) => {
    for (const e of tdbOnStructs(t)) { tdbDamage(e, t.stats.dmg * s.mult * ab, t, true); e.stunT = Math.max(e.stunT, e.def.boss ? s.stun / 3 : s.stun); }
    for (const R of (tdb.parc || []).filter(R => R.t === t)) { R.el.classList.remove("burst"); void R.el.getBoundingClientRect(); R.el.classList.add("burst"); }
    tdbRestart(t.svg, "erupt");
  },
  // Heura: s'enfila i atrapa les que hi ha damunt
  enfila: (t, s, target, ab) => {
    const on = tdbOnStructs(t);
    for (const e of on) { tdbDamage(e, t.stats.dmg * s.mult * ab, t, true); e.stunT = Math.max(e.stunT, e.def.boss ? s.stun / 3 : s.stun); }
    for (const R of (tdb.parc || []).filter(R => R.t === t)) { R.el.classList.remove("grab"); void R.el.getBoundingClientRect(); R.el.classList.add("grab"); }
    if (on[0]) tdbParcNum(on[0], "s'enfila!", TD_GLOW.mnt);
    tdbRestart(t.svg, "erupt");
  },
  // Ailant: el núvol de fulles daurades es repartix per tot el mapa i hi brollen
  fulles: (t, s, target, ab) => {
    tdb.parc ||= [];
    const mine = tdb.parc.filter(R => R.t === t && R.kind === "fulla");
    mine.slice(0, Math.max(0, mine.length + s.n - s.max)).forEach(tdbParcOff);
    const [tx, ty] = tdbS(...tdbTPos(t));
    for (let i = 0; i < s.n; i++) {
      const P = tdb.paths[Math.floor(Math.random() * tdb.paths.length)], d = 60 + Math.random() * Math.max(1, P.total - 160), [x, y] = tdbS(...P.at(d));
      const g = el("g", { class: "tdb-fulla", transform: `translate(${x.toFixed(0)} ${y.toFixed(0)})` }, $("tdb-lines"));
      g.style.setProperty("--fx", `${(tx - x).toFixed(0)}px`); g.style.setProperty("--fy", `${(ty - 80 - y).toFixed(0)}px`); g.style.animationDelay = `${(i * 0.08).toFixed(2)}s`;
      g.innerHTML = `<circle r="${s.radius}" class="fl-glow"/>${Array.from({ length: 5 }, (_, k) => { const a = k * 72 + i * 20;
        return `<path d="M0 0 C4 -4 8 -2.5 10 0 C8 2.5 4 4 0 0 Z" transform="rotate(${a}) translate(${(s.radius * 0.35).toFixed(0)} 0) scale(1.4)" class="fl-leaf"/>`; }).join("")}<path d="M0 6 V-8 M0 -2 L-5 -8 M0 -4 L5 -9" class="fl-sprout"/>`;
      tdb.parc.push({ t, kind: "fulla", P, a: d - s.radius, b: d + s.radius, el: g, dps: s.dps * ab, until: tdb.time + s.dur, wave: tdb.wave });
    }
    tdbRestart(t.svg, "erupt");
  },
  // Anemòmetre: ràfega cap enrere
  rafega: (t, s, target, ab) => {
    const [tx, ty] = tdbS(...tdbTPos(t));
    tdbBurst("rafega", tx, ty - 40, t.stats.range * 0.9, TD_GLOW.pin);
    for (const e of tdbInRange(t)) { tdbDamage(e, t.stats.dmg * s.mult * ab, t, true); e.dist = Math.max(0, e.dist - (e.def.boss ? s.boss : s.back)); }
    tdbRestart(t.svg, "gust");
  },
  // Sismògraf: terratrèmol a tot l'abast
  terratremol: (t, s, target, ab) => {
    const [tx, ty] = tdbS(...tdbTPos(t));
    tdbBurst("sismo", tx, ty, t.stats.range, "#ff3b4e"); tdbShakeMap?.(8, 420);
    for (const e of tdbInRange(t)) { tdbDamage(e, t.stats.dmg * s.mult * ab, t, true); e.stunT = Math.max(e.stunT, e.def.boss ? s.stun / 3 : s.stun); }
    tdbNumber(tx, ty - 110, "terratrèmol", "#ff8a6a", true); tdbRestart(t.svg, "quake");
  },
  // Cérvol: bot d'esglai, les dues banyes alhora contra les dues més fortes
  esglai: (t, s, target, ab) => {
    const two = tdbInRange(t).sort((a, b) => b.hp - a.hp).slice(0, 2);
    two.forEach((e, k) => tdbProjectile(t, e, t.stats.dmg * s.mult * ab, { from: tdbPc(t, 2, k, 2), big: true }));
    if (two[0]) tdbParcNum(two[0], "esglai!", TD_GLOW.fau);
    tdbRestart(t.svg, "jump");
    t.skip = true; // (ja ha tirat les dues: el tir d'ara no en tira una tercera)
  },
  // Falcó: picat al llarg d'un tram del camí (centrat en la més avançada de l'abast)
  picat: (t, s, target, ab) => {
    const e = tdbInRange(t).sort((a, b) => b.dist - a.dist)[0] || target, E = tdbEscalaSpot(tdbPos(e), s.len);
    if (!E) return;
    const g = el("g", { class: "tdb-picat" }, $("tdb-fx")), [x0, y0] = tdbS(...E.P.at(E.a)), [x1, y1] = tdbS(...E.P.at(E.b));
    g.innerHTML = `<polyline points="${E.pl}" class="pk-trail"/><polyline points="${E.pl}" class="pk-core"/><g class="pk-bird" style="--x0:${x0.toFixed(0)}px;--y0:${y0.toFixed(0)}px;--x1:${x1.toFixed(0)}px;--y1:${y1.toFixed(0)}px">
      <path d="M0 -14 L7 4 L0 0 L-7 4 Z" fill="#08201e" stroke="${TD_GLOW.fau}" stroke-width="2.4" stroke-linejoin="round" transform="rotate(${(Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 90).toFixed(0)})"/></g>`;
    setTimeout(() => g.remove(), 900);
    for (const o of tdb.enemies) if (o.hp > 0 && tdbP(o) === E.P && o.dist >= E.a - 10 && o.dist <= E.b + 10) tdbDamage(o, t.stats.dmg * s.mult * ab, t, true);
    tdbNumber(...tdbS(...E.P.at(E.d)).map((v, i) => v - (i ? 50 : 0)), "picat", TD_GLOW.fau, true);
    tdbRestart(t.svg, "dive");
  },
  // Rat penat: ecolocalització, les de l'abast queden localitzades (més mal de tothom)
  ecoloc: (t, s, target, ab) => {
    const [tx, ty] = tdbS(...tdbTPos(t));
    tdbBurst("eco", tx, ty - 60, t.stats.range, TD_GLOW.fau);
    for (const e of tdbInRange(t)) { e.vuln = Math.max(e.vuln, s.vuln); e.vulnT = Math.max(e.vulnT, s.dur * Math.min(1.5, ab)); tdbDamage(e, t.stats.dmg * s.mult * ab * 0.5, t, true); }
    tdbNumber(tx, ty - 120, "ecolocalització", TD_GLOW.fau, true); tdbRestart(t.svg, "sonar");
  },
  // Hotel d'insectes: eixamenada, totes les de l'abast picades
  picada: (t, s, target, ab) => {
    const [tx, ty] = tdbS(...tdbTPos(t));
    tdbBurst("bees", tx, ty - 40, t.stats.range * 0.8, "#ffd23f");
    for (const e of tdbInRange(t)) { e.dot = Math.max(e.dotT > 0 ? e.dot : 0, t.stats.dmg * s.dps * ab); e.dotT = Math.max(e.dotT, s.dur); e.poison = true; e.dotEl = "natura"; }
    tdbRestart(t.svg, "swarm");
  },
});
// el cérvol, en el bot, ja ha tirat dins de l'habilitat: el tir normal d'eixe torn no ix
TDB_PARC.cervol = (base => (t, e) => { if (t.skip) { t.skip = false; return; } base(t, e); })(TDB_PARC.cervol);

// ---- l'índex de l'aire
function tdbAqi(t) { const k = Math.min(1, tdbInRange(t).length / TD_DEFENDERS[t.id].aqi.full); tdbAqiShow(t, k); return k; }
const TDB_AQI = ["#3fdc8a", "#9fe86a", "#ffe14a", "#ff8a3a", "#ff3b4e", "#a03aff"];
function tdbAqiShow(t, k) {
  const f = t.svg?.querySelector(".aqi-fill"), m = t.svg?.querySelector(".aqi-mark"), c = TDB_AQI[Math.min(5, Math.floor(k * 6))];
  if (f) { f.setAttribute("width", (k * 46).toFixed(1)); f.setAttribute("fill", c); }
  if (m) m.setAttribute("transform", `translate(${(k * 40).toFixed(1)} 0)`);
  const n = t.svg?.querySelector(".aqiv"); if (n) n.textContent = Math.round(k * 300);
}
function tdbAqiAlarm(t, A) {
  t.alarmAt = tdb.time + A.cd;
  const [tx, ty] = tdbS(...tdbTPos(t));
  tdbBurst("smog", tx, ty - 40, t.stats.range * 0.9, "#a03aff");
  for (const e of tdbInRange(t)) { tdbDamage(e, t.stats.dmg * A.mult * t.stats.ability, t, true); tdbSlow(e, A.slow, A.dur); }
  tdbNumber(tx, ty - 120, "ALERTA · aire dolent", "#ff3b4e", true); tdbRestart(t.svg, "alarm");
}

// ---- la compactadora: la ferralla de les que moren a l'abast
function tdbScrapShow(t) { const n = t.svg?.querySelector(".scrapn"); if (n) n.textContent = t.scrap || 0; t.svg?.style.setProperty("--scrap", Math.min(1, (t.scrap || 0) / 10).toFixed(2)); }
function tdbParcKill(e) {
  const [x, y] = tdbPos(e);
  for (const t of Object.values(tdb.towers)) {
    const C = TD_DEFENDERS[t.id].compacta;
    if (!C || Math.hypot(x - tdbTPos(t)[0], y - tdbTPos(t)[1]) > t.stats.range) continue;
    t.scrap = Math.min(C.max, (t.scrap || 0) + 1); tdbScrapShow(t);
    if (tdbFxOn?.()) { const g = el("g", { class: "tdb-scrapfly" }, $("tdb-fx")), [sx, sy] = tdbS(x, y), [tx, ty] = tdbS(...tdbTPos(t));
      g.style.setProperty("--dx", `${(tx - sx).toFixed(0)}px`); g.style.setProperty("--dy", `${(ty - 60 - sy).toFixed(0)}px`);
      g.setAttribute("transform", `translate(${sx.toFixed(0)} ${sy.toFixed(0)})`); g.innerHTML = `<rect x="-4" y="-4" width="8" height="8" rx="1.5" class="sf"/>`; setTimeout(() => g.remove(), 700); }
  }
}

// ---- l'horta: la collita (maná i una millora a les del voltant)
function tdbHarvest(t) {
  const H = TD_DEFENDERS[t.id].horta, ab = t.stats.ability, [tx, ty] = tdbTPos(t);
  const mana = Math.round(H.mana * Math.min(2, ab)); tdb.mana += mana;
  const [sx, sy] = tdbS(tx, ty); tdbNumber(sx, sy - 110, `collita · +${mana} maná`, "#7fff9a", true);
  tdbBurst("horta", sx, sy - 40, 70, "#7fff9a");
  t.harvK = (t.harvK || 0) + 1;
  for (const o of Object.values(tdb.towers)) {
    if (o === t || Math.hypot(...tdbTPos(o).map((v, i) => v - [tx, ty][i])) > t.stats.range) continue;
    o.buff = { kind: t.harvK % 2 ? "dany" : "ritme", left: H.dur }; tdbApplyBuff(o);
    const [x, y] = tdbS(...tdb.world.slots[o.slot]); tdbFx("ring", x, y - 40, "#7fff9a", 50);
  }
  tdbRestart(t.svg, "harvest");
}
function tdbParcWave() {
  for (const t of Object.values(tdb.towers)) {
    const D = TD_DEFENDERS[t.id];
    if (D.horta) tdbHarvest(t);
    if (D.roots || D.ivy) { t.grow = Math.min(D.roots ? D.roots.max : 99, (t.grow || 0) + 1); tdbParcBuild(t); }
  }
  // les fulles daurades de l'Ailant duren fins que s'acaba l'onada
  for (const R of [...(tdb.parc || [])]) if (R.kind === "fulla" && R.wave < tdb.wave) tdbParcOff(R);
}

// ---- les arrels i l'heura: trams del camí (els mateixos llocs que l'Escala mecànica: tdbEscalaSpots)
function tdbParcLen(t) { const D = TD_DEFENDERS[t.id]; return D.roots ? D.roots.len * (1 + (t.grow || 0) * 0.25) : Math.min(D.ivy.max, D.ivy.len + (t.grow || 0) * D.ivy.step); }
function tdbParcBuild(t) {
  tdb.parc ||= [];
  tdb.parc.filter(R => R.t === t && R.kind !== "fulla").forEach(tdbParcOff);
  const D = TD_DEFENDERS[t.id], kind = D.roots ? "arrel" : "heura";
  for (const E of tdbEscalaSpots(t.slot, t.stats.range, tdbParcLen(t))) {
    const g = el("g", { class: `tdb-${kind} lv${Math.min(3, t.grow || 0)}` }, $("tdb-lines"));
    g.innerHTML = kind === "arrel"
      ? `<polyline points="${E.pl}" class="ar-crack"/><polyline points="${E.pl}" class="ar-root"/><polyline points="${E.pl}" class="ar-root r2"/>`
      : `<polyline points="${E.pl}" class="hv-band"/><polyline points="${E.pl}" class="hv-stem"/><polyline points="${E.pl}" class="hv-leaf"/><polyline points="${E.pl}" class="hv-leaf l2"/>`;
    tdb.parc.push({ t, kind, P: E.P, a: E.a, b: E.b, el: g });
  }
  t.parcOn = true;
}
function tdbParcOff(R) { R.el?.classList.add("gone"); setTimeout(() => R.el?.remove(), 350); tdb.parc = tdb.parc.filter(o => o !== R); }
const tdbOnStructs = t => tdb.enemies.filter(e => e.hp > 0 && (tdb.parc || []).some(R => R.t === t && R.kind !== "fulla" && tdbP(e) === R.P && e.dist >= R.a && e.dist <= R.b));
function tdbParcTick(dt) {
  for (const R of [...tdb.parc]) {
    if (tdb.towers[R.t.slot] !== R.t || (R.until && tdb.time > R.until && !tdb.waveRunning)) { tdbParcOff(R); continue; }
    const D = TD_DEFENDERS[R.t.id], S = D.roots || D.ivy, lv = 1 + (D.roots ? (R.t.grow || 0) * S.grow : 0);
    for (const e of tdb.enemies) if (e.hp > 0 && tdbP(e) === R.P && e.dist >= R.a && e.dist <= R.b) {
      if (R.kind === "fulla") tdbDamage(e, R.t.stats.dmg * R.dps * dt, R.t, false, dt);
      else { tdbSlow(e, S.slow, 0.2); tdbDamage(e, R.t.stats.dmg * S.dps * lv * dt, R.t, false, dt); }
    }
  }
}
// cada criatura del parc, a cada fotograma
function tdbParcTower(t, dt) {
  const D = TD_DEFENDERS[t.id];
  if ((D.roots || D.ivy) && !t.parcOn) tdbParcBuild(t);
  if (D.cervol) { // el cérvol, nerviós: com més n'hi ha a prop, més de pressa
    const k = Math.min(D.cervol.max, 1 + tdbInRange(t).length / D.cervol.n);
    t.cd -= dt * (k - 1); t.svg?.style.setProperty("--nerv", (k - 1).toFixed(2));
  }
  if (D.aqi && (t.aqiT = (t.aqiT || 0) - dt) <= 0) { t.aqiT = 0.3; tdbAqi(t); }
  if (D.horta && tdb.demo && (t.harvT = (t.harvT ?? 3) - dt) <= 0) { t.harvT = D.horta.demo; tdbHarvest(t); } // (a la demostració no hi ha onades)
}
for (const D of Object.values(TD_DEFENDERS)) if (D.roots || D.ivy || D.cervol || D.aqi || D.horta) D.parcT = true; // (les que fan alguna cosa a cada fotograma)
function tdbParcRelines() { for (const t of Object.values(tdb.towers)) if (t.parcOn) tdbParcBuild(t); }

// ---- la previsualització en col·locar (les arrels i l'heura)
Object.assign(TD_STRUCTS, {
  parc: { match: D => D.roots || D.ivy, html: (slot, st, D) => tdbEscalaSpots(slot, st.range, D.roots ? D.roots.len : D.ivy.len).map(E =>
    `<polyline points="${E.pl}" class="parc-prev ${D.roots ? "ar" : "hv"}" fill="none" stroke-width="58" stroke-linejoin="round"/>`).join("") },
});

// ---- els esclats propis
const TDB_BURST_EXTRA = {
  sismo: (r, n) => `<path class="bz-sis" d="${Array.from({ length: 33 }, (_, i) => { const a = i / 32 * 6.283, q = r * (0.88 + (i % 2) * 0.12); return `${i ? "L" : "M"}${(Math.cos(a) * q).toFixed(0)} ${(Math.sin(a) * q * 0.55).toFixed(0)}`; }).join(" ")}Z" fill="none" stroke="#ff8a6a" stroke-width="3"/>
    <path class="bz-sis s2" d="M${-r * 0.8} 0 L${-r * 0.5} 0 L${-r * 0.4} -14 L${-r * 0.3} 12 L${-r * 0.2} -22 L${-r * 0.08} 20 L0 -8 L${r * 0.1} 16 L${r * 0.22} -12 L${r * 0.34} 6 L${r * 0.5} 0 L${r * 0.8} 0" fill="none" stroke="#fff" stroke-width="2.2"/>`,
  rafega: (r, n) => n(7, (i, a) => `<path class="bz-gust" style="--a:${(a * 57.3).toFixed(0)}deg" d="M${(r * 0.2).toFixed(0)} ${-8 + (i % 3) * 8} q${(r * 0.25).toFixed(0)} -12 ${(r * 0.5).toFixed(0)} 0 t${(r * 0.3).toFixed(0)} 0" fill="none" stroke="#ffd29a" stroke-width="2.6" stroke-linecap="round"/>`),
  eco: r => [0.35, 0.65, 1].map((k, i) => `<circle class="bz-eco" style="animation-delay:${i * 0.12}s" r="${(r * k).toFixed(0)}" fill="none" stroke="#3fe0d0" stroke-width="3" stroke-dasharray="14 10"/>`).join(""),
  bees: (r, n) => n(8, (i, a) => `<g class="bz-bee" style="--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r * 0.6).toFixed(0)}px"><ellipse rx="5" ry="3.4" fill="#ffd23f"/><path d="M-1.5 -3.4 V3.4 M1.5 -3.4 V3.4" stroke="#14100a" stroke-width="1.3"/></g>`),
  smog: (r, n) => n(9, (i, a) => `<circle class="bz-smog" style="--dx:${(Math.cos(a) * r * 0.7).toFixed(0)}px;--dy:${(Math.sin(a) * r * 0.4).toFixed(0)}px" r="${(14 + (i % 3) * 6)}" fill="${["#a03aff", "#ff3b4e", "#6a5a7a"][i % 3]}" opacity="0.5"/>`),
  horta: (r, n) => n(7, (i, a) => `<g class="bz-leafup" style="--dx:${(Math.cos(a) * r).toFixed(0)}px"><path d="M0 0 C4 -4 8 -2 10 0 C8 2 4 4 0 0 Z" fill="#7fff9a" transform="rotate(${(a * 57.3).toFixed(0)})"/></g>`),
};
