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
      ${[0, 1, 2].map(i => `<ellipse class="mn-tractor" style="animation-delay:${(i * 0.18).toFixed(2)}s" cx="${x.toFixed(0)}" cy="${(y + 14).toFixed(0)}" rx="22" ry="6" fill="none" stroke="#e8fff2" stroke-width="2"/>`).join("")}`, 900, "flash");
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
      tdbMtFly(from, tdbHead(e), MN_ART.gat, 0.4, () => { if (e.hp <= 0) return; const [x, y] = tdbHead(e); tdbDamage(e, t.stats.dmg * s.mult * ab, t, true); tdbMnScratch(x, y); tdbMnClaw(t, e); }, 0.6); }));
    tdbNumber(tx, ty - 50, `🐈‍⬛ la colònia! ×${all.length}`, TD_GLOW.fau, true);
  },
});

// el pas per fotograma
function tdbMhNouTick(t, dt) {
  const D = TD_DEFENDERS[t.id];
  if (D.roam && t.svg) { // la nau mira cap on va
    const dx = (t.fx ?? 0) - (t.lastFx ?? t.fx ?? 0); t.lastFx = t.fx;
    if (Math.abs(dx) > 0.05) { const left = dx < 0; if (left !== !!t.goLeft) { t.goLeft = left; t.svg.querySelector(".dir")?.setAttribute("transform", left ? "translate(120 0) scale(-1 1)" : ""); } }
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
