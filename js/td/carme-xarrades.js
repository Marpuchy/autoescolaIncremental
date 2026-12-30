// ===== ESTUDI: les xarrades de Carme (Marc, 30/12) =====
// Com les dels altres (xarrada-textos.js, xarrada-fets.js). Parla poc i sec, amb gràcia; compta fins a tres; diu les coses serioses com si foren faena.
if (tdForjaOn()) (() => {
  const fet = n => () => tdMisFetes("carme") >= n;
  tdXarrades("carme", {
    normal: [
      { t: "normal: Tòfol diu que colpege massa fort. ¶ pensa: Jo dic que ell sent massa bé.", o: [["Teniu raó els dos", 3, "content: Això és molt diplomàtic. ¶ normal: A la pròxima, tria."], ["Se sent des del moll", 1, "sorpres: Des del moll? ¶ content: Bona acústica."]] },
      { c: [0, 8], t: "cansada: A la Forja no hi havia nits. ¶ normal: Ací, quan s'apaga la llum, encara em quede dreta una estona. Per si de cas.", o: [["Ja pots seure", 3, "pensa: Seure. ¶ content: Vaig a mirar com es fa."], ["Per si de cas què?", 2, "pensa: No ho sé. ¶ cansada: Això és el pitjor, que ja no ho sé."]] },
      { t: "normal: El bronze sona i el ferro contesta. ¶ content: Ja ho sentiràs. Costa una temporada." },
      { t: "normal: M'he fet amiga de les tomaqueres. Els va bé la calor de la forja. ¶ pensa: No parlen, no pregunten i creixen. Perfectes." },
      { t: "normal: Un picot fa forats. Jo els tape. ¶ content: A ma casa no ho entenien.", o: [["I què deien?", 3, "content: «Xiqueta, que això és un arbre». ¶ normal: I jo: «doncs li falta un clau»."], ["Té el seu mèrit", 2, "normal: Té la seua faena. El mèrit és no socarrar-se."]] },
      { t: "pensa: Saps com se sap si un ferro està a punt? Pel color. ¶ normal: Roig, encara no. Groc, ara. Blanc, ja has fet tard.", o: [["I si és blau?", 3, "sorpres: Blau! ¶ content: Blau és quan es refreda bé. Tu en saps més del que dius."], ["Com un semàfor", 2, "pensa: Un semàfor. ¶ normal: No sé què és, però si té tres colors, m'agrada."]] },
      { t: "enfadat: Qui ha ordenat els meus reblons? ¶ cansada: Els tenia desordenats per ordre.", o: [["He sigut jo", -1, "enfadat: Hum. ¶ cansada: Hum. Se m'està apegant."], ["Haurà sigut Tòfol", 2, "normal: Segur. ¶ content: Els ha posat per l'edat. Els reblons no tenen edat."]] },
      { t: "content: Un clau tort no és un clau roín. ¶ normal: És un clau que ha trobat una cosa més dura que ell." },
      { t: "normal: Si et cremes, aigua. Molta estona. ¶ enfadat: Ni mel, ni farina, ni oli. Aigua! ¶ cansada: Ho he hagut de dir moltes vegades.", o: [["Tu t'has cremat molt?", 2, "normal: Tinc cinc dits de cada mà. ¶ content: Per a una ferrera, això és un diploma."], ["Entesos", 2, "content: Bé. Així m'agrada."]] },
      { c: [2, 15], t: "pensa: L'enclusa té un costat gastat. És on pique jo. ¶ normal: Pesa cent quilos i li he fet un clot amb una cosa que en pesa tres. ¶ content: A poc a poc es pot amb tot.", o: [["Com estudiar", 3, "content: Això. Tres colps cada dia i un dia ja hi ha clot."], ["Pobra enclusa", 1, "normal: No es queixa. Si es queixara, pararia."]] },
      { c: [3, 15], t: "normal: Em deixes veure les mans? ¶ pensa: Callet del dit de la ploma. ¶ content: Bona senyal. Les mans netes no m'han fet mai confiança." },
      { c: [3, 13], t: "pensa: Tòfol em deixa una tassa de caldo al costat de l'enclusa. ¶ normal: No diu res. Ni jo. ¶ content: Me'l bec bullint, perquè no sàpiga que m'agrada.", o: [["Digues-li gràcies", 3, "preocupat: En veu alta? ¶ pensa: Li faré una cullera. Això ja ho entendrà."], ["Ja ho sap", 2, "sorpres: Ho sap? ¶ content: Que discret, el talp."]] },
      { c: [4, 15], t: "cansada: Vaig arribar un colp tard. Per això ara els conte. ¶ normal: Un, dos i tres. Ni un més." },
      { c: [5, 15], quan: fet(1), t: "content: Hem fet una porta entre els dos. ¶ normal: No n'hi feia falta cap. Però ha quedat molt bé.", o: [["I on la posareu?", 3, "pensa: A algun lloc que en necessite. ¶ content: Sempre n'hi ha un."], ["Una porta sense paret?", 2, "normal: Les parets ja vindran."]] },
      { c: [6, 15], t: "pensa: Allà baix, quan algú se n'anava, deixava el davantal penjat. ¶ cansada: Al final hi havia més davantals que gent. ¶ normal: Ací en tinc un i prou. I el porte posat.", o: [["I que dure", 3, "content: És de cuir. Durarà."], ["Com eren?", 3, "pensa: Sorollosos. ¶ content: Tots parlàvem a crits, pels martells. Fins «bon dia» pareixia una baralla."]] },
      { c: [7, 15], t: "content: Hui he picat dos hores i no he pensat en res. ¶ normal: Això, en la meua feina, és el dia de festa." },
      { c: [8, 15], t: "normal: Saps què m'agrada d'ací? Que el foc s'apaga quan jo vull. ¶ content: I que s'encén quan jo vull. Pareix una tonteria.", o: [["No ho pareix", 3, "content: No. No ho és."], ["Tens un misteri amb el foc", 1, "normal: Tenim una relació de respecte. Ell crema i jo mane."]] },
      { c: [10, 15], quan: fet(2), t: "content: La campana ha tocat i Tòfol ha dit «adelantada». ¶ enfadat: ADELANTADA! ¶ normal: Li he adelantat jo el rellotge a ell. Ara van igual.", o: [["Això és fer trampa", 2, "content: Això és fer les paus."], ["Es donarà compte", 3, "pensa: Clar que sí. ¶ content: Ja en deu haver dit «hum» tres vegades."]] },
      { c: [10, 15], quan: fet(2), t: "pensa: Quan toca, em gire a mirar la porta. ¶ normal: Abans era per vore qui faltava. Ara és per vore qui ve." },
      { quan: fet(3), t: "content: Hui fa vent, allà baix. ¶ pensa: No ho sé cert. Però m'ho he dit en alçar-me i m'he quedat tranquil·la." },
      { quan: fet(3), t: "normal: Ja no compte els colps. ¶ content: Bé, sí. Però per gust.", o: [["Un, dos…", 3, "content: I tres! ¶ riu: Ho has fet bé!"], ["Ja era hora", 2, "normal: Sí. Era l'hora justa."]] },
      { quan: () => tdEncFet("malla"), t: "content: Mira. Cling-cling. ¶ normal: Ara tothom sap quan arribe. Abans també, però ara és bonic." },
      { quan: () => tdEncFet("ratlla"), t: "normal: El gat ha tornat a dormir damunt de les meues tenalles. ¶ content: He treballat tot el matí amb les mans, per no despertar-lo." },
      // quan Set o Filomena ja no hi són: si els va conéixer, o si només n'ha sentit parlar
      { ido: "set", quan: () => tdDialegVist("carmeset"), t: "pensa: Al moll ja no diuen hola. ¶ normal: L'altre dia ho vaig dir jo. Fluixet. ¶ content: Una vegada. No tres." },
      { ido: "set", quan: () => tdDialegVist("carmeset"), t: "content: Set ha enviat una postal i pregunta si encara compte fins a tres. ¶ normal: Li he contestat amb tres punts. Ho entendrà." },
      { ido: "set", quan: () => !tdDialegVist("carmeset"), t: "pensa: Hi ha una gorra damunt d'una pantalla i tothom la saluda en passar. ¶ normal: Jo també. ¶ content: No el conec, però es veu que era educat.", o: [["Es diu Set", 3, "normal: Set. ¶ content: Li faré un ganxo per a la gorra. Per quan torne de visita."], ["És una llarga història", 2, "normal: Tinc foc per a estona. ¶ content: Conta."]] },
      { ido: "filo", quan: () => tdDialegVist("carmefilo"), t: "cansada: Encara tinc les manyoples. ¶ normal: No me les pose per a picar, que es gastarien. ¶ pensa: Me les pose per a fer el caldo." },
      { ido: "filo", quan: () => tdDialegVist("carmefilo"), t: "trist: A la Forja, quan algú se n'anava, tocàvem la campana tres voltes. ¶ normal: L'altra nit la vaig tocar. ¶ content: Tòfol va eixir en peücs i no va dir res." },
      { ido: "filo", quan: () => !tdDialegVist("carmefilo"), t: "pensa: Tothom ací porta un jersei fet per la mateixa mà. ¶ normal: Es nota en les costures. No en va deixar cap de fluixa. ¶ cansada: M'hauria agradat conéixer-la.", o: [["T'hauria fet guants", 3, "content: Segur. ¶ pensa: I jo a ella, unes agulles que no es doblegaren mai."], ["Has menjat?", 3, "sorpres: Sí… ¶ content: Ah! D'ací ve! M'ho pregunteu tots! Ara ho entenc."]] },
      { quan: x => x.marc, t: "pensa: Això teu dels ordinadors… també va a colps? ¶ normal: He sentit que en dius «polsos».", o: [["Milers de milions cada segon", 3, "sorpres: Milers de… ¶ pensa: I qui els compta? ¶ content: Quina feinada, pobret."], ["Més o menys", 2, "content: Ho sabia. Al final, tot és picar."]] },
      { quan: x => !x.marc, t: "pensa: Vosaltres, les del bosc, no useu ferro. ¶ normal: I els arbres com ho fan, per a aguantar tant?", o: [["Anells", 3, "sorpres: Anells! Com la malla! ¶ content: Un cada any. Això és un ofici ben fet."], ["Es dobleguen", 3, "pensa: Es dobleguen. ¶ content: Com el bon acer. Mira, ja tenim conversació."]] },
      { quan: x => x.nit, t: "preocupat: Què fas alçat a esta hora? ¶ normal: Jo vigile les brases. ¶ content: Vés a dormir. Ja les mire jo per tu." },
      { quan: x => x.mati, t: "normal: Bon dia. ¶ pensa: He encés el foc, he fet tres claus i he agranat. ¶ content: Tu què? Obrint els ulls? També és una faena." },
      { quan: x => x.hivern, t: "content: Arrima't al foc. ¶ normal: Un pas més. ¶ enfadat: Un pas menys! Que se't socarra la capa." },
      { quan: x => x.dilluns, t: "normal: És dilluns, no? ¶ content: Per a l'enclusa tots els dies són dilluns. I mira-la, tan tranquil·la." },
    ],
    prou: ["normal: Ara no, que tinc ferro al foc. I no espera.", "normal: Hum. ¶ content: M'ho ha apegat Tòfol.", "pensa: Ja hem parlat més que en tot l'any passat. ¶ content: I no ha estat malament.", "normal: Torna quan es refrede açò. Demà, si fa no fa.", "content: Un, dos i tres. ¶ normal: No és res. És que compte.", "normal: Vés amb compte amb el cap. ¶ content: El de l'enclusa, dic. El teu ja és cosa teua."],
    festa: {
      nadal: ["content: Bon Nadal. T'he fet un estel. ¶ normal: És de ferro. Pesa. No el poses dalt de l'arbre, posa'l davall i que l'arbre se'l mire."],
      capdany: ["normal: Dotze campanades. ¶ enfadat: Dotze! Qui pica dotze vegades per a una cosa? ¶ content: Bé, hui sí. Bon any."],
      reis: ["content: M'han deixat carbó. ¶ riu: Un sac sencer! El millor regal en anys!"],
      examens: ["normal: Examen? Fred per fora i calent per dins, com un bon tremp. ¶ content: Tres respiracions. Un, dos i tres. I a picar."],
      valenti: ["pensa: Hui la gent es regala coses que es trenquen. ¶ normal: Jo he fet dues anelles enganxades. ¶ content: Eixes no."],
      falles: ["sorpres: Una setmana sencera de foc i soroll? ¶ content: I ho feu CADA ANY? ¶ riu: Per fi algú que m'entén!"],
      pasqua: ["content: Mona de Pasqua. Amb un ou al mig. ¶ pensa: He provat a fer-ne una de ferro. ¶ normal: No se la mengeu."],
      jordi: ["normal: En el conte li claven una llança al drac. ¶ pensa: Ningú diu mai qui va fer la llança."],
      santjoan: ["content: Botar per damunt del foc! ¶ normal: Jo hi he estat tota la vida al costat i mai m'havia passat pel cap. ¶ pensa: Té trellat? No. Hi vaig."],
      estiu: ["cansada: Quaranta graus. ¶ normal: Per a mi això és una vesprada fresqueta. ¶ preocupat: Tu beu aigua."],
      octubre: ["content: Un mocador amb dolços. Per a qui estimes, m'han dit. ¶ normal: Té. No en digues res a Tòfol, que el seu és més menut."],
      halloween: ["normal: Ha vingut Set a espantar-me. Ha dit «bu». ¶ pensa: He dit «ai». ¶ content: S'ha posat tan content que no li ho he explicat."],
      aniv: ["content: Fas anys. Allarga la mà. ¶ normal: Un clau. El primer que em va eixir dret. ¶ content: Guarda'l, que d'eixos només n'hi ha un."],
      anivaltre: ["preocupat: Hui fa anys i tu ací, parlant amb una ferrera? ¶ content: Corre! Digues-li que li tinc una cosa refredant-se."],
    },
    fet: {
      dia: ["sorpres: Hi ha sol! ¶ pensa: Un foc que no cal alimentar. ¶ content: Que ben pensat."],
      arriba: ["normal: {nom} ja és ací. ¶ content: Una cadira més. Les cadires les faig jo, no patiu."],
      tornat: ["normal: Has tornat. ¶ cansada: No he comptat els dies. ¶ pensa: Quatre passades de tres. Més o menys.", "content: Ja et tenia per fos! ¶ normal: Passa. El foc és el mateix."],
      mitica: ["sorpres: {nom}? A l'equip? ¶ pensa: Quina ferradura gasta, això?", "content: {nom}! ¶ normal: Si li cau alguna cosa de metall, m'ho portes."],
      honor: ["content: {nom}, Matrícula d'Honor. ¶ pensa: Això ho heu fos bé. ¶ normal: Es nota en la vora: no fa rebava."],
      nivell: ["normal: {mon}, fet. ¶ content: Un colp ben donat no necessita el segon.", "content: Has acabat {mon}! ¶ normal: Seu un minut. L'enclusa també descansa entre peça i peça."],
      perdut: ["normal: Has perdut. ¶ pensa: Quan una peça es trenca, és que estava massa freda o hi has anat massa fort. ¶ content: Torna-la al foc.", { t: "cansada: Quina cara. ¶ normal: S'ha trencat alguna cosa?", o: [["He perdut el món", 3, "normal: No s'ha perdut. S'ha refredat. ¶ content: Torna-hi mentre encara està tebi."], ["Res, estic bé", 1, "pensa: Hum. ¶ normal: El foc és ací. Per si vols mirar-lo sense dir res."]] }],
      estudi: ["content: Has estudiat {camp}. ¶ normal: Un colpet cada dia. Al final hi ha clot.", "pensa: {camp}? D'això no en sé. ¶ content: Però sé quan algú ha picat de valent. I tu has picat."],
      cansat: ["preocupat: Tens els ulls com dos brases. ¶ normal: Les brases es tapen amb cendra i es deixen fins a demà. Tu, igual."],
      peca: ["content: Una peça més a l'estació! ¶ pensa: Bones juntures. Qui les va fer sabia d'açò."],
      secret: ["normal: Un lloc secret. ¶ content: No m'ho contes. Si no ho sé, no ho puc dir a crits sense voler."],
    },
    altre: {
      tofol: [{ t: "normal: Véns de parlar amb Tòfol. T'ha dit alguna cosa de mi?", o: [["Que piques fort", 2, "content: Això és un compliment. En la seua llengua."], ["Ha dit «hum»", 3, "sorpres: «Hum»? Llarg o curt? ¶ content: Llarg és que està content."]] }, "content: Tòfol m'ha arreglat les ulleres de soldar. ¶ normal: No li ho havia demanat. ¶ pensa: Feia tres anys que hi veia doble."],
      ona: ["content: Ona m'ha portat un clau trobat al fons del mar. Rovellat del tot. ¶ normal: L'he netejat. Era meu. Bé, de l'àvia. ¶ pensa: Com viatja, el ferro.", "normal: Ona riu i se'm mouen les brases. ¶ content: M'estalvia la manxa."],
      baga: ["cansada: Trenta-una preguntes. ¶ normal: Les he comptades. ¶ content: La trenta era bona: «el foc té pares?».", "content: Baga m'ha demanat una agulla de ferro. ¶ pensa: Li n'he fet huit. Per si de cas."],
      set: ["normal: Set m'ha dit hola. Li he dit hola. M'ha dit hola. ¶ cansada: He parat jo, a la tercera. ¶ content: Un, dos i tres.", "content: Set m'ha demanat que li pose un picaporta al moll. Per a poder tocar abans de dir hola. ¶ normal: Viu a dins. ¶ pensa: Li n'he posat dos."],
      filo: ["cansada: Filomena m'ha tornat a preguntar si he menjat. ¶ normal: Havia menjat. ¶ content: He tornat a menjar.", "normal: Filomena diu que el meu davantal necessita un sargit. ¶ enfadat: És cuir! No se sarg! ¶ cansada: …L'ha sargit. ¶ content: Aguanta més que abans."],
    },
  });
  // el que en diuen els altres
  tdXarrades("tofol", { altre: { carme: [
    { t: "enfadat: Has parlat amb la ferrera? Que m'ha canviat les graelles de lloc! ¶ pensa: Estan millor. ¶ enfadat: No li ho digues!", o: [["Secret guardat", 3, "content: Hum. ¶ normal: Llarg."], ["Ja ho sap", 2, "sorpres: Ho sap? ¶ pensa: Per això somriu quan bec caldo."]] },
    "normal: Carme encén el foc i el taller fa olor d'abans. ¶ pensa: De quan jo no arribava a la taula. ¶ content: Que pique el que vulga.", "pensa: M'ha fet una cullera. ¶ normal: No me l'ha donada. L'ha deixada al costat del caldo i se n'ha anat. ¶ content: És la cullera més recta que he vist."] },
    normal: [{ quan: x => x.N.viu.carme, t: "normal: Dormia bé. Ara a les set hi ha una dona pegant-li a una enclusa. ¶ pensa: I dorm millor. ¶ enfadat: No té cap trellat!" }] });
  tdXarrades("ona", { altre: { carme: ["riu: Carme parla com si cada paraula li costara un clau! ¶ content: Però n'hi ha que són d'or, eh?", "content: Li he preguntat a Carme si el ferro es pot perdre. ¶ normal: M'ha dit: «Només es rovella, esperant». ¶ trist: Que bonic. I que trist. ¶ riu: I ha tornat a picar!"] },
    normal: [{ quan: () => tdDialegVist("carmeona"), t: "content: He baixat a vore la campana dels pops! Els he dit que és d'una amiga. ¶ riu: Han fet eco! Tots a la vegada!" }] });
  tdXarrades("baga", { altre: { carme: ["content: Carme té una taula que fa BUM! ¶ curiosa: La meua per què no en fa?", "curiosa: Carme diu que el ferro es posa roig. ¶ pensa: De vergonya? ¶ content: Jo també!"] } });
  tdXarrades("set", { altre: { carme: ["content: Carme té un martell més gran que jo! ¶ normal: Li he dit hola des de lluny. ¶ preocupat: Per si de cas.", "sorpres: Carme compta un, dos i tres i PARA! ¶ content: Li he dit que després ve el quatre. ¶ normal: M'ha dit que ja ho sap. I ha parat igual!"] } });
  tdXarrades("filo", { altre: { carme: ["preocupat: La ferrera no porta res al coll. RES. Amb eixes corrents! ¶ compta: Un pam, dos pams… Ja tinc la mida.", "content: Carme fa com que no li agraden les farinetes. ¶ normal: El plat torna net. ¶ compta: Tres vegades, ja."] } });
})();
