// ===== ESTUDI: XARRAR AMB ELS PERSONATGES DE L'ESTACIÓ (26/12) =====
// En tocar-ne un, parla directament, sense menú (Marc, 26/12). Què diu es tria per orde (tdXarraTria):
//   1. una escena de la seua història que s'acaba d'obrir (TD_DIALEGS)
//   2. una festa: Nadal, Reis, Falles, un aniversari… (una vegada l'any, i no dona punts)
//   3. una reacció al que has fet: una mítica, un món acabat, estudiar, haver perdut… (no sempre)
//   4. el que li conten els altres: si has parlat amb algú després de l'última vegada
//   5. una xarrada normal: dues al dia. Donen o lleven d'1 a 3 punts, segons el que respongues
//   6. ja està tot dit per hui: una frase curta, sense punts. Per a seguir, cal fer alguna cosa entremig (torna al 2, 3 o 4)
// Les frases són a xarrada-textos.js (normals i festes) i xarrada-fets.js (reaccions). Afegir-ne una = una línia.
/**
 * @typedef {Object} Frase
 * @property {string} t           «cara: text ¶ cara: text» (cada tros, una pantalla)
 * @property {number} [p]         punts si no hi ha tria (per defecte, 1; les festes i el «ja està», 0)
 * @property {[string, number, string][]} [o]  tria: [el que dius, punts, resposta (com t)]. Dues com a molt
 * @property {[number, number]} [c]  entre quants cors ix
 * @property {(x: object) => boolean} [quan]  condició de més (tdXarraAra)
 * @property {string} [una]       només una vegada: la seua clau
 * @property {boolean} [joc]      acaba oferint el joc del personatge
 */
const TD_XARRA = {}; // personatge → { normal: [], prou: [], festa: { clau: [] }, fet: { classe: [] }, altre: { personatge: [] } }
const tdXarraDe = w => TD_XARRA[w] ||= { normal: [], prou: [], festa: {}, fet: {}, altre: {} };
const TD_XARRA_DIA = 2, TD_XARRA_FETS = 4, TD_FET_HORES = 40;

// ---- el que ha passat (per a que en parlen): les últimes catorze coses
function tdFet(k, id = "") {
  if (tdViewingOf || !tdEstacioOberta() || !td.estacio.nota) return;
  const F = td.npc.fets, u = F.at(-1); if (u && u.k === k && u.id === id && Date.now() - u.t < 36e5) { u.t = Date.now(); return; } // (repetit: es queda l'últim)
  F.push({ k, id, t: Date.now() }); if (F.length > 14) F.splice(0, F.length - 14);
}
tdbSistema({ nom: "cansat", quan: () => !tdbViewing() && !!td.estacio.nota, acabada() { const D = tdXarraDia(td.npc); D.on++; if (D.on === 60) tdFet("cansat"); } });

const tdDiaClau = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const tdXarraDia = N => { const d = tdDiaClau(); if (N.dia.d !== d) N.dia = { d, n: {}, on: 0 }; return N.dia; };
// ---- les festes que hi ha hui (pot haver-n'hi més d'una). aniv: el de qui juga
function tdPasqua(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; return new Date(y, Math.floor(n / 31) - 1, n % 31 + 1); }
const TD_ANIVERSARIS = { marc: [1, 20], parella: [12, 8] };
function tdFestes(d = new Date(), qui = typeof cloudWho === "function" ? cloudWho() : null) {
  const m = d.getMonth() + 1, n = d.getDate(), P = Math.round((new Date(d.getFullYear(), m - 1, n) - tdPasqua(d.getFullYear())) / 864e5), F = [], si = (k, v) => { if (v) F.push(k); };
  const [am, an] = TD_ANIVERSARIS[qui] || []; si("aniv", m === am && n === an);
  for (const [w, [bm, bn]] of Object.entries(TD_ANIVERSARIS)) si("anivaltre", w !== qui && m === bm && n === bn);
  si("nadal", m === 12 && n >= 24 && n <= 26); si("capdany", (m === 12 && n === 31) || (m === 1 && n === 1)); si("reis", m === 1 && (n === 5 || n === 6)); si("examens", (m === 1 && n >= 10 && n <= 26) || (m === 6 && n >= 1 && n <= 15));
  si("valenti", m === 2 && n === 14); si("falles", m === 3 && n >= 15 && n <= 19); si("pasqua", P >= -1 && P <= 1); si("jordi", m === 4 && n === 23); si("santjoan", m === 6 && (n === 23 || n === 24)); si("estiu", m === 8);
  si("octubre", m === 10 && n === 9); si("halloween", (m === 10 && n === 31) || (m === 11 && n === 1));
  return F;
}
// ---- ara mateix: el que poden mirar les condicions
function tdXarraAra(w) { const N = tdMeu().npc, d = new Date(), h = d.getHours(); return { w, N, cor: tdCor(w), h, nit: h >= 0 && h < 6, mati: h >= 6 && h < 11, vesprada: h >= 16 && h < 21, cap: [0, 6].includes(d.getDay()), dilluns: d.getDay() === 1, hivern: [11, 0, 1].includes(d.getMonth()), marc: tdA2Room() !== "forestal", peces: Object.values(tdMeu().estacio.niv).filter(v => v.e === 3).length, dies: N.ult[w] ? (Date.now() - N.ult[w]) / 864e5 : 0, conec: q => tdNpcConegut(q), viu: q => tdNpcViu(q) }; }
const tdXarraHash = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return ((h >>> 0) % 1000) / 1000; };
const tdXarraId = (w, F) => F._id ||= `${w[0]}${(tdXarraHash(F.t) * 1000).toFixed(0)}${F.t.length}`;

