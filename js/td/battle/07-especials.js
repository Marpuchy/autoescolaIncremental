// ===== ESTUDI: COMBAT · habilitats especials de les criatures (tdbSpecial) (un tros de js/td/battle/: l'ordre dels <script> importa) =====
function tdbSpecial(t, target) {
  const s = TD_DEFENDERS[t.id].special, ab = t.stats.ability;
  const [tx, ty] = tdb.world.slots[t.slot];
  // les habilitats amb un tipus propi estan en TD_SPECIAL_FX (just davall); ací queden les que es repartixen d'una altra manera
  const fx = TD_SPECIAL_FX[s.type]; if (fx) { fx(t, s, target, ab, tx, ty); return; }
  if (TD_SHOT_SPECIALS.includes(s.type)) {
    if (t.svg) { t.boostShot = s.type; return; } // la criatura: el tir d'ara porta l'habilitat
    // el Projecte (sense dibuix propi): la fa ell mateix des del seu lloc, amb l'empenta de l'eco
    const from = [tx, ty - 60], dmg = t.stats.dmg * (t.echo || 1);
    if (s.type === "scale") tdbProjectile(t, target, dmg, { from, sp: "scale" });
    else if (s.type === "overload") { tdbBolt(tdbS(...from), tdbS(...tdbPos(target)).map((v, i) => v - (i ? target.size * 0.45 : 0)), TD_OVER_COLOR); tdbDamage(target, dmg, t, true); tdbChain(t, target, dmg, true); }
    else if (s.type === "roar") tdbBellow(t, true);
    else tdbZone(t, s.type, tdbPos(target)); // el plançó o la mel, directament al camí
    return;
  }
}
// Habilitats especials per tipus (s.type): cada una rep la criatura, les dades de l'habilitat, l'objectiu, el multiplicador
// d'habilitat i el buit (tx, ty). Abans eren 30 «if» seguits dins de tdbSpecial (267 línies).
const TD_SPECIAL_FX = {
  grab: (t, s, target, ab, tx, ty) => { { tdbGrab(t, s, target); return; } },
  termo: (t, s, target, ab, tx, ty) => { { tdbThermoGo(t, s); return; } },
  cavitacio: (t, s, target, ab, tx, ty) => { { tdbCavitation(t, s, target); return; } },
  migra: (t, s, target, ab, tx, ty) => { { // el Corredor: un banc de peixos que ixen alhora cap a distraccions diferents
    // el banc: uns quants peixos ixen del corredor, fan rotllana i després es reparteixen cap a les distraccions
    const ally = tdbCorridorOf(t), [tx, ty] = tdbTPos(t), [ox, oy] = ally ? tdbTPos(ally) : [tx, ty], c = [(tx + ox) / 2, (ty + oy) / 2 - 50], [sx, sy] = tdbS(...c);
    const g = el("g", { class: "tdb-migra", transform: `translate(${sx.toFixed(1)} ${sy.toFixed(1)})` }, $("tdb-fx"));
    g.innerHTML = `<g class="sc-spin">${Array.from({ length: 22 }, (_, i) => { const a = i / 22 * 360 + (i % 2) * 8, r = 40 + (i % 4) * 18; return `<g transform="rotate(${a.toFixed(0)}) translate(${r} 0) rotate(90) scale(1.7)"><path d="M10 0 q-10 -6 -20 0 q10 6 20 0 Z M-10 0 l-6 -5 v10 Z" fill="${i % 3 ? "#cfe8e0" : "#9ad8ff"}" stroke="#5a8a80" stroke-width="0.8"/><circle cx="5" cy="-1" r="1" fill="#0a1220"/></g>`; }).join("")}</g>`;
    setTimeout(() => g.remove(), 1500);
    const pool = tdb.enemies.filter(e => tdbVisible(e)).sort((a, b) => b.dist - a.dist), targets = Array.from({ length: s.n }, (_, i) => pool[i % Math.max(1, pool.length)]).filter(Boolean);
    targets.forEach((e, i) => (tdb.later ||= []).push({ at: tdb.time + 0.7 + i * 0.05, fn: () => { if (e.hp > 0) tdbProjectile(t, e, t.stats.dmg * s.mult, { from: [c[0] + Math.cos(i) * 30, c[1] + Math.sin(i) * 30], part: "c", cls: "echo" }); } }));
    tdbNumber(sx, sy - 60, "🐟 migració!", "#7fe8a8", true); return; } },
  tala: (t, s, target, ab, tx, ty) => { { tdbTala(t, s); return; } },
  aurea: (t, s, target, ab, tx, ty) => { { // l'Espiral àuria: l'espiral daurada roda pel camí des de davant de la més avançada de l'abast
    const tg = tdbTargets(t, 99).sort((a, b) => b.dist - a.dist)[0] || target, P = tdbP(tg), [x, y] = P.at(Math.min(P.total, tg.dist + 60));
    tdbTunRoll(t, { roll: { len: s.len, speed: s.speed, push: 0, stun: s.stun, mult: s.mult, r: 70, integral: TD_DEFENDERS[t.id].integral } }, x, y, false,
      { html: TD_ROLL_ART.aurea, cls: "tdb-aurea", label: "φ espiral àuria!", color: "#ffc23f" });
    return; } },
  dijkstra: (t, s, target, ab, tx, ty) => { { tdbDijkstra(t, s); return; } },
  obsflash: (t, s, target, ab, tx, ty) => { { // l'Observatori: tots els llums de la cinta fan un flaix; el que hi ha a la cinta queda parat
    const O = t.obs; if (!O) return;
    for (const [x, y] of O.lamps) { (tdb.flashes ||= []).push({ x, y, r: 160, t: 1 }); const [sx, sy] = tdbS(x, y); tdbBurst("lum", sx, sy, 90, "#fff2b0"); }
    tdbRestart(O.el, "flash");
    for (const e of tdb.enemies) if (e.hp > 0 && tdbInObs(O, e)) { if (!e.def.boss) e.stunT = Math.max(e.stunT || 0, s.stun); tdbDamage(e, t.stats.dmg * s.mult, t, true); }
    tdbNumber(...tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 90 : 0)), "📸 flaix!", "#fff2b0", true); return; } },
  tempesta: t => tdbRingPulse(t, true),
  erupcio: t => tdbGeoErupt(t),
  gir: (t, s) => tdbGearBurst(t, s),
  rebobina: (t, s) => tdbRewind(t, s),
  escala: (t, s) => tdbEscala(t, s),
  biga: (t, s) => tdbBiga(t, s),
  multa: (t, s) => tdbMulta(t, s), // el Radar de velocitat: la multa a la més ràpida
  calor: (t, s) => tdbCalor(t, s), // el Mapa de calor: els trams roents esclaten
  colisio: (t, s) => tdbCollide(t, s), // l'Accelerador de partícules: a la velocitat de la llum // la Grua torre: la biga d'acer que cau damunt del camí // l'Escala mecànica: un tram del camí que va en contra
  merge: (t, s) => tdbGitMerge(t, s), // el Git de la ciutat: el merge en conflicte // el Rellotge de la torre: la volta sencera // l'Engranatge π: la volta sencera, totes les dents alhora
  psique: (t, s, target) => tdbPsychic(t, s, target), // el Narval blanc: la boira gegant // la Central geotèrmica: la seua fumarola entra en erupció
  tripleraig: (t, s, target) => { if (!target) return; for (let h = 0; h < 3; h++) tdbHydraBeam(t, h, target, s.mult, s.width); // la Hidra: els tres caps a la mateixa
    const [ex, ey] = tdbPos(target); tdbNumber(...tdbS(ex, ey - target.size - 30), "🔥 raig triple!", "#ff8a3a", true); }, // l'Anell de corrent: el pols gran (tdbRingPulse)
  netejatotal: (t, s, target, ab, tx, ty) => { { // l'Estació de neteja: totes les del seu abast, a tope alhora
    const home = tdb.world.slots[t.slot];
    for (const o of Object.values(tdb.towers)) { if (o === t || TD_CLEAN_NO.includes(TD_DEFENDERS[o.id].role) || Math.hypot(...tdbTPos(o).map((v, k) => v - home[k])) > t.stats.range) continue;
      tdbCleanAdd(o, t, s.dur * Math.min(1.5, ab)); tdbCure(t, o); const [ox, oy] = tdbS(...tdbTPos(o)); tdbBurst("spawn", ox, oy - 30, 30, "#7ff0ff"); }
    const [hx, hy] = tdbS(...home); tdbBurst("tide", hx, hy, 60, "#7ff0ff"); tdbNumber(hx, hy - 90, "🫧 neteja total!", "#9ff4ff", true); return; } },
  raigroig: (t, s, target, ab, tx, ty) => { { // el Peix drac negre: el raig roig llarg travessa totes les de la línia (fins a l'abast)
    if (!target) return;
    const [x0, y0] = tdbThrowFrom(t, "c", ".lure"), [ex, ey] = tdbPos(target), L = Math.hypot(ex - x0, ey - y0) || 1, ux = (ex - x0) / L, uy = (ey - y0) / L, R = t.stats.range * 1.15;
    for (const e of tdb.enemies) { if (e.hp <= 0 || !tdbSeeable(e)) continue; const [px, py] = tdbPos(e), along = (px - x0) * ux + (py - y0) * uy;
      if (along > 0 && along < R && Math.abs((px - x0) * uy - (py - y0) * ux) <= s.width + e.size * 0.3) tdbDamage(e, t.stats.dmg * s.mult * tdbAuraMult(t), t, true); }
    const [sx, sy] = tdbS(x0, y0), [fx, fy] = tdbS(x0 + ux * R, y0 + uy * R); tdbRedBeam(sx, sy, fx, fy, true);
    tdbNumber(...tdbS(ex, ey - target.size - 30), "⚪ raig de llum!", "#ffffff", true); return; } },
  temporal: (t, s, target, ab, tx, ty) => { { tdbTemporal(t, s); return; } },
  fresa: (t, s, target, ab, tx, ty) => { { tdbFresa(t, s); return; } },
  halt: (t, s, target, ab, tx, ty) => { { // HALT: totes les del mapa es queden parades
    const ph = TD_DEFENDERS[t.id].phase;
    if (ph >= 3) { // (a l'Abisme: lila i un poc de mal; la 4, HALT de tinta: núvol de tinta per tot el mapa, més parades i més febles)
      if (s.abyss) tdbInk(tx, ty); else tdbBurst("abyssLite", ...tdbS(tx, ty - 60), 260, "#a98bff");
      tdbNumber(...tdbS(tx, ty - 120), s.abyss ? "HALT 🦑" : "HALT", s.abyss ? "#5ff0ff" : "#a98bff", true);
      for (const e of tdb.enemies.filter(tdbVisible)) {
        e.stunT = Math.max(e.stunT, s.stun * Math.min(1.5, ab)); e.el?.classList.add("collapsed"); setTimeout(() => e.el?.classList.remove("collapsed"), 900);
        tdbDamage(e, t.stats.dmg * (s.abyss ? 1.2 : 0.6), t);
        if (s.vuln) { e.vuln = Math.max(e.vuln, s.vuln); e.vulnT = Math.max(e.vulnT || 0, s.stun * Math.min(1.5, ab)); }
      }
      return;
    }
    tdbNumber(...tdbS(tx, ty - 120), "HALT", "#ff3b4e", true);
    for (const e of tdb.enemies.filter(tdbVisible)) { e.stunT = Math.max(e.stunT, s.stun * Math.min(1.5, ab)); e.el?.classList.add("collapsed"); setTimeout(() => e.el?.classList.remove("collapsed"), 700); }
    return;
  } },
  growl: (t, s, target, ab, tx, ty) => { { // l'ós grunyix: les del voltant reculen pel camí i es queden parades un moment
    const [x, y] = t.w ? [t.w.x, t.w.y] : tdbPos(target), ph = TD_DEFENDERS[t.id].phase;
    if (s.roll) { tdbTunRoll(t, s, x, y); return; } // (l'Ós d'aigua: criptobiosi)
    if (ph === 3) { // (potenciada: lila, només l'abast, i un poc de mal)
      const [sx, sy] = tdbS(x, y - 30); tdbBurst("abyssLite", sx, sy, tdbS(x + s.radius, y)[0] - tdbS(x, y)[0], "#a98bff");
      for (const e of tdb.enemies) if (tdbSeeable(e) && tdbDistTo(e, x, y) <= s.radius) { e.dist = Math.max(0, e.dist - s.push); e.stunT = Math.max(e.stunT, s.stun); tdbDamage(e, t.stats.dmg * 0.6, t); }
      tdbNumber(...tdbS(x, y - 90), "🐻 grrr!", "#a98bff", true);
      return;
    }
    tdbFx("ring", ...tdbS(x, y - 30), "#e8a64a", s.radius);
    for (const e of tdb.enemies) if (tdbSeeable(e) && tdbDistTo(e, x, y) <= s.radius) { e.dist = Math.max(0, e.dist - s.push); e.stunT = Math.max(e.stunT, s.stun); }
    tdbNumber(...tdbS(x, y - 90), "🐻 grrr!", "#e8a64a", true);
    return;
  } },
  converge: (t, s, target, ab, tx, ty) => { { // la mitjana convergix: uns segons pega al màxim (l'eco del Projecte, un colp al màxim)
    const D = TD_DEFENDERS.grans.ramp;
    if (!t.svg) { tdbDamage(target, t.stats.dmg * (1 + D.step * D.max), t, true); return; }
    t.convT = s.dur * Math.min(1.5, ab); t.svg.style.setProperty("--ramp", D.max);
    tdbNumber(...tdbS(tx, ty - 120), "n → ∞", TD_GLOW.dad, true);
    return;
  } },
  forall: (t, s, target, ab, tx, ty) => { { // ∀ triple: a totes les del mapa
    tdbNumber(...tdbS(tx, ty - 120), "∀x ∀y ∀z", TD_GLOW.dad, true);
    for (const e of tdb.enemies.filter(tdbVisible)) {
      tdbBolt(tdbS(tx, ty - 80), tdbS(...tdbPos(e)).map((v, i) => v - (i ? e.size * 0.45 : 0)), "#fff3c0");
      tdbDamage(e, t.stats.dmg * TD_DEFENDERS.quantif.quant.all * s.mult * (t.echo || 1), t, true);
    }
    return;
  } },
  simulate: (t, s, target, ab, tx, ty) => { { tdbNumber(...tdbS(tx, ty - 120), "🎲 simulació", TD_GLOW.myth, true); tdbRoll(t, Infinity); return; } },
  spores: (t, s, target, ab, tx, ty) => { { // esporada: totes les del seu abast (la Xarxa del Bosc: de l'abast de cada criatura), colpejades i frenades
    const [x, y] = tdb.world.slots[t.slot], hit = new Set();
    const spots = s.all ? Object.values(tdb.towers).map(o => [tdb.world.slots[o.slot], o.stats.range]) : [[[x, y], t.stats.range]];
    const ph = TD_DEFENDERS[t.id].phase; // (a l'Abisme: la 3, cercles lila; la 4, bioluminescència)
    if (s.abyss) tdbLumFlash();
    for (const [[sx, sy], r] of spots) {
      if (s.abyss) tdbBurst("lumring", ...tdbS(sx, sy - 30), tdbS(sx + Math.min(r, 260), sy)[0] - tdbS(sx, sy)[0], "#5ff0ff");
      else tdbFx("ring", ...tdbS(sx, sy - 30), ph != null ? "#a98bff" : TD_GLOW.cns, Math.min(r, 260));
      for (const e of tdb.enemies) if (!hit.has(e) && tdbSeeable(e) && tdbDistTo(e, sx, sy) <= r) {
        hit.add(e); tdbDamage(e, t.stats.dmg * s.mult, t, true); tdbSlow(e, s.slow, s.dur * Math.min(1.5, ab));
        if (s.abyss) { const [ex, ey] = tdbS(...tdbPos(e)); tdbBurst("lum", ex, ey - e.size * 0.45, 34, "#5ff0ff"); e.el?.classList.add("collapsed"); setTimeout(() => e.el?.classList.remove("collapsed"), 900); }
      }
    }
    tdbNumber(...tdbS(x, y - 120), s.abyss ? "✨ bioluminescència" : s.all ? "🍄 esporada del bosc" : "🍄 esporada", s.abyss ? "#5ff0ff" : ph != null ? "#a98bff" : TD_GLOW.cns, true);
    return;
  } },
  invert: (t, s, target, ab, tx, ty) => { { // A⁻¹: les del seu abast caminen cap enrere uns segons
    const [x, y] = tdb.world.slots[t.slot], ph = TD_DEFENDERS[t.id].phase;
    if (ph >= 3) { // (a l'Abisme: lila i un poc de mal; la 4, marea inversa: onades i més mal)
      const [sx, sy] = tdbS(x, y - 30), rs = tdbS(x + t.stats.range, y)[0] - tdbS(x, y)[0];
      tdbBurst(s.abyss ? "tide" : "abyssLite", sx, sy, rs, s.abyss ? "#5ff0ff" : "#a98bff");
      for (const e of tdb.enemies) if (tdbSeeable(e) && tdbDistTo(e, x, y) <= t.stats.range) {
        e.revT = s.dur * Math.min(1.5, ab); tdbRestart(e.el, "warped");
        tdbDamage(e, t.stats.dmg * (s.abyss ? 1.4 : 0.6), t);
      }
      tdbNumber(...tdbS(x, y - 120), s.abyss ? "🌊 A⁻¹" : "A⁻¹", s.abyss ? "#5ff0ff" : "#a98bff", true);
      return;
    }
    for (const e of tdb.enemies) if (tdbSeeable(e) && tdbDistTo(e, x, y) <= t.stats.range) { e.revT = s.dur * Math.min(1.5, ab); tdbRestart(e.el, "warped"); }
    tdbNumber(...tdbS(x, y - 120), "A⁻¹", TD_GLOW.alg, true);
    return;
  } },
  fauna: (t, s, target, ab, tx, ty) => { { // els animals creuen el pont: les de davall (o, l'eco, les del voltant de l'objectiu) es queden parades
    const b = t.bridge, [x, y] = b ? [b.x, b.y] : tdbPos(target), r = b ? b.half * 1.6 : 120;
    for (const e of tdb.enemies) if (tdbSeeable(e) && (b ? tdbLineDist(b, ...tdbPos(e)) <= r : tdbDistTo(e, x, y) <= r)) e.stunT = Math.max(e.stunT, s.stun * Math.min(1.5, ab));
    const deer = b?.el?.querySelector(".tdb-bridge-deer");
    if (deer) { tdbRestart(deer, "run"); }
    tdbNumber(...tdbS(x, y - 90), "🦌 pas de fauna", TD_GLOW.cns, true);
    return;
  } },
  bloom: (t, s, target, ab, tx, ty) => { { // floració: les flors fan el doble un moment i en naixen més al camí, dins de l'abast
    for (const z of tdb.zones) if (z.type === "flower" && z.t.id === t.id) { z.boostT = s.dur; z.el.classList.add("bloom"); }
    const [x, y] = tdb.world.slots[t.slot], spots = [];
    for (const P of tdb.paths) for (let k = 0; k < 40; k++) { const q = P.at(Math.random() * P.total); if (Math.hypot(q[0] - x, q[1] - y) <= t.stats.range) spots.push(q); }
    spots.sort(() => Math.random() - 0.5).slice(0, s.extra).forEach(q => tdbFlower(t, q));
    tdbNumber(...tdbS(x, y - 120), "🌸 floració", "#ff9ad8", true);
    return;
  } },
  freeze: (t, s, target, ab, tx, ty) => { {
    const [x, y] = tdbPos(target);
    tdbFx("freeze", ...tdbS(x, y), "#9fe0ff", s.radius * ab);
    for (const e of tdb.enemies) if (e.hp > 0 && tdbDistTo(e, x, y) <= s.radius * ab) {
      e.stunT = Math.max(e.stunT, s.dur * ab);
      if (TD_DEFENDERS[t.id].subj === "mnt") tdbTrap(e, "resin"); // la resina dels anells els deixa enganxats
    }
  } },
  root: (t, s, target, ab, tx, ty) => { { // la gla cau i en brollen arrels que atrapen
    const [x, y] = tdbPos(target), r = s.radius * Math.min(1.5, ab), ph = TD_DEFENDERS[t.id].phase;
    if (ph >= 3) { tdbKelpTrap(t, s, ab, x, y, r, ph === 3); return; } // (a l'Abisme: lila; la 4, el bosc de kelp)
    const g = tdbFx("roots", ...tdbS(x, y), TD_GLOW.mnt, r);
    if (g) g.innerHTML = `<ellipse rx="${r}" ry="${r * 0.4}" fill="${TD_GLOW.mnt}" opacity="0.14"/>${Array.from({ length: 7 }, (_, i) => { const a = i / 7 * Math.PI * 2, ex = Math.cos(a) * r * 0.9, ey = Math.sin(a) * r * 0.36;
      return `<path d="M0 0 Q${(ex * 0.5 + ey * 0.4).toFixed(0)} ${(ey * 0.5 - 26).toFixed(0)} ${ex.toFixed(0)} ${ey.toFixed(0)}" stroke="#c98a4a" stroke-width="6" fill="none" stroke-linecap="round"/>`; }).join("")}`;
    for (const e of tdb.enemies) if (e.hp > 0 && tdbDistTo(e, x, y) <= r) { e.stunT = Math.max(e.stunT, s.dur * ab); tdbTrap(e, "root"); }
  } },
  echo: (t, s, target, ab, tx, ty) => { { // fa l'especial d'una altra criatura del mapa, més fort
    const others = Object.values(tdb.towers).filter(o => o !== t && (TD_DEFENDERS[o.id].special?.type && TD_DEFENDERS[o.id].special.type !== "echo" || ["line", "mark", "stacks"].includes(TD_DEFENDERS[o.id].role)));
    const o = others[Math.floor(Math.random() * others.length)];
    const boost = s.boost * ab;
    tdbNumber(...tdbS(tx, ty - 120), o ? `🧩 ${TD_DEFENDERS[o.id].name}` : "🧩 projecte", TD_GLOW.myth, true);
    if (!o) { tdbDamage(target, t.stats.dmg * 3 * boost, t, true); return; }
    const od = TD_DEFENDERS[o.id], fake = { ...o, slot: t.slot, svg: null, lineFrom: null, lines: null, // (sense el braç de terra cremada del Contrafoc: la línia temporal no ix de cap plataforma)
      echo: s.boost, stats: { ...t.stats, dmg: o.stats.dmg, ability: o.stats.ability * s.boost } };
    tdbBolt(tdbS(...tdb.world.slots[o.slot]).map((v, i) => v - (i ? 60 : 0)), tdbS(tx, ty - 60), TD_GLOW.myth);
    if (od.special && od.special.type !== "echo") tdbSpecial(fake, target);
    else if (od.role === "line") { // una línia de foc de 4 s que travessa el camí davant de l'objectiu
      const d0 = target.dist + 40, [lx, ly] = tdbP(target).at(d0), [lx2, ly2] = tdbP(target).at(d0 + 2);
      tdbLineAt(fake, lx, ly, Math.atan2(ly2 - ly, lx2 - lx) + Math.PI / 2, TD_DEFENDERS.contrafoc.line.len, o.stats.dmg * TD_DEFENDERS.contrafoc.line.dps * s.boost, 4 * s.boost);
    }
    else if (od.role === "mark") tdbMark(target, od.mark * s.boost);
    else if (od.role === "stacks") tdbBlast({ ...fake, stats: { ...fake.stats, dmg: o.stats.dmg * s.boost / od.blast * 4 } });
  } },
  scan: (t, s, target, ab, tx, ty) => { { // el dron escaneja: les del con queden marcades (més dany i visibles)
    const [x, y] = tdbTPos(t), r = s.radius * Math.min(1.5, ab), ph = TD_DEFENDERS[t.id].phase;
    if (ph >= 3) { tdbAbyssScan(t, s, ab, x, y, r, ph === 3); return; } // (a l'Abisme: lila; la 4, l'escàner de fosa)
    const g = tdbFx("scan", ...tdbS(x, y), "#4fd1c5", r);
    if (g) g.innerHTML = `<path d="M0 -40 L${-r * 0.7} ${r * 0.55} L${r * 0.7} ${r * 0.55} Z" fill="#4fd1c5" opacity="0.16"/>${[0.2, 0.4, 0.6, 0.8].map(k => `<path d="M${-r * 0.7 * k} ${-40 + (r * 0.55 + 40) * k} H${r * 0.7 * k}" stroke="#bff7f0" stroke-width="2" opacity="0.6"/>`).join("")}`;
    for (const e of tdb.enemies) if (e.hp > 0 && tdbDistTo(e, x, y) <= r) {
      e.vuln = Math.max(e.vuln, s.vuln); e.vulnT = Math.max(e.vulnT, s.dur * ab); e.revealT = s.dur * ab;
      e.el?.classList.add("scanned"); setTimeout(() => e.el?.classList.remove("scanned"), s.dur * ab * 1000 / Math.max(1, tdb.speed));
    }
    tdbNumber(...tdbS(x, y - 80), "📡 escaneig", "#4fd1c5", true);
  } },
  collapse: (t, s, target, ab, tx, ty) => { { // el qubit col·lapsa: un quadrat de llum ix del xip, un llamp a cada distracció i es queden parades
    const [x, y] = tdbTPos(t), [sx, sy] = tdbS(x, y);
    if (s.abyss) { tdbAbyssCollapse(t, s, ab, x, y, sx, sy); return; }
    if (TD_DEFENDERS[t.id].phase === 3) { tdbAbyssCollapse(t, s, ab, x, y, sx, sy, true); return; } // (potenciada: ja del color de l'abissal, només l'abast)
    const g = el("g", { class: "tdb-collapse", transform: `translate(${sx} ${sy - 50})` }, $("tdb-fx"));
    g.innerHTML = [0, 1, 2].map(i => `<rect class="tdb-collapse-sq" x="-40" y="-40" width="80" height="80" rx="6" fill="none" stroke="${i % 2 ? "#5ad8ff" : TD_DEFENDERS[t.id].phase != null ? "#9a8cff" : "#ff3b4e"}" stroke-width="5" style="animation-delay:${i * 0.12}s"/>`).join("")
      + `<circle r="26" fill="#fff" class="tdb-collapse-core"/>`;
    setTimeout(() => g.remove(), 900);
    tdbRestart(t.svg, "collapse");
    for (const e of tdb.enemies) if (tdbSeeable(e) && tdbDistTo(e, x, y) <= t.stats.range * (s.area || 1)) { // (el col·lapse arriba més lluny que el tir)
      e.stunT = Math.max(e.stunT, s.stun * ab); e.el?.classList.add("collapsed"); setTimeout(() => e.el?.classList.remove("collapsed"), 700);
      tdbBolt([sx, sy - 50], tdbS(...tdbPos(e)).map((v, i) => v - (i ? e.size * 0.45 : 0)), TD_DEFENDERS[t.id].phase != null ? "#9a8cff" : "#ff3b4e");
    }
    tdbNumber(...tdbS(x, y - 120), "⟨ψ| col·lapse", "#ff3b4e", true);
  } },
  goto: (t, s, target, ab, tx, ty) => { { // GOTO: la més avançada salta a un lloc a l'atzar del seu camí (pot ser abans o després!)
    const ph = TD_DEFENDERS[t.id].phase, gc = ph >= 4 ? "#5ff0ff" : ph >= 3 ? "#a98bff" : "#3fdc8a"; // (a l'Abisme: lila; la 4, les 3 més avançades)
    for (const e of tdb.enemies.filter(o => tdbVisible(o)).sort((a, b) => b.dist - a.dist).slice(0, s.n || 1)) {
      if (ph >= 3) tdbDamage(e, t.stats.dmg * (ph >= 4 ? 1.2 : 0.6), t);
      // GOTO: es desfà en píxels on és, un fil de codi fa un arc fins al lloc nou i torna a aparéixer allà
      const P = tdbP(e), a = tdbS(...tdbPos(e));
      e.dist = Math.random() * P.total * s.upTo;
      const b = tdbS(...tdbPos(e)), pts = Array.from({ length: 9 }, (_, i) => [a[0] + (b[0] - a[0]) * i / 8, a[1] + (b[1] - a[1]) * i / 8]);
      const g = el("g", { class: "tdb-goto" }, $("tdb-fx"));
      g.innerHTML = `<polyline points="${pts.map(([x, y], i) => `${x.toFixed(0)},${(y - 40 - Math.sin(i / 8 * Math.PI) * 120).toFixed(0)}`).join(" ")}" fill="none" stroke="${gc}" stroke-width="4" stroke-dasharray="10 8" class="tdb-goto-line"/>
        ${[0, 1].map(j => { const [x, y] = j ? pts[8] : pts[0]; return `<g transform="translate(${x} ${y - 30})">${Array.from({ length: 10 }, (_, i) => `<rect class="tdb-goto-px" x="${(i % 4) * 9 - 18}" y="${Math.floor(i / 4) * 9 - 14}" width="7" height="7" fill="${j ? gc : ph != null ? "#a98bff" : "#ff3b4e"}" style="animation-delay:${(i * 0.03 + j * 0.35).toFixed(2)}s"/>`).join("")}</g>`; }).join("")}
        <text x="${pts[4][0]}" y="${pts[4][1] - 180}" text-anchor="middle" class="tdb-goto-txt" style="fill:${gc}">goto rand();</text>`;
      setTimeout(() => g.remove(), 1100);
      tdbRestart(e.el, "warped");
    }
  } },
  align: (t, s, target, ab, tx, ty) => { {
    const R = t.stats.range * (s.area || 1); // la paràlisi arriba molt més lluny que el seu tir
    tdbFx("ring", ...tdbS(tx, ty), TD_GLOW.myth, R);
    for (const e of tdb.enemies) if (tdbSeeable(e) && tdbDistTo(e, tx, ty) <= R) {
      e.stunT = Math.max(e.stunT, s.dur * ab); e.vuln = Math.max(e.vuln, s.vuln); e.vulnT = s.vulnDur * ab;
    }
    tdbNumber(...tdbS(tx, ty - 120), "λ · diagonalitzat", TD_GLOW.myth, true);
  } },
  vm: (t, s, target, ab, tx, ty) => { {
    // la màquina virtual: les més fluixes de l'abast (no els caps) entren dins d'una finestra i lluiten per tu
    const [tx, ty] = tdbTPos(t);
    for (const e of tdbTargets(t, 20).filter(e => !e.def.boss && !e.def.giant && !e.convertT).sort((a, b) => a.hp - b.hp).slice(0, s.n)) { // ni caps ni gegants
      e.convertT = Infinity; e.vm = { dps: s.dps * ab * (t.stats.dmg / TD_DEFENDERS.vm.dmg), drain: s.drain };
      const ph = TD_DEFENDERS[t.id].phase, vc = ph >= 4 ? "#5ff0ff" : ph >= 3 ? "#a98bff" : TD_GLOW.prg; // (a l'Abisme: lila; la 4, peixos de fanalet)
      e.el.classList.add("converted", "vm"); if (ph >= 3) e.el.classList.add(ph >= 4 ? "vm-abyss" : "vm-lila");
      const [ex, ey] = tdbS(...tdbPos(e));
      tdbBolt(tdbS(tx, ty - 40), [ex, ey - e.size * 0.45], vc);
      if (ph >= 4) tdbBurst("lum", ex, ey - e.size * 0.45, 34, vc); else tdbFx("ring", ex, ey - e.size * 0.45, vc, 44);
      tdbNumber(ex, ey - e.size, ph >= 4 ? "🐟 virtualitzada" : "virtualitzada", vc, true);
    }
  } },
  front: (t, s, target, ab, tx, ty) => { {
    tdbFront(t);
  } },
  screech: (t, s, target, ab, tx, ty) => { {
    // el xiscle de l'àguila: totes les que duen la seua anella es queden quietes
    const [tx, ty] = tdbS(...tdbTPos(t)), ph = TD_DEFENDERS[t.id].phase;
    if (s.shade) { tdbShade(t, s); return; } // (l'Àguila de mar: l'ombra de la manta)
    if (ph === 3) { // (potenciada: lila i un poc de mal a les marcades)
      tdbBurst("abyssLite", tx, ty - 60, t.stats.range * 0.9, "#a98bff"); tdbNumber(tx, ty - 110, "xiscle!", "#a98bff", true);
      t.svg?.classList.add("cry"); setTimeout(() => t.svg?.classList.remove("cry"), 700);
      for (const e of tdb.enemies) if (e.hp > 0 && e.skyT > 0) { e.stunT = Math.max(e.stunT, s.dur * ab); if (tdbVisible(e)) tdbDamage(e, t.stats.dmg * 0.6, t); }
      return;
    }
    tdbFx("ring", tx, ty - 60, "#ffd27a", t.stats.range * 0.9);
    tdbNumber(tx, ty - 110, "xiscle!", "#ffd27a", true);
    t.svg?.classList.add("cry"); setTimeout(() => t.svg?.classList.remove("cry"), 700); // obri el bec
    for (const e of tdb.enemies) if (e.hp > 0 && e.skyT > 0) e.stunT = Math.max(e.stunT, s.dur * ab);
  } },
  convert: (t, s, target, ab, tx, ty) => { {
    const weak = tdbTargets(t, 20).filter(e => !e.def.boss).sort((a, b) => a.hp - b.hp)[0]; // (els gegants, sí: ja no moren en acabar)
    if (weak) {
      // la roda dentada de dalt ix volant, colpeja l'enemic i el compila; després es torna a formar
      const gear = t.svg?.querySelector(".gear"), ctm = $("tdb-svg").getScreenCTM();
      const gr = gear?.getBoundingClientRect();
      const [ex, ey] = tdbS(...tdbPos(weak));
      const hitIt = () => {
        if (weak.hp <= 0) return;
        weak.convertT = s.dur * ab;
        weak.el.classList.add("converted");
        tdbFx("ring", ex, ey - weak.size * 0.45, TD_GLOW.gold, 40);
        tdbNumber(ex, ey - weak.size, "compilat!", TD_GLOW.gold, true);
      };
      if (!gear || !gr?.width || !ctm) { hitIt(); return; }
      const p0 = new DOMPoint(gr.x + gr.width / 2, gr.y + gr.height / 2).matrixTransform(ctm.inverse());
      const k = gr.width / (ctm.a || 1) / 26; // mida de la roda en unitats del mapa
      const fly = el("g", { class: "tdb-gearfly" }, $("tdb-fx"));
      fly.innerHTML = `<g transform="scale(${k.toFixed(2)})"><circle r="12" fill="none" stroke="${TD_GLOW.gold}" stroke-width="6" stroke-dasharray="4.4 3"/><circle r="7" fill="none" stroke="#fff" stroke-width="2"/></g>`;
      gear.classList.add("gone");
      const a = fly.animate([
        { transform: `translate(${p0.x}px, ${p0.y}px) rotate(0deg)` },
        { transform: `translate(${(p0.x + ex) / 2}px, ${Math.min(p0.y, ey) - 90}px) rotate(360deg)`, offset: 0.5 },
        { transform: `translate(${ex}px, ${ey - weak.size * 0.45}px) rotate(720deg)` },
      ], { duration: 520 / (tdb.speed * tdDevSpeed), easing: "ease-in" });
      a.onfinish = () => { fly.remove(); hitIt(); gear.classList.remove("gone"); gear.classList.add("regrow"); setTimeout(() => gear.classList.remove("regrow"), 600); };
    }
  } },
};

