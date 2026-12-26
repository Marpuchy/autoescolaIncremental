// ===== ESTUDI: l'amistat amb els personatges de l'Estació (26/12) =====
// Només el sistema (ho va demanar Marc): en arribar a cada nivell s'obrin els diàlegs que toquen. Ací no hi ha cap text ni cap
// finestra, i el joc encara no el crida (l'Estació està per fer, docs/pendent-estacio.md). Afegir un personatge o un diàleg = una fitxa.
//
// Partida: td.npc = { amis: { personatge: 0-5 }, vist: { diàleg: quan } }. Cadascú té la seua amistat.
const TD_AMIS_MAX = 5;

/** @typedef {{ nom: string }} TdNpc */
const TD_NPCS = {}; // id → fitxa. N'hi haurà més de quatre
/** Un diàleg possible. Si en són dos, cal el nivell amb tots dos.
 *  @typedef {{ qui: string[], niv: number, nom?: string }} TdDialeg */
const TD_DIALEGS = {}; // id → fitxa (els id es guarden a la partida: no es canvien mai)

const tdNpcs = fitxes => Object.assign(TD_NPCS, fitxes);
function tdDialegs(fitxes) {
  for (const [id, d] of Object.entries(fitxes)) {
    if (TD_DIALEGS[id]) throw new Error(`Diàleg repetit: ${id}`);
    const falta = d.qui.find(q => !TD_NPCS[q]); if (falta) throw new Error(`Diàleg ${id}: no existix ${falta}`);
    TD_DIALEGS[id] = { niv: 0, ...d };
  }
}

const tdAmistat = npc => td.npc.amis[npc] || 0;
const tdDialegObert = id => !!TD_DIALEGS[id] && TD_DIALEGS[id].qui.every(q => tdAmistat(q) >= TD_DIALEGS[id].niv);
const tdDialegVist = id => !!td.npc.vist[id];
// els diàlegs que es poden tindre ara amb un personatge (o amb tots): primer els nous
const tdDialegsOberts = (npc = null) => Object.keys(TD_DIALEGS).filter(id => tdDialegObert(id) && (!npc || TD_DIALEGS[id].qui.includes(npc))).sort((a, b) => tdDialegVist(a) - tdDialegVist(b));
// puja l'amistat i torna els diàlegs que s'acaben d'obrir (per a avisar)
function tdAmistatPuja(npc, n = 1) {
  if (!TD_NPCS[npc] || tdViewingOf) return [];
  const abans = new Set(tdDialegsOberts(npc)), niv = Math.max(0, Math.min(TD_AMIS_MAX, tdAmistat(npc) + n));
  if (niv === tdAmistat(npc)) return [];
  td.npc.amis[npc] = niv; tdSave();
  return tdDialegsOberts(npc).filter(id => !abans.has(id));
}
function tdDialegLlegit(id) { if (tdViewingOf || !tdDialegObert(id) || tdDialegVist(id)) return; td.npc.vist[id] = Date.now(); tdSave(); }
// el que ve d'una partida guardada: només números i claus conegudes de forma
function tdNpcNet(v) {
  const net = (o, f) => Object.fromEntries(Object.entries(o && typeof o === "object" ? o : {}).filter(([k, x]) => /^[a-z][a-z0-9]{1,23}$/.test(k) && Number.isFinite(x) && x > 0).map(([k, x]) => [k, f(x)]));
  return { amis: net(v?.amis, x => Math.min(TD_AMIS_MAX, Math.floor(x))), vist: net(v?.vist, x => x) };
}

// ---------------------------------------------------------------- fitxes
tdNpcs({ tofol: { nom: "Tòfol" }, ona: { nom: "Ona" }, set: { nom: "Set" }, filo: { nom: "Filomena" } });
// (els esbossos de les escenes són a tools/esbossos/estacio_pagina.py; els textos vindran amb la finestra de diàlegs)
tdDialegs({
  tofol0: { qui: ["tofol"], niv: 0, nom: "Falta una lent" }, tofol3: { qui: ["tofol"], niv: 3, nom: "El rellotge parat" },
  ona0: { qui: ["ona"], niv: 0, nom: "El casc de la fosa" }, ona3: { qui: ["ona"], niv: 3, nom: "La caixa sense amo" },
  set0: { qui: ["set"], niv: 0, nom: "Els braços amagats" }, set3: { qui: ["set"], niv: 3, nom: "Cent" },
  filo0: { qui: ["filo"], niv: 0, nom: "Mides per a un sol" }, filo3: { qui: ["filo"], niv: 3, nom: "El cabdell roig" },
  peucs: { qui: ["tofol", "filo"], niv: 2, nom: "Els peücs" }, coll: { qui: ["set", "filo"], niv: 2, nom: "Els cables freds" },
  fanal: { qui: ["ona", "tofol"], niv: 2, nom: "La llum que rebota" }, buscar: { qui: ["ona", "set"], niv: 4, nom: "Buscar o trobar" },
});
