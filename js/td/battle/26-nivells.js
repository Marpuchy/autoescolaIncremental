// ===== ESTUDI: COMBAT · les mecàniques dels nivells 2 a 7 de l'Estació (26/12) =====
// Cada una és un tdbSistema (07b-sistemes.js) i s'encén amb una propietat del món (data-estacio-2.js). Res demana tocar res durant l'onada.
//   eco       amb cada onada torna l'anterior en fantasma, amb la meitat de vida i sense saber
//   fondos    [buits]: allí es pega més i s'arriba menys lluny
//   cable     les veïnes s'unixen per parelles i cada una suma part del mal de l'altra
//   arcs      [fraccions del camí]: qui els creua viu guanya una peça
//   vidres    [[x, y]]: si l'objectiu passa prop d'un, el tir rebota a una altra
//   orbita    segons que tarda el sol a fer la volta: al sol es pega més de pressa, però es calfen; a l'ombra, es refreden
// Els números, junts, ací dalt. Les distraccions i els caps tenen les seues habilitats a la fitxa (camp del mateix nom que ací).
const TD_NIV = {
  eco: { vida: 0.5, corc: 0.8 },
  fondo: { mal: 1.4, abast: 0.75 },
  cable: { part: 0.25, max: 460, talla: 6, prop: 150, rosega: 1.8 },
  arc: { escut: 2, roda: 1.35, motor: 1.15, cura: 0.02 },
  vidre: { prop: 190, lluny: 420, mal: 0.5, cada: 0.3 },
  sol: { ritme: 1.4, max: 14, refreda: 2, para: 3.5, cura: 0.012 },
};
const tdbNiv = () => tdb.world.base || tdb.world;
const tdbTorres = () => Object.values(tdb.towers);
const tdbXY = t => tdb.world.slots[t.slot];
// un compte enrere per distracció: torna cert cada «cada» segons
function tdbCada(e, k, cada, dt, primer = cada) { e[k] = (e[k] ?? primer) - dt; if (e[k] > 0) return false; e[k] = cada; return true; }
// l'abast d'una criatura, multiplicat (els stats es tornen a fer en potenciar-la: per això es guarda l'original de cada un)
function tdbAbast(t, k) { if (t._ast !== t.stats) { t._ast = t.stats; t._ar = t.stats.range; } const r = t._ar * k; if (t.stats.range !== r) t.stats.range = r; }
const tdbAbastBuit = slot => tdb.world && tdbNiv().fondos?.includes(slot) ? TD_NIV.fondo.abast : 1; // (per a ensenyar l'abast abans de posar-la)
function tdbCapa(id, dalt = false) { let g = $(id); if (!g) g = el("g", { id }, $(dalt ? "tdb-over" : "tdb-lines")); return g; }
// una criatura es queda parada, amb el seu motiu
function tdbParaT(t, s, txt, c) { if (!tdbFree(t)) return; t.sleepT = Math.max(t.sleepT || 0, s); const [x, y] = tdbS(...tdbTPos(t)); if (txt) tdbNumber(x, y - 74, txt, c); }

// ---- les formes que pren una distracció en eixir (el «kind» de tdbSpawn): tornen la fitxa canviada
const TDB_MENES = {
  eco: d => ({ ...d, hp: d.hp * (tdb.enemies.some(e => e.def.corca && e.hp > 0) ? TD_NIV.eco.corc : TD_NIV.eco.vida), mana: 0, saber: 0, eco: true, splitInto: null, classe: "eco", name: `Eco de ${d.name}` }),
  torna: d => ({ ...d, hp: d.hp * d.dejavu.vida, saber: 1, tornat: true, classe: "eco" }),
  // la Tasca ajornada: tres vegades ix gegant i, a l'última, és el cap de veres
  p1: d => ({ ...d, hp: d.hp * 0.45, size: d.size * 0.72, boss: false, giant: true, lives: 6, saber: 20, queda: "p2" }),
  p2: d => ({ ...d, hp: d.hp * 0.62, size: d.size * 0.84, boss: false, giant: true, lives: 8, saber: 30, queda: "p3" }),
  p3: d => ({ ...d, hp: d.hp * 0.8, size: d.size * 0.92, boss: false, giant: true, lives: 10, saber: 40, queda: "fi" }),
  reflex: d => ({ ...d, hp: d.hp * 0.22, boss: false, lives: 4, saber: 5, perfil: null, reflexDe: true }),
};

