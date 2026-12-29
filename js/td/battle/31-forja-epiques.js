// ===== ESTUDI: COMBAT · la Forja (planeta 5): les èpiques i llegendàries de la segona columna (29/12; l'ordre dels <script> importa) =====
// Les dades, a data-forja.js; els dibuixos, a art/29-forja-epiques.js; el moviment, a td/28-forja-epiques.css
if (tdForjaOn()) {
  const ultim = () => tdb.projs[tdb.projs.length - 1], torres = () => Object.values(tdb.towers), gros = o => !!(o.def.boss || o.def.giant), crema = o => o.dotT > 0 && o.dotEl === "foc";
  const prop = (x, y, R) => tdb.enemies.filter(o => o.hp > 0 && !o.def.pile && tdbDistTo(o, x, y) <= R), salta = t => t.skip && !(t.skip = false); // (ja ha fet el colp especial en este tir)
  // el grup més atapeït que té a l'abast
  const grup = (t, R) => tdbReal(t).slice(0, 24).map(o => [prop(...tdbPos(o), R).length, o]).sort((a, b) => b[0] - a[0])[0]?.[1];

  // ---- trossos de camí que cremen (el Milà del foc). Cada un: el camí, de a fins a b, i fins quan
  function foc(t, P, d, F) {
    const a = Math.max(0, d - F.len / 2), b = Math.min(P.total, d + F.len / 2), q = (tdb.focs ||= []).find(o => o.t === t && o.P === P && Math.abs((o.a + o.b) / 2 - d) < F.len * 0.5);
    if (q) { q.fins = Math.max(q.fins, tdb.time + F.dur); q.dps = Math.max(q.dps, F.dps); return; } // (si ja crema ací, s'aviva)
    const g = el("g", { class: `tdb-foc${F.lava ? " lava" : ""}` }, $("tdb-lines")), pts = []; for (let s = a; s <= b; s += 14) pts.push(tdbS(...P.at(s)).map(v => v.toFixed(0)).join(","));
    const L = (w, c, o) => `<polyline points="${pts.join(" ")}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"${F.corre ? ' pathLength="1"' : ""}/>`, n = Math.max(2, Math.round((b - a) / 30));
    if (F.corre) g.classList.add("corre");
    g.innerHTML = F.saba ? L(40, "#3a0410", 0.6) + L(28, "#a00c22", 1) + L(12, "#ff4a62", 0.85) : F.lava ? L(62, "#3a1a2a", 0.6) + L(46, "#8a1c0c", 1) + L(34, "#ff5a1e", 1) + L(13, "#ffd25a", 0.9) : L(54, "#2a0c06", 0.55) + L(34, "#ff4a1e", 0.55) + L(14, "#ffb03a", 0.8) + Array.from({ length: n }, (_, i) => { const [x, y] = tdbS(...P.at(a + (b - a) * (i + 0.5) / n)); return `<g transform="translate(${(x + (i % 2 ? 9 : -9)).toFixed(0)} ${(y + (i % 2 ? 8 : -2)).toFixed(0)})"><path class="fl" style="animation-delay:calc(${(-i * 0.23).toFixed(2)}s / var(--tv, 1))" d="M0 0Q-13 -2 -12 -14Q-11 -22 -5 -27Q-2 -30 6 -38Q5 -28 10 -22Q14 -16 12 -9Q10 -1 0 0Z" fill="${i % 2 ? "#ff7a2a" : "#ff4a1e"}" stroke="#ffd25a" stroke-width="2"/></g>`; }).join("");
    tdb.focs.push({ t, P, a, b, dps: F.dps, slow: F.slow || 0, saba: F.saba, fins: tdb.time + F.dur, el: g });
    const M = tdb.focs.filter(o => o.t === t); if (F.max && M.length > F.max) M[0].fins = 0;
  }
  tdbForjaFoc = foc;
  const focsTick = dt => { for (const q of [...tdb.focs]) {
    if (tdb.time > q.fins || tdb.towers[q.t.slot] !== q.t) { q.el.classList.add("fora"); tdbT(() => q.el.remove(), 350); tdb.focs = tdb.focs.filter(o => o !== q); continue; }
    for (const o of tdb.enemies) if (o.hp > 0 && !o.def.pile && tdbP(o) === q.P && o.dist >= q.a - 16 && o.dist <= q.b + 16) { o.dot = Math.max(o.dotT > 0 ? o.dot : 0, tdbDm(q.t) * q.dps); o.dotT = Math.max(o.dotT, 0.6); o.dotEl = q.saba ? "natura" : "foc"; if (q.slow) tdbPermet(() => tdbSlow(o, q.slow, 0.3)); } } };

  // ---- el Milà: vola de veres fins a la distracció, solta la branca i torna. En una passada rasant (rasa) encén el camí sencer
  function vola(t, e, rasa) {
    const M = TD_DEFENDERS.milafoc.mila, s = TD_DEFENDERS.milafoc.special, [x, y] = tdbTPos(t), P = tdbP(e), v = Math.min(1.15, 0.92 / t.stats.rate) * (rasa ? 1.25 : 1); let cap = null;
    if (rasa) { const I = []; for (let d = 0; d <= P.total; d += 20) { const [a, b] = P.at(d); if (Math.hypot(a - x, b - y) <= t.stats.range) I.push(d); } let j = I.findIndex(d => Math.abs(d - e.dist) < 21); if (j < 0) j = 0; let a = j, b = j; while (I[a - 1] === I[a] - 20) a--; while (I[b + 1] === I[b] + 20) b++; cap = [I[b] ?? e.dist, Math.max(I[a] ?? 0, (I[b] ?? 0) - 640)]; }
    const g = el("g", { class: "tdb-mila" }, $("tdb-fx")); g.innerHTML = `<g class="dins"><g class="amb">${TD_ART.milafoc.au(true)}</g><g class="sense">${TD_ART.milafoc.au(false)}</g></g>`;
    t.svg?.classList.add("vol"); (tdb.milans ||= []).push({ t, e, P, el: g, k: 0, v, cap, de: [x, y - 50], a: null, dmg: tdbDm(t), F: { len: M.len, dur: rasa ? s.dur : M.dur, dps: rasa ? s.dps : M.dps, max: rasa ? 0 : M.max } });
  }
  function milansTick(dt) { for (const m of [...tdb.milans]) {
    const viu = tdb.towers[m.t.slot] === m.t; m.k += dt / m.v; if (m.k >= 1 || !viu) { m.el.remove(); m.t.svg?.classList.remove("vol"); tdb.milans = tdb.milans.filter(o => o !== m); continue; }
    let p; const lerp = (a, b, k, h) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * h];
    if (m.cap) { const [d0, d1] = m.cap, A = m.P.at(d0), B = m.P.at(d1); // rasant: baixa al principi del tros, el recorre i torna
      if (m.k < 0.2) p = lerp(m.de, A, m.k / 0.2, 40); else if (m.k < 0.75) { const d = d0 + (d1 - d0) * (m.k - 0.2) / 0.55; p = m.P.at(d); m.ult ??= d0 + 100; if (m.ult - d >= 100) { m.ult = d; foc(m.t, m.P, d, m.F); for (const o of prop(...p, 60)) if (!(m.toc ||= new Set()).has(o)) { m.toc.add(o); tdbDamage(o, m.dmg * 0.8, m.t); } } p = [p[0], p[1] - 34]; } else { m.solta = true; p = lerp([B[0], B[1] - 34], m.de, (m.k - 0.75) / 0.25, 50); } }
    else if (m.k < 0.5) { const [a, b] = m.e.hp > 0 ? tdbPos(m.e) : m.a || tdbPos(m.e); m.a = [a, b]; p = lerp(m.de, [a, b - 60], m.k / 0.5, 60); }
    else { if (!m.solta) { m.solta = true; const o = m.e.hp > 0 ? m.e : prop(...m.a, 70)[0], d = o ? o.dist : m.e.dist; if (o) { tdbDamage(o, m.dmg, m.t); tdbBurst("brases", ...tdbS(...tdbPos(o)), 46, "#ff7a3a"); } foc(m.t, m.P, Math.min(m.P.total, d + 26), m.F); } p = lerp([m.a[0], m.a[1] - 60], m.de, (m.k - 0.5) / 0.5, 50); }
    const [sx, sy] = tdbS(...p), mir = m.sx == null ? 0 : sx - m.sx; if (Math.abs(mir) > 0.4) m.m = Math.max(-14, Math.min(14, mir * 1.6)); m.sx = sx;
    m.el.setAttribute("transform", `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${(m.m || 0).toFixed(1)})`); m.el.classList.toggle("buit", !!m.solta);
  } }

  // ---- el Bucle de forja: l'aro roda pel tros de camí que té a l'abast, va i torna. Cada volta que toca alguna en guanya una més
  function aro(t, e, n, mult) {
    const B = TD_DEFENDERS.bucleforja.bucle, P = tdbP(e), [x, y] = tdbTPos(t), R = t.stats.range; let a = e.dist, b = e.dist; const dins = d => { const [p, q] = P.at(d); return Math.hypot(p - x, q - y) <= R; };
    while (a > 10 && dins(a - 10) && e.dist - a < 420) a -= 10; while (b < P.total - 10 && dins(b + 10) && b - e.dist < 420) b += 10;
    const g = el("g", { class: `tdb-aro${mult > 1 ? " blanc" : ""}` }, $("tdb-fx")); g.innerHTML = `<ellipse cy="20" rx="26" ry="7" fill="#ff5a1e" opacity="0.4"/><g class="gir">${TD_ART.bucleforja.aro}</g>`;
    t.svg?.classList.add("fora"); t.aro = { P, a, b, d: b, dir: -1, n, max: mult > 1 ? n : B.max, fet: 0, toc: new Set(), dmg: tdbDm(t) * mult, v: B.v, el: g, ix: 0 };
  }
  function arosTick(dt) { for (const t of torres()) { const A = t.aro; if (!A) continue;
    if (A.ix < 1) A.ix = Math.min(1, A.ix + dt * 4); else A.d += A.dir * A.v * dt;
    const [px, py] = A.P.at(A.d), [tx, ty] = tdbTPos(t), k = A.ix, [sx, sy] = tdbS(tx + (px - tx) * k, ty - 50 + (py - ty + 50) * k - Math.sin(k * Math.PI) * 50); A.el.setAttribute("transform", `translate(${sx.toFixed(1)} ${(sy - 20).toFixed(1)}) scale(${(0.82 + (1 - k) * 0.18).toFixed(2)})`);
    if (k >= 1) for (const o of prop(px, py, 36)) if (!A.toc.has(o)) { A.toc.add(o); tdbDamage(o, A.dmg, t); if (tdbFxOn()) tdbFx("pop", ...tdbS(px, py - 20), "#ffb03a"); }
    if (k >= 1 && (A.dir < 0 ? A.d <= A.a : A.d >= A.b)) { A.d = A.dir < 0 ? A.a : A.b; A.dir *= -1; A.fet++; if (A.toc.size && A.n < A.max) A.n++; A.toc.clear(); if (A.fet >= A.n) { A.el.classList.add("fora"); tdbT(() => A.el.remove(), 300); t.aro = null; t.svg?.classList.remove("fora"); tdbRestart(t.svg, "torna"); t.cd = Math.max(t.cd, 0.5); } } } }

  // ---- la Vàlvula: es beu la calor de les de prop i, quan arriba al roig, solta el doll
  function pressio(t, dt) {
    const V = TD_DEFENDERS.valvula.vapor, [x, y] = tdbTPos(t); t.pres ??= 0;
    for (const o of torres()) if (o !== t && o.cal > 0.35 && !(o.calPara > 0)) { const [a, b] = tdbTPos(o); if (Math.hypot(a - x, b - y) > V.beu) continue; const q = Math.min(o.cal, V.xucla * dt); o.cal -= q; t.pres = Math.min(1, t.pres + q * 0.5); }
    if (t.cal > 0.35 && !(t.calPara > 0)) { const q = Math.min(t.cal, V.xucla * dt); t.cal -= q; t.pres = Math.min(1, t.pres + q * 0.5); }
    const k = Math.round(t.pres * 20) / 20; if (k !== t.presK) { t.presK = k; t.svg?.style.setProperty("--pres", k); }
  }
  function doll(t, e) {
    const V = TD_DEFENDERS.valvula.vapor, [x, y0] = tdbTPos(t), y = y0 - 34, [ex, ey] = tdbPos(e), L = Math.hypot(ex - x, ey - y) || 1, R = t.stats.range * 1.15, u = [(ex - x) / L, (ey - y) / L]; t.pres = 0; tdbRestart(t.svg, "doll"); tdbSay(t, "PSSSS!", "#bfeaff");
    for (const o of tdb.enemies) { if (o.hp <= 0 || o.def.pile) continue; const [a, b] = tdbPos(o), k = (a - x) * u[0] + (b - y) * u[1], d = Math.abs((a - x) * u[1] - (b - y) * u[0]); if (k < 0 || k > R || d > V.ample) continue; tdbDamage(o, tdbDm(t) * V.mult * Math.min(1.5, t.stats.ability), t, true); if (o.hp > 0) o.dist = Math.max(0, o.dist - (gros(o) ? V.boss : V.back)); }
    const [ax, ay] = tdbS(x, y), [bx, by] = tdbS(x + u[0] * R, y + u[1] * R), ang = Math.atan2(by - ay, bx - ax) * 57.2958, W = V.ample;
    tdbGz("fj-doll", ax, ay, `<g transform="rotate(${ang.toFixed(1)})"><g class="raig"><path d="M10 -9L${R.toFixed(0)} ${-W}Q${(R + 50).toFixed(0)} 0 ${R.toFixed(0)} ${W}L10 9Z" fill="#e8f6ff" opacity="0.4"/><path d="M10 -5L${(R * 0.92).toFixed(0)} ${-W * 0.45}V${W * 0.45}L10 5Z" fill="#fff" opacity="0.75"/></g>${Array.from({ length: 12 }, (_, i) => `<circle class="bf" style="animation-delay:calc(${(i * 0.03).toFixed(2)}s / var(--tv, 1))" cx="${(R * (0.2 + i / 14)).toFixed(0)}" cy="${((i % 3 - 1) * W * (0.2 + i / 22)).toFixed(0)}" r="${16 + i * 2}" fill="#f4fbff"/>`).join("")}</g>`, 900);
  }

  tdbSistema(
    { nom: "focs", quan: tdbHiHa("focs"), tick: focsTick }, { nom: "milans", quan: tdbHiHa("milans"), tick: milansTick }, { nom: "aros", quan: () => tdb.aros, tick: arosTick },
  );
  // la fulla que tria l'Arbre: [quina, com pega]
  const fulla = (t, o) => { const A = TD_DEFENDERS.arbredec.arbre, sencera = o.hp > o.maxHp / 2; return gros(o) ? sencera ? [0, A.cap] : [1, A.remat] : sencera ? [2, 1] : [3, 1]; };
  function tiraFulla(t, o, k = 1) {
    const A = TD_DEFENDERS.arbredec.arbre, [i, m] = fulla(t, o); tdbProjectile(t, o, t.stats.dmg * m * k, { from: tdbPc(t, 4, i, 1), html: i < 2 ? TD_ART.arbredec.gran : TD_ART.arbredec.proj }); t.svg?.setAttribute("data-r", i);
    if (i === 2) ultim().onHit = (p, q) => tdbCrema(t, q, A.crema.dps, A.crema.dur);
    if (i === 3) ultim().onHit = (p, q) => { const [x, y] = tdbPos(q); tdbBurst("brases", ...tdbS(x, y - q.size * 0.4), A.radius * 0.8, "#ff7a3a"); for (const z of prop(x, y, A.radius)) if (z !== q) tdbDamage(z, p.dmg * A.side, t); };
  }
  tdRols({
    fourier: { dispara(t, e) { if (salta(t)) return; const F = TD_DEFENDERS.fourier.fourier, n = (t.shots - 1) % 6; t.svg?.setAttribute("data-n", n + 1); tdbProjectile(t, e, t.stats.dmg * (F.base + F.per * n), { from: tdbPc(t, 1) }); ultim().scale *= 0.6 + n * 0.1; } },
    bucleforja: { viu: t => { tdb.aros = true; }, apunt: t => !t.aro, dispara(t, e) { if (salta(t)) return; aro(t, e, TD_DEFENDERS.bucleforja.bucle.voltes, 1); } },
    vapor: { viu: (t, d, dt) => pressio(t, dt), dispara(t, e) {
      const V = TD_DEFENDERS.valvula.vapor; if (t.pres >= 1) return doll(t, e); t.pres = Math.min(1, (t.pres || 0) + V.puja); tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c") });
      ultim().onHit = (p, o) => { const [x, y] = tdbPos(o); tdbBurst("cendra", ...tdbS(x, y - o.size * 0.4), V.radius, "#e8f6ff"); for (const q of prop(x, y, V.radius)) if (q !== o) tdbDamage(q, p.dmg * V.side, t); }; } },
    arbredec: { dispara(t, e) { if (salta(t)) return; tiraFulla(t, e); } },
    espiga: { dispara(t, e) { if (salta(t)) return; tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c") }); } },
    termic: { objectius: [30, "first"], dispara(t, e, L) { if (salta(t)) return; const K = TD_DEFENDERS.drontermic.termic, o = L.find(crema) || [...L].sort((a, b) => b.hp - a.hp)[0] || e; mira(t, o); marca(o, K); tdbDamage(o, tdbDm(t), t); } },
    milafoc: { apunt: t => !tdb.milans?.some(m => m.t === t), dispara(t, e) { if (salta(t)) return; vola(t, e); } },
  });
  // el Caragol volcànic: el rastre de lava, la closca que protegix i l'erupció
  tdRols({ caragolvolc: {
    viu: (t, d) => { if ((t.clT = (t.clT || 0) - 1) > 0) return; t.clT = 6; const [x, y] = tdbTPos(t); for (const o of torres()) { if (o === t) continue; const [a, b] = tdbTPos(o), si = Math.hypot(a - x, b - y) <= d.closca.radius; if (si) o.protectUntil = Math.max(o.protectUntil || 0, tdb.time + 0.8);
      if (si && !o.el?.querySelector(".tdb-closca")) o.el?.insertAdjacentHTML("afterbegin", `<g class="tdb-closca"><path d="M-62 34A62 22 0 0 1 62 34A62 22 0 0 1 -62 34Z" fill="none" stroke="#c58cff" stroke-width="5" stroke-dasharray="34 9" opacity="0.6"/></g>`); } },
    dispara(t, e) { if (salta(t)) return; const R = TD_DEFENDERS.caragolvolc.rastre; tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c") }); ultim().onHit = (p, o) => { tdbBurst("brases", ...tdbS(...tdbPos(o)), 44, "#ff5a1e"); foc(t, tdbP(o), Math.max(0, o.dist - 30), { ...R, lava: true }); }; } } });
  // el raig del dron, i la marca de color (més forta si crema)
  function mira(t, o) { if (!tdbFxOn()) return; const [x, y] = tdbS(...tdbThrowFrom(t, "c")), [a, b] = tdbS(...tdbPos(o)); tdbGz("fj-laser", 0, 0, `<path d="M${x} ${y}L${a} ${b - o.size * 0.45}" stroke="#ff5a3a" stroke-width="12" opacity="0.35" stroke-linecap="round"/><path d="M${x} ${y}L${a} ${b - o.size * 0.45}" stroke="#ffe27a" stroke-width="4" stroke-linecap="round"/><circle cx="${a}" cy="${b - o.size * 0.45}" r="${o.size * 0.42}" fill="none" stroke="${crema(o) ? "#ffe27a" : "#ff6a8a"}" stroke-width="5" stroke-dasharray="${o.size * 0.4} ${o.size * 0.26}"/>`, 380); }
  const marca = (o, K) => { o.vuln = Math.max(o.vulnT > 0 ? o.vuln : 0, crema(o) ? K.cremant : K.fred); o.vulnT = Math.max(o.vulnT, 3); };

  Object.assign(TD_SPECIAL_FX, {
    seriesencera: (t, s, e, ab) => { t.skip = true; t.svg?.setAttribute("data-n", 6); tdbProjectile(t, e, t.stats.dmg * s.mult * ab, { from: tdbThrowFrom(t, "c"), html: TD_ART.fourier.gran, big: true }); ultim().scale = 1.5; tdbRestart(t.svg, "llansa"); tdbSay(t, "Σ sencera", TD_GLOW.alg);
      ultim().onHit = (p, o) => { const [x, y] = tdbPos(o); tdbBurst("brases", ...tdbS(x, y - o.size * 0.4), s.radius, "#ff7a3a"); for (const q of prop(x, y, s.radius)) { if (q !== o) tdbDamage(q, p.dmg * 0.6, t); tdbCrema(t, q, s.dps, s.dur); } t.svg?.setAttribute("data-n", 0); }; },
    whiletrue: (t, s, e, ab) => { t.skip = true; if (!t.aro) aro(t, e, s.voltes, s.mult * Math.min(1.5, ab)); tdbSay(t, "while (true)", TD_GLOW.prg); },
    boscaleatori: (t, s, e, ab) => { t.skip = true; const L = tdbReal(t).sort((a, b) => b.dist - a.dist); for (let k = 0; k < 4; k++) tiraFulla(t, L[k % (L.length || 1)] || e, s.mult * ab); t.svg?.setAttribute("data-r", "tot"); tdbSay(t, "bosc aleatori", TD_GLOW.dad); },
    plujaflors: (t, s, e, ab) => { t.skip = true; const o = grup(t, s.radius) || e, [x, y] = tdbPos(o), [sx, sy] = tdbS(x, y); tdbRestart(t.svg, "espolsa"); tdbSay(t, "pluja de flors", "#ff8a96");
      tdbGz("fj-pluja", sx, sy, `<ellipse rx="${s.radius}" ry="${s.radius * 0.6}" fill="#ff5a6a" opacity="0.16"/>${Array.from({ length: 16 }, (_, i) => { const a = i * 2.4, r = s.radius * Math.sqrt((i + 0.5) / 16); return `<g transform="translate(${(Math.cos(a) * r).toFixed(0)} ${(Math.sin(a) * r * 0.6).toFixed(0)}) scale(${(0.9 + i % 3 * 0.25).toFixed(2)})"><g class="fc" style="animation-delay:calc(${(i * 0.035).toFixed(2)}s / var(--tv, 1))">${TD_ART.tajinaste.proj}</g></g>`; }).join("")}`, 1300);
      tdbLater(0.45, () => { if (!tdb || tdb.over) return; for (const q of prop(x, y, s.radius)) { tdbDamage(q, tdbDm(t) * s.mult * ab, t, true); tdbSlow(q, s.slow, s.dur); } }); },
    escaneigtermic: (t, s, e, ab) => { t.skip = true; const K = TD_DEFENDERS.drontermic.termic, [x, y] = tdbS(...tdbTPos(t)), R = t.stats.range; tdbRestart(t.svg, "escaneja"); tdbGz("fj-scan", x, y, `<ellipse rx="${R}" ry="${R * 0.94}" fill="#ff5a3a" fill-opacity="0.12" stroke="#ffe27a" stroke-width="7"/><ellipse rx="${R * 0.72}" ry="${R * 0.68}" fill="none" stroke="#d0305a" stroke-width="9"/><ellipse rx="${R * 0.44}" ry="${R * 0.41}" fill="none" stroke="#5a3ac8" stroke-width="10"/>`, 750);
      for (const o of tdbReal(t)) { tdbCrema(t, o, K.dps, K.dur); marca(o, K); tdbDamage(o, tdbDm(t) * s.mult * ab, t, true); } },
    erupciocaragol: (t, s, e, ab) => { t.skip = true; tdbRestart(t.svg, "erupcio"); tdbSay(t, "erupció!", "#ff9a5a"); tdbShakeMap?.(4, 260); const L = tdbReal(t).sort((a, b) => b.hp - a.hp), R = TD_DEFENDERS.caragolvolc.rastre; if (!L.length) L.push(e);
      for (let i = 0; i < s.n; i++) tdbLater(0.15 + i * 0.09, () => { if (!tdb || tdb.over) return; const o = L[i % L.length], [x, y] = tdbPos(o), [sx, sy] = tdbS(x, y); tdbGz("fj-bomba", sx, sy, `<ellipse class="om" rx="${s.radius}" ry="${s.radius * 0.6}" fill="none" stroke="#ff7a3a" stroke-width="5" stroke-dasharray="16 10"/><g class="bo" style="--x:${(tdbS(...tdbTPos(t))[0] - sx).toFixed(0)}px"><g transform="scale(1.7)">${TD_ART.caragolvolc.proj}</g></g>`, 760);
        tdbLater(0.5, () => { if (!tdb || tdb.over) return; tdbBurst("brases", sx, sy, s.radius, "#ff5a1e"); for (const q of prop(x, y, s.radius)) tdbDamage(q, tdbDm(t) * s.mult * ab, t, true); if (i < 2) foc(t, tdbP(o), o.dist, { ...R, lava: true }); }); }); },
    incendi: (t, s, e) => { t.skip = true; if (!tdb.milans?.some(m => m.t === t)) vola(t, e, true); tdbSay(t, "incendi!", "#ff9a5a"); },
  });
}
