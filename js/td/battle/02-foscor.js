// ===== ESTUDI: COMBAT · la foscor de l'Abisme (trams foscos, llums, penombra) (un tros de js/td/battle/: l'ordre dels <script> importa) =====
// ---------------------------------------------------------------- la foscor de l'Abisme
// Des del món 3 de l'Abisme, alguns trams del camí són a fosques: les distraccions que hi passen s'amaguen (no es veuen
// i no s'hi pot disparar) llevat que les il·lumine una criatura de llum (la Medusa de Taylor, la Boia de reserva, la
// Tremolosa en pegar, l'ona del Kraken, les formes abissals de llum). El Catxalot les troba igualment amb el sonar, i el
// Leviatan (ombra) les veu i els pega més fort. Els trams: TD_DARK_PLAN (fraccions del camí, segons el món)
const TD_DARK_PLAN = { 3: [[0.2, 0.45], [0.6, 0.85]], 4: [[0.24, 0.4], [0.58, 0.76]], 5: [[0.2, 0.4], [0.55, 0.8]], 6: [[0.14, 0.32], [0.44, 0.62], [0.72, 0.88]] };
// el que afig el tros nou de l'onada 50 al principi del camí: les fumaroles, la foscor i la bioluminescència es
// compten sobre el camí de base
const tdbExtOff = () => { const W = tdb.world, B = W.base || W; return W === B || !W.path || !B.path ? 0 : tdbPath(W.path).total - tdbPath(B.path).total; };
const tdbBaseLen = () => { const B = tdb.world.base || tdb.world; return B.path ? tdbPath(B.path).total : tdb.paths[0].total; };
function tdbDarkRanges() {
  const w = tdb.world.base || tdb.world, n = w.id % 100;
  const plan = w.demoDark || (TD_MODE_BASE[w.mode] && TD_DARK_PLAN[n]); // (als mons 3-6 de l'Abisme; a la demostració, només
  if (!plan) return null;                                                 //  si la criatura té a veure amb la llum o la foscor)
  const off = TD_MODE_BASE[w.mode] && !w.demoDark ? tdbExtOff() : 0; // (a l'Abisme, sobre el camí de base)
  return tdb.paths.map(P => plan.map(([a, b]) => off ? [off + a * tdbBaseLen(), off + b * tdbBaseLen()] : [a * P.total, b * P.total]));
}
function tdbDarkDraw() {
  const layer = $("tdb-dark"); if (!layer) return;
  const amb = $("tdb-ambient");
  layer.innerHTML = ""; if (amb) amb.innerHTML = "";
  tdb.dark = tdbDarkRanges();
  if (!tdb.dark) return;
  if (amb) tdbAmbientDraw(amb);
  tdb.reefRays = !!(tdb.world.base || tdb.world).abyss && tdBase(tdb.world.mode) === "forestal"; // (els raigs de la Cúpula fan clarianes)
  // la banda fosca d'un tram: tres traços amples i suaus un damunt de l'altre (la vora s'esvaïx) i els extrems que es
  // fonen a poc a poc (trossets cada vegada més transparents), sense vores rectes ni tapes redones
  const pl = (P, a, b) => { const n = Math.max(2, Math.ceil((b - a) / 20));
    return Array.from({ length: n + 1 }, (_, k) => tdbS(...P.at(a + (b - a) * k / n)).map(v => v.toFixed(0)).join(",")).join(" "); };
  const soft = (pts, n = 1) => [[170, 0.16], [135, 0.2], [100, 0.24]].map(([w, o]) => `<polyline points="${pts}" class="tdb-dark-soft" stroke-width="${w}" stroke-opacity="${(1 - (1 - o) ** (1 / n)).toFixed(3)}"/>`).join("");
  // (els extrems: N bandes una dins de l'altra, cada una un poc més curta; on s'apilen totes és la foscor sencera)
  const band = (P, d0, d1) => { const N = 8, st = Math.min(80, (d1 - d0) / 3) / N;
    return Array.from({ length: N }, (_, k) => soft(pl(P, d0 + k * st, d1 - k * st), N)).join(""); };
  const strips = `<g class="tdb-dark-strips">${tdb.dark.map((rs, i) => rs.map(([d0, d1]) => band(tdb.paths[i], Math.max(0, d0), Math.min(tdb.paths[i].total, d1))).join("")).join("")}</g>`
    // (tot el camí, per a quan la Marea negra ho enfosquix tot: només es veu amb la classe .all)
    + `<g class="tdb-dark-allband">${tdb.paths.map(P => soft(pl(P, 0, P.total))).join("")}</g>`
    // les taques de bioluminescència (s'encenen i s'apaguen)
    + ((tdb.world.base || tdb.world).glows || []).map(([f, r], k) => { const P = tdb.paths[0], q = P.at(tdbExtOff() + tdbBaseLen() * f), [gx, gy] = tdbS(...q), rs = Math.abs(tdbS(q[0] + r, q[1])[0] - gx) || r;
      return `<g class="tdb-glow" id="tdb-glow-${k}" transform="translate(${gx.toFixed(0)} ${gy.toFixed(0)})"><circle r="${rs.toFixed(0)}" class="gl-halo"/>${Array.from({ length: 9 }, (_, j) => `<circle cx="${(Math.cos(j * 2.4) * rs * 0.6).toFixed(0)}" cy="${(Math.sin(j * 2.4) * rs * 0.35).toFixed(0)}" r="${3 + j % 3}" class="gl-dot" style="animation-delay:-${(j * 0.3).toFixed(1)}s"/>`).join("")}</g>`; }).join("");
  // (la llum s'esvaïx cap a transparent, no cap a blanc: si no, la vora d'un cercle tornava a enfosquir el centre d'un altre o un raig i eixien arcs)
  layer.innerHTML = `<defs><radialGradient id="tdb-lightg"><stop offset="0" stop-color="#000"/><stop offset="0.45" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><linearGradient id="tdb-rayg" x1="0" x2="1"><stop offset="0.05" stop-color="#000" stop-opacity="0"/><stop offset="0.35" stop-color="#000"/><stop offset="0.65" stop-color="#000"/><stop offset="0.95" stop-color="#000" stop-opacity="0"/></linearGradient><radialGradient id="tdb-glowg"><stop offset="0" stop-color="#5ff0ff" stop-opacity="0.22"/><stop offset="1" stop-color="#5ff0ff" stop-opacity="0"/></radialGradient>
    <mask id="tdb-darkmask" maskUnits="userSpaceOnUse" x="-4000" y="-4000" width="10000" height="10000"><rect x="-4000" y="-4000" width="10000" height="10000" fill="#fff"/><g id="tdb-lights"></g></mask></defs>
    <g mask="url(#tdb-darkmask)">${strips}</g>`;
  tdb.lightsAt = 0; tdbLightsDraw(true); // (les llums ja, encara que l'onada no haja començat)
}
// La penombra de tot el mapa: una capa fosca per damunt del fons i del camí (les criatures i les distraccions queden per
// damunt) amb els forats de les llums (la mateixa màscara que la foscor del camí: les criatures de llum, la
// bioluminescència, els raigs de la Cúpula fan clarianes al fons), la vora més fosca i la neu marina que cau
function tdbAmbientDraw(amb) {
  const vb = $("tdb-svg").viewBox.baseVal, [X, Y, W, H] = [vb.x, vb.y, vb.width, vb.height], seed0 = 97 + ((tdb.world.base || tdb.world).id || 0) * 131;
  let seed = seed0; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const snow = Array.from({ length: 46 }, (_, i) => { const x = X + rnd() * W, y = Y + rnd() * H, r = 1 + rnd() * 2.2, d = 14 + rnd() * 16;
    return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" style="animation-duration:${d.toFixed(1)}s;animation-delay:-${(rnd() * d).toFixed(1)}s"/>`; }).join("");
  amb.innerHTML = `<defs><radialGradient id="tdb-vign" cx="0.5" cy="0.5" r="0.72"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.6"/></radialGradient></defs>
    <g mask="url(#tdb-darkmask)"><rect class="tdb-amb-shade" x="-4000" y="-4000" width="10000" height="10000"/></g>
    <g id="tdb-pools"></g>
    <rect class="tdb-amb-vign" x="${X}" y="${Y}" width="${W}" height="${H}" fill="url(#tdb-vign)"/>
    <g class="tdb-snow">${snow}</g>`;
}
const tdbSeesDark = t => !!t && !!TD_DEFENDERS[t.id]?.seesDark; // (el Catxalot amb el sonar, el Leviatan d'ombra)
const tdbCanHit = (e, t) => tdbVisible(e) || (tdbSeesDark(t) && e.dark && tdbSeeable(e));
// la llum: d'on ve i quant d'abast (en coordenades del mapa)
// Món 2 (Bombolles): les fumaroles de la vora del camí trauen columnes de bombolles; la distracció que hi entra se'n
// va amunt i sura parada uns segons (si li peguen, esclata: tdbDamage). Els caps no suren
function tdbBubblesDraw() {
  const B = (tdb.world.base || tdb.world).bubbles; if (!B || !tdb.paths?.length) return;
  const P = tdb.paths[0], layer = $("tdb-lines"), off = tdbExtOff();
  tdb.vents = B.map(([d0, per, on], k) => {
    const d = d0 + off, [x, y] = P.at(d), [x2, y2] = P.at(Math.min(P.total, d + 6)), [sx, sy] = tdbS(x, y), [sx2, sy2] = tdbS(x2, y2), L = Math.hypot(sx2 - sx, sy2 - sy) || 1, nx = -(sy2 - sy) / L, ny = (sx2 - sx) / L;
    const vx = sx + nx * 72, vy = sy + ny * 72; // la fumarola, a un costat del camí
    const g = el("g", { class: "tdb-vent" }, layer);
    g.innerHTML = `<path d="M${(vx - 26).toFixed(0)} ${(vy + 14).toFixed(0)} L${(vx - 10).toFixed(0)} ${(vy - 16).toFixed(0)} L${(vx + 10).toFixed(0)} ${(vy - 16).toFixed(0)} L${(vx + 26).toFixed(0)} ${(vy + 14).toFixed(0)} Z" fill="#2a2a30" stroke="#4a4a54" stroke-width="2"/>
      <ellipse cx="${vx.toFixed(0)}" cy="${(vy - 16).toFixed(0)}" rx="10" ry="4" fill="#ff7a3a" opacity="0.7" class="vent-mouth"/>
      <g class="vent-col" transform="translate(${sx.toFixed(0)} ${sy.toFixed(0)})"><ellipse rx="56" ry="32" fill="#bff4ff" opacity="0.3" stroke="#e6fbff" stroke-width="2" stroke-dasharray="4 6"/>${Array.from({ length: 16 }, (_, j) => `<circle cx="${((j * 37) % 90 - 45).toFixed(0)}" cy="${(-((j * 23) % 90)).toFixed(0)}" r="${5 + j % 5}" fill="#e6fbff" fill-opacity="0.15" stroke="#e6fbff" stroke-width="2" style="animation-delay:-${(j * 0.17).toFixed(2)}s"/>`).join("")}</g>`;
    return { d, per, on, off: k * 1.7, el: g, x, y };
  });
}
function tdbBubbles(dt) {
  if (!tdb.vents) return;
  for (const v of tdb.vents) {
    const lit = ((tdb.time || 0) + v.off) % v.per < v.on; v.el.classList.toggle("on", lit);
    if (!lit) continue;
    for (const e of tdb.enemies) if (e.hp > 0 && !e.def.boss && !e.def.giant && !(e.floatT > 0) && !(e.floated ||= new Set()).has(v) && tdbP(e) === tdb.paths[0] && Math.abs(e.dist - v.d) < 40) {
      e.floated.add(v); e.floatT = 2.6; e.stunT = Math.max(e.stunT, 2.6); e.el?.classList.add("floating"); }
  }
  for (const e of tdb.enemies) if (e.floatT > 0 && (e.floatT -= dt) <= 0) e.el?.classList.remove("floating");
}
// les taques de bioluminescència del món: [fracció, radi, cada, encesa, desfasament] → llum mentre estan enceses
function tdbGlowsOn() {
  const G = (tdb.world.base || tdb.world).glows; if (!G || !tdb.paths?.length) return [];
  return G.map(([f, r, per, on, off], k) => { const lit = ((tdb.time || 0) + off) % per < on; document.getElementById(`tdb-glow-${k}`)?.classList.toggle("on", lit);
    return lit ? [...tdb.paths[0].at(tdbExtOff() + tdbBaseLen() * f), r] : null; }).filter(Boolean);
}
function tdbLightsNow() {
  const L = [...tdbGlowsOn()];
  if (tdb.blackoutT > 0) return L; // l'Apagada: les llums de les criatures no fan res
  const lk = 1 + (typeof tdArtBonus === "function" ? tdArtBonus("light") : 0); // (la Llanterna del rap i el Bastó del calamar)
  for (const t of Object.values(tdb.towers)) {
    const d = TD_DEFENDERS[t.id], li = d.light || (d.abyss && d.el2 === "llum" ? { r: 180 } : null);
    const lc = TD_GLOW[d.subj] || "#bff4ff";
    if (li?.walker) { if (t.w) L.push([t.w.x, t.w.y, li.r * lk, lc]); }
    else if (li?.r && !li.flash) { const [x, y] = tdbTPos(t); L.push([x, y, li.r * lk, lc]); }
  }
  for (const z of tdb.zones) if (z.light) L.push([z.x, z.y, z.light]);
  for (const t of Object.values(tdb.towers)) if (t.obs) for (const [x, y] of t.obs.lamps) L.push([x, y, TD_DEFENDERS[t.id].obs.light]); // (la cinta de l'Observatori)
  for (const f of tdb.flashes || []) L.push([f.x, f.y, f.r * Math.min(1, f.t / 0.3)]);
  for (const p of tdb.pulses) if (p.learn) L.push([p.x, p.y + 40, p.r]); // (l'ona del Kraken encén el que travessa)
  return L;
}
function tdbDarkUpdate(dt) {
  if (tdb.flashes?.length) { for (const f of tdb.flashes) f.t -= dt; tdb.flashes = tdb.flashes.filter(f => f.t > 0); }
  if (!tdb.dark) { for (const e of tdb.enemies) if (e.dark) { e.dark = false; e.el?.classList.remove("in-dark"); } return; }
  const L = tdbLightsNow();
  // la Marea negra (mentre viu, tot el camí a fosques) i el Cuc de quitrà (foscor al seu voltant)
  const all = tdb.enemies.some(o => o.hp > 0 && o.def.darkAll), tars = tdb.enemies.filter(o => o.hp > 0 && o.def.tar);
  if (all !== !!tdb.darkAllOn) { tdb.darkAllOn = all; $("tdb-dark")?.classList.toggle("all", all); $("tdb-ambient")?.classList.toggle("all", all); }
  for (const e of tdb.enemies) {
    const i = Math.max(0, tdb.paths.indexOf(tdbP(e))), [x, y] = tdbPos(e);
    const inDark = all || (tdb.dark[i] || []).some(([a, b]) => e.dist >= a && e.dist <= b) || tars.some(o => tdbDistTo(o, x, y) <= o.def.tar.radius);
    const dark = e.hp > 0 && inDark && !L.some(([lx, ly, r]) => Math.hypot(x - lx, y - ly) <= r) && !(tdb.reefRays && tdbInRay(...tdbS(x, y)));
    if (dark !== !!e.dark) { e.dark = dark; e.el?.classList.toggle("in-dark", dark); }
  }
}
// «Linterna clara» (rework 07/12): les llums es pinten des de tdbRender (cada fotograma que es mira, com a molt 10
// vegades per segon i només si han canviat), no des de la simulació: així ja es veuen abans de començar l'onada.
// Cada llum fa dues coses: obri el forat a la foscor (#tdb-lights, la màscara) i es veu com un toll de llum del seu
// color amb la vora marcada (#tdb-pools, damunt de la penombra): se sap fins on arriba.
function tdbLightsDraw(force = false) {
  if (!tdb?.dark) return;
  const g = $("tdb-lights"), pools = $("tdb-pools"); if (!g) return;
  const now = performance.now(); if (!force && now - (tdb.lightsAt || 0) < 100) return;
  tdb.lightsAt = now;
  const L = tdbLightsNow();
  const html = (tdb.reefRays ? TD_REEF_RAYS.map(x => `<path d="M${x - 60} -200 L${x + 60} -200 L${x + 260} 1100 L${x + 20} 1100 Z" fill="url(#tdb-rayg)" opacity="0.8"/>`).join("") : "") + L.map(([x, y, r]) => { const [sx, sy] = tdbS(x, y), rs = Math.abs(tdbS(x + r, y)[0] - sx) || r; return `<circle cx="${sx.toFixed(0)}" cy="${sy.toFixed(0)}" r="${rs.toFixed(0)}" fill="url(#tdb-lightg)"/>`; }).join("");
  if (html !== g.dataset.html) { g.innerHTML = html; g.dataset.html = html; }
  if (!pools) return;
  // (només la vora: el toll ja es veu perquè la llum lleva la penombra; pintar cercles plens grans costava ~13 ms sense GPU)
  const ph = L.map(([x, y, r, c = "#bff4ff"]) => { const [sx, sy] = tdbS(x, y), rs = Math.abs(tdbS(x + r, y)[0] - sx) || r, X = sx.toFixed(0), Y = sy.toFixed(0);
    return `<circle cx="${X}" cy="${Y}" r="${(rs * 0.97).toFixed(0)}" fill="none" stroke="${c}" stroke-width="2.5" stroke-dasharray="5 10" stroke-opacity="0.55"/><circle cx="${X}" cy="${Y}" r="${(rs * 0.9).toFixed(0)}" fill="none" stroke="${c}" stroke-width="10" stroke-opacity="0.08"/>`; }).join("");
  if (ph !== pools.dataset.html) { pools.innerHTML = ph; pools.dataset.html = ph; }
}
// un esclat de llum que dura un moment (la Tremolosa en pegar)
const tdbFlashAt = (x, y, r, t = 1.2) => (tdb.flashes ||= []).push({ x, y, r, t });
const tdbWorldPaths = world => world.paths || [world.path];
// Món 6: el camí canvia cada 10 onades a un dels traçats (world.layouts) a l'atzar. Torna el món amb el traçat i (i
// ampliat si l'onada n ja ha passat la 50: el tros nou només s'afegix als camins que entren per l'esquerra de dalt)
function tdWorldForWave(world, n, i = world.layoutI || 0) {
  const base = world.base || world;
  if (!base.layouts) return world;
  const lay = base.layouts[i], multi = Array.isArray(lay[0][0]), ext = n > TD_IDLE.extAt && !!base.ext;
  let paths = multi ? lay : [lay];
  if (ext) paths = paths.map(p => p[0][0] === -60 && p[0][1] === 150 ? [...base.ext.pre, ...p] : p);
  return { ...base, base, layoutI: i, path: multi ? undefined : paths[0], paths: multi ? paths : undefined,
    slots: ext ? [...base.slots, ...base.ext.slots] : base.slots, extended: ext };
}
const tdLayoutPick = (world, now) => { const n = (world.base || world).layouts.length; let i; do i = Math.floor(Math.random() * n); while (n > 1 && i === now); return i; };