// Dron de mostreig: ix del seu buit i vola per tot el mapa fins a posar-se damunt de la distracció més avançada (la
// segueix); si no n'hi ha cap, torna a la seua plataforma. Dispara des d'on és (tdbTPos)
function tdbDrone(t, dt) {
  const d = TD_DEFENDERS[t.id], home = tdb.world.slots[t.slot];
  if (t.fx == null) [t.fx, t.fy] = home;
  const e = tdb.enemies.filter(tdbVisible).sort((a, b) => b.dist - a.dist)[0];
  let [gx, gy] = e ? tdbPos(e) : home;
  // l'àguila no es queda quieta damunt: fa voltes grans al voltant de la més avançada (el centre es mou amb ella), com
  // un ocell que plana; el gir canvia de sentit de tant en tant
  if (d.circle && e) {
    t.orbDir ??= 1;
    if (Math.random() < dt / 9) t.orbDir *= -1;
    t.orbA = (t.orbA || 0) + t.orbDir * d.circle.speed * dt;
    gx += Math.cos(t.orbA) * d.circle.r; gy += Math.sin(t.orbA) * d.circle.r * 0.62;
  }
  const dx = gx - t.fx, dy = gy - t.fy, dd = Math.hypot(dx, dy), step = d.fly * dt;
  if (dd > 1) { const k = Math.min(1, step / dd); t.fx += dx * k; t.fy += dy * k; }
  t.tilt = (t.tilt || 0) + ((dd > 0.001 ? dx / dd * 14 : 0) - (t.tilt || 0)) * Math.min(1, dt * 5); // s'inclina cap on va, a poc a poc
  if (Math.abs(dx) > 3) t.face = dx < 0 ? 1 : -1; // l'àguila (de perfil, mira a l'esquerra) es gira cap on va
  // alçada: s'enlaira quan ix a caçar i aterra a la plataforma quan torna; dispara des de dalt cap avall
  const want = e || Math.hypot(t.fx - home[0], t.fy - home[1]) > 30 ? d.height : 0;
  t.alt = (t.alt || 0) + Math.sign(want - (t.alt || 0)) * Math.min(Math.abs(want - (t.alt || 0)), 260 * dt);
}
// La Metròpoli: criatures que van volant pel mapa sense quedar-se damunt de cap distracció (d.roam). El Dron depurador
// patrulla el camí amunt i avall per un costat; el Satèl·lit de ping fa una òrbita (el·lipse) per damunt de tot el mapa.
// Disparen des d'on són (tdbTPos); el dibuix es mou amb el grup .fly (com el dron i l'àguila)
function tdbRoam(t, dt) {
  const d = TD_DEFENDERS[t.id], R = d.roam, w = tdb.world, home = w.slots[t.slot];
  if (t.fx == null) [t.fx, t.fy] = home;
  let gx, gy;
  const box = w.roamBox; // (a la demostració del grimori: dins del requadre que es veu)
  if (R.orbit) {
    const all = tdbWorldPaths(w).flat(), xs = all.map(p => p[0]).filter(x => x > -100), ys = all.map(p => p[1]); // (14/12) tots els camins (n'hi ha amb dues entrades)
    let cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, rx = (Math.max(...xs) - Math.min(...xs)) * 0.42, ry = (Math.max(...ys) - Math.min(...ys)) * 0.42;
    if (box) { cx = box[0] + box[2] / 2; cy = box[1] + box[3] * 0.5; rx = box[2] * 0.32; ry = box[3] * 0.18; }
    t.orbA ??= Math.atan2((home[1] - cy) / ry, (home[0] - cx) / rx);
    t.orbA += R.speed * dt; gx = cx + Math.cos(t.orbA) * rx; gy = cy + Math.sin(t.orbA) * ry;
  } else {
    const PP = tdb.paths[0]; // (el camí d'ara: el primer, si n'hi ha diversos)
    if (t.patD == null) { let best = 0, bd = 1e9; for (let s = 0; s < PP.total; s += 20) { const [x, y] = PP.at(s), q = Math.hypot(x - home[0], y - home[1]); if (q < bd) { bd = q; best = s; } } t.patD = best; t.patDir = 1; }
    if (t.patLo == null) { // els extrems de la patrulla: tot el camí o, a la demostració, el tros que es veu
      t.patLo = 80; t.patHi = PP.total - 80;
      if (box) { const inn = []; for (let d = 0; d < PP.total; d += 10) { const [x, y] = PP.at(d); if (x > box[0] + 90 && x < box[0] + box[2] - 90 && y > box[1] && y < box[1] + box[3]) inn.push(d); }
        if (inn.length) { t.patLo = inn[0]; t.patHi = inn[inn.length - 1]; } }
    }
    t.patD += t.patDir * R.speed * dt;
    if (t.patD > t.patHi) t.patDir = -1; if (t.patD < t.patLo) t.patDir = 1;
    const [x, y] = PP.at(t.patD), [x2, y2] = PP.at(t.patD + 10), n = Math.hypot(x2 - x, y2 - y) || 1;
    gx = x - (y2 - y) / n * R.off; gy = y + (x2 - x) / n * R.off; // per un costat del camí, no damunt
  }
  const dx = gx - t.fx, dy = gy - t.fy, dd = Math.hypot(dx, dy), step = d.fly * dt;
  if (dd > 0.001) { const k = Math.min(1, step / dd); t.fx += dx * k; t.fy += dy * k; }
  // (24/12) la inclinació depenia del que avança en un fotograma i anava encenent-se i apagant-se: tremolava. Les que orbiten van dretes; les altres, a poc a poc
  t.tilt = R.orbit ? 0 : (t.tilt || 0) + ((dd > 0.001 ? dx / dd * 10 : 0) - (t.tilt || 0)) * Math.min(1, dt * 4);
  const H = box ? Math.min(R.height, 40) : R.height; // (a la demostració, més baix: que no isca per dalt)
  t.alt = (t.alt || 0) + Math.sign(H - (t.alt || 0)) * Math.min(Math.abs(H - (t.alt || 0)), 200 * dt);
}
// Stack Overflow: el desbordament explota per tot el mapa
// Stack Overflow, la definitiva: damunt de la criatura s'apilen marcs de la pila a tota velocitat (push, push…), la torre
// trontolla, salta «StackOverflowError» en roig i la pila es desborda: cada bloc ix volant en arc cap a una distracció
// del mapa i hi pega quan arriba (el dany, en temps de joc, en arribar)
const TDB_STACK = { build: 1, fly: 0.6 };
function tdbBlast(t) {
  const d = TD_DEFENDERS[t.id], dmg = t.stats.dmg * d.blast * t.stats.ability;
  const targets = [...tdb.enemies].filter(e => e.hp > 0 && !e.convertT);
  const [sx, sy] = tdbS(...tdb.world.slots[t.slot]), top = sy - 34, sp = Math.max(1, tdb.speed || 1);
  const hitAll = () => {
    for (const e of targets) if (e.hp > 0) tdbDamage(e, dmg, t, true);
  };
  (tdb.later ||= []).push({ at: tdb.time + TDB_STACK.build + TDB_STACK.fly, fn: hitAll });
  if (!tdbFxOn()) return;
  const N = 12, g = el("g", { class: "tdb-overflow", transform: `translate(${sx.toFixed(0)} ${top.toFixed(0)})`, style: `--sp:${sp}` }, $("tdb-fx"));
  const cols = ["#3fdc8a", "#3fdc8a", "#7fffb0", "#ff8a1f"];
  // la pila: N marcs que van apareixent de baix a dalt, cada vegada més torts
  g.innerHTML = `<g class="ov-stack">${Array.from({ length: N }, (_, i) => `<g class="ov-frame" style="animation-delay:${(i * TDB_STACK.build / N / sp).toFixed(3)}s; --tilt:${((i % 2 ? 1 : -1) * i * 0.7).toFixed(1)}deg">
      <rect x="-44" y="${-i * 18 - 16}" width="88" height="15" rx="3" fill="#0c2018" stroke="${cols[i % 4]}" stroke-width="3"/>
      <text x="0" y="${-i * 18 - 4.5}" text-anchor="middle" font-size="11" font-weight="800" font-family="ui-monospace, monospace" fill="#bfffd8">f(${i + 1})</text></g>`).join("")}</g>
    <text class="ov-err" x="0" y="${-N * 18 - 34}" text-anchor="middle" font-size="26" font-weight="900" font-family="ui-monospace, monospace" fill="#ff3b4e" stroke="#000" stroke-width="5" paint-order="stroke">StackOverflowError</text>`;
  setTimeout(() => { // es desborda: tremolor i els blocs ixen volant cap a les distraccions
    if (!g.isConnected) return;
    tdbRestart($("tdb-map"), "shake");
    g.querySelector(".ov-stack")?.classList.add("spill");
    targets.slice(0, 24).forEach((e, i) => {
      if (e.hp <= 0) return;
      const [ex, ey] = tdbS(...tdbPos(e)), from = [sx + (i % 3 - 1) * 20, top - (i % N) * 18], mid = [(from[0] + ex) / 2, Math.min(from[1], ey) - 160];
      const b = el("g", { class: "ov-block" }, $("tdb-fx"));
      b.innerHTML = `<rect x="-24" y="-7" width="48" height="14" rx="3" fill="#0c2018" stroke="${cols[i % 4]}" stroke-width="3"/><rect x="-24" y="-7" width="48" height="14" rx="3" fill="${cols[i % 4]}" opacity="0.25"/>`;
      const dur = TDB_STACK.fly * 1000 / sp;
      b.animate([
        { transform: `translate(${from[0]}px, ${from[1]}px) rotate(0deg)` },
        { transform: `translate(${mid[0]}px, ${mid[1]}px) rotate(${i % 2 ? 200 : -200}deg)`, offset: 0.5 },
        { transform: `translate(${ex}px, ${ey - e.size * 0.45}px) rotate(${i % 2 ? 400 : -400}deg)` },
      ], { duration: dur, easing: "cubic-bezier(.3,.1,.6,1)", fill: "forwards" });
      setTimeout(() => { b.remove(); tdbFx("ring", ex, ey - e.size * 0.45, cols[i % 4], 46); }, dur);
    });
    setTimeout(() => g.remove(), 500 / sp);
  }, TDB_STACK.build * 1000 / sp);
}

