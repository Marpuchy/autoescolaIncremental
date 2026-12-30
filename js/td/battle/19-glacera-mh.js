// ===== ESTUDI: COMBAT · les Matrícules d'Honor natives de la Glacera (una per assignatura) =====
// (va després de 18-glacera-fons.js; fa servir les eines de 17-glacera.js: tdbGz, tdbReal, tdbDm, tdbSay, tdbCongela, tdb.renos, tdb.desfets…)
// Cada una té el seu tir (tdRolsTir), la seua habilitat (TD_SPECIAL_FX) i, al mapa, controla la mecànica d'un món. Tot passiu, sense tocar res.
const tdbGmTick0 = tdbLlegTick; // (el pas per fotograma: tdbGlacTick crida tdbLlegTick)
tdbLlegTick = dt => { tdbGmTick0(dt); tdbGmTick(dt); };
const GM_C = { verd: "#3fdc8a", tar: "#ff8a6a" };
const tdbGmAng = (t, o) => { const [x, y] = tdbS(...tdbTPos(t)), [a, b] = tdbS(...tdbPos(o)); return Math.atan2(b - (y - 20), a - x); };
// les que es dibuixen de perfil miren cap a la distracció (.dir)
function tdbGmMira(t, e) { const r = tdbS(...tdbPos(e))[0] > tdbS(...tdbTPos(t))[0]; if (r === !!t.mira) return; t.mira = r; t.svg?.querySelector(".dir")?.setAttribute("transform", r ? "translate(120 0) scale(-1 1)" : ""); }
// un punt del dibuix (viewBox 0-120) a la pantalla
const tdbGmPt = (t, x, y) => { const [sx, sy] = tdbS(...tdbTPos(t)), k = 124 / 132; return [sx + ((t.mira ? 120 - x : x) - 60) * k, sy + (y - 60) * k - 20]; };
const tdbGmBoss = o => o.def.boss || o.def.giant;

