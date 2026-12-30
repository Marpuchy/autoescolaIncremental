// ===== ESTUDI: les missions dels personatges de l'Estació (26/12) =====
// Una missió gran cada cinc cors. La primera, als 5, és la d'arribada: acaba amb un còmic i el personatge es muda a la seua sala. Fins que no es fa,
// l'amistat no passa d'ací (tdAmisSostre). Per a fer-la poden caldre cors amb uns altres (cal) i tindre muntada la sala on viurà (peca).
// Una missió = una llista de passos, i en tocar el personatge es fa el que toca:
//   { lin, o?, tria?, qui? }  una escena (com a dialegs-textos.js; pot ser una funció); o: una tria, com a xarrada.js; tria: amb quin nom es guarda
//                       (td.npc.tria, 1 o 2); qui: si en parlen dos, i llavors cada frase comença per qui la diu
//   { busca, recorda }  has de trobar una cosa (TD_OBJECTES) en una sala; mentrestant et diu recorda
//   { joc, abans? }     un minijoc (jocs-estacio.js); si el deixes a mitges, es torna a provar
//   { comic }           el còmic, i passa al següent
// Partida: td.npc.mis[personatge] = missions fetes × 10 + el pas on estàs; td.npc.viu[personatge] = quan es va mudar.
const TD_MISSIONS = {
  tofol: [{ cor: 5, nom: "La mudança d'un talp", cal: { ona: 3 }, peca: 5, passos: [
    { lin: [["enfadat", "Ja ho sé, ja ho sé. Que vinga a l'estació. M'ho diu tothom. Fins la bústia m'ho diu."], ["preocupat", "I on cave, allà dalt? Eh? En què cave? Tot és ferro! Un talp sense terra és un ratolí gran."], ["trist", "…No és això. És que ma mare va viure ací. Si me'n vaig, qui recordarà que davall d'esta rajola hi havia un taller?"]],
      o: [["Emporta't la terra", 3, "sorpres: Emportar-me la… ¶ pensa: Un sac. Un sac cap en una nau. ¶ content: Un sac de la d'ella!"], ["Ja no hi queda res", -3, "enfadat: Hi queda la terra! ¶ pensa: …La terra. ¶ normal: Un sac. Això sí que cap en una nau."]] },
    { lin: [["normal", "N'hi ha un de fet, a la Sala del bosc. El vaig deixar allí fa anys, darrere de tot, i ja no he tornat a pujar."], ["content", "Porta-me'l. No cal que sigues fi: si se't vessa un poc, millor. Que quede camí."]] },
    { busca: "sac", recorda: ["normal: El sac és a la Sala del bosc. ¶ pensa: Pesa com un remordiment.", "preocupat: Encara no? No el confongues amb un tronc, que a mi m'ha passat."] },
    { lin: [["sorpres", "…Fa olor de casa."], ["normal", "Bé. Prou. Queda un problema: el muntacàrregues de l'estació. El va fer algú amb pressa i les rodes estan totes per terra."], ["content", "Jo et dic com i tu poses les mans. Les meues tremolen. És pel fred, eh? Pel fred."]] },
    { joc: "engranatges", abans: "content: Va, les rodes. Que el muntacàrregues no puja a soles." },
    { comic: "arribatofol" }] }],
  ona: [{ cor: 5, nom: "L'última immersió", cal: { tofol: 3 }, peca: 3, passos: [
    { lin: [["content", "És veritat que des d'allà dalt es veu TOTA l'aigua de colp? Tota?!"], ["normal", "Jo vindria. Clar que vindria. Ara mateix. Ja tinc la pedra i tot."], ["preocupat", "Però… si puge, i algú perd una cosa? I si el que es perd és ALGÚ?"]],
      o: [["Deixem-hi llums", 3, "sorpres: Boies! Boies amb llum! ¶ riu: Que troben elles soles el camí! Com no se m'havia ocorregut?"], ["Ja s'apanyaran", -3, "trist: Això mateix van dir una vegada. ¶ normal: No. Jo hi deixe llums. Boies. Que es vegen de lluny."]] },
    { lin: [["normal", "En fan falta cinc. Als cinc llocs on la corrent porta tot el que es perd."], ["riu", "No els he vistos mai, eh? Els he sentit! S'apaga el fanal, fas un so, i esperes. L'aigua contesta. Vine!"]] },
    { joc: "sonar", abans: "content: Falten boies! Apaga la llum i escolta!" },
    { comic: "arribaona" }] }],
  set: [{ cor: 5, nom: "Ix qui puga", cal: { ona: 4 }, peca: 1, passos: [
    { lin: [["normal", "No puc vindre. Estic de torn."], ["preocupat", "Quan s'acaba? No ho diu. He llegit tot el manual dues vegades. Hi ha com es comença un torn. No hi ha com s'acaba."], ["trist", "Potser és un error d'impremta. Potser no."]],
      o: [["El torn s'ha acabat", 3, "error: Or-or-orde rebuda. ¶ sorpres: Eres superior meu?! ¶ content: No? És igual! Ho has dit molt bé!"], ["Tu sabràs", -3, "trist: Jo no ho sé. Per això pregunte. ¶ normal: …Si trobe a algú que em trobe a mi, contarà com a fi del torn. Ho acabe de posar al manual."]] },
    { lin: [["sorpres", "Però abans una partida! La grossa! A l'amagatall DE VERES!"], ["content", "M'amague tres vegades, cada una més lluny. Si em trobes les tres, vinc amb tu. I si no, també, però plorant."], ["normal", "Primera pista: «On els llibres callen i davall del terra algú remuga»."], ["content", "Compta fins a cent! O fins a set! M'és igual!"]] },
    { busca: "amaga1" }, { busca: "amaga2" }, { busca: "amaga3" },
    { comic: "arribaset" }] }],
  filo: [{ cor: 5, nom: "Un jersei a mitges", cal: { tofol: 3, ona: 3, set: 3 }, peca: 7, passos: [
    { lin: [["normal", "Ai, rei. Jo vindria. Que ací les cames em cruixen i allà dalt deu fer una caloreta…"], ["preocupat", "Però tinc un jersei a mitges. Des d'abans de l'Oblit. I un jersei a mitges no es deixa."]],
      o: [["T'ajude a acabar-lo", 3, "sorpres: Tu? Amb dos mans només? ¶ content: Vine, seu. Jo dic i tu fas. Serem deu."], ["És només un jersei", -3, "enfadat: NOMÉS un jersei, diu! ¶ normal: Seu ahí. Seu, seu. Hui vas a aprendre una cosa."]] },
    { lin: [["normal", "Et dic com va la passada, la mires bé i la fas. Dret i revés, no hi ha res més al món."], ["compta", "I si cau un punt, pas enrere i avant. Sense plorar. Bé, un poquet sí que es pot."]] },
    { joc: "punt", abans: "compta: On ens havíem quedat? Ah, sí. Seu." },
    { lin: [["sorpres", "Acabat! ¶"], ["compta", "Un, dos… huit metres de mànega. Huit. Ai."], ["content", "No és per a tu, fill. És per a la casa. Que es quede abrigadeta, ara que ens n'anem."]] },
    { comic: "arribafilo" }] }],
};
TD_MISSIONS.filo[0].passos[3].lin[0][1] = "Acabat!";
// el que diu quan ja és l'hora però encara falta una cosa: { peca } o un altre personatge. Una vegada al dia, i no gasta xarrada
const TD_MISSIO_FALTA = {
  tofol: { peca: "pensa: Si algun dia feu un taller allà dalt… ¶ enfadat: He dit «si»! No m'atabales!", ona: "normal: Per a vore res des d'allà dalt em caldria un vidre lila. ¶ pensa: Ona en trau, de l'aigua. No la conec prou per a demanar-li'n. Tu sí?" },
  ona: { peca: "content: Quan tingueu una finestra ben gran allà dalt, avisa'm! ¶ riu: Jo sense vore l'aigua no visc!", tofol: "preocupat: El meu fanal no arriba ni a la mitat del fons. ¶ content: Tu que parles amb Tòfol: fes-te'n més amic, que de llums en sap!" },
  set: { peca: "normal: On viuria, jo, a l'estació? ¶ content: M'agradaria un lloc amb porta. Per a dir hola als que entren!", ona: "preocupat: Vull preguntar-li una cosa a Ona i no m'atrevisc. ¶ normal: És de buscar gent. Si tu foreu més amics, li ho preguntaries?" },
  filo: { peca: "content: Quan el sol estiga penjat, avisa'm. ¶ normal: No abans, que una casa sense sol és una nevera amb portes.", tofol: "normal: No pujaré fins que sàpiga que els altres tres mengen bé. ¶ preocupat: Com està Tòfol? No ho saps? Ves a vore'l, va.", ona: "preocupat: I Ona? Fa dies que no em dius res d'ella. ¶ normal: Fes-li companyia, rei, que riu molt per a no plorar.", set: "preocupat: I el xiquet de llanda? Qui juga amb ell? ¶ content: Vés-hi un poc més. Ja em diràs." },
};
// les coses que s'han de trobar: { missio, sala, hit, nom, dibuix, lin (el que passa en trobar-la) }
const TD_OBJECTES = {
  sac: { de: "tofol", sala: "forestal", nom: "Un sac vell", dibuix: () => '<ellipse cx="6" cy="4" rx="46" ry="9" fill="#000" opacity="0.4"/><path d="M-34 2Q-46 -30 -26 -56L22 -58Q44 -28 32 2Q0 10 -34 2Z" fill="#a98a5c"/><path d="M22 -58Q44 -28 32 2Q20 6 6 6Q26 -26 8 -57Z" fill="#8a6e46"/><path d="M-27 -54Q-4 -46 23 -56L32 -76Q18 -70 8 -80Q-4 -70 -16 -80Q-22 -70 -34 -74Z" fill="#bd9e6e"/><path d="M-27 -55Q-2 -47 24 -57" stroke="#6b4a28" stroke-width="5" fill="none"/><path d="M-16 -26q8 -10 16 0t16 0" stroke="#5a3d20" stroke-width="4" fill="none"/><path d="M34 4q10 -8 20 0q-8 8 -20 0Z" fill="#5a3d27"/>', trobat: "🎒 Un sac de terra. Fa olor de bosc i de taller" },
  amaga1: { de: "set", sala: "informatic", nom: "Alguna cosa darrere del pedestal", treu: "set", lin: [["sorpres", "UN! M'has trobat! Era un bon lloc! He dit «bip» fluixet i tot!"], ["normal", "Segona pista: «On tot és verd i l'aigua es queda fora»."], ["content", "No mires cap on me'n vaig! …Estàs mirant!"]] },
  amaga2: { de: "set", sala: "abf", nom: "Alguna cosa entre les algues", treu: "set", lin: [["sorpres", "DOS! Però si anava d'alga! Tenia la mà aixina, d'alga!"], ["preocupat", "Et queda l'última. És la més bona. No la troba ni el fred: «On fora neva, dins hi ha caliu, i algú conta punts penjant del sostre»."]] },
  amaga3: { de: "set", sala: "glf", nom: "Alguna cosa darrere del cavallet", treu: "set", lin: [["sorpres", "…TRES."], ["normal", "M'has trobat les tres. Ningú m'havia trobat les tres. Biel sempre en deixava una per a demà."], ["trist", "Ja no em queda cap lloc on amagar-me."], ["content", "Crec que això és bo. És bo, veritat? Fi del torn. Anem-nos-en a casa. On siga."]] },
};
const TD_OBJ_LLOC = { sac: [585, 775, 0.95], amaga1: [1112, 640, 0.52], amaga2: [1338, 648, 0.52], amaga3: [1330, 640, 0.6] };

