// ===== ESTUDI: COMBAT · les Matrícules de l'Abisme a la Metròpoli (fases 3 i 4: atac propi; la 4, amb la Gemma de neó) =====
// (un tros de js/td/battle/: l'ordre dels <script> importa). Les dades, a TD_MH_METRO_DATA (data.js: «mt», des de la fase
// 3, i «phase4»). Cada una té el seu tir (tdbMtShot: TDB_MT_SHOT), el pas per fotograma (tdbMhMetroTick, des de
// tdbParcTower) i el seu especial (TD_SPECIAL_FX, ací davall). Res reciclat de l'Abisme: projectils i efectes propis.

// ---- eines: un projectil que vola d'un punt a l'altre (corba) i pega en arribar; capes d'efecte que s'esvaïxen
const tdbMtTop = t => { if (t.boca) return tdbNeoPt(t, t.boca); const [x, y] = tdbS(...tdbTPos(t)); return [x, y - 40 - (t.alt || 0)]; }; // (la boca: el mig del dibuix, perquè el tir isca de la criatura)
// (els <animateMotion> compten des de l'inici del document: els nous han de començar ara, si no apareixen ja al final)
const tdbMtNow = () => ($("tdb-svg")?.getCurrentTime?.() || 0).toFixed(2) + "s";
// Jardí vertical: la zona és un parterre (terra, una tanca de bardissa amb flors i reg), no la reserva marina electrificada
function tdMtGardenHtml(rs) {
  const ring = n => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [Math.cos(a) * rs, Math.sin(a) * rs * 0.42]; });
  return `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="#2a1a10" opacity="0.45"/><ellipse rx="${rs * 0.86}" ry="${rs * 0.34}" fill="none" stroke="#5a3a1a" stroke-width="2" stroke-dasharray="10 6" opacity="0.7"/>
    ${ring(16).map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(7 + i % 3).toFixed(0)}" fill="${i % 2 ? "#2f8a3a" : "#3fae4a"}" stroke="#1a5a24" stroke-width="1.2"/>`).join("")}
    ${ring(8).map(([x, y], i) => `<circle cx="${(x * 1.01).toFixed(1)}" cy="${(y * 1.01 - 4).toFixed(1)}" r="2.6" fill="${["#ff4ad8", "#ffe14a", "#fff", "#4af0ff"][i % 4]}"/>`).join("")}
    ${[-0.45, 0, 0.45].map(k => `<g class="sv-leaf"><path d="M${(k * rs).toFixed(0)} 2 q-3 -9 0 -16" stroke="#3fdc6a" stroke-width="2" fill="none"/><circle cx="${(k * rs).toFixed(0)}" cy="-16" r="3" fill="#ff4ad8"/></g>`).join("")}`;
}
const tdbHead = e => { const [x, y] = tdbS(...tdbPos(e)); return [x, y - e.size * 0.45]; };
const tdbMtFx = (html, ms = 900, cls = "") => { const g = el("g", { class: `tdb-mtfx ${cls}` }, $("tdb-fx")); g.innerHTML = html; tdbT(() => g.remove(), ms); return g; };
function tdbMtFly([x0, y0], [x1, y1], art, dur, onHit, arc = 0.35, spin = false) {
  const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - Math.hypot(x1 - x0, y1 - y0) * arc, d = `M${x0.toFixed(0)} ${y0.toFixed(0)} Q${mx.toFixed(0)} ${my.toFixed(0)} ${x1.toFixed(0)} ${y1.toFixed(0)}`;
  const g = el("g", { class: "tdb-mtproj" }, $("tdb-fx"));
  g.append(tdbTpl(`<g${spin ? ' class="mt-spin"' : ""}>${art}</g>`).firstChild); g.insertAdjacentHTML("beforeend", `<animateMotion begin="${tdbMtNow()}" dur="${dur}s" path="${d}" rotate="${spin ? 0 : "auto"}" fill="freeze"/>`);
  tdbLater(dur, () => { g.remove(); if (tdb && !tdb.over) onHit?.(); });
}
const tdbMtNear = (e, R, skip) => tdb.enemies.filter(o => o !== e && o.hp > 0 && !o.def.pile && !skip.has(o) && tdbVisible(o) && Math.hypot(...tdbPos(o).map((v, i) => v - tdbPos(e)[i])) <= R)
  .sort((a, b) => Math.hypot(...tdbPos(a).map((v, i) => v - tdbPos(e)[i])) - Math.hypot(...tdbPos(b).map((v, i) => v - tdbPos(e)[i])));

// ---- els projectils (dibuixos propis, mirant a +x)
const MT_ART = {
  cotxe: `<rect x="-8" y="-4.5" width="16" height="9" rx="3.5" fill="#141028" stroke="${TD_GLOW.alg}" stroke-width="1.6"/><rect x="-2" y="-3.4" width="6" height="6.8" rx="1.4" fill="#4af0ff" opacity="0.6"/>
    <circle cx="8" cy="-2.6" r="1.6" fill="#fff"/><circle cx="8" cy="2.6" r="1.6" fill="#fff"/><path d="M9 -2.6 L22 -6 M9 2.6 L22 6" stroke="#fff" stroke-width="3" opacity="0.25"/><circle cx="-8" cy="-2.6" r="1.2" fill="#ff4a5a"/><circle cx="-8" cy="2.6" r="1.2" fill="#ff4a5a"/>`,
  cub: (s = 1) => `<g transform="scale(${s})"><rect x="-8" y="-8" width="16" height="16" rx="2" fill="#c8925a" stroke="#e8c070" stroke-width="1.6"/><path d="M-8 -2 L8 2 M-3 -8 L-1 8 M4 -8 L2 8" stroke="#6a6e76" stroke-width="1.2"/><circle cx="-3" cy="3" r="1.6" fill="#b8b03a"/><circle cx="4" cy="-4" r="1.2" fill="#9aa0aa"/></g>`,
  vago: c => `<rect x="-9" y="-4" width="18" height="8" rx="3" fill="#eef2ff" stroke="${c}" stroke-width="1.8"/>${[-4, 1, 6].map(x => `<rect x="${x - 1.6}" y="-2.4" width="3.2" height="2.6" rx="0.6" fill="${c}"/>`).join("")}<circle cx="9" r="5" fill="#fff" opacity="0.3"/>`,
  neutro: `<circle r="7" fill="#d8ff4a" opacity="0.25"/><circle r="3.4" fill="#e8ff6a"/><ellipse rx="7" ry="2.4" fill="none" stroke="#9aff6a" stroke-width="1"/><ellipse rx="7" ry="2.4" fill="none" stroke="#4af0ff" stroke-width="1" transform="rotate(60)"/><ellipse rx="7" ry="2.4" fill="none" stroke="#9aff6a" stroke-width="1" transform="rotate(-60)"/>`,
  bandada: `${[[0, 0], [-5, -4], [-5, 4], [-10, -8], [-10, 8], [-15, -12]].map(([x, y]) => `<path d="M${x - 3} ${y - 2.4} L${x} ${y} L${x - 3} ${y + 2.4}" stroke="${TD_GLOW.fau}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`).join("")}`,
  capsula: `<g transform="rotate(30)"><path d="M-7 -3.4 H0 V3.4 H-7 A3.4 3.4 0 0 1 -7 -3.4 Z" fill="#3fdc6a"/><path d="M0 -3.4 H7 A3.4 3.4 0 0 1 7 3.4 H0 Z" fill="#eef2ff"/><path d="M-6 -1.6 H5" stroke="#fff" stroke-width="1" opacity="0.6"/></g>`,
  capsulan: [["#ff4ad8", "#eef2ff"], ["#4af0ff", "#ffe14a"]].map(([a, b]) => `<g transform="rotate(30) scale(1.25)"><path d="M-7 -3.4 H0 V3.4 H-7 A3.4 3.4 0 0 1 -7 -3.4 Z" fill="${a}"/><path d="M0 -3.4 H7 A3.4 3.4 0 0 1 7 3.4 H0 Z" fill="${b}"/><path d="M-6 -1.6 H5" stroke="#fff" stroke-width="1" opacity="0.7"/></g>`), // (les dos píndoles de la farmàcia de neó)
  test: `<path d="M-6 -2 L-4.6 8 H4.6 L6 -2 Z" fill="#c8623a" stroke="#7a3a1a" stroke-width="1"/><rect x="-7" y="-4" width="14" height="3" rx="1" fill="#d8724a"/>${[[-3, -8, "#ff4ad8"], [0, -11, "#ffe14a"], [3, -8, "#fff"]].map(([x, y, c]) => `<path d="M${x} -3 V${y + 2}" stroke="${TD_GLOW.mnt}" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="2" fill="${c}"/>`).join("")}`,
  asfalt: `<path d="M-9 -4 L-2 -7 L8 -5 L9 3 L1 7 L-8 4 Z" fill="#2a2d34" stroke="#6a6e76" stroke-width="1.2"/><path d="M-6 0 H5" stroke="#ffe14a" stroke-width="1.4" stroke-dasharray="3 2"/>
    <path d="M-8 4 C-4 -2 2 -2 6 -6" stroke="${TD_GLOW.mnt}" stroke-width="1.6" fill="none"/><path d="M-3 0 l-3 -3 l3 -1 Z M3 -3 l2 -4 l2 3 Z" fill="${TD_GLOW.mnt}"/>`,
};
const MT_LINE = ["#ff4a5a", "#4af0ff", "#3fdc6a", "#ffe14a", "#ff4ad8"];

// ---- el tir de cada una (fases 3 i 4)
const TDB_MT_SHOT = {
  // Rotonda àuria: un cotxet de neó que va fent la corba fins a la distracció; el mal, Fibonacci (1, 1, 2, 3, 5, 8)
  cotxe(t, [e], D) { const n = t.fibN = ((t.fibN ?? -1) + 1) % 6, fib = [1, 1, 2, 3, 5, 8][n];
    tdbMtFly(tdbMtTop(t), tdbHead(e), MT_ART.cotxe, 0.55, () => { if (e.hp > 0) { tdbDamage(e, t.stats.dmg * fib * 0.32, t, fib >= 5); const [x, y] = tdbHead(e); tdbNumber(x, y - 20, `${fib}`, "#ffe14a"); } }, 0.5); },
  // Cranc del camió del fem: la urpa llança un cub de ferralla premsada
  cub(t, [e]) { tdbMtFly(tdbMtTop(t), tdbHead(e), MT_ART.cub(), 0.5, () => { if (e.hp > 0) tdbDamage(e, t.stats.dmg, t); const [x, y] = tdbHead(e); tdbBurst("rafega", x, y, 20, "#e8c070"); }, 0.45, true); },
  // Plànol del metro: un vagó per una línia de color fins a la distracció i, d'estació en estació, salta a més (cada salt, una altra línia)
  vago(t, [e], D) { const hit = new Set([e]), chain = [e]; let cur = e;
    for (let j = 1; j < (D.jumps || 3); j++) { const n = tdbMtNear(cur, 220, hit)[0]; if (!n) break; hit.add(n); chain.push(n); cur = n; }
    let from = tdbMtTop(t); const k0 = t.boca ? t.bocaK : 0; chain.forEach((o, i) => { const to = tdbHead(o), c = MT_LINE[(i + k0) % 5], f0 = from;
      tdbLater(i * 0.22, () => { tdbMtFx(`<path d="M${f0[0].toFixed(0)} ${f0[1].toFixed(0)} L${to[0].toFixed(0)} ${to[1].toFixed(0)}" stroke="${c}" stroke-width="4" stroke-linecap="round" opacity="0.8"/><circle cx="${to[0].toFixed(0)}" cy="${to[1].toFixed(0)}" r="5" fill="#fff" stroke="#0c0e18" stroke-width="2"/>`, 700);
        tdbMtFly(f0, to, MT_ART.vago(c), 0.2, () => { if (o.hp > 0) tdbDamage(o, t.stats.dmg * Math.pow(0.8, i), t); }, 0); });
      from = to; }); },
  // Anell d'alta tensió: arcs elèctrics des dels aïlladors, a la més pròxima i a les del costat
  arcs(t, targets, D) { const [tx, ty] = tdbMtTop(t), all = [targets[0], ...tdbMtNear(targets[0], 160, new Set([targets[0]])).slice(0, (D.arcs || 3) - 1)];
    all.forEach((o, i) => { const a = i * 2.1, from = t.boca ? tdbNeoPt(t, `.ai${(i + t.shots) % 4}`) : [tx + Math.cos(a) * 22, ty + 20 + Math.sin(a) * 22]; tdbBolt(from, tdbHead(o), i % 2 ? "#4af0ff" : "#eef8ff"); tdbDamage(o, t.stats.dmg * (i ? 0.55 : 1), t); }); },
  // Central nuclear: una partícula de neutró, verda i groga (res de foc)
  neutro(t, [e]) { tdbMtFly(tdbMtTop(t), tdbHead(e), MT_ART.neutro, 0.45, () => { if (e.hp > 0) tdbDamage(e, t.stats.dmg, t); const [x, y] = tdbHead(e); tdbBurst("rafega", x, y, 22, "#d8ff4a"); }, 0.2, true); },
  // Reflector del terrat: apunta un feix de llum a la distracció i l'enlluerna
  feix(t, [e], D) { const [tx, ty] = tdbMtTop(t), [x, y] = tdbHead(e);
    if (t.boca) { const a = Math.atan2(y - ty, x - tx), nx = -Math.sin(a), ny = Math.cos(a), q = (px, py, w) => `${(px + nx * w).toFixed(0)} ${(py + ny * w).toFixed(0)}`; // (el de neó: un feix de veritat, de l'ample del vidre a la distracció)
      tdbMtFx(`<path d="M${q(tx, ty, -15)} L${q(x, y, -26)} L${q(x, y, 26)} L${q(tx, ty, 15)} Z" fill="#fff6d0" opacity="0.4"/><path d="M${q(tx, ty, -6)} L${q(x, y, -10)} L${q(x, y, 10)} L${q(tx, ty, 6)} Z" fill="#fff" opacity="0.6"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="28" fill="#fff6d0" opacity="0.5"/>`, 450, "flash"); }
    else tdbMtFx(`<path d="M${tx.toFixed(0)} ${(ty - 6).toFixed(0)} L${(x - 18).toFixed(0)} ${(y - 6).toFixed(0)} L${(x + 18).toFixed(0)} ${(y + 6).toFixed(0)} Z" fill="#fff6d0" opacity="0.28"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="16" fill="#fff6d0" opacity="0.4"/>`, 450, "flash");
    tdbDamage(e, t.stats.dmg, t); if (!e.def.boss) e.stunT = Math.max(e.stunT, D.dazzle || 0.3); e.revealT = Math.max(e.revealT || 0, 1.5); },
  // Murmuri d'estornells: una bandada en V que cau en picat damunt de la distracció (i de les del costat)
  bandada(t, [e], D) { const [x, y] = tdbHead(e);
    tdbMtFly(t.boca ? tdbMtTop(t) : [x - 160, y - 180], [x, y], MT_ART.bandada, 0.5, () => { for (const o of [e, ...tdbMtNear(e, D.splash || 50, new Set([e]))]) tdbDamage(o, t.stats.dmg * (o === e ? 1 : 0.5), t); }, 0.1); },
  // Jardí vertical: una test amb flors que es trenca i hi deixa una mata
  test(t, [e]) { tdbMtFly(tdbMtTop(t), tdbHead(e), MT_ART.test, 0.6, () => { if (e.hp > 0) tdbDamage(e, t.stats.dmg, t); const [x, y] = tdbS(...tdbPos(e)); tdbMtFx(`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">${[-8, 0, 8].map((dx, i) => `<path d="M${dx} 0 q-2 -8 ${dx / 2} -12" stroke="${TD_GLOW.mnt}" stroke-width="1.6" fill="none"/><circle cx="${dx + dx / 2}" cy="-12" r="2.4" fill="${["#ff4ad8", "#ffe14a", "#fff"][i]}"/>`).join("")}<path d="M-6 2 l3 -3 l3 3 M2 3 l3 -2" stroke="#c8623a" stroke-width="2"/></g>`, 1400); }, 0.55, true); },
  // Selva de l'autopista: un tros d'asfalt amb heura (enganxa un moment)
  asfalt(t, [e]) { tdbMtFly(tdbMtTop(t), tdbHead(e), MT_ART.asfalt, 0.55, () => { if (e.hp > 0) { tdbDamage(e, t.stats.dmg, t); tdbSlow(e, 0.3, 1); } }, 0.45, true); },
};
// la Farmàcia de guàrdia (role cleaner, que no dispara): llança càpsules pel seu compte (tdbMhMetroTick)
function tdbMtCapsule(t) { const [e0] = tdbTargets(t, 1); if (!e0) return; if (!tdbNeo(t)) tdbRestart(t.svg, "fire");
  tdbNeoDo(t, "atk", e0, e => tdbMtFly(tdbMtTop(t), tdbHead(e), t.boca ? MT_ART.capsulan[t.bocaK] : MT_ART.capsula, 0.5, () => { if (e.hp > 0) tdbDamage(e, t.stats.dmg, t); }, 0.4, true)); }

