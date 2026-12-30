// ===== ESTUDI: ESTAT, GUARDAT, INVOCACIONS I ESTADÍSTIQUES =====
// La partida d'estudi es guarda a part de la de l'autoescola (TD_SAVE_KEY), i no s'ha de canviar mai.
// Camps nous: s'omplin sols amb els valors de tdNewState(). Si es canvia l'estructura, cal una migració ací.
const TD_SAVE_KEY = "estudi-save-v1";

// l'Estació guardada: niv = { peça (1-7): { e: 0 res · 1 descobert · 2 guanyada · 3 muntada, falla: combats sense encertar la pista, ajuda: el que ja li ha dit qui la guarda } }
// Es fan en l'orde que es vulga. (Les partides de proves del 26/12 al matí ho portaven en ordre: fetes, obert, peca)
function tdEstacioNet(E) {
  const net = (v, m) => Math.max(0, Math.min(m, Math.floor(Number(v)) || 0)), niv = {}, fetes = net(E?.fetes, 7);
  for (let n = 1; n <= 7; n++) { const v = E?.niv?.[n], e = Math.max(net(v?.e, 3), n <= fetes ? 3 : E?.peca === n ? 2 : E?.obert === n ? 1 : 0), falla = net(v?.falla, 99), ajuda = net(v?.ajuda, 2), llegida = net(v?.llegida, 1), clau = net(v?.clau, 2); const dia = n === 7 && /^\d{4}-\d\d-\d\d$/.test(v?.dia) ? { dia: v.dia } : null; /* (el dia de la teua agulla: nivells-pistes.js) */ if (e || falla || ajuda || llegida || clau || dia) niv[n] = { e, falla, ajuda, llegida, ...(clau ? { clau } : {}), ...dia }; }
  return { nota: net(E?.nota, 1e14) || (Object.values(niv).some(v => v.e) ? 1 : 0), niv };
}

function tdNewState() {
  return {
    v: 1,
    pergamins: Object.fromEntries(Object.keys(TD_SUBJECTS).map(s => [s, s === "alg" || s === "prg" ? 5 : 0])), // regal de benvinguda: 5 invocacions de cada assignatura (al bosc, tdStartRoom)
    pity: Object.fromEntries(Object.keys(TD_SUBJECTS).map(s => [s, { epic: 0, llegendari: 0, mitic: 0 }])),
    boost: {},                                        // camps potenciats (un 8+ a un examen final): millors probabilitats
    owned: { sumador: { copies: 1, level: 1 }, puntcoma: { copies: 1, level: 1 } }, // les dues primeres criatures
    team: ["sumador", "puntcoma"],
    uniqTeam: {},                                     // (20/12) les criatures Úniques de l'equip de cada sala (tdTeam)
    favs: [],                                         // criatures preferides (grimori)
    mail: [],                                         // missatges del correu ja recollits (id de TD_MAIL)
    saber: 0,
    upgrades: { vida: 0, mana: 0, saber: 0 },          // millores del cristall de la sala on s'està (upRoom)
    upRoom: "informatic",                             // cada sala té el seu cristall: les millores no es compartixen
    upBank: {},                                       // millores dels cristalls de les altres sales
    crysUnion: {},                                    // (16/12) sala base → true: el món 6 de la Metròpoli ha unit els cristalls dels planetes (+30 nivells)
    artifacts: {},                                    // id → nivell
    equipped: [],                                     // artefactes que porta l'estudiant
    worlds: {},                                       // id → { best: onada, clears: vegades, run: { snap, tens, speed }, scrolls: [onades amb pergamins ja donats] }
    idle: { world: 0, at: 0 },                        // el món de 100 onades que està en marxa i quan es va guardar (per al temps fora)
    seen: [],                                         // enemics vistos (bestiari)
    seenDef: {},                                      // criatures ja mirades al grimori (per a il·luminar les noves)
    suits: { got: [], on: {} },                       // (22/12) vestits de l'estudiant: els que té i el posat a cada carrera (js/td/art/16-vestits.js)
    look: {},                                         // (24/12) armari d'aparença: carrera → { espai: el que es veu } (tdLook); el posa el món 6 de la Glacera
    metall: {},                                       // (30/12) peces fusionades que són de metall: id → quan (js/td/carme.js)
    cine: {},                                         // quan has vist per última vegada cada animació, al cine (js/td/cine.js)
    comics: {},                                       // (23/12) els còmics dels Cors ja llegits: planeta → quan (js/td/comic.js)
    notes: {},                                        // (22/12) notes perdudes trobades: id → quan (js/td/notes.js)
    npc: { v: 2, amis: {}, vist: {}, viu: {}, mis: {}, ult: {}, usat: {}, tria: {}, enc: {}, dia: { d: "", n: {}, on: 0 }, dit: {}, rec: {}, fets: [] },                      // (26/12) amistat amb els personatges de l'Estació i diàlegs ja vistos (js/td/amistat.js)
    estacio: { nota: 0, niv: {} },                    // (26/12) l'Estació: quan has agafat la nota del plànol, i cada peça (1-7) amb el seu estat (js/td/nivells.js)
    calaix: {},                                       // (30/12) el que esta versió no coneix i no ha de perdre (tdCalaix)
    log: [],                                          // què s'ha estudiat (els 40 últims)
    daily: { date: "", alg: 0, prg: 0 },
    missions: { date: "", list: [] },                 // missions diàries (pergamins extra si es fan abans de mitjanit)
    artRoom: "informatic",                            // de quina sala són ara artifacts i equipped
    artBank: {},                                      // artefactes de les altres sales (no es compartixen entre carreres/mòduls)
    stelles: {},                                      // punts d'estrella per carrera (espores al bosc): mode → punts
    pulls: 0,
    // Préstecs entre Marc i Alba (js/td/share.js). share.out: el que he enviat (demanar o prestar), share.done: els
    // missatges de l'altre que ja he contestat. loan: la criatura que tinc prestada (un buit: dura fins que la canvie)
    share: { out: [], done: [] },
    // Registre de tot el que s'ha estudiat (el faristol del registre): quantes vegades cada activitat per camp,
    // els exàmens amb la nota i els dies que s'ha estudiat. No es perd en reiniciar.
    record: { acts: {}, exams: [], days: [] },
    forge: [],                                        // receptes i pedres de Matrícula d'Honor guanyades (id de TD_FORGE)
    matriuFix: 0,                                     // 1: ja s'ha tornat la Matriu inversa a qui la va perdre (veure tdLoad)
    mhFix: 0,                                         // 1: ja s'han posat les Matrícules d'Honor al sistema nou (1 còpia per estrela)
    mhComp: null,                                     // la compensació del canvi (saber i punts per sala), per a recollir al correu
    loan: null,
    loan2: null,                                      // segon buit de préstec (s'obri en passar el món 6 de la teua sala)
    a2: { taken: {}, arrived: {} },                   // acte 2 (js/td/act2.js): el que t'endus de cada planeta i on has arribat
  };
}

let td = tdNewState();
let tdSavingSuspended = false;
let tdMatriuBack = false; // s'ha tornat la Matriu inversa en carregar (avís a la sala)

