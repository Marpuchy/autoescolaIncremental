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
/**
 * @typedef {Object} LlumMon
 * @property {number} cami      l'amplària del camí
 * @property {number} fosc      com de fosc és on no arriba cap llum
 * @property {Llum[]} [llums]   llums que no es veuen al mapa però hi són (la lluna, d'un cel obert)
 * @property {{ u: number, v: number, c: string, r: number, f: number }[]} [cel]   la lluna, el sol o la claror de dalt: u i v, en parts del mapa que es veu (de 0 a 1; fora, menys o més); r, en vegades el costat llarg. Així val per a qualsevol mida, i també al mòbil
 * @property {{ q: string, r: number, f: number, c?: string, pas?: number, fora?: boolean }[]} [decorat]   les coses dibuixades al fons que fan llum: q, el selector; el lloc i el color, els del dibuix (o c). pas: és una línia, i en fa cada tants punts
 * @property {string} [to]      el color de la fosca "r,g,b" (de sèrie, el blau de la nit)
 * @property {number} [cristall] la força de la llum del cristall (de sèrie 1; de dia, menys)
 * @property {number} [llarga]  quant s'allarguen les ombres de les criatures (el sol baix)
 */
// llums que es repetixen en més d'un món. (fora: no estan al fons, sinó a la capa del joc)
const TDB_FUMERA = { q: ".tdb-vents .mouth, .vent-mouth", fora: true, r: 210, f: 0.6, c: "255,120,48" }, TDB_SOFRE = { q: ".tdb-sulfur > g", fora: true, r: 110, f: 0.35, c: "255,214,74" }; // les xemeneies i els cristalls de sofre
const TDB_METRO = [{ q: ".tdb-holos .hb-box", fora: true, r: 200, f: 0.55, c: "190,124,255" }, { q: ".tdb-gens .gen-box", fora: true, r: 330, f: 0.55, c: "255,204,96" }]; // els anuncis i els generadors
const TDB_LLUMS = {
  1: { cami: 86, fosc: 0.57 }, // la Biblioteca Arcana: tancada i a les fosques. Només el cristall, la torre i les criatures
  2: { cami: 80, fosc: 0.55, decorat: [{ q: ".tdb-led", r: 230, f: 0.6 }] }, // el Laboratori: els LED soldats a la placa
  3: { cami: 84, fosc: 0.55, decorat: [{ q: ".tdb-led", r: 190, f: 0.3 }] }, // els Servidors: les llumetes dels racks
  4: { cami: 92, fosc: 0.4, llums: [{ x: -260, y: -420, c: "196,214,255", r: 2500, f: 0.62 }] }, // el Núvol: a l'aire lliure, de nit. La lluna, dalt a l'esquerra
  5: { cami: 90, fosc: 0.55, decorat: [{ q: ".tdb-jelly", r: 300, f: 0.6, c: "197,140,255" }, { q: ".tdb-led", r: 90, f: 0.2 }] }, // el Servidor Abissal: ací baix no arriba el sol. Les meduses i els racks enfonsats
  6: { cami: 84, fosc: 0.6, decorat: [{ q: ".tdb-slide", r: 520, f: 0.8 }] }, // la Defensa del TFG: la sala d'actes amb els llums apagats, i la pantalla
  // la Terra de Forestal: a l'aire lliure. La lluna ve de dalt a l'esquerra, com les ombres dibuixades de les capçades
  101: { cami: 84, fosc: 0.5, llums: [{ x: -260, y: -380, c: "190,215,255", r: 1500, f: 0.4 }], decorat: [{ q: ".tdb-ffly", r: 130, f: 0.5 }] }, // la Sendera: poca lluna entre les copes, i les cuques de llum
  102: { cami: 84, fosc: 0.46, llums: [{ x: -260, y: -420, c: "196,214,255", r: 2300, f: 0.62 }], decorat: [{ q: ".tdb-ffly", r: 90, f: 0.3 }] }, // la Pineda: el bosc més obert, més lluna
  103: { cami: 84, fosc: 0.46, llums: [{ x: -260, y: -420, c: "196,214,255", r: 1900, f: 0.55 }, { x: 110, y: 474, c: "170,220,255", r: 330, f: 0.5 }], decorat: [{ q: ".tdb-ffly", r: 90, f: 0.3 }] }, // el Riu: la lluna i el seu reflex a l'aigua
  104: { cami: 84, fosc: 0.5, decorat: [{ q: "path.tdb-ember", r: 210, f: 0.6, c: "255,112,36" }, { q: "circle.tdb-ember", r: 70, f: 0.35 }] }, // la Muntanya Cremada: les brases, i res més
  105: { cami: 84, fosc: 0.55, decorat: [{ q: ".tdb-heartbeat", r: 520, f: 0.4, c: "255,206,120" }, { q: ".tdb-sap", r: 130, f: 0.17, c: "206,255,130", pas: 130 }] }, // el Cor del Bosc: el cor de l'arbre i la saba de les arrels
  106: { cami: 84, fosc: 0.42, to: "44,18,30", llarga: 2, cristall: 0.35, llums: [{ x: -500, y: -260, c: "255,176,92", r: 2500, f: 0.7 }] }, // les Dunes: l'únic de dia. El sol de la vesprada, baix
  // l'Abisme: el fons del mar. Fins al 2 encara baixa un poc de claror de la superfície; del 3 en avant la foscor és del joc (02-foscor.js), i ací només es posen les llums
  201: { cami: 88, fosc: 0.34, cel: [{ u: 0.3, v: -0.3, c: "90,170,220", r: 1.1, f: 0.35 }], decorat: [{ q: ".tdb-led", r: 110, f: 0.35 }] },
  202: { cami: 88, fosc: 0.36, cel: [{ u: 0.3, v: -0.3, c: "90,170,220", r: 1, f: 0.28 }], decorat: [{ q: ".tdb-led", r: 110, f: 0.35 }, TDB_FUMERA] },
  203: { cami: 88, fosc: 0.1, decorat: [{ q: ".tdb-led", r: 110, f: 0.35 }] },
  204: { cami: 88, fosc: 0.1, decorat: [{ q: ".tdb-led", r: 110, f: 0.35 }] },
  205: { cami: 88, fosc: 0.08, decorat: [{ q: ".tdb-led", r: 110, f: 0.35 }, TDB_FUMERA] },
  206: { cami: 88, fosc: 0.08, cristall: 0.25, decorat: [TDB_FUMERA, TDB_SOFRE] },
  301: { cami: 88, fosc: 0.38, cel: [{ u: 0.3, v: -0.3, c: "120,220,200", r: 1.15, f: 0.42 }] },
  302: { cami: 88, fosc: 0.4, cel: [{ u: 0.3, v: -0.3, c: "120,220,200", r: 1.05, f: 0.34 }], decorat: [TDB_FUMERA] },
  303: { cami: 88, fosc: 0.1 }, 304: { cami: 88, fosc: 0.1 },
  305: { cami: 88, fosc: 0.08, decorat: [TDB_FUMERA] },
  306: { cami: 88, fosc: 0.08, cristall: 0.25, decorat: [TDB_FUMERA, TDB_SOFRE] },
  // la Metròpoli d'Informàtica: de nit, entre gratacels. Els rètols de neó, les finestres enceses, els anuncis i els generadors
  ...Object.fromEntries([401, 402, 403, 404, 405, 406].map(i => [i, { cami: 88, fosc: 0.3, decorat: [{ q: ".tdb-neon", r: 270, f: 0.75 }, { q: 'rect[fill="#ffd27a"]', r: 85, f: 0.2, c: "255,196,110" }, { q: ".tdb-led", r: 80, f: 0.35 }, ...TDB_METRO] }])),
  // la de Forestal: el parc, a cel obert. La lluna, dalt a l'esquerra (com les ombres de les copes)
  ...Object.fromEntries([501, 502, 503, 504, 505, 506].map(i => [i, { cami: 88, fosc: 0.5, cel: [{ u: -0.16, v: -0.45, c: "190,206,255", r: 1.35, f: 0.6 }], decorat: TDB_METRO }])),
  // la Glacera de Marc, per dins de la mina
  601: { cami: 104, fosc: 0.55, decorat: [{ q: 'circle[fill="#ffb45a"][r="58"]', r: 420, f: 0.85, c: "255,176,92" }] }, // l'entrada: els fanals dels puntals
  602: { cami: 104, fosc: 0.55, decorat: [{ q: 'circle[r="14"][fill="#c8d4e0"]', r: 380, f: 0.45, c: "190,220,245" }, { q: 'rect[fill="#5ad8ff"][width="24"]', r: 210, f: 0.55 }, { q: ".tdb-led", r: 90, f: 0.3 }] }, // els ventiladors: la claror de fora, que es cola entre les aspes, i les pantalles
  603: { cami: 104, fosc: 0.5, decorat: [{ q: 'circle[fill="#5fffb8"][r="50"]', r: 430, f: 0.8 }] }, // la galeria inundada: les llums d'emergència
  604: { cami: 104, fosc: 0.5, to: "14,2,8", decorat: [{ q: 'circle[fill="#ff3a2a"][r="62"]', r: 520, f: 0.8, c: "255,72,52" }] }, // el magatzem: les alarmes
  605: { cami: 104, fosc: 0.42, cel: [{ u: 0.5, v: -0.5, c: "120,220,220", r: 1.2, f: 0.3 }], decorat: [{ q: 'ellipse[ry="22"][opacity="0.14"]', r: 270, f: 0.6 }] }, // el pou de cristall: les pinyes, i l'aurora que entra per dalt
  606: { cami: 104, fosc: 0.4, decorat: [{ q: ".tdb-llac .sh-heart-glow", r: 1000, f: 0.6, c: "255,200,90" }] }, // el Cor, dins del llac
  // la d'Alba, per fora i al llarg del dia: el sol del matí, el cel blanc, la posta, quasi de nit, de nit i l'alba
  701: { cami: 104, fosc: 0.3, to: "30,66,110", llarga: 2, cristall: 0.3, cel: [{ u: -0.12, v: -0.4, c: "255,226,160", r: 1.5, f: 0.75 }] },
  702: { cami: 104, fosc: 0.24, to: "50,66,84", cristall: 0.35, cel: [{ u: 0.5, v: -0.6, c: "240,246,255", r: 1.6, f: 0.6 }] },
  703: { cami: 104, fosc: 0.42, to: "36,16,60", llarga: 2.2, cristall: 0.5, cel: [{ u: 0.3, v: 1.4, c: "255,166,92", r: 1.4, f: 0.75 }], decorat: [{ q: 'rect[fill="#ffe27a"]', r: 260, f: 0.75, c: "255,206,110" }] },
  704: { cami: 104, fosc: 0.45, to: "18,12,30", cristall: 0.7, llarga: 1.8, cel: [{ u: 0.3, v: 1.4, c: "255,150,96", r: 1.15, f: 0.45 }] },
  705: { cami: 104, fosc: 0.42, cel: [{ u: 0.5, v: -0.45, c: "110,240,190", r: 1.25, f: 0.4 }], decorat: [{ q: 'path[fill="#ffe08a"]', r: 520, f: 0.9, c: "255,184,92" }] }, // l'aurora, i la tenda amb llum
  706: { cami: 104, fosc: 0.26, to: "20,60,90", llarga: 2, cristall: 0.35, cel: [{ u: 0.35, v: -0.5, c: "255,206,170", r: 1.5, f: 0.65 }], decorat: [{ q: ".tdb-llac .sh-heart-glow", r: 640, f: 0.45, c: "255,216,120" }] },
  // la primavera
  621: { cami: 104, fosc: 0.3, to: "10,22,40", cristall: 0.8, cel: [{ u: -0.2, v: -0.4, c: "255,236,190", r: 1.15, f: 0.75 }], decorat: [{ q: 'circle[fill="#ffc86a"][r="78"]', r: 380, f: 0.75, c: "255,176,92" }] }, // el sol entra per l'antena i es va perdent cap a la mina
  721: { cami: 104, fosc: 0.24, to: "20,50,60", llarga: 1.6, cristall: 0.3, cel: [{ u: -0.12, v: -0.4, c: "255,232,170", r: 1.5, f: 0.65 }] },
  // els nivells de l'Estació
  1011: { cami: 100, fosc: 0.52, decorat: [{ q: 'circle[fill="#ffc86a"][r="62"]', r: 420, f: 0.8, c: "255,196,104" }] }, // els llums de lectura
  1012: { cami: 100, fosc: 0.48, decorat: [{ q: 'g[opacity="1"] > rect[fill="#16203a"]', r: 210, f: 0.32, c: "106,224,255" }] }, // els armaris encesos (les còpies, no)
  1013: { cami: 100, fosc: 0.45, decorat: [{ q: 'circle[r="31"][fill="#e8f0ea"]', r: 220, f: 0.5, c: "255,224,164" }] }, // les esferes dels manòmetres
  1014: { cami: 100, fosc: 0.42, cel: [{ u: 0.3, v: -0.5, c: "90,150,220", r: 1.1, f: 0.3 }] }, // la línia està morta: només un poc de claror de dalt
  1015: { cami: 100, fosc: 0.5, decorat: [{ q: 'path[stroke="#ffb03a"][stroke-width="7"]', r: 430, f: 0.75, c: "255,190,104" }] }, // el torn de nit: un focus damunt de cada zona de treball
  1016: { cami: 100, fosc: 0.5, decorat: [{ q: 'circle[fill="#fff4c8"][r="34"]', r: 380, f: 0.75, c: "255,232,176" }] }, // les bombetes
  1017: { cami: 100, fosc: 0.24, decorat: [{ q: 'circle[fill="#fff0b8"][r="42"]', r: 330, f: 0.65, c: "255,226,150" }] }, // les balises (el sol, que volta, el pinta 27-uniques-estacio.js)
  1111: { cami: 100, fosc: 0.5, cel: [{ u: -0.16, v: -0.45, c: "190,215,255", r: 1.1, f: 0.4 }], llums: [{ x: 640, y: 570, c: "206,226,255", r: 720, f: 0.6 }] }, // la lluna, i el clar on cau de ple
  1112: { cami: 100, fosc: 0.48, to: "20,8,4", llums: [{ x: 800, y: 520, c: "255,222,160", r: 1250, f: 0.7 }] }, // dins del tronc: la claror que cau pel forat de dalt
  1113: { cami: 100, fosc: 0.4, cel: [{ u: 0.3, v: -0.35, c: "130,226,214", r: 1.15, f: 0.5 }] },
  1114: { cami: 100, fosc: 0.44, cel: [{ u: 0.3, v: -0.35, c: "130,226,214", r: 1.05, f: 0.4 }] },
  1115: { cami: 100, fosc: 0.44, cel: [{ u: -0.16, v: -0.45, c: "196,210,255", r: 1.35, f: 0.6 }] },
  1116: { cami: 100, fosc: 0.44, cel: [{ u: 1.1, v: -0.45, c: "200,232,255", r: 1.4, f: 0.6 }] }, // la lluna, a través dels vidres (els raigs dibuixats)
  1117: { cami: 100, fosc: 0.3, to: "30,54,104", llarga: 2.2, cristall: 0.3, cel: [{ u: -0.2, v: 0.1, c: "255,206,160", r: 1.5, f: 0.75 }] }, // el primer sol, ran de terra
  // Nadal i Reis: la plaça amb els arbres encesos, el desert amb l'estrella i el taller
  ...Object.fromEntries([981, 982, 983, 984, 985, 986].map(i => [i, { cami: 104, fosc: 0.46, cel: [{ u: -0.16, v: -0.45, c: "190,212,255", r: 1.3, f: 0.5 }], decorat: [{ q: 'circle[r="9"][opacity="0.22"]', r: 120, f: 0.2 }] }])),
  ...Object.fromEntries([971, 972, 973, 974, 975, 976].map(i => [i, { cami: 104, fosc: 0.44, to: "10,5,28", llarga: 1.6, cel: [{ u: -0.14, v: -0.45, c: "255,236,190", r: 1.35, f: 0.6 }], decorat: [{ q: 'path[fill="#fff3b0"]', r: 220, f: 0.5, c: "255,240,180" }] }])),
  ...Object.fromEntries([961, 962, 963, 964, 965, 966].map(i => [i, { cami: 106, fosc: 0.5, to: "14,6,4", decorat: [{ q: 'rect[fill="#a8703e"]', r: 330, f: 0.65, c: "255,196,112" }] }])),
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
    return [{ x: cx, y: cy, c: bosc ? "150,240,120" : "74,216,255", r: 620, f: L.cristall ?? 1, terra: 40 }, ...[-1, 1].map(s => ({ x: ex + s * 60, y: ey + 54, c: fanal, r: 170, f: 0.5, terra: 0 })),
      ...G.decorat, ...(L.cel || []).map(l => { const [vx, vy, vw, vh] = tdb.view; return { terra: 0, ...l, x: vx + vw * l.u, y: vy + vh * l.v, r: Math.max(vw, vh) * l.r }; }), ...(L.llums || []).map(l => { const [x, y] = tdbS(l.x, l.y); return { terra: 0, ...l, x, y }; }),
      ...Object.values(tdb.towers).flatMap(t => { const f = tdbBrilla(t.id); if (!f) return []; const [x, y] = tdbS(...tdb.world.slots[t.slot]), D = TD_DEFENDERS[t.id]; return [{ x, y: y - 8, c: colorDe(t, D), r: 300, f: 0.75 * f, terra: 42, slot: t.slot }]; })];
  }
  // les coses del fons que fan llum: on són i de quin color (es mira una vegada, en obrir el mapa)
  function decorat(L) {
    const bg = $("tdb-bg"), M = bg?.getCTM()?.inverse(); if (!M) return []; return (L.decorat || []).flatMap(({ q, r, f, c, pas, fora }) => [...(fora ? $("tdb-play") : bg).querySelectorAll(q)].flatMap(e => {
      if (pas) { const n = Math.floor(e.getTotalLength() / pas); return Array.from({ length: n }, (_, i) => { const p = e.getPointAtLength((i + 0.5) * pas), [x, y] = tdbS(p.x, p.y); return { x, y, c, r, f, terra: 0 }; }); }
      const b = e.getBBox(), m = M.multiply(e.getCTM()), X = b.x + b.width / 2, Y = b.y + b.height / 2, [x, y] = tdbS(m.a * X + m.c * Y + m.e, m.b * X + m.d * Y + m.f), F = {}; for (const n of [e, ...e.querySelectorAll("[fill]")]) { const v = n.getAttribute("fill"); if (v) F[v] = (F[v] || 0) + 1; }
      return [{ x, y, c: c || rgb(Object.keys(F).sort((a, z) => F[z] - F[a])[0]), r, f, terra: 0 }]; }));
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
    x.fillStyle = `rgba(${L.to || "3,5,18"},${L.fosc})`; x.fillRect(0, 0, c.width, c.height); x.setTransform(g.k * q, 0, 0, g.k * q, g.x * q, g.y * q); x.globalCompositeOperation = "destination-out"; for (const h of H) taca(x, h.x, h.y + h.terra, h.r * 1.15, "0,0,0", Math.min(1, h.f * 1.3)); x.globalCompositeOperation = "source-over";
    // les ombres de les criatures, cap al costat contrari de cada llum que els arriba (la seua no compta)
    for (const t of Object.values(tdb.towers)) { const [sx, sy0] = tdbS(...tdb.world.slots[t.slot]), sy = sy0 + 34; for (const h of H) { if (h.slot === t.slot) continue; const dx = sx - h.x, dy = sy - h.y - h.terra, d = Math.hypot(dx, dy); if (d > h.r * 1.2 || d < 30) continue; const a = h.f * cau(d / (h.r * 1.2)), l = (50 + 60 * d / h.r) * (h.slot == null && h.r > 1000 ? L.llarga || 1 : 1);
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
    G = { L, c, q, g: { k, x: (w - vw * k) / 2 - vx * k, y: (h - vh * k) / 2 - vy * k }, vores: vores(L.cami), decorat: decorat(L) }; mira();
  }
  // es torna a pintar només si n'hi ha alguna de nova o de menys
  function mira() { if (!G) return; const n = Object.values(tdb.towers).map(t => `${t.slot}${t.id}`).join(); if (n === clau) return; clau = n; pinta(); }
  return { munta, mira };
})();
{ let t = 0; tdbSistema({ nom: "llum-mon", quan: () => !!tdbLlumDe(), tick(dt) { if ((t += dt) < 0.4) return; t = 0; if (tdbSeen()) tdbLlum.mira(); } }); }
{ let t = 0; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { if (tdb && !$("td-battle").hidden) tdbLlum.munta(); }, 180); }); }
