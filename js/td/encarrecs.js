// ===== ESTUDI: els encàrrecs dels personatges de l'Estació (26/12) =====
// Missions curtes, quasi sempre entre dos. Cada una ix a uns cors (Marc, 26/12) i, en acabar, alguna cosa canvia per a sempre i ho veieu els dos. Donen
// amistat amb els que hi ixen. Els passos són com els de missions.js (tdPasFa), i a més cada un diu amb qui es fa:
//   amb      a qui has de tocar      dema   no es pot fer el mateix dia que el pas d'abans (mentrestant diu espera)
//   busca    una cosa de TD_OBJECTES (amb enc: l'encàrrec; i joc, si en trobar-la s'ha de jugar)
// sala: només per a qui juga en eixa sala base ("forestal" o "informatic"). Partida: td.npc.enc[id] = pas on estàs, o 90 si està fet.
const TD_ENC_FET = 90, TD_ENC_PUNTS = 6;
const TD_ENCARRECS = {
  sabata: { nom: "L'altra sabata", cor: { ona: 6, tofol: 6 }, passos: [
    { amb: "ona", lin: [["riu", "Mira! La sabata! La d'una sola!"], ["normal", "Fa temps que la guarde. Lluenta, sense un bony. Ningú l'ha caminada mai, esta sabata."], ["preocupat", "I si l'altra també està sola? Ací baix, ho notaria. M'ajudes a escoltar?"]] },
    { amb: "ona", joc: "sabata", abans: "content: Va, apaga la llum! Que les sabates fan un so molt baixet!" },
    { amb: "ona", lin: [["sorpres", "La tenim! És igual! …És massa igual."], ["preocupat", "Són les dues del peu esquerre. Qui té dos peus esquerres?!"], ["normal", "Tòfol en sabrà. Ell mira les coses de prop. Porta-li-les, va!"]] },
    { amb: "tofol", lin: [["enfadat", "Sabates? Soc rellotger, no sabater!"], ["pensa", "…A vore. Deixa'm la lupa. No fa olor de peu. Fa olor de vernís."], ["sorpres", "I per dins la marca no és redona: és quadrada! Això no ho ha dut cap persona."], ["normal", "Busca alguna cosa de fusta que patisca pel terra. Jo miraria on viu la que patix per tot."]] },
    { amb: "ona", busca: "cadira", recorda: ["normal: Una cosa de fusta que patix pel terra… ¶ riu: Un vaixell? No! Un vaixell no té terra!", "preocupat: Tòfol ha dit «on viu la que patix per tot». ¶ content: Eixa és Filomena! La seua cabanya!"] },
    { amb: "ona", qui: ["ona", "tofol"], lin: [["ona", "sorpres", "Una cadira?! Les sabates eren d'una CADIRA?", "content"], ["tofol", "content", "Perquè no ratllara el terra. Això no és un desastre: això és una persona fina.", "riu"], ["ona", "trist", "I ha estat tots estos anys amb els peus gelats, esperant-les.", "preocupat"], ["ona", "content", "Ja està. Una cosa menys per tornar. Seu, Tòfol! Que té sabates i tot!", "sorpres"]], avis: "La cadira es queda al mirador, ben calçada" }] },
  cactus: { nom: "El cactus", cor: { set: 7 }, passos: [
    { amb: "set", lin: [["content", "He demanat una planta! Mira! És un cactus!"], ["preocupat", "L'última vegada el vaig abraçar de colp. Va perdre quatre punxes, i jo, pintura."], ["normal", "El manual diu: «Pas 1: que et conega». Tu vigiles que no m'emocione. Val?"]],
      o: [["Hui, només mirar-lo", 3, "normal: Només mirar. ¶ content: Hola, cactus! …Això no era tocar, era saludar."], ["Un ditet, va", 1, "sorpres: Un ditet! ¶ trist: Ai. ¶ normal: Demà, només mirar."]] },
    { amb: "set", dema: true, espera: ["preocupat: Encara és hui. ¶ normal: El manual diu que les plantes van per dies. Demà!", "content: L'he mirat tres-centes vegades. No s'ha mogut. ¶ normal: Demà, el pas 2."], lin: [["content", "Pas 2: un dit. Un i prou!"], ["normal", "…M'ha punxat fluixet. Crec que ha sigut sense voler."], ["preocupat", "Com ho fan les persones? Quan algú punxa i el vols igual?"]],
      o: [["Van a poc a poc", 3, "normal: A poc a poc. ¶ content: Jo sé anar a poc a poc! Mira! ¶ normal: …Això era a poc a poc."], ["Es posen guants", 2, "sorpres: Guants! ¶ content: O alguna cosa tova! I sé qui en fa, de coses toves!"]] },
    { amb: "filo", lin: [["sorpres", "Que vols què? Pompons? Per a un cactus?"], ["compta", "Un per punxa… Trenta-dos, trenta-tres… Té. I dos de més, que sempre se'n perden."], ["content", "Digues-li al xiquet que no l'estrenya. Que és menut però té caràcter. El cactus, dic."]] },
    { amb: "set", dema: true, espera: ["sorpres: Trenta-tres pompons! ¶ content: En pose un cada mitja hora. Demà estaran tots!"], lin: [["content", "Pas 3! Ja té tots els pompons posats! Ara va de veres."], ["preocupat", "Preparat. Ell també. Ho he notat."], ["content", "…"], ["sorpres", "No s'ha trencat res! Ni ell ni jo!"], ["content", "Es quedarà ací, a la porta. Així serem dos els que diguem hola."]], avis: "El cactus es queda al moll, amb pompons" }] },
  coll: { nom: "Mig dit de coll", cor: { set: 8, tofol: 7 }, passos: [
    { amb: "tofol", lin: [["pensa", "He vist passar el xiquet de llanda. Ha saludat la porta, el banc i un pal. A mi, no."], ["normal", "No és mala educació. És la gorra: li tapa mitja pantalla."], ["preocupat", "Amb mig dit més de coll ja ho voria tot. Però això és obrir-lo. Ves i pregunta-li si vol, que jo això no ho faig sense permís."]] },
    { amb: "set", lin: [["sorpres", "Més alt?! Jo?!"], ["preocupat", "I si Biel torna i no em coneix? Ell em va posar la gorra. Deia que ja creixeria."]],
      o: [["Et coneixerà pel hola", 3, "content: Pel hola! ¶ sorpres: Clar! Ningú diu hola tantes vegades com jo! ¶ content: Digues-li que sí!"], ["Deia que creixeries", 3, "sorpres: …Ho va dir ell. ¶ content: Llavors no és un canvi. És un retard! Digues-li que sí!"]] },
    { amb: "tofol", joc: "collet", abans: "normal: Ha dit que sí? Bé. Doncs les rodes del coll, i sense esternudar." },
    { amb: "tofol", qui: ["tofol", "set"], canvi: "collet", avis: "Ara Set és mig dit més alt. I ho veu tot", lin: [["tofol", "normal", "Ja està. Alça el cap. A poc a poc.", "preocupat"], ["set", "sorpres", "Hi ha SOSTRE!", "content"], ["set", "content", "I tu tens ulleres! I nas! Sempre has tingut nas?", "sorpres"], ["tofol", "content", "…Des de fa una temporada, sí.", "content"]] }] },
  jersei: { nom: "Una cosa sense amo", cor: { filo: 8, ona: 9 }, passos: [
    { amb: "filo", lin: [["normal", "La xiqueta de l'aigua ho torna tot. T'has fixat? No té res seu. Ni una cullera."], ["trist", "Això no és ser bona: això és tindre la maleta feta."], ["content", "Li faré un jersei. Pregunta-li el color, com qui no vol la cosa. I no digues que és per a ella!"]] },
    { amb: "ona", lin: [["normal", "Quin color m'agrada? A mi? Per a què?"], ["preocupat", "No m'ho havien preguntat mai. Sempre pregunte jo. De quin color era, si tenia botons…"]], tria: "colorona",
      o: [["El groc del fanal?", 3, "sorpres: El groc! Sí! El que es veu de lluny! ¶ riu: Ho apunte! Tinc un color!"], ["El verd de les algues?", 3, "sorpres: El verd! El d'amagar-s'hi i fer la sesta! ¶ riu: Ho apunte! Tinc un color!"]] },
    { amb: "filo", joc: "punt2", abans: "content: Ja tenim color? Doncs seu, que açò porta mànega llarga." },
    { amb: "ona", qui: ["ona", "filo"], canvi: "jersei", avis: "Ara Ona porta un jersei. I no l'ha de tornar", lin: [["ona", "content", "Un jersei! Molt bonic! De qui és? On l'has perdut?", "content"], ["filo", "normal", "No l'ha perdut ningú.", "sorpres"], ["ona", "preocupat", "Però… llavors, a qui li'l torne?", "content"], ["filo", "content", "A ningú, bonica. És teu. Posa-te'l, que et refredaràs.", "trist"], ["ona", "sorpres", "Meu. …Meu? I si em cau a l'aigua?", "content"], ["filo", "compta", "Doncs el busques. Que d'això en saps, no?", "riu"]] }] },
  ulleres: { nom: "Ulleres per a qui fa ulleres", cor: { tofol: 11, ona: 11 }, passos: [
    { amb: "ona", lin: [["preocupat", "Hui Tòfol m'ha dit bon dia. A mi no: al meu barret. El barret estava penjat."], ["normal", "Fa ulleres per a tots i ell no s'hi veu. Diu que sí. No s'hi veu."], ["content", "He trobat dos vidres al fons, de mar, polits de molts anys. Porta-li'ls! Que no diga que no té vidre!"]] },
    { amb: "tofol", lin: [["enfadat", "Jo hi veig perfectament! Tu eres… tu, i això d'ací és una làmpada."], ["preocupat", "És Ona? …Ah."], ["trist", "Si me les faig, voré el que he fet malament tots estos anys. Tu ho faries?"]],
      o: [["I també el que has fet bé", 3, "sorpres: …D'això no me'n recordava. ¶ content: Va. Les lents. Però tu les gires, que jo no hi veig."], ["Jo t'ajude", 2, "normal: Bé. Tu gires i jo dic quan. ¶ enfadat: I si dic «ara», és ara!"]] },
    { amb: "tofol", joc: "enfocar", abans: "normal: Va, les lents. Tu gires." },
    { amb: "tofol", qui: ["tofol", "ona"], canvi: "ulleres", avis: "Ara Tòfol té ulleres seues. I et veu", lin: [["tofol", "sorpres", "Ona. Tens… bigots.", "sorpres"], ["ona", "riu", "Des de sempre!", "sorpres"], ["tofol", "pensa", "I tu. Deixa'm que et mire. Tots estos anys fent-me una idea de com eres.", "content"], ["tofol", "content", "M'havia quedat curt.", "content"], ["ona", "content", "Plora! Està plorant!", "content"], ["tofol", "enfadat", "És el vidre! És nou i pica!", "riu"]] }] },
  flor: { nom: "La flor roja", cor: { filo: 11 }, sala: "forestal", passos: [
    { amb: "filo", lin: [["trist", "Hui he agafat el cabdell roig i m'ha cabut dins de la mà. Tancada."], ["normal", "Tu que entens de bosc, reina. La flor del color creixia prop de casa, davall de la neu. Menudeta. Només n'hi ha una entre moltes."], ["content", "No l'arranques, eh? Les llavors i prou. Que una flor arrancada és una flor que ja no fa jerseis."]] },
    { amb: "filo", busca: "clot", recorda: ["normal: Prop de la cabanya, a la taigà. ¶ content: On la neu s'afona un poc, és que davall hi ha vida.", "compta: Una, dos, tres… blanques. La roja és la que et mira."] },
    { amb: "filo", lin: [["sorpres", "Ai. Ai, reina. Que és ella."], ["trist", "Ma mare la posava en un got, damunt de la taula. I jo li deia: mare, que es morirà. I ella: no, que ja n'he guardat les llavors."], ["content", "Ara en tindrem sempre. Encara que un dia no estiga jo per a regar-les, eh? És un dir. Un dir!"]], avis: "La flor roja creix a la sala del sol" }] },
  // les tres de només Marc (27/12)
  manual: { nom: "La pàgina que falta", cor: { set: 9 }, sala: "informatic", passos: [
    { amb: "set", lin: [["preocupat", "El manual té tres-centes dotze pàgines. En falta una. La 214."], ["normal", "A l'índex diu: «Com s'acaba un torn». Per això no el sabia acabar! No era culpa meua!"], ["content", "Tu saps escriure instruccions per a gent com jo. Bé, com jo no n'hi ha. M'ajudes a fer-la nova?"]] },
    { amb: "set", joc: "manual", abans: "normal: Tu poses les instruccions en orde i jo les faig. Totes. Encara que estiguen malament." },
    { amb: "set", lin: [["normal", "«Pàgina 214. Mira si queda algú. Digues bona nit. Apaga els llums. Seu. Prou per hui.»"], ["sorpres", "És curta! La d'obrir una porta en té nou, de pàgines!"], ["preocupat", "I si un dia ho faig i no m'ix bé?"]],
      o: [["Tornes a la pàgina 1", 3, "content: La pàgina 1 diu «Hola». ¶ sorpres: …És veritat! Sempre es pot tornar a dir hola!"], ["Em crides i la reescrivim", 3, "sorpres: Es pot reescriure?! ¶ content: Un manual que es pot reescriure. No ho pose per escrit perquè no em crega ningú."]], avis: "El manual es queda al moll, sencer" }] },
  llum: { nom: "La llum del taller", cor: { tofol: 9 }, sala: "informatic", passos: [
    { amb: "tofol", lin: [["enfadat", "Qui ha posat eixa llum al sostre? Em fa mal fins i tot d'esquena!"], ["pensa", "A baix treballava amb el foc i prou. Però ací he confós un cargol amb una llentilla. I la llentilla, amb un altre cargol."], ["normal", "En vull una de menuda, meua, que caiga just ací. Tu que entens de cables. Jo si toque un cable, el cable guanya."]],
      tria: "llumtaller", o: [["Groga, com el foc", 3, "content: Com el foc, però que no crema els plànols. ¶ pensa: Se n'han cremat dos. Tres."], ["Verda, com una lluerna", 3, "sorpres: Verda? ¶ pensa: Davall de l'alzina n'hi havia, de lluernes. ¶ content: Verda. Sí."]] },
    { amb: "tofol", joc: "cables", abans: "preocupat: Els cables. Jo em pose ací, darrere d'una cosa de fusta." },
    { amb: "tofol", lin: [["preocupat", "Encén-la. A poc a poc. Espera, que tanque un ull."], ["sorpres", "…Ah."], ["content", "Cau just on treballe i ni un pam més enllà. I no fa soroll. La del sostre feia «mmmm» i ningú em creia."], ["normal", "Ara ja no tinc excusa per a acabar tard. Bé: en buscaré una altra."]], avis: "La llum es queda damunt del banc de Tòfol" }] },
  senyal: { nom: "Una veu entre el soroll", cor: { set: 11, ona: 11 }, sala: "informatic", passos: [
    { amb: "ona", lin: [["sorpres", "Els papers de la caixa! Els he acostat a l'orella i un fa «xxxx»!"], ["normal", "Té un filet dins, com un cabell. Tòfol diu que és una cinta de so. Que hi ha una veu, però que està plena de mar."], ["preocupat", "Jo trobe coses al fons de l'aigua, no al fons del soroll. Això ho saps fer tu. Porta-li-ho a Set, que és seu."]] },
    { amb: "set", lin: [["sorpres", "És una gravació? D'ell?"], ["preocupat", "Tinc un filtre de soroll, però és de fàbrica. Ho lleva tot. També les veus."], ["normal", "Fes-ho tu a mà. Jo em quede al costat. Si em pose a comptar, no em faces cas."]],
      o: [["Compta amb mi", 3, "content: Un. ¶ normal: Dos. ¶ content: Fa menys por si és a mitges."], ["No et mogues d'ací", 2, "normal: No em moc. ¶ content: En no moure'm soc molt bo."]] },
    { amb: "set", joc: "senyal", abans: "preocupat: La cinta encara fa «xxxx». ¶ normal: Quan vulgues. Jo estic ací." },
    { amb: "set", qui: ["set", "ona"], lin: [["set", "sorpres", "Ha dit «cadira». I «porta». I «vela».", "sorpres"], ["ona", "sorpres", "I de fons hi ha ones! I una campana! Eixa campana la conec: és la del moll vell!", "content"], ["set", "preocupat", "Llavors ja sé on és. …Puc no anar-hi encara?", "preocupat"], ["ona", "content", "Clar. Jo quan trobe una cosa, primer me la mire una estona. No fuig.", "normal"], ["set", "content", "L'apunte al mapa. Amb una llumeta. Així, quan em pose a mirar, ja no mire a tot arreu.", "content"]], avis: "La ràdio del moll guarda el senyal" }] },
  sopar: { nom: "El sopar", cor: { filo: 12, tofol: 12, ona: 12, set: 12 }, passos: [
    { amb: "filo", lin: [["compta", "Un, dos, tres, quatre, i vosaltres dos. Sis. I mai hem segut tots a la mateixa taula."], ["enfadat", "Cadascú menja a la seua sala, com si això fora una pensió!"], ["content", "Hui sopem junts. Jo cuine i tu preguntes. Que cada u et diga què li agrada, i recorda-ho bé!"]] },
    { amb: "tofol", lin: [["pensa", "Sopar? Tots? Amb soroll?"], ["normal", "…Caldo. Ben calent, que m'entele les ulleres. Arrels dins, tallades grosses. I pa, per a no parlar."], ["content", "Bé. Un poc sí que en parlaré."]] },
    { amb: "ona", lin: [["riu", "Musclos! Musclos! Que s'han d'obrir, i cada un és una sorpresa!"], ["content", "Amb algues per damunt i una llima. La llima és perquè em fa fer una cara. Mira: aixina!"]] },
    { amb: "set", lin: [["normal", "Jo no menge. No tinc per on."], ["content", "Però vull un got! Buit! Per a fer xin-xin! I una palleta, que és elegant."], ["sorpres", "I un raget d'oli. Per al coll. Que això no és menjar, és salut."]] },
    { amb: "filo", joc: "cuina", abans: "compta: Ja ho saps tot? Jo, farinetes amb mel i una poma rostida, que tinc quatre dents. Va, davantal!" },
    { amb: "filo", comic: "sopar" }] },
};
const TD_ENC_ON = { ona: "al mirador", tofol: "al taller", set: "al moll", filo: "al mirador" };

