// ===== ESTUDI: COMBAT · la Forja (planeta 5): les huit llegendàries de la tercera columna (29/12; l'ordre dels <script> importa) =====
// Les habilitats les va aprovar Marc. Les dades, a data-forja.js; els dibuixos, a art/32-forja-llegendaries.js; el moviment, a td/30-forja-llegendaries.css
if (tdForjaOn()) {
  const ultim = () => tdb.projs[tdb.projs.length - 1], torres = () => Object.values(tdb.towers), gros = o => !!(o.def.boss || o.def.giant), crema = o => o.dotT > 0 && o.dotEl === "foc", viva = t => tdb.towers[t.slot] === t;
  const prop = (x, y, R) => tdb.enemies.filter(o => o.hp > 0 && !o.def.pile && tdbDistTo(o, x, y) <= R), F = v => v.toFixed(1), ab = t => Math.min(1.5, t.stats.ability);
  // una llista de coses al mapa (tdb[nom]) que un sistema fa avançar i neteja: pas(o, dt) torna true quan s'acaba
  const llista = (nom, pas) => tdbSistema({ nom, quan: tdbHiHa(nom), tick: dt => { for (const o of [...tdb[nom]]) if (!viva(o.t) || pas(o, dt)) { o.el?.classList.add("fora"); const g = o.el; if (g) tdbT(() => g.remove(), 350); tdb[nom] = tdb[nom].filter(q => q !== o); } } });

  tdbForjaLlista = llista;

  // ---- Atractor de Lorenz: la brasa seguix les equacions de veres (σ 10, ρ 28, β 8/3), centrada en el grup més atapeït. Crema el que creua
  function lorenz(q, dt) {
    const t = q.t, L = TD_DEFENDERS.lorenz.lorenz, S = L.mida; if (t.sleepT > 0) return;
    if ((q.mira -= dt) <= 0) { q.mira = 0.5; const V = tdbReal(t), o = V.length && tdbCrowdest(V, 120); q.cap = o || null; }
    if (q.cap?.hp > 0) { q.buit = 0; t.tirAt = tdb.time; const [x, y] = tdbPos(q.cap), k = Math.min(1, dt * 2.2); q.x += (x - q.x) * k; q.y += (y - 24 - q.y) * k; } else if ((q.buit += dt) > 1.2) { t.svg?.classList.remove("fora"); t.lz = null; return true; }
    let pas = dt * L.v * t.stats.rate * (t.calR || 1) * (t.lagT > 0 ? t.lagMult : 1); const n = Math.max(1, Math.ceil(pas / 0.007)), h = pas / n;
    for (let i = 0; i < n; i++) { const a = 10 * (q.b - q.a), b = q.a * (28 - q.c) - q.b, c = q.a * q.b - 8 / 3 * q.c; q.a += a * h; q.b += b * h; q.c += c * h; if (i % 2) continue; q.rastre.push([(q.a * 0.82 + q.b * 0.3) * S, (25 - q.c) * S * 0.55]); }
    if (q.rastre.length > 44) q.rastre.splice(0, q.rastre.length - 44);
    const [u, v] = q.rastre.at(-1), px = q.x + u, py = q.y + v;
    for (const o of prop(px, py, L.radius)) { if ((q.toc.get(o) || 0) > tdb.time) continue; q.toc.set(o, tdb.time + L.cada); tdbDamage(o, tdbDm(t), t); if (o.hp > 0) tdbCrema(t, o, L.dps, L.dur); if (tdbFxOn()) tdbFx("pop", ...tdbHead(o), "#ffb03a"); }
    if (!tdbFxOn()) return; const [cx, cy] = tdbS(q.x, q.y), P = q.rastre.map(([a, b]) => `${F(cx + a)},${F(cy + b)}`); q.el.children[0].setAttribute("points", P.join(" ")); q.el.children[1].setAttribute("points", P.slice(-24).join(" ")); q.el.children[2].setAttribute("transform", `translate(${F(cx + u)} ${F(cy + v)})`);
  }
  function solta(t) {
    const [x, y] = tdbTPos(t), g = el("g", { class: "fj-lorenz" }, $("tdb-fx")); g.innerHTML = `<polyline fill="none" stroke="#9d8bff" stroke-width="7" opacity=".45" stroke-linecap="round" stroke-linejoin="round"/><polyline fill="none" stroke="#ff9a2e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g><circle r="19" fill="#ff5a1e" opacity=".35"/><circle r="10" fill="#ffb03a"/><circle r="5" fill="#fff6d8"/></g>`;
    const q = { t, x, y: y - 40, a: (t.lzN = (t.lzN || 0) + 1) % 2 ? 1 : -1, b: 1.4, c: 22 + t.lzN % 5, rastre: [], toc: new WeakMap(), mira: 0, buit: 0, el: g }; t.lz = q; t.svg?.classList.add("fora"); (tdb.lorenz ||= []).push(q);
  }
  llista("lorenz", lorenz);

  // ---- Recol·lector de brossa: es menja les que quasi no tenen vida (ni caps ni gegants) i el tir següent ix més fort
  function menja(t, dt) {
    const R = TD_DEFENDERS.recollector.brossa; if ((t.rcT = (t.rcT || 0) - dt) > 0) return; t.rcT = 0.15; const o = tdbReal(t).filter(q => !gros(q) && !q.def.fake && q.hp <= q.maxHp * R.at * ab(t)).sort((a, b) => b.dist - a.dist)[0]; if (!o) return;
    t.rcT = R.cada; t.brossa = Math.min(R.max, (t.brossa || 0) + 1); const [x, y] = tdbHead(o), [a, b] = tdbS(...tdbThrowFrom(t, "c")); tdbRestart(t.svg, "menja"); t.svg?.setAttribute("data-n", t.brossa);
    tdbGz("fj-xucla", a, b, `<path d="M0 0L${F(x - a)} ${F(y - b)}" stroke="#3fdc8a" stroke-width="5" stroke-dasharray="4 9" stroke-linecap="round" opacity=".8"/><g style="--x:${F(x - a)}px;--y:${F(y - b)}px" class="tros"><rect x="-13" y="-13" width="26" height="26" rx="5" fill="#0c3626" stroke="#3fdc8a" stroke-width="4"/><path d="M-6 -6L6 6M6 -6L-6 6" stroke="#bfffe0" stroke-width="4" stroke-linecap="round"/></g>`, 420);
    tdbDamage(o, o.hp * 40 + 1, t, true); if (o.hp <= 0 && t.brossa === 1) tdbSay(t, "free()", TD_GLOW.prg);
  }

  // ---- Martell piló: el colp para les del voltant; al costat d'una enclusa pega el doble
  function colp(t) {
    const M = TD_DEFENDERS.martellpilo.pilo, enc = tdb.enc && t.encI >= 0, [x, y] = tdbTPos(t); tdbRestart(t.svg, "colpeja");
    tdbLater(0.2, () => { if (!tdbLive() || !viva(t)) return; const [sx, sy] = tdbS(x, y), R = t.stats.range;
      tdbGz("fj-colp", sx, sy + 26, `<g class="on"><ellipse rx="${R}" ry="${R * 0.86}" fill="#5ad8ff" fill-opacity=".07" stroke="${enc ? "#ffd25a" : "#8fe0ff"}" stroke-width="${enc ? 13 : 9}"/></g><g class="cl"><path d="${Array.from({ length: 9 }, (_, i) => { const a = i * 0.698 + 0.2, q = (r, d) => `${F(Math.cos(a + d) * r)} ${F(Math.sin(a + d) * r * 0.8)}`; return `M${q(50, 0)}L${q(84, 0.12)}L${q(112, -0.08)}L${q(150 + i % 3 * 18, 0.05)}`; }).join("")}" fill="none" stroke="#ff7a2e" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/></g>`, 720, "tdb-lines");
      if (tdbFxOn()) { tdbShakeMap?.(enc ? 4 : 2.5, 180); tdbBurst("brases", sx, sy, 54, "#ffb03a"); }
      tdbPermet(() => { for (const o of tdbReal(t)) { tdbDamage(o, tdbDm(t) * (enc ? M.enclusa : 1), t, enc); if (o.hp > 0 && !(o.piloT > tdb.time)) { o.piloT = tdb.time + M.torna; tdbHold(o, M.para * ab(t)); } } }); });
  }

  // ---- Cadena de Màrkov: de cada estat es passa a un altre segons la seua fila de probabilitats (foc, gel, brasa)
  const salt = t => { const K = TD_DEFENDERS.markov.markov, fila = K.P[t.mk || 0]; let r = Math.random(), i = 0; while (i < 2 && (r -= fila[i]) > 0) i++; t.mk = i; t.svg?.setAttribute("data-e", i); };

  // ---- Sequoia gegant: la calor no la para, l'accelera; i si hi ha foc prop, les pinyes s'obrin
  const focProp = t => { const [x, y] = tdbTPos(t), R = t.stats.range; return t.cal > 0.15 || t.calR > 1 || tdb.enemies.some(o => o.hp > 0 && crema(o) && tdbDistTo(o, x, y) <= R) || (tdb.focs || []).some(q => { const [a, b] = q.P.at((q.a + q.b) / 2); return Math.hypot(a - x, b - y) <= R; }); };
  function planta(t, e) {
    const L = TD_DEFENDERS.sequoia.llavors, P = tdbP(e), d = Math.min(P.total - 60, e.dist + 75), M = (tdb.plantes || []).filter(q => q.t === t); if (M.some(q => q.P === P && Math.abs(q.d - d) < 60)) return false; if (M.length >= L.max) M[0].fins = 0;
    const [x, y] = tdbS(...P.at(d)), [a, b] = tdbS(...P.at(Math.max(0, d - 6))), g = el("g", { class: "fj-plantes", transform: `translate(${F(x)} ${F(y)})` }, $("tdb-lines")), nx = -(y - b), ny = x - a, l = Math.hypot(nx, ny) || 1; // (una fila que tapa el camí de costat a costat, vaja per on vaja)
    g.innerHTML = [-1, 1, 0].map(k => `<g transform="translate(${F(nx / l * 34 * k)} ${F(ny / l * 34 * k + 8)}) scale(${k ? 0.86 : 1})">${TD_ART.sequoia.planta}</g>`).sort().join(""); tdbRestart(t.svg, "obri"); tdbSay(t, "pinyes obertes", "#a8e86a");
    (tdb.plantes ||= []).push({ t, P, d, fins: tdb.time + L.dur * ab(t), temps: new Map(), el: g }); return true;
  }
  llista("plantes", (q, dt) => { if (tdb.time > q.fins) return true; const L = TD_DEFENDERS.sequoia.llavors; for (const o of tdb.enemies) { if (o.hp <= 0 || o.def.pile || tdbP(o) !== q.P || o.dist > q.d + 4 || o.dist < q.d - 34) continue; const k = q.temps.get(o.uid) || 0; if (k >= (gros(o) ? L.cap : L.para)) continue; q.temps.set(o.uid, k + dt); tdbPermet(() => { o.stunT = Math.max(o.stunT, 0.12); }); } });

  // ---- Torre de guaita: la marca de la més forta de tot el mapa
  llista("guaites", q => { const t = q.t, G = TD_DEFENDERS.guaita.guaita; if ((q.mira = (q.mira || 0) - 1) <= 0 || !(q.o?.hp > 0)) { q.mira = 14; let m = null; for (const o of tdbReal(t)) if (!m || o.hp > m.hp) m = o; if (m && !(q.o?.hp > 0 && m.hp < q.o.hp * 1.3)) q.o = m; else if (!(q.o?.hp > 0)) q.o = null; }
    const o = q.o; q.el.style.display = o && tdbFxOn() ? "" : "none"; if (!o) return; const v = G.mes * ab(t); if (!(o.vulnT > 0) || o.vuln <= v) { o.vuln = v; o.vulnT = Math.max(o.vulnT || 0, 0.5); } if (!tdbFxOn()) return; const [x, y] = tdbHead(o); q.el.setAttribute("transform", `translate(${F(x)} ${F(y)}) scale(${F(Math.max(0.7, o.size / 80))})`); });
  const marca = t => { if (t.gu && tdb.guaites?.includes(t.gu)) return t.gu; const g = el("g", { class: "fj-marca" }, $("tdb-over")); g.innerHTML = `<g class="gi"><path d="M-44 -26V-44H-26M26 -44H44V-26M44 26V44H26M-26 44H-44V26" fill="none" stroke="#5a2a08" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><path d="M-44 -26V-44H-26M26 -44H44V-26M44 26V44H26M-26 44H-44V26" fill="none" stroke="#ffd25a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/></g>`; (tdb.guaites ||= []).push(t.gu = { t, el: g }); return t.gu; };

  // ---- Iguana rosa: es beu la calor de les de prop (i la seua) i la torna en els mossos
  function beu(t, dt) {
    const I = TD_DEFENDERS.iguanarosa.iguana, [x, y] = tdbTPos(t); t.brasa ??= 0; for (const o of torres()) if (o.cal > (o === t ? 0 : 0.3) && !(o.calPara > 0)) { if (o !== t) { const [a, b] = tdbTPos(o); if (Math.hypot(a - x, b - y) > I.beu) continue; } const q = Math.min(o.cal, I.xucla * dt); o.cal -= q; t.brasa = Math.min(1, t.brasa + q * 0.8); }
    const k = Math.round(t.brasa * 10) / 10; if (k !== t.brasaK) { t.brasaK = k; t.svg?.style.setProperty("--brasa", k); }
  }
  function mos(t, e) {
    const I = TD_DEFENDERS.iguanarosa.iguana, k = t.brasa || 0, dmg = tdbDm(t) * (1 + I.mes * k); t.brasa = Math.max(0, k - I.gasta); tdbRestart(t.svg, "mos"); const dents = s => `<path d="M-46 ${-s * 6}Q0 ${-s * 40} 46 ${-s * 6}L36 ${s * 8}L26 ${-s * 8}L14 ${s * 12}L0 ${-s * 8}L-14 ${s * 12}L-26 ${-s * 8}L-36 ${s * 8}Z" fill="${k > 0.4 ? "#ffb03a" : "#ffe0ec"}" stroke="${k > 0.4 ? "#ff4a1e" : "#c04a70"}" stroke-width="5" stroke-linejoin="round"/>`;
    const [sx, sy] = tdbHead(e); tdbGz("fj-mos", sx, sy, `<g transform="scale(${F(0.8 + k * 0.5)})"><g class="da">${dents(1)}</g><g class="ba">${dents(-1)}</g></g>`, 420);
    tdbLater(0.12, () => { if (!tdbLive()) return; const [x, y] = tdbPos(e); if (e.hp > 0) { tdbDamage(e, dmg, t, k > 0.4); if (k > 0.4 && e.hp > 0) tdbCrema(t, e, I.dps, I.dur); } for (const o of prop(x, y, I.radius)) if (o !== e) tdbDamage(o, dmg * I.side, t); if (k > 0.4) tdbBurst("brases", sx, sy, I.radius, "#ff7a3a"); });
  }

  // ---- Espasa de plata: es carrega tota l'onada i florix una sola vegada, damunt de tot el mapa
  function carrega(t, dt) {
    const E = TD_DEFENDERS.espasaplata.plata; if (t.plOna !== tdb.wave) { t.plOna = tdb.wave; t.plata = 0; t.plFet = false; } if (!t.plFet && tdb.enemies.length) t.plata = Math.min(1, (t.plata || 0) + dt * t.stats.rate / E.temps);
    const k = t.plFet ? 0 : Math.round((t.plata || 0) * 12) / 12; if (k !== t.plataK) { t.plataK = k; t.svg?.style.setProperty("--plata", k); }
    if (t.plFet || t.plata < 1) return; const V = tdb.enemies.filter(o => o.hp > 0 && !o.def.pile); if (!V.length || !(tdb.spawnQueue.length === 0 || V.length >= E.min || V.some(o => gros(o) || o.dist > tdbP(o).total * 0.75))) return; // (espera el moment bo: moltes, un cap, una que s'escapa o les últimes)
    t.plFet = true; tdbRestart(t.svg, "florix"); tdbSay(t, "floració", "#dfeaf4");
    for (let i = 0; i < E.n; i++) tdbLater(0.35 + i * 0.4, () => { if (!tdbLive()) return; const L = tdb.enemies.filter(o => o.hp > 0 && !o.def.pile); L.forEach((o, j) => { if (j < 22) { const [x, y] = tdbHead(o); tdbGz("fj-plata", x, y, `<g class="ca"><path d="M0 -70L7 -8L0 12L-7 -8Z" fill="#dfeaf4" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g><g class="es"><path d="M0 -30L6 -6L30 0L6 6L0 30L-6 6L-30 0L-6 -6Z" fill="#fff"/></g>${j % 3 ? "" : `<g class="pe">${TD_ART.espasaplata.flor}</g>`}`, 760); } tdbLater(0.16, () => { if (o.hp > 0) tdbDamage(o, tdbDm(t) * E.mult * ab(t), t, true); }); }); });
  }

  tdRols({
    lorenz: { viu: t => { if (!t.lz && tdbReal(t).length) solta(t); return true; } },
    recull: { viu: (t, d, dt) => menja(t, dt), dispara(t, e) { const R = TD_DEFENDERS.recollector.brossa, n = t.brossa || 0; t.brossa = 0; t.svg?.setAttribute("data-n", 0); tdbProjectile(t, e, t.stats.dmg * (1 + R.per * n), { from: tdbThrowFrom(t, "c"), big: n > 2 }); ultim().scale *= 1 + n * 0.12; ultim().onHit = (p, o) => { const [x, y] = tdbPos(o); tdbBurst("brases", ...tdbHead(o), R.radius, "#ff7a3a"); for (const q of prop(x, y, R.radius)) if (q !== o) tdbDamage(q, p.dmg * R.side, t); }; } },
    pilo: { dispara: colp },
    markov: { dispara(t, e) {
      const K = TD_DEFENDERS.markov.markov, i = t.mk || 0, carregat = t.mkC; t.mkC = i === 2; tdbProjectile(t, e, t.stats.dmg * K.mult[i] * (carregat ? K.carrega : 1), { from: tdbThrowFrom(t, "c", `.n${i}`), html: TD_ART.markov.projs[i], big: carregat }); if (carregat) ultim().scale *= 1.5;
      ultim().onHit = (p, o) => { if (i === 0) tdbCrema(t, o, K.dps, K.dur); if (i === 1) tdbSlow(o, K.slow, K.dur * ab(t)); const [x, y] = tdbPos(o); if (carregat) tdbBurst("brases", ...tdbHead(o), K.radius, "#ffd23f"); for (const q of prop(x, y, K.radius)) if (q !== o) { tdbDamage(q, p.dmg * K.side, t); if (i === 1) tdbSlow(q, K.slow, K.dur * ab(t)); } }; salt(t); } },
    sequoia: { viu: t => { const L = TD_DEFENDERS.sequoia.llavors; if (t.cal > 0.9) t.cal = 0.9; if (t.cal > 0) t.calR = (t.calR || 1) * (1 + L.calor * t.cal); }, dispara(t, e) { const L = TD_DEFENDERS.sequoia.llavors; tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, 3) });
      ultim().onHit = (p, o) => { const [x, y] = tdbPos(o); tdbBurst("brases", ...tdbHead(o), L.radius, "#c87a3a"); for (const q of prop(x, y, L.radius)) if (q !== o) tdbDamage(q, p.dmg * L.side, t); }; if ((t.piny = (t.piny || 0) + 1) >= L.cada && focProp(t) && planta(t, e)) t.piny = 0; } },
    guaita: { viu: t => { marca(t); }, dispara(t, e) { const o = t.gu?.o?.hp > 0 ? t.gu.o : e; tdbProjectile(t, o, t.stats.dmg, { from: tdbThrowFrom(t, "c") }); } },
    iguana: { viu: (t, d, dt) => beu(t, dt), dispara: mos },
    plata: { viu: (t, d, dt) => carrega(t, dt), dispara(t, e) { tdbProjectile(t, e, t.stats.dmg, { from: tdbThrowFrom(t, "c") }); } },
  });
}
