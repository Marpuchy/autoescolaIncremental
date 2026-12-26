// ===== ESTUDI: COMBAT · les Úniques de l'Estació: el Falcó solar (Marc) i la Manta de l'alba (Alba) (26/12) =====
// Les dues ixen volant del seu lloc i hi tornen. El vol és un camí en funció del temps de joc (tdbVola): el mal es fa en passar, es mire o no el combat.
// Falcó: es carrega mentre espera (solar) i cau en picat damunt de la més forta. Manta: plana per damunt del camí i toca totes les que hi troba.
// El dibuix que vola es fa una vegada per criatura (t.vol) i s'ensenya quan toca: el del lloc, mentrestant, es fa transparent (.fora).
const tdbUqCasa = t => { const [x, y] = tdbS(...tdbTPos(t)); return [x, y - 14 - (t.alt || 0)]; };
// on(k): el punt de la pantalla quan va per k (0-1); passa(k, x, y): el que fa pel camí
function tdbVola(t, o) { (tdb.vols ||= []).push({ t, k: 0, n: 0, ...o }); t.svg?.classList.add("fora"); }
tdbSistema({ nom: "vols", quan: tdbHiHa("vols"), tick(dt) {
  for (const V of tdb.vols) {
    const t = V.t, viu = tdb.towers[t.slot] === t; V.k = Math.min(1, V.k + dt / V.dur); if (!viu) { V.k = 1; t.vol?.remove(); t.vol = null; continue; }
    const [x, y] = V.on(V.k); V.passa?.(V.k, x, y); if (!tdb) return;
    if (tdbSeen()) {
      t.svg?.classList.add("fora"); let g = t.vol; if (!g?.isConnected || g.parentNode !== $("tdb-over")) { g?.remove(); g = t.vol = el("g", { class: "uq-vol" }, $("tdb-over")); g.innerHTML = TD_ART[t.id].vol; }
      const a = Math.atan2(y - (V.py ?? y), x - (V.px ?? x)), esq = Math.cos(a) < -0.01, gr = a * 180 / Math.PI; // (cap a l'esquerra, del revés: si no, volaria panxa amunt)
      g.style.visibility = ""; if (V.px != null) g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) ${V.gira ? `rotate(${gr.toFixed(0)})` : esq ? `scale(-1 1) rotate(${Math.max(-50, Math.min(50, 180 - ((gr + 360) % 360))).toFixed(0)})` : `rotate(${Math.max(-50, Math.min(50, gr)).toFixed(0)})`}`);
      if ((V.n += dt) > 0.05 * tdbUqSpd()) { V.n = 0; tdbUqBit(`<circle class="uq-tr" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${V.r || 5}" fill="${V.c || "#ffe28a"}"/>`, 480); }
    }
    V.px = x; V.py = y; if (V.k >= 1) V.fi?.();
  }
  const acaben = tdb.vols.filter(V => V.k >= 1).map(V => V.t); tdb.vols = tdb.vols.filter(V => V.k < 1);
  for (const t of acaben) if (!tdb.vols.some(V => V.t === t)) { t.svg?.classList.remove("fora"); if (t.vol) t.vol.style.visibility = "hidden"; }
} });
const tdbSuau = k => k * k * (3 - 2 * k);