function tdSave() {
  if (tdSavingSuspended) return;
  const json = JSON.stringify(td);
  if (typeof storeSave === "function") storeSave(TD_SAVE_KEY, json); else try { localStorage.setItem(TD_SAVE_KEY, json); } catch {} // (la demo del grimori no carrega save.js)
  if (typeof tdShareStore === "function") tdShareStore();
  if (typeof tdbRefreshStats === "function") tdbRefreshStats(); // les criatures del combat en marxa, al dia
  if (typeof cloudSaved === "function") cloudSaved("estudi", json); // i al núvol (js/cloud.js)
}
// (30/12) El que la partida porta i esta versió no coneix (d'un planeta encara amagat, o una pestanya vella que obri una partida nova) no es llança:
// va a td.calaix i, quan una versió que sí que ho coneix obri la partida, torna al seu lloc. Una entrada per camp: [camí, es coneix?]. Es fa abans de netejar res.
const TD_CALAIX = (() => {
  const def = id => TD_DEFENDERS[id] || TD_MERGED[id], art = id => TD_ARTIFACTS[tdSenseM(String(id))], mode = m => TD_UP_ROOMS.includes(m), planeta = p => TD_PLANETS.some(o => o.id === p), aRes = v => v === "res" || /^v:/.test(v);
  return [["owned", def], ["seenDef", def], ["team", def], ["favs", def], ["forge", id => TD_FORGE[id]], ["seen", id => TD_ENEMIES[id]], ["artifacts", art], ["equipped", art], ["metall", art], ["upBank", mode], ["uniqTeam", mode], ["a2.imbued", mode],
    ["a2.taken", planeta], ["a2.reached", p => TD_A2_PLANETS[p]], ...["informatic", "forestal"].flatMap(b => [[`artBank.${b}.artifacts`, art], [`artBank.${b}.equipped`, art], [`look.${b}`, (k, v) => aRes(v) || art(v)]])];
})();
function tdCalaix(data) {
  const C = data.calaix && typeof data.calaix === "object" && !Array.isArray(data.calaix) ? data.calaix : {}, nou = {}, es = o => !!o && typeof o === "object", net = k => /^[\w:-]{1,40}$/.test(k), mons = {};
  if (typeof data.upRoom === "string" && net(data.upRoom) && !TD_UP_ROOMS.includes(data.upRoom)) { // (el cristall que hi ha posat és d'una sala que no es coneix: al banc, i es posa el de la carrera)
    const B = es(data.upBank) ? data.upBank : {}, base = data.artRoom === "forestal" ? "forestal" : "informatic"; data.upBank = { ...B, [data.upRoom]: data.upgrades }; data.upgrades = B[base] || {}; data.upRoom = base; delete data.upBank[base]; }
  for (const [cami, coneix] of TD_CALAIX) {
    const P = cami.split("."), k = P.pop(); let pare = data; const vell = C[cami];
    if (es(vell)) { for (const p of P) pare = es(pare[p]) ? pare[p] : (pare[p] = {}); if (!es(pare[k])) pare[k] = Array.isArray(vell) ? [] : {};
      if (Array.isArray(vell)) { if (Array.isArray(pare[k])) for (const v of vell) pare[k].includes(v) || pare[k].push(v); } else for (const x in vell) if (!(x in pare[k])) pare[k][x] = vell[x]; }
    else for (const p of P) pare = es(pare?.[p]) ? pare[p] : null;
    const ara = pare?.[k]; if (!es(ara)) continue;
    const fora = Array.isArray(ara) ? ara.filter(v => typeof v === "string" && net(v) && !coneix(v)) : Object.fromEntries(Object.entries(ara).filter(([x, v]) => net(x) && !coneix(x, v)));
    if (Object.keys(fora).length) nou[cami] = JSON.parse(JSON.stringify(fora));
  }
  // el combat a mitges d'un món que no es coneix, tal com estava
  if (es(data.worlds)) { for (const w in C.mons || {}) if (es(data.worlds[w])) data.worlds[w].run = C.mons[w];
    for (const w in data.worlds) if (es(data.worlds[w]?.run) && !TD_WORLDS.some(o => String(o.id) === w)) mons[w] = data.worlds[w].run; if (Object.keys(mons).length) nou.mons = JSON.parse(JSON.stringify(mons)); }
  for (const l of ["loan", "loan2"]) { if (C[l] && !data[l]) data[l] = C[l]; if (es(data[l]) && net(String(data[l].def)) && !TD_DEFENDERS[data[l].def]) nou[l] = data[l]; }
  return JSON.stringify(nou).length < 60000 ? nou : {};
}
function tdLoad(fromRaw = null) { // fromRaw: una partida que no és la d'este dispositiu (mode visita)
  let raw = fromRaw;
  if (raw == null) try { raw = localStorage.getItem(TD_SAVE_KEY); } catch {}
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object") return;
    try { data.calaix = tdCalaix(data); } catch { data.calaix = {}; }
    const base = tdNewState();
    // Només els camps coneguts; els desconeguts o malformats es queden amb el valor per defecte
    for (const k of Object.keys(base)) if (data[k] !== undefined && typeof data[k] === typeof base[k]) td[k] = data[k];
    for (const s of Object.keys(TD_SUBJECTS)) {
      td.pergamins[s] = Math.max(0, Number(td.pergamins[s]) || 0);
      td.pity[s] = { epic: 0, llegendari: 0, mitic: 0, ...(td.pity[s] || {}) };
    }
    for (const k of Object.keys(td.boost)) if (!TD_SUBJECTS[k] || td.boost[k] !== true) delete td.boost[k];
    // criatures retirades: les seues còpies se sumen a la de la mateixa raresa i assignatura
    for (const [old, to] of Object.entries(TD_MERGED)) {
      if (TD_DEFENDERS[old]) continue; // un id que existix ara (no es convertix mai una criatura d'ara)
      const o = td.owned[old];
      if (!o || typeof o !== "object") continue;
      const t = td.owned[to] || (td.owned[to] = { copies: 0, level: 1 });
      t.copies = Math.min(TD_STAR_COPIES[TD_STAR_COPIES.length - 1], (Number(t.copies) || 0) + (Number(o.copies) || 0));
      t.level = Math.max(Number(t.level) || 1, Number(o.level) || 1);
      t.stars = Math.max(Number(t.stars) || 1, Number(o.stars) || 1); // (les estrelles pagades no es perden)
      td.team = td.team.map(id => id === old ? to : id).filter((id, i, a) => a.indexOf(id) === i);
      td.favs = td.favs.map(id => id === old ? to : id).filter((id, i, a) => a.indexOf(id) === i);
      delete td.owned[old];
    }
    // estrelles pagades: si en falta el número (partida rara o d'una versió antiga), es queda a ★1. Abans es donaven les
    // de les còpies, i això pujava estrelles sense pagar-les
    for (const o of Object.values(td.owned)) if (o && typeof o === "object") o.stars = Math.max(1, Math.min(TD_STAR_COPIES.length, Math.floor(Number(o.stars) || 1)));
    // criatures o artefactes que ja no existixen: fora
    for (const id of Object.keys(td.owned)) if (!TD_DEFENDERS[id]) delete td.owned[id];
    // còpies i nivell: números possibles (la partida pot vindre del núvol o d'una importació)
    for (const [id, o] of Object.entries(td.owned)) {
      if (!o || typeof o !== "object" || Array.isArray(o)) { delete td.owned[id]; continue; }
      o.copies = Math.max(1, Math.min(TD_STAR_COPIES[TD_STAR_COPIES.length - 1], Math.floor(Number(o.copies) || 1)));
      o.level = Math.max(1, Math.min(TD_LEVEL_MAX, Math.floor(Number(o.level) || 1)));
    }
    for (const id of Object.keys(td.artifacts)) if (!TD_ARTIFACTS[id]) delete td.artifacts[id];
    // artefactes de les altres sales: només objectes ben formats
    if (!["informatic", "forestal"].includes(td.artRoom)) td.artRoom = "informatic";
    for (const [k, b] of Object.entries(td.artBank)) {
      if (!b || typeof b !== "object" || k === td.artRoom) { delete td.artBank[k]; continue; }
      b.artifacts = b.artifacts && typeof b.artifacts === "object" ? b.artifacts : {};
      b.equipped = Array.isArray(b.equipped) ? b.equipped.filter(id => b.artifacts[id]) : [];
    }
    for (const k of Object.keys(TD_MODE_BASE)) if (td.artBank[k]) { // (una versió de proves els hi guardava: tornen a la sala base)
      const base = tdBase(k), dst = base === td.artRoom ? td : (td.artBank[base] ||= { artifacts: {}, equipped: [] });
      for (const [id, l] of Object.entries(td.artBank[k].artifacts)) dst.artifacts[id] = Math.max(dst.artifacts[id] || 0, l);
      delete td.artBank[k];
    }
    tdSeparaLlanternes();
    // (20/12) les Úniques: el seu equip per sala (només sales que existixen i criatures que tens; cap a td.team)
    const uq = td.uniqTeam && typeof td.uniqTeam === "object" ? td.uniqTeam : {}; td.uniqTeam = {};
    for (const m of ["informatic", "forestal", ...Object.keys(TD_MODE_BASE)]) if (Array.isArray(uq[m])) td.uniqTeam[m] = [...new Set(uq[m].filter(id => tdUniq(id) && td.owned[id]))];
    td.team = td.team.filter(id => td.owned[id] && !tdUniq(id)).filter((id, i, a) => a.slice(0, i).filter(o => tdModeOf(o) === tdModeOf(id)).length < tdTeamMax(tdModeOf(id)));
    // cristalls: cada sala el seu. Les partides d'abans tenien unes millores per a tot: són de la sala on es jugava
    if (!TD_UP_ROOMS.includes(data.upRoom)) td.upRoom = td.artRoom;
    if (!td.upBank || typeof td.upBank !== "object") td.upBank = {};
    if (!td.crysUnion || typeof td.crysUnion !== "object") td.crysUnion = {};
    const okUps = u => Object.fromEntries(Object.keys(TD_UPGRADES).map(id => [id, Math.max(0, Math.min(TD_UPGRADES[id].max + TD_UP_EXTRA, Math.floor(Number(u?.[id]) || 0)))]));
    td.upgrades = okUps(td.upgrades);
    for (const k of Object.keys(td.upBank)) { if (k === td.upRoom || !TD_UP_ROOMS.includes(k)) delete td.upBank[k]; else td.upBank[k] = okUps(td.upBank[k]); }
    for (const [m, n] of Object.entries(td.stelles)) if (!TD_POINTS[m] || !(n >= 0)) delete td.stelles[m];
    td.favs = td.favs.filter(id => TD_DEFENDERS[id]);
    // bestiari: les menudes que naixen d'una altra (abans no es registraven): si has vist la mare, també les has vistes
    if (!Array.isArray(td.seen)) td.seen = []; // (una versió de proves hi va guardar les criatures del grimori: ara van a seenDef)
    td.seen = td.seen.filter((id, i, a) => TD_ENEMIES[id] && a.indexOf(id) === i);
    for (const id of [...td.seen]) { const kid = TD_ENEMIES[id].splitInto || TD_ENEMIES[id].spawn?.type; if (kid && TD_ENEMIES[kid] && !td.seen.includes(kid)) td.seen.push(kid); }
    td.mail = td.mail.filter(id => typeof id === "string");
    td.share = tdCleanShare(td.share);
    td.forge = td.forge.filter((id, i, a) => TD_FORGE[id] && a.indexOf(id) === i);
    // fusionades: les originals ja no existixen (si n'hi ha alguna, les seues còpies es tornen punts d'estrella / espores)
    // (en mode desenvolupador amb tot desbloquejat, es queden: s'hi han de poder provar totes; js/td/dev.js)
    if (!tdDevTotOn()) for (const k of Object.keys(TD_FORGE)) if (td.owned[k]) for (const id of tdForgeParts(k)) if (td.owned[id]) {
      tdCopiesToPoints(id, td.owned[id].copies || 0);
      delete td.owned[id];
      td.team = td.team.filter(x => x !== id); td.favs = td.favs.filter(x => x !== id);
    }
    // La Matriu inversa es perdia en recarregar (el seu id era el d'una criatura retirada i es convertia en un Vector):
    // a qui la va forjar (té la recepta i ja no té el Determinant) se li torna, una sola vegada
    if (!td.matriuFix) {
      if (td.forge.includes("matriu") && !td.owned.matriu && !td.owned.determinant) {
        td.owned.matriu = { copies: 1, level: Math.min(Math.max(1, Number(td.owned.vector?.level) || 1), TD_LEVEL_PER_STAR), stars: 1 };
        if (td.owned.vector) { tdCopiesToPoints("vector", td.owned.vector.copies || 0); delete td.owned.vector; }
        td.team = td.team.map(x => x === "vector" ? "matriu" : x); td.favs = td.favs.filter(x => x !== "vector"); // al seu lloc de l'equip
        tdMatriuBack = true;
      }
      td.matriuFix = 1;
    }
    // Matrícules d'Honor al sistema nou (una sola vegada): totes a una còpia i ★1 (i el nivell, fins al de ★1). Per cada
    // estrela que tenien de més de ★1: 1 M de saber i 10 punts d'estrella / espores per estrela, que es recullen al correu
    if (!td.mhFix) {
      const comp = { saber: 0, points: {} };
      for (const k of Object.keys(TD_FORGE)) {
        const o = td.owned[k];
        if (!o) continue;
        const stars = Math.max(1, Math.min(5, Math.floor(Number(o.stars) || 1))); // les que havies pujat
        if (stars > 1) { comp.saber += 1e6; const m = tdModeOf(k); comp.points[m] = (comp.points[m] || 0) + 10 * stars; }
        td.owned[k] = { copies: 1, level: Math.min(Math.max(1, Number(o.level) || 1), TD_LEVEL_PER_STAR), stars: 1 };
      }
      if (comp.saber) td.mhComp = comp;
      td.mhFix = 1;
    }
    if (td.mhComp && !(td.mhComp.saber >= 0 && typeof td.mhComp.points === "object")) td.mhComp = null;
    // mons: només números i criatures que existixen (la partida pot vindre del núvol)
    const okSnap = s => s && Number.isInteger(s.wave) && s.wave >= 1 && s.wave <= TD_IDLE.waves && Array.isArray(s.towers)
      ? { wave: s.wave, mana: Math.max(0, Number(s.mana) || 0), towers: s.towers.map(t => Array.isArray(t) && !TD_DEFENDERS[t[1]] && TD_MERGED[t[1]] ? [t[0], TD_MERGED[t[1]], ...t.slice(2)] : t).filter(t => Array.isArray(t) && Number.isInteger(t[0]) && t[0] >= 0 && t[0] < 60 && TD_DEFENDERS[t[1]]).map(t => [t[0], t[1], Math.max(0, Math.min(s.nolim === true ? TD_UP_INF : s.up5 === true ? 4 : 2, t[2] | 0)), Math.max(0, Number(t[3]) || 0)]), ...(s.dbl === true ? { dbl: true } : {}), ...(s.up5 === true ? { up5: true } : {}), ...(s.nolim === true ? { nolim: true } : {}), ...(Number.isInteger(s.layout) && s.layout >= 0 && s.layout < 5 ? { layout: s.layout } : {}),
        ...(s.dmg && typeof s.dmg === "object" ? { dmg: Object.fromEntries(Object.entries(s.dmg).filter(([k, v]) => TD_DEFENDERS[k] && Number.isFinite(v) && v > 0).map(([k, v]) => [k, Math.round(v)])) } : {}) } : null;
    for (const [k, w] of Object.entries(td.worlds)) {
      if (!w || typeof w !== "object") { delete td.worlds[k]; continue; }
      w.best = Math.max(0, Math.min(TD_IDLE.waves, Math.floor(Number(w.best) || 0))); w.clears = Math.max(0, Math.floor(Number(w.clears) || 0));
      w.scrolls = Array.isArray(w.scrolls) ? w.scrolls.filter(n => TD_IDLE.bossScrolls[n]) : [];
      const snap = okSnap(w.run?.snap), tens = okSnap(w.run?.tens);
      if (snap) w.run = { snap, ...(tens ? { tens } : {}), speed: [1, 2, 4].includes(w.run.speed) ? w.run.speed : 1 }; else delete w.run;
    }
    tdFusioNet(td); // (qui té el Tió dels Reis ja no té ni el Tió ni l'Estrella)
    td.idle = { world: Number(td.idle?.world) || 0, at: Number(td.idle?.at) || 0 };
    td.record = tdCleanRecord(td.record, !data.record);
    td.loan = tdCleanLoan(td.loan);
    td.loan2 = tdCleanLoan(td.loan2);
    td.a2 = tdCleanA2(td.a2);
    if (typeof tdCleanSuits === "function") td.suits = tdCleanSuits(td.suits);
    td.metall = tdCleanMetall(td.metall);
    td.look = tdCleanLook(td.look);
    td.cine = Object.fromEntries(Object.entries(data.cine && typeof data.cine === "object" ? data.cine : {}).filter(([k, v]) => /^[a-zA-Z0-9:]{3,60}$/.test(k) && Number(v) > 0).map(([k, v]) => [k, Number(v)]));
    td.comics = Object.fromEntries(Object.keys(data.comics || {}).filter(p => /^((terra|abisme|metropoli|glacera|forja)[123]?|estacio[1-4]|(arriba|gran|fi|baga)[a-z]+|sopar)$/.test(p) && data.comics[p]).map(p => [p, Number(data.comics[p]) || 1]));
    td.estacio = tdEstacioNet(td.estacio);
    if (typeof tdNpcNet === "function") td.npc = tdNpcNet(td.npc);
    if (!td.estacio.nota && typeof tdNpcNet === "function") td.npc = tdNpcNet(null); // (sense la nota del plànol encara no has pogut conéixer ningú: els que havien parlat amb Tòfol a les proves del 26/12)
    td.notes = typeof tdCleanNotes === "function" ? tdCleanNotes(td.notes) : td.notes; // (les demos no carreguen notes.js)
    // les criatures que ja has mirat al grimori (per a il·luminar les noves); la primera vegada, totes les que ja tenies
    // (camp a banda: td.seen és el bestiari d'enemics, una llista)
    const sd = data.seenDef && typeof data.seenDef === "object" && !Array.isArray(data.seenDef) ? data.seenDef
      : data.seen && typeof data.seen === "object" && !Array.isArray(data.seen) ? data.seen : null;
    td.seenDef = sd ? Object.fromEntries(Object.keys(sd).filter(id => TD_DEFENDERS[id]).map(id => [id, 1]))
      : Object.fromEntries(Object.keys(td.owned).filter(id => TD_DEFENDERS[id]).map(id => [id, 1]));
    if (td.loan2 && td.loan?.def === td.loan2.def) td.loan2 = null;
    // un artefacte per espai
    td.equipped = td.equipped.filter((id, i, a) => td.artifacts[id] && a.findIndex(o => tdArtSlot(o) === tdArtSlot(id)) === i).slice(0, TD_ARTIFACT_SLOTS);
  } catch {}
  if (fromRaw == null && typeof tdShareRestore === "function") tdShareRestore(); // versió de proves: el correu de cada perfil
}

