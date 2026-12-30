// ===== ESTUDI: COMBAT · criatures (torres) i distraccions (aparéixer, dany, morir) (un tros de js/td/battle/: l'ordre dels <script> importa) =====
// ---------------------------------------------------------------- criatures (torres)
const TDB_TOWER_Y = -77; // el cercle rúnic de la criatura (y 108 del dibuix) cau damunt de l'anell de la plataforma (y 34)
function tdbDrawTower(t) {
  t.el?.remove();
  const [x, y] = tdbS(...tdb.world.slots[t.slot]);
  t.el = el("g", { class: `tdb-tower rar-${TD_DEFENDERS[t.id].rar}`, "data-slot": t.slot, transform: `translate(${x} ${y})` }, $("tdb-towers"));
  t.el.innerHTML = tdCreatureSvg(t.id).replace("<svg ", `<svg x="-62" y="${TDB_TOWER_Y}" width="124" height="124" `) +
    `<text class="tdb-tower-lvl" y="62" text-anchor="middle">${tdbDiamonds(t.up)}</text><text class="tdb-zz" x="30" y="-70" opacity="0">Zz</text>`;
  t.svg = t.el.querySelector(".tdc");
  if (t.faceR) t.svg?.classList.add("faceR"); // (el Narval blanc es queda mirant cap on va disparar l'última vegada)
  if (TD_DEFENDERS[t.id].role === "gear") tdbGearTurn(t, true);
  if (t.realId) t.el.classList.add("besso-holo"); // (16/12) el Bessó digital fet la que imita: en holograma
  else if (TD_DEFENDERS[t.id].role === "besso") setTimeout(() => tdb?.towers[t.slot] === t && !t.realId && tdbBessoPick(t), 0); // (en posar-lo: què imita)
  if (TD_DEFENDERS[t.id].role === "accel") tdbAccelLap(t, ((t.shots || 0) % TD_DEFENDERS[t.id].special.every) / TD_DEFENDERS[t.id].special.every); // (les partícules, a la velocitat que anaven)
  if (TD_DEFENDERS[t.id].role === "torre") { tdbTowerHands(t, true); tdb.rewind = true; } // (el rellotge, amb les agulles on eren) // (l'engranatge, girat com estava)
  if (TD_DEFENDERS[t.id].role === "fog") tdbFogCharge(t); // (i l'ullal, carregat com estava)
  t.phase = tdWoundOf(t.id); // acte 2: la Matrícula de la Terra a l'Abisme (la forma i les dades ja són les de la fase: tdMhApply)
  t.el.classList.toggle("wounded", t.phase != null && t.phase < 4);
  t.svg.style.setProperty("--regrow", `${tdRegrowTime(t.id)}s`);
  if (t.charge) t.svg.style.setProperty("--q", (t.charge / TD_DEFENDERS[t.id].charge.max).toFixed(3));
  for (const part of ["l", "r"]) if (t.parts?.[part]?.out) t.svg.classList.add(`thrown-${part}`);
}
// Punt del mapa d'on ix la peça que llança la criatura (l / r / c), a partir del dibuix (viewBox -6 -10 132 132 en 124 px)
function tdbThrowFrom(t, side, sel = null) { // (sel: una peça concreta, com els nodes de l'Estrella de mar)
  // llegir la posició obliga a recalcular la pàgina (era més de la mitat del temps de JS del combat): es mesura una vegada per
  // criatura i peça, respecte d'on és, i es recorda. Les que volen o caminen es tornen a mirar, però com a molt una per pas
  const mou = t.fx != null || t.w, key = (t.neoK || "") + (t.faceR || t.mira ? "R" : "") + (sel || side), C = (t.throwAt ||= {})[key], [hx, hy] = mou ? tdbTPos(t) : tdb.world.slots[t.slot] || [0, 0];
  if (C && (!mou || tdb.time - C.t < 1.5 || tdb.readAt === tdb.time)) return [hx + C.dx, hy + C.dy];
  const part = sel ? t.svg?.querySelector(sel) : side === "c" ? null : t.svg?.querySelector(side === "r" ? ".ar" : ".al");
  const N = t.throwNo ||= {}; if (C && N[key] === undefined && !part) return [hx + C.dx, hy + C.dy];
  const r = tdbSeen() && !(tdb.time - N[key] < 0.5) ? part?.getBoundingClientRect() : null; // (sense mirar el combat no es llig el DOM: val la posició del dibuix)
  if (r && r.width > 1) {
    const ctm = $("tdb-svg").getScreenCTM();
    if (ctm) {
      const p = new DOMPoint(r.x + r.width / 2, r.y + r.height / 2).matrixTransform(ctm.inverse());
      const q = tdbM(p.x, p.y); tdb.readAt = tdb.time;
      t.throwAt[key] = { t: tdb.time, dx: q[0] - hx, dy: q[1] - hy };
      return q;
    }
  }
  if (r) { N[key] = tdb.time; tdb.readAt = tdb.time; } // (la peça és fora o acaba d'eixir: no es torna a preguntar fins d'ací a mig segon)
  if (C) return [hx + C.dx, hy + C.dy];
  const th = TD_ART[t.id].throw || {};
  const [ax, ay] = th[side] || th.l || th.c || [60, 60];
  const [sx, sy0] = tdbS(...(t.fx != null ? [t.fx, t.fy] : tdb.world.slots[t.slot])), sy = sy0 - (t.alt || 0); // (les que volen: des d'on són)
  const k = 124 / 132;
  return tdbM(sx - 62 + (ax + 6) * k, sy + TDB_TOWER_Y + (ay + 10) * k);
}
// Límit de criatures iguals al mapa (TD_PLACE_LIMIT, el doble si s'ha pagat); la demostració del grimori no en té
const tdbLimit = id => tdb.nolim ? Infinity : (TD_PLACE_LIMIT[TD_DEFENDERS[id].rar] || 1) * (tdb.dbl ? 2 : 1) * (tdForjaDoble(tdRoom) ? 2 : 1);
// (24/12) el Bessó digital que imita compta com a Bessó (realId), no com la que imita: si no, se'n podien posar tants com es volguera
const tdbPlaced = id => Object.values(tdb.towers).filter(t => (t.realId || t.id) === id).length;
const tdbFull = id => !tdb.demo && tdbPlaced(id) >= tdbLimit(id);
const TDB_FORMA = {}; // les que no ixen del llibre de l'estudiant: { id: t => com arriba } (27-uniques-estacio.js)
function tdbPlace(slot, id) {
  const cost = TD_DEFENDERS[id].cost;
  if (tdb.towers[slot] || tdb.mana < cost || tdbFull(id)) return false;
  if (tdbSandShut(slot)) return false; // (món 4: els buits d'arena, només amb la marea baixa)
  tdb.mana -= cost;
  const t = { uid: ++tdb.uid, slot, id, up: 0, cd: 0.3, shots: 0, stacks: 0, sleepT: 0, side: 0, spent: cost, burst: 0 };
  t.stats = tdStats(id, 0, tdbPl());
  tdb.towers[slot] = t;
  tdbDrawTower(t);
  if (TDB_FORMA[id]) TDB_FORMA[id](t); else if (!tdb.demo) tdbSummonFromStudent(t); // a la demostració del grimori ja hi són des del principi
  tdbAuraMarks();
  if (TD_DEFENDERS[id].role === "line") tdbPlaceLine(t);
  if (TD_DEFENDERS[id].role === "bridge") tdbPlaceBridge(t);
  tdbPlaceMarine(t);
  return true;
}
// Les criatures ja posades es posen al dia quan canvia alguna cosa de fora (nivell, estrelles, artefactes): es crida en guardar
function tdbRefreshStats() {
  if (!tdb?.towers || tdb.demo) return;
  for (const t of Object.values(tdb.towers)) tdbApplyBuff(t); // el dibuix no canvia: només dany, ritme, abast… (i la millora del Montecarlo, si en té)
}
const tdbUpMax = () => tdb.nolim ? TD_UP_INF : tdb.up5 ? 4 : 2; // ◆◆◆, ◆◆◆◆◆ amb els 5.000, sense límit amb els 15.000
const tdbUpCost = t => t.up >= tdbUpMax() ? null : Math.round(TD_DEFENDERS[t.realId || t.id].cost * tdUpCost(t.up)); // (el Bessó, quan imita, es puja com a Bessó)
const tdbDiamonds = up => up < 5 ? "◆".repeat(up + 1) : `◆${up + 1}`;
function tdbBuyUp5() {
  if (tdb.up5 || !tdb.idle || tdb.mana < TD_UP5_COST) return;
  tdb.mana -= TD_UP5_COST; tdb.up5 = true;
  toast("◆ Ara les criatures d'aquest món es poden potenciar fins a ◆◆◆◆◆", "good"); tdbHud();
}
function tdbUpgrade(t) {
  if (tdbSandShut(t.slot)) return; // (davall de l'aigua: espera la marea baixa)
  const cost = tdbUpCost(t);
  if (cost == null || tdb.mana < cost) return;
  tdb.mana -= cost;
  t.spent += cost;
  t.up++;
  tdbApplyBuff(t);
  tdbDrawTower(t);
  tdbAuraMarks();
  if (["line", "bridge"].includes(TD_DEFENDERS[t.id].role)) tdbRelines(); // més abast: potser arriba a més trams
  tdbFx("summon", ...tdbS(...tdb.world.slots[t.slot]), "#ffe27a");
}
// Les criatures del camp que ja no són a l'equip (l'has canviat mentre el món anava sol) ixen del camp com si les vengueres
// (el mateix maná que vendre-les: si no, traure-les de l'equip seria una venda al 100 %); t'ho diu
function tdbPruneTeam() {
  if (!tdb) return;
  const deck = tdDeck(tdb.world.mode), out = Object.values(tdb.towers).filter(t => !deck.includes(t.realId || t.id));
  if (!out.length) return;
  let back = 0;
  for (const t of out) { back += Math.round(t.spent * TD_BATTLE.sellBack); tdbSell(t); }
  toast(`${[...new Set(out.map(t => TD_DEFENDERS[t.id].name))].join(", ")} ja no ${out.length > 1 ? "són" : "és"} a l'equip: fora del camp de «${(tdb.world.base || tdb.world).name}» (+${fmtNum(back)} de maná)`, "good");
  if (!$("td-battle").hidden) { tdbRenderDeck(); tdbCloseBottom(); }
  tdbHud();
}
function tdbSell(t) {
  tdb.mana += Math.round(t.spent * TD_BATTLE.sellBack);
  t.el.remove();
  t.aimEl?.remove();
  delete tdb.towers[t.slot];
  if (t.lines) { t.lines.forEach(l => l.el?.remove()); tdb.lines = tdb.lines.filter(l => !t.lines.includes(l)); }
  t.bridge?.el?.remove();
  tdbClearMarine(t); tdRolDe(TD_DEFENDERS[t.id]).treu?.(t);
  tdbAuraMarks();
}

