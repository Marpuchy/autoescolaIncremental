// ===== ESTUDI: l'amistat amb els personatges de l'Estació (26/12) =====
// Només el sistema: en arribar a cada nivell s'obrin els diàlegs que toquen. Els textos són a dialegs-textos.js i la finestra, a
// dialegs.js. Afegir un personatge o un diàleg = una fitxa.
// L'amistat va de 0 a 150 punts i es veu en 15 cors, de 10 punts cada un (Marc, 26/12). Una xarrada dona o lleva d'1 a 3 punts (xarrada.js); una escena
// de la seua història, 5; una missió seua ben feta, 10, i una peça de l'estació, 30. Els diàlegs d'història s'obrin segons els cors (niv: 6, 9, 12).
//
// Partida: td.npc = { v: 2, amis: { personatge: 0-150 }, vist: { diàleg: quan }, i el de les xarrades: dia, dit, rec, fets, ult } (tdNpcNet). Cadascú té
// la seua amistat, i de visita a l'altra sala compta la teua (tdMeu, tdMeuFes: js/td/nivells.js).
const TD_AMIS_MAX = 150, TD_COR = 10, TD_PUNTS = { trobat: 10, escena: 5, missio: 10, peca: 30 };
const tdCors = p => { const n = TD_AMIS_MAX / TD_COR, a = Math.floor(p / TD_COR); return `<span class="tde-cors" role="img" aria-label="Amistat ${a} de ${n}">${"♥".repeat(a)}${"♡".repeat(n - a)}</span>`; };

/** @typedef {{ nom: string }} TdNpc */
const TD_NPCS = {}; // id → fitxa. trobat: el diàleg on us presenteu; des de llavors el coneixes. N'hi haurà més de quatre
/** Un diàleg possible. Si en són dos, cal el nivell amb tots dos.
 *  @typedef {{ qui: string[], niv: number, nom: string, per: string, lin: string[][], canvi?: string, avis?: string, joc?: string }} TdDialeg */
const TD_DIALEGS = {}; // id → fitxa (els id es guarden a la partida: no es canvien mai)

const tdNpcTots = () => Object.getOwnPropertyNames(TD_NPCS).filter(w => TD_MISSIONS[w]); // (també qui arriba més tard, que no ix en recórrer TD_NPCS)
const tdNpcs = fitxes => Object.assign(TD_NPCS, fitxes);
function tdDialegs(fitxes) {
  for (const [id, d] of Object.entries(fitxes)) {
    if (TD_DIALEGS[id]) throw new Error(`Diàleg repetit: ${id}`);
    const falta = d.qui.find(q => !TD_NPCS[q]); if (falta) throw new Error(`Diàleg ${id}: no existix ${falta}`);
    TD_DIALEGS[id] = { niv: 0, ...d };
  }
}