// Registre: només números i textos coneguts. first: partida d'abans del registre → s'omple amb el que hi ha a td.log
function tdCleanRecord(r, first) {
  const out = { acts: {}, exams: [], days: [] };
  for (const [f, a] of Object.entries(r?.acts || {})) if (TD_SUBJECTS[f] && a && typeof a === "object")
    for (const act of TD_ACTIVITIES) if (Number(a[act.id]) > 0) (out.acts[f] ||= {})[act.id] = Math.floor(Number(a[act.id]));
  if (Array.isArray(r?.exams)) out.exams = r.exams.filter(e => e && TD_SUBJECTS[e.f] && Number(e.nota) >= 0 && Number(e.nota) <= 10)
    .map(e => ({ t: Number(e.t) || 0, f: e.f, cls: TD_SUBJECTS[e.f].classes.includes(e.cls) ? e.cls : "", nota: Number(e.nota), final: !!e.final })).slice(-300);
  if (Array.isArray(r?.days)) out.days = r.days.filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).slice(-1000);
  if (first) for (const l of [...td.log].reverse()) {
    if (!TD_SUBJECTS[l.subj] || typeof l.what !== "string") continue;
    const act = TD_ACTIVITIES.find(a => l.what.startsWith(`${a.icon} ${a.name}`)), ex = l.what.match(/Examen (final|parcial): ([\d,]+)(?: · (.+))?/);
    if (act) (out.acts[l.subj] ||= {})[act.id] = ((out.acts[l.subj] || {})[act.id] || 0) + 1;
    else if (ex) out.exams.push({ t: Number(l.t) || 0, f: l.subj, cls: TD_SUBJECTS[l.subj].classes.includes(ex[3]) ? ex[3] : "", nota: Number(ex[2].replace(",", ".")), final: ex[1] === "final" });
    const d = tdDayKey(l.t);
    if (l.t && !out.days.includes(d)) out.days.push(d);
  }
  return out;
}
const tdDayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
function tdRecordDay() { const d = tdDayKey(); if (!td.record.days.includes(d)) td.record.days = [...td.record.days, d].slice(-1000); }
const tdCleanShare = s => ({ out: Array.isArray(s?.out) ? s.out.filter(m => m && typeof m === "object" && Number.isFinite(m.n)).slice(-30) : [],
  done: Array.isArray(s?.done) ? s.done.filter(Number.isFinite).slice(-80) : [] });