// ---- la Guineu de l'aurora: un pètal de la rosa polar r = R·cos(3θ), des d'on és ella
const gmPetal = (R, h = 30) => { const p = []; for (let i = 0; i <= 24; i++) { const a = (-h + i / 24 * 2 * h) * Math.PI / 180, r = R * Math.cos(a * 90 / h); p.push(`${(Math.cos(a) * r).toFixed(0)} ${(Math.sin(a) * r).toFixed(0)}`); } return `M0 0 L${p.join(" L")} Z`; };
function tdbGmRosa(t, a, k, full) {
  const [sx, sy] = tdbS(...tdbTPos(t)), R = t.stats.range, hit = new Set();
  for (const o of tdbReal(t)) { const [x, y] = tdbS(...tdbPos(o)); let q = Math.atan2(y - sy, x - sx) - a, d = Math.hypot(x - sx, y - sy); q = Math.atan2(Math.sin(q), Math.cos(q)); if (full || (Math.abs(q) < Math.PI / 6 && d <= R * Math.cos(q * 3) + o.size * 0.35)) hit.add(o); }
  if (!TD_DEFENDERS[t.id].petals) tdbGz(`gm-petal${full ? " tot" : ""}`, sx, sy, `<g transform="rotate(${(a * 57.2958).toFixed(1)})">${(full ? [0, 1, 2, 3, 4, 5, 6] : [0]).map(i => `<g transform="rotate(${(i * 360 / 7).toFixed(1)})"><g class="pe" style="animation-delay:calc(${(i * 0.06).toFixed(2)}s / var(--tv, 1))"><path d="${gmPetal(R, full ? 25 : 30)}" fill="${["#b46aff", "#4ac0ff", "#3dffa8"][(i + (t.shots || 0)) % 3]}" opacity="0.42" stroke="#f0e8ff" stroke-width="4" stroke-linejoin="round"/><path d="M30 0 H${(R * 0.86).toFixed(0)}" stroke="#fff" stroke-width="3" stroke-dasharray="3 16" stroke-linecap="round" opacity="0.8"/></g></g>`).join("")}</g>`, full ? 1200 : 650, "tdb-lines");
  for (const o of hit) tdbDamage(o, tdbDm(t) * k, t, full);
  return hit;
}

// ---- el Llop del gel: les dues branques, un llop de cada color. `R.done` les ajunta
const gmLlopet = c => `<g class="rn-in"><g transform="scale(0.62) translate(-60 -100)">${TD_ART.llopgel.corre(c)}</g></g>`;
function tdbGmBranques(t, e, len, k, big) {
  const D = TD_DEFENDERS.llopgel.branques, L = tdb.paths.length > 1 ? tdb.paths.slice(0, 2) : [tdb.paths[0], tdb.paths[0]], J = { n: 0, sum: 0 }, p0 = tdbP(e);
  const ord = L[1] === p0 ? [L[1], L[0]] : [p0, L.find(P => P !== p0) || p0];
  ord.forEach((P, i) => { // (a l'altre camí, a l'altura de la més avançada que hi haja)
    const o = i && P !== p0 ? tdb.enemies.filter(q => q.hp > 0 && !q.def.pile && tdbP(q) === P).sort((a, b) => b.dist - a.dist)[0] : e, d0 = Math.min(P.total - 10, (o ? o.dist : P.total * e.dist / p0.total) + 130), g = el("g", { class: "tdb-reno gm-llop" }, $("tdb-fx"));
    g.innerHTML = gmLlopet(i ? GM_C.tar : GM_C.verd); const dmg = tdbDm(t) * k;
    const R = { t, P, d: d0, end: Math.max(6, d0 - len), side: P === ord[0] && i ? 16 : i ? 0 : -8, dmg, hit: new Set(), el: g, v: D.speed, patina: 2, fall: D.fall };
    R.done = () => { if (!tdbLive() || tdb.towers[t.slot] !== t) return; J.sum += [...R.hit].reduce((s, _, n) => s + dmg * Math.max(0.3, D.fall ** n), 0); if (++J.n === 2) tdbGmMerge(t, J.sum, big); };
    (tdb.renos ||= []).push(R);
  });
}
function tdbGmMerge(t, sum, big) { // el merge: tot el que han fet les dues, de colp, on n'hi ha més
  const D = TD_DEFENDERS.llopgel.branques, L = tdbReal(t); if (!L.length || !sum) return; const r = D.radius * (big ? 1.4 : 1), e = tdbCrowdest(L, r), [x, y] = tdbPos(e), [sx, sy] = tdbS(x, y), h = e.size * 0.45, near = L.filter(o => tdbDistTo(o, x, y) <= r);
  tdbGz("gm-merge", sx, sy - h, `<path class="mb" pathLength="1" d="M-120 -70 C-60 -70 -50 0 0 0" stroke="${GM_C.verd}"/><path class="mb" pathLength="1" d="M120 -70 C60 -70 50 0 0 0" stroke="${GM_C.tar}"/><g class="mc"><path d="M0 -34 L30 -17 V17 L0 34 L-30 17 V-17 Z" fill="${D.cub || "#a8ecff"}" fill-opacity="0.75" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M-13 2 L-3 12 L15 -10" stroke="${GM_C.verd}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`, 900);
  tdbLater(0.3, () => { if (!tdbLive()) return; near.forEach((o, i) => { if (o.hp > 0) tdbDamage(o, sum * (o === e ? D.merge : D.merge * D.side), t, o === e); }); }); if (big) tdbNumber(sx, sy - e.size - 34, "git merge", TD_GLOW.prg, true);
}

// ---- el Canó de raïls: la línia recta des de la boca fins a la vora del mapa
function tdbGmRaig(t, e, k, big) {
  const D = TD_DEFENDERS.canorails.rail, [sx, sy] = tdbS(...tdbTPos(t)), y0 = sy - 38, [ex, ey] = tdbHead(e), a = Math.atan2(ey - y0, ex - sx), W = D.w * (big ? 1.5 : 1), col = D.col || TD_GLOW.maq, len = 2600, c = Math.cos(a), s = Math.sin(a);
  tdbGz(`gm-raig${big ? " big" : ""}`, sx, y0, `<g transform="rotate(${(a * 57.2958).toFixed(1)})"><g class="ra"><path d="M52 0 H${len}" stroke="${col}" stroke-width="${W * 1.5}" opacity="0.28"/><path d="M52 0 H${len}" stroke="${col}" stroke-width="${W * 0.7}" opacity="0.75"/><path d="M52 0 H${len}" stroke="#fff" stroke-width="${W * 0.26}"/></g><circle class="bo" cx="52" r="${W * 0.55}" fill="#e8fbff"/></g>`, 600);
  const off = (x, y) => { const u = (x - sx) * c + (y - y0) * s; return u < 0 ? 1e9 : Math.abs((x - sx) * s - (y - y0) * c); };
  for (const o of tdb.enemies) if (o.hp > 0 && !o.def.pile && off(...tdbHead(o)) <= W + o.size * 0.25) tdbDamage(o, tdbDm(t) * k, t, big);
  tdbShakeMap?.(big ? 7 : 2, big ? 320 : 120);
  if (tdb.basses && tdbGlacW().prim) for (const S of tdb.basses) { const [bx, by] = tdbS(S.B[0], S.B[1]); if (S.off > tdb.time || tdb.time < S.ok || off(bx, by) > Math.min(S.B[2], S.B[3]) + W) continue; if (big) tdbPrimTrenca(S, Object.values(tdb.towers).map(q => TD_DEFENDERS[q.id].prim).filter(Boolean)); else S.clav += D.clavilla; } // (el Gel prim: trenca les basses que travessa)
}

// ---- la Gran Arxivera: les fitxes de les que cauen (t.arx: la vida que tenien, de més a menys)
function tdbGmArxiva(e) {
  for (const t of Object.values(tdb.towers)) { const A = TD_DEFENDERS[t.id].arxiu; if (!A || e.def.fake || e.def.pile) continue; const L = t.arx ||= [];
    if (L.length >= A.max && e.maxHp <= L[L.length - 1]) continue; L.push(e.maxHp); L.sort((a, b) => b - a); L.length = Math.min(L.length, A.max);
    if (tdbFxOn() && !(t.arxAt > tdb.time)) { t.arxAt = tdb.time + 0.25; tdbMtFly(tdbHead(e), tdbGmPt(t, 60, 66), TD_ART.granarxivera.projs[e.uid % 6], 0.5, null, 0.3, true); } }
}
function tdbGmFitxa(t, o, k = 1, from) {
  const A = TD_DEFENDERS.granarxivera.arxiu, v = t.arx?.shift() || 0, i = (t.shots + (tdb.enemies.indexOf(o) || 0)) % 6; // (la fitxa més bona primer)
  tdbProjectile(t, o, t.stats.dmg * k + Math.min(t.stats.dmg * A.top, v * A.k), { from: from || tdbThrowFrom(t, "c"), html: TD_ART.granarxivera.projs[(i + 6) % 6], big: v > 0 }); if (v) tdbLast().scale *= 1.2;
}

// ---- el Drac de l'hivern: l'alé (un con de neu) i el bosc que naix al tram que ha gelat
function tdbGmAle(t, a, k, big) {
  const D = TD_DEFENDERS.drachivern.ale, [sx, sy] = tdbGmPt(t, 14, 34), R = t.stats.range * 1.05, h = D.half * Math.PI / 180, W = Math.tan(h) * R;
  tdbGz(`gm-ale${big ? " big" : ""}`, sx, sy, `<g transform="rotate(${(a * 57.2958).toFixed(1)})"><g class="al"><path d="M0 -6 L${(R * 0.94).toFixed(0)} ${(-W).toFixed(0)} Q${(R * 1.08).toFixed(0)} 0 ${(R * 0.94).toFixed(0)} ${W.toFixed(0)} L0 6 Z" fill="${D.foc ? "#ff5a1e" : "#a8ecff"}" opacity="${D.foc ? 0.5 : 0.32}"/><path d="M0 -3 L${(R * 0.8).toFixed(0)} ${(-W * 0.5).toFixed(0)} Q${(R * 0.92).toFixed(0)} 0 ${(R * 0.8).toFixed(0)} ${(W * 0.5).toFixed(0)} L0 3 Z" fill="${D.foc ? "#ffe27a" : "#fff"}" opacity="${D.foc ? 0.7 : 0.4}"/></g>${Array.from({ length: 9 }, (_, i) => { const u = R * (0.55 + (i * 37 % 45) / 100), v = ((i * 53 % 100) / 50 - 1) * u * Math.tan(h) * 0.85; return `<g class="fl" style="--dx:${u.toFixed(0)}px;--dy:${v.toFixed(0)}px;animation-delay:calc(${(i * 0.03).toFixed(2)}s / var(--tv, 1))">${D.foc ? `<path d="M0 -17Q12 -4 7 8Q0 15 -7 8Q-12 -2 0 -17Z" fill="${i % 3 ? "#ff8a2a" : "#e02a4a"}" stroke="#ffe27a" stroke-width="2"/>` : i % 3 ? `<path d="M0 -11 V11 M-9.5 -5.5 L9.5 5.5 M-9.5 5.5 L9.5 -5.5" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>` : `<path d="M0 0 C5 -4 6 -11 0 -16 C-6 -11 -5 -4 0 0 Z" fill="#ffd04a" stroke="#b8862c" stroke-width="1.6"/>`}</g>`; }).join("")}</g>`, 700);
  tdbRestart(t.svg, "bufa");
  for (const o of tdbReal(t)) { const q = tdbGmAng(t, o) - a; if (Math.abs(Math.atan2(Math.sin(q), Math.cos(q))) <= h * 1.15) { tdbDamage(o, tdbDm(t) * k, t, big); tdbSlow(o, D.slow, D.dur); if (D.foc && o.hp > 0) tdbCrema(t, o, D.dps, D.crema); } }
}
const gmBedoll = (x, y, s, i) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s})"><g class="gb" style="animation-delay:calc(${(i * 0.07).toFixed(2)}s / var(--tv, 1))"><path d="M0 0 V-52 M0 -30 L-13 -46 M0 -22 L13 -40" stroke="#2a2620" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M0 0 V-52 M0 -30 L-13 -46 M0 -22 L13 -40" stroke="#f4f0e6" stroke-width="5.6" stroke-linecap="round" fill="none"/><path d="M-2 -10 h4 M-1 -18 h3 M-2 -38 h4" stroke="#2a2620" stroke-width="2.4"/>${[[0, -56], [-15, -50], [15, -44], [-6, -44], [8, -52]].map(([a, b], k) => `<path transform="translate(${a} ${b}) rotate(${k * 50 - 90})" d="M0 0 C6 -4 7 -12 0 -17 C-7 -12 -6 -4 0 0 Z" fill="${k % 2 ? "#ffe07a" : "#ffd04a"}" stroke="#b8862c" stroke-width="1.4"/>`).join("")}</g></g>`;
function tdbGmBosc(t, P, d, F) { // un tram gelat amb bedolls a les vores: les que passen, a poc a poc
  const a = Math.max(0, d - F.len / 2), b = Math.min(P.total, d + F.len / 2), pts = [], arb = []; for (let s = a; s <= b; s += 12) pts.push(tdbS(...P.at(s)).map(v => v.toFixed(0)).join(","));
  for (const q of (tdb.desfets || []).filter(q => q.gm === t)) q.until = 0;
  for (let s = a + 14, i = 0; s < b; s += 44, i++) { const [x, y] = tdbS(...P.at(s)), [x2, y2] = tdbS(...P.at(Math.min(P.total, s + 6))), n = Math.atan2(y2 - y, x2 - x) + Math.PI / 2, m = i % 2 ? 48 : -48; arb.push([x + Math.cos(n) * m, y + Math.sin(n) * m, 0.8 + (i * 7 % 4) * 0.08, i]); }
  const g = el("g", { class: "tdb-desfet gm-bosc" }, $("tdb-lines")), L = (w, at) => `<polyline points="${pts.join(" ")}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${at}/>`;
  g.innerHTML = L(82, 'stroke="#e8f8ff" opacity="0.8"') + L(60, 'stroke="#a8dcf0"') + L(8, 'stroke="#ffd04a" stroke-dasharray="1 38" opacity="0.8"') + arb.sort((p, q) => p[1] - q[1]).map(q => gmBedoll(...q)).join("");
  (tdb.desfets ||= []).push({ P, a, b, F, until: tdb.time + F.dur, el: g, gm: t });
}