// ---------------------------------------------------------------- 2 · l'eco
tdbSistema({
  nom: "eco", quan: W => W.eco, abans: true,
  tick() { // en començar l'onada, les de l'anterior es barregen amb les d'ara
    if (!tdb.waveRunning || tdb.ecoW === tdb.wave) return; tdb.ecoW = tdb.wave; if (tdb.wave < 2) return;
    const E = []; for (const [k, n, , kind] of tdWaveSpec(tdb.world, tdb.wave - 1)) if (!kind && !TD_ENEMIES[k].boss) for (let i = 0; i < n; i++) E.push([k, 0.12, "eco"]);
    const Q = tdb.spawnQueue, pas = Math.max(1, Q.length / Math.max(1, E.length)), out = []; let j = 0;
    Q.forEach((q, i) => { out.push(q); while (j < E.length && (j + 1) * pas <= i + 1) out.push(E[j++]); }); tdb.spawnQueue = out.concat(E.slice(j).map(e => [e[0], 0.35, e[2]]));
  },
}, {
  nom: "eco-bitxos",
  mort(e) {
    const d = e.def, [x, y] = tdbS(...tdbPos(e)), d0 = e.dist, P = tdbP(e);
    if (d.dejavu && !d.eco && !d.tornat) { tdbNumber(x, y - e.size - 10, "altra vegada?", "#bfe8ff"); tdbLater(d.dejavu.espera, () => tdbLive() && tdbSpawn(e.type, Math.max(0, d0 - d.dejavu.arrere), false, P, "torna")); tdbEspera(d.dejavu.espera); }
    if (d.queda) { tdbNumber(x, y - e.size - 20, "Demà!", "#ffe27a", true); tdbLater(1.6, () => tdbLive() && tdbSpawn(e.type, Math.max(0, d0 - 420), false, P, d.queda === "fi" ? "" : d.queda)); tdbEspera(1.6); }
  },
  enemic(e, d, dt) {
    if (d.flames && tdbCada(e, "flaT", d.flames.cada, dt, 4)) { // el Foc de fa cent anys: deixa una flama i totes les d'abans es tornen a encendre
      const F = tdb.flames ||= []; F.push(tdbPos(e).slice()); if (F.length > d.flames.max) F.shift(); tdbFlamesDraw();
      for (const [x, y] of F) { const [sx, sy] = tdbS(x, y); tdbFx("blast", sx, sy - 10, "#ff7a3a", d.flames.radius); for (const t of tdbTorres()) if (Math.hypot(tdbXY(t)[0] - x, tdbXY(t)[1] - y) < d.flames.radius) tdbParaT(t, d.flames.para, "uf!", "#ff9a5a"); }
    }
  },
  onada() { if (tdb.flames) { tdb.flames = null; $("tdb-flames")?.remove(); } },
});
// (mentre una està a punt de tornar, l'onada no s'acaba: una entrada buida a la cua)
function tdbEspera(s) { tdb.esperaT = Math.max(tdb.esperaT || 0, tdb.time + s + 0.1); }
function tdbFlamesDraw() { if (!tdbSeen()) return; tdbCapa("tdb-flames").innerHTML = (tdb.flames || []).map(([x, y]) => { const [a, b] = tdbS(x, y); return `<g transform="translate(${a.toFixed(0)} ${b.toFixed(0)})"><ellipse rx="46" ry="16" fill="#2a0c04" opacity=".6"/><path class="nv-flama" d="M0 -58Q10 -36 24 -30Q30 -8 16 8H-16Q-30 -6 -22 -26Q-8 -30 0 -58Z" fill="#ff7a3a"/><path class="nv-flama" d="M0 -26Q12 -10 8 6H-8Q-12 -8 0 -26Z" fill="#ffd27a"/></g>`; }).join(""); }