// ---------------------------------------------------------------- estat
const tdMisN = w => tdMeu().npc.mis[w] || 0, tdMisFetes = w => Math.floor(tdMisN(w) / 10), tdMisPas = w => tdMisN(w) % 10;
const tdMissio = w => TD_MISSIONS[w]?.[tdMisFetes(w)] || null; // la que toca (o cap, si encara no n'hi ha més de fetes)
const tdAmisSostre = w => { const M = tdMissio(w); return M ? M.cor * TD_COR : TD_AMIS_MAX; };
function tdMissioFalta(w) { const M = tdMissio(w); if (!M) return "cors"; if (tdMisPas(w)) return null; /* (començada, ja no es para) */ if (tdCor(w) < M.cor) return "cors"; if (M.peca && [].concat(M.peca).some(p => tdMeu().estacio.niv[p]?.e !== 3)) return "peca"; if (M.lluny && !tdNpcIdo(M.lluny)) return "ido"; return Object.keys(M.cal || {}).find(q => tdCor(q) < M.cal[q]) || (M.cor === 15 && TD_SEN_VAN.includes(w) ? tdFinalFalta(w) : null); }
const tdMissioPosa = (w, n) => tdNpcFes(N => { N.mis[w] = n; });
const tdMissioAvant = w => tdMissioPosa(w, tdMisN(w) + 1);
const tdMissioBusca = w => { const M = tdMissio(w); return M && !tdMissioFalta(w) ? M.passos[tdMisPas(w)]?.busca || null : null; };
// ---- fer el pas que toca. Torna false si ara no n'hi ha cap
function tdMissioFes(w, seguit = false) { // seguit: ve del pas d'abans, no de tocar-lo
  const falta = tdMissioFalta(w); if (falta === "cors") return false;
  if (falta) { const clau = `falta${w}`, d = tdDiaClau(), N = tdMeu().npc; if (N.dia.d === d && N.dia.n[clau]) return false; tdNpcFes(Q => { tdXarraDia(Q).n[clau] = 1; }); tdDialegObri("xarrada", { qui: [w], nom: "Missió", lin: tdXarraLin(w, [TD_MISSIO_FALTA, TD_MISSIO_FALTA_2, TD_MISSIO_FALTA_3][tdMisFetes(w)][w][falta]) }); return true; }
  const M = tdMissio(w), P = M.passos[tdMisPas(w)], seg = () => { tdMissioAvant(w); setTimeout(() => tdMissioFes(w, true), 60); };
  if (!P) return tdMissioFi(w), true;
  return tdPasFa(P, w, M.nom, seg, seguit);
}
// fer un pas (també els dels encàrrecs: encarrecs.js). seg: el que ve quan està fet. canvi i avis: l'escena canvia algú per a sempre; alFi: en dir-se l'última frase
function tdPasFa(P, w, nom, seg, seguit = false) {
  if (P.lin) { const L = typeof P.lin === "function" ? P.lin() : P.lin, ella = P.qui ? L : L.map(([c, t]) => [w, c, tdXarraElla(w, t)]); let fet = false; const D = { qui: P.qui || [w], nom, lin: ella, canvi: P.canvi, avis: P.avis, despres: () => { if (fet) seg(); } };
    D.ultima = () => { if (!P.o) { fet = true; P.alFi?.(); return; } tdlgTria(P.o.map(([t, p, r], i) => [t, () => { tdlg.D = { ...D, lin: tdXarraLin(w, r), ultima: () => { fet = true; if (P.tria) tdNpcFes(N => { N.tria[P.tria] = i + 1; }); tdXarraPunts(w, p); P.alFi?.(); } }; tdlgLinia(0); }])); };
    tdDialegObri("missio", D); return true; }
  if (P.junts) { let fet = false; tdDialegObri("missio", { qui: [w], nom, lin: tdXarraLin(w, P.junts), ultima: () => tdlgTria([["Hi som els dos", () => { fet = true; tdDialegTanca(); }], ["Encara no", () => tdDialegTanca()]]), despres: () => { if (fet) seg(); } }); return true; }
  if (P.busca) { const R = P.recorda; if (!R) return false; tdDialegObri("xarrada", { qui: [w], nom, lin: tdXarraLin(w, R[Math.floor(Math.random() * R.length)]) }); return true; }
  if (P.joc) { const juga = () => tdMiniObri(P.joc, ok => { if (ok) seg(); }); if (seguit || !P.abans) juga(); else { let fet = false; tdDialegObri("missio", { qui: [w], nom, lin: tdXarraLin(w, P.abans), ultima: () => { fet = true; }, despres: () => { if (fet) setTimeout(juga, 60); } }); } return true; } // (si hi tornes, primer t'ho recorda)
  if (P.comic) { tdComicOpen(P.comic, () => { const ara = Date.now(); tdMeuFes(S => { S.comics[P.comic] ||= ara; }); seg(); }); return true; }
  return false;
}
function tdMissioFi(w) {
  const n = tdMisFetes(w), M = tdMissio(w), ara = Date.now(); tdMissioPosa(w, (n + 1) * 10); tdAmistatPuja(w, TD_PUNTS.missio);
  if (!n && !TD_NPCS[w].tard) { tdNpcFes(N => { N.viu[w] ||= ara; }); const i = tdNpcCasaN(w); if (tdViewingOf) { cloudTdLeave(); cloudVisitBanner(); } // (s'acaba la visita: a l'estació, a casa)
    tdFet("arriba", w); tdSave();
    if (!$("td-lobby").hidden) { $("td-lobby").hidden = true; document.body.classList.remove("td-open"); } tdOpenShip(tdSalaOberta(i) ? `sala${i + 1}` : "control"); toast(`🧳 ${TD_NPCS[w].nom} ja viu a l'estació`, "good"); }
  else if (tdNpcIdo(w)) { tdNpcFes(N => { N.dit[`ido${w}`] ||= ara; }); tdSave(); if (tdViewingOf) { cloudTdLeave(); cloudVisitBanner(); } tdOpenShip(`sala${tdNpcCasaN(w) + 1}`); } // (se n'ha anat: a la seua sala, sense dir res)
  else { tdSave(); if (!$("ship").hidden) tdShipGo(tdShipRoom); toast(`✦ ${M.nom}`, "good"); } // (el que ha canviat a la sala es veu ja)
}
// ---- les coses per trobar, a les sales (les pinta tdNpcSala)
const tdObjCal = k => TD_OBJECTES[k].enc ? tdEncBusca(TD_OBJECTES[k].enc) === k : tdMissioBusca(TD_OBJECTES[k].de) === k; // (ara toca trobar-la)
const tdObjAci = sala => Object.keys(TD_OBJECTES).filter(k => TD_OBJECTES[k].sala === sala && tdObjCal(k) && typeof TD_ESTACIO_ART !== "undefined");
function tdObjDibuix(k, gent) { const O = TD_OBJECTES[k], [x, y, s] = TD_OBJ_LLOC[k]; // gent: el que hi ha dins, si s'hi amaga algú (en un diàleg, dialegs.js)
  const d = O.treu ? gent ? gent : `<g class="npc-guaita"><svg x="-120" y="-256" width="240" height="256" viewBox="0 0 240 256">${tdNpcDins(O.treu, "obri")}</svg></g>` : O.dibuix();
  const tapa = { amaga1: '<path d="M1139 480H1500V760H1139Z"/>', amaga2: '<path d="M1100 380H1376V660H1100Z"/>', amaga3: '<path d="M1100 380H1396V646H1100Z"/>' }[k];
  return `${tapa ? `<clipPath id="obj-${k}">${k === "amaga1" ? '<path d="M900 300H1139V760H900Z"/>' : tapa}</clipPath><g class="npc-sala" clip-path="url(#obj-${k})">` : '<g class="npc-sala">'}<g class="obj-${k}" transform="translate(${x} ${y}) scale(${s})">${d}</g></g>`; }
