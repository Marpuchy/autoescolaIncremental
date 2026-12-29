// ===== ESTUDI: COMBAT · la Forja (planeta 5): el Calor, les criatures, les distraccions i els fons del món 1 (l'ordre dels <script> importa) =====
// S'enganxa als registres de sempre: tdbSistema (07b), tdRols (05b), TDB_FONS (25) i TDB_LLUMS (29). Res actiu durant l'onada (norma de Marc).
let tdbForjaFoc = null, tdbForjaLlista = null, tdbForjaPunts = null, tdbForjaNormal = null; // (els trossos de camí que cremen, de 31; i les llistes de coses al mapa, de 35)
let tdbForjaAprop = null; // (e): el tram del camí on és passa prop de la lava
let tdbForjaKit = null; // el que comparteixen els fons de la Forja: la lava, els buits calents i el kit que esquiva lava, encluses i cor (el fan servir 32 i 33)
if (tdForjaOn()) {
  // ---- el Calor (món 1): prop de la lava les criatures disparen més de pressa, però es calfen i han de descansar
  // r: fins on arriba la calor · ritme: com disparen de més · puja: per segon disparant (1 = al límit) · baixa: per segon quan no · para: quant descansen
  const C = { r: 185, ritme: 1.5, puja: 1 / 9, baixa: 1 / 5, para: 2.6 };
  const mon = () => tdb.world.base || tdb.world, seg = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(a[0] + dx * t - x, a[1] + dy * t - y); };
  const aLava = (x, y, W) => (W.lava || []).reduce((m, L) => { for (let i = 1; i < L.length; i++) m = Math.min(m, seg(x, y, L[i - 1], L[i])); return m; }, 1e9);
  const buitCalent = (i, W) => { const S = tdb.world.slots[i]; return !!S && ((W._cal ||= {})[S] ??= aLava(S[0], S[1], W) < C.r); };
  const torres = () => Object.values(tdb.towers);
  // el rogle de davall: s'encén a mesura que es calfa; i el fum de quan s'ha passat
  function pinta(t) {
    const n = Math.round((t.cal || 0) * 8) / 8, k = t.calPara > 0 ? "p" : n ? String(n) : "";
    if (t.calK === k || !t.el) return; t.calK = k; let g = t.el.querySelector(".tdb-calor");
    if (!k) return g?.remove();
    if (!g) { t.el.insertAdjacentHTML("afterbegin", `<g class="tdb-calor"><ellipse cy="34" rx="60" ry="21" fill="#ff5a1e"/><ellipse cy="34" rx="60" ry="21" fill="none" stroke="#ffd25a" stroke-width="3"/></g>`); g = t.el.querySelector(".tdb-calor"); }
    g.style.opacity = k === "p" ? 1 : 0.15 + n * 0.75; t.el.classList.toggle("cremada", k === "p"); t.el.querySelector(".tdb-fumera")?.remove();
    if (k === "p") t.el.insertAdjacentHTML("beforeend", `<g class="tdb-fumera">${[[-24, 0], [2, 0.35], [24, 0.7]].map(([x, d]) => `<circle cx="${x}" cy="-44" r="13" fill="#e8dcd8" style="animation-delay:calc(${-d * 1.4}s / var(--tv, 1))"/>`).join("")}</g>`);
  }
  tdbSistema(
    { nom: "calor", quan: W => W.lava || tdb.calfades, tir: t => { t.tirAt = tdb.time; }, tick: (dt, W) => {
      const fresca = tdb.fresca ??= Math.min(0.8, tdArtBonus("calor")); // (les Branquies i la Corona de brases)
      for (const t of torres()) {
        const calent = !!W.lava && buitCalent(t.slot, W);
        if (TD_DEFENDERS[t.id].nocalor) { t.cal = 0; t.calPara = 0; t.calR = calent ? C.ritme : 1; } // (les formes de tipus magma: la calor les accelera i no les para)
        else if (t.calPara > 0) { t.calR = 1; if ((t.calPara -= dt) <= 0 || !tdbFree(t)) { t.calPara = 0; t.cal = 0; } }
        else { t.calR = calent ? C.ritme : 1; t.cal = Math.max(0, Math.min(1, (t.cal || 0) + (calent && tdb.time - (t.tirAt ?? -9) < 1.4 ? C.puja * (1 - fresca) : -C.baixa) * dt));
          if (t.cal >= 1 && tdbFree(t)) { t.calPara = C.para; t.sleepT = Math.max(t.sleepT || 0, C.para); if (tdbFxOn()) { const [x, y] = tdbS(...tdbTPos(t)); tdbNumber(x, y - 78, "fsss", "#ffd8c0"); } } }
        pinta(t);
      } } },
    // ---- el que fan les distraccions i el que deixen les criatures
    { nom: "forja", tick: dt => { if (tdb.cues?.length) cues(); if (tdb.lliris) lliris(); }, velocitat: e => (e.empT > tdb.time ? e.empK : 1) * (e.cafT > tdb.time ? e.cafK : 1) * (e.def.lavarush && aprop(e) ? e.def.lavarush : 1),
      enemic: (e, d, dt) => {
        if (d.empeny && (e.emT = (e.emT || 0) - dt) <= 0) { e.emT = 0.4; const P = tdbP(e); for (const o of tdb.enemies) if (o !== e && !o.def.empeny && tdbP(o) === P && o.dist > e.dist && o.dist - e.dist < d.empeny.len) { o.empT = tdb.time + 0.55; o.empK = d.empeny.mult; } }
        if (d.cafe && (e.cfT = (e.cfT || 0) + dt) >= d.cafe.every) { e.cfT = 0; const [x, y] = tdbPos(e), [sx, sy] = tdbS(x, y); tdbFx("ring", sx, sy - e.size * 0.4, "#ffb060", d.cafe.radius); tdbTellE(e, d.cafe.txt || "un altre!", "#ffd8a0");
          for (const o of tdb.enemies) if (o.hp > 0 && tdbDistTo(o, x, y) <= d.cafe.radius) { o.cafT = tdb.time + d.cafe.dur; o.cafK = d.cafe.mult; } }
        if (d.segonpla) { if (e.spFins > tdb.time) return; if (e.guarded) { e.guarded = 0; e.el?.classList.remove("segonpla"); } if ((e.spT = (e.spT || 0) + dt) >= d.segonpla.every) { e.spT = 0; e.spFins = tdb.time + d.segonpla.dur; e.guarded = d.segonpla.k; e.el?.classList.add("segonpla"); tdbTellE(e, "minimitzat", "#c8ceff"); } }
        if (d.crosta) { if (e.crN == null) crosta(e, d); else if (!e.guarded && (e.crT = (e.crT || 0) + dt) >= d.crosta.every) crosta(e, d); }
        if (d.closca) { if (e.clFins) { if (e.clFins <= tdb.time) { e.clFins = -1; e.guarded = 0; e.el?.classList.remove("amagada"); } } else if (e.hp <= e.maxHp * d.closca.at) { e.clFins = tdb.time + d.closca.dur; e.guarded = d.closca.k; e.el?.classList.add("amagada"); } }
        if (d.nuvol && (e.nuT = (e.nuT || 0) + dt) >= d.nuvol.every) { e.nuT = 0; const L = tdbNearT(e, d.nuvol.radius); if (!L.length) return; const [sx, sy] = tdbS(...tdbPos(e)); tdbBurst("brases", sx, sy - e.size * 0.4, d.nuvol.radius * 0.8, "#ff7a3a"); tdb.calfades = true;
          for (const t of L) if (!(t.calPara > 0)) t.cal = Math.min(1, (t.cal || 0) + d.nuvol.cal); }
      },
      mort: e => {
        if (e.def.aboca) { const [x, y] = tdbPos(e), A = e.def.aboca; tdbBurst("brases", ...tdbS(x, y - 20), 90, "#ff7a3a"); tdb.calfades = true; for (const t of torres()) { const [a, b] = tdbTPos(t); if (!(t.calPara > 0) && Math.hypot(a - x, b - y) <= A.radius) t.cal = Math.min(1, (t.cal || 0) + A.cal); } }
        if (!tdb.lliris) return; const [x, y] = tdbPos(e); for (const t of torres()) { const L = TD_DEFENDERS[t.id].lliri; if (L && Math.hypot(...tdbTPos(t).map((v, i) => v - [x, y][i])) <= L.radius) { t.obert = tdb.time + L.dur * Math.min(1.5, t.stats.ability); if (!t.obertC) { t.obertC = true; t.svg?.classList.add("obert"); } } } } },
  );
  // els trams del camí que passen prop de la lava (es calcula una vegada per camí)
  const aprop = e => { const P = tdbP(e), W = mon(); if (!W.lava) return false; P.lavaT ||= Array.from({ length: Math.ceil(P.total / 40) + 1 }, (_, i) => aLava(...P.at(Math.min(P.total, i * 40)), W) < C.r); return P.lavaT[Math.round(e.dist / 40)]; };
  tdbForjaAprop = aprop;
  // la crosta: para un 60 % del mal i es trenca a colps (els compta tdbHitFlash, que només salta amb un colp de veres)
  function crosta(e, d) { e.crN = d.crosta.hits; e.crT = 0; e.guarded = d.crosta.k; e.el?.classList.remove("nua"); }
  { const abans = tdbDamage; tdbDamage = function (e, amount, src, big, tick) { const viva = e.crN > 0 && e.guarded && !tick && amount > 0 && e.hp > 0; abans.apply(this, arguments);
    if (viva && e.hp > 0 && --e.crN <= 0) { e.guarded = 0; e.crT = 0; e.el?.classList.add("nua"); const [x, y] = tdbS(...tdbPos(e)); tdbNumber(x, y - e.size, "crac!", "#ffe27a", true); tdbBurst("gelcrac", x, y - e.size * 0.45, 70, "#6a5e66"); } }; }

  // ---- les criatures
  const ultim = () => tdb.projs[tdb.projs.length - 1], crema = e => e.dotT > 0 && e.dotEl === "foc";
  function lliris() { let hi = false; for (const t of torres()) if (TD_DEFENDERS[t.id].lliri) { hi = true; if (t.obertC && !(t.obert > tdb.time)) { t.obertC = false; t.svg?.classList.remove("obert"); } } if (!hi) tdb.lliris = false; }
  // les cues que la Sargantana ha deixat al camí
  function cues() {
    for (const q of [...tdb.cues]) {
      const o = tdb.time > q.fins ? null : tdb.enemies.find(k => k.hp > 0 && k.uid !== q.de && tdbP(k) === q.P && Math.abs(k.dist - q.d) < 26 && tdbSeeable(k) && !k.def.pile);
      if (!o && tdb.time <= q.fins && tdb.towers[q.t.slot] === q.t) continue;
      if (o) { const K = TD_DEFENDERS.sarglava.cuasolta; tdbDamage(o, q.dmg, q.t); o.stunT = Math.max(o.stunT, o.def.boss || o.def.giant ? K.boss : K.hold); }
      q.el.classList.add("fora"); tdbT(() => q.el.remove(), 300); tdb.cues = tdb.cues.filter(x => x !== q);
    }
  }
  tdRolsTir({
    // Paràbola solar: un raig més per cada distracció que té a l'abast
    focus(t, e) { const F = TD_DEFENDERS.parabola.focus, n = Math.min(F.max, tdbInRange(t).length - 1); tdbProjectile(t, e, t.stats.dmg * (1 + Math.max(0, n) * F.per), { from: tdbPc(t, 1) }); ultim().scale *= 0.9 + Math.max(0, n) * 0.08; tdbRestart(t.svg, "focus"); },
    // Compilador en calent: 0, 1, 0, 1… Els uns cremen
    roent(t, e) { const R = TD_DEFENDERS.compcalent.roent, k = (t.shots - 1) % 2; tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, 2, k), html: TD_ART.compcalent.projs[k] }); if (k) ultim().onHit = (p, o) => tdbCrema(t, o, R.dps, R.dur); },
    // Soldador: la gota unix la distracció amb la de més a prop
    solda(t, e) { const S = TD_DEFENDERS.soldador.solda; tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, 1) });
      ultim().onHit = (p, o) => { const [x, y] = tdbPos(o), q = tdb.enemies.filter(k => k !== o && tdbVisible(k) && !k.def.pile && tdbDistTo(k, x, y) <= S.radius).sort((a, b) => tdbDistTo(a, x, y) - tdbDistTo(b, x, y))[0]; if (!q) return;
        if (tdbFxOn()) { const [a, b] = tdbS(x, y - o.size * 0.4), [c, d] = tdbS(tdbPos(q)[0], tdbPos(q)[1] - q.size * 0.4), g = el("g", { class: "tdb-solda" }, $("tdb-fx")); g.innerHTML = `<path d="M${a} ${b}L${c} ${d}" stroke="#ff9a2e" stroke-width="11" opacity="0.45" stroke-linecap="round"/><path d="M${a} ${b}L${c} ${d}" stroke="#e8f0f4" stroke-width="4.6" stroke-linecap="round"/><circle cx="${c}" cy="${d}" r="8" fill="#e8f0f4"/>`; tdbT(() => g.remove(), 420); }
        tdbDamage(q, p.dmg * S.k, t); }; },
    // Porta NOT tèrmica: si no crema, la deixa cremant; si ja crema, la nega
    nega(t, e) { const K = TD_DEFENDERS.portanot.nega; tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, 1) }); ultim().onHit = (p, o) => { if (crema(o)) { p.dmg *= K.mult; tdbTellE(o, "¬", TD_GLOW.dad); } else tdbCrema(t, o, K.dps, K.dur); }; },
    // Violeta del Teide: una bola de màgia de cada flor, a una distracció distinta si pot ser
    orbes(t, e) { const n = TD_DEFENDERS.violeta.orbes.n, L = [e, ...tdbInRange(t).filter(o => o !== e && !o.def.pile).sort((a, b) => b.dist - a.dist)]; tdbRestart(t.svg, "magia");
      for (let k = 0; k < n; k++) tdbProjectile(t, L[k % L.length], t.stats.dmg, { from: tdbPc(t, n, k, 1), html: TD_ART.violeta.projs[k] }); },
    // Mostra de cendra: el tub es trenca i fa un nuvolet
    cendra(t, e) { const K = TD_DEFENDERS.mostracendra.cendra; tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, 3) });
      ultim().onHit = (p, o) => { const [x, y] = tdbPos(o); tdbBurst("cendra", ...tdbS(x, y - o.size * 0.35), K.radius, "#b9b0b8"); for (const k of tdb.enemies) if (k.hp > 0 && tdbDistTo(k, x, y) <= K.radius) tdbSlow(k, K.slow, K.dur * Math.min(1.5, t.stats.ability)); }; },
    // Sargantana de lava: la cua pega i es queda al camí
    cuasolta(t, e) { const K = TD_DEFENDERS.sarglava.cuasolta; tdbProjectile(t, e, t.stats.dmg, { from: tdbPc(t, 1) });
      ultim().onHit = (p, o) => { const P = tdbP(o), d = o.dist, [x, y] = tdbS(...P.at(d)), g = el("g", { class: "tdb-cua", transform: `translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(1.5)` }, $("tdb-lines")); g.innerHTML = TD_ART.sarglava.proj;
        (tdb.cues ||= []).push({ P, d, de: o.uid, t, dmg: p.dmg * K.k, fins: tdb.time + K.dur, el: g }); { const M = tdb.cues.filter(q => q.t === t); if (M.length > K.max) M[0].fins = 0; } }; },
  });
  tdRols({ lliri: { viu: t => { tdb.lliris = true; if (t.obertC && !t.svg?.classList.contains("obert")) t.svg?.classList.add("obert"); },
    dispara(t, e) { const L = TD_DEFENDERS.lliri.lliri; tdbProjectile(t, e, t.stats.dmg * (t.obertC ? L.mult : 1), { from: tdbPc(t, 4) }); ultim().scale *= t.obertC ? 1.25 : 0.8; } } });

  // ---- els fons. La lava i els buits calents, iguals als dos; el lloc, distint
  const lava = (K, L, vora, w = 62) => { const corba = p => { let q = `M${p[0].join(" ")}`; for (let i = 1; i < p.length - 1; i++) q += `Q${p[i].join(" ")} ${(p[i][0] + p[i + 1][0]) / 2} ${(p[i][1] + p[i + 1][1]) / 2}`; return `${q}L${p.at(-1).join(" ")}`; }, d = L.map(p => (K.world.base || K.world).fons.startsWith("mo") ? "M" + p.map(q => q.join(" ")).join("L") : corba(p)).join(""), at = `d="${d}" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
    return `<path ${at} stroke="${vora}" stroke-width="${w + 34}"/><path ${at} stroke="#5a1408" stroke-width="${w + 12}"/><path class="fj-lava" ${at} stroke="#ff5a1e" stroke-width="${w}"/><path ${at} stroke="#ff9a2e" stroke-width="${w * 0.6}"/><path ${at} stroke="#ffe27a" stroke-width="${w * 0.2}" stroke-dasharray="70 46 24 60"/>${L.map(p => { const [x, y] = p.at(-1); return `<g class="fj-bomb"><circle cx="${x - 9}" cy="${y - 5}" r="8" fill="#ffe27a"/><circle cx="${x + 11}" cy="${y + 7}" r="5" fill="#fff0b0"/></g>`; }).join("")}`; };
  const calents = (K, W) => K.world.slots.filter(([x, y]) => aLava(x, y, W) < C.r).map(([x, y]) => `<g transform="${K.dr(x, y, 34)}"><ellipse rx="76" ry="38" fill="#ff5a1e" opacity="0.2"/><path d="M-70 4L-46 -8L-30 6M70 -2L48 10L30 0M-8 34L4 22L24 30M-20 -34L-4 -24L14 -36" stroke="#ff9a2e" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/></g>`).join("");
  const mida = h => (K, x, y) => [[0, 0, 30], [-46, -14, 22], [46, -14, 22], [0, -h * 0.5, 34], [0, -h, 22]].every(([a, b, m]) => K.fr(x, y, a, b, m)) && aLava(x, y, K.W) > (K.W.ample || 60) / 2 + 65 && aLava(x, y - h * 0.6, K.W) > (K.W.ample || 60) / 2 + 30 && (K.W.encluses || []).every(([a, b]) => Math.hypot(a - x, b - y) > 125) && (!K.W.cor || Math.hypot(K.W.cor[0] - x, K.W.cor[1] - y) > 290);
  const kit = (world, seed) => { const K = tdbGlacKit(world, seed), W = world.base || world; return { ...K, W: { lava: W.lava }, world, posa: (n, art, m, h) => K.drets(n, art, m, (x, y) => mida(h)({ ...K, W }, x, y)) }; };
  tdbForjaKit = { kit, lava, calents, clavill: (L, rnd) => clavill(L, rnd) };
  // 1 · el moll de càrrega: planxes de ferro, vies, muntons de carbó i vagonetes; els canals ixen dels forns de les vores
  TDB_FONS.moll = world => {
    const K = kit(world, 801), W = world.base || world, { lines, rnd, f, pick, vx, vy, vw, vh } = K;
    const planxes = `<path d="${Array.from({ length: Math.ceil(vw / 210) + 3 }, (_, i) => `M${vx - 200 + i * 210} ${vy - 200}v${vh + 400}`).join("")}${Array.from({ length: Math.ceil(vh / 140) + 4 }, (_, i) => `M${vx - 200} ${vy - 200 + i * 140}h${vw + 400}`).join("")}" stroke="#1a161e" stroke-width="7" fill="none"/>`;
    const clau = Array.from({ length: Math.ceil(vw / 210) + 2 }, (_, i) => Array.from({ length: Math.ceil(vh / 140) + 2 }, (_, j) => `M${vx - 186 + i * 210} ${vy - 186 + j * 140}h.1m180 0h.1`).join("")).join("");
    const carbo = () => `${TDB_OMB(56, 14)}<path d="M-54 6L-40 -20L-22 -26L-8 -48L14 -44L26 -26L44 -18L54 6Q0 16 -54 6Z" fill="#17141c"/><path d="M-40 -20L-22 -26L-16 -8ZM-8 -48L14 -44L2 -26ZM26 -26L44 -18L28 -6Z" fill="#3c3644"/><path d="M-20 -4L-6 -14L4 -2ZM10 -14L22 -20L20 -6Z" fill="#2a2630"/>${rnd() < 0.5 ? `<path d="M-10 -22L0 -30L6 -20Z" fill="#ff7a2a"/>` : ""}`;
    const vagoneta = () => { const c = pick(["#8a4a2a", "#6a5a4a", "#7a3a34"]); return `${TDB_OMB(58, 13)}<path d="M-64 8H64" stroke="#8a8494" stroke-width="5"/><circle cx="-28" cy="0" r="12" fill="#1a161e" stroke="#8a8494" stroke-width="4"/><circle cx="28" cy="0" r="12" fill="#1a161e" stroke="#8a8494" stroke-width="4"/><path d="M-46 -52Q-30 -76 -8 -66Q10 -82 30 -66Q42 -64 46 -52Z" fill="#17141c"/><path d="M-54 -54H54L42 -8H-42Z" fill="${c}"/><path d="M-54 -54H54L51 -43H-51Z" fill="#fff" opacity="0.18"/><path d="M-22 -43L-18 -8M22 -43L18 -8" stroke="#1a161e" stroke-width="4" opacity="0.6"/>`; };
    const caixa = () => `${TDB_OMB(38, 10)}<path d="M-34 -48H34V6H-34Z" fill="#6a4a30"/><path d="M-34 -48H34V-38H-34Z" fill="#8a6440"/><path d="M-34 -36L34 4M34 -36L-34 4" stroke="#4a3220" stroke-width="7"/><path d="M-34 -48H34V6H-34Z" fill="none" stroke="#3a2618" stroke-width="5"/>`;
    const fanal = () => `${TDB_OMB(22, 7)}<path d="M-5 5V-84H5V5Z" fill="#4a4452"/><path d="M-20 -84H20L13 -104H-13Z" fill="#5a5464"/><circle class="fj-fanal" cy="-82" r="12" fill="#ffd27a"/>`;
    return `<rect x="-4000" y="-3000" width="10000" height="8000" fill="#28232c"/>${K.plaques(18, ["#2f2933", "#231f28", "#342d36"], [120, 190], [60, 90], 'opacity="0.8"')}${planxes}<path d="${clau}" stroke="#4a4450" stroke-width="8" stroke-linecap="round"/>${lava(K, W.lava || [], "#4a424e")}${calents(K, W)}
      ${lines(116, 'stroke="#000" opacity="0.4" transform="translate(5 10)"')}${lines(104, 'stroke="#15121a"')}${lines(88, 'stroke="#4a3a30" stroke-dasharray="17 15" stroke-linecap="butt"')}${lines(58, 'stroke="#9a94a4"')}${lines(46, 'stroke="#2a222a"')}
      ${K.posa(15, vagoneta, 70, 80)}${K.posa(20, carbo, 64, 50)}${K.posa(13, caixa, 48, 50)}${K.posa(12, fanal, 40, 100)}${K.paret("#4a424e", "#1e1a22", "#0e0c12", true)}`;
  };
  // a l'aire lliure la lava no va recta: ix per un clavill de la terra
  const clavill = (L, rnd) => L.flatMap((p, i) => { const q = L[i + 1]; if (!q) return [p]; const n = Math.max(2, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 62)), h = Math.abs(q[0] - p[0]) > Math.abs(q[1] - p[1]); return Array.from({ length: n }, (_, j) => { const d = j ? (rnd() - 0.5) * 64 : 0; return [Math.round(p[0] + (q[0] - p[0]) * j / n + (h ? 0 : d)), Math.round(p[1] + (q[1] - p[1]) * j / n + (h ? d : 0))]; }); });
  // 1 · el prat de cendra: tot gris, amb els primers brots i les primeres flors al voltant dels clavills
  TDB_FONS.pratcendra = world => {
    const K = kit(world, 901), W = world.base || world, { lines, rnd, f, pick, vx, vy, vw, vh } = K;
    const tronc = () => { const h = 70 + rnd() * 60, s = rnd() < 0.5 ? -1 : 1; return `${TDB_OMB(30, 9)}<path d="M-11 6L-7 ${f(-h)}L2 ${f(-h - 16)}L7 ${f(-h + 4)}L12 6Z" fill="#2c262c"/><path d="M-11 6L-7 ${f(-h)}L-2 ${f(-h - 6)}L-3 6Z" fill="#4c444c"/><path d="M${s * 4} ${f(-h * 0.55)}L${s * 34} ${f(-h * 0.85)}L${s * 32} ${f(-h * 1.05)}" stroke="#2c262c" stroke-width="8" fill="none" stroke-linejoin="round"/>${rnd() < 0.6 ? `<path d="M${-s * 6} ${f(-h * 0.3)}q${-s * 20} -4 ${-s * 22} -20q${s * 20} 2 ${s * 22} 20" fill="#6ab85a"/>` : ""}`; };
    const flor = () => { const c = pick(["#ff6a3a", "#ff9a3a", "#ff5a7a", "#b48cff"]); return Array.from({ length: 3 }, (_, i) => { const x = -22 + i * 21, h = 24 + rnd() * 20; return `<path d="M${x} 4Q${f(x - 3)} ${f(-h * 0.5)} ${x} ${f(-h)}" stroke="#5a9a48" stroke-width="4.6" fill="none"/><path d="M${x} ${f(-h * 0.4)}q13 -2 15 -13q-14 0 -15 13" fill="#6ab85a"/><path d="M${x - 9} ${f(-h - 13)}L${x - 4} ${f(-h - 7)}L${x} ${f(-h - 18)}L${x + 4} ${f(-h - 7)}L${x + 9} ${f(-h - 13)}Q${x + 9} ${f(-h + 3)} ${x} ${f(-h + 4)}Q${x - 9} ${f(-h + 3)} ${x - 9} ${f(-h - 13)}Z" fill="${c}"/>`; }).join(""); };
    const brot = () => `<path d="M0 4V-16" stroke="#5a9a48" stroke-width="5"/><path d="M0 -10Q-17 -10 -19 -24Q-2 -25 0 -10M0 -13Q15 -13 18 -27Q1 -28 0 -13" fill="#7ac866"/>`;
    const pedra = () => `${TDB_OMB(40, 11)}<path d="M-38 6L-30 -22L-8 -36L20 -30L38 -8L40 6Q0 14 -38 6Z" fill="#4a434e"/><path d="M-30 -22L-8 -36L20 -30L4 -16Z" fill="#6e6572"/><path d="M-26 -22L-8 -33L16 -28" stroke="#cfc6cc" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    return `<rect x="-4000" y="-3000" width="10000" height="8000" fill="#7a7178"/>${K.plaques(46, ["#857c83", "#6e656d", "#8f868c"], [140, 240], [44, 80], 'opacity="0.75"')}${K.plaques(14, ["#6c8a5a", "#7a9464"], [60, 120], [28, 44], 'opacity="0.42"')}
      <g fill="#a89fa5" opacity="0.7">${Array.from({ length: 90 }, () => `<circle cx="${f(vx - 100 + rnd() * (vw + 200))}" cy="${f(vy - 60 + rnd() * (vh + 120))}" r="${f(3 + rnd() * 5)}"/>`).join("")}</g>${lava(K, (W.lava || []).map(L => clavill(L, rnd)), "#3a333c", 44)}${calents(K, W)}
      ${lines(116, 'stroke="#000" opacity="0.22" transform="translate(5 9)"')}${lines(104, 'stroke="#4e464e"')}${lines(86, 'stroke="#5e555d"')}${lines(48, 'stroke="#6a6068" opacity="0.8"')}${lines(8, 'stroke="#8a8088" stroke-dasharray="4 38" stroke-linecap="round"')}
      ${K.posa(17, tronc, 60, 110)}${K.posa(13, pedra, 56, 34)}${K.posa(26, flor, 40, 44)}${K.posa(30, brot, 26, 22)}`;
  };
  // la llum: la dels canals; i, fora, la claror roja del nucli que ix per l'horitzó
  if (typeof TDB_LLUMS !== "undefined") Object.assign(TDB_LLUMS, { // (la demostració del grimori no en té)
    801: { cami: 104, fosc: 0.55, to: "12,5,6", decorat: [{ q: ".fj-lava", r: 400, f: 0.6, c: "255,120,48", pas: 170 }, { q: ".fj-fanal", r: 260, f: 0.6, c: "255,196,110" }] },
    901: { cami: 104, fosc: 0.42, to: "24,10,22", cristall: 0.7, llarga: 1.6, cel: [{ u: 1.12, v: 0.1, c: "255,150,96", r: 1.3, f: 0.6 }], decorat: [{ q: ".fj-lava", r: 330, f: 0.5, c: "255,120,48", pas: 170 }] },
  });
}