const tdAmistat = npc => tdMeu().npc.amis[npc] || 0; // punts
const tdCor = npc => Math.floor(tdAmistat(npc) / TD_COR); // cors sencers
const tdDialegObert = id => !!TD_DIALEGS[id] && TD_DIALEGS[id].qui.every(q => (!TD_NPCS[q].tard || tdMeu().npc.viu[q]) && tdCor(q) >= TD_DIALEGS[id].niv);
const tdDialegVist = id => !!tdMeu().npc.vist[id];
// els diàlegs que es poden tindre ara amb un personatge (o amb tots): primer els nous
const tdDialegsOberts = (npc = null) => Object.keys(TD_DIALEGS).filter(id => tdDialegObert(id) && (!npc || TD_DIALEGS[id].qui.includes(npc))).sort((a, b) => tdDialegVist(a) - tdDialegVist(b));
// apuntar alguna cosa a la teua partida (f rep el seu npc). Ha de valdre repetir-la: de visita, es torna a fer en eixir
const tdNpcFes = f => { if (!tdViewingOf || tdPropia) tdMeuFes(S => f(S.npc)); };
// suma (o lleva) punts i torna els diàlegs que s'acaben d'obrir (per a avisar)
function tdAmistatPuja(npc, n = 1) {
  if (!TD_NPCS[npc] || !n) return [];
  const abans = new Set(tdDialegsOberts(npc)), sostre = tdAmisSostre(npc); // (fins que no es fa la missió gran que toca, no passa dels seus cors)
  tdNpcFes(N => { const a = N.amis[npc] || 0; N.amis[npc] = Math.max(0, Math.min(Math.max(a, sostre), a + n)); });
  return tdDialegsOberts(npc).filter(id => !abans.has(id));
}
// marca'l com a vist; la primera vegada, puja l'amistat amb els que hi ixen. Torna els diàlegs que s'acaben d'obrir
function tdDialegLlegit(id) {
  if (!tdDialegObert(id) || tdDialegVist(id)) return [];
  const D = TD_DIALEGS[id], ara = Date.now(), punts = TD_NPCS[D.qui[0]].trobat === id ? TD_PUNTS.trobat : TD_PUNTS.escena;
  tdNpcFes(N => { N.vist[id] = ara; });
  return D.qui.flatMap(q => tdAmistatPuja(q, punts));
}
// els canvis per a sempre els veieu els dos: val el que ha vist qualsevol (la partida de l'altre ve del núvol, tdShareOther)
const tdCanviFet = canvi => Object.keys(TD_DIALEGS).some(id => TD_DIALEGS[id].canvi === canvi && (tdDialegVist(id) || (typeof tdShareOther !== "undefined" && Number(tdShareOther?.data?.npc?.vist?.[id]) > 0)));
// el que ve d'una partida guardada: només números i claus conegudes de forma
function tdNpcNet(v) {
  const obj = o => o && typeof o === "object" && !Array.isArray(o) ? o : {}, clau = k => /^[a-z][a-z0-9]{1,23}$/.test(k), net = (o, f, d = 0) => Object.fromEntries(Object.entries(obj(o)).filter(([k, x]) => clau(k) && Number.isFinite(x) && x > d).map(([k, x]) => [k, f(x)]));
  const k = v?.v === 2 ? 1 : TD_COR; // (el 26/12 al matí anava per cors: 1 cor = 10 punts)
  return { v: 2, amis: net(v?.amis, x => Math.min(TD_AMIS_MAX, Math.floor(x * k))), vist: net(v?.vist, x => x), viu: net(v?.viu, x => x), mis: net(v?.mis, x => Math.min(39, Math.floor(x))), ult: net(v?.ult, x => x), usat: net(v?.usat, x => x), tria: net(v?.tria, x => Math.min(9, Math.floor(x))), enc: net(v?.enc, x => Math.min(90, Math.floor(x))),
    dia: { d: String(v?.dia?.d || "").slice(0, 10), n: net(v?.dia?.n, x => Math.min(99, x)), on: Math.max(0, Math.floor(Number(v?.dia?.on)) || 0) },
    dit: net(v?.dit, x => x), rec: Object.fromEntries(Object.entries(obj(v?.rec)).filter(([w, L]) => clau(w) && Array.isArray(L)).map(([w, L]) => [w, L.filter(x => typeof x === "string").slice(-14)])),
    fets: (Array.isArray(v?.fets) ? v.fets : []).filter(f => f && clau(String(f.k)) && Number.isFinite(f.t)).slice(-14).map(f => ({ k: f.k, id: String(f.id || "").slice(0, 24), t: f.t })) };
}

// ---------------------------------------------------------------- fitxes
tdNpcs({ tofol: { nom: "Tòfol", trobat: "tofol0" }, ona: { nom: "Ona", trobat: "ona0" }, set: { nom: "Set", trobat: "set0" }, filo: { nom: "Filomena", trobat: "filo0" } });
// (els diàlegs, a js/td/dialegs-textos.js)
