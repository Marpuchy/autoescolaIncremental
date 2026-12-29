// ===== ESTUDI: COMBAT · rols especials (marins, línies, ponts…) (un tros de js/td/battle/: l'ordre dels <script> importa) =====
// ---- Cúpula de kelp (acte 2): la reserva marina i el transecte es posen al tram de camí més pròxim dins de l'abast
// (el primer creuament dels braços, com el Contrafoc)
function tdbPlaceMarine(t) {
  const d = TD_DEFENDERS[t.id];
  if (d.role === "tidal") { tdbWindPreview(t); if (d.geo) tdbGeoVentPlace(t); return; }
  if (d.role === "observatory") { // (07/12) com el Contrafoc: a cada braç de la creu que creua el camí, un tram de cinta amb 4 llums
    const segs = tdbObsSegs(t.slot, t.stats.range, d); if (!segs.length) return;
    t.obs = { segs, lamps: segs.flatMap(g => g.lamps), el: el("g", { class: "tdb-obs" }, $("tdb-lines")) };
    t.obs.el.innerHTML = tdbObsHtml(segs);
    return; }
  if (d.role !== "reserve" && d.role !== "transect") return;
  const spots = tdbFireSpots(t.slot, t.stats.range), s = spots[0];
  if (!s) return;
  if (d.role === "reserve") { // (la Reserva de la fosa, reserve.multi: una zona a cada tram de camí del seu abast —dalt, baix, als costats—, com el Contrafoc)
    for (const p of d.reserve.multi ? spots : [s]) {
      tdbZone(t, "reserve", [p.x, p.y], { ...d.reserve, dur: Infinity, zdps: d.reserve.elec ? t.stats.dmg * d.reserve.elec : 0 }); const z = tdb.zones.at(-1);
      (t.zones ||= []).push(z); t.zone ||= z; if (d.reserve.elec) z.oval = TD_RES_OVAL; // (la Reserva de la fosa: ocupa l'oval que es veu)
      if (d.reserve.river) tdbMnRiverRect(z, p); // (16/12) el Riu renaturalitzat: un tram de riu rectangular, de vora a vora del camí
      if (d.reserve.elec && !d.reserve.garden) z.el.insertAdjacentHTML("afterbegin", tdbElecHtml(tdbS(p.x + z.r, p.y)[0] - tdbS(p.x, p.y)[0])); // (el terra electrificat)
    }
    return; }
  // el transecte: una cinta mètrica groga, de vora a vora del camí, amb un flotador a cada punta
  const T = d.transect, [sx, sy] = tdbS(s.x, s.y), a = s.ang * 180 / Math.PI + (tdb.portrait ? 90 : 0);
  t.tape = { x: s.x, y: s.y, ang: s.ang, len: T.len, half: T.width / 2 };
  t.tape.el = el("g", { class: "tdb-tape", transform: `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${a.toFixed(1)})` }, $("tdb-lines"));
  t.tape.el.innerHTML = `<path d="M${-T.len / 2} 0 H${T.len / 2}" stroke="#2a2016" stroke-width="9" opacity="0.5"/><path d="M${-T.len / 2} 0 H${T.len / 2}" stroke="#f5d04a" stroke-width="6"/>
    ${Array.from({ length: Math.floor(T.len / 14) }, (_, i) => `<path d="M${-T.len / 2 + 7 + i * 14} -3 V${i % 2 ? 0 : 3}" stroke="#2a2016" stroke-width="1.6"/>`).join("")}
    ${[-1, 1].map(k => `<ellipse cx="${k * T.len / 2}" rx="9" ry="7" fill="#ff7a2a" stroke="#ffc23f" stroke-width="2"/>`).join("")}`;
}
// el terra electrificat de la Reserva de la fosa: llampets en zig-zag que espurnegen per dins del cercle (també a la
// previsualització, més apagats)
// (oval: la reserva es dibuixa com un oval aplanat, ry = R × TD_RES_OVAL, com la corda de boies; els llampets hi queden dins)
const TD_RES_OVAL = 0.42;
function tdbElecHtml(R, preview = false) {
  let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, f = v => v.toFixed(0), K = TD_RES_OVAL;
  return `<g class="tdb-elec${preview ? " prev" : ""}"><ellipse rx="${f(R)}" ry="${f(R * K)}" fill="#5ad8ff" opacity="0.07"/>${Array.from({ length: 9 }, (_, k) => { const a = rnd() * 6.283, r0 = rnd() * R * 0.6, x0 = Math.cos(a) * r0, y0 = Math.sin(a) * r0 * K;
    // (cada punt, dins de l'oval: si el zig-zag se n'eixiria, es retalla a 0,85)
    const cl = (px, py) => { const L = Math.hypot(px / R, py / (R * K)), m = 0.85; return L > m ? [px / L * m, py / L * m] : [px, py]; };
    let d = `M${f(x0)} ${f(y0)}`, x = x0, y = y0; for (let i = 0; i < 4; i++) { [x, y] = cl(x + (rnd() - 0.5) * R * 0.35, y + (rnd() - 0.5) * R * 0.35 * K); d += ` L${f(x)} ${f(y)}`; }
    return `<path d="${d}" class="el-arc" style="animation-delay:calc(-${(rnd() * 1.2).toFixed(2)}s / var(--tv, 1))"/>`; }).join("")}</g>`;
}
// Observatori: els trams de cinta (un per braç de tdbFireSpots, centrat al creuament) amb els seus llums. Ho fan servir
// la col·locació i la previsualització (tdbPreview).
function tdbObsSegs(slot, range, d) {
  const Q = d.obs, out = [];
  for (const f of tdbFireSpots(slot, range)) {
    let best = null; // el punt del camí on creua el braç
    for (const P of tdb.paths) for (let k = 0; k <= P.total; k += 6) { const [x, y] = P.at(k), dd = Math.hypot(x - f.x, y - f.y); if (!best || dd < best.dd) best = { P, k, dd }; }
    if (!best) continue;
    const d0 = Math.max(0, best.k - Q.len / 2), d1 = Math.min(best.P.total, best.k + Q.len / 2);
    if (out.some(o => o.P === best.P && d0 < o.d1 && d1 > o.d0)) continue; // (dos braços al mateix tros: un sol tram)
    const step = (d1 - d0) / Q.lamps; out.push({ P: best.P, d0, d1, lamps: Array.from({ length: Q.lamps }, (_, i) => best.P.at(d0 + step * (i + 0.5))) });
  }
  return out;
}
function tdbObsHtml(segs, preview = false) {
  return segs.map(g => { const pts = []; for (let k = g.d0; k <= g.d1; k += 12) pts.push(tdbS(...g.P.at(k)).map(v => v.toFixed(1)).join(","));
    pts.push(tdbS(...g.P.at(g.d1)).map(v => v.toFixed(1)).join(","));
    return (preview ? `<polyline points="${pts.join(" ")}" class="obs-prev"/>` : `<polyline points="${pts.join(" ")}" class="obs-glow"/><polyline points="${pts.join(" ")}" class="obs-tape"/><polyline points="${pts.join(" ")}" class="obs-ticks"/>`)
      + g.lamps.map(([x, y], i) => { const [sx, sy] = tdbS(x, y); return preview ? `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="7" class="obs-prev-lamp"/>`
        : `<g transform="translate(${sx.toFixed(1)} ${sy.toFixed(1)})"><circle r="18" class="obs-halo" style="animation-delay:calc(-${(i * 0.4).toFixed(1)}s / var(--tv, 1))"/><circle r="6" class="obs-lamp" fill="#fff6d0" stroke="#e8a64a" stroke-width="2"/></g>`; }).join(""); }).join("");
}
// la Central geotèrmica: es connecta amb cables elèctrics a les fumaroles del mapa que té a prop (geo.ventR); no en fa cap
const tdbGeoLinks = t => { const V = typeof tdbVentsOf === "function" && tdbVentsOf(), [x, y] = tdbTPos(t); return V ? V.at.filter(([vx, vy]) => Math.hypot(vx - x, vy - y) <= TD_DEFENDERS[t.id].geo.ventR) : []; };
function tdbGeoCablesHtml(t, preview = false) {
  const [tx, ty] = tdbS(...tdbTPos(t)), f = v => v.toFixed(0);
  return `<g class="tdb-geovent${preview ? " prev" : ""}">${tdbGeoLinks(t).map(([vx, vy], k) => { const [sx, sy] = tdbS(vx, vy), h = 70 + (k % 3) * 18; // (cap a la base de la xemeneia)
    const mx = (sx + tx) / 2 + (ty - sy) * 0.15, my = (sy + ty) / 2 - (tx - sx) * 0.15 + 20, cab = `M${f(tx)} ${f(ty + 20)} Q${f(mx)} ${f(my)} ${f(sx)} ${f(sy + 6)}`;
    return `<path d="${cab}" class="gv-cable"/><path d="${cab}" transform="translate(3 4)" class="gv-cable thin"/><path d="${cab}" class="gv-current"/>
      <g transform="translate(${f(sx)} ${f(sy + 6)})"><rect x="-8" y="-5" width="16" height="10" rx="2" class="gv-box"/><path d="M-3 1 l2 -3 l1 2 l2 -3" class="gv-bolt"/></g>`; }).join("")}</g>`;
}
function tdbGeoVentPlace(t) { if (!t.windEl) return; t.windEl.insertAdjacentHTML("beforeend", tdbGeoCablesHtml(t)); }
// Turbina: on naixerà cada ona de vent i fins on correrà (una fletxa discontínua de vent damunt del camí)
function tdbWindSpot(t) {
  const [tx, ty] = tdbTPos(t); let best = null;
  for (const P of tdb.paths) for (let d = 0; d <= P.total; d += 20) { const [x, y] = P.at(d), dd = Math.hypot(x - tx, y - ty); if (dd <= t.stats.range && (!best || dd < best.dd)) best = { P, d, dd }; }
  return best;
}
function tdbWindPreview(t) {
  t.windEl?.remove(); t.windEl = null; t.armEl?.remove(); t.armEl = null; for (const g of Object.values(t.clEls || {})) g.remove(); t.clEls = null; t.cls = null;
  const W = tdbWindSpot(t); if (!W) return;
  const L = TD_DEFENDERS[t.id].tidal.len, pts = [];
  for (let d = W.d; d >= Math.max(0, W.d - L); d -= 15) pts.push(tdbS(...W.P.at(d)).map(v => v.toFixed(1)).join(","));
  const [ax, ay] = tdbS(...W.P.at(Math.max(0, W.d - L))), [bx, by] = tdbS(...W.P.at(Math.max(0, W.d - L) + 8)), ang = Math.atan2(ay - by, ax - bx) * 180 / Math.PI;
  const [sx, sy] = tdbS(...W.P.at(W.d));
  t.windEl = el("g", { class: "tdb-windprev" }, $("tdb-lines"));
  t.windEl.innerHTML = `<polyline points="${pts.join(" ")}" fill="none" stroke="#dff6ff" stroke-width="5" stroke-dasharray="10 14" stroke-linecap="round"/>
    <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="12" fill="none" stroke="#dff6ff" stroke-width="3"/>
    <path transform="translate(${ax.toFixed(1)} ${ay.toFixed(1)}) rotate(${ang.toFixed(0)})" d="M-14 -11 L4 0 L-14 11" fill="none" stroke="#dff6ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function tdbClearMarine(t) {
  t.windEl?.remove(); t.windEl = null; t.armEl?.remove(); t.armEl = null; for (const g of Object.values(t.clEls || {})) g.remove(); t.clEls = null; t.cls = null;
  for (const z of t.zones || (t.zone ? [t.zone] : [])) { z.life = 0; z.el.remove(); } t.zone = null; t.zones = null;
  t.tape?.el?.remove(); t.tape = null;
  t.obs?.el?.remove(); t.obs = null;
}
// el transecte anota (marca) tota distracció que creua la cinta, i la cinta l'entrebanca (la frena mentre la creua)
function tdbTapes() {
  for (const t of Object.values(tdb.towers)) if (t.tape) { const T = TD_DEFENDERS[t.id].transect;
    for (const e of tdb.enemies) if (e.hp > 0 && tdbLineDist(t.tape, ...tdbPos(e)) <= t.tape.half) {
      tdbSlow(e, T.slow, T.slowDur);
      if (!e.mark) tdbMark(e, T.mark * Math.min(1.5, t.stats.ability)); } }
}
function tdbPlaceLine(t) {
  const L = TD_DEFENDERS.contrafoc.line;
  const [fx, fy] = tdb.world.slots[t.slot];
  t.lineFrom = (x, y) => Math.max(0, Math.hypot(x - fx, y - fy) - 40); // fins on arriba el braç (des de la vora de la plataforma)
  t.lines = tdbFireSpots(t.slot, t.stats.range).map(s => tdbLineAt(t, s.x, s.y, s.ang, L.len, t.stats.dmg * L.dps));
}
function tdbLines(dt) {
  for (const l of tdb.lines) {
    if (l.dur !== Infinity) l.dur -= dt;
    if (l.t.lines?.includes(l)) l.dps = l.t.stats.dmg * TD_DEFENDERS.contrafoc.line.dps * tdbAuraMult(l.t); // puja amb les millores
    for (const e of tdb.enemies) if (e.hp > 0 && !e.convertT && tdbLineDist(l, ...tdbPos(e)) <= l.half) {
      e.burnFx = (e.burnFx || 0) - dt;
      if (e.burnFx <= 0) { e.burnFx = 0.4; tdbRestart(e.el, "burning"); }
      tdbDamage(e, l.dps * dt, l.t, false, dt); // el número del cremat, junt cada mig segon, del color del foc
    }
    if (l.dur <= 0) l.el?.remove();
  }
  tdb.lines = tdb.lines.filter(l => l.dur > 0);
}
// Anellador: l'anella marca la distracció (rep més dany de tots); quan mor, salta a la més pròxima
function tdbMark(e, amount) {
  if (!e.el) return;
  if (e.mark >= amount) return;
  e.mark = amount;
  const svg = e.el.querySelector("svg");
  if (svg && !svg.querySelector(".tdb-mark")) { // l'anella es posa a la pota (o a la tija) de la distracció, dins del seu dibuix
    const [x, y, k] = TD_MARK_SPOT[e.type] || TD_MARK_SPOT[e.def.art] || [50, 62, 0.8];
    svg.insertAdjacentHTML("beforeend", `<g class="tdb-mark" style="transform-origin:${x}px ${y}px">${anella(x, y, k)}</g>`);
  }
}
// On es posa l'anella a cada distracció del bosc (x, y, mida al viewBox 0-100 del dibuix): potes i tiges
const TD_MARK_SPOT = { notificacio: [44, 75, 0.5], procrastinacio: [23, 68, 0.5], son: [49, 84, 0.55], scroll: [50, 86, 0.6],
  scrollet: [50, 86, 0.6], meme: [58, 89, 0.5], series: [50, 84, 0.6], diumenge: [38, 84, 0.6] };
function tdbMarkJump(e) {
  const [x, y] = tdbPos(e);
  const next = tdb.enemies.filter(o => o !== e && o.hp > 0 && !o.mark && !o.convertT)
    .map(o => [o, tdbDistTo(o, x, y)]).filter(([, d]) => d < 260).sort((a, b) => a[1] - b[1])[0];
  if (!next) return;
  tdbBolt(tdbS(x, y - e.size * 0.45), tdbS(...tdbPos(next[0])).map((v, i) => v - (i ? next[0].size * 0.45 : 0)), "#d8dde6");
  tdbMark(next[0], e.mark);
}
// Àguila imperial: totes les de l'abast duen la seua anella (més dany de totes) i van més lentes mentre vola damunt
function tdbSky(t, dt) {
  if (t.lock) return;
  const S = TD_DEFENDERS[t.id].sky, ab = t.stats.ability, [tx, ty] = tdbTPos(t);
  for (const e of tdb.enemies) {
    if (e.hp <= 0 || e.convertT) continue;
    const inside = tdbDistTo(e, tx, ty) <= t.stats.range * (S.radius || 1); // l'anella arriba més lluny que les plomes
    if (inside) { e.sky = Math.max(e.skyT > 0 ? e.sky : 0, S.mark * ab); e.skySlow = Math.min(0.6, S.slow * ab); e.skyT = 0.25; }
    else if (e.skyT > 0) e.skyT -= dt;
    e.el?.classList.toggle("sky", e.skyT > 0);
  }
}
function tdbSlow(e, amount, dur) { if (!(amount > 0 && dur > 0)) return; // (un número que falta deixava la distracció sense lloc al mapa, i l'onada no s'acabava mai)
  e.slowMult = Math.min(e.slowMult, 1 - amount); e.slowT = Math.max(e.slowT, dur); }
// Resistència: la banda de color s'estreny al voltant de la distracció i hi queda mentre la frena (es lleva en acabar)
function tdbBand(e, color) {
  if (!e.el) return;
  e.band?.remove();
  const s = e.size, r = (s * 0.5).toFixed(1);
  e.band = el("g", { class: "tdb-band", transform: `translate(0 ${(-s * 0.48).toFixed(1)})` }, e.el);
  e.band.innerHTML = `<g class="tdb-band-in"><circle r="${r}" fill="none" stroke="${color}" stroke-width="7" opacity="0.85"/>
    <circle r="${r}" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 9" class="tdb-band-run" opacity="0.8"/></g>`;
}