// ---------------------------------------------------------------- estat
const tdEncN = id => tdMeu().npc.enc[id] || 0, tdEncMeu = id => tdEncN(id) >= TD_ENC_FET;
const tdEncFet = id => tdEncMeu(id) || Number(tdShareOther?.data?.npc?.enc?.[id]) >= TD_ENC_FET; // (fet per qualsevol dels dos: el que canvia, ho veieu els dos)
const tdEncPot = id => { const E = TD_ENCARRECS[id]; return !tdEncMeu(id) && (!E.sala || E.sala === tdA2Room()) && (tdEncN(id) > 0 || Object.keys(E.cor).every(w => tdNpcViu(w) && tdCor(w) >= E.cor[w])) && !Object.keys(E.cor).some(tdNpcIdo); };
const tdEncPas = id => tdEncPot(id) ? TD_ENCARRECS[id].passos[tdEncN(id)] : null;
const tdEncBusca = id => tdEncPas(id)?.busca || null;
const tdEncDema = (id, P) => P.dema && tdMeu().npc.dit[`enc${id}`] && tdDiaClau(new Date(tdMeu().npc.dit[`enc${id}`])) === tdDiaClau(); // (encara és el mateix dia)
// l'encàrrec que toca amb un personatge: primer, els que ja estan començats
const tdEncAra = w => Object.keys(TD_ENCARRECS).filter(id => tdEncPas(id)?.amb === w).sort((a, b) => (tdEncN(b) > 0) - (tdEncN(a) > 0) || (!!tdEncDema(a, tdEncPas(a))) - (!!tdEncDema(b, tdEncPas(b))))[0] || null;
// té alguna cosa per a tu: una missió gran a punt o un encàrrec (el senyal damunt del cap)
const tdTeCosa = w => { if (tdFusAvis(w)) return true; const M = tdMissio(w), id = tdEncAra(w), P = id && tdEncPas(id); return !!(M && !tdMissioFalta(w) && !M.passos[tdMisPas(w)]?.busca) || !!(P && !P.busca && !tdEncDema(id, P)); };
function tdEncAvant(id) {
  const n = tdEncN(id) + 1, E = TD_ENCARRECS[id], ara = Date.now(), fi = n >= E.passos.length;
  tdNpcFes(N => { N.enc[id] = fi ? TD_ENC_FET : n; N.dit[`enc${id}`] = ara; }); if (!fi) return;
  for (const w of Object.keys(E.cor)) tdAmistatPuja(w, TD_ENC_PUNTS); tdSave();
}
// fer el pas que toca amb un personatge. Torna false si no en té cap
function tdEncFes(w, id = tdEncAra(w), seguit = false) {
  if (!id) return w === (tdNpcIdo("filo") ? "ona" : "filo") && tdSopem(); const E = TD_ENCARRECS[id], P = tdEncPas(id); if (!P || P.amb !== w) return false;
  if (tdEncDema(id, P)) { const clau = `espera${id}`, d = tdDiaClau(), N = tdMeu().npc; if (N.dia.d === d && N.dia.n[clau]) return false; tdNpcFes(Q => { tdXarraDia(Q).n[clau] = 1; }); tdDialegObri("xarrada", { qui: [w], nom: E.nom, lin: tdXarraLin(w, P.espera[Math.floor(Math.random() * P.espera.length)]) }); return true; } // (una vegada al dia; després, xarreu normal)
  const ultim = tdEncN(id) === E.passos.length - 1, Q = ultim && P.lin ? { ...P, alFi: () => tdEncAvant(id) } : P; // (l'últim compta quan s'ha dit l'última frase: el canvi ja es veu)
  return tdPasFa(Q, w, E.nom, () => {
    if (!(ultim && P.lin)) tdEncAvant(id);
    if (tdEncMeu(id)) { if (!$("ship").hidden) tdShipGo(tdShipRoom); return toast(`✦ ${P.avis || E.nom}`, "good"); }
    const S = tdEncPas(id); if (S.amb === w && !S.busca && !tdEncDema(id, S)) return setTimeout(() => tdEncFes(w, id, true), 60);
    if (!$("ship").hidden) tdShipGo(tdShipRoom); toast(`🧭 ${tdEncToca(id)}`, "");
  }, seguit);
}
// (els dies de festa, una vegada fet el primer sopar, es pot tornar a sopar tots junts)
function tdSopem() { const falta = TD_SEN_VAN.filter(tdNpcIdo), qui = falta.includes("filo") ? "ona" : "filo";
  const clau = `sopar${tdDiaClau()}`.replaceAll("-", ""); if (!tdEncMeu("sopar") || !tdFestes().length || tdMeu().npc.dit[clau]) return false; let va = false;
  tdDialegObri("xarrada", { qui: [qui], nom: "El sopar", lin: tdXarraLin(qui, qui === "ona" ? "content: Hui és festa, i en les festes se sopa junts! ¶ normal: He posat els plats de sempre. Tots. ¶ content: Seiem?" : falta.length ? "content: Hui és festa, i en les festes se sopa junts. ¶ compta: Un, dos… I el plat del xiquet, que està lluny però és seu. Seiem?" : "content: Hui és festa, i en les festes se sopa junts. ¶ compta: Un, dos, tres… Hi som tots. Seiem?"), despres: () => { if (va && !falta.length) tdComicOpen("sopar", () => {}, tdDiaClau()); },
    ultima: () => tdlgTria([["Seiem!", () => { va = true; tdNpcFes(N => { N.dit[clau] = Date.now(); }); for (const q of Object.keys(TD_NPCS)) if (!tdNpcIdo(q)) tdAmistatPuja(q, 2); tdDialegTanca(); }], ["Després", () => tdDialegTanca()]]) });
  return true;
}
function tdEncTroba(k) { // tocar una cosa que es busca, a una sala
  const O = TD_OBJECTES[k], id = O.enc, w = O.de, fi = () => { tdEncAvant(id); tdRenderLobby(); toast(`${O.trobat}. ${tdEncToca(id)}`, "good"); };
  if (O.joc) tdMiniObri(O.joc, ok => { if (ok) fi(); }); else fi();
}
// el que has de fer ara, en una frase
const tdEncToca = id => { const P = tdEncPas(id), w = P?.amb; return !P ? "" : P.busca ? TD_OBJECTES[P.busca].pista : tdEncDema(id, P) ? `Torna demà amb ${TD_NPCS[w].nom}` : `Parla amb ${TD_NPCS[w].nom}, ${TD_ENC_ON[w]}`; };
// al registre de Set: els encàrrecs a mitges i els fets
function tdEncLlista() {
  const K = Object.keys(TD_ENCARRECS), ob = K.filter(id => tdEncPot(id) && tdEncN(id) > 0), nous = K.filter(id => tdEncPot(id) && !tdEncN(id)), fets = K.filter(id => tdEncMeu(id) && Object.keys(TD_ENCARRECS[id].cor).every(tdNpcConegut)); if (!ob.length && !nous.length && !fets.length) return "";
  const fila = (id, i, t) => `<div class="tde-fila"><span aria-hidden="true">${i}</span><b>${TD_ENCARRECS[id].nom}</b><small>${t}</small></div>`;
  return `<h4 class="tde-enct">Encàrrecs</h4><div class="tde-llista">${ob.map(id => fila(id, "🧭", tdEncToca(id))).join("")}${nous.map(id => `<div class="tde-fila"><span aria-hidden="true">❗</span><b>${TD_NPCS[TD_ENCARRECS[id].passos[0].amb].nom} et vol dir una cosa</b><small>${TD_ENC_ON[TD_ENCARRECS[id].passos[0].amb].replace(/^./, c => c.toUpperCase())}</small></div>`).join("")}${fets.map(id => fila(id, "✦", "Fet")).join("")}</div>`;
}

