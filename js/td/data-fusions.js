// ===== ESTUDI: les fusions d'artefactes de l'Estació, les dades (Marc, 28/12) =====
// Dotze receptes fixes: dues peces es gasten i en queda una de nova, que té els efectes de les dues sencers i un quart més forts, amb el nivell de la que
// en tenia més. De la mà, Tòfol; del cap i de les branquies, Ona; de la pell, Filomena. Els dibuixos, a art/26-fusions.js; la finestra, a fusions.js.
// Una recepta nova = una fitxa ací i el seu dibuix. La peça fusionada és un artefacte més (TD_ARTIFACTS), però amb «de» (les dues d'on ix) i «ef» (tots els efectes).
// Va després de data.js i abans de state.js: en carregar la partida, un artefacte que no existix s'esborra.
const TD_FUS_FORT = 1.25, TD_FUS_LLUNY = 0.75; // un quart més forta; fora dels planetes d'on ixen les seues peces, fa tres quarts (les altres, la meitat)
const TD_FUSIONS = {
  fusremoli:    { de: ["cafe", "orbe"], npc: "tofol", icon: "🌀", name: "Bastó del remolí", text: "Les arrels del bastó han agarrat el remolí i ja no el solten." },
  fusrapgel:    { de: ["llumrap", "fanalgel"], npc: "tofol", icon: "🏮", name: "Rap de gel", text: "Un fanal amb dents. La flama no es desfà, i el gel tampoc." },
  fuslliris:    { de: ["capallop", "lliris"], npc: "tofol", icon: "🌼", name: "Bastó de la primavera", text: "Fusta de bosc i fusta de mar, trenades. Dalt, la perla fa de llavor." },
  fuscalfanal:  { de: ["calamar", "llanterna"], npc: "tofol", icon: "🦑", name: "Fanal del calamar", text: "El calamar ha trobat una casa amb llum i no en vol eixir." },
  fuscorrent:   { de: ["fibra", "antena"], npc: "ona", icon: "🌡️", name: "Branquies de corrent", text: "Fils de llum que van de l'aigua calenta a la freda." },
  fusventestel: { de: ["auriculars", "branqallau"], npc: "ona", icon: "🌨️", name: "Ventisca estelada", text: "Neu que ve de tan amunt que porta estreles a dins." },
  fusbanyes:    { de: ["banyes", "cendra"], npc: "ona", icon: "🌸", name: "Banyes rebrotades", text: "Es van cremar. Ara floreixen, amb les brases encara enceses." },
  fuscoral:     { de: ["petxines", "sofre"], npc: "ona", icon: "🐚", name: "Corona de sal i sofre", text: "Les petxines han tancat els cristalls a dins, i ara creixen junts." },
  fuscosmos:    { de: ["abissal", "tunica"], npc: "filo", icon: "🪐", name: "Pell de cosmos", text: "El fons del mar i el cel de nit eren el mateix color.", skin: "fuscosmos" },
  fuscircuit:   { de: ["biolum", "pellcircuit"], npc: "filo", icon: "🌱", name: "Circuit viu", text: "Pistes de llum que acaben en brots.", skin: "fuscircuit" },
  fusbolet:     { de: ["setes", "cuquesllum"], npc: "filo", icon: "🍄", name: "Bolet de nit", text: "Un bolet que s'encén quan es fa fosc, i les cuques que hi viuen." },
  fusnacre:     { de: ["nacre", "tortuga"], npc: "filo", icon: "🐢", name: "Closca de nàcar", text: "Cada escut de la closca, polit per la mar fins a fer-se nàcar." },
};
// com es conta cada efecte (v: el valor, ja amb el nivell). Els topalls són els del combat
const TD_ART_FRASE = (() => { const p = v => `${Math.round(v * 100)} %`; return {
  dmg: v => `+${p(v)} de dany`, rate: v => `+${p(v)} de velocitat d'atac`, range: v => `+${p(v)} d'abast`, bossDmg: v => `+${p(v)} de dany a caps i gegants`, waveMana: v => `+${p(v)} de maná per onada`, saber: v => `+${p(v)} de saber guanyat als mons`,
  crystal: v => `+${p(v)} de vida del cristall`, slowAll: v => `les distraccions van un ${p(v)} més lentes`, hidden: v => `+${p(v)} contra les que tenen closca o escut i les que estan a fosques`, light: v => `a fosques, totes les teues criatures fan llum (+${p(v)})`,
  nearSight: v => `a fosques, apunten a les que tenen a ${Math.round(v)} de distància`, blackSight: v => `a l'apagada, encara veuen les que tenen a ${Math.round(v)}`, tide: () => "la marea alta no frena cap criatura", gelpes: v => `les criatures pesen un ${p(Math.min(0.6, v))} menys damunt del gel prim`,
  soterra: v => `soterrades un ${p(Math.min(0.8, v))} menys de temps i allaus un ${p(Math.min(0.4, v / 2))} abans`, genSlow: v => `les apagades tarden un ${p(Math.min(0.6, v))} més a arribar` }; })();
const tdArtEfectes = id => { const A = TD_ARTIFACTS[id]; return !A ? [] : A.ef || [[A.stat, A.value], [A.stat2, A.value2]].filter(e => e[0]); }; // [[efecte, valor a nivell 1]…]
const tdFusEfectes = (id, lvl = 1) => [...tdArtEfectes(id).map(([s, v]) => TD_ART_FRASE[s](v * tdArtMult(lvl))), ...(TD_ARTIFACTS[id].de.includes("auriculars") ? ["el Son no adorm les teues torres"] : [])];
for (const [id, F] of Object.entries(TD_FUSIONS)) {
  const S = {}, [a, b] = F.de.map(q => TD_ARTIFACTS[q]); if (!a || !b || a.slot !== b.slot) throw new Error(`Fusió mal feta: ${id}`);
  for (const q of F.de) for (const [s, v] of tdArtEfectes(q)) S[s] = (S[s] || 0) + v * TD_FUS_FORT;
  TD_ARTIFACTS[id] = { name: F.name, icon: F.icon, slot: a.slot, world: a.world, de: F.de, ef: Object.entries(S), ...(F.skin ? { skin: F.skin } : {}), desc: lvl => `${F.text} ${tdFusEfectes(id, lvl).join("; ").replace(/^./, c => c.toUpperCase())}.` };
}
// de quina fusió és part una peça. feta: la que ja tens, si l'has gastada en ella (al cap que donava la peça li torna a caure la fusionada, que puja de nivell)
const tdFusDe = id => Object.keys(TD_FUSIONS).find(k => TD_FUSIONS[k].de.includes(id)) || null;
const tdFusFeta = (id, tinc) => { const k = tdFusDe(id); return k && tinc[k] ? k : null; };
