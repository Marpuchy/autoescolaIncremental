// ===== ESTUDI: COMBAT · les criatures Úniques (regals del correu: la Granoteta reina i el Tió) =====
// (un tros de js/td/battle/: l'ordre dels <script> importa; va després de 13-mh-noves.js). Fan servir les eines de
// 12-mh-metro.js (tdbMtFly, tdbMtFx). Els dibuixos, a js/td/art/12-uniques.js; les dades, a TD_DEFENDERS (uniq: true).

// el confeti d'un regal que esclata (pantalla)
const tdbUqConfetti = (x, y, r) => tdbMtFx(`<g class="uq-confeti" transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">
  <circle r="${(r * 0.8).toFixed(0)}" fill="#ffc23f" opacity="0.12"/>
  ${Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2, d = r * (0.5 + (i % 3) * 0.2);
    return `<g transform="translate(${(Math.cos(a) * d).toFixed(0)} ${(Math.sin(a) * d * 0.6).toFixed(0)}) rotate(${(a * 57).toFixed(0)})"><rect x="-3" y="-1.5" width="6" height="3" rx="1" fill="${["#ff4a4a", "#ffc23f", "#4ae08a", "#4ab8ff", "#fff"][i % 5]}"/></g>`; }).join("")}</g>`, 800);

// El regal del Tió: esclata en confeti i fa mal al voltant (giftBlast; des de tdbHit)
function tdbUqGiftHit(p, e, dmg) {
  const D = TD_DEFENDERS[p.t.id].giftBlast, [ex, ey] = tdbPos(e), [sx, sy] = tdbS(ex, ey - e.size * 0.4);
  tdbUqConfetti(sx, sy, tdbS(ex + D.radius, ey)[0] - tdbS(ex, ey)[0]);
  for (const o of tdb.enemies) if (o !== e && o.hp > 0 && !o.def.pile && tdbDistTo(o, ex, ey) <= D.radius) tdbDamage(o, dmg * D.k, p.t);
}

Object.assign(TD_SPECIAL_FX, {
  // Granoteta reina: «Decret reial». Alça el ceptre; totes les criatures del mapa reben la millora de dany uns segons
  decret: (t, s, target, ab) => {
    const [x, y] = tdbMtTop(t);
    tdbMtFx(`<g transform="translate(${x.toFixed(0)} ${(y - 30).toFixed(0)})"><g class="uq-decret"><path d="M-22 8 L-18 -10 L-8 0 L0 -16 L8 0 L18 -10 L22 8 Z" fill="#3a2a08" stroke="#ffc23f" stroke-width="3"/>
      <circle r="60" fill="none" stroke="#ffc23f" stroke-width="3" opacity="0.6"/></g></g>`, 1200);
    for (const o of Object.values(tdb.towers)) {
      o.buff = { kind: "dany", left: s.dur * Math.min(1.5, ab) }; tdbApplyBuff(o);
      const [ox, oy] = tdbS(...tdb.world.slots[o.slot]); tdbFx("ring", ox, oy - 40, "#ffc23f", 46);
    }
    tdbNumber(x, y - 70, "👑 decret reial!", "#ffc23f", true);
  },
  // Tió: «Caga tió». Una pluja de regals del cel damunt de les distraccions de l'abast (mal i confeti) i maná
  cagatio: (t, s, target, ab) => {
    const pool = tdbInRange(t).filter(o => !o.def.pile), [x, y] = tdbMtTop(t);
    if (t.svg) tdbRestart(t.svg, "caga");
    tdbNumber(x, y - 70, "🎁 caga tió!", "#ff6a5a", true);
    tdb.mana += s.mana; tdbNumber(x, y - 40, `+${s.mana} maná`, "#e8c070");
    if (!pool.length) return;
    const art = TD_ART.tio.proj, D = TD_DEFENDERS.tio.giftBlast;
    for (let i = 0; i < s.n; i++) {
      const e = pool[i % pool.length], [ex, ey] = tdbS(...tdbPos(e)), jx = (Math.random() - 0.5) * 30;
      tdbLater(i * 0.12, () => tdbMtFly([ex + jx, ey - 320], [ex + jx, ey - e.size * 0.3], `<g transform="scale(1.6)">${art}</g>`, 0.45, () => {
        if (e.hp <= 0) return;
        const [wx, wy] = tdbPos(e);
        tdbUqConfetti(...tdbS(wx, wy - e.size * 0.4), tdbS(wx + D.radius, wy)[0] - tdbS(wx, wy)[0]);
        for (const o of tdb.enemies) if (o.hp > 0 && !o.def.pile && tdbDistTo(o, wx, wy) <= D.radius) tdbDamage(o, t.stats.dmg * s.mult * (o === e ? 1 : D.k), t, true);
      }, 0, true));
    }
  },
});
