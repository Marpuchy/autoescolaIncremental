// ===== ESTUDI: COMBAT · les Matrícules d'Honor noves de la Metròpoli (una per assignatura) =====
// (un tros de js/td/battle/: l'ordre dels <script> importa; va després de 12-mh-metro.js, del qual fa servir les eines:
// tdbMtTop, tdbHead, tdbMtFx, tdbMtFly, tdbMtNear). Les dades, a TD_DEFENDERS (data.js: metro + mtT + mtShot). Els tirs
// van a TDB_MT_SHOT, les habilitats a TD_SPECIAL_FX i el pas per fotograma a tdbMhNouTick (des de tdbMhMetroTick).

const MN_ART = {
  // un gat que salta (de perfil, mirant a +x): les potes esteses, la cua enlaire, els ulls grocs
  gat: `<g transform="scale(1.1)"><path d="M-12 -1 C-10 -7 4 -8 9 -4 L13 -8 L13 -2 C14 2 10 4 6 3 L-6 3 L-12 6 Z" fill="#10161c" stroke="${TD_GLOW.fau}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M9 -4 L10 -9 L12 -5 Z" fill="#10161c" stroke="${TD_GLOW.fau}" stroke-width="1.2"/><circle cx="11" cy="-3" r="1.1" fill="#ffe14a"/>
    <path d="M-12 -1 C-18 -4 -20 -10 -16 -14" stroke="${TD_GLOW.fau}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M6 3 L12 6 M-6 3 L-12 8" stroke="${TD_GLOW.fau}" stroke-width="1.6" stroke-linecap="round"/></g>`,
};
const tdbMnScratch = (x, y) => tdbMtFx(`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">${[-6, 0, 6].map(d => `<path d="M${d - 6} -8 L${d + 6} 8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M${d - 6} -8 L${d + 6} 8" stroke="${TD_GLOW.fau}" stroke-width="5" opacity="0.4" stroke-linecap="round"/>`).join("")}</g>`, 450, "flash");

Object.assign(TDB_MT_SHOT, {
  // Nau de ping: un làser verd recte des de la nau, i un ping (un anell) on pega
  laserping(t, [e], D) { const [tx, ty] = tdbMtTop(t), [x, y] = tdbHead(e);
    tdbMtFx(`<line x1="${tx.toFixed(0)}" y1="${ty.toFixed(0)}" x2="${x.toFixed(0)}" y2="${y.toFixed(0)}" stroke="${TD_GLOW.prg}" stroke-width="9" opacity="0.3" stroke-linecap="round"/><line x1="${tx.toFixed(0)}" y1="${ty.toFixed(0)}" x2="${x.toFixed(0)}" y2="${y.toFixed(0)}" stroke="#e8fff2" stroke-width="2.6" stroke-linecap="round"/>
      <circle class="mn-ping" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="14" fill="none" stroke="${TD_GLOW.prg}" stroke-width="2.4"/>`, 380, "flash");
    tdbDamage(e, t.stats.dmg, t); },
  // (16/12) Nau de ping: el ping puja de la nau cap al cel i el raig cau damunt de la distracció; com més lluny, més mal
  pingcel(t, [e], D) { const [tx, ty] = tdbMtTop(t), [x, y] = tdbHead(e), [ax, ay] = tdbTPos(t), [ex, ey] = tdbPos(e), far = Math.hypot(ex - ax, ey - ay), k = 1 + Math.min(D.far.max, far / D.far.per);
    const sky = ($("tdb-svg")?.viewBox?.baseVal?.y ?? 0) - 20; // (16/12) fins dalt de tot de la pantalla, a pujar i a baixar
    tdbMtFx(`${tdbMnLine([tx, ty], [tx, sky], TD_GLOW.prg, 3)}<circle class="mn-ping" cx="${tx.toFixed(0)}" cy="${ty.toFixed(0)}" r="12" fill="none" stroke="${TD_GLOW.prg}" stroke-width="2"/>`, 300, "flash");
    tdbLater(0.22 + far / 3000, () => { if (!tdb || tdb.over || e.hp <= 0) return; const [hx, hy] = tdbHead(e);
      tdbMtFx(`${tdbMnLine([hx, sky], [hx, hy], TD_GLOW.prg, 4 + (k - 1) * 3)}<circle class="mn-ping" cx="${hx.toFixed(0)}" cy="${hy.toFixed(0)}" r="${(14 + (k - 1) * 12).toFixed(0)}" fill="none" stroke="${TD_GLOW.prg}" stroke-width="2.4"/>`, 380, "flash");
      tdbDamage(e, t.stats.dmg * k, t); if (k > 1.6) tdbNumber(hx, hy - 30, `📡 ×${k.toFixed(1).replace(".", ",")}`, TD_GLOW.prg); }); },
  // Colònia de gats: un gat salta en arc des del carreró, esgarrapa i torna; el primer colp a cada una, emboscada (×2)
  gat(t, [e], D) { const from = tdbMtTop(t), to = tdbHead(e);
    tdbMtFly(from, to, MN_ART.gat, 0.42, () => { if (e.hp <= 0) return; const [x, y] = tdbHead(e), met = (e.gats ||= new Set()), first = !met.has(t.uid); met.add(t.uid);
      tdbDamage(e, t.stats.dmg * (first ? D.ambush : 1), t); tdbMnScratch(x, y); tdbMnClaw(t, e);
      if (first) tdbNumber(x, y - 30, "😼 emboscada ×2", TD_GLOW.fau);
      tdbMtFly([x, y], from, MN_ART.gat, 0.4, null, 0.3); }, 0.5); },
});
// l'esgarrapada: fa mal uns segons (com el verí, però d'ombra)
function tdbMnClaw(t, e) { const S = TD_DEFENDERS[t.id].scratch; e.dot = Math.max(e.dotT > 0 ? e.dot : 0, t.stats.dmg * S.dps); e.dotT = Math.max(e.dotT, S.dur); e.dotEl = "ombra"; }