function tdObjSvg(sala) { return tdObjAci(sala).map(k => { const O = TD_OBJECTES[k], [x, y] = TD_OBJ_LLOC[k];
  return `${tdObjDibuix(k)}<rect class="hub-hit" data-td="obj:${k}" tabindex="0" role="button" aria-label="${O.nom}" x="${x - 75}" y="${y - (O.treu ? 150 : 90)}" width="150" height="${O.treu ? 155 : 105}" fill="transparent"></rect>`; }).join(""); }
function tdObjToca(k) {
  const O = TD_OBJECTES[k]; if (tdlg || !tdObjCal(k)) return; if (O.enc) return tdEncTroba(k);
  const seg = () => { tdMissioAvant(O.de); if ($("ship").hidden) tdRenderLobby(); else tdShipGo(tdShipRoom); };
  if (!O.lin) { seg(); toast(O.trobat, "good"); return; }
  let fet = false; tdDialegObri("missio", { qui: [O.de], obj: k, nom: "T'he trobat", lin: O.lin.map(l => [O.de, ...l]), ultima: () => { fet = true; }, despres: () => { if (!fet) return; seg(); const P = tdMissio(O.de)?.passos[tdMisPas(O.de)]; if (P && !P.busca) setTimeout(() => tdMissioFes(O.de), 200); } });
}

