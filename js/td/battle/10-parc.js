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

// (14/12) fer una cosa d'ací a uns segons de joc (no de rellotge: amb ×2 o al bot, també quadra). 08-bucle.js ho mira.
function tdbLater(sec, fn) { (tdb.later ||= []).push({ at: tdb.time + sec, fn }); }
function tdbLaterTick() { const now = tdb.time, due = tdb.later.filter(L => L.at <= now); tdb.later = tdb.later.filter(L => L.at > now); for (const L of due) { try { L.fn(); } catch (e) { console.error(e); } } }

// ---- els tirs
const TDB_PARC = {
  // el tir bàsic del parc: una peça del cos (llavor, fulla, ploma, envàs…); amb `knock`, empenta; amb `splash`, en zona
  pcs(t, e) {
    const D = TD_DEFENDERS[t.id];
    tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, D.pcs) });
    const q = tdb.projs[tdb.projs.length - 1];
    if (D.knock) q.onHit = (p, o) => { o.dist = Math.max(0, o.dist - (o.def.boss ? D.knock / 3 : D.knock)); };
    if (D.tomato) q.onHit = (p, o) => { const [x, y] = tdbPos(o); tdbTomato(t, tdbP(o), o.dist, D.tomato); // (14/12) l'Horta: la tomata es queda al terra i alenteix
      for (const k of tdb.enemies) if (k !== o && k.hp > 0 && tdbDistTo(k, x, y) <= D.tomato.radius) tdbDamage(k, p.dmg * D.tomato.k, t); };
    else if (D.splash) q.onHit = (p, o) => { const [x, y] = tdbPos(o);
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
    tdbBurst("sismo", ...tdbS(x, y), S.radius, "#ff8a6a"); tdbCracks(...tdbS(x, y), S.radius * 0.8, 3 + Math.round(Math.min(3, k)), 1.4);
    for (const o of all) if (tdbDistTo(o, x, y) <= S.radius) tdbDamage(o, t.stats.dmg * k, t);
    t.svg?.style.setProperty("--amp", Math.min(1, (k - 1) / (S.max - 1)).toFixed(2));
    if (k >= 2) { const [sx, sy] = tdbS(x, y); tdbNumber(sx, sy - 60, `×${k.toFixed(1)}`, "#ff8a6a", k >= 3); }
  },
  // (14/12) Ciutat intel·ligent: paquets de dades des de l'antena de la torre
  ciutat(t, e) { tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c") }); tdbRestart(t.svg, "fire"); },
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
  // (14/12) Compactadora: com la biga de la Grua, però bales de ferralla que cauen del cel al llarg d'un tram del camí
  blocs: (t, s, target, ab) => {
    const e = tdbInRange(t).filter(o => !o.def.pile).sort((a, b) => b.dist - a.dist)[0] || target, E = tdbEscalaSpot(tdbPos(e), s.len);
    if (!E) return;
    const n = s.n, bonus = 1 + Math.min(TD_DEFENDERS[t.id].compacta.max, t.scrap || 0) * 0.1;
    for (let i = 0; i < n; i++) {
      const d = E.a + (E.b - E.a) * (i + 0.5) / n, [x, y] = tdbS(...E.P.at(d)), delay = i * 0.12;
      const g = el("g", { class: "tdb-bloc", transform: `translate(${x.toFixed(0)} ${y.toFixed(0)})` }, $("tdb-fx"));
      g.style.setProperty("--dl", `${delay}s`);
      g.innerHTML = `<ellipse class="bl-sh" rx="24" ry="8" fill="#000" opacity="0.4"/><g class="bl-box"><rect x="-18" y="-36" width="36" height="34" rx="3" fill="#c8925a" stroke="#e8c070" stroke-width="2"/>
        <path d="M-18 -26 L0 -30 L18 -22 M-18 -12 L-2 -16 L18 -8 M-6 -36 L-10 -2 M8 -36 L12 -2" stroke="#6a6e76" stroke-width="1.6" fill="none"/><circle cx="-8" cy="-20" r="3" fill="#b8b03a"/></g>`;
      tdbLater(delay + 0.45, () => { if (!tdb || tdb.over) return; tdbBurst("rafega", x, y - 10, 40, "#e8c070"); tdbShakeMap?.(3, 120);
        for (const o of tdb.enemies) if (o.hp > 0 && !o.def.pile && tdbP(o) === E.P && Math.abs(o.dist - d) <= (E.b - E.a) / n * 0.7 + 10) { tdbDamage(o, t.stats.dmg * s.mult * bonus * ab, t, true); o.stunT = Math.max(o.stunT, o.def.boss ? 0.2 : s.stun); }
        setTimeout(() => g.remove(), 900); });
    }
    tdbNumber(...tdbS(...E.P.at(E.d)).map((v, i) => v - (i ? 70 : 0)), "🔩 ferralla del cel!", "#e8c070", true);
    tdbRestart(t.svg, "press");
  },
  // (14/12) Ciutat intel·ligent: la xarxa de dades enllaça totes les de l'abast; com més n'hi ha, més mal
  xarxa: (t, s, target, ab) => {
    const all = tdbInRange(t).filter(o => !o.def.pile), k = Math.min(s.max, s.mult * (1 + s.per * Math.max(0, all.length - 1)));
    if (!all.length) return;
    const [tx, ty] = tdbS(...tdbTPos(t)), g = el("g", { class: "tdb-xarxa" }, $("tdb-fx")), P = all.map(o => { const [x, y] = tdbS(...tdbPos(o)); return [x, y - o.size * 0.45]; });
    g.innerHTML = P.map(([x, y], i) => `<path d="M${tx.toFixed(0)} ${(ty - 100).toFixed(0)} L${x.toFixed(0)} ${y.toFixed(0)}" class="xx-l"/>${i ? `<path d="M${P[i - 1][0].toFixed(0)} ${P[i - 1][1].toFixed(0)} L${x.toFixed(0)} ${y.toFixed(0)}" class="xx-m"/>` : ""}<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="9" class="xx-n"/>`).join("");
    setTimeout(() => g.remove(), 900);
    for (const o of all) tdbDamage(o, t.stats.dmg * k * ab, t, true);
    tdbNumber(tx, ty - 130, `xarxa ×${k.toFixed(1)} · ${all.length} nodes`, "#7fd1ff", true); tdbRestart(t.svg, "erupt");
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
    tdbBurst("sismo", tx, ty, t.stats.range, "#ff3b4e"); tdbShakeMap?.(10, 700); tdbCracks(tx, ty, t.stats.range * 0.95, 9, 3.2, true);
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
  // (14/12) Falcó: s'inclina cap a la més avançada i ix disparat ell: baixa en picat fins al tram, el travessa
  // (pega a totes les que hi ha, ×3) i torna a la cornisa
  picat: (t, s, target, ab) => {
    const e = tdbInRange(t).sort((a, b) => b.dist - a.dist)[0] || target, E = tdbEscalaSpot(tdbPos(e), s.len);
    if (!E || !t.svg) return;
    const [tx, ty] = tdbS(...tdbTPos(t)), [x0, y0] = tdbS(...E.P.at(E.b)), [x1, y1] = tdbS(...E.P.at(E.a)), dur = 1.1;
    const ang = (x, y, X, Y) => Math.atan2(Y - y, X - x) * 180 / Math.PI;
    t.svg.style.setProperty("--face", `${(ang(tx, ty - 60, x0, y0) + 90).toFixed(0)}deg`); t.svg.style.setProperty("--tilt", "0deg"); // (15/12) es gira cap al tram
    tdbRestart(t.svg, "aim");
    tdbLater(0.26, () => {
      if (!tdb || tdb.over) return;
      const g = el("g", { class: "tdb-falco" }, $("tdb-fx"));
      const v = { "--x0": tx, "--y0": ty - 60, "--x1": x0, "--y1": y0 - 20, "--x2": x1, "--y2": y1 - 20 };
      for (const [k, n] of Object.entries(v)) g.style.setProperty(k, `${n.toFixed(0)}px`);
      g.style.setProperty("--r1", `${(ang(tx, ty - 60, x0, y0) - 180).toFixed(0)}deg`); g.style.setProperty("--r2", `${(ang(x0, y0, x1, y1) - 180).toFixed(0)}deg`); g.style.setProperty("--r3", `${(ang(x1, y1, tx, ty - 60) - 180).toFixed(0)}deg`);
      g.style.setProperty("--dur", `${dur}s`);
      g.innerHTML = `<polyline points="${E.pl}" class="pk-trail"/><g class="pk-bird"><g transform="scale(1.3)">
        <path d="M-20 0 C-12 -6 6 -8 22 -4 L34 -14 L28 0 L34 14 L22 4 C6 8 -12 6 -20 0 Z" fill="#08201e" stroke="${TD_GLOW.fau}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M-20 0 L-27 2 L-20 3" fill="#ffd23f"/><circle cx="-14" cy="-1" r="2.4" fill="#ffd23f"/><path d="M-4 -4 C4 -2 12 -2 20 -3 M-4 3 C4 2 12 2 20 3" stroke="#e8ffd8" stroke-width="1"/>
        <path d="M30 -8 L46 -10 M30 8 L46 10 M32 0 L50 0" stroke="${TD_GLOW.fau}" stroke-width="1.6" opacity="0.6"/></g></g>`;
      t.svg.classList.add("away");
      tdbLater(dur * 0.55, () => { if (!tdb || tdb.over) return; // a mitjan picat: travessa el tram
        for (const o of tdb.enemies) if (o.hp > 0 && tdbP(o) === E.P && o.dist >= E.a - 10 && o.dist <= E.b + 10) { tdbDamage(o, t.stats.dmg * s.mult * ab, t, true); const [ox, oy] = tdbS(...tdbPos(o)); tdbBurst("rafega", ox, oy - o.size * 0.4, 30, TD_GLOW.fau); }
        tdbNumber(...tdbS(...E.P.at(E.d)).map((v, i) => v - (i ? 50 : 0)), "picat", TD_GLOW.fau, true); });
      setTimeout(() => { g.remove(); t.svg?.classList.remove("away"); }, dur * 1000 + 50);
    });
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
  t.svg?.style.setProperty("--aqi", k.toFixed(2)); // (14/12) el fum de dalt, segons l'índex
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
  if (e.def.bits) tdbBitsDrop(e, x, y);
  for (const t of Object.values(tdb.towers)) {
    const C = TD_DEFENDERS[t.id].compacta;
    if (!C || Math.hypot(x - tdbTPos(t)[0], y - tdbTPos(t)[1]) > t.stats.range) continue;
    t.scrap = Math.min(C.max, (t.scrap || 0) + 1); tdbScrapShow(t);
    if (tdbFxOn?.()) { // (14/12) la mateixa distracció, arrugada com una bola de ferralla, vola fins a la tremuja de la premsa
      const g = el("g", { class: "tdb-scrapfly" }, $("tdb-fx")), [sx, sy] = tdbS(x, y), [tx, ty] = tdbS(...tdbTPos(t)), s = Math.min(60, e.size);
      g.style.setProperty("--dx", `${(tx + 30 - sx).toFixed(0)}px`); g.style.setProperty("--dy", `${(ty - 95 - sy).toFixed(0)}px`);
      g.setAttribute("transform", `translate(${sx.toFixed(0)} ${(sy - s * 0.4).toFixed(0)})`);
      g.innerHTML = `<g class="sf">${tdEnemySvg(e.def.art || e.type).replace("<svg ", `<svg x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" `)}</g>`;
      setTimeout(() => g.remove(), 900); setTimeout(() => { if (t.svg) tdbRestart(t.svg, "gulp"); }, 800); }
  }
}

// ---- (15/12) la ferralla de terra: les distraccions de metall (def.bits) deixen anar peces quan moren (si hi ha una
// premsa al camp). La Compactadora les arreplega amb el braç (i també els munts de ferralla del món 4) i, amb «need», la ulti
const TDB_BIT_ART = [
  `<path d="M-6 -3 L0 -7 L6 -3 V3 L0 7 L-6 3 Z" fill="#9aa0aa" stroke="#e8c070" stroke-width="1.4"/><circle r="2.4" fill="#2a2e36"/>`,
  `<rect x="-7" y="-5" width="14" height="10" rx="2" fill="#c8925a" stroke="#e8c070" stroke-width="1.4"/><path d="M-7 -1 H7" stroke="#6a6e76" stroke-width="1.2"/>`,
  `<path d="M-8 2 L6 -6 L8 -3 L-6 5 Z" fill="#b8b03a" stroke="#e8c070" stroke-width="1.2"/><circle cx="6" cy="-5" r="2" fill="#6a6e76"/>`,
  `<circle r="6" fill="none" stroke="#9aa0aa" stroke-width="2.6" stroke-dasharray="3 2"/><circle r="2" fill="#a8532a"/>`];
function tdbBitsDrop(e, x, y) {
  if (!Object.values(tdb.towers).some(t => TD_DEFENDERS[t.id].compacta?.need)) return; // (només la Compactadora les arreplega)
  tdb.bits ||= [];
  for (let i = 0; i < e.def.bits; i++) {
    const bx = x + (Math.random() - 0.5) * 50, by = y + (Math.random() - 0.5) * 30, [sx, sy] = tdbS(bx, by);
    const g = el("g", { class: "tdb-bit", transform: `translate(${sx.toFixed(0)} ${sy.toFixed(0)})` }, $("tdb-lines"));
    g.innerHTML = `<g class="bt" style="--r:${Math.floor(Math.random() * 360)}deg">${TDB_BIT_ART[Math.floor(Math.random() * TDB_BIT_ART.length)]}</g>`;
    tdb.bits.push({ x: bx, y: by, el: g, until: tdb.time + 30 });
  }
}
function tdbBitsShow(t) { const C = TD_DEFENDERS[t.id].compacta; t.svg?.querySelectorAll(".bitl, .led").forEach((n, i) => n.classList.toggle("on", i < (t.bits || 0))); t.svg?.classList.toggle("full", (t.bits || 0) >= C.need); }
function tdbBitsGrab(t, dt) {
  const C = TD_DEFENDERS[t.id].compacta;
  if (tdb.bits?.length) tdb.bits = tdb.bits.filter(b => { const ok = b.el.isConnected && tdb.time < b.until; if (!ok) b.el.remove(); return ok; });
  if ((t.bits || 0) >= C.need) { // la ulti, quan hi ha a qui tirar-la
    const e = tdbInRange(t).filter(o => !o.def.pile && !o.def.fake)[0];
    if (e) { t.bits -= C.need; tdbBitsShow(t); tdbSpecial(t, e); }
    return;
  }
  if ((t.grabT = (t.grabT || 0) - dt) > 0) return;
  const [tx, ty] = tdbTPos(t), R = t.stats.range;
  const bit = (tdb.bits || []).find(b => Math.hypot(b.x - tx, b.y - ty) <= R);
  const pile = !bit && tdb.enemies.find(p => p.def.pile && p.hp > 0 && tdbDistTo(p, tx, ty) <= R);
  if (!bit && !pile) return;
  t.grabT = C.grab;
  const [x, y] = bit ? [bit.x, bit.y] : tdbPos(pile);
  if (bit) { bit.el.remove(); tdb.bits.splice(tdb.bits.indexOf(bit), 1); }
  else tdbDamage(pile, pile.hp + 1, t, true); // (el munt, a la premsa: ja no es torna a muntar)
  t.bits = (t.bits || 0) + 1; tdbRestart(t.svg, "grab");
  if (tdbFxOn?.()) { // el braç de la premsa: la peça vola fins a la tremuja
    const [sx, sy] = tdbS(x, y), [qx, qy] = tdbS(tx, ty), g = el("g", { class: "tdb-scrapfly bitfly" }, $("tdb-fx"));
    g.style.setProperty("--dx", `${(qx + 30 - sx).toFixed(0)}px`); g.style.setProperty("--dy", `${(qy - 95 - sy).toFixed(0)}px`);
    g.setAttribute("transform", `translate(${sx.toFixed(0)} ${sy.toFixed(0)})`);
    g.innerHTML = `<path class="claw" d="M0 0 L-6 -10 M0 0 L6 -10 M0 0 V-14" stroke="#c9a0ff" stroke-width="2.4" stroke-linecap="round"/><g class="sf" transform="scale(1.6)">${TDB_BIT_ART[Math.floor(Math.random() * TDB_BIT_ART.length)]}</g>`;
    setTimeout(() => g.remove(), 900);
  }
  setTimeout(() => { if (t.svg) tdbBitsShow(t); }, 750);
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
    g.innerHTML = kind === "arrel" ? tdbRootsHtml(E, t.grow || 0) : tdbIvyHtml(E, t.ivyWas);
    tdb.parc.push({ t, kind, P: E.P, a: E.a, b: E.b, el: g });
  }
  t.ivyWas = tdbParcLen(t);
  t.parcOn = true;
}
// (14/12) les arrels: només arrels damunt del camí (sense la taca negra): unes quantes de serpentejants, amb branquetes
function tdbRootsHtml(E, lv) {
  const n = 3 + Math.min(3, lv), rnd = (k => () => (k = (k * 16807) % 2147483647) / 2147483647)(Math.round(E.a * 7 + 11));
  let s = "";
  for (let r = 0; r < n; r++) { const off = (r - (n - 1) / 2) * 13, ph = rnd() * 6, w = 2.4 + rnd() * 2 + lv * 0.6; let pts = [], br = "";
    for (let d = E.a; d <= E.b; d += 8) { const [x, y] = E.P.at(d), [x2, y2] = E.P.at(Math.min(E.P.total, d + 2)), L = Math.hypot(x2 - x, y2 - y) || 1, nx = -(y2 - y) / L, ny = (x2 - x) / L;
      const o = off + Math.sin(d / 22 + ph) * 6, [sx, sy] = tdbS(x + nx * o, y + ny * o); pts.push(`${sx.toFixed(0)},${sy.toFixed(0)}`);
      if (rnd() < 0.12) { const s2 = rnd() < 0.5 ? -1 : 1, [bx, by] = tdbS(x + nx * (o + s2 * 16), y + ny * (o + s2 * 16) + 6); br += `<path d="M${sx.toFixed(0)} ${sy.toFixed(0)} Q${((sx + bx) / 2 + 4).toFixed(0)} ${((sy + by) / 2).toFixed(0)} ${bx.toFixed(0)} ${by.toFixed(0)}" class="ar-br"/>`; } }
    s += `<polyline points="${pts.join(" ")}" class="ar-root" style="stroke-width:${w.toFixed(1)}"/>${br}`; }
  return s;
}
// (14/12) l'heura: una tija que serpenteja pel tram amb fulles d'heura (tres lòbuls) a banda i banda; les fulles noves
// (les del tros que ha crescut) ixen una darrere l'altra
function tdbIvyHtml(E, was = 0) {
  let stem = [], leaves = "", k = 0;
  const leaf = (x, y, a, s, i, nw) => `<path class="hv-lf${nw ? " new" : ""}" style="animation-delay:${nw ? (i * 0.05).toFixed(2) : 0}s" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(0)}) scale(${s.toFixed(2)})" d="M0 0 L2 -5 L6 -8 L6 -4 L11 -5 L9 0 L11 5 L6 4 L6 8 L2 5 Z"/>`;
  const len = E.b - E.a, old = Math.max(0, len - Math.max(0, len - was));
  for (let d = E.a; d <= E.b; d += 6) { const [x, y] = E.P.at(d), [x2, y2] = E.P.at(Math.min(E.P.total, d + 2)), L = Math.hypot(x2 - x, y2 - y) || 1, nx = -(y2 - y) / L, ny = (x2 - x) / L;
    const o = Math.sin(d / 18) * 14, [sx, sy] = tdbS(x + nx * o, y + ny * o); stem.push(`${sx.toFixed(0)},${sy.toFixed(0)}`);
    if ((d - E.a) % 18 < 6) { const side = k % 2 ? 1 : -1, [lx, ly] = tdbS(x + nx * (o + side * 10), y + ny * (o + side * 10)), ang = Math.atan2(ny * side, nx * side) * 180 / Math.PI + (tdb.portrait ? 90 : 0);
      leaves += leaf(lx, ly, ang + (k % 3 - 1) * 20, 1.4 + (k % 4) * 0.18, k, was > 0 && d - E.a > was * 0.5); k++; } }
  return `<polyline points="${stem.join(" ")}" class="hv-band"/><polyline points="${stem.join(" ")}" class="hv-stem"/>${leaves}`;
}
function tdbTomato(t, P, d, T) {
  tdb.parc ||= [];
  const mine = tdb.parc.filter(R => R.t === t && R.kind === "tomata"); mine.slice(0, Math.max(0, mine.length + 1 - T.max)).forEach(tdbParcOff);
  const [x, y] = tdbS(...P.at(d)), g = el("g", { class: "tdb-tomata", transform: `translate(${x.toFixed(0)} ${y.toFixed(0)})` }, $("tdb-lines"));
  g.innerHTML = `<ellipse rx="${T.radius}" ry="${(T.radius * 0.55).toFixed(0)}" class="tm-splat"/>${[[-10, -4, 6], [8, 3, 5], [-2, 6, 4], [12, -6, 3]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" class="tm-drop"/>`).join("")}<path d="M-3 -2 L0 -6 L3 -2" stroke="#3fdc8a" stroke-width="2" fill="none"/>`;
  tdb.parc.push({ t, kind: "tomata", P, a: d - T.radius, b: d + T.radius, el: g, until: tdb.time + T.dur, slow: T.slow });
}
// (14/12) el Sismògraf trenca el mapa: esquerdes que s'obrin des d'un punt (amb la llum de dins) i es tornen a tancar
function tdbCracks(sx, sy, R, n, life = 2.4, big = false) {
  if (!tdbFxOn?.()) return;
  const g = el("g", { class: `tdb-crack${big ? " big" : ""}`, transform: `translate(${sx.toFixed(0)} ${sy.toFixed(0)})` }, $("tdb-lines"));
  g.style.setProperty("--life", `${life}s`);
  let h = big ? `<ellipse rx="${(R * 0.32).toFixed(0)}" ry="${(R * 0.16).toFixed(0)}" class="ck-pit"/>` : "";
  for (let i = 0; i < n; i++) {
    let a = (i / n) * 6.283 + Math.random() * 0.5, x = 0, y = 0, d = "M0 0", L = 0;
    const steps = 4 + Math.floor(Math.random() * 3), seg = R / steps;
    for (let k = 0; k < steps; k++) { a += (Math.random() - 0.5) * 0.9; x += Math.cos(a) * seg; y += Math.sin(a) * seg * 0.6; d += ` L${x.toFixed(0)} ${y.toFixed(0)}`; L += seg;
      if (big && Math.random() < 0.35) { const b = a + (Math.random() < 0.5 ? 0.9 : -0.9); h += `<path d="M${x.toFixed(0)} ${y.toFixed(0)} l${(Math.cos(b) * seg * 0.6).toFixed(0)} ${(Math.sin(b) * seg * 0.36).toFixed(0)}" class="ck-l" style="--len:${(seg * 0.6).toFixed(0)}"/>`; } }
    h += `<path d="${d}" class="ck-glow" style="--len:${L.toFixed(0)}"/><path d="${d}" class="ck-l" style="--len:${L.toFixed(0)}"/>`;
  }
  g.innerHTML = h;
  setTimeout(() => g.remove(), life * 1000 + 100);
}
function tdbParcOff(R) { R.el?.classList.add("gone"); setTimeout(() => R.el?.remove(), 350); tdb.parc = tdb.parc.filter(o => o !== R); }
const tdbOnStructs = t => tdb.enemies.filter(e => e.hp > 0 && (tdb.parc || []).some(R => R.t === t && R.kind !== "fulla" && R.kind !== "tomata" && tdbP(e) === R.P && e.dist >= R.a && e.dist <= R.b));
function tdbParcTick(dt) {
  for (const R of [...tdb.parc]) {
    if (tdb.towers[R.t.slot] !== R.t || (R.until && tdb.time > R.until && (!tdb.waveRunning || R.kind === "tomata"))) { tdbParcOff(R); continue; }
    if (R.kind === "tomata") { for (const e of tdb.enemies) if (e.hp > 0 && tdbP(e) === R.P && e.dist >= R.a && e.dist <= R.b) tdbSlow(e, R.slow, 0.2); continue; }
    const D = TD_DEFENDERS[R.t.id], S = D.roots || D.ivy, lv = 1 + (D.roots ? (R.t.grow || 0) * S.grow : 0);
    for (const e of tdb.enemies) if (e.hp > 0 && tdbP(e) === R.P && e.dist >= R.a && e.dist <= R.b) {
      if (R.kind === "fulla") tdbDamage(e, R.t.stats.dmg * R.dps * dt, R.t, false, dt);
      else { tdbSlow(e, S.slow, 0.2); tdbDamage(e, R.t.stats.dmg * S.dps * lv * dt, R.t, false, dt); }
    }
  }
}
// (14/12) els semàfors intel·ligents de la Ciutat: als creuaments del seu abast (tdbFireSpots); cada «every» s miren el
// trànsit del voltant i, si n'hi ha prou, roig (les de dins, parades; els caps, més lents)
function tdbSmartLights(t, dt) {
  const C = TD_DEFENDERS[t.id].ciutat;
  if (t.smart && !t.smart.every(L => L.g.isConnected)) { t.smart.forEach(L => L.g.remove()); t.smart = null; } // (s'ha tornat a dibuixar el mapa)
  if (!t.smart) { t.smart = tdbFireSpots(t.slot, t.stats.range).slice(0, C.lights).map(f => { const [sx, sy] = tdbS(f.x, f.y), g = el("g", { class: "tdb-smart", transform: `translate(${sx.toFixed(0)} ${sy.toFixed(0)})` }, $("tdb-lines"));
      g.innerHTML = `<circle r="${C.radius}" class="sm-r"/><g transform="translate(46 -40)"><path d="M0 0 V34" stroke="#5a6270" stroke-width="4"/><rect x="-10" y="-40" width="20" height="40" rx="5" fill="#0c0f16" stroke="#ffe14a" stroke-width="2"/><circle class="sm-red" cy="-30" r="5"/><circle class="sm-grn" cy="-12" r="5"/><circle cx="0" cy="-46" r="3" fill="#7fd1ff"/></g>`;
      return { x: f.x, y: f.y, g, cd: 0, red: 0 }; }); }
  for (const L of t.smart) {
    if (L.red > 0 && (L.red -= dt) <= 0) L.g.classList.remove("red");
    if (L.red > 0) for (const e of tdb.enemies) if (e.hp > 0 && tdbDistTo(e, L.x, L.y) <= C.radius * 0.8) { if (e.def.boss) tdbSlow(e, C.bossSlow, 0.2); else e.stunT = Math.max(e.stunT, 0.1); }
    if ((L.cd -= dt) > 0) continue; L.cd = C.every;
    if (tdb.enemies.filter(e => e.hp > 0 && tdbDistTo(e, L.x, L.y) <= C.radius).length >= C.need) { L.red = C.red; L.g.classList.add("red"); const [sx, sy] = tdbS(L.x, L.y); tdbNumber(sx, sy - 60, "embús: ROIG", "#ff3b4e"); }
  }
}
// cada criatura del parc, a cada fotograma
function tdbParcTower(t, dt) {
  const D = TD_DEFENDERS[t.id];
  if (D.mtT) { tdbMhMetroTick(t, dt); return; } // (15/12) les Matrícules de l'Abisme imbuïdes a la Metròpoli
  if (D.ciutat) { if (tdb.towers[t.slot] === t) tdbSmartLights(t, dt); }
  if (D.compacta && tdb.towers[t.slot] === t) tdbBitsGrab(t, dt);
  if ((D.roots || D.ivy) && !t.parcOn) tdbParcBuild(t);
  if (D.cervol) { // el cérvol, nerviós: com més n'hi ha a prop, més de pressa
    const k = Math.min(D.cervol.max, 1 + tdbInRange(t).length / D.cervol.n);
    t.cd -= dt * (k - 1); t.svg?.style.setProperty("--nerv", (k - 1).toFixed(2));
  }
  if (D.aqi && (t.aqiT = (t.aqiT || 0) - dt) <= 0) { t.aqiT = 0.3; tdbAqi(t); }
  if (D.horta && tdb.demo && (t.harvT = (t.harvT ?? 3) - dt) <= 0) { t.harvT = D.horta.demo; tdbHarvest(t); } // (a la demostració no hi ha onades)
  if ((D.roots || D.ivy) && tdb.demo && (t.growT = (t.growT ?? 6) - dt) <= 0) { t.growT = 6; t.grow = ((t.grow || 0) + 1) % (D.roots ? D.roots.max + 1 : 5); tdbParcBuild(t); } // (a la demostració creixen soles: es veu com)
}
for (const D of Object.values(TD_DEFENDERS)) if (D.roots || D.ivy || D.cervol || D.aqi || D.horta || D.ciutat || D.compacta) D.parcT = true; // (les que fan alguna cosa a cada fotograma)
function tdbParcRelines() { for (const t of Object.values(tdb.towers)) { if (t.parcOn) tdbParcBuild(t); if (t.smart) { t.smart.forEach(L => L.g.remove()); t.smart = null; } } }

// ---- la previsualització en col·locar (les arrels i l'heura)
Object.assign(TD_STRUCTS, {
  smartlights: { match: D => !!D.ciutat, html: (slot, st, D) => tdbFireSpots(slot, st.range).slice(0, D.ciutat.lights).map(f => { const [sx, sy] = tdbS(f.x, f.y);
    return `<circle cx="${sx.toFixed(0)}" cy="${sy.toFixed(0)}" r="${D.ciutat.radius}" class="parc-prev sm" fill="none" stroke-width="4"/>`; }).join("") },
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

// (14/12) els semàfors intel·ligents, quan la criatura ja no hi és (s'ha venut): fora
function tdbSmartGone() { for (const g of $("tdb-lines")?.querySelectorAll(".tdb-smart") || []) if (!Object.values(tdb.towers).some(t => t.smart?.some(L => L.g === g))) g.remove(); }