Object.assign(TD_SPECIAL_FX, {
  // Nau de ping: abducció. Un raig tractor (un con de llum verda) alça la més forta i la torna a l'entrada del camí
  abduccio: (t, s, target, ab) => {
    const pool = tdbInRange(t).filter(o => !o.def.pile && !o.def.fake), e = pool.filter(o => !o.def.boss).sort((a, b) => b.hp - a.hp)[0] || pool[0]; if (!e) return;
    const [tx, ty] = tdbMtTop(t), [x, y] = tdbHead(e), boss = !!e.def.boss;
    tdbMtFx(`<path d="M${(tx - 8).toFixed(0)} ${ty.toFixed(0)} L${(x - 26).toFixed(0)} ${(y + 22).toFixed(0)} L${(x + 26).toFixed(0)} ${(y + 22).toFixed(0)} L${(tx + 8).toFixed(0)} ${ty.toFixed(0)} Z" fill="${TD_GLOW.prg}" opacity="0.28"/>
      ${[0, 1, 2].map(i => `<ellipse class="mn-tractor" style="animation-delay:calc(${(i * 0.18).toFixed(2)}s / var(--tv, 1))" cx="${x.toFixed(0)}" cy="${(y + 14).toFixed(0)}" rx="22" ry="6" fill="none" stroke="#e8fff2" stroke-width="2"/>`).join("")}`, 900, "flash");
    e.stunT = Math.max(e.stunT, boss ? s.stun : 0.8); e.el?.classList.add("mn-abduct");
    tdbNumber(tx, ty - 50, boss ? "🛸 abducció! (el cap, atordit)" : "🛸 abducció!", TD_GLOW.prg, true);
    tdbLater(0.8, () => { if (!tdb || tdb.over) return; e.el?.classList.remove("mn-abduct"); if (e.hp <= 0) return;
      tdbDamage(e, t.stats.dmg * s.mult * ab, t, true);
      if (!boss && e.hp > 0) { e.dist = 0; const [nx, ny] = tdbS(...tdbPos(e)); tdbBurst("rafega", nx, ny - 20, 40, TD_GLOW.prg); } });
  },
  // Colònia de gats: tota la colònia salta alhora, un gat per distracció
  colonia: (t, s, target, ab) => {
    const all = tdbInRange(t).filter(o => !o.def.pile).sort((a, b) => b.dist - a.dist).slice(0, s.n); if (!all.length) return;
    const [tx, ty] = tdbMtTop(t);
    all.forEach((e, i) => tdbLater(i * 0.08, () => { if (!tdb || tdb.over || e.hp <= 0) return; const from = [tx + (i % 3 - 1) * 26, ty + 10];
      const to = tdbHead(e), art = tdbBor(t) ? `<g transform="scale(0.8 ${to[0] >= from[0] ? 0.8 : -0.8})">${MN_ART.gatF}</g>` : MN_ART.gat; tdbMtFly(from, to, art, 0.4, () => { if (e.hp <= 0) return; const [x, y] = tdbHead(e); tdbDamage(e, t.stats.dmg * s.mult * ab, t, true); tdbMnScratch(x, y); tdbMnClaw(t, e); }, 0.6); }));
    tdbNumber(tx, ty - 50, `🐈‍⬛ la colònia! ×${all.length}`, TD_GLOW.fau, true);
  },
});

