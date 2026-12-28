// ===== ESTUDI: la primavera de la Glacera =====
// (Marc, 28/12) Quan l'anell de l'Estació es tanca (les 7 peces), la Glacera reviu a poc a poc, amb els dies de VERES: canvis grans els dies 1, 3, 7,
// 14 i 30, i cada dia alguna cosa menuda (un caramell menys, una flor més). El cel va amb l'hora real: sol de dia, aurora de nit. Les cases del poble
// només ixen si s'ha fet la missió de 10 cors de Filomena, i cada tres dies n'hi ha una més.
// Els dibuixos porten marques (tools/sala-glacera.js: ~b:dia~, ~v:dia~, ~c:dia~, ~p:n~, ~d~, ~n~, ~l~, ~x~) i capes amb «gd» (el color que van
// agafant). Ací només es calcula quin dia és i es pinta: no hi ha cap estat més que dues dates, td.npc.dit.primavera i td.npc.dit.poble.
const TD_PRIM_FI = 30;
let tdPrimForca = null; // (proves i mode desenvolupador: { dia, hora })
const tdPrimMitja = t => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); };
const tdPrimFa = t => Math.max(0, Math.round((tdPrimMitja(Date.now()) - tdPrimMitja(t)) / 864e5)); // (dies de calendari; l'arredonit salva el canvi d'hora)
// la data d'una cosa que passa una vegada: es guarda el primer dia que es veu. Si l'altra persona la té d'abans, val la seua (tots dos veuen el mateix)
function tdPrimData(k, passa) {
  if (!passa) return 0;
  const meu = tdMeu().npc.dit[k]; if (!meu && !tdViewingOf) tdNpcFes(N => { N.dit[k] ||= Date.now(); });
  return Math.min(meu || Date.now(), Number(tdShareOther?.data?.npc?.dit?.[k]) || Infinity);
}
// quants dies fa que es va tancar l'anell (0: el mateix dia; null: encara no)
const tdPrimDia = () => { if (!tdEstacioOberta() || tdPecesFetes() < TD_ESTACIO.length) return null; const d = tdPrimData("primavera", true); return tdPrimForca?.dia ?? tdPrimFa(d); };
// les cases del poble que ja hi ha: 3 el primer dia, i una més cada tres dies
const tdPrimCases = () => { const t = tdPrimData("poble", tdPobleTornat()); return t ? 3 + Math.floor(tdPrimFa(t) / 3) : 0; };
// els dos nivells de la primavera (data-primavera.js): s'obrin el dia 7, i passar-los dona un vestit
const TD_PRIM_OBRI = 7, TD_PRIM_VESTIT = { informatic: "brot", forestal: "flora" };
const tdPrimObert = () => (tdPrimDia() ?? -1) >= TD_PRIM_OBRI;
function tdPrimGuanyat(w) {
  const id = TD_PRIM_VESTIT[tdBase(w.mode)]; if (td.suits.got.includes(id)) return []; td.suits.got.push(id); // (tdbFinish ho guarda)
  return [`${TD_SUITS[id].icon} Vestit nou: «${TD_SUITS[id].name}». El tens a l'armari de l'estudiant`];
}
// la primera vegada que s'entra a la sala amb el nivell obert, s'avisa
function tdPrimAvis() {
  const w = TD_WORLDS.find(o => o.primavera && o.mode === tdRoom); if (!w || tdViewingOf || !tdPrimObert() || td.npc.dit.nivellprim) return;
  tdNpcFes(N => { N.dit.nivellprim = Date.now(); }); toast(`🌱 El desgel ha obert un camí nou: «${w.name}». El trobaràs al portal`, "good");
}
const tdPrimHora = () => tdPrimForca?.hora ?? new Date().getHours() + new Date().getMinutes() / 60;
// la llum del dia, de 0 (nit) a 1: ix el sol de 7 a 9 i se'n va de 18 a 20.30
const tdPrimLlum = (h = tdPrimHora()) => h < 7 || h > 20.5 ? 0 : h < 9 ? (h - 7) / 2 : h > 18 ? (20.5 - h) / 2.5 : 1;
const tdPrimEntre = (T, x) => { for (let i = 1; i < T.length; i++) if (x <= T[i][0]) { const [a, p] = T[i - 1], [b, q] = T[i]; return p + (q - p) * Math.max(0, x - a) / (b - a); } return T.at(-1)[1]; };
const tdPrimVerd = d => tdPrimEntre([[0, 0], [1, 0.1], [3, 0.34], [7, 0.72], [14, 0.92], [TD_PRIM_FI, 1]], d); // (com de verd està tot)

