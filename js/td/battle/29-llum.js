// ===== ESTUDI: COMBAT · la llum dels mons (un tros de js/td/battle/: l'ordre dels <script> importa) =====
// (Marc, 28/12) La mateixa llum del mapa dels planetes, món a món. Un món en té si té fitxa a TDB_LLUMS; els altres es queden com estaven.
//   · Direccional: el camí té una vora clara cap al sol i ombra a l'altra banda, i cada criatura fa ombra i una claror del seu color a terra.
//   · Volumètrica: boira i raigs que ixen del punt de llum.   · Gradació: càlid prop de la llum i fred lluny, en una capa damunt de tot.
// Tot és quiet: es pinta en dos llenços quan s'obri el mapa (i el de les criatures, quan en poses o en lleves una). No costa res en cada quadre.
/**
 * @typedef {Object} LlumMon
 * @property {[number, number]} sol    d'on ve la llum, en coordenades del mapa (pot ser fora)
 * @property {[number, number]} cap    cap a on apunten els raigs
 * @property {string} calid            el color de la llum, "r,g,b"
 * @property {string} fred             el de l'ombra i de les vores
 * @property {number} ample            l'obertura del feix, en graus
 * @property {number} raigs            quants raigs
 * @property {number} cami             l'amplària del camí
 * @property {number} [forca]          1: normal
 */