// ---------------------------------------------------------------- 3 · la pressió
tdbSistema({
  nom: "pressio", quan: W => W.fondos,
  tick() { const F = tdbNiv().fondos; for (const t of tdbTorres()) { const f = F.includes(t.slot); t.nivK = f ? TD_NIV.fondo.mal : 1; tdbAbast(t, (f ? TD_NIV.fondo.abast : 1) * (t.tapT > tdb.time ? t.tapK : 1)); if (t.el) tdbFlag(t, t.el, "tapada", t.tapT > tdb.time); }
    if (tdbSeen() && !$("tdb-fondos")) tdbCapa("tdb-fondos").innerHTML = F.map(i => { const [x, y] = tdbS(...tdb.world.slots[i]); return `<g transform="translate(${x} ${y + 34})"><ellipse rx="88" ry="38" fill="#020a14" opacity=".75"/><ellipse rx="66" ry="26" fill="#000" opacity=".6"/><ellipse rx="88" ry="38" fill="none" stroke="#5ab8ff" stroke-width="5" stroke-dasharray="4 12" stroke-linecap="round" opacity=".9"/><path d="M-14 48l14 12l14 -12M-14 60l14 12l14 -12" fill="none" stroke="#5ab8ff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`; }).join(""); },
}, {
  nom: "pressio-bitxos",
  velocitat: e => e.fonsT > 0 ? e.def.enfonsa.pressa : 1,
  enemic(e, d, dt) {
    if (d.encongix) { const k = Math.max(d.encongix, 0.35 + 0.65 * Math.ceil(5 * e.hp / e.maxHp) / 5); if (k !== e.encK) { e.encK = k; tdbGrowArt(e, k); } } // la Implosió: més menuda com menys vida (i més ràpida: deadline)
    if (d.creix && tdbCada(e, "creT", d.creix.cada, dt) && (e.creN = (e.creN || 0) + 1) <= d.creix.max) { const m = e.maxHp * d.creix.vida; e.maxHp += m; e.hp += m; tdbGrowArt(e, 1 + 0.09 * e.creN); }
    if (d.enfonsa) { // el Batiscaf: davall de l'aigua no se li pot fer res, i avança
      if (e.fonsT > 0) { if ((e.fonsT -= dt) <= 0) { e.goneT = 0; e.el?.classList.remove("enfonsat"); const [x, y] = tdbS(...tdbPos(e)); tdbFx("ring", x, y - 20, "#9fe8ff", 90); } }
      else if (tdbCada(e, "enfT", d.enfonsa.cada, dt)) { e.fonsT = d.enfonsa.dur; e.goneT = d.enfonsa.dur + 1; e.el?.classList.add("enfonsat"); const [x, y] = tdbS(...tdbPos(e)); tdbNumber(x, y - e.size - 14, "glup", "#9fe8ff", true); tdbFx("ring", x, y - 20, "#9fe8ff", 90); }
    }
    if (d.tapa && tdbCada(e, "tapT", d.tapa.cada, dt, 4)) for (const t of tdbNearT(e, d.tapa.radius).slice(0, d.tapa.quantes)) { t.tapT = tdb.time + d.tapa.dur; t.tapK = d.tapa.abast; const [x, y] = tdbS(...tdbTPos(t)); tdbNumber(x, y - 74, "no hi veig", "#c8ff7a"); }
  },
});