// Peces en vol de cada costat: quan torna l'última, la peça es torna a formar
// Peces que es llancen (al / ar): en llançar-la, desapareix del cos i torna a créixer de manera que acabe just al tir
// següent (quan creix una, ix la següent bala), i no es pot disparar una peça que no ha acabat de créixer.
function tdbPartOut(t, part) {
  const period = 1 / t.stats.rate, R = tdRegrowTime(t.id); // acaba de créixer just quan ix el tir següent
  t.parts = t.parts || {};
  t.parts[part] = { out: true, growIn: Math.max(0.05, period - R), ready: 0 };
  t.svg?.classList.remove(`regrow-${part}`);
  t.svg?.classList.add(`thrown-${part}`);
}
function tdbPartGrow(t, part) { // comença a créixer: estarà a punt quan acabe l'animació
  const P = t.parts[part];
  P.out = false; P.growIn = 0; P.ready = tdRegrowTime(t.id);
  if (!t.svg) return;
  tdbRestart(t.svg, `regrow-${part}`, `thrown-${part}`);
}
function tdbParts(t, dt) {
  for (const part in t.parts || {}) {
    const P = t.parts[part];
    if (P.out && (P.growIn -= dt) <= 0) tdbPartGrow(t, part);
    else if (P.ready > 0) P.ready -= dt;
  }
}
const tdbPartReady = (t, part) => { const P = t.parts?.[part]; return !P || (!P.out && P.ready <= 0); };


