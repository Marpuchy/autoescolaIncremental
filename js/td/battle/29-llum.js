// ===== ESTUDI: COMBAT · la llum dels mons (un tros de js/td/battle/: l'ordre dels <script> importa) =====
// (Marc, 28/12) La llum ix només del que en fa: el cristall, els fanalets de la torre de l'estudiant, les criatures que brillen i el que hi haja al decorat de cada
// món (un LED, un projector, el sol si és a l'aire lliure). Un món en té si té fitxa a TDB_LLUMS; els altres es queden com estaven.
//   · Direccional: la vora del camí que mira a una llum s'encén, l'altra fa ombra, i cada criatura fa ombra cap al costat contrari de les llums que té prop.
//   · Volumètrica: la claror que es queda a l'aire al voltant de cada llum.   · Gradació: el que cau lluny de tot, més fosc i fred.
// Tot és quiet: es pinta en un llenç en obrir el mapa i quan poses o lleves una criatura. No costa res en cada quadre.
/**
 * @typedef {Object} Llum   un punt de llum, en coordenades del mapa
 * @property {number} x
 * @property {number} y
 * @property {string} c   "r,g,b"
 * @property {number} r   fins on arriba
 * @property {number} f   força (0 … 1)
 */
/** @typedef {{ cami: number, fosc: number, llums?: Llum[] }} LlumMon   cami: l'amplària del camí · fosc: com de fosc és on no arriba cap llum · llums: les del decorat */
const TDB_LLUMS = {
  1: { cami: 86, fosc: 0.5 }, // la Biblioteca Arcana: tancada i a les fosques. Només el cristall, la torre i les criatures
};
// les criatures que fan llum, i quanta: les d'un element que brilla, i les que ja en fan a les fosques de l'Abisme (light)
const TDB_BRILLA = { llum: 1, foc: 0.9, electric: 0.9, neo: 0.9, arca: 0.6, buit: 0.6 };
const tdbBrilla = id => { const D = TD_DEFENDERS[id]; return Math.max(TDB_BRILLA[D.el] || 0, TDB_BRILLA[D.el2] || 0, D.light ? 0.8 : 0); };
const tdbLlumDe = () => tdb && TDB_LLUMS[(tdb.world.base || tdb.world).id];
const tdbLlum = (() => {
  const rgb = h => /^#[0-9a-f]{6}$/i.test(h || "") ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join() : "200,210,255", cau = q => (Math.exp(-4 * q * q) - Math.exp(-4)) / (1 - Math.exp(-4)); // (una caiguda suau, sense vora)
  const suau = (x, X, Y, R, c, a) => { const g = x.createRadialGradient(X, Y, 0, X, Y, R); for (let i = 0; i <= 10; i++) g.addColorStop(i / 10, `rgba(${c},${(a * cau(i / 10)).toFixed(4)})`); return g; };
  const taca = (x, X, Y, R, c, a) => { x.fillStyle = suau(x, X, Y, R, c, a); x.fillRect(X - R, Y - R, 2 * R, 2 * R); };
  // el color de la llum d'una criatura és el que se li veu: el to viu que més ix al seu dibuix (i si no se'n troba cap, el de la seua assignatura)
  const colors = {};
  function colorDe(t, D) {
    const k = `${t.id}${D.phase ?? ""}`; if (colors[k]) return colors[k]; const T = Array(12).fill(0), C = Array.from({ length: 12 }, () => [0, 0, 0]);
    for (const [h] of (t.svg?.innerHTML || "").matchAll(/#[0-9a-f]{6}\b/gi)) { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), M = Math.max(...v), m = Math.min(...v), d = M - m; if (M < 130 || d < 60) continue; const to = (M === v[0] ? (v[1] - v[2]) / d + 6 : M === v[1] ? (v[2] - v[0]) / d + 2 : (v[0] - v[1]) / d + 4) % 6, i = Math.round(to * 2) % 12, p = d * M / 65025; T[i] += p; v.forEach((q, j) => { C[i][j] += q * p; }); }
    const i = T.indexOf(Math.max(...T)); return colors[k] = T[i] ? C[i].map(q => Math.round(q / T[i])).join() : rgb(TD_GLOW[D.subj]);
  }
  // les llums que hi ha ara, en coordenades de pantalla. La de les criatures ix del cos, un poc amunt
  function llums(L) {
    const [cx, cy] = tdbS(...tdb.world.crystal), [ex, ey] = tdbS(...tdb.world.student), bosc = tdBase(tdb.world.mode) === "forestal", fanal = bosc ? "216,255,106" : "255,194,63";
    return [{ x: cx, y: cy, c: bosc ? "150,240,120" : "74,216,255", r: 620, f: 1, terra: 40 }, ...[-1, 1].map(s => ({ x: ex + s * 60, y: ey + 54, c: fanal, r: 170, f: 0.5, terra: 0 })),
      ...(L.llums || []).map(l => { const [x, y] = tdbS(l.x, l.y); return { terra: 0, ...l, x, y }; }),
      ...Object.values(tdb.towers).flatMap(t => { const f = tdbBrilla(t.id); if (!f) return []; const [x, y] = tdbS(...tdb.world.slots[t.slot]), D = TD_DEFENDERS[t.id]; return [{ x, y: y - 8, c: colorDe(t, D), r: 300, f: 0.75 * f, terra: 42, slot: t.slot }]; })];
  }
  // les vores del camí, a trossets: [x, y, cap on mira]. Les que cauen dins d'un altre tros de camí no compten
  function vores(W) {
    const P = []; for (const C of tdb.paths) for (let d = 0; d <= C.total; d += 12) P.push(tdbS(...C.at(d))); const E = [];
    for (const C of tdb.paths) for (let d = 6; d < C.total; d += 12) { const [ax, ay] = tdbS(...C.at(d - 6)), [bx, by] = tdbS(...C.at(Math.min(C.total, d + 6))), l = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / l, ny = (bx - ax) / l, mx = (ax + bx) / 2, my = (ay + by) / 2;
      for (const s of [-1, 1]) { const x = mx + nx * s * W / 2, y = my + ny * s * W / 2; if (P.some(p => Math.hypot(p[0] - x, p[1] - y) < W / 2 - 5)) continue; E.push([x, y, nx * s, ny * s, (bx - ax) / l * 6.05, (by - ay) / l * 6.05]); } }
    return E;
  }
  function pinta() {
    const { c, g, q, L } = G, x = c.getContext("2d"), H = llums(L); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "source-over"; x.clearRect(0, 0, c.width, c.height);
    // la fosca, i cada llum que se'n menja un tros
    x.fillStyle = `rgba(3,5,18,${L.fosc})`; x.fillRect(0, 0, c.width, c.height); x.setTransform(g.k * q, 0, 0, g.k * q, g.x * q, g.y * q); x.globalCompositeOperation = "destination-out"; for (const h of H) taca(x, h.x, h.y + h.terra, h.r * 1.15, "0,0,0", Math.min(1, h.f * 1.3)); x.globalCompositeOperation = "source-over";
    // les ombres de les criatures, cap al costat contrari de cada llum que els arriba (la seua no compta)
    for (const t of Object.values(tdb.towers)) { const [sx, sy0] = tdbS(...tdb.world.slots[t.slot]), sy = sy0 + 34; for (const h of H) { if (h.slot === t.slot) continue; const dx = sx - h.x, dy = sy - h.y - h.terra, d = Math.hypot(dx, dy); if (d > h.r * 1.2 || d < 30) continue; const a = h.f * cau(d / (h.r * 1.2)), l = 50 + 60 * d / h.r;
      x.save(); x.translate(sx, sy); x.rotate(Math.atan2(dy, dx)); x.translate(l * 0.55, 0); x.scale(1, 0.32); taca(x, 0, 0, l, "2,3,12", Math.min(0.8, a * 1.3)); x.restore(); } }
    // la claror a terra i a l'aire
    x.globalCompositeOperation = "screen"; for (const h of H) { taca(x, h.x, h.y + h.terra, h.r, h.c, 0.26 * h.f); taca(x, h.x, h.y, h.r * 0.4, h.c, 0.22 * h.f); }
    // el relleu del camí: encés per on li pega cada llum, i fosc per darrere
    x.lineCap = "butt"; for (const [vx, vy, nx, ny, tx, ty] of G.vores) { let ombra = 0; const tros = (w, col, s = 0) => { x.lineWidth = w; x.strokeStyle = col; x.beginPath(); x.moveTo(vx - tx + nx * s, vy - ty + ny * s); x.lineTo(vx + tx + nx * s, vy + ty + ny * s); x.stroke(); };
      for (const h of H) { const dx = h.x - vx, dy = h.y + h.terra - vy, d = Math.hypot(dx, dy) || 1; if (d > h.r) continue; const cara = (dx * nx + dy * ny) / d, a = h.f * cau(d / h.r); if (cara > 0.05) tros(3, `rgba(${h.c},${Math.min(0.9, a * cara * 1.1).toFixed(3)})`, -1.5); else ombra += a * -cara; }
      if (ombra > 0.03) { x.globalCompositeOperation = "source-over"; tros(9, `rgba(2,3,12,${Math.min(0.3, ombra * 0.3).toFixed(3)})`, 4.5); x.globalCompositeOperation = "screen"; } }
  }
  let G = null, clau = "";
  function munta() {
    document.querySelectorAll(".tdb-ll").forEach(e => e.remove()); $("tdb-map")?.querySelectorAll(".tdb-ll").forEach(e => e.remove()); G = null; clau = "-";
    const L = tdbLlumDe(), m = L && $("tdb-map"), w = m?.clientWidth, h = m?.clientHeight; if (!w || !h) return; const [vx, vy, vw, vh] = tdb.view, k = Math.min(w / vw, h / vh), q = Math.min(1, 1200 / Math.max(w, h));
    const c = document.createElement("canvas"); c.className = "tdb-ll"; c.width = Math.round(w * q); c.height = Math.round(h * q); $("tdb-svg").before(c);
    G = { L, c, q, g: { k, x: (w - vw * k) / 2 - vx * k, y: (h - vh * k) / 2 - vy * k }, vores: vores(L.cami) }; mira();
  }
  // es torna a pintar només si n'hi ha alguna de nova o de menys
  function mira() { if (!G) return; const n = Object.values(tdb.towers).map(t => `${t.slot}${t.id}`).join(); if (n === clau) return; clau = n; pinta(); }
  return { munta, mira };
})();
{ let t = 0; tdbSistema({ nom: "llum-mon", quan: () => !!tdbLlumDe(), tick(dt) { if ((t += dt) < 0.4) return; t = 0; if (tdbSeen()) tdbLlum.mira(); } }); }
{ let t = 0; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { if (tdb && !$("td-battle").hidden) tdbLlum.munta(); }, 180); }); }