// el pas per fotograma
function tdbMhNouTick(t, dt) {
  const D = TD_DEFENDERS[t.id];
  tdbMhNouTick2(t, dt);
  if (D.roam && t.svg) { // la nau mira cap on va
    t.dirAcc = (t.dirAcc || 0) + (t.fx ?? 0) - (t.lastFx ?? t.fx ?? 0); t.lastFx = t.fx; const dx = t.dirAcc;
    if (Math.abs(dx) > 8) { t.dirAcc = 0; const left = dx < 0; if (left !== !!t.goLeft) { t.goLeft = left; t.svg.querySelector(".dir")?.setAttribute("transform", left ? "translate(120 0) scale(-1 1)" : ""); } }
  }
  if (D.scan && (t.scanT = (t.scanT ?? 1) - dt) <= 0) { // el ping: destapa els hologrames
    t.scanT = D.scan.every; const [x, y] = tdbTPos(t), [sx, sy] = tdbMtTop(t);
    let n = 0;
    for (const e of tdb.enemies) { if (e.hp <= 0 || tdbDistTo(e, x, y) > D.scan.radius) continue;
      if (e.def.fake) { n++; tdbDamage(e, e.hp + 1, t, true); } else e.revealT = Math.max(e.revealT || 0, D.scan.reveal); }
    const R = tdbS(x + D.scan.radius, y)[0] - tdbS(x, y)[0];
    tdbMtFx(`<ellipse class="mn-scan" cx="${sx.toFixed(0)}" cy="${(sy + 40).toFixed(0)}" rx="${R.toFixed(0)}" ry="${(R * 0.42).toFixed(0)}" fill="none" stroke="${TD_GLOW.prg}" stroke-width="3"/>`, 800);
    if (n) tdbNumber(sx, sy - 40, `📡 ping · ${n} hologrames fora`, TD_GLOW.prg);
  }
}

