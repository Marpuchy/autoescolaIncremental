// ===== ESTUDI: COMBAT · la Forja (planeta 5): les huit mítiques (29/12; l'ordre dels <script> importa) =====
// Les habilitats les va aprovar Marc. Les dades, a data-forja.js; els dibuixos, a art/33-forja-mitiques.js; el moviment, a td/31-forja-mitiques.css
if (tdForjaOn()) {
  const ultim = () => tdb.projs[tdb.projs.length - 1], torres = () => Object.values(tdb.towers), gros = o => !!(o.def.boss || o.def.giant), viva = t => tdb.towers[t.slot] === t, ab = t => Math.min(1.5, t.stats.ability), F = v => v.toFixed(1);
  const vives = () => tdb.enemies.filter(o => o.hp > 0 && !o.def.pile), prop = (x, y, R) => vives().filter(o => tdbDistTo(o, x, y) <= R), D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const esguita = (p, o, R, k, t, color, fn) => { const [x, y] = tdbPos(o); if (color) tdbBurst("brases", ...tdbHead(o), R, color); for (const q of prop(x, y, R)) { if (q !== o) tdbDamage(q, p.dmg * k, t); fn?.(q); } };
  // el moment bo per a una habilitat d'una vegada per onada: moltes, un cap, una que s'escapa o quan ja han eixit totes
  const moment = n => { const V = vives(); return V.length && (!tdb.spawnQueue.length || V.length >= n || V.some(o => gros(o) || o.dist > tdbP(o).total * 0.75)); };
  // un punt de cada camí que passa pel seu abast: el que té més a prop, i un poc més avant (just davant, la porta taparia la criatura)
  const punts = t => { const c = tdbTPos(t), K = `${t.slot}|${Math.round(t.stats.range)}`; if (t.fmK !== K) { t.fmK = K; t.fmP = tdb.paths.flatMap(P => { let m = 1e9, d = 0; for (let k = 60; k < P.total - 60; k += 12) { const v = D(P.at(k), c); if (v < m) { m = v; d = k; } } return m <= t.stats.range ? [{ P, d: Math.min(P.total - 60, d + 105) }] : []; }); } return t.fmP; };
  const normal = (P, d) => { const [x, y] = tdbS(...P.at(Math.min(P.total, d + 6))), [a, b] = tdbS(...P.at(Math.max(0, d - 6))), l = Math.hypot(x - a, y - b) || 1; return [-(y - b) / l, (x - a) / l]; };

  tdbForjaPunts = punts; tdbForjaNormal = normal;

  // ---- Fènix fractal: la ploma es partix en tres, i cada una en tres més
  function parteix(t, o, niv) {
    const K = TD_DEFENDERS.fenix.fenix; if (niv > 2 || tdb.projs.length > 140) return; const [x, y] = tdbPos(o), L = prop(x, y, K.salt).filter(q => q !== o).sort((a, b) => tdbDistTo(a, x, y) - tdbDistTo(b, x, y)).slice(0, K.n);
    for (const q of L) { tdbProjectile(t, q, t.stats.dmg * K.k ** niv, { from: [x, y - o.size * 0.4] }); const p = ultim(); p.scale *= 0.68 ** niv; p.onHit = (_, z) => parteix(t, z, niv + 1); }
  }
  function renaix(t) {
    const K = TD_DEFENDERS.fenix.fenix; if (t.fxOna !== tdb.wave) { t.fxOna = tdb.wave; t.fxDes = tdb.time; t.fxFet = false; } if (t.fxFet || tdb.time - t.fxDes < K.temps || !moment(K.min)) return;
    t.fxFet = true; t.cd = Math.max(t.cd, K.torna); tdbRestart(t.svg, "renaix"); tdbSay(t, "renaix!", "#ffb03a"); tdbLater(0.55, () => { if (!tdbLive() || !viva(t)) return; const [x, y] = tdbS(...tdbTPos(t)); tdbBurst("brases", x, y - 30, 150, "#ff7a3a"); if (tdbFxOn()) tdbShakeMap?.(5, 300);
      for (const P of new Set(tdb.paths)) { const g = el("g", { class: "fm-front" }, $("tdb-over")); g.innerHTML = `<polyline fill="none" stroke="#ff4a1e" stroke-width="46" opacity=".4" stroke-linecap="round" stroke-linejoin="round"/><polyline fill="none" stroke="#ffb03a" stroke-width="20" opacity=".75" stroke-linecap="round" stroke-linejoin="round"/><g><g class="fr" transform="scale(1.9)">${TD_ART.fenix.front}</g></g>`; (tdb.fronts5 ||= []).push({ t, P, d: 0, el: g, toc: new Set() }); } });
  }
  tdbForjaLlista("fronts5", (q, dt) => { const K = TD_DEFENDERS.fenix.fenix, a = q.d; q.d = Math.min(q.P.total, q.d + dt * q.P.total / 1.9); for (const o of vives()) if (tdbP(o) === q.P && o.dist <= q.d + 20 && o.dist >= a - 40 && !q.toc.has(o)) { q.toc.add(o); tdbDamage(o, tdbDm(q.t) * K.mult * ab(q.t), q.t, true); if (o.hp > 0) tdbCrema(q.t, o, K.dps, K.dur); }
    if (tdbFxOn()) { const L = []; for (let d = Math.max(0, q.d - 300); d <= q.d; d += 20) L.push(tdbS(...q.P.at(d)).map(F).join(",")); if (L.length) { q.el.children[0].setAttribute("points", L.join(" ")); q.el.children[1].setAttribute("points", L.slice(-9).join(" ")); } const [x, y] = tdbS(...q.P.at(q.d)); q.el.children[2].setAttribute("transform", `translate(${F(x)} ${F(y)})`); } return q.d >= q.P.total; });

  // ---- Drac del kernel: kernel panic. Totes parades, i la més dèbil, esborrada
  function panic(t, dt) {
    const K = TD_DEFENDERS.drackernel.drac, V = vives(); if (V.length) t.kpT = (t.kpT || 0) + dt * (t.calR || 1); if (!V.length || (t.kpT || 0) < K.cada) return; t.kpT = 0; tdbRestart(t.svg, "panic"); tdbSay(t, "KERNEL PANIC", TD_GLOW.prg); if (tdbFxOn()) tdbShakeMap?.(4, 240);
    tdbPermet(() => { for (const o of V) tdbHold(o, K.para * ab(t)); }); const m = V.filter(o => !gros(o) && !o.def.fake).sort((a, b) => a.hp - b.hp)[0], [sx, sy] = tdbS(...tdbTPos(t)); tdbGz("fm-panic", sx, sy - 20, `<circle r="620" fill="none" stroke="#3fdc8a" stroke-width="16"/><circle r="420" fill="none" stroke="#ff4a1e" stroke-width="7"/>`, 700, "tdb-lines");
    V.slice(0, 30).forEach(o => { const [x, y] = tdbHead(o); tdbGz("fm-clava", x, y, `<path d="M-20 -20H-8M-20 -20V-8M20 20H8M20 20V8M20 -20H8M20 -20V-8M-20 20H-8M-20 20V8" fill="none" stroke="#6affb8" stroke-width="6" stroke-linecap="round"/>`, 900); });
    if (m) tdbLater(0.35, () => { if (!tdbLive() || !(m.hp > 0)) return; const [x, y] = tdbHead(m); tdbGz("fm-rm", x, y, Array.from({ length: 14 }, (_, i) => `<rect class="px" style="--x:${(i * 37 % 90) - 45}px;--y:${-30 - i * 53 % 70}px" x="${(i % 4) * 15 - 30}" y="${Math.floor(i / 4) * 15 - 30}" width="13" height="13" fill="${i % 3 ? "#3fdc8a" : "#eafff2"}"/>`).join(""), 800); tdbDamage(m, m.hp * 60 + 1, t, true); });
  }

  // ---- Alt forn: les que cauen a prop són mineral; en omplir-se, el ferro líquid ix pel camí cap a les que vénen
  tdbSistema({ nom: "altforn", mort: e => { if (e.def.fake || e.def.pile) return; const c = tdbPos(e); for (const t of torres()) { const K = TD_DEFENDERS[t.id].forn; if (!K || D(tdbTPos(t), c) > t.stats.range) continue; t.mineral = Math.min(K.ple, (t.mineral || 0) + (gros(e) ? K.gros : 1)); t.svg?.style.setProperty("--mineral", (t.mineral / K.ple).toFixed(2)); tdbRestart(t.svg, "menja"); } } });
  function colada(t) {
    const K = TD_DEFENDERS.altforn.forn, L = punts(t).filter(({ P, d }) => vives().some(o => tdbP(o) === P && o.dist < d && o.dist > d - 105 - K.len)); if (!L.length) return; t.mineral = 0; t.svg?.style.setProperty("--mineral", 0); tdbRestart(t.svg, "cola"); tdbSay(t, "colada!", "#ffb03a"); if (tdbFxOn()) tdbShakeMap?.(4, 260);
    for (const { P, d } of L) { const b = d - 60, a = Math.max(0, b - K.len); tdbForjaFoc(t, P, (a + b) / 2, { len: b - a, dur: K.dur, dps: K.dps, slow: K.slow, lava: true, corre: true }); (tdb.colades5 ||= []).push({ t, P, d: b, b, a, toc: new Set() }); }
  }
  tdbForjaLlista("colades5", (q, dt) => { const K = TD_DEFENDERS.altforn.forn; q.d -= dt * K.len / 1.1; for (const o of vives()) if (tdbP(o) === q.P && o.dist >= q.d - 20 && o.dist <= q.b + 20 && !q.toc.has(o)) { q.toc.add(o); tdbDamage(o, tdbDm(q.t) * K.mult * ab(q.t), q.t, true); } return q.d <= q.a; });

  // ---- Dimoni de Maxwell: una porta a cada camí que té a l'abast
  tdbForjaLlista("portes5", q => { const t = q.t, K = TD_DEFENDERS.maxwell.porta; if (q.k !== t.fmK) return true; for (const o of vives()) { if (tdbP(o) !== q.P) continue; const abans = q.on.get(o); q.on.set(o, o.dist); if (abans == null || abans >= q.d || o.dist < q.d || q.toc.has(o)) continue; q.toc.add(o); const rapida = o.def.speed * (o.speedMult || 1) >= K.v;
      tdbRestart(q.el.firstChild, "obri"); tdbDamage(o, tdbDm(t) * K.mult * ab(t), t, true); if (o.hp <= 0) continue; if (rapida) tdbPermet(() => tdbSlow(o, K.slow, K.dur)); else tdbCrema(t, o, K.dps, K.dur); if (tdbFxOn()) tdbTellE(o, rapida ? "a poc a poc" : "més calor", rapida ? "#8fe4ff" : "#ff9a5a"); } });
  function portes(t) {
    const L = punts(t); if (t.fmPosa === t.fmK) return; t.fmPosa = t.fmK;
    for (const { P, d } of L) { const [x, y] = tdbS(...P.at(d)), [nx, ny] = normal(P, d), g = el("g", { class: "fm-porta", transform: `translate(${F(x)} ${F(y)})` }, $("tdb-lines")), po = s => `<g transform="translate(${F(nx * 58 * s)} ${F(ny * 56 * s)}) scale(.82)">${TD_ART.maxwell.porta}</g>`; // (un pilar a cada vora i el raig que travessa el camí, vaja per on vaja)
      g.innerHTML = `<g><path class="ra" d="M${F(-nx * 54)} ${F(-ny * 54 - 16)}L${F(nx * 54)} ${F(ny * 54 - 16)}" stroke="#ffd25a" stroke-width="7" stroke-dasharray="13 9" stroke-linecap="round"/>${ny > 0 ? po(-1) + po(1) : po(1) + po(-1)}</g>`; (tdb.portes5 ||= []).push({ t, P, d, k: t.fmK, el: g, on: new WeakMap(), toc: new WeakSet() }); }
  }

  // ---- Mapa de colades: cada onada, un riu nou damunt del camí, en un lloc distint
  function riu(t) {
    if (t.riOna === tdb.wave) return; t.riOna = tdb.wave; const K = TD_DEFENDERS.mapacolades.colada; for (const q of tdb.focs || []) if (q.t === t) q.fins = 0; let P, d, i = 0; do { P = tdb.paths[Math.floor(Math.random() * tdb.paths.length)]; d = P.total * (0.15 + Math.random() * 0.65); } while (t.riP === P && Math.abs(t.riD - d) < 700 && i++ < 12); t.riP = P; t.riD = d;
    tdbRestart(t.svg, "dibuixa"); tdbLater(0.5, () => { if (tdbLive() && viva(t) && t.riOna === tdb.wave) tdbForjaFoc(t, P, d, { len: K.len, dur: 9999, dps: K.dps, slow: K.slow, lava: true }); });
  }

  // ---- Salamandra del nucli: es fica a la lava i ix per tres llocs
  function salama(t, e) {
    const K = TD_DEFENDERS.salamandra.salama; t.svg?.classList.add("fora"); t.saFins = tdb.time + 0.25 + K.n * 0.38;
    for (let k = 0; k < K.n; k++) tdbLater(0.2 + k * 0.38, () => { if (!tdbLive() || !viva(t)) return; const L = tdbReal(t).sort((a, b) => b.dist - a.dist), o = L[Math.floor(k * L.length / K.n)] || (e.hp > 0 ? e : null); if (!o) return; const [x, y] = tdbPos(o), [sx, sy] = tdbS(x, y);
      tdbGz(`fm-sala${k % 2 ? " esp" : ""}`, sx, sy, `<g transform="scale(${k % 2 ? -1.25 : 1.25} 1.25)">${TD_ART.salamandra.mos}</g>`, 620, "tdb-over"); tdbLater(0.13, () => { if (!tdbLive()) return; tdbBurst("brases", sx, sy - 20, K.radius, "#ff5a1e"); for (const q of prop(x, y, K.radius)) { tdbDamage(q, tdbDm(t) * (q === o ? 1 : K.side), t, q === o); if (q.hp > 0) tdbCrema(t, q, K.dps, K.dur); } }); });
  }
  function refresca(t, dt) { const K = TD_DEFENDERS.salamandra.salama, c = tdbTPos(t); if (t.cal > 0.9) t.cal = 0.9; if (t.saFins && tdb.time > t.saFins) { t.saFins = 0; t.svg?.classList.remove("fora"); tdbRestart(t.svg, "torna"); } for (const o of torres()) if (o !== t && o.cal > 0 && D(tdbTPos(o), c) <= K.beu) { if (o.calPara > 0) o.calPara = Math.max(0.01, o.calPara - dt * 0.6); else o.cal = Math.max(0, o.cal - K.xucla * dt * Math.max(0.3, o.cal)); } }

  // ---- Primer bosc: on cau una, naix un arbre; al final de l'onada florixen tots
  function florix(q) { const t = q.t, K = TD_DEFENDERS.primerbosc.bosc; q.fet = true; const [x, y] = tdbS(...q.c); tdbGz("fm-flor", x, y - 34, `<circle r="${K.radius}" fill="#ff3a4a" opacity=".16"/>${Array.from({ length: 9 }, (_, i) => { const a = i * 2.4, k = i ? 34 + i * 8 : 0; return `<g transform="translate(${F(Math.cos(a) * k)} ${F(Math.sin(a) * k * 0.7)}) scale(1.6)"><g class="po" style="animation-delay:calc(${F(i * 0.03)}s / var(--tv, 1))">${TD_ART.primerbosc.pom}</g></g>`; }).join("")}`, 900); for (const o of prop(...q.c, K.radius)) tdbDamage(o, tdbDm(t) * K.mult * ab(t), t, true); }
  tdbForjaLlista("arbres5", q => { const K = TD_DEFENDERS.primerbosc.bosc; if (q.fet) return true; if (q.flor && tdb.time >= q.flor) { florix(q); return true; } for (const o of tdb.enemies) if (o.hp > 0 && !o.def.pile && tdbP(o) === q.P && Math.abs(o.dist - q.d) <= K.prop) tdbPermet(() => tdbSlow(o, K.slow, 0.3)); });
  tdbSistema({ nom: "primerbosc", mort: e => {
    if (e.def.fake || e.def.pile) return; const c = tdbPos(e); for (const t of torres()) { const K = TD_DEFENDERS[t.id].bosc; if (!K || D(tdbTPos(t), c) > t.stats.range) continue; const P = tdbP(e), M = (tdb.arbres5 || []).filter(q => q.t === t && !q.fet); if (M.some(q => q.P === P && Math.abs(q.d - e.dist) < 44)) continue; if (M.length >= K.max) florix(M[0]);
      const d = Math.max(20, Math.min(P.total - 20, e.dist)), [x, y] = tdbS(...P.at(d)), [nx, ny] = normal(P, d), s = (t.boN = (t.boN || 0) + 1) % 2 ? 1 : -1, g = el("g", { class: "fm-arbre", transform: `translate(${F(x + nx * 56 * s)} ${F(y + ny * 56 * s)})` }, $("tdb-lines")); g.innerHTML = `<g transform="scale(1.45)">${TD_ART.primerbosc.arbre}</g>`; (tdb.arbres5 ||= []).push({ t, P, d, c: P.at(d), el: g }); }
  }, tick: () => { if (!tdb.arbres5?.length || tdb.spawnQueue.length || tdb.arbFlor === tdb.wave || !vives().length) return; tdb.arbFlor = tdb.wave; tdb.arbres5.forEach((q, i) => { q.flor = tdb.time + 0.6 + i * 0.09; }); } });

  tdRols({
    fenix: { viu: t => renaix(t), dispara(t, e) { tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c") }); ultim().onHit = (p, o) => parteix(t, o, 1); } },
    drac: { viu: (t, d, dt) => panic(t, dt), dispara(t, e) { const K = TD_DEFENDERS.drackernel.drac; tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c") }); ultim().onHit = (p, o) => esguita(p, o, K.radius, K.side, t, "#ff7a3a"); } },
    altforn: { viu: t => { if ((t.mineral || 0) >= TD_DEFENDERS.altforn.forn.ple) colada(t); }, dispara(t, e) { const K = TD_DEFENDERS.altforn.forn; tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c") }); ultim().onHit = (p, o) => esguita(p, o, K.radius, K.side, t, "#ff7a3a", q => tdbCrema(t, q, K.crema, 2)); } },
    maxwell: { viu: portes, dispara(t, e) { const K = TD_DEFENDERS.maxwell.porta; tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c") }); ultim().onHit = (p, o) => esguita(p, o, K.radius, K.side, t, "#ffd23f"); } },
    drago: { dispara(t, e) { const K = TD_DEFENDERS.drago.saba, k = 1 + Math.min(K.max, K.per * tdb.wave), n = (t.saN = (t.saN || 0) + 1) % K.cada === 0; tdbProjectile(t, e, t.stats.dmg * k, { from: tdbThrowFrom(t, "c"), big: n }); if (n) ultim().scale *= 1.4;
      ultim().onHit = (p, o) => { esguita(p, o, K.radius, K.side, t); tdbBurst("brases", ...tdbHead(o), 44, "#d01030"); if (n) tdbForjaFoc(t, tdbP(o), Math.max(0, o.dist - 40), { len: K.len, dur: K.dur * ab(t), dps: K.dps, slow: K.slow, max: K.n, saba: true }); }; } },
    colades: { viu: riu, dispara(t, e) { const K = TD_DEFENDERS.mapacolades.colada; tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c") }); ultim().onHit = (p, o) => esguita(p, o, K.radius, K.side, t, "#ff5a1e"); } },
    salamandra: { viu: (t, d, dt) => refresca(t, dt), apunt: t => !t.saFins, dispara: salama },
    bosc: { dispara(t, e) { const K = TD_DEFENDERS.primerbosc.bosc; tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c") }); ultim().onHit = (p, o) => esguita(p, o, K.esquit, K.side, t, "#ff3a4a"); } },
  });
}