// ---------------------------------------------------------------- els colors: del gel al que hi ha davall, segons la claror de cada color
const TD_PRIM_COLS = {
  herba: { fa: 0, rampa: [[0, "#14301e"], [0.3, "#2c6236"], [0.6, "#5a9c4a"], [0.85, "#86c45e"], [1, "#a2d672"]] },
  neu: { fa: 0, des: 0.55, rampa: [[0, "#2c6236"], [0.6, "#5a9c4a"], [0.85, "#86c45e"], [1, "#a2d672"]] },
  roca: { fa: 3, rampa: [[0, "#26241f"], [0.3, "#4c483f"], [0.6, "#7c7566"], [0.85, "#aba28c"], [1, "#c8c0a8"]] },
  serra: { fa: 5, rampa: [[0, "#24504a"], [0.4, "#4a8272"], [1, "#86b48c"]] },
};
const tdPrimHex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const tdPrimMix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const tdPrimText = a => "#" + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
const tdPrimRampa = (R, l) => { for (let i = 1; i < R.length; i++) if (l <= R[i][0]) return tdPrimMix(tdPrimHex(R[i - 1][1]), tdPrimHex(R[i][1]), (l - R[i - 1][0]) / (R[i][0] - R[i - 1][0])); return tdPrimHex(R.at(-1)[1]); };
// tenyir els colors freds d'un dibuix (els càlids, la fusta i les llums, i els que estan en majúscules, es queden com estan)
function tdPrimTiny(svg, gd, dia, llum = 1) {
  const C = TD_PRIM_COLS[gd], k = dia >= TD_PRIM_FI ? 1 : tdPrimVerd(Math.max(0, dia - C.fa)), fets = {}; if (dia < 1) return svg;
  return svg.replace(/#[0-9a-f]{6}\b/g, c => fets[c] ||= (() => { const [r, g, b] = tdPrimHex(c); if (r > b + 6 || (gd === "roca" && g > b + 20 && g > r + 20)) return c;
    const l = (r * 0.3 + g * 0.55 + b * 0.15) / 255; if (l < (C.des || 0)) return c; let fi = tdPrimRampa(C.rampa, l); fi = tdPrimMix(fi, [16, 44, 78], (1 - llum) * 0.42); return tdPrimText(tdPrimMix(tdPrimMix([r, g, b], [255, 255, 255], llum * 0.22 * l), fi, k)); })());
}
// el que és nou (flors, herba, cases) també es fa fosc de nit, menys les llums; i la neu dels pics, de dia, blanca
const tdPrimNit = (svg, llum) => llum === 1 ? svg : svg.replace(/#[0-9A-F]{6}\b/g, c => c === "#FFE08A" ? c : tdPrimText(tdPrimMix(tdPrimHex(c), [16, 44, 78], (1 - llum) * 0.34)));
const tdPrimPics = (svg, llum) => svg.replaceAll("#8FBCD8", tdPrimText(tdPrimMix([143, 188, 216], [246, 251, 255], llum)));
// ---------------------------------------------------------------- una sala o el vestíbul, tal com està hui
const tdPrimGuardat = new Map();
function tdPrimArt(A) {
  if (!A?.layers.some(l => l.nou)) return A;
  const dia = tdPrimDia() ?? 0, llum = dia ? Math.round(tdPrimLlum() * 20) / 20 : 0, cases = dia ? tdPrimCases() : 0, clau = [dia, llum, cases].join(), ja = tdPrimGuardat.get(A); if (ja?.clau === clau) return ja.R;
  const V = { b: n => dia < n ? 1 : 0, v: n => dia >= n ? 1 : 0, c: n => dia >= 2 && dia < n ? 1 : 0, p: n => n < cases ? 1 : 0 }, U = { d: llum, n: 1 - llum, l: +(llum * 0.32).toFixed(2), x: +(1 - llum * 0.7).toFixed(2) };
  const pinta = s => s.replace(/~([bvcp]):([\d.]+)~|~([dnlx])~/g, (_, k, n, u) => u ? U[u] : V[k](+n));
  // el que no es veu no es posa: cada flor és un <g opacity="0"> sense cap altre <g> dins
  const net = s => s.replace(/<g opacity="0">(?:(?!<\/?g[ >]).)*<\/g>/gs, "");
  const R = { ...A, defs: pinta(dia ? A.defs.replace(/<linearGradient id="g[iv]-(?:floor|refl|mine)".*?<\/linearGradient>/gs, g => tdPrimTiny(g, "roca", dia, llum)) : A.defs), layers: A.layers.flatMap(l => l.nou && !dia ? [] : [{ ...l, svg: net(pinta(tdPrimPics(l.nou ? tdPrimNit(l.svg, llum) : l.gd ? tdPrimTiny(l.svg, l.gd, dia, llum) : l.svg, llum))) }]) };
  tdPrimGuardat.set(A, { clau, R }); return R;
}
// ---------------------------------------------------------------- el planeta del mapa, el plànol i el telescopi: clapes de flors, papallones de núvol i llums de nit
function tdPrimPlaneta() {
  const d = tdPrimDia(); if (!d) return "";
  const L = [[-60, -92, "#ff9ad0"], [84, 104, "#ffe27a"], [-124, 22, "#c98aff"], [28, -44, "#ffffff"], [134, 34, "#ff9ad0"], [-30, 128, "#ffe27a"], [-96, 100, "#ffffff"], [96, -96, "#c98aff"], [6, 66, "#ff7a6a"], [-144, -40, "#ffe27a"]];
  return L.slice(0, Math.ceil(d / 3)).map(([x, y, c], i) => `<g transform="translate(${x} ${y}) rotate(${i * 40})" fill="${c}" opacity="0.92">${[[0, 0, 5], [11, 4, 4], [-9, 7, 4], [4, -10, 3.4], [-12, -6, 3], [16, -7, 3]].slice(0, 3 + d % 4).map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}"/>`).join("")}</g>`).join("");
}
// ---------------------------------------------------------------- els mapes dels mons 601-606 i 701-706 (battle/18-glacera-fons.js)
// El que és mecànica del món (les plaques de gel, les basses, els canals, el llac) es queda de gel: allí dins, l'hivern és el joc
const tdPrimMapa = (svg, forest) => { const d = tdPrimDia(); return d ? tdPrimTiny(svg, forest ? "herba" : "roca", d, 0.8) : svg; };
// les coses de damunt: els cristalls del món 5 i 6 d'En Marc no canvien; i als avets del bosc de matí se'ls fon la neu
const tdPrimMapaDeco = (svg, forest, n) => !forest && n >= 5 ? svg : tdPrimMapa(forest && n === 1 && tdPrimDia() >= 3 ? svg.replaceAll('"#fff"', '"#ffffff"') : svg, forest && n < 6);
const tdPrimMolsa = (G, forest) => { const d = tdPrimDia(); return !d || forest || d < 3 ? "" : G.plaques(Math.round(30 * tdPrimVerd(d)), ["#4f8a44", "#3f7440", "#6aa04e"], [60, 130], [24, 40], 'opacity="0.4"'); };
function tdPrimMapaFlors(G, forest) {
  const d = tdPrimDia(); if (!d || d < 3) return "";
  const { f, rnd } = G, C = ["#ff9ad0", "#ffe27a", "#ffffff", "#c98aff", "#ff7a6a"], n = Math.round((forest ? 70 : 34) * tdPrimVerd(d));
  return G.spot(n, 30, (x, y) => !G.B.llac || ((x - G.B.llac[0]) / (G.B.llac[2] * 1.15)) ** 2 + ((y - G.B.llac[1]) / (G.B.llac[3] * 1.2)) ** 2 > 1, 1.1).map(([x, y], i) => `<g transform="${G.dr(x, y)} scale(1.35)"><path d="M-14 4 Q-16 -8 -22 -16 M-5 4 Q-5 -12 -8 -24 M6 4 Q8 -10 12 -20 M14 4 Q18 -4 24 -10" stroke="${i % 2 ? "#4f9a48" : "#3f8a48"}" stroke-width="5" fill="none" stroke-linecap="round"/>${i % 3 ? [[-22, -18], [-8, -27], [13, -23]].slice(0, 1 + i % 3).map(([a, b]) => `<circle cx="${a}" cy="${b}" r="${f(6 + rnd() * 3)}" fill="${C[i % 5]}"/><circle cx="${a}" cy="${b}" r="3" fill="#ffc23f"/>`).join("") : ""}</g>`).join("");
}