// ---------------------------------------------------------------- distraccions
function tdbSpawn(type, dist = 0, small = false, P = null, kind = "") {
  let def = tdEnemy(type);
  // gegant (cada 10 onades): la mateixa distracció, més gran, amb molta més vida i el seu truc; a la 100, els caps encara més grans
  if (kind === "giant") { const G = TD_IDLE.giant; def = { ...def, size: def.size * G.size, hp: def.hp * G.hp, lives: G.lives, saber: def.saber * G.saber, giant: true, name: `${def.name} gegant` }; }
  if (kind === "big") { const G = TD_IDLE.bigBoss; def = { ...def, size: def.size * G.size, hp: def.hp * G.hp }; }
  if (kind === "copia") { const C = def.copies; def = { ...def, boss: false, copies: null, size: def.size * C.size, hp: C.hp, lives: 1, mana: 2, saber: 1, name: "Còpia" }; } // (el que deixa la Còpia de seguretat)
  if (kind === "mini") { const C = def.cadena; def = { ...def, cadena: null, size: def.size * C.size, hp: def.hp * C.hp, mana: 2, saber: 1 }; } // (el que ix del Correu en cadena)
  if (typeof TDB_MENES !== "undefined" && TDB_MENES[kind]) def = TDB_MENES[kind](def); // (els nivells de l'Estació: 26-nivells.js)
  // camí: el que se li diu (les que naixen d'una altra van pel mateix) o, si n'hi ha diversos, un per torns
  if (!P && def.estacio && def.boss && tdbNiv().secret > 1) P = tdb.paths.reduce((a, b) => b.total > a.total ? b : a); // (els caps de l'Estació, pel camí llarg)
  { const n = tdb.paths.filter(p => !p.llarg).length; P ||= tdb.paths[(tdb.pathTurn = ((tdb.pathTurn ?? -1) + 1) % n)]; } // (les dreceres del llac no són entrades)
  const ramp = (tdb.world.base || tdb.world).hpRamp && tdb.idle ? 1 + ((tdb.world.base || tdb.world).hpRamp - 1) * Math.min(1, (tdb.wave - 1) / TD_ACT2_RAMP) : 1; // (l'acte 2, cada vegada més dur)
  const hp = ramp * def.hp * TD_DIFFICULTY.hp * (tdb.world.hp || 1) * (tdb.idle ? tdIdleHp(tdb.wave, def.boss) : 1 + TD_WAVE_HP * (def.boss ? 0.5 : 1) * (tdb.wave - 1)); // els caps ja són durs: pugen la meitat per onada
  const e = { uid: ++tdb.uid, type, def, P, hp, maxHp: hp, dist, slowT: 0, slowMult: 1, stunT: 0, vuln: 0, vulnT: 0,
    dotT: 0, dot: 0, abilityT: 0, convertT: 0, size: def.size, shield: def.shield ? def.shield.hits : 0, kind };
  e.el = el("g", { class: `tdb-enemy${def.boss || def.giant ? " boss" : ""}${def.giant ? " giant" : ""}` }, $("tdb-enemies"));
  if (def.classe) e.el.classList.add(def.classe);
  const s = def.size;
  e.el.innerHTML = tdEnemySvg(def.art || type).replace("<svg ", `<svg x="${-s / 2}" y="${-s * 0.96}" width="${s}" height="${s}" `) +
    `<g class="tdb-hp" transform="translate(0 ${-s - 10})"><rect x="-26" y="-4" width="52" height="7" rx="3" fill="#000" opacity="0.6"/><rect class="tdb-hp-bar" x="-25" y="-3" width="50" height="5" rx="2.5" fill="#ff5a4a"/></g>`;
  e.hpBar = e.el.querySelector(".tdb-hp-bar");
  if (e.shield) e.el.insertAdjacentHTML("beforeend", def.iceShell ? tdbIceShell(s) : `<g class="tdb-shieldb"><ellipse cy="${(-s * 0.45).toFixed(1)}" rx="${(s * 0.56).toFixed(1)}" ry="${(s * 0.56).toFixed(1)}" fill="#ff5ab0" opacity="0.12" stroke="#ff9ad8" stroke-width="4" stroke-dasharray="10 6"/></g>`);
  tdb.enemies.push(e);
  { const [x, y] = tdbS(...tdbPos(e)); e.el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); } // ja al seu lloc: si mor abans del primer fotograma, no apareix a la cantonada (0, 0)
  if (def.xmas) tdXmasFace(e, 1); // (els joguets de perfil, girats des del principi)
  if (def.rumor) (tdb.rumors ||= []).push(e);
  if (def.trio && !tdb.trioKid) { // el Tribunal (la tempesta): ix en tres, cada un feble a un element (i fort contra el següent)
    tdb.trioKid = true;
    const kids = [e, tdbSpawn(type, Math.max(0, dist - 70), small, P, kind), tdbSpawn(type, Math.max(0, dist - 140), small, P, kind)];
    tdb.trioKid = false;
    kids.forEach((k, i) => { const weak = def.trio[i], strong = def.trio[(i + 1) % 3]; k.def = { ...k.def, weak, strong }; k.livesK = 0.5; k.trioI = i; tdbTrioTag(k); });
  }
  if (!td.seen.includes(type)) td.seen.push(type); // també les menudes (scrolls menuts, pestanyes): van al bestiari
  if ((def.boss || def.giant) && !tdb.bossesSeen.has(`${type}${kind}${tdb.wave}`)) { tdb.bossesSeen.add(`${type}${kind}${tdb.wave}`); if (!$("td-battle").hidden) toast(`⚠️ ${def.giant ? "Gegant" : "Cap"}: ${def.name}`, "bad"); }
  return e;
}
// Camí de cada distracció (tdb.path: el primer, per a les coses que no depenen d'una distracció)
const tdbP = e => e?.P || tdb.paths[0];
// Posició al camí; si està enganxat a l'ham, ix del camí cap a la canya a mesura que es recull el fil
// distància d'una distracció a un punt del mapa (abans, Math.hypot(...tdbPos(e).map(...)) en 63 llocs: 3 llistes per càlcul)
const tdbDistTo = (e, x, y) => { const p = tdbPos(e); return Math.hypot(p[0] - x, p[1] - y); };
const tdbPos = e => {
  if (e.suck) { // xuclada pel Tauró balena: va en corba fins a la boca, cada vegada més de pressa
    const S = e.suck, k = Math.min(1, 1 - S.left / S.total), q = k * k, u = 1 - q;
    return [u * u * S.from[0] + 2 * u * q * S.c[0] + q * q * S.to[0], u * u * S.from[1] + 2 * u * q * S.c[1] + q * q * S.to[1]]; }
  if (!e.hooked) { const P = tdbP(e); if (e._pd !== e.dist || e._pP !== P) { e._pd = e.dist; e._pP = P; e._p = P.at(e.dist); } return e._p; } // (mateixa distància, mateix punt)
  const h = e.hooked, k = 1 - Math.max(0, h.left) / h.total, q = k * k * (3 - 2 * k); // suau al principi i al final
  return [h.from[0] + (h.to[0] - h.from[0]) * q, h.from[1] + (h.to[1] - h.from[1]) * q];
};
const tdbSeeable = e => !(e.def.stealth && e.dist < e.def.stealth * tdbP(e).total && !(e.revealT > 0)) && !e.convertT && !(e.goneT > 0) && e.hp > 0; // l'escaneig del dron les fa visibles
const tdbVisible = e => !e.dark && !e.shadow && tdbSeeable(e); // (shadow: el Lladre de coure, a l'apagada de la Metròpoli) // (a l'Abisme, les que són a fosques tampoc: tdbDarkUpdate)