// ---- l'Eruga d'expedició: ix pel camí amb la pala, espenta el que troba i torna. t.er: { P, d, s (-1 puja, 1 torna), d0, d1 }
function tdbGmEruga(t, dt) {
  const D = TD_DEFENDERS.erugaexp.eruga;
  let R = t.er; const dins = R && tdb.paths.includes(R.P);
  if (!dins || R.r !== t.stats.range || R.lloc !== t.slot) { const [x, y] = tdb.world.slots[t.slot], r = t.stats.range; let best = null; // el tros de camí més llarg que té a l'abast
    for (const P of tdb.paths) { let a = null; for (let d = 0; d <= P.total + 10; d += 10) { const [u, v] = P.at(Math.min(d, P.total)), on = d <= P.total && Math.hypot(u - x, v - y) <= r; if (on && a == null) a = d; if (!on && a != null) { if (!best || d - a > best.d1 - best.d0) best = { P, d0: a, d1: d - 10 }; a = null; } } }
    if (!best) return; R?.g?.remove(); R = t.er = { ...best, r: t.stats.range, lloc: t.slot, d: best.d1, s: 0, pal: new Map(), tic: 0 }; if (R.d1 - R.d0 > D.len) { const m = (R.d0 + R.d1) / 2; R.d0 = m - D.len / 2; R.d1 = m + D.len / 2; } R.d = R.d1; }
  if (!R.g?.isConnected) { R.g = el("g", { class: "tdb-gmeruga" }, $("tdb-fx")); R.g.innerHTML = `<g transform="scale(0.72) translate(-60 -92)">${TD_ART.erugaexp.cotxe}</g>`; }
  if (t.svg && !t.svg.classList.contains("fora")) t.svg.classList.add("fora"); // (en potenciar-la es torna a pintar)
  const viu = tdb.enemies.length > 0, k = t.turbo > tdb.time ? 2.6 : 1, para = t.sleepT > 0;
  if (R.s === 0 && viu && !para) { R.s = -1; }
  if (!para) { R.d += R.s * (R.s < 0 ? D.v * k : D.torna) * dt; if (R.s < 0 && R.d <= R.d0) { R.d = R.d0; R.s = 1; } if (R.s > 0 && R.d >= R.d1) { R.d = R.d1; R.s = viu ? -1 : 0; } }
  const [x, y] = R.P.at(R.d), [x2, y2] = R.P.at(Math.max(0, R.d - 10)), [sx, sy] = tdbS(x, y), [ax] = tdbS(x2, y2); if (Math.abs(ax - sx) > 2) R.m = ax > sx ? -1 : 1;
  t.fx = null; R.g.setAttribute("transform", `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(${R.m || 1} 1)`); R.g.classList.toggle("roda", R.s !== 0 && !para); R.g.classList.toggle("turbo", k > 1); R.x = sx; R.y = sy;
  if (R.s >= 0 || para) return;
  const tic = (R.tic -= dt) <= 0; if (tic) R.tic = D.every;
  for (const e of tdb.enemies) if (e.hp > 0 && !e.def.pile && !e.def.fake && tdbP(e) === R.P && e.dist < R.d + 14 && e.dist > R.d - 46) { // davant de la pala
    const n = R.pal.get(e.uid) || 0, max = tdbGmBoss(e) ? D.boss : D.max * (k > 1 ? 1.5 : 1); if (n < max) { const to = Math.max(0, R.d - 46), v = Math.min(max - n, Math.max(0, e.dist - to), 240 * dt); e.dist -= v; R.pal.set(e.uid, n + v); }
    if (tic) { tdbDamage(e, tdbDm(t) * D.k * (k > 1 ? TD_DEFENDERS.erugaexp.special.mult : 1), t); if (tdbFxOn()) tdbBurst("neu", ...tdbS(...tdbPos(e)), 26, "#eaf6ff"); } }
}