// ---------------------------------------------------------------- 4 · el cable
// Parelles: primer les dues que estan més prop. El que suma cada una depén del que pega l'altra per segon: a una de fluixa li convé una de forta
function tdbCables() {
  const T = tdbTorres(), clau = T.map(t => `${t.slot}${t.id}${t.up}`).join(); if (tdb.cabK === clau && tdb.cables) return tdb.cables; tdb.cabK = clau;
  const vell = tdb.cables || [], D = []; for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const d = Math.hypot(tdbXY(T[i])[0] - tdbXY(T[j])[0], tdbXY(T[i])[1] - tdbXY(T[j])[1]); if (d <= TD_NIV.cable.max) D.push([d, T[i], T[j]]); }
  const ja = new Set(), out = []; for (const [, a, b] of D.sort((x, y) => x[0] - y[0])) if (!ja.has(a) && !ja.has(b)) { ja.add(a); ja.add(b); out.push({ a, b, talla: vell.find(c => c.a === a && c.b === b)?.talla || 0 }); }
  for (const t of T) t.nivK = 1; tdb.cabE = null; return tdb.cables = out;
}
const tdbDps = t => Math.max(1, t.stats.dmg * t.stats.rate);
const tdbCableViu = c => !(c.talla > tdb.time) && !(tdb.sonaT > tdb.time);
function tdbCableTalla(c, s) { c.talla = tdb.time + s; const [x, y] = tdbS((tdbXY(c.a)[0] + tdbXY(c.b)[0]) / 2, (tdbXY(c.a)[1] + tdbXY(c.b)[1]) / 2); tdbNumber(x, y - 10, "crec!", "#ff9a5a", true); tdbFx("pop", x, y, "#ffe27a"); }
function tdbCableProp(x, y, c) { const [ax, ay] = tdbXY(c.a), [bx, by] = tdbXY(c.b), L = (bx - ax) ** 2 + (by - ay) ** 2 || 1, t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / L)); return Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)); }
tdbSistema({
  nom: "cable", quan: W => W.cable,
  tick() {
    const C = tdbCables(), est = C.map(c => +tdbCableViu(c)).join("");
    for (const c of C) { const v = tdbCableViu(c), a = tdbDps(c.a), b = tdbDps(c.b), k = r => 1 + TD_NIV.cable.part * Math.max(0.4, Math.min(3, r)); c.a.nivK = v ? k(b / a) : 1; c.b.nivK = v ? k(a / b) : 1; }
    if (!tdbSeen() || (est === tdb.cabE && $("tdb-cables"))) return; tdb.cabE = est;
    tdbCapa("tdb-cables").innerHTML = C.map(c => { const v = tdbCableViu(c), [x0, y0] = tdbS(...tdbXY(c.a)), [x1, y1] = tdbS(...tdbXY(c.b)), mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + 46, y = 34;
      return v ? `<path class="nv-cab" d="M${x0} ${y0 + y}Q${mx} ${my + y} ${x1} ${y1 + y}"/><path class="nv-cab llum" d="M${x0} ${y0 + y}Q${mx} ${my + y} ${x1} ${y1 + y}"/>` : `<path class="nv-cab tall" d="M${x0} ${y0 + y}Q${(x0 + mx) / 2} ${my + y - 10} ${x0 + (x1 - x0) * 0.42} ${y0 + (y1 - y0) * 0.42 + y + 40}M${x1} ${y1 + y}Q${(x1 + mx) / 2} ${my + y - 10} ${x0 + (x1 - x0) * 0.58} ${y0 + (y1 - y0) * 0.58 + y + 40}"/>`; }).join("");
  },
}, {
  nom: "cable-bitxos",
  velocitat: e => e.rosT > 0 ? 0 : 1,
  enemic(e, d, dt) {
    if (d.rosega && tdb.cables) { // el Rosegacables: es para a rosegar el que té prop; quan el talla, seguix
      if (e.rosT > 0) { if ((e.rosT -= dt) <= 0 && e.rosC && tdbCableViu(e.rosC)) tdbCableTalla(e.rosC, TD_NIV.cable.talla); }
      else if ((e.rosE = (e.rosE || 0) - dt) <= 0) { const [x, y] = tdbPos(e), c = tdb.cables.find(c => tdbCableViu(c) && tdbCableProp(x, y, c) < TD_NIV.cable.prop && !tdb.enemies.some(o => o !== e && o.rosT > 0 && o.rosC === c)); if (c) { e.rosC = c; e.rosT = TD_NIV.cable.rosega; e.rosE = d.rosega; tdbRestart(e.el, "vibrant"); } } }
    if (d.sona && tdbCada(e, "sonT", d.sona.cada, dt, 3)) { tdb.sonaT = tdb.time + d.sona.dur; const [x, y] = tdbS(...tdbPos(e)); tdbNumber(x, y - e.size - 14, "RIIING", "#ff9a9a", true); tdbFx("blast", x, y - e.size * 0.4, "#ff6a6a", 260); tdbRestart(e.el, "vibrant"); }
    if (d.engolix && tdbCada(e, "engT", d.engolix.cada, dt, 3)) { // l'Embós: es menja la que té més prop i en guanya la vida
      const [x, y] = tdbPos(e), o = tdb.enemies.filter(o => o !== e && o.hp > 0 && !o.def.boss && !o.def.giant && !o.def.fake && tdbDistTo(o, x, y) < d.engolix.radius).sort((a, b) => tdbDistTo(a, x, y) - tdbDistTo(b, x, y))[0];
      if (o) { e.hp = Math.min(e.maxHp, e.hp + Math.max(o.hp * d.engolix.k, e.maxHp * 0.015)); o.hp = 0; o.el?.remove(); e.engN = Math.min(8, (e.engN || 0) + 1); tdbGrowArt(e, 1 + 0.05 * e.engN); tdbTellE(e, "nyam", "#e8e0b8"); } }
  },
  mort(e) { if (e.def.sona) tdb.sonaT = 0; },
});

