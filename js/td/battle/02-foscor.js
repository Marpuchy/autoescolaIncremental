// ===== ESTUDI: COMBAT · la foscor de l'Abisme (trams foscos, llums, penombra) (un tros de js/td/battle/: l'ordre dels <script> importa) =====
// ---------------------------------------------------------------- la foscor de l'Abisme
// Des del món 3 de l'Abisme, alguns trams del camí són a fosques: les distraccions que hi passen s'amaguen (no es veuen
// i no s'hi pot disparar) llevat que les il·lumine una criatura de llum (la Medusa de Taylor, la Boia de reserva, la
// Tremolosa en pegar, l'ona del Kraken, les formes abissals de llum). El Catxalot les troba igualment amb el sonar, i el
// Leviatan (ombra) les veu i els pega més fort. Els trams: TD_DARK_PLAN (fraccions del camí, segons el món)
const TD_DARK_PLAN = { 3: [[0.2, 0.45], [0.6, 0.85]], 4: [[0.24, 0.4], [0.58, 0.76]], 5: [[0, 1]], // (5: les Xemeneies, tot a fosques)
  6: [[0, 1]] }; // (6: el Remolí, també tot a fosques)
// el que afig el tros nou de l'onada 50 al principi del camí: les fumaroles, la foscor i la bioluminescència es
// compten sobre el camí de base
const tdbExtOff = () => { const W = tdb.world, B = W.base || W; return W === B || !W.path || !B.path ? 0 : tdbPath(W.path).total - tdbPath(B.path).total; };
const tdbBaseLen = () => { const B = tdb.world.base || tdb.world; return B.path ? tdbPath(B.path).total : tdb.paths[0].total; };
function tdbDarkRanges() {
  const w = tdb.world.base || tdb.world, n = w.id % 100;
  const plan = w.demoDark || (TD_MODE_PLANET[w.mode] === "abisme" && TD_DARK_PLAN[n]); // (als mons 3-6 de l'Abisme; a la demostració, només
  if (!plan) return null;                                                 //  si la criatura té a veure amb la llum o la foscor)
  const off = TD_MODE_PLANET[w.mode] === "abisme" && !w.demoDark ? tdbExtOff() : 0; // (a l'Abisme, sobre el camí de base)
  return tdb.paths.map(P => plan.map(([a, b]) => off ? [off + a * tdbBaseLen(), off + b * tdbBaseLen()] : [a * P.total, b * P.total]));
}
// ---- Representació gràfica de la foscor i de la llum: TRETA (07/12). Marc la vol refer pas a pas, des de zero.
// Lògica: tdbLightSources (el que fa llum, igual per a dibuixar i per a destapar), tdbDarkUpdate (qui està a fosques, classe
// .in-dark sense cap estil), l'Apagada, la Marea negra… Ací només queda la neu marina de fons (no és llum).
function tdbDarkDraw() {
  const layer = $("tdb-dark"); if (!layer) return;
  layer.innerHTML = ""; $("tdb-snow")?.replaceChildren();
  tdb.dark = tdbDarkRanges();
  const bg = tdbBgSvg(); bg.classList.toggle("fosc", !!tdb.dark); bg[tdb.dark ? "pauseAnimations" : "unpauseAnimations"]?.(); // (davall de la penombra, el moviment del fons quasi no es veia i obligava a repintar tot el mapa)
  { const cv = $("tdb-shade"); if (cv) cv.hidden = !tdb.dark; }
  if (!tdb.dark) return;
  tdbAmbientDraw();
  tdb.reefRays = !!(tdb.world.base || tdb.world).abyss && tdBase(tdb.world.mode) === "forestal"; // (els raigs de la Cúpula fan clarianes)
  tdbNatureLights(); // (pas 4, 08/12: als mons 3, els raigs que cauen i el plàncton)
  tdb.lightsAt = 0; tdbLightsDraw(true); // (les llums ja, abans de començar l'onada)
  tdbRockyDraw(); tdbVentDraw(); // (08/12: #tdb-dark s'acaba de buidar: hi tornen el sofre i les brases de les fumaroles)
}
// Pas 4 (08/12), només als mons 3 de l'Abisme (l'Estació i la Fosa):
// · Raigs de llum natural FIXOS, tres dels quatre d'abans del rework (TD_REEF_RAYS, 03-fons; sense el de la dreta): cauen de dalt del mapa una
//   mica inclinats i s'eixamplen cap avall. Cada un és un feix [x, y, 0, B] amb el vèrtex molt amunt (on l'amplària seria 0)
//   i B.fade alt (ple fins quasi baix): es dibuixa i destapa igual que les altres llums. Sobre el mapa, no la pantalla: en
//   vertical la llum entra pel costat, però es juga igual en les dues orientacions.
// · Plàncton (on no arriben els raigs: tdbNatureLights tria els trams): motetes que, cada PLK.every s (cada tram desfasat), s'encenen PLK.on s i
//   il·luminen el tram sencer (cercles al llarg; la classe .on de cada tram, a #tdb-dark).
const TD_NAT_RAYS = { 3: true, 4: true }, TD_PLANKTON = { 3: true, 4: true }, PLK = { every: 6, on: 1.8, r: 75, n: 3, len: 180 };
function tdbNatureLights() {
  tdb.natRays = []; tdb.plankton = [];
  const w = tdb.world.base || tdb.world, n = w.id % 100; if (!tdb.dark || TD_MODE_PLANET[w.mode] !== "abisme" || w.demoDark) return;
  const off = tdbExtOff(), BL = tdbBaseLen();
  if (TD_NAT_RAYS[n]) for (const x of TD_REEF_RAYS.slice(0, 3)) { // (08/12: sense el de la dreta) // (amplària 120 a y = -200 que creix 60 cada 1300; el centre es desplaça 140 cada 1300)
    const ax = x - 140, ay = -1500, bx = x + 140 * (3300 / 1300), by = 1800, len = Math.hypot(bx - ax, by - ay);
    tdb.natRays.push([ax, ay, 0, { a: Math.atan2(by - ay, bx - ax), half: Math.atan(60 / 1300), len, fade: 0.9 }]); }
  // el plàncton, només on els raigs no hi arriben: els trams del camí a fosques més llargs (com a molt PLK.n, els més
  // separats entre ells), i al mig de cada un un tros de PLK.len
  if (TD_PLANKTON[n]) for (const P of tdb.paths) {
    const runs = []; let st = null;
    for (let d = off; d <= P.total; d += 10) { const [x, y] = P.at(d), lit = tdb.natRays.some(l => tdbInLight(l, x, y));
      if (!lit && st == null) st = d; if ((lit || d + 10 > P.total) && st != null) { if (d - st >= PLK.len + 40) runs.push([st, d]); st = null; } }
    runs.sort((a, b) => (b[1] - b[0]) - (a[1] - a[0])).slice(0, PLK.n).sort((a, b) => a[0] - b[0]).forEach(([a, b], k) => {
      const m = (a + b) / 2, z = { P, d0: m - PLK.len / 2, d1: m + PLK.len / 2, ph: k * PLK.every / 3, pts: [] };
      for (let d = z.d0; d <= z.d1; d += 55) z.pts.push(P.at(d)); tdb.plankton.push(z); });
  }
  const layer = $("tdb-dark"); if (!layer || !tdb.plankton.length) return;
  let seed = 31 + w.id; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  layer.insertAdjacentHTML("beforeend", tdb.plankton.map((z, k) => `<g class="tdb-plankton" data-z="${k}">${Array.from({ length: 26 }, () => { const [x, y] = z.P.at(z.d0 + rnd() * (z.d1 - z.d0)), [sx, sy] = tdbS(x + (rnd() - 0.5) * 60, y + (rnd() - 0.5) * 60);
    return `<circle cx="${sx.toFixed(0)}" cy="${sy.toFixed(0)}" r="${(1 + rnd() * 1.6).toFixed(1)}" style="animation-delay:calc(-${(rnd() * 3).toFixed(1)}s / var(--tv, 1))"/>`; }).join("")}</g>`).join(""));
}
const tdbPlanktonOn = z => ((tdb.time || 0) + z.ph) % PLK.every < PLK.on;
function tdbPlanktonTick() {
  if (!tdb.plankton?.length) return;
  tdb.plankton.forEach((z, k) => { const on = tdbPlanktonOn(z); if (on !== z.on) { z.on = on; document.querySelector(`.tdb-plankton[data-z="${k}"]`)?.classList.toggle("on", on); } });
}
// (abans: penombra, vores, bandes fosques del camí, màscara amb les llums, taques de bioluminescència)
function tdbAmbientDraw() {
  const vb = $("tdb-svg").viewBox.baseVal, [X, Y, W, H] = [vb.x, vb.y, vb.width, vb.height], seed0 = 97 + ((tdb.world.base || tdb.world).id || 0) * 131;
  let seed = seed0; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const snow = Array.from({ length: 46 }, (_, i) => { const x = X + rnd() * W, y = Y + rnd() * H, r = 1 + rnd() * 2.2, d = 14 + rnd() * 16;
    return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" style="animation-duration:calc(${d.toFixed(1)}s / var(--tv, 1));animation-delay:calc(-${(rnd() * d).toFixed(1)}s / var(--tv, 1))"/>`; }).join("");
  // Pas 2 (07/12): de moment, tot el mapa igual de fosc (fons i camí; les criatures i les distraccions per damunt).
  // Després, la llum hi obrirà forats: intensitat màxima dins, i on se'n solapen dues no hi ha més llum.
  // Pas 3: la penombra porta una màscara; les fonts de llum hi pinten cercles negres plens (= forat sencer). Dos cercles que
  // se solapen fan el mateix forat que un: intensitat màxima dins i cap suma entre llums.
  // (22/12) la penombra és un llenç menut estirat damunt del fons (abans, una màscara d'svg de tot el mapa, que es refeia sencera cada
  // vegada que es movia una llum: era el que més pesava dels mons foscos). Són degradats: a baixa resolució es veu igual
  tdbPenombra();
  const nv = $("tdb-snow"); if (nv) nv.innerHTML = `<g class="tdb-snow">${snow}</g>`;
}
const tdbSeesDark = t => !!t && !!(TD_DEFENDERS[t.id]?.seesDark || TD_DEFENDERS[t.id]?.hitsDark); // (el Catxalot amb el sonar, el Leviatan d'ombra; i les armes que fan llum en pegar —hitsDark: la Tremolosa, el Kraken, el Disc de Secchi—, que si no mai podrien encendre res)
// (la Pell abissal, tdArtBonus("nearSight"): les criatures veuen les de fosques que tenen molt a prop)
const tdbNearSight = (e, t) => { const r = typeof tdArtBonus === "function" ? tdArtBonus("nearSight") : 0; return r > 0 && t?.slot != null && tdbDistTo(e, ...tdbTPos(t)) <= r; };
const tdbCanHit = (e, t) => tdbVisible(e) || (e.dark && tdbSeeable(e) && (tdbSeesDark(t) || tdbThermalSeen(e) || tdbNearSight(e, t)));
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
      <g class="vent-col" transform="translate(${sx.toFixed(0)} ${sy.toFixed(0)})"><ellipse rx="56" ry="32" fill="#bff4ff" opacity="0.3" stroke="#e6fbff" stroke-width="2" stroke-dasharray="4 6"/>${Array.from({ length: 16 }, (_, j) => `<circle cx="${((j * 37) % 90 - 45).toFixed(0)}" cy="${(-((j * 23) % 90)).toFixed(0)}" r="${5 + j % 5}" fill="#e6fbff" fill-opacity="0.15" stroke="#e6fbff" stroke-width="2" style="animation-delay:calc(-${(j * 0.17).toFixed(2)}s / var(--tv, 1))"/>`).join("")}</g>`;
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
  tdb.lightsMove = !!(tdb.flashes?.length || tdb.pulses?.some(p => p.learn));
  if (tdb.blackoutT > 0) return L; // l'Apagada: les llums de les criatures no fan res
  const lk = 1 + (typeof tdArtBonus === "function" ? tdArtBonus("light") : 0); // (la Llanterna del rap i el Bastó del calamar)
  for (const t of Object.values(tdb.towers)) {
    const d = TD_DEFENDERS[t.id], li = d.light || (d.abyss && d.el2 === "llum" ? { r: 180 } : null);
    const lc = TD_GLOW[d.subj] || "#bff4ff";
    if (li?.walker) { if (t.w) { L.push([t.w.x, t.w.y, li.r * lk, lc]); tdb.lightsMove = true; } }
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
  // (07/12, foscor nova) en un món fosc, TOT el mapa és fosc, i només destapa el que es dibuixa com a llum
  // (tdbLightSources): el que es veu és exactament el que es pot atacar (també els raigs i el plàncton del pas 4).
  tdbPlanktonTick(); // (el plàncton s'encén cada poc: il·lumina el seu tram)
  const L = tdbLightSources();
  for (const e of tdb.enemies) {
    const [x, y] = tdbPos(e);
    const dark = e.hp > 0 && (e.def.thermal ? !tdbVentLights().some(l => tdbInLight(l, x, y)) : !L.some(l => tdbInLight(l, x, y))); // (el Glitch tèrmic: només la llum de les fumaroles)
    if (dark !== !!e.dark) { e.dark = dark; e.el?.classList.toggle("in-dark", dark); if (dark) tdbDarkEyes(e); }
  }
}
// Pas 1 de la foscor nova (07/12): una distracció amagada a fosques es torna una silueta negra; als caps (només a ells)
// se'ls veuen els ulls i les taques que brillen (.eyeglow, CSS a 7-abisme.css). Les que no en porten reben dos ullets genèrics la primera
// vegada que entren a fosques (.dark-eyes: només es veuen a fosques).
function tdbDarkEyes(e) {
  const art = e.el?.firstElementChild; if (!art || !e.el.classList.contains("boss") || e.darkEyes || art.querySelector(".eyeglow")) return;
  e.darkEyes = true;
  art.insertAdjacentHTML("beforeend", `<g class="eyeglow dark-eyes">${[42, 58].map(x => `<circle cx="${x}" cy="40" r="7" fill="#cfe8ff" opacity="0.22"/><circle cx="${x}" cy="40" r="3.2" fill="#eaf6ff"/>`).join("")}</g>`);
}
// Pas 3 (07/12): les fonts de llum de les criatures (les fixes, com la Boia de reserva; el ROV, que es mou; les
// llanternes de la cinta de l'Observatori; les zones que il·luminen). Bioluminescència, esclats i ones: pas 4.
// Amb l'Apagada, cap (com en la lògica).
function tdbLightSources() {
  tdb.lightsMove = !!(tdb.flashes?.length || tdb.pulses?.some(p => p.learn));
  if (tdb.blackoutT > 0) return [];
  const artL = typeof tdArtBonus === "function" ? tdArtBonus("light") : 0, L = [], lk = 1 + artL;
  for (const t of Object.values(tdb.towers)) {
    const d = TD_DEFENDERS[t.id], li = d.light || (d.abyss && d.el2 === "llum" ? { r: 180 } : null);
    if (artL > 0 && !(li?.r && !li.flash) && !li?.walker && !li?.beam) L.push([...tdbTPos(t), 90 + 240 * artL]); // (la Llanterna del rap i el Bastó del calamar: totes fan llum; 120 amb el bonus de 0,125)
    if (li?.walker) { const w = t.w; if (w && w.mode !== "rest") { // el ROV: només un con que ix del focus (al morro) cap on mira, i només fora de la gàbia
      L.push(tdbRovCone(t, w)); tdb.lightsMove = true; } }
    else if (li?.beam) { // el far: només el feix que gira tot el temps (angle segons el rellotge del combat)
      L.push([...tdbTPos(t), 0, { a: (tdb.time || 0) * li.beam.spin + t.slot * 1.3, half: li.beam.half, len: li.beam.len * lk }]); tdb.lightsMove = true; }
    else if (li?.r && !li.flash) L.push([...tdbTPos(t), li.r * lk]);
    if (t.obs) for (const [x, y] of t.obs.lamps) L.push([x, y, d.obs.light]);
    if (d.role === "link" && d.abyss && d.el2 === "llum") for (const o of tdbMycOf(t)) L.push([...tdbTPos(o), 110 * lk]); // (el Tapís de les fosses: les criatures que hi estan connectades fan llum)
  }
  for (const z of tdb.zones) if (z.light) L.push([z.x, z.y, z.light]);
  if (tdb.natRays) L.push(...tdb.natRays); // (els raigs de llum natural dels mons 3)
  L.push(...tdbVentLights()); // (les fumaroles del món 5, quan entren en erupció)
  for (const z of tdb.plankton || []) if (tdbPlanktonOn(z)) for (const [x, y] of z.pts) L.push([x, y, PLK.r]); // (el plàncton, quan s'encén)
  for (const f of tdb.flashes || []) L.push([f.x, f.y, f.r * Math.min(1, f.t / 0.3)]); // (esclats: la Tremolosa en pegar, el plàncton…)
  for (const p of tdb.pulses || []) if (p.learn) L.push([p.x, p.y + 40, p.r]); // (l'ona del Kraken encén el que travessa)
  return L;
}
// dins d'una llum: un cercle [x, y, r] (r 0 = cap) o, si porta feix (el far, el ROV), també el sector
const tdbAngDiff = (a, b) => Math.abs(((a - b) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI);
const tdbInLight = ([lx, ly, r, B], x, y) => { const d = Math.hypot(x - lx, y - ly);
  return (r > 0 && d <= r) || (!!B && d <= B.len && tdbAngDiff(Math.atan2(y - ly, x - lx), B.a) <= B.half); };
// Es pinta des de tdbRender: cada fotograma si alguna es mou (el ROV, el far), si no 10 vegades per segon; només si canvia.
// Vora suau (07/12): plena fins a un tros i després s'esvaïx. Cercles: ple fins a 0,8 r, s'apaga a 1,3 r. Feixos: ple fins
// a la meitat del llarg i s'apaga una mica més enllà; pels costats, tres capes (la de dins plena) perquè no talle sec.
// Al centre de qualsevol llum, intensitat màxima; dues llums només es sumen a les vores que s'esvaïxen.
function tdbLightsDraw(force = false) {
  const cv = tdb?.dark && $("tdb-shade"); if (!cv) return;
  const now = performance.now(); if (!force && !tdb.lightsMove && now - (tdb.lightsAt || 0) < 100) return;
  tdb.lightsAt = now;
  const c = cv.getContext("2d"), [vx, vy, vw, vh] = tdb.view, bw = cv.boxW || 1440, bh = cv.boxH || 850, k = Math.min(1, 520 / Math.max(bw, bh));
  const w = Math.max(1, Math.round(bw * k)), h = Math.max(1, Math.round(bh * k)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const m = Math.min(w / vw, h / vh); // (com el «meet» de l'svg: centrat)
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-over"; c.globalAlpha = 1; c.clearRect(0, 0, w, h); c.fillStyle = "rgba(1, 4, 10, 0.72)"; c.fillRect(0, 0, w, h);
  if (tdb.blackoutT > 0) return; // (l'Apagada: cap llum)
  c.setTransform(m, 0, 0, m, w / 2 - (vx + vw / 2) * m, h / 2 - (vy + vh / 2) * m); c.globalCompositeOperation = "destination-out";
  const llum = (x, y, r, ple) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "#000"); g.addColorStop(ple, "#000"); g.addColorStop(1, "rgba(0, 0, 0, 0)"); return g; };
  for (const [x, y, r, B] of tdbLightSources()) { const [sx, sy] = tdbS(x, y); // cada llum fa un forat; dues que se solapen, el mateix que una
    if (r > 0) { const rs = (Math.abs(tdbS(x + r, y)[0] - sx) || r) * 1.3; c.globalAlpha = 1; c.fillStyle = llum(sx, sy, rs, 0.62); c.beginPath(); c.arc(sx, sy, rs, 0, 7); c.fill(); }
    if (B) { const len = B.len * 1.2, ls = Math.abs(tdbS(x + len, y)[0] - sx) || len, n = 10; c.fillStyle = llum(sx, sy, ls, B.fade || 0.55);
      for (const [hw, op] of [[B.half * 1.4, 0.45], [B.half, 0.55], [B.half * 0.7, 1]]) { c.globalAlpha = op; c.beginPath(); c.moveTo(sx, sy);
        for (let q = 0; q <= n; q++) { const a = B.a - hw + 2 * hw * q / n; c.lineTo(...tdbS(x + Math.cos(a) * len, y + Math.sin(a) * len)); } c.closePath(); c.fill(); } } }
}
// el llenç de la penombra, entre el fons i el joc (la seua mida la diu l'observador, sense preguntar-la a cada fotograma)
function tdbPenombra() {
  let cv = $("tdb-shade"); if (cv) return cv;
  cv = document.createElement("canvas"); cv.id = "tdb-shade"; $("tdb-svg").before(cv);
  if (typeof ResizeObserver === "function") new ResizeObserver(([r]) => { cv.boxW = r.contentRect.width; cv.boxH = r.contentRect.height; if (tdb?.dark) tdbLightsDraw(true); }).observe(cv);
  return cv;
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
const tdLayoutPick = (world, now) => { const n = (world.base || world).layouts.length; let i;
  if ((world.base || world).floors) return Math.min(now + 1, n - 1); /* (la Torre de la Metròpoli: planta a planta fins al nucli, i s'hi queda) */
  do i = Math.floor(Math.random() * n); while (n > 1 && i === now); return i; };

// ---------------------------------------------------------------- la marea (món 4 de l'Abisme, 08/12)
// world.tide = { every, waterY, low, sand, slow }. La marea puja o baixa cada `every` onades (alta a les tandes senars);
// el Mareògraf trencat la gira mentre viu (tdb.tideFlip). Amb la marea alta: l'aigua cobreix el mapa per davall de
// waterY; les criatures dels buits `low` i `sand` disparen a `slow` del ritme (tdbTideMult) llevat de les d'aigua (i, a
// Informàtica, de buit) o amb la Closca de tortuga; als buits d'arena no s'hi pot posar res (tdbSandShut).
const tdbTideOf = () => (tdb?.world?.base || tdb?.world)?.tide;
const tdbTideImmune = t => tdbHasEl(t.id, "aigua") || (tdb.world.mode === "abi" && tdbHasEl(t.id, "buit")) || tdArtBonus("tide") > 0;
function tdbTideMult(t) {
  const T = tdbTideOf(); if (!T || !tdb.tideHigh || !tdbFree(t)) return 1;
  return (tdbTideLow(t.slot) || T.sand.includes(t.slot)) && !tdbTideImmune(t) ? T.slow : 1;
}
// criatures a les que les distraccions no poden posar efectes: les immunes (d.immune, l'Espiral àuria) i les protegides
// per la Clínica de l'escull (t.protectUntil)
const tdbFree = t => !TD_DEFENDERS[t.id].immune && !(t.protectUntil > tdb.time);
// ---- Món 5 (les Xemeneies, 08/12): fumaroles que entren en erupció totes alhora (world.vents: at, every, on, r).
// En erupció il·luminen vents.r al voltant (tdbVentLights, una llum més a tdbLightSources). Fora, a la boca només hi
// queden unes brases i bombolles (es veuen a fosques, però no fan llum). La Càmera tèrmica (tdArtBonus("thermal")) deixa
// apuntar a les de fosques que estiguen a prop d'una fumarola (vents.r), encara que no hi haja erupció.
const tdbVentsOf = () => (tdb.world.base || tdb.world).vents;
// (tdb.ventForceT: el Silenci i la Reina de la Marea Negra hi criden una erupció fora de torn)
const tdbVentOn = () => { const V = tdbVentsOf(); return !!V && ((tdb.ventForceT || 0) > 0 || (tdb.time || 0) % V.every >= V.every - V.on); };
const tdbVentLights = () => { const V = tdbVentsOf(); return V && tdbVentOn() ? V.at.map(([x, y]) => [x, y, V.r]) : []; };
const tdbNearVent = (e, r) => { const V = tdbVentsOf(); if (!V) return -1; const [x, y] = tdbPos(e); return V.at.findIndex(([vx, vy]) => Math.hypot(x - vx, y - vy) <= (r || V.r)); };
const tdbThermalSeen = e => typeof tdArtBonus === "function" && tdArtBonus("thermal") > 0 && tdbNearVent(e) >= 0;
function tdbVentTick(dt = 0) {
  const V = tdbVentsOf(); if (!V) return;
  if (tdb.ventForceT > 0) tdb.ventForceT -= dt;
  const on = tdbVentOn(); if (on === !!tdb.ventWas) return;
  tdb.ventWas = on; document.querySelectorAll(".tdb-vents, .tdb-vent-glow, .tdb-geovent:not(.prev)").forEach(g => g.classList.toggle("erupt", on));
  if (!on) return;
  const [sx, sy] = tdbS(...V.at[0]); tdbNumber(sx, sy - 60, "🌋 Erupció!", "#ffb347", true);
  tdbVentBurst(V); // (l'animació de l'erupció a cada fumarola)
  for (const e of tdb.enemies) if (e.def.crustRegen && e.hp > 0) tdbCrust(e, e.def.shield.hits); // (la Gran escòria: la crosta, sencera)
}
// l'erupció: a cada boca, una columna de llum que puja, un brollador de lava (gotes que pugen i cauen en arc), espurnes,
// l'onada de xoc a terra i un plomall de fum que creix. Va a #tdb-fx (per damunt de la foscor) i dura el que l'erupció
function tdbVentBurst(V) {
  if (!tdbFxOn?.()) return;
  const fx = $("tdb-fx"), dur = V.on, f = v => v.toFixed(0); // (dura just el que dura la llum de l'erupció)
  // (els <animate> d'SVG compten des de l'inici del document: els que s'afigen ara han de començar a l'hora actual, T0)
  const T0 = $("tdb-svg")?.getCurrentTime?.() || 0, at = d => `${(T0 + d).toFixed(2)}s`;
  V.at.forEach(([x, y], k) => {
    const [sx, sy] = tdbS(x, y), h = 70 + (k % 3) * 18, my = sy - h; // (la boca de la xemeneia, com a tdbVentDraw)
    let seed = 13 + k * 31 + Math.floor(tdb.time); const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const drops = Array.from({ length: 18 }, (_, i) => { const a = -Math.PI / 2 + (rnd() - 0.5) * 1.3, v = 90 + rnd() * 110, t = 0.9 + rnd() * 0.6, dx = Math.cos(a) * v, up = Math.sin(a) * v, r = 2 + rnd() * 3.4, d0 = (rnd() * Math.max(0, V.on - t)).toFixed(2);
      return `<circle r="${r.toFixed(1)}" fill="${rnd() < 0.5 ? "#ffb347" : "#ff6a2a"}" opacity="0"><animate attributeName="opacity" values="1;1;0" keyTimes="0;0.7;1" dur="${t.toFixed(2)}s" begin="${at(+d0)}"/>
        <animateMotion path="M0 0 Q${f(dx * 0.5)} ${f(up * 1.2)} ${f(dx)} ${f(up * 0.2 + 60)}" dur="${t.toFixed(2)}s" begin="${at(+d0)}"/></circle>`; }).join("");
    const g = el("g", { class: "tdb-vburst", transform: `translate(${f(sx)} ${f(my)})` }, fx);
    g.innerHTML = `
      <ellipse class="vb-col" cx="0" cy="-60" rx="16" ry="70" fill="url(#tdb-vb-g${k})"/>
      <defs><linearGradient id="tdb-vb-g${k}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffe0a0" stop-opacity="0.9"/><stop offset="0.4" stop-color="#ff7a2a" stop-opacity="0.55"/><stop offset="1" stop-color="#ff3a1a" stop-opacity="0"/></linearGradient></defs>
      <ellipse rx="22" ry="8" fill="#ffd27a" opacity="0.8"><animate attributeName="rx" values="10;26;18;24" dur="0.5s" begin="${at(0)}" repeatCount="indefinite"/></ellipse>
      <circle cy="${h}" r="20" fill="none" stroke="#ff8a3a" stroke-width="5" opacity="0.7"><animate attributeName="r" from="20" to="150" dur="0.8s" begin="${at(0)}" fill="freeze"/><animate attributeName="opacity" from="0.7" to="0" dur="0.8s" begin="${at(0)}" fill="freeze"/></circle>
      <g class="vb-smoke">${[0, 1, 2, 3].map(i => `<circle cx="${(i - 1.5) * 7}" cy="-24" r="${14 + i * 3}" fill="#2a1e18"/>`).join("")}</g>
      ${drops}`;
    g.animate([{ opacity: 0 }, { opacity: 1, offset: 0.06 }, { opacity: 1, offset: 0.9 }, { opacity: 0 }], { duration: dur * 1000 / tdbV(), fill: "forwards" }); // (l'aparició i l'apagada, sense SMIL)
    tdbT(() => g.remove(), dur * 1000 + 100);
  });
}
// la crosta de l'Escòria, la Gran escòria i les que cobrix el Fumador negre: un escut de hits colps, de lava refredada
function tdbCrust(e, hits) {
  e.shield = Math.max(e.shield || 0, hits); e.el?.querySelector(".tdb-shieldb")?.remove();
  const s2 = e.size; e.el?.insertAdjacentHTML("beforeend", `<g class="tdb-shieldb crust"><ellipse cy="${(-s2 * 0.45).toFixed(1)}" rx="${(s2 * 0.58).toFixed(1)}" ry="${(s2 * 0.58).toFixed(1)}" fill="#3a2418" opacity="0.35" stroke="#ff8a3a" stroke-width="3" stroke-dasharray="9 5"/></g>`);
}
// les xemeneies: torres de roca negra amb la boca de lava (a #tdb-lines, es veuen quan hi ha llum) i, a #tdb-dark, les
// brases i les bombolles de la boca (sempre visibles, perquè se sàpiga on són)
// ---- Món 6 (el Remolí, 08/12): fons de roca (world.rocky): roques fosques, la fosa del mig (un forat negre amb vores
// de roca al voltant del cristall) i cristalls de sofre decoratius que brillen fluix (a #tdb-dark: es veuen a fosques)
function tdbRockyDraw() {
  const W = tdb.world.base || tdb.world, lines = $("tdb-lines"), dk = $("tdb-dark");
  lines?.querySelector(".tdb-rocky")?.remove(); dk?.querySelector(".tdb-sulfur")?.remove();
  if (!W.rocky || !lines) return;
  const f = v => v.toFixed(0); let seed = 77; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const free = (x, y, m) => tdb.paths.every(P => { for (let d = 0; d <= P.total; d += 25) { const [px, py] = P.at(d); if (Math.hypot(px - x, py - y) < m) return false; } return true; })
    && tdb.world.slots.every(([sx, sy]) => Math.hypot(sx - x, sy - y) > m) && Math.hypot(W.crystal[0] - x, W.crystal[1] - y) > 200;
  const spots = m => { const out = []; for (let k = 0; k < 400 && out.length < 40; k++) { const x = -40 + rnd() * 1560, y = 40 + rnd() * 880; if (free(x, y, m) && out.every(([ox, oy]) => Math.hypot(ox - x, oy - y) > 90)) out.push([x, y]); } return out; };
  const rock = ([x, y]) => { const [sx, sy] = tdbS(x, y), r = 16 + rnd() * 22, n = 7; let d = "";
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr = r * (0.7 + rnd() * 0.4); d += `${i ? "L" : "M"}${f(sx + Math.cos(a) * rr)} ${f(sy + Math.sin(a) * rr * 0.7)} `; }
    return `<path d="${d}Z" class="rk"/><path d="M${f(sx - r * 0.4)} ${f(sy - r * 0.2)} l${f(r * 0.5)} ${f(r * 0.15)}" class="rk-l"/>`; };
  const [cx, cy] = tdbS(...W.crystal);
  // la fosa: un forat fosc el·líptic amb vores de roca, darrere del cristall
  const pit = `<ellipse cx="${f(cx)}" cy="${f(cy + 14)}" rx="190" ry="120" fill="url(#tdb-pit-g)"/>${Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2, x = cx + Math.cos(a) * 170, y = cy + 14 + Math.sin(a) * 104; return `<path d="M${f(x - 12)} ${f(y + 6)} L${f(x - 4)} ${f(y - 8)} L${f(x + 10)} ${f(y - 4)} L${f(x + 12)} ${f(y + 8)} Z" class="rk"/>`; }).join("")}`;
  lines.insertAdjacentHTML("afterbegin", `<g class="tdb-rocky"><defs><radialGradient id="tdb-pit-g"><stop offset="0" stop-color="#000" stop-opacity="0.95"/><stop offset="0.7" stop-color="#02040a" stop-opacity="0.7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
    ${spots(80).map(rock).join("")}${pit}</g>`);
  // els cristalls de sofre: grups de 3-5 prismes grocs que brillen fluix
  if (dk) dk.insertAdjacentHTML("beforeend", `<g class="tdb-sulfur">${spots(70).slice(0, 12).map(([x, y], k) => { const [sx, sy] = tdbS(x, y), n = 3 + (k % 3);
    return `<g transform="translate(${f(sx)} ${f(sy)})" style="animation-delay:calc(-${(k * 0.4).toFixed(1)}s / var(--tv, 1))"><ellipse rx="16" ry="5" fill="#ffe24a" opacity="0.12"/>${Array.from({ length: n }, (_, i) => { const x = (i - (n - 1) / 2) * 7, h = 12 + ((i * 7 + k) % 4) * 5, a = (i - (n - 1) / 2) * 14;
      return `<path transform="rotate(${a} ${x} 0)" d="M${x - 3} 0 L${x - 2.4} ${-h * 0.7} L${x} ${-h} L${x + 2.4} ${-h * 0.7} L${x + 3} 0 Z" fill="#d8b820" stroke="#8a7010" stroke-width="0.8"/><path transform="rotate(${a} ${x} 0)" d="M${x} ${-h + 1} V-1" stroke="#fff6b0" stroke-width="0.7" opacity="0.7"/>`; }).join("")}</g>`; }).join("")}</g>`);
}
function tdbVentDraw() {
  const V = tdbVentsOf(); const lines = $("tdb-lines"), dk = $("tdb-dark");
  lines?.querySelector(".tdb-vents")?.remove(); dk?.querySelector(".tdb-vent-glow")?.remove();
  if (!V || !lines) return;
  const f = v => v.toFixed(0);
  const chim = V.at.map(([x, y], k) => { const [sx, sy] = tdbS(x, y), h = 70 + (k % 3) * 18, w = 34 + (k % 2) * 8;
    return `<g transform="translate(${f(sx)} ${f(sy)})"><path d="M${-w} 18 L${-w * 0.7} ${-h * 0.4} L${-w * 0.5} ${-h * 0.7} L${-w * 0.36} ${-h} L${w * 0.36} ${-h} L${w * 0.5} ${-h * 0.64} L${w * 0.72} ${-h * 0.3} L${w} 18 Z" fill="#14100e" stroke="#3a2a22" stroke-width="2"/>
      <path d="M${-w * 0.5} ${-h * 0.35} l10 4 M${w * 0.3} ${-h * 0.55} l-8 5 M${-w * 0.2} 2 l12 -6" stroke="#5a3a26" stroke-width="2" opacity="0.7"/>
      <ellipse cx="0" cy="${-h}" rx="${f(w * 0.36)}" ry="6" fill="#ff6a2a" class="mouth"/><g class="smoke" style="--h:${-h}px">${[0, 1, 2].map(i => `<circle cx="${(i - 1) * 8}" cy="${-h - 14 - i * 16}" r="${10 + i * 5}" fill="#1a1412" opacity="0.6" style="animation-delay:calc(-${i * 0.7}s / var(--tv, 1))"/>`).join("")}</g></g>`; }).join("");
  lines.insertAdjacentHTML("afterbegin", `<g class="tdb-vents">${chim}</g>`);
  if (dk) dk.insertAdjacentHTML("beforeend", `<g class="tdb-vent-glow">${V.at.map(([x, y], k) => { const [sx, sy] = tdbS(x, y), h = 70 + (k % 3) * 18;
    return `<g transform="translate(${f(sx)} ${f(sy - h)})"><ellipse rx="14" ry="5" fill="#ff8a3a" class="ember"/>${[0, 1, 2, 3].map(i => `<circle class="vb" cx="${(i - 1.5) * 6}" cy="0" r="${2 + (i % 2)}" style="animation-delay:calc(-${(i * 0.45).toFixed(2)}s / var(--tv, 1))"/>`).join("")}</g>`; }).join("")}</g>`);
  tdb.ventWas = null; tdbVentTick();
}
// un buit queda davall de l'aigua amb marea alta si està a la llista o (els de l'ampliació de l'onada 50 i qualsevol altre)
// si està per davall del nivell de l'aigua
function tdbTideLow(i) { const T = tdbTideOf(), s = tdb.world.slots[i]; return !!T && !T.sand.includes(i) && (T.low.includes(i) || !!s && s[1] > T.waterY); }
// (08/12) amb marea alta, els buits de davall de l'aigua (arena i terrassa baixa) no es poden tocar: ni posar, ni millorar,
// ni vendre; les criatures que hi havia hi continuen (lentes)
const tdbSandShut = slot => { const T = tdbTideOf(); return !!T && !!tdb.tideHigh && (T.sand.includes(slot) || tdbTideLow(slot)); };
function tdbTideTick(dt) {
  if (tdb.slicks?.length) { const n = tdb.slicks.length; tdb.slicks = tdb.slicks.filter(s => s.until > tdb.time); if (tdb.slicks.length !== n) tdbSlicksDraw(); }
  const T = tdbTideOf(); if (!T) return;
  const high = (Math.floor(Math.max(0, (tdb.wave || 1) - 1) / T.every) % 2 === 1) !== !!tdb.tideFlip;
  if ((tdb.tideShowT = (tdb.tideShowT || 0) - dt) <= 0) { tdb.tideShowT = 0.5; tdbTideShow(); } // (les que s'hi posen després)
  if (high === tdb.tideHigh) return;
  const first = tdb.tideHigh == null; tdb.tideHigh = high; tdbTideShow();
  if (high && (tdb.selectedTower && tdbSandShut(tdb.selectedTower.slot) || tdb.pickSlot != null && tdbSandShut(tdb.pickSlot))) tdbCloseBottom(); // (si tenies obert un buit que ara cobrix l'aigua)
  if (!first) { const vb = $("tdb-svg").viewBox.baseVal; tdbNumber(vb.x + vb.width / 2, vb.y + vb.height * 0.3, high ? "🌊 Puja la marea!" : "🏖️ Baixa la marea!", high ? "#7fd4ff" : "#f2d38a", true); }
}
// l'aigua (un rectangle amb la superfície ondulada, damunt del fons i davall de les criatures) i les marques dels buits
function tdbTideDraw() {
  const T = tdbTideOf(); if (!T) return;
  const layer = $("tdb-lines"); if (!layer) return;
  layer.querySelector(".tdb-tide")?.remove(); layer.querySelector(".tdb-steps")?.remove();
  const P = (x, y) => tdbS(x, y).map(v => v.toFixed(0)).join(" "), y0 = T.waterY;
  // la superfície: una ona suau que es mou (<animate> del traç entre 4 fases); l'aigua, un degradat que s'enfosquix cap
  // al fons; i en pujar/baixar, tot l'aigua llisca des de baix (--tide-off, en coordenades de pantalla)
  const wav = ph => { let d = ""; for (let x = -700; x <= 2300; x += 30) d += ` L${P(x, y0 + Math.sin(x / 70 + ph) * 6 + Math.sin(x / 23 + ph * 2) * 2)}`; return d; };
  const PH = [0, 1.57, 3.14, 4.71, 6.28].map(wav), surf = PH[0];
  const an = (pre, post) => `<animate attributeName="d" values="${PH.map(w => pre + w + post).join(";")}" dur="3.2s" repeatCount="indefinite"/>`;
  const [ax, ay] = tdbS(0, y0), [bx, by] = tdbS(0, y0 + 380), [ox, oy] = tdbS(0, 260).map((v, i) => v - tdbS(0, 0)[i]);
  const g = el("g", { class: "tdb-tide" }); layer.prepend(g);
  // els escalons de roca: a cada vora, una cinglera fosca amb la vora de dalt esberlada i una línia de llum
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const steps = (T.steps || []).map(y => { let top = ""; for (let x = -700; x <= 2300; x += 40) top += ` L${P(x, y - 6 + rnd() * 12)}`;
    return `<path class="tide-step" d="M${P(-700, y + 34)} L${P(-700, y)}${top} L${P(2300, y + 34)} Z"/><path class="tide-edge" d="M${P(-700, y)}${top}"/>`; }).join("");
  const g2 = el("g", { class: "tdb-steps" }); layer.prepend(g2); g2.innerHTML = steps;
  layer.querySelectorAll(".tdb-steps").forEach((n, k) => k && n.remove());
  g.style.setProperty("--tide-off", `${ox}px, ${oy}px`);
  const W0 = `M${P(-700, 1400)} L${P(-700, y0)}`, W1 = ` L${P(2300, 1400)} Z`, S0 = `M${P(-700, y0)}`;
  g.innerHTML = `<defs><linearGradient id="tdb-tide-g" gradientUnits="userSpaceOnUse" x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}">
      <stop offset="0" stop-color="#5ac8f0" stop-opacity="0.38"/><stop offset="0.12" stop-color="#2a8ac0" stop-opacity="0.22"/><stop offset="1" stop-color="#0a3a6a" stop-opacity="0.3"/></linearGradient></defs>
    <g class="tide-g"><path class="tide-water" d="${W0}${surf}${W1}" fill="url(#tdb-tide-g)">${an(W0, W1)}</path>
    <path class="tide-glow" d="${S0}${surf}">${an(S0, "")}</path><path class="tide-surf" d="${S0}${surf}">${an(S0, "")}</path></g>`;
  tdbTideShow();
}
function tdbTideShow() {
  const T = tdbTideOf(); if (!T) return;
  document.querySelector(".tdb-tide")?.classList.toggle("high", !!tdb.tideHigh);
  for (const i of tdb.world.slots.keys()) if (!T.sand.includes(i)) document.querySelector(`#tdb-slots [data-slot="${i}"]`)?.classList.toggle("underwater", !!tdb.tideHigh && tdbTideLow(i));
  for (const i of T.sand) { const n = document.querySelector(`#tdb-slots [data-slot="${i}"]`); n?.classList.add("sand"); n?.classList.toggle("underwater", !!tdb.tideHigh); }
  for (const t of Object.values(tdb.towers)) t.el?.classList.toggle("tide-slow", tdbTideMult(t) < 1);
}
// el petroli del Vessament: taques fosques al camí
function tdbSlicksDraw() {
  const layer = $("tdb-lines"); if (!layer) return;
  layer.querySelectorAll(".tdb-slick").forEach(n => n.remove());
  for (const sl of tdb.slicks || []) { const g = el("g", { class: "tdb-slick" }, layer), pts = [];
    for (let d = Math.max(0, sl.d - sl.len / 2); d <= Math.min(sl.P.total, sl.d + sl.len / 2); d += 14) pts.push(tdbS(...sl.P.at(d)).map(v => v.toFixed(0)).join(","));
    g.innerHTML = `<polyline points="${pts.join(" ")}"/>`; }
}