// ---- Fenrir: la mossegada i la cacera
function tdbGmBoca(x, y, s, c = TD_GLOW.fau, f = "#0c2a30") { // les dues mandíbules que es tanquen
  const d = n => Array.from({ length: 5 }, (_, i) => `L${-34 + i * 17 + 8.5} ${n * 4} L${-34 + (i + 1) * 17} ${n * -14}`).join(" ");
  tdbGz("gm-boca", x, y, `<g transform="scale(${s})"><g class="bs"><path d="M-44 -30 Q0 -58 44 -30 L34 -14 ${[4, 3, 2, 1, 0].map(i => `L${-34 + i * 17 + 8.5} 6 L${-34 + i * 17} -14`).join(" ")} Z" fill="${f}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/></g><g class="bi"><path d="M-40 28 Q0 52 40 28 L34 14 ${[4, 3, 2, 1, 0].map(i => `L${-34 + i * 17 + 8.5} -5 L${-34 + i * 17} 14`).join(" ")} Z" fill="${f}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/></g></g>`, 520);
}
const tdbGmFuria = t => tdb.torbOn > tdb.time ? 1 + TD_DEFENDERS.fenrir.furia : 1; // (al Torb, dins de la ràfega)
function tdbGmDevora(t, o, at) { if (o.hp <= 0 || tdbGmBoss(o) || o.hp > o.maxHp * at) return; tdbTellE(o, "nyac!", TD_GLOW.fau); tdbDamage(o, o.hp * 25, t, true); }

