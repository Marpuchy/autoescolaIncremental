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
  const EL = { parabola: "buit", compcalent: "foc", soldador: "magma", portanot: "electric", violeta: "arca", mostracendra: "fisic", sarglava: "magma", lliri: "foc" };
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

  // ---- els mons. lava: els canals de lava, com a línies de punts del mapa (el Calor, battle/30-forja.js). Norma de Marc: dues entrades i 225 o més entre buits
  const ones = (a, b, c) => [[["notificacio", 8, 0.9]], [["notificacio", 8, 0.8], [a, 3, 1.6]], [[a, 6, 1.1], ["scroll", 3, 1.4]], [["notificacio", 10, 0.6], ["procrastinacio", 3, 2]], [[a, 6, 0.9], [b, 1, 1], ["notificacio", 6, 0.8]],
    [["scroll", 6, 1], [a, 8, 0.8]], [["procrastinacio", 5, 1.6], ["notificacio", 12, 0.5]], [[a, 10, 0.6], ["scroll", 6, 0.9], ["procrastinacio", 3, 1.8]], [["notificacio", 14, 0.4], [a, 10, 0.6], ["procrastinacio", 5, 1.4]], [[a, 12, 0.5], [c, 1, 1], ["scroll", 6, 1], ["procrastinacio", 5, 1.5]]];
  TD_WORLDS.push(
    { id: 801, mode: "fji", name: "El Moll de càrrega", layout: "Moll", hp: 0.3, hpRamp: 9, mana: 0, forja: true, fons: "moll", view: [-600, -300, 2800, 1575],
      paths: [[[-660, 120], [180, 120], [180, 520], [-220, 520], [-220, 900], [560, 900], [560, 380], [980, 380], [980, 760], [1560, 760]], [[2260, 60], [1420, 60], [1420, 440], [1900, 440], [1900, 1060], [1180, 1060], [1180, 760], [1560, 760]]],
      lava: [[[720, -460], [720, 120]], [[200, 1500], [200, 1130], [720, 1130]], [[2400, 250], [1680, 250]], [[-700, 320], [-420, 320]]],
      slots: [[1350, 930], [1190, 630], [770, 510], [-90, 690], [1550, 250], [30, 330], [1430, 570], [1050, 910], [1690, 570], [350, 390], [1690, 930], [830, 250], [430, 750], [-350, 690], [170, 690], [-310, 450], [1110, 410], [750, 750], [590, 250], [1150, 1170], [-330, 930], [2030, 910], [2030, 650], [310, 150], [2010, 410], [170, 1030]],
      crystal: [1560, 755], student: [1230, 250],
      ext: { pres: [[[-1160, 560], [-860, 560], [-860, 120]], [[2380, 60]]], slots: [[-990, 390], [2190, -70], [-730, -10], [-950, 690], [-730, 470], [-970, 90]], view: [-1100, -440, 3420, 1924] }, waves: ones("ventiladortope", "cafeteramai", "procesfons") },
    { id: 901, mode: "fjf", name: "El Prat de cendra", layout: "Prat", hp: 0.3, hpRamp: 12, mana: 0, forja: true, fons: "pratcendra", view: [-600, -300, 2800, 1575],
      paths: [[[-660, 1080], [-120, 1080], [-120, 620], [380, 620], [380, 1060], [900, 1060], [900, 560], [1340, 560], [1780, 560], [1780, 980], [1300, 980]], [[460, -360], [460, 60], [-160, 60], [-160, 320], [860, 320], [860, -60], [1340, -60], [1340, 560], [1780, 560], [1780, 980], [1300, 980]]],
      lava: [[[650, -460], [650, 130]], [[130, 1500], [130, 880]], [[1100, 120], [1100, 320]], [[2400, 250], [1660, 250]]],
      slots: [[1650, 770], [1550, 430], [1910, 770], [50, 190], [1410, 750], [1210, 430], [1710, 1110], [1010, 70], [250, 810], [10, 830], [1790, 430], [1090, 690], [1470, 1110], [510, 890], [330, -150], [970, 410], [770, 890], [-10, 450], [-250, 930], [730, 190], [270, 490], [-290, 230], [410, 190], [1930, 1010], [1050, -190], [-10, -70]],
      crystal: [1300, 975], student: [-440, 470],
      ext: { pres: [[[-1160, 700], [-860, 700], [-860, 1080]], [[460, -500]]], slots: [[-730, 890], [-990, 910], [-670, 1210], [-950, 570], [-910, 1190], [-510, 950]], view: [-1100, -440, 3420, 1924] }, waves: ones("escarabatfoc", "crostacendra", "nuvolardent") },
  );
}