// Criatura prestada: només una de bona (una que existix, d'una persona coneguda, amb nivell i estrelles possibles)
function tdCleanLoan(l) {
  if (!l || typeof l !== "object" || !TD_DEFENDERS[l.def] || tdUniq(l.def) || !["marc", "parella"].includes(l.from)) return null;
  const stars = Math.max(1, Math.min(TD_STAR_COPIES.length, Math.floor(Number(l.stars) || 1)));
  return { def: l.def, from: l.from, stars, level: Math.max(1, Math.min(TD_LEVEL_PER_STAR * stars, TD_LEVEL_MAX, Math.floor(Number(l.level) || 1))), t: Number(l.t) || 0 };
}
// La prestada es pot fer servir als mons de la sala de qui la té (no és seua: no puja de nivell ni d'estrella)
// Dos buits: td.loan i, quan s'ha passat l'onada 100 del món 6 de la teua sala, td.loan2
const tdLoans = () => [td.loan, td.loan2].filter(Boolean);
const tdLoanOf = id => tdLoans().find(l => l.def === id) || null;
const tdLoan2Open = () => tdClearedIn(tdLoanRoom(), 6);
// el préstec només val al planeta de la criatura: a l'Abisme, les de la Terra no (ni al revés)
const tdPlanetOfMode = mode => tdPlanetOf(mode);
const tdLoanHere = (id, mode) => !!TD_DEFENDERS[id] && tdPlanetOfMode(tdModeOf(id)) === tdPlanetOfMode(mode);
const tdLoansFor = mode => tdBase(mode) === tdLoanRoom() ? tdLoans().map(l => l.def).filter(id => !td.owned[id] && tdLoanHere(id, mode)) : [];
const tdLoanRoom = () => (typeof cloudWho === "function" && cloudWho() === "parella" ? "forestal" : "informatic");
// Les criatures que es poden posar en un combat: l'equip de la carrera i, si n'hi ha, la prestada
const tdDeck = mode => { if (typeof TD_SB_DECK !== "undefined") return TD_SB_DECK; // (la sala de Nadal: les Matrícules triades)
  const t = tdTeam(mode);
  const loans = tdLoansFor(mode).filter(l => !t.includes(l));
  if (TD_MODE_BASE[mode]) { const c = typeof tdA2Carry === "function" ? tdA2Carry(tdBase(mode)) : null; return c ? [c, ...t.filter(x => x !== c), ...loans.filter(l => l !== c)] : [...t, ...loans]; } // l'Abisme: la Matrícula ferida, sempre
  return [...t, ...loans]; };

// L'equip es guarda tot junt, però cada carrera porta les seues 6 criatures (7 quan has passat l'onada 100 del seu món 6)
const TD_TEAM_SIZE = 6;
const tdTeamMax = mode => TD_TEAM_SIZE + (tdClearedIn(tdBase(mode), 6) ? 1 : 0) // (el buit de més es queda entre mons: a l'Abisme també)
  + (tdClearedIn(TD_A2_PLANETS.metropoli.rooms[tdBase(mode)], 6) ? 1 : 0); // (20/12) i un altre en acabar el món 6 de la Metròpoli: a tots els planetes
// (les Úniques van a part: td.uniqTeam[sala], perquè cada sala té el seu equip i elles són de totes)
const tdTeam = mode => [...td.team.filter(id => !tdUniq(id) && tdModeOf(id) === mode), ...(td.uniqTeam?.[mode] || []).filter(id => td.owned[id])];
const tdInTeam = id => tdUniq(id) ? tdTeam(tdRoom).includes(id) : td.team.includes(id);
// Primera vegada en una sala: les dues criatures comunes de la carrera i 5 pergamins de cada camp
function tdStartRoom(mode) {
  const fields = tdFieldsOf(mode);
  if (Object.keys(td.owned).some(id => fields.includes(TD_DEFENDERS[id].subj) && tdModeOf(id) === mode)) return false;
  for (const f of fields) {
    td.pergamins[f] = (td.pergamins[f] || 0) + 5;
    const c = tdPool(f, "comu")[0];
    if (c) tdGrant(c);
  }
  tdSave();
  return true;
}

// ---------------------------------------------------------------- criatures: estrelles i estadístiques
// Estrelles: les copies només ho permeten; per a pujar-la cal pagar (tdAscend). o.stars guarda les pagades.
// Còpies per a cada estrela: les normals 1/2/4/7/11; les de Matrícula d'Honor, una per estrela (TD_MH_COPIES)
const tdStarCopies = id => id && TD_DEFENDERS[id]?.rar === "mh" ? TD_MH_COPIES : TD_STAR_COPIES;
function tdStarsByCopies(c, id = null) {
  let s = 0;
  for (const need of tdStarCopies(id)) if (c >= need) s++;
  return s;
}
const tdMaxCopies = id => tdStarCopies(id)[tdStarCopies(id).length - 1];
function tdStars(id) {
  const o = td.owned[id];
  if (!o) return 0;
  return Math.max(1, Math.min(o.stars || 1, tdStarsByCopies(o.copies || 0, id)));
}
// Còpies que ja no serveixen (les de les criatures que s'han fusionat): es tornen punts d'estrella (espores al bosc),
// tants com el valor de la seua raresa per còpia
function tdCopiesToPoints(id, n) {
  const mode = tdBase(tdModeOf(id)), pts = Math.max(0, n | 0) * TD_RARITIES[TD_DEFENDERS[id].rar].value; // (l'Abisme fa servir els punts de la seua sala base)
  if (pts) td.stelles[mode] = (td.stelles[mode] || 0) + pts;
  return pts;
}
const tdAscendCost = id => Math.round(100 * TD_RARITIES[TD_DEFENDERS[id].rar].value ** 0.5 * TD_STAR_COST[tdStars(id) - 1]);
const tdCanAscend = id => { const n = tdNextStar(id); return !!n && n.have >= n.need; };
function tdAscend(id) {
  if (!tdCanAscend(id)) return false;
  const cost = tdAscendCost(id);
  if (td.saber < cost) return false;
  td.saber -= cost;
  td.owned[id].stars = tdStars(id) + 1;
  tdSave();
  return true;
}
// Còpies que falten per a la pròxima estrela (null si ja té ★5)
function tdNextStar(id) {
  const s = tdStars(id);
  if (s >= TD_STAR_COPIES.length) return null;
  return { have: td.owned[id]?.copies || 0, need: tdStarCopies(id)[s] };
}
// (alguns en donen dos: stat2/value2, com la túnica estelada)
// Acte 2: els artefactes (i les pells) es conserven entre planetes, però fora del seu planeta fan la meitat
const tdArtHome = id => tdPlanetOfWorld(TD_ARTIFACTS[id]?.world || 0);
const tdHerePlanet = () => typeof tdRoom !== "undefined" ? tdPlanetOf(tdRoom) : "terra";
// (les fusionades són de casa als planetes de les dues peces i, fora, només perden un quart: data-fusions.js; les de metall, a tot arreu: carme.js)
const tdArtAway = id => !td.metall?.[id] && (TD_ARTIFACTS[id]?.de || [id]).every(q => tdArtHome(q) !== tdHerePlanet());
const TD_ART_AWAY = 0.5, tdArtLluny = id => TD_ARTIFACTS[id]?.de ? TD_FUS_LLUNY : TD_ART_AWAY;
const tdArtBonus = stat => (typeof tdSuitBonus === "function" ? tdSuitBonus(stat) : 0) + td.equipped.reduce((sum, id) => {
  const v = tdArtEfectes(id).reduce((n, [s, x]) => n + (s === stat ? x : 0), 0); return v ? sum + v * tdArtMult(td.artifacts[id]) * (tdArtAway(id) ? tdArtLluny(id) : 1) : sum; }, 0);
// (24/12, idea de Marc) L'armari d'aparença, el premi del món 6 de la Glacera de cada carrera: a cada espai es tria què es VEU, i el
// que es porta a l'equip dona l'efecte encara que no es veja. td.look[carrera][espai]: un artefacte, «v:id» (un vestit, a la pell) o
// «res» (res a la vista). Una fusionada que ja és de metall en té dos: «id», com era, i «m:id», de metall, que és el que es veu si no se'n tria cap. Si no hi ha res triat, es veu el de l'equip, com sempre
const tdLookOpen = (base = tdBase(tdRoom)) => (td.worlds[base === "forestal" ? 706 : 606]?.clears || 0) > 0 || (typeof tdSbLook !== "undefined" && tdSbLook); // (tdSbLook: el combat de Nadal, que va en un iframe; nadal-camp.js)
const tdLookOf = sid => (tdLookOpen() && td.look?.[tdBase(tdRoom)]?.[sid]) || null;
// (29/12, Marc) el que es tria ací mana damunt d'un vestit posat: una altra pell o un altre vestit el tapen, i un del cap va en lloc del seu barret
const tdSenseM = v => v.replace(/^m:/, ""), tdDeMetall = id => id && td.metall?.[id] ? `m:${id}` : id;
function tdLook() { // el que es veu: [els artefactes, el vestit, si el del cap s'ha triat]
  const S = tdEquipSlots(), L = S.map(s => { const v = tdLookOf(s.id); return !v ? tdDeMetall(td.equipped.find(id => tdArtSlot(id) === s.id)) : td.artifacts[tdSenseM(v)] && (v === tdSenseM(v) || td.metall?.[tdSenseM(v)]) ? v : null; }).filter(Boolean), p = tdLookOf("pell");
  return [L, !p ? tdSuitOn() : p.startsWith("v:") && td.suits.got.includes(p.slice(2)) ? p.slice(2) : null, !!td.artifacts[tdSenseM(tdLookOf("cap") || "")]];
}
function tdSetLook(sid, v) { // (tornar a tocar el que ja hi ha: com l'equip)
  if (!tdLookOpen()) return; const b = tdBase(tdRoom), L = td.look[b] ||= {}; if (!v || L[sid] === v) delete L[sid]; else L[sid] = v;
  tdSave(); tdRenderPanel(); if (!$("td-lobby").hidden) tdRenderLobby(); if (typeof tdbRedrawStudent === "function") tdbRedrawStudent();
}
const tdCleanLook = k => Object.fromEntries(["informatic", "forestal"].map(b => [b, Object.fromEntries(Object.entries(k?.[b] && typeof k[b] === "object" ? k[b] : {}).filter(([s, v]) => /^(cap|branquies|ma|pell)$/.test(s) && (v === "res" || TD_ARTIFACTS[tdSenseM(String(v))]?.slot === s || (s === "pell" && /^v:[a-z]{2,20}$/.test(v)))))]).filter(([, o]) => Object.keys(o).length));
const tdCleanMetall = m => Object.fromEntries(Object.entries(m && typeof m === "object" ? m : {}).filter(([k, t]) => TD_ARTIFACTS[k]?.de && Number(t) > 0).map(([k, t]) => [k, Number(t)]));
const tdHasArtifact = id => td.equipped.some(q => q === id || TD_ARTIFACTS[q]?.de?.includes(id)); // (o la fusionada que el porta dins)

