// ===== ESTUDI: CONSOLA DE DESENVOLUPADOR =====
// Afig una secció «📚 Estudi» a la consola de desenvolupador (només en local, com la de l'autoescola: tecla º).
// També des de la consola del navegador: tdDev.pergamins(50), tdDev.allCreatures(), tdDev.gotoWave(9)...
let tdDevSpeed = 1; // multiplicador del combat (només dev)

const tdDev = {
  pergamins(n = 10) { for (const s of Object.keys(TD_SUBJECTS)) td.pergamins[s] += n; tdSave(); tdRefreshAll(); },
  saber(n = 1000) { td.saber += n; tdSave(); tdRefreshAll(); },
  // totes les criatures (també les mítiques), amb les còpies indicades (1 → ★1, 11 → ★5)
  allCreatures(copies = 1) {
    for (const id of Object.keys(TD_DEFENDERS)) {
      if (TD_FORGE[id] ? !td.owned[id] : tdForgedInto(id)) continue; // Matrícula d'Honor: es fusionen a l'altar
      const o = td.owned[id] || (td.owned[id] = { copies: 0, level: 1 });
      o.copies = Math.min(tdMaxCopies(id), Math.max(o.copies, copies));
      o.stars = Math.max(o.stars || 1, tdStarsByCopies(o.copies, id)); // a la consola, les estrelles ja pagades
    }
    tdSave(); tdRefreshAll();
  },
  maxStars() { tdDev.allCreatures(TD_STAR_COPIES[TD_STAR_COPIES.length - 1]); },
  allArtifacts() {
    for (const id of Object.keys(TD_ARTIFACTS)) td.artifacts[id] = Math.max(td.artifacts[id] || 0, 1);
    td.equipped = Object.keys(TD_ARTIFACTS).filter((id, i, a) => a.findIndex(o => tdArtSlot(o) === tdArtSlot(id)) === i);
    tdSave(); tdRefreshAll();
  },
  // Desbloqueja tot el joc d'estudi (les dues sales): criatures a ★5 i nivell màxim, artefactes (i pells) de cada
  // sala a nivell 5 i posats, tots els mons superats, el bestiari sencer, els camps potenciats, pergamins i saber
  // acte 2: el món 6 de les dues sales passat i totes les Matrícules d'Honor, i directe al sistema solar
  act2() {
    for (const id of [1, 2, 3, 4, 5, 6, 101, 102, 103, 104, 105, 106]) td.worlds[id] = { ...(td.worlds[id] || {}), best: 100, clears: Math.max(1, td.worlds[id]?.clears || 0) };
    for (const id of Object.keys(TD_DEFENDERS)) if (TD_DEFENDERS[id].rar === "mh" && !td.owned[id]) td.owned[id] = { copies: 1, level: 1, stars: 1 };
    tdSave();
    setDevOpen(false);
    if (!$("td-lobby").hidden) tdCloseLobby();
    if (tdb && !$("td-battle").hidden) tdCloseBattle(false);
    tdOpenSpace();
  },
  unlockAll() {
    td.forge = Object.keys(TD_FORGE); // les de Matrícula d'Honor no: totes les receptes i pedres, per a fusionar-les a l'altar
    for (const id of Object.keys(TD_DEFENDERS)) {
      if (TD_FORGE[id] || tdForgedInto(id)) continue; // (si ja estan fusionades, les originals no tornen)
      const o = td.owned[id] || (td.owned[id] = { copies: 0, level: 1 });
      o.copies = Math.max(o.copies, tdMaxCopies(id));
      o.stars = TD_STAR_COPIES.length; o.level = TD_LEVEL_MAX;
    }
    for (const m of Object.keys(TD_POINTS)) for (const id of Object.keys(TD_DEFENDERS)) if (td.owned[id] && tdModeOf(id) === m && tdTeam(m).length < tdTeamMax(m) && !td.team.includes(id)) td.team.push(id);
    for (const id of Object.keys(TD_ARTIFACTS)) td.artifacts[id] = 5;
    tdSortRoomArtifacts();
    const equip = arts => Object.keys(arts).filter((id, i, a) => a.findIndex(o => tdArtSlot(o) === tdArtSlot(id)) === i);
    td.equipped = equip(td.artifacts);
    for (const b of Object.values(td.artBank)) b.equipped = equip(b.artifacts);
    for (const w of TD_WORLDS) if (!w.soon && w.waves && !w.event && !w.secret) td.worlds[w.id] = { best: w.waves.length, clears: Math.max(1, td.worlds[w.id]?.clears || 0) };
    td.seen = Object.keys(TD_ENEMIES).filter(id => !TD_ENEMIES[id].estacio);
    for (const s of Object.keys(TD_SUBJECTS)) { td.boost[s] = true; td.pergamins[s] += 100; }
    td.saber += 1e6;
    for (const m of Object.keys(TD_POINTS)) td.stelles[m] = (td.stelles[m] || 0) + 1000;
    tdSave(); tdRefreshAll();
    toast("🔓 Tot el joc d'estudi desbloquejat", "good");
  },
  // ---- novetats (22/12): planetes, Matrícules evolucionades, Úniques, notes, vestits i l'esdeveniment de Nadal
  // l'Abisme i la Metròpoli oberts per a les dues carreres, amb la Matrícula que t'hi endus de cada planeta
  planets() {
    for (const w of TD_WORLDS) if (!w.soon && !w.event && !w.secret && w.waves) td.worlds[w.id] = { ...(td.worlds[w.id] || {}), best: 100, clears: Math.max(1, td.worlds[w.id]?.clears || 0) };
    const mh = (pl, base) => Object.keys(TD_FORGE).find(id => TD_DEFENDERS[id]?.rar === "mh" && tdPlanetOfWorld(TD_FORGE[id].world) === pl && tdBase(tdModeOf(id)) === base);
    for (const base of Object.keys(TD_POINTS)) {
      for (const pl of ["terra", "abisme", ...(tdGlacOn() ? ["metropoli"] : [])]) { const id = td.a2.taken?.[pl]?.[base] || mh(pl, base); (td.a2.taken[pl] ||= {})[base] = id; td.owned[id] ||= { copies: 1, level: 1, stars: 1 }; }
      td.a2.arrived[base] = true; ((td.a2.reached ||= {}).metropoli ||= {})[base] = true;
      if (tdGlacOn()) (td.a2.reached.glacera ||= {})[base] = true;
    }
    tdSave(); tdRefreshAll(); toast("🪐 L'Abisme, la Metròpoli i la Glacera, oberts", "good");
  },
  // els cristalls de les dues carreres, units (el premi del món 6 de la Metròpoli) i al màxim a tots els planetes
  crystals() {
    for (const b of ["informatic", "forestal"]) td.crysUnion[b] = true;
    const ple = () => Object.fromEntries(Object.keys(TD_UPGRADES).map(id => [id, TD_UPGRADES[id].max + TD_UP_EXTRA]));
    td.upgrades = ple(); for (const r of TD_UP_ROOMS) if (r !== td.upRoom) td.upBank[r] = ple();
    tdSave();
  },
  // totes les Matrícules d'Honor, i la que portes a cada planeta, ja en la forma evolucionada (abissal i de neó)
  evolved() {
    tdDev.planets();
    for (const id of Object.keys(TD_FORGE)) if (TD_DEFENDERS[id]?.rar === "mh") { td.owned[id] ||= { copies: 1, level: 1, stars: 1 }; if (!td.forge.includes(id)) td.forge.push(id); }
    td.a2.imbued = Object.fromEntries(Object.keys(TD_MODE_BASE).map(m => [m, true]));
    tdSave(); tdMhApply(); tdRefreshAll(); toast("🎓 Matrícules evolucionades desbloquejades", "good");
  },
  uniques() {
    const r = tdRoom;
    for (const base of ["informatic", "forestal"]) { tdRoom = base; for (const id of Object.keys(TD_DEFENDERS)) if (tdUniq(id)) tdGiftCreature(id); }
    tdRoom = r; tdSave(); tdRefreshAll(); toast("🎁 Granoteta reina i Tió, a l'equip", "good");
  },
  notes(on = true) {
    td.notes = on ? Object.fromEntries(TD_EGGS.map(e => [e.id, td.notes[e.id] || Date.now()])) : {};
    tdSave(); tdRefreshAll(); tdNotesBadge(); if (!$("ship").hidden) tdShipGo(tdShipRoom);
    toast(on ? "📔 Totes les notes del quadern" : "📔 Quadern buit: els objectes tornen a estar amagats", "good");
  },
  suits(on = true) {
    td.suits = on ? { ...td.suits, got: Object.keys(TD_SUITS) } : { got: [], on: {} };
    tdSave(); tdRefreshAll(); if (tdb) tdbRedrawStudent(); toast(on ? "🧥 Tots els vestits (es posen a l'estudiant)" : "🧥 Sense vestits", "good");
  },
  xmas() { if (!$("td-lobby").hidden) tdCloseLobby(); $("space").hidden = true; $("ship").hidden = true; document.body.classList.remove("space-open"); tdOpenXmas(); },
  // l'esdeveniment: comença l'onada n (0: des de zero, sense premis). Si està obert, es torna a obrir allà
  event(n) {
    const L = TD_XMAS_LV[tdXmasLv], id = L.ids[tdXmasMode(tdXmasPick || tdXmasBases()[0])], open = !!$("xmas-camp")?.classList.contains("mon");
    n = Math.max(0, Math.min(L.waves, Math.floor(n) || 0));
    if (n < 1) { for (const q of TD_XMAS_LV) for (const i of Object.values(q.ids)) delete td.worlds[i]; if (td.owned.tioreis) tdGiftCreature("tio"); for (const k of ["estrellareis", "tioreis"]) delete td.owned[k]; tdDev.suits(false); }
    else td.worlds[id] = { best: Math.max(n - 1, td.worlds[id]?.best || 0), clears: td.worlds[id]?.clears || 0, run: { snap: { wave: n, mana: 5000, towers: td.worlds[id]?.run?.snap?.towers || [] }, speed: 1 } };
    tdSave();
    if (open) tdXmasMonGo(false); else if (!$("xmas").hidden) tdXmasMonOpen();
    toast(n < 1 ? "🎁 Esdeveniment des de zero" : `🎁 Esdeveniment a l'onada ${n}, amb 5.000 de maná`, "good");
  },
  // obri el nivell lv de l'esdeveniment (1: el camí dels Reis, 2: el taller): dona per passats els d'abans
  eventLv(lv) {
    for (const q of TD_XMAS_LV.slice(0, lv)) for (const i of Object.values(q.ids)) td.worlds[i] = { best: q.waves, clears: 1 };
    if (lv > 1) tdXmasPrize(1, tdXmasPick || tdXmasBases()[0]);
    tdXmasLv = lv; tdSave(); if ($("xmas").hidden) tdDev.xmas(); tdXmasMonOpen();
  },
  eventWin() { const f = $("xmas-camp")?.querySelector("iframe"); if (f) f.contentWindow.postMessage({ tdSbDev: "win" }, "*"); else toast("Obri primer l'esdeveniment", "bad"); },
  // els còmics dels Cors: obrir-ne un (sense guardar res de més) o fer com si no se n'haguera llegit cap
  comic(pl = "terra") { tdComicOpen(pl); },
  records() { tdMemoAll = true; if (!$("ship").hidden) tdShipGo(tdShipRoom); toast("🎒 Tots els records dels planetes, a les sales de la nau", "good"); },
  nocomics() { td.comics = {}; tdSave(); toast("💬 Còmics sense llegir: ixen en entrar a la sala o a la nau", "good"); },
  // l'Estació: posa l'amistat amb un personatge a un nivell i diu quins diàlegs s'obrin (sense arguments, com està tot)
  amistat(npc = null, niv = 0) { if (npc) { const nous = tdAmistatPuja(npc, niv - tdAmistat(npc)); toast(`${TD_NPCS[npc]?.nom || npc}: amistat ${tdAmistat(npc)}${nous.length ? ` · s'obrin: ${nous.map(id => TD_DIALEGS[id].nom).join(", ")}` : ""}`, "good"); }
    return Object.fromEntries(Object.keys(TD_NPCS).map(q => [q, { amistat: tdAmistat(q), dialegs: tdDialegsOberts(q) }])); },
  // les sales dels personatges, amb els seus mobles o buides
  mobles(si = !tdMoblesProva) { tdMoblesProva = si; if (!$("ship").hidden) tdShipGo(tdShipRoom); toast(si ? "🧳 Sales moblades" : "Sales buides", "good"); },
  // l'Estació, amb n peces fetes: dona per recuperada la Glacera de tots dos i obri el plànol a la sala de control
  estacio(n = 0) { for (const w of [606, 706]) (td.worlds[w] ||= { best: 100 }).clears ||= 1; for (const k of tdComicKeys()) if (!/^(estacio1|arriba)/.test(k)) td.comics[k] ||= 1; td.estacio = { nota: n ? 1 : 0, niv: {} }; for (const w of TD_WORLDS) if (w.secret) delete td.worlds[w.id]; td.npc = tdNpcNet(null); for (let i = 0; i < Math.min(7, n); i++) { tdPecaFeta(); td.npc.vist[`${TD_ESTACIO[i].npc}0`] ||= 1; } tdSave(); tdOpenShip("control"); setTimeout(() => tdPlanolOpen(), 400); },
  // el nivell secret que toca ara, ja descobert (n: directe a l'onada n) o ja guanyat
  nivell(n = 1, peca = false) { const k = +Object.keys(TD_NIVELLS).find(q => !tdPecaTe(q - 1)); if (!k) return toast("Eixe nivell encara no està fet", "bad"); if (!tdEstacioOberta()) tdDev.estacio(0); td.estacio.nota ||= 1; td.npc.vist[`${TD_ESTACIO[k - 1].npc}0`] ||= 1; tdNiv(k).e = peca ? 2 : 1; const w = tdNivellMon(k); if (n > 1) td.worlds[w.id] = { best: n - 1, clears: 0, run: { snap: { wave: n, mana: 3000, towers: td.worlds[w.id]?.run?.snap?.towers || [] }, speed: 1 } }; tdSave(); if (peca) { if ($("ship").hidden) tdOpenShip("control"); tdPlanolOpen(); } else tdNivellEntra(w); },
  // un nivell secret concret (1-7), descobert i per la primera onada, o per la que es diga
  secret(k = 2, n = 1) { if (!tdEstacioOberta()) tdDev.estacio(0); td.estacio.nota ||= 1; td.npc.vist[`${TD_ESTACIO[k - 1].npc}0`] ||= 1; tdNiv(k).e = 1; const w = tdNivellMon(k); if (n > 1) td.worlds[w.id] = { best: n - 1, clears: 0, run: { snap: { wave: n, mana: 3000, towers: td.worlds[w.id]?.run?.snap?.towers || [] }, speed: 1 } }; if (!tdDeck(w.mode).length) { const T = Object.keys(TD_DEFENDERS).filter(q => tdModeOf(q) === w.mode && !TD_DEFENDERS[q].uniq && ["mitic", "mh"].includes(TD_DEFENDERS[q].rar)).slice(0, 8); for (const q of T) td.owned[q] ||= { level: 10, stars: 2, copies: 9 }; td.team = [...td.team, ...T]; } /* (sense equip en eixa sala, un de prova) */ tdSave(); tdNivellEntra(w); },
  // el final de l'Estació, a punt: les dues meitats fetes i sense l'Única
  final() { tdDev.estacio(7); for (const k of ["estacio2", "estacio3"]) delete td.comics[k]; for (const k of Object.values(TD_FINAL_PREMI)) { delete td.owned[k]; for (const m in td.uniqTeam) td.uniqTeam[m] = td.uniqTeam[m].filter(q => q !== k); } tdShareOther = { data: { ...(tdShareOther?.data || {}), estacio: { niv: { 7: { e: 3 } } } }, at: Date.now() + 9e5, ok: true }; tdSave(); setTimeout(() => tdPlanolOpen("p6"), 500); },
  // la missió d'arribada d'un personatge, a punt de començar (o en el pas que es diga)
  missio(w = "tofol", pas = 0) { if (!tdEstacioOberta() || tdPecesFetes() < 7) tdDev.estacio(7); for (const q of Object.keys(TD_NPCS)) { td.npc.vist[TD_NPCS[q].trobat] ||= 1; td.npc.amis[q] = Math.max(50, td.npc.amis[q] || 0); } delete td.npc.viu[w]; td.npc.mis[w] = pas; td.estacio.nota ||= 1; tdSave(); $("ship-info").hidden = true; if (!$("ship").hidden) { tdFromShip = true; tdCloseShip(false); } tdOpenLobby(TD_NPC_LLOC[w].sala); },
  // la missió dels 10 cors, a punt: ja viuen tots a l'estació
  missio10(w = "tofol", pas = 0, tria = null) { tdDev.estacio(7); setTimeout(() => { $("ship-info").hidden = true; }, 420); /* (sense el plànol davant) */ for (const q of Object.keys(TD_NPCS)) { td.npc.vist[TD_NPCS[q].trobat] ||= 1; td.npc.viu[q] ||= 1; td.npc.mis[q] = Math.max(10, td.npc.mis[q] || 0); td.npc.amis[q] = Math.max(100, td.npc.amis[q] || 0); } td.npc.mis[w] = 10 + pas; if (tria) Object.assign(td.npc.tria, tria); td.estacio.nota ||= 1; tdSave(); $("ship-info").hidden = true; tdOpenShip(`sala${TD_ESTACIO.findIndex(e => e.viu === w) + 1}`); },
  // un encàrrec, a punt (o en el pas que es diga); sense dir quin, tots fets
  encarrec(id, pas = 0) { tdDev.missio10("set"); for (const q of Object.keys(TD_NPCS)) { td.npc.mis[q] = 20; td.npc.amis[q] = 130; } if (!id) for (const k in TD_ENCARRECS) td.npc.enc[k] = 90; else { for (const k in TD_ENCARRECS) td.npc.enc[k] = 90; if (id === "tots") td.npc.enc = {}; else if (pas) td.npc.enc[id] = pas; else delete td.npc.enc[id]; } tdSave(); const e = TD_ENCARRECS[id], w = e && e.passos[pas].amb || "set"; tdOpenShip(`sala${TD_ESTACIO.findIndex(x => x.viu === w) + 1}`); },
  // tot el d'ací dalt de colp
  news() { tdDev.crystals(); tdDev.unlockAll(); tdDev.evolved(); tdDev.uniques(); tdDev.notes(); tdDev.suits(); toast("✨ Totes les novetats desbloquejades", "good"); },
  // combat
  mana(n = 500) { if (tdb) tdb.mana += n; },
  god(on = true) { if (tdb) tdb.god = on; },
  killAll() { if (tdb) for (const e of [...tdb.enemies]) if (e.hp > 0) tdbKill(e); },
  winWave() { if (!tdb) return; tdb.spawnQueue = []; tdDev.killAll(); },
  // salta a l'onada n (la següent que comence serà la n)
  gotoWave(n) {
    if (!tdb) return;
    if (tdb.over) { toast("El combat ja s'ha acabat: torna a començar el món", "bad"); return; }
    n = Math.max(1, Math.min(Math.floor(n), tdbWaveCount()));
    tdb.spawnQueue = [];
    for (const e of tdb.enemies) e.el.remove();
    tdb.enemies = [];
    tdb.wave = n - 1;
    tdbPassa("descans");
    tdbStartWave();
  },
  speed(x) { tdDevSpeed = x; },
  // esborra la partida d'estudi del tot (com un jugador nou); se'n guarda una còpia
  wipe() {
    if (!confirm("Esborrar del tot la partida del joc d'estudi (també les criatures i els pergamins)? Se'n guardarà una còpia.")) return;
    try { localStorage.setItem(`${TD_SAVE_KEY}-backup-${Date.now()}`, JSON.stringify(td)); } catch {}
    td = tdNewState(); localStorage.setItem(TD_DEV_TOT, "no"); // (que no es torne a desbloquejar sola)
    tdSave();
    tdRefreshAll();
  },
  export() { tdSave(); return localStorage.getItem(TD_SAVE_KEY); },
};
// (24/12, Marc) En mode desenvolupador, tot ve desbloquejat de sèrie. Es fa una vegada i es repetix quan el joc té coses noves (la firma canvia).
// Abans se'n guarda una còpia; «Partida normal» la torna a posar i ja no es desbloqueja sola. Mai a la web publicada
const TD_DEV_TOT = "estudi-dev-tot", tdDevCopia = () => `${TD_SAVE_KEY}-backup-dev`;
const tdDevFirma = () => [TD_DEFENDERS, TD_WORLDS, TD_ENEMIES, TD_ARTIFACTS, TD_COMICS, TD_EGGS, TD_SUITS].map(o => Object.keys(o).length).join("-") + "-c2"; // (c2: els cristalls units i al màxim)
function tdDevTot() {
  if (typeof DEV_ENABLED === "undefined" || !DEV_ENABLED || cloudProd() || !cloudWho() || tdViewingOf || tdSavingSuspended || typeof TD_SB_EVENT !== "undefined" || (tdb && !$("td-battle").hidden)) return;
  try {
    const f = localStorage.getItem(TD_DEV_TOT), firma = tdDevFirma(); if (f === "no" || f === firma || (navigator.webdriver && f !== "auto")) return; // (les proves automàtiques posen la seua partida)
    if (!localStorage.getItem(tdDevCopia()) || !f) localStorage.setItem(tdDevCopia(), JSON.stringify(td));
    const say = toast, runs = Object.entries(td.worlds).filter(([, w]) => w.run).map(([id, w]) => [id, w.run]); toast = () => {};
    try { tdDev.news(); for (const k of Object.keys(TD_FORGE)) for (const id of tdForgeParts(k)) td.owned[id] ||= { copies: tdMaxCopies(id), level: TD_LEVEL_MAX, stars: TD_STAR_COPIES.length }; for (const k of Object.keys(TD_COMICS)) td.comics[k] ||= Date.now(); for (const [id, run] of runs) if (td.worlds[id]) td.worlds[id].run = run; tdSave(); } finally { toast = say; }
    localStorage.setItem(TD_DEV_TOT, firma); toast("🔓 Mode desenvolupador: tot desbloquejat", "good");
  } catch (e) { console.error("tdDevTot", e); }
}
function tdDevNormal(on) { // on: la partida d'abans de desbloquejar; si no, tot desbloquejat
  if (on) { const c = localStorage.getItem(tdDevCopia()); if (!c) { toast("No hi ha cap còpia d'abans de desbloquejar", "bad"); return; } localStorage.setItem(TD_SAVE_KEY, c); localStorage.setItem(TD_DEV_TOT, "no"); }
  else { tdSave(); localStorage.removeItem(TD_DEV_TOT); }
  tdSavingSuspended = true; location.reload();
}
function tdRefreshAll() {
  if (tdLobbyOpen()) { tdRenderLobby(); if (!$("td-dialog").hidden) tdRenderPanel(); }
  if (tdBattleOpen()) tdbRenderDeck();
}

function initTdDev() {
  if (typeof DEV_ENABLED === "undefined" || !DEV_ENABLED || !$("dev-console")) return;
  const sec = document.createElement("div");
  sec.className = "dev-section";
  sec.dataset.ctx = "study"; // a les sales d'estudi, al combat, a l'habitació i a l'acte 2 (no a l'autoescola)
  sec.innerHTML = `<div class="dev-row"><strong>✨ Novetats</strong> <button class="small" data-tddev="tot">🔓 Tot desbloquejat</button><button class="small secondary" data-tddev="normal">Partida normal</button><button class="small" data-tddev="planets">🪐 Obrir els planetes</button><button class="small" data-tddev="evolved">🎓 Matrícules evolucionades</button><button class="small" data-tddev="uniques">🎁 Úniques</button></div>
    <div class="dev-row"><button class="small" data-tddev="notes">📔 Totes les notes</button><button class="small secondary" data-tddev="nonotes">Buidar quadern</button><button class="small" data-tddev="suits">🧥 Tots els vestits</button><button class="small secondary" data-tddev="nosuits">Llevar vestits</button></div>
    <div class="dev-row"><strong>🎒 Records</strong> <button class="small" data-tddev="records">Tots (també la Glacera)</button></div>
    <div class="dev-row"><strong>🛰️ Estació</strong> <button class="small" data-tddev="est0">Plànol buit</button><button class="small" data-tddev="niv1">Nivell 1</button>${[2, 3, 4, 5, 6, 7].map(k => `<button class="small" data-tddev="sec${k}">Nivell ${k}</button>`).join("")}<button class="small" data-tddev="final">🌅 Final</button><button class="small" data-tddev="niv30">Nivell 1, onada 30</button><button class="small" data-tddev="nivP">Peça guanyada</button><button class="small" data-tddev="est3">3 peces</button><button class="small" data-tddev="est7">Sencera</button><button class="small" data-tddev="estA">Tota l'amistat</button><button class="small" data-tddev="estM">🧳 Mobles</button><button class="small" data-tddev="comicE">Còmic</button><button class="small" data-tddev="misT">Missió Tòfol</button><button class="small" data-tddev="misO">Ona</button><button class="small" data-tddev="misS">Set</button><button class="small" data-tddev="misF">Filomena</button> 10 ♥ <button class="small" data-tddev="granT">Tòfol</button><button class="small" data-tddev="granO">Ona</button><button class="small" data-tddev="granS">Set</button><button class="small" data-tddev="granF">Filomena</button> Encàrrecs ${Object.keys(TD_ENCARRECS).map(k => `<button class="small" data-tddev="enc_${k}">${TD_ENCARRECS[k].nom}</button>`).join("")}</div>
    <div class="dev-row"><strong>💬 Còmics</strong> <button class="small" data-tddev="comicT1">Terra 1</button><button class="small" data-tddev="comicT2">2</button><button class="small" data-tddev="comicT3">3</button><button class="small" data-tddev="comicT">Cor de la Terra</button><button class="small" data-tddev="comicG1">Glacera 1</button><button class="small" data-tddev="comicG2">2</button><button class="small" data-tddev="comicG3">3</button><button class="small" data-tddev="comicG">Cor de la Glacera</button><button class="small" data-tddev="comicA1">Abisme 1</button><button class="small" data-tddev="comicA2">2</button><button class="small" data-tddev="comicA3">3</button><button class="small" data-tddev="comicA">Cor de l'Abisme</button><button class="small" data-tddev="comicM1">Metròpoli 1</button><button class="small" data-tddev="comicM2">2</button><button class="small" data-tddev="comicM3">3</button><button class="small" data-tddev="comicM">Cor de la Metròpoli</button><button class="small secondary" data-tddev="nocomics">Sense llegir</button></div>
    <div class="dev-row"><strong>🎄 Nadal</strong> <button class="small" data-tddev="xmas">Sala de Nadal</button>Onada <input type="number" id="td-dev-ev" min="1" max="50" value="12" aria-label="Onada de l'esdeveniment"><button class="small" data-tddev="ev">Anar</button>
      <button class="small" data-tddev="evwin">Guanyar onada</button><button class="small" data-tddev="ev1">🌟 Camí dels Reis</button><button class="small" data-tddev="ev2">🧪 El taller</button><button class="small secondary" data-tddev="ev0">Des de zero</button></div>
    <div class="dev-row"><strong>📚 Estudi</strong>
      <button class="small" data-tddev="perg">+10 📜</button><button class="small" data-tddev="perg100">+100 📜</button>
      <button class="small" data-tddev="saber">+1.000 ✨</button></div>
    <div class="dev-row"><button class="small" data-tddev="unlock">🔓 Desbloquejar tot</button><button class="small" data-tddev="all">Totes les criatures</button><button class="small" data-tddev="stars">★5 a totes</button>
      <button class="small" data-tddev="arts">Artefactes</button><button class="small" data-tddev="act2">🪐 Acte 2</button></div>
    <div class="dev-row">Combat <button class="small" data-tddev="mana">+500 🔮</button><button class="small" data-tddev="god">Cristall invencible</button>
      <button class="small" data-tddev="win">Guanyar onada</button></div>
    <div class="dev-row">Onada <input type="number" id="td-dev-wave" min="1" max="100" value="5"><button class="small" data-tddev="wave">Anar</button>
      Vel. ${[1, 3, 5].map(s => `<button class="small secondary" data-tdspeed="${s}">${s}×</button>`).join("")}</div>
    <div class="dev-row"><button class="small" data-tddev="export">Exportar estudi</button><button class="small danger" data-tddev="wipe">Esborrar estudi</button></div>`;
  $("dev-console").insertBefore(sec, $("dev-info"));
  const acts = {
    perg: () => tdDev.pergamins(10), perg100: () => tdDev.pergamins(100), saber: () => tdDev.saber(1000),
    all: () => tdDev.allCreatures(1), unlock: tdDev.unlockAll, stars: tdDev.maxStars, arts: tdDev.allArtifacts, act2: tdDev.act2,
    mana: () => tdDev.mana(500), god: () => tdDev.god(!(tdb && tdb.god)), win: tdDev.winWave,
    ...Object.fromEntries([2, 3, 4, 5, 6, 7].map(k => [`sec${k}`, () => tdDev.secret(k)])), final: () => tdDev.final(), est0: () => tdDev.estacio(0), niv1: () => tdDev.nivell(), misT: () => tdDev.missio("tofol"), misO: () => tdDev.missio("ona"), misS: () => tdDev.missio("set"), misF: () => tdDev.missio("filo"), ...Object.fromEntries(Object.keys(TD_ENCARRECS).map(k => [`enc_${k}`, () => tdDev.encarrec(k)])), granT: () => tdDev.missio10("tofol"), granO: () => tdDev.missio10("ona"), granS: () => tdDev.missio10("set"), granF: () => tdDev.missio10("filo"), nivP: () => tdDev.nivell(1, true), niv30: () => tdDev.nivell(30), estM: () => tdDev.mobles(), est3: () => tdDev.estacio(3), est7: () => tdDev.estacio(7), estA: () => { tdDev.estacio(7); td.npc.vist.filo0 = 1; for (const q of Object.keys(TD_NPCS)) { td.npc.mis[q] = 10; td.npc.viu[q] = 1; } for (const q of Object.keys(TD_NPCS)) tdAmistatPuja(q, 150); }, comicE: () => tdDev.comic("estacio1"),
    comicT: () => tdDev.comic("terra"), comicT1: () => tdDev.comic("terra1"), comicT2: () => tdDev.comic("terra2"), comicT3: () => tdDev.comic("terra3"), comicG1: () => tdDev.comic("glacera1"), comicG2: () => tdDev.comic("glacera2"), comicG3: () => tdDev.comic("glacera3"), comicG: () => tdDev.comic("glacera"), comicA: () => tdDev.comic("abisme"), comicA1: () => tdDev.comic("abisme1"), comicA2: () => tdDev.comic("abisme2"), comicA3: () => tdDev.comic("abisme3"), comicM: () => tdDev.comic("metropoli"), comicM1: () => tdDev.comic("metropoli1"), comicM2: () => tdDev.comic("metropoli2"), comicM3: () => tdDev.comic("metropoli3"), records: tdDev.records, nocomics: tdDev.nocomics, news: tdDev.news, planets: tdDev.planets, evolved: tdDev.evolved, uniques: tdDev.uniques, notes: () => tdDev.notes(), nonotes: () => tdDev.notes(false),
    suits: () => tdDev.suits(), nosuits: () => tdDev.suits(false), xmas: tdDev.xmas, ev: () => tdDev.event(Number($("td-dev-ev").value)), evwin: tdDev.eventWin, ev1: () => tdDev.eventLv(1), ev2: () => tdDev.eventLv(2), ev0: () => tdDev.event(0),
    wave: () => tdDev.gotoWave(Number($("td-dev-wave").value)), wipe: () => { tdDev.wipe(); }, tot: () => tdDevNormal(false), normal: () => tdDevNormal(true),
    export: () => { const t = tdDev.export(); $("dev-save").value = t; navigator.clipboard?.writeText(t).then(() => toast("📋 Partida d'estudi copiada"), () => {}); },
  };
  sec.addEventListener("click", ev => {
    const sp = ev.target.closest("[data-tdspeed]");
    if (sp) { tdDev.speed(Number(sp.dataset.tdspeed)); sec.querySelectorAll("[data-tdspeed]").forEach(b => b.classList.toggle("active", b === sp)); return; }
    const a = ev.target.closest("[data-tddev]")?.dataset.tddev;
    if (acts[a]) acts[a]();
  });
  // botó 🛠 a les barres de la sala i del combat (la capçalera de l'autoescola no es veu)
  for (const bar of ["td-lobby-top", "tdb-top"]) {
    const b = document.createElement("button");
    b.className = "small secondary";
    b.textContent = "🛠";
    b.title = "Consola de desenvolupador (º)";
    b.addEventListener("click", () => setDevOpen($("dev-console").hidden));
    $(bar).appendChild(b);
  }
  window.tdDev = tdDev;
}