const TDB_LLUMS = {
  1: { sol: [-160, -330], cap: [1000, 620], calid: "255,196,118", fred: "58,70,190", ample: 64, raigs: 9, cami: 86, forca: 0.68 }, // la Biblioteca: un finestral amb la llum de la vesprada
};
const tdbLlumDe = () => tdb && TDB_LLUMS[(tdb.world.base || tdb.world).id];
const tdbLlum = (() => {
  const suau = (x, X, Y, R, c, a) => { const g = x.createRadialGradient(X, Y, 0, X, Y, R); for (let i = 0; i <= 10; i++) { const q = i / 10; g.addColorStop(q, `rgba(${c},${(a * (Math.exp(-4 * q * q) - Math.exp(-4)) / (1 - Math.exp(-4))).toFixed(4)})`); } return g; };
  const rgb = h => /^#[0-9a-f]{6}$/i.test(h || "") ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join() : "200,210,255", atzar = i => { const v = Math.sin((i + 1) * 78.233) * 43758.5453; return v - Math.floor(v); };
  const llenc = (w, h, q) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); return c; };
  // del mapa al llenç: g.k píxels per unitat, i on cau el 0,0
  function mides() { const m = $("tdb-map"), w = m.clientWidth, h = m.clientHeight, [vx, vy, vw, vh] = tdb.view; if (!w || !h) return null; const k = Math.min(w / vw, h / vh); return { w, h, k, x: (w - vw * k) / 2 - vx * k, y: (h - vh * k) / 2 - vy * k }; }
  const posa = (c, g, q) => { const x = c.getContext("2d"); x.setTransform(g.k * q, 0, 0, g.k * q, g.x * q, g.y * q); return x; };
  const cami = x => { x.lineJoin = x.lineCap = "round"; x.beginPath(); for (const P of tdb.paths) for (let d = 0; d <= P.total + 14; d += 14) { const [a, b] = tdbS(...P.at(Math.min(d, P.total))); d ? x.lineTo(a, b) : x.moveTo(a, b); } };
  function pintaFons(c, g, q, L) {
    const x = posa(c, g, q), f = L.forca || 1, S = tdbS(...L.sol), T = tdbS(...L.cap), dx = T[0] - S[0], dy = T[1] - S[1], D = Math.hypot(dx, dy), u = [dx / D, dy / D], R = D * 1.55, a0 = Math.atan2(dy, dx), tot = () => x.fillRect(-9000, -9000, 18000, 18000);
    // el relleu del camí: l'ombra a fora, a la banda contrària de la llum, i la vora encesa a dins
    const capa = (fes) => { const o = llenc(g.w, g.h, q), y = posa(o, g, q); fes(y); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(o, 0, 0); x.restore(); }, W = L.cami;
    capa(y => { for (let i = 1; i <= 6; i++) { y.save(); y.translate(u[0] * i * 3.4, u[1] * i * 3.4); cami(y); y.strokeStyle = "rgba(2,3,12,.13)"; y.lineWidth = W + 5 - i; y.stroke(); y.restore(); } y.globalCompositeOperation = "destination-out"; cami(y); y.lineWidth = W; y.strokeStyle = "#000"; y.stroke(); });
    capa(y => { cami(y); y.lineWidth = W; y.strokeStyle = suau(y, S[0], S[1], R * 1.15, L.calid, 0.85 * f); y.stroke(); y.globalCompositeOperation = "destination-out"; y.translate(u[0] * 2.6, u[1] * 2.6); cami(y); y.lineWidth = W; y.strokeStyle = "#000"; y.stroke(); });
    // la boira i els raigs
    x.globalCompositeOperation = "screen"; x.fillStyle = suau(x, S[0], S[1], R * 1.1, L.calid, 0.3 * f); tot(); x.fillStyle = suau(x, T[0] + dx * 0.25, T[1] + dy * 0.25, R * 0.8, L.fred, 0.2 * f); tot();
    for (let i = 0; i < L.raigs; i++) { const a = a0 + ((i + 0.2 + atzar(i) * 0.6) / L.raigs - 0.5) * L.ample * Math.PI / 180, w = (0.35 + atzar(i + 40) * 0.65) * L.ample / L.raigs * Math.PI / 180, l = R * (0.7 + atzar(i + 90) * 0.4), al = f * (0.05 + atzar(i + 7) * 0.07);
      for (let j = 0; j < 6; j++) { const v = w * (0.18 + j * 0.17); x.fillStyle = suau(x, S[0], S[1], l, L.calid, al / 2.2); x.beginPath(); x.moveTo(...S); x.arc(S[0], S[1], l, a - v, a + v); x.fill(); } }
    // el cristall també fa llum
    const K = tdbS(...tdb.world.crystal), bosc = tdBase(tdb.world.mode) === "forestal"; x.fillStyle = suau(x, K[0], K[1], 330, bosc ? "150,240,120" : "74,216,255", 0.2 * f); x.fillRect(K[0] - 340, K[1] - 340, 680, 680);
  }
  function pintaCriatures(c, g, q, L) {
    const x = posa(c, g, q), S = tdbS(...L.sol), f = L.forca || 1; x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.restore();
    for (const t of Object.values(tdb.towers)) { const [sx, sy] = tdbS(...tdb.world.slots[t.slot]), y = sy + 34, a = Math.atan2(y - S[1], sx - S[0]);
      x.save(); x.translate(sx, y); x.scale(1, 0.62); x.fillStyle = suau(x, 0, 0, 150, rgb(TD_GLOW[TD_DEFENDERS[t.id].subj]), 0.26 * f); x.fillRect(-150, -150, 300, 300); x.restore();
      x.save(); x.translate(sx, y); x.rotate(a); x.translate(46, 0); x.scale(1, 0.3); x.fillStyle = suau(x, 0, 0, 92, "2,3,12", 0.75 * f); x.fillRect(-92, -92, 184, 184); x.restore(); }
  }
  let G = null, clau = "";
  const fora = () => { document.querySelectorAll(".tdb-ll").forEach(e => e.remove()); $("tdb-map")?.querySelectorAll(".tdb-ll").forEach(e => e.remove()); G = null; clau = ""; };
  function munta() {
    fora(); const L = tdbLlumDe(), g = L && mides(); if (!g) return; const q = Math.min(1, 1500 / Math.max(g.w, g.h)), a = llenc(g.w, g.h, q), b = llenc(g.w, g.h, q * 0.5), d = document.createElement("div"); a.className = "tdb-ll"; b.className = "tdb-ll"; d.className = "tdb-ll dalt";
    pintaFons(a, g, q, L); $("tdb-svg").before(a, b);
    const px = p => { const [X, Y] = tdbS(...p); return `${(X * g.k + g.x).toFixed(0)}px ${(Y * g.k + g.y).toFixed(0)}px`; }, R = Math.hypot(L.cap[0] - L.sol[0], L.cap[1] - L.sol[1]) * g.k, f = L.forca || 1;
    d.style.background = `radial-gradient(circle at ${px(L.sol)}, rgba(${L.calid},${0.11 * f}) 0, rgba(${L.calid},${0.05 * f}) ${(R * 0.55).toFixed(0)}px, rgba(${L.fred},${0.05 * f}) ${(R * 1.05).toFixed(0)}px, rgba(${L.fred},${0.1 * f}) ${(R * 1.6).toFixed(0)}px)`; $("tdb-svg").after(d);
    G = { L, g, q: q * 0.5, b }; mira();
  }
  // les criatures: només si n'hi ha alguna de nova o de menys
  function mira() { if (!G) return; const k = Object.values(tdb.towers).map(t => `${t.slot}${t.id}`).join(); if (k === clau) return; clau = k; pintaCriatures(G.b, G.g, G.q, G.L); }
  return { munta, mira, fora };
})();
{ let t = 0; tdbSistema({ nom: "llum-mon", quan: () => !!tdbLlumDe(), tick(dt) { if ((t += dt) < 0.4) return; t = 0; if (tdbSeen()) tdbLlum.mira(); } }); }
{ let t = 0; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { if (tdb && !$("td-battle").hidden) tdbLlum.munta(); }, 180); }); }