// Estadístiques d'una criatura fora del combat (nivell, estrelles i artefactes). up: nivell de millora dins del combat (0-2).
const tdLevelCap = id => Math.min(TD_LEVEL_MAX, TD_LEVEL_PER_STAR * Math.max(1, tdStars(id)));
const tdAbility = (stars, level) => 1 + 0.3 * (stars >= 3) + 0.3 * (stars >= 5) + 0.15 * TD_ABILITY_LEVELS.filter(l => level >= l).length;
// Acte 2: la fase (0–4) de la Matrícula de la Terra a l'Abisme (null si no ho és o no som a l'Abisme)
function tdWoundOf(id) {
  if (typeof TD_DEMO_PHASE === "number") return id === TD_DEMO_ID ? TD_DEMO_PHASE : null; // (la demostració del grimori)
  if (typeof TD_SB_PHASE !== "undefined") return TD_SB_PHASE[id] ?? null; // (la sala de Nadal: cada Matrícula, en la forma més forta)
  const mode = typeof tdRoom !== "undefined" ? tdRoom : null; // (els combats de l'Abisme només s'obrin des de la seua sala)
  // (la que t'acompanya és la del planeta d'abans: la de la Terra a l'Abisme, la de l'Abisme a la Metròpoli)
  if (!mode || !TD_MODE_BASE[mode] || typeof tdA2Carry !== "function" || TD_MH_ORIG(id)?.rar !== "mh" || !tdA2FromPrev(id, mode)) return null;
  return id === tdA2Carry(tdBase(mode)) || (typeof cloudProd === "function" && !cloudProd()) ? tdA2Phase(mode) : null; // (en proves, totes les de la sala)
}
// Posa a TD_DEFENDERS i TD_ART la forma de cada Matrícula segons la fase on estem (i torna l'original fora de l'Abisme).
// Es crida en entrar a una sala, obrir un combat o el grimori (i a la demostració)
const TD_DEF_ORIG = {}, TD_ART_ORIG = {};
const TD_MH_ORIG = id => TD_DEF_ORIG[id] || TD_DEFENDERS[id];
function tdMhApply() {
  for (const id of Object.keys(TD_DEFENDERS)) {
    const o = TD_MH_ORIG(id); if (o.rar !== "mh") continue;
    TD_DEF_ORIG[id] ||= o; if (typeof TD_ART !== "undefined") TD_ART_ORIG[id] ||= TD_ART[id];
    const p = tdWoundOf(id);
    TD_DEFENDERS[id] = p == null ? o : tdMhPhaseDef(id, p);
    if (typeof TD_ART !== "undefined") {
      const forms = typeof TD_MH_FORMS !== "undefined" && TD_MH_FORMS[id], mt = typeof TD_MH_METRO !== "undefined" && TD_MH_METRO[id]; // (15/12) les de l'Abisme, a la Metròpoli
      TD_ART[id] = p == null ? TD_ART_ORIG[id] : forms ? forms[p] : mt ? { ...TD_ART_ORIG[id], svg: p >= 4 ? mt.svg : mt.phases[p], cls: mt.cls + (p >= 4 ? " neo4" : "") } : tdPlanetOf(tdModeOf(id)) === "metropoli" && typeof tdMhGlac === "function" ? tdGlacArt(id, p) : tdForjaForma(id) ? tdForjaArt(id, p) : { ...TD_ART_ORIG[id], cls: `ph${p} ph-generic` };
    }
  }
}
// (24/12) les de la Metròpoli, a la Glacera: el dibuix de la fase (js/td/art/20-glacera-boreals.js)
const tdGlacArt = (id, p) => { const o = TD_ART_ORIG[id] || TD_ART[id], M = tdMhGlac()[id]; return { ...o, svg: p >= 4 ? M.svg : M.phases[p], cls: `${o.cls || ""} glac-ph bor${p}`, ...(p >= 4 && M.proj ? { proj: M.proj, projs: null } : {}) }; };
// (29/12) les de la Glacera, a la Forja (js/td/art/35-forja-formes.js); només en proves mentre la Forja estiga amagada
const tdForjaForma = id => (typeof TD_MH_FORJA_DATA !== "undefined" && typeof tdMhForja === "function" && TD_MH_FORJA_DATA[id]) || null;
const tdForjaArt = (id, p) => { const o = TD_ART_ORIG[id] || TD_ART[id], M = tdMhForja()[id]; return { ...o, ...(M.fases[p].art || {}), svg: M.fases[p].svg, cls: `${o.cls || ""} fj-ph fj${p}` }; };
const tdFormName = id => (tdForjaForma(id) || TD_MH_GLAC_DATA[id] || TD_MH_METRO_DATA[id] || TD_MH_ABYSS[id])?.name || TD_DEFENDERS[id].name; // el nom de la forma final
function tdMhPhaseDef(id, p) {
  const o = TD_DEF_ORIG[id], ab = TD_MH_ABYSS[id] || (typeof TD_MH_METRO_DATA !== "undefined" && TD_MH_METRO_DATA[id]) || TD_MH_GLAC_DATA[id] || {}, gl = TD_MH_GLAC_DATA[id] ? { glacMH: true } : {}; // (les de l'Abisme, a la Metròpoli: TD_MH_METRO_DATA)
  const fo = tdForjaForma(id); if (fo) return tdForjaDef(o, fo, p);
  const desc = ab.desc?.[p] || o.desc;
  if (p <= 1) return { subj: o.subj, rar: o.rar, mode: o.mode, name: o.name, dmg: o.dmg, rate: o.rate, range: o.range, cost: o.cost, role: "single", el: o.el, phase: p, desc, ...gl, ...(TD_MH_METRO_DATA?.[id] ? { metroMH: true } : {}) }; // com una comuna
  if (p === 2) { const d = { ...o, phase: p, desc, ...gl, ...(TD_MH_METRO_DATA?.[id] ? { metroMH: true } : {}) }; delete d.special; delete d.sigma; return d; } // (el Sumatori: la Σ és el seu especial)
  if (p === 3 && !TD_MH_METRO_DATA?.[id]) return { ...o, phase: p, desc, ...gl, ...(tdPlanetOf(o.mode) === "metropoli" ? { el2: "gel" } : {}) }; // (les de la Metròpoli, a la Glacera: ja mig de gel)
  if (typeof TD_MH_METRO_DATA !== "undefined" && TD_MH_METRO_DATA[id]) { // (15/12) les de l'Abisme a la Metròpoli
    // des de la 3 («Sobrecarregada»), el seu atac propi (mt: tdbMtShot) i l'especial nou, més fluix; a la 4 («De neó»), sencer,
    // amb els passius i un element de ciutat. El pas per fotograma: tdbMhMetroTick
    const S4 = ab.phase4?.special, base = { ...o, ...(ab.mt || {}), mtShot: ab.mt?.shot || null, phase: p, desc, metro: true, metroMH: true, mtT: true, parcT: true };
    if (p === 3) return { ...base, special: S4 ? { ...S4, every: S4.every + 2, mult: (S4.mult || 1) * 0.7, n: S4.n && Math.max(2, S4.n - 1), gens: S4.gens && S4.gens - 1, trains: S4.trains && S4.trains - 1, weak3: true } : o.special };
    return { ...base, ...(ab.phase4 || {}), name: ab.name, el: ab.el, el2: ab.el2 };
  }
  if (gl.glacMH) return { ...o, ...ab.phase4, phase: p, desc, ...gl, name: ab.name, el: ab.el, el2: ab.el2 }; // (la forma boreal)
  return { ...o, ...(ab.phase4 || {}), phase: p, desc, name: ab.name || o.name, el2: ab.el2 || o.el2, abyss: true };
}
function tdForjaDef(o, fo, p) { // les cinc fases a la Forja
  const b = { phase: p, desc: fo.desc[p], forjaMH: true };
  if (p <= 1) return { subj: o.subj, rar: o.rar, mode: o.mode, name: o.name, dmg: o.dmg, rate: o.rate, range: o.range, cost: o.cost, role: "single", el: o.el, ...b };
  if (p < 4) { const d = { ...o, ...(p === 3 ? { el2: "foc" } : {}), ...(fo.fase?.[p] || {}), ...b }; if (p === 2) delete d.special; return d; }
  return { ...o, ...fo.phase4, ...b, name: fo.name, el: fo.el, el2: fo.el2 };
}
function tdStats(id, up = 0, pl = null) { // pl: el planeta del combat (si no, el de la sala on estàs)
  const loan = !td.owned[id] ? tdLoanOf(id) : null; // la prestada va amb el nivell i les estrelles de l'amo
  const d = TD_DEFENDERS[id], o = td.owned[id] || loan || { level: 1 };
  const stars = loan ? loan.stars : Math.max(1, tdStars(id));
  // cada nivell +7 % de dany i cada estrela +15 % (+5 % de velocitat): a Nv25 ★5, uns 3,9 × el dany de Nv1 ★1
  const dmgMult = (1 + 0.07 * (o.level - 1)) * (1 + 0.15 * (stars - 1)) * tdUpMult(up) * (1 + tdArtBonus("dmg"));
  // la Matrícula ferida de l'acte 2: a l'Abisme fa menys mal segons com està de restaurada (i no té especial: tdbSpecial)
  const wound = tdWoundOf(id); // (la Matrícula de la Terra a l'Abisme: segons la fase)
  return {
    dmg: d.dmg * dmgMult * (wound != null ? tdMhPhaseMult(wound) : 1) * (d.uniq ? TD_UNIQ_PLANET[pl || tdHerePlanet()] || 1 : 1), // (les Úniques, segons el planeta)
    rate: d.rate * (1 + 0.05 * (stars - 1)) * (1 + tdArtBonus("rate")),
    range: d.range * (1 + tdArtBonus("range")),
    ability: tdAbility(stars, o.level), // ★3, ★5 i els nivells 10 i 20 milloren l'habilitat (durades, zones, objectius)
    stars, level: o.level,
  };
}