// ===== (16/12) les altres quatre: Gratacel fractal, Mecha de neó, Parallamps de la tempesta i Riu renaturalitzat =====
Object.assign(MN_ART, {
  // el puny coet del Mecha (mirant a +x): el puny, els nusos i la flama de darrere
  puny: `<path d="M-6 -7 H6 C10 -7 11 -3 11 0 C11 3 10 7 6 7 H-6 Z" fill="#2a1a0a" stroke="#ffb347" stroke-width="1.8"/><path d="M4 -7 V7 M8 -5 V5" stroke="#ffb347" stroke-width="1"/>
    <path d="M-6 -4 L-18 0 L-6 4 Z" fill="#ff4ad8" opacity="0.7"/><path d="M-6 -2 L-12 0 L-6 2 Z" fill="#fff"/>`,
  // la bota del Mecha, que cau de dalt (potada)
  bota: `<g transform="scale(1.6)"><path d="M-14 -22 H6 V-6 H16 C20 -6 22 -2 22 2 H-14 Z" fill="#0c1a24" stroke="${TD_GLOW.maq}" stroke-width="2"/><path d="M-12 -16 H4 M-12 -10 H4" stroke="${TD_GLOW.maq}" stroke-width="1" opacity="0.6"/><path d="M-14 2 H22" stroke="#8a93a2" stroke-width="3"/></g>`,
  // l'eixam de mosquits del Riu (uns quants punts amb ales)
  eixam: `<g transform="scale(2.2)">${[[-6, -2], [0, -6], [5, 0], [-2, 4], [6, -7]].map(([x, y], i) => `<g class="mq m${i}" transform="translate(${x} ${y})"><ellipse rx="1.6" ry="1" fill="#1a1e10"/><ellipse cx="-0.6" cy="-1.4" rx="1.6" ry="0.7" fill="#cfe8ff" opacity="0.7"/><ellipse cx="0.6" cy="-1.4" rx="1.6" ry="0.7" fill="#cfe8ff" opacity="0.7"/></g>`).join("")}</g>`,
  // la crescuda del Riu: una ona (mirant a +x)
  ona: `<g transform="scale(1.4)"><path d="M-22 6 C-18 -6 -6 -14 6 -12 C14 -10 18 -4 14 0 C10 -6 2 -4 2 2 C2 6 8 8 12 6 L-22 6 Z" fill="#1a5a8a" stroke="#4ab8ff" stroke-width="2" stroke-linejoin="round"/>
    <path d="M-16 2 C-12 -4 -4 -8 4 -8" stroke="#e8f8ff" stroke-width="1.4" fill="none"/>${[[-10, -12], [0, -16], [10, -14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#e8f8ff"/>`).join("")}</g>`,
});
const tdbMnLine = (a, b, c, w = 3) => `<line x1="${a[0].toFixed(0)}" y1="${a[1].toFixed(0)}" x2="${b[0].toFixed(0)}" y2="${b[1].toFixed(0)}" stroke="${c}" stroke-width="${w * 3}" opacity="0.28" stroke-linecap="round"/><line x1="${a[0].toFixed(0)}" y1="${a[1].toFixed(0)}" x2="${b[0].toFixed(0)}" y2="${b[1].toFixed(0)}" stroke="#fff" stroke-width="${w * 0.8}" stroke-linecap="round"/><line x1="${a[0].toFixed(0)}" y1="${a[1].toFixed(0)}" x2="${b[0].toFixed(0)}" y2="${b[1].toFixed(0)}" stroke="${c}" stroke-width="${w}" opacity="0.7" stroke-linecap="round"/>`;
// (els que ja són a terra: el riu del Riu renaturalitzat)
const tdbMnRiverHtml = rs => `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="#0a2a46" opacity="0.65" stroke="#4ab8ff" stroke-width="2.4"/>
  ${[-0.5, 0, 0.5].map((k, i) => `<path class="mn-wave w${i}" d="M${(-rs * 0.6).toFixed(0)} ${(k * rs * 0.25).toFixed(0)} q${(rs * 0.15).toFixed(0)} -5 ${(rs * 0.3).toFixed(0)} 0 t${(rs * 0.3).toFixed(0)} 0 t${(rs * 0.3).toFixed(0)} 0 t${(rs * 0.3).toFixed(0)} 0" stroke="#bfe8ff" stroke-width="1.6" fill="none" opacity="0.7"/>`).join("")}
  <path d="M${(-rs * 0.85).toFixed(0)} -4 q-2 -12 2 -20 M${(rs * 0.8).toFixed(0)} -2 q3 -12 -1 -22" stroke="#7ddc5a" stroke-width="2" fill="none"/><ellipse cx="${(rs * 0.3).toFixed(0)}" cy="${(rs * 0.12).toFixed(0)}" rx="7" ry="2.6" fill="#2a6a3a" stroke="#7ddc5a" stroke-width="1"/>`;

// (16/12) el tram de riu: un rectangle de vora a vora del camí (across: de través; along: pel camí), girat com el camí
const TD_RIVER = { across: 116, along: 210 }; // (16/12) el riu corre pel camí (horitzontal on el camí ho és), un poc més llarg
function tdbMnRiverRect(z, p) {
  z.ang = p.ang; const a = p.ang * 180 / Math.PI + (tdb.portrait ? 90 : 0), W = TD_RIVER.across, H = TD_RIVER.along;
  // cap on va l'ona: contra les distraccions, cap a l'entrada del camí (com la crescuda), en pantalla
  let best = null; for (const P of tdb.paths) for (let d = 0; d <= P.total; d += 8) { const [qx, qy] = P.at(d), q = Math.hypot(qx - z.x, qy - z.y); if (!best || q < best.q) best = { q, P, d }; }
  if (best) { const [ax, ay] = tdbS(...best.P.at(Math.min(best.P.total, best.d + 10))), [bx, by] = tdbS(...best.P.at(Math.max(0, best.d - 10))), vx = bx - ax, vy = by - ay, r = a * Math.PI / 180;
    z.flowS = (vx * -Math.sin(r) + vy * Math.cos(r)) >= 0 ? 1 : -1; z.flowX = vx >= 0 ? 1 : -1; }
  z.el.innerHTML = `<g transform="rotate(${a.toFixed(1)})"><rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="10" fill="#0a2a46" opacity="0.75"/>
    <path d="M${-W / 2} ${-H / 2} V${H / 2} M${W / 2} ${-H / 2} V${H / 2}" stroke="#4ab8ff" stroke-width="3"/>
    ${[-0.3, 0, 0.3].map((k, i) => `<path class="mn-wave w${i}" d="M${(k * W).toFixed(0)} ${(-H * 0.44).toFixed(0)} q-6 ${(H * 0.055).toFixed(0)} 0 ${(H * 0.11).toFixed(0)} t0 ${(H * 0.11).toFixed(0)} t0 ${(H * 0.11).toFixed(0)} t0 ${(H * 0.11).toFixed(0)} t0 ${(H * 0.11).toFixed(0)} t0 ${(H * 0.11).toFixed(0)} t0 ${(H * 0.11).toFixed(0)} t0 ${(H * 0.11).toFixed(0)}" stroke="#bfe8ff" stroke-width="1.8" fill="none" opacity="0.7"/>`).join("")}
    ${[[-W / 2 - 4, -H / 2 + 6], [W / 2 + 4, H / 2 - 8], [-W / 2 - 2, H / 2 - 10]].map(([x, y]) => `<path d="M${x} ${y} q-2 -12 2 -22 M${x + 5} ${y} q2 -10 -1 -18" stroke="#7ddc5a" stroke-width="2.2" fill="none"/>`).join("")}
    <ellipse cx="${W * 0.22}" cy="${H * 0.15}" rx="8" ry="3" fill="#2a6a3a" stroke="#7ddc5a" stroke-width="1"/><circle cx="${W * 0.24}" cy="${H * 0.13}" r="2" fill="#ff4ad8"/></g>`;
}

Object.assign(TDB_MT_SHOT, {
  // Gratacel fractal: un feix de llum; cada «branch.every» tirs es ramifica en Y (cada branca, dues més)
  fractal(t, [e], D) { const B = D.branch, n = t.frN = (t.frN || 0) + 1, from = tdbMtTop(t), to = tdbHead(e);
    tdbMtFx(tdbMnLine(from, to, TD_GLOW.alg), 320, "flash"); tdbDamage(e, t.stats.dmg, t);
    if (n % B.every) return;
    const hit = new Set([e]); let front = [e];
    for (let g = 1; g <= B.gens; g++) { const next = [];
      for (const a of front) for (const b of tdbMtNear(a, B.jump, hit).slice(0, 2)) { hit.add(b); next.push(b); const gg = g;
        tdbLater(g * 0.12, () => { if (!tdb || tdb.over || b.hp <= 0) return; tdbMtFx(tdbMnLine(tdbHead(a), tdbHead(b), TD_GLOW.alg, 3 - gg), 320, "flash"); tdbDamage(b, t.stats.dmg * Math.pow(B.fall, gg), t); }); }
      front = next; if (!front.length) break; }
    tdbNumber(to[0], to[1] - 30, "⑂ fractal", TD_GLOW.alg); },
  // Mecha de neó: el puny coet, amb esquitx, i torna al braç
  puny(t, [e], D) { // (16/12) el puny ix disparat del braç del dibuix i hi torna
    const fist = t.svg?.querySelector(".fist"), from = fist ? tdbS(...tdbThrowFrom(t, "c", ".fist")) : tdbMtTop(t);
    if (fist) { fist.style.opacity = 0; clearTimeout(t.fistTO); t.fistTO = setTimeout(() => { fist.style.opacity = ""; }, 900 / Math.max(1, tdb.speed || 1)); }
    tdbMtFly(from, tdbHead(e), MN_ART[D.trossos ? "punyGel" : "puny"], 0.32, () => { if (e.hp <= 0) return; const [x, y] = tdbPos(e), [hx, hy] = tdbHead(e);
      tdbDamage(e, t.stats.dmg, t); for (const o of tdb.enemies) if (o !== e && o.hp > 0 && !o.def.pile && tdbDistTo(o, x, y) <= D.fistR) tdbDamage(o, t.stats.dmg * 0.5, t);
      tdbBurst("rafega", hx, hy, 34, "#ffb347"); tdbMtFly([hx, hy], from, MN_ART[D.trossos ? "punyGel" : "puny"], 0.3, null, 0.1); }, 0.12); },
  // Parallamps: el llamp cau del núvol i salta a una altra
  llamp(t, [e], D) { const [x, y] = tdbHead(e); tdbBolt([x + (Math.random() - 0.5) * 60, y - 230], [x, y], "#ffe14a"); tdbDamage(e, t.stats.dmg, t);
    const o = tdbMtNear(e, D.arc2.jump, new Set([e]))[0]; if (o) { tdbBolt([x, y], tdbHead(o), "#ffe14a"); tdbDamage(o, t.stats.dmg * D.arc2.k, t); } },
});

Object.assign(TD_SPECIAL_FX, {
  // Gratacel fractal: dos gratacels menuts naixen al costat i disparen uns segons
  replica: (t, s, target, ab) => {
    const [sx, sy] = tdbS(...tdbTPos(t)), dur = s.dur * Math.min(1.5, ab), minis = [-1, 1].slice(0, s.n).map(k => [sx + k * 78, sy + 6]);
    const art = ([x, y]) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><g class="mn-mini"><path d="M-10 0 V-42 L0 -50 L10 -42 V0 Z" fill="#120e26" stroke="${TD_GLOW.alg}" stroke-width="2"/>${[0, 1, 2, 3].map(r => `<rect x="-6" y="${-38 + r * 9}" width="4" height="5" fill="#ffe14a"/><rect x="2" y="${-38 + r * 9}" width="4" height="5" fill="${r % 2 ? "#2a2450" : "#ffe14a"}"/>`).join("")}<circle cy="-53" r="2" fill="#ff4ad8"/><ellipse cy="2" rx="16" ry="4" fill="${TD_GLOW.alg}" opacity="0.2"/></g></g>`;
    const ms = dur * 1000 / Math.max(1, tdb.speed || 1); tdbMtFx(minis.map(art).join(""), ms, "mn-replica mn-long").style.animationDuration = `${ms}ms`;
    for (let k = 0; k * s.rate < dur; k++) tdbLater(0.3 + k * s.rate, () => { if (!tdb || tdb.over) return; const pool = tdbInRange(t).filter(o => !o.def.pile);
      minis.forEach(([x, y], i) => { const e = pool[i % Math.max(1, pool.length)]; if (!e) return; tdbMtFx(tdbMnLine([x, y - 50], tdbHead(e), TD_GLOW.alg, 2), 260, "flash"); tdbDamage(e, t.stats.dmg * s.mult * ab, t, true); }); });
    tdbNumber(sx, sy - 110, "🏙️ rèplica!", TD_GLOW.alg, true);
  },
  // Mecha de neó: potada. La bota cau damunt del grup més atapeït: mal, atordiment i una ona
  potada: (t, s, target, ab) => {
    const pool = tdbInRange(t).filter(o => !o.def.pile); if (!pool.length) return;
    const e = pool.map(o => [o, pool.filter(q => tdbDistTo(q, ...tdbPos(o)) <= s.radius).length]).sort((a, b) => b[1] - a[1])[0][0];
    const [wx, wy] = tdbPos(e), [x, y] = tdbS(wx, wy), R = tdbS(wx + s.radius, wy)[0] - x;
    tdbMtFly([x, y - 280], [x, y - 10], MN_ART[s.gela ? "botaGel" : "bota"], 0.35, () => {
      tdbMtFx(`<ellipse class="mn-shock" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${R.toFixed(0)}" ry="${(R * 0.42).toFixed(0)}" fill="${TD_GLOW.maq}" fill-opacity="0.15" stroke="${TD_GLOW.maq}" stroke-width="5"/>
        <g transform="translate(${x.toFixed(0)} ${(y - 10).toFixed(0)})">${MN_ART[s.gela ? "botaGel" : "bota"]}</g>`, 700, "flash");
      tdbShakeMap?.(6, 260);
      for (const o of tdb.enemies) if (o.hp > 0 && !o.def.pile && tdbDistTo(o, wx, wy) <= s.radius) { tdbDamage(o, t.stats.dmg * s.mult * ab, t, true); o.stunT = Math.max(o.stunT, o.def.boss ? s.stun / 3 : s.stun); }
    }, 0);
    const [tx, ty] = tdbMtTop(t); tdbNumber(tx, ty - 60, "🦶 potada!", TD_GLOW.maq, true);
  },
  // Parallamps: tempesta. Un núvol damunt d'un tram del camí: llamps a l'atzar i pluja que alenteix
  tempestaurbana: (t, s, target, ab) => {
    const e0 = target || tdbInRange(t)[0]; if (!e0) return;
    const [wx, wy] = tdbPos(e0), [x, y] = tdbS(wx, wy), R = tdbS(wx + s.radius, wy)[0] - x, cy = Math.max(60, y - 190), dur = s.dur * Math.min(1.5, ab);
    const cloud = [ // (16/12) capes amb opacitat diferent: darrere, clares i transparents; davant, fosques; reflexos dalt
      [-0.75, -2, 0.3, "#5a6280", 0.35], [-0.4, -16, 0.4, "#5a6280", 0.4], [0.05, -22, 0.44, "#5a6280", 0.38], [0.45, -14, 0.36, "#5a6280", 0.35], [0.8, 0, 0.28, "#5a6280", 0.3],
      [-0.55, 2, 0.34, "#3e4560", 0.65], [-0.15, -8, 0.42, "#3e4560", 0.7], [0.3, -6, 0.4, "#3e4560", 0.68], [0.65, 4, 0.3, "#3e4560", 0.6],
      [-0.35, 12, 0.34, "#262a3a", 0.92], [0.05, 10, 0.4, "#262a3a", 0.95], [0.45, 12, 0.34, "#262a3a", 0.92], [-0.2, -24, 0.16, "#8a92b0", 0.22], [0.25, -28, 0.18, "#8a92b0", 0.2]]
      .map(([k, dy, r, c, o]) => `<circle cx="${(x + k * R).toFixed(0)}" cy="${(cy + dy).toFixed(0)}" r="${(r * R).toFixed(0)}" fill="${c}" opacity="${o}"/>`).join("");
    const rain = Array.from({ length: Math.round(R / 7) }, (_, i) => { const xx = x - R * 0.8 + i / Math.max(1, Math.round(R / 7) - 1) * R * 1.6; return `<path class="mt-drop" style="animation-delay:calc(-${(i * 0.11 % 0.5).toFixed(2)}s / var(--tv, 1))" d="M${xx.toFixed(0)} ${(cy + R * 0.3).toFixed(0)} l-3 14" stroke="#4af0ff" stroke-width="2.4" stroke-linecap="round"/>`; }).join("");
    const ms = dur * 1000 / Math.max(1, tdb.speed || 1); tdbMtFx(`<g class="mn-storm">${cloud}</g><g class="mt-rainbox" style="--fall:${(y - cy - R * 0.3).toFixed(0)}px">${rain}</g>`, ms, "mn-long").style.animationDuration = `${ms}ms`;
    for (let k = 0; k * s.every2 < dur; k++) tdbLater(0.2 + k * s.every2, () => { if (!tdb || tdb.over) return;
      const pool = tdb.enemies.filter(o => o.hp > 0 && !o.def.pile && tdbDistTo(o, wx, wy) <= s.radius); for (const o of pool) tdbSlow(o, s.slow, 0.6);
      const o = pool[Math.floor(Math.random() * pool.length)]; if (!o) return; const [hx, hy] = tdbHead(o);
      tdbBolt([hx + (Math.random() - 0.5) * 40, cy + R * 0.2], [hx, hy], "#ffe14a"); tdbDamage(o, t.stats.dmg * s.mult * ab, t, true); });
    tdbNumber(x, cy - R * 0.5, "⛈️ tempesta!", "#ffe14a", true);
  },
  // (16/12) Riu renaturalitzat: plaga de mosquits. De cada tram de riu ixen eixams que piquen les de l'abast
  mosquits: (t, s, target, ab) => {
    const zs = (t.zones || []).filter(z => z.life > 0), pool = tdbInRange(t).filter(o => !o.def.pile).slice(0, s.n); if (!zs.length || !pool.length) return;
    pool.forEach((e, i) => { const z = zs[i % zs.length], from = tdbS(z.x, z.y);
      tdbLater(i * 0.07, () => { if (!tdb || tdb.over || e.hp <= 0) return;
        tdbMtFly([from[0] + (Math.random() - 0.5) * 30, from[1] - 10], tdbHead(e), MN_ART.eixam, 0.6, () => { if (e.hp <= 0) return; const [hx, hy] = tdbHead(e);
          e.dot = Math.max(e.dotT > 0 ? e.dot : 0, t.stats.dmg * s.dps * ab); e.dotT = Math.max(e.dotT, s.dur); e.dotEl = "natura"; tdbSlow(e, s.slow, s.dur);
          tdbMtFx(`<g class="mn-buzz" transform="translate(${hx.toFixed(0)} ${(hy - 6).toFixed(0)})">${MN_ART.eixam}</g>`, s.dur * 1000 / Math.max(1, tdb.speed || 1)); }, 0.25); }); });
    const [x, y] = tdbS(zs[0].x, zs[0].y); tdbNumber(x, y - 50, "🦟 plaga de mosquits!", "#9aff6a", true);
  },
});

