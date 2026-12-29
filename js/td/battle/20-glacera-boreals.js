// ===== ESTUDI: COMBAT · les Matrícules de la Metròpoli a la Glacera, en la forma boreal (la 5a fase, amb la Gemma d'aurora) =====
// (va després de 19-glacera-mh.js). Les dades, a TD_MH_GLAC_DATA (data.js: phase4); els dibuixos, a js/td/art/20-glacera-boreals.js.
// Totes conserven el seu atac de la Metròpoli; ací, l'habilitat nova (TD_SPECIAL_FX) i el que fan per fotograma (tdbBorTick)
const tdbBorTick0 = tdbGmTick;
tdbGmTick = dt => { tdbBorTick0(dt); tdbBorTick(dt); };
const tdbBorPath = (x, y) => { let b = [1e9, null, 0]; for (const P of tdb.paths) for (let d = 0; d <= P.total; d += 10) { const [u, v] = P.at(d), k = Math.hypot(u - x, v - y); if (k < b[0]) b = [k, P, d]; } return b; };
// Gòlem de gel: el puny de sempre i, en pegar, el bloc esclata en trossos
Object.assign(MN_ART, {
  punyGel: `<path d="M-12 -4 L-5 -11 L8 -9 L14 0 L8 10 L-6 10 L-13 4 Z" fill="#66bfe0" stroke="#ffb347" stroke-width="2" stroke-linejoin="round"/><path d="M-12 -4 L-5 -11 L8 -9 L0 -1 Z" fill="#d8f6ff"/><path d="M8 -9 L14 0 L8 10 L0 -1 Z" fill="#a6e4f8"/><path d="M-12 -3 L-24 0 L-12 4 Z" fill="#4ac0ff" opacity="0.7"/>`,
  botaGel: `<g transform="scale(1.6)"><path d="M-14 -24 L6 -22 L7 -6 L18 -5 L23 2 H-15 Z" fill="#66bfe0" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M-14 -24 L-4 -23 L-3 1 L-15 2 Z" fill="#d8f6ff"/><path d="M7 -6 L18 -5 L23 2 H8 Z" fill="#2f86b0"/></g>`,
});
const tdbPuny0 = TDB_MT_SHOT.puny;
TDB_MT_SHOT.puny = (t, L, D) => { tdbPuny0(t, L, D); const S = D.trossos, e = L[0]; if (!S || !e) return;
  tdbLater(0.33, () => { if (!tdbLive()) return; const [x, y] = tdbPos(e), a = tdbHead(e); tdbBurst("gelcrac", a[0], a[1], 60, "#a8ecff");
    tdb.enemies.filter(o => o !== e && o.hp > 0 && !o.def.pile && tdbVisible(o) && tdbDistTo(o, x, y) <= S.radius).sort((p, q) => tdbDistTo(p, x, y) - tdbDistTo(q, x, y)).slice(0, S.n)
      .forEach(o => tdbMtFly(a, tdbHead(o), `<path d="M-9 0 L-2 -5 L10 -1 L3 5 Z" fill="#c8f2ff" stroke="#fff" stroke-width="1.6"/>`, 0.22, () => { if (o.hp > 0) tdbDamage(o, t.stats.dmg * S.k, t); }, 0.3)); }); };