// ---------------------------------------------------------------- invocacions (gacha)
const tdRand = () => Math.random();
const tdRates = subj => td.boost?.[subj] ? TD_RATES.boost : TD_RATES.base;
// Probabilitat amb «pity suau»: en l'últim 15 % de tirades abans de la garantia, la probabilitat puja a poc a poc
// fins arribar al 100 % a la tirada garantida
function tdSoftChance(base, count, pity) {
  const start = Math.floor(pity * 0.85);
  return count <= start ? base : Math.min(1, base + (1 - base) * (count - start) / (pity - start));
}
function tdRollRarity(subj) {
  const p = td.pity[subj] || (td.pity[subj] = { epic: 0, llegendari: 0, mitic: 0 }), R = tdRates(subj);
  p.mitic = (p.mitic || 0) + 1; p.epic++; p.llegendari++;
  let rar;
  if (tdRand() < tdSoftChance(R.mitic, p.mitic, TD_PITY.mitic)) rar = "mitic";
  else if (tdRand() < tdSoftChance(R.llegendari, p.llegendari, TD_PITY.llegendari)) rar = "llegendari";
  else if (tdRand() < tdSoftChance(R.epic, p.epic, TD_PITY.epic)) rar = "epic";
  else rar = tdRand() < R.rar / (R.rar + R.comu) ? "rar" : "comu";
  if (rar === "mitic") p.mitic = 0;
  if (rar === "llegendari" || rar === "mitic") { p.llegendari = 0; p.epic = 0; }
  if (rar === "epic") p.epic = 0;
  return rar;
}
function tdPool(subj, rar) {
  // (només les de la sala on s'està: l'Abisme té les seues)
  const room = typeof tdRoom !== "undefined" ? tdRoom : null;
  return Object.keys(TD_DEFENDERS).filter(id => TD_DEFENDERS[id].subj === subj && TD_DEFENDERS[id].rar === rar && !TD_DEFENDERS[id].uniq && (!room || tdModeOf(id) === room));
}
// Dona una còpia d'una criatura. Torna què ha passat (nova, puja d'estrela, saber per les sobrants)
function tdGrant(id) {
  if (tdForgedInto(id)) { // ja s'ha fusionat o evolucionat: la còpia es torna punts d'estrella (espores al bosc)
    const mode = tdBase(tdModeOf(id)), points = tdCopiesToPoints(id, 1);
    return { points, mode, rar: TD_DEFENDERS[id].rar, subj: TD_DEFENDERS[id].subj, from: id };
  }
  const before = tdStars(id);
  if (typeof tdFet === "function" && !td.owned[id] && ["mitic", "mh"].includes(TD_DEFENDERS[id].rar)) tdFet(TD_DEFENDERS[id].rar === "mh" ? "honor" : "mitica", id); // (els personatges de l'Estació en parlen: js/td/xarrada.js)
  if (!td.owned[id]) td.owned[id] = { copies: 0, level: 1 };
  const o = td.owned[id];
  let saber = 0;
  if (o.copies >= tdMaxCopies(id)) {
    saber = 20 * TD_RARITIES[TD_DEFENDERS[id].rar].value;
    td.saber += saber;
  } else o.copies++;
  if (before === 0) td.owned[id].stars = 1;
  const after = tdStars(id);
  if (before === 0 && tdTeam(tdModeOf(id)).length < tdTeamMax(tdModeOf(id))) td.team.push(id);
  return { id, isNew: before === 0, ready: before > 0 && tdCanAscend(id), stars: after, saber };
}
function tdSummon(subj, n = 1) {
  n = Math.min(n, td.pergamins[subj]);
  const results = [];
  for (let i = 0; i < n; i++) {
    td.pergamins[subj]--;
    td.pulls++;
    const rar = tdRollRarity(subj);
    const pool = tdPool(subj, rar); // només criatures de l'assignatura triada
    const swap = rar in TD_POINT_GAIN && pool.length && tdRand() < TD_POINT_SWAP; // a vegades, punts en lloc de la còpia
    if (pool.length && !swap) results.push(tdGrant(pool[Math.floor(tdRand() * pool.length)]));
    else { // el camp no té criatura d'esta raresa (o ha tocat canviar-la): punts d'estrella (espores al bosc)
      const mode = TD_SUBJECTS[subj].mode, pts = TD_POINT_GAIN[rar] || 1;
      td.stelles[mode] = (td.stelles[mode] || 0) + pts;
      results.push({ points: pts, mode, rar, subj });
    }
  }
  tdSave();
  return results;
}

// Comprar una còpia amb punts d'estrella (o espores): qualsevol criatura de la carrera menys la mítica
const tdCopyPrice = id => TD_DEFENDERS[id].rar === "mitic" ? TD_MYTHIC_COPY : TD_RARITIES[TD_DEFENDERS[id].rar].value * TD_POINT_COPY;
const tdCanBuyCopy = id => TD_DEFENDERS[id].rar !== "mh" && (TD_DEFENDERS[id].rar !== "mitic" || !!td.owned[id]) && td.owned[id]?.copies < TD_STAR_COPIES[TD_STAR_COPIES.length - 1];

// ---------------------------------------------------------------- Matrícula d'Honor: fusions i evolució (TD_FORGE)
// La criatura de Matrícula d'Honor en què s'ha convertit una altra (si la tens): les còpies d'esta van a aquella
let tdForgePoints = 0; // punts que ha donat l'última fusió (per a dir-ho a la cerimònia)
const tdDevTotOn = () => { try { return typeof DEV_ENABLED !== "undefined" && DEV_ENABLED && !["no", null].includes(localStorage.getItem("estudi-dev-tot")); } catch { return false; } };
const tdForgedInto = id => Object.keys(TD_FORGE).find(k => td.owned[k] && (TD_FORGE[k].from?.includes(id) || TD_FORGE[k].evolve === id)) || null;
const tdKnown = id => !!td.owned[id] || !!tdForgedInto(id); // (al grimori, les fusionades ixen com a desbloquejades)
const tdForgeParts = k => TD_FORGE[k].from || [TD_FORGE[k].evolve];
// Es pot fer si tens la recepta o la pedra (onada 100 del món) i totes les criatures que demana
const tdCanForge = k => td.forge.includes(k) && !td.owned[k] && tdForgeParts(k).every(id => td.owned[id]);
// Les ingredients desapareixen i queda la nova, amb ★1 i una còpia (les estrelles es guanyen tornant a passar l'onada
// 100: una còpia per estrela) i el nivell de la mitjana (fins al màxim de ★1). Totes les còpies de les ingredients es
// tornen punts d'estrella / espores.
function tdForge(k) {
  if (!tdCanForge(k)) return null;
  const parts = tdForgeParts(k), os = parts.map(id => td.owned[id]);
  const level = Math.min(Math.max(1, Math.floor(os.reduce((a, o) => a + (o.level || 1), 0) / os.length)), TD_LEVEL_PER_STAR);
  const points = parts.reduce((a, id) => a + tdCopiesToPoints(id, td.owned[id].copies || 0), 0);
  td.owned[k] = { copies: 1, level, stars: 1 };
  tdForgePoints = points;
  const wasInTeam = parts.some(id => td.team.includes(id));
  for (const id of parts) delete td.owned[id];
  td.team = td.team.filter(id => !parts.includes(id));
  if (wasInTeam || tdTeam(tdModeOf(k)).length < tdTeamMax(tdModeOf(k))) td.team.push(k);
  td.favs = td.favs.filter(id => !parts.includes(id));
  if (td.loan && parts.includes(td.loan.def)) td.loan = null;
  if (td.loan2 && parts.includes(td.loan2.def)) td.loan2 = null;
  tdSave();
  return td.owned[k];
}
function tdBuyCopy(id) {
  const mode = tdBase(tdModeOf(id)), price = tdCopyPrice(id);
  if (!tdCanBuyCopy(id) || (td.stelles[mode] || 0) < price) return null;
  td.stelles[mode] -= price;
  const r = tdGrant(id);
  tdSave();
  return r;
}

// ---------------------------------------------------------------- correu
// Correu: els missatges del codi (TD_MAIL) i els de la taula `mail` de la base de dades (es poden posar sense tocar el
// codi; js/cloud.js els baixa a tdCloudMail). Els del núvol duen «n:» davant de l'id. Els seus textos són dades: es
// posen a l'HTML escapats (tdMailEsc) i els regals, dins d'un límit.
let tdCloudMail = [];
const tdMailEsc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
// La compensació del canvi de les Matrícules d'Honor, com un missatge més (només si te'n toca)
const tdMhMail = () => td.mhComp ? [{ id: "mh-copies-2026-11", date: "24/11/2026", from: "L'equip de l'estudi", title: "Canvi a les Matrícules d'Honor",
  text: "Ara les Matrícules d'Honor pugen d'estrella amb una còpia per estrela, i cada vegada que tornes a passar l'onada 100 del seu món te'n dona una. Les teues han tornat a ★1; ací tens la compensació per les estrelles que tenien.",
  gift: { saber: td.mhComp.saber, stelles: td.mhComp.points }, local: true }] : [];