// ---------------------------------------------------------------- les coses que s'han de trobar
const TD_CADIRA = sab => `<path d="M-24 0V-46M24 0V-46M-15 -8V-46M33 -8V-46" stroke="#7a5230" stroke-width="7" stroke-linecap="round"/><path d="M-30 -52L-18 -62H38L30 -52V-44H-30Z" fill="#a8743f"/><path d="M-30 -52H30V-44H-30Z" fill="#8a5a30"/><path d="M-17 -60V-118M36 -60V-118" stroke="#8a5a30" stroke-width="7" stroke-linecap="round"/><path d="M-20 -118H39V-102H-20ZM-17 -90H36V-80H-17Z" fill="#a8743f"/>${sab ? [-24, 24].map(x => `<path d="M${x - 7} -13H${x + 8}V-7Q${x + 22} -6 ${x + 22} 3H${x - 7}Z" fill="#c9483a" stroke="#5a1a14" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x + 1} -7h8" stroke="#ffe0c8" stroke-width="2.5"/>`).join("") : ""}`;
Object.assign(TD_OBJECTES, {
  cadira: { de: "ona", enc: "sabata", sala: "glf", nom: "Una cadira de fusta", pista: "Busca alguna cosa de fusta a la cabanya de la taigà", trobat: "👞 Li entren! Totes dues", dibuix: () => `<ellipse cx="6" cy="3" rx="48" ry="8" fill="#000" opacity="0.4"/>${TD_CADIRA(false)}` },
  clot: { de: "filo", enc: "flor", joc: "flor", sala: "glf", nom: "Un clot a la neu", pista: "Busca on la neu s'afona, a la cabanya de la taigà", trobat: "🌺 Les llavors de la flor roja", dibuix: () => '<path d="M-72 4Q-50 -26 -14 -20Q10 -36 40 -18Q70 -14 76 4Q30 16 -72 4Z" fill="#e8f4fa"/><ellipse cx="4" cy="-3" rx="40" ry="9" fill="#a8c8dc"/><path d="M4 -4Q0 -22 8 -34M8 -34q-14 -2 -16 -12q14 -2 16 12q4 -14 16 -12q0 12 -16 12" stroke="#5a9a4a" stroke-width="3.5" fill="#7cc060"/>' },
});
Object.assign(TD_OBJ_LLOC, { cadira: [700, 838, 1], clot: [760, 850, 1] });