// ---------------------------------------------------------------- 5 · el muntatge
const TDB_ARC_ICO = ['<path d="M0 -13L12 -8V2Q11 12 0 16Q-11 12 -12 2V-8Z" fill="#7fd8ff"/>', '<circle r="12" fill="none" stroke="#ffd27a" stroke-width="7"/><circle r="3.4" fill="#ffd27a"/>', '<path d="M4 -16L-10 3H-1L-5 16L11 -4H1Z" fill="#ff8a5a"/>'];
tdbSistema({
  nom: "muntatge", quan: W => W.arcs,
  tick(dt) {
    const A = tdbNiv().arcs; for (const e of tdb.enemies) { if (e.hp <= 0 || e.def.fake) continue; const n = e.arcN || 0; if (n < A.length && e.dist >= A[n] * tdbP(e).total) { e.arcN = n + 1; tdbArcDona(e, n); } if (e.motor && e.hp < e.maxHp) e.hp = Math.min(e.maxHp, e.hp + e.maxHp * TD_NIV.arc.cura * dt); }
    if (tdbSeen() && !$("tdb-arcs")) { // un pòrtic de cada banda a banda del camí
      tdbCapa("tdb-arcs", true).innerHTML = tdb.paths.flatMap(P => A.map((k, i) => { const p = P.at(k * P.total), q = P.at(k * P.total + 4), [x, y] = tdbS(...p), [x2, y2] = tdbS(...q), a = Math.atan2(y2 - y, x2 - x) + Math.PI / 2, dy = Math.sin(a) * 66, dx0 = Math.cos(a) * 66, dx = Math.abs(dx0) < 34 ? 34 * (dy < 0 ? 1 : -1) : dx0, h = 104, /* (vist de costat, un poc obert: si no, pareix un pal) */ pal = (sx, sy) => `<path d="M${sx} ${sy}V${sy - h}" stroke="#1a2030" stroke-width="20" stroke-linecap="round"/><path d="M${sx} ${sy}V${sy - h}" stroke="#ffb03a" stroke-width="12" stroke-linecap="round"/>`;
        return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${pal(-dx, -dy)}${pal(dx, dy)}<path d="M${-dx} ${-dy - h}L${dx} ${dy - h}" stroke="#1a2030" stroke-width="26" stroke-linecap="round"/><path d="M${-dx} ${-dy - h}L${dx} ${dy - h}" stroke="#ffb03a" stroke-width="17" stroke-linecap="round"/><g transform="translate(0 ${-h})"><circle r="27" fill="#1a2030" stroke="#ffb03a" stroke-width="5"/>${TDB_ARC_ICO[i]}</g></g>`; })).join(""); }
  },
}, {
  nom: "muntatge-bitxos",
  velocitat: e => (e.roda || 1) * (e.motor ? TD_NIV.arc.motor : 1) * (e.aturT > 0 ? 0 : 1) * (e.fulles ? 1 + 0.14 * e.fulles : 1),
  enemic(e, d, dt) {
    if (e.aturT > 0) { e.aturT -= dt; e.hp = Math.min(e.maxHp, e.hp + e.maxHp * d.reinicia.cura / d.reinicia.dur * dt); }
    if (d.fumiga && tdbCada(e, "fumT", d.fumiga.cada, dt, 2)) { const t = tdbNearT(e, d.fumiga.radius).find(t => tdbHasEl(t.id, "natura") && !(t.sleepT > 0)); if (t) { tdbParaT(t, d.fumiga.dur, "atxim", "#c8ff5a"); const [x, y] = tdbS(...tdbPos(e)); tdbFx("blast", x, y - 20, "#b8ff4a", 90); } }
    if (d.fulla && e.fulles && tdbCada(e, "fulT", d.fulla.cada, dt, 2)) for (const t of tdbNearT(e, d.fulla.radius).slice(0, e.fulles)) tdbParaT(t, d.fulla.dur, "zzzum", "#ffb07a");
  },
});
function tdbArcDona(e, n) {
  const d = e.def, s = e.size, [x, y] = tdbS(...tdbPos(e));
  if (d.reinicia) { e.aturT = d.reinicia.dur; tdbNumber(x, y - s - 14, "Reiniciant…", "#9ff0ff", true); return; }
  if (d.fulla) { e.fulles = (e.fulles || 0) + 1; tdbNumber(x, y - s - 14, "+1 fulla", "#ffd0a0", true); tdbGrowArt(e, 1 + 0.08 * e.fulles); return; }
  const m = d.meitat || 1, no = (d.boss || d.giant) ? 2 : 1; // (el Mig robot en trau més profit)
  if (n === 0) { e.shield = Math.round((e.shield || 0) + TD_NIV.arc.escut * m * no); if (!e.el?.querySelector(".tdb-shieldb")) e.el?.insertAdjacentHTML("beforeend", `<g class="tdb-shieldb"><ellipse cy="${(-s * 0.45).toFixed(1)}" rx="${(s * 0.56).toFixed(1)}" ry="${(s * 0.56).toFixed(1)}" fill="#5ab8ff" opacity="0.18" stroke="#9fe0ff" stroke-width="4"/></g>`); }
  else if (n === 1) { e.roda = 1 + (TD_NIV.arc.roda - 1) * m; e.el?.insertAdjacentHTML("beforeend", `<g class="nv-roda">${[-1, 1].map(k => `<g transform="translate(${(k * s * 0.26).toFixed(1)} -3)"><circle r="9" fill="#1a2030" stroke="#ffd27a" stroke-width="5"/></g>`).join("")}</g>`); }
  else { e.motor = true; e.el?.insertAdjacentHTML("afterbegin", `<g transform="translate(0 ${(-s * 0.92).toFixed(1)})"><path class="nv-flama" d="M0 -30Q8 -14 13 -6Q12 8 0 8T-13 -6Q-6 -12 0 -30Z" fill="#ff8a3a"/><path d="M0 -10Q6 0 0 5Q-6 0 0 -10Z" fill="#ffe27a"/></g>`); }
}

// ---------------------------------------------------------------- 6 · els reflexos
const tdbVidres = () => tdb.vidres ||= tdbNiv().vidres.map(([x, y]) => ({ x, y, at: 0, brut: 0 }));
tdbSistema({
  nom: "reflexos", quan: W => W.vidres,
  tir(t) {
    const e = tdbTargets(t)[0]; if (!e) return; const V = TD_NIV.vidre, [x, y] = tdbPos(e), v = tdbVidres().find(v => v.at <= tdb.time && v.brut <= tdb.time && Math.hypot(v.x - x, v.y - y) <= V.prop); if (!v) return;
    v.at = tdb.time + V.cada; const p0 = tdbS(v.x, v.y - 40);
    if (tdb.enemies.some(o => o.def.enlluerna && o.hp > 0) && Math.random() < 0.4) { const q = tdbTorres().filter(tdbFree).sort((a, b) => Math.hypot(tdbXY(a)[0] - v.x, tdbXY(a)[1] - v.y) - Math.hypot(tdbXY(b)[0] - v.x, tdbXY(b)[1] - v.y))[0]; if (q) { tdbRaig(p0, tdbS(...tdbXY(q)), "#e8d8b8"); tdbParaT(q, 1.4, "els ulls!", "#e8d8b8"); } return; } // (la Calitja)
    const o = tdb.enemies.filter(o => o !== e && tdbVisible(o) && !o.def.fake && !o.def.pile && tdbDistTo(o, v.x, v.y) <= V.lluny).sort((a, b) => b.dist - a.dist)[0]; if (!o) return;
    const [ox, oy] = tdbS(...tdbPos(o)); tdbRaig(p0, [ox, oy - o.size * 0.45], "#bff4ff"); tdbDamage(o, t.stats.dmg * tdbAuraMult(t) * V.mal, t);
  },
  tick() {
    const V = tdbVidres(), est = V.map(v => +(v.brut > tdb.time)).join(""); if (!tdbSeen() || (est === tdb.vidE && $("tdb-vidres"))) return; tdb.vidE = est;
    tdbCapa("tdb-vidres").innerHTML = V.map(v => { const [x, y] = tdbS(v.x, v.y), b = v.brut > tdb.time; return `<g transform="translate(${x} ${y + 14})"${b ? ' opacity=".75"' : ""}><ellipse cx="6" cy="4" rx="40" ry="11" fill="#000" opacity=".4"/><path d="M-24 0L-34 -66L-6 -104L30 -74L24 0Z" fill="${b ? "#6a6450" : "#1a4a68"}" stroke="${b ? "#a89c78" : "#bff4ff"}" stroke-width="5" stroke-linejoin="round"/>${b ? '<circle cx="-6" cy="-50" r="13" fill="#8a8060"/><circle cx="12" cy="-28" r="9" fill="#8a8060"/>' : '<path d="M-24 0L-34 -66L-6 -104L0 -58Z" fill="#7fd8ff" opacity=".55"/><path d="M-6 -104L30 -74L0 -58Z" fill="#fff" opacity=".6"/><path class="nv-brill" d="M10 -96l4 -12l4 12l12 4l-12 4l-4 12l-4 -12l-12 -4Z" fill="#fff"/>'}</g>`; }).join("");
  },
}, {
  nom: "reflexos-bitxos",
  enemic(e, d, dt) {
    if (d.embruta && tdb.vidres && tdbCada(e, "embT", 0.5, dt)) { const [x, y] = tdbPos(e); for (const v of tdb.vidres) if (Math.hypot(v.x - x, v.y - y) < d.embruta.radius) v.brut = tdb.time + d.embruta.dur; }
    if (d.perfil) { // el Perfil perfecte: ix amb dos reflexos iguals i, de tant en tant, es canvien de lloc
      if (!e.refl) { e.refl = [-90, -180].map(k => tdbSpawn(e.type, Math.max(0, e.dist + k), false, tdbP(e), "reflex")); }
      if (tdbCada(e, "perT", d.perfil, dt)) { const R = e.refl.filter(o => o.hp > 0), o = R[Math.floor(Math.random() * R.length)]; if (o) { [e.dist, o.dist] = [o.dist, e.dist]; [e.P, o.P] = [o.P, e.P]; for (const q of [e, o]) { const [x, y] = tdbS(...tdbPos(q)); tdbFx("ring", x, y - q.size * 0.45, "#ffe9a8", 70); } } } }
  },
  mort(e) { if (e.refl) for (const o of e.refl) if (o.hp > 0) { o.hp = 0; o.el?.classList.add("holo-off"); const g = o.el; tdbT(() => g?.remove(), 300); } },
});
function tdbRaig([x0, y0], [x1, y1], c) { if (!tdbFxOn() || $("tdb-fx").childElementCount > 60) return; const g = el("g", { class: "nv-raig" }, $("tdb-fx")); g.innerHTML = `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${c}" stroke-width="9" opacity=".35"/><path d="M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="#fff" stroke-width="3"/>`; tdbT(() => g.remove(), 220); }
// el Selfie: el primer colp se'l queda i el torna a qui l'ha tirat (la crida tdbDamage)
function tdbSelfie(e, t) { e.selfie = true; const [x, y] = tdbS(...tdbPos(e)); tdbNumber(x, y - e.size - 8, "clic!", "#ffc0ea"); if (tdbXY(t)) { tdbRaig([x, y - e.size * 0.5], tdbS(...tdbXY(t)), "#ff8ae0"); tdbParaT(t, e.def.selfie, "flaix!", "#ffc0ea"); } }

// ---------------------------------------------------------------- 7 · llum i ombra
const tdbSolA = () => tdb.time / tdbNiv().orbita * Math.PI * 2;
const tdbAlSol = (x, y) => { if (tdb.eclT > tdb.time) return false; const V = tdbNiv().view, a = tdbSolA(); return (x - V[0] - V[2] / 2) * Math.cos(a) + (y - V[1] - V[3] / 2) * Math.sin(a) > 0; };
tdbSistema({
  nom: "orbita", quan: W => W.orbita,
  tick(dt) {
    const S = TD_NIV.sol; for (const t of tdbTorres()) { const s = tdbAlSol(...tdbXY(t)); t.nivR = s ? S.ritme : 1;
      if (!(t.callT > 0)) { t.calor = Math.max(0, (t.calor || 0) + (s ? tdb.waveRunning ? 1 : 0 : -S.refreda) * dt); if (t.calor >= S.max && tdbFree(t)) { t.calor = 0; t.callT = S.para; const [x, y] = tdbS(...tdbTPos(t)); tdbNumber(x, y - 74, "quina calor", "#ffb05a"); } }
      if (t.el) { tdbFlag(t, t.el, "alsol", s && !(t.callT > 0)); tdbFlag(t, t.el, "calla", t.callT > 0); } }
    for (const e of tdb.enemies) if (e.hp > 0 && e.hp < e.maxHp && !tdbAlSol(...tdbPos(e))) e.hp = Math.min(e.maxHp, e.hp + e.maxHp * S.cura * (e.def.boss ? 0.35 : 1) * dt);
    tdbLlumDraw();
  },
}, {
  nom: "orbita-bitxos",
  velocitat: e => e.def.volta ? 1 + 0.45 * Math.sin(tdb.time * 1.6 + e.uid) : 1,
  enemic(e, d, dt) {
    if (d.eclipsa && tdbCada(e, "eclC", d.eclipsa.cada, dt, 5)) { tdb.eclT = tdb.time + d.eclipsa.dur * (e.hp < e.maxHp / 2 ? 1.5 : 1); tdbTellE(e, "s'ha fet de nit", "#c8b8ff"); }
    if (d.gela && tdbCada(e, "gelT", d.gela.cada, dt, 2)) { const t = tdbNearT(e, d.gela.radius).filter(t => !(t.sleepT > 0)).sort((a, b) => a.up - b.up)[0]; if (t) { tdbParaT(t, d.gela.dur, "brrr", "#bff4ff"); t.el?.classList.add("rebooting"); tdbT(() => t.el?.classList.remove("rebooting"), d.gela.dur * 1000); } }
  },
  mort(e) { if (e.def.eclipsa) tdb.eclT = 0; },
});
// l'ombra: una capa entre el fons i el combat que només gira (transform); el fons no es torna a pintar
function tdbLlumDraw() {
  if (!tdbSeen()) return; let L = $("tdb-llum"); if (!L) { L = document.createElement("div"); L.id = "tdb-llum"; L.innerHTML = '<div class="g"><i></i></div><div class="n"></div>'; $("tdb-svg").before(L); }
  L.firstElementChild.style.transform = `translate(-50%, -50%) rotate(${(tdbSolA() * 180 / Math.PI + (tdb.portrait ? 90 : 0)).toFixed(1)}deg)`; const n = tdb.eclT > tdb.time; if (L._n !== n) { L._n = n; L.classList.toggle("nit", n); }
}
