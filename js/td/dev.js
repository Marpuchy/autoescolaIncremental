// ===== ESTUDI: CONSOLA DE DESENVOLUPADOR =====
// Les ferramentes de proves (només en local). La finestra que les ensenya és dev-panell.js (tecla º o botó 🛠).
// També des de la consola del navegador: tdDev.pergamins(50), tdDev.allCreatures(), tdDev.gotoWave(9)...
let tdDevSpeed = 1; // multiplicador del combat (només dev)
let tdDevFesta = "", tdDevFesta0 = null;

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
    for (const id of tdDevArts()) td.artifacts[id] = Math.max(td.artifacts[id] || 0, 1);
    tdSortRoomArtifacts(); td.equipped = Object.keys(td.artifacts).filter((id, i, a) => a.findIndex(o => tdArtSlot(o) === tdArtSlot(id)) === i);
    tdSave(); tdRefreshAll();
  },
  // les fusions: totes fetes, o totes per fer (amb les peces a nivell 3 i qui les fa, a l'estació)
  // Carme, al taller. foc: Tòfol hi viu (la farga, encesa); mis: quantes missions seues heu fet (null: encara no us coneixeu); pas: per on va la següent; metall: totes les peces, blindades
  carme(foc = true, mis = null, pas = 0, metall = false) {
    if (foc) tdDev.missio10("tofol"); for (const w of [606, 706, 806, 906]) td.worlds[w] = { ...td.worlds[w], best: 100, clears: td.worlds[w]?.clears || 1 }; tdDev.altre({ glac6: 1, forja6: 1, npc: {} }); if (tdPecesFetes() < 7) tdDev.estacio(7); tdDev.fusions(true);
    const N = td.npc, ara = Date.now(); for (const k of ["viu", "vist"]) for (const q in N[k]) if (q.startsWith("carme")) delete N[k][q]; delete N.dit.carmesola; for (const k of ["ratlla", "malla"]) delete N.enc[k];
    if (foc) { N.viu.tofol ||= ara; N.mis.tofol = 30; N.amis.tofol = N.amis.ona = 120; } else { delete N.viu.tofol; }
    N.mis.carme = (mis || 0) * 10 + pas; N.amis.carme = mis == null ? 0 : Math.min(TD_AMIS_MAX, (mis + 1) * 50); if (mis != null) { N.viu.carme = N.vist.carme0 = ara; for (const k in TD_DIALEGS) if (TD_DIALEGS[k].qui.includes("tofol") || TD_DIALEGS[k].qui.includes("carme")) N.vist[k] ||= ara; for (const k in TD_ENCARRECS) if (!["ratlla", "malla"].includes(k)) N.enc[k] = TD_ENC_FET; }
    td.metall = metall ? Object.fromEntries(Object.keys(TD_FUSIONS).map(k => [k, ara])) : {}; td.saber = Math.max(td.saber, 1e6); tdSave(); setTimeout(() => { $("ship-info").hidden = true; }, 450); tdOpenShip("sala5"); },
  fusions(fetes = true) { if (!fetes) { for (const T of [td, ...Object.values(td.artBank)]) { for (const k in TD_FUSIONS) delete T.artifacts[k]; T.equipped = T.equipped.filter(q => T.artifacts[q]); } for (const w of ["tofol", "ona", "filo", "baga"]) delete td.npc.dit[`fus${w}`]; }
    for (const id of tdDevArts()) td.artifacts[id] = Math.max(td.artifacts[id] || 0, 3); tdSortRoomArtifacts(); if (fetes) for (const k in TD_FUSIONS) tdFusFes(k); tdSave(); tdRefreshAll(); toast(fetes ? "⚗️ Les dotze fusions, fetes" : "⚗️ Les dotze fusions, per fer", "good"); },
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
    for (const id of tdDevArts()) td.artifacts[id] = 5;
    tdSortRoomArtifacts();
    const equip = arts => Object.keys(arts).filter((id, i, a) => a.findIndex(o => tdArtSlot(o) === tdArtSlot(id)) === i);
    td.equipped = equip(td.artifacts);
    for (const b of Object.values(td.artBank)) b.equipped = equip(b.artifacts);
    for (const w of TD_WORLDS) if (!w.soon && w.waves && !w.event && !w.secret && !w.primavera) td.worlds[w.id] = { best: w.waves.length, clears: Math.max(1, td.worlds[w.id]?.clears || 0) };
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
    for (const w of TD_WORLDS) if (!w.soon && !w.event && !w.secret && !w.primavera && w.waves) td.worlds[w.id] = { ...(td.worlds[w.id] || {}), best: 100, clears: Math.max(1, td.worlds[w.id]?.clears || 0) };
    const mh = (pl, base) => Object.keys(TD_FORGE).find(id => TD_DEFENDERS[id]?.rar === "mh" && tdPlanetOfWorld(TD_FORGE[id].world) === pl && tdBase(tdModeOf(id)) === base);
    for (const base of Object.keys(TD_POINTS)) {
      for (const pl of ["terra", "abisme", ...(tdGlacOn() ? ["metropoli"] : [])]) { const id = td.a2.taken?.[pl]?.[base] || mh(pl, base); (td.a2.taken[pl] ||= {})[base] = id; td.owned[id] ||= { copies: 1, level: 1, stars: 1 }; }
      td.a2.arrived[base] = true; ((td.a2.reached ||= {}).metropoli ||= {})[base] = true;
      if (tdGlacOn()) (td.a2.reached.glacera ||= {})[base] = true;
      if (tdForjaOn()) (td.a2.reached.forja ||= {})[base] = true;
    }
    if (tdForjaOn()) for (const m of ["fji", "fjf"]) for (const id of Object.keys(TD_DEFENDERS)) if (TD_DEFENDERS[id].mode === m) { td.owned[id] ||= { copies: 1, level: 1, stars: 1 }; if (!td.team.includes(id) && tdTeam(m).length < tdTeamMax(m)) td.team.push(id); } // (la Forja encara no en regala cap)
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
  final() { tdDev.estacio(7); for (const k of ["estacio2", "estacio3", "estacio4"]) delete td.comics[k]; for (const k of Object.values(TD_FINAL_PREMI)) { delete td.owned[k]; for (const m in td.uniqTeam) td.uniqTeam[m] = td.uniqTeam[m].filter(q => q !== k); } tdShareOther = { data: { ...(tdShareOther?.data || {}), estacio: { niv: { 7: { e: 3 } } } }, at: Date.now() + 9e5, ok: true }; tdSave(); setTimeout(() => tdPlanolOpen("p6"), 500); },
  // la missió d'arribada d'un personatge, a punt de començar (o en el pas que es diga)
  missio(w = "tofol", pas = 0) { if (!tdEstacioOberta() || tdPecesFetes() < 7) tdDev.estacio(7); for (const q of Object.keys(TD_NPCS)) { td.npc.vist[TD_NPCS[q].trobat] ||= 1; td.npc.amis[q] = Math.max(50, td.npc.amis[q] || 0); } delete td.npc.viu[w]; td.npc.mis[w] = pas; td.estacio.nota ||= 1; tdSave(); $("ship-info").hidden = true; if (!$("ship").hidden) { tdFromShip = true; tdCloseShip(false); } tdOpenLobby(TD_NPC_LLOC[w].sala); },
  // la missió dels 10 cors, a punt: ja viuen tots a l'estació
  missio10(w = "tofol", pas = 0, tria = null) { tdDev.estacio(7); setTimeout(() => { $("ship-info").hidden = true; }, 420); /* (sense el plànol davant) */ for (const q of Object.keys(TD_NPCS)) { td.npc.vist[TD_NPCS[q].trobat] ||= 1; td.npc.viu[q] ||= 1; td.npc.mis[q] = Math.max(10, td.npc.mis[q] || 0); td.npc.amis[q] = Math.max(100, td.npc.amis[q] || 0); } td.npc.mis[w] = 10 + pas; if (tria) Object.assign(td.npc.tria, tria); td.estacio.nota ||= 1; tdSave(); $("ship-info").hidden = true; tdOpenShip(`sala${TD_ESTACIO.findIndex(e => e.viu === w) + 1}`); },
  // la missió dels 15 cors, a punt (l'altra persona, també amb 15 cors). Els finals de Set i de Filomena, amb tots els encàrrecs fets
  missio15(w = "tofol", pas = 0) { tdDev.missio10(w); for (const q of Object.keys(TD_NPCS)) { td.npc.mis[q] = 20; td.npc.amis[q] = TD_AMIS_MAX; delete td.npc.dit[`ido${q}`]; } for (const k in TD_ENCARRECS) td.npc.enc[k] = TD_ENC_FET; for (const k of [...TD_TRIES, "colorona", "llumtaller"]) td.npc.tria[k] ||= 1; td.npc.mis[w] = 20 + pas; const o = tdShareOther?.data?.npc || {}; tdDev.altre({ npc: { ...o, amis: { ...o.amis, set: 150, filo: 150 } } }); tdSave(); tdOpenShip(`sala${TD_ESTACIO.findIndex(e => e.viu === w) + 1}`); },
  // Set o Filomena, com si ja se n'haguera anat (o de tornada); dies: quants en fa
  ido(w = "set", si = !tdNpcIdo(w), dies = 0) { if (si) { td.npc.viu[w] ||= 1; td.npc.mis[w] = 30; td.npc.dit[`ido${w}`] = Date.now() - dies * 864e5; } else { td.npc.mis[w] = 20; delete td.npc.dit[`ido${w}`]; } tdSave(); if (!$("ship").hidden) tdShipGo(tdShipRoom); toast(si ? `${TD_NPCS[w].nom} ja no hi és` : `${TD_NPCS[w].nom} ha tornat`, "good"); },
  // Baga (baga.js). etapa: -1, el cistell es mou; 0-3, quantes missions seues heu fet; pas: per on va la següent
  baga(etapa = -1, pas = 0) { tdDev.missio15("tofol"); for (const w of TD_SEN_VAN) { td.npc.mis[w] = 30; td.npc.dit[`ido${w}`] = Date.now() - 9 * 864e5; } td.npc.mis.tofol = td.npc.mis.ona = 30; delete td.npc.viu.baga; delete td.npc.vist.baga0; td.npc.mis.baga = 0; if (etapa >= 0) { td.npc.viu.baga = td.npc.vist.baga0 = 1; td.npc.mis.baga = etapa * 10 + pas; td.npc.amis.baga = Math.min(TD_AMIS_MAX, (etapa + 1) * 50); } tdSave(); $("ship-info").hidden = true; tdOpenShip("sala3"); },
  // un encàrrec, a punt (o en el pas que es diga); sense dir quin, tots fets
  encarrec(id, pas = 0) { if (id === "cartes") { tdDev.baga(1); td.npc.amis.baga = 100; if (pas) td.npc.enc.cartes = pas; else delete td.npc.enc.cartes; for (const k in TD_DIALEGS) td.npc.vist[k] ||= 1; tdSave(); return tdShipGo("sala3"); }
    tdDev.missio10("set"); for (const q of Object.keys(TD_NPCS)) { td.npc.mis[q] = 20; td.npc.amis[q] = 130; } if (!id) for (const k in TD_ENCARRECS) td.npc.enc[k] = 90; else { for (const k in TD_ENCARRECS) td.npc.enc[k] = 90; if (id === "tots") td.npc.enc = {}; else if (pas) td.npc.enc[id] = pas; else delete td.npc.enc[id]; } tdSave(); const e = TD_ENCARRECS[id], w = e && e.passos[pas].amb || "set"; tdOpenShip(`sala${TD_ESTACIO.findIndex(x => x.viu === w) + 1}`); },
  // l'Estació sencera: les set peces, els nivells, el final, les missions, els encàrrecs i tota l'amistat (Marc, 26/12). No mou de lloc
  estacioTot() {
    if (!tdEstacioOn()) return;
    td.estacio = tdEstacioNet({ nota: td.estacio.nota || Date.now(), fetes: 7 }); for (const w of TD_WORLDS) if (w.secret) td.worlds[w.id] = { ...(td.worlds[w.id] || {}), best: w.waves.length, clears: Math.max(1, td.worlds[w.id]?.clears || 0) };
    for (const w of Object.keys(TD_NPCS)) { td.npc.viu[w] ||= Date.now(); td.npc.mis[w] = TD_SEN_VAN.includes(w) ? 20 : TD_MISSIONS[w].length * 10; /* (els finals de Set i de Filomena, per vore) */ td.npc.amis[w] = TD_AMIS_MAX; } for (const id of Object.keys(TD_DIALEGS)) td.npc.vist[id] ||= Date.now();
    for (const id of Object.keys(TD_ENCARRECS)) td.npc.enc[id] = TD_ENC_FET; for (const k of [...TD_TRIES, "colorona", "llumtaller"]) td.npc.tria[k] ||= 1; for (const k of tdComicKeys()) td.comics[k] ||= Date.now();
    td.seen = [...new Set([...td.seen, ...Object.keys(TD_ENEMIES)])]; const r = tdRoom; for (const [base, id] of Object.entries(TD_FINAL_PREMI)) { tdRoom = TD_MODE_BASE[base] ? base : r; if (TD_DEFENDERS[id]) tdGiftCreature(id); } tdRoom = r;
    tdSave(); tdRefreshAll();
  },
  // l'Estació, com el primer dia (per a jugar-la des de zero)
  estacioZero() { td.estacio = tdEstacioNet({}); td.npc = tdNpcNet(null); for (const w of TD_WORLDS) if (w.secret) delete td.worlds[w.id]; for (const k of tdComicKeys()) if (TD_COMICS[k].npc || TD_COMICS[k].estacio || /^estacio/.test(k)) delete td.comics[k]; tdSave(); tdRefreshAll(); },
  // com si haguera passat un dia: les xarrades tornen a comptar i els passos de «demà» es poden fer
  primavera(dia = null, hora = null) { tdPrimForca = dia === null && hora === null ? null : { ...(dia === null ? {} : { dia }), ...(hora === null ? {} : { hora }) }; if (!$("ship").hidden) tdShipGo(tdShipRoom); else if (!$("td-lobby").hidden) tdRenderLobby(); toast(tdPrimForca ? `🌱 Glacera: ${dia === null ? "" : `dia ${dia} `}${hora === null ? "" : `a les ${hora}`}` : "🌱 Glacera: el dia de veres", "good"); },
  dia() { const N = td.npc, d = 864e5; N.dia = { d: "", n: {}, on: 0 }; for (const k of Object.keys(N.dit)) if (/^(enc|sopar|ido|fardia|primavera|poble)/.test(k)) N.dit[k] -= d; for (const k of Object.keys(N.ult)) N.ult[k] -= d; tdSave(); toast("🌙 Ha passat un dia", "good"); },
  // una missió gran (n: 0, la dels 5 cors; 1, la dels 10), a punt des del pas que es diga
  mis(w, n = 0, pas = 0) { if (w === "carme") tdDev.carme(true, n, pas); else if (w === "baga") tdDev.baga(n, pas); else if (n === 2) tdDev.missio15(w, pas); else if (n) tdDev.missio10(w, pas); else tdDev.missio(w, pas); },
  // fer com si fóra una festa ("" per a tornar a la data de veres)
  festa(k = "") { tdDevFesta0 ||= tdFestes; tdFestes = k ? () => [k] : tdDevFesta0; tdDevFesta = k; toast(k ? `🎉 Fem com si fóra: ${k}` : "📅 La data de veres", "good"); },
  // fins on ha arribat l'altra persona (només fins que es recarregue)
  altre(o = {}) { tdShareOther = { data: { ...(tdShareOther?.data || {}), ...o }, at: Date.now() + 9e6, ok: true }; },
  // les partides guardades a mà, per a anar i tornar
  punts() { try { return JSON.parse(localStorage.getItem("estudi-dev-punts")) || []; } catch { return []; } },
  punt(nom = "") { const P = [{ nom: nom || `Punt de les ${new Date().toLocaleTimeString("ca", { hour: "2-digit", minute: "2-digit" })}`, t: Date.now(), dada: JSON.stringify(td) }, ...tdDev.punts()].slice(0, 8); try { localStorage.setItem("estudi-dev-punts", JSON.stringify(P)); toast("📌 Punt guardat", "good"); } catch { toast("No hi cap: esborra'n algun abans", "bad"); } },
  puntVa(i) { const P = tdDev.punts()[i]; if (!P) return; tdDev.importa(P.dada); },
  puntFora(i) { localStorage.setItem("estudi-dev-punts", JSON.stringify(tdDev.punts().filter((_, j) => j !== i))); },
  // canvia la partida d'estudi per una altra i recarrega (se'n guarda una còpia)
  importa(text) { const o = JSON.parse(text); if (!o || typeof o !== "object" || !o.owned) throw new Error("No sembla una partida d'estudi"); try { localStorage.setItem(`${TD_SAVE_KEY}-backup-${Date.now()}`, JSON.stringify(td)); } catch {} localStorage.setItem(TD_SAVE_KEY, text); localStorage.setItem(TD_DEV_TOT, "no"); tdSavingSuspended = true; location.reload(); },
  // tot el d'ací dalt de colp
  news() { tdDev.crystals(); tdDev.unlockAll(); tdDev.evolved(); tdDev.uniques(); tdDev.notes(); tdDev.suits(); tdDev.estacioTot(); toast("✨ Totes les novetats desbloquejades", "good"); },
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
const tdDevArts = () => Object.keys(TD_ARTIFACTS).filter(id => !TD_ARTIFACTS[id].de && ![td, ...Object.values(td.artBank)].some(T => tdFusFeta(id, T.artifacts))); // (les fusionades no es donen: es fan; i les gastades no tornen)
const tdDevFirma = () => [TD_DEFENDERS, TD_WORLDS, TD_ENEMIES, TD_ARTIFACTS, TD_COMICS, TD_EGGS, TD_SUITS, TD_ENCARRECS].map(o => Object.keys(o).length).join("-") + "-c4"; // (c2: els cristalls units i al màxim; c3: l'Estació, les missions i els encàrrecs)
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
  if (typeof DEV_ENABLED === "undefined" || !DEV_ENABLED) return;
  tdDevPanellInit(); // (dev-panell.js)
  // botó 🛠 a les barres de les sales, del combat i de la nau (la capçalera de l'autoescola no es veu)
  for (const bar of ["td-lobby-top", "tdb-top"]) {
    const b = document.createElement("button"); b.className = "small secondary"; b.textContent = "🛠"; b.title = "Mode desenvolupador (º)"; b.setAttribute("aria-label", "Mode desenvolupador");
    b.addEventListener("click", () => setDevOpen(!devObert())); $(bar).appendChild(b);
  }
  window.tdDev = tdDev;
}