// la boca de l'ombra de Nidhogg, dreta: dos barres que giren a la frontissa (0 -34) i es tanquen com un cep. El que queda davall del clot no es veu
let gmMosN = 0;
const gmMos = () => { const K = "#070a14", K2 = "#14203c", K3 = "#2b4a86", B = "#4a9cff", id = `gb-mos${++gmMosN}`, dent = (x, y, s, l = 17) => `<path d="M${x} ${y - 6}L${x + s * l} ${y - 2}L${x} ${y + 6}Z" fill="#f2fbff" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/>`, barra = (c, d) => `<path d="${d}" fill="none" stroke="${B}" stroke-width="13" opacity="0.18" stroke-linejoin="round"/><path d="${d}" fill="${c}" stroke="${B}" stroke-width="4" stroke-linejoin="round"/>`;
  return `<g class="cl"><ellipse rx="66" ry="25" fill="#02040a"/><ellipse rx="66" ry="25" fill="none" stroke="${B}" stroke-width="4"/><path d="M-60 -10L-88 -20M-48 17L-72 32M8 25L14 42M52 15L80 27M62 -8L90 -15M-10 -25L-16 -38" stroke="${B}" stroke-width="4" stroke-linecap="round"/><path d="M-60 -10L-88 -20M-48 17L-72 32M8 25L14 42M52 15L80 27M62 -8L90 -15M-10 -25L-16 -38" stroke="#dff6ff" stroke-width="1.6" stroke-linecap="round"/><ellipse cy="4" rx="50" ry="16" fill="#1f55c8" opacity="0.5"/></g>
    <clipPath id="${id}"><path d="M-230 -420H230V0H64Q52 23 0 23Q-52 23 -64 0H-230Z"/></clipPath><g clip-path="url(#${id})"><g class="cos">
      ${barra(K, "M-34 -22Q-40 40 -26 240H28Q42 40 36 -22Z")}${[14, 46, 78, 110, 142].map(y => `<path d="M-30 ${y}Q0 ${y + 16} 32 ${y}" stroke="${K3}" stroke-width="5" fill="none"/>`).join("")}<path d="M-20 -30Q0 -4 22 -30L16 10H-14Z" fill="#7a1530"/>
      <g transform="translate(14 -34)"><g class="mb">${barra(K2, "M-10 12L-3 -20L-7 -62L-14 -98Q-2 -106 8 -90L22 -48L30 -14L22 14Z")}<path d="M4 -86L16 -46L22 -12" stroke="${K3}" stroke-width="5" fill="none" stroke-linecap="round"/>${dent(-11, -86, -1, 15)}${dent(-8, -66, -1)}${dent(-6, -46, -1, 15)}${dent(-4, -27, -1, 12)}</g></g>
      <g transform="translate(-12 -34)"><g class="ma">${barra(K, "M10 12L4 -20L7 -58L13 -92L20 -108L2 -112Q-14 -104 -20 -84L-26 -66L-38 -58L-34 -46L-60 -40L-38 -26L-62 -10L-32 -6L-24 14Z")}<path d="M0 -104Q-10 -96 -13 -78L-19 -60L-24 -40L-20 -12" stroke="${K3}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-22 -52L-4 -66Q-2 -48 -16 -40Z" fill="#9df4ff" stroke="${K}" stroke-width="2"/><ellipse cx="-11" cy="-53" rx="1.6" ry="6" fill="${K}" transform="rotate(24 -11 -53)"/><circle cx="4" cy="-98" r="3" fill="${B}"/>${dent(14, -90, 1, 20)}${dent(9, -68, 1)}${dent(6, -48, 1, 15)}${dent(4, -29, 1, 12)}</g></g>
    </g></g><path d="M-64 2Q-52 25 0 25T64 2" fill="none" stroke="#dff6ff" stroke-width="5" class="cl"/>
    ${[[-62, -70, 9], [-34, -104, 7], [58, -84, 9], [30, -112, 6], [84, -40, 7], [-88, -34, 7]].map(([a, b, q]) => `<g class="ros" style="--dx:${a}px;--dy:${b}px"><path d="M${-q} 0L${-q * 0.3} ${-q}L${q} ${-q * 0.4}L${q * 0.6} ${q}L${-q * 0.6} ${q * 0.8}Z" fill="#a6e4f8" stroke="#fff" stroke-width="1.6"/></g>`).join("")}`; };