// ---- el Parc del permagel: la potada que gela
function tdbGmGebre(t, big) {
  const [sx, sy] = tdbS(...tdbTPos(t)), R = t.stats.range;
  tdbGz(`gm-gebre${big ? " big" : ""}`, sx, sy, `<circle class="ge" r="${R}" fill="#a8ecff" fill-opacity="${big ? 0.22 : 0.1}" stroke="#e8fbff" stroke-width="${big ? 9 : 5}"/>${Array.from({ length: big ? 14 : 8 }, (_, i) => { const a = i * 2.4, r = R * (0.35 + (i * 29 % 60) / 100); return `<g transform="translate(${(Math.cos(a) * r).toFixed(0)} ${(Math.sin(a) * r).toFixed(0)})"><path class="cr" style="animation-delay:calc(${(r / R * 0.3).toFixed(2)}s / var(--tv, 1))" d="M-9 4 L-5 -20 L0 -30 L5 -18 L10 4 Z M8 5 L13 -12 L18 5 Z" fill="#c8f2ff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></g>`; }).join("")}`, big ? 1300 : 750, "tdb-lines");
}

tdRols({ eruga: { treu: t => { t.er?.g?.remove(); t.er = null; } } }); // (Marc, 30/12: en vendre-la es quedava al camí)
tdRolsTir({
  rosa(t, e) { if (t.skip) { t.skip = false; return; } const [sx, sy] = tdbS(...tdbTPos(t)), [x, y] = tdbS(...tdbPos(e)), n = (t.shots - 1) % 7; tdbGmRosa(t, Math.atan2(y - sy, x - sx), 1); const q = t.svg?.querySelector(`.cu.k${n}`); if (q) tdbRestart(q, "bat"); },
  branques(t, e) { tdbGmMira(t, e); if (t.skip) { t.skip = false; return; } tdbGmBranques(t, e, TD_DEFENDERS.llopgel.branques.len, 1); },
  rail(t, e) { tdbGmMira(t, e); if (t.skip) { t.skip = false; return; } tdbRestart(t.svg, "carrega"); tdbLater(0.35, () => { if (!tdbLive() || tdb.towers[t.slot] !== t) return; const o = e.hp > 0 ? e : tdbTargets(t)[0]; if (o) { tdbRestart(t.svg, "tira"); tdbGmRaig(t, o, 1); } }); },
  arxiu(t, e) { if (t.skip) { t.skip = false; return; } tdbGmFitxa(t, e); },
  ale(t, e) { tdbGmMira(t, e); if (t.skip) { t.skip = false; return; } tdbGmAle(t, tdbGmAng(t, e), 1); },
  eruga(t, e) { if (t.skip) { t.skip = false; return; } const R = t.er; tdbProjectile(t, e, t.stats.dmg, { from: R ? tdbM(R.x, R.y - 40) : tdbThrowFrom(t, "c") }); },
  fenrir(t, e) { tdbGmMira(t, e); if (t.skip) { t.skip = false; return; } tdbRestart(t.svg, "mossega"); const [x, y] = tdbHead(e); tdbGmBoca(x, y, 0.8 + e.size / 200);
    tdbLater(0.2, () => { if (!tdbLive() || e.hp <= 0) return; const F = TD_DEFENDERS.fenrir, [u, v] = tdbPos(e); tdbDamage(e, tdbDm(t) * tdbGmFuria(t), t); for (const o of tdb.enemies) if (o !== e && o.hp > 0 && !o.def.pile && tdbDistTo(o, u, v) <= F.boca.radius) tdbDamage(o, tdbDm(t) * F.boca.side * tdbGmFuria(t), t); tdbGmDevora(t, e, F.boca.at); }); },
  parc(t, e) { if (t.skip) { t.skip = false; return; } const G = TD_DEFENDERS.parcgel.gebre, bou = t.shots % 2; tdbRestart(t.svg, bou ? "bou" : "ren", bou ? "ren" : "bou"); tdbGmGebre(t, false);
    for (const o of tdbReal(t)) { tdbDamage(o, tdbDm(t), t); tdbSlow(o, G.slow, G.dur); if (bou && o.hp > 0) o.dist = Math.max(0, o.dist - (tdbGmBoss(o) ? G.boss : G.knock)); } },
});
Object.assign(TD_SPECIAL_FX, {
  rosasencera: (t, s, target, ab) => { t.skip = true; const [sx, sy] = tdbS(...tdbTPos(t)), [x, y] = tdbS(...tdbPos(target)); tdbRestart(t.svg, "rosa"); for (const o of tdbGmRosa(t, Math.atan2(y - sy, x - sx), s.mult * ab, true)) tdbSlow(o, s.slow, s.dur); tdbSay(t, "r = cos 7θ", TD_GLOW.alg); },
  rebase: (t, s, target, ab) => { t.skip = true; tdbGmBranques(t, target, s.len, s.mult * ab, true); tdbSay(t, "git branch", TD_GLOW.prg); },
  sobrecarrega: (t, s, target, ab) => { t.skip = true; tdbRestart(t.svg, "carrega"); tdbSay(t, "sobrecàrrega!", TD_GLOW.maq); tdbLater(0.5, () => { if (!tdbLive() || tdb.towers[t.slot] !== t) return; const L = tdbReal(t), o = L.length ? tdbCrowdest(L, 90) : target; if (o.hp > 0) { tdbRestart(t.svg, "tira"); tdbGmRaig(t, o, s.mult * ab, true); } }); },
  expedient: (t, s, target, ab) => { t.skip = true; const L = tdbReal(t).sort((a, b) => b.hp - a.hp); if (!L.length) L.push(target); tdbRestart(t.svg, "obri"); for (let i = 0; i < s.n; i++) tdbLater(i * 0.07 + 0.001, () => { const o = L[i % L.length].hp > 0 ? L[i % L.length] : tdbTargets(t)[0]; if (tdbLive() && o) tdbGmFitxa(t, o, s.mult * ab, tdbM(...tdbGmPt(t, 20 + i * 80 / Math.max(1, s.n - 1), 30))); }); tdbSay(t, "expedient obert", TD_GLOW.dad); },
  nevada: (t, s, target, ab) => { t.skip = true; tdbGmAle(t, tdbGmAng(t, target), s.mult * ab, true); const P = tdbP(target), d = target.dist; tdbGmBosc(t, P, d, { ...s.bosc, dur: s.bosc.dur * Math.min(1.5, ab) }); for (const o of tdb.enemies) if (o.hp > 0 && !o.def.pile && tdbP(o) === P && Math.abs(o.dist - d) <= s.bosc.len / 2) tdbCongela(o, s.gela); tdbSay(t, "hivern!", TD_GLOW.mnt); },
  llevaneus: (t, s, target, ab) => { t.skip = true; t.turbo = tdb.time + s.dur * Math.min(1.5, ab); if (t.er) { t.er.s = -1; t.er.pal.clear(); } const c = t.er ? [t.er.x, t.er.y - 90] : tdbS(...tdbTPos(t)); tdbNumber(...c, "a tota màquina!", TD_GLOW.pin, true); for (const o of Object.values(tdb.towers)) if (o.munt) { o.sleepT = 0; tdbDesenterra(o); } },
  cacera: (t, s, target, ab) => { t.skip = true; const P = tdbP(target), g = el("g", { class: "tdb-reno gm-fenrir" }, $("tdb-fx")); g.innerHTML = `<g class="rn-in"><g transform="scale(0.92) translate(-60 -92)">${TD_ART.fenrir.corre}</g></g>`; t.svg?.classList.add("fora"); // de punta a punta del camí
    (tdb.renos ||= []).push({ t, P, d: P.total - 6, end: 8, side: 0, dmg: tdbDm(t) * s.mult * ab * tdbGmFuria(t), hit: new Set(), el: g, v: s.speed, fall: s.fall, devora: s.at, done: () => t.svg?.classList.remove("fora") }); tdbSay(t, "Fenrir s'ha soltat!", TD_GLOW.fau); tdbShakeMap?.(4, 300); },
  permagel: (t, s, target, ab) => { t.skip = true; tdbGmGebre(t, true); tdbRestart(t.svg, "tots"); tdbShakeMap?.(4, 220); for (const o of tdbReal(t)) { tdbDamage(o, tdbDm(t) * s.mult * ab, t, true); tdbCongela(o, s.gela); tdbSlow(o, s.slow, s.dur); }
    if (tdb.basses && tdbGlacW().prim) for (const S of tdb.basses) if (S.off > tdb.time) { S.off = 0; S.clav = 0; S.ok = tdb.time + TD_PRIM.respir; for (const o of tdb.enemies) if (o.bas === S && o.hp > 0 && !o.def.sura) { o.frozenT = 0; tdbCongela(o, s.presa); } const [x, y] = tdbS(S.B[0], S.B[1]); tdbNumber(x, y - 60, "gelat!", "#dff8ff", true); } // (el Gel prim: les que nedaven queden dins)
    tdbSay(t, "permagel", TD_GLOW.cns); },
});
function tdbGmTick(dt) {
  for (const t of Object.values(tdb.towers)) { const D = TD_DEFENDERS[t.id];
    if (D.eruga) tdbGmEruga(t, dt);
    if (D.furia && tdb.torbOn > tdb.time) t.protectUntil = tdb.time + 0.5; // (Fenrir: la ràfega no el gela)
    if (D.arxiu && (t.arT = (t.arT || 0) - dt) <= 0) { t.arT = 0.3; for (const o of tdbInRange(t)) if (o.def.revifa || o.def.cadena || o.def.fork || o.def.splitInto) o.arxT = tdb.time + 0.8; // (les que reviuen o es dupliquen: arxivades del tot)
      const n = Math.min(6, t.arx?.length || 0); if (n !== t.arN) { t.arN = n; t.svg?.querySelectorAll(".testi path[class]").forEach((g, i) => g.style.opacity = i < n ? 1 : 0.25); } } }
}