/** tria què diu: { F, classe, fet?, clau? } */
function tdXarraTria(w, azar = Math.random) {
  const X = tdXarraDe(w), A = tdXarraAra(w), N = A.N, rec = N.rec[w] || [];
  const val = L => (L || []).filter(F => tdXarraVal(F) && (!F.c || (A.cor >= F.c[0] && A.cor <= F.c[1])) && (!F.quan || F.quan(A)) && (!F.tria || tdTriaMeua(F.tria[0]) === F.tria[1]) && !(F.una && N.dit[F.una]));
  const una = L => { const V = val(L), nous = V.filter(F => !rec.includes(tdXarraId(w, F))), P = nous.length ? nous : V; return P[Math.floor(azar() * P.length)]; };
  // una festa, una vegada l'any
  const y = new Date().getFullYear(); for (const k of tdFestes()) { const clau = `f${k}${y}${w}`, F = !N.dit[clau] && una(X.festa[k]); if (F) return { F, classe: "festa", clau }; }
  // fa dies que no véns
  if (A.dies >= 4) { const F = una(X.fet.tornat); if (F) return { F, classe: "fet" }; }
  // el que has fet (del més nou al més vell; no sempre: depén de la cosa i de qui és). El que ja ha comentat o ha deixat passar, no hi torna
  const des = N.usat[w] || 0, ara = Date.now(); let passa = 0;
  for (const f of [...N.fets].reverse()) { if (f.t <= des || ara - f.t > TD_FET_HORES * 36e5) break;
    if ((f.k === "arriba" && f.id === w) || (TD_NPCS[f.id] && tdNpcIdo(f.id))) continue;
    if (f.k === "parlat") { if (f.id === w || (N.dia.d === tdDiaClau() && N.dia.n[w + "x" + f.id])) continue; const F = una(X.altre[f.id]); if (F) return { F, classe: "fet", fet: f }; continue; }
    if (tdXarraHash(w + f.k + f.id + Math.floor(f.t / 6e4)) > (["mitica", "honor", "secret", "peca", "arriba", "dia"].includes(f.k) ? 0.8 : 0.55)) { passa ||= f.t; continue; }
    const prop = val(X.fet[f.k + "_" + f.id]), F = prop.length && azar() < 0.85 ? prop[Math.floor(azar() * prop.length)] : una(X.fet[f.k]); if (F) return { F, classe: "fet", fet: f }; }
  if ((A.N.dia.d === tdDiaClau() && A.N.dia.n[w] || 0) < TD_XARRA_DIA) { const F = una(X.normal); if (F) return { F, classe: "normal", passa }; }
  return { F: una(X.prou), classe: "prou", passa };
}
// Filomena et diu «rei» o «reina», «fill» o «filla»
const TD_FILO_ELLA = { rei: "reina", fill: "filla", bonic: "bonica", solet: "soleta" };
const tdXarraElla = (w, t) => w === "filo" && tdA2Room() === "forestal" ? t.replace(/fill meu/g, "filla meua").replace(/(?<!\p{L})(rei|fill|bonic|solet)(?!\p{L})/gu, m => TD_FILO_ELLA[m]) : t;
const tdXarraLin = (w, t, f) => t.split("¶").map(q => { const m = q.trim().match(/^([a-z]+): ([\s\S]+)$/); return [w, m ? m[1] : "normal", tdXarraElla(w, tdXarraOmpli(m ? m[2] : q.trim(), f))]; });
const tdXarraOmpli = (t, f) => t.replace("{nom}", f && (TD_DEFENDERS[f.id]?.name || TD_NPCS[f.id]?.nom) || "").replace("{mon}", f && TD_WORLDS.find(m => m.id === +f.id)?.name || "eixe món").replace("{camp}", f && TD_SUBJECTS[f.id]?.name || "això");
function tdXarraPunts(w, p) { // apuntar-ho, i un cor que puja o es trenca
  if (!p) return; tdAmistatPuja(w, p);
  const el = tdlg?.el; if (!el) return; let c = el.querySelector(".dl-cor"); if (!c) { c = document.createElement("div"); c.className = "dl-cor"; c.setAttribute("aria-hidden", "true"); el.append(c); } const V = tdlg.viu[tdlg.D.qui[0]]?.getBoundingClientRect(); if (V?.width) { c.style.left = `${V.left + V.width / 2}px`; c.style.top = `${Math.max(20, V.top - 30)}px`; } // (damunt del seu cap)
  c.textContent = p > 0 ? "💛" : "💔"; c.classList.remove("on"); void c.offsetWidth; c.classList.add("on");
}
function tdXarra(w) {
  if (w === "carme") return tdCarmeParla();
  if (w === "baga" && !tdlg && tdBagaParlen()) return;
  if (tdlg || !tdNpcConegut(w) || tdNpcIdo(w)) return;
  if (w === "set" && tdNpcViu("set")) return tdSetMenu();
  if (tdFusMenu(w)) return;
  tdXarraVa(w);
}
function tdXarraVa(w) {
  if (tdMissioFes(w)) return; // la seua missió, si en té una a mitges o ja li toca
  // la seua història, si s'acaba d'obrir una escena
  const esc = tdDialegsOberts(w).find(id => !tdDialegVist(id) && TD_DIALEGS[id].qui.every(q => tdNpcConegut(q) && !tdNpcIdo(q))); if (esc) return tdDialegObri(esc);
  if (tdEncFes(w)) return; // un encàrrec (encarrecs.js)
  const { F, classe, fet, clau, passa } = tdXarraTria(w), id = tdXarraId(w, F), ara = Date.now();
  tdNpcFes(N => { const D = tdXarraDia(N); if (classe === "normal") D.n[w] = (D.n[w] || 0) + 1; if (classe === "fet") D.n[w + "e"] = (D.n[w + "e"] || 0) + 1; if (fet?.k === "parlat") D.n[w + "x" + fet.id] = 1; if (clau) N.dit[clau] = ara; if (F.una) N.dit[F.una] = ara; if (fet || passa) N.usat[w] = Math.max(N.usat[w] || 0, fet?.t || passa);
    N.ult[w] = ara; N.rec[w] = [...(N.rec[w] || []), id].slice(-14); if (classe !== "prou") { N.fets = N.fets.filter(f => !(f.k === "parlat" && f.id === w)); N.fets.push({ k: "parlat", id: w, t: ara }); N.fets = N.fets.slice(-14); } });
  const compta = classe === "normal" || (classe === "fet" && (tdMeu().npc.dia.n[w + "e"] || 0) <= TD_XARRA_FETS), dona = compta ? F.p ?? 1 : 0; // (res de pujar-la al màxim en un dia)
  const D = { qui: [w], nom: "Xarrada", lin: tdXarraLin(w, F.t, fet) };
  D.ultima = () => {
    if (F.joc) return tdlgTria([["Vinga, juguem!", () => TD_JOCS[w].comenca()], ["Ara no puc", () => tdDialegTanca()]]);
    if (!F.o) return tdXarraPunts(w, dona);
    tdlgTria(F.o.map(([t, p, resp]) => [t, () => { tdlg.D = { qui: [w], nom: "Xarrada", lin: tdXarraLin(w, resp, fet), ultima: () => tdXarraPunts(w, compta ? p : 0) }; tdlgLinia(0); }]));
  };
  tdDialegObri("xarrada", D);
}
// Set, quan ja viu a l'estació, és qui porta el registre: el que saps de tots
function tdSetMenu() {
  const D = { qui: ["set"], nom: "Set", lin: [["set", "content", ["Hola! Què fem?", "Has vingut! Què toca hui?", "Registre obert! Bé, i jo també."][Math.floor(Math.random() * 3)]]] };
  D.ultima = () => tdlgTria([["Parlem", () => { tdDialegTanca(); tdXarraVa("set"); }], ["El registre", () => { tdDialegTanca(); tdRegistreOpen(); }], ["Juguem", () => TD_JOCS.set.comenca()]]);
  tdDialegObri("xarrada", D);
}