// Zones a terra (capa de baix): el plançó que naix on arrela la sàmara i el toll de mel del rusc. Frenen el que hi passa.
function tdbZone(t, type, [x, y], params = null) {
  const S = params || TD_DEFENDERS[t.id].special, k = Math.min(1.5, t.stats.ability), r = S.radius * k;
  const z = { type, t, x, y, r, slow: S.slow, life: S.dur * k, max: S.dur * k, dps: S.zdps || 0, stun: S.stun || 0, hitMult: S.hitMult ?? 1, vuln: S.vuln || 0, light: S.light || 0, hit: new Set() };
  const [sx, sy] = tdbS(x, y), rs = tdbS(x + r, y)[0] - sx;
  z.el = el("g", { class: `tdb-zone ${type}`, transform: `translate(${sx.toFixed(1)} ${sy.toFixed(1)})` }, $("tdb-lines"));
  if (type === "kelpnet" && TD_DEFENDERS[t?.id]?.kelpGrow) z.el.style.setProperty("--kg", "1"); // (el Bosc submarí: comença menut i creix)
  if (S.front) { // (la part de la zona que va per davant de les distraccions: passen entremig, com el kelp)
    z.front = el("g", { class: `tdb-zone tdb-zone-front ${type}`, transform: z.el.getAttribute("transform") }, $("tdb-over"));
    z.front.innerHTML = S.front(rs, z);
    z.front.style.setProperty("--kg", z.el.style.getPropertyValue("--kg") || "");
  }
  z.el.innerHTML = S.html ? S.html(rs, z) // (les criatures noves porten el seu dibuix de zona: TD_ZONE_ART)
    : type === "posidonia" // una mata de posidònia que brota i creix on ha caigut l'oliva
    ? `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="#3a6a2a" opacity="0.18"/><g class="tdb-posi">${[-14, -7, 0, 7, 14].map((dx, i) => `<path d="M${dx * 0.5} 2 C${dx} -14 ${dx * 1.4} -26 ${dx * 1.9} -${34 + (i % 2) * 10}" stroke="${["#4fa35a", "#6ac25a", "#8fd45a"][i % 3]}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}<ellipse cy="3" rx="12" ry="4" fill="#5a3a1a"/></g>`
    : type === "reserve" // el tros de reserva marina: la corda amb flotadors grocs que el delimita
    ? `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="#f5d04a" opacity="0.08" stroke="#f5d04a" stroke-width="3" stroke-dasharray="4 12" stroke-linecap="round"/>${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<circle cx="${(Math.cos(a) * rs).toFixed(1)}" cy="${(Math.sin(a) * rs * 0.42).toFixed(1)}" r="5" fill="#f5d04a" stroke="#a8862a" stroke-width="1.4"/>`; }).join("")}`
    : type === "honey"
    ? `<path d="M${-rs} 0 C${-rs} ${-rs * 0.42} ${-rs * 0.3} ${-rs * 0.5} 0 ${-rs * 0.44} C${rs * 0.5} ${-rs * 0.52} ${rs} ${-rs * 0.36} ${rs * 0.96} 0 C${rs} ${rs * 0.4} ${rs * 0.3} ${rs * 0.46} 0 ${rs * 0.4} C${-rs * 0.5} ${rs * 0.5} ${-rs} ${rs * 0.36} ${-rs} 0 Z" fill="#e8a020" opacity="0.7" stroke="#ffd04a" stroke-width="3"/>
       <ellipse cx="${-rs * 0.3}" cy="${-rs * 0.14}" rx="${rs * 0.26}" ry="${rs * 0.08}" fill="#fff3c0" opacity="0.7"/><circle cx="${rs * 0.4}" cy="${rs * 0.1}" r="${rs * 0.07}" fill="#fff3c0" opacity="0.6"/>`
    : `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="${TD_GLOW.mnt}" opacity="0.13" stroke="${TD_GLOW.mnt}" stroke-width="2" stroke-dasharray="6 8"/>
       <g class="tdb-sprout"><path d="M0 4 V-30" stroke="#8ad06a" stroke-width="4" stroke-linecap="round"/><path d="M0 -14 C-16 -16 -22 -28 -20 -34 C-10 -32 -2 -24 0 -14 Z" fill="#7cd36a"/>
       <path d="M0 -22 C14 -24 22 -36 20 -42 C10 -40 2 -32 0 -22 Z" fill="#a8ec7a"/><ellipse cy="4" rx="10" ry="3" fill="#2a1a0c"/></g>`;
  tdb.zones.push(z);
}
// Brigada forestal: de cada línia de foc ix un front que avança pel camí cap a l'entrada i crema el que troba
function tdbFront(t) {
  const F = TD_DEFENDERS[t.id].front, ab = t.stats.ability, made = [];
  for (const l of t.lines || []) for (const P of tdb.paths) for (const sg of P.segs) {
    const dx = sg.x1 - sg.x0, dy = sg.y1 - sg.y0, u = ((l.x - sg.x0) * dx + (l.y - sg.y0) * dy) / (sg.len * sg.len);
    if (u < 0 || u > 1 || Math.hypot(sg.x0 + dx * u - l.x, sg.y0 + dy * u - l.y) > 8) continue;
    if (made.some(([x, y]) => Math.hypot(x - l.x, y - l.y) < 20)) continue; // dos camins que compartixen tram: un sol front
    made.push([l.x, l.y]);
    const ph = TD_DEFENDERS[t.id].phase, d = sg.from + u * sg.len, g = el("g", { class: `tdb-front${ph != null ? ` ph${ph}` : ""}${TD_DEFENDERS[t.id].special?.abyss ? " tdb-erupt" : ""}` }, $("tdb-lines"));
    // una paret de flames de vora a vora del camí (com la línia), que avança
    if (TD_DEFENDERS[t.id].special?.abyss) g.innerHTML = `<g class="tdb-front-in"><ellipse rx="34" ry="56" fill="#7a4bff" opacity="0.25"/>${[-40, -20, 0, 20, 40].map((y, i) => `<g transform="translate(${i % 2 ? 8 : 0} ${y})"><circle class="er-smoke" r="${16 - Math.abs(y) / 6}" fill="#08040e" stroke="#a98bff" stroke-width="2" style="animation-delay:calc(${(-i * 0.15).toFixed(2)}s / var(--tv, 1))"/><path d="M-8 2 L-2 -4 L2 2 L8 -3" stroke="#5ff0ff" stroke-width="2" fill="none"/></g>`).join("")}</g>`;
    else g.innerHTML = `<g class="tdb-front-in"><ellipse rx="26" ry="46" fill="#ff6a1a" opacity="0.28"/>` + [-36, -18, 0, 18, 36].map((y, i) => `<g transform="translate(${i % 2 ? 6 : 0} ${y}) rotate(-90)"><path class="tdb-burn-f" style="animation-delay:calc(${-i * 0.11}s / var(--tv, 1))" d="M0 -30 C12 -12 12 6 0 11 C-12 6 -12 -12 0 -30 Z" fill="#ff6a1a" stroke="#ffc23f" stroke-width="2.2"/><path d="M0 -12 C4 -7 4 0 0 4 C-4 0 -4 -7 0 -12 Z" fill="#fff3c0"/></g>`).join("") + `</g>`;
    (tdb.fronts ||= []).push({ t, P, d, end: Math.max(0, d - F.len * Math.min(1.5, ab)), speed: F.speed, dps: t.stats.dmg * F.dps * ab, el: g });
  }
  const ph = TD_DEFENDERS[t.id].phase;
  if (made.length) tdbNumber(...tdbS(...tdbTPos(t)).map((v, i) => v - (i ? 70 : 0)), ph >= 4 ? "🌋 erupció!" : "🔥 front!", ph >= 3 ? "#a98bff" : "#ff8a3a", true);
}
function tdbFronts(dt) {
  for (const f of tdb.fronts || []) {
    f.d -= f.speed * dt;
    const [x, y] = f.P.at(f.d), [sx, sy] = tdbS(x, y), [bx, by] = tdbS(...f.P.at(f.d + 6));
    // les flames miren cap on va el front (cap a l'entrada); darrere deixa brases que s'apaguen
    f.el.setAttribute("transform", `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${(Math.atan2(sy - by, sx - bx) * 180 / Math.PI).toFixed(1)})`);
    if (!f.wind && (f.ember = (f.ember || 0) + f.speed * dt) > 26) { // (el vent no deixa brases)
      f.ember = 0;
      const em = el("ellipse", { class: "tdb-ember", cx: sx.toFixed(1), cy: sy.toFixed(1), rx: 16, ry: 30, fill: TD_DEFENDERS[f.t.id]?.phase >= 3 ? "#7a4bff" : "#ff5a1a", transform: `rotate(${(Math.atan2(sy - by, sx - bx) * 180 / Math.PI).toFixed(1)} ${sx.toFixed(1)} ${sy.toFixed(1)})` }, $("tdb-lines"));
      tdbT(() => em.remove(), 1400);
    }
    if (f.roll) { for (const e of tdb.enemies) if (e.hp > 0 && !f.hit.has(e) && tdbSeeable(e) && tdbDistTo(e, x, y) < (f.roll.r || (f.roll.mark ? 95 : 60))) { // (la bola de l'Ós d'aigua; l'ombra de la manta, més ampla)
      f.hit.add(e); e.dist = Math.max(0, e.dist - f.roll.push); if (!e.def.boss || !f.roll.integral) e.stunT = Math.max(e.stunT, f.roll.stun);
      let m = f.roll.mult;
      if (f.roll.integral) { const I = f.roll.integral, A = e.ints?.[f.t.slot] || 0; if (e.ints) e.ints[f.t.slot] = 0; const k = 1 + Math.min(A * I.k, I.max - 1); m *= k;
        if (k >= 2) { const [nx, ny] = tdbS(...tdbPos(e)); tdbNumber(nx, ny - e.size - 14, `φ ×${k.toFixed(1)}`, "#ffc23f"); } }
      tdbDamage(e, f.t.stats.dmg * m, f.t, true);
      if (f.roll.mark) { const S = TD_DEFENDERS[f.t.id].sky; e.skyT = Math.max(e.skyT || 0, 3); e.sky = Math.max(e.sky || 0, S?.mark || 0); }
      const [ex, ey] = tdbS(...tdbPos(e)); tdbBurst("lum", ex, ey - e.size * 0.45, 24, "#a98bff"); } }
    else for (const e of tdb.enemies) if (e.hp > 0 && !e.convertT && tdbDistTo(e, x, y) < 55) tdbDamage(e, f.dps * dt, f.t, false, dt);
    if (f.d <= f.end) { f.el.classList.add("out"); tdbT(() => f.el.remove(), 400); f.done = true; }
  }
  if (tdb.fronts) tdb.fronts = tdb.fronts.filter(f => !f.done);
}
function tdbZones(dt) {
  for (const z of tdb.zones) {
    z.life -= dt;
    if (z.move && (z.move.left -= dt) > 0) { // (la termoclina que avança pel camí; cada 0,5 s pot tornar a pegar)
      z.d = Math.max(0, Math.min(z.P.total, z.d + z.move.v * dt)); [z.x, z.y] = z.P.at(z.d);
      const [sx, sy] = tdbS(z.x, z.y); z.el.setAttribute("transform", `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`); z.front?.setAttribute("transform", z.el.getAttribute("transform"));
      if ((z.move.reset = (z.move.reset || 0) - dt) <= 0) { z.move.reset = 0.5; z.hit.clear(); }
    } else if (z.move) { z.move = null; z.el.classList.remove("go"); }
    if (z.boostT > 0 && (z.boostT -= dt) <= 0) z.el.classList.remove("bloom");
    { const G = z.type === "kelpnet" && TD_DEFENDERS[z.t.id]?.kelpGrow; // el Bosc submarí: la xarxa creix mentre dura i torna a enredar
      if (G) { z.age = (z.age || 0) + dt; z.grow = 1 + Math.min(G.max - 1, z.age / G.full * (G.max - 1)); z.el.style.setProperty("--kg", z.grow.toFixed(2)); z.front?.style.setProperty("--kg", z.grow.toFixed(2));
        if ((z.rehit = (z.rehit ?? G.every) - dt) <= 0) { z.rehit = G.every; z.hit.clear(); } } }
    const [zsx, zsy] = z.oval ? tdbS(z.x, z.y) : [0, 0], zr = z.oval ? Math.abs(tdbS(z.x + z.r, z.y)[0] - zsx) || z.r : 0;
    const inZ = e => z.oval ? (() => { const [ex, ey] = tdbS(...tdbPos(e)); return ((ex - zsx) / zr) ** 2 + ((ey - zsy) / (zr * z.oval)) ** 2 <= 1; })() : tdbDistTo(e, z.x, z.y) <= z.r;
    const net = z.type === "fog" ? 1 : tdbNetMult(z.t, true); // (netejada: 05-atacs.js. La boira ja la porta posada)
    for (const e of tdb.enemies) if (tdbSeeable(e) && inZ(e)) {
      tdbSlow(e, z.slow, 0.25);
      if (z.forget) tdbForget(e, z.forget); // (la boira del Narval blanc: obliden les habilitats)
      if (z.type === "posidonia") tdbDamage(e, net * z.t.stats.dmg * (TD_DEFENDERS[z.t.id].seedbed || TD_DEFENDERS[z.t.id].meadow).dps * dt, z.t, false, dt); // la mata fueteja
      if (z.type === "reserve") { const R = TD_DEFENDERS[z.t.id].reserve; e.vuln = Math.max(e.vuln, R.weak); e.vulnT = Math.max(e.vulnT, 0.3); }
      if (z.vuln) { e.vuln = Math.max(e.vuln, z.vuln); e.vulnT = Math.max(e.vulnT, 0.3); } // (el disc de Secchi: on l'aigua és clara)
      if (z.dps) tdbDamage(e, net * z.dps * (z.grow || 1) * dt, z.t, false, dt); // (zones noves: mal continu, i el corall com més ha crescut)
      if (z.stun && !z.hit.has(e)) { z.hit.add(e); if (!(z.stunned ||= new Set()).has(e)) { z.stunned.add(e); e.stunT = Math.max(e.stunT, z.stun); } tdbDamage(e, net * z.t.stats.dmg * z.hitMult * (z.grow || 1), z.t, true); } // (la xarxa de kelp: la primera vegada, para i pega)
      if (z.type === "flower") tdbDamage(e, net * z.t.stats.dmg * TD_DEFENDERS.microreserva.flora.dps * (z.boostT > 0 ? TD_DEFENDERS.microreserva.special.mult : 1) * dt, z.t, false, dt); // la flor fa mal al que passa
    }
    z.el.setAttribute("opacity", Math.min(1, z.life / 0.6).toFixed(2)); // s'apaga al final
    z.front?.setAttribute("opacity", z.el.getAttribute("opacity"));
    if (z.life <= 0) { z.el.remove(); z.front?.remove(); }
  }
  tdb.zones = tdb.zones.filter(z => z.life > 0);
  tdbForgetTick(dt);
}
// ---- Lògica i dades i Conservació
// Montecarlo: millores a l'atzar (t.buff = { kind, left }); les estadístiques es tornen a calcular amb la millora
const TD_BUFFS = { dany: ["⚔️", "#ff8a6a"], ritme: ["⏩", "#5ad8ff"], abast: ["🎯", "#7fff9a"], especial: ["✨", "#ffc23f"] };
function tdbApplyBuff(t) {
  const s = tdStats(t.id, t.up, tdbPl()), b = t.buff?.kind;
  if (t.realId) { const own = tdStats(t.realId, t.up, tdbPl()); s.dmg = Math.max(t.clone?.stats?.dmg || s.dmg, own.dmg) * TD_DEFENDERS[t.realId].besso.boost; } // (el Bessó que imita: el dany de la més forta, ×boost)
  if (b === "dany") s.dmg *= 1.6;
  if (b === "ritme") s.rate *= 1.5;
  if (b === "abast") s.range *= 1.3;
  if (b === "especial" && !TD_DEFENDERS[t.id].special) s.dmg *= 1.3; // sense especial: una mica més de dany
  t.stats = s;
  // (14/12) la millora ja no és una icona: la criatura brilla del color de la millora i té un anell de llum als peus
  t.el?.querySelector(".tdb-buff")?.remove();
  t.el?.classList.toggle("tdb-buffed", !!b);
  if (b && t.el) { t.el.style.setProperty("--buff", TD_BUFFS[b][1]);
    t.el.insertAdjacentHTML("afterbegin", `<g class="tdb-buff"><ellipse cy="34" rx="70" ry="25" fill="${TD_BUFFS[b][1]}" opacity="0.18"/><ellipse cy="34" rx="70" ry="25" fill="none" stroke="${TD_BUFFS[b][1]}" stroke-width="3"/><ellipse class="tdb-buff-wave" cy="34" rx="70" ry="25" fill="none" stroke="${TD_BUFFS[b][1]}" stroke-width="2"/></g>`); }
}
function tdbRoll(t, n) { // tira els daus: n aliades a l'atzar (totes, amb n = Infinity) reben una millora a l'atzar
  const D = TD_DEFENDERS[t.id].buff || TD_DEFENDERS.montecarlo.buff, pool = Object.values(tdb.towers).filter(o => o.id !== "montecarlo" && TD_DEFENDERS[o.id].role !== "bridge");
  const kinds = Object.keys(TD_BUFFS);
  for (const o of pool.sort(() => Math.random() - 0.5).slice(0, n)) {
    const kind = kinds[Math.floor(Math.random() * kinds.length)], sp = TD_DEFENDERS[o.id].special;
    o.buff = { kind, left: D.dur * Math.min(1.5, t.stats.ability) };
    if (kind === "especial" && sp) o.shots += sp.every - 1 - (o.shots % sp.every); // el pròxim tir, l'especial
    tdbApplyBuff(o);
    const [x, y] = tdbS(...tdb.world.slots[o.slot]);
    tdbFx("ring", x, y - 40, TD_BUFFS[kind][1], 50);
  }
  if (t.svg) { tdbRestart(t.svg, "roll"); }
}
// Micorriza: les criatures connectades (a prop de la seua base) i el colp extra quan una d'elles pega
const tdbMycOf = m => Object.values(tdb.towers).filter(o => o !== m && TD_DEFENDERS[o.id].role !== "link" && o.slot != null && tdb.world.slots[o.slot]
  && Math.hypot(...tdb.world.slots[o.slot].map((v, i) => v - tdb.world.slots[m.slot][i])) <= TD_DEFENDERS[m.id].link.radius);
function tdbMycLink(t, e) {
  if (!t.svg || e.hp <= 0) return; // (no els colps de l'eco del Projecte)
  for (const m of Object.values(tdb.towers)) {
    if (TD_DEFENDERS[m.id].role !== "link" || m === t || !tdbMycOf(m).includes(t)) continue;
    const L = TD_DEFENDERS[m.id].link;
    m.linkAt ||= {};
    if (tdb.time - (m.linkAt[t.uid] || -9) < L.cd) continue;
    m.linkAt[t.uid] = tdb.time;
    tdbDamage(e, m.stats.dmg * L.mult * tdbAuraMult(m), m);
    const [ex, ey] = tdbS(...tdbPos(e));
    const ph = TD_DEFENDERS[m.id].phase, mc = ph == null ? TD_GLOW.cns : ph >= 4 ? "#5ff0ff" : TD_MH_PHASES[ph].bolt[0]; // (a l'Abisme, del color de la fase)
    tdbFx("ring", ex, ey - e.size * 0.2, mc, 34);
    tdbMycThread(t, [ex, ey - e.size * 0.3], ph);
  }
}
// El fil de fong del colp: de la criatura que ha pegat (on siga: el dron i l'àguila, on volen) fins a la distracció
function tdbMycThread(t, [x1, y1], ph = null) {
  const layer = $("tdb-fx");
  if (!layer || !tdbFxOn()) return;
  let [x0, y0] = tdbS(...tdbTPos(t));
  if (t.alt) y0 -= tdb.portrait ? t.alt : Math.min(t.alt, Math.max(0, y0 - 90)); // els que volen: des d'on es veuen
  const mx = (x0 + x1) / 2, my = Math.max(y0, y1) + 40;
  const g = el("path", { class: `tdb-mycthread${ph != null ? ` ph${ph}` : ""}`, d: `M${x0.toFixed(1)} ${y0.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`, pathLength: 100 }, layer);
  tdbT(() => g.remove(), 600);
}
// Ecoducte: el pont creua el tram de camí que més li queda dins de l'abast; les que hi passen per davall paguen
function tdbPlaceBridge(t) {
  const s = tdbFireSpots(t.slot, t.stats.range)[0], B = TD_DEFENDERS[t.id].bridge;
  t.bridge = s ? { x: s.x, y: s.y, ang: s.ang, len: 150, half: B.width / 2 } : null;
  if (t.bridge) tdbDrawBridge(t);
}
function tdbDrawBridge(t) {
  const b = t.bridge, layer = $("tdb-over");
  if (!layer) return;
  b.el?.remove();
  const [sx, sy] = tdbS(b.x, b.y), a = (b.ang * 180 / Math.PI + (tdb.portrait ? 90 : 0)).toFixed(1), L = b.len / 2, h = b.half;
  b.el = el("g", { class: "tdb-bridge", transform: `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${a})` }, layer);
  b.el.innerHTML = `<rect x="${-L - 10}" y="${-h - 8}" width="${b.len + 20}" height="${2 * h + 16}" rx="10" fill="#000" opacity="0.25"/>
    <rect x="${-L}" y="${-h}" width="${b.len}" height="${2 * h}" rx="8" fill="#2a3a22" stroke="${TD_GLOW.cns}" stroke-width="4" opacity="0.88"/>
    ${[-1, 1].map(k => `<path d="M${-L} ${k * (h - 6)} H${L}" stroke="#8a6a4a" stroke-width="5" opacity="0.9"/>`).join("")}
    ${Array.from({ length: 7 }, (_, i) => `<circle cx="${(-L + 16 + i * 20).toFixed(0)}" cy="${(i % 2 ? -1 : 1) * 12}" r="${7 + (i % 3) * 2}" fill="${TD_GLOW.mnt}" opacity="0.55"/>`).join("")}
    <g class="tdb-bridge-deer" opacity="0"><path d="M-6 -6 V6 M6 -6 V6 M-8 -6 H8 M8 -6 L14 -14 M14 -14 l-4 -6 M14 -14 l4 -6" stroke="#fff3d8" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
}
function tdbBridges() {
  for (const t of Object.values(tdb.towers)) {
    const b = t.bridge;
    if (!b) continue;
    const B = TD_DEFENDERS[t.id].bridge;
    for (const e of tdb.enemies) {
      if (!tdbSeeable(e) || tdbLineDist({ ...b, len: b.len }, ...tdbPos(e)) > b.half) continue;
      if ((e.taxed ||= new Set()).has(t.uid)) continue;
      e.taxed.add(t.uid);
      tdbDamage(e, e.hp * tdBridgeTax(t.stats.dmg) * (e.def.boss || e.def.giant ? B.big : 1), t);
      t.crossed = (t.crossed || 0) + 1;
      if (t.crossed % TD_DEFENDERS[t.id].special.every === 0) tdbSpecial(t, e);
    }
  }
}
// Microreserva: una flor al camí (dura un temps i es marcix; com a molt `max` de cada criatura; si n'hi ha una al costat, es renova)
function tdbFlower(t, [x, y]) {
  const F = TD_DEFENDERS.microreserva.flora, mine = tdb.zones.filter(z => z.type === "flower" && z.t.id === t.id && z.life > 0);
  const near = mine.find(z => Math.hypot(z.x - x, z.y - y) < 50);
  if (near) { near.life = near.max; return; }
  if (mine.length >= F.max) { const old = mine.sort((a, b) => a.life - b.life)[0]; old.life = 0; old.el.remove(); }
  const k = Math.min(1.5, t.stats.ability), r = F.radius * k, [sx, sy] = tdbS(x, y);
  const z = { type: "flower", t, x, y, r, slow: F.slow, life: F.life, max: F.life, boostT: 0 };
  z.el = el("g", { class: "tdb-zone flower", transform: `translate(${sx.toFixed(1)} ${sy.toFixed(1)})` }, $("tdb-lines"));
  const cols = ["#ff9ad8", "#c58cff", "#ffd84a"];
  z.el.innerHTML = `<ellipse rx="${r}" ry="${r * 0.42}" fill="#c58cff" opacity="0.14" stroke="#c58cff" stroke-width="2" stroke-dasharray="4 7"/>
    <g class="tdb-flowers">${[[-r * 0.45, 4], [0, -6], [r * 0.45, 2]].map(([fx, fy], i) => FLOR(fx.toFixed(1), fy, 1.8 + (i === 1) * 0.4, cols[(i + tdb.uid) % 3])).join("")}</g>`;
  tdb.zones.push(z);
}
// Màquina de Turing: escriu un bit a la distracció. 1: rep el doble de mal uns segons; 0: va més lenta
function tdbWriteBit(e, bit, T, ab) {
  const dur = T.dur * Math.min(1.5, ab);
  if (bit) { e.vuln = Math.max(e.vuln, T.vuln); e.vulnT = Math.max(e.vulnT, dur); } else tdbSlow(e, T.slow, dur);
  if (!e.el) return;
  e.el.querySelector(".tdb-bit")?.remove();
  const g = el("g", { class: `tdb-bit b${bit}`, transform: `translate(${(e.size * 0.42).toFixed(0)} ${(-e.size * 0.95).toFixed(0)})` }, e.el);
  g.innerHTML = `<rect x="-11" y="-13" width="22" height="24" rx="4" fill="#140c0c" stroke="${bit ? "#ff8a7a" : "#7fd8ff"}" stroke-width="2.4"/><text y="6" text-anchor="middle" font-size="17" font-weight="900" font-family="ui-monospace, monospace" fill="${bit ? "#ff8a7a" : "#7fd8ff"}">${bit}</text>`;
  clearTimeout(e.bitTimer);
  e.bitTimer = setTimeout(() => g.remove(), dur * 1000 / Math.max(1, tdb?.speed || 1));
}
// Ós de la mel: ix del cau, va al camí més pròxim, corre en contra de les distraccions mossegant-les (la mel les
// enverina), torna i descansa menjant mel. t.w = { mode, x, y, P, d0, d, walked, rest, biteT }
function tdbWalker(t, dt) {
  const D = TD_DEFENDERS[t.id], W = D.walker, home = tdb.world.slots[t.slot];
  if (D.patrol) return tdbRovPatrol(t, dt);
  const w = t.w ||= { mode: "rest", x: home[0], y: home[1] + 20, rest: 0.5, biteT: 0, face: 1 };
  const sp = W.speed * Math.min(1.4, t.stats.ability) * (t.stats.rate / D.rate);
  const moveTo = (tx, ty) => { const dx = tx - w.x, dy = ty - w.y, L = Math.hypot(dx, dy), k = Math.min(1, sp * dt / (L || 1)); if (Math.abs(dx) > 1) w.face = dx > 0 ? 1 : -1; w.x += dx * k; w.y += dy * k; return L <= sp * dt; };
  t.svg?.classList.toggle("eat", w.mode === "rest");
  t.svg?.classList.toggle("go", w.mode !== "rest");
  if (w.mode === "rest") {
    if ((w.rest -= dt) > 0 || !tdb.enemies.some(tdbVisible)) return;
    let best = null; // el punt del camí més pròxim al cau
    for (const P of tdb.paths) for (let d = 0; d <= P.total; d += 12) { const q = P.at(d), r = Math.hypot(q[0] - home[0], q[1] - home[1]); if (!best || r < best.r) best = { r, P, d }; }
    Object.assign(w, { mode: "out", P: best.P, d0: best.d, d: best.d, walked: 0 });
  }
  if (w.mode === "out" && moveTo(...w.P.at(w.d0))) w.mode = "run";
  if (w.mode === "run" || w.mode === "back") {
    const step = sp * dt * (w.mode === "run" ? -1 : 1);
    w.d = Math.max(0, Math.min(w.d0, w.d + step)); w.walked += Math.abs(step);
    const [nx, ny] = w.P.at(w.d);
    if (Math.abs(nx - w.x) > 0.5) w.face = nx > w.x ? 1 : -1;
    w.x = nx; w.y = ny;
    if (w.mode === "run" && (w.walked >= W.reach * Math.min(1.4, t.stats.ability) || w.d <= 0)) w.mode = "back";
    if (w.mode === "back" && w.d >= w.d0) w.mode = "home";
  }
  if (w.mode === "home" && moveTo(home[0], home[1] + 20)) { w.mode = "rest"; w.rest = W.rest; }
  // mossos: a les que té davant (les que corre i també en tornar)
  if ((w.biteT -= dt) <= 0 && w.mode !== "rest") {
    const e = tdb.enemies.filter(o => tdbVisible(o) && tdbDistTo(o, w.x, w.y) <= W.radius).sort((a, b) => b.hp - a.hp)[0];
    if (e) {
      w.biteT = W.bite;
      tdbDamage(e, t.stats.dmg, t);
      if (W.poison) { e.dot = Math.max(e.dotT > 0 ? e.dot : 0, t.stats.dmg * W.poison.dps); e.dotT = Math.max(e.dotT, W.poison.dur); e.poison = true; e.dotEl = "natura"; }
      tdbRestart(t.svg, "bite");
      t.shots++;
      if (D.special && t.shots % D.special.every === 0) tdbSpecial(t, e);
    }
  }
}
// Roseta CTD: on cau la sonda (davant de la primera), una termoclina: cortina d'aigua freda que travessa el camí
function tdbThermo(t, e) {
  const T = TD_DEFENDERS[t.id].thermo, P = tdbP(e), d = Math.min(P.total, e.dist + 40), [x, y] = P.at(d), [x2, y2] = P.at(Math.min(P.total, d + 6));
  const [sx, sy] = tdbS(x, y), [sx2, sy2] = tdbS(x2, y2), ang = Math.atan2(sy2 - sy, sx2 - sx) * 180 / Math.PI;
  const mine = tdb.zones.filter(z => z.t === t && z.type === "thermo");
  if (mine.length >= T.max) { mine[0].life = 0; mine[0].el.remove(); mine[0].front?.remove(); }
  tdbZone(t, "thermo", [x, y], { ...T, zdps: t.stats.dmg * T.zdps, html: rs => TD_ZONE_ART.thermo(rs, ang) });
  Object.assign(tdb.zones.at(-1), { P, d });
  tdbBurst("tide", sx, sy, 40, "#7fd4ff");
}
// especial: les cortines avancen pel camí cap a l'entrada (en contra de les distraccions) i les tornen a gelar
function tdbThermoGo(t, s) {
  const ab = Math.min(1.5, t.stats.ability);
  for (const z of tdb.zones.filter(z => z.t === t && z.type === "thermo")) { z.move = { v: -s.speed, left: s.dur * ab }; z.life = Math.max(z.life, s.dur * ab + 0.6); z.hit.clear(); z.el.classList.add("go"); }
  const [tx, ty] = tdbS(...tdbTPos(t)); tdbNumber(tx, ty - 90, "🌡️ termoclina!", "#7fd4ff", true);
}
// posició (en coordenades del combat) del centre d'un element del dibuix (la boca del Tauró, etc.)
function tdbElPos(n) {
  const M = n.tdbPos; if (M && tdb.time - M.t < 0.12 && tdb.time >= M.t) return M.p; // (llegir-la recalcula la pàgina: es recorda un moment)
  const fx = $("tdb-fx"), r = n.getBoundingClientRect(), m = fx.getScreenCTM();
  if (!m || !r.width && !r.height) return null;
  const q = new DOMPoint(r.x + r.width / 2, r.y + r.height / 2).matrixTransform(m.inverse()); n.tdbPos = { t: tdb.time, p: [q.x, q.y] }; return n.tdbPos.p;
}
// Gir complet d'un dibuix de perfil que mira a l'esquerra cap a un angle (graus, 0 = dreta): apunta el cap cap allà i, si
// mira cap a l'esquerra, no queda de panxa amunt (la Gamba pistola i el Tauró balena)
const tdbTurnTo = a => `rotate(${a.toFixed(1)}deg) scale(-1, ${Math.abs(a) > 90 ? -1 : 1})`;
// de coordenades de la vista a les del combat (al revés que tdbS)
const tdbUnS = (sx, sy) => tdb.portrait ? [sy, 900 - sx] : [sx, sy];
// Tauró balena: es gira cap a la presa, obri la boca ampla i xucla. Davant de la boca es fa un
// remolí d'aigua que estira cap endins; les que xucla reben mal i s'acosten; les menudes fluixes se les empassa: la
// distracció de veritat ix del camí i vola girant i encongint-se fins a la boca (e.suck). Especial «glup»: més i més fàcil
function tdbFilter(t, dt) {
  const D = TD_DEFENDERS[t.id], F = D.filter;
  if ((t.cd -= dt) > 0) return;
  const [tx, ty] = tdbTPos(t), dist = e => tdbDistTo(e, tx, ty);
  const near = tdb.enemies.filter(e => !e.suck && tdbCanHit(e, t) && dist(e) <= t.stats.range).sort((a, b) => dist(a) - dist(b));
  if (!near.length) { t.cd = 0; return; }
  t.cd = 1 / t.stats.rate; t.shots = (t.shots || 0) + 1;
  const S = D.special, big = S && t.shots % S.every === 0, n = big ? S.n : F.n, sw = (big ? S.swallow : F.swallow) * Math.min(1.5, t.stats.ability);
  const prey = near.slice(0, n), [hx, hy] = tdbS(tx, ty), cx = prey.reduce((a, e) => a + tdbS(...tdbPos(e))[0], 0) / prey.length, cy = prey.reduce((a, e) => a + tdbS(...tdbPos(e))[1], 0) / prey.length;
  // es gira: el dibuix (de perfil) mira a l'esquerra; ara, cap al costat de les preses, i s'inclina cap a elles
  const ang = Math.atan2(cy - (hy - 40), cx - hx) * 180 / Math.PI;
  const sh = t.svg?.querySelector(".shark"); if (sh) sh.style.transform = tdbTurnTo(ang);
  tdbRestart(t.svg, big ? "glup" : "gulp", "gulp", "glup", "chew");
  (tdb.later ||= []).push({ at: tdb.time + 0.35, fn: () => {
    const mouth = t.svg?.querySelector(".mouth"), [mx, my] = (mouth && tdbElPos(mouth)) || [hx - 40, hy - 40];
    // el remolí davant de la boca, mirant cap a les preses
    const vx = el("g", { class: `tdb-vortex${big ? " big" : ""}`, transform: `translate(${mx.toFixed(1)} ${my.toFixed(1)}) rotate(${ang.toFixed(1)})` }, $("tdb-fx"));
    const L = Math.min(260, Math.hypot(cx - mx, cy - my) + 40), W = big ? 120 : 80;
    vx.innerHTML = `<path d="M0 -8 L${L} ${-W} Q${L + 30} 0 ${L} ${W} L0 8 Z" class="vx-cone"/>` +
      Array.from({ length: big ? 7 : 5 }, (_, i) => { const x = L * (0.2 + i * 0.14), w = Math.max(10, W * (x / L) * 0.85); return `<ellipse cx="${x.toFixed(0)}" rx="${(w * 0.3).toFixed(0)}" ry="${w.toFixed(0)}" class="vx-ring" style="animation-delay:calc(${(-i * 0.12).toFixed(2)}s / var(--tv, 1))"/>`; }).join("") +
      Array.from({ length: big ? 16 : 10 }, (_, i) => `<circle cx="${(L * (0.3 + (i * 37 % 70) / 100)).toFixed(0)}" cy="${(((i * 53) % 100) / 50 - 1) * W * 0.8}" r="${2 + i % 3}" class="vx-plk" style="animation-delay:calc(${(i * 0.05).toFixed(2)}s / var(--tv, 1))"/>`).join("");
    tdbT(() => vx.remove(), 1100);
    let ate = 0;
    for (const e of prey) {
      if (e.hp <= 0 || e.suck) continue;
      const small = !e.def.boss && !e.def.giant;
      if (small && (e.hp - t.stats.dmg * (1 + e.vuln)) / e.maxHp < sw) { // se l'empassa: la distracció vola fins a la boca
        const from = tdbPos(e), to = tdbUnS(mx, my), c = [(from[0] + to[0]) / 2 + (to[1] - from[1]) * 0.35, (from[1] + to[1]) / 2 - (to[0] - from[0]) * 0.35];
        e.suck = { t, from, to, c, left: 0.8, total: 0.8 }; e.el?.classList.add("sucking"); ate++;
      } else {
        e.dist = Math.max(0, e.dist - F.pull); tdbDamage(e, t.stats.dmg * (big ? 1.5 : 1), t, big);
        tdbRestart(e.el, "sucked");
      }
    }
    if (ate) tdbT(() => { tdbRestart(t.svg, "chew"); tdbNumber(mx, my - 30, ate > 1 ? `🦈 glup ×${ate}!` : "🦈 glup!", "#7fd4ff", true); }, 800);
    if (big) tdbNumber(hx, hy - 120, "🦈 GLOP!", "#7fd4ff", true);
  } });
}
// Biorock: descarrega a totes les de l'abast alhora (un llamp des de l'estructura a cada una); com més descàrregues, més
// calç i més mal (--calc). Especial «calcifica»: les deixa cobertes de calç, parades
function tdbBiorock(t, dt) {
  const D = TD_DEFENDERS[t.id], B = D.biorock;
  if ((t.cd -= dt) > 0) return;
  const [tx, ty] = tdbTPos(t), all = tdb.enemies.filter(e => tdbCanHit(e, t) && tdbDistTo(e, tx, ty) <= t.stats.range);
  if (!all.length) { t.cd = 0; return; }
  t.cd = 1 / t.stats.rate; t.shots = (t.shots || 0) + 1;
  const calc = Math.min(B.max, Math.floor(t.shots / B.per) * B.step); t.svg?.style.setProperty("--calc", (calc / B.max).toFixed(2));
  const S = D.special, cal = S && t.shots % S.every === 0, [hx, hy] = tdbS(tx, ty - 50);
  tdbRestart(t.svg, "zap");
  for (const e of all) {
    const [ex, ey] = tdbS(...tdbPos(e)); tdbBolt([hx, hy], [ex, ey - e.size * 0.45], cal ? "#f4f6f8" : "#7fd4ff");
    tdbDamage(e, t.stats.dmg * (1 + calc) * (cal ? S.mult : 1), t, cal);
    if (cal) { e.stunT = Math.max(e.stunT, S.stun * Math.min(1.5, t.stats.ability)); tdbRestart(e.el, "calcified"); tdbT(() => e.el?.classList.remove("calcified"), S.stun * 1000); }
  }
  if (cal) tdbNumber(hx, hy - 60, "🪸 calcifica!", "#f4f6f8", true);
}
// Santuari de cetacis: la mare canta i el cant fa una ona que frena i pega a totes les de l'abast. Especial «balenes»
function tdbSong(t, dt) {
  const D = TD_DEFENDERS[t.id], S = D.song;
  if ((t.cd -= dt) > 0) return;
  const [tx, ty] = tdbTPos(t), all = tdb.enemies.filter(e => tdbSeeable(e) && tdbDistTo(e, tx, ty) <= t.stats.range);
  if (!all.length) { t.cd = 0; return; }
  t.cd = 1 / t.stats.rate; t.shots = (t.shots || 0) + 1;
  const [hx, hy] = tdbS(tx, ty - 40), rs = Math.abs(tdbS(tx + t.stats.range, ty)[0] - tdbS(tx, ty)[0]) || t.stats.range;
  tdbRestart(t.svg, "sing");
  const g = el("g", { class: "tdb-song", transform: `translate(${hx.toFixed(1)} ${hy.toFixed(1)})` }, $("tdb-fx"));
  // el cant de la balena: anells d'ona de so que s'eixamplen fins a l'abast, i les notes (com abans del rework: ho va demanar l'usuari, 07/12)
  g.innerHTML = [0, 1, 2].map(i => `<circle r="${rs}" style="animation-delay:calc(${i * 0.18}s / var(--tv, 1))"/>`).join("") + [0, 1, 2, 3].map(i => `<text class="note" x="${-30 + i * 20}" y="-20" style="animation-delay:calc(${i * 0.15}s / var(--tv, 1))">${i % 2 ? "♪" : "♫"}</text>`).join("");
  tdbT(() => g.remove(), 1500);
  for (const e of all) { tdbSlow(e, S.slow, S.dur * Math.min(1.5, t.stats.ability)); tdbDamage(e, t.stats.dmg, t, false); }
  if (D.special && t.shots % D.special.every === 0) tdbWhales(t, D.special);
}
// la migració: una balena geperuda passa per tot el camí, del cristall a l'entrada, i fa recular i pega a les que troba
function tdbWhales(t, s) {
  const ab = Math.min(1.5, t.stats.ability);
  for (const P of tdb.paths) {
    const g = el("g", { class: "tdb-whale" }, $("tdb-fx")), hit = new Set(); g.innerHTML = `<g class="wh-in">${TD_ART.santuari.whale}</g>`;
    let d = P.total;
    const step = () => {
      if (!g.isConnected) return;
      d -= s.speed * 0.033;
      if (d <= 0 || !tdb.enemies) { g.classList.add("out"); tdbT(() => g.remove(), 500); return; }
      const [x, y] = P.at(d), [x2, y2] = P.at(Math.max(0, d - 8)), [sx, sy] = tdbS(x, y), [sx2, sy2] = tdbS(x2, y2), a = Math.atan2(sy2 - sy, sx2 - sx) * 180 / Math.PI;
      g.setAttribute("transform", `translate(${sx.toFixed(1)} ${(sy - 20).toFixed(1)}) rotate(${a.toFixed(1)}) scale(-1, ${Math.abs(a) > 90 ? -1 : 1})`);
      for (const e of tdb.enemies) if (e.hp > 0 && !hit.has(e) && tdbSeeable(e) && tdbDistTo(e, x, y) <= s.width) {
        hit.add(e); e.dist = Math.max(0, e.dist - s.push * ab); tdbDamage(e, t.stats.dmg * s.mult, t, true); const [ex, ey] = tdbS(...tdbPos(e)); tdbBurst("tide", ex, ey - 20, 40, "#7fd4ff"); }
      (tdb.later ||= []).push({ at: tdb.time + 0.033, fn: step });
    };
    step();
  }
  const [hx, hy] = tdbS(...tdbTPos(t)); tdbNumber(hx, hy - 120, "🐋 migració!", "#7fd4ff", true);
}
// Escórpora: ix del forat i va al punt del camí més pròxim, s'hi gita (camuflada) i punxa el que li passa per damunt
function tdbLurk(t, dt) {
  const D = TD_DEFENDERS[t.id], T = D.trap, home = tdb.world.slots[t.slot];
  if (!t.w) { let best = null; for (const P of tdb.paths) for (let d = 0; d <= P.total; d += 10) { const q = P.at(d), r = Math.hypot(q[0] - home[0], q[1] - home[1]); if (!best || r < best.r) best = { r, q }; }
    t.w = { x: home[0], y: home[1] + 20, face: 1, to: best && best.r <= t.stats.range + 40 ? best.q : [home[0], home[1] + 20] }; }
  const w = t.w, [gx, gy] = w.to, dx = gx - w.x, dy = gy - w.y, L = Math.hypot(dx, dy);
  if (L > 1) { const k = Math.min(1, T.speed * dt / L); w.x += dx * k; w.y += dy * k; t.svg?.classList.add("go"); return; }
  t.svg?.classList.remove("go");
  const ab = Math.min(1.5, t.stats.ability);
  for (const e of tdb.enemies) {
    if (e.hp <= 0 || e.convertT || tdbDistTo(e, w.x, w.y) > T.radius) continue;
    e.trapT ||= {};
    if ((e.trapT[t.uid] || 0) > tdb.time) continue;
    e.trapT[t.uid] = tdb.time + 1 / t.stats.rate;
    let dmg = t.stats.dmg; e.trapped ||= new Set();
    if (!e.trapped.has(t.uid)) { e.trapped.add(t.uid); dmg *= T.first; }
    if (e.dark) dmg *= T.dark;
    tdbDamage(e, dmg, t, dmg > t.stats.dmg * 1.5);
    e.dot = Math.max(e.dotT > 0 ? e.dot : 0, t.stats.dmg * T.poison.dps * ab); e.dotT = Math.max(e.dotT, T.poison.dur); e.poison = true; e.dotEl = "ombra";
    tdbRestart(t.svg, "sting");
    const [ex, ey] = tdbS(...tdbPos(e)); tdbBurst("spike", ex, ey - 6, 26, "#ff9a7a");
  }
}
// Gamba pistola: l'ona de cavitació, una filera de bombolles que esclaten una darrere l'altra cap a on mira
function tdbCavitation(t, s, target) {
  const [tx, ty] = tdbTPos(t), [ex, ey] = target ? tdbPos(target) : [tx - 100, ty], a = Math.atan2(ey - ty, ex - tx), len = t.stats.range * s.len, ab = Math.min(1.5, t.stats.ability);
  tdbRestart(t.svg, "cav");
  const hit = new Set(), n = 9;
  for (let i = 1; i <= n; i++) (tdb.later ||= []).push({ at: tdb.time + i * 0.06, fn: () => {
    const x = tx + Math.cos(a) * len * i / n, y = ty + Math.sin(a) * len * i / n, [sx, sy] = tdbS(x, y);
    tdbBurst("cavit", sx, sy, s.width, "#bff4ff"); tdbFlashAt(x, y, 80, 0.3);
    for (const e of tdb.enemies) if (e.hp > 0 && !hit.has(e) && tdbSeeable(e) && tdbDistTo(e, x, y) <= s.width) {
      hit.add(e); tdbDamage(e, t.stats.dmg * s.mult, t, true); e.stunT = Math.max(e.stunT, s.stun * ab); }
  } });
  const [hx, hy] = tdbS(tx, ty); tdbNumber(hx, hy - 110, "💥 cavitació!", "#bff4ff", true);
}
// ROV Nereida (rework 07/12, «patrulla amb focus»): ix de la gàbia al camí i hi va i ve sense parar (tram de `reach`
// cap a l'entrada), a poc a poc. Ataca amb la llum: cada 1/rate s, un esclat del focus que pega a totes les que té dins
// del con (×`patrol.hit`). La pinça només per a l'especial: cada `special.every` esclats, la pròxima que tinga dins del
// con i a l'abast del braç: es para, estira el braç (`w.armP`, tdbRovArm), l'agafa i l'arrossega enrere pel camí
// (`special.push`, a poc a poc), i en deixar-la, parada i el cop fort (tdbGrab). Sense distraccions, torna i descansa
// (focus apagat). w = { mode, x, y, P, d0, d, dir, ang, face, armP, grip, hitT, wantGrab }
const tdbRovCone = (t, w) => { const C = TD_DEFENDERS[t.id].light.cone, lk = 1 + (typeof tdArtBonus === "function" ? tdArtBonus("light") : 0), a = w.ang || 0;
  return [w.x + Math.cos(a) * 26, w.y - 20 + Math.sin(a) * 26, 0, { a, half: C.half, len: C.len * lk }]; };
