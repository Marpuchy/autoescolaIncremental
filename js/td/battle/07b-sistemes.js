// ===== ESTUDI: COMBAT · els sistemes (un tros de js/td/battle/: l'ordre dels <script> importa) =====
// (26/12) Tot el que passa sol durant el combat (la marea, l'apagada, el gel prim, les zones, les arrels…) és una entrada d'esta llista. El bucle
// (tdbUpdate, 08-bucle.js) les recorre i no en coneix cap: una mecànica nova s'apunta amb tdbSistema, sense tocar el bucle.
/**
 * @typedef {Object} Sistema  Tot és opcional menys el nom. S'executen en l'orde en què s'apunten.
 * @property {string} nom
 * @property {(W) => any} [quan]            si este combat el té (W: la fitxa del món). Mana sobre tick i velocitat; sense quan, sempre
 * @property {(dt, W) => void} [tick]       cada pas del joc
 * @property {boolean} [abans]              el tick, abans que isquen les distraccions (per defecte, després)
 * @property {(e) => number} [velocitat]    multiplica la velocitat d'una distracció
 * @property {(e, d, dt) => void} [enemic]  les habilitats de les seues distraccions, cada pas (sense mirar quan: poden eixir a un altre món, com a Nadal)
 * @property {() => void} [onada]           en començar una onada
 * @property {(e) => void} [mort]           quan cau una distracció
 * @property {(t, W) => void} [tir]         quan una criatura dispara (mira quan)
 * @property {(W) => void} [acabada]        en acabar una onada, abans de guardar (mira quan)
 */
const TDB_SIS = { abans: [], tick: [], velocitat: [], enemic: [], onada: [], mort: [], tir: [], acabada: [], noms: new Set() };
function tdbSistema(...llista) {
  for (const s of llista) {
    if (TDB_SIS.noms.has(s.nom)) { console.error(`Sistema «${s.nom}» repetit (07b-sistemes.js)`); continue; }
    TDB_SIS.noms.add(s.nom);
    if (s.tick) TDB_SIS[s.abans ? "abans" : "tick"].push(s);
    for (const part of ["velocitat", "enemic", "onada", "mort", "tir", "acabada"]) if (s[part]) TDB_SIS[part].push(s);
  }
}
const tdbSisTick = (llista, dt) => { const W = tdb.world.base || tdb.world; for (const s of llista) if (!s.quan || s.quan(W)) s.tick(dt, W); };
const tdbSisAvisa = (part, ...a) => { const L = TDB_SIS[part]; if (!L.length) return; const W = tdb.world.base || tdb.world; for (const s of L) if (!s.quan || s.quan(W)) s[part](...a, W); };
const tdbSisVelocitat = e => { const W = tdb.world.base || tdb.world; let k = 1; for (const s of TDB_SIS.velocitat) if (!s.quan || s.quan(W)) k *= s.velocitat(e); return k; };