// Escala mecànica: posa un tram d'escala mecànica al camí (el punt del camí més pròxim a ella) que va en contra «dur»
// segons: les distraccions que hi són van cap enrere (×−back); els caps, només alentides (×boss). tdbSpeedMult ho aplica
// on aniria el tram des d'un punt (el del camí més pròxim): també per a la previsualització en triar el buit (tdbPreview)
function tdbEscalaSpot([tx, ty], len) {
  let best = null;
  for (const P of tdb.paths) for (let d = 60; d < P.total - 60; d += 10) { const [x, y] = P.at(d), q = Math.hypot(x - tx, y - ty); if (!best || q < best.q) best = { P, d, q }; }
  if (!best) return null;
  const a = Math.max(0, best.d - len / 2), b = Math.min(best.P.total - 40, best.d + len / 2), pts = [];
  for (let d = a; d < b; d += 10) pts.push(tdbS(...best.P.at(d))); pts.push(tdbS(...best.P.at(b)));
  return { ...best, a, b, pl: pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ") };
}
// (10/12) com el Contrafoc: un tram a cada creuament del camí dins de l'abast, en totes les direccions (tdbFireSpots);
// si no n'hi ha cap, el del punt del camí més pròxim
function tdbEscalaSpots(slot, range, len) {
  const spots = tdbFireSpots(slot, range).map(f => tdbEscalaSpot([f.x, f.y], len)).filter(Boolean);
  return spots.length ? spots : [tdbEscalaSpot(tdb.world.slots[slot], len)].filter(Boolean);
}
function tdbEscala(t, s) {
  (tdb.escales ||= []).filter(E => E.t === t).forEach(tdbEscalaOff);
  for (const best of tdbEscalaSpots(t.slot, t.stats.range, s.len)) tdbEscalaOne(t, s, best);
}
function tdbEscalaOne(t, s, best) {
  const { a, b, pl } = best;
  const g = el("g", { class: "tdb-escala" }, $("tdb-lines"));
  g.innerHTML = `<polyline points="${pl}" fill="none" stroke="#5ad8ff" stroke-width="84" opacity="0.18" stroke-linejoin="round"/><polyline points="${pl}" fill="none" stroke="#0a1a24" stroke-width="66" stroke-linejoin="round"/>
    <polyline class="esc-run" points="${pl}" fill="none" stroke="#2c4a5a" stroke-width="60" stroke-dasharray="6 14" stroke-linejoin="round"/><polyline class="esc-run" points="${pl}" fill="none" stroke="#ffd23f" stroke-width="3" stroke-dasharray="10 20" opacity="0.8"/>
    <polyline points="${pl}" fill="none" stroke="#5ad8ff" stroke-width="2.4" stroke-dasharray="3 6" transform="translate(0 -36)" opacity="0.8"/><polyline points="${pl}" fill="none" stroke="#5ad8ff" stroke-width="2.4" stroke-dasharray="3 6" transform="translate(0 36)" opacity="0.8"/>`;
  tdb.escales.push({ t, P: best.P, a, b, until: tdb.time + s.dur, back: s.back, boss: s.boss, el: g });
  const [mx, my] = tdbS(...best.P.at(best.d)); tdbNumber(mx, my - 50, "⇣ en contra", "#5ad8ff", true);
}
function tdbEscalaOff(E) { E.el?.classList.add("gone"); setTimeout(() => E.el?.remove(), 350); tdb.escales = tdb.escales.filter(o => o !== E); }
function tdbEscalaK(e) {
  for (const E of tdb.escales) if (tdbP(e) === E.P && e.dist >= E.a && e.dist <= E.b) return e.def.boss ? E.boss : -E.back;
  return 1;
}

// Grua torre: el braç gira cap a la distracció més avançada de l'abast i hi deixa caure una biga d'acer al llarg del camí
// (centrada en ella): primer l'ombra que creix, després la biga que cau de dalt; en tocar terra, pega a totes les que hi
// ha davall i les atordix (el mal, en temps de joc, en caure: TDB_BIGA.fall)
const TDB_BIGA = { fall: 0.55 };
function tdbBiga(t, s) {
  const [tx, ty] = tdbTPos(t), e = tdb.enemies.filter(o => o.hp > 0 && tdbVisible(o) && tdbDistTo(o, tx, ty) <= t.stats.range).sort((a, b) => b.dist - a.dist)[0];
  if (!e) return;
  const P = tdbP(e), a = Math.max(0, e.dist - s.len / 2), b = Math.min(P.total - 20, e.dist + s.len / 2);
  const [x0, y0] = tdbS(...P.at(a)), [x1, y1] = tdbS(...P.at(b)), [ex] = tdbS(...tdbPos(e));
  // el braç gira cap allà (de perfil: s'inclina i, si és a l'altre costat, es gira)
  const jib = t.svg?.querySelector(".jib"); if (jib) { jib.style.setProperty("--dir", ex < tdbS(tx, ty)[0] ? -1 : 1); tdbRestart(jib, "swing"); }
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI, L = Math.hypot(x1 - x0, y1 - y0) + 20;
  const g = el("g", { class: "tdb-biga", transform: `translate(${mx.toFixed(1)} ${my.toFixed(1)})` }, $("tdb-fx")), R = `rotate(${ang.toFixed(1)})`; // (cau recta cap avall; el gir, a dins)
  g.innerHTML = `<g transform="${R}"><rect class="bg-shadow" x="${(-L / 2).toFixed(0)}" y="-14" width="${L.toFixed(0)}" height="28" rx="6" fill="#000" opacity="0.45"/></g>
    <g class="bg-fall"><g transform="${R}"><rect x="${(-L / 2).toFixed(0)}" y="-16" width="${L.toFixed(0)}" height="32" rx="3" fill="#1a2a36" stroke="#5ad8ff" stroke-width="4"/>
      <path d="M${(-L / 2 + 6).toFixed(0)} -9 H${(L / 2 - 6).toFixed(0)} M${(-L / 2 + 6).toFixed(0)} 9 H${(L / 2 - 6).toFixed(0)}" stroke="#5ad8ff" stroke-width="2" opacity="0.7"/>
      ${Array.from({ length: Math.floor(L / 34) }, (_, i) => `<path d="M${(-L / 2 + 17 + i * 34).toFixed(0)} -9 l12 18 M${(-L / 2 + 29 + i * 34).toFixed(0)} -9 l-12 18" stroke="#5ad8ff" stroke-width="1.6" opacity="0.6"/>`).join("")}
      ${[-1, 1].map(k => `<circle cx="${(k * (L / 2 - 8)).toFixed(0)}" cy="0" r="3.4" fill="#cfd6e0"/>`).join("")}</g></g>
    <g transform="${R}"><g class="bg-dust">${[-0.4, -0.15, 0.15, 0.4].map((k, i) => `<circle cx="${(k * L).toFixed(0)}" cy="${i % 2 ? 10 : -10}" r="16" fill="#cfd6e0" opacity="0.5"/>`).join("")}</g></g>`;
  setTimeout(() => g.remove(), 1600);
  (tdb.bigues ||= []).push({ t, s, P, a, b, at: tdb.time + TDB_BIGA.fall, mx, my });
}
function tdbBiguesTick() {
  for (const B of [...tdb.bigues]) {
    if (tdb.time < B.at) continue;
    tdb.bigues = tdb.bigues.filter(o => o !== B);
    tdbShakeMap?.(5, 220);
    for (const e of tdb.enemies) if (e.hp > 0 && tdbP(e) === B.P && e.dist >= B.a - 10 && e.dist <= B.b + 10) {
      tdbDamage(e, B.t.stats.dmg * B.s.mult * B.t.stats.ability, B.t, true);
      if (e.hp > 0) e.stunT = Math.max(e.stunT, e.def.boss ? B.s.bossStun : B.s.stun);
    }
    tdbNumber(B.mx, B.my - 40, "CLANC!", "#5ad8ff", true);
  }
}
