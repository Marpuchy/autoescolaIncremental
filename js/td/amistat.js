// ===== ESTUDI: l'amistat amb els personatges de l'Estació (26/12) =====
// Només el sistema: en arribar a cada nivell s'obrin els diàlegs que toquen. Els textos són a dialegs-textos.js i la finestra, a
// dialegs.js. Afegir un personatge o un diàleg = una fitxa.
// L'amistat puja (Marc, 26/12) construint les seues peces (+1 cada una), veient les seues escenes a soles (+1 la primera vegada) i,
// quan hi siguen, amb encàrrecs.
//
// Partida: td.npc = { amis: { personatge: 0-5 }, vist: { diàleg: quan } }. Cadascú té la seua amistat.
const TD_AMIS_MAX = 15; // (26/12: el triple, abans 5)
const tdCors = a => { const c = "♥".repeat(a) + "♡".repeat(TD_AMIS_MAX - a); return `<span class="tde-cors" role="img" aria-label="Amistat ${a} de ${TD_AMIS_MAX}">${c.match(/.{1,5}/gu).map(g => `<b>${g}</b>`).join("")}</span>`; }; // de cinc en cinc

/** @typedef {{ nom: string }} TdNpc */
const TD_NPCS = {}; // id → fitxa. trobat: el diàleg on us presenteu; des de llavors el coneixes. N'hi haurà més de quatre
/** Un diàleg possible. Si en són dos, cal el nivell amb tots dos.
 *  @typedef {{ qui: string[], niv: number, nom: string, per: string, lin: string[][], canvi?: string, avis?: string, joc?: string }} TdDialeg */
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
// marca'l com a vist; a soles, la primera vegada puja l'amistat. Torna els diàlegs que s'acaben d'obrir
function tdDialegLlegit(id) {
  if (tdViewingOf && Object.values(TD_NPCS).some(q => q.trobat === id)) { const w = TD_DIALEGS[id].qui[0]; if (!tdNpcConegut(w)) tdMeuFes(S => { S.npc.vist[id] ||= Date.now(); S.npc.amis[w] = Math.min(TD_AMIS_MAX, (S.npc.amis[w] || 0) + 1); }); return []; } // (de visita, a la teua partida)
  if (tdViewingOf || !tdDialegObert(id) || tdDialegVist(id)) return [];
  td.npc.vist[id] = Date.now(); tdSave();
  return TD_DIALEGS[id].qui.length === 1 ? tdAmistatPuja(TD_DIALEGS[id].qui[0]) : [];
}
// els canvis per a sempre els veieu els dos: val el que ha vist qualsevol (la partida de l'altre ve del núvol, tdShareOther)
const tdCanviFet = canvi => Object.keys(TD_DIALEGS).some(id => TD_DIALEGS[id].canvi === canvi && (tdDialegVist(id) || (typeof tdShareOther !== "undefined" && Number(tdShareOther?.data?.npc?.vist?.[id]) > 0)));
// el que ve d'una partida guardada: només números i claus conegudes de forma
function tdNpcNet(v) {
  const net = (o, f) => Object.fromEntries(Object.entries(o && typeof o === "object" ? o : {}).filter(([k, x]) => /^[a-z][a-z0-9]{1,23}$/.test(k) && Number.isFinite(x) && x > 0).map(([k, x]) => [k, f(x)]));
  return { amis: net(v?.amis, x => Math.min(TD_AMIS_MAX, Math.floor(x))), vist: net(v?.vist, x => x) };
}

// ---------------------------------------------------------------- fitxes
tdNpcs({ tofol: { nom: "Tòfol", trobat: "tofol0" }, ona: { nom: "Ona", trobat: "ona0" }, set: { nom: "Set", trobat: "set0" }, filo: { nom: "Filomena", trobat: "filo0" } });
// (els diàlegs, a js/td/dialegs-textos.js)
