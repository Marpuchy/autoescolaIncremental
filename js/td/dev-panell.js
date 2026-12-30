// ===== ESTUDI: LA FINESTRA DEL MODE DESENVOLUPADOR (26/12, refeta: Marc la trobava pobra) =====
// Només en local (initTdDev). El que fa cada cosa és a dev.js (tdDev); ací només hi ha la finestra: pestanyes, buscador, preferides i valors en directe.
// Una acció nova = una línia a tdpAccions(): [pestanya, apartat, nom, funció, paraules per a buscar-la]. Ix a la seua pestanya i al buscador.
// Les pestanyes amb controls propis (camps, llistes) són a TDP_COS. Els controls van per data-p*: un sol escoltador (tdpClic, tdpCanvi).
let tdPanell = null, tdpF = { q: "", rar: "", pl: "", sala: "informatic", cami: "npc" }, tdpFps = 0, tdpFull = 0;
const tdpErr = []; // els errors de la pàgina, per a vore'ls sense la consola del navegador
const TDP_TABS = { inici: ["🏠", "Inici"], partida: ["🎒", "Partida"], criatures: ["🐾", "Criatures"], mons: ["🌍", "Mons"], combat: ["⚔️", "Combat"], estacio: ["🛰️", "Estació"], animacions: ["🎬", "Animacions"], simular: ["🎭", "Simular"], eines: ["🔧", "Eines"] };
const TDP_KEY = "estudi-dev-panell", tdpG = Object.assign({ tab: "inici", fav: ["inici:Desbloquejar-ho tot"], rec: [], x: null, y: null, w: 0, h: 0 }, (() => { try { return JSON.parse(localStorage.getItem(TDP_KEY)) || {}; } catch { return {}; } })());
const tdpDesa = () => { try { localStorage.setItem(TDP_KEY, JSON.stringify(tdpG)); } catch {} };
const tdpEsc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const tdpNet = t => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const tdpMobil = () => innerWidth < 700;
// després de tocar la partida: guardar i repintar on s'estiga
function tdpFet() { tdSave(); tdRefreshAll(); if (!$("ship").hidden && !tdlg) tdShipGo(tdShipRoom); if (!$("space").hidden) tdRenderSpace(); }
const tdpSala = w => `sala${tdNpcCasaN(w) + 1}`;
function tdpEntra(id, onada = 0) { // entrar a un món, i per l'onada que es diga
  const w = TD_WORLDS.find(m => m.id === +id); if (!w) return; if (w.secret) return tdDev.secret((w.id % 100) - 10, onada || 1); if (w.primavera && !tdPrimObert()) { if (tdPecesFetes() < TD_ESTACIO.length) tdDev.estacioTot(); tdPrimForca = { ...tdPrimForca, dia: 14 }; }
  if (onada > 1) td.worlds[w.id] = { ...(td.worlds[w.id] || { best: 0, clears: 0 }), run: { snap: { wave: onada, mana: 3000, towers: td.worlds[w.id]?.run?.snap?.towers || [] }, speed: 1 } };
  tdSave(); if (tdb && !$("td-battle").hidden) tdCloseBattle(false); if (!$("ship").hidden) { tdFromShip = true; tdCloseShip(false); } $("space").hidden = true; document.body.classList.remove("space-open"); if (typeof closeRoom === "function") closeRoom(); tdOpenLobby(w.mode); tdOpenBattle(w.id);
}

