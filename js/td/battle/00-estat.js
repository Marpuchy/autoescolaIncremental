// ===== ESTUDI: COMBAT · en quin moment està (un tros de js/td/battle/: l'ordre dels <script> importa) =====
// (26/12) El combat està sempre en UN estat (tdb.estat) i només en canvia amb tdbPassa. Abans eren sis banderes soltes que es podien contradir.
//
//   inici ──▶ onada ◀──▶ descans        inici: encara no s'ha tocat «Començar» · descans: entre onades (tdb.pause, els segons que falten;
//               │ │                     amb tdb.hold, el que ha demanat el jugador, espera a «Continuar»)
//               │ └────▶ perduda ─▶ descans   (als mons de 100 onades: es torna a fer la mateixa)
//               ├──────▶ trencat ─▶ vencut    (el cristall esclata, i després el final)
//               └─ (descans) ─▶ guanyat / vencut   el final
const TDB_ESTATS = {
  inici: ["onada", "descans", "vencut"],
  onada: ["descans", "perduda", "trencat", "vencut"],
  descans: ["onada", "descans", "guanyat", "vencut"],
  trencat: ["perduda", "vencut"],
  perduda: ["descans"],
  guanyat: [],
  vencut: [],
};
// Canvia d'estat. pause: en passar a descans, els segons fins a l'onada següent (0: no comença sola)
// Un pas que no toca s'avisa a la consola, però es fa: val més un combat estrany que una partida encallada
function tdbPassa(estat, pause = 0) {
  if (!TDB_ESTATS[tdb.estat].includes(estat)) console.error(`Combat: de «${tdb.estat}» a «${estat}» no s'hi hauria de poder passar (00-estat.js)`);
  tdb.estat = estat; tdb.pause = pause;
}
// Un combat nou, sencer: l'única manera de fer-ne un. Les preguntes de sempre (tdb.over, tdb.waveRunning…) es lligen de l'estat, i no es poden escriure
const tdbNou = (world, dades) => Object.create(TDB_PREGUNTES, Object.getOwnPropertyDescriptors({
  estat: "inici", pause: 0, hold: false,
  // camins: un, o diversos que es bifurquen i tornen a ajuntar-se (world.paths). Les distraccions es reparteixen.
  world, paths: tdbCamins(world), wave: 0, time: 0, uid: 0, speed: 1, bank: 0, god: false, saber: 0, kills: 0, dmg: {},
  selected: null, selectedTower: null, artifactsWon: [], bossesSeen: new Set(), towers: {}, ...tdbBuit(), ...dades,
}));
// el que hi ha al mapa i s'ha de netejar en tornar a una onada
const tdbBuit = () => ({ enemies: [], rumors: [], fronts: [], oils: [], projs: [], lines: [], pulses: [], zones: [], chains: [], waves: [], hooks: [], spawnQueue: [], spawnT: 0, rushT: 0 });
const TDB_PREGUNTES = {};
for (const [nom, val] of Object.entries({
  started: e => e !== "inici",
  waveRunning: e => e === "onada",
  over: e => e === "trencat" || e === "perduda" || e === "guanyat" || e === "vencut", // ja no es mou res
  lost: e => e === "perduda",
  won: e => e === "guanyat",
})) Object.defineProperty(TDB_PREGUNTES, nom, { get() { return val(this.estat); }, set() { console.error(`tdb.${nom} no s'escriu: canvia l'estat amb tdbPassa (00-estat.js)`); } });