// ---- Falcó solar
// la càrrega: cada segon que passa sense tirar, un poc més de mal (fins al màxim); a ple sol, el rogle del pit brilla
tdbSistema({ nom: "falco-solar", tick(dt) { for (const t of Object.values(tdb.towers)) { const C = TD_DEFENDERS[t.id].carrega; if (!C) continue; t.solar = Math.min(C.max, (t.solar || 0) + dt); if (t.el) tdbFlag(t, t.el, "ple", t.solar >= C.max * 0.9); } } });
function tdbPicat(t, e, k = 1, para = 0) {
  const casa = tdbUqCasa(t), aim = tdbUqAim(e), C = TD_DEFENDERS[t.id].carrega, mal = t.stats.dmg * (1 + C.per * (t.solar || 0)) * k, ple = (t.solar || 0) >= C.max * 0.9; t.solar = 0; let fet = false;
  tdbUqTurn(t, e);
  tdbVola(t, { dur: 1.05, c: ple ? "#fff6d0" : "#ffc23f", r: ple ? 7 : 5,
    on: q => { const [x1, y1] = aim(), [x0, y0] = casa; if (q < 0.42) { const u = q / 0.42, v = u * u; return [x0 + (x1 - x0) * v, y0 + (y1 - y0) * v - Math.sin(u * Math.PI) * 120]; } const u = tdbSuau((q - 0.42) / 0.58); return [x1 + (x0 - x1) * u, y1 + (y0 - y1) * u - Math.sin(u * Math.PI) * 70]; },
    passa: (q, x, y) => { if (fet || q < 0.42) return; fet = true; const o = tdbUqLand(e, aim());
      tdbUqBit(tdbUqAt(x, y, `<ellipse class="uq-ring" rx="${ple ? 62 : 40}" ry="${ple ? 44 : 28}" fill="#ffc23f" fill-opacity="0.2" stroke="#fff0b8" stroke-width="4"/><circle class="uq-flash" r="${ple ? 34 : 22}" fill="#fff6d0"/>${tdbUqFling(ple ? 10 : 6, 60, i => `<path d="M-5 0L6 -2L-1 3Z" fill="${i % 2 ? "#ffc23f" : "#4a7ab0"}"/>`, 1)}`), 620);
      if (o) { if (para) tdbHold(o, para); tdbHit({ t, d: TD_DEFENDERS[t.id], dmg: mal, part: "c" }, o); if (ple && tdbFxOn()) tdbBolt([x, y - 200], [x, y], "#ffe14a"); } } });
}
TDB_UQ_SHOT.picat = (t, e) => tdbPicat(t, tdbUqStrongest(tdbInRange(t)) || e);
// «Migdia»: tres picats seguits, a les tres més fortes del mapa, a plena càrrega i parades un moment
TD_SPECIAL_FX.migdia = (t, s, target, ab) => {
  const [x, y] = tdbUqCasa(t); tdbNumber(x, y - 70, "☀️ migdia!", "#ffe28a", true); tdbUqBit(tdbUqAt(x, y, `<g class="uq-beams">${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30})" d="M-5 -40L0 -104L5 -40Z" fill="#ffd27a" opacity="${i % 2 ? 0.4 : 0.75}"/>`).join("")}</g>`), 900);
  for (let i = 0; i < s.n; i++) tdbLater(0.5 + i * 0.55, () => { if (!tdbLive() || tdb.towers[t.slot] !== t) return; const L = tdb.enemies.filter(o => o.hp > 0 && !o.def.pile && tdbVisible(o)).sort((a, b) => b.hp - a.hp); if (!L.length) return; t.solar = TD_DEFENDERS[t.id].carrega.max; tdbPicat(t, L[i % Math.min(s.n, L.length)], s.mult * ab, s.stun); });
};

// ---- Manta de l'alba
// plana des d'un punt del camí cap a l'entrada: a cada distracció que té davall, li fa mal i la banya de llum (frena un poc). sencer: tot el camí
function tdbPlana(t, P, d1, llarg, k = 1, slow = null, dur = 1.5) {
  const casa = tdbUqCasa(t), D = TD_DEFENDERS[t.id].plana, L = Math.min(llarg, d1), ja = new Set(), A = 0.24, B = 0.78, on = u => { const [x, y] = tdbS(...P.at(Math.max(0, d1 - L * u))); return [x, y - 34]; };
  tdbVola(t, { dur, gira: true, c: "#fff2c4", r: 6,
    on: q => { if (q < A) { const u = tdbSuau(q / A), [x, y] = on(0); return [casa[0] + (x - casa[0]) * u, casa[1] + (y - casa[1]) * u - Math.sin(u * Math.PI) * 60]; } if (q < B) return on((q - A) / (B - A)); const u = tdbSuau((q - B) / (1 - B)), [x, y] = on(1); return [x + (casa[0] - x) * u, y + (casa[1] - y) * u - Math.sin(u * Math.PI) * 60]; },
    passa: q => { if (q < A || q > B + 0.02) return; const d = d1 - L * Math.min(1, (q - A) / (B - A));
      for (const e of [...tdb.enemies]) if (e.hp > 0 && !e.def.pile && !ja.has(e.uid) && tdbP(e) === P && e.dist >= d - 45 && e.dist <= d1 + 70 && tdbSeeable(e)) { ja.add(e.uid); const s = slow || D.slow; e.slowT = Math.max(e.slowT, s.dur); e.slowMult = Math.min(e.slowMult || 1, 1 - s.k); const [x, y] = tdbHead(e);
        if (ja.size < 9) tdbUqBit(tdbUqAt(x, y, `<ellipse class="uq-ring" rx="26" ry="18" fill="#ffe9b0" fill-opacity="0.3" stroke="#fff2c4" stroke-width="3"/>`), 420); tdbHit({ t, d: TD_DEFENDERS[t.id], dmg: t.stats.dmg * k, part: "c" }, e); if (!tdb) return; } } });
}
TDB_UQ_SHOT.plana = (t, e) => { tdbUqTurn(t, e); const P = tdbP(e); tdbPlana(t, P, Math.min(P.total - 10, e.dist + 40), TD_DEFENDERS[t.id].plana.len); };
// «Primera llum»: recorre un camí sencer, del cristall a l'entrada
TD_SPECIAL_FX.primerallum = (t, s, target, ab) => { const P = target?.hp > 0 ? tdbP(target) : tdb.paths[0], [x, y] = tdbUqCasa(t); tdbNumber(x, y - 70, "🌅 primera llum!", "#ffe28a", true); tdbLater(1.4, () => { if (tdbLive() && tdb.towers[t.slot] === t) tdbPlana(t, P, P.total - 10, P.total, s.mult * ab, s.slow, 3); }); };