const tdbHiHa = k => () => !!tdb[k]?.length; // només si n'hi ha alguna al mapa
tdbSistema(
  // ---- abans que isquen les distraccions
  { nom: "apagada", abans: true, quan: () => tdb.blackoutT > 0, tick: dt => { if ((tdb.blackoutT -= dt) <= 0) $("tdb-svg")?.classList.remove("blackout"); } },
  { nom: "bambolles", abans: true, tick: dt => tdbBubbles(dt) },
  { nom: "foscor", abans: true, tick: dt => tdbDarkUpdate(dt) },
  { nom: "marea", abans: true, tick: dt => tdbTideTick(dt) }, // món 4 de l'Abisme
  { nom: "xemeneies", abans: true, tick: dt => tdbVentTick(dt) }, // mons 5 i 6 de l'Abisme
  { nom: "mes-tard", abans: true, quan: tdbHiHa("later"), tick: () => tdbLaterTick() }, // el que ha de passar d'ací a uns segons de joc (tdbLater)
  // ---- el que hi ha al mapa
  { nom: "pressa", quan: () => tdb.rushT > 0, tick: dt => { tdb.rushT -= dt; } },
  { nom: "linies", quan: tdbHiHa("lines"), tick: dt => tdbLines(dt) },
  { nom: "ponts", tick: () => tdbBridges() },
  { nom: "polsos", quan: tdbHiHa("pulses"), tick: dt => tdbPulses(dt) },
  { nom: "cadenes", quan: tdbHiHa("chains"), tick: dt => tdbChains(dt) },
  { nom: "ones", quan: tdbHiHa("waves"), tick: dt => tdbWaves(dt) },
  { nom: "zones", quan: tdbHiHa("zones"), tick: dt => tdbZones(dt) },
  { nom: "escales", quan: tdbHiHa("escales"), tick: () => { for (const E of [...tdb.escales]) if (tdb.time > E.until || !tdb.towers[E.t.slot]) tdbEscalaOff(E); } }, // els trams de l'Escala mecànica s'acaben
  // ---- els mons de la Glacera (17-glacera.js, 22-glacera-cor.js)
  { nom: "torb", quan: W => W.torb, tick: dt => tdbTorbTick(dt) },
  { nom: "gel-prim", quan: W => W.prim, tick: dt => tdbPrimTick(dt) },
  { nom: "allau", quan: W => W.allau, tick: dt => tdbAllauTick(dt) },
  { nom: "aurora", quan: W => W.aurora, tick: dt => tdbAurTick(dt) },
  { nom: "llac", quan: W => W.llac, tick: dt => tdbLlacTick(dt) },
  { nom: "glacera", quan: () => tdbGlacOn(), tick: dt => tdbGlacTick(dt), enemic: (e, d, dt) => tdbGlacEnemy(e, d, dt), mort: e => tdbGlacKill(e) }, // els trams gelats i les criatures de la Glacera
  // ---- els mons de la Metròpoli (11-metro-mons.js)
  { nom: "metropoli", quan: W => W.metro, tick: dt => tdbMetroTick(dt), velocitat: e => tdbMetroK(e) * tdbMetroSpeed(e), enemic: (e, d, dt) => tdbMetroEnemy(e, d, dt) },
  // ---- el que deixen les criatures
  { nom: "uniques", tick: dt => tdbUqTick(dt) }, // el que llancen les Úniques, i les coronetes del decret
  { nom: "mes-tard-ara", quan: tdbHiHa("later"), tick: () => tdbLaterTick() }, // (el que s'ha apuntat en este mateix pas per a «ara mateix»)
  { nom: "parc", quan: tdbHiHa("parc"), tick: dt => tdbParcTick(dt), onada: () => tdbParcWave() }, // les arrels, l'heura i les fulles daurades; en començar l'onada creixen, i la collita de l'horta
  { nom: "bigues", quan: tdbHiHa("bigues"), tick: () => tdbBiguesTick() }, // les de la Grua torre, en tocar terra
  { nom: "breakpoints", quan: tdbHiHa("bps"), tick: () => tdbBreakpointsTick() }, // els del Dron depurador
  { nom: "mapa-calor", tick: dt => { if ((tdb.heatDrawT = (tdb.heatDrawT || 0) + dt) < 0.5) return; tdb.heatDrawT = 0; for (const t of Object.values(tdb.towers)) if (TD_DEFENDERS[t.id].role === "heat") tdbHeatDraw(t); } },
  { nom: "pings", quan: tdbHiHa("pings"), tick: () => tdbPingsTick() }, // les respostes del Satèl·lit de ping
  { nom: "fronts", quan: tdbHiHa("fronts"), tick: dt => tdbFronts(dt) },
  { nom: "cintes", tick: () => tdbTapes() },
  { nom: "taques", quan: tdbHiHa("oils"), tick: dt => { for (const o of tdb.oils) o.t -= dt; tdb.oils = tdb.oils.filter(o => o.t > 0); } },
);