// ---------------------------------------------------------------- el que canvia per a sempre: la roba (tdNpcSvg) i les sales (tdNpcCasa)
const TD_ROBA = {
  collet: { w: "set", fes: A => { const i = A.cos.indexOf('<path d="M62 52Q62 40'), j = A.cos.indexOf('<path d="M80 126Q74 116'), g = A.cos.indexOf('<path d="M58 44Q56 18'), cap = A.cos.slice(g, j);
    return { ...A, cos: A.cos.slice(0, i).replace("M106 108h28v16h-28Z", "M106 98h28v26h-28Z").replace("M106 113h28M106 118h28", "M106 108h28M106 113h28M106 118h28") + `<g transform="translate(0 -6)">${A.cos.slice(i, g)}<g transform="translate(0 -3)">${cap}</g></g>` + A.cos.slice(j) }; } },
  jersei: { w: "ona", fes: A => { const [a, b, c] = tdTria("colorona") === 2 ? ["#5f9a5a", "#3f7440", "#d8ecb0"] : ["#e8b83a", "#b8861f", "#fff3c0"]; let cos = A.cos;
    cos = cos.replace('<path d="M72 160Q66 196 98 204" stroke="#6d442c"', `<path d="M72 160Q66 196 98 204" stroke="${a}"`).replace('<path d="M168 160Q176 196 142 204" stroke="#6d442c"', `<path d="M168 160Q176 196 142 204" stroke="${b}"`);
    cos = cos.replace('<path d="M56 124Q120 158', `<path d="M56 150H184V204Q120 218 56 204Z" fill="${a}"/><path d="M146 150H184V204Q168 210 146 212Z" fill="${b}"/><path d="M58 199Q120 213 182 199" stroke="${c}" stroke-width="5" fill="none" stroke-dasharray="5 4"/><path d="M56 124Q120 158`);
    cos = cos.replace('<ellipse cx="64" cy="44"', `<path d="M80 112Q120 134 160 112L166 128Q120 152 74 128Z" fill="${a}"/><path d="M80 120L78 129M94 126L91 137M108 129L106 141M120 130V142M132 129L134 141M146 126L149 137M160 120L162 129" stroke="${c}" stroke-width="3" stroke-linecap="round"/><ellipse cx="64" cy="44"`); return { ...A, cos }; } },
  ulleres: { w: "tofol", fes: (A, cara) => { const C = A.car[cara] || A.car.normal, m = t => t.replaceAll('fill="#d9a441"', 'fill="#e8604a"').replaceAll('fill="#a87526"', 'fill="#9a2f24"').replaceAll('fill="#cfe9ec"', 'fill="#d4f4ea"'); // les noves: de muntura roja, i sense la lupa
    return { ...A, car: { ...A.car, [cara]: [m(C[0]), C[1], C[2]] }, cos: A.cos.replace(/<path d="M161 67L172 52"[^>]*\/><ellipse cx="174"[^>]*\/><ellipse cx="173.6"[^>]*\/>/, "").replace('d="M114 80Q120 75 126 80" stroke="#a87526"', 'd="M114 80Q120 75 126 80" stroke="#9a2f24"') }; } },
};
function tdRoba(w, A, cara, ocult) { if (typeof td === "undefined") return A; for (const id in TD_ROBA) if (TD_ROBA[id].w === w && ocult !== id && (TD_ROBA[id].quan ? TD_ROBA[id].quan() : tdEncFet({ collet: "coll", jersei: "jersei", ulleres: "ulleres" }[id]))) A = TD_ROBA[id].fes(A, A.car[cara] ? cara : "normal"); return A; }
const tdCactus = pom => `<ellipse cy="2" rx="34" ry="7" fill="#000" opacity="0.35"/><path d="M-24 -34H24L18 0H-18Z" fill="#c9683a"/><path d="M-28 -42H28V-30H-28Z" fill="#e08a50"/><path d="M-17 -40V-94A17 17 0 0 1 17 -94V-40Z" fill="#5fa060"/><path d="M4 -40V-108Q17 -106 17 -94V-40Z" fill="#46804a"/><path d="M-17 -62H-26Q-33 -62 -33 -70V-80M17 -70H26Q33 -70 33 -78V-88" stroke="#5fa060" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${[[-10, -98], [5, -104], [-6, -82], [9, -88], [-11, -66], [4, -72], [11, -56], [-5, -52], [-33, -84], [-30, -64], [33, -92], [29, -73]].map(([x, y], i) => pom ? `<circle cx="${x}" cy="${y}" r="5.5" fill="${["#ff9ad0", "#ffe27a", "#fff", "#ff7a5a", "#8fe0ff"][i % 5]}"/>` : `<path d="M${x - 4} ${y - 3}L${x + 4} ${y + 3}M${x + 4} ${y - 3}L${x - 4} ${y + 3}" stroke="#e8f4d0" stroke-width="1.8"/>`).join("")}`;
const TD_FARISTOL = `<ellipse cy="2" rx="36" ry="7" fill="#000" opacity="0.35"/><path d="M-24 0L0 -14L24 0M0 -10V-74" stroke="#7a5230" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M-50 -76H50L42 -112H-42Z" fill="#8a5a30"/><path d="M0 -82Q-22 -92 -44 -82L-37 -114Q-18 -122 0 -113Q18 -122 37 -114L44 -82Q22 -92 0 -82Z" fill="#fff6e0"/><path d="M0 -82V-113M-33 -106q14 -5 26 0M-35 -98q15 -5 28 0M8 -106q12 -5 24 0" stroke="#8a7a5c" stroke-width="2.5" fill="none"/><path d="M9 -97q14 -4 27 0" stroke="#4a8aff" stroke-width="3" fill="none"/><path d="M26 -84V-66L31 -71L36 -66V-86Z" fill="#c9483a"/>`;
const TD_RADIO = `<ellipse cy="2" rx="50" ry="8" fill="#000" opacity="0.35"/><path d="M-42 -34H42V0H-42Z" fill="#7a5230"/><path d="M-42 -17H42" stroke="#54371d" stroke-width="4"/><path d="M26 -84L48 -140" stroke="#cfd8e6" stroke-width="4" stroke-linecap="round"/><circle cx="48" cy="-142" r="13" fill="#ff5a4a" opacity="0.25"/><circle cx="48" cy="-142" r="5.5" fill="#ff5a4a"/><path d="M-38 -86Q-38 -92 -32 -92H32Q38 -92 38 -86V-34H-38Z" fill="#3f6a8a"/><path d="M-30 -84H10V-58H-30Z" fill="#0c2230"/><path d="M-27 -71q5 -12 9 0t9 0t9 0t7 0" stroke="#7dffb0" stroke-width="3" fill="none"/><circle cx="24" cy="-72" r="9" fill="#e8d8b8"/><path d="M24 -72L29 -78" stroke="#3a2614" stroke-width="3"/><path d="M-28 -49H28M-28 -42H28" stroke="#24465e" stroke-width="3"/>`;
function tdEncCasa(w) {
  if (typeof td === "undefined") return "";
  if (w === "set") { const p = tdEncFet("cactus"); return (p || tdEncN("cactus") > 0 ? `<g transform="translate(654 704)">${tdCactus(p)}</g>` : "") + (tdEncFet("senyal") ? `<g transform="translate(792 704)">${TD_RADIO}</g>` : "") + (tdEncFet("manual") ? `<g transform="translate(912 712)">${TD_FARISTOL}</g>` : ""); }
  if (w === "tofol" && tdEncFet("llum")) { const [c, d] = tdTria("llumtaller") === 2 ? ["#b8ff9a", "#3f8a4a"] : ["#ffd98a", "#c9583a"]; return `<g transform="translate(372 ${tdCarmeFoc() ? 352 : 388})"><path d="M0 0V-318" stroke="#1c120c" stroke-width="5"/><path d="M-30 14L-150 214H176L30 14Z" fill="${c}" opacity="0.13"/><circle cy="14" r="62" fill="${c}" opacity="0.16"/><circle cy="14" r="14" fill="${c}"/><path d="M-9 -22H9L40 10Q0 20 -40 10Z" fill="${d}" stroke="#1c120c" stroke-width="3" stroke-linejoin="round"/><path d="M-7 -30H7V-20H-7Z" fill="#d9a441"/></g>`; }
  if (w === "ona" && tdEncFet("sabata")) return `<g transform="translate(742 752)"><ellipse cx="6" cy="3" rx="48" ry="8" fill="#000" opacity="0.35"/>${TD_CADIRA(true)}</g>`;
  if (w === "filo" && tdEncFet("flor")) return `<g transform="translate(124 764) scale(0.62)"><ellipse cy="2" rx="44" ry="8" fill="#000" opacity="0.35"/><path d="M-32 -40H32L24 0H-24Z" fill="#5a7ac0"/><path d="M-36 -48H36V-36H-36Z" fill="#7a9ae0"/>${[[-20, 34], [-7, 56], [8, 44], [21, 62]].map(([x, h], i) => `<g class="cm-sway"><path d="M${x} -46V${-46 - h}" stroke="#4a8a3e" stroke-width="4"/><path d="M${x} ${-54 - h / 3}q10 -4 14 -13q-13 0 -14 13" fill="#6fb552"/><g transform="translate(${x} ${-48 - h})">${[0, 72, 144, 216, 288].map(r => `<ellipse cy="-8" rx="6" ry="9" fill="${i % 2 ? "#e8402f" : "#c92a20"}" transform="rotate(${r})"/>`).join("")}<circle r="4.5" fill="#ffd23f"/></g></g>`).join("")}</g>`;
  return "";
}