// ---------------------------------------------------------------- les accions: [pestanya, apartat, nom, funció, paraules]
function tdpAccions() {
  const A = [], a = (tab, sec, nom, f, k = "") => A.push({ id: `${tab}:${nom}`, tab, sec, nom, f, k });
  a("inici", "Començar", "Desbloquejar-ho tot", () => tdDev.news(), "tot missions estacio unlock criatures"); a("inici", "Començar", "Tornar a la partida d'abans", () => tdDevNormal(true), "normal bloquejada"); a("inici", "Començar", "L'Estació i les missions, fetes", () => { tdDev.estacioTot(); tdpFet(); toast("🛰️ L'Estació sencera", "good"); }, "npc encarrecs amistat");
  a("inici", "Anar a", "Sistema solar", () => { if (!$("td-lobby").hidden) tdCloseLobby(); if (tdb && !$("td-battle").hidden) tdCloseBattle(false); if (!$("ship").hidden) tdCloseShip(false); tdOpenSpace(); }, "mapa planetes"); a("inici", "Anar a", "Nau", () => tdOpenShip("control"), "control"); a("inici", "Anar a", "Cine", () => { tdOpenShip("cine"); tdCineOpen(); }); a("inici", "Anar a", "Sala de trofeus", () => tdOpenShip("trofeus"));
  for (const [m, R] of Object.entries(TD_ROOMS)) a("inici", "Sales d'estudi", R.label || R.title || m, () => { if (tdb && !$("td-battle").hidden) tdCloseBattle(false); if (!$("ship").hidden) { tdFromShip = true; tdCloseShip(false); } $("space").hidden = true; tdOpenLobby(m); }, "sala " + m);
  a("partida", "De colp", "+100 pergamins de cada", () => tdDev.pergamins(100)); a("partida", "De colp", "+1 M de saber", () => tdDev.saber(1e6)); a("partida", "De colp", "Cristalls units i al màxim", () => { tdDev.crystals(); tdpFet(); }, "millores"); a("partida", "De colp", "Artefactes, tots", () => tdDev.allArtifacts()); a("partida", "De colp", "Vestits, tots", () => tdDev.suits()); a("partida", "De colp", "Vestits, cap", () => tdDev.suits(false)); a("partida", "De colp", "Notes, totes", () => tdDev.notes(), "quadern ous"); a("partida", "De colp", "Notes, cap", () => tdDev.notes(false), "quadern ous"); a("partida", "De colp", "Records dels planetes", () => tdDev.records());
  a("criatures", "De colp", "Totes, al màxim", () => { tdDev.unlockAll(); }, "desbloquejar"); a("criatures", "De colp", "Totes, a nivell 1", () => tdDev.allCreatures(1)); a("criatures", "De colp", "Matrícules evolucionades", () => tdDev.evolved(), "mh abissal neo aurora"); a("criatures", "De colp", "Úniques", () => tdDev.uniques(), "tio granreina");
  a("mons", "De colp", "Tots els planetes oberts", () => tdDev.planets(), "abisme metropoli glacera"); a("mons", "Nadal", "Sala de Nadal", () => tdDev.xmas()); a("mons", "Nadal", "El camí dels Reis", () => tdDev.eventLv(1)); a("mons", "Nadal", "El taller dels Reis", () => tdDev.eventLv(2)); a("mons", "Nadal", "Guanyar l'onada de l'esdeveniment", () => tdDev.eventWin()); a("mons", "Nadal", "Esdeveniment des de zero", () => tdDev.event(0));
  a("estacio", "De colp", "Tot fet", () => { tdDev.estacioTot(); tdpFet(); toast("🛰️ L'Estació sencera", "good"); }, "estacio missions"); a("estacio", "De colp", "Des de zero", () => { tdDev.estacioZero(); tdOpenShip("control"); }, "buida"); a("estacio", "De colp", "Obrir el plànol", () => { if (!tdEstacioOberta()) tdDev.estacio(0); else { tdOpenShip("control"); tdPlanolOpen(); } }); a("estacio", "De colp", "El final, a punt", () => tdDev.final(), "falco manta matinada"); a("estacio", "De colp", "Passa un dia", () => tdDev.dia(), "dema xarrades"); a("estacio", "De colp", "El registre de Set", () => tdRegistreOpen());
  for (const w of tdNpcTots()) { TD_MISSIONS[w].forEach((M, n) => a("estacio", "Missions", `${TD_NPCS[w].nom} · ${M.nom}`, () => tdDev.mis(w, n), `missio ${M.cor} cors`)); }
  for (const [t, e] of [["el soroll al cistell", -1], ["acabada d'arribar", 0], ["després dels 5 cors", 1], ["després dels 10 cors", 2], ["després dels 15 cors", 3]]) a("estacio", "Missions", `Baga: ${t}`, () => tdDev.baga(e), "baga");
  a("estacio", "Fusions", "Totes per fer", () => { tdDev.fusions(false); if (tdMisFetes("tofol") < 1) tdDev.estacioTot(); tdOpenShip("sala5"); }, "artefactes tofol"); a("estacio", "Fusions", "Totes fetes", () => tdDev.fusions(true), "artefactes"); for (const w of ["tofol", "ona", "filo"]) a("estacio", "Fusions", `Les de ${TD_NPCS[w].nom}`, () => { if (tdFusPot(w)) tdFusObri(w); else toast("Encara no viu a l'estació", "bad"); }, "artefactes");
  if (tdForjaOn()) { a("estacio", "Carme", "Al taller, sense Tòfol", () => tdDev.carme(false), "forja ferrera"); a("estacio", "Carme", "Amb la farga encesa: es presenta", () => tdDev.carme(true), "forja ferrera"); a("estacio", "Carme", "Ja blinda peces", () => tdDev.carme(true, 1), "forja ferrera metall"); a("estacio", "Carme", "Totes les missions i peces fetes", () => tdDev.carme(true, 3, 0, true), "forja ferrera metall"); for (const e of ["ratlla", "malla"]) a("estacio", "Carme", `Encàrrec: ${TD_ENCARRECS[e].nom}`, () => { tdDev.carme(true, 2); td.npc.viu.baga = td.npc.vist.baga0 = 1; td.npc.amis.baga = 100; td.npc.mis.baga = 20; tdSave(); tdOpenShip(e === "malla" ? "sala3" : "sala5"); }, "forja ferrera"); }
  for (const w of TD_SEN_VAN) a("estacio", "Missions", `${TD_NPCS[w].nom}: se n'ha anat o torna`, () => tdDev.ido(w), "final"); a("estacio", "Missions", "Les postals de Set, totes", () => tdDev.ido("set", true, 60), "postal");
  for (const [k, E] of Object.entries(TD_ENCARRECS)) a("estacio", "Encàrrecs", E.nom, () => tdDev.encarrec(k), "encarrec " + Object.keys(E.cor).join(" "));
  for (const [k, G] of Object.entries(TD_MINI)) a("animacions", "Minijocs", G.titol, () => tdMiniObri(k, ok => toast(ok ? "Guanyat" : "Deixat", ok ? "good" : "")), "minijoc " + k);
  for (const k of tdComicKeys()) a("animacions", "Còmics", TD_COMICS[k].title, () => tdComicOpen(k), `comic ${k} ${TD_COMICS[k].npc || ""}`);
  for (const [id, D] of Object.entries(TD_DIALEGS)) a("animacions", "Escenes", `${D.nom} (${D.qui.map(q => TD_NPCS[q].nom).join(" i ")})`, () => { const d = D; tdDialegObri("missio", { ...d, lin: tdA2Room() === "forestal" && d.linF || d.lin, ultima: () => {}, despres: () => {} }); }, `dialeg ${id}`);
  a("animacions", "Altres", "Còmics, sense llegir", () => tdDev.nocomics()); a("animacions", "Altres", "Tota la cartellera del cine", () => { tdOpenShip("cine"); tdCineOpen("criatures"); }, "mitiques fusions gemmes");
  a("combat", "Ara mateix", "Guanyar l'onada", () => tdDev.winWave()); a("combat", "Ara mateix", "Matar tots els enemics", () => tdDev.killAll()); a("combat", "Ara mateix", "+1.000 de maná", () => tdDev.mana(1000)); a("combat", "Ara mateix", "Cristall sencer", () => { if (tdb) { tdb.lives = tdbMaxLives(); tdbHud?.(); } }, "vides curar");
  a("simular", "Dia", "Passa un dia sencer", () => tdDev.dia()); a("eines", "Partida", "Guardar un punt", () => { tdDev.punt(); tdpPinta(); }, "snapshot copia"); a("eines", "Partida", "Copiar la partida", () => { const t = tdDev.export(); navigator.clipboard?.writeText(t).then(() => toast("📋 Partida copiada", "good"), () => toast("No s'ha pogut copiar", "bad")); }, "exportar"); a("eines", "Partida", "Recarregar", () => location.reload());
  return A;
}
let tdpA = []; const tdpAcc = id => tdpA.find(x => x.id === id);
function tdpFes(id) {
  const x = tdpAcc(id); if (!x) return; tdpG.rec = [id, ...tdpG.rec.filter(r => r !== id)].slice(0, 8); tdpDesa();
  try { x.f(); } catch (e) { tdpErr.unshift({ t: Date.now(), m: `${x.nom}: ${e.message}` }); toast(`⚠️ ${e.message}`, "bad"); }
  if (tdpMobil() && ["inici", "estacio", "animacions", "mons"].includes(x.tab) && !/^(De colp|Començar)$/.test(x.sec)) tdDevPanell(false); else if (tdPanell && !tdpF.q) tdpPinta();
}
const tdpBoto = x => `<span class="dp-acc"><button data-pa="${tdpEsc(x.id)}">${tdpEsc(x.nom)}</button><button class="dp-fav${tdpG.fav.includes(x.id) ? " on" : ""}" data-pfav="${tdpEsc(x.id)}" aria-label="${tdpG.fav.includes(x.id) ? "Llevar de" : "Afegir a"} preferides: ${tdpEsc(x.nom)}">★</button></span>`;
const tdpSec = (t, dins, nota = "") => dins ? `<section><h4>${t}</h4>${nota ? `<p class="dp-nota">${nota}</p>` : ""}${dins}</section>` : "";
const tdpAccSec = (tab, sols = null) => { const S = new Map(); for (const x of tdpA) if (x.tab === tab && (!sols || sols.includes(x.sec))) S.has(x.sec) ? S.get(x.sec).push(x) : S.set(x.sec, [x]); return [...S].map(([s, L]) => tdpSec(s, `<div class="dp-accs">${L.map(tdpBoto).join("")}</div>`)).join(""); };
// ---- controls menuts
const tdpNum = (cami, nom, max = 1e12) => `<label class="dp-num"><span>${nom}</span><input type="number" min="0" max="${max}" value="${tdpLlig(cami) ?? 0}" data-pnum="${cami}"></label>`;
const tdpTria = (k, V, ara, nom) => `<select data-ptria="${k}" aria-label="${nom}">${V.map(([v, n]) => `<option value="${v}"${String(v) === String(ara) ? " selected" : ""}>${tdpEsc(n)}</option>`).join("")}</select>`;
const tdpSi = (k, nom, on) => `<label class="dp-si"><input type="checkbox" data-psi="${k}"${on ? " checked" : ""}><span>${nom}</span></label>`;
const tdpLlig = cami => cami.split(".").filter(Boolean).reduce((o, k) => o?.[k], td);
function tdpPosa(cami, v) { const K = cami.split(".").filter(Boolean), u = K.pop(), o = K.reduce((q, k) => q[k] ||= {}, td); if (v === undefined) delete o[u]; else o[u] = v; }