// src: la criatura que pega (o directament l'element). L'element decidix el multiplicador (feble ×2, forta ×0,3) i
// el color del número; si és feble, el número ix gran, i si és forta, menut i apagat. Sense element (null): dany pur.
const tdbElOf = src => typeof src === "string" ? src : src ? TD_DEFENDERS[src.id]?.el : null;
// Color del número d'un element doble: meitat i meitat en diagonal (un degradat amb el tall al mig)
function tdbDualFill(a, b) {
  const id = `tdb-dual-${a}-${b}`;
  if (!document.getElementById(id)) {
    const defs = $("tdb-svg").querySelector("defs.tdb-duals") || el("defs", { class: "tdb-duals" }, $("tdb-svg"));
    defs.insertAdjacentHTML("beforeend", `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0.5" stop-color="${TD_ELEMENTS[a].color}"/><stop offset="0.5" stop-color="${TD_ELEMENTS[b].color}"/></linearGradient>`);
  }
  return `url(#${id})`;
}
function tdbDamage(e, amount, src = null, big = false, tick = 0) { // tick: segons d'un dany continu
  if (e.hp <= 0) return;
  // (08/12) a fosques no se les pot apuntar (tdbTargets/tdbCanHit), però el mal de zona, el que roda o travessa i el continu
  // sí que els arriba (abans no: tornava ací si l'arma no veia a fosques)
  if (e.goneT > 0) return; // (l'Error 404, mentre no hi és)
  if (src?.cleans) amount *= tdbNetMult(src);
  if (e.def.esquiva && !tick && amount > 0 && Math.random() < e.def.esquiva) { const [hx, hy] = tdbS(...tdbPos(e)); tdbNumber(hx, hy - e.size - 8, "bzz", "#8fe8d8"); tdbRestart(e.el, "esquiva"); return; } // (el Mosquit àrtic)
  if (e.hideT > 0) { if (!tick && Math.random() < 0.3) { const [hx, hy] = tdbS(...tdbPos(e)); tdbNumber(hx, hy - e.size - 10, "🐚", "#cfe4ff"); } return; } // (el Cranc ermità, dins de la closca: no rep mal)
  if (e.def.flicker && !tick) { // la Interferència: després d'un colp, mig segon que no se li pot pegar (parpelleja)
    if (e.flickT > 0) return;
    e.flickT = e.def.flicker.dur; e.el?.classList.add("flick");
  }
  if (e.def.retry && !tick && Math.random() < e.def.retry.chance) { // el Paquet perdut: es retransmet un poc més avant
    const [x0, y0] = tdbS(...tdbPos(e)); tdbFx("ring", x0, y0 - e.size * 0.4, "#7fd1ff", 34);
    e.dist = Math.min(tdbP(e).total - 60, e.dist + e.def.retry.jump); tdbRestart(e.el, "warped");
    tdbNumber(x0, y0 - e.size - 20, "↻", "#7fd1ff"); return;
  }
  if (e.floatT > 0 && !tick && amount > 0) { // surava dins d'una bombolla (món 2): esclata i fa mal al voltant
    e.floatT = 0; e.stunT = 0; e.el?.classList.remove("floating");
    const [x, y] = tdbPos(e), [sx, sy] = tdbS(x, y); tdbBurst("cavit", sx, sy - e.size * 0.6, 70, "#bff4ff");
    for (const o of tdb.enemies) if (o !== e && o.hp > 0 && tdbDistTo(o, x, y) <= 80) tdbDamage(o, amount * 0.4, src, false, 0.0001);
    amount *= 1.3;
  }
  if (e.def.selfie && !e.selfie && !tick && amount > 0 && src && typeof src === "object") return tdbSelfie(e, src);
  if (e.liftT > tdb.time && amount > 0) return; // (l'Ascensor espatllat, mentre puja: no se li pot fer res)
  if (e.guarded) amount *= 1 - e.guarded; // (el Guàrdia de seguretat de la Torre protegix les del voltant)
  if (e.shield > 0 && !tick) { // l'escut dels Reels (la closca del cranc) para el colp; el dany continu el travessa
    const [x, y] = tdbS(...tdbPos(e));
    if (--e.shield <= 0) { e.el?.querySelector(".tdb-shieldb")?.remove(); if (e.def.iceShell) { tdbNumber(x, y - e.size, "crac!", "#dff8ff", true); tdbBurst("gelcrac", x, y - e.size * 0.45, 46, "#a8ecff"); } else { tdbNumber(x, y - e.size, "💔", "#ff9ad8", true); tdbFx("ring", x, y - e.size * 0.45, "#ff9ad8", 50); } }
    else if (e.def.iceShell) { tdbNumber(x, y - e.size, "🧊", "#dff8ff"); e.el?.querySelector(".tdb-shieldb")?.classList.add("crac"); }
    else tdbNumber(x, y - e.size, "🛡", "#ff9ad8");
    return;
  }
  if (src && amount > 0) e.hitAt = tdb.time; // (el Tamagotchi oblidat: no creix mentre li pegues)
  if (e.def.swell && !tick && amount > 0 && !(e.forgetT > 0)) { // la Bateria inflada: cada colp la unfla un poc més
    const k = Math.min(e.def.swell.max, (e.growK || 1) + e.def.swell.step); if (k !== e.growK) { e.growK = k; tdbGrowArt(e, k); } }
  const elem = tdbElOf(src), el2 = src && typeof src === "object" ? TD_DEFENDERS[src.id]?.el2 : null;
  const k = el2 ? (tdElemMult(e.def, elem) + tdElemMult(e.def, el2)) / 2 : tdElemMult(e.def, elem);
  const color = el2 ? tdbDualFill(elem, el2) : TD_ELEMENTS[elem]?.color || "#fff";
  if (e.dark && src && typeof src === "object" && TD_DEFENDERS[src.id]?.darkBonus) amount *= TD_DEFENDERS[src.id].darkBonus; // (el Leviatan, a la foscor)
  if (src && typeof src === "object" && (e.dark || e.shield > 0 || e.def.hermit)) amount *= 1 + tdArtBonus("hidden");
  if (src && typeof src === "object" && e.dark) amount *= 1 + tdArtBonus("darkDmg"); // (la Càmera tèrmica) // (l'Antena de l'ermità: a les de closca, escut o a fosques)
  amount *= (1 + e.vuln) * (1 + (e.mark || 0) + (e.skyT > 0 ? e.sky : 0)) * k * (e.def.boss || e.def.giant ? 1 + tdArtBonus("bossDmg") : 1)
    * (e.def.boss && (tdb.world.base || tdb.world).metro ? 1 + tdArtBonus("bossMetro") : 1); // (15/12) les branquies de cables i la corona de cables // l'orbe abissal: més dany a caps i gegants
  if (tdb.llac && src && typeof src === "object") amount *= tdbLlacDany(e, src); // (el Cor del glaciar)
  if (e.wetT > tdb.time && (elem === "electric" || el2 === "electric")) amount *= 1 + (e.wet || 0); // (15/12) mullada pel Riu renaturalitzat: més mal elèctric
  if (src && typeof src === "object" && !tick && TD_DEFENDERS[src.id]) for (const b of Object.values(tdb.towers)) if (TD_DEFENDERS[b.id].bigdata) tdbData(b);
  if (src && typeof src === "object" && TD_DEFENDERS[src.id]) (tdb.dmg ||= {})[src.realId || src.id] = (tdb.dmg[src.realId || src.id] || 0) + Math.max(0, Math.min(amount, e.hp)); // per a l'estadística (el que de veritat lleva)
  if (src && typeof src === "object" && src.slot != null) src.dealt = (src.dealt || 0) + Math.max(0, Math.min(amount, e.hp)); // (per criatura: el Bessó digital clona la que més en fa)
  if (e.murHp > 0 && amount > 0) { tdbMurHit(e, amount, tick); return; } // (la muralla del Mur de gel)
  if (e.def.stuck && tdbStuck(e, amount)) return; // (la Barra al 99 %)
  if (tdb.testiOn && !tick && src && typeof src === "object") tdbTestiNote(src, Math.min(amount, e.hp)); // (el Testimoni de gel apunta els millors colps)
  if (tdb.aur && src && typeof src === "object") amount *= tdbAurDany(e, src); // (l'Aurora: el Píxel mort i la Contrasenya)
  e.hp -= amount;
  if (e.onIce && !tick && amount > 0) { if (tdb.bergOn && src && typeof src === "object") tdbBergIce(src, amount); if (e.hp > 0) tdbIcePush(e); }
  if (tdb.llac && !tick && amount > 0 && src && typeof src === "object" && TD_DEFENDERS[src.id]) tdbLlacHit(src); // (el Cor del glaciar)
  if (tdb.canals && !tick && amount > 0 && src && typeof src === "object") tdbAllauCarga(e, amount); // (l'Allau)
  if (e.bas && !tick && amount > 0 && src && typeof src === "object") tdbPrimHit(e, src); // (el Gel prim)
  if (!tick && amount > 0) tdbHitFlash(e);
  const [x, y] = tdbS(...tdbPos(e)), cls = k > 1 ? "weak" : k < 1 ? "strong" : "";
  if (tick) { // dany continu (verí, foc): el número es mostra junt cada mig segon, no a cada fotograma
    e.tickAcc = (e.tickAcc || 0) + amount;
    if ((e.tickT = (e.tickT || 0) + tick) >= 0.5 || e.hp <= 0) { tdbNumber(x, y - e.size, Math.round(e.tickAcc), color, false, cls); e.tickAcc = 0; e.tickT = 0; }
  } else tdbNumber(x, y - e.size, Math.round(amount), color, big || k > 1, cls);
  if (e.hp <= 0 && e.def.revifa && !e.revifat && !(e.forgetT > 0) && !(e.arxT > tdb.time)) { tdbRevifa(e); return; } // (el Foc zombi)
  if (e.hp <= 0 && e.def.desfes && !e.refet && !(e.forgetT > 0) && !(e.arxT > tdb.time)) { tdbDesfes(e); return; } // (la Versió sense guardar)
  if (e.hp <= 0) { tdbOnKill(e, src); tdbKill(e); }
  else if (e.def.fork && !(e.forgetT > 0) && !(e.arxT > tdb.time) && (e.gen || 0) < e.def.fork.gens && e.hp <= e.maxHp / 2) tdbFork(e);
}
// Esclats propis de les criatures de l'Abisme (cada un amb el seu dibuix i la seua animació a td.css)
// El col·lapse abissal (Processador abissal): l'esquer s'encén, s'obri un remolí d'aigua fosca amb venes de llum que
// gira cap a dins, i cada distracció de l'abast és arrossegada un tros cap al xip per un llamp-corrent i es queda parada
// lite (la fase 3, Potenciada): el mateix color però només l'abast (sense remolí ni partícules), sense arrossegar, i fa un poc de mal
function tdbAbyssCollapse(t, s, ab, x, y, sx, sy, lite = false) {
  const R = t.stats.range * (s.area || 1), Rs = tdbS(x + R, y)[0] - sx;
  tdbBurst(lite ? "abyssLite" : "abyss", sx, sy - 40, Rs, "#a98bff");
  tdbRestart(t.svg, "collapse");
  for (const e of tdb.enemies) if (tdbSeeable(e) && tdbDistTo(e, x, y) <= R) {
    e.stunT = Math.max(e.stunT, s.stun * ab); e.el?.classList.add("collapsed"); tdbT(() => e.el?.classList.remove("collapsed"), 900);
    if (lite) tdbDamage(e, t.stats.dmg * 0.6, t); // (un poc de mal)
    else e.dist = Math.max(0, e.dist - 40); // (el remolí l'arrossega cap enrere)
    tdbBolt([sx, sy - 74], tdbS(...tdbPos(e)).map((v, i) => v - (i ? e.size * 0.45 : 0)), "#a98bff");
  }
  tdbNumber(...tdbS(x, y - 130), lite ? "⟨ψ| col·lapse" : "⟨ψ| abisme", "#a98bff", true);
}
// La criptobiosi de l'Ós d'aigua: es fa una bola de cutícula (el «tun» dels tardígrads) i rodola pel camí cap a
// l'entrada; la primera vegada que toca cada distracció, l'aparta enrere, la deixa parada i li fa mal
// L'ombra de l'Àguila de mar: una ombra de manta (fosca, amb la vora lila i taques de llum) que passa per tot el camí des
// de la distracció més avançada cap a l'entrada; les que tapa es queden quietes, reben mal i queden marcades
function tdbShade(t, s) {
  const lead = tdb.enemies.filter(tdbVisible).sort((a, b) => b.dist - a.dist)[0], P = lead && tdbP(lead);
  const [x, y] = lead ? P.at(Math.min(P.total, lead.dist + 260)) : tdbTPos(t); // (comença un tros per davant de la més avançada)
  tdbTunRoll(t, { roll: { len: s.shade.len, speed: s.shade.speed, push: 0, stun: s.shade.stun, mult: s.shade.mult, mark: true } }, x, y, true);
}
function tdbTunRoll(t, s, x, y, shade = false, opt = {}) {
  const R = s.roll; let best = null;
  for (const P of tdb.paths) for (const sg of P.segs) {
    const dx = sg.x1 - sg.x0, dy = sg.y1 - sg.y0, u = Math.max(0, Math.min(1, ((x - sg.x0) * dx + (y - sg.y0) * dy) / (sg.len * sg.len)));
    const dd = Math.hypot(sg.x0 + dx * u - x, sg.y0 + dy * u - y);
    if (!best || dd < best.dd) best = { P, d: sg.from + u * sg.len, dd };
  }
  if (!best) return;
  const g = el("g", { class: `tdb-front ${opt.cls || (shade ? "tdb-shade" : "tdb-roll")}` }, $("tdb-lines"));
  g.innerHTML = opt.html ? `<g class="tdb-front-in">${opt.html}</g>` : shade ? `<g class="tdb-front-in"><path d="M-70 0 C-40 -20 -10 -90 30 -96 C10 -50 20 -20 40 0 C20 20 10 50 30 96 C-10 90 -40 20 -70 0 Z" fill="#2a1060" opacity="0.75" stroke="#a98bff" stroke-width="4"/><path d="M-70 0 C-40 -20 -10 -90 30 -96 C10 -50 20 -20 40 0 C20 20 10 50 30 96 C-10 90 -40 20 -70 0 Z" fill="none" stroke="#5ff0ff" stroke-width="12" opacity="0.2"/>
    <path d="M30 0 C60 2 90 4 130 8" stroke="#a98bff" stroke-width="3" fill="none" opacity="0.7"/>${[[-30, -20], [0, -50], [-10, 30], [10, 60], [-40, 4]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="5" fill="${i % 2 ? "#a98bff" : "#5ff0ff"}"/>`).join("")}</g>`
  : `<g class="tdb-front-in"><ellipse rx="40" ry="40" fill="#a98bff" opacity="0.18"/><g class="roll-ball"><circle r="26" fill="#1c0e44" stroke="#b48cff" stroke-width="4"/>
    ${[0, 1, 2, 3].map(i => `<path d="M${-22 + i * 11} -14 Q${-24 + i * 11} 0 ${-22 + i * 11} 14" stroke="#5ff0ff" stroke-width="2" fill="none" opacity="0.8"/>`).join("")}
    <circle cx="-8" cy="-10" r="4" fill="#5ff0ff" opacity="0.7"/><circle cx="10" cy="8" r="3" fill="#a98bff"/></g></g>`;
  (tdb.fronts ||= []).push({ t, P: best.P, d: best.d, end: Math.max(0, best.d - R.len), speed: R.speed, dps: 0, el: g, wind: true, roll: R, hit: new Set() });
  if (opt.label !== null) tdbNumber(...tdbS(x, y - 90), opt.label || (shade ? "🌑 ombra de la manta" : "🫧 criptobiosi"), opt.color || (shade ? "#a98bff" : "#5ff0ff"), true);
}
// L'atrapada de la Mare del kelp: a la fase 3, arrels lila al voltant de la tocada amb un poc de mal; a la 4, bosc de kelp:
// de terra ixen tiges de kelp que onegen per tot el radi, atrapen, el corrent les arrossega enrere i fan mal
function tdbKelpTrap(t, s, ab, x, y, r, lite) {
  const [sx, sy] = tdbS(x, y), rs = tdbS(x + r, y)[0] - sx;
  if (tdbFxOn()) {
    const at = el("g", { transform: `translate(${sx} ${sy})`, class: `tdb-kelptrap${lite ? " lite" : ""}` }, $("tdb-fx"));
    const n = lite ? 7 : 16;
    at.innerHTML = `<ellipse rx="${rs}" ry="${rs * 0.4}" fill="${lite ? "#a98bff" : "#5ff0ff"}" class="bz-lz"/><ellipse rx="${rs}" ry="${rs * 0.4}" fill="none" stroke="${lite ? "#a98bff" : "#5ff0ff"}" stroke-width="3" class="kt-edge"/>`
      + Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2 + (i % 2) * 0.3, k = lite ? 0.9 : 0.35 + (i % 4) * 0.2, ex = Math.cos(a) * rs * k, ey = Math.sin(a) * rs * 0.4 * k, h = lite ? 0 : 50 + (i % 3) * 18;
        return lite ? `<path d="M0 0 Q${(ex * 0.5).toFixed(0)} ${(ey * 0.5 - 26).toFixed(0)} ${ex.toFixed(0)} ${ey.toFixed(0)}" stroke="#a98bff" stroke-width="6" fill="none" stroke-linecap="round" class="kt-root"/>`
          : `<g transform="translate(${ex.toFixed(0)} ${ey.toFixed(0)})"><g class="kt-stalk" style="animation-delay:calc(${(i * 0.03).toFixed(2)}s / var(--tv, 1))"><path d="M0 0 C-8 ${-h * 0.35} 8 ${-h * 0.65} 0 ${-h}" stroke="${i % 2 ? "#8a5cff" : "#a98bff"}" stroke-width="4" fill="none" stroke-linecap="round"/>
            <path d="M0 ${-h * 0.5} c10 -6 16 -2 18 6 c-8 0 -12 -2 -18 -6 Z M0 ${-h * 0.8} c-10 -6 -16 -2 -18 6 c8 0 12 -2 18 -6 Z" fill="#8a5cff" opacity="0.7"/><circle cy="${-h}" r="4" fill="#5ff0ff"/></g></g>`; }).join("");
    tdbT(() => at.remove(), lite ? 900 : 1600);
  }
  for (const e of tdb.enemies) if (e.hp > 0 && tdbDistTo(e, x, y) <= r) {
    e.stunT = Math.max(e.stunT, s.dur * ab); tdbTrap(e, "root");
    if (tdbVisible(e)) tdbDamage(e, t.stats.dmg * (lite ? 1 : 2.4), t);
    if (!lite) e.dist = Math.max(0, e.dist - 60); // (el corrent les arrossega cap enrere)
  }
  tdbNumber(...tdbS(x, y - 90), lite ? "🌿 arrels" : "🌊 bosc de kelp", lite ? "#a98bff" : "#5ff0ff", true);
}
// la tala (Tala selectiva de kelp): tres frondes cauen en fila pel camí, per davant de la més avançada
function tdbTala(t, s) {
  const lead = tdb.enemies.filter(tdbVisible).sort((a, b) => b.dist - a.dist)[0]; if (!lead) return;
  const P = tdbP(lead), K = TD_DEFENDERS[t.id].kelpnet;
  for (let i = 0; i < s.n; i++) { const d = Math.min(P.total, lead.dist + 40 + i * 90), [x, y] = P.at(d);
    tdb.later = [...(tdb.later || []), { at: tdb.time + i * 0.18, fn: () => { tdbZone(t, "kelpnet", [x, y], { ...K, html: TD_ZONE_ART.kelpnet, front: TD_ZONE_ART.kelpnetFront }); const [sx, sy] = tdbS(x, y); tdbBurst("leaves", sx, sy - 30, 60, "#8ad06a"); } }]; }
  tdbRestart(t.svg, "tala");
  tdbNumber(...tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 120 : 0)), "🌿 tala!", "#8ad06a", true);
}
// la fresa (Gran Barrera): tots els coralls deixen anar els ous alhora: esclat al voltant de cada un, i creixen
function tdbFresa(t, s) {
  const C = TD_DEFENDERS[t.id].coral, ab = t.stats.ability;
  for (const z of tdb.zones.filter(z => z.t === t && z.type === "coral")) {
    const R = z.r * s.radius, [sx, sy] = tdbS(z.x, z.y);
    tdbBurst("spawn", sx, sy - 10, tdbS(z.x + R, z.y)[0] - sx, "#ffb0c8");
    for (const e of tdb.enemies) if (tdbSeeable(e) && tdbDistTo(e, z.x, z.y) <= R) tdbDamage(e, t.stats.dmg * s.mult * (z.grow || 1) * Math.min(1.5, ab), t, true);
    z.grow = Math.min(C.growMax, (z.grow || 1) + 1); z.el.style.setProperty("--g", z.grow);
  }
  tdbNumber(...tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 120 : 0)), "🪸 fresa!", "#ffb0c8", true);
}
// L'escàner del Batiscaf: a la fase 3, el con de sempre però lila i amb un poc de mal; a la 4, escàner de fosa: un
// feix de llum que fa una volta sencera (cercle d'abast, feix que gira, anells que s'obrin) i marca i fa mal a totes
function tdbAbyssScan(t, s, ab, x, y, r, lite) {
  const [sx, sy] = tdbS(x, y), rs = tdbS(x + r, y)[0] - sx;
  if (tdbFxOn()) {
    const at = el("g", { transform: `translate(${sx} ${sy})`, class: `tdb-ascan${lite ? " lite" : ""}` }, $("tdb-fx"));
    at.innerHTML = lite ? `<path d="M0 -40 L${-rs * 0.7} ${rs * 0.55} L${rs * 0.7} ${rs * 0.55} Z" fill="#a98bff" opacity="0.2"/><path d="M0 -40 L${-rs * 0.7} ${rs * 0.55} L${rs * 0.7} ${rs * 0.55} Z" fill="none" stroke="#a98bff" stroke-width="3"/>`
      : `<circle r="${rs}" fill="#5ff0ff" class="bz-lz"/><circle r="${rs}" fill="none" stroke="#5ff0ff" stroke-width="4" class="as-edge"/>
        <g class="as-sweep"><path d="M0 0 L${rs} 0 A${rs} ${rs} 0 0 0 ${(rs * Math.cos(-0.6)).toFixed(1)} ${(rs * Math.sin(-0.6)).toFixed(1)} Z" fill="url(#tdb-asg)"/>
        <line x1="0" y1="0" x2="${rs}" y2="0" stroke="#eafdff" stroke-width="3"/></g>
        <defs><radialGradient id="tdb-asg"><stop offset="0" stop-color="#eafdff" stop-opacity="0.7"/><stop offset="1" stop-color="#a98bff" stop-opacity="0.15"/></radialGradient></defs>
        ${[0.35, 0.65, 1].map((k, i) => `<circle r="${(rs * k).toFixed(0)}" fill="none" stroke="#a98bff" stroke-width="2" class="as-ring" style="animation-delay:calc(${i * 0.15}s / var(--tv, 1))"/>`).join("")}`;
    tdbT(() => at.remove(), lite ? 700 : 1300);
  }
  for (const e of tdb.enemies) if (e.hp > 0 && tdbDistTo(e, x, y) <= r) {
    e.vuln = Math.max(e.vuln, s.vuln); e.vulnT = Math.max(e.vulnT, s.dur * ab); e.revealT = s.dur * ab;
    e.el?.classList.add("scanned"); setTimeout(() => e.el?.classList.remove("scanned"), s.dur * ab * 1000 / Math.max(1, tdb.speed));
    if (tdbVisible(e)) tdbDamage(e, t.stats.dmg * (lite ? 1 : 2), t);
    if (!lite) { const [ex, ey] = tdbS(...tdbPos(e)); tdbBurst("lum", ex, ey - e.size * 0.45, 26, "#5ff0ff"); }
  }
  tdbNumber(...tdbS(x, y - 80), lite ? "📡 escaneig" : "📡 escàner de fosa", lite ? "#a98bff" : "#5ff0ff", true);
}
// el HALT de tinta (Nàutil de Turing): un núvol de tinta fosca s'escampa des del nàutil per tot el mapa i se'n va
function tdbInk(x, y) {
  if (!tdbFxOn()) return;
  const [sx, sy] = tdbS(x, y - 50), g = el("g", { class: "tdb-ink", transform: `translate(${sx} ${sy})` }, $("tdb-fx"));
  g.innerHTML = `<circle r="1400" fill="#0a0418" class="ink-veil"/>` + Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2;
    return `<circle class="ink-blob" r="${60 + (i % 3) * 30}" fill="${i % 4 ? "#140830" : "#2a1060"}" style="--dx:${(Math.cos(a) * 620).toFixed(0)}px;--dy:${(Math.sin(a) * 380).toFixed(0)}px;animation-delay:calc(${(i % 3) * 0.05}s / var(--tv, 1))"/>`; }).join("")
    + `<g class="ink-core"><circle r="40" fill="#08040e"/><text y="10" font-size="30" font-weight="900" text-anchor="middle" fill="#5ff0ff" font-family="ui-monospace, monospace">HALT</text></g>`;
  tdbT(() => g.remove(), 1800);
}
// la Bioluminescència (Tapís de les fosses): tot el mapa s'encén un moment, de cian a lila
function tdbLumFlash() {
  if (!tdbFxOn()) return;
  const g = el("rect", { class: "tdb-lumflash", x: -2000, y: -2000, width: 6000, height: 6000 }, $("tdb-fx"));
  tdbT(() => g.remove(), 1000);
}
function tdbBurst(kind, x, y, r, color, rot = 0) { if ($("tdb-fx").childElementCount > tdbFxMax()) return; // rot: graus (els que tenen direcció, com el ping del Catxalot)
  const g = el("g", { class: `tdb-burst ${kind}`, transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})` }, $("tdb-fx"));
  const n = (k, f) => Array.from({ length: k }, (_, i) => f(i, i / k * Math.PI * 2)).join("");
  g.style.setProperty("--r", r);
  g.innerHTML = {
    // la Glacera: el bloc de gel que es trenca (trossos en punxa) i la bola de neu
    gelcrac: () => n(8, (i, a) => `<path d="M0 -7 L5 4 L-5 5 Z" fill="${i % 2 ? "#dff8ff" : color}" class="gz-shard" style="--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r).toFixed(0)}px;--ro:${i * 70}deg"/>`),
    // les llegendàries de la Glacera: l'ona de l'Iceberg, el checkout, l'arrel dels bedolls i el caliu de la cabana
    onagel: () => [0.45, 0.72, 1].map((k, i) => `<ellipse class="gz-ona2" style="animation-delay:calc(${i * 0.09}s / var(--tv, 1))" rx="${(r * k).toFixed(0)}" ry="${(r * k * 0.62).toFixed(0)}" fill="none" stroke="${i === 1 ? "#fff" : color}" stroke-width="${10 - i * 3}"/>`).join("") + n(12, (i, a) => `<path class="gz-shard" style="--dx:${(Math.cos(a) * r * 0.8).toFixed(0)}px;--dy:${(Math.sin(a) * r * 0.5).toFixed(0)}px;--ro:${i * 50}deg" d="M0 -14 L8 8 L-8 9 Z" fill="${i % 2 ? "#dff8ff" : "#7fd0ea"}"/>`),
    revert: () => `<circle r="${r}" fill="none" stroke="${color}" stroke-width="4" stroke-dasharray="${(r * 1.2).toFixed(0)} ${(r * 0.4).toFixed(0)}" class="gz-gira"/><path d="M${r} -9 L${r + 7} 5 L${r - 9} 4 Z" fill="${color}" class="gz-gira"/>`,
    arrels: () => n(9, (i, a) => { const q = (k, b) => `${(Math.cos(a + b) * r * k).toFixed(0)} ${(Math.sin(a + b) * r * k * 0.62).toFixed(0)}`; return `<path class="gz-arrel" pathLength="1" d="M0 0 Q${q(0.35, 0.22)} ${q(0.6, 0)} T${q(1, 0.05)}" fill="none" stroke="${i % 2 ? "#ffd86a" : color}" stroke-width="${6 - i % 3}" stroke-linecap="round"/>`; }),
    caliu: () => `<ellipse class="gz-puff" rx="${r}" ry="${(r * 0.62).toFixed(0)}" fill="${color}" opacity="0.25"/>` + n(14, (i, a) => `<path class="gz-shard" style="--dx:${(Math.cos(a) * r * (0.5 + i % 3 * 0.22)).toFixed(0)}px;--dy:${(Math.sin(a) * r * 0.5 - 30).toFixed(0)}px;--ro:0deg" d="M0 -13 Q9 -2 0 8 Q-9 -2 0 -13 Z" fill="${["#ffe14a", "#ff9a3a", "#ff5a3a"][i % 3]}"/>`),
    // la Forja: el nuvolet de cendra i les brases del Núvol ardent
    cendra: () => n(6, (i, a) => `<circle class="fz-nuv" cx="${(Math.cos(a) * r * 0.45).toFixed(0)}" cy="${(Math.sin(a) * r * 0.28).toFixed(0)}" r="${(r * (0.42 + i % 3 * 0.08)).toFixed(0)}" fill="${i % 2 ? "#cfc6cc" : color}" opacity="0.6"/>`),
    brases: () => `<ellipse class="fz-nuv" rx="${r}" ry="${(r * 0.62).toFixed(0)}" fill="${color}" opacity="0.3"/>${n(14, (i, a) => `<circle r="${4 + i % 3 * 2}" fill="${i % 2 ? "#ffe27a" : color}" class="gz-shard" style="--dx:${(Math.cos(a) * r * (0.5 + i % 3 * 0.22)).toFixed(0)}px;--dy:${(Math.sin(a) * r * 0.62 * (0.5 + i % 3 * 0.22)).toFixed(0)}px;--ro:0deg"/>`)}`,
    neu: () => `<circle r="${(r * 0.7).toFixed(0)}" fill="#dff8ff" class="gz-puff"/>${n(7, (i, a) => `<circle r="${4 + i % 3}" fill="#fff" class="gz-shard" style="--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r * 0.7).toFixed(0)}px;--ro:0deg"/>`)}`,
    // el Processador abissal: remolí d'aigua fosca (espirals que giren cap a dins), venes de llum i un quadrat-qubit que s'enfonsa
    // la bioluminescència: un esclat de llum (estrela de raigs i un nucli blanc) damunt de cada distracció
    // l'Accelerador de partícules: la col·lisió, un flaix blanc, tres ones de xoc i raigs de partícules
    collide: () => `<circle r="${(r * 0.35).toFixed(0)}" fill="#fff" class="bz-flash"/>${[0.5, 0.8, 1].map((k, i) => `<circle r="${(r * k).toFixed(0)}" fill="none" stroke="${i ? color : "#fff"}" stroke-width="${6 - i * 1.5}" class="bz-gring" style="animation-delay:calc(${i * 0.08}s / var(--tv, 1))"/>`).join("")}
      ${n(16, (i, a) => `<path d="M${(Math.cos(a) * r * 0.2).toFixed(0)} ${(Math.sin(a) * r * 0.2).toFixed(0)} L${(Math.cos(a) * r * 0.95).toFixed(0)} ${(Math.sin(a) * r * 0.95).toFixed(0)}" stroke="${i % 2 ? "#ff5ab0" : color}" stroke-width="2.4" stroke-linecap="round" class="bz-mg"/>`)}`,
    // el Radar de velocitat: el flaix de la multa (un rectangle blanc com una foto) i el marc de la càmera
    multa: () => `<rect x="${-r}" y="${-r * 0.7}" width="${2 * r}" height="${1.4 * r}" rx="6" fill="#fff" class="bz-flash"/><path d="M${-r} ${-r * 0.4} V${-r * 0.7} H${-r * 0.6} M${r * 0.6} ${-r * 0.7} H${r} V${-r * 0.4} M${r} ${r * 0.4} V${r * 0.7} H${r * 0.6} M${-r * 0.6} ${r * 0.7} H${-r} V${r * 0.4}" stroke="#ff3b4e" stroke-width="3" fill="none" class="bz-gring"/>`,
    // el Mapa de calor: un tros de camí que esclata de calor (quadrets que pugen)
    heat: () => `${n(6, (i, a) => `<rect x="${(Math.cos(a) * r * 0.5 - 5).toFixed(0)}" y="${(Math.sin(a) * r * 0.5 - 5).toFixed(0)}" width="10" height="10" rx="2" fill="${["#ffe14a", "#ff8a3a", "#ff3b4e"][i % 3]}" class="bz-gt" style="--r:${r}px"/>`)}<circle r="${(r * 0.6).toFixed(0)}" fill="#ff3b4e" opacity="0.35" class="bz-gring"/>`,
    // el Git de la ciutat: el merge, dues branques que s'ajunten en un node amb un esclat roig i groc
    merge: () => `<path d="M${-r} ${-r * 0.6} Q${-r * 0.3} 0 0 0 M${r} ${-r * 0.6} Q${r * 0.3} 0 0 0" stroke="${color}" stroke-width="4" fill="none" class="bz-mg"/><circle r="${(r * 0.35).toFixed(1)}" fill="#ff8a6a" class="bz-gring"/><circle r="${(r * 0.8).toFixed(1)}" fill="none" stroke="#ffd23f" stroke-width="3" class="bz-gring"/>`,
    // el Satèl·lit de ping: la resposta, un raig de dalt del tot que cau damunt de la distracció, amb un anell d'impacte
    pong: () => `<g class="bz-beam"><rect x="-9" y="-1400" width="18" height="1400" fill="${color}" opacity="0.35"/><rect x="-3.5" y="-1400" width="7" height="1400" fill="#fff"/></g>
      <ellipse rx="${r}" ry="${(r * 0.4).toFixed(1)}" fill="none" stroke="${color}" stroke-width="4" class="bz-gring"/><circle r="${(r * 0.5).toFixed(1)}" fill="#fff" opacity="0.8" class="bz-gring"/>`,
    // el Rellotge de la torre: apareix una esfera fantasma gran (creix girant), amb 60 marques, els números romans i un
    // escombrat de llum que gira cap enrere; les agulles fan tres voltes cap enrere a tota velocitat, l'anell de fora gira
    // al revés amb fletxes de rebobinar, sonen tres ones de campana i al final l'esfera es plega cap a dins
    rewind: () => (() => { const R = r * 1.25, f = v => v.toFixed(1), rom = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
      return `<g class="bz-rwall">${[0, 1, 2].map(k => `<circle r="${f(R * 0.9)}" fill="none" stroke="#ffd27a" stroke-width="3" class="bz-chime" style="animation-delay:calc(${0.15 + k * 0.28}s / var(--tv, 1))"/>`).join("")}
      <circle r="${f(R)}" fill="#160f2a" fill-opacity="0.7" stroke="${color}" stroke-width="4"/><circle r="${f(R * 0.93)}" fill="none" stroke="#ffd27a" stroke-width="1.4" opacity="0.7"/>
      ${n(60, (i, a) => `<path d="M${f(Math.cos(a) * R * (i % 5 ? 0.86 : 0.8))} ${f(Math.sin(a) * R * (i % 5 ? 0.86 : 0.8))} L${f(Math.cos(a) * R * 0.91)} ${f(Math.sin(a) * R * 0.91)}" stroke="#fff" stroke-width="${i % 5 ? 1.2 : 2.6}" stroke-linecap="round"/>`)}
      ${rom.map((t, i) => { const a = i * Math.PI / 6 - Math.PI / 2; return `<text x="${f(Math.cos(a) * R * 0.66)}" y="${f(Math.sin(a) * R * 0.66 + 5)}" text-anchor="middle" font-size="${f(R * 0.13)}" font-family="Georgia, serif" font-weight="700" fill="#ffd27a">${t}</text>`; }).join("")}
      <g class="bz-sweep"><path d="M0 0 L0 ${f(-R * 0.86)} A${f(R * 0.86)} ${f(R * 0.86)} 0 0 0 ${f(-Math.sin(1.2) * R * 0.86)} ${f(-Math.cos(1.2) * R * 0.86)} Z" fill="${color}" opacity="0.35"/></g>
      <g class="bz-hh"><path d="M0 6 V${f(-R * 0.45)}" stroke="#ffd27a" stroke-width="6" stroke-linecap="round"/></g>
      <g class="bz-mh"><path d="M0 8 V${f(-R * 0.75)}" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><path d="M-5 ${f(-R * 0.68)} L0 ${f(-R * 0.8)} L5 ${f(-R * 0.68)} Z" fill="#fff"/></g>
      <circle r="6" fill="#ffd27a" stroke="#fff" stroke-width="2"/>
      <g class="bz-ring">${n(8, (i, a) => `<path d="M${f(Math.cos(a) * R * 1.12)} ${f(Math.sin(a) * R * 1.12)} A${f(R * 1.12)} ${f(R * 1.12)} 0 0 0 ${f(Math.cos(a - 0.45) * R * 1.12)} ${f(Math.sin(a - 0.45) * R * 1.12)}" stroke="${color}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${f(Math.cos(a - 0.45) * R * 1.12)} ${f(Math.sin(a - 0.45) * R * 1.12)} l${f(-Math.sin(a - 0.45) * -9 + Math.cos(a - 0.45) * 5)} ${f(Math.cos(a - 0.45) * -9 + Math.sin(a - 0.45) * 5)}" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`)}</g></g>`; })(),
    // el Fractal de neó: el triangle es dividix en tres que s'obrin cap a fora
    frac: () => `${n(3, (i, a) => `<g transform="rotate(${i * 120})"><g class="bz-tri"><path d="M0 ${(-r * 0.9).toFixed(1)} L${(r * 0.45).toFixed(1)} ${(-r * 0.15).toFixed(1)} L${(-r * 0.45).toFixed(1)} ${(-r * 0.15).toFixed(1)} Z" fill="${color}" fill-opacity="0.3" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></g></g>`)}<circle r="${(r * 0.5).toFixed(1)}" fill="${color}" opacity="0.35" class="bz-gring"/>`,
    // l'Engranatge π: les sis dents ixen girant cap a fora fins a la vora de la volta
    gear: () => `<circle r="${r}" fill="${color}" fill-opacity="0.1" stroke="${color}" stroke-width="3" stroke-dasharray="8 10" class="bz-gring"/>${n(6, (i) => `<g transform="rotate(${i * 60})"><g class="bz-gt" style="--r:${r}px"><path d="M-6 6 L-5 -6 H5 L6 6" fill="#160f2a" stroke="${color}" stroke-width="3" stroke-linejoin="round"/></g></g>`)}`,
    cavit: () => `<circle r="${r}" fill="#bff4ff" fill-opacity="0.12" stroke="${color}" stroke-width="3" class="bz-cav"/><circle r="${r * 0.5}" fill="#fff" class="bz-cavflash"/>`,
    spike: () => `<g class="bz-spike">${[-50, -25, 0, 25, 50].map(d => `<path d="M0 0 L${(Math.sin(d * Math.PI / 180) * r).toFixed(1)} ${(-Math.cos(d * Math.PI / 180) * r).toFixed(1)}" stroke="${color}" stroke-width="3" stroke-linecap="round"/>`).join("")}</g>`,
    lumring: () => `<circle r="${r}" fill="${color}" class="bz-lz"/><circle r="${r}" fill="none" stroke="${color}" stroke-width="5" class="bz-edge"/><circle r="${r * 0.7}" fill="none" stroke="#a98bff" stroke-width="3" class="bz-edge"/>`,
    lum: () => `<circle r="${r}" fill="${color}" opacity="0.35" class="bz-flash"/><g class="bz-qsq">${n(8, (i, a) => `<path d="M0 0 L${(Math.cos(a) * r).toFixed(0)} ${(Math.sin(a) * r).toFixed(0)}" stroke="${i % 2 ? "#a98bff" : "#eafdff"}" stroke-width="3" stroke-linecap="round"/>`)}</g><circle r="9" fill="#fff" class="bz-core"/>`,
    // la marea inversa: tres onades que s'obrin (arcs de cresta) i una ona de fons
    tide: () => `<circle r="${r}" fill="${color}" class="bz-lz"/>` + [0, 1, 2].map(i => `<g class="bz-tw" style="animation-delay:calc(${i * 0.18}s / var(--tv, 1))">${n(10, (j, a) => `<path d="M${(Math.cos(a) * r).toFixed(0)} ${(Math.sin(a) * r).toFixed(0)} q${(Math.cos(a + 1.57) * 18).toFixed(0)} ${(Math.sin(a + 1.57) * 18 - 10).toFixed(0)} ${(Math.cos(a + 1.57) * 36).toFixed(0)} ${(Math.sin(a + 1.57) * 36).toFixed(0)}" stroke="${j % 2 ? "#a98bff" : color}" stroke-width="5" fill="none" stroke-linecap="round"/>`)}</g>`).join(""),
    // l'Eriçó Σ: corona de punxes que ixen disparades i una Σ de llum
    urchin: () => `<circle r="${r}" fill="${color}" class="bz-lz"/><circle r="${r}" fill="none" stroke="#a98bff" stroke-width="4" class="bz-edge"/>` + n(24, (i, a) => `<g style="--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r).toFixed(0)}px" class="bz-shard"><path transform="rotate(${(a * 180 / Math.PI).toFixed(0)})" d="M-10 0 L14 0" stroke="${i % 2 ? "#a98bff" : color}" stroke-width="4" stroke-linecap="round"/></g>`)
      + `<text class="bz-sig" font-size="${(r * 0.6).toFixed(0)}" font-weight="900" fill="${color}" text-anchor="middle" dy="0.35em">Σ</text>`,
    // la tala: fulles de kelp que cauen giravoltant
    leaves: () => n(7, (i, a) => `<g style="--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r * 0.6 + 20).toFixed(0)}px" class="bz-shard"><path transform="rotate(${(a * 57).toFixed(0)})" d="M0 0 C6 -10 4 -22 0 -28 C-4 -22 -6 -10 0 0 Z" fill="${i % 2 ? color : "#5aa04a"}"/></g>`),
    // la fresa del corall: ous roses i blancs que pugen i una ona rosa
    spawn: () => `<circle r="${r}" fill="${color}" class="bz-lz"/><circle r="${r}" fill="none" stroke="${color}" stroke-width="4" class="bz-edge"/>` + n(18, (i, a) => `<circle class="bz-egg" r="${(3 + (i % 3)).toFixed(0)}" fill="${i % 2 ? "#fff0f4" : color}" style="--dx:${(Math.cos(a) * r * 0.7).toFixed(0)}px;--dy:${(Math.sin(a) * r * 0.4 - 60 - (i % 4) * 14).toFixed(0)}px;animation-delay:calc(${(i % 5) * 0.05}s / var(--tv, 1))"/>`),
    abyssLite: () => `<circle r="${r}" fill="#0a0620" opacity="0.45" class="bz-zone"/><circle r="${r}" fill="none" stroke="${color}" stroke-width="7" class="bz-edge"/>`,
    abyss: () => `<circle r="${r}" fill="#0a0620" opacity="0.55" class="bz-zone"/><circle r="${r}" fill="none" stroke="${color}" stroke-width="8" class="bz-edge"/>
      <g class="bz-swirl">${n(6, (i, a) => `<path d="M0 0 Q${(Math.cos(a) * r * 0.5).toFixed(0)} ${(Math.sin(a) * r * 0.5).toFixed(0)} ${(Math.cos(a + 1.2) * r).toFixed(0)} ${(Math.sin(a + 1.2) * r).toFixed(0)}" fill="none" stroke="${i % 2 ? "#5ff0ff" : color}" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`)}</g>
      <g class="bz-qsq"><rect x="-34" y="-34" width="68" height="68" rx="8" fill="none" stroke="#5ff0ff" stroke-width="5"/><rect x="-22" y="-22" width="44" height="44" rx="6" fill="none" stroke="${color}" stroke-width="4"/></g>
      <circle r="22" fill="#e8fdff" class="bz-core"/>` + n(10, (i, a) => `<circle class="bz-mote" r="5" fill="#5ff0ff" style="--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r).toFixed(0)}px"/>`),
    // el Leviatan: un ∞ de foscor que s'eixampla i les huit escates que ixen disparades cap a fora
    inf: () => `<circle r="${r}" fill="#1a0e3a" opacity="0.45" class="bz-zone"/><circle r="${r}" fill="none" stroke="#c58cff" stroke-width="10" class="bz-edge"/><circle r="${r}" fill="none" stroke="#fff" stroke-width="3" class="bz-edge"/>
      <circle r="${r}" fill="#2a1a5a" opacity="0.35" class="bz-flash"/><path class="bz-inf" d="M0 0 C-${r * 0.3} -${r * 0.4} -${r * 0.8} -${r * 0.4} -${r * 0.8} 0 C-${r * 0.8} ${r * 0.4} -${r * 0.3} ${r * 0.4} 0 0 C${r * 0.3} -${r * 0.4} ${r * 0.8} -${r * 0.4} ${r * 0.8} 0 C${r * 0.8} ${r * 0.4} ${r * 0.3} ${r * 0.4} 0 0" fill="none" stroke="${color}" stroke-width="8"/>` +
      n(8, (i, a) => `<g style="--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r).toFixed(0)}px" class="bz-shard"><path transform="rotate(${(a * 180 / Math.PI).toFixed(0)}) scale(2)" d="M-7 -9 L9 0 L-7 9 Z" fill="#c58cff" stroke="#fff" stroke-width="1.2"/></g>`),
    // la Balena: un brollador de bits que puja i cau, i una ona de dades
    data: () => `<circle r="${r}" fill="none" stroke="${color}" stroke-width="5" class="bz-wave"/>` + n(14, (i, a) => `<text class="bz-bit" style="--dx:${(Math.cos(a) * r * 0.8).toFixed(0)}px;--dy:${(Math.sin(a) * r * 0.5 - 40).toFixed(0)}px;animation-delay:calc(${(i * 0.03).toFixed(2)}s / var(--tv, 1))" font-size="22" font-weight="800" fill="${color}" text-anchor="middle">${i % 2}</text>`),
    // el Bernat: la brossa ix volant de la paperera (boles de paper) amb el símbol de reciclar que gira
    gc: () => `<circle r="${r}" fill="${color}" opacity="0.18" class="bz-flash"/><g class="bz-rec"><path d="M-22 12 L0 -24 L22 12 Z" fill="none" stroke="${color}" stroke-width="6" stroke-linejoin="round"/><path d="M-8 -6 l8 -8 l4 8" stroke="${color}" stroke-width="4" fill="none"/></g>` +
      n(12, (i, a) => `<g class="bz-shard" style="--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r).toFixed(0)}px">${i % 3 === 0 ? `<rect x="-6" y="-10" width="12" height="20" rx="3" fill="#9aa8b8" stroke="#e8eef6" stroke-width="1.6"/>` : i % 3 === 1 ? `<path d="M-5 -12 H5 V-6 L8 0 V12 H-8 V0 L-5 -6 Z" fill="#3fdc8a" opacity="0.8" stroke="#bff7d8" stroke-width="1.4"/>` : `<circle r="10" fill="#e8eef6" stroke="#9aa8b8" stroke-width="2"/><path d="M-5 -3 l9 4 M-2 6 l6 -8" stroke="#9aa8b8" stroke-width="1.4"/>`}</g>`),
    // l'Anguila de corrent altern: un anell de llamps en zig-zag i espurnes
    zap: () => `<path class="bz-zap" d="${n(16, (i, a) => `${i ? "L" : "M"}${(Math.cos(a) * r * (i % 2 ? 0.75 : 1)).toFixed(1)} ${(Math.sin(a) * r * (i % 2 ? 0.75 : 1)).toFixed(1)} `)}Z" fill="none" stroke="#ffe27a" stroke-width="4" stroke-linejoin="round"/>` + n(8, (i, a) => `<g class="bz-shard" style="--dx:${(Math.cos(a) * r * 1.2).toFixed(0)}px;--dy:${(Math.sin(a) * r * 1.2).toFixed(0)}px"><path d="M-3 -6 L2 -1 L-2 0 L3 6" stroke="#fff" stroke-width="2" fill="none"/></g>`),
    // el Pop de Taylor: l'ona de so, tres arcs de cercle que s'obrin
    sound: () => [0, 1, 2].map(i => `<circle r="${(r * (0.45 + i * 0.28)).toFixed(0)}" fill="none" stroke="${color}" stroke-width="${4 - i}" stroke-dasharray="${(r * 0.5).toFixed(0)} ${(r * 0.25).toFixed(0)}" class="bz-wave bz-spin" style="animation-delay:calc(${i * 0.07}s / var(--tv, 1))"/>`).join(""),
    // la Tortuga: la promesa (un hexàgon) es tanca de colp i el ⟳ gira: await
    await: () => `<path class="bz-hex" d="${n(6, (i, a) => `${i ? "L" : "M"}${(Math.cos(a) * r * 0.5).toFixed(1)} ${(Math.sin(a) * r * 0.5).toFixed(1)} `)}Z" fill="${color}" fill-opacity="0.25" stroke="${color}" stroke-width="4" stroke-linejoin="round"/><text class="bz-rec" font-size="30" font-weight="900" fill="#fff" text-anchor="middle" dy="0.35em">⟳</text>`,
    // el Catxalot: el ping del sonar, arcs cap a on mira, un darrere de l'altre
    sonar: () => [0, 1, 2].map(i => `<path class="bz-ping" style="animation-delay:calc(${i * 0.12}s / var(--tv, 1))" d="M${(-r * 0.2).toFixed(0)} ${(-r * 0.6).toFixed(0)} Q${(-r * 0.75).toFixed(0)} 0 ${(-r * 0.2).toFixed(0)} ${(r * 0.6).toFixed(0)}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`).join(""),
    // el Pop de Taylor (crítica): la Σ gegant que es forma i esclata en anells
    sigma: () => `<text class="bz-sig" font-size="${(r * 0.9).toFixed(0)}" font-weight="900" fill="${color}" text-anchor="middle" dy="0.35em">Σ</text>` + [0.5, 0.8, 1].map((k, i) => `<circle r="${(r * k).toFixed(0)}" fill="none" stroke="${color}" stroke-width="3" class="bz-wave" style="animation-delay:calc(${i * 0.08}s / var(--tv, 1))"/>`).join(""),
  }[kind]?.() || TDB_BURST_EXTRA[kind]?.(r, n, color) || ""; // (els del parc, 10-parc.js)
  tdbT(() => g.remove(), kind === "rewind" ? 1700 : kind === "inf" || kind === "abyss" || kind === "abyssLite" || kind === "tide" ? 1400 : 1000);
}
// Balena big data: amb prou dades, un bolcat que colpeja totes les distraccions del mapa
function tdbData(b) {
  const B = TD_DEFENDERS[b.id].bigdata;
  b.data = (b.data || 0) + 1; tdbDataLevels(b);
  if (b.data < B.need || b.dumping) return;
  b.data = 0; b.dumping = true; tdbDataLevels(b);
  tdbRestart(b.svg, "dump");
  tdbNumber(...tdbS(...tdbTPos(b)).map((v, i) => v - (i ? 70 : 0)), "🐋 bolcat!", TD_GLOW.dad, true);
  tdbBurst("data", ...tdbS(...tdbTPos(b)).map((v, i) => v - (i ? 50 : 0)), 200, TD_GLOW.dad);
  for (const e of [...tdb.enemies]) if (e.hp > 0) tdbDamage(e, b.stats.dmg * B.mult, b, true);
  b.dumping = false;
}
// Acte 2: el que passa quan mor una distracció (el Kraken aprén la seua classe; el Bernat n'arreplega les restes)
function tdbOnKill(e, src) {
  if (e.counted || e.def.fake) return; e.counted = true;
  tdbParcKill(e);
  if (e.def.pile) { const m = Math.round(tdArtBonus("scrapMana")); if (m > 0) { tdb.mana += m; tdbNumber(...tdbS(...tdbPos(e)).map((v, i) => v - (i ? 40 : 0)), `+${m} maná`, "#e8c070"); } } // (15/12) el comandament i el bastó de ferralla
  if ((tdb.world.base || tdb.world).scrap) tdbScrapDrop(e); // (el món 4 de la Metròpoli: la ferralla que es torna a muntar) // (la Compactadora del parc: la ferralla)
  if (src && typeof src === "object" && TD_DEFENDERS[src.id]?.role === "learn") {
    const n = ((src.learn ||= {})[e.type] = (src.learn[e.type] || 0) + 1);
    tdbRestart(src.svg, "learnt");
    if (n <= 20) tdbNumber(...tdbS(...tdbTPos(src)).map((v, i) => v - (i ? 70 : 0)), `🧠 ${tdEnemy(e.type).look || tdEnemy(e.type).name} ×${n}`, TD_GLOW.dad);
  }
  for (const t of Object.values(tdb.towers)) { const G = TD_DEFENDERS[t.id].gc;
    if (G && Math.hypot(...tdbPos(e).map((v, i) => v - tdbTPos(t)[i])) <= t.stats.range) { t.gc = Math.min(G.max, (t.gc || 0) + 1); t.svg?.style.setProperty("--gc", (t.gc / G.max).toFixed(2)); t.svg?.classList.toggle("full", t.gc >= G.max); } }
}
// Turbina mareomotriu: una ona de vent naix al punt del camí més pròxim (dins de l'abast) i hi corre cap a l'entrada
// colpejant el que troba (va com el front de la Brigada, però és vent: tdbFronts)
function tdbWind(t, mult) {
  const T = TD_DEFENDERS[t.id].tidal, best = tdbWindSpot(t);
  if (!best) return;
  const heat = TD_DEFENDERS[t.id].heat, g = el("g", { class: `tdb-front wind${heat ? " heat" : ""}` }, $("tdb-lines"));
  if (heat) g.innerHTML = `<g class="tdb-front-in"><ellipse rx="24" ry="46" fill="#ff7a2a" opacity="0.16"/><ellipse rx="12" ry="36" fill="#ffd27a" opacity="0.12"/>${[-30, -10, 10, 30].map((y, i) => `<path class="tdb-gust" style="animation-delay:calc(${-i * 0.15}s / var(--tv, 1))" d="M10 ${y - 12} C2 ${y - 6} 14 ${y} 6 ${y + 6} C-2 ${y + 12} 10 ${y + 16} 4 ${y + 20}" fill="none" stroke="${i % 2 ? "#ffb347" : "#ff7a2a"}" stroke-width="3.6" stroke-linecap="round"/>`).join("")}</g>`;
  else g.innerHTML = `<g class="tdb-front-in"><ellipse rx="22" ry="44" fill="#bff4ff" opacity="0.14"/>${[-30, -10, 10, 30].map((y, i) => `<path class="tdb-gust" style="animation-delay:calc(${-i * 0.15}s / var(--tv, 1))" d="M14 ${y} C2 ${y - 10} -10 ${y - 4} -12 ${y + 4} C-13 ${y + 10} -4 ${y + 12} 0 ${y + 6}" fill="none" stroke="#dff6ff" stroke-width="4" stroke-linecap="round"/>`).join("")}</g>`;
  (tdb.fronts ||= []).push({ t, P: best.P, d: best.d, end: Math.max(0, best.d - T.len), speed: T.speed, dps: t.stats.dmg * T.dps * mult, el: g, wind: true });
}
// Turbina mareomotriu: hi ha cap tram amb corrent dins de l'abast?
function tdbTideNear(t) {
  const W = tdb.world, CE = (W.base || W).currentsEnd;
  if (CE) { const [tx, ty] = tdbTPos(t); return tdb.paths.some(P => CE.some(([a, b]) => { for (let d = a; d <= b; d += 30) { const [x, y] = P.at(P.total - d); if (Math.hypot(x - tx, y - ty) <= t.stats.range) return true; } return false; })); }
  const C = (W.base || W).currents; if (!C) return false;
  const PP = tdbPath(W.path), off = PP.total - tdbPath((W.base || W).path).total, [tx, ty] = tdbTPos(t);
  for (const [a, b] of C) for (let d = a; d <= b; d += 30) { const [x, y] = PP.at(d + off); if (Math.hypot(x - tx, y - ty) <= t.stats.range) return true; }
  return false;
}
// Fork bomb / la plaga: a la meitat de la vida es dividix en dos, cada un amb la vida que li queda (i un poc més menut);
// les còpies es tornen a dividir fins a def.fork.gens vegades. Cada còpia lleva al cristall la meitat que la de dalt
function tdbFork(e) {
  e.gen = (e.gen || 0) + 1; e.maxHp = e.hp; e.livesK = (e.livesK || 1) / 2;
  const c = tdbSpawn(e.type, Math.max(0, e.dist - 40), false, tdbP(e), e.kind);
  Object.assign(c, { hp: e.hp, maxHp: e.hp, gen: e.gen, livesK: e.livesK, slowMult: e.slowMult, slowT: e.slowT });
  for (const o of [e, c]) {
    o.size = e.def.size * Math.pow(0.82, e.gen);
    const svg = o.el.querySelector("svg"), s2 = o.size;
    svg?.setAttribute("x", (-s2 / 2).toFixed(1)); svg?.setAttribute("y", (-s2 * 0.96).toFixed(1)); svg?.setAttribute("width", s2.toFixed(1)); svg?.setAttribute("height", s2.toFixed(1));
    o.el.querySelector(".tdb-hp")?.setAttribute("transform", `translate(0 ${(-s2 - 10).toFixed(1)})`);
  }
  const [x, y] = tdbS(...tdbPos(e));
  tdbFx("ring", x, y - e.size * 0.45, TD_ENEMY_GLOW[e.def.art || e.type] || "#ff7a2f", 70);
  tdbNumber(x, y - e.size - 14, "×2", "#ffb07a", true);
}
// La criatura ix del llibre de l'estudiant, vola fent un arc i creix fins al buit
const TDB_FLY = 520; // ms
function tdbSummonFromStudent(t) {
  const color = TD_RARITIES[TD_DEFENDERS[t.id].rar].color;
  const [x0, y0] = tdbS(...tdb.world.student), [x1, y1] = tdbS(...tdb.world.slots[t.slot]);
  const bx = x0 + 8, by = y0 + 24; // el llibre obert
  const mx = (bx + x1) / 2, my = Math.min(by, y1) - 160;
  const st = $("tdb-student");
  tdbRestart(st, "cast");
  tdbT(() => st.classList.remove("cast"), 500);
  tdbFx("summon", bx, by - 30, color);
  t.cd += TDB_FLY / 1000;
  t.el.animate([
    { transform: `translate(${bx}px, ${by}px) scale(0.15)`, opacity: 0.4 },
    { transform: `translate(${mx}px, ${my}px) scale(0.55)`, opacity: 1, offset: 0.5 },
    { transform: `translate(${x1}px, ${y1}px) scale(1)`, opacity: 1 },
  ], { duration: TDB_FLY / tdbV(), easing: "ease-in-out" });
  // estela de llum darrere
  const trail = el("path", { d: `M${bx} ${by} Q${2 * mx - (bx + x1) / 2} ${2 * my - (by + y1) / 2} ${x1} ${y1}`, class: "tdb-trail", stroke: color, style: `color:${color}`, pathLength: 1 }, $("tdb-fx"));
  tdbT(() => trail.remove(), TDB_FLY + 300);
  tdbT(() => tdb && tdbFx("summon", x1, y1, color), TDB_FLY);
}
// L'ànima de l'enemic vola fins al cristall, que s'il·lumina en rebre-la
function tdbSoul(e) {
  if (!tdbFxOn()) return;
  const fx = $("tdb-fx");
  if (fx.querySelectorAll(".tdb-soul").length > 24) return;
  const [x0, y0] = tdbS(...tdbPos(e)), [x1, y1] = tdbS(...tdb.world.crystal);
  const c = TD_ENEMY_GLOW[e.def.art || e.type] || "#aab3c0";
  const g = el("g", { class: "tdb-soul" }, fx);
  g.innerHTML = `<circle r="${e.def.boss ? 16 : 9}" fill="${c}" opacity="0.35"/><circle r="${e.def.boss ? 8 : 4.5}" fill="#fff"/>`;
  const sy = y0 - e.size * 0.45, mx = (x0 + x1) / 2 + (Math.random() - 0.5) * 120, my = Math.min(sy, y1) - 120 - Math.random() * 80;
  const dur = 650 + Math.hypot(x1 - x0, y1 - y0) * 0.35;
  const a = g.animate([
    { transform: `translate(${x0}px, ${sy}px) scale(0.3)` },
    { transform: `translate(${x0}px, ${sy - 30}px) scale(1)`, offset: 0.15 },
    { transform: `translate(${mx}px, ${my}px) scale(1)`, offset: 0.55 },
    { transform: `translate(${x1}px, ${y1 - 10}px) scale(0.6)` },
  ], { duration: dur / tdbV(), easing: "ease-in", delay: 250 / tdbV(), fill: "backwards" });
  a.onfinish = () => {
    g.remove();
    const cr = $("tdb-crystal");
    if (!cr) return;
    cr.style.setProperty("--soul", c);
    tdbRestart(cr, "feed");
  };
}
// Distraccions que creixen (la Bateria inflada, el Tamagotchi oblidat): el dibuix s'escala des dels peus
function tdbGrowArt(e, k) {
  if (!e.el) return; let g = e.el.querySelector(".tdb-grow");
  if (!g) { const sv = e.el.querySelector("svg"); if (!sv) return; g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "tdb-grow"); sv.before(g); g.appendChild(sv); }
  g.setAttribute("transform", `scale(${k.toFixed(3)})`);
  e.el.querySelector(".tdb-hp")?.setAttribute("transform", `translate(0 ${(-e.size * k - 10).toFixed(1)})`);
}
function tdbKill(e, byTower) {
  if (e.def.fake) { tdbFakeOff(e); return; } // (els hologrames de la Metròpoli: s'esvaïxen, no donen res)
  e.hp = 0;
  if (e.def.boss) tdbBossImpact(e);
  tdbDissolve(e);
  tdbSoul(e);
  tdb.kills++;
  // als mons de 100 onades les distraccions no donen maná (es guanya en passar l'onada); el de les criatures, sí
  tdb.mana += (tdb.idle ? 0 : e.def.mana) + (byTower ? TD_DEFENDERS[byTower.id].manaOnKill || 0 : 0);
  tdb.saber += e.def.saber * TD_DIFFICULTY.saber * (1 + 0.1 * td.upgrades.saber + tdArtBonus("saber")) * (tdb.idle && tdb.wave > TD_IDLE.extAt ? TD_IDLE.lateSaber : 1);
  if (e.def.splitInto && !(e.forgetT > 0) && !(e.arxT > tdb.time)) for (const off of [-18, 18]) tdbSpawn(e.def.splitInto, Math.max(0, e.dist + off), false, tdbP(e));
  if (e.def.burst && !(e.forgetT > 0)) { const B = e.def.burst, [x, y] = tdbPos(e), [sx, sy] = tdbS(x, y); // la Bateria inflada: rebenta i empeny les del voltant
    tdbBurst("cavit", sx, sy - 40, B.radius * 0.5, "#9fff6a"); tdbNumber(sx, sy - 90, "💥", "#9fff6a");
    for (const o of tdb.enemies) if (o !== e && o.hp > 0 && tdbDistTo(o, x, y) <= B.radius) o.dist = Math.min(tdbP(o).total - 40, o.dist + B.push * (e.growK || 1)); }
  if (e.def.blast && !(e.forgetT > 0)) { const B = e.def.blast, [x, y] = tdbPos(e), [sx, sy] = tdbS(x, y); tdbBurst("cavit", sx, sy - 40, B.radius * 0.6, "#ffe27a"); tdbNumber(sx, sy - 120, "💥", "#ffe27a", true);
    for (const o of tdb.enemies) if (o !== e && o.hp > 0 && tdbDistTo(o, x, y) <= B.radius) o.boostT = B.dur; }
  if (e.mark) tdbMarkJump(e);
  for (const s of TDB_SIS.mort) s.mort(e); // (la bassa de la Gota de desgel, el Toll que creix…)
  { const [kx, ky] = tdbS(...tdbPos(e)); tdb.lastKill = [kx, ky - e.size * 0.4]; } // (d'on ixirà el premi del món, 09-celebra.js)
  if (e.def.boss) tdbBossCelebrate(e, tdbBossDown(e.type)); // càmera lenta i, si és nova, la peça que dona
}
// Un cap derrotat dona el seu artefacte (o el puja de nivell si ja el tens)
function tdbBossDown(type) {
  let id = Object.keys(TD_ARTIFACTS).find(k => TD_ARTIFACTS[k].boss === type && (TD_ARTIFACTS[k].world || 1) === (tdb.world.base || tdb.world).id);
  if (!id) return null; id = tdFusFeta(id, td.artifacts) || id; // (si ja l'has gastat en una fusió, puja la fusionada)
  const had = td.artifacts[id] || 0;
  if (had >= 5) return null;
  td.artifacts[id] = had + 1;
  if (!had && !td.equipped.some(o => tdArtSlot(o) === tdArtSlot(id))) td.equipped.push(id); // si el seu espai està lliure
  tdb.artifactsWon.push(id);
  tdSave();
  $("tdb-student")?.classList.add("cheer");
  setTimeout(() => $("tdb-student")?.classList.remove("cheer"), 1200);
  toast(`${TD_ARTIFACTS[id].icon} ${had ? `${TD_ARTIFACTS[id].name} puja al nivell ${had + 1}` : `Artefacte nou: ${TD_ARTIFACTS[id].name}`}`, "good");
  return had ? null : id; // (la peça nova: la celebració la fa eixir del cap)
}