// el pas per fotograma de les quatre (el ganxo del Mecha, la ràfega del Parallamps, el riu que mulla)
function tdbMhNouTick2(t, dt) {
  const D = TD_DEFENDERS[t.id];
  if (D.grapple && (t.grT = (t.grT ?? 1.5) - dt) <= 0) { // el ganxo de grua: una de metall, cap arrere
    const e = tdbInRange(t).filter(o => o.def.bits && !o.def.pile).sort((a, b) => b.dist - a.dist)[0];
    t.grT = e ? D.grapple.every : 0.5;
    if (e) { const from = tdbMtTop(t), [hx, hy] = tdbHead(e);
      tdbMtFx(`<path d="M${from[0].toFixed(0)} ${from[1].toFixed(0)} L${hx.toFixed(0)} ${(hy - 10).toFixed(0)}" stroke="#cfd6e0" stroke-width="2"/><path d="M${hx.toFixed(0)} ${(hy - 10).toFixed(0)} c-6 0 -6 8 0 8 c4 0 5 -4 3 -6" stroke="#ffb347" stroke-width="2.6" fill="none"/>`, 500);
      e.dist = Math.max(0, e.dist - D.grapple.pull); e.stunT = Math.max(e.stunT, 0.3); tdbNumber(hx, hy - 30, "🪝", "#ffb347"); }
  }
  if (D.gust && (t.guT = (t.guT ?? 2) - dt) <= 0) { // la ràfega: un poc arrere
    t.guT = D.gust.every; const pool = tdbInRange(t).filter(o => !o.def.pile); if (pool.length) {
      for (const o of pool) o.dist = Math.max(0, o.dist - (o.def.boss ? D.gust.boss : D.gust.push));
      const [wx, wy] = tdbTPos(t), [sx, sy] = tdbS(wx, wy), R = tdbS(wx + t.stats.range, wy)[0] - sx;
      tdbMtFx(`<g class="mn-wind">${[-0.3, 0, 0.3].map((k, i) => `<path style="animation-delay:calc(${(i * 0.1).toFixed(1)}s / var(--tv, 1))" d="M${(sx - R * 0.6).toFixed(0)} ${(sy + 40 + k * 80).toFixed(0)} q${(R * 0.3).toFixed(0)} -18 ${(R * 0.6).toFixed(0)} 0 t${(R * 0.6).toFixed(0)} 0" stroke="#e8f4ff" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7"/>`).join("")}</g>`, 700);
      tdbNumber(sx, sy - 90, "💨", "#e8f4ff"); }
  }
  if (D.river) { // (16/12) el riu: quan hi ha distraccions dins, hi passen les ones; les que el creuen, mullades
    const zs = (t.zones || []).filter(z => z.life > 0), W = D.waves;
    for (const z of zs) { const inn = tdb.enemies.filter(o => o.hp > 0 && !o.def.pile && tdbDistTo(o, z.x, z.y) <= z.r);
      for (const o of inn) { o.wetT = tdb.time + D.river.wetDur; o.wet = D.river.wet; }
      z.waveT = (z.waveT ?? 0.3) - dt; if (z.waveT > 0) continue;
      if (!inn.length) { z.waveT = 0.2; continue; } z.waveT = W.every;
      // l'ona (com la de la crescuda) recorre el riu de punta a punta contra les distraccions, dreta i mirant cap on va; el front ocupa tot l'ample
      const [x, y] = tdbS(z.x, z.y), a = (z.ang || 0) * 180 / Math.PI + (tdb.portrait ? 90 : 0), RW = TD_RIVER.across, RH = TD_RIVER.along;
      tdbMtFx(`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(1)})"><g class="mn-wavecross" style="--w:${RH}px;--s:${z.flowS || 1}">
        <rect x="${-RW / 2 + 4}" y="-14" width="${RW - 8}" height="28" rx="12" fill="#4ab8ff" opacity="0.35"/>${[-0.3, 0, 0.3].map(k => `<g transform="translate(${(k * RW).toFixed(0)} 0) rotate(${(-a).toFixed(1)}) scale(${z.flowX || 1} 1)">${MN_ART.ona}</g>`).join("")}</g></g>`, 900);
      for (const o of inn) tdbDamage(o, t.stats.dmg * W.mult, t);
    }
    if (zs.length && D.special && (t.mqT = (t.mqT ?? D.special.every) - dt) <= 0) { // la plaga: cada tant, si hi ha a qui picar
      const any = tdbInRange(t).some(o => !o.def.pile); t.mqT = any ? D.special.every : 0.5; if (any) tdbSpecial(t, null); }
    for (const o of tdb.enemies) o.el?.classList.toggle("mn-wet", o.wetT > tdb.time); // (es veu qui va mullada)
  }
}
