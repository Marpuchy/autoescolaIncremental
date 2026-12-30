// ===== ESTUDI: LA LLUM DE LES SALES (sales d'estudi, vestíbuls, nau i Estació) =====
// (Marc, 28/12: «les llums de tots els mapes i sales», pintades) La sala d'estudi d'Informàtica la porta dins del dibuix (tools/llum-sala.js). A la resta la posa
// este fitxer amb dues imatges quietes, pintades una vegada en un llenç i guardades:
//   · terra: entre la sala i els mobles. El bassal que fa cada llum al terra i l'ombra de cada moble, cap al costat contrari de la llum forta.
//   · aire: damunt de tot. El que cau lluny de les llums, més fosc; al voltant de cada una, la seua claror; i els raigs (finestres, focus), que s'obrin.
// La llum ix només del que en fa: el portal i el cristall es busquen sols en els punts de la sala; la resta va a TD_SALES_LLUM.
/**
 * @typedef {Object} LlumSala   coordenades de l'escena (1600 × 900)
 * @property {number} x
 * @property {number} y
 * @property {string} c   "r,g,b"
 * @property {number} r   fins on arriba
 * @property {number} f   força (0 … 1)
 * @property {boolean} [cel]   entra del cel de la Glacera: de nit, l'aurora; de dia (primavera.js), el sol
 * @property {[number, number, number]} [t]   el bassal al terra: x, z i radi, en metres
 */
/**
 * @typedef {Object} FitxaSala
 * @property {number} fosc   com de fosc és on no arriba cap llum
 * @property {number} [dia]  quanta fosca lleva el dia, a la Glacera que reviu
 * @property {string} to     el color de la fosca
 * @property {string} [portal]    el color del portal
 * @property {LlumSala[]} llums
 * @property {{ a: number[], b: number[], c: string, f: number, suau?: boolean }[]} [raigs]   (suau: naix a poc a poc, per a un forat que ja es veu clar) d'on ix ([x0, x1, y]) i on cau ([x0, x1, y])
 * @property {{ r: number, f: number, c: string }} [sol]   el sol de l'Estació: la claror va amb ell
 */