// ---------------------------------------------------------------- les pestanyes amb controls propis
const TDP_COS = {
  inici() {
    const F = tdpG.fav.map(tdpAcc).filter(Boolean), R = tdpG.rec.filter(r => !tdpG.fav.includes(r)).map(tdpAcc).filter(Boolean);
    return tdpSec("Preferides", F.length ? `<div class="dp-accs">${F.map(tdpBoto).join("")}</div>` : `<p class="dp-nota">Marca amb ★ les accions que més uses i les tindràs ací.</p>`) + (R.length ? tdpSec("Les últimes", `<div class="dp-accs">${R.map(tdpBoto).join("")}</div>`) : "") + tdpAccSec("inici");
  },
  partida() {
    return tdpAccSec("partida") + tdpSec("Saber i pergamins", `<div class="dp-nums">${tdpNum("saber", "✨ Saber")}${Object.keys(TD_SUBJECTS).map(s => tdpNum(`pergamins.${s}`, `📜 ${TD_SUBJECTS[s].name}`)).join("")}</div>`) + tdpSec("Punts d'estrella", `<div class="dp-nums">${Object.keys(TD_POINTS).map(m => tdpNum(`stelles.${m}`, `⭐ ${m === "forestal" ? "Forestal" : "Informàtica"}`)).join("")}</div>`)
      + tdpSec("Camps potenciats", `<div class="dp-sis">${Object.keys(TD_SUBJECTS).map(s => tdpSi(`boost.${s}`, TD_SUBJECTS[s].name, !!td.boost[s])).join("")}</div>`);
  },
  criatures() {
    const q = tdpNet(tdpF.cq || ""), L = Object.keys(TD_DEFENDERS).filter(id => (!q || tdpNet(TD_DEFENDERS[id].name).includes(q)) && (!tdpF.rar || (TD_DEFENDERS[id].uniq ? "unica" : TD_DEFENDERS[id].rar) === tdpF.rar) && (!tdpF.pl || (!TD_DEFENDERS[id].uniq && tdPlanetOf(tdModeOf(id)) === tdpF.pl)));
    const fila = id => { const o = td.owned[id], d = TD_DEFENDERS[id]; return `<div class="dp-cr${o ? "" : " no"}"><span class="dp-art">${tdCreatureSvg(id)}</span><div><b>${tdpEsc(d.name)}</b><small style="color:${TD_RARITIES[d.uniq ? "unica" : d.rar]?.color || "#fff"}">${TD_RARITIES[d.uniq ? "unica" : d.rar]?.name || ""}</small></div>${o ? `<label>Nv.<input type="number" min="1" max="${TD_LEVEL_MAX}" value="${o.level}" data-pcr="${id}:level"></label><label>★<input type="number" min="1" max="${TD_STAR_COPIES.length}" value="${o.stars || 1}" data-pcr="${id}:stars"></label><button data-pcrno="${id}" aria-label="Llevar ${tdpEsc(d.name)}">Llevar</button>` : `<button class="fort" data-pcrsi="${id}">Donar</button>`}</div>`; };
    return tdpAccSec("criatures") + tdpSec(`Una a una (${L.length})`, `<div class="dp-filtres"><input type="search" placeholder="Nom" value="${tdpEsc(tdpF.cq || "")}" data-pf="cq" aria-label="Buscar criatura">${tdpTria("rar", [["", "Totes les rareses"], ...Object.entries(TD_RARITIES).map(([k, v]) => [k, v.name])], tdpF.rar, "Raresa")}${tdpTria("pl", [["", "Tots els planetes"], ...["terra", "abisme", "metropoli", "glacera"].map(k => [k, tdPlanetName(k)])], tdpF.pl, "Planeta")}</div><div class="dp-llista">${L.slice(0, 30).map(fila).join("")}</div>${L.length > 30 ? `<p class="dp-nota">En surten 30 de ${L.length}. Escriu el nom o filtra per a vore'n unes altres.</p>` : ""}`);
  },
  mons() {
    const W = TD_WORLDS.filter(w => w.mode === tdpF.sala && !w.soon && w.waves);
    return tdpAccSec("mons", ["De colp"]) + tdpSec("Mon a món", `<div class="dp-filtres">${tdpTria("sala", Object.keys(TD_ROOMS).map(m => [m, TD_ROOMS[m].label || m]), tdpF.sala, "Sala")}<button data-pmons="1">Tots passats</button><button data-pmons="0">Cap passat</button></div><div class="dp-llista">${W.map(w => { const s = td.worlds[w.id] || {}; return `<div class="dp-mon"><b>${tdpEsc(w.name)}</b><small>${w.secret ? "Secret" : w.event ? "Nadal" : `Món ${w.id % 100}`} · fins a ${s.best || 0}</small>${tdpSi(`mon.${w.id}`, "Passat", !!s.clears)}<label>Onada<input type="number" min="1" max="100" value="${s.run?.snap?.wave || 1}" data-ponada="${w.id}"></label><button class="fort" data-pentra="${w.id}">Entrar</button></div>`; }).join("")}</div>`) + tdpAccSec("mons", ["Nadal"]);
  },
  combat() {
    if (!tdb || $("td-battle").hidden) return tdpSec("No hi ha cap combat obert", `<p class="dp-nota">Obri un món des de la pestanya Mons i ací tindràs l'onada, els enemics i la velocitat.</p><button class="fort" data-ptab="mons">Anar a Mons</button>`);
    return tdpAccSec("combat") + tdpSec("Onada i velocitat", `<div class="dp-filtres"><label class="dp-num"><span>Onada</span><input type="number" id="dp-onada" min="1" max="${tdbWaveCount()}" value="${tdb.wave + 1}"></label><button class="fort" data-ponadava="1">Anar-hi</button></div><div class="dp-seg">${[0, 0.25, 0.5, 1, 3, 5, 10].map(v => `<button data-pvel="${v}" aria-pressed="${tdDevSpeed === v}">${v ? `${v}×` : "Pausa"}</button>`).join("")}</div>${tdpSi("god", "Cristall invencible", !!tdb.god)}`)
      + tdpSec("Traure enemics", `<div class="dp-filtres"><select id="dp-enemic" aria-label="Enemic">${Object.keys(TD_ENEMIES).sort((a, b) => (TD_ENEMIES[a].name || a).localeCompare(TD_ENEMIES[b].name || b, "ca")).map(k => `<option value="${k}"${k === tdpF.en ? " selected" : ""}>${tdpEsc(TD_ENEMIES[k].name || k)}${TD_ENEMIES[k].boss ? " (cap)" : ""}</option>`).join("")}</select><label class="dp-num"><span>Quants</span><input type="number" id="dp-quants" min="1" max="60" value="${tdpF.quants || 1}"></label><button class="fort" data-ptrau="1">Traure</button></div>`) + tdpSec("Estat", `<div class="dp-viu" data-pviu="combat"></div>`);
  },
  estacio() {
    const E = [["", "Amagat"], [1, "Pista trobada"], [2, "Peça guanyada"], [3, "Muntada"]];
    const pas = P => P.lin ? "escena" : P.busca ? `buscar ${P.busca}` : P.joc ? `joc: ${TD_MINI[P.joc]?.titol || P.joc}` : P.comic ? "còmic" : "";
    return tdpAccSec("estacio", ["De colp"]) + tdpSec("Les set peces", `<div class="dp-llista">${TD_ESTACIO.map((e, i) => `<div class="dp-pes"><b>${i + 1}. ${tdpEsc(e.sala)}</b>${tdpTria(`peca.${i + 1}`, E, td.estacio.niv[i + 1]?.e || "", `Estat de ${e.sala}`)}<label>Onada<input type="number" min="1" max="50" value="1" id="dp-niv${i + 1}"></label><button class="fort" data-pniv="${i + 1}">Jugar</button></div>`).join("")}</div>`)
      + tdpSec("Personatges", `<div class="dp-llista">${tdNpcTots().map(w => `<div class="dp-npc"><span class="dp-art">${typeof TD_ESTACIO_ART === "undefined" ? "" : tdNpcSvg(w, "content", TDE_CAP[w])}</span><div><b>${TD_NPCS[w].nom}</b><small>${tdCor(w)} de 15 cors</small></div><input type="range" min="0" max="150" step="5" value="${tdAmistat(w)}" data-pamis="${w}" aria-label="Amistat amb ${TD_NPCS[w].nom}">${tdpSi(`viu.${w}`, "Viu a l'estació", !!td.npc.viu[w])}${tdpTria(`mis.${w}`, TD_MISSIONS[w].flatMap((M, n) => M.passos.map((P, k) => [n * 10 + k, `${M.cor} ♥ · pas ${k + 1}: ${pas(P)}`])).concat([[TD_MISSIONS[w].length * 10, "Totes les missions, fetes"]]), td.npc.mis[w] || 0, `Missió de ${TD_NPCS[w].nom}`)}<button class="fort" data-pparla="${w}">Parlar</button></div>`).join("")}</div>`)
      + tdpSec("Encàrrecs", `<div class="dp-llista">${Object.entries(TD_ENCARRECS).map(([k, e]) => `<div class="dp-pes"><b>${tdpEsc(e.nom)}</b>${tdpTria(`enc.${k}`, [["", "Sense començar"], ...e.passos.slice(1).map((P, i) => [i + 1, `Pas ${i + 2}: ${pas(P)}`]), [TD_ENC_FET, "Fet"]], td.npc.enc[k] || "", `Estat de ${e.nom}`)}<button class="fort" data-penc="${k}">Provar</button></div>`).join("")}</div>`)
      + tdpSec("La primavera de la Glacera", `<div class="dp-filtres">${tdpTria("prim.dia", [["", "El dia de veres"], ...[0, 1, 2, 3, 5, 7, 10, 14, 21, 30].map(d => [d, `Dia ${d}`])], tdPrimForca?.dia ?? "", "Dia de la primavera")}${tdpTria("prim.hora", [["", "L'hora de veres"], [8, "8.00, ix el sol"], [12, "Migdia"], [19, "19.00, se'n va"], [23, "Nit"]], tdPrimForca?.hora ?? "", "Hora de la Glacera")}</div>`, "Cal tindre les set peces muntades. Només canvia el que es veu, no la partida.")
      + tdpSec("El que has triat", `<div class="dp-nums">${[["rellotge", "Rellotge", "En marxa", "Parat"], ["caixa", "Caixa", "Oberta ja", "Esperant Set"], ["nit84", "La nit de Set", "Contada", "Pendent"], ["colorona", "Jersei d'Ona", "Groc", "Verd"], ["llumtaller", "Llum del taller", "Groga", "Verda"]].map(([k, n, u, d]) => `<label class="dp-num"><span>${n}</span>${tdpTria(`tria.${k}`, [["", "Sense triar"], [1, u], [2, d]], td.npc.tria[k] || "", n)}</label>`).join("")}</div>`);
  },
  animacions: () => tdpAccSec("animacions"),
  simular() {
    const o = tdShareOther?.data || {}, who = cloudWho(), F = { aniv: "El teu aniversari", anivaltre: "L'aniversari de l'altre", nadal: "Nadal", capdany: "Cap d'any", reis: "Reis", examens: "Exàmens", valenti: "Sant Valentí", falles: "Falles", pasqua: "Pasqua", jordi: "Sant Jordi", santjoan: "Sant Joan", estiu: "Estiu", octubre: "9 d'Octubre", halloween: "Halloween" };
    return tdpSec("Qui jugues", `<div class="dp-seg">${Object.entries(PLAYERS).map(([k, p]) => `<button data-pqui="${k}" aria-pressed="${who === k}">${p.icon} ${p.name}</button>`).join("")}</div>`, "En canviar, es recarrega i es copia la partida del núvol. De l'actual se'n guarda una còpia.") + tdpSec("La data", `<div class="dp-filtres">${tdpTria("festa", [["", "La de veres"], ...Object.entries(F)], tdDevFesta, "Festa")}</div>`, "Els personatges parlen com si fóra eixe dia.") + tdpAccSec("simular")
      + tdpSec("L'altra persona", `<div class="dp-sis">${tdpSi("alt.abyss6", "Ha acabat l'Abisme", !!o.abyss6)}${tdpSi("alt.metro6", "Ha acabat la Metròpoli", !!o.metro6)}${tdpSi("alt.glac6", "Ha acabat la Glacera", !!o.glac6)}${tdForjaOn() ? tdpSi("alt.forja6", "Ha acabat la Forja", !!o.forja6) : ""}${tdpSi("alt.est", "Té la peça 7 de l'Estació", Number(o.estacio?.niv?.[7]?.e) === 3)}${tdpSi("alt.npc", "Té fetes les missions i els encàrrecs", Number(o.npc?.enc?.sopar) >= 90)}</div>`, "Només fins que recarregues. No toca la seua partida.")
      + tdpSec("Vore-ho com", `<div class="dp-sis">${tdpSi("calm", "Sense animacions", document.documentElement.classList.contains("dp-calm"))}</div>`);
  },
  eines() {
    const P = tdDev.punts(), v = tdpLlig(tdpF.cami);
    return tdpAccSec("eines") + tdpSec("Punts guardats", P.length ? `<div class="dp-llista">${P.map((p, i) => `<div class="dp-pes"><b>${tdpEsc(p.nom)}</b><small>${new Date(p.t).toLocaleString("ca", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} · ${Math.round(p.dada.length / 1024)} KB</small><button class="fort" data-ppunt="${i}">Tornar-hi</button><button data-ppuntno="${i}">Esborrar</button></div>`).join("")}</div>` : `<p class="dp-nota">Guarda un punt abans de provar una cosa i hi podràs tornar. N'hi caben 8.</p>`)
      + tdpSec("Editar un valor", `<div class="dp-filtres"><input type="text" value="${tdpEsc(tdpF.cami)}" data-pf="cami" aria-label="Camí dins de la partida" spellcheck="false" list="dp-camins"><datalist id="dp-camins">${Object.keys(td).map(k => `<option value="${k}">`).join("")}</datalist><button data-pllig="1">Vore</button><button class="fort" data-pescriu="1">Guardar</button></div><textarea id="dp-valor" rows="7" spellcheck="false" aria-label="Valor, en JSON">${tdpEsc(v === undefined ? "" : JSON.stringify(v, null, 1))}</textarea>`, "Un camí amb punts, com npc.amis.set.")
      + tdpSec("Posar una partida", `<textarea id="dp-importa" rows="3" spellcheck="false" placeholder="Enganxa ací una partida d'estudi (JSON)" aria-label="Partida per a importar"></textarea><button data-pimporta="1">Importar i recarregar</button>`)
      + tdpSec(`Errors (${tdpErr.length})`, tdpErr.length ? `<ul class="dp-errs">${tdpErr.slice(0, 12).map(e => `<li><small>${new Date(e.t).toLocaleTimeString("ca")}</small> ${tdpEsc(e.m)}</li>`).join("")}</ul>` : `<p class="dp-nota">Cap des que s'ha obert la pàgina.</p>`) + tdpSec("Perill", `<button class="roig" data-pwipe="1">Esborrar la partida d'estudi</button>`);
  },
};

// ---------------------------------------------------------------- la finestra
function tdDevPanell(obri = !tdPanell) {
  if (!obri) { tdPanell?.remove(); tdPanell = null; cancelAnimationFrame(tdpFull); document.body.classList.remove("dp-obert"); return; }
  if (tdPanell) return; tdpA = tdpAccions(); const el = tdPanell = document.createElement("div"); el.id = "td-devp"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Mode desenvolupador");
  el.innerHTML = `<header class="dp-cap"><b>🛠 Desenvolupador</b><span class="dp-viu" data-pviu="cap"></span><button data-ptanca="1" aria-label="Tancar">✕</button></header><div class="dp-busca"><input type="search" placeholder="Buscar una acció, una criatura, un món…" aria-label="Buscar" data-pq="1"></div><nav class="dp-nav">${Object.entries(TDP_TABS).map(([k, [i, n]]) => `<button data-ptab="${k}"><span aria-hidden="true">${i}</span>${n}</button>`).join("")}</nav><div class="dp-cos"></div>`;
  document.body.append(el); document.body.classList.add("dp-obert");
  if (!tdpMobil() && tdpG.w) { el.style.width = `${Math.min(innerWidth - 20, tdpG.w)}px`; el.style.height = `${Math.min(innerHeight - 20, tdpG.h)}px`; }
  if (!tdpMobil() && tdpG.x != null) { el.style.left = `${Math.max(0, Math.min(innerWidth - 120, tdpG.x))}px`; el.style.top = `${Math.max(0, Math.min(innerHeight - 60, tdpG.y))}px`; el.style.right = "auto"; el.style.bottom = "auto"; }
  el.addEventListener("click", tdpClic); el.addEventListener("input", tdpInput); el.addEventListener("change", tdpCanvi); for (const t of ["click", "pointerdown", "keydown"]) el.addEventListener(t, ev => { if (!(t === "keydown" && ev.key === "Escape")) ev.stopPropagation(); }); // (que el joc de darrere no senta els tocs)
  el.addEventListener("keydown", ev => { if (ev.key === "Escape") { ev.stopPropagation(); setDevOpen(false); } else if ((ev.key === "º" || ev.key === "`") && !ev.target.matches("input, textarea")) setDevOpen(false); });
  tdpArrossega(el); tdpF.q = ""; tdpPinta(); tdpBatec();
}
function tdpArrossega(el) { // moure-la per la capçalera (i recordar on i com de gran)
  const cap = el.querySelector(".dp-cap"); cap.addEventListener("pointerdown", ev => { if (tdpMobil() || ev.target.closest("button")) return; const r = el.getBoundingClientRect(), dx = ev.clientX - r.left, dy = ev.clientY - r.top; cap.setPointerCapture(ev.pointerId);
    const mou = e => { tdpG.x = Math.max(0, Math.min(innerWidth - 120, e.clientX - dx)); tdpG.y = Math.max(0, Math.min(innerHeight - 50, e.clientY - dy)); Object.assign(el.style, { left: `${tdpG.x}px`, top: `${tdpG.y}px`, right: "auto", bottom: "auto" }); }, fi = () => { cap.removeEventListener("pointermove", mou); tdpDesa(); };
    cap.addEventListener("pointermove", mou); cap.addEventListener("pointerup", fi, { once: true }); cap.addEventListener("pointercancel", fi, { once: true }); });
  new ResizeObserver(() => { if (el.isConnected && !tdpMobil() && el.style.width) { tdpG.w = el.offsetWidth; tdpG.h = el.offsetHeight; tdpDesa(); } }).observe(el);
}
function tdpPinta() {
  if (!tdPanell) return; const c = tdPanell.querySelector(".dp-cos"), y = c.scrollTop, q = tdpNet(tdpF.q.trim()); tdPanell.classList.toggle("buscant", !!q);
  tdPanell.querySelectorAll("[data-ptab]").forEach(b => { if (b.closest(".dp-nav")) b.setAttribute("aria-current", String(!q && b.dataset.ptab === tdpG.tab)); });
  c.innerHTML = q ? tdpTrobat(q) : (TDP_COS[tdpG.tab] || TDP_COS.inici)(); c.scrollTop = y; tdpViu();
}
function tdpTrobat(q) { // el buscador: les accions, i a més criatures i mons
  const P = q.split(/\s+/), va = t => { const n = tdpNet(t); return P.every(p => n.includes(p)); }, A = tdpA.filter(x => va(`${x.nom} ${x.sec} ${x.k} ${TDP_TABS[x.tab][1]}`)).slice(0, 24), C = Object.keys(TD_DEFENDERS).filter(id => va(TD_DEFENDERS[id].name)).slice(0, 8), W = TD_WORLDS.filter(w => !w.soon && w.waves && va(`${w.name} ${w.mode}`)).slice(0, 8);
  return tdpSec("Accions", A.length ? `<div class="dp-accs">${A.map(tdpBoto).join("")}</div>` : "") + tdpSec("Criatures", C.length ? `<div class="dp-accs">${C.map(id => `<button data-pcrsi="${id}">${td.owned[id] ? "Al màxim" : "Donar"}: ${tdpEsc(TD_DEFENDERS[id].name)}</button>`).join("")}</div>` : "") + tdpSec("Mons", W.length ? `<div class="dp-accs">${W.map(w => `<button data-pentra="${w.id}">Entrar: ${tdpEsc(w.name)}</button>`).join("")}</div>` : "") || `<p class="dp-nota">No hi ha res amb eixe nom.</p>`;
}
// els valors en directe, dues vegades per segon
let tdpT = 0, tdpN = 0;
function tdpBatec(ara = performance.now()) { if (!tdPanell) return; tdpN++; if (ara - tdpT > 500) { tdpFps = Math.round(tdpN * 1000 / Math.max(1, ara - tdpT)); tdpT = ara; tdpN = 0; tdpViu(); } tdpFull = requestAnimationFrame(tdpBatec); }
function tdpViu() {
  for (const e of tdPanell?.querySelectorAll("[data-pviu]") || []) { const B = tdb && !$("td-battle").hidden ? tdb : null;
    e.innerHTML = e.dataset.pviu === "cap" ? `${tdpFps} fps${tdpErr.length ? ` · <i>${tdpErr.length} ${tdpErr.length === 1 ? "error" : "errors"}</i>` : ""}` : B ? [["Onada", `${B.wave} de ${tdbWaveCount()}`], ["Enemics", B.enemies.length], ["Per eixir", B.spawnQueue.length], ["Maná", Math.floor(B.mana)], ["Vides", `${B.lives} de ${tdbMaxLives()}`], ["Criatures", (B.towers?.size ?? Object.values(B.towers || {}).filter(Boolean).length)], ["Velocitat", `${B.speed * tdDevSpeed}×`], ["Quadres", `${tdpFps} per segon`]].map(([n, v]) => `<div><small>${n}</small><b>${v}</b></div>`).join("") : ""; }
}
// ---- tocs i canvis
function tdpClic(ev) {
  const b = ev.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.ptanca) return setDevOpen(false);
  if (d.ptab) { tdpG.tab = d.ptab; tdpF.q = ""; tdPanell.querySelector("[data-pq]").value = ""; tdpDesa(); tdPanell.querySelector(".dp-cos").scrollTop = 0; return tdpPinta(); }
  if (d.pa) return tdpFes(d.pa);
  if (d.pfav) { const i = tdpG.fav.indexOf(d.pfav); if (i >= 0) tdpG.fav.splice(i, 1); else tdpG.fav.push(d.pfav); tdpDesa(); return tdpPinta(); }
  if (d.pcrsi) { const id = d.pcrsi; if (TD_DEFENDERS[id].uniq) tdGiftCreature(id); td.owned[id] = { ...(td.owned[id] || {}), copies: tdMaxCopies(id), level: TD_LEVEL_MAX, stars: TD_STAR_COPIES.length }; if (TD_FORGE[id] && !td.forge.includes(id)) td.forge.push(id); tdpFet(); toast(`${TD_DEFENDERS[id].name}, al màxim`, "good"); return tdpPinta(); }
  if (d.pcrno) { const id = d.pcrno; delete td.owned[id]; td.team = td.team.filter(q => q !== id); for (const m in td.uniqTeam) td.uniqTeam[m] = td.uniqTeam[m].filter(q => q !== id); tdpFet(); return tdpPinta(); }
  if (d.pmons) { for (const w of TD_WORLDS) if (w.mode === tdpF.sala && !w.soon && w.waves) { if (+d.pmons) td.worlds[w.id] = { ...(td.worlds[w.id] || {}), best: w.waves.length, clears: Math.max(1, td.worlds[w.id]?.clears || 0) }; else delete td.worlds[w.id]; } tdpFet(); return tdpPinta(); }
  if (d.pentra) { tdpEntra(d.pentra, +tdPanell.querySelector(`[data-ponada="${d.pentra}"]`)?.value || 0); if (tdpMobil()) setDevOpen(false); else { tdpG.tab = "combat"; tdpDesa(); setTimeout(tdpPinta, 300); } return; }
  if (d.ponadava) { tdDev.gotoWave(+$("dp-onada").value || 1); return tdpPinta(); }
  if (d.pvel != null) { tdDev.speed(+d.pvel); return tdpPinta(); }
  if (d.ptrau) { tdpF.en = $("dp-enemic").value; tdpF.quants = Math.max(1, Math.min(60, +$("dp-quants").value || 1)); for (let i = 0; i < tdpF.quants; i++) setTimeout(() => { if (tdb && !tdb.over) tdbSpawn(tdpF.en); }, i * 220); return; }
  if (d.pniv) { tdDev.secret(+d.pniv, +$(`dp-niv${d.pniv}`).value || 1); if (tdpMobil()) setDevOpen(false); return; }
  if (d.pparla) { const w = d.pparla; if (tdNpcViu(w) && tdSalaOberta(tdNpcCasaN(w))) tdOpenShip(tdpSala(w)); else { if (!$("ship").hidden) { tdFromShip = true; tdCloseShip(false); } tdOpenLobby(TD_NPC_LLOC[w].sala); } td.npc.vist[TD_NPCS[w].trobat] ||= Date.now(); setDevOpen(false); return setTimeout(() => tdXarraVa(w), 350); }
  if (d.penc) { const n = td.npc.enc[d.penc] || 0; tdDev.encarrec(d.penc, n >= TD_ENC_FET ? 0 : n); if (tdpMobil()) setDevOpen(false); else setTimeout(tdpPinta, 500); return; }
  if (d.pqui) { if (d.pqui !== cloudWho() && confirm("Canviar de persona i copiar la seua partida del núvol? De l'actual se'n guardarà una còpia.")) cloudSetWho(d.pqui); return; }
  if (d.ppunt != null) { if (confirm("Tornar a este punt? De la partida d'ara se'n guardarà una còpia.")) tdDev.puntVa(+d.ppunt); return; }
  if (d.ppuntno != null) { tdDev.puntFora(+d.ppuntno); return tdpPinta(); }
  if (d.pllig) return tdpPinta();
  if (d.pescriu) { const t = $("dp-valor").value.trim(); let v; try { v = t === "" ? undefined : JSON.parse(t); } catch (e) { return toast(`⚠️ El JSON no està bé: ${e.message}`, "bad"); } if (!tdpF.cami.trim()) return toast("Escriu abans el camí del valor", "bad"); tdpPosa(tdpF.cami, v); tdSave(); tdLoad(); tdpFet(); toast(`Guardat: ${tdpF.cami}`, "good"); return tdpPinta(); } // (es torna a carregar: així passa pels filtres de sempre)
  if (d.pimporta) { try { tdDev.importa($("dp-importa").value.trim()); } catch (e) { toast(`⚠️ ${e.message}`, "bad"); } return; }
  if (d.pwipe) { tdDev.wipe(); tdpPinta(); }
}
function tdpInput(ev) {
  const d = ev.target.dataset; if (d.pq) { tdpF.q = ev.target.value; tdpPinta(); }
  if (d.pf === "cami") tdpF.cami = ev.target.value; if (d.pf === "cq") { tdpF.cq = ev.target.value; tdpPinta(); const i = tdPanell.querySelector('[data-pf="cq"]'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
}
function tdpCanvi(ev) {
  const e = ev.target, d = e.dataset, n = Math.max(0, Math.floor(+e.value) || 0);
  if (d.pnum) { tdpPosa(d.pnum, n); return tdpFet(); }
  if (d.pcr) { const [id, k] = d.pcr.split(":"), o = td.owned[id]; if (!o) return; o[k] = Math.max(1, Math.min(k === "level" ? TD_LEVEL_MAX : TD_STAR_COPIES.length, n)); if (k === "stars") o.copies = Math.max(o.copies || 1, TD_STAR_COPIES[o.stars - 1]); o.level = Math.min(o.level, tdLevelCap(id)); tdpFet(); return tdpPinta(); }
  if (d.pamis) { td.npc.vist[TD_NPCS[d.pamis].trobat] ||= Date.now(); td.npc.amis[d.pamis] = n; tdpFet(); return tdpPinta(); }
  if (d.ptria) { const [k, a] = d.ptria.split("."), v = e.value;
    if (["rar", "pl", "sala"].includes(k)) tdpF[k] = v;
    else if (k === "festa") tdDev.festa(v);
    else if (k === "prim") { const F = { ...tdPrimForca, [a]: v === "" ? undefined : +v }; tdDev.primavera(F.dia ?? null, F.hora ?? null); }
    else if (k === "peca") { td.estacio.nota ||= 1; td.comics.estacio1 ||= 1; if (v) tdNiv(+a).e = +v; else delete td.estacio.niv[a]; tdpFet(); }
    else if (k === "mis") { td.npc.mis[a] = +v; if (+v >= 10) td.npc.viu[a] ||= Date.now(); td.npc.amis[a] = Math.max(td.npc.amis[a] || 0, +v >= 10 && +v < 20 ? 100 : 50); td.npc.vist[TD_NPCS[a].trobat] ||= Date.now(); tdpFet(); }
    else if (k === "enc" || k === "tria") { if (v) td.npc[k][a] = +v; else delete td.npc[k][a]; tdpFet(); }
    return tdpPinta(); }
  if (d.psi) { const [k, a] = d.psi.split("."), on = e.checked;
    if (k === "boost") { td.boost[a] = on; tdpFet(); } else if (k === "god") tdDev.god(on); else if (k === "calm") document.documentElement.classList.toggle("dp-calm", on);
    else if (k === "mon") { const w = TD_WORLDS.find(m => m.id === +a); if (on) td.worlds[a] = { ...(td.worlds[a] || {}), best: w.waves.length, clears: 1 }; else td.worlds[a] = { best: 0, clears: 0 }; tdpFet(); }
    else if (k === "viu") { if (on) td.npc.viu[a] = Date.now(); else delete td.npc.viu[a]; tdpFet(); }
    else if (k === "alt") { tdDev.altre(a === "est" ? { estacio: on ? { niv: { 7: { e: 3 } } } : {} } : a === "npc" ? { npc: on ? { mis: Object.fromEntries(Object.keys(TD_NPCS).map(w => [w, 20])), enc: Object.fromEntries(Object.keys(TD_ENCARRECS).map(q => [q, 90])), tria: {} } : {} } : { [a]: on }); tdpFet(); }
    return tdpPinta(); }
}
function tdDevPanellInit() {
  addEventListener("error", e => { tdpErr.unshift({ t: Date.now(), m: `${e.message} (${String(e.filename || "").split("/").pop()}:${e.lineno})` }); }); addEventListener("unhandledrejection", e => { tdpErr.unshift({ t: Date.now(), m: String(e.reason?.message || e.reason) }); });
  // un botó sempre a mà on no n'hi ha (la nau, el mapa, l'habitació)
  const b = document.createElement("button"); b.id = "dp-boto"; b.textContent = "🛠"; b.title = "Mode desenvolupador (º)"; b.setAttribute("aria-label", "Mode desenvolupador"); b.addEventListener("click", () => setDevOpen(true)); document.body.append(b);
  addEventListener("keydown", ev => { if (tdPanell && (ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") { ev.preventDefault(); tdPanell.querySelector("[data-pq]").focus(); } });
}