// els trams de camí dins de l'abast del ROV (des de la gàbia): per cada camí, els trossos seguits a menys de l'abast;
// de cada un, el punt més pròxim a la gàbia (d0) i els extrems (lo, hi). Els trams repetits (camins que comparteixen
// traçat) només una vegada
function tdbRovStretches(t) {
  const home = tdb.world.slots[t.slot], R = t.stats.range * 1.25, out = [];
  for (const P of tdb.paths) { let cur = null;
    for (let d = 0; d <= P.total + 12; d += 12) { const q = P.at(Math.min(d, P.total)), r = Math.hypot(q[0] - home[0], q[1] - home[1]), inside = d <= P.total && r <= R;
      if (inside) { if (!cur) cur = { P, lo: d, hi: d, d0: d, r }; cur.hi = d; if (r < cur.r) { cur.r = r; cur.d0 = d; } }
      else if (cur) { const [x, y] = P.at(cur.d0); if (!out.some(o => Math.hypot(...o.P.at(o.d0).map((v, k) => v - [x, y][k])) < 40)) out.push(cur); cur = null; } } }
  return out;
}
function tdbRovPatrol(t, dt) {
  const D = TD_DEFENDERS[t.id], W = D.walker, R = D.patrol, S = D.special, home = tdb.world.slots[t.slot];
  const w = t.w ||= { mode: "rest", x: home[0], y: home[1] + 20, rest: 0.5, face: 1, ang: 0, armP: 0, hitT: 0.5 };
  const sp = W.speed * Math.min(1.4, t.stats.ability), ab = Math.min(1.4, t.stats.ability);
  const turn = (a, k) => { const dA = ((a - w.ang) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI; w.ang += dA * Math.min(1, k * dt); w.face = Math.cos(w.ang) < 0 ? -1 : 1; };
  const moveTo = (tx, ty) => { const dx = tx - w.x, dy = ty - w.y, L = Math.hypot(dx, dy), k = Math.min(1, sp * dt / (L || 1)); if (L > 1) turn(Math.atan2(dy, dx), 10); w.x += dx * k; w.y += dy * k; return L <= sp * dt; };
  const alive = tdb.enemies.some(e => e.hp > 0);
  w.armP = Math.max(0, Math.min(1, w.armP + (w.mode === "grip" ? 1 : -1) * dt / 0.22));
  t.svg?.classList.toggle("eat", w.mode === "rest"); t.svg?.classList.toggle("go", w.mode !== "rest"); t.svg?.classList.toggle("arm", w.armP > 0);
  // (08/12) pot patrullar per qualsevol tram de camí del seu abast (dalt, baix, als costats): tdbRovStretches; tria el
  // que té més distraccions (i, si no n'hi ha, el que no va visitar l'última vegada)
  const pick = () => { const St = tdbRovStretches(t); if (!St.length) return null;
    const n = S2 => tdb.enemies.filter(e => e.hp > 0 && tdbP(e) === S2.P && e.dist >= S2.lo && e.dist <= S2.hi).length;
    return St.map((S2, i) => [S2, n(S2) * 10 - (i === w.lastSt ? 1 : 0) - S2.r / 1000, i]).sort((a, b) => b[1] - a[1])[0]; };
  if (w.mode === "rest") {
    if ((w.rest -= dt) > 0 || !alive) return;
    const p = pick(); if (!p) return; const [S2, , i] = p;
    Object.assign(w, { mode: "out", P: S2.P, d0: S2.d0, d: S2.d0, lo: S2.lo, hi: S2.hi, dir: -1, lastSt: i, idle: 0 });
  }
  if (w.mode === "out" && moveTo(...w.P.at(w.d0))) w.mode = "patrol";
  if (w.mode === "home") { if (moveTo(home[0], home[1] + 20)) { w.mode = "rest"; w.rest = W.rest; } return; }
  if (w.mode === "patrol") {
    if (!alive) { w.mode = "home"; return; }
    const lo = Math.max(w.lo ?? 0, w.d0 - R.reach * ab), hi = Math.min(w.hi ?? w.d0, w.d0 + R.reach * ab);
    w.d += w.dir * sp * dt;
    if (w.d <= lo) { w.d = lo; w.dir = 1; } else if (w.d >= hi) { w.d = hi; w.dir = -1; }
    const [nx, ny] = w.P.at(w.d); if (Math.hypot(nx - w.x, ny - w.y) > 0.3) turn(Math.atan2(ny - w.y, nx - w.x), 8); w.x = nx; w.y = ny;
    const cone = tdbRovCone(t, w), lit = tdb.enemies.filter(o => o.hp > 0 && !o.suck && tdbSeeable(o) && tdbInLight(cone, ...tdbPos(o)));
    // si fa estona que no troba res en este tram i n'hi ha en un altre, se'n va a l'altre
    w.idle = lit.length ? 0 : (w.idle || 0) + dt;
    if (w.idle > 2.5) { const p = pick(); if (p && p[1] >= 10 && !(p[0].P === w.P && p[0].d0 === w.d0)) { const [S2, , i] = p; Object.assign(w, { mode: "out", P: S2.P, d0: S2.d0, d: S2.d0, lo: S2.lo, hi: S2.hi, dir: -1, lastSt: i, idle: 0 }); } else w.idle = 0; }
    // l'esclat del focus: pega a totes les del con
    if ((w.hitT -= dt) <= 0 && lit.length) {
      w.hitT = 1 / t.stats.rate;
      // (07/12) com a molt `patrol.max`, les més pròximes al focus (abans, totes les del con: pegava massa)
      for (const o of [...lit].sort((a, b) => tdbDistTo(a, w.x, w.y) - tdbDistTo(b, w.x, w.y)).slice(0, R.max)) tdbDamage(o, t.stats.dmg * R.hit, t);
      tdbRovFlash(t, cone); t.shots++;
      if (S && t.shots % S.every === 0) w.wantGrab = true;
    }
    // la pinça (l'especial): la del con més pròxima a l'abast del braç
    if (w.wantGrab) {
      const e = lit.filter(o => tdbDistTo(o, w.x, w.y) <= R.arm * ab).sort((a, b) => tdbDistTo(a, w.x, w.y) - tdbDistTo(b, w.x, w.y))[0];
      if (e) { w.mode = "grip"; w.wantGrab = false; w.grip = { e, pulled: 0, hold: 0 }; }
    }
  }
  if (w.mode === "grip") {
    const g = w.grip, e = g.e, [ex, ey] = tdbPos(e), want = S.push * ab;
    turn(Math.atan2(ey - w.y, ex - w.x), 12);
    if (e.hp > 0 && w.armP >= 1) { // agafada: l'arrossega enrere a poc a poc (0,7 s) i la té quieta
      const dd = Math.min(want - g.pulled, want / 0.7 * dt); e.dist = Math.max(0, e.dist - dd); g.pulled += dd;
      e.gripUntil = tdb.time + 0.15; e.gripSlow = 0;
    }
    if (e.hp <= 0 || g.pulled >= want - 0.5 || (g.hold += dt) > 2) {
      if (e.hp > 0) { w.pulledE = e; tdbSpecial(t, e); w.pulledE = null; }
      w.mode = "patrol"; w.grip = null;
    }
  }
}
// l'esclat del focus del ROV: el con s'encén un moment (per damunt de la foscor)
function tdbRovFlash(t, [x, y, , B]) {
  const [sx, sy] = tdbS(x, y), n = 8, pt = a => tdbS(x + Math.cos(a) * B.len, y + Math.sin(a) * B.len).map(v => (v).toFixed(0)).join(" ");
  const g = el("path", { class: "tdb-rov-flash", d: `M${sx.toFixed(0)} ${sy.toFixed(0)} ${Array.from({ length: n + 1 }, (_, k) => "L" + pt(B.a - B.half + 2 * B.half * k / n)).join(" ")} Z` }, $("tdb-fx"));
  tdbT(() => g.remove(), 380);
}
// especial del ROV: l'estreta acaba amb una estirada: la porta enrere pel camí, la deixa parada i li fa mal fort
function tdbGrab(t, s, target) {
  const [rx, ry] = t.w ? [t.w.x, t.w.y] : tdbTPos(t), ab = Math.min(1.5, t.stats.ability);
  const e = target?.hp > 0 ? target : tdb.enemies.filter(o => tdbVisible(o) && tdbDistTo(o, rx, ry) <= s.radius).sort((a, b) => b.hp - a.hp)[0];
  if (!e) return;
  const [ex, ey] = tdbS(...tdbPos(e));
  if (t.w?.pulledE !== e) e.dist = Math.max(0, e.dist - s.push * ab); // (si el ROV ja l'ha arrossegada amb el braç, no)
  e.stunT = Math.max(e.stunT, s.stun * ab);
  tdbDamage(e, t.stats.dmg * s.mult, t, true);
  tdbRestart(t.svg, "grab");
  tdbNumber(ex, ey - e.size - 24, "🦾 estirada!", "#ffd23f", true);
}

// Estació de neteja (08/12, en lloc del Corredor biològic): el peix netejador (c.cl) va d'una criatura a una altra
// (la que fa més temps que no ha netejat; les que no ataquen, no), s'hi queda `clean.work` s netejant i la deixa a
// tope (o.cleanUntil: +clean.dmg de mal a tdbAuraMult i +clean.rate de cadència al bucle) `clean.dur` s; torna a casa si no
// hi ha ningú. Cada special.every netejades, la neteja total (totes alhora). El peix es dibuixa a tdbCleanerDraw.
// (Marc, 28/12) van a TOTES les del mapa que fan mal: abans es deixaven les de fora de l'abast (a molts mapes, més de la meitat) i les que no tiren (el Riu renaturalitzat, la
// Reserva de la fosa…). Només es queden fora les que també netegen i les que no fan gens de mal (la Boia de reserva marina), que no hi guanyen res.
const tdbNetejable = (t, o) => o !== t && TD_DEFENDERS[o.id].role !== "cleaner" && o.stats.dmg > 0;
function tdbCleaner(t, dt) {
  // (08/12) dos netejadors: el peix i la gamba (més lenta), cadascun amb el seu estat; no van mai a la mateixa criatura
  const home = tdb.world.slots[t.slot];
  t.cls ||= [{ kind: "fish", x: home[0], y: home[1] - 30, mode: "home", work: 0, o: null, k: 1 }, { kind: "shrimp", x: home[0] - 14, y: home[1] - 40, mode: "home", work: 0, o: null, k: 0.7, rest: 0.6 }];
  for (const c of t.cls) tdbCleanerOne(t, c, dt);
}
function tdbCleanerOne(t, c, dt) {
  const D = TD_DEFENDERS[t.id], C = D.clean, home = tdb.world.slots[t.slot], ab = Math.min(1.5, t.stats.ability), hx = home[0] - (c.kind === "shrimp" ? 14 : 0), hy = home[1] - (c.kind === "shrimp" ? 40 : 30);
  const sp = C.speed * c.k * Math.min(1.4, ab), go = (tx, ty) => { const dx = tx - c.x, dy = ty - c.y, L = Math.hypot(dx, dy), k = Math.min(1, sp * dt / (L || 1)); c.x += dx * k; c.y += dy * k; c.face = dx < -1 ? -1 : dx > 1 ? 1 : c.face; return L <= sp * dt + 0.5; };
  const busy = tdb.waveRunning || tdb.demo;
  if (c.mode === "back") { if (go(hx, hy)) { c.mode = "home"; c.rest = 0.8; } return; } // (torna a la roca i descansa un moment)
  // d'una a l'altra sense passar per casa (Marc, 28/12: tornant cada vegada, als mapes grans n'hi havia que no els tocava mai); si no en queda cap, a la roca
  if (c.mode === "home" || c.mode === "wait") {
    if (c.mode === "home") go(hx, hy); else if (!busy) { c.mode = "back"; return; }
    if (!busy || (c.rest = (c.rest || 0) - dt) > 0) return;
    const taken = t.cls.filter(o => o !== c && (o.mode === "go" || o.mode === "work")).map(o => o.o);
    const cand = Object.values(tdb.towers).filter(o => tdbNetejable(t, o) && !taken.includes(o) && tdbCleansOf(o).length < TD_CLEAN_MAX).sort((a, b) => tdbCleansOf(a).length - tdbCleansOf(b).length || (a.cleanAt || 0) - (b.cleanAt || 0));
    // (la Clínica: la gamba també hi va, encara que el peix ja hi siga)
    const o = cand[0] || (D.cure && c.kind === "shrimp" && Object.values(tdb.towers).find(o => tdbNetejable(t, o) && taken.includes(o) && !(o.protectUntil > tdb.time + 2)));
    if (!o) { if (c.mode === "wait") c.mode = "back"; return; }
    c.o = o; c.mode = "go"; c.side = tdbTPos(o)[0] < c.x ? -1 : 1; // (per quin costat s'hi arrima, decidit d'entrada: abans el canviava pel camí i, si havia d'anar recte amunt o avall, no hi arribava mai)
  }
  if (c.mode === "go") { if (!tdb.towers[c.o.slot] || tdb.towers[c.o.slot] !== c.o) { c.mode = "back"; return; }
    const [ox, oy] = tdbTPos(c.o); if (go(ox + (c.kind === "shrimp" ? 16 : -18) * c.side, oy - (c.kind === "shrimp" ? 14 : 34))) { c.mode = "work"; c.work = C.work; } }
  if (c.mode === "work") {
    if ((c.work -= dt) > 0) return;
    const o = c.o, n = tdbCleanAdd(o, t, C.dur * ab); tdbCure(t, o);
    const [sx, sy] = tdbS(...tdbTPos(o)); tdbBurst("spawn", sx, sy - 30, 26, "#7ff0ff"); tdbNumber(sx, sy - 70, n > 1 ? `✨ neta ×${n}` : "✨ neta!", "#9ff4ff");
    t.shots = (t.shots || 0) + 1;
    if (D.special && t.shots % D.special.every === 0) tdbSpecial(t, null);
    c.mode = "wait"; c.rest = 0.8;
  }
}
// la Clínica de l'escull (MH, evolució de l'Estació): a més de netejar, cura (lleva el que frena: adormida, enxarxada,
// tacada, el fred de la marea) i protegeix `cure.protect` s (t.protectUntil: el bucle no deixa que en tinga cap)
function tdbCure(t, o) {
  const K = TD_DEFENDERS[t.id].cure; if (!K) return;
  const bad = o.sleepT > 0 || o.lagT > 0 || tdbTideMult(o) < 1;
  o.sleepT = 0; o.lagT = 0; o.netT = 0; o.el?.classList.remove("netted", "inked", "lured", "stained", "tvstatic");
  o.protectUntil = Math.max(o.protectUntil || 0, tdb.time + K.protect * Math.min(1.5, t.stats.ability));
  if (bad) { const [sx, sy] = tdbS(...tdbTPos(o)); tdbNumber(sx, sy - 92, "💧 curada!", "#bfffe0"); }
}
// el peix netejador (allargat, blau amb la ratlla negra) i la gamba (ratlles roges i blanques, antenes llargues), quan són fora
const TD_CLEANER_SVG = {
  fish: `<path d="M-11 0 C-6 -5 6 -5 11 0 C6 5 -6 5 -11 0 Z" fill="#7fc8ff" stroke="#0a1626" stroke-width="1"/><path d="M-9 0 H10" stroke="#0a1626" stroke-width="2.2" stroke-linecap="round"/><path d="M-11 0 L-16 -4 L-15 0 L-16 4 Z" fill="#7fc8ff" stroke="#0a1626" stroke-width="0.8"/><circle cx="7" cy="-1.2" r="1" fill="#0a1626"/>`,
  shrimp: `<path d="M-10 1 C-7 -4 3 -6 9 -1 C10 1 10 2 8 3 C1 6 -7 6 -10 1 Z" fill="#ff5a4a" stroke="#ffd0c8" stroke-width="0.8"/>${[-6, -2, 2, 5].map(x => `<path d="M${x} -3.5 C${x + 1} 0 ${x + 1} 3 ${x} 5" stroke="#fff4f0" stroke-width="1.2" fill="none"/>`).join("")}<path d="M-10 1 L-14 -2 L-13 2 L-15 5 Z" fill="#ff5a4a"/><path d="M9 -1 C16 -9 20 -17 19 -27 M8 0 C17 -5 24 -11 27 -21" stroke="#fff" stroke-width="0.7" fill="none"/><circle cx="6.5" cy="-2" r="0.9" fill="#0a1220"/>`,
};
function tdbCleanerDraw(t) {
  if (!t.cls) return;
  t.clEls ||= {};
  for (const c of t.cls) {
    let g = t.clEls[c.kind]; if (!g?.isConnected) { g = t.clEls[c.kind] = el("g", { class: "tdb-cleanfish" }, $("tdb-fx")); g.innerHTML = (TD_DEFENDERS[t.id].bugs ? TD_CLEANER_BUGS : TD_CLEANER_SVG)[c.kind]; } // (la Farmàcia: marietes i abelles)
    const [sx, sy] = tdbS(c.x, c.y), wig = c.mode === "work" ? Math.sin(tdb.time * (c.kind === "shrimp" ? 18 : 30)) * (c.kind === "shrimp" ? 2 : 4) : 0;
    g.style.display = c.mode === "home" ? "none" : ""; // (a casa es veu al dibuix de la roca)
    g.setAttribute("transform", `translate(${(sx + wig).toFixed(1)} ${sy.toFixed(1)}) scale(${(c.face || 1) * 1.3} 1.3)`);
    t.svg?.classList.toggle(c.kind === "fish" ? "out" : "out2", c.mode !== "home");
  }
}
