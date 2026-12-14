// ===== ESTUDI: BATALLA · les mecàniques dels mons 2-6 de la Metròpoli (402-406 i 502-506) =====
// Cada mecànica s'encén amb una propietat del món (lights, holos, scrap, blackout; el 6 les junta) i s'enganxa a:
// tdbMetroK (la velocitat de cada distracció, des de tdbSpeedMult), tdbMetroTick (cada fotograma, des de tdbUpdate) i
// tdbMetroEnemy (cada distracció, cada fotograma: les habilitats dels enemics i caps nous).
const tdbMW = () => tdb.world.base || tdb.world;
// la distància d del camí del món base, en el camí d'ara (a l'onada 50 el camí s'allarga pel principi)
function tdbMetroOff() { const W = tdb.world; if (W._mOff == null) W._mOff = W.base ? tdbPath(W.path).total - tdbPath(W.base.path).total : 0; return W._mOff; }

// ---- Món 2: els Semàfors. lights: [d, cada, roig]: un semàfor a la distància d; en roig, les que arriben a la línia
// s'hi paren (i s'amunteguen); en verd, ixen de colp (més ràpides un moment). Les que tenen runRed se'l salten.
function tdbLightRed(i, L) { return ((tdb.time + i * 1.7) % L[1]) < L[2]; }
function tdbLightsK(e) {
  const W = tdbMW();
  if (e.greenT > 0) return 1.25;
  if (e.def.runRed || tdb.paths.indexOf(tdbP(e)) > 0) return 1;
  const off = tdbMetroOff();
  for (let i = 0; i < W.lights.length; i++) {
    const L = W.lights[i], d = L[0] + off;
    if (e.dist >= d - 46 && e.dist <= d && tdbLightRed(i, L)) { e.atRed = true; return 0; }
  }
  if (e.atRed) { e.atRed = false; e.greenT = 1.1; }
  return 1;
}
function tdbLightsDraw() {
  const W = tdbMW(), off = tdbMetroOff(), P = tdb.paths[0];
  let g = $("tdb-lines").querySelector(".tdb-lights");
  if (!g) {
    g = el("g", { class: "tdb-lights" }, $("tdb-lines"));
    g.innerHTML = W.lights.map((L, i) => {
      const d = L[0] + off, [x, y] = tdbS(...P.at(d)), [x2, y2] = tdbS(...P.at(d + 4)), a = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI;
      return `<g class="tl" data-i="${i}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(0)})">
        <path d="M0 -36 V36" class="tl-stop"/><g transform="translate(-14 -58) rotate(${(-a).toFixed(0)})"><path d="M0 0 V34" class="tl-pole"/>
        <rect x="-11" y="-46" width="22" height="48" rx="6" class="tl-box"/><circle cx="0" cy="-34" r="6" class="tl-r"/><circle cx="0" cy="-20" r="6" class="tl-a"/><circle cx="0" cy="-6" r="6" class="tl-g"/></g></g>`;
    }).join("");
  }
  g.querySelectorAll(".tl").forEach(n => { const i = +n.dataset.i, L = W.lights[i], red = tdbLightRed(i, L), amber = !red && ((tdb.time + i * 1.7) % L[1]) > L[1] - 0.8;
    n.setAttribute("class", `tl ${red ? "red" : amber ? "amber" : "green"}`); });
}

// ---- cada fotograma
function tdbMetroTick(dt) {
  const W = tdbMW();
  if (W.lights) tdbLightsDraw();
}
// la velocitat (des de tdbSpeedMult)
function tdbMetroK(e) {
  const W = tdbMW(); let k = 1;
  if (W.lights) k *= tdbLightsK(e);
  return k;
}
// cada distracció
function tdbMetroEnemy(e, d, dt) {
  if (e.greenT > 0) e.greenT -= dt;
  // el Patinet elèctric: cada poc, una acceleració
  if (d.dash) { if ((e.dashT = (e.dashT ?? d.dash.every) - dt) <= 0) { e.dashT = d.dash.every; e.boostDash = d.dash.dur; } if (e.boostDash > 0) e.boostDash -= dt; }
  // l'Embús de l'hora punta: el clàxon empeny cap avant les del voltant
  if (d.honk && (e.honkT = (e.honkT || 0) + dt) >= d.honk.every) {
    e.honkT = 0; const [x, y] = tdbPos(e), [sx, sy] = tdbS(x, y);
    tdbFx("ring", sx, sy - e.size * 0.4, "#ffb347", d.honk.radius); tdbNumber(sx, sy - e.size - 24, "📯 pii-piiii!", "#ffb347", true);
    for (const o of tdb.enemies) if (o !== e && o.hp > 0 && tdbP(o) === tdbP(e) && tdbDistTo(o, x, y) <= d.honk.radius) o.dist = Math.min(tdbP(o).total - 20, o.dist + d.honk.push);
  }
  // el Repartidor amb pressa: drecera, avança de colp
  if (d.shortcut && (e.cutT = (e.cutT || 0) + dt) >= d.shortcut.every) {
    e.cutT = 0; const [sx, sy] = tdbS(...tdbPos(e));
    tdbBurst("rafega", sx, sy - e.size * 0.4, 80, "#4ab8ff"); e.dist = Math.min(tdbP(e).total - 60, e.dist + d.shortcut.jump);
    const [nx, ny] = tdbS(...tdbPos(e)); tdbNumber(nx, ny - e.size - 24, "📦 drecera!", "#4ab8ff", true);
  }
}
const tdbMetroSpeed = e => (e.boostDash > 0 ? e.def.dash.mult : 1);
