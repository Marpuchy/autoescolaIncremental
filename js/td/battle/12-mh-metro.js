// ===== ESTUDI: COMBAT · les Matrícules de l'Abisme imbuïdes a la Metròpoli (la forma de la Gemma de neó) =====
// (un tros de js/td/battle/: l'ordre dels <script> importa). Les dades, a TD_MH_METRO_DATA (data.js). Cada una té el pas
// per fotograma (tdbMhMetroTick, des de tdbParcTower) i el seu especial (TD_SPECIAL_FX, ací davall).

// ---- el corrent a l'apagada: les que porten «power» en donen a les del voltant; «darkSight», la mateixa no s'adorm
function tdbMhPowered(t) {
  const [x, y] = tdbTPos(t), D = TD_DEFENDERS[t.id];
  if (D.darkSight) return true;
  return Object.values(tdb.towers).some(o => { const P = TD_DEFENDERS[o.id].power; if (!P) return false; const [ox, oy] = tdbTPos(o); return Math.hypot(ox - x, oy - y) <= P; });
}
// ---- el pas per fotograma de la forma imbuïda
function tdbMhMetroTick(t, dt) {
  const D = TD_DEFENDERS[t.id];
  if (!D.metro || tdb.towers[t.slot] !== t) return;
  if (D.compacta) tdbBitsGrab(t, dt); // el Cranc del camió del fem: arreplega ferralla de terra
  if (D.melt && (t.meltT = (t.meltT || 0) - dt) <= 0) { // la Central (fon la ferralla) i el Jardí (la fa jardinera)
    t.meltT = 1.5;
    for (const p of tdbInRange(t).filter(o => o.def.pile)) { const [x, y] = tdbS(...tdbPos(p)); tdbBurst("rafega", x, y - 8, 30, t.id === "reservafosa" ? TD_GLOW.mnt : "#ff9a3a"); tdbDamage(p, p.hp + 1, t, true); }
  }
  if (D.wake) for (const o of Object.values(tdb.towers)) { const [ox, oy] = tdbTPos(o), [x, y] = tdbTPos(t); if (Math.hypot(ox - x, oy - y) <= D.wake && o.sleepT > 0 && !(tdbMW().blackout && !tdbMhPowered(o))) o.sleepT = 0; } // la Farmàcia: les desperta
  if (t.hasteT > 0) { t.hasteT -= dt; t.cd -= dt; if (t.hasteT <= 0) t.svg?.classList.remove("tapes"); } // la Hidra: les tapes (dispara el doble)
  if (D.fog?.dose) for (const z of tdb.zones) if (z.t === t && z.type === "fog") for (const e of tdb.enemies) { // el Narval: la dosi
    if (e.hp <= 0 || e.def.pile || Math.hypot(...tdbPos(e).map((v, i) => v - (i ? z.y : z.x))) > z.r) continue;
    if (e.def.fake) { tdbDamage(e, e.hp + 1, t, true); continue; } // (els hologrames s'hi desfan)
    e.dose = Math.min(10, (e.dose || 0) + dt); e.redLockT = tdb.time + 0.5;
    tdbDamage(e, t.stats.dmg * D.fog.dose * e.dose * dt, t, false, dt);
  }
  for (const e of tdb.enemies) if (e.burnSrc === t && e.burnT > 0 && e.hp > 0) { e.burnT -= dt; tdbDamage(e, e.burnDps * dt, t, false, dt); } // (la fusió: cremen)
  for (const R of t.rotondes || []) { // la Rotonda àuria: mal Fibonacci a les de dins
    R.life -= dt; R.tick -= dt;
    if (R.tick <= 0) { R.tick = 1; R.n++; const fib = [1, 1, 2, 3, 5, 8, 13][Math.min(6, R.n - 1)];
      for (const e of tdb.enemies) if (e.hp > 0 && !e.def.pile && Math.hypot(...tdbPos(e).map((v, i) => v - (i ? R.y : R.x))) <= R.r) { tdbDamage(e, t.stats.dmg * R.base * fib, t, true); tdbSlow(e, R.slow, 1.1); }
      tdbNumber(...tdbS(R.x, R.y).map((v, i) => v - (i ? 40 : 0)), `${fib}`, "#ffe14a"); }
    if (R.life <= 0) R.el.remove();
  }
  if (t.rotondes) t.rotondes = t.rotondes.filter(R => R.life > 0);
}
// el roig del semàfor: el Narval no deixa que se'l salten
const tdbRedLocked = e => e.redLockT > tdb.time;
// una capa d'efecte que s'esvaïx sola
const tdbMtFx = (html, ms = 900) => { const g = el("g", { class: "tdb-mtfx" }, $("tdb-fx")); g.innerHTML = html; setTimeout(() => g.remove(), ms); return g; };
const tdbHead = e => { const [x, y] = tdbS(...tdbPos(e)); return [x, y - e.size * 0.45]; };

