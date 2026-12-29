// ===== ESTUDI: COMBAT · la Forja (planeta 5): el que fan les distraccions dels mons 2 a 6 (l'ordre dels <script> importa) =====
// Cada habilitat és un camp de la fitxa (data-forja.js) i ací hi ha una funció per camp: una distracció nova només ha de combinar-ne. Les del món 1 (empeny, cafe, segonpla,
// crosta, closca, nuvol, aboca, lavarush) són a 30-forja.js.
//   escuda { every, radius, dur, k }    les de prop reben menys mal · para { every, radius, n, dur, atzar, txt }  deixa parades n criatures
//   cria { every | mort | batec, n, type }  en trau d'altres · cura { every, radius, k }  · renaix { k }  una vegada · bot { every, dur, mult }  una correguda
//   refreda { every, radius, v }  les encluses · grua { every, radius, len }  avança la que va darrere · esgota { every, radius, dur, mult }  disparen més a poc a poc
//   plou { rellotge, cura }  la cendra cau més sovint · cendraK  corre quan cau · begu  es cura prop de la lava · batecK, batecura  amb cada batec del Cor
let tdbForjaBatec = null;
if (tdForjaOn()) {
  const cada = (e, k, every, dt) => { const T = e.fjT ||= {}; T[k] = (T[k] ?? every * 0.5) + dt; if (T[k] < every) return false; T[k] = 0; return true; };
  const prop = (e, R) => { const [x, y] = tdbPos(e); return tdb.enemies.filter(o => o !== e && o.hp > 0 && !o.def.fake && tdbDistTo(o, x, y) <= R); };
  const anell = (e, R, c) => { if (!tdbFxOn()) return; const [x, y] = tdbS(...tdbPos(e)); tdbFx("ring", x, y - e.size * 0.4, c, R); };
  const guareix = (e, v) => { if (e.hp > 0 && e.hp < e.maxHp) { e.hp = Math.min(e.maxHp, e.hp + v); if (e.hpBar) e.hpBar.setAttribute("width", (50 * e.hp / e.maxHp).toFixed(1)); } };
  const FILLES = 26; // (com a molt, perquè un cap que no cau no òmpliga el mapa)
  const cria = (e, C) => { const n = Math.min(C.n, FILLES - tdb.enemies.filter(o => o.filla && o.hp > 0).length); for (let i = 0; i < n; i++) { tdbSpawn(C.type, Math.max(0, e.dist - 14 - i * 26), false, tdbP(e)); tdb.enemies.at(-1).filla = true; } if (n > 0 && tdbFxOn()) { const [x, y] = tdbS(...tdbPos(e)); tdbBurst("brases", x, y - e.size * 0.3, 60, TD_ENEMY_GLOW[e.type] || "#ff9a5a"); } };
  const FA = {
    escuda(e, S, dt) { if (!cada(e, "es", S.every, dt)) return; anell(e, S.radius, "#c8b8c4"); for (const o of prop(e, S.radius)) if (!o.guarded) { o.guarded = S.k; o.fjGuard = tdb.time + S.dur; o.el?.classList.add("fumada"); } },
    para(e, P, dt) { if (!cada(e, "pa", P.every, dt)) return; let L = tdbNearT(e, P.radius); if (P.atzar) L = L.map(t => [Math.random(), t]).sort((a, b) => a[0] - b[0]).map(o => o[1]); L = L.slice(0, P.n); if (!L.length) { e.fjT.pa = P.every - 1; return; }
      tdbTellE(e, P.txt, TD_ENEMY_GLOW[e.type]); if (e.def.boss) tdbShakeMap?.(4, 200); const [x, y] = tdbS(...tdbPos(e));
      for (const t of L) { t.sleepT = Math.max(t.sleepT || 0, P.dur); if (tdbFxOn()) { const [a, b] = tdbS(...tdbTPos(t)); tdbGz("fj-toc", a, b, `<path d="M${(x - a).toFixed(0)} ${(y - b - e.size * 0.45).toFixed(0)}Q${((x - a) / 2).toFixed(0)} ${((y - b) / 2 - 90).toFixed(0)} 0 -30" pathLength="1"/><ellipse cy="30" rx="50" ry="20"/>`.replaceAll("/>", ` stroke="${TD_ENEMY_GLOW[e.type]}"/>`), 620); } } },
    cria(e, C, dt) { if (C.every && cada(e, "cr", C.every, dt)) cria(e, C); },
    cura(e, C, dt) { if (!cada(e, "cu", C.every, dt)) return; const L = prop(e, C.radius).filter(o => o.hp < o.maxHp); if (!L.length) return; anell(e, C.radius, "#e8e04a"); for (const o of L) guareix(o, o.maxHp * C.k * (o.def.boss ? 0.25 : 1)); },
    bot(e, B, dt) { if (cada(e, "bo", B.every, dt)) { e.fjBot = tdb.time + B.dur; if (tdbFxOn()) tdbRestart(e.el, "botant"); } },
    refreda(e, R, dt) { if (!tdb.enc || !cada(e, "re", R.every, dt)) return; const W = tdb.world.base || tdb.world, [x, y] = tdbPos(e); let hi = false; W.encluses?.forEach((q, i) => { if (tdb.enc[i] > 0 && Math.hypot(q[0] - x, q[1] - y) <= R.radius) { tdb.enc[i] = Math.max(0, tdb.enc[i] - R.v); hi = true; } }); if (hi) { tdbTellE(e, "clonc!", TD_ENEMY_GLOW[e.type]); anell(e, R.radius, "#8fc8e8"); } },
    grua(e, G, dt) { if (!cada(e, "gr", G.every, dt)) return; const P = tdbP(e), o = prop(e, G.radius).filter(q => tdbP(q) === P && q.dist < e.dist && !q.def.boss).sort((a, b) => a.dist - b.dist)[0]; if (!o) return; const [a, b] = tdbS(...tdbPos(o)); o.dist = Math.min(P.total - 60, e.dist + G.len); const [x, y] = tdbS(...tdbPos(o));
      if (tdbFxOn()) tdbGz("fj-toc", x, y, `<path d="M${(a - x).toFixed(0)} ${(b - y).toFixed(0)}Q${((a - x) / 2).toFixed(0)} ${((b - y) / 2 - 130).toFixed(0)} 0 -20" pathLength="1" stroke="#ffd23f"/>`, 620); },
    esgota(e, S, dt) { if (!cada(e, "eg", S.every, dt)) return; const L = tdbNearT(e, S.radius); if (!L.length) return; tdbTellE(e, "no puc més", TD_ENEMY_GLOW[e.type]); anell(e, S.radius, TD_ENEMY_GLOW[e.type]); for (const t of L) { t.lagMult = S.mult; t.lagT = Math.max(t.lagT || 0, S.dur); t.el?.classList.add("esgotada"); t.fjEsg = tdb.time + S.dur; } tdb.esgotades = true; },
    plou(e, P, dt) { tdb.plouN = Math.max(tdb.plouN || 0, P.rellotge); if (P.cura && tdb.cendra) guareix(e, e.maxHp * P.cura * dt); },
    begu(e, k, dt) { if (tdbForjaAprop?.(e)) guareix(e, e.maxHp * k * dt); },
  }, noms = Object.keys(FA);
  tdbSistema({ nom: "forja-distraccions",
    tick: () => { tdb.plouK = tdb.plouN || 0; tdb.plouN = 0; for (const e of tdb.enemies) if (e.fjGuard && e.fjGuard <= tdb.time) { e.fjGuard = 0; e.guarded = 0; e.el?.classList.remove("fumada"); }
      if (tdb.esgotades) { let hi = false; for (const t of Object.values(tdb.towers)) if (t.fjEsg) { if (t.fjEsg <= tdb.time || !(t.lagT > 0)) { t.fjEsg = 0; t.el?.classList.remove("esgotada"); } else hi = true; } tdb.esgotades = hi; } },
    velocitat: e => (e.fjBot > tdb.time ? e.def.bot.mult : 1) * (e.def.cendraK && tdb.cendra ? e.def.cendraK : 1) * (e.fjBat > tdb.time ? e.def.batecK.mult : 1),
    enemic: (e, d, dt) => { if (e.stunT > 0) return; for (const k of noms) if (d[k]) FA[k](e, d[k], dt); },
    mort: e => { if (e.def.cria?.mort) cria(e, e.def.cria); } });
  // la que renaix: el colp que l'havia de matar la deixa amb un tros de vida (una vegada)
  { const mata = tdbKill; tdbKill = function (e) { const R = e.def.renaix; if (R && !e.fjRenascuda && !(e.forgetT > 0)) { e.fjRenascuda = true; e.hp = e.maxHp * R.k; if (e.hpBar) e.hpBar.setAttribute("width", (50 * R.k).toFixed(1)); e.dist = Math.max(0, e.dist - 60); tdbTellE(e, "una altra vegada", TD_ENEMY_GLOW[e.type]); if (tdbFxOn()) { const [x, y] = tdbS(...tdbPos(e)); tdbBurst("brases", x, y - e.size * 0.4, 70, TD_ENEMY_GLOW[e.type]); } return; } return mata.apply(this, arguments); }; }
  tdbForjaBatec = () => { for (const e of [...tdb.enemies]) { if (e.hp <= 0) continue; const d = e.def; if (d.batecK) e.fjBat = tdb.time + d.batecK.dur; if (d.batecura) guareix(e, e.maxHp * d.batecura); if (d.cria?.batec) cria(e, d.cria); } };
}