const TD_CAM = { cx: 800, cy: 380, eye: 1.7, d: 4, f: 1500 }, TD_CAM_NAU = { cx: 800, cy: 410, eye: 1.45, d: 3.1, f: 1150 }; // (les càmeres dels generadors)
const lsL = (x, y, c, r, f, t) => ({ x, y, c, r, f, t });
const LS = { calid: "255,196,110", blanc: "232,240,255", cian: "90,220,255", verd: "90,240,150", rosa: "255,90,180", lila: "176,124,255", taronja: "255,140,60" };
const TD_SALES_LLUM = {
  // --- les sales d'estudi
  forestal: { fosc: 0.5, to: "10,7,3", portal: "150,240,130", raigs: [{ a: [770, 970, 240], b: [500, 1240, 780], c: "240,248,205", f: 0.36, suau: true }], // de dia: el sol entra pel forat del tronc; i els bolets
    llums: [lsL(870, 262, "240,248,205", 560, 0.75, [0.4, 5.6, 2.6]), lsL(800, 665, "206,255,136", 320, 0.6, [0, 4.6, 1.9]), lsL(316, 588, "206,255,136", 90, 0.5), lsL(596, 576, "206,255,136", 80, 0.5), lsL(1006, 602, LS.cian, 80, 0.5), lsL(160, 610, "206,255,136", 100, 0.5), lsL(1180, 590, "206,255,136", 80, 0.4)] },
  abi: { fosc: 0.42, to: "2,5,16", portal: LS.cian, llums: [lsL(800, 690, LS.cian, 340, 0.5, [0, 4.4, 1.8]), lsL(454, 268, "60,140,190", 210, 0.4), lsL(1144, 268, "60,140,190", 210, 0.4), lsL(1442, 268, "60,140,190", 210, 0.4), lsL(274, 526, "120,240,210", 190, 0.5), lsL(1444, 470, LS.verd, 170, 0.55), lsL(428, 562, "255,90,60", 110, 0.5), lsL(196, 264, LS.verd, 110, 0.4)] },
  abf: { fosc: 0.42, to: "2,18,24", portal: "110,240,200", raigs: [[330, 480, 60, 420], [760, 900, 560, 900], [1130, 1270, 1010, 1330]].map(([a, b, c, d]) => ({ a: [a, b, -60], b: [c, d, 760], c: "150,240,220", f: 0.16 })), // la claror de la superfície, que travessa la cúpula
    llums: [lsL(820, -120, "140,236,220", 1000, 0.75), lsL(800, 660, "255,140,170", 330, 0.35, [0, 4.4, 1.8]), lsL(800, 560, "230,250,255", 70, 0.5)] },
  mti: { fosc: 0.42, to: "4,3,14", portal: LS.cian, llums: [lsL(800, 440, "150,80,200", 800, 0.4), lsL(1090, 166, "255,226,180", 210, 0.5), lsL(800, 690, LS.cian, 340, 0.5, [0, 4.4, 1.8]), lsL(150, 50, LS.cian, 420, 0.5), lsL(1450, 50, LS.rosa, 420, 0.5), lsL(192, 330, LS.cian, 200, 0.3), lsL(280, 550, LS.verd, 210, 0.45), lsL(430, 556, LS.cian, 100, 0.5), lsL(1444, 456, LS.verd, 170, 0.45)] }, // els neons, les pantalles i la ciutat darrere del vidre
  mtf: { fosc: 0.52, to: "8,4,16", portal: "120,240,150", raigs: [{ a: [252, 304, 176], b: [90, 520, 760], c: LS.calid, f: 0.26 }, { a: [20, 84, 64], b: [-150, 260, 800], c: LS.calid, f: 0.22 }], // els fanals, i les finestres enceses dels edificis
    llums: [lsL(278, 180, LS.calid, 330, 0.85, [-3, 5.4, 1.7]), lsL(52, 70, LS.calid, 330, 0.8), lsL(620, 250, LS.calid, 620, 0.3), lsL(1080, 250, LS.calid, 620, 0.3), lsL(800, 538, "150,250,150", 170, 0.5, [0, 4.6, 1.5]), lsL(184, 306, LS.rosa, 120, 0.35)] },
  gli: { dia: 0.45, fosc: 0.44, to: "2,8,28", portal: "110,230,210", raigs: [{ a: [392, 460, 156], b: [190, 660, 780], c: LS.calid, f: 0.2 }, { a: [1136, 1204, 156], b: [940, 1420, 780], c: LS.calid, f: 0.2 }], // els dos llums de la mina i l'aurora de fora
    llums: [lsL(426, 146, LS.calid, 380, 0.85, [-2.2, 4.8, 1.9]), lsL(1170, 146, LS.calid, 380, 0.85, [2.2, 4.8, 1.9]), { ...lsL(800, 320, "110,240,190", 660, 0.4), cel: true }, lsL(280, 484, LS.cian, 200, 0.5), lsL(800, 690, LS.cian, 320, 0.45, [0, 4.4, 1.8]), lsL(1440, 528, "150,220,255", 240, 0.35)] },
  glf: { dia: 0.35, fosc: 0.5, to: "14,6,2", portal: "120,250,190", llums: [lsL(360, 526, "255,170,80", 480, 0.95, [-2.6, 3.4, 2.2]), lsL(800, 620, "255,190,104", 400, 0.7, [0, 4.6, 2.1]), { ...lsL(880, 276, "110,230,200", 420, 0.45), cel: true }] }, // el fanal, les espelmes i l'aurora per la finestra
  // --- els vestíbuls
  abisme: { nau: true, fosc: 0.44, to: "2,5,16", raigs: [589, 1010].map(x => ({ a: [x - 50, x + 50, 34], b: [x - 260, x + 260, 760], c: LS.blanc, f: 0.13 })), llums: [lsL(589, 34, LS.blanc, 520, 0.6, [-1.5, 3.4, 2]), lsL(1010, 34, LS.blanc, 520, 0.6, [1.5, 3.4, 2]), lsL(579, 370, LS.lila, 330, 0.55, [-1.6, 4.4, 1.6]), lsL(1015, 370, LS.verd, 330, 0.55, [1.6, 4.4, 1.6]), lsL(800, 440, LS.cian, 260, 0.45), lsL(108, 298, "60,140,190", 230, 0.45), lsL(1491, 298, "60,140,190", 230, 0.45)] },
  metropoli: { nau: true, fosc: 0.46, to: "6,3,16", raigs: [[80, 118], [1520, 118], [305, 214], [1294, 214]].map(([x, y]) => ({ a: [x - 26, x + 26, y], b: [x - 170, x + 170, 720], c: LS.calid, f: 0.2 })), llums: [...[[80, 120], [1520, 120], [305, 216], [1294, 216]].map(([x, y]) => lsL(x, y, LS.calid, 330, 0.8)), lsL(802, 76, "255,204,120", 260, 0.8), lsL(802, 598, "255,204,120", 330, 0.8, [0, 5, 1.8]), lsL(523, 420, LS.cian, 360, 0.5, [-1.7, 5, 1.6]), lsL(523, 232, LS.cian, 170, 0.5), lsL(1076, 232, LS.verd, 170, 0.5), lsL(990, 160, "190,90,220", 420, 0.3)] },
  glacera: { nau: true, dia: 0.8, fosc: 0.42, to: "2,8,34", llums: [lsL(802, 76, "255,214,140", 260, 0.7), lsL(800, 604, "255,214,140", 380, 0.7), lsL(1241, 430, "255,190,96", 420, 0.95), lsL(1230, 690, "255,190,96", 330, 0.4), lsL(1063, 416, "255,190,96", 190, 0.6), lsL(500, 460, LS.cian, 320, 0.5), { ...lsL(800, 140, "110,236,190", 900, 0.4), cel: true }] },
  // --- la nau
  control: { nau: true, fosc: 0.4, to: "8,12,26", llums: [lsL(800, 236, "210,228,255", 900, 0.8), lsL(800, 402, "100,160,255", 460, 0.45, [0, 3.2, 2.2]), lsL(950, 650, "255,206,120", 230, 0.5), lsL(405, 386, LS.cian, 230, 0.5), lsL(1150, 390, "110,230,160", 200, 0.35)] },
  servidors: { nau: true, fosc: 0.4, to: "4,3,14", llums: [lsL(1052, 370, "255,96,170", 420, 0.85, [1.4, 4.4, 1.7]), lsL(800, 396, "90,240,150", 420, 0.6, [0, 4, 1.8]), lsL(790, 492, "90,150,255", 240, 0.5), lsL(537, 530, LS.lila, 220, 0.5), lsL(966, 578, LS.cian, 160, 0.5), lsL(530, 420, LS.verd, 170, 0.3)], extra: () => tdForjaRecords("servidors").length && tdHeartHave("forja") ? [lsL(1033, 742, "255,130,50", 330, 0.85), lsL(1033, 872, "255,130,50", 260, 0.4)] : [] },
  hivernacle: { nau: true, fosc: 0.4, to: "10,10,6", raigs: [{ a: [600, 1000, 170], b: [380, 1220, 800], c: "226,238,255", f: 0.3 }], llums: [lsL(800, 150, "226,238,255", 760, 0.95, [0, 2.8, 2.6]), lsL(534, 362, "90,190,255", 240, 0.5)] }, // la claraboia
  trofeus: { nau: true, fosc: 0.42, to: "8,10,22", raigs: [[358, 106, 60], [1249, 106, 60], [468, 182, 34], [1141, 182, 34]].map(([x, y, w]) => ({ a: [x - w * 0.6, x + w * 0.6, y], b: [x - w * 3.4, x + w * 3.4, 660], c: "255,240,206", f: 0.2 })), llums: [...[[358, 106], [1249, 106]].map(([x, y]) => lsL(x, y, "255,240,206", 480, 0.8)), ...[[468, 182], [1141, 182]].map(([x, y]) => lsL(x, y, "255,240,206", 340, 0.7)), ...[[452, 528], [512, 505], [1086, 505], [1149, 528]].map(([x, y]) => lsL(x, y, LS.cian, 150, 0.4)), lsL(800, 400, "220,232,255", 520, 0.35, [0, 3, 1.6])] },
  // --- l'Estació: cada sala, amb el que hi ha encés. El sol, on es veu, volta, i la claror va amb ell
  sala1: { fosc: 0.42, to: "14,8,8", sol: { r: 620, f: 0.6, c: "255,206,110" }, raigs: [505, 802, 1097].map(x => ({ a: [x - 22, x + 22, 260], b: [x - 190, x + 190, 760], c: "255,240,200", f: 0.18 })), llums: [505, 802, 1097].map(x => lsL(x, 252, "255,240,200", 330, 0.8)) },
  sala2: { fosc: 0.44, to: "14,8,8", llums: [lsL(800, 345, "120,160,255", 480, 0.7), lsL(800, 610, LS.cian, 330, 0.65), ...[520, 1078].flatMap(x => [lsL(x, 345, LS.cian, 190, 0.45), lsL(x, 210, LS.calid, 150, 0.35)]), lsL(297, 440, "120,190,190", 260, 0.3), lsL(1299, 440, "120,190,190", 260, 0.3)] },
  sala3: { fosc: 0.48, to: "8,5,22", sol: { r: 760, f: 0.7, c: "255,206,110" }, llums: [lsL(250, 500, "255,164,84", 480, 0.95), lsL(300, 760, "255,164,84", 330, 0.4), lsL(800, 400, "110,170,190", 620, 0.3)] },
  sala4: { fosc: 0.48, to: "16,7,8", llums: [lsL(310, 182, LS.verd, 210, 0.6), lsL(1278, 182, LS.rosa, 210, 0.6), lsL(310, 393, "80,170,255", 210, 0.6), lsL(1278, 393, LS.cian, 210, 0.6), lsL(800, 300, "110,180,190", 560, 0.4), lsL(710, 272, LS.taronja, 170, 0.5), lsL(800, 690, "255,200,130", 330, 0.6)] },
  sala5: { fosc: 0.52, to: "12,7,4", llums: [lsL(1120, 350, "150,220,210", 520, 0.5), lsL(781, 272, LS.verd, 160, 0.4)], extra: () => [...(tdSalaMoblada(4) ? [lsL(274, 540, "255,130,50", 560, 1), lsL(400, 770, "255,130,50", 360, 0.45), lsL(560, 577, LS.cian, 150, 0.5)] : [])] }, // el forn, i el finestral de les plantes
  sala6: { fosc: 0.5, to: "8,4,28", llums: [lsL(800, 680, "250,240,255", 380, 0.85), ...[[329, 437], [565, 485], [800, 382], [1034, 485], [1265, 437]].map(([x, y]) => lsL(x, y, "255,240,196", 260, 0.65))] }, // el raig, que rebota d'un espill a l'altre
  sala7: { fosc: 0.5, to: "30,12,2", llums: [lsL(800, 330, "255,206,90", 1050, 1), lsL(800, 760, "255,206,90", 520, 0.5)] },
};
const tdSalaLlum = (() => {
  const X0 = -200, Y0 = -300, AW = 2000, AH = 1500, Q = 0.36, guardades = new Map(); // (la imatge és més gran que l'escena: al mòbil se'n veu per dalt i per baix; i a poca resolució: tot són degradats)
  const cau = q => (Math.exp(-4 * q * q) - Math.exp(-4)) / (1 - Math.exp(-4));
  const taca = (g, x, y, r, c, a, k = 1) => { if (r <= 0) return; g.save(); g.translate(x, y); g.scale(1, k); const d = g.createRadialGradient(0, 0, 0, 0, 0, r); for (let i = 0; i <= 10; i++) d.addColorStop(i / 10, `rgba(${c},${(a * cau(i / 10)).toFixed(4)})`); g.fillStyle = d; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); };
  const llenc = f => { const c = document.createElement("canvas"); c.width = AW * Q; c.height = AH * Q; const g = c.getContext("2d"); g.scale(Q, Q); g.translate(-X0, -Y0); f(g); return `<image class="ls-llum" href="${c.toDataURL()}" x="${X0}" y="${Y0}" width="${AW}" height="${AH}" preserveAspectRatio="none" pointer-events="none"/>`; };
  // un raig: ix de la seua font i s'obri; els costats es perden (unes quantes capes, una dins de l'altra)
  function raig(g, { a: [x0, x1, y], b: [u0, u1, v], c, f, suau }) { const n = 6, m = (x0 + x1) / 2, w = (u0 + u1) / 2, d = g.createLinearGradient(0, y, 0, v); d.addColorStop(0, `rgba(${c},${suau ? 0 : (f / n * 1.5).toFixed(4)})`); if (suau) d.addColorStop(0.3, `rgba(${c},${(f / n).toFixed(4)})`); d.addColorStop(0.5, `rgba(${c},${(f / n * 0.8).toFixed(4)})`); d.addColorStop(1, `rgba(${c},0)`); g.fillStyle = d;
    for (let i = 1; i <= n; i++) { const k = i / n; g.beginPath(); g.moveTo(m + (x0 - m) * k, y); g.lineTo(m + (x1 - m) * k, y); g.lineTo(w + (u1 - w) * k, v); g.lineTo(w + (u0 - w) * k, v); g.fill(); } }
  // el portal i el cristall de la sala, i els mobles (els punts que toquen el terra)
  function trets(layers, F) {
    const L = [...F.llums], M = [], N = [], K = F.nau ? TD_CAM_NAU : TD_CAM; let font = null;
    for (const l of layers) {
      if (l.portal) { const [x, y, , ry] = l.portal; L.push(font = lsL(x, y, F.portal, ry * 4, 0.85)); const z = K.f * K.eye / (Math.max(y + ry * 1.12, K.cy + 150) - K.cy) - K.d; L.push({ ...lsL(x, y, F.portal, 0, 0.9), t: [(x - K.cx) * (z + K.d) / K.f, z - 1.2, 2.8] }); }
      if (l.spot === "upgrades") { const [x, y, w, h] = l.hit; L.push(lsL(x + w / 2, y + h * 0.36, F.portal, 150, 0.35)); }
      if (l.spot === "student") { const [x, y, w, h] = l.hit; N.push([x + w / 2, y + h * 0.55, h * 0.95]); } // (qui juga no es queda mai a les fosques)
      if (["grimori", "bestiary", "mail", "student", "upgrades"].includes(l.spot) && F.portal) { const [x, y, w, h] = l.hit, b = y + h; if (b > K.cy + 160) M.push([x + w / 2, b, l.spot === "student" ? w * 0.42 : Math.min(w * 0.4, 90), h]); }
    }
    return { L, M, N, font, K };
  }
  function terra({ L, M, font, K }) {
    if (!M.length && !L.some(l => l.t)) return ""; return llenc(g => { const s = z => K.f / (z + K.d);
      for (const [x, b, w, h] of M) if (font) { const dx = x - font.x, dy = (b - font.y) * 0.32 + 30, d = Math.hypot(dx, dy) || 1, l = Math.min(230, h * 0.62); // l'ombra, tombada cap enfora del portal i més ampla com més lluny
        for (let i = 0; i < 9; i++) { const k = i / 8; taca(g, x + dx / d * l * k, b - 6 + dy / d * l * k * 0.6, w * (1 + k * 0.5), "2,3,10", 0.17 * (1 - k * 0.72), 0.26); } }
      g.globalCompositeOperation = "screen"; for (const { t, c, f } of L) if (t) { const [x, z, R] = t, y = K.cy + K.eye * s(z), a = K.cy + K.eye * s(z + R), b = K.cy + K.eye * s(Math.max(z - R, -1.6)); taca(g, K.cx + x * s(z), y, R * s(z), c, 0.42 * f, Math.min(0.6, (b - a) / 2 / (R * s(z)))); } });
  }
  function aire({ L, N }, F, fosc) {
    const vora = `<path d="M-3000 -3000H5000V5000H-3000ZM${X0} ${Y0}V${Y0 + AH}H${X0 + AW}V${Y0}Z" fill="rgb(${F.to})" fill-opacity="${fosc.toFixed(3)}" pointer-events="none"/>`;
    return llenc(g => { g.fillStyle = `rgba(${F.to},${fosc})`; g.fillRect(X0, Y0, AW, AH); g.globalCompositeOperation = "destination-out"; for (const l of L) if (l.r) taca(g, l.x, l.y, l.r * 1.25, "0,0,0", Math.min(1, l.f * 1.15)); for (const l of L) if (l.t && !l.r) taca(g, l.x, 700, 520, "0,0,0", 0.55, 0.5); for (const [x, y, d] of N) taca(g, x, y, d, "0,0,0", 0.6);
      g.globalCompositeOperation = "screen"; for (const l of L) if (l.r) { taca(g, l.x, l.y, l.r, l.c, 0.17 * l.f); taca(g, l.x, l.y, l.r * 0.36, l.c, 0.24 * l.f); } for (const R of F.raigs || []) raig(g, R); }) + vora
      + (F.sol ? `<radialGradient id="ls-sol">${[0, 0.2, 0.4, 0.6, 0.8, 1].map(q => `<stop offset="${q}" stop-color="rgb(${F.sol.c})" stop-opacity="${(0.8 * F.sol.f * cau(q)).toFixed(3)}"/>`).join("")}</radialGradient><g class="ml-sol" pointer-events="none"><circle r="${F.sol.r}" fill="url(#ls-sol)"/></g>` : "");
  }
  // les capes d'una sala, amb la llum posada: el terra, davant del primer moble; l'aire, al final
  return (id, layers) => {
    const F = TD_SALES_LLUM[id]; if (!F) return layers;
    const dia = F.dia && tdPrimDia() ? tdPrimLlum() : 0, fosc = F.fosc * (1 - (F.dia || 0) * dia), mes = F.extra?.() || [], clau = `${id}|${fosc.toFixed(2)}|${mes.length}`; let I = guardades.get(clau); // (la vall de la Glacera, de dia, quasi sense fosca)
    if (!I) { const T = trets(layers, { ...F, llums: F.llums.concat(mes).map(l => l.cel && dia > 0.3 ? { ...l, c: "255,240,200", f: l.f + 0.3 * dia } : l) }); guardades.set(clau, I = [terra(T), aire(T, F, fosc)]); if (guardades.size > 12) guardades.delete(guardades.keys().next().value); }
    const n = Math.max(0, layers.findIndex(l => l.spot)); return [...layers.slice(0, n), { svg: I[0] }, ...layers.slice(n), { svg: I[1] }];
  };
})();