Object.assign(TD_SPECIAL_FX, {
  // Rotonda àuria: una rotonda al camí, damunt de la distracció
  rotonda: (t, s, target, ab) => {
    const e = target || tdbInRange(t).filter(o => !o.def.pile)[0]; if (!e) return;
    const [x, y] = tdbPos(e), [sx, sy] = tdbS(x, y), r = s.radius * Math.min(1.5, ab), rs = tdbS(x + r, y)[0] - sx;
    const g = el("g", { class: "tdb-zone tdb-rotonda", transform: `translate(${sx.toFixed(0)} ${sy.toFixed(0)})` }, $("tdb-lines"));
    g.innerHTML = `<ellipse rx="${rs.toFixed(0)}" ry="${(rs * 0.42).toFixed(0)}" fill="#141022" opacity="0.55" stroke="#ffe14a" stroke-width="2"/>
      <g class="rt-ring"><ellipse rx="${(rs * 0.7).toFixed(0)}" ry="${(rs * 0.3).toFixed(0)}" fill="none" stroke="#ffe14a" stroke-width="2" stroke-dasharray="8 8"/></g>
      <ellipse rx="${(rs * 0.3).toFixed(0)}" ry="${(rs * 0.13).toFixed(0)}" fill="#3a8a3a" stroke="${TD_GLOW.alg}" stroke-width="2"/>`;
    (t.rotondes ||= []).push({ x, y, r, el: g, life: s.dur * Math.min(1.5, ab), tick: 0, n: 0, base: s.base * ab, slow: s.slow });
    tdbNumber(sx, sy - 60, "🔄 rotonda àuria!", "#ffe14a", true);
  },
  // Cranc del camió del fem: el camió s'emporta les més febles de l'abast
  recollida: (t, s, target, ab) => {
    const all = tdbInRange(t).filter(o => !o.def.pile).sort((a, b) => a.hp - b.hp).slice(0, s.n); if (!all.length) return;
    const [tx, ty] = tdbS(...tdbTPos(t));
    const g = tdbMtFx(`<g class="mt-truck" style="--from:-140px;--to:140px"><g transform="translate(${tx.toFixed(0)} ${(ty - 20).toFixed(0)})"><rect x="-30" y="-24" width="40" height="22" rx="3" fill="#0f2418" stroke="${TD_GLOW.prg}" stroke-width="2"/><rect x="10" y="-18" width="16" height="16" rx="3" fill="#22262e" stroke="#9aa0aa" stroke-width="2"/><circle cx="-18" r="5" fill="#14161a" stroke="#9aa0aa" stroke-width="2"/><circle cx="16" r="5" fill="#14161a" stroke="#9aa0aa" stroke-width="2"/><rect x="14" y="-30" width="6" height="5" rx="2" fill="#ffb347"/></g></g>`, 1000);
    for (const o of all) { const [x, y] = tdbHead(o); tdbBolt([tx, ty - 60], [x, y], "#ffb347"); tdbDamage(o, t.stats.dmg * s.mult * ab, t, true); o.dist = Math.max(0, o.dist - s.push); }
    tdbNumber(tx, ty - 120, `🚛 recollida · ${all.length}`, "#ffb347", true);
  },
  // Plànol del metro: un tren de llum per totes les de l'abast, de la més avançada a la darrere
  expres: (t, s, target, ab) => {
    const all = tdbInRange(t).filter(o => !o.def.pile).sort((a, b) => b.dist - a.dist); if (!all.length) return;
    const P = all.map(tdbHead), cols = ["#ff4a5a", "#4af0ff", "#3fdc6a", "#ffe14a", "#ff4ad8"];
    tdbMtFx(P.map(([x, y], i) => `${i ? `<path d="M${P[i - 1][0].toFixed(0)} ${P[i - 1][1].toFixed(0)} L${x.toFixed(0)} ${y.toFixed(0)}" stroke="${cols[i % 5]}" stroke-width="5" stroke-linecap="round" opacity="0.85"/>` : ""}<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="7" fill="#fff" stroke="#0c0e18" stroke-width="2"/>`).join(""));
    all.forEach((o, i) => tdbLater(i * 0.06, () => { if (o.hp > 0) tdbDamage(o, t.stats.dmg * s.mult * ab, t, true); }));
    tdbNumber(P[0][0], P[0][1] - 40, `🚇 línia exprés · ${all.length}`, "#4af0ff", true);
  },
  // Anell d'alta tensió: curtcircuit de barri
  curtcircuit: (t, s, target, ab) => {
    const all = tdbInRange(t).filter(o => !o.def.pile); if (!all.length) return;
    const [tx, ty] = tdbS(...tdbTPos(t));
    for (const o of all) { const [x, y] = tdbHead(o); tdbBolt([tx, ty - 60], [x, y], "#ffe14a"); tdbBurst("rafega", x, y, 26, "#4af0ff"); tdbDamage(o, t.stats.dmg * s.mult * ab, t, true); o.stunT = Math.max(o.stunT, o.def.boss ? s.stun / 2 : s.stun); }
    tdbShakeMap?.(3, 140); tdbNumber(tx, ty - 120, "⚡ curtcircuit de barri!", "#ffe14a", true);
  },
  // Central nuclear: fusió (molt de mal i cremen)
  fusio: (t, s, target, ab) => {
    const all = tdbInRange(t).filter(o => !o.def.pile); if (!all.length) return;
    const [tx, ty] = tdbS(...tdbTPos(t)), R = tdbS(tdbTPos(t)[0] + t.stats.range, 0)[0] - tx;
    tdbMtFx(`<circle cx="${tx.toFixed(0)}" cy="${(ty - 30).toFixed(0)}" r="${R.toFixed(0)}" fill="#ffe14a" opacity="0.12" stroke="#ffe14a" stroke-width="3"/>`);
    for (const o of all) { tdbDamage(o, t.stats.dmg * s.mult * ab, t, true); o.burnDps = t.stats.dmg * s.burn * ab; o.burnT = s.dur; o.burnSrc = t; }
    tdbNumber(tx, ty - 120, "☢️ fusió!", "#ffe14a", true);
  },
  // Narval radioactiu: pluja radioactiva
  pluja: (t, s, target, ab) => {
    const all = tdbInRange(t).filter(o => !o.def.pile); if (!all.length) return;
    tdbMtFx(all.map(o => { const [x, y] = tdbHead(o); return `<g class="mt-rain">${[-10, 0, 10].map(dx => `<path d="M${(x + dx).toFixed(0)} ${(y - 30).toFixed(0)} l-3 10" stroke="#9aff6a" stroke-width="2.4" stroke-linecap="round"/>`).join("")}</g>`; }).join(""), 1000);
    for (const o of all) { if (o.def.fake) { tdbDamage(o, o.hp + 1, t, true); continue; } tdbDamage(o, t.stats.dmg * s.mult * ab, t, true); o.vuln = Math.max(o.vuln, s.vuln); o.vulnT = Math.max(o.vulnT, s.dur * ab); }
    const [tx, ty] = tdbS(...tdbTPos(t)); tdbNumber(tx, ty - 120, "☢️ pluja radioactiva!", "#9aff6a", true);
  },
  // Reflector del terrat: el focus desfà hologrames i marca
  focus: (t, s, target, ab) => {
    const all = tdbInRange(t); if (!all.length) return;
    const [tx, ty] = tdbS(...tdbTPos(t));
    tdbMtFx(all.map(o => { const [x, y] = tdbHead(o); return `<path d="M${tx.toFixed(0)} ${(ty - 70).toFixed(0)} L${(x - 14).toFixed(0)} ${y.toFixed(0)} L${(x + 14).toFixed(0)} ${y.toFixed(0)} Z" fill="#fff6d0" opacity="0.22"/>`; }).join(""));
    let n = 0; for (const o of all) { if (o.def.fake) { n++; tdbDamage(o, o.hp + 1, t, true); continue; } if (o.def.pile) continue; o.vuln = Math.max(o.vuln, s.vuln); o.vulnT = Math.max(o.vulnT, s.dur * ab); o.revealT = s.dur * ab; }
    tdbNumber(tx, ty - 120, n ? `🔦 focus · ${n} hologrames fora` : "🔦 focus!", "#fff6d0", true);
  },
  // Murmuri d'estornells: la bandada passa per tot el camí
  murmuri: (t, s, target, ab) => {
    const all = tdb.enemies.filter(o => o.hp > 0 && !o.def.pile && tdbVisible(o)); if (!all.length) return;
    tdbMtFx(all.slice(0, 30).map(o => { const [x, y] = tdbHead(o); return [0, 1, 2, 3].map(k => `<path d="M${(x - 8 + k * 5).toFixed(0)} ${(y - 6 - k * 3).toFixed(0)} l3 2 l3 -2" stroke="${TD_GLOW.fau}" stroke-width="1.6" fill="none"/>`).join(""); }).join(""));
    all.forEach((o, i) => tdbLater(i * 0.02, () => { if (o.hp > 0) tdbDamage(o, t.stats.dmg * s.mult * ab, t, true); }));
    const [tx, ty] = tdbS(...tdbTPos(t)); tdbNumber(tx, ty - 120, `🐦 murmuri · ${all.length}`, TD_GLOW.fau, true);
  },
  // Hidra biònica: les tapes de claveguera (dispara el doble)
  tapes: (t, s, target, ab) => { t.hasteT = s.dur * Math.min(1.5, ab); t.svg?.classList.add("tapes"); const [tx, ty] = tdbS(...tdbTPos(t)); tdbNumber(tx, ty - 120, "🕳️ tapes!", "#ff4a5a", true); },
  // Selva de l'autopista: un tram del camí ple d'enfiladisses
  selva: (t, s, target, ab) => {
    const e = target || tdbInRange(t).filter(o => !o.def.pile)[0]; if (!e) return;
    const E = tdbEscalaSpot(tdbPos(e), s.len); if (!E) return;
    for (let i = 0; i < 3; i++) { const d = E.a + (E.b - E.a) * (i + 0.5) / 3;
      tdbZone(t, "selva", E.P.at(d), { radius: (E.b - E.a) / 5, slow: 0.5, dur: s.dur, stun: s.root, zdps: t.stats.dmg * s.dps, html: rs => `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="${TD_GLOW.mnt}" opacity="0.18" stroke="${TD_GLOW.mnt}" stroke-width="2"/>${[-0.6, -0.2, 0.2, 0.6].map((k, j) => `<path class="sv-leaf" d="M${(k * rs).toFixed(0)} 4 C${(k * rs - 6).toFixed(0)} -10 ${(k * rs + 6).toFixed(0)} -18 ${(k * rs).toFixed(0)} -${26 + j % 2 * 8}" stroke="${TD_GLOW.mnt}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join("")}` }); }
    tdbNumber(...tdbS(...E.P.at(E.d)).map((v, i) => v - (i ? 60 : 0)), "🌿 selva a l'autopista!", TD_GLOW.mnt, true);
  },
});
