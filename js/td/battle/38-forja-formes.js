// ===== ESTUDI: COMBAT · la Forja (planeta 5): les Matrícules de la Glacera, en la forma del nucli (29/12; l'ordre dels <script> importa) =====
// Fins a la fase 3 van com a la Glacera (19-glacera-mh.js). A la 4, cada una té ací el seu tir (TIR) i la seua habilitat (HAB). Les dades, a data-forja-formes.js
if (tdForjaOn()) {
  const gros = o => !!(o.def.boss || o.def.giant), viva = t => tdbLive() && tdb.towers[t.slot] === t, F = v => v.toFixed(1), art = id => TD_ART[id], torres = () => Object.values(tdb.towers);
  const vives = () => tdb.enemies.filter(o => o.hp > 0 && !o.def.pile), prop = (x, y, R) => vives().filter(o => tdbDistTo(o, x, y) <= R), def = t => TD_DEFENDERS[t.id], forma = t => { const d = def(t); return d.forjaMH && d.phase >= 4 ? d : null; };
  const llista = tdbForjaLlista, corre = (html, s) => { const g = el("g", { class: "tdb-reno fj-corre" }, $("tdb-fx")); g.innerHTML = `<g class="rn-in"><g transform="scale(${s}) translate(-60 -96)">${html}</g></g>`; return g; };

  // ---- Cèrber: tres branques. La verda frena, la taronja crema i la lila fa que reben més
  const CAPS = ["#3fdc8a", "#ffb03a", "#c58cff"];
  function branques(t, e, len, k, big) {
    const D = def(t).branques, p0 = tdbP(e), altres = tdb.paths.filter(P => P !== p0 && vives().some(o => tdbP(o) === P)), J = { n: 0, sum: 0 }, toca = [e => tdbSlow(e, D.slow, D.slowDur), e => e.hp > 0 && tdbCrema(t, e, D.dps, D.dur), e => { if (!(e.vulnT > 0) || e.vuln <= D.vuln) { e.vuln = D.vuln; e.vulnT = Math.max(e.vulnT || 0, D.vulnDur); } }];
    CAPS.forEach((c, i) => { const P = i === 1 && altres.length ? altres[t.shots % altres.length] : p0, o = P !== p0 ? vives().filter(q => tdbP(q) === P).sort((a, b) => b.dist - a.dist)[0] : e, d0 = Math.min(P.total - 10, (o ? o.dist : P.total * e.dist / p0.total) + 130 - (i === 2 ? 46 : 0)), dmg = tdbDm(t) * k;
      const R = { t, P, d: d0, end: Math.max(6, d0 - len), side: [-12, 0, 14][i], dmg, hit: new Set(), el: corre(art(t.id).corre(c), 0.62), v: D.speed, fall: D.fall, toca: toca[i] };
      R.done = () => { if (!viva(t)) return; J.sum += [...R.hit].reduce((s, _, n) => s + dmg * Math.max(0.3, D.fall ** n), 0); if (++J.n === 3) tdbGmMerge(t, J.sum, big); }; (tdb.renos ||= []).push(R); });
  }

  // ---- Canó de plasma: el raig encén el camí per on el creua, i la bola es queda on ha pegat
  function plasma(t, e, k, big) {
    const D = def(t).rail; tdbGmRaig(t, e, k, big); tdbNatBoca(t, big ? 1.6 : 1);
    const [sx, sy] = tdbS(...tdbTPos(t)), y0 = sy - 38, [ex, ey] = tdbHead(e), a = Math.atan2(ey - y0, ex - sx), c = Math.cos(a), s = Math.sin(a), W = D.w * (big ? 1.5 : 1) + 12;
    for (const P of tdb.paths) { let i0 = null; for (let d = 0; d <= P.total + 20; d += 20) { const [x, y] = tdbS(...P.at(Math.min(P.total, d))), u = (x - sx) * c + (y - 16 - y0) * s, dins = d <= P.total && u > 40 && Math.abs((x - sx) * s - (y - 16 - y0) * c) <= W; if (dins && i0 == null) i0 = d; if (!dins && i0 != null) { tdbForjaFoc(t, P, (i0 + d - 20) / 2, { len: Math.min(420, d - i0 + 60), dur: D.foc.dur, dps: D.foc.dps }); i0 = null; } } }
  }
  llista("boles5", (q, dt) => { if (tdb.time >= q.fins) return true; if ((q.tic -= dt) > 0) return; q.tic += q.S.cada; for (const o of prop(q.x, q.y, q.S.radius)) tdbDamage(o, tdbDm(q.t) * q.S.k * q.ab, q.t, false); });

  // ---- Mestra dels segells: el segell esclata als 5 s o quan la distracció cau
  function segella(t, o) { if (o.hp <= 0 || o.def.fake || o.sgT) return; const S = def(t).segell; o.sgT = { t, fins: tdb.time + S.dur }; if (tdbFxOn()) o.el?.insertAdjacentHTML("beforeend", `<g class="fj-segell" transform="translate(0 ${F(-o.size * 0.42)}) scale(${F(Math.max(1, o.size / 62))})"><g class="sg">${art(t.id).segell}</g></g>`); }
  function esclata(o) { const { t } = o.sgT, S = def(t).segell; o.sgT = null; o.el?.querySelector(".fj-segell")?.remove(); if (!viva(t) || !S) return; const [x, y] = tdbPos(o), [hx, hy] = tdbHead(o); tdbBurst("brases", hx, hy, S.radius, "#ff4a3a");
    tdbGz("fj-lacre", hx, hy, Array.from({ length: 7 }, (_, i) => { const a = i * 0.9 + 0.3; return `<path class="la" style="--dx:${F(Math.cos(a) * 66)}px;--dy:${F(Math.sin(a) * 50)}px" d="M-7 -5L4 -8L8 3L-2 8Z" fill="${i % 2 ? "#c8201e" : "#8a0e14"}" stroke="#ffb0a0" stroke-width="1.4"/>`; }).join(""), 620); for (const q of prop(x, y, S.radius)) tdbDamage(q, tdbDm(t) * S.mult * Math.min(1.5, t.stats.ability), t, q === o); }
  const fitxa = (t, o, k, from) => { tdbGmFitxa(t, o, k, from); tdbLast().onHit = (p, q) => segella(t, q); };
  tdbSistema({ nom: "segells", enemic: e => { if (e.sgT && e.sgT.fins <= tdb.time) esclata(e); }, mort: e => { if (e.sgT) esclata(e); } });

  // ---- Drac de Sant Jordi: on cau la sang, un roser que s'enfila per la vora del camí
  function roser(t, P, d, R, ab) {
    const a = Math.max(20, d - R.len / 2), b = Math.min(P.total - 20, a + R.len), g = el("g", { class: "fj-roser" }, $("tdb-lines")), A = art(t.id), L = s => Array.from({ length: Math.ceil((b - a) / 13) + 1 }, (_, i) => { const u = Math.min(b, a + i * 13), [x, y] = tdbS(...P.at(u)), [nx, ny] = tdbForjaNormal(P, u), k = s * (26 + 12 * Math.sin(i * 0.9)); return [x + nx * k, y + ny * k]; }), dib = s => { const p = L(s); return `<polyline points="${p.map(q => q.map(F).join(",")).join(" ")}" pathLength="1" class="ti" fill="none" stroke="#1c4a22" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${p.map(q => q.map(F).join(",")).join(" ")}" pathLength="1" class="ti" fill="none" stroke="#4a9a3a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${p.map(([x, y], i) => i % 2 ? `<path class="es" d="M${F(x - 4)} ${F(y)}L${F(x + (i % 4 - 2) * 3)} ${F(y - 15)}L${F(x + 4)} ${F(y)}Z" fill="#f0e0b0" stroke="#5a3a14" stroke-width="1.4"/>` : i % 6 === 2 ? `<g transform="translate(${F(x)} ${F(y)})"><g class="ro" style="animation-delay:calc(${F(0.15 + i * 0.03)}s / var(--tv, 1))"><g transform="rotate(30)">${A.full}</g>${A.rosa}</g></g>` : "").join("")}`; };
    g.innerHTML = dib(1) + dib(-1); (tdb.rosers5 ||= []).push({ t, el: g, P, a, b, fins: tdb.time + R.dur * Math.min(1.5, ab), tic: 0, R });
  }
  llista("rosers5", (q, dt) => { if (tdb.time >= q.fins) return true; if ((q.tic -= dt) > 0) return; q.tic += 0.5; for (const o of vives()) if (tdbP(o) === q.P && o.dist >= q.a - 10 && o.dist <= q.b + 10) { tdbSlow(o, q.R.slow, 0.7); tdbDamage(o, tdbDm(q.t) * q.R.dps * 0.5, q.t, false, 0.5); } });

  // ---- Papallona de foc: vola damunt del grup més gran
  function vola(t, dt) {
    const B = def(t).papallona, V = vives().filter(o => tdbVisible(o)), casa = tdb.world.slots[t.slot]; if (t.fx == null) [t.fx, t.fy] = casa; if (t.sleepT > 0) return;
    if ((t.paT = (t.paT || 0) - dt) <= 0) { t.paT = 0.4; const e = V.length ? tdbCrowdest(V.sort((a, b) => b.dist - a.dist), 130) : null; t.paE = e; }
    const e = t.paE?.hp > 0 ? t.paE : null, box = tdb.world.roamBox; let [gx, gy] = e ? tdbPos(e) : casa; if (box) { gx = Math.max(box[0] + 130, Math.min(box[0] + box[2] - 130, gx)); gy = Math.max(box[1] + 190, Math.min(box[1] + box[3] - 60, gy)); }
    const dx = gx - t.fx, dy = gy - t.fy, l = Math.hypot(dx, dy), k = Math.min(1, B.v * dt / (l || 1)); if (l > 6) { t.fx += dx * k; t.fy += dy * k; } t.tilt = (t.tilt || 0) + ((l > 30 ? dx / l * 12 : 0) - (t.tilt || 0)) * Math.min(1, dt * 4); const H = e || l > 40 ? B.alt : 0; t.alt = (t.alt || 0) + (H - (t.alt || 0)) * Math.min(1, dt * 3);
  }

  // ---- Sköll: cada mos seguit, més mal
  const ritme = t => { const R = def(t).rastre; if (!R) return 1; if (tdb.time - (t.mosT ?? -99) > R.oblit) t.mos = 0; return 1 + Math.min(R.max, t.mos || 0) * R.per; };

  // ---- Parc del Cretaci: el triceratop envist i el parasauròlof brama
  function envist(t, e) { const V = def(t).envesti, P = tdbP(e), d0 = Math.min(P.total - 10, e.dist + 120); (tdb.renos ||= []).push({ t, P, d: d0, end: Math.max(8, d0 - V.len), side: 0, dmg: tdbDm(t) * V.mult, hit: new Set(), el: corre(art(t.id).tri, 0.9), v: V.speed, fall: 0.9, knock: V.knock, boss: V.boss }); tdbShakeMap?.(2, 140); }
  function brama(t) { const B = def(t).bram, [x, y] = tdbS(...tdbTPos(t)); tdbGz("fj-bram", x + 62, y - 74, [0, 1, 2].map(i => `<circle class="br" style="animation-delay:calc(${F(i * 0.12)}s / var(--tv, 1))" r="${F(t.stats.range * 0.9)}" fill="none" stroke="${["#ffb08a", "#f0d0ff", "#ffe27a"][i]}" stroke-width="${14 - i * 3}"/>`).join(""), 950, "tdb-lines");
    for (const o of tdbReal(t)) { tdbDamage(o, tdbDm(t), t); if (o.hp > 0 && !((o.bramT || 0) > tdb.time)) { o.bramT = tdb.time + B.respir; tdbHold(o, B.stun); } } }

  const TIR = {
    guineuaurora(t, e) { const [sx, sy] = tdbS(...tdbTPos(t)), [x, y] = tdbS(...tdbPos(e)); tdbGmRosa(t, Math.atan2(y - sy, x - sx), 1); tdbNatEspurnes(e, ["#ffe27a", "#ff7a2e", "#fff3c0"]); },
    llopgel: (t, e) => branques(t, e, def(t).branques.len, 1), canorails: (t, e) => plasma(t, e, 1), granarxivera: (t, e) => fitxa(t, e, 1), drachivern: (t, e) => tdbGmAle(t, tdbGmAng(t, e), 1),
    erugaexp(t, e) { const Q = def(t).pols; tdbProjectile(t, e, t.stats.dmg, { from: tdbM(...tdbGzPapa(t)), html: `<circle r="13" fill="#ff7a2e" opacity=".4"/><circle r="8" fill="#ffb03a"/><circle cx="-2" cy="-2" r="4" fill="#fff3c0"/>` }); tdbLast().onHit = (p, o) => { const c = tdbPos(o); tdbBurst("brases", ...tdbHead(o), Q.radius, "#ff8a2a"); for (const q of prop(...c, Q.radius)) { if (q !== o) tdbDamage(q, p.dmg * Q.side, t); if (q.hp > 0) tdbCrema(t, q, Q.dps, Q.dur); } }; },
    fenrir(t, e) { const D = def(t), k = ritme(t), [x, y] = tdbHead(e); tdbRestart(t.svg, "mossega"); tdbGmBoca(x, y, 0.8 + e.size / 200); t.mos = Math.min(D.rastre.max, (t.mos || 0) + 1); t.mosT = tdb.time; if (t.mos === D.rastre.max && !t.mosDit) { t.mosDit = true; tdbSay(t, "quasi el té!", "#ffb03a"); } if (t.mos < 3) t.mosDit = false;
      tdbLater(0.2, () => { if (!tdbLive() || e.hp <= 0) return; const [u, v] = tdbPos(e); tdbBurst("brases", x, y, 50, "#ff7a2e"); tdbDamage(e, tdbDm(t) * k, t); for (const o of prop(u, v, D.boca.radius)) if (o !== e) tdbDamage(o, tdbDm(t) * D.boca.side * k, t); tdbGmDevora(t, e, D.boca.at); }); },
    parcgel(t, e) { const tri = t.shots % 2; tdbRestart(t.svg, tri ? "tri" : "para", tri ? "para" : "tri"); if (tri) envist(t, e); else brama(t); },
  };
  const tdbGzPapa = t => { const [x, y] = tdbS(t.fx ?? tdbTPos(t)[0], t.fy ?? tdbTPos(t)[1]); return [x, y - (t.alt || 0) - 10]; };
  for (const [rol, id] of Object.entries({ rosa: "guineuaurora", branques: "llopgel", rail: "canorails", arxiu: "granarxivera", ale: "drachivern", eruga: "erugaexp", fenrir: "fenrir", parc: "parcgel" }))
    tdRolEmbolcalla(rol, f0 => (t, e) => { if (!forma(t) || t.id !== id) return f0(t, e); if (t.skip) { t.skip = false; return; } if (t.svg?.querySelector(".dir")) tdbGmMira(t, e); tdbNeoDo(t, "atk", e, o => { if (o) TIR[id](t, o); }); });

  const HAB = {
    // Kitsune: la rosa sencera i nou focs que perseguixen les més avançades
    noufocs(t, s, e, ab) { const [sx, sy] = tdbS(...tdbTPos(t)), [x, y] = tdbS(...tdbPos(e)); for (const o of tdbGmRosa(t, Math.atan2(y - sy, x - sx), s.rosa * ab, true)) tdbSlow(o, s.slow, s.slowDur); tdbSay(t, "nou cues!", "#ffb03a");
      const L = vives().filter(o => tdbVisible(o) && !o.def.fake).sort((a, b) => b.dist / tdbP(b).total - a.dist / tdbP(a).total); if (!L.length) return;
      for (let i = 0; i < s.n; i++) { const a = (-104 + i * 26) * Math.PI / 180, o = L[i % L.length]; tdbLater(i * 0.07 + 0.001, () => { if (!viva(t)) return; tdbMtFly([sx + Math.sin(a) * 66, sy - 26 - Math.cos(a) * 66], tdbHead(o), `<g transform="rotate(90) scale(1.5)"><path d="M0 14Q-11 9 -9 -3Q-7 -10 -2 -14Q-3 -8 1 -7Q2 -16 9 -22Q8 -13 11 -7Q13 4 8 10Q5 14 0 14Z" fill="#ff4a1e" stroke="#ffb03a" stroke-width="2"/><path d="M0 11Q-5 7 -3 0Q0 -3 3 -8Q8 2 5 8Q3 11 0 11Z" fill="#ffe27a"/></g>`, 0.55 + i * 0.03, () => { const q = o.hp > 0 ? o : vives().sort((a, b) => b.dist - a.dist)[0]; if (!q || !viva(t)) return; tdbBurst("brases", ...tdbHead(q), 44, "#ff7a2e"); tdbDamage(q, tdbDm(t) * s.mult * ab, t, true); if (q.hp > 0) tdbCrema(t, q, s.dps, s.dur); }, 0.4); }); } },
    rebase3(t, s, e, ab) { branques(t, e, s.len, s.mult * ab, true); tdbSay(t, "git rebase", "#ffb03a"); },
    bolaplasma(t, s, e, ab) { plasma(t, e, s.mult * ab, true); const P = tdbP(e), [x, y] = P.at(e.dist), [sx, sy] = tdbS(x, y), g = el("g", { class: "fj-bola", transform: `translate(${F(sx)} ${F(sy - 22)})` }, $("tdb-fx")); g.innerHTML = `<ellipse cy="26" rx="${s.radius}" ry="${s.radius * 0.42}" fill="#b06aff" opacity=".16" stroke="#c890ff" stroke-width="4" stroke-dasharray="16 12"/><g class="bo">${art(t.id).bola}</g>`; (tdb.boles5 ||= []).push({ t, el: g, x, y, S: s, ab, fins: tdb.time + s.dur * Math.min(1.5, ab), tic: 0.2 }); tdbSay(t, "plasma!", "#c890ff"); },
    segellat(t, s, e, ab) { const L = tdbReal(t).sort((a, b) => (a.sgT ? 1 : 0) - (b.sgT ? 1 : 0) || b.hp - a.hp); if (!L.length) L.push(e); for (let i = 0; i < s.n; i++) tdbLater(i * 0.07 + 0.001, () => { const o = L[i % L.length].hp > 0 ? L[i % L.length] : tdbTargets(t)[0]; if (viva(t) && o) fitxa(t, o, s.mult * ab, tdbM(...tdbGmPt(t, 12 + i * 96 / Math.max(1, s.n - 1), 24))); }); tdbSay(t, "segellat i arxivat", "#ff7a6a"); },
    rosers(t, s, e, ab) { tdbGmAle(t, tdbGmAng(t, e), s.mult * ab, true); const P = tdbP(e), Q = tdb.paths.find(p => p !== P), lider = Q && vives().filter(o => tdbP(o) === Q).sort((a, b) => b.dist - a.dist)[0]; for (const q of tdb.rosers5 || []) if (q.t === t) q.fins = 0; roser(t, P, e.dist + 40, s.roser, ab); if (lider) roser(t, Q, lider.dist + 40, s.roser, ab); else roser(t, P, Math.max(s.roser.len / 2 + 20, e.dist - s.roser.len - 20), s.roser, ab);
      const [x, y] = tdbGmPt(t, 58, 78); for (const [a, b] of [[P, e.dist + 40]]) tdbMtFly([x, y], tdbS(...a.at(Math.min(a.total, b))), `<path d="M14 0Q2 -8 -8 -5Q-14 0 -8 5Q2 8 14 0Z" fill="#c8201e" stroke="#ff8a6a" stroke-width="2"/>`, 0.3, null, 0.4); tdbSay(t, "Sant Jordi", "#ff5a6a"); },
    aletada(t, s, e, ab) { const c = tdbTPos(t), [x, y] = tdbS(...c), R = t.stats.range; tdbGz("fj-aletada", x, y - (t.alt || 0) * 0.4, [0, 1].map(i => `<g class="al" style="animation-delay:calc(${F(i * 0.12)}s / var(--tv, 1))"><path d="M${-R} 0Q${-R * 0.5} ${-R * 0.7} 0 ${-R * 0.34}Q${R * 0.5} ${-R * 0.7} ${R} 0Q${R * 0.5} ${R * 0.66} 0 ${R * 0.4}Q${-R * 0.5} ${R * 0.66} ${-R} 0Z" fill="${i ? "none" : "#ff7a2e"}" fill-opacity=".2" stroke="${i ? "#ffe27a" : "#ff9a2e"}" stroke-width="${i ? 7 : 12}" stroke-linejoin="round"/></g>`).join(""), 800, "tdb-lines"); tdbShakeMap?.(4, 240);
      for (const o of prop(...c, R)) { tdbDamage(o, tdbDm(t) * s.mult * ab, t, true); if (o.hp > 0) o.dist = Math.max(0, o.dist - (gros(o) ? s.boss : s.arrere)); } tdbSay(t, "fffuuu!", "#ffb03a"); },
    cacerasol(t, s, e, ab) { const P = tdbP(e); t.svg?.classList.add("fora"); (tdb.renos ||= []).push({ t, P, d: P.total - 6, end: 8, side: 0, dmg: tdbDm(t) * s.mult * ab * ritme(t), hit: new Set(), el: corre(art(t.id).corre, 0.92), v: s.speed, fall: s.fall, devora: s.at, done: () => t.svg?.classList.remove("fora") });
      for (let d = P.total - 100, i = 0; d > 60; d -= 200, i++) tdbLater((P.total - d) / s.speed + 0.05, () => viva(t) && tdbForjaFoc(t, P, d, { len: 214, dur: s.foc.dur, dps: s.foc.dps })); tdbSay(t, "darrere del sol!", "#ffb03a"); tdbShakeMap?.(4, 300); },
    estampida(t, s, e, ab) { const A = art(t.id), p0 = tdbP(e); for (const P of [p0, ...tdb.paths.filter(q => q !== p0)].slice(0, 2)) { const o = P === p0 ? e : vives().filter(q => tdbP(q) === P).sort((a, b) => b.dist - a.dist)[0]; if (!o) continue; const d0 = Math.min(P.total - 10, o.dist + 160), hit = new Set();
        [[A.tri, 0.8, 0, -10], [`<g transform="translate(160 6) scale(-1 1)">${A.para}</g>`, 0.8, 120, 12], [A.tri, 0.62, 215, 4]].forEach(([h, k, d, side], i) => (tdb.renos ||= []).push({ t, P, d: d0 + d, end: Math.max(8, d0 - s.len + d * 0.4), side, dmg: tdbDm(t) * s.mult * ab * (i ? 0.25 : 1), hit: i ? new Set() : hit, el: corre(h, k), v: 460, fall: 0.94, knock: i ? 0 : s.knock, boss: s.boss, s: { slow: s.slow, dur: s.dur } })); } tdbRestart(t.svg, "tots"); tdbShakeMap?.(7, 700); tdbSay(t, "estampida!", "#ffb08a"); },
  };
  for (const [type, fn] of Object.entries(HAB)) TD_SPECIAL_FX[type] = (t, s, target, ab) => { t.skip = true; if (target && t.svg?.querySelector(".dir")) tdbGmMira(t, target); tdbNeoDo(t, "hab", target, e => { t.skip = false; if (e) fn(t, s, e, ab); }); t.skip = true; };
  tdbSistema({ nom: "formes", tick: dt => { for (const t of torres()) if (def(t).papallona) vola(t, dt); } });
}
