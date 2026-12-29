// ===== ESTUDI: COMBAT · la Forja (planeta 5): les huit Matrícules d'Honor natives (29/12; l'ordre dels <script> importa) =====
// Les idees les va aprovar Marc. Les dades i les receptes, a data-forja.js; els dibuixos, a art/34-forja-mh.js; el moviment, a td/32-forja-mh.css
if (tdForjaOn()) {
  const ultim = () => tdb.projs[tdb.projs.length - 1], torres = () => Object.values(tdb.towers), gros = o => !!(o.def.boss || o.def.giant), viva = t => tdb.towers[t.slot] === t, ab = t => Math.min(1.5, t.stats.ability), F = v => v.toFixed(1), D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const vives = () => tdb.enemies.filter(o => o.hp > 0 && !o.def.pile), prop = (x, y, R) => vives().filter(o => tdbDistTo(o, x, y) <= R), K = t => { const d = TD_DEFENDERS[t.id]; return d.remoli || d.golem || d.campana || d.enigma || d.boca || d.zepeli || d.pedra || d.jardi; };
  const esguita = (p, o, R, k, t, color, fn) => { const [x, y] = tdbPos(o); if (color) tdbBurst("brases", ...tdbHead(o), R, color); for (const q of prop(x, y, R)) { if (q !== o) tdbDamage(q, p.dmg * k, t); fn?.(q); } };
  const tir = (t, e, k, o = {}) => { tdbProjectile(t, e, t.stats.dmg * k, { from: tdbThrowFrom(t, "c"), ...o }); return ultim(); };
  const cau = fn => ({ mort: e => { if (e.def.fake || e.def.pile) return; const c = tdbPos(e); for (const t of torres()) if (!(t.sleepT > 0) && D(tdbTPos(t), c) <= t.stats.range) fn(t, e, c); } });

  // ---- Tempesta de foc: el remolí passeja a contracorrent per tots els camins; alça les que toca i les solta arrere
  function solta(t) {
    const g = el("g", { class: "fh-remoli" }, $("tdb-fx")); g.innerHTML = `<ellipse cy="4" rx="46" ry="15" fill="#ff5a1e" opacity=".3"/><g transform="translate(-76 -128) scale(1.28)">${TD_ART.tempestafoc.remoli}</g>`; const c = tdbTPos(t), P = [...tdb.paths].sort((a, b) => Math.min(...tdbForjaPunts(t).filter(q => q.P === a).map(() => 0), 1) - Math.min(...tdbForjaPunts(t).filter(q => q.P === b).map(() => 0), 1))[0], q = tdbForjaPunts(t).find(q => q.P === P);
    (tdb.remolins ||= []).push(t.rem = { t, el: g, P, d: q ? q.d : P.total * 0.8, x: c[0], y: c[1], toc: new WeakMap() });
  }
  tdbForjaLlista("remolins", (q, dt) => {
    const t = q.t, R = K(t); if (t.sleepT > 0) return; q.d -= R.v * dt * (tdb.enemies.length ? 1 : 0.4); if (q.d < 40) { const L = tdb.paths, i = L.indexOf(q.P); q.P = L[(i + 1) % L.length] || L[0]; q.d = q.P.total - 80; }
    const [px, py] = q.P.at(q.d), k = Math.min(1, dt * 6), lluny = D([px, py], [q.x, q.y]) > 400; q.x += (px - q.x) * (lluny ? Math.min(1, dt * 2.4) : k); q.y += (py - q.y) * (lluny ? Math.min(1, dt * 2.4) : k);
    for (const o of prop(q.x, q.y, R.radius)) { if ((q.toc.get(o) || 0) <= tdb.time) { q.toc.set(o, tdb.time + R.cada); tdbDamage(o, tdbDm(t) * R.k, t); if (o.hp > 0) tdbCrema(t, o, R.dps, R.dur); }
      if (o.hp > 0 && !gros(o) && !(o.alcaT > tdb.time)) { o.alcaT = tdb.time + R.torna; tdbPermet(() => tdbHold(o, R.alca)); tdbRestart(o.el, "fh-vol"); tdbLater(R.alca * 0.8, () => { if (tdbLive() && o.hp > 0) o.dist = Math.max(0, o.dist - R.arrere * ab(t)); }); } }
    if (tdbFxOn()) { const [x, y] = tdbS(q.x, q.y); q.el.setAttribute("transform", `translate(${F(x)} ${F(y)})`); }
  });

  // ---- Gòlem de ferralla: cada peça, un atac més
  const peces = t => { const G = TD_DEFENDERS.golemferralla.golem, n = Math.max(G.menja.filter(v => (t.menjades || 0) >= v).length, Math.min(5, Math.floor(tdb.wave / G.ona))); if (n !== t.peces) { const nou = t.peces != null && n > t.peces; t.peces = n; t.svg?.setAttribute("data-n", n); if (nou) { tdbRestart(t.svg, "munta"); tdbSay(t, ["", "l'altre puny!", "la caldera!", "les rodes!", "les xemeneies!", "sencer!"][n], TD_GLOW.prg); } } else if (t.svg && t.svg.getAttribute("data-n") !== `${n}`) t.svg.setAttribute("data-n", n); return n; };
  function golem(t, e) {
    const G = K(t), n = peces(t), [x, y] = tdbTPos(t); tdbRestart(t.svg, t.shots % 2 && n ? "colpd" : "colpe");
    const puny = (o, k) => tdbLater(0.18, () => { if (!tdbLive() || !(o.hp > 0)) return; const c = tdbPos(o), [sx, sy] = tdbS(...c); tdbGz("fh-puny", sx, sy - 14, `<g class="pu"><g transform="scale(1.5) translate(-104 -90)"><path d="M88 74H118L122 98Q120 107 110 107H92Q84 106 85 96Z" fill="#8a5a34" stroke="#ffd0a0" stroke-width="3" stroke-linejoin="round"/><path d="M90 77H100L97 104H92Q87 103 88 96Z" fill="#d08a50"/><path d="M96 107V96M105 107V95M113 106V95" stroke="#5a2a10" stroke-width="2.4" stroke-linecap="round"/></g></g>`, 480); tdbLater(0.1, () => { if (!tdbLive()) return; tdbBurst("brases", sx, sy, G.radius, "#ffb03a"); for (const q of prop(...c, G.radius)) tdbDamage(q, tdbDm(t) * k * (q === o ? 1 : G.side), t, q === o); }); });
    puny(e, 1); if (n >= 1) { const L = tdbReal(t).filter(o => o !== e); puny(L.length ? L[(t.shots * 3) % L.length] : e, G.puny); }
    if (n >= 2 && t.shots % 2) { const [sx, sy] = tdbS(x, y); tdbGz("fh-caldera", sx, sy, `<circle r="235" fill="#ff5a1e" fill-opacity=".16" stroke="#ffb03a" stroke-width="12"/>`, 620, "tdb-lines"); for (const o of prop(x, y, 235)) { tdbDamage(o, tdbDm(t) * G.flama, t); if (o.hp > 0) tdbCrema(t, o, G.dps, G.dur); } }
    if (n >= 3 && !(t.shots % 2)) { const c = tdbPos(e), a = Math.atan2(c[1] - y, c[0] - x), len = 620, toc = new Set(), [sx, sy] = tdbS(x, y); tdbGz("fh-roda", sx, sy - 20, `<g transform="rotate(${F(a * 57.2958)})"><g class="va" style="--l:${len}px"><g class="gi">${TD_ART.golemferralla.proj}</g></g></g>`, 760); for (let i = 1; i <= 10; i++) tdbLater(i * 0.066, () => { if (!tdbLive()) return; for (const o of prop(x + Math.cos(a) * len * i / 10, y + Math.sin(a) * len * i / 10, 58)) if (!toc.has(o)) { toc.add(o); tdbDamage(o, tdbDm(t) * G.roda, t); } }); }
    if (n >= 4 && t.shots % 3 === 0) { const L = tdbReal(t); for (let i = 0; i < 3 && L.length; i++) { const p = tir(t, L[Math.floor(i * L.length / 3)], G.obus, { html: TD_ART.golemferralla.obus }); p.onHit = (q, o) => esguita(q, o, G.radius, G.side, t, "#ff7a3a"); } }
    if (n >= 5 && t.shots % 4 === 0) tdbLater(0.3, () => { if (!tdbLive() || !viva(t)) return; const c = tdbPos(e), a = Math.atan2(c[1] - y, c[0] - x), len = 900, [sx, sy] = tdbS(x, y); tdbGz("fh-laser", sx, sy - 46, `<g transform="rotate(${F(a * 57.2958)})"><path d="M20 0H${len}" stroke="#ff4a1e" stroke-width="34" opacity=".35" stroke-linecap="round"/><path d="M20 0H${len}" stroke="#ffe27a" stroke-width="13" stroke-linecap="round"/><path d="M20 0H${len}" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`, 520); for (const o of vives()) { const [u, v] = tdbPos(o), s = (u - x) * Math.cos(a) + (v - y) * Math.sin(a); if (s > 0 && s < len && Math.abs((u - x) * Math.sin(a) - (v - y) * Math.cos(a)) < 46) tdbDamage(o, tdbDm(t) * G.laser, t, true); } });
  }

  // ---- La Gran Campana: cinc tocs, cada un més fort; el cinqué ho para tot
  function toca(t) {
    const C = K(t), i = t.toc = ((t.toc ?? -1) + 1) % 5, [x, y] = tdbTPos(t), [sx, sy] = tdbS(x, y), fort = i === 4; t.svg?.style.setProperty("--toc", F(0.6 + i * 0.25)); tdbRestart(t.svg, "toca");
    tdbLater(0.16, () => { if (!tdbLive() || !viva(t)) return; tdbGz("fh-ona", sx, sy, `<circle r="1700" fill="none" stroke="${fort ? "#ffd25a" : "#bfeaff"}" stroke-width="${10 + i * 7}"/>${fort ? `<circle r="1520" fill="none" stroke="#ff7a2e" stroke-width="16"/>` : ""}`, 1050, "tdb-lines"); if (fort && tdbFxOn()) { tdbShakeMap?.(5, 320); tdbSay(t, "DONG!", "#ffd25a"); }
      for (const o of vives()) tdbLater(tdbDistTo(o, x, y) / C.v, () => { if (!tdbLive() || !(o.hp > 0)) return; tdbDamage(o, tdbDm(t) * C.k[i], t, fort); if (fort && o.hp > 0) tdbPermet(() => tdbHold(o, C.para * ab(t))); }); });
  }

  // ---- Esfinx de foc: la pregunta a la més forta
  function pregunta(t, dt) {
    const E = K(t); if ((t.enT = (t.enT ?? E.cada * 0.5) - dt) > 0) return; const e = tdbReal(t).filter(o => !o.def.fake).sort((a, b) => b.hp - a.hp)[0]; if (!e) return; t.enT = E.cada; tdbRestart(t.svg, "pregunta"); const falla = Math.random() < E.falla, [x, y] = tdbHead(e);
    tdbGz("fh-enigma", x, y - e.size * 0.5 - 20, `<g class="bo"><path d="M0 -62L48 -14L0 34L-48 -14Z" fill="#5a1206" stroke="#ffe27a" stroke-width="7" stroke-linejoin="round"/><text class="q" y="8" font-size="60" font-weight="900" text-anchor="middle" fill="#ffe27a">?</text><path class="r" d="${falla ? "M-17 -31L17 3M17 -31L-17 3" : "M-20 -14L-6 1L21 -31"}" fill="none" stroke="${falla ? "#ff6a4a" : "#6affb8"}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>`, 1500);
    tdbLater(0.85, () => { if (!tdbLive() || !(e.hp > 0)) return; const [a, b] = tdbHead(e); tdbBurst("brases", a, b, falla ? 90 : 50, falla ? "#ff5a1e" : "#ffb03a"); if (falla && !gros(e)) { tdbGz("fh-cendra", a, b, Array.from({ length: 12 }, (_, i) => `<circle class="ce" style="--x:${(i * 41 % 100) - 50}px;--y:${-40 - i * 29 % 60}px" cx="${(i % 4) * 14 - 21}" cy="${Math.floor(i / 4) * 16 - 16}" r="${6 + i % 3 * 2}" fill="${i % 3 ? "#5a4a52" : "#ff8a3a"}"/>`).join(""), 900); tdbDamage(e, e.hp * 60 + 1, t, true); } else tdbDamage(e, tdbDm(t) * E.mult * ab(t) * (falla ? 1 : 0.5), t, true); });
  }

  // ---- Boca de lava: es beu la calor, la torna de colp i, de tant en tant, se n'engul una
  function beu(t, dt) {
    const B = K(t), c = tdbTPos(t); t.brasa ??= 0; for (const o of torres()) if (o.cal > (o === t ? 0 : 0.3) && !(o.calPara > 0) && (o === t || D(tdbTPos(o), c) <= B.beu)) { const q = Math.min(o.cal, B.xucla * dt); o.cal -= q; t.brasa += q * 0.55; } if (tdb.enemies.length) t.brasa += B.sola * dt; t.brasa = Math.min(1, t.brasa);
    const k = Math.round(t.brasa * 10) / 10; if (k !== t.brasaK) { t.brasaK = k; t.svg?.style.setProperty("--brasa", k); }
    if (t.brasa >= 1) { const L = tdbForjaPunts(t).filter(({ P, d }) => vives().some(o => tdbP(o) === P && o.dist < d && o.dist > d - 60 - B.len)); if (L.length) { t.brasa = 0; tdbRestart(t.svg, "escup"); tdbSay(t, "glup… PUAJ!", "#ffb03a"); for (const { P, d } of L) { const b = d - 60, a = Math.max(0, b - B.len); tdbForjaFoc(t, P, (a + b) / 2, { len: b - a, dur: B.dur, dps: B.dps, slow: B.slow, lava: true, corre: true }); (tdb.dolls5 ||= []).push({ t, P, d: b, b, a, toc: new Set() }); } } }
    if ((t.enT = (t.enT ?? B.engol * 0.6) - dt) > 0) return; const e = tdbReal(t).filter(o => !gros(o) && !o.def.fake).sort((a, b) => b.dist - a.dist)[0]; if (!e) return; t.enT = B.engol; tdbRestart(t.svg, "engul"); const [x, y] = tdbHead(e); tdbPermet(() => tdbHold(e, 0.5)); tdbGz("fh-engul", x, y, `<g class="cb">${TD_ART.bocalava.cap}</g>`, 920); tdbLater(0.36, () => { if (tdbLive() && e.hp > 0) tdbDamage(e, e.hp * 60 + 1, t, true); });
  }
  tdbForjaLlista("dolls5", (q, dt) => { const B = K(q.t); q.d -= dt * B.len / 1.1; for (const o of vives()) if (tdbP(o) === q.P && o.dist >= q.d - 20 && o.dist <= q.b + 20 && !q.toc.has(o)) { q.toc.add(o); tdbDamage(o, tdbDm(q.t) * B.mult * ab(q.t), q.t, true); } return q.d <= q.a; });

  // ---- Zepelí explorador: apunta les que li passen per davall
  function apunta(t, dt) { const Z = K(t); if ((t.zeT = (t.zeT || 0) - dt) > 0) return; t.zeT = 0.25; const v = Z.mes * ab(t); for (const o of prop(...tdbTPos(t), Z.baix)) { const nova = !(o.vulnT > 0); if (nova || o.vuln <= v) { o.vuln = v; o.vulnT = Math.max(o.vulnT || 0, Z.dura); } if (nova && tdbFxOn()) tdbTellE(o, "apuntada", "#ffd090"); } }

  // ---- Basilisc: pedra. Reben més, tapen el pas i, en trencar-se, ferixen les del voltant
  function mira(t, dt) {
    const B = K(t); if ((t.peT = (t.peT ?? B.cada * 0.5) - dt) > 0) return; const L = tdbReal(t).filter(o => !(tdb.pedres5 || []).some(q => q.e === o)).sort((a, b) => b.dist - a.dist).slice(0, B.n); if (!L.length) return; t.peT = B.cada; tdbRestart(t.svg, "mira"); const [sx, sy] = tdbS(...tdbTPos(t));
    for (const e of L) { const [x, y] = tdbHead(e), dur = B.dur * ab(t) * (gros(e) ? 1 / 3 : 1), g = el("g", { class: "fh-pedra" }, $("tdb-over")); tdbGz("fh-mirada", 0, 0, `<path d="M${F(sx)} ${F(sy - 62)}L${F(x)} ${F(y)}" stroke="#ffe27a" stroke-width="16" opacity=".35" stroke-linecap="round"/><path d="M${F(sx)} ${F(sy - 62)}L${F(x)} ${F(y)}" stroke="#fff6d0" stroke-width="5" stroke-linecap="round"/>`, 420); g.innerHTML = `<g class="pd">${TD_ART.basilisc.pedra}</g>`; (tdb.pedres5 ||= []).push({ t, e, el: g, fins: tdb.time + dur, espera: new WeakMap() }); }
  }
  tdbForjaLlista("pedres5", (q, dt) => { const { t, e } = q, B = K(t), fi = tdb.time >= q.fins || !(e.hp > 0);
    if (!fi) { tdbPermet(() => { e.stunT = Math.max(e.stunT, 0.12); if (!(e.vulnT > 0) || e.vuln <= B.mes) { e.vuln = B.mes; e.vulnT = Math.max(e.vulnT || 0, 0.2); } for (const o of vives()) if (o !== e && tdbP(o) === tdbP(e) && o.dist < e.dist && o.dist > e.dist - B.tapa && !gros(o)) { const k = q.espera.get(o) || 0; if (k < B.para) { q.espera.set(o, k + dt); o.stunT = Math.max(o.stunT, 0.12); } } }); if (tdbFxOn()) { const [x, y] = tdbHead(e); q.el.setAttribute("transform", `translate(${F(x)} ${F(y)}) scale(${F(Math.max(0.6, e.size / 82))})`); } return; }
    const c = tdbPos(e), [x, y] = tdbS(...c); tdbGz("fh-trenca", x, y - 20, Array.from({ length: 8 }, (_, i) => { const a = i * 0.785 + 0.3; return `<path class="tr" style="--x:${F(Math.cos(a) * 92)}px;--y:${F(Math.sin(a) * 66)}px" d="M-13 8L-7 -13L11 -9L14 9Z" fill="${i % 2 ? "#7a7484" : "#a8a4b4"}" stroke="#e0dcea" stroke-width="2.5" stroke-linejoin="round"/>`; }).join(""), 620); for (const o of prop(...c, B.radius)) tdbDamage(o, tdbDm(t) * B.mult * (o === e ? 1 : B.side) * ab(t), t); return true; });

  // ---- Jardí de nèctar: el bassal, les campanes d'espines i la flor braser (el pol·len és l'aura)
  tdbForjaLlista("espines5", (q, dt) => { const t = q.t, J = K(t); if (q.k !== t.fmK) return true; let toca = false; for (const o of vives()) if (tdbP(o) === q.P && Math.abs(o.dist - q.d) <= J.prop && !((q.toc.get(o) || 0) > tdb.time)) { q.toc.set(o, tdb.time + J.cada); tdbDamage(o, tdbDm(t) * J.punxa, t); toca = true; } if (toca) tdbRestart(q.el.firstChild, "punxa"); });
  function planta(t) { const L = tdbForjaPunts(t); if (t.fhPosa === t.fmK) return; t.fhPosa = t.fmK; for (const { P, d } of L) { const [x, y] = tdbS(...P.at(d)), [nx, ny] = tdbForjaNormal(P, d), g = el("g", { class: "fh-espines", transform: `translate(${F(x)} ${F(y)})` }, $("tdb-lines")), ca = s => `<g transform="translate(${F(nx * 54 * s)} ${F(ny * 54 * s + 14)}) scale(${s * (nx < 0 ? -1 : 1) > 0 ? -1.9 : 1.9} 1.9)">${TD_ART.jardinectar.campaneta}</g>`; g.innerHTML = `<g>${ny > 0 ? ca(-1) + ca(1) : ca(1) + ca(-1)}</g>`; (tdb.espines5 ||= []).push({ t, P, d, k: t.fmK, el: g, toc: new WeakMap() }); } }
  const bassal = t => { const J = K(t), k = Math.round(Math.min(1, (t.nectar || 0) / 60) * 10) / 10; if (k !== t.necK) { t.necK = k; t.svg?.style.setProperty("--nectar", k); } };

  tdbSistema({ nom: "forjamh", ...cau((t, e, c) => { const d = TD_DEFENDERS[t.id];
    if (d.golem) { t.menjades = (t.menjades || 0) + (gros(e) ? 5 : 1); if (tdbFxOn() && !((t.meT || 0) > tdb.time)) { t.meT = tdb.time + 0.3; const [x, y] = tdbHead(e), [a, b] = tdbS(...tdbTPos(t)); tdbGz("fj-xucla", a, b - 20, `<g style="--x:${F(x - a)}px;--y:${F(y - b + 20)}px" class="tros"><g>${TD_ART.golemferralla.proj}</g></g>`, 420); } }
    if (d.jardi) { const J = d.jardi; t.nectar = Math.min(J.max, (t.nectar || 0) + J.gota); if (!((t.brT || 0) > tdb.time)) { t.brT = tdb.time + 0.8; tdbForjaFoc(t, tdbP(e), e.dist, J.brasa); } } }),
    acabada: () => { for (const t of torres()) { const J = TD_DEFENDERS[t.id].jardi; if (!J || !t.nectar) continue; const m = Math.round(t.nectar * J.interes * ab(t)); t.nectar = 0; tdb.mana += m; tdbRestart(t.svg, "collita"); const [x, y] = tdbS(...tdbTPos(t)); tdbNumber(x, y - 110, `+${m} maná`, "#ffd23f", true); } } });

  tdRols({
    tempesta: { viu: t => { if (!t.rem || !tdb.remolins?.includes(t.rem)) solta(t); }, dispara(t, e) { const R = K(t); tir(t, e, 1).onHit = (p, o) => esguita(p, o, R.esquit, R.side, t, "#ff7a3a", q => tdbCrema(t, q, R.dps, 2)); } },
    golem: { viu: t => { peces(t); }, dispara: golem },
    campana: { dispara: toca },
    esfinx: { viu: (t, d, dt) => pregunta(t, dt), dispara(t, e) { const E = K(t); tir(t, e, 1).onHit = (p, o) => esguita(p, o, E.radius, E.side, t, "#ff7a3a", q => tdbCrema(t, q, E.dps, E.dur)); } },
    boca: { viu: (t, d, dt) => beu(t, dt), dispara(t, e) { const B = K(t); tir(t, e, 1).onHit = (p, o) => esguita(p, o, B.radius, B.side, t, "#ff5a1e"); } },
    zepeli: { viu: (t, d, dt) => apunta(t, dt), dispara(t, e) { const Z = K(t); tir(t, e, 1).onHit = (p, o) => esguita(p, o, Z.radius, Z.side, t, "#ffb03a", q => tdbCrema(t, q, Z.dps, Z.dur)); } },
    basilisc: { viu: (t, d, dt) => mira(t, dt), dispara(t, e) { const B = K(t); tir(t, e, 1).onHit = (p, o) => esguita(p, o, B.esquit, B.side, t, "#ffe27a"); } },
    jardi: { viu: t => { planta(t); bassal(t); }, dispara(t, e) { const J = K(t); tir(t, e, 1).onHit = (p, o) => esguita(p, o, J.radius, J.side, t, "#ffc83a"); } },
  });
}