// (els del codi amb who: només per a eixa persona; el perfil comú de proves els veu tots)
const tdMailForMe = m => (!m.who || typeof cloudWho !== "function" || [m.who, "comu"].includes(cloudWho())) && tdMailInTime(m);
// (20/12) show: [des de, fins a] (dd/mm/aaaa, els dos dies inclosos, al dia d'ací): els missatges d'un esdeveniment.
// Fora de les dates no ixen (si ja l'has recollit, tampoc: el regal ja és teu)
const tdDateKey = d => { const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(d || ""); return m ? `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}` : ""; };
const tdInDates = (show, day = tdDayKey()) => !show || (day >= tdDateKey(show[0]) && day <= tdDateKey(show[1]));
const tdMailInTime = m => tdInDates(m.show);
// Els missatges, en ordre d'arribada (els últims, primer): la data del núvol, la del missatge (dd/mm/aaaa) o, si no en
// porta (els del diari de bord), quan va aparéixer per primera vegada en aquest dispositiu
const TD_MAIL_SEEN_KEY = "estudi-correu-arribada";
function tdMailAt(m) {
  if (m.at) return m.at;
  const d = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(m.date || "");
  if (d) return Date.UTC(+d[3], d[2] - 1, +d[1], 12);
  let seen = {}; try { seen = JSON.parse(localStorage.getItem(TD_MAIL_SEEN_KEY) || "{}") || {}; } catch {}
  if (!seen[m.id]) { seen[m.id] = Date.now(); try { localStorage.setItem(TD_MAIL_SEEN_KEY, JSON.stringify(seen)); } catch {} }
  return seen[m.id];
}
const tdMailList = () => [...(typeof tdA2Mail === "function" ? tdA2Mail() : []), ...tdMhMail(), ...tdCloudMail, ...TD_MAIL.filter(tdMailForMe)]
  .map((m, i) => [m, tdMailAt(m), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map(x => x[0]);
// Els pergamins d'un missatge: un número (de cada camp) o per camps ({ alg: 10 }); fins a 100 de cada
const tdMailScrolls = m => { const g = m.gift?.pergamins;
  const list = typeof g === "object" && g ? Object.entries(g) : g ? Object.keys(TD_SUBJECTS).map(s => [s, g]) : [];
  return list.filter(([s]) => TD_SUBJECTS[s]).map(([s, n]) => [s, Math.max(0, Math.min(100, n | 0))]).filter(([, n]) => n > 0); };
const tdMailNew = () => tdMailList().filter(m => !td.mail.includes(m.id));
function tdClaimMail(id) {
  const m = tdMailList().find(x => x.id === id);
  if (!m || td.mail.includes(id)) return false;
  for (const [s, n] of tdMailScrolls(m)) td.pergamins[s] += n;
  if (m.gift?.saber) td.saber += Math.max(0, m.local ? m.gift.saber : Math.min(1e6, m.gift.saber | 0));
  if (m.local && m.gift?.creature) tdGiftCreature(m.gift.creature); // (20/12) una criatura Única (només en els del codi)
  if (m.local && m.gift?.stelles) for (const [mode, n] of Object.entries(m.gift.stelles)) if (TD_POINTS[mode]) td.stelles[mode] = (td.stelles[mode] || 0) + Math.max(0, n | 0);
  td.mail.push(id);
  tdSave();
  return true;
}

// Una criatura de regal (les Úniques): arriba a ★5 (no se'n poden traure més còpies) i puja de nivell amb saber
// les criatures dels combats guardats: on hi havia el Tió o l'Estrella, el Tió dels Reis (un); de l'altra, es torna el maná
function tdFusioSnap(s) {
  if (!Array.isArray(s?.towers)) return; let fet = s.towers.some(t => t[1] === "tioreis");
  s.towers = s.towers.filter(t => { if (t[1] !== "tio" && t[1] !== "estrellareis") return true; if (fet) { s.mana = (s.mana || 0) + (t[3] || 0); return false; } fet = true; t[1] = "tioreis"; return true; });
}
// Qui ja té el Tió dels Reis no pot tindre ni el Tió ni l'Estrella: es van gastar en la fusió. (26/12) Es mira també en carregar: la primera versió
// de la fusió (24/12, abans de les 14:43) no els llevava, i qui la va fer llavors es va quedar amb els tres
function tdFusioNet(S) {
  if (!S.owned?.tioreis) return; const V = ["tio", "estrellareis"].filter(id => S.owned[id]); if (!V.length) return;
  const R = S.owned.tioreis; R.level = Math.max(R.level || 1, ...V.map(id => S.owned[id].level || 1)); // (el nivell que se'ls haja pujat no es perd)
  for (const id of V) delete S.owned[id];
  for (const m of Object.keys(S.uniqTeam || {})) { const L = S.uniqTeam[m]; if (!L.some(id => V.includes(id))) continue; S.uniqTeam[m] = [...new Set(L.map(id => V.includes(id) ? "tioreis" : id))]; }
  if (Array.isArray(S.favs)) S.favs = S.favs.filter(id => !V.includes(id));
  for (const w of Object.values(S.worlds || {})) { tdFusioSnap(w?.run?.snap); if (w?.run?.tens !== w?.run?.snap) tdFusioSnap(w?.run?.tens); }
}
function tdGiftCreature(id) {
  if (!TD_DEFENDERS[id] || (td.owned.tioreis && (id === "tio" || id === "estrellareis"))) return; // (gastades en la fusió)
  const o = td.owned[id] ||= { copies: 0, level: 1 };
  o.copies = tdMaxCopies(id); o.stars = TD_STAR_COPIES.length;
  // a l'equip de cada sala de la teua carrera (la Terra, l'Abisme i la Metròpoli) on hi haja lloc
  const base = typeof tdRoom !== "undefined" && tdRoom ? tdBase(tdRoom) : TD_SUBJECTS[TD_DEFENDERS[id].subj].mode;
  for (const m of [base, ...Object.keys(TD_MODE_BASE).filter(k => TD_MODE_BASE[k] === base)]) {
    const L = td.uniqTeam[m] ||= [];
    if (!L.includes(id) && tdTeam(m).length < tdTeamMax(m)) L.push(id);
  }
}

// ---------------------------------------------------------------- estudi registrat → pergamins
const tdToday = () => tdDayKey(); // el dia d'ací (abans era el d'UTC: les missions canviaven a la 1 de la nit)
function tdDailyLeft(subj) {
  if (td.daily.date !== tdToday()) td.daily = { date: tdToday(), alg: 0, prg: 0 };
  return Math.max(0, TD_DAILY_CAP - (td.daily[subj] || 0));
}
// Torna { rolls, capped, mythic } o null si no hi ha res a donar
// Missions del dia: 3, iguals per a tot el dia (es trien a partir de la data). Donen pergamins extra
// (fora del límit diari) si es completen abans de mitjanit.
// Cada sala (carrera o mòdul) té els seus artefactes: en canviar de sala, es guarden els d'una i es trauen els de l'altra
// De quina sala és un artefacte: la del món on cau (els de la Biblioteca, d'Informàtica; els del bosc, de Forestal)
// (els de l'Abisme són de la sala base: l'Estació, d'Informàtica; la Cúpula, de Forestal)
const tdArtMode = id => tdBase((TD_WORLDS.find(w => w.id === (TD_ARTIFACTS[id]?.world || 1)) || {}).mode || "informatic");
// (28/12) La Llanterna del rap (món 203) i la de pescador (703) es deien igual, «llanterna»: la segona tapava la primera, que se n'anava a la sala de Forestal o no
// eixia. Ara la del rap és «llumrap»: qui ha vençut el Rap la recupera, amb el nivell que tenia. La de pescador, només es queda si s'ha passat pel seu món o ja era de Forestal
function tdSeparaLlanternes() {
  const sala = b => td.artRoom === b ? td : td.artBank[b], I = sala("informatic"), F = sala("forestal"), onada = id => Math.max(td.worlds?.[id]?.best || 0, td.worlds?.[id]?.clears ? 100 : 0);
  if (I?.artifacts?.llumrap) return; const nI = I?.artifacts?.llanterna || 0, nF = F?.artifacts?.llanterna || 0; if (!nI && onada(203) < 50) return;
  const D = I || (td.artBank.informatic = { artifacts: {}, equipped: [] }); D.artifacts.llumrap = Math.max(1, nI, nF); delete D.artifacts.llanterna; D.equipped = D.equipped.map(id => id === "llanterna" ? "llumrap" : id);
  if (td.look?.informatic?.ma === "llanterna") td.look.informatic.ma = "llumrap"; if (nF && onada(703) < 50) { delete F.artifacts.llanterna; F.equipped = F.equipped.filter(id => id !== "llanterna"); }
}
// Si un artefacte ha acabat en una sala que no és la seua (partides d'abans de separar-les), torna a la seua
function tdSortRoomArtifacts() {
  for (const id of Object.keys(td.artifacts)) {
    const m = tdArtMode(id);
    if (m === td.artRoom) continue;
    const b = td.artBank[m] ||= { artifacts: {}, equipped: [] };
    b.artifacts[id] = Math.max(b.artifacts[id] || 0, td.artifacts[id]);
    delete td.artifacts[id];
  }
  td.equipped = td.equipped.filter(id => td.artifacts[id]);
}
// En entrar a una sala, el cristall és el d'eixa sala: es guarden les millores de l'altra i es trauen les seues
// sales amb cristall propi: les dues de la Terra i les dues de l'Abisme (el cristall de l'Abisme no és el de la Terra)
const TD_UP_ROOMS = ["informatic", "forestal", ...Object.keys(TD_MODE_BASE)];
function tdUseRoomUpgrades(room) {
  if (TD_WORLDS.some(w => /^mt[if]$/.test(w.mode) && w.id % 100 === 6 && tdBase(w.mode) === tdBase(room) && td.worlds[w.id]?.clears > 0)) tdCrysUnlock(room); // (24/12) si el món 6 de la Metròpoli està acabat i encara no s'havien unit (el mode proves), s'unixen
  if (td.upRoom === room) return;
  td.upBank[td.upRoom] = td.upgrades;
  td.upgrades = td.upBank[room] || { vida: 0, mana: 0, saber: 0 };
  delete td.upBank[room];
  td.upRoom = room;
  tdCrysMerge();
  tdSave();
}
// (16/12) Acabar el món 6 de la Metròpoli unix els cristalls de tots els planetes d'aquella sala (els d'ara i els que
// vindran): cada millora queda al nivell més alt que tinga en qualsevol d'ells, i en pujar-ne una, puja a tots (el de la
// sala on s'està sempre és el més alt). A més, cada millora pot pujar 30 nivells més (TD_UP_EXTRA), amb el preu més suau.
const TD_UP_EXTRA = 30, TD_UP_SOFT = 1.08, TD_CRYS_SABER = 100000;
const tdCrysOpen = (room = td.upRoom) => !!td.crysUnion?.[tdBase(room)];
const tdUpMax = id => TD_UPGRADES[id].max + (tdCrysOpen() ? TD_UP_EXTRA : 0);
function tdCrysMerge() {
  if (!tdCrysOpen()) return;
  const b = tdBase(td.upRoom);
  for (const [r, u] of Object.entries(td.upBank)) if (tdBase(r) === b) for (const k of Object.keys(TD_UPGRADES)) td.upgrades[k] = Math.max(td.upgrades[k] || 0, u[k] || 0);
}
function tdCrysUnlock(room) { // (del món 6 de la Metròpoli, la primera vegada)
  if (tdCrysOpen(room)) return false;
  td.crysUnion[tdBase(room)] = true; td.saber += TD_CRYS_SABER; tdCrysMerge(); tdSave();
  return true;
}
function tdUseRoomArtifacts(room) {
  if (td.artRoom === room) { tdSortRoomArtifacts(); return; }
  td.artBank[td.artRoom] = { artifacts: td.artifacts, equipped: td.equipped };
  const b = td.artBank[room] || { artifacts: {}, equipped: [] };
  td.artifacts = b.artifacts; td.equipped = b.equipped;
  delete td.artBank[room];
  td.artRoom = room;
  tdSortRoomArtifacts();
  tdSave();
}
function tdMissions(mode) {
  const day = tdToday();
  if (td.missions.date !== day || !Array.isArray(td.missions.list)) td.missions = { date: day, list: [] };
  const fields = tdFieldsOf(mode);
  if (!td.missions.list.some(m => fields.includes(m.f))) { // tres per carrera, iguals tot el dia
    let seed = [...day + mode].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
    const rnd = () => (seed = (seed * 1103515245 + 12345) >>> 0) / 4294967296;
    const acts = TD_MISSION_ACTS.slice();
    for (let i = 0; i < 3; i++) {
      const [a, need, bonus] = acts.splice(Math.floor(rnd() * acts.length), 1)[0];
      td.missions.list.push({ f: fields[Math.floor(rnd() * fields.length)], a, need, bonus, have: 0, done: false });
    }
  }
  return td.missions.list.filter(m => fields.includes(m.f));
}
function tdMissionProgress(subj, actId) {
  const done = [];
  for (const m of tdMissions(TD_SUBJECTS[subj].mode)) {
    if (m.done || m.f !== subj || m.a !== actId) continue;
    m.have++;
    if (m.have >= m.need) { m.done = true; td.pergamins[subj] += m.bonus; tdLog(subj, `🏅 Missió: ${TD_ACTIVITIES.find(a => a.id === m.a).name}`, m.bonus); done.push(m); }
  }
  return done;
}
function tdRegisterStudy(subj, actId, cls = "") {
  const act = TD_ACTIVITIES.find(a => a.id === actId);
  if (!act || !TD_SUBJECTS[subj]) return null;
  const rolls = Math.min(act.rolls, tdDailyLeft(subj));
  const missions = tdMissionProgress(subj, actId); // la missió compta encara que ja no queden pergamins per hui
  (td.record.acts[subj] ||= {})[actId] = (td.record.acts[subj][actId] || 0) + 1; // al registre va sempre, amb pergamins o sense
  tdRecordDay();
  if (rolls <= 0) { tdSave(); return { rolls: 0, capped: true, missions }; }
  td.daily[subj] = (td.daily[subj] || 0) + rolls;
  td.pergamins[subj] += rolls;
  tdLog(subj, `${act.icon} ${act.name}${cls ? ` · ${cls}` : ""}`, rolls);
  tdSave();
  return { rolls, capped: rolls < act.rolls, missions };
}
function tdRegisterExam(subj, nota, final, cls = "") {
  nota = Math.round(Number(nota) * 10) / 10;
  if (!TD_SUBJECTS[subj] || !(nota >= 0 && nota <= 10)) return null;
  const rolls = tdExamRolls(nota);
  td.pergamins[subj] += rolls;
  td.record.exams = [...td.record.exams, { t: Date.now(), f: subj, cls: TD_SUBJECTS[subj].classes.includes(cls) ? cls : "", nota, final: !!final }].slice(-300);
  tdRecordDay();
  let mythic = null;
  if (final && nota >= TD_MYTHIC_GRADE) {
    const id = tdExamMythic(subj);
    if (id) mythic = tdGrant(id);
    td.boost[subj] = true; // i el camp queda potenciat per sempre
  }
  tdLog(subj, `${final ? "🎓 Examen final" : "📄 Examen parcial"}: ${String(nota).replace(".", ",")}${cls ? ` · ${cls}` : ""}`, rolls, !!mythic);
  tdSave();
  return { rolls, mythic };
}
// (14/12) la mítica que dona el 8 del final és la del planeta on s'està (la sala d'ara), no sempre la de la Terra
function tdExamMythic(subj) {
  const all = Object.keys(TD_DEFENDERS).filter(k => TD_DEFENDERS[k].subj === subj && TD_DEFENDERS[k].rar === "mitic");
  const room = typeof tdRoom !== "undefined" ? tdRoom : null;
  return all.find(k => tdModeOf(k) === room) || all.find(k => tdModeOf(k) === TD_SUBJECTS[subj].mode) || all[0] || null;
}
// (14/12) corregir o esborrar una nota del registre (per si algú s'equivoca en apuntar-la): els pergamins de la diferència
// es sumen o es resten (sense baixar de 0); si passa a ser un 8 o més d'un final, dona la mítica com si s'haguera apuntat així
function tdEditExam(i, nota, final, cls = "") { // i: la posició a td.record.exams (n'hi ha d'importades amb la mateixa hora)
  const e = td.record.exams[i];
  if (!e) return null;
  if (nota == null) { // esborrar
    td.pergamins[e.f] = Math.max(0, (td.pergamins[e.f] || 0) - tdExamRolls(e.nota));
    td.record.exams = td.record.exams.filter(x => x !== e);
    tdLog(e.f, `🗑️ Nota esborrada: ${String(e.nota).replace(".", ",")}`, 0); tdSave(); return { deleted: true };
  }
  nota = Math.round(Number(nota) * 10) / 10;
  if (!(nota >= 0 && nota <= 10)) return null;
  const was = e.final && e.nota >= TD_MYTHIC_GRADE, delta = tdExamRolls(nota) - tdExamRolls(e.nota);
  td.pergamins[e.f] = Math.max(0, (td.pergamins[e.f] || 0) + delta);
  const old = e.nota; Object.assign(e, { nota, final: !!final, cls: TD_SUBJECTS[e.f].classes.includes(cls) ? cls : "" });
  let mythic = null;
  if (e.final && nota >= TD_MYTHIC_GRADE && !was) { const id = tdExamMythic(e.f); if (id) mythic = tdGrant(id); td.boost[e.f] = true; }
  tdLog(e.f, `✏️ Nota corregida: ${String(old).replace(".", ",")} → ${String(nota).replace(".", ",")}`, Math.max(0, delta), !!mythic);
  tdSave();
  return { delta, mythic };
}
function tdLog(subj, what, rolls, mythic = false) {
  td.log.unshift({ t: Date.now(), subj, what, rolls, mythic });
  if (typeof tdFet === "function") tdFet("estudi", subj);
  td.log.length = Math.min(td.log.length, 40);
}

// ---------------------------------------------------------------- saber: nivells i millores
function tdLevelUp(id) {
  const o = td.owned[id];
  if (!o || o.level >= tdLevelCap(id)) return false;
  const cost = tdLevelCost(TD_DEFENDERS[id].rar, o.level);
  if (td.saber < cost) return false;
  td.saber -= cost;
  o.level++;
  tdSave();
  return true;
}
const tdUpgradeCost = id => { const u = TD_UPGRADES[id], l = td.upgrades[id]; // (passat el nivell 30, el preu puja més suau)
  return Math.round(u.base * u.growth ** Math.min(l, u.max) * TD_UP_SOFT ** Math.max(0, l - u.max)); };
function tdBuyUpgrade(id) {
  const u = TD_UPGRADES[id];
  if (!u || td.upgrades[id] >= tdUpMax(id) || td.saber < tdUpgradeCost(id)) return false;
  td.saber -= tdUpgradeCost(id);
  td.upgrades[id]++;
  tdSave();
  return true;
}

// Reiniciar sense perdre el que s'ha guanyat estudiant: es conserven les criatures (còpies i estrelles), els pergamins,
// els artefactes, l'equip i el registre d'estudi. Es perden el saber, els nivells, les millores i el progrés dels mons.
function tdRestart() {
  td.saber = 0;
  for (const o of Object.values(td.owned)) o.level = 1;
  td.upgrades = { vida: 0, mana: 0, saber: 0 };
  td.upBank = {}; // es perden les dels dos cristalls, com els mons
  td.crysUnion = {}; // (i la unió dels cristalls, que venia d'acabar un món)
  td.worlds = {};
  tdSave();
}