// el tir: des de tdbFire0 (si la forma en té, «mtShot»). Compta el tir, l'especial i fa el seu
function tdbMtShot(t, targets) {
  const D = TD_DEFENDERS[t.id], f = TDB_MT_SHOT[D.mtShot]; if (!f) return false;
  t.shots = (t.shots || 0) + 1; if (!tdbNeo(t)) tdbRestart(t.svg, "fire");
  if (D.special && !D.special.manual && t.shots % D.special.every === 0) { tdbSpecial(t, targets[0]); return true; }
  tdbNeoDo(t, "atk", targets[0], e => f(t, [e, ...targets.slice(1)], D)); return true; // (15-neo.js: la forma de neó agafa impuls)
}

// ---- el corrent a l'apagada: les que porten «power» en donen a les del voltant; «darkSight», la mateixa no s'adorm
function tdbMhPowered(t) {
  const [x, y] = tdbTPos(t), D = TD_DEFENDERS[t.id];
  if (D.darkSight || t.guardT > tdb.time) return true;
  return Object.values(tdb.towers).some(o => { const P = TD_DEFENDERS[o.id].power; if (!P) return false; const [ox, oy] = tdbTPos(o); return Math.hypot(ox - x, oy - y) <= P; });
}
// ---- el pas per fotograma (fases 3 i 4)
function tdbMhMetroTick(t, dt) {
  const D = TD_DEFENDERS[t.id];
  if (!D.metro || tdb.towers[t.slot] !== t) return;
  if (typeof tdbMhNouTick === "function") tdbMhNouTick(t, dt); // (les Matrícules noves de la Metròpoli: 13-mh-noves.js)
  if (D.mtShot === "capsula" && (t.capT = (t.capT ?? 0.5) - dt) <= 0) { t.capT = 1 / t.stats.rate; tdbMtCapsule(t); }
  if (D.special?.type === "cubgegant") { // el Cranc: les llums de la ferralla i, quan n'hi ha prou, el cub gegant
    const need = D.special.need; t.svg?.querySelectorAll(".led").forEach((n, i) => n.setAttribute("fill", i < Math.round((t.scrap || 0) / need * 5) ? "#ffb347" : "#2a2e36"));
    if ((t.scrap || 0) >= need && !(t.neoHab > tdb.time)) { const e = tdbInRange(t).filter(o => !o.def.pile && !o.def.fake)[0]; if (e) tdbSpecial(t, e); }
  }
  if (D.melt && (t.meltT = (t.meltT || 0) - dt) <= 0) { // el Jardí: els munts de ferralla es fan jardineres
    t.meltT = 1.5;
    for (const p of tdbInRange(t).filter(o => o.def.pile)) { const [x, y] = tdbS(...tdbPos(p)); tdbBurst("rafega", x, y - 8, 30, TD_GLOW.mnt); tdbDamage(p, p.hp + 1, t, true); }
  }
  if (D.wake) for (const o of Object.values(tdb.towers)) { const [ox, oy] = tdbTPos(o), [x, y] = tdbTPos(t); if (Math.hypot(ox - x, oy - y) <= D.wake && o.sleepT > 0 && tdbMhPowered(o)) o.sleepT = 0; }
  if (D.fog?.dose) for (const z of tdb.zones) if (z.t === t && z.type === "fog") for (const e of tdb.enemies) { // el Narval: la dosi
    if (e.hp <= 0 || e.def.pile || Math.hypot(...tdbPos(e).map((v, i) => v - (i ? z.y : z.x))) > z.r) continue;
    if (e.def.fake) { tdbDamage(e, e.hp + 1, t, true); continue; } // (els hologrames s'hi desfan)
    e.dose = Math.min(10, (e.dose || 0) + dt); e.redLockT = tdb.time + 0.5;
    tdbDamage(e, t.stats.dmg * D.fog.dose * e.dose * dt, t, false, dt);
  }
  for (const R of t.rotondes || []) { // la Rotonda àuria: mal Fibonacci a les de dins
    R.life -= dt; R.tick -= dt;
    if (R.tick <= 0) { R.tick = 1; R.n++; const fib = [1, 1, 2, 3, 5, 8, 13][Math.min(6, R.n - 1)];
      for (const e of tdb.enemies) if (e.hp > 0 && !e.def.pile && Math.hypot(...tdbPos(e).map((v, i) => v - (i ? R.y : R.x))) <= R.r) { tdbDamage(e, t.stats.dmg * R.base * fib, t, true); tdbSlow(e, R.slow, 1.1); }
      tdbNumber(...tdbS(R.x, R.y).map((v, i) => v - (i ? 40 : 0)), `${fib}`, "#ffe14a"); }
    if (R.life <= 0) R.el.remove();
  }
  if (t.rotondes) t.rotondes = t.rotondes.filter(R => R.life > 0);
}
// el roig del semàfor: dins del núvol del Narval no se'l salten
const tdbRedLocked = e => e.redLockT > tdb.time;
// el núvol radioactiu del Narval (en lloc de la boira blanca): verd, amb trèvols i partícules que pugen
function tdbRadCloud(rs) {
  const puffs = [[0, -0.18, 0.42], [-0.42, -0.05, 0.34], [0.44, -0.04, 0.36], [-0.72, 0.1, 0.24], [0.74, 0.1, 0.26], [-0.22, 0.12, 0.34], [0.24, 0.13, 0.32], [0, 0.2, 0.3]];
  const tref = (x, y, r) => [0, 120, 240].map(k => { const p0 = (k - 120) * Math.PI / 180, p1 = (k - 60) * Math.PI / 180; return `<path d="M${(x + Math.cos(p0) * r * 0.35).toFixed(1)} ${(y + Math.sin(p0) * r * 0.35).toFixed(1)} L${(x + Math.cos(p0) * r).toFixed(1)} ${(y + Math.sin(p0) * r).toFixed(1)} A${r} ${r} 0 0 1 ${(x + Math.cos(p1) * r).toFixed(1)} ${(y + Math.sin(p1) * r).toFixed(1)} L${(x + Math.cos(p1) * r * 0.35).toFixed(1)} ${(y + Math.sin(p1) * r * 0.35).toFixed(1)} Z" fill="#d8ff4a"/>`; }).join("");
  return `<g class="fogz radz">${puffs.map(([dx, py, pr], i) => `<circle class="fp fp${i % 3}" cx="${(dx * rs).toFixed(0)}" cy="${(py * 0.62 * rs).toFixed(0)}" r="${(pr * rs).toFixed(0)}" fill="${i % 2 ? "#2a5a2a" : "#3a7a2a"}" opacity="0.55"/>`).join("")}
    <ellipse rx="${(rs * 0.9).toFixed(0)}" ry="${(rs * 0.38).toFixed(0)}" fill="#9aff6a" opacity="0.12"/>
    ${[[-0.4, -0.1], [0.35, -0.05], [0, 0.12]].map(([x, y], i) => `<g class="radtref rt${i}">${tref(x * rs, y * rs, rs * 0.1)}</g>`).join("")}
    ${[-0.5, -0.2, 0.1, 0.4, 0.6].map((x, i) => `<circle class="radp rp${i % 3}" cx="${(x * rs).toFixed(0)}" cy="0" r="2.2" fill="#d8ff4a"/>`).join("")}</g>`;
}

Object.assign(TD_SPECIAL_FX, {
  // Rotonda àuria: hora punta, una rotonda al camí (les línies del carril giren en cercle)
  rotonda: (t, s, target, ab) => {
    const e = target || tdbInRange(t).filter(o => !o.def.pile)[0]; if (!e) return;
    const [x, y] = tdbPos(e), [sx, sy] = tdbS(x, y), r = s.radius * Math.min(1.5, ab), rs = tdbS(x + r, y)[0] - sx;
    const g = el("g", { class: "tdb-zone tdb-rotonda", transform: `translate(${sx.toFixed(0)} ${sy.toFixed(0)})` }, $("tdb-lines"));
    g.innerHTML = `<ellipse rx="${rs.toFixed(0)}" ry="${(rs * 0.42).toFixed(0)}" fill="#141022" opacity="0.6" stroke="#ffe14a" stroke-width="2"/>
      <ellipse class="rt-lane" rx="${(rs * 0.7).toFixed(0)}" ry="${(rs * 0.3).toFixed(0)}" fill="none" stroke="#ffe14a" stroke-width="2.4" stroke-dasharray="8 8"/>
      <ellipse class="rt-lane2" rx="${(rs * 0.88).toFixed(0)}" ry="${(rs * 0.37).toFixed(0)}" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="4 10" opacity="0.6"/>
      <ellipse rx="${(rs * 0.3).toFixed(0)}" ry="${(rs * 0.13).toFixed(0)}" fill="#3a8a3a" stroke="${TD_GLOW.alg}" stroke-width="2"/>
      ${tdbNeo(t) ? ["#ff4a5a", "#4af0ff", "#ffe14a"].map((c, i) => `<g>${MT_ART.cotxe.replaceAll(TD_GLOW.alg, c)}<animateMotion dur="1.8s" begin="-${(i * 0.6).toFixed(1)}s" repeatCount="indefinite" rotate="auto" path="M${(rs * 0.7).toFixed(0)} 0 A${(rs * 0.7).toFixed(0)} ${(rs * 0.3).toFixed(0)} 0 1 1 ${(-rs * 0.7).toFixed(0)} 0 A${(rs * 0.7).toFixed(0)} ${(rs * 0.3).toFixed(0)} 0 1 1 ${(rs * 0.7).toFixed(0)} 0"/></g>`).join("") : ""}`;
    (t.rotondes ||= []).push({ x, y, r, el: g, life: s.dur * Math.min(1.5, ab), tick: 0, n: 0, base: s.base * ab * (s.weak3 ? 0.7 : 1), slow: s.slow });
    tdbNumber(sx, sy - 60, "🔄 hora punta!", "#ffe14a", true);
  },
  // Cranc del camió del fem: amb la ferralla de les que han mort a l'abast, un cub gegant que cau i aixafa
  cubgegant: (t, s, target, ab) => {
    const pool = tdbInRange(t).filter(o => !o.def.pile && !o.def.fake); if (!pool.length) return;
    const e = pool.map(o => [o, pool.filter(q => Math.hypot(...tdbPos(q).map((v, i) => v - tdbPos(o)[i])) <= s.radius).length]).sort((a, b) => b[1] - a[1])[0][0]; // (on n'hi ha més juntes)
    const scrap = t.scrap || 0; t.scrap = 0; tdbScrapShow?.(t);
    const [x, y] = tdbS(...tdbPos(e)), k = 1 + scrap * 0.08;
    tdbMtFly(tdbMtTop(t), [x, y - 10], MT_ART.cub(2.6), 0.8, () => {
      tdbBurst("rafega", x, y, 70, "#e8c070"); tdbShakeMap?.(5, 220);
      for (const o of tdb.enemies) if (o.hp > 0 && !o.def.pile && Math.hypot(...tdbPos(o).map((v, i) => v - tdbPos(e)[i])) <= s.radius) { tdbDamage(o, t.stats.dmg * s.mult * k * ab, t, true); o.stunT = Math.max(o.stunT, o.def.boss ? 0.2 : 0.5); }
      tdbNumber(x, y - 80, `🧊 cub de ferralla ×${(s.mult * k).toFixed(1)}`, "#e8c070", true); }, 0.6, true);
  },
  // Plànol del metro: hora punta, trens que recorren el camí sencer, cada un per la seua línia
  horapunta: (t, s, target, ab) => {
    for (let k = 0; k < s.trains; k++) tdbLater(k * 0.35, () => { if (!tdb || tdb.over) return; const P = tdb.paths[k % tdb.paths.length] || tdbP(target), c = MT_LINE[k % 5];
      const pts = Array.from({ length: 24 }, (_, i) => tdbS(...P.at(P.total * (1 - i / 23)))), d = "M" + pts.map(([x, y]) => `${x.toFixed(0)} ${y.toFixed(0)}`).join(" L");
      const g = el("g", { class: "tdb-mtproj" }, $("tdb-fx")); g.innerHTML = `<path d="${d}" stroke="${c}" stroke-width="5" fill="none" opacity="0.5" stroke-linecap="round"/><g>${MT_ART.vago(c)}<g transform="translate(-19 0)">${MT_ART.vago(c)}</g><g transform="translate(-38 0)">${MT_ART.vago(c)}</g><animateMotion begin="${tdbMtNow()}" dur="1.4s" path="${d}" rotate="auto" fill="freeze"/></g>`;
      tdbT(() => g.remove(), 1500);
      for (const o of tdb.enemies) if (o.hp > 0 && !o.def.pile && tdbP(o) === P) tdbLater(1.4 * (1 - o.dist / P.total), () => { if (o.hp > 0) tdbDamage(o, t.stats.dmg * s.mult * ab, t, true); }); });
    const [tx, ty] = tdbMtTop(t); tdbNumber(tx, ty - 60, "🚇 hora punta!", "#4af0ff", true);
  },
  // Anell d'alta tensió: curtcircuit de barri
  curtcircuit: (t, s, target, ab) => {
    const all = tdbInRange(t).filter(o => !o.def.pile); if (!all.length) return;
    const [tx, ty] = tdbMtTop(t);
    for (const o of all) { const [x, y] = tdbHead(o); tdbBolt([tx, ty], [x, y], "#ffe14a"); tdbBurst("rafega", x, y, 26, "#4af0ff"); tdbDamage(o, t.stats.dmg * s.mult * ab, t, true); o.stunT = Math.max(o.stunT, o.def.boss ? s.stun / 2 : s.stun); }
    tdbShakeMap?.(3, 140); tdbNumber(tx, ty - 60, "⚡ curtcircuit de barri!", "#ffe14a", true);
  },
  // Central nuclear: reacció en cadena (el neutró es partix en 2 a cada colp: fissió)
  reaccio: (t, s, target, ab) => {
    const e0 = target || tdbInRange(t)[0]; if (!e0) return; const hit = new Set([e0]);
    const go = (from, e, gen) => tdbMtFly(from, tdbHead(e), MT_ART.neutro, 0.3, () => {
      const [x, y] = tdbHead(e); tdbBurst("rafega", x, y, 26 + gen * 4, "#d8ff4a"); if (e.hp > 0) tdbDamage(e, t.stats.dmg * s.mult * Math.pow(s.fall, gen) * ab, t, true);
      if (gen < s.gens) for (const n of tdbMtNear(e, 200, hit).slice(0, 2)) { hit.add(n); go([x, y], n, gen + 1); } }, 0.15, true);
    go(tdbMtTop(t), e0, 0);
    const [tx, ty] = tdbMtTop(t); tdbNumber(tx, ty - 60, "☢️ reacció en cadena!", "#d8ff4a", true);
  },
  // Narval radioactiu: invoca un cercle màgic verd damunt de les distraccions i en plou radiació
  pluja: (t, s, target, ab) => {
    const all = tdbInRange(t).filter(o => !o.def.pile); if (!all.length) return;
    const xs = all.map(o => tdbHead(o)), cx = xs.reduce((a, p) => a + p[0], 0) / xs.length, cy = Math.max(70, Math.min(...xs.map(p => p[1])) - 150), R = Math.max(110, (Math.max(...xs.map(p => p[0])) - Math.min(...xs.map(p => p[0]))) / 2 + 60);
    // (16/12) el cercle màgic és el del Narval blanc (tdbPsyCircle), però verd i amb el ☢ al mig
    const circle = `<g class="tdb-psy green" transform="translate(${cx.toFixed(0)} ${cy.toFixed(0)})">${tdbPsyCircle(R / 70, { a: "#9aff6a", b: "#3fdc4a", c: "#eaffd8", d: "#d8ff4a", sym: "☢", runes: "☢⚠∀∃¬∧∨→" })}</g>`;
    const rain = Array.from({ length: Math.round(R / 6) }, (_, i) => { const x = cx - R * 0.8 + (i / Math.max(1, Math.round(R / 6) - 1)) * R * 1.6; return `<path class="mt-drop" style="animation-delay:calc(-${(i * 0.13 % 0.6).toFixed(2)}s / var(--tv, 1))" d="M${x.toFixed(0)} ${(cy + 8).toFixed(0)} l-4 20" stroke="#9aff6a" stroke-width="4" stroke-linecap="round"/>`; }).join("");
    tdbMtFx(circle + `<g class="mt-rainbox" style="--fall:${(Math.max(...xs.map(p => p[1])) - cy).toFixed(0)}px">${rain}</g>`, 2000, "rain");
    // (fa mal a tot el que hi ha davall del cercle mentre plou: 3 ruixats, no sols a les que hi havia en llançar-la)
    for (let k = 0; k < 3; k++) tdbLater(0.45 + k * 0.45, () => { if (!tdb || tdb.over) return;
      for (const o of tdb.enemies) { if (o.hp <= 0 || o.def.pile) continue; const [hx, hy] = tdbHead(o); if (Math.abs(hx - cx) > R || hy < cy) continue;
        if (o.def.fake) { tdbDamage(o, o.hp + 1, t, true); continue; }
        tdbDamage(o, t.stats.dmg * s.mult * 0.6 * ab, t, true); tdbBurst("rafega", hx, hy, 18, "#9aff6a"); o.vuln = Math.max(o.vuln, s.vuln); o.vulnT = Math.max(o.vulnT, s.dur * ab); } });
    tdbNumber(cx, cy - 30, "☢️ pluja radioactiva!", "#9aff6a", true);
  },
  // Reflector del terrat: el senyal al cel (un símbol enorme damunt; les de sota, enlluernades i marcades)
  senyal: (t, s, target, ab) => {
    const all = tdbInRange(t).filter(o => !o.def.pile); if (!all.length) return;
    const [tx, ty] = tdbMtTop(t), cx = all.reduce((a, o) => a + tdbHead(o)[0], 0) / all.length, cy = ty - 140;
    tdbMtFx(`<path d="M${tx.toFixed(0)} ${ty.toFixed(0)} L${(cx - 60).toFixed(0)} ${cy.toFixed(0)} L${(cx + 60).toFixed(0)} ${cy.toFixed(0)} Z" fill="#fff6d0" opacity="0.18"/>
      <ellipse cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" rx="62" ry="40" fill="#fff6d0" opacity="0.5"/><path d="M${cx - 22} ${cy} L${cx} ${cy - 22} L${cx + 22} ${cy} L${cx} ${cy + 22} Z M${cx - 30} ${cy} H${cx + 30}" fill="#1a1608" stroke="#1a1608" stroke-width="3"/>`, 1400, "flash");
    let n = 0; for (const o of all) { if (o.def.fake) { n++; tdbDamage(o, o.hp + 1, t, true); continue; } o.stunT = Math.max(o.stunT, o.def.boss ? s.stun / 3 : s.stun * (s.weak3 ? 0.6 : 1)); o.vuln = Math.max(o.vuln, s.vuln); o.vulnT = Math.max(o.vulnT, s.dur * ab); o.revealT = s.dur * ab; }
    tdbNumber(cx, cy - 50, n ? `🔦 senyal al cel · ${n} hologrames fora` : "🔦 senyal al cel!", "#fff6d0", true);
  },
  // Murmuri d'estornells: la bandada dibuixa una forma gegant damunt del camí i cau sobre totes
  murmuri: (t, s, target, ab) => {
    const all = tdb.enemies.filter(o => o.hp > 0 && !o.def.pile && tdbVisible(o)); if (!all.length) return;
    const P = all.map(tdbHead), cx = P.reduce((a, p) => a + p[0], 0) / P.length, cy = Math.min(...P.map(p => p[1])) - 110;
    const ix = t.boca ? tdbMtTop(t) : null; // (la bandada de neó: ixen d'ella)
    const birds = Array.from({ length: 60 }, (_, i) => { const a = i / 60 * Math.PI * 2, r = 70 + Math.sin(a * 3) * 22, x = cx + Math.cos(a) * r * 1.5, y = cy + Math.sin(a) * r * 0.55; const oc = `<path d="M${(x - 3).toFixed(0)} ${(y - 2).toFixed(0)} l3 2 l3 -2" stroke="${TD_GLOW.fau}" stroke-width="1.6" fill="none"/>`; return ix ? `<g class="n4-ocell" style="--x:${(ix[0] - x).toFixed(0)}px;--y:${(ix[1] - y).toFixed(0)}px;animation-delay:calc(${(i % 9 * 0.03).toFixed(2)}s / var(--tv, 1))">${oc}</g>` : oc; }).join("");
    tdbMtFx(`<g class="${ix ? "" : "mt-shape"}">${birds}</g>`, 900);
    tdbLater(0.55, () => all.forEach((o, i) => { if (o.hp <= 0) return; tdbMtFly([cx + (i % 7 - 3) * 30, cy], tdbHead(o), MT_ART.bandada, 0.3, () => { if (o.hp > 0) tdbDamage(o, t.stats.dmg * s.mult * ab, t, true); }, 0); }));
    tdbNumber(cx, cy - 50, `🐦 murmuri · ${all.length}`, TD_GLOW.fau, true);
  },
  // Farmàcia de guàrdia: la creu destella; les criatures del voltant, potenciades, despertes i amb corrent uns segons
  guardia: (t, s, target, ab) => {
    const [x, y] = tdbTPos(t), [sx, sy] = tdbS(x, y), R = tdbS(x + s.radius, y)[0] - sx;
    tdbMtFx(`<ellipse cx="${sx.toFixed(0)}" cy="${sy.toFixed(0)}" rx="${R.toFixed(0)}" ry="${(R * 0.42).toFixed(0)}" fill="#3fdc6a" opacity="0.15" stroke="#3fdc6a" stroke-width="3"/><path d="M${sx - 8} ${sy - 120} h16 v-16 h16 v16 h16 v16 h-16 v16 h-16 v-16 h-16 Z" transform="translate(-16 0)" fill="#3fdc6a" opacity="0.8"/>`, 1100, "flash");
    for (const o of Object.values(tdb.towers)) { const [ox, oy] = tdbTPos(o); if (Math.hypot(ox - x, oy - y) > s.radius) continue; o.sleepT = 0; o.guardT = tdb.time + s.dur * ab; if (o !== t) { o.buff = { kind: "dany", left: s.dur * ab }; tdbApplyBuff(o); } }
    tdbNumber(sx, sy - 150, "✚ guàrdia nocturna!", "#3fdc6a", true);
  },
  // Hidra biònica: els tres caps junten un làser enorme que travessa un tram del camí
  raigcombinat: (t, s, target, ab) => { // (recte des de la hidra cap a la primera, travessant tot el que hi ha en línia)
    const e = target || tdbInRange(t).filter(o => !o.def.pile)[0]; if (!e) return;
    const [ox, oy] = tdbTPos(t), [px, py] = tdbPos(e), L0 = Math.hypot(px - ox, py - oy) || 1, ux = (px - ox) / L0, uy = (py - oy) / L0, L = Math.max(s.len, L0 + 120);
    const [tx, ty] = tdbMtTop(t), [ex, ey] = tdbS(ox + ux * L, oy + uy * L), ey2 = ey - 20;
    const fx = tx + (ex - tx) * 0.12, fy = ty + (ey2 - ty) * 0.12; // (el focus on s'ajunten els tres caps)
    tdbMtFx(`${[-16, 0, 16].map((dx, h) => t.boca ? tdbNeoPt(t, `.lure${h}`) : [tx + dx, ty - 10]).map(([lx, ly]) => `<line x1="${lx.toFixed(0)}" y1="${ly.toFixed(0)}" x2="${fx.toFixed(0)}" y2="${fy.toFixed(0)}" stroke="#ff2a3a" stroke-width="3" opacity="0.9"/>`).join("")}
      <circle cx="${fx.toFixed(0)}" cy="${fy.toFixed(0)}" r="16" fill="#ff2a3a" opacity="0.5"/><circle cx="${fx.toFixed(0)}" cy="${fy.toFixed(0)}" r="7" fill="#ffe0e4"/>
      <line x1="${fx.toFixed(0)}" y1="${fy.toFixed(0)}" x2="${ex.toFixed(0)}" y2="${ey2.toFixed(0)}" stroke="#ff2a3a" stroke-width="36" opacity="0.3" stroke-linecap="round"/><line x1="${fx.toFixed(0)}" y1="${fy.toFixed(0)}" x2="${ex.toFixed(0)}" y2="${ey2.toFixed(0)}" stroke="#ffd0d4" stroke-width="9" stroke-linecap="round"/>`, 700, "flash");
    for (const o of tdb.enemies) { if (o.hp <= 0 || o.def.pile) continue; const [qx, qy] = tdbPos(o), k = (qx - ox) * ux + (qy - oy) * uy;
      if (k >= 0 && k <= L && Math.abs((qx - ox) * uy - (qy - oy) * ux) <= 34) tdbDamage(o, t.stats.dmg * s.mult * ab, t, true); }
    tdbShakeMap?.(4, 200); tdbNumber(tx, ty - 60, "🔴 raig combinat!", "#ff4a5a", true);
  },
  // Jardí vertical: cauen jardineres al camí i hi fan zones de flors que enganxen i fan mal
  jardineres: (t, s, target, ab) => {
    const e = target || tdbInRange(t)[0]; if (!e) return; const E = tdbEscalaSpot(tdbPos(e), s.len); if (!E) return;
    for (let i = 0; i < s.n; i++) { const d = E.a + (E.b - E.a) * (i + 0.5) / s.n, [x, y] = tdbS(...E.P.at(d));
      tdbMtFly([x, y - 220], [x, y], `<g transform="rotate(-90)"><rect x="-14" y="-7" width="28" height="12" rx="2" fill="#2a1a10" stroke="${TD_GLOW.cns}" stroke-width="1.6"/>${[-8, 0, 8].map((dx, j) => `<path d="M${dx} -7 q-2 -6 0 -10" stroke="${TD_GLOW.mnt}" stroke-width="1.6" fill="none"/><circle cx="${dx}" cy="-17" r="2.4" fill="${["#ff4ad8", "#ffe14a", "#fff"][j]}"/>`).join("")}</g>`, 0.45 + i * 0.1,
        () => tdbZone(t, "jardinera", E.P.at(d), { radius: (E.b - E.a) / (s.n * 2), slow: 0.4, dur: s.dur, stun: s.root, zdps: t.stats.dmg * s.dps, html: rs => `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="${TD_GLOW.mnt}" opacity="0.18" stroke="${TD_GLOW.cns}" stroke-width="2"/>${[-0.5, -0.15, 0.2, 0.5].map((k, j) => `<g class="sv-leaf"><path d="M${(k * rs).toFixed(0)} 2 q-3 -10 0 -18" stroke="${TD_GLOW.mnt}" stroke-width="2" fill="none"/><circle cx="${(k * rs).toFixed(0)}" cy="-18" r="3" fill="${["#ff4ad8", "#ffe14a", "#fff", "#ff4ad8"][j]}"/></g>`).join("")}` }), 0, false); }
    const [tx, ty] = tdbMtTop(t); tdbNumber(tx, ty - 60, "🪴 jardineres!", TD_GLOW.mnt, true);
  },
  // Selva de l'autopista: un tram del camí ple d'enfiladisses
  selva: (t, s, target, ab) => {
    const e = target || tdbInRange(t).filter(o => !o.def.pile)[0]; if (!e) return;
    const E = tdbEscalaSpot(tdbPos(e), s.len); if (!E) return;
    for (let i = 0; i < 3; i++) { const d = E.a + (E.b - E.a) * (i + 0.5) / 3;
      tdbZone(t, "selva", E.P.at(d), { radius: (E.b - E.a) / 5, slow: 0.5, dur: s.dur, stun: s.root, zdps: t.stats.dmg * s.dps, html: rs => `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="#26282c" opacity="0.5" stroke="${TD_GLOW.mnt}" stroke-width="2"/><path d="M${-rs * 0.8} 0 H${rs * 0.8}" stroke="#ffe14a" stroke-width="2" stroke-dasharray="6 5" opacity="0.6"/>${[-0.6, -0.2, 0.2, 0.6].map((k, j) => `<g class="sv-leaf"><path d="M${(k * rs).toFixed(0)} 4 C${(k * rs - 6).toFixed(0)} -10 ${(k * rs + 6).toFixed(0)} -18 ${(k * rs).toFixed(0)} -${26 + j % 2 * 8}" stroke="${TD_GLOW.mnt}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M${(k * rs).toFixed(0)} -14 l-6 -3 l2 -5 l4 4 Z" fill="${TD_GLOW.mnt}"/></g>`).join("")}` }); }
    tdbNumber(...tdbS(...E.P.at(E.d)).map((v, i) => v - (i ? 60 : 0)), "🌿 selva a l'autopista!", TD_GLOW.mnt, true);
  },
});

// la Farmàcia de guàrdia: els que porten les millores són marietes i abelles (no peixos ni gambes)
const TD_CLEANER_BUGS = {
  fish: `<ellipse rx="7" ry="6" fill="#e83a2a" stroke="#3a0a0a" stroke-width="0.8"/><path d="M0 -6 V6" stroke="#111" stroke-width="1"/><circle cx="-3" cy="-1.4" r="1.5" fill="#111"/><circle cx="3" cy="1.8" r="1.5" fill="#111"/><circle cx="-2.6" cy="3" r="1.1" fill="#111"/><circle cx="7" r="2.8" fill="#111"/><circle cx="8" cy="-1" r="0.7" fill="#fff"/>`,
  shrimp: `<ellipse rx="7" ry="4.8" fill="#ffd23f" stroke="#3a2a08" stroke-width="0.8"/><path d="M-3 -4.6 V4.6 M1 -4.8 V4.8 M5 -3.6 V3.6" stroke="#111" stroke-width="1.6"/><circle cx="8" r="2.6" fill="#111"/><ellipse cx="-1" cy="-7" rx="4.4" ry="2.6" fill="#cfe4ff" opacity="0.75"/><ellipse cx="3" cy="-7.4" rx="3.8" ry="2.2" fill="#cfe4ff" opacity="0.75"/><path d="M-7 0 l-3 0" stroke="#111" stroke-width="1.2"/>`,
};
