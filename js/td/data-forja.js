// ===== PLANETA 5: LA FORJA · les dades (en construcció) =====
// Sales, criatures, distraccions i mons. A la web publicada no se'n registra res (TD_FORJA_LIVE, docs/pendent-forja.md). Es carrega darrere de cloud.js perquè
// tdA2Test ja puga dir si és la web publicada; a la demostració del grimori (tddemo.html) no hi ha cloud.js i es registra sempre: només s'obri si la criatura ja hi és.
// Dibuixos: art/28-forja.js · el que fan: battle/30-forja.js · sales i notes: forja.js
const TD_FORJA_LIVE = false, tdForjaOn = () => TD_FORJA_LIVE || typeof tdA2Test !== "function" || tdA2Test();
if (tdForjaOn()) {
  Object.assign(TD_MODE_BASE, { fji: "informatic", fjf: "forestal" }); Object.assign(TD_MODE_PLANET, { fji: "forja", fjf: "forja" }); TD_UP_ROOMS.push("fji", "fjf");
  TD_A2_PLANETS.forja = { prev: "glacera", rooms: { informatic: "fji", forestal: "fjf" }, icon: "🌋", name: "La Forja", w0: 800 };
  TD_UNIQ_PLANET.forja = 1.5; // (com a la Glacera, fins que es prove)
  // el tipus nou de Marc (29/12): roca fosa. later: les distraccions d'abans no el poden traure
  TD_ELEMENTS.magma = { name: "Magma", icon: "🌋", color: "#ff5236", later: true };

  // ---- les criatures del món 1 (29/12): comunes i rares
  const EL = { parabola: "buit", compcalent: "foc", soldador: "magma", portanot: "electric", violeta: "arca", mostracendra: "fisic", sarglava: "magma", lliri: "foc",
    fourier: "buit", bucleforja: "magma", valvula: "aigua", arbredec: "arca", tajinaste: "natura", drontermic: "electric", milafoc: "foc", caragolvolc: "magma" };
  const D = {
    parabola:     { mode: "fji", subj: "alg", rar: "rar", name: "Paràbola solar", dmg: 19, rate: 1.05, range: 260, cost: 55, role: "focus", focus: { per: 0.14, max: 5 },
                    desc: "Un forn solar amb forma de paràbola: tots els raigs que hi entren rectes van al mateix punt, el focus. D'allí ix la bola de foc. Cada distracció de més que té a l'abast és un raig de més: pega un 14 % més per cada una (fins a un 70 %)." },
    compcalent:   { mode: "fji", subj: "prg", rar: "comu", name: "Compilador en calent", dmg: 13, rate: 1.35, range: 235, cost: 30, role: "roent", roent: { dps: 0.3, dur: 2.5 },
                    desc: "Per dalt li entra codi i per la boca del forn n'ixen zeros i uns, roents. Els zeros peguen i prou; els uns, a més, deixen la distracció cremant 2,5 s." },
    soldador:     { mode: "fji", subj: "maq", rar: "rar", name: "Soldador", dmg: 20, rate: 1.05, range: 235, cost: 55, role: "solda", solda: { radius: 170, k: 0.65 },
                    desc: "Un soldador d'estany agafat al seu moll. Deixa caure una gota fosa a la distracció i la solda amb la que té més prop (170): les dues reben el colp, la segona un 65 %." },
    portanot:     { mode: "fji", subj: "dad", rar: "comu", name: "Porta NOT tèrmica", dmg: 14, rate: 1.3, range: 245, cost: 30, role: "nega", nega: { mult: 1.6, dps: 0.25, dur: 2 },
                    desc: "Torna el contrari del que li entra. Si la distracció no està cremant, la bola la deixa cremant 2 s. Si ja crema, la nega: li pega un 60 % més." },
    violeta:      { mode: "fjf", subj: "mnt", rar: "comu", name: "Violeta del Teide", dmg: 5.5, rate: 1.2, range: 240, cost: 30, role: "orbes", orbes: { n: 3 },
                    desc: "Creix damunt de la pedra del volcà, més amunt que cap altra flor. De cada una de les tres flors ix una bola de màgia que fa una volta per l'aire i busca una distracció: si n'hi ha tres, una per a cada una." },
    mostracendra: { mode: "fjf", subj: "pin", rar: "comu", name: "Mostra de cendra", dmg: 12, rate: 1.3, range: 240, cost: 30, role: "cendra", cendra: { radius: 62, slow: 0.18, dur: 2 },
                    desc: "Tres tubs de vidre, cada un amb les capes d'una erupció. En llança un cada vegada: en trencar-se fa un nuvolet de cendra, i les que hi ha dins (62) caminen un 18 % més a poc a poc 2 s." },
    sarglava:     { mode: "fjf", subj: "fau", rar: "rar", name: "Sargantana de lava", dmg: 20, rate: 0.95, range: 250, cost: 55, role: "cuasolta", cuasolta: { max: 2, dur: 4, k: 0.6, hold: 0.6, boss: 0.15 },
                    desc: "Quan la cosa es posa lletja, solta la cua, i li'n torna a eixir una altra. La cua pega i es queda al camí 4 s, encara movent-se: la primera distracció que hi arriba s'hi entreté 0,6 s i rep un 60 % del mal." },
    lliri:        { mode: "fjf", subj: "cns", rar: "rar", name: "Lliri de foc", dmg: 15, rate: 1.25, range: 245, cost: 55, role: "lliri", lliri: { radius: 260, dur: 6, mult: 2.3 },
                    desc: "Un lliri que només florix després d'un incendi. Tancat, pega poc. Cada distracció que cau a prop (260) l'obri 6 s: les quatre trompetes s'alcen i peguen un 130 % més." },
  };
  // les èpiques i llegendàries de la segona columna (29/12). El que fan: battle/31-forja-epiques.js
  Object.assign(D, {
    fourier:      { mode: "fji", subj: "alg", rar: "epic", name: "Sèrie de Fourier", dmg: 28, rate: 0.95, range: 265, cost: 80, role: "fourier", fourier: { base: 0.7, per: 0.13 },
                    special: { every: 6, type: "seriesencera", mult: 2.4, radius: 95, dps: 0.3, dur: 3 },
                    desc: "Qualsevol forma es pot dibuixar sumant cercles que giren; esta dibuixa una flama. A cada tir suma un cercle més, la flama s'assembla més a la de veres i pega més fort. Al sisé, la sèrie està sencera: llança la flama gran, que esclata (95) amb ×2,4 i les deixa cremant 3 s." },
    bucleforja:   { mode: "fji", subj: "prg", rar: "llegendari", name: "Bucle de forja", dmg: 26, rate: 0.6, range: 285, cost: 120, role: "bucleforja", bucle: { voltes: 2, max: 4, v: 430 },
                    special: { every: 5, type: "whiletrue", voltes: 7, mult: 1.35 },
                    desc: "Un aro de ferro roent damunt d'una enclusa. Ix rodant pel tros de camí que té a l'abast, va i torna, i crema tot el que troba. Cada volta que en toca alguna en guanya una més, fins a quatre. Cada 5 eixides, while(true): va blanc de calent, pega un 35 % més i en fa set." },
    valvula:      { mode: "fji", subj: "maq", rar: "llegendari", name: "Vàlvula de pressió", dmg: 50, rate: 0.95, range: 280, cost: 120, role: "vapor", vapor: { side: 0.45, radius: 60, beu: 235, xucla: 0.35, puja: 0.11, mult: 2.6, ample: 62, back: 70, boss: 14 },
                    desc: "Un manòmetre, un volant i dos escapaments. Llança bafarades de vapor que esguiten les del voltant (un 45 %). Es beu la calor de les criatures de prop (235): prop de la lava no s'han d'aturar. Amb cada tir i amb la calor que es beu, puja la pressió; quan l'agulla arriba al roig, un doll de vapor travessa tot el seu abast: ×2,6 i 70 arrere (els caps, 14)." },
    arbredec:     { mode: "fji", subj: "dad", rar: "epic", name: "Arbre de decisió en flames", dmg: 20, rate: 0.95, range: 265, cost: 80, role: "arbredec", arbre: { cap: 1.5, remat: 2, crema: { dps: 0.45, dur: 3 }, radius: 80, side: 0.6 },
                    special: { every: 5, type: "boscaleatori", mult: 1.1 },
                    desc: "Fa dos preguntes de cada distracció: és un cap? Té més de mitja vida? Segons les respostes, tria una fulla: cap sencer, ×1,5; cap tocat, el remat, ×2; de les altres, si està sencera la deixa cremant 3 s, i si ja està tocada, esclata (80). Cada 5 tirs crema el bosc sencer: les quatre fulles alhora, a quatre distintes." },
    tajinaste:    { mode: "fjf", subj: "mnt", rar: "epic", name: "Tajinaste roig", dmg: 27, rate: 0.95, range: 430, cost: 80, role: "espiga",
                    special: { every: 6, type: "plujaflors", mult: 1.3, radius: 120, slow: 0.25, dur: 2.5 },
                    desc: "Una torre de flors de tres metres que només creix als volcans de les Canàries. Com que és tan alta, arriba molt lluny. Cada 6 tirs espolsa l'espiga: cau una pluja de flors damunt del grup més atapeït (120), amb ×1,3, i les que hi ha davall caminen un 25 % més a poc a poc." },
    drontermic:   { mode: "fjf", subj: "pin", rar: "epic", name: "Dron tèrmic", dmg: 27, rate: 0.95, range: 290, cost: 80, role: "termic", termic: { fred: 0.12, cremant: 0.3, dps: 0.2, dur: 2.5 },
                    special: { every: 6, type: "escaneigtermic", mult: 0.8 },
                    desc: "Mira el món en colors de calor. Apunta sempre a la que crema (si no n'hi ha cap, a la més forta) i la marca: rep un 12 % més de mal de totes, i si crema, un 30 %. Cada 6 tirs escaneja tot el seu abast: les calfa a totes i les deixa marcades." },
    milafoc:      { mode: "fjf", subj: "fau", rar: "llegendari", name: "Milà del foc", dmg: 40, rate: 0.8, range: 300, cost: 120, role: "milafoc", mila: { len: 120, dur: 4.5, dps: 0.28, max: 4 },
                    special: { every: 5, type: "incendi", dps: 0.38, dur: 5 },
                    desc: "Diuen que hi ha milans que agarren una branca encesa d'un incendi i la solten en un altre lloc, per a fer eixir les preses. Este ho fa: vola fins a la distracció, li deixa caure la branca i eixe tros de camí es queda cremant 4,5 s. Cada 5 vols fa una passada rasant i encén tot el camí que té a l'abast." },
    caragolvolc:  { mode: "fjf", subj: "cns", rar: "llegendari", name: "Caragol volcànic", dmg: 48, rate: 0.75, range: 275, cost: 120, role: "caragolvolc", rastre: { len: 150, dur: 5, dps: 0.22, slow: 0.25, max: 3 }, closca: { radius: 235 },
                    special: { every: 6, type: "erupcio", n: 7, mult: 0.8, radius: 70 },
                    desc: "Existix: viu a les fumaroles del fons de la mar i té la closca de ferro. Escup un glop de lava que cau al camí i hi deixa un rastre: durant 5 s, les que el xafen es cremen i s'apeguen (un 25 % més a poc a poc). La closca protegix les criatures de prop (235): res no les pot parar ni alentir, ni tan sols la calor. Cada 6 tirs entra en erupció: set bombes de lava damunt del seu abast (×0,8 cada una)." },
  });
  for (const [id, d] of Object.entries(D)) { d.el = EL[id]; TD_DEFENDERS[id] = d; }

  // ---- les distraccions del món 1. El que fan, a battle/30-forja.js
  Object.assign(TD_ENEMIES, {
    ventiladortope: { name: "Ventilador a tope", hp: 50, speed: 56, lives: 1, mana: 6, saber: 3, size: 82, weak: "electric", strong: "foc", why: "Un curtcircuit i para. L'aire, en canvi, el foc l'aviva.", empeny: { len: 150, mult: 1.25 },
                    lore: "Va al màxim des del dilluns. Fa tant de soroll que ja ningú sent què volia refredar.",
                    desc: "Bufa cap avant: les que té davant (150) van un 25 % més de pressa." },
    cafeteramai:    { name: "La Cafetera infinita", hp: 1900, speed: 25, lives: 15, mana: 110, saber: 90, size: 160, boss: true, weak: "buit", strong: "foc", why: "L'únic que la para és que es quede buida; el foc és justament el que la fa bullir.", cafe: { every: 7, radius: 320, dur: 3, mult: 1.4 },
                    lore: "«Un més i acabe». L'ha dit tantes vegades que la cafetera ja no espera que li ho demanen.",
                    desc: "Cada 7 s servix una ronda: totes les de prop (320) van un 40 % més de pressa durant 3 s." },
    procesfons:     { name: "El Procés en segon pla", hp: 2300, speed: 26, lives: 15, mana: 120, saber: 100, size: 165, boss: true, weak: "arca", strong: "buit", why: "Amb l'orde justa, el sistema l'acaba. Fer com si no hi fora és el que ell vol.", segonpla: { every: 8, dur: 3, k: 0.7 },
                    lore: "Ningú recorda haver-lo obert. No fa res, però gasta el 97 %. És el que et queda donant voltes al cap quan ja has apagat l'ordinador.",
                    desc: "Cada 8 s se'n va al segon pla: durant 3 s quasi no se'l veu i rep un 70 % menys de mal." },
    escarabatfoc:   { name: "Escarabat del foc", hp: 48, speed: 54, lives: 1, mana: 6, saber: 3, size: 82, weak: "arca", strong: "foc", why: "És de veres: va cap al foc, i cremar-lo no li fa res. La màgia, en canvi, no la veu vindre.", lavarush: 1.4,
                    lore: "Existix. Nota un incendi a desenes de quilòmetres i hi va volant, quan tots els altres en fugen. Diu que és on millor treballa.",
                    desc: "Prop de la lava corre un 40 % més." },
    crostacendra:   { name: "La Crosta de cendra", hp: 1900, speed: 24, lives: 15, mana: 110, saber: 90, size: 165, boss: true, weak: "fisic", strong: "foc", why: "A colps es bada. El foc ja el porta dins.", crosta: { every: 9, hits: 16, k: 0.6 },
                    lore: "Per fora pareix freda. Fa anys que diu que està bé, i si t'hi acostes encara crema.",
                    desc: "Va dins d'una crosta que para un 60 % del mal i es trenca amb 16 colps. Al cap de 9 s li'n torna a eixir una altra." },
    nuvolardent:    { name: "El Núvol ardent", hp: 2300, speed: 27, lives: 15, mana: 120, saber: 100, size: 170, boss: true, weak: "magma", strong: "foc", why: "Pesa menys que la roca fosa, i passa per damunt de tota la resta.", nuvol: { every: 7, radius: 260, cal: 0.6 },
                    lore: "Baixa del volcà més de pressa que un cotxe i no fa soroll. No és fum: és cendra que encara crema.",
                    desc: "Cada 7 s es desfà un poc damunt de les criatures de prop (260) i les calfa: si ja anaven calentes, s'han d'aturar." },
  });

  Object.assign(TD_ENEMIES, {
    avistemp:       { name: "Avís de temperatura", hp: 24, speed: 80, lives: 1, mana: 3, saber: 1, size: 60, weak: "aigua", why: "Una mica d'aigua i es calla. És tan poca cosa que no és forta contra res.",
                    lore: "El primer dia el vas llegir. El segon el vas tancar. Ara en ixen huit de colp i ja no saps ni què diuen.", desc: "Menut i ràpid. No ve mai sol." },
    vagoneta:       { name: "Vagoneta desbocada", hp: 125, speed: 38, lives: 2, mana: 9, saber: 4, size: 96, weak: "magma", strong: "foc", why: "La roca fosa li desfà les rodes. El foc, en canvi, ja el porta a dalt.", aboca: { radius: 210, cal: 0.4 },
                    lore: "Ningú li ha dit que ja no fa falta més carbó. Ella en continua portant.", desc: "Dura. En caure aboca les brases: calfa les criatures de prop (210)." },
    volva:          { name: "Volva de cendra", hp: 23, speed: 84, lives: 1, mana: 3, saber: 1, size: 58, weak: "natura", why: "On arrela una planta, la cendra es fa terra. És tan lleugera que no és forta contra res.",
                    lore: "Una no és res. El problema és que en cau una altra, i una altra, i al cap d'un any no recordes de quin color era el prat.", desc: "Menuda i ràpida. No ve mai sola." },
    tortugatosca:   { name: "Tortuga de tosca", hp: 120, speed: 34, lives: 2, mana: 9, saber: 4, size: 98, weak: "arca", strong: "magma", why: "La màgia li passa pels forats. Ella mateixa va ser lava: la calor no li diu res.", closca: { at: 0.5, dur: 4, k: 0.7 },
                    lore: "La pedra tosca sura. Ella també: fa anys que passa per damunt de tot sense tocar res.", desc: "Dura. Quan li queda mitja vida s'amaga: durant 4 s rep un 70 % menys de mal." },
  });
  // les peces dels caps finals (Marc, 29/12). calor: les criatures tarden més a sobreescalfar-se
  const peca = (o, txt) => ({ ...o, stat: "dmg", value: 0.12, stat2: "calor", value2: 0.4, desc: lvl => `${txt} +${Math.round(0.12 * tdArtMult(lvl) * 100)} % de dany, i a la Forja les criatures es calfen un ${Math.round(Math.min(0.8, 0.4 * tdArtMult(lvl)) * 100)} % més a poc a poc.` });
  Object.assign(TD_ARTIFACTS, {
    branqbrasa:   peca({ name: "Branquies de brasa", icon: "🔥", slot: "branquies", boss: "procesfons", world: 801 }, "Les branquies de l'ajolot, fetes de carbó roent, amb una flama a cada punta."),
    coronabrases: peca({ name: "Corona de brases", icon: "🔥", slot: "cap", boss: "nuvolardent", world: 901 }, "Una corona de carbons encesos que no crema qui la porta."),
  });

  // ---- els mons. lava: els canals de lava, com a línies de punts del mapa (el Calor, battle/30-forja.js). Norma de Marc: dues entrades i 225 o més entre buits
  // (norma de Marc, 29/12) a cada món només ixen les seues: ni les de sempre ni les d'un altre. a: la del món · m: la menuda, en grup · d: la dura · b i c: els caps
  const ones = (a, m, d, b, c) => [[[m, 9, 0.8]], [[m, 8, 0.7], [a, 3, 1.6]], [[a, 6, 1.1], [m, 6, 0.6]], [[m, 10, 0.5], [d, 2, 2.4]], [[a, 6, 0.9], [b, 1, 1], [m, 6, 0.7]],
    [[a, 8, 0.8], [d, 2, 2.2]], [[d, 4, 1.8], [m, 12, 0.45]], [[a, 10, 0.6], [d, 3, 1.8], [m, 6, 0.6]], [[m, 16, 0.35], [a, 10, 0.6], [d, 3, 1.6]], [[a, 12, 0.5], [c, 1, 1], [d, 4, 1.6], [m, 8, 0.5]]];
  TD_WORLDS.push(
    { id: 801, mode: "fji", name: "El Moll de càrrega", layout: "Moll", hp: 0.3, hpRamp: 9, mana: 0, forja: true, fons: "moll", view: [-600, -300, 2800, 1575],
      paths: [[[-660, 120], [180, 120], [180, 520], [-220, 520], [-220, 900], [560, 900], [560, 380], [980, 380], [980, 760], [1560, 760]], [[2260, 60], [1420, 60], [1420, 440], [1900, 440], [1900, 1060], [1180, 1060], [1180, 760], [1560, 760]]],
      lava: [[[720, -460], [720, 120]], [[200, 1500], [200, 1130], [720, 1130]], [[2400, 250], [1680, 250]], [[-700, 320], [-420, 320]]],
      slots: [[1350, 930], [1190, 630], [770, 510], [-90, 690], [1550, 250], [30, 330], [1430, 570], [1050, 910], [1690, 570], [350, 390], [1690, 930], [830, 250], [430, 750], [-350, 690], [170, 690], [-310, 450], [1110, 410], [750, 750], [590, 250], [1150, 1170], [-330, 930], [2030, 910], [2030, 650], [310, 150], [2010, 410], [170, 1030]],
      crystal: [1560, 755], student: [1230, 250],
      ext: { pres: [[[-1160, 560], [-860, 560], [-860, 120]], [[2380, 60]]], slots: [[-990, 390], [2190, -70], [-730, -10], [-950, 690], [-730, 470], [-970, 90]], view: [-1100, -440, 3420, 1924] }, waves: ones("ventiladortope", "avistemp", "vagoneta", "cafeteramai", "procesfons") },
    { id: 901, mode: "fjf", name: "El Prat de cendra", layout: "Prat", hp: 0.3, hpRamp: 12, mana: 0, forja: true, fons: "pratcendra", view: [-600, -300, 2800, 1575],
      paths: [[[-660, 1080], [-120, 1080], [-120, 620], [380, 620], [380, 1060], [900, 1060], [900, 560], [1340, 560], [1780, 560], [1780, 980], [1300, 980]], [[460, -360], [460, 60], [-160, 60], [-160, 320], [860, 320], [860, -60], [1340, -60], [1340, 560], [1780, 560], [1780, 980], [1300, 980]]],
      lava: [[[650, -460], [650, 130]], [[130, 1500], [130, 880]], [[1100, 120], [1100, 320]], [[2400, 250], [1660, 250]]],
      slots: [[1650, 770], [1550, 430], [1910, 770], [50, 190], [1410, 750], [1210, 430], [1710, 1110], [1010, 70], [250, 810], [10, 830], [1790, 430], [1090, 690], [1470, 1110], [510, 890], [330, -150], [970, 410], [770, 890], [-10, 450], [-250, 930], [730, 190], [270, 490], [-290, 230], [410, 190], [1930, 1010], [1050, -190], [-10, -70]],
      crystal: [1300, 975], student: [-440, 470],
      ext: { pres: [[[-1160, 700], [-860, 700], [-860, 1080]], [[460, -500]]], slots: [[-730, 890], [-990, 910], [-670, 1210], [-950, 570], [-910, 1190], [-510, 950]], view: [-1100, -440, 3420, 1924] }, waves: ones("escarabatfoc", "volva", "tortugatosca", "crostacendra", "nuvolardent") },
  );
  // món 2: la Pluja de cendra. pluja: cada quant cau, quant dura i quant abans avisa (battle/32-forja-mons.js). Sense onades: les seues distraccions, quan Marc done el dibuix per bo
  TD_WORLDS.push(
    { id: 802, mode: "fji", soon: true, needs: 801, name: "La Sala de les xemeneies", layout: "Xemeneies", hp: 0.33, hpRamp: 9, mana: 0, forja: true, fons: "xemeneies", pluja: { cada: 24, dur: 9, avis: 4 }, view: [-600, -300, 2800, 1575],
      paths: [[[500, -360], [500, 60], [-200, 60], [-200, 640], [300, 640], [300, 1060], [1000, 1060], [1000, 640], [1500, 640]], [[2260, 1100], [1400, 1100], [1400, 860], [1900, 860], [1900, 240], [1150, 240], [1150, 640], [1500, 640]]],
      slots: [[1230, 770], [1290, 470], [1030, 510], [170, 850], [1170, 990], [1690, 730], [870, 870], [430, 870], [370, -130], [10, 510], [-70, 250], [1930, 970], [1770, 450], [630, -150], [1310, 1170], [1530, 450], [1030, 270], [250, 510], [-50, 770], [-330, 510], [2030, 750], [2030, 450], [-330, 270], [610, 90], [190, 1090], [1730, 110]],
      crystal: [1500, 635], student: [830, 330],
      ext: { pres: [[[-980, -160], [-980, -380], [500, -380]], [[2380, 1100]]], slots: [[2170, 1230], [2170, 970], [-770, -250], [-910, -70], [1550, 1230], [1330, 110]], view: [-1100, -440, 3420, 1924] }, waves: [] },
    { id: 902, mode: "fjf", soon: true, needs: 901, name: "Les Dunes de cendra", layout: "Dunes", hp: 0.33, hpRamp: 12, mana: 0, forja: true, fons: "dunescendra", pluja: { cada: 24, dur: 9, avis: 4 }, view: [-600, -300, 2800, 1575],
      paths: [[[-660, 200], [-200, 80], [200, 260], [240, 560], [-160, 700], [-180, 980], [260, 1120], [700, 980], [760, 640], [1120, 520], [1500, 640]], [[2260, -20], [1800, 120], [1720, 420], [2020, 640], [1900, 980], [1460, 1080], [1180, 880], [1500, 640]]],
      slots: [[1230, 690], [1410, 850], [10, 830], [70, 430], [1870, 330], [1810, 770], [870, 770], [610, 830], [1250, 1070], [1650, 510], [330, 370], [-290, 910], [1650, 230], [1350, 470], [2070, 850], [-130, 570], [910, 470], [-110, 250], [210, 690], [290, 990], [-150, 1110], [110, 90], [1630, 910], [1570, 1170], [2090, 550], [670, 570]],
      crystal: [1500, 640], student: [1080, 60],
      ext: { pres: [[[-1160, 420], [-900, 360]], [[2380, -60]]], slots: [[2170, -110], [-910, 230], [2210, 130], [-770, 410], [-990, 510], [-550, 290]], view: [-1100, -440, 3420, 1924] }, waves: [] },
  );
}