// ---------------------------------------------------------------- a l'estació: cada u, a la seua sala
// (Marc, 26/12: que estiguen on té sentit, i no enmig de la sala.) Tòfol, darrere del banc de treball; Set, a la porta de la nau, rebent; Ona, al
// telescopi; Filomena, al banc del mirador, al seu racó (Marc, 28/12). x, peus, alçària (i si penja del sostre)
const TD_NPC_CASA = { set: [402, 690, 226], ona: [1312, 800, 236], tofol: [480, 682, 256], filo: [412, 772, 236] };
let tdBancId = 0; const tdBanc = () => `<clipPath id="npc-banc${++tdBancId}"><path d="M0 -900H1600V614H0Z"/></clipPath>`; // (de Tòfol, darrere del banc, només se'n veu el que passa de la taula; un id per dibuix: amb la sala amagada, el d'ella no val)
// en les converses: on es posa qui ve de visita (a la sala de qui), i on es posa l'amo si no pot quedar-se al seu lloc (Filomena baixa pel fil; quan
// hi ha un canvi per a sempre, se'ls ha de vore sencers)
const TD_NPC_VISITA = { set: [640, 790, 250], ona: [962, 806, 250], tofol: [782, 830, 250], filo: [930, 820, 250] };
const TD_NPC_CANVI = { tofol: [600, 850, 250] }; // (ix de darrere del banc, que si no el canvi no es veuria)
// algú al seu lloc: el fil o l'ombra, i el banc si hi és darrere
function tdNpcAlLloc(w, [x, y, h, penja], dibuix) {
  const banc = w === "tofol" && y === TD_NPC_CASA.tofol[1], g = `<g class="npc-casa">${penja ? `<path d="M${x} -900V${y - h + 14}" stroke="#f4e6d0" stroke-width="3"/>` : banc || y === TD_NPC_CASA.filo[1] ? "" : `<ellipse cx="${x}" cy="${y - 4}" rx="${h * 0.32}" ry="12" fill="#000" opacity="0.35"/>`}<g class="${penja ? "npc-sura" : "npc-viu"}">${dibuix}</g></g>`;
  return banc ? `${tdBanc()}<g clip-path="url(#npc-banc${tdBancId})">${g}</g>` : g;
}
const tdNpcCasa = i => [...tdFinalsSala(i), ...(typeof TD_ESTACIO_ART === "undefined" ? [] : (TD_ESTACIO[i].viu || []).filter(tdNpcViu).flatMap(tdNpcCasaDe)), ...tdBagaCistell(i)];
function tdNpcCasaDe(w) {
  const [x, y, h, penja] = TD_NPC_CASA[w], a = h * 240 / 256;
  const R = tdNpcIdo(w) && TD_RECORDS[w], F = [{ svg: tdCasaCanvis(w) + tdEncCasa(w) }]; if (R) return [...F, { spot: `record:${w}`, title: R.title, hit: R.hit, svg: R.svg() }];
  return [...F, { spot: `npc:${w}`, title: TD_NPCS[w].nom, hit: [x - a / 2 + 20, y - h, a - 40, w === "tofol" ? 602 - y + h : h], svg: tdNpcAlLloc(w, TD_NPC_CASA[w], `<svg data-viu="${w}" x="${x - a / 2}" y="${y - h}" width="${a}" height="${h}" viewBox="0 0 240 256">${tdNpcDins(w, "fora")}</svg>`) + (tdTeCosa(w) ? `<g transform="translate(${x + a * 0.36} ${y - h * 0.94})"><g class="npc-sura"><path d="M0 26L-9 14H9Z" fill="#ffc23f"/><circle r="18" fill="#ffc23f" stroke="#2a1b0c" stroke-width="3"/><path d="M0 -10V3" stroke="#2a1b0c" stroke-width="6" stroke-linecap="round"/><circle cy="11" r="3.6" fill="#2a1b0c"/></g></g>` : "") }];
}