const gmTorreGel = `<g class="tg"><path d="M-17 0 L-20 -46 L-8 -52 V0 Z" fill="#66bfe0"/><path d="M-8 0 V-52 H8 V0 Z" fill="#a6e4f8"/><path d="M8 0 V-52 L20 -46 L17 0 Z" fill="#2f86b0"/><path d="M-23 -46 L-9 -54 L0 -92 Z" fill="#66bfe0"/><path d="M-9 -54 H9 L0 -92 Z" fill="#d8f6ff"/><path d="M9 -54 L23 -46 L0 -92 Z" fill="#1b567c"/><path d="M-17 0 L-20 -45 L-23 -46 L0 -92 L23 -46 L20 -45 L17 0" fill="none" stroke="#c9a8ff" stroke-width="3" stroke-linejoin="round"/><path d="M-4 0 V-14 L0 -20 L4 -14 V0 Z" fill="#fff3c0"/><path d="M-4 -30 V-38 L0 -43 L4 -38 V-30 Z" fill="#8affd4"/></g>`;
// Trencaglaç: la clavilla d'aigua que deixa al camí (nada: mitja velocitat i un poc de mal). Es dibuixa com un tram desfet
function tdbBorClavill(t, P, d, F) {
  const a = Math.max(0, d - F.len / 2), b = Math.min(P.total, d + F.len / 2), pts = []; for (let s = a; s <= b; s += 12) pts.push(tdbS(...P.at(s)));
  const L = (k, at) => `<polyline points="${pts.map(([x, y], i) => `${(x + (i * 37 % 11 - 5) * k).toFixed(0)},${(y + (i * 53 % 9 - 4) * k).toFixed(0)}`).join(" ")}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${at}/>`, g = el("g", { class: "tdb-desfet gm-clavill" }, $("tdb-lines"));
  g.innerHTML = L(1, 'stroke="#e8f9ff" stroke-width="72"') + L(1, 'stroke="#0f4a70" stroke-width="54"') + L(2, 'stroke="#5fb8dc" stroke-width="4" stroke-dasharray="18 26" class="on"');
  (tdb.desfets ||= []).push({ P, a, b, F, until: tdb.time + F.dur, el: g, gm: t, aigua: { t, at: tdb.time } });
}
const tdbBorFlocs = (n, w, h) => Array.from({ length: n }, (_, i) => `<circle class="fn" style="animation-delay:calc(-${(i * 0.37 % 2.6).toFixed(2)}s / var(--tv, 1))" cx="${(i * 197 % w).toFixed(0)}" cy="${(i * 331 % h).toFixed(0)}" r="${4 + i % 4 * 1.6}" fill="#fff"/>`).join("");
Object.assign(TD_SPECIAL_FX, {
  // Palau de glaç: les rèpliques naixen a la vora del camí i congelen les que passen
  palauglac: (t, s, target, ab) => {
    const L = tdbFireSpots(t.slot, t.stats.range).slice(0, s.n), dur = s.dur * Math.min(1.5, ab); if (!L.length) L.push({ x: tdbPos(target)[0], y: tdbPos(target)[1] });
    for (const q of L) { const [, P, d] = tdbBorPath(q.x, q.y), [x, y] = P.at(d), [x2, y2] = P.at(Math.min(P.total, d + 8)), a = Math.atan2(y2 - y, x2 - x) + Math.PI / 2, tx = x + Math.cos(a) * 52, ty = y + Math.sin(a) * 52, [sx, sy] = tdbS(tx, ty), set = new Set();
      const g = el("g", { class: "gzm gm-torre", transform: `translate(${sx.toFixed(0)} ${(sy + 10).toFixed(0)})` }, $("tdb-fx")); g.innerHTML = gmTorreGel; tdbLater(dur, () => { g.classList.add("fora"); tdbT(() => g.remove(), 400); });
      for (let k = 0.4; k < dur; k += s.every2) tdbLater(k, () => { if (!tdbLive()) return; for (const o of tdb.enemies) if (o.hp > 0 && !o.def.pile && tdbDistTo(o, tx, ty) <= s.radius) { tdbDamage(o, tdbDm(t) * s.mult * ab, t); if (!set.has(o.uid)) { set.add(o.uid); tdbCongela(o, s.gela); } } }); }
    tdbSay(t, "palau de glaç", TD_GLOW.alg); },
  // Trencaglaç: l'abducció de sempre i, on era, el gel partit
  trencaglac: (t, s, target, ab) => { const pool = tdbReal(t).filter(o => !o.def.fake), e = pool.filter(o => !o.def.boss).sort((a, b) => b.hp - a.hp)[0] || pool[0]; if (!e) return; const P = tdbP(e), d = e.dist; TD_SPECIAL_FX.abduccio(t, s, target, ab); tdbBorClavill(t, P, d, { ...s.aigua, dur: s.aigua.dur * Math.min(1.5, ab) }); const [x, y] = tdbS(...P.at(d)); tdbBurst("gelcrac", x, y, 90, "#dff8ff"); tdbShakeMap?.(4, 200); },
  // Gòlem de gel: la potada, i el grup queda dins del gel
  potadagel: (t, s, target, ab) => { const pool = tdbReal(t); if (!pool.length) return; const e = tdbCrowdest(pool, s.radius), [x, y] = tdbPos(e); TD_SPECIAL_FX.potada(t, s, target, ab); tdbLater(0.4, () => { if (tdbLive()) for (const o of tdb.enemies) if (o.hp > 0 && !o.def.pile && tdbDistTo(o, x, y) <= s.radius) tdbCongela(o, s.gela); }); },
  // Ciutat en una bola de neu: la bola s'agita i neva a tot el mapa
  bolaneu: (t, s, target, ab) => { TD_SPECIAL_FX.xarxa(t, s, target, ab); tdbRestart(t.svg, "agita"); const V = tdb.view || [0, 0, 1600, 900], dur = s.dur * Math.min(1.5, ab);
    if (tdbFxOn()) { const g = el("g", { class: "gzm gm-neva", transform: `translate(${V[0]} ${V[1]})` }, $("tdb-fx")); g.innerHTML = tdbBorFlocs(46, V[2], V[3]); tdbLater(dur, () => { g.classList.add("fora"); tdbT(() => g.remove(), 500); }); }
    for (const o of tdb.enemies) if (o.hp > 0 && !o.def.pile) { tdbSlow(o, s.slow, dur); if (tdbDistTo(o, ...tdbTPos(t)) <= t.stats.range) tdbHold(o, s.roig); } tdbSay(t, "neva!", "#dff8ff"); },
  // Antena d'aurores: una cortina que recorre el camí cap a l'entrada, soltant raigs
  tempestasolar2: (t, s, target, ab) => { const P = tdbP(target), d0 = Math.min(P.total - 10, target.dist + 160), g = el("g", { class: "tdb-reno gm-cortina" }, $("tdb-fx"));
    g.innerHTML = `<g class="co"><path d="M-46 22 C-30 6 -16 34 0 20 C16 6 30 34 46 20 L46 -150 C30 -166 16 -138 0 -152 C-16 -166 -30 -138 -46 -150 Z" fill="#3dffa8" opacity="0.42"/><path d="M-34 14 C-20 0 -8 26 6 12 C18 0 28 24 36 14 L36 -168 C24 -180 14 -156 2 -168 C-12 -180 -22 -156 -34 -166 Z" fill="#b46aff" opacity="0.34"/><path d="M-30 10 V-120 M-10 16 V-140 M10 12 V-130 M30 16 V-116" stroke="#eafff6" stroke-width="3" opacity="0.6" stroke-linecap="round"/></g>`;
    const R = { t, P, d: d0, end: Math.max(8, d0 - s.len), side: 0, dmg: tdbDm(t) * s.mult * ab, hit: new Set(), el: g, v: s.speed, s: { slow: s.slow, dur: s.slowDur }, raig: s.raig }; (tdb.renos ||= []).push(R);
    for (let k = 1; k * 0.28 < s.len / s.speed; k++) tdbLater(k * 0.28, () => { if (!tdbLive() || !tdb.renos.includes(R)) return; const [x, y] = P.at(Math.min(P.total, R.d)), o = tdb.enemies.filter(q => q.hp > 0 && !q.def.pile && tdbDistTo(q, x, y) <= 170)[k % 3] || tdb.enemies.find(q => q.hp > 0 && !q.def.pile && tdbDistTo(q, x, y) <= 170); if (!o) return; const [sx, sy] = tdbS(x, y); tdbBolt([sx, sy - 130], tdbHead(o), "#8affd4"); tdbDamage(o, R.dmg * s.raig, t, true); });
    tdbSay(t, "tempesta solar", "#3dffa8"); },
  // Els gats de Freyja: el carro creua el camí arrollant, i la colònia bota
  carrofreyja: (t, s, target, ab) => { const P = tdbP(target), d0 = Math.min(P.total - 10, target.dist + 170), g = el("g", { class: "tdb-reno gm-freyja" }, $("tdb-fx")); g.innerHTML = `<g class="rn-in"><g transform="scale(0.8) translate(-60 -98)">${tdMhGlac().gatscarrer.carro}</g></g>`; t.svg?.classList.add("fora");
    (tdb.renos ||= []).push({ t, P, d: d0, end: Math.max(8, d0 - s.len), side: 0, dmg: tdbDm(t) * s.carro * 2 * ab, hit: new Set(), el: g, v: s.speed, fall: s.fall, knock: s.knock, boss: s.boss, done: () => t.svg?.classList.remove("fora") });
    TD_SPECIAL_FX.colonia(t, s, target, ab); },
  // Nidhogg: crida i la seua ombra ix de davall de terra i se n'engolix una (gmMos). Cada una que es menja, més mal durant l'onada
  engolix: (t, s, target, ab) => { t.skip = true; const L = tdbReal(t), e = L.filter(o => !tdbGmBoss(o)).sort((a, b) => b.hp - a.hp)[0] || L[0] || target, [x, y] = tdbS(...tdbPos(e)), boss = tdbGmBoss(e), k = Math.max(0.8, Math.min(1.5, e.size / 78)); tdbHold(e, 1);
    tdbGz("gb-mos", x, y + 6, `<g transform="scale(${k.toFixed(2)})">${gmMos()}</g>`, 1480); tdbShakeMap?.(3, 200);
    tdbLater(0.7, () => { if (!tdbLive()) return; tdbShakeMap?.(8, 260); tdbBurst("gelcrac", x, y - 54 * k, 70 * k, "#a8dcff"); if (e.hp <= 0) return; const v = tdbDm(t) * s.mult * ab; tdbDamage(e, v, t, true); if (e.hp <= 0 && !boss) { if (t.menW !== tdb.wave) { t.menW = tdb.wave; t.men = 0; } t.men = Math.min(s.max, t.men + 1); tdbRestart(t.svg, "caca"); const [hx, hy] = tdbGmPt(t, 60, 10); tdbNumber(hx, hy - 30, `glup! +${Math.round(t.men * s.per * 100)} %`, "#6ae0ff", true); } }); },
});
const tdbBorAura0 = tdbAuraMult; // (el que s'ha menjat Nidhogg esta onada)
tdbAuraMult = t => tdbBorAura0(t) * (t.men && t.menW === tdb.wave && TD_DEFENDERS[t.id].special?.type === "engolix" ? 1 + t.men * TD_DEFENDERS[t.id].special.per : 1);
function tdbBorTick(dt) {
  for (const T of tdb.desfets || []) if (T.aigua && tdb.time - T.aigua.at >= 0.5) { T.aigua.at = tdb.time; for (const e of tdb.enemies) if (e.hp > 0 && !e.def.pile && tdbP(e) === T.P && e.dist >= T.a && e.dist <= T.b) tdbDamage(e, tdbDm(T.aigua.t) * T.F.dps * 0.5, T.aigua.t, false, 0.5); }
  for (const t of Object.values(tdb.towers)) { const B = TD_DEFENDERS[t.id].blocs; // Riu del desgel: els blocs que baixen pel camí i s'emporten el que troben
    if (!B || t.sleepT > 0 || (t.bloT = (t.bloT ?? B.every / 2) - dt) > 0) continue; const e = tdbReal(t).sort((a, b) => b.dist - a.dist)[0]; if (!e) { t.bloT = 0.4; continue; }
    t.bloT = B.every; if (tdbBor(t)) tdbNeoGest(t, "hab", 1.3); const P = tdbP(e), d0 = Math.min(P.total - 10, e.dist + 110);
    for (let k = 0; k < B.n; k++) { const g = el("g", { class: "tdb-reno gm-bloc" }, $("tdb-fx")), z = 1.5 + (k % 2) * 0.35; g.innerHTML = `<g class="rn-in"><g transform="scale(${z})"><path d="M-13 1 L-8 -7 L5 -9 L14 -3 L10 5 L-6 6 Z" fill="#fff" stroke="#d8f6ff" stroke-width="1.4"/><path d="M-13 1 L-6 6 L10 5 L14 -3 V4 L10 12 L-6 13 L-13 8 Z" fill="#66bfe0" stroke="#d8f6ff" stroke-width="1.2"/></g></g>`;
      (tdb.renos ||= []).push({ t, P, d: d0 + k * 62, end: Math.max(8, d0 - B.len), side: [-14, 12, 0][k % 3], dmg: tdbDm(t) * B.mult, hit: new Set(), el: g, v: B.speed, knock: B.knock, boss: B.boss, s: { slow: 0.25, dur: 1.5 } }); }
    const [x, y] = tdbS(...P.at(d0)); tdbNumber(x, y - 60, "desgel!", "#a8ecff", true); }
}
