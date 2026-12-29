// ===== ESTUDI: DADES =====
// Tower defense gacha d'estudi. Tot el balanç és ací. Unitats del mapa: 1600 × 900 (el camí i els buits en js/td/data.js,
// mon per mon). Les criatures es dibuixen a js/td/art.js.

const TD_SUBJECTS = {
  // Camps d'estudi: cada camp ajunta diverses assignatures (pergamins, garantia i criatures compartits),
  // perquè no cal estudiar tant per a omplir cada gacha. Les claus (alg, prg) són de la partida: no canviar-les.
  // Informàtica (1r del grau a l'UJI, pla EI26xx), per zones: Matemàtiques, Programació, Màquina i Lògica i dades.
  alg: { name: "Matemàtiques", short: "Matemàtiques", mini: "Mates", icon: "➕", mode: "informatic",
         classes: ["Àlgebra Lineal", "Càlcul"] },
  prg: { name: "Programació", short: "Programació", mini: "Progra", icon: "⌨️", mode: "informatic",
         classes: ["Programació I", "Programació II", "Eines de Programació", "Dret de les TIC"] },
  maq: { name: "Màquina", short: "Màquina", icon: "⚡", mode: "informatic",
         classes: ["Electrònica", "Fonaments de Computadors"] },
  dad: { name: "Lògica i dades", short: "Lògica", icon: "∀", mode: "informatic",
         classes: ["Matemàtica Discreta", "Estadística"] },
  // Forestal (2n del cicle superior de Gestió Forestal i Conservació del Medi): les 10 assignatures del pla d'estudis
  // (confirmades per Alba). La conservació (cns) ja té camp propi; les altres, agrupades per zones.
  // Camps per zones temàtiques: Monts, Quadern de camp, Fauna (cinegètica i pesca) i Conservació.
  mnt: { name: "Gestió de monts", short: "Monts", icon: "🌲", mode: "forestal",
         classes: ["Gestió de monts", "Defensa contra incendis forestals"] },
  pin: { name: "Quadern de camp", short: "Quadern", icon: "📒", mode: "forestal",
         classes: ["Projecte intermodular", "Itinerari personal per a l'ocupabilitat II",
                   "Digitalització aplicada al sistema productiu", "Sostenibilitat aplicada al sistema productiu", "Mòdul optatiu"] },
  fau: { name: "Fauna", short: "Fauna", icon: "🦌", mode: "forestal",
         classes: ["Gestió cinegètica", "Gestió de la pesca continental"] },
  cns: { name: "Conservació", short: "Conservació", mini: "Cons.", icon: "🦋", mode: "forestal",
         classes: ["Gestió de la conservació del medi natural"] },
};
// Sales de l'acte 2 (docs/acte2.md): l'Abisme d'Informàtica (abi) i el de Forestal (abf). Fan servir els mateixos camps
// (i els mateixos pergamins) que la seua sala base, però tenen les seues criatures, el seu equip i els seus mons
const TD_MODE_BASE = { abi: "informatic", abf: "forestal", mti: "informatic", mtf: "forestal", gli: "informatic", glf: "forestal" };
// el planeta de cada sala de l'acte 2 i, per planeta, les seues dues sales i d'on ve la Matrícula que t'hi acompanya
// (la de la Terra, a l'Abisme; la de l'Abisme, a la Metròpoli). Les coses només de l'Abisme (la foscor, la gemma, la
// forma abissal) miren TD_MODE_PLANET[mode] === "abisme"
const TD_MODE_PLANET = { abi: "abisme", abf: "abisme", mti: "metropoli", mtf: "metropoli", gli: "glacera", glf: "glacera" };
const TD_A2_PLANETS = {
  abisme:    { prev: "terra",  rooms: { informatic: "abi", forestal: "abf" }, icon: "🌊", name: "L'Abisme", w0: 200 },
  metropoli: { prev: "abisme", rooms: { informatic: "mti", forestal: "mtf" }, icon: "🏙️", name: "La Metròpoli", w0: 400 },
  glacera:   { prev: "metropoli", rooms: { informatic: "gli", forestal: "glf" }, icon: "❄️", name: "La Glacera", w0: 600 },
};
const tdPlanetOf = mode => TD_MODE_PLANET[mode] || "terra";
const tdPlanetOfWorld = id => (id > 800 && id < 807) || (id > 900 && id < 907) ? "forja" : id >= 1000 ? ["terra", "terra", "abisme", "abisme", "metropoli", "metropoli", "glacera"][id % 10 - 1] : id >= 600 && id < 900 ? "glacera" : id >= 400 ? "metropoli" : id >= 200 ? "abisme" : "terra"; // (mons i caps: 4xx-5xx la Metròpoli, 6xx-7xx la Glacera; els 9xx són de Nadal; 101n i 111n, els secrets de l'Estació)
const tdPlanetIcon = pl => TD_A2_PLANETS[pl]?.icon || "🌍";
const tdPlanetName = pl => TD_A2_PLANETS[pl]?.name || "La Terra";
// «de la Terra», «de l'Abisme», «de la Metròpoli» i «a la Terra», «a l'Abisme»…
const tdPlanetDe = pl => "de " + tdPlanetName(pl).replace(/^La /, "la ").replace(/^L'/, "l'");
const tdPlanetA = pl => "a " + tdPlanetName(pl).replace(/^La /, "la ").replace(/^L'/, "l'");
// Acte 2: la Matrícula d'Honor que t'endus de la Terra arriba a l'Abisme sense adaptar i passa per 5 fases (tdA2Phase):
// 0 com una comuna (tir normal, animacions bàsiques, poc mal) · 1 més mal i un aspecte més marí · 2 recupera la seua
// habilitat · 3 es potencia (l'especial i les animacions pròpies) · 4 abissal: forma final, fusionada amb l'Abisme,
// més forta, amb un segon element i l'especial amb animació nova. Fases pels mons superats a la sala (la 4, en
// passar el món 5, perquè el 6 es jugue al màxim). Formes, textos i dades de cada una: TD_MH_ABYSS (i l'art, a art.js).
const TD_MH_PHASES = [
  // bolt: els colors del raig (halo, línia, branca); de fase en fase van cap al lila de l'abissal
  { name: "Per adaptar", color: "#8fa89a", mult: 0.3, worlds: 0, bolt: ["#8fa89a", "#e6eeea", "#c0ccc6"] },
  { name: "Adaptant-se", color: "#93b4c8", mult: 0.55, worlds: 1, bolt: ["#8fb4d0", "#eaf2ff", "#c8d8ff"] },
  { name: "Despertada", color: "#8fb0f0", mult: 0.8, worlds: 2, bolt: ["#7fa0ff", "#eef0ff", "#b8c4ff"] },
  { name: "Potenciada", color: "#9e94f0", mult: 1, worlds: 3, bolt: ["#9a8cff", "#f0ecff", "#c8b8ff"] },
  { name: "Abissal", color: "#a98bff", mult: 1.3, worlds: 5, bolt: ["#a98bff", "#f4eeff", "#5ff0ff"] },
];
// (15/12) Les Matrícules de l'Abisme a la Metròpoli: el nom, els elements de la forma imbuïda (un dels dos, de ciutat),
// la descripció de cada fase (0-4) i què canvia a la 4 (la Gemma de neó, en passar el món 5). Dibuixos: TD_MH_METRO (art/)
const TD_MH_METRO_DATA = {
  espiral: { name: "Rotonda àuria", el: "neo", el2: "llum", desc: [
    "Ha arribat a la Metròpoli apagada: la closca, grisa i esquerdada, i el cavallet de mar ajupit. Només llança una cambra, com qualsevol comuna.",
    "S'hi acostuma: algú li ha pintat la línia del carril per damunt de la closca i, al costat, hi ha un con. Fa més mal, però encara dispara a una sola.",
    "Desperta: la closca es fa asfalt i l'espiral, una rampa per on pugen els primers cotxes. Torna a sumar Fibonacci a cada colp. Encara no recorda l'espiral gran.",
    "Sobrecarregada: les cambres de la closca ja són illes de cases i el cap del cavallet brilla de neó. Ara llança cotxets de neó que van fent la corba fins a la distracció, amb el mal de Fibonacci (1, 1, 2, 3, 5, 8). Cada 10, una hora punta més curta.",
    "De neó (imbuïda amb la Gemma de neó): un aparcament en espiral amb fanals, el senyal de rotonda i cotxes que hi donen voltes. Neó i llum: els cotxets de Fibonacci i, cada 8, l'hora punta: una rotonda al camí on les línies del carril giren en cercle; les que hi entren hi donen voltes (molt lentes) i reben mal Fibonacci, cada segon més (1, 1, 2, 3, 5, 8…)."],
    mt: { dmg: 24, role: "single", shot: "cotxe" }, phase4: { special: { every: 8, type: "rotonda", radius: 100, dur: 5, slow: 0.7, base: 0.25 } } },
  crancreial: { name: "Cranc del camió del fem", el: "electric", el2: "fisic", desc: [
    "Ha arribat a la Metròpoli tombat: el contenidor buit i les pinces { } sense força. Només llança una clau, com qualsevol comuna.",
    "S'hi acostuma: damunt del contenidor se li encén un llum taronja de camió. Fa més mal, però encara dispara a una sola.",
    "Desperta: el contenidor es fa caixa de camió, amb rodes, i la pinça { és una urpa hidràulica. Torna a recollir el fem.",
    "Sobrecarregada: la } també és urpa i s'encenen les llums de la ferralla. Ara la urpa llança cubs de ferralla premsada i la caixa s'omple amb la ferralla de les que moren a l'abast; amb la caixa plena, un cub gegant (més fluix).",
    "De neó: el camió del fem sencer, amb el tub d'escapament i el llum que gira. Elèctric i físic: llança cubs de ferralla premsada i aprofita les que moren a l'abast (cada una, una peça a la caixa); amb 8, el cub gegant: el llança on n'hi ha més juntes, les aixafa (com més ferralla, més mal) i les deixa parades un moment."],
    mt: { dmg: 45, role: "single", shot: "cub", compacta: { k: 0.1, max: 20 } }, phase4: { special: { every: 5, manual: true, type: "cubgegant", need: 8, radius: 90, mult: 2.4 } } },
  dijkstra: { name: "Plànol del metro", el: "neo", el2: "llum", desc: [
    "Ha arribat a la Metròpoli apagada: l'estrella grisa i el graf trencat. Només llança un node, com qualsevol comuna.",
    "S'hi acostuma: un braç s'encén com una línia de metro roja, amb estacions. Fa més mal, però encara dispara a una sola.",
    "Desperta: tres braços ja són línies i l'estrella es doblega a 45°, com un plànol. Torna a buscar el camí més curt.",
    "Sobrecarregada: les cinc línies i l'intercanviador al mig. Ara llança vagons: cada un va per una línia de color fins a la distracció i salta d'estació en estació (cada salt, una altra línia). Cada 10, una hora punta amb dos trens.",
    "De neó: el plànol del metro, amb el tren que hi corre. Neó i llum: els vagons d'estació en estació i, cada 8, l'hora punta: tres trens recorren el camí sencer, cada un per la seua línia, i pegen a totes les que hi troben."],
    mt: { dmg: 20, role: "single", shot: "vago", jumps: 3 }, phase4: { special: { every: 8, type: "horapunta", trains: 3, mult: 1.4 } } },
  anell: { name: "Anell d'alta tensió", el: "electric", el2: "fisic", desc: [
    "Ha arribat a la Metròpoli apagat: l'anguila quieta i l'anell sense corrent. Només llança una espurna, com qualsevol comuna.",
    "S'hi acostuma: l'anell es folra de cable negre d'alta tensió. Fa més mal, però encara dispara a una sola.",
    "Desperta: li ixen els primers aïlladors de ceràmica i, davall, comença la torreta. Torna el pols del camp.",
    "Sobrecarregada: tots els aïlladors i la torreta sencera; l'anguila es desfà en guspires. Ara dispara arcs elèctrics des dels aïlladors, a la més pròxima i a dues del costat. Cada 10, un curtcircuit més fluix.",
    "De neó: un anell d'alta tensió damunt d'una torreta, amb les guspires que hi giren. Elèctric i físic: arcs elèctrics des dels aïlladors, fa de generador (a l'apagada, les criatures fins a 160 tenen corrent) i, cada 8, curtcircuit de barri: totes les de l'abast esclaten (×2) i es queden parades un moment."],
    mt: { dmg: 16, role: "single", shot: "arcs", arcs: 3 }, phase4: { power: 160, special: { every: 8, type: "curtcircuit", mult: 2, stun: 0.6 } } },
  geotermica: { name: "Central nuclear", el: "electric", el2: "llum", desc: [
    "Ha arribat a la Metròpoli freda: la lava apagada i la turbina parada. Només llança una espurna de calor, com qualsevol comuna.",
    "S'hi acostuma: al terra apareix el trèvol de la radiació. Fa més mal, però encara dispara a una sola.",
    "Desperta: la turbina s'atura i creix la torre de refrigeració al voltant del pal. Torna l'onada de calor.",
    "Sobrecarregada: la torre sencera i, al costat, la cúpula del reactor; el vapor ix del terra. Ara dispara neutrons, verds i grocs, i fa llum a les fosques. Cada 10, una reacció en cadena més curta.",
    "De neó: la central amb la torre, el reactor i el pal de la línia elèctrica. Elèctric i llum: neutrons; fa llum (a les fosques, fins a 230) i corrent (a l'apagada, les criatures fins a 200 en tenen); cada 8, reacció en cadena: el neutró pega i es partix en dos, i cada un en dos més (fissió), de distracció en distracció."],
    mt: { dmg: 34, role: "single", shot: "neutro", light: { r: 170 }, geo: null, cable: true }, phase4: { power: 200, light: { r: 230 }, special: { every: 8, type: "reaccio", gens: 3, mult: 1.3, fall: 0.8 } } },
  balenaremoli: { name: "Narval radioactiu", el: "ombra", el2: "arca", desc: [
    "Ha arribat a la Metròpoli gris i esgotat: no bufa boira. Només llança un raig de fred, com qualsevol comuna.",
    "S'hi acostuma: el blanc se li taca de sutge de la ciutat. Fa més mal, però encara dispara a una sola.",
    "Desperta: el cos se li fa negre i verd des de la cua i li creix la màscara de gas. Torna a bufar la boira de la negació.",
    "Sobrecarregada: tot el cos contaminat i l'ullal a mig encendre. Ara bufa un núvol radioactiu (verd, amb trèvols i partícules) que les irradia i les frena poc. Cada 8, una pluja radioactiva més fluixa.",
    "De neó: el narval radioactiu, negre i verd, amb la màscara de gas, el trèvol al filtre i l'ullal de neó. Ombra i arcà: el núvol radioactiu irradia (com més estona hi estan, més dosi i més mal), les fa oblidar les habilitats, no deixa saltar-se els semàfors i hi desfà els hologrames. Cada 6 bufades, invoca un cercle màgic verd damunt de les distraccions i en plou radiació: molt de mal (×1,6) i febles (+30 %) uns segons."],
    mt: { fog: { radius: 120, slow: 0.35, dur: 3.5, dps: 0.4, vuln: 0.25, forget: 2.5, dose: 0.08, rad: true } }, phase4: { fog: { radius: 135, slow: 0.35, dur: 4, dps: 0.5, vuln: 0.3, forget: 2.5, dose: 0.12, rad: true }, special: { every: 6, type: "pluja", mult: 1.6, vuln: 0.3, dur: 4 } } },
  observatori: { name: "Reflector del terrat", el: "llum", el2: "neo", desc: [
    "Ha arribat a la Metròpoli encallada: la boia, grisa i torta. Només llança un disc, com qualsevol comuna.",
    "S'hi acostuma: l'heura li puja per la boia. Fa més mal, però encara dispara a una sola.",
    "Desperta: la boia s'enfonsa i al seu lloc s'alça un terrat amb el dipòsit d'aigua. Torna a fer els polsos.",
    "Sobrecarregada: el llum ja és un reflector. Ara apunta un feix de llum a la distracció i l'enlluerna un moment (la destapa si s'amagava). Cada 10, un senyal al cel més fluix.",
    "De neó: un terrat amb el reflector. Llum i neó: el feix que enlluerna; il·lumina (a l'apagada, les criatures fins a 260 continuen veient) i, cada 8, el senyal al cel: projecta un símbol gegant als núvols; totes les de sota queden enlluernades (parades) i marcades (+30 % de mal), i els hologrames es desfan."],
    mt: { dmg: 22, role: "single", shot: "feix", dazzle: 0.3, light: { r: 200 }, obs: null } /* (sense el far que gira ni la cinta: un reflector quiet que fa llum) */, phase4: { power: 260, special: { every: 8, type: "senyal", vuln: 0.3, stun: 1, dur: 4 } } },
  tonyines: { name: "Murmuri d'estornells", el: "ombra", el2: "fisic", desc: [
    "Ha arribat a la Metròpoli sense aigua: el banc, gris i quiet. Només llança una tonyina, com qualsevol comuna.",
    "S'hi acostuma: algunes tonyines menudes ja són ocells. Fa més mal, però encara dispara a una sola.",
    "Desperta: la meitat del banc són estornells i la tonyina gran es comença a desfer en ocells. Torna el banc.",
    "Sobrecarregada: la tonyina gran ja és una bandada amb la seua forma, damunt dels cables d'un fanal. Ara llança bandades en V que cauen en picat damunt de la distracció (i de les del costat). Cada 10, un murmuri més fluix.",
    "De neó: centenars d'estornells que fan la forma d'una tonyina gegant. Ombra i físic: les bandades en picat i, cada 8, el murmuri: la bandada dibuixa una forma gegant damunt del camí i cau sobre totes les distraccions del mapa (×0,9)."],
    mt: { dmg: 40, role: "single", shot: "bandada", splash: 50 }, phase4: { special: { every: 8, type: "murmuri", mult: 0.9 } } },
  clinica: { name: "Farmàcia de guàrdia", el: "llum", el2: "natura", desc: [
    "Ha arribat a la Metròpoli tancada: la cúpula grisa i buida. Només llança una bombolla, com qualsevol comuna.",
    "S'hi acostuma: a la cúpula hi apareix la creu verda i arriba una marieta. Fa més mal, però encara dispara a una sola.",
    "Desperta: la cúpula es fa tendal i, darrere, s'alcen les parets de la caseta. Torna a potenciar.",
    "Sobrecarregada: ja és una farmàcia; les marietes i les abelles porten les millores a totes les criatures (res de gambes ni peixos). Ara també llança càpsules. Cada 10, una guàrdia nocturna més curta.",
    "De neó: la farmàcia de guàrdia, plena, amb la creu que fa pampallugues. Llum i natura: càpsules, marietes i abelles que porten les millores, corrent a l'apagada (fins a 200) i desperta les adormides; cada 8, guàrdia nocturna: la creu destella i les criatures del voltant tenen +60 % de mal, corrent i estan despertes uns segons. No cura."],
    mt: { dmg: 12, shot: "capsula", bugs: true }, phase4: { power: 200, wake: 200, special: { every: 8, type: "guardia", radius: 220, dur: 6, buff: 0.3 } } },
  hidra: { name: "Hidra biònica", el: "ombra", el2: "neo", desc: [
    "Ha arribat a la Metròpoli freda: la lava apagada i els tres caps caiguts. Només llança una flama, com qualsevol comuna.",
    "S'hi acostuma: se li encén un nucli al pit, amb venes de circuit. Fa més mal, però encara dispara a una sola.",
    "Desperta: des del nucli, el cos i els colls es cobrixen de metall i la lava es fa corrent. Tornen els tres caps.",
    "Sobrecarregada: les potes i la cua són pistons i dos caps ja són màquina. Ara els tres caps disparen làsers roigs. Cada 10, un raig combinat més fluix.",
    "De neó: un drac de tres caps fet màquina, amb aletes de radiador. Ombra i neó: tres làsers roigs, veu a fosques (l'apagada no l'adorm) i, cada 8, el raig combinat: els tres caps junten un làser enorme que travessa un tram sencer del camí (×3,2)."],
    mt: { laser: true }, phase4: { darkSight: true, special: { every: 8, type: "raigcombinat", len: 380, mult: 3.2 } } },
  reservafosa: { name: "Jardí vertical", el: "natura", el2: "fisic", desc: [
    "Ha arribat a la Metròpoli trencada: l'arc de biorock, gris i esquerdat. Només llança un tros de calç, com qualsevol comuna.",
    "S'hi acostuma: l'arc s'esquerda i hi creix molsa. Fa més mal, però encara dispara a una sola.",
    "Desperta: darrere, una paret de rajola a mig fer amb les primeres jardineres. Torna a marcar les reserves.",
    "Sobrecarregada: la paret plena de jardineres, amb l'esquelet de l'arc. Ara llança testos amb flors que es trenquen damunt de la distracció. Cada 10, dues jardineres al camí.",
    "De neó: una façana feta jardí. Natura i físic: els testos, les reserves que fan més mal, i els munts de ferralla de l'abast es fan jardineres (ja no es tornen a muntar); cada 8, cauen tres jardineres al camí i hi fan zones de flors que enganxen i fan mal."],
    mt: { shot: "test", reserve: { radius: 120, slow: 0.4, weak: 0.25, elec: 1, multi: true, garden: true, html: rs => tdMtGardenHtml(rs) } }, phase4: { melt: true, reserve: { radius: 130, slow: 0.4, weak: 0.3, elec: 1.4, multi: true, garden: true, html: rs => tdMtGardenHtml(rs) }, special: { every: 8, type: "jardineres", n: 3, len: 240, dur: 5, root: 0.8, dps: 0.5 } } },
  boscsubmari: { name: "Selva de l'autopista", el: "natura", el2: "fisic", desc: [
    "Ha arribat a la Metròpoli sec: el kelp gris i caigut. Només llança una fronda, com qualsevol comuna.",
    "S'hi acostuma: el kelp es fa heura, verd i amb fulles. Fa més mal, però encara dispara a una sola.",
    "Desperta: davall de l'heura s'alcen els pilars d'una autopista. Torna a fer la xarxa.",
    "Sobrecarregada: el tauler de l'autopista es tanca dalt, amb el cartell A-7 tapat de fulles. Ara llança trossos d'asfalt amb heura, que frenen un moment. Cada 11, una selva més curta.",
    "De neó: una autopista que la selva s'ha menjat. Natura i físic: els trossos d'asfalt amb heura i, cada 9, la selva: les enfiladisses creixen damunt d'un tram de carretera durant 5 s; les que hi entren queden enganxades un segon i hi perden vida."],
    mt: { dmg: 24, role: "single", shot: "asfalt" }, phase4: { special: { every: 9, type: "selva", len: 220, dur: 5, root: 1, dps: 0.5 } } },
};
// (15/12) les fases a la Metròpoli: el mateix (mal, mons), amb noms i colors de ciutat (de gris a rosa neó)
const TD_MH_PHASES_METRO = [
  { name: "Desconnectada", color: "#8a8a98", bolt: ["#8a8a98", "#e6e6ee", "#c0c0cc"] }, { name: "Reiniciant", color: "#a08ab8", bolt: ["#a08ab8", "#f0eaff", "#cfc0e8"] },
  { name: "Connectada", color: "#c08ad8", bolt: ["#c08ad8", "#fbeaff", "#e0c0f0"] }, { name: "Sobrecarregada", color: "#e07ae8", bolt: ["#e07ae8", "#fff0ff", "#4af0ff"] },
  { name: "De neó", color: "#ff4ad8", bolt: ["#ff4ad8", "#fff0fb", "#4af0ff"] }].map((m, i) => ({ ...TD_MH_PHASES[i], ...m }));
// (24/12) Les Matrícules de la Metròpoli a la Glacera: el nom, els elements de la forma boreal (un, de gel), la descripció de cada fase (0-4) i el que
// canvia a la 4 (la Gemma d'aurora, en passar el món 5). Dibuixos: tdMhGlac (js/td/art/20-glacera-boreals.js); combat: js/td/battle/20-glacera-boreals.js
const TD_MH_GLAC_DATA = {
  gratacel: { name: "Palau de glaç", el: "gel", el2: "llum", phase4: { special: { every: 8, type: "palauglac", n: 3, dur: 7, every2: 0.6, radius: 95, mult: 0.5, gela: 0.9 } }, desc: [
    "Ha arribat a la Glacera dins d'un bloc de gel sencer. Darrere del gel, les finestres quasi no fan llum: només llança un feix fluix, com qualsevol comuna.",
    "El bloc s'ha partit. Darrere de tot, les quatre torres menudes ja s'han fet de gel. Fa més mal, però encara dispara a una sola.",
    "Les torres del mig també són de gel, i el feix torna a ramificar-se en Y. Encara no recorda com es replica.",
    "Totes les torres són agulles de gel i a l'engranatge de π li han crescut les branques d'un floc. Torna la rèplica: naixen dos gratacels menuts al seu costat.",
    "Boreal (imbuït amb la Gemma d'aurora): un palau de glaç amb set torres iguals, cada una a escala 0,6 de l'altra. Gel i llum: el feix fractal i, cada 8 tirs, les rèpliques naixen a la vora del camí: tres torres de gel que, durant 7 s, congelen la primera vegada les que passen i els van fent mal."] },
  nauping: { name: "Trencaglaç", el: "gel", el2: "ombra", phase4: { special: { every: 7, type: "trencaglac", stun: 1.6, mult: 1.5, aigua: { len: 210, dur: 6, slow: 0.5, dps: 0.8 } } }, desc: [
    "Ha arribat a la Glacera dins d'un bloc de gel sencer. Els rotors no giren. Només llança un ping fluix, com qualsevol comuna.",
    "El bloc s'ha partit i la nau hi jau damunt, amb neu a les ales. Fa més mal, però encara dispara a una sola.",
    "El gel s'ha desfet i ara sura: la proa se li ha fet de gel i li ha eixit una xemeneia. El raig torna a pegar més com més lluny.",
    "Ja és un vaixell, amb pont, dues xemeneies i hèlix. Torna l'abducció: alça la més forta i la torna al principi.",
    "Boreal (imbuïda amb la Gemma d'aurora): un trencaglaç que partix la placa amb la proa, amb el sonar davall de l'aigua. Gel i ombra: el ping de sempre i, cada 7 tirs, l'abducció, que deixa el gel partit al camí: durant 6 s, les que hi cauen naden a mitja velocitat i reben mal."] },
  mecha: { name: "Gòlem de gel", el: "gel", el2: "fisic", phase4: { trossos: { n: 4, k: 0.4, radius: 190 }, special: { every: 6, type: "potadagel", radius: 130, mult: 2.4, stun: 1, gela: 1.3 } }, desc: [
    "Ha arribat a la Glacera dins d'un bloc de gel sencer. Només es mou el punt roig del visor. Pega un colp fluix, com qualsevol comuna.",
    "El bloc s'ha partit fins a la cintura i als muscles li han crescut cristalls. Fa més mal, però encara pega a una sola.",
    "Els braços ja són de gel: el puny és un bloc sencer. Torna l'esquitx i el ganxo. Encara no recorda la potada.",
    "El cos i les cames són blocs de gel; el cap encara és el de sempre. Torna la potada.",
    "Boreal (imbuït amb la Gemma d'aurora): un gòlem de gel amb un cor d'aurora al pit. Gel i físic: el puny esclata i quatre trossos boten a les del voltant (un 40 %) i, cada 6 tirs, la potada deixa tot el grup congelat 1,3 s."] },
  ciutatintel: { name: "Ciutat en una bola de neu", el: "gel", el2: "llum", phase4: { dmg: 38, mtShot: "globus", special: { every: 6, type: "bolaneu", mult: 1.2, per: 0.2, max: 3, slow: 0.35, dur: 4, roig: 0.8 } }, desc: [
    "Ha arribat a la Glacera dins d'un bloc de gel sencer. Els semàfors, apagats. Només envia un paquet de dades, com qualsevol comuna.",
    "El bloc s'ha partit i les teulades són blanques. Fa més mal, però encara dispara a una sola.",
    "Algú l'ha posada damunt d'una peanya. Tornen els semàfors intel·ligents als carrers.",
    "Ara la tapa una bola de vidre, i la peanya té tres botons. Torna la xarxa de dades.",
    "Boreal (imbuïda amb la Gemma d'aurora): la ciutat sencera dins d'una bola de neu, amb aurora i tot. Gel i llum: els semàfors de sempre i, cada 6 tirs, a més de la xarxa de dades, la bola s'agita: neva a tot el mapa, totes van un 35 % més a poc a poc 4 s i les del seu abast troben el semàfor en roig."] },
  parallamps: { name: "Antena d'aurores", el: "electric", el2: "gel", phase4: { special: { every: 7, type: "tempestasolar2", len: 760, speed: 300, mult: 1.6, raig: 0.7, slow: 0.3, slowDur: 2.5 } }, desc: [
    "Ha arribat a la Glacera dins d'un bloc de gel sencer. El núvol s'ha quedat fora. Només cau un llamp fluix, com qualsevol comuna.",
    "El bloc s'ha partit i el terrat és blanc. Fa més mal, però encara pega a una sola.",
    "El núvol s'ha gelat i a la punta ha aparegut un anell de llum. El llamp torna a botar a una altra, i torna la ràfega.",
    "El núvol se n'ha anat: ara, damunt, hi ha la primera aurora, i els anells ja són tres. Torna la tempesta.",
    "Boreal (imbuïda amb la Gemma d'aurora): una antena amb un cristall a la punta que crida les tempestes solars. Elèctric i gel: el llamp de sempre i, cada 7 tirs, tempesta solar: una cortina d'aurora recorre el camí cap a l'entrada, pega a totes les que troba, les alentix i va soltant raigs."] },
  gatscarrer: { name: "Els gats de Freyja", el: "gel", el2: "fisic", phase4: { special: { every: 6, type: "carrofreyja", n: 6, mult: 1.4, carro: 1.1, speed: 420, len: 900, fall: 0.85, knock: 40, boss: 6 } }, desc: [
    "Ha arribat a la Glacera dins d'un bloc de gel sencer. Els tres gats miren des de dins. Només en bota un, com qualsevol comuna.",
    "El bloc s'ha partit i la paret és blanca. Fan més mal, però encara van a per una de sola.",
    "Han deixat el carreró: els ha crescut el pèl dels gats del nord i tiren de la caixa, que ara té rodes. Tornen les emboscades.",
    "La caixa s'ha fet un carro de fusta. Torna la colònia: sis gats boten alhora.",
    "Boreals (imbuïts amb la Gemma d'aurora): els gats que tiren del carro de la deessa Freyja. Gel i físic: les emboscades de sempre i, cada 6 tirs, el carro es posa en marxa: creua el camí cap a l'entrada, arrolla i espenta arrere tot el que troba, i mentrestant sis gats boten a esgarrapar."] },
  riurenat: { name: "Riu del desgel", el: "gel", el2: "natura", phase4: { blocs: { every: 7, n: 4, len: 420, speed: 260, mult: 0.8, knock: 55, boss: 8 } }, desc: [
    "Ha arribat a la Glacera dins d'un bloc de gel sencer. El riu no corre. Només l'aigua que en regalima fa un poc de mal, com una comuna.",
    "El bloc s'ha partit, però el riu encara té una placa de gel damunt. Fa més mal.",
    "L'asfalt s'ha fet riba nevada i el riu torna a córrer, amb els primers blocs. Tornen les ones.",
    "Han crescut cristalls als costats i baixen més blocs. Torna la plaga de mosquits.",
    "Boreal (imbuït amb la Gemma d'aurora): el riu del desgel, davall de l'aurora. Gel i natura: les ones i els mosquits de sempre i, cada 7 s, quatre blocs de gel baixen pel camí cap a l'entrada i s'emporten arrere el que troben (els caps, molt poc)."] },
  selvaurbana: { name: "Nidhogg", el: "gel", el2: "ombra", phase4: { dmg: 55, ivy: null, ale: { w: 66, k: 0.65 }, mtShot: "alenegre", special: { every: 6, type: "engolix", mult: 5, per: 0.08, max: 10 } }, desc: [
    "Ha arribat a la Glacera dins d'un bloc de gel sencer. L'arbre dorm. Només li cau una fulla, com a qualsevol comuna.",
    "El bloc s'ha partit i la copa és blanca. Fa més mal, però encara llança a una sola.",
    "Les plaques d'asfalt s'han fet de gel i a la copa han nascut tres llumetes: són mons. Torna l'heura.",
    "És Yggdrasil, l'arbre que aguanta els nou mons. Tornen les arrels que esclaten. Entre elles, si mires bé, hi ha un ull blau.",
    "Boreal (imbuïda amb la Gemma d'aurora): Nidhogg, el drac que rosegava les arrels, s'ha menjat l'arbre. Gel i ombra: tira un alé negre que travessa tot el que troba fins a la distracció (a la resta, un 65 %). Cada 6 tirs crida i la seua ombra ix de davall de terra i mossega la més forta amb ×5. Si se la menja, pega un 8 % més durant l'onada (fins a un 80 %). Als caps, només els mossega."] },
};
const TD_MH_PHASES_GLAC = [
  { name: "Congelada", color: "#7f9fb4", bolt: ["#7f9fb4", "#e6f2f8", "#b4ccd8"] }, { name: "Desgelant-se", color: "#7fb8d4", bolt: ["#7fb8d4", "#eaf8ff", "#b8e0f0"] },
  { name: "Gebrada", color: "#7fd8f4", bolt: ["#7fd8f4", "#effcff", "#c8f0ff"] }, { name: "Cristal·litzada", color: "#8affd4", bolt: ["#8affd4", "#f0fffa", "#a8ecff"] },
  { name: "Boreal", color: "#3dffa8", bolt: ["#3dffa8", "#f0fffa", "#b46aff"] }].map((m, i) => ({ ...TD_MH_PHASES[i], ...m }));
// per Matrícula: el segon element de la forma abissal, el nom, la descripció de cada fase i què canvia a la 4
const TD_MH_ABYSS = {
  quantic: { el2: "aigua", name: "Processador abissal",
    desc: [
      "Ha arribat a l'Abisme apagat: el xip s'ha esquerdat, el rellotge s'ha parat i el qubit ja no gira. Només llança una espurna de càrrega, com qualsevol criatura comuna.",
      "S'hi acostuma: se li enganxen percebes i algues, l'aigua torna a fer brillar el circuit i un cristall de quars torna a girar. Fa més mal, però encara dispara a una sola distracció.",
      "Desperta: el rellotge torna a fer tic i el raig torna a saltar de distracció en distracció (cada 4 tics, el doble). Encara no recorda el col·lapse.",
      "Potenciada: el corall li fa de corona i el plàncton de l'Abisme li carrega els cristalls. Torna el col·lapse, ja del lila de l'Abisme: cada 10 tirs, tot el que hi ha fins a quasi el doble de l'abast rep un poc de mal i es queda parat.",
      "Fusionada amb l'Abisme: el xip s'ha fet de pedra fosca amb venes de llum, les potes són tentacles i la bola de càrrega penja d'un esquer, com els peixos de les fosses. Electricitat i aigua: el raig salta més vegades i el col·lapse abissal arrossega tot el que pilla cap a un remolí fosc i el deixa parat més estona." ],
    phase4: { chain: { jumps: 7, falloff: 0.88, radius: 240 }, special: { every: 10, type: "collapse", stun: 0.9, area: 2.1, abyss: true } } },
  dron: { el2: "llum", name: "Batiscaf abissal",
    desc: [
      "Ha arribat a l'Abisme caigut: l'aigua li ha parat les hèlices, té un braç doblegat i no s'alça del seu buit. Només dispara el flaix d'una lent, com qualsevol criatura comuna.",
      "S'hi acostuma: les hèlices tornen a girar a poc a poc dins de l'aigua, se li enganxen percebes i algues i la brúixola torna a funcionar. Fa més mal, però encara no s'enlaira.",
      "Desperta: li creix una cúpula de vidre i torna a nadar per tot el mapa damunt de la distracció més avançada, disparant els flaixos de les dues lents. Encara no recorda l'escaneig.",
      "Potenciada: la cúpula ja és una campana lila, els braços pengen com tentacles amb aletes i li ixen serrells. Torna l'escaneig, ja del lila de l'Abisme: les del con queden marcades i reben un poc de mal.",
      "Fusionada amb l'Abisme: un batiscaf fet medusa, amb la campana de vidre, tentacles amb llums a la punta i un focus que il·lumina el fons. Natura i llum: cada 10 tirs, escàner de fosa: el feix de llum fa una volta sencera, i totes les distraccions del voltant queden marcades més estona (reben un 45 % més de dany), es veuen encara que s'amaguen i reben mal." ],
    phase4: { special: { every: 10, type: "scan", radius: 240, vuln: 0.45, dur: 5, abyss: true } } },
  pimare: { el2: "aigua", name: "Mare del kelp",
    desc: [
      "Ha arribat a l'Abisme ofegat: el pi s'ha ajupit, s'ha tornat gris i ja no fa pinyes al capdamunt. Només llança la pinya que li queda, com qualsevol criatura comuna.",
      "S'hi acostuma: li pengen algues de les branques, li ixen percebes al tronc i, al costat, comença a créixer una tija de kelp. Fa més mal, però encara no fa anells ni arriba a les seues.",
      "Desperta: el kelp creix i les pinyes es tornen vesícules de llum. Torna a fer l'anell del tronc cada 3 atacs i les seues arrels tornen a arribar a les criatures de natura (+25 %). Encara no atrapa.",
      "Potenciada: el pi quasi ha desaparegut darrere de dues tiges de kelp lila amb vesícules enceses, i els anells del tronc brillen. Torna l'atrapada, ja del lila de l'Abisme: les del voltant de la tocada queden atrapades i reben un poc de mal.",
      "Fusionada amb l'Abisme: un kelp gegant de tres tiges que onegen, ple de vesícules de llum, que naix d'un tronc fet tapís brillant. Natura i aigua: les seues arrels arriben més fort (+35 %) i, cada 12 atacs, bosc de kelp: les fulles atrapen tot el que hi ha en un radi molt gran, el corrent les arrossega cap enrere i reben mal." ],
    phase4: { aura: { radius: 380, dmg: 0.35, el: "natura" }, special: { every: 12, type: "root", radius: 320, dur: 2, abyss: true } } },
  os: { el2: "ombra", name: "Ós d'aigua",
    desc: [
      "Ha arribat a l'Abisme xop i rendit: no té forces per eixir del cau. Només llança una gota de mel des de dins, com qualsevol criatura comuna.",
      "S'hi acostuma: li ixen brànquies al coll, el pelatge se li fa llis i el cau s'omple d'algues. Fa més mal, però encara no ix a córrer.",
      "Desperta: el cos se li allarga en segments, li ixen sis potes amb urpes i el morro es fa un tub. Torna a eixir del cau, corre pel camí i mossega. Encara no recorda el grunyit.",
      "Potenciada: ja quasi és un tardígrad, translúcid i lila, de huit potes, i el cau brilla. Torna el grunyit, ja del lila de l'Abisme: les del voltant reculen, es queden parades i reben un poc de mal.",
      "Fusionada amb l'Abisme: un ós d'aigua gegant, el tardígrad que aguanta fins a les fosses, amb llums pel cos i un cau de cristalls. Físic i ombra: cada 12 mossos, criptobiosi: s'arrebossa en una bola de cutícula i rodola pel camí cap a l'entrada, apartant i fent mal a tot el que troba." ],
    phase4: { walker: { speed: 190, reach: 600, rest: 1.6, bite: 0.45, radius: 80, poison: { dps: 0.6, dur: 3 } }, special: { every: 12, type: "growl", push: 140, stun: 0.6, radius: 200, abyss: true, roll: { len: 520, speed: 360, push: 90, stun: 0.5, mult: 2 } } } },
  aguila: { el2: "ombra", name: "Àguila de mar",
    desc: [
      "Ha arribat a l'Abisme xopa: amb les plomes mullades no pot volar i es queda a la roca amb les ales plegades. Només llança una ploma des d'allí, com qualsevol criatura comuna.",
      "S'hi acostuma: les puntes de les ales es tornen aletes, a la roca hi ha percebes i algues i el plomatge agafa el color de l'aigua. Fa més mal, però encara no s'enlaira.",
      "Desperta: ja és una rajada, l'àguila de mar: el bec s'ha fet morro, les ales són aletes llargues i té cua de fuet. Torna a nadar fent voltes damunt de la distracció més avançada, marcant les del voltant (+35 %) i frenant-les. Encara no recorda el xiscle.",
      "Potenciada: lila, amb taques de llum a les aletes. Torna el xiscle, ja del lila de l'Abisme: les marcades es queden quietes i reben un poc de mal.",
      "Fusionada amb l'Abisme: una manta gegant de taques que brillen, amb banyes i la punta de la cua encesa. Físic i ombra: cada 10 atacs, l'ombra de la manta passa per tot el camí cap a l'entrada; les que tapa es queden quietes, reben mal i queden marcades." ],
    phase4: { sky: { mark: 0.45, slow: 0.3, radius: 1.4 }, special: { every: 10, type: "screech", dur: 1.4, abyss: true, shade: { len: 900, speed: 520, stun: 1.4, mult: 1.6 } } } },
  brigada: { el2: "aigua", name: "Fumarola negra",
    desc: [
      "Ha arribat a l'Abisme apagada: el bidó de la torxa ha caigut i el batefocs ha quedat a terra. Només llança una brasa que encara crema, com qualsevol criatura comuna.",
      "S'hi acostuma: el bidó es redreça, se li enganxen percebes i, del broc, en lloc de foc ixen bombolles calentes. Fa més mal, però encara no fa línies.",
      "Desperta: el bidó s'ha cobert de minerals i ja és mig xemeneia, amb cucs de tub al costat i fum que puja. Torna a fer la creu de línies, ara d'aigua bullent, fins als carrers del seu abast. Encara no recorda el front.",
      "Potenciada: ja és una xemeneia de roca amb venes de lava lila. Torna el front, ja del lila de l'Abisme: de cada línia ix un front que avança pel camí cap a l'entrada i crema al seu pas.",
      "Fusionada amb l'Abisme: una fumarola negra alta i esquerdada, plena de cucs de tub, que no para de traure fum negre. Foc i aigua: les línies són de lava i, cada 6 atacs, erupció: de cada línia ix un front de fum negre i lava molt més llarg i fort." ],
    phase4: { front: { len: 560, speed: 200, dps: 6.5 }, special: { every: 6, type: "front", abyss: true } } },
  turing: { el2: "ombra", name: "Nàutil de Turing",
    desc: [
      "Ha arribat a l'Abisme encallada: la màquina s'ha tombat, la cinta s'ha esquinçat i la roda dentada no gira. Només llança el 0 de la cinta, com qualsevol criatura comuna.",
      "S'hi acostuma: es redreça, se li enganxen percebes i la punta de la cinta comença a enrotllar-se en espiral. Fa més mal, però encara no escriu a les distraccions.",
      "Desperta: la cinta ja s'ha enrotllat en una closca, amb un 0 o un 1 a cada cambra. Torna a llançar per torns el 0 i l'1 i a escriure'ls: les de l'1 reben el doble de mal i les del 0 van més lentes. Encara no recorda el HALT.",
      "Potenciada: la closca és lila i grossa, i del forat ixen tentacles. Torna el HALT, ja del lila de l'Abisme: totes les del mapa es queden parades i reben un poc de mal.",
      "Fusionada amb l'Abisme: un nàutil de dues voltes i mitja, amb tota la cinta a les cambres i un ram de tentacles. Elèctric i ombra: cada 12 tirs, HALT de tinta: deixa anar un núvol de tinta per tot el mapa; totes es queden parades més estona i, mentre dura, reben més mal." ],
    phase4: { special: { every: 12, type: "halt", stun: 2.5, abyss: true, vuln: 0.3 } } },
  matriu: { el2: "aigua", name: "Petxina inversa",
    desc: [
      "Ha arribat a l'Abisme desfeta: un claudàtor ha caigut i les entrades de la matriu s'han mullat. Només llança el claudàtor que li queda dret, com qualsevol criatura comuna.",
      "S'hi acostuma: els claudàtors es comencen a corbar com si foren valves i se'ls enganxen percebes. Fa més mal, però encara només en llança un i no elimina res.",
      "Desperta: els claudàtors ja són quasi valves. Torna a llançar-ne dos, que travessen tot el que troben en línia recta, i torna a eliminar les que tenen menys d'un 15 % de vida (det = 0). Encara no recorda l'A⁻¹.",
      "Potenciada: les valves són d'una cloïssa lila amb costelles, i al mig hi ha la perla del determinant. Torna l'A⁻¹, ja del lila de l'Abisme: les del seu abast caminen cap enrere i reben un poc de mal.",
      "Fusionada amb l'Abisme: una cloïssa gegant oberta, amb el mantell que oneja i una perla de llum (−1). Buit i aigua: cada 12 tirs, marea inversa: una onada que s'obri des de la petxina fa caminar cap enrere més estona totes les de l'abast i les colpeja." ],
    phase4: { special: { every: 12, type: "invert", dur: 3, abyss: true } } },
  vm: { el2: "llum", name: "Escafandre virtual",
    desc: [
      "Ha arribat a l'Abisme amb la pantalla trencada i apagada, i la roda dentada no gira. Només llança el claudàtor <, com qualsevol criatura comuna.",
      "S'hi acostuma: la pantalla torna a encendre's fluixa, se li enganxen percebes i la roda torna a girar. Fa més mal, però encara no pega en zona.",
      "Desperta: el monitor s'arredoneix i li ixen cargols com a un ull de bou. Torna a fer mal en zona amb els dos claudàtors. Encara no recorda com virtualitzar.",
      "Potenciada: ja és el casc d'un bus, lila, amb la vàlvula de l'aire i el tub. Torna la virtualització, ja del lila de l'Abisme: les 2 més fluixes de l'abast lluiten a favor teu.",
      "Fusionada amb l'Abisme: un escafandre amb tres ulls de bou de llum un dins de l'altre i el tub que treu bombolles. Buit i llum: cada 8 atacs virtualitza les 3 més fluixes de l'abast, que tornen pel camí com peixos de fanalet i peguen més fort." ],
    phase4: { special: { every: 8, type: "vm", n: 3, dps: 60, drain: 0.1, abyss: true } } },
  sumatori: { el2: "aigua", name: "Eriçó Σ",
    desc: [
      "Ha arribat a l'Abisme rovellat: la Σ s'ha apagat i els braços no sumen. Només llança un + menut, com qualsevol criatura comuna.",
      "S'hi acostuma: al voltant de la Σ li ixen les primeres punxes i se li enganxen percebes. Fa més mal, però encara no suma.",
      "Desperta: les punxes ja fan un eriçó de mar i torna a sumar: com més seguits pega a la mateixa distracció, més forts els +, sense límit. Encara no llança la Σ.",
      "Potenciada: un eriçó lila de setze punxes. Torna la Σ, ja del lila de l'Abisme: cada 6 colps la llança i on cau fa un colp enorme en tota la zona.",
      "Fusionada amb l'Abisme: un eriçó de vint-i-quatre punxes amb la punta encesa i la Σ de llum. Buit i aigua: la Σ que llança esclata en una corona de punxes que arriba més lluny i pega més fort (també suma el que porta acumulat)." ],
    phase4: { sigma: { every: 6, blast: 9, radius: 210 } } },
  spaghetti: { el2: "ombra", name: "Codi Sifonòfor",
    desc: [
      "Ha arribat a l'Abisme pansit: els fideus s'han estovat i s'han aplanat, i la forquilla ha caigut. Només llança un cap de fideu, com qualsevol criatura comuna.",
      "S'hi acostuma: els fideus es redrecen, agafen el color de l'aigua i se'ls enganxen percebes. Fa més mal, però encara no rebota.",
      "Desperta: als fideus els ixen campanetes de medusa. Torna a llançar els dos caps, que reboten entre 4 distraccions a l'atzar fent un mal a l'atzar i les deixen enredades. Encara no recorda el GOTO.",
      "Potenciada: ja és una colònia de sifonòfor, cadenes lila de campanetes amb un flotador a dalt. Torna el GOTO, ja del lila de l'Abisme: la més avançada salta a un lloc a l'atzar del camí i rep un poc de mal.",
      "Fusionada amb l'Abisme: un sifonòfor llarg de campanetes de llum, amb el flotador gros i tentacles, que encara du el goto escrit. Arcà i ombra: cada 12 tirs, GOTO de fosa: les 3 més avançades salten a un lloc a l'atzar del camí i reben mal." ],
    phase4: { special: { every: 12, type: "goto", upTo: 0.75, n: 3, abyss: true } } },
  xarxa: { el2: "llum", name: "Tapís de les fosses",
    desc: [
      "Ha arribat a l'Abisme pansida: els tres bolets s'han ajupit, els barrets han caigut i la xarxa de fongs s'ha trencat. Només llança una espora apagada, com qualsevol criatura comuna.",
      "S'hi acostuma: els bolets es redrecen un poc, li ixen algues i percebes al peu i tornen a la xarxa unes gotes de llum. Fa més mal, però encara no arriba a les altres criatures.",
      "Desperta: els bolets es tornen a alçar, amb serrells com de medusa, i la xarxa torna a brillar: arriba a totes les criatures del mapa i, quan qualsevol pega, el fong també hi fa mal. Encara no recorda l'esporada.",
      "Potenciada: els barrets es fan campanes translúcides amb les làmines enceses i un tapís de llum s'estén per la base. Torna l'esporada, ja del lila de l'Abisme: les distraccions de l'abast de cada criatura, colpejades i més lentes.",
      "Fusionada amb l'Abisme: tres campanes de llum que suren damunt d'un tapís de bacteris que brillen, com els de les fosses, i la xarxa feta fils de llum: les criatures connectades (fins a 720) fan llum a la foscor. Natura i llum: el fong pega més fort i, cada 10 tirs, bioluminescència: tot el mapa s'encén, i les distraccions de l'abast de cada criatura queden enlluernades (molt més lentes) i colpejades." ],
    phase4: { link: { radius: 720, mult: 0.8, cd: 0.3 }, special: { every: 10, type: "spores", mult: 2.8, slow: 0.5, dur: 3, all: true, abyss: true } } }, // (08/12: abast 720, molt però no tot el mapa)
};
const tdMhPhaseMult = p => TD_MH_PHASES[p]?.mult ?? 1;
const tdBase = m => TD_MODE_BASE[m] || m;
const tdFieldsOf = mode => Object.keys(TD_SUBJECTS).filter(s => TD_SUBJECTS[s].mode === tdBase(mode));
// Temps que tarda a tornar a créixer la peça que llança una criatura (regrow a la seua fitxa; per defecte 0,7 s)
const tdRegrowTime = id => TD_DEFENDERS[id].regrow || 0.7;
// (20/12) les Úniques són de la sala on estàs (totes): així entren a l'equip, al grimori i al combat de qualsevol sala
const tdUniq = id => !!TD_DEFENDERS[id]?.uniq;
const tdModeOf = id => TD_DEFENDERS[id].uniq ? (typeof tdRoom !== "undefined" && tdRoom ? tdRoom : TD_SUBJECTS[TD_DEFENDERS[id].subj].mode)
  : TD_DEFENDERS[id].mode || TD_SUBJECTS[TD_DEFENDERS[id].subj].mode;
// el dany de les Úniques, segons el planeta: com una mítica d'eixe planeta
const TD_UNIQ_PLANET = { terra: 1, abisme: 1.4, metropoli: 1.5, glacera: 1.5 }; // (20/12: amb el bot, a Nv. 1 com les mítiques de cada planeta)

// Punts d'estrella (espores al bosc): els dona una tirada quan el camp no té criatura d'aquella raresa (no tots tenen
// les cinc) i, a vegades (TD_POINT_SWAP), una tirada per davall de llegendari en lloc de la còpia. Quants: TD_POINT_GAIN.
// Amb punts es compren còpies de qualsevol criatura de la carrera (menys la mítica): valor de la raresa × TD_POINT_COPY.
const TD_POINT_GAIN = { comu: 1, rar: 3, epic: 8 }; // com més rara la tirada, més punts
const TD_POINT_SWAP = 0.15;
const TD_POINTS = {
  informatic: { name: "punts d'estrella", one: "punt d'estrella", icon: "⭐" },
  forestal:   { name: "espores", one: "espora", icon: "🍄" },
};
const TD_POINT_COPY = 5;
const TD_MYTHIC_COPY = 1000; // una còpia d'una mítica que ja tens (al grimori), amb estreles / espores

// Correu de la sala: missatges de l'equip, sobretot per a compensar errors del joc. Cada un es recull una vegada per
// partida (td.mail guarda els recollits). gift.pergamins: tants de cada camp (de les dues sales). Els nous, a dalt.
const TD_MAIL = [
  // (20/12) l'aniversari d'Alba (8/12, amb retard) i l'esdeveniment de Nadal (del 20/12 al 6/1: show). Regalen una
  // criatura Única (gift.creature: només en els del codi). Els ids no es canvien: el regal es recull una sola vegada
  { id: "nadal-2026", date: "20/12/2026", show: ["20/12/2026", "06/01/2027"], local: true, from: "L'equip de l'estudi", title: "🎄 Bon Nadal!",
    text: "Fins al 6 de gener, Nadal a l'estudi:\n• Un regal per a tu: el Tió, una criatura Única. Llança els regals que té davall de la manta, que esclaten en confeti, i de tant en tant «caga» una pluja de regals i maná. Serveix a totes les sales i a tots els planetes, ja arriba a ★5 i puja de nivell amb saber (al grimori, a la pestanya 🎁 Úniques).\n• A l'habitació ha aparegut una trampilla: baixa a la sala de Nadal de la nau. Allà pots provar les Matrícules d'Honor evolucionades (les abissals i les de neó), totes al màxim, amb maná infinit i distraccions sense fi. És només per jugar: no guarda res.\n• Al costat de l'arbre hi ha una capsa de joguets oberta. L'Oblit els ha donat corda: 24 onades que es juguen només amb eixes Matrícules, dos caps i dos vestits per a tu, un a l'onada 12 i l'altre a la 24. Els vestits es queden per a sempre i, fins al 6 de gener, el que portes posat dona una bonificació a tots els mons.\n\nBones festes!",
    gift: { creature: "tio" } },
  { id: "reis-2026", date: "23/12/2026", show: ["20/12/2026", "06/01/2027"], local: true, from: "L'equip de l'estudi", title: "🌟 Dos nivells més a la capsa de joguets",
    text: "Si has acabat les 24 onades dels joguets, ara en vénen dos de 50:\n• 🌟 El camí dels Reis: en acabar-lo, l'Estrella dels Reis, una criatura Única.\n• 🧪 El taller dels Reis: dona la fórmula per a fusionar l'Estrella amb el Tió.\nFins al 6 de gener." },
  { id: "aniversari-alba-2026", date: "20/12/2026", who: "parella", local: true, from: "Marc", title: "🎂 Per molts anys, Alba!",
    text: "feliç cum, <3", // (la carta és de Marc, paraula per paraula)
    gift: { creature: "granreina" } },
  // (15/12) compensació pels errors arreglats dels mons d'abans (la Metròpoli encara no es veu a la web publicada: no se'n parla)
  { id: "pegat-2026-12-15", date: "15/12/2026", from: "L'equip de l'estudi", title: "Notes del pegat (15/12) i perdó pels errors",
    text: "Errors arreglats:\n• El 8 o més de l'examen final donava sempre la mítica de la Terra, encara que estigueres a l'Abisme. Ara dona la del planeta on estàs.\n• Si t'equivocaves en apuntar una nota, no es podia canviar. Ara, al registre d'estudi, toca una nota per a corregir-la o esborrar-la (els pergamins de la diferència es tornen o es lleven).\n• Al mòbil, algunes demostracions del grimori no arrancaven. Ara, si no arranca, es torna a carregar sola, i cada demostració té el fons del seu planeta.\n\nCanvis:\n• L'Abisme és més difícil: les distraccions van guanyant vida fins a l'onada 30 (les primeres onades, igual que abans).\n• Les criatures que reben una millora d'una altra ja no porten una icona: brillen del color de la millora.\n\nAcí tens uns pergamins per les molèsties!",
    gift: { pergamins: 10 } },
  { id: "pegat-2026-12-08", date: "08/12/2026", from: "L'equip de l'estudi", title: "Notes del pegat (08/12): l'Abisme",
    text: "Alba, això va sobretot per a tu: la Cúpula de l'Abisme és la teua sala!\n\nNovetats:\n• L'acte 2 està obert: des de la nau es baixa a l'Abisme, amb la Cúpula (la teua) i l'Estació (la de Marc). La teua Matrícula de la Terra arriba ferida i es va restaurant; a l'altar es pot imbuir amb la Gemma de l'Abisme.\n• Quatre mons a cada sala. El 3 és de foscor: les distraccions a fosques es veuen com a siluetes i només les poden apuntar les criatures que fan llum o hi veuen, però el mal de zona sí que les toca. El 4 (nou!), «Els Escalons de la Marea Negra»: cada 3 onades puja la marea; els buits de baix queden davall de l'aigua (no s'hi pot tocar res i les criatures hi van lentes, menys les d'aigua) i amb la marea baixa ixen dos buits d'arena.\n• Distraccions noves al món 4: la Taca de quitrà (taca les criatures i les alenteix), el Vessament (deixa oli que accelera) i la Tortuga d'escombraries (es cura amb la marea alta).\n• Criatures de la Cúpula: Escullera, Tala de kelp, Gran Barrera, Disc de Secchi, Roseta CTD, ROV (ara patrulla i ataca amb el focus), Escórpora, Gamba pistola, Medusa immortal, Biorock, Santuari de cetacis i dues de noves: l'Estació de neteja i el Peix drac negre (mira l'altre missatge).\n• Matrícules d'Honor a l'onada 100 de cada món: Observatori submarí (un far), Banc de tonyines, Bosc submarí i, al món 4, la Clínica de l'escull (cura i protegeix les criatures).\n• La granoteta es vist amb el que donen els caps: diadema de petxines, pell de nàcar, bastó del calamar i, al món 4, la closca de tortuga (canvia la pell, la capa, la diadema i el llibre). La pell canvia també la diadema i el llibre.\n• Grimori: els botons de millorar queden sempre a baix i ja no et torna a dalt en millorar. El full de col·locar ja no s'amaga sol.\n• Préstecs: una criatura prestada només val al seu planeta.\n• Moltes animacions noves i el joc va més lleuger al mòbil." },
  // (l'id es manté: el missatge ja s'havia publicat i qui l'haja recollit no ha de rebre el regal dues vegades)
  { id: "perdo-2026-12-08", date: "08/12/2026", from: "L'equip de l'estudi", title: "Dues criatures noves a la Cúpula, i gràcies!",
    text: "Notes del pegat:\n• L'Estació de neteja ocupa el lloc del Corredor biològic: una gamba i un peix netejador van a les criatures del voltant i les deixen a tope (més mal i més cadència). Les netejades s'acumulen i, com més nivell té, més dona.\n• El Peix drac negre ocupa el lloc del Tauró balena: un franctirador de les fosses, amb un raig de molt d'abast que pega més fort a les de les fosques.\nSi tenies les d'abans, ja són les noves, amb el mateix nivell, estrelles i còpies.\n\nGràcies per jugar i per provar-ho tot (i pels avisos, que fan el joc millor)! Ací tens uns pergamins per a seguir.",
    gift: { pergamins: 10 } },
  { id: "pegat-2026-11-30", date: "30/11/2026", from: "L'equip de l'estudi", title: "Notes del pegat (30/11)",
    text: "Novetats:\n• Món 6: el camí canvia a l'atzar amb una tempesta (5 traçats, alguns amb diverses entrades), nous enemics (Rumor, Tres a la vegada) i, a l'onada 100, la Matrícula d'Honor (Sumatori Σ / Brigada forestal), el 7é buit de l'equip i el segon buit de préstec.\n• Al portal, cada món mostra la seua Matrícula d'Honor i les còpies que falten.\n• 📊 al combat: el dany que ha fet cada criatura en el món.\n• Amb els 15.000 de «sense límit», les millores ◆ tampoc tenen límit.\n• Les mítiques que ja tens es poden pujar amb 1.000 estreles / espores per còpia.\n• Túnica estelada i Bastó de lliris de mar: +15 % de maná i +15 % de saber. Pell de molsa redibuixada. La granoteta alça la mà quan agafa un bastó o la fona.\n• Per la finestra de l'habitació es veu la Vall d'Alba.\n• El correu ara es pot plegar.\n\nBalanç:\n• El cristall rep més mal com més avançat és el món i l'onada.\n• Pugen l'Ós de la mel, la Matriu inversa, el Codi Spaghetti, l'Àguila imperial, el Dron i la Xarxa del Bosc.\n\nArreglat:\n• Les arrels del Pi Mare arriben a l'Ós.\n• La Xarxa del Bosc es veu amb el dron i l'àguila.\n• Si traus una criatura de l'equip amb el món en marxa, ix del camp.\n• La Màquina virtual llança per torns les dues fletxes (‹ i ›)." },
  { id: "perdo-2026-11", date: "23/11/2026", from: "L'equip de l'estudi", title: "Perdó pels errors",
    text: "Hi ha hagut uns quants errors (estrelles que pujaven soles, el ×2 que no anava, el llibre que botava i armes massa fortes). Ja estan arreglats. Ací tens uns pergamins per les molèsties!",
    gift: { pergamins: 10 } },
  // who: només per a una persona (marc / parella); sense who, per a tots. pergamins: un número (de cada camp) o per camps
  // ({ alg: 10 }). stelles (punts d'estrella / espores) i saber sense límit: només en els del codi (local)
  { id: "matriu-2026-11", date: "30/11/2026", who: "marc", local: true, from: "L'equip de l'estudi", title: "Perdó per la Matriu inversa",
    text: "La Matriu inversa tenia un error: en recarregar el joc desapareixia, i també les criatures que havies fusionat per a fer-la. Ja està arreglat i te l'hem tornada. Ací tens uns pergamins de Matemàtiques per les molèsties!",
    gift: { pergamins: { alg: 10 } } },
  { id: "matriu-2026-11-alba", date: "30/11/2026", who: "parella", local: true, from: "L'equip de l'estudi", title: "Perdó per la Matriu inversa",
    text: "Hi ha hagut un error amb la Matriu inversa, una criatura d'Informàtica. A tu no t'ha afectat i els seus pergamins no et servirien, així que ací tens unes espores per al bosc!",
    gift: { stelles: { forestal: 100 } } },
];

// Raresa: probabilitat de la invocació (el mític no ix mai: només amb un 8 o més a l'examen final)
const TD_RARITIES = {
  comu:       { name: "Comú",       chance: 0.66,  color: "#b8c0cc", value: 1 },
  rar:        { name: "Rar",        chance: 0.27,  color: "#4aa8ff", value: 3 },
  epic:       { name: "Èpic",       chance: 0.06,  color: "#b48cff", value: 10 },
  llegendari: { name: "Llegendari", chance: 0.01,  color: "#ffc23f", value: 40 },
  mitic:      { name: "Mític",      chance: 0,     color: "#ff5ab0", value: 100 },
  // Matrícula d'Honor: no ix mai a l'altar; s'aconseguix a l'onada 100 d'un món (fusió o evolució, TD_FORGE)
  mh:         { name: "Matrícula d'Honor", chance: 0, color: "#ff3b4e", value: 200 },
  // (20/12) Única: criatures de regal (el correu). No ixen a l'altar ni es fusionen; arriben a ★5 i serveixen a totes
  // les sales i planetes (TD_UNIQ_PLANET: el seu dany s'ajusta al planeta on estàs)
  unica:      { name: "Única", chance: 0, color: "#e6d9ff", value: 100 },
};
// Quantes criatures iguals es poden posar alhora en un mapa, segons la raresa (perquè no s'omplin tots els buits de la
// mateixa). Pagant 10.000 de maná en el combat, el límit es dobla per a aquella partida del món (es guarda amb l'onada).
const TD_PLACE_LIMIT = { comu: 4, rar: 3, epic: 3, llegendari: 2, mitic: 1, mh: 1, unica: 1 };
const TD_LIMIT_DOUBLE_COST = 10000;
// (Marc, 29/12) En arribar al món 6 de la Forja (el 5, superat), de base ja en caben el doble, a tots els mons de la teua carrera; i el ×2 del combat dobla damunt d'això
const tdForjaDoble = (mode = tdA2Room()) => typeof tdForjaOn === "function" && tdForjaOn() && tdClearedIn(tdBase(mode) === "forestal" ? "fjf" : "fji", 5);
// Abans del ×2 de límit: pagant 5.000 de maná, les criatures d'aquell món es poden potenciar fins a ◆◆◆◆◆ (normalment, ◆◆◆).
// Es guarda amb l'onada (tdb.up5, va en el snapshot). El ×2 de límit ix després d'este.
const TD_UP5_COST = 5000;
// I quan s'ha passat l'onada 100 del món 5 de la sala (Servidor Abissal / El Cor del Bosc), després del ×2: pagant
// 15.000, sense límit de criatures iguals en aquell món ni de millores ◆ (tdb.nolim, en el snapshot)
const TD_NOLIMIT_COST = 15000;
// Has passat l'onada 100 del món n de la sala? (els del bosc són els mateixos números + 100)
const tdClearedIn = (mode, n) => (td.worlds?.[({ informatic: 0, forestal: 100, abi: 200, abf: 300, mti: 400, mtf: 500, gli: 600, glf: 700, fji: 800, fjf: 900 }[mode] || 0) + n]?.clears || 0) > 0;
// un planeta (una sala) està acabat quan s'han superat les 100 onades dels seus 6 mons: només llavors es pot passar d'acte
const tdPlanetDone = mode => [1, 2, 3, 4, 5, 6].every(n => tdClearedIn(mode, n));
const tdNoLimitOpen = mode => tdClearedIn(mode, 5);
const TD_PITY = { epic: 30, llegendari: 50, mitic: 200 }; // garantia per camp: èpic a la tirada 30, llegendari a la 50, mític a la 200
// Còpies totals per a cada estrela (★1 en traure-la; ★5 amb 11 còpies). Les que sobren es tornen saber.
// Pujar d'estrella costa saber (a més de les còpies): base × √(valor de la raresa) × multiplicador de l'estrella
const TD_STAR_COST = [1, 3, 8, 20];
const TD_STAR_COPIES = [1, 2, 4, 7, 11];
// Matrícula d'Honor: una còpia per estrela (cada vegada que tornes a passar l'onada 100 del seu món, una còpia més)
const TD_MH_COPIES = [1, 2, 3, 4, 5];

// Criatures. dmg: dany per atac · rate: atacs per segon · range: abast · cost: maná per a posar-la
// role: què fa a més del dany (vegeu js/td/battle.js). Tots els defensors fan dany.
// Criatures retirades (menys varietat, més qualitat): les còpies que en tenies passen a la de la mateixa raresa
// (matriu també era una criatura retirada que anava al Vector; el seu id es va tornar a fer servir per a la Matriu inversa
// i la convertia en Vector en carregar: ja no hi és. Els id retirats no es tornen a fer servir mai.)
const TD_MERGED = { escalar: "sumador", transposada: "vector", comentari: "puntcoma", bucle: "ifelse", recursio: "ifelse",
  falco: "mapatxe" }; // (22/12) el Falcó pelegrí de la Metròpoli, canviat pel Mapatxe abans de publicar-la
const TD_DEFENDERS = {
  // ---- Matemàtiques
  sumador:     { subj: "alg", rar: "comu", name: "Sumador", dmg: 6, rate: 1.6, range: 230, cost: 30, role: "single", alt: true,
                 desc: "Llança alternativament els dos + menuts que té de braços." },
  vector:      { subj: "alg", rar: "epic", name: "Vector", dmg: 30, rate: 0.5, range: 430, cost: 80, role: "pierce", aim: true,
                 special: { every: 8, type: "scale", mult: 2.5 },
                 desc: "La llança travessa tots els enemics que troba en línia recta. Cada 8 tirs, la multiplica per un escalar: ix el doble de gran i fa 2,5 × el dany." },
  determinant: { subj: "alg", rar: "llegendari", name: "Determinant |A|", dmg: 40, rate: 0.5, range: 300, cost: 120, role: "execute", execute: 0.15, alt: true, regrow: 2.2,
                 desc: "Colps molt forts, un braç cada vegada. Si a l'enemic li queda menys d'un 15 % de vida, det = 0: l'elimina." },
  lambda:      { subj: "alg", rar: "mitic", name: "Diagonalitzador λ", dmg: 30, rate: 1.0, range: 340, cost: 150, role: "single",
                 special: { every: 15, type: "align", area: 1.8, dur: 2, vuln: 0.5, vulnDur: 5 },
                 desc: "Cada 15 atacs alinea els enemics d'una zona molt gran (gairebé el doble del seu abast): els para 2 s (més com més habilitat té) i reben un 50 % més de dany durant 5 s." },
  // ---- Informàtica
  puntcoma:    { subj: "prg", rar: "comu", name: "Punt i coma", dmg: 4, rate: 2.4, range: 200, cost: 25, role: "single", alt: true,
                 desc: "Barat i rapidíssim: escup punts sense parar." },
  ifelse:      { subj: "prg", rar: "rar", name: "If / else", dmg: 11, rate: 1.0, range: 260, cost: 55, role: "smart", alt: true,
                 desc: "Si n'hi ha un de fort, li dispara a ell; si no, al més ràpid." },
  compilador:  { subj: "prg", rar: "llegendari", name: "Compilador", dmg: 28, rate: 0.6, range: 280, cost: 120, role: "aoe", aoe: 80,
                 special: { every: 12, type: "convert", dur: 4 },
                 desc: "Dany en zona. Cada 12 atacs compila l'enemic més feble i el torna aliat 4 s: camina cap enrere fent mal als altres i després torna a ser una distracció." },
  stack:       { subj: "prg", rar: "mitic", name: "Stack Overflow", dmg: 20, rate: 1.2, range: 300, cost: 150, role: "stacks", stacks: 20, blast: 18,
                 desc: "Cada atac apila. Amb 20 piles, el desbordament explota per tot el mapa (18 × el dany)." },
  // ---- Màquina (Informàtica: electrònica i fonaments de computadors)
  rellotge:    { subj: "maq", rar: "epic", name: "Rellotge de CPU", dmg: 10, rate: 0.8, range: 210, cost: 80, role: "clock", regrow: 0.8, every: 10,
                 desc: "Un cristall de quars que marca el compàs. A cada tic, l'ona quadrada que du a la cara baixa al camí i recorre tot el tram al seu abast, i colpeja tot el que hi ha. Cada 10 tics, un tic doble (2 × el dany)." },
  tesla:       { subj: "maq", rar: "llegendari", name: "Bobina de Tesla", dmg: 24, rate: 0.6, range: 300, cost: 120, role: "chain", projSpeed: 1.6,
                 chain: { jumps: 4, falloff: 0.82, radius: 210 }, special: { every: 10, type: "overload", jumps: 8, stun: 0.5 },
                 desc: "Llança la bola de càrrega que té dalt: en tocar, el raig salta d'una distracció a la més pròxima fins a 4 vegades, i perd força a cada salt. Cada 10 tirs, sobrecàrrega: salta 8 vegades sense perdre força i deixa cada distracció parada mig segon." },
  resistencia: { subj: "maq", rar: "rar", name: "Resistència", dmg: 9, rate: 1.2, range: 250, cost: 55, role: "slow", alt: true, regrow: 0.9,
                 slow: 0.35, slowDur: 2, band: { l: "#ff5a4a", r: "#c97a3a" },
                 desc: "Llança les bandes de colors del cos, una i una: cada banda s'estreny al voltant de la distracció i la frena (s'oposa al pas, com al corrent) mentre la porta posada." },
  condensador: { subj: "maq", rar: "mitic", name: "Condensador", dmg: 14, rate: 0.25, range: 300, cost: 150, role: "capacitor", projSpeed: 1.3,
                 charge: { blast: 11, radius: 120, stun: 0.8 },
                 desc: "No dispara mentre es carrega: entre les plaques puja la càrrega i l'electró del mig creix. Quan està ple, el llança d'un colp, com un canó, i esclata en zona (11 × el dany) amb un llamp a cada distracció del voltant, que es queden parades un moment." },
  // ---- Fauna (cinegètica i pesca)
  prismatics: { subj: "fau", rar: "rar", name: "Prismàtics", dmg: 38, rate: 0.42, range: 400, cost: 60, role: "single", alt: true, projSpeed: 2.4, regrow: 1.2,
                desc: "Els prismàtics d'observar fauna: veuen molt lluny i, alternant les dues lents, llancen el seu reflex, que pega fort a una sola distracció. Tir lent." },
  canya:      { subj: "fau", rar: "llegendari", name: "Canya de pescar", dmg: 0, rate: 0.04, range: 320, cost: 120, role: "hook", projSpeed: 1.1, regrow: 6,
                hook: { reel: 6, boss: 0.3 },
                desc: "Cada molt de temps llança l'ham. Si enganxa una distracció, la trau del camí i, recollint el fil a poc a poc, la porta fins a la canya: pescada, desapareix. Als caps els lleva un 30 % de la vida i tornen al camí." },
  rusc:       { subj: "fau", rar: "llegendari", name: "Rusc d'abelles", dmg: 6, rate: 0.5, range: 270, cost: 120, role: "swarm", projSpeed: 0.7, regrow: 1.6,
                poison: { dps: 8, dur: 4 }, special: { every: 8, type: "honey", radius: 75, slow: 0.55, dur: 6 },
                desc: "Deixa anar les abelles: cadascuna persegueix una distracció diferent i la pica amb verí, que li fa mal durant uns segons. Després tornen al rusc. Cada 8 eixides, l'abella porta mel i en deixa un toll al camí que frena el que el trepitja." },
  // ---- Lògica i dades (Informàtica)
  veritat:     { subj: "dad", rar: "rar", name: "Taula de veritat", dmg: 14, rate: 1.0, range: 260, cost: 60, role: "truth", alt: true, regrow: 0.8,
                 truth: { v: 1.6, f: 0.6, slow: 0.35, slowDur: 1.6 },
                 desc: "Una taula de veritat que llança, per torns, la V i la F de la seua columna. La V és certa: pega fort. La F és falsa: pega poc però deixa la distracció més lenta." },
  grans:       { subj: "dad", rar: "llegendari", name: "Llei dels grans nombres", dmg: 20, rate: 1.0, range: 300, cost: 120, role: "ramp", regrow: 0.8,
                 ramp: { step: 0.15, max: 12 }, special: { every: 10, type: "converge", dur: 5 },
                 desc: "Llança les dades de l'histograma. Com més tirs seguits fa a la mateixa distracció, més mal fa (+15 % cada tir, fins a quasi el triple); si en canvia, torna a començar. Cada 10 tirs, convergència: durant 5 s pega al màxim encara que canvie d'objectiu." },
  quantif:     { subj: "dad", rar: "llegendari", name: "Quantificadors ∀∃", dmg: 22, rate: 0.55, range: 320, cost: 120, role: "quant", alt: true, regrow: 1.2,
                 quant: { all: 0.35, one: 3 }, special: { every: 12, type: "forall", mult: 3 },
                 desc: "Alterna els dos quantificadors. ∀ (per a tot): un colp menut a totes les distraccions del mapa a la vegada. ∃ (existix): en tria una a l'atzar i li fa un colp enorme. Cada 12 tirs, ∀ triple." },
  montecarlo:  { subj: "dad", rar: "mitic", name: "Mètode de Montecarlo", dmg: 24, rate: 0.9, range: 300, cost: 150, role: "buffer", regrow: 0.9,
                 buff: { every: 4, n: 3, dur: 5 }, special: { every: 12, type: "simulate" },
                 desc: "Llança els punts de la seua simulació. Cada 4 s tira els daus i dona una millora a l'atzar a 3 aliades durant 5 s: més dany, més rapidesa, més abast o l'especial carregat. Cada 12 tirs, simulació completa: la tirada és per a totes." },
  // ---- Conservació (Forestal)
  gla:         { subj: "cns", rar: "rar", name: "Gla", dmg: 15, rate: 0.9, range: 270, cost: 65, role: "bounce", bounces: 2, alt: true, regrow: 0.9, sproutEvery: 5,
                 desc: "Una branca de carrasca amb dues glans. Les llança i reboten en 2 distraccions. Cada 5 tirs, la gla brota on cau: el brot frena un moment el que passa." },
  micorriza:   { subj: "cns", rar: "epic", name: "Micorriza", dmg: 14, rate: 0.8, range: 260, cost: 85, role: "link", alt: true, regrow: 1,
                 link: { radius: 300, mult: 0.5, cd: 0.6 }, special: { every: 10, type: "spores", mult: 2, slow: 0.3, dur: 2 },
                 desc: "Un bolet amb la xarxa de fongs davall de terra. Llança espores i, a més, connecta les criatures del voltant: quan una d'elles pega, el fong també hi fa mal. Cada 10 tirs, esporada: totes les del seu abast, colpejades i més lentes." },
  ecoducte:    { subj: "cns", rar: "llegendari", name: "Ecoducte", dmg: 10, rate: 0.5, range: 320, cost: 120, role: "bridge",
                 bridge: { tax: 0.06, maxTax: 0.35, big: 0.6, width: 80 }, special: { every: 8, type: "fauna", stun: 1.2 },
                 desc: "Un pas de fauna que creua el camí més pròxim. Les distraccions que passen per davall perden un 6 % de la vida que els queda (un poc menys les grosses); el percentatge puja amb el nivell, les estrelles i les millores, fins a un 35 %. Cada 8 que hi passen, travessen els animals: les que estan davall es queden parades 1,2 s." },
  microreserva:{ subj: "cns", rar: "mitic", name: "Microreserva", dmg: 20, rate: 0.7, range: 320, cost: 150, role: "flora", alt: true, regrow: 1,
                 flora: { life: 20, radius: 60, slow: 0.3, dps: 0.6, max: 6 }, special: { every: 12, type: "bloom", mult: 2, dur: 4, extra: 3 },
                 desc: "Una parcel·la de flora protegida. Llança llavors al camí i on cauen hi creix una flor que frena i fa mal al que passa; dura 20 s i després es marcix (6 com a molt). Cada 12 tirs, floració: les flors fan el doble 4 s i en naixen 3 més." },
  cervol:     { subj: "fau", rar: "mitic", name: "Cérvol de la brama", dmg: 34, rate: 0.25, range: 900, cost: 150, role: "bellow",
                bellow: { push: 50, stun: 0.3 }, special: { every: 5, type: "roar", mult: 3, push: 2.5, stun: 1.2 },
                desc: "Un tòtem de cérvol tallat en fusta: cada poc brama i l'ona recorre tot el camí, fa mal a totes les distraccions i les fa recular uns passos (els caps, la meitat). Cada 5 bramits, el gran bramit: una explosió molt més gran que fa 3 × el dany, les fa recular molt més i les deixa parades." },
  // ---- Gestió de monts (Forestal)
  pi:          { subj: "mnt", rar: "comu", name: "Pi", dmg: 6, rate: 1.5, range: 230, cost: 30, role: "single", alt: true,
                 desc: "Llança les pinyes que li pengen de les branques." },
  anells:      { subj: "mnt", rar: "epic", name: "Anells del tronc", dmg: 5, rate: 1.6, range: 230, cost: 60, role: "pulse", pulse: 620,
                 special: { every: 12, type: "freeze", radius: 120, dur: 1.2 },
                 desc: "Li ixen anells grans del centre que s'eixamplen fins a l'abast i fan mal a tot el que travessen. Ataca molt sovint, amb poc dany. Cada 12 atacs, la resina deixa enganxada la zona 1,2 s." },
  contrafoc:   { subj: "mnt", rar: "llegendari", name: "Contrafoc", dmg: 16, rate: 1, range: 300, cost: 120, role: "line", line: { dps: 3, width: 70, len: 150 },
                 desc: "No dispara: a cada tram de camí que té a l'abast hi deixa una línia de foc que el travessa i crema sempre (fa una creu: cada braç va fins al primer carrer dins de l'abast i hi posa una línia, com a molt quatre). Tria bé el lloc." },
  carrasca:    { subj: "mnt", rar: "mitic", name: "Carrasca mil·lenària", dmg: 26, rate: 0.9, range: 320, cost: 150, role: "single",
                 aura: { radius: 340, dmg: 0.3 }, special: { every: 14, type: "root", radius: 150, dur: 1.5 },
                 desc: "Les criatures que té a prop fan un 30 % més de dany. Cada 14 atacs deixa caure una gla: brollen arrels que atrapen els enemics 1,5 s." },
  // ---- Quadern de camp (Forestal: projecte intermodular i IPO)
  bruixola:    { subj: "pin", rar: "comu", name: "Brúixola", dmg: 4, rate: 2.4, range: 200, cost: 25, role: "single",
                 aim: true, aimHold: true, aimWait: 0.16, alt: true,
                 desc: "Barata i rapidíssima: l'agulla gira cap a l'enemic i dispara una meitat i després l'altra (la roja i la blanca), que tornen a créixer." },
  samara:      { subj: "pin", rar: "epic", name: "Disàmara", dmg: 24, rate: 0.45, range: 1900, cost: 85, role: "single", alt: true, projSpeed: 0.25, regrow: 1.2, fall: true,
                 special: { every: 8, type: "sprout", radius: 90, slow: 0.5, dur: 5 },
                 desc: "Una disàmara d'auró: deixa anar les seues dues sàmares (les llavors alades), una i després l'altra: volen a poc a poc per tot el mapa, girant com quan cauen dels arbres, fins a la distracció més avançada. Cada 8 llavors, la que cau arrela: hi naix un plançó que frena el que passa pel costat." },
  anellador:   { subj: "pin", rar: "llegendari", name: "Anellador", dmg: 30, rate: 0.75, range: 300, cost: 120, role: "mark", mark: 0.6, alt: true,
                 desc: "Posa una anella a la distracció més forta: totes les criatures li fan un 60 % més de dany. Si mor, l'anella salta a la més pròxima." },
  projecte:    { subj: "pin", rar: "mitic", name: "Projecte integrador", dmg: 22, rate: 1.0, range: 320, cost: 150, role: "single",
                 special: { every: 3, type: "echo", boost: 1.5 },
                 desc: "Com el projecte, que ajunta tots els mòduls: cada 3 atacs fa l'habilitat especial d'una altra criatura del mapa, un 50 % més forta." },
  // ---- Matrícula d'Honor (vermelles): una per món, a l'onada 100. Les fusions ajunten dues criatures (desapareixen i
  // queda la nova); l'evolució en transforma una amb la pedra del món. No ixen a l'altar (TD_FORGE, js/td/state.js)
  dron:        { subj: "pin", rar: "mh", name: "Dron de mostreig", dmg: 12, rate: 2.6, range: 170, cost: 160, role: "drone", fly: 240, height: 150, alt: true,
                 special: { every: 10, type: "scan", radius: 200, vuln: 0.3, dur: 4 },
                 desc: "La brúixola i els prismàtics, junts en el dron que inventaria el bosc. Ix del seu buit i vola per tot el mapa damunt de la distracció més avançada; dispara de pressa els flaixos de les dues lents. Cada 10 tirs, escaneja: les del con queden marcades (reben un 30 % més de dany i es veuen encara que s'amaguen)." },
  pimare:      { subj: "mnt", rar: "mh", name: "Pi Mare", dmg: 18, rate: 1.2, range: 300, cost: 170, role: "single", alt: true, pulseEvery: 3, pulse: 620,
                 aura: { radius: 360, dmg: 0.25, el: "natura" }, special: { every: 12, type: "root", radius: 220, dur: 1.6 },
                 desc: "El pi i els anells, en un pi vell que naix d'un tronc tallat. Llança pinyes i, cada 3 atacs, del tronc ix un anell que s'eixampla per terra. Les seues arrels arriben a les criatures de natura del voltant (+25 % de dany). Cada 12 atacs, les arrels atrapen tot el que hi ha al voltant de la distracció tocada." },
  quantic:     { subj: "maq", rar: "mh", name: "Processador quàntic", dmg: 13, rate: 0.95, range: 320, cost: 170, role: "chain", projSpeed: 1.6, tick: 4,
                 chain: { jumps: 5, falloff: 0.85, radius: 220 }, special: { every: 10, type: "collapse", stun: 0.6, area: 1.8 },
                 desc: "El rellotge i la Tesla, en un xip amb un qubit. Llança la bola de càrrega i el raig salta de distracció en distracció; cada 4 tics del rellotge, salta el doble de vegades. Cada 10, col·lapse: tot el que hi ha fins a quasi el doble del seu abast es queda parat mig segon." },
  turing:      { subj: "dad", rar: "mh", name: "Màquina de Turing", dmg: 30, rate: 0.9, range: 330, cost: 160, role: "tape", alt: true, regrow: 0.9,
                 tape: { dur: 3, vuln: 1, slow: 0.4 }, special: { every: 12, type: "halt", stun: 1 },
                 desc: "La taula de veritat i els quantificadors, fets cinta. Llança per torns el 0 i l'1 de la cinta i els escriu a les distraccions: les de l'1 reben el doble de mal 3 s i les del 0 van més lentes. Cada 12 tirs, HALT: totes les del mapa es queden parades 1 s." },
  os:          { subj: "fau", rar: "mh", name: "Ós de la mel", dmg: 100, rate: 1, range: 300, cost: 160, role: "walker",
                 walker: { speed: 170, reach: 560, rest: 2, bite: 0.45, radius: 70, poison: { dps: 0.5, dur: 3 } }, special: { every: 12, type: "growl", push: 140, stun: 0.6, radius: 200 },
                 desc: "La mel del rusc i la canya de pescar l'han fet eixir del bosc. Ix del cau, corre pel camí en contra de les distraccions i les mossega (la mel les enverina); després torna al cau i descansa menjant mel. Cada 12 mossos, grunyit: les del voltant reculen i es queden parades." },
  matriu:      { subj: "alg", rar: "mh", name: "Matriu inversa", dmg: 80, rate: 0.55, range: 440, cost: 160, role: "pierce", alt: true, regrow: 1.2, execute: 0.15, projSpeed: 1.3,
                 special: { every: 12, type: "invert", dur: 2 },
                 desc: "El vector i el determinant, en una matriu. Llança els seus dos claudàtors, que travessen tot el que troben en línia recta; si a una li queda menys d'un 15 % de vida, l'elimina (det = 0). Cada 12 tirs, A⁻¹: les del seu abast caminen cap enrere 2 s." },
  xarxa:       { subj: "cns", rar: "mh", name: "Xarxa del Bosc", dmg: 30, rate: 0.9, range: 300, cost: 160, role: "link", alt: true, regrow: 1,
                 link: { radius: 9999, mult: 0.6, cd: 0.3 }, special: { every: 10, type: "spores", mult: 2.4, slow: 0.35, dur: 2.5, all: true },
                 desc: "La micorriza, feta bosc: tres bolets i una xarxa de fongs que arriba a totes les criatures del mapa. Quan qualsevol d'elles pega, el fong també hi fa mal. Cada 10 tirs, esporada a tot el bosc: totes les distraccions de l'abast de cada criatura, colpejades i més lentes." },
  // Món 5: evolucions (criatura + pedra). El Compilador es fa màquina virtual; l'Anellador, àguila imperial
  vm:          { subj: "prg", rar: "mh", name: "Màquina virtual", dmg: 30, rate: 0.65, range: 300, cost: 170, role: "aoe", aoe: 90, alt: true,
                 special: { every: 8, type: "vm", n: 2, dps: 45, drain: 0.1 },
                 desc: "El Compilador, ara amb un ordinador dins d'un altre. Dany en zona amb els claudàtors. Cada 8 atacs virtualitza les 2 distraccions més fluixes (ni caps ni gegants): dins de la màquina virtual lluiten a favor teu, tornant pel camí i fent mal a les que toquen, fins que se'ls acaba la vida (en perden un 10 % per segon)." },
  aguila:      { subj: "pin", rar: "mh", name: "Àguila imperial", dmg: 44, rate: 0.9, range: 440, cost: 170, role: "sky", alt: true, fly: 230, height: 140, circle: { r: 170, speed: 1.1 }, sky: { mark: 0.35, slow: 0.25, radius: 1.3 },
                 special: { every: 10, type: "screech", dur: 1.2 },
                 desc: "L'Anellador, fet àguila: la reina del cel s'enlaira de la seua roca i plana fent voltes grans al voltant de la distracció més avançada. Llança plomes de les ales, molt lluny, a la més forta; i totes les distraccions d'una zona encara més gran al seu voltant duen l'anella (+35 % de dany de totes les criatures) i, mentre ella vola damunt, van un 25 % més lentes. Cada 10 atacs, un xiscle: totes les marcades es queden quietes 1,2 s." },
  // Món 6: el Sumador es fa Sumatori; el Contrafoc, Brigada forestal
  sumatori:    { subj: "alg", rar: "mh", name: "Sumatori Σ", dmg: 7, rate: 4, range: 290, cost: 160, role: "ramp", alt: true, regrow: 0.3,
                 ramp: { step: 0.2, max: 1000 }, sigma: { every: 6, blast: 7, radius: 150 },
                 desc: "El Sumador, fet sumatori: llança els + menuts dels braços, com abans, i com més seguits pega a la mateixa distracció, més forts, sense límit (+20 % cada colp; si en canvia, conserva la meitat): és una mata-tancs. La Σ del mig es fa gran a cada colp i, cada 6, la llança: on cau, un colp enorme en tota la zona (que també suma el que porta acumulat). Després torna a créixer, i el dany acumulat no es perd." },
  brigada:     { subj: "mnt", rar: "mh", name: "Brigada forestal", dmg: 20, rate: 1, range: 330, cost: 170, role: "line", line: { dps: 3, width: 70, len: 150 },
                 front: { len: 380, speed: 170, dps: 4 }, special: { every: 6, type: "front" },
                 desc: "El Contrafoc amb la brigada: fa la mateixa creu de línies de foc fins als carrers del seu abast. Cada 6 atacs, de cada línia ix un front de foc que avança pel camí cap a l'entrada i crema un tros llarg (380) al seu pas." },
  spaghetti:   { subj: "prg", rar: "mh", name: "Codi Spaghetti", dmg: 65, rate: 1.1, range: 300, cost: 160, role: "bounce", bounces: 4, random: true, randDmg: [0.1, 1], alt: true, projSpeed: 0.55,
                 slow: 0.3, slowDur: 1.5, special: { every: 12, type: "goto", upTo: 0.85 },
                 desc: "L'If/else, quan el codi se n'ix de mare. Llança els caps dels fideus, que reboten entre 4 distraccions a l'atzar, i cada colp fa un dany a l'atzar (entre el 10 % i el 100 % del seu) i les deixen enredades (més lentes). Cada 12 tirs, GOTO: la distracció més avançada salta a un lloc a l'atzar del seu camí (pot tocar-li davant o darrere)." },
  // ---- ACTE 2, l'Abisme (Estació del Silenci, Informàtica): mode "abi". Les mateixes assignatures, fusionades amb la mar
  hipocamp:    { mode: "abi", subj: "alg", rar: "rar", name: "Hipocamp integral", dmg: 6.8, rate: 0.85, range: 270, cost: 55, role: "integral", alt: true, regrow: 0.9, projSpeed: 0.5,
                 integral: { k: 0.9, max: 6 },
                 desc: "Un cavallet de mar amb forma de ∫. Va sumant l'àrea de cada distracció: el temps que passa dins del seu abast (la panxa s'il·lumina). Llança una de les barres de Riemann de la panxa a la que n'ha acumulat més, i li descarrega tota l'àrea de colp (fins a ×6). Contra les que van lentes, demolidor." },
  coralgit:    { mode: "abi", subj: "prg", rar: "comu", name: "Coral git", dmg: 6.4, rate: 1.3, range: 220, cost: 30, role: "split", depth: 1, splits: 2, alt: true,
                 merge: { every: 4, mult: 2.2 },
                 desc: "Un corall que creix com un graf de git. Llança els commits de les puntes de les branques: en tocar, el commit fa una branca i es dividix en dos que van a les distraccions del costat. Cada 4 tirs fa un merge: el commit no es dividix i pega el doble." },
  tremolosa:   { light: { r: 130, flash: 1.2 }, hitsDark: true, mode: "abi", subj: "maq", rar: "rar", name: "Tremolosa transistor", dmg: 6, rate: 1.0, range: 220, cost: 50, role: "amp", alt: true, projSpeed: 0.9,
                 amp: { mult: 0.45, radius: 250 },
                 desc: "Una tremolosa (la rajada elèctrica) amb un transistor dibuixat al disc. Amplifica el senyal: es connecta amb un cable a la criatura del costat que més mal fa i li puja el dany un 45 %. Ella mateixa dispara les espurnes dels òrgans elèctrics de les ales. Cada descàrrega il·lumina un moment el tros fosc on pega." },
  estrellagraf:{ mode: "abi", subj: "dad", rar: "comu", name: "Estrella de mar graf", dmg: 2.2, rate: 0.5, range: 220, cost: 30, role: "graph", regrow: 1.4,
                 graph: { edge: 150, decay: 0.5, depth: 2, max: 6 },
                 desc: "Una estrella de mar feta de nodes i arestes. Llança alhora els cinc nodes de les puntes dels braços, cadascun a una distracció: cada colp es propaga pel graf, de la distracció tocada a les del costat (la meitat) i a les del costat d'aquestes (la quarta part)." },
  nautil:      { mode: "abi", subj: "alg", rar: "epic", name: "Nàutil de Fibonacci", dmg: 35, rate: 0.8, range: 300, cost: 80, role: "fib", alt: true, regrow: 1,
                 desc: "Un nàutil amb la closca feta de l'espiral de Fibonacci. El mal dels seus tirs segueix la successió: 1, 1, 2, 3, 5, 8 (i torna a començar). El tir del 8 és una cambra sencera que travessa totes les distraccions en línia." },
  poptaylor:   { light: { r: 170 }, mode: "abi", subj: "alg", rar: "llegendari", name: "Pop de Taylor", dmg: 20, rate: 0.75, range: 300, cost: 120, role: "taylor", projSpeed: 0.9,
                 taylor: { terms: 8, crit: 4, radius: 70 },
                 desc: "Una medusa (diuen que és un pop) amb els huit tentacles fets dels huit termes d'una sèrie de Taylor. Cada tentacle emet una ona de so cap a una distracció diferent, que esclata en zona (i el tentacle s'il·lumina); quan els huit han sumat el seu terme, l'aproximació és exacta i la següent ona és crítica (×4). A l'Abisme brilla sempre: al seu voltant, el camí fosc queda il·luminat i s'hi veu tot." },
  leviatan:    { seesDark: true, darkBonus: 1.5, mode: "abi", subj: "alg", rar: "mitic", name: "Leviatan del límit", dmg: 10, rate: 0.8, range: 300, cost: 150, role: "limit",
                 limit: { k: 0.5, max: 0.9, at: 5, vuln: 1.5 }, scales: { n: 8, blast: 1.3, radius: 260, regrow: 2.5 },
                 desc: "Una serp de mar enroscada com el lim x→∞. Les distraccions dins del seu abast s'acosten al límit: com més temps hi passen, més s'acosten a la velocitat 0 (sense arribar-hi mai). Les que hi passen 5 segons arriben al límit i reben dos vegades i mitja més de mal. Dispara d'una en una les huit escates del cos; quan se'n queda sense, fa un gran esclat al seu voltant i li tornen a créixer. Fet de foscor, veu les que s'amaguen a l'ombra i els pega un 50 % més fort." },
  cranctry:    { mode: "abi", subj: "prg", rar: "epic", name: "Cranc try/catch", dmg: 48, rate: 0.9, range: 260, cost: 80, role: "catch", alt: true,
                 catch: { every: 14, back: 600, stun: 1 },
                 desc: "Un cranc amb les pinces fetes de { }: try a una, catch a l'altra. Pega normal, però quan una distracció està a punt d'arribar al cristall l'atrapa amb la pinça i la torna enrere (com a molt una cada 14 segons)." },
  bernat:      { mode: "abi", subj: "prg", rar: "llegendari", name: "Bernat ermità recol·lector", dmg: 73, rate: 0.8, range: 280, cost: 120, role: "gc", alt: true,
                 gc: { max: 5, mult: 30, radius: 90 },
                 desc: "Un bernat ermità que viu dins d'una paperera: el recol·lector de brossa. Arreplega les restes de les distraccions que moren a prop (la closca s'omple) i, quan la té plena, ho llança tot de colp: ×30 a la zona." },
  anguilasync: { mode: "abi", subj: "prg", rar: "mitic", name: "Tortuga async/await", dmg: 57, rate: 1.0, range: 300, cost: 150, role: "async", alt: true,
                 async: { now: 0.5, later: 1.3, delay: 2.5 },
                 desc: "Una tortuga marina, que sempre s'espera: és una funció asíncrona amb la closca feta de promeses. Llança les promeses de la closca: fan la meitat de mal ara i la resta queda pendent damunt de la distracció. Al cap de 2,5 segons, await: es resolen totes les promeses pendents de colp." },
  anguilaac:   { mode: "abi", subj: "maq", rar: "epic", name: "Anguila de corrent altern", dmg: 13, rate: 1.1, range: 260, cost: 80, role: "ac", alt: true,
                 ac: { mult: 0.8, radius: 70 },
                 desc: "Una anguila elèctrica amb el cos en forma d'ona sinusoidal. Alterna els colps: + i −. Una distracció que ha rebut les dues polaritats fa curtcircuit i esclata (i les del voltant reben quasi el mateix mal)." },
  turbina:     { mode: "abi", subj: "maq", rar: "llegendari", name: "Turbina mareomotriu", dmg: 27, rate: 0.6, range: 280, cost: 120, role: "tidal",
                 tidal: { mult: 1.6, mana: 2, speed: 260, len: 420, dps: 2.8 },
                 desc: "Una turbina que mou la marea. Si té una corrent dins del seu abast, les pales giren més i pega un 60 % més. Cada volta fa una ona de vent que naix al camí (dins del seu abast) i hi corre cap a l'entrada, colpejant tot el que troba; i genera 2 de maná." },
  catxalot:    { seesDark: true, mode: "abi", subj: "maq", rar: "mitic", name: "Catxalot sonar", dmg: 34, rate: 0.55, range: 620, cost: 150, role: "sonar",
                 desc: "Un catxalot amb el cap ple de sonar. Cada tir és un ping que revela totes les distraccions; l'ona de so va cap a la més llunyana travessant totes les que troba pel camí: com més lluny, més mal (fins al doble). Amb el sonar troba les distraccions encara que estiguen a fosques." },
  pallasso:    { mode: "abi", subj: "dad", rar: "epic", name: "Peix pallasso k-means", dmg: 18, rate: 0.8, range: 280, cost: 80, role: "kmeans", alt: true,
                 kmeans: { radius: 90, splash: 0.6 },
                 desc: "Un peix pallasso que agrupa les distraccions en clústers. Tira al centre del grup més gran i el colp s'escampa per tot el clúster." },
  balena:      { mode: "abi", subj: "dad", rar: "llegendari", name: "Balena big data", dmg: 77, rate: 0.7, range: 300, cost: 120, role: "bigdata", alt: true,
                 bigdata: { need: 80, mult: 1.5 },
                 desc: "Una balena que es menja les dades com si foren krill. Cada colp de qualsevol criatura li dona una dada; amb 80, fa un bolcat: un colp a totes les distraccions del mapa." },
  kraken:      { light: { pulse: true }, hitsDark: true, mode: "abi", subj: "dad", rar: "mitic", name: "Kraken neuronal", dmg: 22, rate: 0.55, range: 320, cost: 150, role: "learn", pulse: 380,
                 learn: { per: 0.15, max: 3 },
                 desc: "Un calamar gegant amb una xarxa neuronal dins del mantell. Fa una ona (com la brama del cérvol, però molt més curta) que colpeja totes les distraccions de l'abast. Aprén: cada distracció que mata li ensenya com és la seua classe, i en este món li fa un 15 % més de mal a eixa classe per cada una (fins a +300 %). La seua ona encén el camí fosc per on passa." },
  // ---- ACTE 2, l'Abisme (Cúpula de kelp, Forestal): mode "abf"
  posidonia:   { mode: "abf", subj: "mnt", rar: "rar", name: "Repoblació de posidònia", dmg: 6, rate: 0.6, range: 250, cost: 55, role: "seedbed", alt: true, projSpeed: 0.35, regrow: 1.2,
                 seedbed: { radius: 55, dps: 0.7, dur: 9, max: 3, slow: 0.15 },
                 desc: "Una mata de posidònia: fulles llargues que ixen d'un rizoma. Llança les olives de mar (els seus fruits) al camí; on cauen, en brota una mata nova que creix i fueteja tot el que hi passa per damunt (fins a 3 mates alhora)." },
  boiatransecte:{ mode: "abf", subj: "pin", rar: "comu", name: "Boia del transecte", dmg: 10, rate: 1.2, range: 240, cost: 30, role: "transect", alt: true,
                 transect: { mark: 0.2, len: 140, width: 34, slow: 0.5, slowDur: 0.8 },
                 desc: "La boia d'on ix la cinta mètrica d'un transecte. Estén la cinta de vora a vora del camí: tota distracció que la creua s'hi entrebanca (va a la meitat de velocitat mentre la passa i un poc després) i queda anotada (rep un 20 % més de mal de tothom). A més, llança els flotadors de la cinta." },
  bancpeixos:  { mode: "abf", subj: "fau", rar: "rar", name: "Banc de peixos", dmg: 14, rate: 1.0, range: 240, cost: 50, role: "crowd", alt: true, projSpeed: 0.8,
                 crowd: { per: 0.08, max: 2.5 },
                 desc: "Una bola de peixos que giren junts. Com més distraccions hi ha al mapa, més s'apinyen i més fort pega: +8 % per cada una (fins a +250 %). Llança els peixos de la bola." },
  // ---- Cúpula: Gestió de monts (èpica, llegendària i mítica)
  escullera:   { mode: "abf", subj: "mnt", rar: "epic", name: "Escullera artificial", dmg: 16, rate: 0.7, range: 270, cost: 80, role: "reef", projSpeed: 0.45, regrow: 1.3,
                 reef: { radius: 70, dur: 7, max: 2, slow: 0.45, dps: 0.2 },
                 desc: "Un munt de tetràpodes de formigó on ja hi creix el corall. Llança un tetràpode al camí, davant de la distracció més avançada: on cau, fa un tros d'escullera que les frena molt i les rasca mentre el voregen (com a molt 2 alhora)." },
  talakelp:    { mode: "abf", subj: "mnt", rar: "llegendari", name: "Tala selectiva de kelp", dmg: 30, rate: 0.75, range: 300, cost: 120, role: "kelpnet", projSpeed: 0.55, regrow: 1,
                 kelpnet: { radius: 60, dur: 4.5, max: 3, slow: 0.3, stun: 0.4, hitMult: 0.18 }, special: { every: 8, type: "tala", n: 3 },
                 desc: "Un bosc de kelp que es gestiona bé: la falç de la tala selectiva talla una fronda i la deixa caure al camí com una xarxa; la primera vegada que una distracció hi passa, s'hi enreda (parada 0,4 s) i rep el colp; després, la xarxa encara frena. Cada 8 talls, tala: tres frondes cauen en fila per davant de la més avançada." },
  barrera:     { mode: "abf", subj: "mnt", rar: "mitic", name: "Gran Barrera de corall", dmg: 26, rate: 0.6, range: 300, cost: 150, role: "coral", projSpeed: 0.5, regrow: 1.1,
                 coral: { radius: 65, dur: 45, max: 5, slow: 0.2, dps: 0.18, grow: 0.5, growMax: 4 }, special: { every: 10, type: "fresa", mult: 2.4, radius: 1.7 },
                 desc: "Un tros de la Gran Barrera: corall cervell, corall banyes de cérvol i ventalls. Llança branques de corall al camí i, on cauen, hi arrela un corall que fa mal a tot el que el creua; si tira on ja n'hi ha, el fa créixer i pega més (fins a 5 coralls). Cada 10 tirs, la fresa: tots els coralls deixen anar els ous alhora, un esclat que fa molt de mal al seu voltant, i creixen." },
  // ---- Cúpula: Fauna (èpica, llegendària i mítica)
  escorpora:   { seesDark: true, mode: "abf", subj: "fau", rar: "epic", name: "Escórpora", dmg: 5, rate: 0.9, range: 260, cost: 75, role: "trap",
                 trap: { radius: 40, first: 2, dark: 1.5, speed: 110, poison: { dps: 0.35, dur: 3 } }, o: [60, 88],
                 desc: "El peix escorpí: igual de color que les roques, no el veus fins que el trepitges. Ix del seu forat i es gita damunt del camí, al punt més pròxim. Les que li passen per damunt es punxen amb les espines de l'aleta: la primera punxada fa el doble (no l'esperaven), totes enverinen i, a fosques, fan un 50 % més. Mentre una el trepitja, la torna a punxar cada poc." },
  // (07/12) el Peix drac negre ocupa el lloc del Tauró balena (mateix id, per a no perdre la partida)
  taurobalena: { seesDark: true, darkBonus: 1.4, mode: "abf", subj: "fau", rar: "llegendari", name: "Peix drac negre", dmg: 38, rate: 0.4, range: 820, cost: 125, role: "dragon",
                 special: { every: 6, type: "raigroig", mult: 2, width: 34 },
                 desc: "Un peix de la fosa, negre com la tinta, amb la mandíbula sense terra i unes dents com agulles. De la barbeta li penja un fil amb una llumeta al final per a atraure les preses. No il·lumina el mapa, però hi veu a les fosques: des de molt lluny apunta i dispara un raig de llum blanca, sobretot a les que estan a fosques (i a eixes, un 40 % més de mal). Cada 6 trets, un raig de llum llarg que travessa totes les que troba en línia (×2)." },
  gambapistola:{ mode: "abf", subj: "fau", rar: "mitic", name: "Gamba pistola", dmg: 24, rate: 1.6, range: 240, cost: 150, role: "punch", projSpeed: 3,
                 punch: { bubble: 0.8, radius: 50, delay: 0.12, crit: 0.2, critMult: 2.2 }, special: { every: 14, type: "cavitacio", mult: 2.5, stun: 1, width: 55, len: 1.5 },
                 desc: "Una gamba menuda amb una pinça enorme. Es gira cap a la distracció, obri la pinça i la tanca de colp: l'aigua ix disparada tan de pressa que fa una bombolla de cavitació. Cada tret pega dues vegades: el raig d'aigua i, un instant després, la bombolla que esclata i fa mal al voltant. Un de cada 5 trets, més o menys, és crític: el doble i un poc més, i la bombolla és més gran. Cada 14 trets, una ona de cavitació en línia recta: una filera de bombolles que esclaten una darrere l'altra, pegant fort i deixant parades les que toca." },
  // ---- Cúpula: Quadern de camp (èpica, llegendària i mítica)
  secchi:      { hitsDark: true, mode: "abf", subj: "pin", rar: "epic", name: "Disc de Secchi", dmg: 18, rate: 0.8, range: 280, cost: 75, role: "secchi", projSpeed: 0.35, regrow: 1.1,
                 secchi: { radius: 52, dur: 3.2, max: 2, vuln: 0.3, light: 110, slow: 0 },
                 desc: "El disc blanc i negre que es baixa amb una corda per a mesurar la transparència de l'aigua. El deixa caure damunt de la distracció més avançada: on toca, l'aigua es fa clara (una columna de llum de 3 s que il·lumina la foscor) i el que hi està rep un 30 % més de mal." },
  ctd:         { mode: "abf", subj: "pin", rar: "llegendari", name: "Roseta CTD", dmg: 26, rate: 0.6, range: 300, cost: 125, role: "thermo", projSpeed: 0.4, regrow: 1.2,
                 thermo: { radius: 48, dur: 4.5, max: 2, slow: 0.45, stun: 0.01, hitMult: 0.12, zdps: 0.012 }, special: { every: 6, type: "termo", speed: 130, dur: 3 },
                 desc: "La sonda que mesura salinitat, temperatura i profunditat, dins d'una roseta d'ampolles. La deixa caure al camí, davant de la distracció més avançada, i on toca s'obri una termoclina: una cortina d'aigua freda de vora a vora del camí. La que la creua rep un colp i va molt més lenta mentre hi està (com a molt 2 cortines). Cada 6 caigudes, les cortines avancen pel camí en contra de les distraccions i les tornen a gelar." },
  rov:         { light: { walker: true, cone: { len: 360, half: 0.42 } }, mode: "abf", subj: "pin", rar: "mitic", name: "ROV Nereida", dmg: 44, rate: 1, range: 300, cost: 150, role: "walker",
                 walker: { speed: 95, rest: 1.8, o: [60, 92] }, patrol: { reach: 620, arm: 160, hit: 1, max: 3 }, special: { every: 6, type: "grab", push: 200, stun: 1, mult: 2.2, radius: 320 },
                 desc: "El robot submarí de la Cúpula, amb el cable, els focus i el braç de pinça. Ix de la seua gàbia i patrulla pel camí, a poc a poc, anant i venint sense parar, amb el focus encés cap on mira (només fora de la gàbia). Ataca amb la llum: un esclat del focus pega a les 3 més pròximes que té dins del con. Cada 6 esclats, estira el braç, agafa amb la pinça la més pròxima del con, l'arrossega 200 enrere i la deixa parada 1 s." },
  // ---- Cúpula: Conservació (dues llegendàries i la mítica)
  biorock:     { mode: "abf", subj: "cns", rar: "llegendari", name: "Biorock", dmg: 7.9, rate: 0.7, range: 230, cost: 125, role: "biorock",
                 biorock: { per: 10, step: 0.05, max: 0.5 }, special: { every: 9, type: "calcifica", stun: 1.2, mult: 1.5 },
                 desc: "Una estructura d'acer per on passa un corrent elèctric molt fluix: el corrent fa que la calç de l'aigua s'hi pegue i el corall hi creix molt més de pressa. Descarrega a totes les distraccions del seu abast alhora. Cada 10 descàrregues, la calç s'hi acumula i pega un 5 % més (fins a +50 %; es veu créixer la capa blanca). Cada 9, calcifica: les deixa cobertes de calç, parades 1,2 s." },
  // (08/12) l'Estació de neteja ocupa el lloc del Corredor biològic (mateix id, per a no perdre la partida): no ataca, potencia
  corredor:    { mode: "abf", subj: "cns", rar: "llegendari", name: "Estació de neteja", dmg: 0, rate: 1, range: 480, cost: 120, role: "cleaner",
                 clean: { dmg: 0.5, rate: 0.5, dur: 5, work: 0.6, speed: 340 }, special: { every: 6, type: "netejatotal", dur: 3 },
                 desc: "Una roca amb una gamba netejadora i un peix netejador: als esculls, els peixos grans fan cua perquè els lleven els paràsits. No ataca: el peix netejador i la gamba (més lenta) van, per torns i cadascun a una de diferent, a totes les criatures del mapa (a la que fa més temps que no s'ha netejat) i, en acabar, la deixen a tope uns segons: +50 % de mal i +50 % de cadència durant 5 s (més com més nivell té). Les netejades s'acumulen: fins a 3 alhora a la mateixa criatura. Cada 6 netejades, neteja total: totes a tope 3 s alhora." },
  santuari:    { mode: "abf", subj: "cns", rar: "mitic", name: "Santuari de cetacis", dmg: 16, rate: 0.35, range: 320, cost: 150, role: "song",
                 song: { slow: 0.35, dur: 1.6 }, special: { every: 6, type: "balenes", push: 160, mult: 3, speed: 420, width: 70 },
                 desc: "Un tros de mar protegit on les balenes geperudes crien. La mare canta: cada pocs segons, el cant fa una ona que arriba a totes les distraccions de l'abast, les frena un 35 % i les fa una mica de mal. Cada 6 cants, migració: una balena passa nadant per tot el camí, des del cristall fins a l'entrada, i fa recular i pega fort a les que troba." },
  boiareserva: { light: { r: 200 }, mode: "abf", subj: "cns", rar: "comu", name: "Boia de reserva marina", dmg: 0, rate: 0.5, range: 240, cost: 35, role: "reserve",
                 reserve: { radius: 95, slow: 0.3, weak: 0.18 },
                 desc: "La boia groga amb la creu que marca una reserva marina. Delimita un tros de camí (dins del seu abast) on no es pot pescar ni córrer: les distraccions hi van un 30 % més lentes i reben un 18 % més de mal. Du un fanal: el seu tram de camí, encara que siga fosc, sempre està il·luminat." },
  // ---- Matrícules d'Honor de l'Abisme (onada 100 dels mons 1-3 de cada sala; fusions i evolucions, TD_FORGE)
  espiral:     { mode: "abi", subj: "alg", rar: "mh", name: "Espiral àuria", dmg: 22, rate: 0.85, range: 300, cost: 160, role: "fib", alt: true, regrow: 1, immune: true, ramp: { per: 0.1, max: 10 },
                 integral: { k: 0.9, max: 4 }, special: { every: 8, type: "aurea", len: 560, speed: 300, mult: 1, stun: 0.5 },
                 desc: "L'Hipocamp integral i el Nàutil, fets u: un cavallet de mar que té per cos la closca del nàutil, enrotllada en l'espiral àuria. Llança les cambres de la closca seguint Fibonacci (1, 1, 2, 3, 5, 8; la del 8 travessa) i va sumant l'àrea de les distraccions que té a l'abast (la closca s'il·lumina). Cada 8 tirs, l'espiral àuria: una espiral daurada roda pel camí cap a l'entrada i a cada distracció que toca li descarrega l'àrea que portava (fins a ×4). Les cambres que llança també descarreguen l'àrea de la que toquen. Cada cambra que toca la mateixa distracció li fa un 10 % més de mal (fins a +100 %). És immune: les distraccions no la poden adormir, enxarxar, tacar, xifrar ni frenar (ni la marea)." },
  crancreial:  { mode: "abi", subj: "prg", rar: "mh", name: "Cranc reial del runtime", dmg: 111, rate: 0.8, range: 290, cost: 170, role: "gc", alt: true,
                 gc: { max: 4, mult: 24, radius: 130, stun: 0.6, trash: { radius: 70, dur: 6, max: 2, slow: 0.4 } }, catch: { every: 9, back: 650, stun: 0.6 },
                 desc: "El Cranc try/catch i el Bernat ermità, fets un cranc reial gegant que du un contenidor per closca. Amb les pinces { } atrapa la distracció que està a punt d'arribar al cristall i la torna enrere (cada 9 s). Les restes de les que moren a prop van al contenidor i, quan està ple, llança la closca sencera: ×24 a tota la zona i les deixa estabornides 1,2 s; la brossa que en cau queda al camí i frena les que hi passen (6 s)." },
  dijkstra:    { light: { r: 190 }, mode: "abi", subj: "dad", rar: "mh", name: "Estrella de Dijkstra", dmg: 4.6, rate: 0.55, range: 300, cost: 160, role: "graph", regrow: 1.2,
                 graph: { edge: 200, decay: 0.7, depth: 3, max: 10 }, special: { every: 5, type: "dijkstra", mult: 3, hop: 280, mark: 0.25, markDur: 3 },
                 desc: "L'Estrella de mar graf, evolucionada: els nodes dels braços brillen i fan llum a la foscor. Llança els cinc nodes alhora i cada colp es propaga pel graf (fins a 10 distraccions, el 70 % a cada salt). Cada 5 tirs, el camí mínim: un fil de llum va de la distracció més pròxima a la més avançada saltant per les del mig, i a totes els pega ×3; els nodes del camí queden marcats 3 s (+25 % de mal de tothom i es veuen a la foscor)." },
  observatori: { mode: "abf", subj: "pin", rar: "mh", name: "Observatori submarí", dmg: 6, rate: 1.15, range: 280, cost: 160, role: "observatory", pulse: 520,
                 light: { beam: { len: 560, half: 0.2, spin: 1.05 } }, obsPulse: { small: 0.55, smallR: 0.4, bigR: 0.7 },
                 obs: { len: 240, lamps: 4, mark: 0.3, slow: 0.3, light: 95 }, special: { every: 5, type: "obsflash", stun: 0.5, mult: 2 },
                 desc: "La Boia del transecte i el Disc de Secchi, fets observatori: un far que no para de girar: el feix, que dona voltes, il·lumina lluny (560). Com el Contrafoc, mira amunt, avall, a esquerra i a dreta: a cada tram de camí que creua dins de l'abast estén una cinta il·luminada (240) amb 4 llums: les distraccions que hi passen van un poc més lentes i queden anotades (+30 % de mal de tothom). No llança res: els llums de cada cinta esclaten per orde, un pols menut cadascun (×0,55), i en acabar la volta, tots alhora, un pols gran (×2) amb el flaix de la cinta (parada 0,5 s)" },
  tonyines:    { mode: "abf", subj: "fau", rar: "mh", name: "Banc de tonyines", dmg: 27, rate: 0.45, range: 230, cost: 170, role: "tuna",
                 tuna: { len: 520, speed: 620, ahead: 90, frenzy: 4 },
                 desc: "El Banc de peixos, evolucionat: un banc de tonyines caçadores. Cada vegada que ataca, el banc ix disparat per davant de la distracció més avançada del seu abast i recorre el camí cap a l'entrada (520) colpejant totes les que troba al pas. Cada 4 atacs, frenesí: darrere ix una segona passada, encara més ràpida." },
  // (08/12, món 4 de l'Abisme) l'Anell de corrent i la Clínica de l'escull
  anell:       { mode: "abi", subj: "maq", rar: "mh", name: "Anell de corrent", dmg: 9, rate: 0.8, range: 230, cost: 170, role: "ring", light: { r: 120, flash: 1.2 },
                 polar: { mult: 0.7, radius: 90 }, amp: { mult: 0.3, radius: 500, n: 2 }, special: { every: 6, type: "tempesta", mult: 2.2, grow: 1.3, stun: 0.5 },
                 desc: "La Tremolosa i l'Anguila de corrent altern, fetes u: l'anguila s'ha tancat en un anell al voltant del disc de la tremolosa, i el corrent hi dona voltes. No llança res: cada descàrrega és un pols de camp que ix de l'anell i pega a totes les distraccions del seu abast, una vegada + (roig) i una altra − (blau). Les que reben les dues polaritats fan curtcircuit i esclaten (i les del voltant reben mal). A més, com la Tremolosa, amplifica les dues criatures del voltant que més mal fan (+30 % cadascuna). Cada 6, tempesta: l'anell s'eixampla, el pols arriba més lluny, fa el doble de mal i deixa parades mig segon les que toca. Fa llum en cada descàrrega." },
  clinica:     { mode: "abf", subj: "cns", rar: "mh", name: "Clínica de l'escull", dmg: 0, rate: 1, range: 500, cost: 170, role: "cleaner",
                 clean: { dmg: 0.6, rate: 0.6, dur: 6, work: 0.5, speed: 380 }, cure: { protect: 6 }, special: { every: 5, type: "netejatotal", dur: 4 },
                 desc: "L'Estació de neteja, evolucionada: una clínica de l'escull amb una cúpula de bombolles. El peix netejador i la gamba van a totes les criatures del mapa i, a més de deixar-les a tope (+60 % de mal i de cadència, 6 s), les curen: els lleven tot el que les frena (adormides, enxarxades, tacades de quitrà, el fred de la marea alta) i les protegeixen 6 s perquè no els en puguen posar cap. Com més nivell té (i cada millora al combat), més potent és el que dona, i les netejades s'acumulen (fins a 3 alhora). Cada 5 netejades, neteja total: totes les criatures, curades, protegides i a tope 4 s." },
  // (08/12, món 5 de l'Abisme) la Central geotèrmica i la Hidra de les xemeneies
  geotermica:  { mode: "abi", subj: "maq", rar: "mh", name: "Central geotèrmica", dmg: 20, rate: 0.6, range: 300, cost: 170, role: "tidal", heat: true,
                 tidal: { mult: 1, mana: 2, speed: 240, len: 440, dps: 4 }, aura: { dmg: 0.2, radius: 320 },
                 geo: { vent: 0.4, ventR: 420, light: 220, blastR: 220 }, special: { every: 5, type: "erupcio", mult: 2.5, stun: 0.6 },
                 desc: "La Turbina mareomotriu, evolucionada: una central que trau energia de la calor del fons. Es connecta amb cables elèctrics a les fumaroles del mapa que té a prop (420). Cada volta, una ona de calor naix al camí i hi corre cap a l'entrada, cremant tot el que troba, i genera 2 de maná. Per cada fumarola connectada, les ones fan un 40 % més de mal (s'acumula). Les criatures del voltant (320) fan +20 % de mal, també amb cables. Cada 5, fa esclatar les fumaroles connectades (si no en té, esclata ella): cremen les del voltant (×2,5), les paren un moment i il·luminen." },
  hidra:       { seesDark: true, darkBonus: 1.08, mode: "abf", subj: "fau", rar: "mh", name: "Hidra de les xemeneies", dmg: 15.5, rate: 0.45, range: 760, cost: 170, role: "hydra",
                 hydra: { heads: 3, width: 22 }, special: { every: 6, type: "tripleraig", mult: 2.4, width: 38 },
                 desc: "El Peix drac negre, evolucionat a la calor de les xemeneies: un cos amb vetes de lava i tres caps, cada un amb la seua llumeta. Cada cap apunta a una distracció diferent (primer, a les de fosques: hi veu i els fa un 40 % més de mal) i el seu raig travessa totes les que troba en línia. Quan les fumaroles entren en erupció, els tres caps disparen doble. Cada 6, els tres caps ajunten el raig en un de sol, ample, que travessa tot (×2,4)." },
  // (08/12, món 6 de l'Abisme) la Balena del remolí i la Reserva de la fosa
  // (08/12) la Balena del remolí es refà (mateix id): el Narval blanc de la boira, la negació ¬
  balenaremoli:{ mode: "abi", subj: "dad", rar: "mh", name: "Narval blanc de la boira", dmg: 30, rate: 0.5, range: 330, cost: 170, role: "fog",
                 fog: { radius: 120, slow: 0.85, dur: 3, dps: 0.3, vuln: 0.3, forget: 2.5 }, special: { every: 5, type: "psique", radius: 150, mult: 1.6, stun: 1.8 },
                 desc: "La Balena big data, evolucionada: al fons de la fosa s'ha fet un narval gros, vell i blanc, amb un ullal llarg en espiral, i ara nada per l'aire dins de la seua boira. Bufa boira blanca damunt del camí: és la negació (¬). Les distraccions que hi entren obliden el que són: perden les habilitats (escuts, fugides, curacions, partir-se…), reben un 30 % més de mal i hi perden vida. Els caps només obliden la meitat de temps. Es gira cap a on bufa. Cada 5, l'atac psíquic: damunt de la distracció s'obri un cercle màgic de runes lògiques que esclata; fa mal a totes les que hi ha dins i les adorm un moment (els caps, la meitat)." },
  reservafosa: { light: { r: 200 }, mode: "abf", subj: "cns", rar: "mh", name: "Reserva de la fosa", dmg: 22, rate: 0.5, range: 300, cost: 170, role: "reserve", calc: true,
                 reserve: { radius: 120, slow: 0.4, weak: 0.25, elec: 1, multi: true }, aura: { dmg: 0.25, radius: 320 },
                 desc: "El Biorock i la Boia de reserva marina, fets u: una reserva marina dins de la fosa, amb l'escull que creix al voltant de la boia. Delimita una zona a cada tram de camí del seu abast (dalt, baix, als costats): les distraccions hi van un 40 % més lentes i reben un 25 % més de mal. Dins, el terra està electrificat (com els ferros del biorock): les que hi passen perden vida tota l'estona. Il·lumina el seu tram, i les criatures del voltant (320) fan +25 % de mal: hi està unida amb barres de ferro cobertes de calç." },
  boscsubmari: { mode: "abf", subj: "mnt", rar: "mh", name: "Bosc submarí", dmg: 11.2, rate: 0.75, range: 300, cost: 170, role: "kelpnet", projSpeed: 0.55, regrow: 1,
                 kelpnet: { radius: 70, dur: 6, max: 4, slow: 0.35, stun: 0.4, hitMult: 0.2 }, meadow: { every: 3, radius: 55, dps: 0.5, dur: 9, max: 3, slow: 0.2 }, kelpGrow: { full: 6, max: 2, every: 2.5 },
                 special: { every: 7, type: "temporal", mult: 2, stun: 0.8 },
                 desc: "La Posidònia i la Tala de kelp, fetes bosc submarí: talla frondes de kelp i les deixa caure al camí com xarxes que enreden (parada 0,4 s) i frenen; cada 3 tirs hi planta també una mata de posidònia que fueteja el que passa. Les xarxes creixen mentre duren (fins al doble de mal) i tornen a enredar cada 2,5 s. Cada 7 tirs, temporal: una ona arrasa el bosc i totes les seues xarxes cauen de colp damunt de les distraccions (×2 i parada 0,8 s)." },
  // ---- ACTE 2, la Metròpoli (el gratacel, Informàtica): mode "mti"
  engranatge:  { mode: "mti", subj: "alg", rar: "epic", name: "Engranatge π", dmg: 32, rate: 1, range: 290, cost: 55, role: "gear",
                 special: { every: 6, type: "gir", radius: 210, mult: 2 },
                 desc: "Un engranatge de sis dents amb π al botó del mig. Llança la dent de dalt i gira 60° (π/3): la dent que falta va fent la volta i torna a créixer pel camí. Al sisé tir ha fet una volta sencera (2π) i escup totes les dents alhora en una ràfega circular que pega a tot el que hi ha al voltant (210)." },
  transformador: { mode: "mti", subj: "maq", rar: "comu", name: "Transformador d'alta tensió", dmg: 11, rate: 2, range: 220, cost: 30, role: "single", regrow: 0.45,
                 desc: "Un transformador de la xarxa elèctrica: el nucli de ferro amb les dues bobines i, a dalt, dos borns d'alta tensió entre els quals salta un arc. Llança l'espurna de l'arc contra la distracció i en torna a saltar una altra." },
  abac:        { mode: "mti", subj: "alg", rar: "rar", name: "Àbac de neó", dmg: 19, rate: 1.5, range: 250, cost: 55, role: "abac",
                 desc: "Un àbac de neó de tres varetes amb deu boletes cada una. Llança les boletes una a una, de la vareta de dalt cap avall; quan en buida una, se li torna a omplir sencera de colp." },
  fractal:     { mode: "mti", subj: "alg", rar: "llegendari", name: "Fractal de neó", dmg: 22, rate: 0.8, range: 300, cost: 120, role: "fractal",
                 fractal: { levels: 3, mult: 0.6, radius: 170 },
                 desc: "El triangle de Sierpinski fet de neó, que s'encén nivell a nivell. Llança el triangle de dalt; en pegar, es dividix en tres triangles més menuts que salten a les distraccions del voltant (170), i cada un es torna a dividir: fins a tres nivells, cada nivell amb el 60 % del mal." },
  rellotgetorre: { mode: "mti", subj: "alg", rar: "mitic", name: "Rellotge de la torre", dmg: 119, rate: 0.9, range: 300, cost: 150, role: "torre",
                 special: { every: 12, type: "rebobina", secs: 12, bossK: 0.5 },
                 desc: "L'esfera del rellotge de la torre de la ciutat, amb dotze marques: aritmètica mòdul 12. A cada tir llança la marca on apunta l'agulla i l'agulla avança una hora. Quan fa la volta sencera (12 tirs), rebobina: les distraccions del seu abast tornen pel camí on eren fa 12 segons (els caps, la meitat del tros)." },
  drondebug:   { mode: "mti", subj: "prg", rar: "epic", name: "Dron depurador", dmg: 80, rate: 0.9, range: 260, cost: 80, role: "debug", fly: 150, roam: { speed: 120, height: 70, off: 80 },
                 debug: { max: 3, stun: 1.5, bossStun: 0.6, life: 20 },
                 desc: "Un dron amb la icona del bug que va volant pel mapa, seguint el camí amunt i avall per un costat. Llança el punt roig del breakpoint: en pegar, el breakpoint es queda clavat al camí, i la primera distracció que hi passa s'atura en sec 1,5 s (els caps, 0,6 s). En pot tindre tres alhora." },
  satelit:     { mode: "mti", subj: "prg", rar: "llegendari", name: "Satèl·lit de ping", dmg: 40, rate: 0.75, range: 4000, cost: 120, role: "ping", projSpeed: 1.3, fly: 400, roam: { orbit: true, speed: 0.22, height: 150 },
                 ping: { k: 1.6, lat: 500, ref: 800 },
                 desc: "Un satèl·lit amb plaques solars i una parabòlica que orbita per damunt de tot el mapa i arriba a qualsevol distracció. Fa ping a una distracció (un senyal que hi viatja) i espera la resposta: com més lluny està, més tarda (la latència, en ms) i més fort és el colp de resposta, un raig que cau del cel (fins a ×2,6 a 800 o més)." },
  gitciutat:   { mode: "mti", subj: "prg", rar: "mitic", name: "Git de la ciutat", dmg: 40, rate: 0.9, range: 300, cost: 150, role: "git",
                 special: { every: 6, type: "merge", radius: 170 },
                 desc: "El graf de commits de tota la ciutat. Llança els commits (els nodes del graf) d'un en un. Cada 6 tirs fa un merge de dues distraccions properes: si són iguals, es fusionen i la més avançada desapareix; si són diferents, mor la que té menys vida, però hi ha conflicte i a l'altra li lleva tota la vida que li quedava a la menuda. Un cap no desapareix mai per un merge." },
  escala:      { mode: "mti", subj: "maq", rar: "epic", name: "Escala mecànica", dmg: 46, rate: 0.9, range: 270, cost: 80, role: "single",
                 special: { every: 5, type: "escala", len: 170, dur: 4, back: 0.3, boss: 0.45 },
                 desc: "Una escala mecànica de neó. Llança els graons d'un en un. Cada 5 tirs posa trams d'escala mecànica al camí, un a cada lloc on el camí li passa per davant (en totes les direccions, dins de l'abast), que van en contra durant 4 s: les distraccions que hi pugen van cap enrere (els caps només s'alenteixen)." },
  grua:        { mode: "mti", subj: "maq", rar: "llegendari", name: "Grua torre", dmg: 30, rate: 0.8, range: 300, cost: 120, role: "single",
                 special: { every: 5, type: "biga", len: 170, mult: 3, stun: 1.2, bossStun: 0.5 },
                 desc: "Una grua torre d'obra amb una biga d'acer penjada del ganxo. Llança bigues menudes. Cada 5 tirs, el braç gira cap a la distracció més avançada i deixa caure una biga d'acer de 170 al llarg del camí: pega a totes les que hi ha davall (×3) i les deixa atordides 1,2 s (els caps, 0,5 s)." },
  accelerador: { mode: "mti", subj: "maq", rar: "mitic", name: "Accelerador de partícules", dmg: 45, rate: 1, range: 300, cost: 150, role: "accel",
                 special: { every: 8, type: "colisio", radius: 170, mult: 2.5 },
                 desc: "Un anell d'acceleració amb imants. Dues partícules hi giren i a cada tir van més ràpid (en llança una de més, que en torna a nàixer). Al vuité tir arriben a la velocitat de la llum: xoquen al mig de l'anell i la col·lisió esclata damunt del grup més gran de distraccions de l'abast (170, ×2,5)." },
  semaforlogic: { mode: "mti", subj: "dad", rar: "rar", name: "Semàfor lògic", dmg: 25, rate: 1.4, range: 250, cost: 55, role: "semafor",
                 semafor: { stop: 1.2, soft: 0.25, fast: 70, weak: 0.5 },
                 desc: "Un semàfor amb una porta AND al costat. Llança les seues llums per torns (roig, àmbar, verd). La roja és una condició: si la distracció és ràpida I està feble (mitja vida o menys), es queda parada en sec 1,2 s; si no, només un instant." },
  radarvel:    { mode: "mti", subj: "dad", rar: "epic", name: "Radar de velocitat", dmg: 31, rate: 1, range: 290, cost: 80, role: "radar",
                 radar: { ref: 60, k: 0.55, max: 2 }, special: { every: 5, type: "multa", mult: 3, slow: 0.5, dur: 3 },
                 desc: "Una càmera de trànsit amb radar. Llança multes: com més corre la distracció, més mal (fins al doble). Cada 5 tirs, flaix: multa a la més ràpida de l'abast (×3) i la deixa a mitja velocitat 3 s." },
  mapacalor:   { mode: "mti", subj: "dad", rar: "llegendari", name: "Mapa de calor", dmg: 18, rate: 0.9, range: 300, cost: 120, role: "heat",
                 heat: { cell: 40, full: 24, max: 1 }, special: { every: 6, type: "calor", hot: 0.6, mult: 2 },
                 desc: "Una pantalla amb el mapa de calor del trànsit. Compta per on passen les distraccions: els trams més transitats es tornen rojos, i hi pega més (fins al doble). Llança els píxels de la pantalla. Cada 6 tirs, els trams roents esclaten i peguen ×2 a les que hi ha damunt." },
  besso:       { mode: "mti", subj: "dad", rar: "mitic", name: "Bessó digital", dmg: 60, rate: 1, range: 300, cost: 150, role: "besso",
                 besso: { boost: 1.15 },
                 desc: "Un cub i la seua còpia hologràfica. Clona la criatura de prop que més mal fa i dispara com ella, un 15 % més forta (amb les seues habilitats). Cada onada canvia a una altra (l'anterior queda en espera). Si no en pot clonar cap, dispara els seus cubs." },
  bracrobot:   { mode: "mti", subj: "prg", rar: "comu", name: "Braç robòtic bucle", dmg: 16, rate: 1.5, range: 230, cost: 30, role: "single", regrow: 0.6, cable: true,
                 desc: "Un braç robòtic de cadena de muntatge, amb «for» al panell de la base. Llança la pinza, lligada al canell per un cable, contra la distracció; el cable es recull i li'n torna a créixer una altra." },
  // ---- les Matrícules d'Honor de la Metròpoli (món 6 de cada sala, fusions; 14/12)
  ciutatintel: { mode: "mti", subj: "dad", rar: "mh", name: "Ciutat intel·ligent", dmg: 25, rate: 1, range: 320, cost: 170, role: "ciutat",
                 ciutat: { lights: 3, every: 3, need: 3, radius: 80, red: 1.3, bossSlow: 0.5 }, special: { every: 6, type: "xarxa", mult: 1.2, per: 0.2, max: 3 },
                 desc: "El Semàfor lògic i el Mapa de calor, fets u: una ciutat en miniatura amb la torre de control. Llança paquets de dades. Posa semàfors intel·ligents als carrers del seu abast (fins a 3): cada 3 s miren el trànsit i, si hi ha 3 distraccions o més a prop, es posen en roig 1,3 s (els caps només s'alenteixen). Cada 6 tirs, xarxa de dades: enllaça totes les del seu abast i els fa ×1,2, i un 20 % més per cada una que hi ha a la xarxa (fins a ×3)." },
  // (16/12) les Matrícules noves de la Metròpoli (una per assignatura; receptes a TD_FORGE, mons 1-4)
  gratacel:    { mode: "mti", subj: "alg", rar: "mh", name: "Gratacel fractal", dmg: 31, rate: 1, range: 290, cost: 170, role: "single", power: 200,
                 metro: true, mtT: true, parcT: true, mtShot: "fractal", branch: { every: 3, gens: 2, fall: 0.6, jump: 170 }, special: { every: 8, type: "replica", n: 2, dur: 6, rate: 0.5, mult: 0.6 },
                 desc: "El Fractal de neó i l'Engranatge π, fets u: un gratacel que es replica a si mateix. Llança un feix de llum; cada 3 tirs, el feix es ramifica en Y (1 → 2 → 4). Les seues finestres donen corrent a les del voltant a les apagades. Cada 8 tirs, rèplica: naixen dos gratacels menuts al seu costat que disparen 6 s." },
  nauping:     { mode: "mti", subj: "prg", rar: "mh", name: "Nau de ping", dmg: 20, rate: 1, range: 4000, cost: 170, role: "single", fly: 400, roam: { orbit: true, speed: 0.3, height: 120 },
                 metro: true, mtT: true, parcT: true, mtShot: "pingcel", far: { per: 500, max: 1.2 }, scan: { every: 2.5, radius: 260, reveal: 2.5 }, special: { every: 7, type: "abduccio", stun: 1.6, mult: 1.5 },
                 desc: "El Satèl·lit de ping i el Dron depurador, fets u: una nau espacial que orbita pel cel del mapa (com el Satèl·lit). Llança el ping cap amunt i el raig cau damunt de la distracció: com més lluny és, més mal fa (fins a ×2,2). Cada 2,5 s fa ping al seu voltant: els hologrames s'esvaïxen i les de veritat queden marcades. Cada 7 tirs, abducció: un raig tractor alça la més forta (que no siga cap) i la torna al principi del camí; als caps, els atordix 1,6 s." },
  mecha:       { mode: "mti", subj: "maq", rar: "mh", name: "Mecha de neó", dmg: 87, rate: 0.7, range: 270, cost: 170, role: "single",
                 metro: true, mtT: true, parcT: true, mtShot: "puny", fistR: 70, grapple: { every: 3, pull: 90 }, special: { every: 6, type: "potada", radius: 120, mult: 2.4, stun: 1 },
                 desc: "La Grua torre i l'Escala mecànica, fetes u: un robot gegant de fàbrica. Llança el puny coet, que pega fort amb esquitx i torna al braç. Cada 3 s, el ganxo de grua agafa una distracció de metall i l'arrossega cap arrere. Cada 6 tirs, potada: salta damunt del grup més atapeït, ×2,4, l'atordix 1 s i fa una ona." },
  parallamps:  { mode: "mtf", subj: "pin", rar: "mh", name: "Parallamps de la tempesta", dmg: 75, rate: 1.1, range: 300, cost: 170, role: "single",
                 metro: true, mtT: true, parcT: true, mtShot: "llamp", arc2: { k: 0.7, jump: 150 }, gust: { every: 4, push: 50, boss: 15 }, special: { every: 7, type: "tempestaurbana", dur: 5, radius: 150, every2: 0.45, mult: 0.9, slow: 0.3 },
                 desc: "L'Estació de qualitat de l'aire i l'Anemòmetre de terrat, fets u: un parallamps que crida la tempesta. Un llamp cau del núvol sobre la distracció i salta a una altra. Cada 4 s, una ràfega de vent empeny un poc arrere les del seu abast. Cada 7 tirs, tempesta: un núvol damunt d'un tram del camí 5 s, amb llamps i pluja que alenteix." },
  gatscarrer:  { mode: "mtf", subj: "fau", rar: "mh", name: "Colònia de gats de carrer", dmg: 30, rate: 1, range: 290, cost: 170, role: "single", darkSight: true,
                 metro: true, mtT: true, parcT: true, mtShot: "gat", scratch: { dps: 0.35, dur: 3 }, ambush: 2, special: { every: 6, type: "colonia", n: 6, mult: 1.4 },
                 desc: "El Mapatxe del contenidor i el Cérvol perdut, fets u: una colònia de gats d'un carreró. Un gat salta sobre la distracció, l'esgarrapa (fa mal uns segons) i torna. Emboscada: el primer colp a cada distracció que li entra a l'abast fa el doble. Veuen a fosques: les apagades no els adormen. Cada 6 tirs, la colònia: sis gats salten alhora sobre sis distraccions." },
  riurenat:    { mode: "mtf", subj: "cns", rar: "mh", name: "Riu renaturalitzat", dmg: 30, rate: 1, range: 200, cost: 170, role: "reserve",
                 metro: true, mtT: true, parcT: true, reserve: { radius: 105, slow: 0.25, weak: 0, multi: true, river: true, html: rs => tdbMnRiverHtml(rs) },
                 waves: { every: 1.1, mult: 1.9 }, river: { wet: 0.35, wetDur: 3 }, special: { every: 9, type: "mosquits", n: 8, dps: 0.5, dur: 4, slow: 0.2 },
                 desc: "La Compactadora de ferralla i l'Hotel d'insectes, fets u: el riu que torna a eixir davall de l'asfalt. No llança res: obri el riu a cada tram de camí del seu abast i, quan hi entren distraccions, hi passen les ones (fan mal i alenteixen). Les que el creuen queden mullades: reben un 35 % més de mal elèctric. Cada 9 s amb distraccions a l'aigua, plaga de mosquits: n'ixen eixams que les piquen (fan mal uns segons i les alenteixen)." },
  selvaurbana: { mode: "mtf", subj: "mnt", rar: "mh", name: "Selva urbana", dmg: 42, rate: 1, range: 310, cost: 170, role: "pcs", pcs: 6,
                 ivy: { len: 120, step: 60, max: 360, dps: 1, slow: 0.35 }, special: { every: 5, type: "trenca", mult: 3, stun: 0.8 },
                 desc: "L'Heura i l'Arrel trencaasfalt, fetes u: la selva es menja la ciutat. L'heura cobrix trams del camí (120, +60 per onada, fins a 360), que frenen i fan mal, i llança les fulles. Cada 5 tirs, les arrels esclaten davall de l'heura: ×3 i parades 0,8 s." },
  // ---- (20/12) Úniques: regals del correu (rar: "unica", uniq: true). Serveixen a totes les sales i planetes; el subj
  // només dona el color. Els dibuixos, a js/td/art/12-uniques.js; el codi, a battle/14-uniques.js
  granreina:   { uniq: true, subj: "cns", rar: "unica", name: "Granoteta reina", dmg: 26, rate: 0.9, range: 320, cost: 150, role: "single", uqShot: "ceptre",
                 aura: { radius: 340, dmg: 0.25 }, special: { every: 12, type: "decret", dur: 4, mult: 1.6 },
                 desc: "El regal d'aniversari d'Alba (8 de desembre). Una reina granoteta asseguda al seu nenúfar: amb el ceptre llança gotes d'aigua, flors de lotus i coronetes d'or, i les criatures que té a prop fan un 25 % més de dany. Cada 12 atacs, «Decret reial»: totes les criatures del mapa, a tope de dany uns segons." },
  tio:         { uniq: true, subj: "mnt", rar: "unica", name: "Tió", dmg: 22, rate: 0.8, range: 300, cost: 150, role: "single", alt: true, uqShot: "regal", giftBlast: { radius: 80, k: 0.6 },
                 special: { every: 10, type: "cagatio", n: 8, mult: 1.5, mana: 40 },
                 desc: "El regal de Nadal. El tió amb la barretina i la manta: llança els regals que té davall de la manta, que esclaten en confeti i fan mal al voltant. Cada 10 regals, «Caga tió»: una pluja de regals per tot l'abast i maná per a posar criatures." },
  estrellareis:{ uniq: true, subj: "alg", rar: "unica", name: "Estrella dels Reis", dmg: 36, rate: 0.6, range: 420, cost: 150, role: "single", uqShot: "estel", star: { radius: 70, k: 0.35 },
                 special: { every: 9, type: "nitestels", n: 6, mult: 1.4 },
                 desc: "El premi del Camí dels Reis. L'estel que va guiar tres camells: cada tir és un raig de llum que cau del cel damunt de la distracció més forta de l'abast i enlluerna les del costat. Cada 9 tirs, «Nit d'estels»: sis raigs per tot el mapa, primer a les més fortes." },
  tioreis:     { uniq: true, subj: "mnt", rar: "unica", name: "Tió dels Reis", dmg: 22, rate: 0.8, range: 340, cost: 170, role: "single", alt: true, uqShot: "regal", giftBlast: { radius: 90, k: 0.6 }, star: { radius: 0, k: 0 }, giftStar: 0.5,
                 special: { every: 10, type: "nitreis", n: 10, mult: 1.3, mana: 60, rays: 5 },
                 desc: "L'Estrella dels Reis i el Tió, fets u: porta corona, mantell i un estel de cua dalt de la branqueta. Cada regal que s'obri crida un raig de llum damunt de la distracció més forta de l'abast. Cada 10 regals, «Nit de Reis»: deu regals, cinc raigs per tot el mapa i maná." },
  // (26/12) les de l'Estació: el premi del final (js/td/final-estacio.js; el codi, a battle/27-uniques-estacio.js). estacio: no ixen al cine de la web fins que s'òbriga
  falcosolar:  { uniq: true, estacio: true, subj: "maq", rar: "unica", name: "Falcó solar", dmg: 76, rate: 0.5, range: 460, cost: 170, role: "single", uqShot: "picat", carrega: { per: 0.2, max: 5 },
                 special: { every: 7, type: "migdia", n: 3, mult: 1.2, stun: 1.2 },
                 desc: "Va nàixer amb el primer sol de la Glacera. Cau en picat damunt de la distracció més forta de l'abast i torna. Mentre espera es carrega al sol: cada segon, un 20 % més de dany, fins al doble. Cada 7 atacs, «Migdia»: tres picats a plena càrrega per tot el mapa, i les deixa parades." },
  mantalba:    { uniq: true, estacio: true, subj: "cns", rar: "unica", name: "Manta de l'alba", dmg: 30, rate: 0.5, range: 380, cost: 170, role: "single", uqShot: "plana", plana: { len: 400, slow: { k: 0.2, dur: 1.5 }, esclat: { k: 1.1, max: 2 } },
                 special: { every: 7, type: "primerallum", mult: 1.3, slow: { k: 0.4, dur: 3 } },
                 desc: "Feta amb les línies de llum de la primera matinada. Plana per damunt del camí, toca totes les distraccions que té davall i les frena un poc. L'estela de llum que deixa a terra, després, esclata (si n'agafa més de dues, el mal es repartix). Cada 7 atacs, «Primera llum»: recorre un camí sencer, del cristall a l'entrada, i el deixa tot més lent." },
  // ---- ACTE 2, la Metròpoli (el parc de ferralla, Forestal): mode "mtf" (els dibuixos, de tools/esbossos/esb2.js; el codi, a battle/10-parc.js)
  dentlleo:    { mode: "mtf", subj: "mnt", rar: "comu", name: "Dent de lleó", dmg: 16, rate: 1.4, range: 240, cost: 30, role: "pcs", pcs: 12, projSpeed: 0.5,
                 desc: "Un dent de lleó que ha crescut entre dues lloses. Bufa les llavors de la bola d'una en una, que planegen amb el seu paracaigudes fins a la distracció; la bola es torna a omplir a poc a poc." },
  arrel:       { mode: "mtf", subj: "mnt", rar: "epic", name: "Arrel trencaasfalt", dmg: 24, rate: 0.9, range: 260, cost: 80, role: "pcs", pcs: 4,
                 roots: { len: 90, dps: 0.5, slow: 0.25, max: 3, grow: 0.5 }, special: { every: 6, type: "trenca", mult: 2.5, stun: 0.6 },
                 desc: "Unes arrels que han partit la llosa d'asfalt. Llança els trossos d'asfalt. Davall del camí, a cada lloc on li passa per davant, les arrels el trenquen: frenen i fan mal a les que hi passen, i cada onada creixen (fins a 3 vegades). Cada 6 tirs, les arrels esclaten: ×2,5 i parades 0,6 s totes les que hi ha damunt." },
  heura:       { mode: "mtf", subj: "mnt", rar: "llegendari", name: "Heura", dmg: 24, rate: 0.9, range: 290, cost: 120, role: "pcs", pcs: 6,
                 ivy: { len: 80, step: 50, max: 300, dps: 0.8, slow: 0.3 }, special: { every: 6, type: "enfila", mult: 2, stun: 1 },
                 desc: "Un tros de paret coberta d'heura. Llança les fulles. L'heura s'estén pel camí, tram a tram, a cada lloc on li passa per davant: frena i fa mal a les que hi passen, i cada onada creix un tram més. Cada 6 tirs, s'enfila: atrapa totes les que hi ha damunt (×2, parades 1 s)." },
  ailant:      { mode: "mtf", subj: "mnt", rar: "mitic", name: "Ailant, l'arbre del cel", dmg: 22, rate: 0.9, range: 310, cost: 150, role: "pcs", pcs: 8, fly: 260, roam: { orbit: true, speed: 0.16, height: 130 },
                 special: { every: 5, type: "fulles", n: 6, radius: 44, dps: 0.7, dur: 25, max: 12 },
                 desc: "Un arbre immens, de tronc retorçat i arrels a l'aire, damunt d'una illa que sura i orbita per damunt de tot el mapa. Llança les fulles daurades sagrades a les que té a prop. Cada 5 tirs, un núvol de fulles daurades es repartix per tot el mapa (no només pel seu abast): on cauen, brollen i fan mal a les que hi passen fins que s'acaba l'onada (com a molt 12)." },
  trampa:      { mode: "mtf", subj: "pin", rar: "rar", name: "Trampa de càmera", dmg: 18, rate: 1.1, range: 260, cost: 55, role: "mark", mark: 0.3,
                 desc: "Una càmera de fototrampeig lligada a un tronc. El flaix fa una foto a la distracció més forta i la marca: totes les criatures li fan un 30 % més de mal." },
  anemometre:  { mode: "mtf", subj: "pin", rar: "epic", name: "Anemòmetre de terrat", dmg: 22, rate: 1, range: 270, cost: 80, role: "pcs", pcs: 3, knock: 14,
                 special: { every: 5, type: "rafega", back: 70, boss: 20, mult: 1.5 },
                 desc: "L'anemòmetre d'un terrat, amb les tres cassoletes que giren. Llança les cassoletes, que empenyen un poc enrere. Cada 5 tirs, ràfega: totes les del seu abast reben ×1,5 i tornen 70 enrere (els caps, 20)." },
  qualitat:    { mode: "mtf", subj: "pin", rar: "llegendari", name: "Estació de qualitat de l'aire", dmg: 41, rate: 0.9, range: 290, cost: 120, role: "aqi",
                 aqi: { full: 10, k: 0.8, alarm: 0.7, cd: 6, slow: 0.4, dur: 2.5, mult: 1.2 },
                 desc: "Una estació de qualitat de l'aire, amb la barra de colors. Com més distraccions té a l'abast, més puja l'índex, i més mal fan les partícules que llança (fins a ×1,8). Si arriba al roig, alerta: totes les del seu abast reben ×1,2 i caminen a poc a poc 2,5 s (es pot repetir cada 6 s)." },
  sismograf:   { mode: "mtf", subj: "pin", rar: "mitic", name: "Sismògraf", dmg: 11, rate: 0.7, range: 300, cost: 150, role: "sismo",
                 sismo: { radius: 100, ref: 40, max: 4 }, special: { every: 6, type: "terratremol", mult: 1.5, stun: 0.6 },
                 desc: "Un sismògraf amb el tambor que gira. Cada tir és una sacsejada en zona al voltant d'una distracció, i lleva més com més vida hi ha en total dins del seu abast (fins a ×4). Cada 6 tirs, terratrèmol: tot el seu abast tremola (×1,5 i parades 0,6 s)." },
  colom:       { mode: "mtf", subj: "fau", rar: "comu", name: "Colom missatger", dmg: 17, rate: 1.3, range: 240, cost: 30, role: "pcs", pcs: 3,
                 desc: "Un colom de ciutat amb un missatge a la pota. Arreplega la ferralla de terra (femelles, llandes, xapes) i la llança." },
  cervolciutat:{ mode: "mtf", subj: "fau", rar: "epic", name: "Cérvol perdut a la ciutat", dmg: 20, rate: 0.9, range: 260, cost: 80, role: "cervol",
                 cervol: { n: 6, max: 2 }, special: { every: 5, type: "esglai", mult: 2 },
                 desc: "Un cérvol jove perdut entre cons de trànsit. Llança les banyes, una i una (i li tornen a créixer). Com més distraccions té a prop, més nerviós: dispara més de pressa (fins al doble). Cada 5 tirs, bot d'esglai: solta les dues banyes alhora contra les dues més fortes (×2)." },
  mapatxe:     { mode: "mtf", subj: "fau", rar: "llegendari", name: "Mapatxe del contenidor", dmg: 40, rate: 1, range: 300, cost: 120, role: "pcs", pcs: 3,
                 special: { every: 5, type: "robatori", mult: 2.5, vuln: 0.35, dur: 5, mana: 8 },
                 desc: "El lladre del parc: viu en un contenidor i porta la tapa de casc. Llança el que troba al fem: una llanda, una raspa, una poma mossegada. Cada 5 tirs, el robatori: ix d'un bot, li furta una peça a la més forta (×2,5) i torna al contenidor. La robada queda desmuntada: rep un 35 % més de mal de totes durant 5 s. La primera vegada que en roba una, a més, et dona 8 de maná." },
  ratpenat:    { mode: "mtf", subj: "fau", rar: "mitic", name: "Rat penat del pont", dmg: 14, rate: 0.9, range: 300, cost: 150, role: "chain", projSpeed: 1.4,
                 chain: { jumps: 5, falloff: 1.15, radius: 220 }, chainC: ["#3fe0d0", "#e8fffb", "#a8fff4"], sonic: true,
                 special: { every: 6, type: "ecoloc", vuln: 0.4, dur: 4, mult: 1.5 },
                 desc: "Un rat penat robot penjat cap per avall d'una biga del pont, amb dues orelles grans que són altaveus. Llança ones de so: l'eco rebota d'una distracció a la més pròxima fins a 5 vegades, i cada rebot fa un 15 % més de mal. Cada 6 tirs, ecolocalització: les del seu abast queden localitzades 4 s (reben un 40 % més de mal de tothom)." },
  // ---- ACTE 2, la Glacera (l'arxiu polar, "gli", i la taigà, "glf"): el codi, a battle/17-glacera.js; els dibuixos, a art/18-glacera.js
  flockoch:    { mode: "gli", subj: "alg", rar: "rar", name: "Floc de Koch", dmg: 14, rate: 1.4, range: 250, cost: 55, role: "koch", koch: { max: 3, k: 4 / 3 },
                 desc: "Un floc de neu fet amb la corba de Koch. A cada tir li ixen costats nous i pega un terç més fort (com el seu perímetre: ×4/3). Després del quart, es desfà i torna a començar per un triangle." },
  pingui:      { mode: "gli", subj: "prg", rar: "comu", name: "Pingüí del terminal", dmg: 14, rate: 1.4, range: 235, cost: 30, role: "terminal", term: { mult: 1.8 },
                 desc: "Un pingüí amb un terminal a la panxa. Executa les ordres en fila i sempre les mateixes: ls, cd i rm. La tercera, rm, esborra: fa un 80 % més de mal." },
  dissipador:  { mode: "gli", subj: "maq", rar: "rar", name: "Dissipador", dmg: 17, rate: 1.4, range: 235, cost: 55, role: "fred", cool: { radius: 190, k: 0.15 },
                 desc: "Un ventilador amb les seues aletes d'alumini. Trau la calor de les criatures que té a prop (190) i la bufa, feta brases, a les distraccions. Com que van fresques, disparen un 15 % més de pressa. Dos dissipadors no se sumen." },
  termometre:  { mode: "gli", subj: "dad", rar: "comu", name: "Termòmetre", dmg: 14, rate: 1.3, range: 245, cost: 30, role: "mark", mark: 0.12,
                 desc: "Un termòmetre de mercuri. Llança una gota a la distracció més forta i li pren la temperatura: queda marcada i rep un 12 % més de mal de totes." },
  avetnevat:   { mode: "glf", subj: "mnt", rar: "comu", name: "Avet nevat", dmg: 10, rate: 1.3, range: 240, cost: 30, role: "neu", neu: { n: 3, radius: 60, k: 0.4 },
                 desc: "Un avet carregat de neu. Solta la de les branques, un grapat cada vegada: esclata i esguita les del voltant (un 40 % del mal). La neu s'hi torna a acumular a poc a poc." },
  raquetes:    { mode: "glf", subj: "pin", rar: "comu", name: "Raquetes de neu", dmg: 15, rate: 1.4, range: 240, cost: 30, role: "rastre", rastre: { per: 0.12, max: 5 },
                 desc: "Un parell de raquetes clavades a la neu. Van una darrere de l'altra i seguixen el rastre: cada colp a la mateixa distracció fa un 12 % més de mal (fins a un 60 %)." },
  llebreartica:{ mode: "glf", subj: "fau", rar: "rar", name: "Llebre àrtica", dmg: 17, rate: 1, range: 250, cost: 55, role: "bot", bot: { jumps: 1, k: 0.7, radius: 200, mark: 0.15 },
                 desc: "Una llebre blanca que viu en un cau a la neu. Ix d'un bot damunt d'una distracció, rebota a la de més a prop (un 70 % del mal) i torna al cau. Les que xafa queden marcades: reben un 15 % més de mal de totes." },
  liquen:      { mode: "glf", subj: "cns", rar: "rar", name: "Líquen dels rens", dmg: 16, rate: 1.2, range: 240, cost: 55, role: "liquen", liquen: { per: 0.08, max: 8, mana: 6 },
                 desc: "El que mengen els rens quan tot és neu. Creix molt a poc a poc: cada onada que passa pega un 8 % més (fins a un 64 %) i dona 6 de maná. Si el vens, torna a començar." },
  // les èpiques (23/12)
  guineu:      { mode: "gli", subj: "alg", rar: "epic", name: "Guineu polar (r, θ)", dmg: 21, rate: 0.9, range: 250, cost: 80, role: "polar", polar: { half: 30 },
                 special: { every: 6, type: "volta", mult: 1.5 },
                 desc: "Una guineu blanca que només entén les coordenades polars: r, com de lluny; θ, cap a on. Marca un angle i escombra amb la cua un sector sencer del seu abast: pega a totes les que hi ha dins. Cada 6 tirs, volta completa: θ fa 360° i les agafa totes (×1,5)." },
  gossos:      { mode: "gli", subj: "prg", rar: "epic", name: "Gossos de la cua", dmg: 31, rate: 1.05, range: 4000, cost: 80, role: "cua", pcs: 3,
                 special: { every: 5, type: "buidacua", n: 3, mult: 1.3 },
                 desc: "Tres huskys lligats en fila, com una cua FIFO: el primer que entra és el primer que ix. Ataquen sempre la distracció que fa més temps que va entrar al mapa, on siga (corren per tot el mapa), i no la deixen fins que cau. Cada 5 tirs buiden la cua: els tres alhora contra les tres més antigues (×1,3)." },
  superconductor: { mode: "gli", subj: "maq", rar: "epic", name: "Superconductor", dmg: 26, rate: 0.95, range: 265, cost: 80, role: "super", llac: { nada: 1.15 }, aurora: { encomana: 320 }, sup: { jumps: 1, radius: 210 },
                 special: { every: 6, type: "zeroohm", jumps: 5 },
                 desc: "Una ceràmica tan freda que no té resistència, amb un imant que hi sura damunt. La seua descàrrega passa a la distracció de més a prop sense perdre gens de mal, i damunt del gel fa un salt més. Cada 6 tirs, 0 Ω: passa per cinc més, totes amb el mal sencer. Al món de l'Aurora, encomana el color bo a la criatura més pròxima (320). Al Cor del glaciar, a les que neden els pega un 15 % més." },
  mussol:      { mode: "gli", subj: "dad", rar: "epic", name: "Mussol nival XOR", dmg: 11, /* (ombra: sempre fa el doble) */ rate: 0.95, range: 280, cost: 80, role: "xor", pcs: 2, xor: { k: 2 },
                 special: { every: 5, type: "udol", radius: 120, mult: 1.2 },
                 desc: "Mira dues coses de cada distracció: A, si té més de mitja vida; B, si està marcada. Si se'n complix una i només una (A ⊕ B), pega el doble. Si es complixen totes dues o cap, pega normal. Cada 5 tirs, un udol: ho mira en totes les del voltant de l'objectiu i els pega a totes (×1,2)." },
  barrerallaus:{ mode: "glf", subj: "mnt", rar: "epic", name: "Barrera d'allaus", dmg: 28, rate: 0.85, range: 250, cost: 80, role: "pcs", pcs: 3, tanca: { n: 2, hold: 0.9, boss: 0.3, k: 1.2 }, allau: { carga: 1.4 },
                 special: { every: 6, type: "allaueta", mult: 1.1, back: 60, boss: 15, radius: 130 },
                 desc: "Els tancats de fusta que es posen al vessant perquè la neu no baixe. Llança blocs de neu i planta fins a dues tanques al camí: cada distracció que n'hi creua una s'hi para 0,9 s i rep mal (una vegada per tanca; damunt del gel patinen i no es paren). Cada 6 tirs, la neu acumulada cau de les tanques: ×1,1 i torna arrere 60 les del voltant. A l'Allau, la neu dels canals s'acumula més de pressa." },
  sondaneu:    { mode: "glf", subj: "pin", rar: "epic", name: "Sonda de neu", dmg: 24, rate: 0.9, range: 270, cost: 80, role: "sonda", sonda: { per: 0.1, max: 0.4, dur: 4 }, allau: { troba: 380 },
                 special: { every: 5, type: "puntfeble", mult: 2.5 },
                 desc: "Una sonda amb detector elèctric, de les que busquen davall d'una allau. La clava a una distracció i, a cada punxada, li troba millor el punt feble: rep un 10 % més de mal de totes durant 4 s (fins a un 40 %). Cada 5 tirs l'encerta de ple: ×2,5 a la més forta de l'abast. A l'Allau, trau en 1,5 s les criatures soterrades que té a prop (380)." },
  linx:        { mode: "glf", subj: "fau", rar: "epic", name: "Linx boreal", dmg: 13, /* (ombra: sempre fa el doble) */ rate: 0.95, range: 270, cost: 80, role: "linx", linx: { first: 2.2 },
                 special: { every: 5, type: "emboscada", n: 3 },
                 desc: "S'amaga a la neu fins que només se li veuen les orelles. El primer salt damunt de cada distracció és per sorpresa: ×2,2. Prefereix sempre les que encara no l'han vist. Cada 5 tirs, emboscada: salta damunt de tres alhora, i totes compten com a sorpresa." },
  ren:         { mode: "glf", subj: "cns", rar: "epic", name: "Ren migrador", dmg: 29, rate: 0.95, range: 255, cost: 80, role: "pcs", llac: { ritme: 1.15 }, pcs: 2,
                 special: { every: 6, type: "migracio", n: 4, len: 620, mult: 0.4, slow: 0.35, dur: 4 },
                 desc: "Els rens fan la migració per terra més llarga del món. Este espenta grapats de neu amb les peülles. Cada 6 tirs passa la rabera: quatre rens baixen corrent pel camí, cap a l'entrada; cada un pega a totes les que troba (un 40 %) i, amb la neu xafada, caminen un 35 % més a poc a poc 4 s. Al Cor del glaciar, amb el llac gelat ataca un 15 % més de pressa." },
  // les llegendàries (23/12)
  iceberg:     { mode: "gli", subj: "alg", rar: "llegendari", name: "Iceberg integral", dmg: 56, rate: 0.9, range: 285, cost: 120, role: "iceberg", llac: { tapa: 0.45, len: 190, hold: 0.8 }, prim: { refa: 0.6 }, berg: { tip: 0.4, side: 0.35, gel: 0.06, max: 6 },
                 special: { every: 6, type: "bolca", gela: 220, dur: 5 },
                 desc: "D'un iceberg només se'n veu la punta. De cada colp, el 40 % ix ara i la resta es queda sumant davall de l'aigua (∫), i també un 6 % del que peguen les altres damunt del gel. Cada 6 tirs es bolca: solta de colp tot el que ha acumulat a la més forta i un 35 % a totes les altres del seu abast, i el camí de davant es gela 5 s. Al Gel prim, fa que el gel trencat es torne a fer abans (6 s). Al Cor del glaciar, quan el llac es desfà se'n va surant i tapa un tros de la volta: les que hi passen xoquen i van un 45 % més lentes." },
  commitgel:   { mode: "gli", subj: "prg", rar: "llegendari", name: "Commit congelat", dmg: 52, rate: 0.95, range: 280, cost: 120, role: "commit", allau: { torna: 6 },
                 special: { every: 5, type: "checkout", freeze: 0.8, back: 420, boss: 90, mult: 2 },
                 desc: "Un commit guardat dins d'un glaçó. Al primer colp a cada distracció apunta on és en eixe moment. Cada 5 tirs fa «checkout» a la més avançada: la congela 0,8 s i la torna al lloc on la va apuntar (com a molt 420 arrere; els caps, 90), amb el doble de mal. A l'Allau, cada 6 s torna a deixar com estava una criatura soterrada." },
  maglev:      { mode: "gli", subj: "maq", rar: "llegendari", name: "Trineu maglev", dmg: 21, rate: 0.62, range: 300, cost: 120, role: "maglev", llac: { creua: 6 }, mag: { len: 460, speed: 420, knock: 18, boss: 4, ice: 1.5, fall: 0.78 },
                 special: { every: 5, type: "comboi", n: 3 },
                 desc: "Un trineu que levita damunt d'un carril d'imants. Ix disparat pel camí cap a l'entrada i atropella el que troba (cada una, un poc més fluix que l'anterior); en acabant, torna al carril. Per damunt del gel no hi ha qui el pare: pega un 50 % més. Cada 5 eixides fa un comboi de tres trineus. A l'Allau, el comboi fa caure ja el canal més carregat, si va per la mitat. Al Cor del glaciar creua el llac encara que estiga desfet i arrossega les que hi neden." },
  testimoni:   { mode: "gli", subj: "dad", rar: "llegendari", name: "Testimoni de gel", dmg: 46, rate: 0.9, range: 290, cost: 120, role: "testimoni", testi: { n: 6, k: 0.2, max: 2, dur: 12 },
                 special: { every: 6, type: "capes", mult: 1 },
                 desc: "Un cilindre de gel on cada capa és un any. Guarda els sis millors colps que han fet les altres criatures en els últims 12 s, cada un del color del seu element, i els torna a pegar per orde: el seu mal més un 20 % d'aquell colp (fins a ×2). Cada 6 tirs llig totes les capes de colp." },
  bedolls:     { mode: "glf", subj: "mnt", rar: "llegendari", name: "Bosc de bedolls", dmg: 34, rate: 0.95, range: 280, cost: 120, role: "bedoll", bed: { max: 4, k: 0.22, beu: 3 }, aurora: { rebrot: true },
                 special: { every: 7, type: "rebrot", mult: 1.2, stun: 0.5 },
                 desc: "Pareixen molts arbres i són un de sol: tots ixen de la mateixa arrel. Cada onada li naix un rebrot al costat (fins a quatre), que tira fulles a la vegada que ell, amb un 22 % del seu mal. Les arrels es beuen els tolls de gel que deixen les gotes, i els tornen en fulles. Cada 7 tirs, l'arrel batega: ×1,2 a totes les del seu abast i parades mig segon. Al món de l'Aurora, amb la llum verda li ix un rebrot més." },
  cabana:      { mode: "glf", subj: "pin", rar: "llegendari", name: "Cabana refugi", dmg: 25, rate: 0.95, range: 270, cost: 120, role: "caliu", llac: { calor: 0.5 }, aura: { radius: 235, dmg: 0.2, warm: true }, caliu: { dps: 0.22, dur: 3 }, torb: { warm: 235 },
                 special: { every: 6, type: "foguera", mult: 1, dps: 0.3, dur: 4, fon: { dur: 4, slow: 0.35 } },
                 desc: "Un refugi de muntanya amb l'estufa encesa. El caliu arriba a les criatures de prop (235): fan un 20 % més de mal. Llança brases, que continuen cremant 3 s. Cada 6 tirs aviva el foc: mal a totes les del seu abast, i es queden cremant. A més, desfà el gel del camí: durant 4 s és neu bruta, que les alentix un 35 %. Al Torb, ni ella ni les que té a prop es congelen. Al Cor del glaciar, amb la seua calor el llac tarda el doble a tornar-se a gelar." },
  llops:       { mode: "glf", subj: "fau", rar: "llegendari", name: "Manada de llops", dmg: 18, rate: 0.95, range: 290, cost: 120, role: "llops", llac: { riba: 1.35, dur: 4 }, manada: { base: 3, max: 6, radius: 340 },
                 special: { every: 6, type: "cercle", stun: 0.8, mult: 1.4, vuln: 0.25, dur: 4 },
                 desc: "Un llop sol no és res; la manada, tot. Són tres i se'ls n'unix un més per cada criatura teua que tinguen a prop (340), fins a sis: a cada atac ixen tots contra la mateixa presa. Cada 6 atacs l'encerclen: ×1,4, parada 0,8 s i rep un 25 % més de mal de totes durant 4 s. Al Cor del glaciar esperen a la riba: a les que ixen de l'aigua els peguen un 35 % més durant 4 s." },
  mesquers:    { mode: "glf", subj: "cns", rar: "llegendari", name: "Rogle de bous mesquers", dmg: 58, rate: 0.75, range: 260, cost: 120, role: "bou", pcs: 2, rogle: { radius: 230 }, bou: { knock: 26, boss: 6 }, prim: { cop: 1 },
                 special: { every: 5, type: "estampida", mult: 1.2, back: 75, boss: 18 },
                 desc: "Quan ve perill, els bous mesquers fan un rogle, de cara cap a fora, amb els menuts dins. Les criatures de prop (230) queden protegides: res no les pot parar, alentir ni enceguar. Envistes de cap que espenten arrere 26. Cada 5 tirs, estampida: ×1,2 a totes les del seu abast, i 75 arrere (els caps, 18). Al Gel prim, les envistes també pesen damunt del gel." },
  // les mítiques (23/12)
  mamut:       { mode: "gli", subj: "alg", rar: "mitic", name: "Mamut matricial", dmg: 52, rate: 0.9, range: 300, cost: 150, role: "matriu", llac: { cop: 0.02 }, mat: { w: 40 }, torb: { thaw: 0.5 }, prim: { cop: 0.5 },
                 special: { every: 6, type: "producte", mult: 1.3, stun: 0.7, ice: 1.3, forat: { n: 2, r: 34, dur: 4, k: 0.35, hold: 0.5 } },
                 desc: "Un mamut amb una matriu 3×3 marcada al llom. Barrita i esclafa tota una fila del mapa, de punta a punta del seu abast; al tir següent, tota una columna. Cada 6 tirs xafa una matriu sencera damunt del grup més atapeït: nou caselles, ×1,3 cada una i el doble a la diagonal, i les deixa parades 0,7 s. Si xafa gel, el trenca: ×1,3, i hi deixa dos forats on cauen les que passen. Si el torb el congela, amb eixe pèl ix en la mitat de temps. Al Gel prim, els seus colps clavillen el gel. Al Cor del glaciar, els seus colps trenquen el gel del llac: ajuda a desfer-lo." },
  ieti:        { mode: "gli", subj: "prg", rar: "mitic", name: "Ieti recursiu", dmg: 46, rate: 0.9, range: 300, cost: 150, role: "recursiu", llac: { gela: 2 }, rec: { n: 2, k: 0.6, radius: 190 }, prim: { gela: 1.2 },
                 special: { every: 6, type: "pila", steps: [0.4, 0.6, 0.9, 1.3, 2], radius: 110 },
                 desc: "Un ieti que a la panxa té un ieti que a la panxa té un ieti. Es llança a si mateix i, en pegar, es torna a cridar: dos de més menuts boten a les del costat, i cada un en crida dos més (un 60 % cada vegada). Cada 6 tirs fa la pila de crides contra la més forta: cinc ietis, cada un més gros que l'anterior. Al Gel prim, quan el gel es trenca, les que cauen es queden congelades 1,2 s. Al Cor del glaciar, si el llac es torna a gelar, les que hi neden es queden atrapades 2 s." },
  aurora:      { mode: "gli", subj: "maq", rar: "mitic", name: "Generador d'aurora", dmg: 46, rate: 0.9, range: 310, cost: 150, role: "aurora", aurora: { sempre: true }, cel: { radius: 85, many: 6, slow: 0.35, vuln: 0.2, dps: 0.2, dur: 3 },
                 special: { every: 7, type: "tempestasolar", mult: 1.4 },
                 desc: "Una bola imantada dins d'una campana de vidre, com la que va fer Birkeland per a explicar les aurores. Fa caure una cortina de llum i tria ell el color: verda, les alentix; violeta, si hi ha un cap, i rep un 20 % més de mal; roja, si n'hi ha moltes, i es queden cremant. Cada 7 tirs, tempesta solar: els tres colors alhora a tot el seu abast (×1,4), i el cel sencer del mapa s'encén: totes les distraccions, allà on siguen, queden alentides, febles i cremant. Al món de l'Aurora, dins de la cortina el seu color sempre és el bo." },
  oracle:      { mode: "gli", subj: "dad", rar: "mitic", name: "Oracle boreal", dmg: 19, /* (llum: sempre fa el doble) */ rate: 0.95, range: 310, cost: 150, role: "oracle", aurora: { encerta: true }, pcs: 3, ora: { n: 3, base: 0.35, per: 0.025, wave: 0.01, hit: 1.6, miss: 0.6 },
                 special: { every: 6, type: "profecia", n: 5, wait: 0.7, radius: 62, mult: 2 },
                 desc: "Un prisma de gel que aprén. Llança tres runes, cada una amb una probabilitat d'encertar (es veu dins del prisma): comença en un 35 % i puja cada vegada que torna a vore una distracció de la mateixa classe, i amb les onades. Si encerta, ×1,6; si no, ×0,6. Cada 6 tirs, profecia: un raig cau on seran les cinc més fortes de tot el mapa d'ací a un moment (×2). Al món de l'Aurora, amb el color bo encerta sempre." },
  esperit:     { mode: "glf", subj: "mnt", rar: "mitic", name: "Esperit de la muntanya", dmg: 25, rate: 0.95, range: 300, cost: 150, role: "esperit", pcs: 3, cim: { n: 3, per: 0.04, max: 15, safe: 6, mult: 1.2, fred: 3, hold: 0.7 }, torb: { k: 2 }, allau: { doble: 2 },
                 special: { every: 7, type: "cims", n: 5, radius: 70, mult: 2, stun: 0.7, murs: 2, tapa: 1.8, gela: 200, dur: 6 },
                 desc: "Diuen que cada cim en té un, i que només baixa quan la muntanya està en perill. Llança tres estelles de gel: a la tercera que toca la mateixa distracció, la congela 0,7 s. Cada onada li neva damunt i pega un 4 % més (fins a 15). Si una distracció el para o l'alentix, es fa ventisca: pega a totes les del seu abast i res no el toca durant 6 s. Cada 7 tirs, cinc pics de gel ixen de davall de les més fortes (×2). Els dos primers tapen el camí 1,8 s, i les que vénen darrere s'hi paren; el tros d'abans queda gelat. Mentre bufa el torb, pega el doble. Les allaus fan el doble de mal." },
  globus:      { mode: "glf", subj: "pin", rar: "mitic", name: "Globus sonda", dmg: 72, rate: 0.7, range: 4000, cost: 150, role: "sondeig", projSpeed: 1.5, puja: { max: 7, per: 0.1, radius: 75, side: 0.5 }, torb: { warn: 6, less: 1 }, aurora: { guarda: 300, dur: 4 },
                 special: { every: 8, type: "esclata", radius: 150, mult: 2.4, vuln: 0.2, dur: 4 },
                 desc: "Un globus meteorològic, amb els aparells carregats de travessar tempestes. Ho veu tot: arriba a qualsevol racó del mapa. Solta sondes amb paracaigudes damunt de la més avançada, amb esguit, i cada una pega un 10 % més perquè el globus va pujant. Al vuité tir arriba a 30 km, esclata i la sonda gran cau damunt del grup més atapeït (×2,4), que rep un 20 % més de mal durant 4 s. I torna a començar. Al Torb, veu vindre la ràfega abans i en congela una menys. Al món de l'Aurora, el color bo els dura 4 s més a les que té a prop (300)." },
  osblanc:     { mode: "glf", subj: "fau", rar: "mitic", name: "Ós polar", dmg: 44, rate: 0.8, range: 280, cost: 150, role: "urpada", llac: { pesca: 8, hold: 1.5, k: 1.5 }, urpa: { radius: 78, side: 0.6, ice: 1.4 }, forat: { n: 3, r: 34, dur: 4, k: 0.5, hold: 0.5 }, torb: { thaw: 0.5 }, prim: { cop: 0.8 },
                 special: { every: 6, type: "trencament", mult: 1.5, hold: 0.8 },
                 desc: "Pega una urpada que trenca el gel davall de la distracció i esguita les del voltant; damunt del gel, un 40 % més. El forat es queda obert 4 s: la que hi passa cau a l'aigua, perd vida i es queda parada mig segon. Cada 6 urpades s'alça i es deixa caure: la placa es clavilla fins a totes les del seu abast, ×1,5, i s'afonen 0,8 s. Si el torb el congela, ix en la mitat de temps. Al Gel prim, les seues urpades clavillen el gel. Al Cor del glaciar, cada 8 s en trau una de l'aigua d'una urpada (×1,5) i la té agafada 1,5 s." },
  llavors:     { mode: "glf", subj: "cns", rar: "mitic", name: "Banc de llavors del món", dmg: 15, rate: 0.95, range: 300, cost: 150, role: "llavor", llac: { lliris: 0.3 }, pcs: 3, brota: { n: 3, k: 0.6, radius: 65, wait: 0.7 }, banc: { radius: 420, k: 0.35, dur: 7, cd: 3, safe: 2 },
                 special: { every: 7, type: "germina", n: 3, seeds: 6, mult: 1 },
                 desc: "La volta de Svalbard, on es guarda una còpia de les llavors de tot el món per si algun dia se'n perd una. En llança tres, que germinen al cap d'un moment i peguen a les del voltant. Si una criatura de prop (420) queda parada o alentida, la torna a l'instant, millorada: +35 % de mal durant 7 s. Cada 7 tirs obri la porta: millora les tres que més mal fan, siguen on siguen, i llança sis llavors. Al Cor del glaciar creixen lliris damunt de l'aigua: les que neden s'hi enreden i van un 30 % més lentes." },
  puntverd:    { mode: "mtf", subj: "cns", rar: "comu", name: "Punt verd", dmg: 15, rate: 1.6, range: 230, cost: 30, role: "pcs", pcs: 3,
                 desc: "Un contenidor de reciclatge. Llança els envasos (llandes, botelles i brics) que algú hi ha tirat ben separats." },
  hotel:       { mode: "mtf", subj: "cns", rar: "epic", name: "Hotel d'insectes", dmg: 12, rate: 0.9, range: 260, cost: 80, role: "pcs", pcs: 3, splash: { radius: 60, k: 0.6 },
                 special: { every: 6, type: "picada", dps: 0.5, dur: 4 },
                 desc: "Una caseta de fusta amb compartiments per als insectes. Envia les abelles, que piquen en zona (les del voltant, un 60 %). Cada 6 tirs, eixamenada: totes les del seu abast queden picades i perden vida durant 4 s." },
  compactadora:{ mode: "mtf", subj: "cns", rar: "llegendari", name: "Compactadora de ferralla", dmg: 85, rate: 0.6, range: 290, cost: 120, role: "compacta",
                 compacta: { k: 0.4, max: 20, need: 5, grab: 0.5 }, special: { every: 5, manual: true, type: "blocs", len: 200, n: 5, mult: 1.5, stun: 0.6 },
                 desc: "Una premsa de ferralla. Arreplega la ferralla de les distraccions que moren dins del seu abast, la premsa en un cub i el llança a la més forta: com més ferralla porta el cub, més mal (+40 % per peça, fins a 20). Amb el braç arreplega de terra la ferralla que hi ha a l'abast (les peces que deixen anar les distraccions de metall: patinets, robots, bateries, el lladre de coure i els caps de la Metròpoli; i els munts de ferralla). Amb 5 peces fa la ulti: bales de ferralla cauen del cel al llarg d'un tram del camí (×1,5, més com més ferralla porta, i atordixen un moment)." },
  horta:       { mode: "mtf", subj: "cns", rar: "mitic", name: "Horta urbana", dmg: 111, rate: 0.45, range: 280, cost: 150, role: "pcs", pcs: 3, tomato: { radius: 40, k: 0.5, slow: 0.4, dur: 5, max: 5 },
                 horta: { mana: 25, dur: 20, demo: 10 },
                 desc: "Un bancal elevat amb tomaqueres, enciams i la regadora. Llança tomates madures a poc a poc: esclaten, esquitxen les del voltant (la meitat) i es queden al terra 5 s, on les que hi passen van un 40 % més lentes. A l'inici de cada onada cull: dona maná (25) i les criatures del voltant reben una millora de 20 s (més mal o més ritme, a torns)." },
  // les Matrícules d'Honor natives de la Glacera (24/12): js/td/battle/19-glacera-mh.js
  guineuaurora:{ mode: "gli", subj: "alg", rar: "mh", name: "Guineu de l'aurora", dmg: 72, rate: 0.95, range: 310, cost: 170, role: "rosa", aurora: { sempre: true, segueix: 260 },
                 special: { every: 6, type: "rosasencera", mult: 1.4, slow: 0.35, dur: 3 },
                 desc: "L'Iceberg integral i la Guineu polar, fets u. A Finlàndia diuen que l'aurora ix de la cua d'una guineu que escombra la neu. Esta en té set: cada tir, una cua dibuixa un pètal de la rosa polar (r = cos 3θ) i pega a totes les que toca. Cada 6 tirs, la rosa sencera: set pètals, ×1,4 a tot el seu abast, i caminen un 35 % més a poc a poc 3 s. Al món de l'Aurora, la cortina de llum va darrere d'ella, i qualsevol color li va bé." },
  llopgel:     { mode: "gli", subj: "prg", rar: "mh", name: "Llop del gel", dmg: 38, rate: 0.6, range: 310, cost: 170, role: "branques", branques: { len: 330, speed: 360, fall: 0.74, merge: 0.5, side: 0.5, radius: 90 },
                 special: { every: 5, type: "rebase", len: 900, mult: 1.5 },
                 desc: "El Commit congelat i els Gossos de la cua, fets u. A cada atac es dividix en dues branques, una verda i una taronja, i cada una corre per un camí, cap a l'entrada. Quan acaben fan el merge: la mitat de tot el mal que han fet les dues cau de colp damunt del grup més atapeït. Damunt del gel corren el doble. Cada 5 atacs, les branques són molt més llargues i peguen un 50 % més." },
  canorails:   { mode: "gli", subj: "maq", rar: "mh", name: "Canó de raïls", dmg: 150, rate: 0.45, range: 330, cost: 170, role: "rail", rail: { w: 26, clavilla: 3 },
                 special: { every: 4, type: "sobrecarrega", mult: 1.7 },
                 desc: "El Trineu maglev i el Superconductor, fets u. Dos raïls d'imants i cap fregament: carrega i dispara un raig que creua tot el mapa en línia recta, i travessa totes les que troba. Cada 4 tirs, sobrecàrrega: un raig més ample, ×1,7. Al Gel prim, els tirs clavillen les basses que travessen, i la sobrecàrrega les trenca de colp." },
  granarxivera:{ mode: "gli", subj: "dad", rar: "mh", name: "La Gran Arxivera", dmg: 82, rate: 1, range: 310, cost: 170, role: "arxiu", arxiu: { max: 12, k: 0.12, top: 1.6 },
                 special: { every: 6, type: "expedient", n: 7, mult: 0.7 },
                 desc: "El Testimoni de gel i el Mussol nival, fets u. Cada distracció que cau, on siga, queda arxivada en una fitxa (en guarda les dotze millors) i torna a eixir com a munició: com més vida tenia, més mal fa. Cada 6 tirs obri l'expedient: set fitxes de colp. Les que es dupliquen o reviuen, si estan al seu abast, queden arxivades del tot i no tornen." },
  drachivern:  { mode: "glf", subj: "mnt", rar: "mh", name: "Drac de l'hivern", dmg: 68, rate: 0.9, range: 300, cost: 170, role: "ale", ale: { half: 24, slow: 0.25, dur: 2 },
                 special: { every: 6, type: "nevada", mult: 1.3, gela: 1.2, bosc: { len: 260, dur: 6, slow: 0.45 } },
                 desc: "El Bosc de bedolls i la Barrera d'allaus, fets u: un drac d'escorça, amb banyes de bedoll i avets a l'esquena. Bufa un alé de neu que pega a totes les que té davant i les frena un 25 %. Cada 6 tirs porta l'hivern: ×1,3, congela tot un tram del camí 1,2 s i hi fa créixer un bosc de bedolls, que durant 6 s alentix un 45 % les que hi passen (i, si hi havia gel, ja no llisca)." },
  erugaexp:    { mode: "glf", subj: "pin", rar: "mh", name: "Eruga d'expedició", dmg: 85, rate: 0.95, range: 320, cost: 170, role: "eruga", aura: { radius: 235, dmg: 0.2, warm: true }, torb: { warm: 260 }, allau: { troba: 4000 },
                 eruga: { v: 85, torna: 170, len: 520, max: 150, boss: 26, k: 0.5, every: 0.5 }, special: { every: 7, type: "llevaneus", mult: 2, dur: 3 },
                 desc: "La Cabana refugi i la Sonda de neu, fetes una: una casa amb erugues. Patrulla el camí amb la pala davant: espenta cap arrere el que troba (cada una, fins a 150; els caps, 26) i li fa mal, mentre llança sondes a la més avançada. Les criatures de prop del seu lloc fan un 20 % més de mal i no es congelen. Cada 7 tirs va a tota màquina 3 s: el doble de mal i torna a espentar-les totes. A l'Allau, desenterra de seguida les criatures soterrades." },
  fenrir:      { mode: "glf", subj: "fau", rar: "mh", name: "Fenrir", dmg: 80, rate: 0.85, range: 310, cost: 170, role: "fenrir", boca: { radius: 75, side: 0.4, at: 0.12 }, furia: 0.5,
                 special: { every: 6, type: "cacera", mult: 1.2, fall: 0.8, speed: 780, at: 0.2 },
                 desc: "La Manada de llops i el Linx boreal, fets u: el llop gegant dels mites del nord, que va trencar totes les cadenes. Mossega amb una boca enorme (les del costat, un 40 %) i devora la que quede per davall del 12 % de vida. Cada 6 mossegades es solta: creua el camí sencer, de l'eixida a l'entrada, atropella tot el que troba i devora les que estan per davall del 20 % (els caps, no). Al Torb, la ràfega no el gela i, mentre bufa, pega un 50 % més." },
  parcgel:     { mode: "glf", subj: "cns", rar: "mh", name: "Parc del permagel", dmg: 52, rate: 0.8, range: 280, cost: 170, role: "parc", gebre: { slow: 0.25, dur: 1.6, knock: 14, boss: 3 },
                 special: { every: 6, type: "permagel", mult: 1.3, gela: 1.1, slow: 0.45, dur: 4, presa: 3 },
                 desc: "El Rogle de bous mesquers i el Ren migrador, fets u: una reserva on els animals, xafant la neu, mantenen la terra gelada. Una potada cada un, per torns: pega a totes les del seu abast i les frena un 25 %; la del bou, a més, les espenta. Cada 6 potades, permagel: ×1,3, congelades 1,1 s i un 45 % més lentes 4 s. Al Gel prim, torna a gelar les basses trencades, i les que nedaven queden preses 3 s." },
};
// Com s'aconseguixen les de Matrícula d'Honor: a l'onada 100 del món (world) es guanya la recepta o la pedra
const TD_FORGE = {
  dron:      { world: 101, from: ["bruixola", "prismatics"], key: "📜 Recepta del dron" },
  pimare:    { world: 102, from: ["pi", "anells"], key: "📜 Recepta del Pi Mare" },
  quantic:   { world: 2, from: ["rellotge", "tesla"], key: "📜 Recepta del processador" },
  spaghetti: { world: 1, evolve: "ifelse", key: "💎 Pedra del spaghetti" },
  turing:    { world: 3, from: ["veritat", "quantif"], key: "📜 Recepta de la màquina de Turing" },
  os:        { world: 103, from: ["rusc", "canya"], key: "📜 Recepta de l'ós de la mel" },
  matriu:    { world: 4, from: ["vector", "determinant"], key: "📜 Recepta de la matriu inversa" },
  xarxa:     { world: 104, evolve: "micorriza", key: "💎 Pedra de la micorriza" },
  vm:        { world: 5, evolve: "compilador", key: "💎 Pedra de la màquina virtual" },
  aguila:    { world: 105, evolve: "anellador", key: "💎 Pedra de l'àguila imperial" },
  sumatori:  { world: 6, evolve: "sumador", key: "💎 Pedra del sumatori" },
  brigada:   { world: 106, evolve: "contrafoc", key: "💎 Pedra de la brigada forestal" },
  // l'Abisme (mons 1-3 de cada sala)
  espiral:     { world: 201, from: ["hipocamp", "nautil"], key: "📜 Recepta de l'espiral àuria" },
  crancreial:  { world: 202, from: ["cranctry", "bernat"], key: "📜 Recepta del cranc reial" },
  dijkstra:    { world: 203, evolve: "estrellagraf", key: "💎 Pedra de l'estrella de Dijkstra" },
  observatori: { world: 301, from: ["boiatransecte", "secchi"], key: "📜 Recepta de l'observatori" },
  tonyines:    { world: 302, evolve: "bancpeixos", key: "💎 Pedra del banc de tonyines" },
  boscsubmari: { world: 303, from: ["posidonia", "talakelp"], key: "📜 Recepta del bosc submarí" },
  anell:       { world: 204, from: ["tremolosa", "anguilaac"], key: "📜 Recepta de l'anell de corrent" },
  clinica:     { world: 304, evolve: "corredor", key: "💎 Pedra de la clínica de l'escull" },
  geotermica:  { world: 205, evolve: "turbina", key: "💎 Pedra de la central geotèrmica" },
  hidra:       { world: 305, evolve: "taurobalena", key: "💎 Pedra de la hidra de les xemeneies" },
  balenaremoli:{ world: 206, evolve: "balena", key: "💎 Pedra del narval blanc" },
  reservafosa: { world: 306, from: ["biorock", "boiareserva"], key: "📜 Recepta de la reserva de la fosa" },
  // la Metròpoli (el món 6 de cada sala)
  // (16/12) una per assignatura: als mons 1-4 de cada sala (al 5, la potenciada; el 6, per decidir). Mai amb mítiques
  gratacel:    { world: 401, from: ["fractal", "engranatge"], key: "📜 Recepta del gratacel fractal" },
  nauping:     { world: 402, from: ["satelit", "drondebug"], key: "📜 Recepta de la nau de ping" },
  mecha:       { world: 403, from: ["grua", "escala"], key: "📜 Recepta del mecha de neó" },
  ciutatintel: { world: 404, from: ["semaforlogic", "mapacalor"], key: "📜 Recepta de la ciutat intel·ligent" },
  parallamps:  { world: 501, from: ["qualitat", "anemometre"], key: "📜 Recepta del parallamps de la tempesta" },
  gatscarrer:  { world: 502, from: ["mapatxe", "cervolciutat"], key: "📜 Recepta de la colònia de gats de carrer" },
  riurenat:    { world: 503, from: ["compactadora", "hotel"], key: "📜 Recepta del riu renaturalitzat" },
  selvaurbana: { world: 504, from: ["heura", "arrel"], key: "📜 Recepta de la selva urbana" },
  // la Glacera (24/12): una per assignatura, als mons 1-4 de cada sala
  guineuaurora:{ world: 601, from: ["iceberg", "guineu"], key: "📜 Recepta de la guineu de l'aurora" },
  llopgel:     { world: 602, from: ["commitgel", "gossos"], key: "📜 Recepta del llop del gel" },
  canorails:   { world: 603, from: ["maglev", "superconductor"], key: "📜 Recepta del canó de raïls" },
  granarxivera:{ world: 604, from: ["testimoni", "mussol"], key: "📜 Recepta de la gran arxivera" },
  drachivern:  { world: 701, from: ["bedolls", "barrerallaus"], key: "📜 Recepta del drac de l'hivern" },
  erugaexp:    { world: 702, from: ["cabana", "sondaneu"], key: "📜 Recepta de l'eruga d'expedició" },
  fenrir:      { world: 703, from: ["llops", "linx"], key: "📜 Recepta de Fenrir" },
  parcgel:     { world: 704, from: ["mesquers", "ren"], key: "📜 Recepta del parc del permagel" },
};

// Distraccions (enemics). lore: la descripció del bestiari (amb gràcia, com al compendi de l'autoescola); desc: què fa.
// hp a l'onada 1; mana i saber quan moren; lives: vida que lleven al cristall si hi arriben.
const TD_ENEMIES = {
  notificacio:    { name: "Notificació", hp: 22, speed: 95, lives: 1, mana: 4, saber: 1, size: 70,
                    lore: "«Només un segon, que m'ha escrit algú». Tres quarts d'hora després encara estàs mirant vídeos de gats. Mai ve sola: on n'hi ha una, n'arriben deu.",
                    desc: "Ràpida i feble. Arriben en grup." },
  procrastinacio: { name: "Procrastinació", hp: 110, speed: 38, lives: 2, mana: 8, saber: 3, size: 96,
                    lore: "Té tot el temps del món i el gasta tot. Es mou a poc a poc perquè ja ho farà demà, i no hi ha qui la tombe: és d'allò més resistent.",
                    desc: "Lenta però amb molta vida. Sempre ho deixa per a demà." },
  son:            { name: "Son", hp: 50, speed: 55, lives: 1, mana: 6, saber: 2, size: 84, sleep: { every: 6, radius: 170, dur: 2 },
                    lore: "Apareix just quan obris els apunts. Un badall seu i les teues criatures fan una becadeta de cinc minuts… que mai són cinc.",
                    desc: "Cada 6 s adorm la torre més pròxima durant 2 s." },
  scroll:         { name: "Scroll infinit", hp: 40, speed: 60, lives: 1, mana: 5, saber: 2, size: 78, splitInto: "scrollet",
                    lore: "Sempre hi ha un vídeo més. Quan creus que l'has acabat, se'n parteix en dos i continua baixant per la pantalla.",
                    desc: "En morir es dividix en dos scrolls menuts." },
  scrollet:       { name: "Scroll menut", hp: 15, speed: 85, lives: 1, mana: 2, saber: 1, size: 52, art: "scroll", hidden: true },
  // Món 2: les pestanyes del navegador (al bosc, la formiga reina) en van obrint de noves mentre camina
  pestanyes:      { name: "Pestanyes obertes", hp: 70, speed: 48, lives: 2, mana: 7, saber: 3, size: 88, spawn: { every: 4, max: 3, type: "pestanyeta" },
                    lore: "«Ho mire després». Una pestanya, després una altra, i una altra… Mentre camina en va obrint de noves, i cada una et robarà cinc minuts que mai són cinc.",
                    desc: "Cada 4 s obri una pestanya menuda que va darrere seu (fins a 3)." },
  pestanyeta:     { name: "Pestanya", hp: 14, speed: 82, lives: 1, mana: 1, saber: 1, size: 50, art: "pestanyeta", hidden: true },
  meme:           { name: "Meme", hp: 45, speed: 70, lives: 1, mana: 6, saber: 2, size: 80, stealth: 0.4,
                    lore: "No el veus vindre: s'amaga entre les fotos del grup fins que és massa tard. Quan l'entens, ja t'ha robat mitja vesprada de riure.",
                    desc: "Invisible (no es pot atacar) durant el primer 40 % del camí." },
  series:         { name: "Marató de sèries", hp: 500, speed: 30, lives: 10, mana: 60, saber: 40, size: 150, boss: true, heal: { radius: 160, hps: 10 },
                    lore: "«L'últim capítol i a dormir». Porta les crispetes i la temporada sencera. Cura les distraccions que té a prop perquè sempre ve un capítol més.",
                    desc: "Cura 10 de vida per segon als enemics que té a prop." },
  // Cap del món 2: l'Algoritme (al bosc, la papallona irisada) canvia del que és feble i fort cada pocs segons
  algoritme:      { name: "L'Algoritme", hp: 1900, speed: 30, lives: 15, mana: 100, saber: 80, size: 158, boss: true, shift: { every: 6 },
                    lore: "Sap què t'agrada abans que tu. Quan creus que l'has entés, canvia: el que el feia caure ja no li fa res, i el que no li feia res ara el tomba. Mira-li la icona del cap i canvia d'estratègia.",
                    desc: "Cada 6 s canvia de debilitat i de fortalesa (la icona de damunt diu a què és feble ara)." },
  // Món 3: els Reels (al riu, el cranc) porten un escut de «m'agrada» que para els primers colps; quan es trenca, corren
  reels:          { name: "Reels", hp: 60, speed: 52, lives: 2, mana: 7, saber: 3, size: 84, shield: { hits: 5, rush: 1.6 },
                    lore: "Un vídeo de quinze segons, i un altre, i un altre. Porta un escut de cors i «m'agrada» que t'aguanta els primers intents de deixar-ho; quan per fi el trenques, fuig corrent cap al següent.",
                    desc: "Un escut para els 5 primers colps (el verí i el foc el travessen). Quan es trenca, va un 60 % més ràpid." },
  // Cap del món 3: la data d'entrega (al riu, la riuada) va més de pressa com menys vida li queda
  deadline:       { name: "La data d'entrega", hp: 2400, speed: 22, lives: 15, mana: 110, saber: 90, size: 156, boss: true, deadline: { max: 1.6 },
                    lore: "Al principi queda molt de temps i camina tranquil·la. Però com més s'acosta, més corre: l'última nit, a les tres de la matinada, ja va volant.",
                    desc: "Com menys vida li queda, més ràpid va (fins a 2,6 vegades al final)." },
  // Món 4: el Videojoc (al bosc, la llebre) fa salts cap avant; el Ransomware (la processionària) bloqueja una criatura
  videojoc:       { name: "Videojoc", hp: 55, speed: 50, lives: 2, mana: 7, saber: 3, size: 82, blink: { every: 3.5, dist: 130 },
                    lore: "«Una partida i ho deixe». Quan creus que el tens controlat, fa un salt de nivell i se t'ha menjat la vesprada. Mai està on el deixes.",
                    desc: "Cada 3,5 s fa un salt cap avant pel camí." },
  ransomware:     { name: "Ransomware", hp: 2600, speed: 24, lives: 15, mana: 120, saber: 100, size: 156, boss: true, lock: { every: 5, hp: 0.2 },
                    lore: "T'ha xifrat els apunts i et demana un rescat. Mentre no li baixes la vida, la criatura que ha bloquejat no pot fer res.",
                    desc: "Bloqueja una criatura a l'atzar (cadenat): no ataca fins que el Ransomware perd un 20 % de vida. Després en bloqueja una altra." },
  // Món 5: l'Spam (al bosc, l'estornell) arriba en estols; el Fork bomb (la plaga) es dividix quan perd la meitat de vida
  spam:           { name: "Spam", hp: 14, speed: 100, lives: 1, mana: 2, saber: 1, size: 56, flock: { near: 170, min: 3 },
                    lore: "«Has guanyat un iPhone!». Un correu no fa res; el problema és que mai en ve un de sol: arriben a centenars, tots alhora, i t'omplin la safata.",
                    desc: "Ve en estols de molts, molt fluixos. Si n'arriben 4 o més junts al cristall, cada un lleva el doble." },
  forkbomb:       { name: "Fork bomb", hp: 2400, speed: 26, lives: 15, mana: 120, saber: 100, size: 150, boss: true, fork: { gens: 2 },
                    lore: "Un procés que es copia a si mateix, i les còpies es tornen a copiar, fins que l'ordinador es penja. Si no l'acabes ràpid, n'hi ha quatre.",
                    desc: "Quan perd la meitat de la vida es dividix en dos (amb la vida que li queda cada un), i cada còpia es torna a dividir una vegada més." },
  // Món 6: el Rumor (al bosc, l'escarabat piloter) accelera les del voltant; el Tribunal (la tempesta) ix en tres
  rumor:          { name: "Rumor", hp: 70, speed: 44, lives: 2, mana: 6, saber: 3, size: 80, rumor: { radius: 150, mult: 1.4 },
                    lore: "«Diuen que l'examen serà molt més difícil». Ningú sap d'on ve, però tothom s'afanya quan el sent: mentre corre, totes les del voltant van més de pressa.",
                    desc: "Mentre viu, les distraccions que té a prop (150) van un 40 % més ràpid." },
  // Acte 2 · Abisme, món 1 (Corrents). Informàtica: el Silenci; Forestal: la Marea Negra (enemics propis, no disfresses)
  interf:         { name: "Interferència", hp: 40, speed: 92, lives: 1, mana: 5, saber: 2, size: 76, flicker: { dur: 0.5 },
                    lore: "Un peix fet de soroll estàtic. Viu als cables submarins i es menja el senyal: on passa, les pantalles fan neu.",
                    desc: "Quan rep un colp, parpelleja: durant mig segon no se li pot tornar a fer mal." },
  bossa:          { name: "Bossa de plàstic", hp: 44, speed: 72, lives: 1, mana: 5, saber: 2, size: 80, drift: { mult: 2 },
                    lore: "Sura com una medusa i les tortugues se la mengen per error. La Marea Negra n'escampa milers.",
                    desc: "Es deixa dur per les corrents: l'efecte de les corrents li fa el doble (a favor, molt més ràpida)." },
  cabletrencat:   { name: "El Cable trencat", hp: 2600, speed: 24, lives: 15, mana: 110, saber: 90, size: 150, boss: true, spark: { every: 4, radius: 180, dur: 1 },
                    lore: "Un cable submarí partit que s'arrossega pel fons traient espurnes. Per ell ja no passa cap missatge: només el Silenci.",
                    desc: "Cada 4 s trau espurnes: les criatures de prop (180) es queden parades 1 s." },
  murena:         { name: "La Murena del Silenci", hp: 3200, speed: 30, lives: 20, mana: 120, saber: 100, size: 160, boss: true, dive: { at: 0.5, jump: 360 },
                    lore: "Viu a les escletxes de la fosa i ix d'on menys t'ho esperes. Diuen que es va menjar el primer cable que va arribar a l'Abisme.",
                    desc: "Quan perd la meitat de la vida, s'amaga a l'escletxa i ix de colp molt més avant (360)." },
  tacaoli:        { name: "La Taca d'oli", hp: 2600, speed: 22, lives: 15, mana: 110, saber: 90, size: 150, boss: true, oil: { every: 1.2, dur: 6, mult: 1.3, radius: 60 },
                    lore: "Una taca de petroli que s'arrossega per l'aigua com si fora viva. Per on passa, ho deixa tot negre i relliscós.",
                    desc: "Va deixant oli pel camí: les distraccions que hi passen van un 30 % més ràpid durant 6 s." },
  xarxafantasma:  { name: "La Xarxa fantasma", hp: 3200, speed: 26, lives: 20, mana: 120, saber: 100, size: 160, boss: true, net: { every: 7, dur: 5, radius: 240 },
                    lore: "Una xarxa de pesca perduda que continua pescant sola. Fa anys que ningú la tira, però no para d'atrapar.",
                    desc: "Cada 7 s llança la xarxa damunt de la criatura més pròxima (240): no dispara durant 5 s." },
  // Abisme, món 2 (Bombolles). Estació: el Paquet perdut, el Router caigut, la Fumarola del Silenci. Cúpula: la Llauna,
  // la Bombona, l'Illa de plàstic
  paquet:         { name: "Paquet perdut", hp: 44, speed: 82, lives: 1, mana: 5, saber: 2, size: 74, retry: { chance: 0.12, jump: 50 },
                    lore: "Un paquet de dades que s'ha perdut pel cable. No arriba mai on ha d'arribar, però tampoc es rendix: si el pares, el tornen a enviar.",
                    desc: "Quan rep un colp, de vegades (1 de cada 8, més o menys) es retransmet: desapareix i torna a aparéixer un poc més avant (50)." },
  llauna:         { name: "Llauna", hp: 46, speed: 62, lives: 1, mana: 6, saber: 3, size: 80, splitInto: "scrollet",
                    lore: "Una llauna de refresc rovellada que roda pel fons. Quan la trenques, se'n solten les anelles.",
                    desc: "Quan cau, se'n solten dues anelles que continuen pel camí." },
  router:         { name: "El Router caigut", hp: 2500, speed: 24, lives: 15, mana: 110, saber: 90, size: 150, boss: true, lag: { every: 6, radius: 260, dur: 3, mult: 0.5 },
                    lore: "Un router que va caure al fons quan van posar el cable. Encara té els llums encesos, i encara va lent.",
                    desc: "Cada 6 s fa «lag»: les criatures de prop (260) disparen a la meitat de ritme durant 3 s." },
  fumarolasil:    { name: "La Fumarola del Silenci", hp: 3000, speed: 28, lives: 20, mana: 120, saber: 100, size: 160, boss: true, bubbleShield: { every: 5, radius: 220, n: 4 },
                    lore: "Una fumarola que camina. Pel seu fum negre ix el Silenci, i les seues bombolles no deixen passar cap senyal.",
                    desc: "Cada 5 s embolica 4 distraccions del voltant (220) en una bombolla: el colp següent que reben no els fa res." },
  bombona:        { name: "La Bombona", hp: 2500, speed: 26, lives: 15, mana: 110, saber: 90, size: 150, boss: true, blast: { radius: 240, dur: 4, mult: 1.5 },
                    lore: "Una bombona de busseig abandonada, plena d'aire a pressió. Si esclata, l'aigua ho empenta tot.",
                    desc: "Quan cau, esclata: les distraccions del voltant (240) van un 50 % més ràpid durant 4 s." },
  illa:           { name: "L'Illa de plàstic", hp: 3000, speed: 22, lives: 20, mana: 120, saber: 100, size: 165, boss: true, healPct: { radius: 220, pct: 0.03 },
                    lore: "Milers de bosses, ampolles i taps que la Marea Negra ha ajuntat. Sura, creix i dona refugi a tot el que fa mal.",
                    desc: "Mentre viu, les distraccions del voltant (220) recuperen un 3 % de la vida cada segon." },
  // Abisme, món 3 (Foscor). Estació: el Senyal fantasma, l'Apagada, el Rap de la fosa. Cúpula: el Cuc de quitrà, la
  // Marea negra, el Calamar de petroli
  senyal:         { name: "Senyal fantasma", hp: 40, speed: 66, lives: 1, mana: 5, saber: 2, size: 74, darkRush: 1.5,
                    lore: "Un senyal que ningú va enviar. A la llum quasi no es mou; a les fosques, corre.",
                    desc: "A les fosques va un 50 % més ràpid." },
  cuc:            { name: "Cuc de quitrà", hp: 60, speed: 58, lives: 1, mana: 6, saber: 3, size: 80, tar: { radius: 85 },
                    lore: "Un cuc fet de quitrà que s'arrossega pel fons. Allà on va, l'aigua es torna negra.",
                    desc: "Va envoltat de foscor: les distraccions que té a prop (85) s'amaguen encara que el camí no estiga a fosques (si no les il·lumina res)." },
  apagada:        { name: "L'Apagada", hp: 2500, speed: 24, lives: 15, mana: 110, saber: 90, size: 150, boss: true, blackout: { every: 9, dur: 3.5 },
                    lore: "Un tall de llum que camina. On passa, s'apaga tot: les pantalles, els focus i les ganes d'estudiar.",
                    desc: "Cada 9 s fa una apagada: durant 3,5 s, les llums de les criatures (i els focus) no il·luminen res." },
  rap:            { name: "El Rap de la fosa", hp: 3000, speed: 28, lives: 20, mana: 120, saber: 100, size: 165, boss: true, lure: { every: 7, radius: 300, dur: 2.5 },
                    lore: "Un peix enorme de la fosa amb una llumeta penjada del cap. Qui la mira, ja no pot deixar de mirar-la.",
                    desc: "Cada 7 s encén l'esquer: la criatura més pròxima (300) se'l queda mirant i no dispara durant 2,5 s." },
  mareanegra:     { name: "La Marea negra", hp: 2500, speed: 22, lives: 15, mana: 110, saber: 90, size: 155, boss: true, darkAll: true,
                    lore: "Una onada de petroli que avança per tot el fons. Mentre és viva, no hi ha racó de l'Abisme on entre la llum del sol.",
                    desc: "Mentre viu, tot el camí és a fosques (només s'hi veu el que il·lumina alguna criatura)." },
  calamar:        { name: "El Calamar de petroli", hp: 3000, speed: 26, lives: 20, mana: 120, saber: 100, size: 165, boss: true, ink: { every: 6, n: 2, radius: 300, dur: 3 },
                    lore: "Un calamar que en lloc de tinta llança petroli. On el tira, no s'hi veu res.",
                    desc: "Cada 6 s tira petroli a les 2 criatures més pròximes (300): no disparen durant 3 s." },
  // ---- Abisme, món 4: la Marea (08/12)
  ermita:         { name: "Cranc ermità del router", hp: 70, speed: 60, lives: 1, mana: 6, saber: 3, size: 78, hermit: { every: 3.2, dur: 1.6, slow: 0.45 },
                    lore: "Un cranc ermità que s'ha fet casa d'un router vell. Quan sent soroll, s'hi fica dins i no ix fins que passa.",
                    desc: "Cada 3,2 s es fica a la closca 1,6 s: no rep mal, però va a menys de la meitat de ritme." },
  quitra:         { name: "Taca de quitrà", hp: 90, speed: 50, lives: 1, mana: 6, saber: 3, size: 82, stain: { radius: 110, dur: 3, mult: 0.55, cd: 4 },
                    lore: "Una taca de quitrà que llisca pel fons. Tot el que toca queda enganxós i negre.",
                    desc: "Quan passa a prop d'una criatura (110), la taca: durant 3 s dispara a poc més de la meitat de ritme." },
  ermitagran:     { name: "L'Ermità del Silenci", hp: 2700, speed: 24, lives: 15, mana: 110, saber: 90, size: 160, boss: true, hermit: { every: 6, dur: 2.4, slow: 0.4 },
                    lore: "Un cranc ermità enorme que du un servidor sencer per closca. Diuen que dins hi guarda tot el que el Silenci s'ha menjat.",
                    desc: "Cada 6 s es tanca al servidor 2,4 s: no rep mal i va molt lent." },
  mareograf:      { name: "El Mareògraf trencat", hp: 3200, speed: 26, lives: 20, mana: 120, saber: 100, size: 165, boss: true, tideFlip: { every: 8 },
                    lore: "L'aparell que mesurava la marea, rovellat i boig. Ara ja no la mesura: la mana.",
                    desc: "Cada 8 s gira la marea (alta ↔ baixa)." },
  vessament:      { name: "El Vessament", hp: 2500, speed: 26, lives: 15, mana: 110, saber: 90, size: 155, boss: true, slick: { every: 2.5, len: 140, dur: 6, mult: 1.35 },
                    lore: "Un vessament de petroli que s'escampa pel fons. Darrere seu, tot llisca.",
                    desc: "Va deixant taques de petroli al camí (cada 2,5 s, 6 s): les distraccions que hi passen van un 35 % més ràpid." },
  // (08/12) món 5 de l'Abisme: les Xemeneies (205 / 305), tot a fosques i amb fumaroles que entren en erupció
  glitch:         { name: "Glitch tèrmic", hp: 55, speed: 70, lives: 1, mana: 6, saber: 3, size: 74, thermal: true,
                    lore: "Un error de memòria que s'escalfa i s'escapa dels circuits. A fosques no el veu ningú: només el delata la calor.",
                    desc: "Només es veu amb la llum de les fumaroles (quan entren en erupció): la llum de les criatures no el destapa." },
  escoria:        { name: "Escòria", hp: 85, speed: 52, lives: 1, mana: 6, saber: 3, size: 80, crust: { hits: 3, radius: 170 },
                    lore: "Un tros de residu que, quan passa per una fumarola, s'hi enganxa la lava i es fa una crosta dura.",
                    desc: "Quan passa a prop d'una fumarola (170) es cobrix de crosta: para els 3 colps següents (el mal continu la travessa)." },
  servidor:       { name: "El Servidor sobreescalfat", hp: 2900, speed: 24, lives: 15, mana: 110, saber: 90, size: 160, boss: true, lag: { every: 6, radius: 280, dur: 3, mult: 0.5 }, heat: true,
                    lore: "Un servidor que s'ha quedat sense ventilació al fons de la fossa. Bull, i l'aire calent que trau ho alenteix tot.",
                    desc: "Cada 6 s trau una onada de calor: les criatures de prop (280) disparen a la meitat de ritme durant 3 s." },
  glitchmare:     { name: "La Glitch mare", hp: 3300, speed: 26, lives: 20, mana: 120, saber: 100, size: 165, boss: true, thermal: true, spawn: { type: "glitch", every: 2.2, max: 14, darkOnly: true },
                    lore: "L'error d'on ixen tots els altres. A fosques es trenca a trossos, i cada tros és un glitch nou.",
                    desc: "Com els Glitch tèrmics, només es veu amb la llum de les fumaroles. Mentre està a fosques, cada 2,2 s solta un Glitch tèrmic (fins a 14)." },
  granescoria:    { name: "La Gran escòria", hp: 2600, speed: 24, lives: 15, mana: 110, saber: 90, size: 160, boss: true, shield: { hits: 10, rush: 1 }, crustRegen: true,
                    lore: "Una muntanya de residus fosos que camina. Cada vegada que esclata una fumarola, la lava li torna a tapar els forats.",
                    desc: "Du una crosta que para 10 colps i, a cada erupció de les fumaroles, la torna a tindre sencera." },
  fumador:        { name: "El Fumador negre", hp: 3400, speed: 22, lives: 20, mana: 120, saber: 100, size: 170, boss: true, bubbleShield: { every: 5, radius: 230, n: 4, crust: 2 },
                    lore: "Una xemeneia hidrotermal que s'ha arrancat del fons i camina. Pel cap li ix fum negre i, a les del voltant, les cobrix de crosta.",
                    desc: "Cada 5 s cobrix de crosta 4 distraccions del voltant (230): cada crosta para 2 colps." },
  // (08/12) món 6 de l'Abisme: el Remolí (206 / 306), tot a fosques, amb marea, fumaroles i corrents
  bucle:          { name: "Bucle infinit", hp: 60, speed: 72, lives: 1, mana: 6, saber: 3, size: 74, loop: { back: 1.1 },
                    lore: "Un trosset de codi que no sap eixir del seu bucle. Quan l'agafa una corrent, fa una volta i torna a passar.",
                    desc: "Quan entra en una corrent a favor, fa una volta enrere (1,1 s) i torna a passar (una vegada per corrent)." },
  ancora:         { name: "Àncora perduda", hp: 110, speed: 44, lives: 1, mana: 6, saber: 3, size: 82, noCurrent: true, stain: { radius: 130, dur: 2.5, mult: 0.6, cd: 3 },
                    lore: "Una àncora que algú va deixar al fons. Les corrents no la mouen, i on passa, tot s'hi enganxa.",
                    desc: "Les corrents no li fan res. Quan passa a prop d'una criatura (130), la frena: 2,5 s disparant a un 60 % del ritme." },
  vortex:         { name: "El Vòrtex de dades", hp: 3000, speed: 24, lives: 15, mana: 110, saber: 90, size: 160, boss: true, currentRush: 1.8, spawn: { type: "bucle", every: 3, max: 8 },
                    lore: "Un remolí de dades que gira sense parar. Dins hi van caient bucles que no tornen mai a eixir.",
                    desc: "A les corrents va molt més ràpid (×1,8). Cada 3 s solta un Bucle infinit (fins a 8)." },
  silenci:        { name: "El Silenci", hp: 3800, speed: 22, lives: 25, mana: 140, saber: 120, size: 175, boss: true, tideFlip: { every: 10 }, blackout: { every: 12, dur: 3 }, eruptCall: { every: 9 },
                    lore: "El que hi ha al fons de tot: on no arriba cap so, cap llum i cap dada. Mou la marea, apaga les llums i fa bullir les fumaroles.",
                    desc: "Cada 10 s gira la marea, cada 12 s apaga les llums de les criatures (3 s) i cada 9 s fa entrar en erupció totes les fumaroles." },
  xarxa:          { name: "La Xarxa d'arrossegament", hp: 2600, speed: 26, lives: 15, mana: 110, saber: 90, size: 160, boss: true, rumor: { radius: 170, mult: 1.35 },
                    lore: "Una xarxa de pesca abandonada que s'arrossega pel fons i s'ho emporta tot amb ella.",
                    desc: "Les distraccions que té a prop (170) van un 35 % més ràpid." },
  reina:          { name: "La Reina de la Marea Negra", hp: 3900, speed: 20, lives: 25, mana: 140, saber: 120, size: 180, boss: true, tideFlip: { every: 10 }, tideHeal: { pct: 0.01 }, eruptCall: { every: 9 },
                    lore: "El cor de tot el petroli i el fem del mar. On ella mana, la marea puja i baixa quan vol i el fons bull.",
                    desc: "Cada 10 s gira la marea; amb la marea alta es cura un 1 % cada segon; cada 9 s fa entrar en erupció totes les fumaroles." },
  tortuga:        { name: "La Tortuga d'escombraries", hp: 3400, speed: 22, lives: 20, mana: 120, saber: 100, size: 170, boss: true, tideHeal: { pct: 0.012 },
                    lore: "Una tortuga gegant que du a l'esquena una closca feta de fem del mar. Amb la marea alta, el fem la fa més forta.",
                    desc: "Amb la marea alta es cura un 1,2 % de la vida cada segon." },
  tribunal:       { name: "El Tribunal", hp: 1300, speed: 24, lives: 15, mana: 120, saber: 100, size: 120, boss: true, trio: ["electric", "foc", "natura"],
                    lore: "President, secretari i vocal. Cada un pregunta d'una cosa diferent: si només t'has preparat una part, n'hi ha dos que no et creuen. Arriben junts i no se'n va cap fins que no els convences a tots.",
                    desc: "Ix en tres, cada un feble a un element diferent (la icona de damunt). Fan falta criatures de tres elements." },
  diumenge:       { name: "Diumenge a la nit", hp: 2200, speed: 28, lives: 20, mana: 120, saber: 100, size: 160, boss: true, rush: { every: 4, mult: 1.35, dur: 2 },
                    lore: "La nit que tot ho accelera: els deures que no has fet, l'examen de dilluns, l'agenda en blanc. Quan arriba, ja vas tard.",
                    desc: "Cada 4 s accelera tots els enemics un 35 % durant 2 s." },
  // ---- Acte 2, la Metròpoli (mons 401-406 i 501-506): els enemics són els mateixos a les dues sales
  bateria:        { bits: 1, name: "Bateria inflada", hp: 58, speed: 66, lives: 1, mana: 6, saber: 3, size: 82, swell: { step: 0.06, max: 1.6 }, burst: { radius: 150, push: 110 },
                    lore: "Una bateria de mòbil vella, inflada com un globus. Diuen que és perquè la vas deixar carregant tota la nit, cada nit, durant tres anys.",
                    desc: "Cada colp la unfla un poc més. Quan rebenta, empeny cap avant les distraccions del voltant (110)." },
  tamagotchi:     { name: "El Tamagotchi oblidat", hp: 1800, speed: 24, lives: 15, mana: 110, saber: 90, size: 150, boss: true, needy: { after: 3, every: 1, grow: 0.06, max: 1.8 },
                    lore: "Una mascota de butxaca que algú va deixar en un calaix. Encara pita perquè li faces cas, i com més l'oblides, més gran es fa.",
                    desc: "Si passa 3 s sense rebre cap colp, cada segon creix i guanya un 6 % de vida (fins a un 80 % més)." },
  televisor:      { bits: 2, name: "El Televisor de tub", hp: 2200, speed: 26, lives: 15, mana: 120, saber: 100, size: 160, boss: true, static: { every: 6, radius: 230, dur: 2 },
                    lore: "Un televisor de tub que ningú no va voler baixar a la deixalleria. Ja no té canals: només neu i un xiuxiueig que t'atonta.",
                    desc: "Cada 6 s fa neu: les criatures de prop (230) es queden enceguides 2 s, sense disparar." },
  // ---- Acte 2, la Glacera (mons 601-606 i 701-706): distintes en cada sala. El que fan, a battle/17-glacera.js
  cursorgel:      { name: "Cursor congelat", hp: 50, speed: 58, lives: 1, mana: 6, saber: 3, size: 82, shield: { hits: 2, rush: 1.3 }, iceShell: true,
                    lore: "Es va quedar parat el 2009, esperant que carregara una pàgina. Encara hi és, dins d'un bloc de gel, movent-se un píxel cada any.",
                    desc: "Va dins d'un bloc de gel que para els dos primers colps. Quan es trenca, corre un 30 % més." },
  barra99:        { name: "La Barra al 99 %", hp: 1900, speed: 25, lives: 15, mana: 110, saber: 90, size: 160, boss: true, stuck: { at: 0.01, dur: 5 },
                    lore: "Fa anys que li queda un segon. Tothom que l'ha esperada encara diu que «ara, ara acaba».",
                    desc: "Quan li queda un 1 % de vida, s'encalla: durant 5 s res no la pot acabar, i continua caminant." },
  pantallablava:  { name: "La Pantalla blava", hp: 2300, speed: 26, lives: 15, mana: 120, saber: 100, size: 165, boss: true, reboot: { every: 7, radius: 240, dur: 1.8 },
                    lore: "L'últim que va veure molta gent abans d'escriure «no l'havia guardat». El Zero Absolut la va traure de l'arxiu perquè no calia ni congelar-la: ja estava penjada.",
                    desc: "Cada 7 s fa reiniciar les criatures de prop (240): estan 1,8 s sense disparar i perden el compte de tirs de la seua habilitat." },
  gota:           { name: "Gota de desgel", hp: 46, speed: 62, lives: 1, mana: 6, saber: 3, size: 74, thaw: { len: 120, dur: 5 },
                    lore: "El primer dia de calor en va caure una. Ningú no en va fer cas.",
                    desc: "Quan cau, deixa una bassa que es gela: durant 5 s, eixe tros de camí rellisca." },
  escarabatpi:    { name: "L'Escarabat perforador", hp: 1900, speed: 26, lives: 15, mana: 110, saber: 90, size: 155, boss: true, bore: { every: 6, radius: 270, n: 2, dur: 3, mult: 0.4 },
                    lore: "És de veres: fa cinc mil·límetres i es menja boscos sencers. Abans el fred de l'hivern el matava. Ara els hiverns ja no fan prou fred.",
                    desc: "Cada 6 s perfora les dues criatures més pròximes (270): durant 3 s disparen molt més a poc a poc (un 60 % menys)." },
  tollcreix:      { name: "El Toll que creix", hp: 2200, speed: 25, lives: 15, mana: 120, saber: 100, size: 165, boss: true, absorb: { radius: 260, hp: 0.04, max: 1.6 },
                    lore: "La taigà està plena de llacs que l'any passat no hi eren. El gel del terra es fon, el terra s'enfonsa i l'aigua es queda.",
                    desc: "Cada distracció que cau a prop (260) se la beu: creix i guanya un 4 % de vida (fins a un 60 % més)." },
  // Glacera, món 2: el Torb
  error404:       { name: "Error 404", hp: 52, speed: 54, lives: 1, mana: 6, saber: 3, size: 82, art: "error404", perdut: { every: 6, dur: 0.9, jump: 130 },
                    lore: "La pàgina que busques va existir. Algú la va canviar de lloc fa anys i no va deixar cap nota. Encara la busca, ella també.",
                    desc: "De tant en tant desapareix un moment (no se li pot pegar) i torna a eixir un tros més avant." },
  captcha:        { name: "El Captcha infinit", hp: 1900, speed: 25, lives: 15, mana: 115, saber: 95, size: 160, boss: true, captcha: { every: 8, radius: 330, dur: 2.6 },
                    lore: "«Marca tots els quadres amb semàfors». Els marques. Ixen uns altres. Porta així des del 2014, i encara no està segur de tu.",
                    desc: "Cada 8 s fa demostrar a la criatura més pròxima (330) que no és un robot: mentre ho resol (2,6 s), no dispara." },
  murgel:         { name: "El Mur de gel", hp: 1900, speed: 24, lives: 15, mana: 125, saber: 105, size: 172, boss: true, muralla: { hp: 0.1 },
                    lore: "Era un tallafocs: el que protegia l'arxiu de tot el que venia de fora. El Zero Absolut el va congelar amb la flama a dins. Ara no deixa entrar ningú, ni els de casa.",
                    desc: "Va darrere d'una muralla (un 10 % de la seua vida) que s'ha de trencar abans de fer-li mal. Cada torb la torna a alçar." },
  sutge:          { name: "Sutge", hp: 44, speed: 64, lives: 1, mana: 6, saber: 3, size: 72, art: "sutge", bruta: { len: 150, dur: 6, mult: 1.35 },
                    lore: "Pols negra de xemeneies que estan a mil quilòmetres. La neu blanca torna la calor al cel; la bruta se la queda, i es fon abans.",
                    desc: "Quan cau, deixa la neu bruta: durant 6 s, per eixe tros les altres passen un 35 % més de pressa." },
  motoneu:        { name: "La Moto de neu", hp: 1500, speed: 26, lives: 15, mana: 115, saber: 95, size: 165, boss: true, mira: true, recta: { min: 0.7, max: 1.5, per: 0.002 },
                    lore: "El motor no s'ha parat des de l'hivern passat i ningú recorda qui la va engegar. Fa olor de gasolina a tres valls de distància.",
                    desc: "A les rectes va agafant velocitat; a cada corba ha de frenar i torna a començar." },
  bufada:         { name: "La Bufada càlida", hp: 2000, speed: 25, lives: 15, mana: 125, saber: 105, size: 170, boss: true, bufa: { every: 6, radius: 270, push: 90 },
                    lore: "Un vent del sud que no tocava. A Sibèria ja han passat estius de trenta-huit graus. Al principi pareix agradable.",
                    desc: "Cada 6 s espenta cap avant les distraccions que té a prop (270). Mentre bufa el torb, es queda parada." },
  // Glacera, món 3: el Gel prim. pes: el que pesa damunt del gel (sense dir res, 1; gegants 4 i caps 5)
  adjunt:         { name: "Fitxer adjunt", hp: 95, speed: 40, lives: 1, mana: 7, saber: 4, size: 88, art: "adjunt", pes: 3,
                    lore: "«T'ho torne a enviar per si de cas». Es diu informe_final_BO_v7_definitiu, ocupa quaranta megues i ningú l'ha obert mai.",
                    desc: "Va tan carregat que pesa el triple damunt del gel." },
  copiaseg:       { name: "La Còpia de seguretat", hp: 1900, speed: 25, lives: 15, mana: 120, saber: 100, size: 164, boss: true, copies: { every: 7, max: 5, hp: 75, size: 0.5 },
                    lore: "La còpia de la còpia de la còpia. Totes diuen que són l'original, i cap recorda què guardava.",
                    desc: "Cada 7 s deixa darrere una còpia feble d'ella mateixa (fins a cinc alhora)." },
  discple:        { name: "El Disc ple", hp: 2100, speed: 23, lives: 15, mana: 130, saber: 110, size: 176, boss: true, engolix: { every: 4, radius: 230, hp: 0.04, max: 1.6, pes: 1 },
                    lore: "Quasi tot el que guarda són fotos repetides i vídeos que ningú tornarà a mirar. Li queden 0 bytes lliures i encara té gana.",
                    desc: "Cada 4 s es menja una distracció que tinga a prop (230): guanya un 4 % de vida (fins a un 60 % més) i pesa més." },
  bombmeta:       { name: "Bombolla de metà", hp: 46, speed: 58, lives: 1, mana: 6, saber: 3, size: 74, art: "bombmeta", pes: 0, sura: true, clavilla: 2.5,
                    lore: "Quan el terra gelat es desfà, solta el gas que portava mil·lennis guardat. A l'hivern es queda atrapat davall del gel dels llacs, en bombolles blanques.",
                    desc: "Sura: no pesa gens i no cau mai a l'aigua. Quan esclata damunt del gel, el clavilla." },
  trencaglac:     { name: "El Trencaglaç", hp: 1900, speed: 25, lives: 15, mana: 120, saber: 100, size: 172, boss: true, mira: true, sura: true, iceShell: true, proa: { hits: 8 },
                    lore: "Abans calia per a obrir-se pas tot l'any. Ara hi ha estius que creua el pol sense trencar res, i no sap què fer.",
                    desc: "Trenca el gel només d'entrar-hi, i ell no cau mai a l'aigua. Les plaques que trenca li fan d'escut: 8 colps." },
  esquerda:       { name: "L'Esquerda", hp: 2100, speed: 24, lives: 15, mana: 130, saber: 110, size: 172, boss: true, obri: { every: 9, jump: 170, dur: 7, clavilla: 3 },
                    lore: "Primer va ser un soroll, de nit. L'endemà feia un pam. Ara té el seu propi mapa.",
                    desc: "Cada 9 s obri dos clavills i bota de l'un a l'altre (170). Durant 7 s, les altres distraccions també hi passen." },
  // Glacera, món 4: l'Allau
  correucadena:   { name: "Correu en cadena", hp: 46, speed: 46, lives: 1, mana: 6, saber: 4, size: 84, art: "correucadena", cadena: { n: 2, hp: 0.3, size: 0.62 },
                    lore: "«Reenvia-ho a deu persones o tindràs set anys de mala sort». El primer es va enviar el 1998. Encara li queden persones.",
                    desc: "Quan cau, es reenvia: ixen dues còpies menudes, amb un 30 % de vida." },
  reenviat:       { name: "El Reenviat", hp: 1900, speed: 25, lives: 15, mana: 120, saber: 100, size: 166, boss: true, reenvia: { every: 8, hp: 0.5 },
                    lore: "FW: FW: RE: FW: RE: FW:. Dins hi havia una pregunta. Ja ningú sap de qui era ni què preguntava.",
                    desc: "Cada 8 s torna a enviar l'última que ha caigut: ix a l'entrada amb mitja vida." },
  bolaneu:        { name: "L'Efecte bola de neu", hp: 2000, speed: 20, lives: 15, mana: 135, saber: 115, size: 170, boss: true, roda: { len: 1800, speed: 0.9, size: 0.5 },
                    lore: "Va començar amb una errada de no res que ningú va voler dir. Mig any després ja portava enganxats tres departaments.",
                    desc: "Com més camí roda, més gran i més de pressa. L'allau la fa tornar menuda." },
  fangvessant:    { name: "Fang del vessant", hp: 88, speed: 42, lives: 1, mana: 6, saber: 4, size: 82, art: "fangvessant", stain: { radius: 130, cd: 6, dur: 2, mult: 1.5, txt: "🟤 fang", col: "#8a5a38" },
                    lore: "El gel del terra feia de cola. Desfeta la cola, el vessant ix a passejar.",
                    desc: "Esguita de fang les criatures per on passa (130): disparen més a poc a poc durant 2 s." },
  esllavissada:   { name: "L'Esllavissada", hp: 2000, speed: 22, lives: 15, mana: 120, saber: 100, size: 172, boss: true, llisca: { at: 0.5, len: 380 },
                    lore: "Un tros de muntanya amb el seu prat, el seu arbre i la seua tanca. Ningú li havia dit que es podia moure.",
                    desc: "En quedar-li mitja vida, rellisca de colp 380 cap avant." },
  bosborratxo:    { name: "El Bosc borratxo", hp: 2100, speed: 22, lives: 15, mana: 135, saber: 115, size: 178, boss: true, tomba: { every: 7, radius: 340, dur: 4.5 },
                    lore: "Se'n diu així de veres: quan el gel de les arrels es desfà, els arbres se'n van de tort cada un pel seu costat, com si tornaren de festa.",
                    desc: "Cada 7 s tomba un arbre damunt de la criatura més pròxima (340): no dispara durant 4,5 s. Quan cau una allau, s'emporta tots els arbres tombats." },
  // Glacera, món 5: l'Aurora
  pixelmort:      { name: "Píxel mort", hp: 58, speed: 48, lives: 1, mana: 6, saber: 4, size: 74, art: "pixelmort", apagat: true,
                    lore: "Un de cada dos milions. Quan l'has vist, ja no pots mirar res més.",
                    desc: "La llum no li fa res: els colors de l'aurora no canvien el mal que rep." },
  salvapantalles: { name: "El Salvapantalles", hp: 1900, speed: 27, lives: 15, mana: 125, saber: 105, size: 164, boss: true, bota: { every: 9 },
                    lore: "Va botant de vora a vora des de fa anys. Tot l'arxiu espera, encara que ho negue, que un dia toque el cantó just.",
                    desc: "Cada 9 s bota d'un camí a l'altre." },
  contrasenya:    { name: "La Contrasenya oblidada", hp: 1500, speed: 23, lives: 15, mana: 140, saber: 120, size: 174, boss: true, demana: { every: 8, k: 0.5 },
                    lore: "Ha de tindre una majúscula, un número, un símbol i el nom del teu primer gos. No pot ser cap de les vint anteriors.",
                    desc: "Demana un color (el de l'anell): els tipus dels altres colors li fan la mitat de mal. Cada 8 s, en demana un altre." },
  mosquitartic:   { name: "Mosquit àrtic", hp: 52, speed: 62, lives: 1, mana: 5, saber: 3, size: 70, art: "mosquitartic", esquiva: 0.25,
                    lore: "Naixen tots alhora, quan es desfà el gel. Cada any, uns dies abans.",
                    desc: "Va en núvol: esquiva un de cada quatre colps." },
  virusantic:     { name: "El Virus antic", hp: 1900, speed: 24, lives: 15, mana: 125, saber: 105, size: 166, boss: true, contagi: { radius: 270, hp: 0.015 },
                    lore: "Feia quaranta-huit mil anys que dormia dins del gel. L'han despertat i el primer que ha preguntat és si encara hi ha mamuts.",
                    desc: "Contagia les distraccions que té a prop (270): es curen un 1,5 % de vida per segon." },
  foczombi:       { name: "El Foc zombi", hp: 1900, speed: 24, lives: 15, mana: 140, saber: 120, size: 176, boss: true, revifa: { hp: 0.4, wait: 1.4 },
                    lore: "Un incendi que a la tardor pareixia apagat. Ha passat tot l'hivern cremant davall de la neu, dins de la torba, i ara torna a eixir.",
                    desc: "Quan cau, torna a eixir de terra una vegada, amb un 40 % de vida." },
  // Glacera, món 6: el Cor del glaciar (22-glacera-cor.js)
  versiosg:       { name: "Versió sense guardar", hp: 50, speed: 54, lives: 1, mana: 6, saber: 4, size: 78, art: "versiosg", desfes: { s: 4, hp: 0.5 },
                    lore: "Tres hores de faena i un asterisc al títol. Si es tanca ara, no haurà existit mai; per això no es deixa tancar.",
                    desc: "Quan cau, fa Ctrl+Z una vegada: torna on era fa 4 segons, amb mitja vida." },
  arxiucorr:      { name: "L'Arxiu corrupte", hp: 2000, speed: 24, lives: 15, mana: 130, saber: 110, size: 166, boss: true, corromp: { radius: 270, falla: 3 },
                    lore: "Era l'arxiu més ordenat de tots. Un bit es va girar, i ningú se'n va adonar; després, un altre.",
                    desc: "A les criatures que té a prop (270) els falla un de cada tres trets." },
  zeroabs:        { name: "El Zero Absolut", hp: 1500, speed: 21, lives: 15, mana: 150, saber: 140, size: 188, boss: true, gelor: { max: 0.25 },
                    lore: "No és dolent: és que vol que tot es quede com està. Per sempre. Que no es perda res, encara que siga a canvi que no passe res.",
                    desc: "Com més a prop del final està, més lentes van les criatures (fins a un 25 %). A les de foc, el fred no els fa res." },
  blocderiva:     { name: "Bloc a la deriva", hp: 92, speed: 42, lives: 1, mana: 6, saber: 4, size: 90, art: "blocderiva", balsa: true, sura: true,
                    lore: "S'ha soltat del glaciar i se'n va a veure món. Porta damunt tot el que s'ha trobat dormint.",
                    desc: "Sura: creua el llac encara que estiga desfet, i les que venen darrere hi pugen (fins a 5). Si el trenques, cauen a l'aigua." },
  icecapgirat:    { name: "L'Iceberg capgirat", hp: 2000, speed: 23, lives: 15, mana: 130, saber: 110, size: 172, boss: true, capgira: { at: 0.5, weak: "electric", strong: "foc" },
                    lore: "De tant en tant un iceberg es desfà massa per baix, perd l'equilibri i, de colp, tot el que amagava queda a la vista.",
                    desc: "Quan li queda mitja vida, fa la volta: ara és feble a l'elèctric i forta contra el foc." },
  desgel:         { name: "El Desgel", hp: 2200, speed: 22, lives: 15, mana: 150, saber: 140, size: 188, boss: true, fases: [0.66, 0.33], riuada: { every: 5, radius: 330, push: 80 }, partix: { type: "onadeta", n: 3 },
                    lore: "Comença amb una gota que ningú sent. Quan ja se sent, és tard per a parar-la.",
                    desc: "Tres fases: la gota; la riuada, que cada 5 s espenta avant les del voltant (330); i l'última onada, que en caure es partix en tres." },
  onadeta:        { name: "Onada menuda", hp: 160, speed: 60, lives: 2, mana: 3, saber: 2, size: 96, art: "onadeta", hidden: true, sura: true },
  // món 2, els Semàfors
  patinet:        { bits: 1, name: "Patinet elèctric", hp: 34, speed: 76, lives: 1, mana: 5, saber: 3, size: 76, runRed: true, noGiant: true, dash: { every: 4, mult: 1.5, dur: 0.6 },
                    lore: "Un patinet de lloguer que algú va deixar tirat a la vorera. Va a tota pastilla, zigzagueja entre la gent i els semàfors no els mira mai.",
                    desc: "Molt ràpid i fluix. Es salta els semàfors en roig, i cada 4 s accelera un moment (×1,5)." },
  embus:          { name: "L'Embús de l'hora punta", hp: 3000, speed: 22, lives: 15, mana: 110, saber: 90, size: 170, boss: true, honk: { every: 5, radius: 260, push: 45 },
                    lore: "Una filera de cotxes que no s'acaba mai, tots tocant el clàxon a la vegada. Ningú no sap qui va primer, però tots tenen pressa.",
                    desc: "Cada 5 s toca el clàxon: les distraccions del voltant (260) avancen de colp 45." },
  repartidor:     { name: "El Repartidor amb pressa", hp: 3600, speed: 36, lives: 20, mana: 120, saber: 100, size: 150, boss: true, runRed: true, shortcut: { every: 6, jump: 120 },
                    lore: "Una motxilla quadrada amb rodes i un mòbil que no para de pitar: «el teu comanda arriba en 3 minuts». Coneix totes les dreceres de la ciutat.",
                    desc: "Es salta els semàfors. Cada 6 s agafa una drecera i avança de colp 120." },
  // món 3, els Hologrames
  popup:          { name: "Finestra emergent", hp: 44, speed: 54, lives: 1, mana: 6, saber: 3, size: 80, splitInto: "popupx",
                    lore: "«Has guanyat un premi!» Una finestra que apareix quan menys t'ho esperes, i quan la tanques te n'ix una altra.",
                    desc: "En tancar-la (en morir), en salten dues creuetes de tancar menudes i ràpides." },
  popupx:         { name: "Creueta de tancar", hp: 10, speed: 84, lives: 1, mana: 1, saber: 1, size: 42, hidden: true,
                    lore: "La X de la cantonada. Mai no és on la busques.", desc: "Menuda i ràpida: ix de la Finestra emergent." },
  recomanador:    { name: "L'Algoritme de recomanacions", hp: 3100, speed: 24, lives: 15, mana: 110, saber: 90, size: 160, boss: true, mirror: { every: 6, n: 2 },
                    lore: "Sap què vols abans que tu. Una pantalla que només et posa més del mateix, una i una altra vegada, fins que ja no recordes què buscaves.",
                    desc: "Cada 6 s et «recomana» dues còpies hologràfiques d'ell: són falses, però les criatures hi disparen." },
  influencer:     { name: "L'Influencer de la plaça", hp: 3500, speed: 28, lives: 20, mana: 120, saber: 100, size: 160, boss: true, likes: { every: 6, hits: 4 },
                    lore: "Un anell de llum, un mòbil en un pal i un somriure que no s'apaga. Diu que t'ensenyarà a estudiar millor, però primer, publicitat.",
                    desc: "Cada 6 s, els likes li fan un escut que para 4 colps." },
  // món 4, la Ferralla que es reconstruïx
  ferralla:       { name: "Munt de ferralla", hp: 20, speed: 0, lives: 0, mana: 0, saber: 0, size: 64, pile: true, hidden: true,
                    lore: "El que queda d'una distracció: cargols, cables i xapes. Si no ho escampes, es torna a muntar.",
                    desc: "Quiet al camí. Els tirs d'un a un no el veuen: només el trenca el mal en zona. Als 4 s, es torna a muntar." },
  robotferralla:  { bits: 2, name: "Robot de ferralla", hp: 62, speed: 44, lives: 1, mana: 6, saber: 3, size: 84, noPile: true, drops: "ferralla",
                    lore: "Un robot fet de peces que no són seues: un braç de rentadora, un cap de microones, rodes de carro. Camina com pot, però camina.",
                    desc: "Es munta amb la ferralla que no has trencat. Quan mor, ja no en deixa." },
  gruaimant:      { bits: 3, name: "La Grua magnètica", hp: 3200, speed: 22, lives: 15, mana: 110, saber: 90, size: 170, boss: true, magnet: { every: 7, radius: 300 },
                    lore: "La grua del desballestament, amb l'imant gros penjat. Tot el que és de ferro hi vola, i el que hi vola, torna a caminar.",
                    desc: "Cada 7 s, l'imant: tota la ferralla del voltant (300) es torna a muntar ara mateix." },
  golem:          { bits: 3, name: "El Gòlem de ferralla", hp: 3800, speed: 24, lives: 20, mana: 120, saber: 100, size: 175, boss: true, shed: { at: [0.75, 0.5, 0.25], n: 3 },
                    lore: "Tota la ferralla de la ciutat, ajuntada en un sol cos. Cada vegada que li pegues, se'n desprén un tros, i cada tros vol tornar a ser alguna cosa.",
                    desc: "A cada quart de vida que perd, se'n desprenen 3 munts de ferralla (que es tornen a muntar si no els trenques)." },
  // món 5, els Apagons
  lladre:         { bits: 1, name: "Lladre de coure", hp: 52, speed: 50, lives: 1, mana: 6, saber: 3, size: 80, thief: { fast: 1.5 },
                    lore: "Una ombra amb unes tisores de tallar cable i una bossa plena de coure. Quan s'apaga la llum, és quan treballa.",
                    desc: "A l'apagada, lluny dels generadors, no es veu (no se li pot disparar) i corre un 50 % més." },
  subestacio:     { bits: 2, name: "La Subestació avariada", hp: 3300, speed: 22, lives: 15, mana: 110, saber: 90, size: 170, boss: true, surge: { every: 9, dur: 4 },
                    lore: "Una caseta de formigó amb el rètol de «Perill: alta tensió» i un brunzit que no para. Cada poc, salta tot.",
                    desc: "Cada 9 s fa un curtcircuit: apagada de 4 s, encara que no toque." },
  nitfosca:       { name: "La Nit sense llum", hp: 3900, speed: 26, lives: 20, mana: 120, saber: 100, size: 170, boss: true, night: { radius: 230 },
                    lore: "La nit d'abans de l'examen, quan se'n va la llum i no hi ha manera d'estudiar. Porta la foscor amb ella.",
                    desc: "Les criatures de prop (230) que no tenen un generador al costat s'apaguen i no disparen." },
  // món 6, la Torre central
  guardia:        { name: "Guàrdia de seguretat", hp: 90, speed: 40, lives: 1, mana: 8, saber: 4, size: 88, noGiant: true, guard: { radius: 130, armor: 0.4 },
                    lore: "Un uniforme, una gorra i una targeta penjada al coll. No et deixa passar, però als que van amb ell, sí.",
                    desc: "Les distraccions que van a prop seu pel camí (130) reben un 40 % menys de mal (ell no)." },
  ascensor:       { bits: 2, name: "L'Ascensor espatllat", hp: 3600, speed: 22, lives: 15, mana: 110, saber: 90, size: 170, boss: true, lift: { every: 8, up: 150, dur: 1.2 },
                    lore: "Fa vint anys que diu «Fora de servei», però de tant en tant, sense avisar, puja. I tu, dins.",
                    desc: "Cada 8 s puja: avança 150 de colp i, mentre puja (1,2 s), no se li pot fer res." },
  nucli:          { bits: 3, name: "El Nucli de la Torre", hp: 4600, speed: 22, lives: 25, mana: 150, saber: 130, size: 190, boss: true,
                    surge: { every: 13, dur: 3 }, mirror: { every: 9, n: 2 }, likes: { every: 11, hits: 5 },
                    lore: "El cor de la Metròpoli: un servidor gegant al capdamunt de la torre que ho controla tot (els semàfors, els anuncis, la llum). Si cau, la ciutat dorm.",
                    desc: "Ho fa tot: cada 13 s, apagada de 3 s; cada 9 s, dues còpies hologràfiques d'ell; cada 11 s, un escut que para 5 colps." },
};
const TD_WAVE_HP = 0.3; // cada onada, +30 % de vida als enemics
// Dificultat dels mons: vida de totes les distraccions (×) i saber que donen (×). Ajustat amb tools/td-progres.py
const TD_DIFFICULTY = { hp: 1.95, saber: 2, count: 1.15 }; // 24/11: +30 % de vida i +15 % de distraccions per onada (anaven massa fàcils)

// ---- Elements: el tipus de dany de cada criatura (segons com pega). Cada distracció és feble a un (×2) i forta contra
// un altre (×0,3). La llum i l'ombra peguen sempre amb avantatge (encara no les té cap criatura).
const TD_ELEMENTS = {
  fisic:    { name: "Físic",    icon: "🪨", color: "#e0c8a0" },
  electric: { name: "Elèctric", icon: "⚡", color: "#ffe14a" },
  foc:      { name: "Foc",      icon: "🔥", color: "#ff7a2f" },
  natura:   { name: "Natura",   icon: "🌿", color: "#7ddc5a" },
  arca:     { name: "Arcà",     icon: "✨", color: "#c58bff" },
  buit:     { name: "Buit",     icon: "∅",  color: "#b9c2e0" }, // el conjunt buit: el de les criatures matemàtiques
  aigua:    { name: "Aigua",    icon: "💧", color: "#4ab8ff" }, // acte 2: el de les criatures de la mar
  llum:     { name: "Llum",     icon: "☀️", color: "#fff4b0", always: true },
  gel:      { name: "Gel",      icon: "❄️", color: "#a8ecff", later: true }, // el de la Glacera (later: l'Algoritme i companyia, d'abans, no el poden traure)
  neo:      { name: "Neó",      icon: "🌆", color: "#ff5ce0", later: true }, // (23/12) el de la Metròpoli: algunes mítiques i Matrícules. La icona, la ciutat de nit (Marc: «Ne» no era un emoticono)
  ombra:    { name: "Ombra",    icon: "🌑", color: "#8e7dff", always: true }, // la foscor abissal: el Leviatan del límit (com que sempre fa el doble, té la meitat de mal a la fitxa)
};
const TD_ELEM_WEAK = 2, TD_ELEM_STRONG = 0.3; // feble: el doble de dany; forta: menys d'un terç
const TD_DEFENDER_ELEMENT = { mamut: "buit", ieti: "fisic", aurora: "foc", oracle: "llum", esperit: "gel", globus: "electric", osblanc: "gel", llavors: "natura", flockoch: "buit", pingui: "arca", dissipador: "foc", termometre: "foc", avetnevat: "gel", raquetes: "fisic", llebreartica: "fisic", liquen: "natura", guineu: "buit", gossos: "arca", superconductor: "electric", mussol: "ombra", barrerallaus: "gel", sondaneu: "electric", linx: "ombra", ren: "natura", iceberg: "gel", commitgel: "gel", maglev: "electric", testimoni: "gel", bedolls: "natura", cabana: "foc", llops: "fisic", mesquers: "fisic",
  granreina: "aigua", tio: "foc", estrellareis: "llum", tioreis: "llum", falcosolar: "llum", mantalba: "llum",
  sumador: "buit", vector: "buit", determinant: "buit", lambda: "buit",
  puntcoma: "arca", ifelse: "arca", compilador: "buit", stack: "arca",
  rellotge: "electric", tesla: "electric", resistencia: "electric", condensador: "electric",
  prismatics: "fisic", canya: "fisic", rusc: "natura", cervol: "arca",
  pi: "natura", anells: "natura", contrafoc: "foc", carrasca: "natura",
  bruixola: "fisic", samara: "fisic", anellador: "fisic", projecte: "arca",
  dron: "fisic", pimare: "natura", quantic: "electric", spaghetti: "arca", turing: "electric", os: "fisic", matriu: "buit", xarxa: "natura",
  vm: "buit", aguila: "fisic", sumatori: "buit", brigada: "foc",
  veritat: "electric", grans: "buit", quantif: "arca", montecarlo: "arca",
  gla: "fisic", micorriza: "natura", ecoducte: "fisic", microreserva: "natura",
  hipocamp: "buit", coralgit: "arca", tremolosa: "electric", estrellagraf: "aigua", engranatge: "fisic", abac: "arca", fractal: "buit", rellotgetorre: "arca", bracrobot: "fisic", drondebug: "electric", satelit: "electric", gitciutat: "buit", transformador: "electric", escala: "fisic", grua: "fisic", accelerador: "neo", semaforlogic: "electric", radarvel: "electric", mapacalor: "foc", besso: "neo", dentlleo: "natura", arrel: "natura", heura: "natura", ailant: "arca", trampa: "electric", anemometre: "fisic", qualitat: "electric", sismograf: "fisic", colom: "fisic", cervolciutat: "natura", mapatxe: "fisic", ratpenat: "neo", puntverd: "fisic", hotel: "natura", compactadora: "fisic", horta: "natura",
  escullera: "fisic", talakelp: "natura", barrera: "natura",
  secchi: "llum", ctd: "electric", rov: "llum",
  biorock: "electric", corredor: "natura", santuari: "aigua",
  escorpora: "ombra", taurobalena: "ombra", gambapistola: "aigua",
  posidonia: "natura", boiatransecte: "fisic", bancpeixos: "aigua", boiareserva: "buit",
  nautil: "buit", poptaylor: "aigua", leviatan: "ombra", cranctry: "arca", bernat: "fisic", anguilasync: "arca",
  anguilaac: "electric", turbina: "aigua", catxalot: "aigua", pallasso: "arca", balena: "aigua", kraken: "arca",
};
// Les Matrícules d'Honor tenen dos elements: cada colp fa la meitat del dany amb cadascun
const TD_DEFENDER_ELEMENT2 = { granreina: "llum", tio: "natura", estrellareis: "arca", tioreis: "foc", falcosolar: "foc", mantalba: "aigua", dron: "electric", pimare: "arca", quantic: "buit", spaghetti: "foc", turing: "arca", os: "natura", matriu: "arca", xarxa: "arca", vm: "arca", aguila: "natura", sumatori: "arca", brigada: "natura" };
// Matrícules de l'Abisme: l'element de les seues ingredients, i el segon, el de l'altra (o el de l'Abisme)
Object.assign(TD_DEFENDER_ELEMENT, { guineuaurora: "gel", llopgel: "gel", canorails: "electric", granarxivera: "gel", drachivern: "natura", erugaexp: "foc", fenrir: "fisic", parcgel: "gel", nauping: "llum", gatscarrer: "ombra", gratacel: "llum", mecha: "neo", parallamps: "electric", riurenat: "aigua", ciutatintel: "llum", selvaurbana: "natura", espiral: "buit", crancreial: "arca", dijkstra: "aigua", observatori: "llum", tonyines: "aigua", boscsubmari: "natura", anell: "electric", geotermica: "aigua", hidra: "ombra", balenaremoli: "aigua", reservafosa: "natura", clinica: "aigua" });
Object.assign(TD_DEFENDER_ELEMENT2, { guineuaurora: "buit", llopgel: "arca", canorails: "gel", granarxivera: "arca", drachivern: "gel", erugaexp: "fisic", fenrir: "ombra", parcgel: "natura", nauping: "ombra", gatscarrer: "fisic", gratacel: "neo", mecha: "fisic", parallamps: "aigua", riurenat: "natura", ciutatintel: "neo", selvaurbana: "fisic", espiral: "aigua", crancreial: "fisic", dijkstra: "llum", observatori: "fisic", tonyines: "fisic", boscsubmari: "aigua", anell: "aigua", geotermica: "foc", hidra: "foc", balenaremoli: "arca", reservafosa: "llum", clinica: "natura" });
for (const [id, d] of Object.entries(TD_DEFENDERS)) { d.el = TD_DEFENDER_ELEMENT[id] || "fisic"; if (TD_DEFENDER_ELEMENT2[id]) d.el2 = TD_DEFENDER_ELEMENT2[id]; }
// weak: feble a; strong: forta contra; why: per què (al bestiari)
const TD_ENEMY_ELEMENTS = {
  notificacio:    { weak: "electric", why: "Un curtcircuit i el mòbil s'apaga. És tan feble que no és forta contra res." },
  procrastinacio: { weak: "foc", strong: "fisic", why: "Quan li crema la data d'entrega, corre; els colps, però, els esmorteïx com un sofà." },
  son:            { weak: "electric", strong: "buit", why: "Un cafè ben carregat la desperta de colp; en el buit, en canvi, s'hi està de meravella: no pensar en res." },
  scroll:         { weak: "buit", strong: "electric", why: "El conjunt buit s'empassa fins i tot l'infinit; la bateria, però, la té infinita." },
  scrollet:       { weak: "buit", strong: "electric" },
  meme:           { weak: "natura", strong: "arca", why: "Eixir a tocar herba el desfà; la màgia només el fa més viral." },
  series:         { weak: "fisic", strong: "foc", why: "Tancar el portàtil d'un colp l'atura; ja té les crispetes calentes: el foc no li fa res." },
  pestanyes:      { weak: "foc", strong: "fisic", why: "Quan el portàtil s'escalfa, es tanquen totes de colp; a colps, en canvi, només se n'obrin més." },
  pestanyeta:     { weak: "foc", strong: "fisic" },
  algoritme:      { why: "No té debilitat fixa: canvia cada pocs segons. Ara és feble a l'element que du damunt del cap." },
  reels:          { weak: "foc", strong: "buit", why: "Si el mòbil s'escalfa massa, s'apaga i s'acaba el bucle; el buit, en canvi, és el que l'alimenta: sempre en vols un més." },
  deadline:       { weak: "electric", strong: "natura", why: "Una nit amb l'energia a tope la tomba; anar a passejar per a despejar-se no fa més que acostar-la." },
  videojoc:       { weak: "fisic", strong: "electric", why: "Desendolla la consola d'un colp i s'acaba; amb més corrent, en canvi, encara juga més." },
  ransomware:     { weak: "arca", strong: "fisic", why: "Només un encanteri de desxifrat el desfà; a colps contra l'ordinador no es recupera res." },
  spam:           { weak: "natura", strong: "electric", why: "Desconnectar i eixir a l'aire lliure buida la safata; amb més corrent, en canvi, n'entren més." },
  forkbomb:       { weak: "buit", strong: "arca", why: "Un procés que no fa res (el buit) el deixa sense res a copiar; la màgia només li dona més memòria." },
  rumor:          { weak: "arca", strong: "electric", why: "Un encanteri de veritat el desfà; per més corrent que hi passe (més missatges), més s'escampa." },
  interf:         { weak: "aigua", strong: "electric", why: "El soroll elèctric no li fa res (n'està fet); l'aigua salada, en canvi, la curtcircuita." },
  bossa:          { weak: "foc", strong: "aigua", why: "El plàstic es fon amb el foc; l'aigua, en canvi, només la fa surar més lluny." },
  cabletrencat:   { weak: "aigua", strong: "electric", why: "L'aigua salada li fa curtcircuit i l'apaga; la corrent elèctrica, al contrari, el desperta." },
  murena:         { weak: "arca", strong: "fisic", why: "Un encanteri la fa eixir de l'escletxa; a colps, s'hi amaga més." },
  paquet:         { weak: "arca", strong: "electric", why: "La màgia el desordena i ja no sap tornar-se a enviar; el corrent, en canvi, li dona més força." },
  llauna:         { weak: "electric", strong: "fisic", why: "El metall conduïx: una descàrrega la travessa sencera; a colps, només s'abonyega." },
  router:         { weak: "aigua", strong: "electric", why: "L'aigua salada li fa curtcircuit; la corrent el torna a engegar." },
  fumarolasil:    { weak: "llum", strong: "foc", why: "La llum travessa el seu fum; el foc, en canvi, l'alimenta." },
  bombona:        { weak: "fisic", strong: "aigua", why: "Un bon colp la fa esclatar abans d'hora; l'aigua no li fa res, hi està feta." },
  illa:           { weak: "foc", strong: "aigua", why: "El plàstic es fon; l'aigua només la fa surar més." },
  senyal:         { weak: "llum", strong: "ombra", why: "La llum el fa visible i el desfà; a l'ombra, s'hi troba com a casa." },
  cuc:            { weak: "llum", strong: "ombra", why: "La llum asseca el quitrà; l'ombra el fa més espés." },
  apagada:        { weak: "electric", strong: "ombra", why: "El corrent torna la llum; l'ombra només la fa més llarga." },
  rap:            { weak: "llum", strong: "aigua", why: "Una llum més forta que la seua l'enlluerna; a l'aigua, és el rei." },
  mareanegra:     { weak: "natura", strong: "aigua", why: "Els bacteris es mengen el petroli; l'aigua no el dilueix." },
  calamar:        { weak: "foc", strong: "ombra", why: "El foc encén el seu petroli; a les fosques, s'amaga encara millor." },
  ermita:         { weak: "electric", strong: "fisic", why: "El corrent el fa eixir de la closca; els colps només la ratllen." },
  quitra:         { weak: "foc", strong: "aigua", why: "El foc l'asseca i la crema; l'aigua l'escampa." },
  ermitagran:     { weak: "electric", strong: "fisic", why: "Un curtcircuit al servidor el fa eixir; els colps, la closca els aguanta." },
  mareograf:      { weak: "arca", strong: "aigua", why: "Un bon càlcul el torna a calibrar; l'aigua és el que mana." },
  vessament:      { weak: "natura", strong: "aigua", why: "Els bacteris es mengen el petroli; l'aigua només l'escampa." },
  tortuga:        { weak: "foc", strong: "aigua", why: "El foc fon el fem de la closca; a l'aigua, és a casa." },
  bucle:          { weak: "arca", strong: "aigua", why: "Un bon càlcul troba la condició d'eixida; l'aigua el fa girar més." },
  ancora:         { weak: "electric", strong: "fisic", why: "El corrent la rovella; els colps, el ferro els aguanta." },
  vortex:         { weak: "arca", strong: "aigua", why: "Un bon càlcul el desfà; l'aigua és el que el fa girar." },
  silenci:        { weak: "llum", strong: "ombra", why: "La llum i el soroll el trenquen; a l'ombra, és a casa." },
  xarxa:          { weak: "foc", strong: "aigua", why: "El foc crema el niló; a l'aigua s'escampa encara més." },
  reina:          { weak: "natura", strong: "aigua", why: "Els bacteris es mengen el petroli; l'aigua és el seu regne." },
  glitch:         { weak: "arca", strong: "foc", why: "Un bon càlcul el corregix; la calor és el que el fa viure." },
  escoria:        { weak: "aigua", strong: "foc", why: "L'aigua freda la fa esclatar; el foc la torna a fondre." },
  servidor:       { weak: "aigua", strong: "foc", why: "L'aigua el refreda (i el curtcircuita); més calor, encara el fa anar més." },
  glitchmare:     { weak: "arca", strong: "foc", why: "Un bon càlcul troba l'error d'on ixen tots; la calor la fa créixer." },
  granescoria:    { weak: "aigua", strong: "foc", why: "L'aigua la refreda i la crosta peta; el foc la fon i la torna a tapar." },
  fumador:        { weak: "aigua", strong: "foc", why: "L'aigua freda li tapa la xemeneia; el foc és el que trau." },
  tacaoli:        { weak: "natura", strong: "aigua", why: "Hi ha bacteris que es mengen el petroli; l'aigua no el dilueix: hi sura per damunt." },
  xarxafantasma:  { weak: "foc", strong: "natura", why: "El niló es fon; entre les algues, s'enreda encara més." },
  tribunal:       { why: "Són tres: cada un és feble a un element diferent (elèctric, foc i natura), el que du damunt del cap, i fort contra un altre." },
  diumenge:       { weak: "arca", strong: "natura", why: "Un encanteri de concentració l'escurça; ni eixir a passejar el salva." },
  bateria:        { weak: "aigua", strong: "electric", why: "L'aigua la fa curtcircuitar abans de temps; el corrent elèctric, en canvi, la carrega." },
  tamagotchi:     { weak: "arca", strong: "fisic", why: "Un encanteri d'atenció el calma (ja li fas cas); els colps, la carcassa de plàstic els aguanta." },
  televisor:      { weak: "electric", strong: "fisic", why: "Una descàrrega li fon el tub; els colps, el vidre gruixut els aguanta." },
  error404:       { weak: "buit", strong: "arca", why: "A una cosa que no hi és, només li fa mal el no-res; buscar-la amb codi torna a donar 404." },
  captcha:        { weak: "natura", strong: "electric", why: "Tot el que està viu passa la prova sense voler; a les màquines no les deixa ni començar." },
  murgel:         { weak: "foc", strong: "gel", why: "La seua flama encara es recorda del foc; més gel només li fa el mur més gros." },
  sutge:          { weak: "aigua", strong: "foc", why: "Amb aigua es neteja; del foc és d'on ve." },
  motoneu:        { weak: "gel", strong: "fisic", why: "Sobre gel de veritat no agafa; els colps els para la carrosseria." },
  bufada:         { weak: "gel", strong: "foc", why: "L'aire fred la para; el calent li dona força." },
  adjunt:         { weak: "arca", strong: "fisic", why: "Un bon encanteri el comprimix; als colps, tant de pes ni es mou." },
  copiaseg:       { weak: "buit", strong: "electric", why: "El buit s'emporta les còpies i l'original alhora; el corrent només en fa una altra." },
  discple:        { weak: "foc", strong: "arca", why: "Tan ple, es calfa de seguida; per a més codi ja no li queda lloc." },
  bombmeta:       { weak: "foc", strong: "aigua", why: "És gas: una espurna i avant. L'aigua només la fa pujar." },
  trencaglac:     { weak: "electric", strong: "gel", why: "Un curtcircuit li para els motors; el gel és el que esmorza." },
  esquerda:       { weak: "natura", strong: "foc", why: "Les arrels la cusen; la calor la fa més ampla." },
  correucadena:   { weak: "foc", strong: "arca", why: "Cremat, no el reenvia ningú; el codi, en canvi, és el que el fa córrer." },
  reenviat:       { weak: "electric", strong: "buit", why: "Una bona descàrrega li tomba el servidor; al no-res ja hi ha estat i ha tornat." },
  bolaneu:        { weak: "foc", strong: "gel", why: "La calor la fa menuda; més gel només l'engreixa." },
  fangvessant:    { weak: "gel", strong: "aigua", why: "Gelat torna a ser terra ferma; amb aigua encara és més fang." },
  esllavissada:   { weak: "natura", strong: "fisic", why: "Les arrels són el que aguanta un vessant; els colps el fan caure més." },
  bosborratxo:    { weak: "gel", strong: "natura", why: "Si el terra es torna a gelar, els arbres s'estan drets; ell ja és natura." },
  pixelmort:      { weak: "electric", strong: "arca", why: "Una descàrrega curta de vegades el ressuscita; per programa no hi ha res a fer." },
  salvapantalles: { weak: "fisic", strong: "electric", why: "Mou una mica el ratolí i desapareix; de corrent, en viu." },
  contrasenya:    { weak: "buit", strong: "fisic", why: "El conjunt buit és l'única clau que no ha provat ningú; a colps no s'obri." },
  mosquitartic:   { weak: "gel", strong: "natura", why: "Una gelada els lleva a tots de colp; de la natura, en són els amos." },
  virusantic:     { weak: "foc", strong: "gel", why: "La calor el mata; el gel és on ha dormit tota la vida." },
  foczombi:       { weak: "gel", strong: "natura", why: "Neu i gel fins a baix de tot; la torba i les arrels són el que crema." },
  versiosg:       { weak: "electric", strong: "buit", why: "Una bona descàrrega fa saltar els ploms abans que puga guardar; del no-res, ja en torna sola." },
  arxiucorr:      { weak: "arca", strong: "ombra", why: "El bon codi arregla els bits girats; ell ja viu en el que no es veu." },
  zeroabs:        { weak: "foc", strong: "ombra", why: "Un sol grau més i ja no és zero. A dins no hi ha llum: l'ombra hi és com a casa." },
  blocderiva:     { weak: "foc", strong: "aigua", why: "La calor el fa cada vegada més menut; l'aigua és el que el porta." },
  icecapgirat:    { weak: "foc", strong: "gel", why: "Dret, la calor li desfà la punta; més gel només el fa més gros. En girar-se, canvia." },
  desgel:         { weak: "gel", strong: "foc", why: "El fred el torna a parar; la calor és el que l'ha fet." },
  onadeta:        { weak: "gel", strong: "foc", why: "Com el Desgel d'on ve." },
  cursorgel:      { weak: "foc", strong: "gel", why: "Amb una mica de calor es descongela; més fred no li fa res." },
  barra99:        { weak: "arca", strong: "natura", why: "Un bon encanteri (codi que acaba el que comença) la desencalla; pots eixir a passejar mentre carrega: en tornar, encara estarà al 99 %." },
  pantallablava:  { weak: "gel", strong: "electric", why: "S'havia penjat de calor: refredar-la l'arregla. Pegar-li corrent només la torna a penjar." },
  gota:           { weak: "gel", strong: "aigua", why: "El fred la torna a fer gel; més aigua només la fa més grossa." },
  escarabatpi:    { weak: "gel", strong: "natura", why: "De veres: el que els mata és un hivern ben fred. Els arbres, en canvi, són el seu menjar." },
  tollcreix:      { weak: "natura", strong: "aigua", why: "La molsa i les arrels se'l beuen; l'aigua el fa créixer." },
  patinet:        { weak: "fisic", strong: "electric", why: "Un colp i cau de costat; el corrent li carrega la bateria." },
  embus:          { weak: "natura", strong: "fisic", why: "Un carril bici i arbres al carrer el desfan; els colps, la xapa els aguanta." },
  popup:          { weak: "foc", strong: "neo", why: "El foc crema la pantalla; els colors de neó són els que ella ja porta." },
  popupx:         { weak: "foc", strong: "neo", why: "Com la finestra d'on ix." },
  recomanador:    { weak: "buit", strong: "neo", why: "El conjunt buit no li dona res per a recomanar; un anunci de neó, en canvi, li encanta." },
  ferralla:       { weak: "foc", strong: "fisic", why: "El foc la fon; els colps només l'escampen." },
  robotferralla:  { weak: "aigua", strong: "fisic", why: "L'aigua el rovella; els colps, la xapa els aguanta." },
  gruaimant:      { weak: "foc", strong: "electric", why: "La calor desimanta l'imant; el corrent el fa més fort." },
  lladre:         { weak: "llum", strong: "ombra", why: "Amb llum, el veus i fuig; a l'ombra, és a casa." },
  subestacio:     { weak: "aigua", strong: "electric", why: "L'aigua la curtcircuita del tot; el corrent és el que ja li sobra." },
  guardia:        { weak: "neo", strong: "fisic", why: "El rètol del bar del costat l'enlluerna i bada; els colps, l'armilla els para." },
  ascensor:       { weak: "electric", strong: "fisic", why: "Una descàrrega li reinicia el quadre; la cabina de ferro aguanta els colps." },
  nucli:          { weak: "aigua", strong: "electric", why: "Un got d'aigua damunt del servidor i adéu; el corrent el fa anar encara més." },
  nitfosca:       { weak: "neo", strong: "ombra", why: "Un rètol de neó l'ompli de colors i s'esvaïx; a l'ombra, encara és més negra." },
  golem:          { weak: "electric", strong: "fisic", why: "Una descàrrega li fon les soldadures; els colps, el ferro els aguanta." },
  influencer:     { weak: "neo", strong: "electric", why: "Un rètol que brilla més li pren tot el públic; el corrent, en canvi, li carrega l'anell de llum." },
  repartidor:     { weak: "aigua", strong: "electric", why: "Amb pluja, les comandes es retarden; el corrent li carrega el mòbil i encara corre més." },
};
for (const [id, e] of Object.entries(TD_ENEMIES)) Object.assign(e, TD_ENEMY_ELEMENTS[id] || {});
// Multiplicador d'un element contra una distracció
function tdElemMult(enemyDef, el) {
  if (!el || !TD_ELEMENTS[el]) return 1;
  if (TD_ELEMENTS[el].always || enemyDef.weak === el) return TD_ELEM_WEAK;
  return enemyDef.strong === el ? TD_ELEM_STRONG : 1;
}

// Artefactes: els donen els caps (la primera vegada i les següents, que els pugen de nivell, fins a 5).
// L'estudiant en porta 3 com a molt. value: efecte a nivell 1 (cada nivell +25 %). world: el món on cau (cada món
// té els seus; els de la Biblioteca, de quan encara n'hi havia dos per món).
const TD_ARTIFACTS = {
  // (els id auriculars i cafe es queden per no trencar partides: ara són la pols d'estrelles i el bastó de l'ajolot)
  auriculars: { name: "Pols d'estrelles", icon: "✨", slot: "branquies", boss: "diumenge", world: 1, stat: "range", value: 0.08,
                desc: lvl => `Pols màgica a les branquies: el Son no adorm les teues torres. +${Math.round(0.08 * tdArtMult(lvl) * 100)} % d'abast.` },
  cafe:       { name: "Bastó d'aprenent", icon: "🪄", slot: "ma", boss: "series", world: 1, stat: "rate", value: 0.15,
                desc: lvl => `Sura al costat de l'ajolot i canalitza la màgia. +${Math.round(0.15 * tdArtMult(lvl) * 100)} % de velocitat d'atac.` },
  // Bosc. Sendera de les Arrels: el Corro de bolets deixa la pell de bolet (la granoteta es torna d'amanita)
  setes:      { name: "Pell de bolet", icon: "🍄", slot: "pell", boss: "series", world: 101, stat: "rate", value: 0.15,
                desc: lvl => `La granoteta es torna roja d'amanita, amb pigues blanques. +${Math.round(0.15 * tdArtMult(lvl) * 100)} % de velocitat d'atac.` },
  // Bosc. Sendera de les Arrels: el Llop de la lluna deixa el bastó de la natura (id capallop: abans era la capa)
  capallop:   { name: "Bastó de la natura", icon: "🌿", slot: "ma", boss: "diumenge", world: 101, stat: "slowAll", value: 0.06,
                desc: lvl => `Arrels i fulles responen a la granoteta: les distraccions van un ${Math.round(0.06 * tdArtMult(lvl) * 100)} % més lentes.` },
};
// Món 2 (l'Algoritme): la pell bioluminescent de l'ajolot i les banyes de cervatell de la granoteta
Object.assign(TD_ARTIFACTS, {
  biolum:     { name: "Pell bioluminescent", icon: "🟢", slot: "pell", boss: "algoritme", world: 2, stat: "saber", value: 0.15, skin: "biolum",
                desc: lvl => `L'ajolot brilla en la foscor, verd neó. +${Math.round(0.15 * tdArtMult(lvl) * 100)} % de saber guanyat als mons.` },
  banyes:     { name: "Banyes de cervatell", icon: "🦌", slot: "cap", boss: "algoritme", world: 102, stat: "slowAll", value: 0.06,
                desc: lvl => `Dues banyetes de cervatell entre les flors del cap: les distraccions van un ${Math.round(0.06 * tdArtMult(lvl) * 100)} % més lentes.` },
  // Món 3 (la data d'entrega / la riuada): la corona de LEDs de l'ajolot i la fona de vímet de la granoteta
  leds:       { name: "Corona de LEDs", icon: "💡", slot: "branquies", boss: "deadline", world: 3, stat: "range", value: 0.15,
                desc: lvl => `LEDs de colors per les branquies, que fan pampallugues com un rack de servidors. +${Math.round(0.15 * tdArtMult(lvl) * 100)} % d'abast.` },
  // Món 4 (el Ransomware / la processionària): la pell de núvol de l'ajolot i la corona de cendra de la granoteta
  nuvol:      { name: "Pell de núvol", icon: "☁️", slot: "pell", boss: "ransomware", world: 4, stat: "waveMana", value: 0.1, skin: "nuvol",
                desc: lvl => `L'ajolot es torna blanc i blau cel, amb la pell de cotó de núvol. +${Math.round(0.1 * tdArtMult(lvl) * 100)} % de maná a cada onada.` },
  cendra:     { name: "Corona de cendra", icon: "🌸", slot: "cap", boss: "ransomware", world: 104, stat: "dmg", value: 0.1,
                desc: lvl => `Branquetes cremades i flors que han tornat a nàixer després del foc. +${Math.round(0.1 * tdArtMult(lvl) * 100)} % de dany.` },
  // Món 5 (el Fork bomb / la plaga): l'orbe abissal de l'ajolot i la pell de molsa de la granoteta
  orbe:       { name: "Orbe abissal", icon: "🔮", slot: "ma", boss: "forkbomb", world: 5, stat: "bossDmg", value: 0.15,
                desc: lvl => `Una bola de cristall amb un remolí blau de les profunditats, que l'ajolot sosté amb la pota. +${Math.round(0.15 * tdArtMult(lvl) * 100)} % de dany a caps i gegants.` },
  molsa:      { name: "Pell de molsa", icon: "🍀", slot: "pell", boss: "forkbomb", world: 105, stat: "waveMana", value: 0.1, skin: "molsa",
                desc: lvl => `La granoteta es cobrix de molsa verda i suau, com les pedres del Cor del Bosc. +${Math.round(0.1 * tdArtMult(lvl) * 100)} % de maná per onada.` },
  // Món 6 (el Tribunal / la tempesta): la túnica estelada de l'ajolot i el bastó de lliris de mar de la granoteta
  tunica:     { name: "Túnica estelada", icon: "🌌", slot: "pell", boss: "tribunal", world: 6, stat: "waveMana", value: 0.15, stat2: "saber", value2: 0.15, skin: "tunica",
                desc: lvl => `Una túnica de mag blau nit amb estreles i vores d'or, com les del tribunal. +${Math.round(0.15 * tdArtMult(lvl) * 100)} % de maná per onada i +${Math.round(0.15 * tdArtMult(lvl) * 100)} % de saber.` },
  lliris:     { name: "Bastó de lliris de mar", icon: "🌼", slot: "ma", boss: "tribunal", world: 106, stat: "waveMana", value: 0.15, stat2: "saber", value2: 0.15,
                desc: lvl => `Un bastó alt de fusta de platja amb una perla de lluna entre lliris blancs de les dunes. +${Math.round(0.15 * tdArtMult(lvl) * 100)} % de maná per onada i +${Math.round(0.15 * tdArtMult(lvl) * 100)} % de saber.` },
  fona:       { name: "Fona de vímet", icon: "🪃", slot: "ma", boss: "deadline", world: 103, stat: "rate", value: 0.12,
                desc: lvl => `Una fona de vímet trenat, amb una pedreta de riu a punt. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % de velocitat d'atac.` },
});
// L'Abisme (mons 1-3): els dona el cap de l'onada 50 de cada món. light: més radi de llum de les criatures (foscor)
Object.assign(TD_ARTIFACTS, {
  fibra:     { name: "Branquies de fibra òptica", icon: "🪸", slot: "branquies", boss: "murena", world: 201, stat: "range", value: 0.12,
               desc: lvl => `Fils de fibra òptica pels ventalls de les branquies, amb la punta que s'encén. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % d'abast.` },
  fumarola:  { name: "Pell de fumarola", icon: "🌋", slot: "pell", boss: "fumarolasil", world: 202, stat: "waveMana", value: 0.12, skin: "fumarola",
               desc: lvl => `L'ajolot es torna de basalt negre, amb esquerdes de lava lila que bateguen. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % de maná per onada.` },
  llumrap: { name: "Llanterna del rap", icon: "🏮", slot: "ma", boss: "rap", world: 203, stat: "dmg", value: 0.12, stat2: "light", value2: 0.25,
               desc: lvl => `L'esquer lluminós del rap, en una canya que l'ajolot sosté. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % de dany i i, a la foscor, totes les criatures fan llum al voltant (${Math.round(90 + 240 * 0.25 * tdArtMult(lvl))}) i les que ja en feien, +${Math.round(0.25 * tdArtMult(lvl) * 100)} %.` },
  petxines:  { name: "Diadema de petxines", icon: "🐚", slot: "cap", boss: "xarxafantasma", world: 301, stat: "range", value: 0.12,
               desc: lvl => `Una diadema de petxines, estreles de mar i perles entre les fulles de la corona. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % d'abast.` },
  nacre:     { name: "Pell de nàcar", icon: "🦪", slot: "pell", boss: "illa", world: 302, stat: "waveMana", value: 0.12,
               desc: lvl => `La granoteta es torna de nàcar, blanca i irisada com l'interior d'una petxina. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % de maná per onada.` },
  calamar:   { name: "Bastó del calamar", icon: "🦑", slot: "ma", boss: "calamar", world: 303, stat: "dmg", value: 0.12, stat2: "light", value2: 0.25,
               desc: lvl => `Un bastó de corall amb un calamar bioluminescent enroscat a dalt. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % de dany i i, a la foscor, totes les criatures fan llum al voltant (${Math.round(90 + 240 * 0.25 * tdArtMult(lvl))}) i les que ja en feien, +${Math.round(0.25 * tdArtMult(lvl) * 100)} %.` },
  antena:    { name: "Branquies de termoclina", icon: "🌡️", slot: "branquies", boss: "mareograf", world: 204, stat: "dmg", value: 0.08, stat2: "hidden", value2: 0.15,
               desc: lvl => `Les branquies de l'ajolot es tornen com l'aigua del Mareògraf: calentes dalt (taronja) i fredes baix (blau), amb la línia de la termoclina al mig que puja i baixa com la marea. +${Math.round(0.08 * tdArtMult(lvl) * 100)} % de dany i +${Math.round(0.15 * tdArtMult(lvl) * 100)} % més contra les distraccions amb closca o escut i les que estan a fosques.` },
  camera:    { name: "Càmera tèrmica", icon: "📷", slot: "ma", boss: "glitchmare", world: 205, stat: "darkDmg", value: 0.15, stat2: "thermal", value2: 1,
               desc: lvl => `Una càmera tèrmica que l'ajolot porta a la mà: a la pantalla, el fred és blau i la calor, roig. Les criatures poden apuntar a les distraccions a fosques que estiguen a prop d'una fumarola, i fan +${Math.round(15 * tdArtMult(lvl))} % de mal a les de fosques.` },
  sofre:     { name: "Corona de sofre", icon: "👑", slot: "cap", boss: "fumador", world: 305, stat: "light", value: 0.1, stat2: "crystal", value2: 0.1,
               desc: lvl => `Una diadema de cristalls de sofre groc que brillen a fosques. Totes les criatures fan una mica de llum (+${Math.round(10 * tdArtMult(lvl))} %) i el cristall aguanta +${Math.round(10 * tdArtMult(lvl))} % de vides.` },
  abissal:   { name: "Pell abissal", icon: "🌌", slot: "pell", boss: "silenci", world: 206, stat: "nearSight", value: 130, stat2: "dmg", value2: 0.05, skin: "abissal",
               desc: lvl => `L'ajolot es torna negre com el fons, amb punts que brillen com els fotòfors dels peixos abissals. Les criatures hi veuen un poc a fosques: poden apuntar a les distraccions a fosques que tinguen molt a prop (${Math.round(130 * tdArtMult(lvl))}), i +${Math.round(5 * tdArtMult(lvl))} % de mal.` },
  pellsofre: { name: "Pell de sofre", icon: "🟡", slot: "pell", boss: "reina", world: 306, stat: "darkDmg", value: 0.12, stat2: "waveMana", value2: 0.1,
               desc: lvl => `La granoteta es torna groga de sofre, amb cristalls que li brillen a l'esquena. +${Math.round(12 * tdArtMult(lvl))} % de mal a les distraccions a fosques i +${Math.round(10 * tdArtMult(lvl))} % de maná per onada.` },
  tortuga:   { name: "Closca de tortuga", icon: "🐢", slot: "pell", boss: "tortuga", world: 304, stat: "crystal", value: 0.15, stat2: "tide", value2: 1,
               desc: lvl => `La granoteta du una closca de tortuga a l'esquena, neta de fem. +${Math.round(0.15 * tdArtMult(lvl) * 100)} % de vida del cristall i la marea alta ja no frena cap criatura.` },
});
const tdArtMult = lvl => 1 + 0.25 * (lvl - 1);
const TD_ARTIFACT_SLOTS = 3;
// Espais de l'estudiant (com a l'autoescola, sense la mascota): cada artefacte va en el seu; un per espai.
const TD_EQUIP_SLOTS = [
  { id: "cap",     icon: "🎩", name: "Cap" },
  { id: "ma",      icon: "✋", name: "Mà" },
  { id: "pell",    icon: "🎨", name: "Pell" },     // com a l'autoescola (cap, mà i pell), sense mascota
];
// A Informàtica l'estudiant és un ajolot (en Marc): el barret no es canvia i en lloc del cap té les branquies
const TD_EQUIP_SLOTS_AXO = [
  { id: "branquies", icon: "🪸", name: "Branquies" },
  { id: "ma",        icon: "✋", name: "Mà" },
  { id: "pell",      icon: "🎨", name: "Pell" },
];
const tdEquipSlots = () => typeof tdRoom !== "undefined" && tdBase(tdRoom) === "forestal" ? TD_EQUIP_SLOTS : TD_EQUIP_SLOTS_AXO;
const tdArtSlot = id => TD_ARTIFACTS[id]?.slot;

// La Metròpoli (món 1): el Televisor de tub (onada 50) dona a cada sala la seua peça
Object.assign(TD_ARTIFACTS, {
  // (15/12) cada peça dona el seu stat i un efecte de la mecànica del seu món (les d'en Marc i l'Alba del mateix cap, el mateix)
  // la Glacera, món 1 (23/12; en Marc va triar les idees). icePush: els colps damunt del gel espenten més
  gebre:      { name: "Branquies de gebre", icon: "❄️", slot: "branquies", boss: "pantallablava", world: 601, stat: "range", value: 0.12, stat2: "icePush", value2: 0.25,
               desc: lvl => `Les branquies de l'ajolot, fetes de cristalls de gebre que creixen a poc a poc, es trenquen i tornen a créixer. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % d'abast, i els colps damunt del gel espenten un ${Math.round(0.25 * tdArtMult(lvl) * 100)} % més.` },
  // món 2, el Torb (triades per Marc). desglac: la part del temps que les criatures NO estan congelades
  ulleres:    { name: "Ulleres de ventisca", icon: "🥽", slot: "pell", skin: "ventisca", boss: "murgel", world: 602, stat: "dmg", value: 0.1, stat2: "desglac", value2: 0.5,
               desc: lvl => `L'ajolot es torna blau de fred i ix a explorar: anorak taronja, caputxa de pèl i unes ulleres on es veu passar el torb. +${Math.round(0.1 * tdArtMult(lvl) * 100)} % de dany, i el torb congela les criatures un ${Math.round(Math.min(0.8, 0.5 * tdArtMult(lvl)) * 100)} % menys de temps.` },
  bufandallana: { name: "Bufanda de llana", icon: "🧣", slot: "pell", boss: "bufada", world: 702, stat: "dmg", value: 0.1, stat2: "desglac", value2: 0.5,
               desc: lvl => `La granoteta s'abriga per a la taigà: jersei i bufanda de punt, diadema de pi amb pinyes i el llibre folrat de llana. +${Math.round(0.1 * tdArtMult(lvl) * 100)} % de dany, i el torb congela les criatures un ${Math.round(Math.min(0.8, 0.5 * tdArtMult(lvl)) * 100)} % menys de temps.` },
  // món 3, el Gel prim (triades per Marc). gelpes: el que aguanta de menys el gel
  fanalgel:   { name: "Fanal de gel", icon: "🏮", slot: "ma", boss: "discple", world: 603, stat: "rate", value: 0.08, stat2: "gelpes", value2: 0.25,
               desc: lvl => `Un bloc de gel amb una flama a dins que no s'apaga ni el desfà. +${Math.round(0.08 * tdArtMult(lvl) * 100)} % de velocitat d'atac, i el gel prim aguanta un ${Math.round(Math.min(0.6, 0.25 * tdArtMult(lvl)) * 100)} % menys de pes.` },
  llanterna:  { name: "Llanterna de pescador", icon: "🎣", slot: "ma", boss: "esquerda", world: 703, stat: "rate", value: 0.08, stat2: "gelpes", value2: 0.25,
               desc: lvl => `La llanterna amb què es pesca de nit damunt del llac, penjada de la canya. +${Math.round(0.08 * tdArtMult(lvl) * 100)} % de velocitat d'atac, i el gel prim aguanta un ${Math.round(Math.min(0.6, 0.25 * tdArtMult(lvl)) * 100)} % menys de pes.` },
  // món 4, l'Allau (triades per Marc). soterra: la part del temps que NO estan soterrades; la meitat d'això, el que l'allau es carrega abans
  branqallau: { name: "Branquies d'allau", icon: "❄️", slot: "branquies", boss: "bolaneu", world: 604, stat: "waveMana", value: 0.1, stat2: "soterra", value2: 0.5,
               desc: lvl => `Neu que cau i torna a caure, amb tot el que ha arreplegat pel camí. +${Math.round(0.1 * tdArtMult(lvl) * 100)} % de maná per onada; les teues criatures estan soterrades un ${Math.round(Math.min(0.8, 0.5 * tdArtMult(lvl)) * 100)} % menys de temps i les allaus es carreguen un ${Math.round(Math.min(0.4, 0.25 * tdArtMult(lvl)) * 100)} % abans.` },
  cascrescat: { name: "Casc de rescat", icon: "⛑️", slot: "cap", boss: "bosborratxo", world: 704, stat: "waveMana", value: 0.1, stat2: "soterra", value2: 0.5,
               desc: lvl => `El casc dels equips de rescat, amb la llanterna sempre encesa. +${Math.round(0.1 * tdArtMult(lvl) * 100)} % de maná per onada; les teues criatures estan soterrades un ${Math.round(Math.min(0.8, 0.5 * tdArtMult(lvl)) * 100)} % menys de temps i les allaus es carreguen un ${Math.round(Math.min(0.4, 0.25 * tdArtMult(lvl)) * 100)} % abans.` },
  // món 5, l'Aurora (Marc: les dues opcions juntes). aurora: el color bo, eixa part més; i els altres, en lloc de perdre, la mitat del bo
  pellaurora: { name: "Pell d'aurora", icon: "🌌", slot: "pell", skin: "aurora", boss: "contrasenya", world: 605, stat: "bossDmg", value: 0.12, stat2: "aurora", value2: 0.5,
               desc: lvl => `L'ajolot es fa de nit, amb l'aurora que li corre pel cos i un barret d'estrelles. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % de dany als caps. Dins de la cortina, el color bo dona un ${Math.round(40 * (1 + 0.5 * tdArtMult(lvl)))} % (en lloc d'un 40 %) i els altres guanyen un ${Math.round(40 * Math.min(0.9, 0.5 * tdArtMult(lvl)))} % en lloc de perdre.` },
  capaurora:  { name: "Capa d'aurora", icon: "🌌", slot: "pell", boss: "foczombi", world: 705, stat: "bossDmg", value: 0.12, stat2: "aurora", value2: 0.5,
               desc: lvl => `La granoteta es torna un cel estrellat, amb capa de llums, la lluna a la diadema i una constel·lació al llibre. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % de dany als caps. Dins de la cortina, el color bo dona un ${Math.round(40 * (1 + 0.5 * tdArtMult(lvl)))} % (en lloc d'un 40 %) i els altres guanyen un ${Math.round(40 * Math.min(0.9, 0.5 * tdArtMult(lvl)))} % en lloc de perdre.` },
  // món 6, el Cor (triades per Marc): les donen els caps finals. llac: el foc desfà el llac eixa part més, i les que cauen a l'aigua, eixa part més de mal
  pioletgel:  { name: "Piolet de gel", icon: "⛏️", slot: "ma", boss: "zeroabs", world: 606, stat: "dmg", value: 0.12, stat2: "llac", value2: 0.3,
               desc: lvl => `Tallat del gel negre del Zero Absolut, amb mànec de fusta. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % de dany. El llac del Cor es desfà un ${Math.round(0.3 * tdArtMult(lvl) * 100)} % més de pressa i les que cauen a l'aigua perden un ${Math.round(0.3 * tdArtMult(lvl) * 100)} % més de vida.` },
  remgel:     { name: "Rem de gel", icon: "🛶", slot: "ma", boss: "desgel", world: 706, stat: "dmg", value: 0.12, stat2: "llac", value2: 0.3,
               desc: lvl => `Per a baixar per la riuada: la pala és de gel i sempre goteja, però no s'acaba mai de desfer. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % de dany. El llac del Cor es desfà un ${Math.round(0.3 * tdArtMult(lvl) * 100)} % més de pressa i les que cauen a l'aigua perden un ${Math.round(0.3 * tdArtMult(lvl) * 100)} % més de vida.` },
  gorrollana: { name: "Gorro de llana", icon: "🧶", slot: "cap", boss: "tollcreix", world: 701, stat: "range", value: 0.12, stat2: "icePush", value2: 0.25,
               desc: lvl => `Un gorro de punt amb orelleres i un pompó nevat. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % d'abast, i els colps damunt del gel espenten un ${Math.round(0.25 * tdArtMult(lvl) * 100)} % més.` },
  antenaconill: { name: "Branquies de cables", icon: "🔌", slot: "branquies", boss: "televisor", world: 401, stat: "range", value: 0.12, stat2: "bossMetro", value2: 0.2,
               desc: lvl => `Les branquies fetes de cables de colors, amb una clavilla, un endoll o un jack a cada punta, que espurnegen. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % d'abast i +${Math.round(0.2 * tdArtMult(lvl) * 100)} % de mal als caps de la Metròpoli.` },
  timbre:     { name: "Esprai de grafiti neó", icon: "🎨", slot: "ma", boss: "repartidor", world: 402, stat: "rate", value: 0.1, stat2: "redLong", value2: 0.5,
               desc: lvl => `Un esprai de pintura fosforescent, a la pota, que deixa anar un núvol rosa i cian. Pinta més roig als semàfors: el roig dura ${(0.5 * tdArtMult(lvl)).toFixed(1).replace(".", ",")} s més i les que se'l salten van un ${Math.round(Math.min(0.6, 0.3 * 0.5 * tdArtMult(lvl)) * 100)} % més lentes. +${Math.round(0.1 * tdArtMult(lvl) * 100)} % de ritme.` },
  branquiesled: { name: "Branquies de pantalla", icon: "📱", slot: "branquies", boss: "influencer", world: 403, stat: "dmg", value: 0.1, stat2: "holoSkip", value2: 1,
               desc: lvl => `Tires de píxels LED a les branquies, per on passen cors i «m'agrada» com a la pantalla de l'Influencer. Les teues criatures saben què és fals: no disparen als hologrames. +${Math.round(0.1 * tdArtMult(lvl) * 100)} % de dany.` },
  imant:      { name: "Comandament de la tele", icon: "📺", slot: "ma", boss: "golem", world: 404, stat: "waveMana", value: 0.12, stat2: "scrapMana", value2: 3,
               desc: lvl => `Un comandament vell amb botons de colors, a la pota; l'apunta a la ferralla i la desconnecta. Cada munt de ferralla que trenques dona ${Math.round(3 * tdArtMult(lvl))} de maná. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % de maná per onada.` },
  // (la pell fosforescent és ara el rètol de neó; la clau de la pell, «fosfo», no canvia)
  pellfosfo:  { name: "Pell de rètol de neó", icon: "🌃", slot: "pell", boss: "nitfosca", world: 405, stat: "range", value: 0.12, stat2: "blackSight", value2: 120, skin: "fosfo",
               desc: lvl => `Una pell fosca amb el contorn de neó rosa que fa pampallugues, com el rètol d'un bar a les tres de la matinada. Canvia també el barret. A l'apagada, les teues criatures encara veuen les que tenen a ${Math.round(120 * tdArtMult(lvl))} de distància. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % d'abast.` },
  pellcircuit: { name: "Pell de circuit", icon: "🔌", slot: "pell", boss: "nucli", world: 406, stat: "dmg", value: 0.12, stat2: "genSlow", value2: 0.3, skin: "router",
               desc: lvl => `La pell del Nucli de la Torre: gris metall amb pistes de circuit, branquies de leds verds i el barret-router amb l'antena. Les apagades tarden un ${Math.round(Math.min(0.6, 0.3 * tdArtMult(lvl)) * 100)} % més a arribar. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % de dany.` },
  coronacables: { name: "Corona de cables reciclats", icon: "🔌", slot: "cap", boss: "televisor", world: 501, stat: "range", value: 0.12, stat2: "bossMetro", value2: 0.2,
               desc: lvl => `Una corona feta de cables de colors trenats, amb clavilles i una bombeta menuda al davant. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % d'abast i +${Math.round(0.2 * tdArtMult(lvl) * 100)} % de mal als caps de la Metròpoli.` },
  cascflors:  { name: "Casc de bici amb flors", icon: "⛑️", slot: "cap", boss: "repartidor", world: 502, stat: "rate", value: 0.1, stat2: "redLong", value2: 0.5,
               desc: lvl => `Un casc de bici verd amb margarides enganxades i una llumeta al darrere. Amb casc, es respecten els semàfors: el roig dura ${(0.5 * tdArtMult(lvl)).toFixed(1).replace(".", ",")} s més i les que se'l salten van un ${Math.round(Math.min(0.6, 0.3 * 0.5 * tdArtMult(lvl)) * 100)} % més lentes. +${Math.round(0.1 * tdArtMult(lvl) * 100)} % de ritme.` },
  palselfie:  { name: "Pal de selfie florit", icon: "🤳", slot: "ma", boss: "influencer", world: 503, stat: "dmg", value: 0.1, stat2: "holoSkip", value2: 1,
               desc: lvl => `El pal de selfie de l'Influencer, ara amb heura enrotllada i una flor on anava el mòbil. Les teues criatures no disparen als hologrames. +${Math.round(0.1 * tdArtMult(lvl) * 100)} % de dany.` },
  bastoferralla: { name: "Bastó de ferralla reciclada", icon: "🔧", slot: "ma", boss: "golem", world: 504, stat: "waveMana", value: 0.12, stat2: "scrapMana", value2: 3,
               desc: lvl => `Un tub vell amb cargols, una clau anglesa lligada i un engranatge dalt, on ha crescut una flor. Cada munt de ferralla que trenques dona ${Math.round(3 * tdArtMult(lvl))} de maná. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % de maná per onada.` },
  cuquesllum: { name: "Pell de cuques de llum", icon: "🪲", slot: "pell", boss: "nitfosca", world: 505, stat: "range", value: 0.12, stat2: "blackSight", value2: 120,
               desc: lvl => `Una pell verd de nit amb taques que s'encenen i cuques de llum que volen al voltant; la capa, la diadema i el llibre també en porten. A l'apagada, les teues criatures encara veuen les que tenen a ${Math.round(120 * tdArtMult(lvl))} de distància. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % d'abast.` },
  molsaurb:   { name: "Pell de molsa urbana", icon: "🧱", slot: "pell", boss: "nucli", world: 506, stat: "dmg", value: 0.12, stat2: "genSlow", value2: 0.3,
               desc: lvl => `La pell de la ciutat que es menja la selva: gris d'asfalt esquerdat amb molsa que hi creix i heura per la capa; la diadema, de rajoles i heura. Les apagades tarden un ${Math.round(Math.min(0.6, 0.3 * tdArtMult(lvl)) * 100)} % més a arribar. +${Math.round(0.12 * tdArtMult(lvl) * 100)} % de dany.` },
});

// Millores del cristall (es paguen amb saber)
const TD_UPGRADES = {
  // més nivells que abans (fins a 30) però creixement més suau; la vida del cristall és la més cara
  vida:  { name: "Cristall resistent", icon: "💎", desc: "+3 de vida del cristall", per: lvl => `+${3 * lvl} de vida`, base: 110, growth: 1.38, max: 30 },
  mana:  { name: "Concentració", icon: "🔮", desc: "+8 % de maná en passar cada onada", per: lvl => `+${8 * lvl} % de maná per onada`, base: 50, growth: 1.3, max: 30 },
  saber: { name: "Curiositat", icon: "✨", desc: "+10 % de saber guanyat", per: lvl => `+${10 * lvl} % de saber`, base: 80, growth: 1.33, max: 30 },
};

// Pujar de nivell una criatura (saber). Nivell màxim 30.
const TD_LEVEL_MAX = 25;              // amb ★5
const TD_LEVEL_PER_STAR = 5;          // nivell màxim = 5 × estreles (★1 → 5, ★2 → 10…)
const TD_ABILITY_LEVELS = [10, 20];   // nivells que també milloren l'habilitat especial (a més de ★3 i ★5)
const tdLevelCost = (rar, lvl) => Math.round(15 * TD_RARITIES[rar].value ** 0.5 * 1.28 ** (lvl - 1));

// Què has estudiat → pergamins d'invocació (del camp de l'assignatura). Límit diari per camp (sense comptar els exàmens).
const TD_ACTIVITIES = [
  // short i color: el llom del llibre a la prestatgeria; h: alçada del llibre (%)
  { id: "classe",   icon: "🏫", name: "Anar a classe",               short: "Classe",    color: "#3a6ea8", h: 78, rolls: 2 },
  { id: "resum",    icon: "📝", name: "Resum (1 pàgina)",            short: "Resum",     color: "#a8463a", h: 92, rolls: 3 },
  { id: "exercici", icon: "✏️", name: "Full d'exercicis",           short: "Exercicis", color: "#3a8a5a", h: 84, rolls: 2 },
  { id: "llarg",    icon: "📐", name: "Problemes llargs o difícils", short: "Problemes", color: "#6a4aa8", h: 100, rolls: 3 },
  { id: "esquema",  icon: "🗂️", name: "Esquema o apunts nets",       short: "Esquema",   color: "#b0862a", h: 74, rolls: 2 },
  { id: "repas",    icon: "🃏", name: "Repàs amb test o targetes",   short: "Repàs",     color: "#2a8a8e", h: 68, rolls: 1 },
  { id: "projecte", icon: "🛠️", name: "Fer un projecte (una sessió)", short: "Projecte", color: "#8e3a6e", h: 96, rolls: 4 },
];
// Missions diàries possibles: [activitat, quantes vegades, pergamins extra]
const TD_MISSION_ACTS = [["exercici", 2, 3], ["resum", 1, 2], ["repas", 3, 2], ["llarg", 1, 2], ["esquema", 2, 3], ["classe", 2, 2], ["projecte", 1, 3]];
const TD_DAILY_CAP = 15;
// Examen parcial o final: 5 → 3 pergamins … 10 → 10. Suspés: 1 (de consolació).
const tdExamRolls = nota => nota < 5 ? 1 : Math.round(3 + (nota - 5) * 1.4);
const TD_MYTHIC_GRADE = 8;
// Probabilitats de l'altar. Normal: la mítica hi és però és minúscula. Amb un 8 o més en un examen final, el camp
// queda «potenciat» per sempre (td.boost): més èpiques, llegendàries i mítiques. (La mítica es regala igualment.)
const TD_RATES = {
  base:  { comu: 0.66, rar: 0.27, epic: 0.06, llegendari: 0.009, mitic: 0.001 },
  boost: { comu: 0.55, rar: 0.30, epic: 0.10, llegendari: 0.04,  mitic: 0.01 },
};

// Combat
const TD_BATTLE = {
  lives: 20, startMana: 100, upgradeCost: [0.8, 1.2, 1.8, 2.6], upgradeMult: [1, 1.35, 1.75, 2.2, 2.7], sellBack: 0.6,
  wavePause: 5, waveBonusSaber: 8, worldBonusSaber: 300, projSpeed: 950,
};
// Millores dins del combat (◆): les 5 primeres segons TD_BATTLE; sense límit (amb els 15.000 de «sense límit»), cada ◆ més
// costa un 40 % més que l'anterior i suma +0,5 al multiplicador
const tdUpCost = i => i < TD_BATTLE.upgradeCost.length ? TD_BATTLE.upgradeCost[i] : TD_BATTLE.upgradeCost.at(-1) * 1.4 ** (i - TD_BATTLE.upgradeCost.length + 1);
const tdUpMult = i => i < TD_BATTLE.upgradeMult.length ? TD_BATTLE.upgradeMult[i] : TD_BATTLE.upgradeMult.at(-1) + 0.5 * (i - TD_BATTLE.upgradeMult.length + 1);
const TD_UP_INF = 999;
// Mons idle de 100 onades (com l'autoescola: no es perd mai el progrés). Les distraccions no donen maná: es guanya en passar
// cada onada (waveMana: base + per onada, ×(1 + 8 % per nivell de Concentració)). Si una onada es perd, es torna a fer tal com
// havia començat (criatures, maná). Cada 10 onades, una distracció gegant; els caps amb nom ixen a la 30 i a la 50 (cadascun
// sol), a la 70 junts i a la 100 junts i gegants. A partir de la 50: ×4, el mapa s'amplia i s'obri el món següent; fins a la
// 100, més saber.
const TD_IDLE = {
  waves: 100, waveMana: [30, 1.2], waveHp: 0.11, waveHp2: 0.0006, countGrow: 0.04, bossLives: 10, giantEvery: 10, giant: { size: 1.7, hp: 10, lives: 10, saber: 8 },
  bossWaves: { 30: [0], 50: [1], 70: [0, 1], 100: [0, 1] }, bigBoss: { size: 1.25, hp: 2 }, // a la 100, els caps encara més grans
  bossScrolls: { 30: 3, 50: 4, 70: 5, 100: 8 },    // pergamins de cada camp la primera vegada que cauen (per món i onada)
  fastAt: 50, extAt: 50, openAt: 50, lateSaber: 1.5, offlineMax: 2 * 3600, offlineBoost: 4,
};

// Mons. path: punts del camí (del començament al cristall). slots: buits on es posen les criatures.
// Al bosc, les mateixes distraccions (mateix nom, mateix truc) es disfressen de coses del bosc: look (què pareixen),
// lore propi. Els dibuixos, a TD_FOREST_ENEMY_ART (js/td/art.js).
const TD_FOREST_ENEMIES = {
  notificacio:    { look: "Cuc de llum",
                    lore: "Parpelleja com la llumeta del mòbil: una vegada, dues, i ja l'estàs mirant. Al bosc no venen soles, venen a eixams, i a la nit el sender pareix un grup de WhatsApp." },
  procrastinacio: { look: "Caragol",
                    lore: "Porta la casa a coll i no té cap pressa: tot ho deixa per a demà, i si el toques es tanca dins la closca. Lent però duríssim; la baba que deixa és la llista de coses pendents." },
  son:            { look: "Rosella",
                    lore: "Una flor roja preciosa que fa badallar només de mirar-la. Quan se sacseja, el pol·len adorm la criatura més pròxima: «cinc minutets i continue»." },
  scroll:         { look: "Brot de falguera",
                    lore: "Una espiral que es desenrotlla i mai s'acaba: quan creus que ja està, en trau una altra. Si la talles, en naixen dos brots menuts que continuen baixant pel sender." },
  scrollet:       { look: "Brot menut" },
  meme:           { look: "Camaleó",
                    lore: "Es posa del color de les branques i no el veus fins que és massa tard. Quan l'enxampes, ja t'ha robat mitja vesprada rient-te'n amb la llengua fora." },
  series:         { look: "Corro de bolets",
                    lore: "Un bolet darrere l'altre, en rogle, com els capítols d'una temporada. Per davall de terra, el micel·li alimenta les distraccions que té a prop: sempre en naix un més." },
  pestanyes:      { look: "Formiga reina",
                    lore: "Grossa i lenta, amb l'abdomen ple: mentre camina pel sender va deixant formigues obreres darrere seu, i cada una s'emporta una molleta del teu temps." },
  pestanyeta:     { look: "Formiga" },
  algoritme:      { look: "Papallona irisada",
                    lore: "Les ales li canvien de color segons com li dona la llum: ara blava, ara roja, ara verda. Cada color la fa feble a una cosa i forta contra una altra; mira quin porta abans de pegar." },
  reels:          { look: "Cranc de riu",
                    lore: "Un cranc americà que no para de multiplicar-se pel riu. La closca li aguanta els primers colps; quan se li trenca, fuig corrent de costat cap a l'aigua." },
  deadline:       { look: "La riuada",
                    lore: "Comença com un rierol que baixa tranquil i acaba portant-se'n tot: com més s'acosta, més aigua i més força. Si arriba a dalt, no hi ha qui l'aturi." },
  videojoc:       { look: "Llebre",
                    lore: "Corre per la cendra fent salts llarguíssims: ara la veus allà, ara ja és molt més avant. No para quieta ni un moment." },
  ransomware:     { look: "La processionària",
                    lore: "Una filera d'erugues que baixa del pi. Teixix un niu de seda damunt d'una criatura i la deixa embolicada fins que li fas prou mal a la filera." },
  spam:           { look: "Estornell",
                    lore: "Un sol estornell és un ocellet de res. Però a l'hivern arriben a milers, fent dibuixos al cel, i quan baixen tots alhora no deixen ni una oliva." },
  forkbomb:       { look: "La plaga",
                    lore: "Un escarabat perforador que fa galeries per davall de l'escorça. Quan el ferixes, ix un altre del forat; i d'aquell, un altre. Com més tardes, més arbres." },
  rumor:          { look: "Escarabat piloter",
                    lore: "Fa rodar la seua bola de fems duna avall i no para. On passa, totes les altres bestioles corren darrere d'ell, com si sabera alguna cosa que elles no saben." },
  tribunal:       { look: "La Tempesta",
                    lore: "Vent, pluja i llamp: tres núvols que avancen junts damunt de les dunes. Cadascun s'apaga amb una cosa diferent; si només en pares un, els altres dos et passen per damunt." },
  diumenge:       { look: "Llop de la lluna",
                    lore: "Ix quan es fa fosc el diumenge i udola a la lluna: els deures que no has fet, l'examen de dilluns… Quan udola, tot el bosc arranca a córrer." },
};
// Acte 2, l'Abisme: les distraccions de sempre que continuen, amb una altra pell a cada sala (mateix nom i truc).
// Cada món de l'Abisme, a més, en porta de noves (interf, bossa…). Dibuixos a TD_ABYSS_ENEMY_ART (js/td/art.js).
const TD_ABYSS_ENEMIES = {
  abi: {
    notificacio:    { look: "Ping", lore: "Un peix llanterna que parpelleja com la llumeta del router: verd, verd, verd… i ja l'estàs mirant. Al fons de l'Abisme no hi ha cobertura, però els pings arriben igual, i mai venen sols." },
    procrastinacio: { look: "Spinner de càrrega", lore: "Un nàutil amb la closca feta de la roda de «carregant…». Gira i gira i no acaba mai de carregar: ja ho farà demà. Duríssim, perquè no hi ha res a fer fins que acabe." },
    scroll:         { look: "Medusa de pop-ups", lore: "Una medusa que és una finestra emergent. Quan la tanques, en trau dues de menudes que continuen baixant amb els tentacles penjant." },
    scrollet:       { look: "Pop-up menut" },
  },
  abf: {
    notificacio:    { look: "Microplàstic", lore: "Trossets de plàstic de colors que la corrent porta a eixams. Són tan menuts que no pareixen res, i n'hi ha a milers." },
    procrastinacio: { look: "Pneumàtic", lore: "Una roda vella que algú va tirar a la mar fa anys i que encara roda pel fons, a poc a poc, amb les algues damunt. No hi ha qui la desfaça: tardarà segles." },
    scroll:         { look: "Anelles de llauna", lore: "Les sis anelles de plàstic d'un paquet de llaunes. Si en tallas una, se'n separen dues parelles que continuen surant." },
    scrollet:       { look: "Anella" },
  },
};
const tdEnemySkin = id => { if (typeof tdRoom === "undefined") return null; const a = TD_ABYSS_ENEMIES[tdRoom]?.[id]; if (a) return a;
  return tdBase(tdRoom) === "forestal" && !TD_MODE_BASE[tdRoom] ? TD_FOREST_ENEMIES[id] : null; };
const tdEnemy = id => { const k = tdEnemySkin(id); return k ? { ...TD_ENEMIES[id], ...k } : TD_ENEMIES[id]; };

const TD_WORLDS = [
  {
    id: 1, mode: "informatic", name: "Biblioteca Arcana", layout: "Serp",
    path: [[-60, 150], [1300, 150], [1300, 430], [300, 430], [300, 710], [1460, 710]],
    slots: [[420, 290], [720, 290], [1020, 290], [1450, 290], [160, 570], [600, 570], [900, 570], [1200, 570], [760, 840], [1120, 840]],
    crystal: [1500, 710], student: [110, 790],
    // a partir de l'onada 50 el mapa s'amplia: les distraccions entren per baix a l'esquerra i pugen per una columna nova
    ext: { pre: [[-360, 960], [-160, 960], [-160, 150]], slots: [[-290, 330], [-290, 690], [-40, 300], [-40, 560]], view: [-400, -100, 2020, 1136] },
    // onades: [enemic, quantitat, interval en s] (en ordre)
    waves: [
      [["notificacio", 8, 0.9]],
      [["notificacio", 10, 0.8], ["procrastinacio", 2, 2.2]],
      [["notificacio", 6, 0.8], ["son", 4, 1.6]],
      [["scroll", 6, 1.3], ["notificacio", 6, 0.7]],
      [["notificacio", 6, 0.8], ["series", 1, 1], ["procrastinacio", 3, 2]],
      [["meme", 8, 1.1], ["son", 3, 1.6]],
      [["procrastinacio", 5, 1.8], ["scroll", 6, 1], ["notificacio", 10, 0.5]],
      [["son", 6, 1.2], ["meme", 6, 1], ["procrastinacio", 4, 1.6]],
      [["scroll", 10, 0.8], ["meme", 8, 0.8], ["procrastinacio", 6, 1.4]],
      [["notificacio", 12, 0.5], ["diumenge", 1, 1], ["son", 5, 1.4], ["procrastinacio", 5, 1.5]],
    ],
  },
  {
    // Món 2: el camí es partix en dos i torna a ajuntar-se abans del cristall; les distraccions es reparteixen
    id: 2, mode: "informatic", name: "Laboratori de Circuits", layout: "Bifurcació", hp: 1.25, mana: 80, needs: 1, // dos camins: més maná per a començar
    paths: [
      [[-60, 450], [300, 450], [300, 170], [1050, 170], [1050, 450], [1460, 450]],
      [[-60, 450], [300, 450], [300, 730], [1050, 730], [1050, 450], [1460, 450]],
    ],
    slots: [[160, 300], [160, 600], [500, 330], [820, 330], [500, 570], [820, 570], [660, 450], [1220, 300], [1220, 600], [1380, 640]],
    crystal: [1500, 450], student: [110, 800],
    ext: { pre: [[-360, 960], [-160, 960], [-160, 450]], slots: [[-290, 290], [-290, 650], [-40, 290], [-40, 640]], view: [-400, -100, 2020, 1136] },
    waves: [
      [["notificacio", 10, 0.7]],
      [["notificacio", 8, 0.6], ["pestanyes", 2, 3]],
      [["procrastinacio", 4, 1.8], ["son", 4, 1.4]],
      [["pestanyes", 3, 2.4], ["scroll", 6, 1]],
      [["meme", 8, 0.9], ["series", 1, 1], ["pestanyes", 3, 2]],
      [["pestanyes", 4, 2], ["procrastinacio", 5, 1.5], ["notificacio", 10, 0.4]],
      [["son", 6, 1], ["scroll", 8, 0.8], ["pestanyes", 3, 2]],
      [["meme", 10, 0.7], ["procrastinacio", 6, 1.3], ["pestanyes", 4, 1.8]],
      [["series", 1, 1], ["pestanyes", 4, 1.6], ["scroll", 10, 0.7]],
      [["notificacio", 14, 0.4], ["algoritme", 1, 1], ["pestanyes", 4, 1.6], ["procrastinacio", 6, 1.3]],
    ],
  },
  {
    // Món 3: la sala de servidors. El camí fa ziga-zaga entre les files de racks (columnes amunt i avall)
    id: 3, mode: "informatic", name: "Sala de Servidors", layout: "Ziga-zaga", hp: 1.45, mana: 60, needs: 2,
    path: [[-60, 140], [260, 140], [260, 780], [620, 780], [620, 140], [980, 140], [980, 780], [1340, 780], [1340, 450], [1460, 450]],
    slots: [[110, 460], [440, 300], [440, 620], [800, 300], [800, 620], [1160, 300], [1160, 620], [1470, 640], [1470, 260], [110, 280]],
    crystal: [1500, 450], student: [110, 790],
    ext: { pre: [[-360, 960], [-160, 960], [-160, 140]], slots: [[-290, 330], [-290, 690], [-40, 330], [-40, 620]], view: [-400, -100, 2020, 1136] },
    waves: [
      [["notificacio", 10, 0.7], ["reels", 2, 2.4]],
      [["reels", 5, 1.6], ["procrastinacio", 3, 2]],
      [["son", 5, 1.3], ["reels", 4, 1.6]],
      [["scroll", 8, 0.9], ["reels", 4, 1.4]],
      [["meme", 8, 0.9], ["algoritme", 1, 1], ["reels", 4, 1.5]],
      [["pestanyes", 4, 2], ["reels", 6, 1.2], ["notificacio", 12, 0.4]],
      [["procrastinacio", 6, 1.3], ["reels", 6, 1.1], ["son", 6, 1]],
      [["reels", 10, 0.9], ["meme", 8, 0.8]],
      [["pestanyes", 5, 1.6], ["scroll", 10, 0.7], ["reels", 6, 1]],
      [["notificacio", 14, 0.4], ["deadline", 1, 1], ["reels", 8, 1], ["procrastinacio", 6, 1.2]],
    ],
  },
  {
    // Món 4: el núvol. Dos camins que entren per llocs diferents (dalt i baix) i s'ajunten abans del cristall
    id: 4, mode: "informatic", name: "El Núvol", layout: "Doble entrada", hp: 1.3, mana: 170, needs: 3,
    paths: [
      [[-60, 150], [700, 150], [700, 450], [1180, 450], [1180, 700], [1460, 700]],
      [[-60, 760], [460, 760], [460, 450], [700, 450], [1180, 450], [1180, 700], [1460, 700]],
    ],
    slots: [[100, 450], [300, 300], [300, 600], [580, 300], [580, 600], [860, 300], [860, 600], [1040, 300], [1040, 600], [1320, 850]],
    crystal: [1500, 700], student: [1450, 180],
    // a la 50, cada camí s'allarga per fora (el de dalt baixa del cel; el de baix ve de més avall)
    ext: { pres: [[[-360, -60], [-160, -60], [-160, 150]], [[-360, 1000], [-160, 1000], [-160, 760]]], slots: [[-290, 330], [-290, 620], [-40, 330], [-40, 600]], view: [-400, -100, 2020, 1136] },
    waves: [
      [["notificacio", 12, 0.6], ["videojoc", 2, 2]],
      [["videojoc", 5, 1.5], ["reels", 3, 1.6]],
      [["procrastinacio", 4, 1.6], ["videojoc", 4, 1.4]],
      [["scroll", 8, 0.8], ["videojoc", 5, 1.2]],
      [["meme", 8, 0.8], ["deadline", 1, 1], ["videojoc", 4, 1.3]],
      [["pestanyes", 4, 1.8], ["videojoc", 6, 1.1], ["reels", 4, 1.2]],
      [["son", 6, 1], ["videojoc", 6, 1], ["procrastinacio", 6, 1.2]],
      [["videojoc", 10, 0.8], ["meme", 8, 0.7]],
      [["reels", 6, 1], ["scroll", 10, 0.6], ["videojoc", 6, 0.9]],
      [["notificacio", 16, 0.35], ["ransomware", 1, 1], ["videojoc", 8, 0.9], ["pestanyes", 4, 1.5]],
    ],
  },
  {
    // Món 5: el servidor abissal, al fons del mar. Un camí en espiral cap a dins: el cristall és al mig, i molts buits
    // queden entre dues o tres voltes (premia triar bé on posar les criatures d'àrea i el Contrafoc)
    id: 5, mode: "informatic", name: "Servidor Abissal", layout: "Espiral", hp: 2.4, mana: 200, needs: 4,
    path: [[-60, 110], [1480, 110], [1480, 790], [140, 790], [140, 290], [1300, 290], [1300, 610], [340, 610], [340, 450], [730, 450]],
    slots: [[400, 180], [800, 180], [1200, 180], [240, 520], [1390, 430], [520, 680], [1000, 680], [560, 350], [1000, 420], [520, 510]],
    crystal: [800, 450], student: [1170, 362], // l'estudiant, dins de l'espiral, a la dreta del cristall
    // a la 50, el camí ve de més lluny: baixa per l'esquerra des de dalt
    ext: { pre: [[-360, 960], [-160, 960], [-160, 110]], slots: [[-290, 330], [-290, 690], [-40, 300], [-40, 560]], view: [-400, -100, 2020, 1136] },
    waves: [
      [["spam", 8, 0.25], ["notificacio", 8, 0.6]],
      [["spam", 10, 0.22], ["videojoc", 3, 1.6]],
      [["procrastinacio", 4, 1.6], ["spam", 10, 0.22]],
      [["reels", 4, 1.4], ["spam", 12, 0.2]],
      [["meme", 6, 0.9], ["spam", 12, 0.2], ["scroll", 6, 0.8]],
      [["pestanyes", 4, 1.8], ["spam", 14, 0.2]],
      [["son", 6, 1], ["spam", 14, 0.18], ["videojoc", 4, 1.3]],
      [["spam", 16, 0.18], ["reels", 6, 1]],
      [["scroll", 8, 0.7], ["spam", 16, 0.18], ["procrastinacio", 4, 1.3]],
      [["notificacio", 14, 0.35], ["forkbomb", 1, 1], ["spam", 16, 0.18], ["videojoc", 6, 1]],
    ],
  },
  {
    // Món 6: la defensa del TFG. Cinc traçats (layouts; els que tenen diverses entrades són una llista de camins): cada 10
    // onades el camí canvia a un altre a l'atzar (el tribunal mou les taules; a les dunes, el vent mou l'arena). Els buits
    // valen per a tots. El traçat de cada moment es guarda amb l'onada (snap.layout)
    id: 6, mode: "informatic", name: "La Defensa del TFG", layout: "El camí canvia", hp: 2.6, mana: 220, needs: 5,
    layouts: [
      [[-60, 150], [1300, 150], [1300, 450], [300, 450], [300, 760], [1450, 760]],
      [[[-60, 150], [760, 150], [760, 450], [1440, 450], [1440, 720]], [[-60, 760], [520, 760], [520, 450], [760, 450], [1440, 450], [1440, 720]]],
      [[-60, 150], [520, 150], [520, 760], [1000, 760], [1000, 300], [1440, 300], [1440, 720]],
      [[[-60, 150], [1020, 150], [1020, 760], [1450, 760]], [[-60, 450], [1020, 450], [1020, 760], [1450, 760]], [[-60, 760], [1450, 760]]],
      [[-60, 150], [265, 150], [265, 760], [760, 760], [760, 150], [1440, 150], [1440, 720]],
    ],
    path: [[-60, 150], [1300, 150], [1300, 450], [300, 450], [300, 760], [1450, 760]],
    slots: [[150, 300], [150, 600], [380, 300], [410, 620], [640, 300], [640, 600], [880, 300], [880, 600], [1220, 600], [1300, 880]],
    crystal: [1500, 760], student: [1530, 60],
    ext: { pre: [[-360, 960], [-160, 960], [-160, 150]], slots: [[-290, 330], [-290, 690], [-40, 330], [-40, 560]], view: [-400, -100, 2020, 1136] },
    waves: [
      [["notificacio", 10, 0.5], ["rumor", 2, 2]],
      [["rumor", 3, 1.6], ["spam", 10, 0.2]],
      [["procrastinacio", 4, 1.5], ["rumor", 3, 1.4]],
      [["reels", 4, 1.3], ["rumor", 4, 1.3]],
      [["meme", 6, 0.9], ["rumor", 3, 1.2], ["scroll", 6, 0.8]],
      [["pestanyes", 4, 1.7], ["rumor", 4, 1.2], ["videojoc", 3, 1.4]],
      [["son", 6, 1], ["rumor", 4, 1.1], ["spam", 12, 0.2]],
      [["rumor", 6, 1], ["reels", 6, 1]],
      [["scroll", 8, 0.7], ["rumor", 5, 1], ["procrastinacio", 4, 1.3]],
      [["notificacio", 14, 0.35], ["tribunal", 1, 1], ["rumor", 6, 1], ["videojoc", 6, 1]],
    ],
  },
];
// Mons del bosc: el primer té el mateix traçat i les mateixes onades que la Biblioteca, però és un sender entre arrels
// (fons a tdbBackground). Les distraccions són les mateixes, dibuixades com a coses del bosc (TD_FOREST_ENEMIES).
TD_WORLDS.push(
  { ...TD_WORLDS[0], id: 101, mode: "forestal", name: "Sendera de les Arrels" },
  { ...TD_WORLDS[1], id: 102, mode: "forestal", name: "La Pineda", needs: 101, hp: 1.15 }, // al bosc hi ha més criatures físiques, que les formigues resistixen
  { ...TD_WORLDS[2], id: 103, mode: "forestal", name: "El Riu", needs: 102, hp: 1.35, river: true }, // el mateix ziga-zaga, entre l'aigua i els ponts
  { ...TD_WORLDS[3], id: 104, mode: "forestal", name: "La Muntanya Cremada", needs: 103, hp: 1.25, burnt: true }, // els dos camins entre troncs cremats i brases


  { ...TD_WORLDS[4], id: 105, mode: "forestal", name: "El Cor del Bosc", needs: 104, hp: 2.2, heart: true }, // la mateixa espiral cap al cor de l'arbre més vell, entre arrels que brillen
  { ...TD_WORLDS[5], id: 106, mode: "forestal", name: "Les Dunes", needs: 105, hp: 2.4, dunes: true }, // els mateixos dos traçats, entre dunes que el vent mou
);
// ---- Acte 2 · Abisme, món 1: Corrents (201 Informàtica, 301 Forestal). currents: [d0, d1, k] trams del camí on les
// distraccions van k vegades més ràpid (k > 1, a favor) o més lentes (k < 1, en contra); es veuen fletxes a l'aigua
TD_WORLDS.push(
  { id: 201, mode: "abi", name: "Corrents del Silenci", layout: "Corrents", hp: 1, mana: 0, abyss: true,
    // el mateix traçat per a les dues sales (només canvia el fons): entra per l'esquerra, puja a la cresta, baixa en
    // diagonal i acaba en un ganxo fins al cristall
    path: [[-60, 470], [260, 170], [720, 170], [980, 720], [1420, 720], [1420, 300], [1180, 300]],
    currents: [[0, 430, 1.6], [920, 1500, 0.55], [1960, 2360, 1.6]],
    slots: [[300, 340], [560, 300], [130, 600], [690, 430], [1090, 590], [1240, 460], [1240, 850], [860, 840], [1300, 600], [1200, 150]],
    crystal: [1140, 300], student: [110, 800],
    ext: { pre: [[-360, 960], [-160, 960], [-160, 470]], slots: [[-290, 330], [-290, 690], [-40, 300], [-40, 620]], view: [-400, -100, 2020, 1136] },
    waves: [
      [["interf", 8, 0.9]],
      [["interf", 10, 0.8], ["procrastinacio", 2, 2.2]],
      [["interf", 8, 0.7], ["scroll", 4, 1.4]],
      [["notificacio", 10, 0.6], ["interf", 6, 0.8]],
      [["interf", 8, 0.8], ["cabletrencat", 1, 1], ["procrastinacio", 3, 2]],
      [["scroll", 8, 1], ["interf", 8, 0.7]],
      [["procrastinacio", 5, 1.6], ["interf", 12, 0.5]],
      [["interf", 10, 0.6], ["scroll", 6, 0.9], ["procrastinacio", 4, 1.6]],
      [["notificacio", 14, 0.4], ["interf", 10, 0.6], ["procrastinacio", 6, 1.4]],
      [["interf", 14, 0.5], ["murena", 1, 1], ["scroll", 6, 1], ["procrastinacio", 5, 1.5]],
    ],
  },
);
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 201), id: 301, mode: "abf", name: "Corrents de la Marea Negra", // mateix traçat, un altre fons
  waves: TD_WORLDS.find(w => w.id === 201).waves.map(w => w.map(([t, n, g]) => [{ interf: "bossa", cabletrencat: "tacaoli", murena: "xarxafantasma" }[t] || t, n, g])) });
// ---- Acte 2 · la Metròpoli, món 1: la Cinta transportadora (401 Informàtica, 501 Forestal). Els trams de cinta
// (currents, com les corrents de l'Abisme) porten les distraccions més ràpid; es dibuixen com cintes amb rodets.
// Els enemics són els mateixos a les dues sales (a la Metròpoli no canvien de pell)
TD_WORLDS.push(
  { id: 401, mode: "mti", name: "La Cinta de l'Obsolescència", layout: "Cinta", hp: 0.3, mana: 0, metro: true,
    // entra per baix a l'esquerra, puja, travessa per dalt, baixa, torna a la dreta i puja fins al cristall
    path: [[-60, 760], [480, 760], [480, 220], [1000, 220], [1000, 620], [1380, 620], [1380, 200]],
    currents: [[80, 470, 1.7], [1130, 1540, 1.7], [2040, 2350, 1.7]],
    slots: [[300, 600], [300, 400], [660, 420], [760, 620], [800, 80], [1180, 420], [1180, 800], [1200, 140], [1540, 420], [660, 900]],
    crystal: [1380, 195], student: [110, 470],
    ext: { pre: [[-360, 300], [-160, 300], [-160, 760]], slots: [[-290, 480], [-290, 700], [-40, 560], [-40, 400]], view: [-400, -100, 2020, 1136] },
    waves: [
      [["notificacio", 8, 0.9]],
      [["notificacio", 8, 0.8], ["bateria", 3, 1.6]],
      [["bateria", 6, 1.1], ["scroll", 3, 1.4]],
      [["notificacio", 10, 0.6], ["procrastinacio", 3, 2]],
      [["bateria", 6, 0.9], ["tamagotchi", 1, 1], ["notificacio", 6, 0.8]],
      [["scroll", 6, 1], ["bateria", 8, 0.8]],
      [["procrastinacio", 5, 1.6], ["notificacio", 12, 0.5]],
      [["bateria", 10, 0.6], ["scroll", 6, 0.9], ["procrastinacio", 3, 1.8]],
      [["notificacio", 14, 0.4], ["bateria", 10, 0.6], ["procrastinacio", 5, 1.4]],
      [["bateria", 12, 0.5], ["televisor", 1, 1], ["scroll", 6, 1], ["procrastinacio", 5, 1.5]],
    ],
  },
);
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 401), id: 501, mode: "mtf", name: "La Cinta de la Ferralla" }); // mateix traçat i enemics, un altre fons
// ---- Metròpoli, món 2: els Semàfors (402 Informàtica, 502 Forestal; 14/12). lights: [d, cada, roig] (11-metro-mons.js)
TD_WORLDS.push(
  { id: 402, mode: "mti", name: "Els Semàfors del Centre", layout: "Semàfors", needs: 401, hp: 0.8, mana: 140, metro: true,
    // (14/12) més gran (vista de 2200) i amb dues entrades; els buits, lluny de tots els camins
    view: [-300, -150, 2200, 1238],
    paths: [[[-360, 250], [400, 250], [400, 650], [1000, 650], [1000, 350], [1500, 350], [1500, 820], [1820, 820]], [[1250, -210], [1250, 120], [700, 120], [700, 350], [1000, 350], [1500, 350], [1500, 820], [1820, 820]]],
    lights: [[400, 450, 7, 2.6], [1000, 500, 8, 3], [1250, 20, 7, 2.6], [1500, 600, 8, 3]], // (14/12) [x, y, cada, roig]: punts dels camins
    slots: [[1650, 630], [1350, 550], [1290, 230], [870, 470], [1190, 470], [590, 470], [1630, 450], [1610, 950], [1370, 730], [1470, 230], [570, 290], [1070, -30], [270, 450], [1430, 930], [850, 770]],
    crystal: [1820, 815], student: [-170, 960],
    waves: [
      [["notificacio", 10, 0.8]],
      [["patinet", 6, 0.9], ["notificacio", 6, 0.8]],
      [["bateria", 6, 1], ["patinet", 4, 1.2]],
      [["scroll", 6, 1], ["patinet", 8, 0.6]],
      [["patinet", 8, 0.7], ["embus", 1, 1], ["notificacio", 8, 0.7]],
      [["bateria", 8, 0.8], ["procrastinacio", 3, 2]],
      [["patinet", 12, 0.5], ["scroll", 6, 0.9]],
      [["bateria", 10, 0.6], ["patinet", 8, 0.6], ["procrastinacio", 4, 1.6]],
      [["notificacio", 14, 0.4], ["patinet", 10, 0.5], ["procrastinacio", 5, 1.4]],
      [["patinet", 12, 0.5], ["repartidor", 1, 1], ["bateria", 8, 0.7], ["procrastinacio", 5, 1.5]],
    ],
  },
);
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 402), id: 502, mode: "mtf", name: "Els Semàfors del Parc", needs: 501 });
// ---- Metròpoli, món 3: els Hologrames (403 Informàtica, 503 Forestal; 14/12). holos: [d, cada] (11-metro-mons.js)
TD_WORLDS.push(
  { id: 403, mode: "mti", name: "L'Avinguda dels Hologrames", layout: "Hologrames", needs: 402, hp: 0.88, mana: 200, metro: true,
    // (14/12) més gran (vista de 2200) i amb dues entrades; els buits, lluny de tots els camins
    view: [-300, -150, 2200, 1238],
    paths: [[[-360, 120], [450, 120], [450, 520], [80, 520], [80, 900], [880, 900], [880, 470], [1320, 470], [1320, 830], [1820, 830]], [[1960, -210], [1600, 150], [1120, 150], [880, 470], [1320, 470], [1320, 830], [1820, 830]]],
    holos: [[250, 120, 9], [300, 520, 10], [500, 900, 9], [1350, 150, 10], [1320, 650, 11]], // (14/12) [x, y, cada]: punts dels camins
    slots: [[1090, 590], [1130, 350], [1510, 670], [1310, 310], [250, 710], [290, 330], [1530, 950], [1190, 750], [1350, 950], [870, 290], [750, 670], [1690, 710], [1450, 490], [1710, 950], [750, 470]],
    crystal: [1820, 825], student: [-170, 700],
    waves: [
      [["notificacio", 10, 0.8]],
      [["popup", 6, 1], ["notificacio", 6, 0.8]],
      [["patinet", 6, 0.9], ["popup", 4, 1.2]],
      [["scroll", 6, 1], ["popup", 8, 0.7]],
      [["popup", 8, 0.8], ["recomanador", 1, 1], ["bateria", 6, 0.8]],
      [["bateria", 8, 0.8], ["procrastinacio", 3, 2]],
      [["popup", 10, 0.6], ["patinet", 6, 0.7]],
      [["bateria", 10, 0.6], ["popup", 8, 0.6], ["procrastinacio", 4, 1.6]],
      [["notificacio", 14, 0.4], ["popup", 10, 0.5], ["procrastinacio", 5, 1.4]],
      [["popup", 12, 0.5], ["influencer", 1, 1], ["bateria", 8, 0.7], ["procrastinacio", 5, 1.5]],
    ],
  },
);
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 403), id: 503, mode: "mtf", name: "El Passeig dels Hologrames", needs: 502 });
// ---- Metròpoli, món 4: la Ferralla que es reconstruïx (404 Informàtica, 504 Forestal; 14/12). scrap (11-metro-mons.js)
TD_WORLDS.push(
  { id: 404, mode: "mti", name: "El Desballestament", layout: "Ferralla", needs: 403, hp: 0.92, mana: 200, metro: true,
    // (14/12) més gran (vista de 2200) i amb dues entrades; els buits, lluny de tots els camins
    view: [-300, -150, 2200, 1238],
    paths: [[[-360, 90], [600, 90], [600, 450], [1100, 450], [1100, 140], [1560, 140], [1560, 700], [1820, 700]], [[-360, 960], [300, 960], [700, 750], [1100, 750], [1100, 450], [1100, 140], [1560, 140], [1560, 700], [1820, 700]]],
    scrap: { dur: 4, k: 0.35 },
    slots: [[1330, 270], [1690, 490], [950, 570], [970, 290], [1690, 310], [1430, 550], [1410, 10], [1230, 10], [1230, 430], [770, 570], [1630, 830], [790, 290], [470, 290], [1690, 130], [1450, 750]],
    crystal: [1820, 695], student: [1650, 1000],
    waves: [
      [["notificacio", 10, 0.8]],
      [["robotferralla", 5, 1], ["notificacio", 6, 0.8]],
      [["popup", 5, 1], ["robotferralla", 4, 1.2]],
      [["bateria", 6, 1], ["robotferralla", 6, 0.8]],
      [["robotferralla", 8, 0.8], ["gruaimant", 1, 1], ["patinet", 6, 0.8]],
      [["bateria", 8, 0.8], ["procrastinacio", 3, 2]],
      [["robotferralla", 10, 0.6], ["popup", 5, 0.9]],
      [["bateria", 10, 0.6], ["robotferralla", 8, 0.6], ["procrastinacio", 4, 1.6]],
      [["notificacio", 14, 0.4], ["robotferralla", 10, 0.5], ["procrastinacio", 5, 1.4]],
      [["robotferralla", 12, 0.5], ["golem", 1, 1], ["bateria", 8, 0.7], ["procrastinacio", 5, 1.5]],
    ],
  },
);
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 404), id: 504, mode: "mtf", name: "La Deixalleria del Parc", needs: 503 });
// ---- Metròpoli, món 5: els Apagons (405 Informàtica, 505 Forestal; 14/12). blackout (11-metro-mons.js)
TD_WORLDS.push(
  { id: 405, mode: "mti", name: "El Barri dels Apagons", layout: "Apagons", needs: 404, hp: 1.05, mana: 220, metro: true,
    // (14/12) més gran (vista de 2200) i amb dues entrades; els buits, lluny de tots els camins
    view: [-300, -150, 2200, 1238],
    paths: [[[-360, 190], [1400, 190], [1400, 520], [200, 520], [200, 860], [1820, 860]], [[1760, -210], [1760, 330], [1400, 520], [200, 520], [200, 860], [1820, 860]]],
    blackout: { every: 3, start: 5, dur: 7, repeat: 22, gens: [[340, 360, 240], [1040, 360, 240], [700, 690, 240], [1430, 690, 240]] },
    slots: [[390, 690], [1230, 710], [1050, 710], [870, 710], [690, 710], [1210, 370], [1410, 710], [410, 390], [1030, 390], [850, 390], [670, 390], [230, 390], [1530, 310], [1590, 670], [70, 710]],
    crystal: [1820, 855], student: [-170, 1000],
    waves: [
      [["notificacio", 10, 0.8]],
      [["lladre", 5, 1], ["notificacio", 6, 0.8]],
      [["robotferralla", 5, 1], ["lladre", 4, 1.2]],
      [["popup", 5, 1], ["lladre", 6, 0.8]],
      [["lladre", 8, 0.8], ["subestacio", 1, 1], ["patinet", 6, 0.8]],
      [["bateria", 8, 0.8], ["procrastinacio", 3, 2]],
      [["lladre", 10, 0.6], ["robotferralla", 5, 0.9]],
      [["bateria", 10, 0.6], ["lladre", 8, 0.6], ["procrastinacio", 4, 1.6]],
      [["notificacio", 14, 0.4], ["lladre", 10, 0.5], ["procrastinacio", 5, 1.4]],
      [["lladre", 12, 0.5], ["nitfosca", 1, 1], ["bateria", 8, 0.7], ["procrastinacio", 5, 1.5]],
    ],
  },
);
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 405), id: 505, mode: "mtf", name: "El Parc a les Fosques", needs: 504 });
// ---- Metròpoli, món 6: la Torre central (406 Informàtica, 506 Forestal; 14/12). Totes les mecàniques juntes i quatre
// plantes (layouts + floors: cada 10 onades, la següent; la quarta és el nucli). Tots els traçats van pels carrers
// d'una quadrícula (y 150/450/760, x 400/800/1200) i els buits són dins de les illes, de manera que valen per a tots.
TD_WORLDS.push(
  { id: 406, mode: "mti", name: "La Torre Central", layout: "Torre", needs: 405, hp: 0.85, mana: 260, metro: true, floors: true,
    // (14/12) més gran (vista de 2200) i amb dues entrades; els buits, lluny de tots els camins
    view: [-300, -150, 2200, 1238],
    paths: [[[-360, 100], [1300, 100], [1300, 450], [300, 450], [300, 800], [1820, 800]], [[-360, 450], [300, 450], [300, 800], [1820, 800]]],
    layouts: [
      [[[-360, 100], [1300, 100], [1300, 450], [300, 450], [300, 800], [1820, 800]], [[-360, 450], [300, 450], [300, 800], [1820, 800]]],
      [[[-360, 100], [300, 100], [300, 450], [800, 450], [800, 100], [1300, 100], [1300, 800], [1820, 800]], [[300, 1150], [300, 800], [800, 800], [800, 450], [800, 100], [1300, 100], [1300, 800], [1820, 800]]],
      [[[-360, 100], [300, 100], [300, 800], [800, 800], [800, 450], [1300, 450], [1300, 800], [1820, 800]], [[800, 1150], [800, 800], [800, 450], [1300, 450], [1300, 800], [1820, 800]]],
      [[[-360, 100], [1300, 100], [1300, 450], [800, 450], [800, 800], [1820, 800]], [[300, 1150], [300, 450], [800, 450], [800, 800], [1820, 800]]],
    ],
    lights: [[1300, 275, 8, 2.6], [800, 275, 8, 2.6], [300, 625, 8, 2.6], [1050, 800, 8, 2.6]], holos: [[550, 100, 11], [1050, 450, 11], [550, 800, 11]], scrap: { dur: 4.5, k: 0.3 },
    blackout: { every: 4, start: 6, dur: 6, repeat: 26, gens: [[550, 625, 210], [1050, 275, 210], [1440, 450, 230]] },
    slots: [[50, 275], [50, 625], [50, 975], [460, 275], [640, 275], [460, 625], [640, 625], [460, 975], [640, 975], [960, 275], [1140, 275], [960, 625], [1140, 625], [960, 975], [1140, 975], [1560, 275], [1560, 625]],
    crystal: [1820, 795], student: [-170, 1000],
    waves: [
      [["notificacio", 10, 0.8], ["guardia", 1, 1]],
      [["guardia", 3, 1.6], ["patinet", 6, 0.8]],
      [["popup", 5, 1], ["guardia", 3, 1.4], ["robotferralla", 4, 1]],
      [["lladre", 6, 0.9], ["guardia", 4, 1.2]],
      [["guardia", 4, 1.2], ["ascensor", 1, 1], ["bateria", 6, 0.8]],
      [["robotferralla", 8, 0.8], ["guardia", 3, 1.5], ["procrastinacio", 3, 2]],
      [["patinet", 10, 0.6], ["guardia", 5, 1], ["popup", 5, 0.9]],
      [["lladre", 8, 0.7], ["guardia", 5, 1], ["procrastinacio", 4, 1.6]],
      [["notificacio", 14, 0.4], ["guardia", 6, 0.9], ["robotferralla", 6, 0.8]],
      [["guardia", 6, 0.9], ["nucli", 1, 1], ["bateria", 8, 0.7], ["procrastinacio", 5, 1.5]],
    ],
  },
);
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 406), id: 506, mode: "mtf", name: "La Torre del Parc", needs: 505 });
// ---- Abisme, món 2: Bombolles (202 Informàtica, 302 Forestal). bubbles: [d, cada, encesa] fumaroles al costat del camí
// (a la distància d del camí): cada «cada» segons trauen una columna de bombolles durant «encesa» segons; la distracció
// que hi entra queda surant (parada) uns segons, i si li peguen mentre sura, la bombolla esclata i fa mal al voltant
TD_WORLDS.push(
  { id: 202, mode: "abi", name: "Fumaroles del Silenci", layout: "Bombolles", needs: 201, hp: 1.1, mana: 80, abyss: true,
    // dues U: baixa, puja, baixa i acaba al cristall de la dreta
    path: [[-60, 250], [400, 250], [400, 650], [800, 650], [800, 250], [1180, 250], [1180, 640], [1390, 640]],
    bubbles: [[620, 6, 2.4], [1460, 7, 2.6], [2240, 6.5, 2.4]],
    slots: [[210, 430], [210, 650], [600, 380], [600, 540], [600, 820], [600, 150], [990, 420], [990, 620], [990, 150], [1380, 430]],
    crystal: [1430, 640], student: [110, 830],
    ext: { pre: [[-360, 820], [-160, 820], [-160, 250]], slots: [[-290, 380], [-290, 600], [-40, 420], [-40, 640]], view: [-400, -100, 2020, 1136] }, // a l'onada 50
    waves: [
      [["paquet", 8, 0.9]],
      [["paquet", 10, 0.8], ["procrastinacio", 2, 2.2]],
      [["paquet", 8, 0.7], ["interf", 6, 0.9]],
      [["notificacio", 10, 0.6], ["paquet", 6, 0.8]],
      [["paquet", 8, 0.8], ["router", 1, 1], ["procrastinacio", 3, 2]],
      [["scroll", 8, 1], ["paquet", 8, 0.7]],
      [["procrastinacio", 5, 1.6], ["paquet", 12, 0.5]],
      [["paquet", 10, 0.6], ["interf", 8, 0.7], ["procrastinacio", 4, 1.6]],
      [["notificacio", 14, 0.4], ["paquet", 10, 0.6], ["procrastinacio", 6, 1.4]],
      [["paquet", 14, 0.5], ["fumarolasil", 1, 1], ["scroll", 6, 1], ["procrastinacio", 5, 1.5]],
    ],
  },
);
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 202), id: 302, mode: "abf", name: "Les Bombolles de la Marea", needs: 301,
  waves: TD_WORLDS.find(w => w.id === 202).waves.map(w => w.map(([t, n, g]) => t === "paquet" ? ["llauna", Math.ceil(n / 2), g * 1.6] : [{ interf: "bossa", router: "bombona", fumarolasil: "illa" }[t] || t, n, g])) }); // (la llauna es partix en dues: en ixen la meitat)
// ---- Abisme, món 3: Foscor (203 Informàtica, 303 Forestal). Quasi tot el camí és a fosques (TD_DARK_PLAN[3]); hi ha
// taques de bioluminescència que s'encenen i s'apaguen (glows: [fracció del camí, radi, cada, encesa, desfasament])
TD_WORLDS.push(
  { id: 203, mode: "abi", name: "La Fosa fosca", layout: "Foscor", needs: 202, hp: 1.2, mana: 120, abyss: true,
    // un ziga-zaga ample de dalt a baix
    path: [[-60, 170], [1240, 170], [1240, 470], [360, 470], [360, 760], [1440, 760]],
    glows: [[0.26, 130, 7, 4, 0], [0.38, 130, 6, 3.5, 2], [0.66, 130, 7, 4, 4], [0.8, 130, 6, 3.5, 1]],
    slots: [[140, 320], [320, 320], [660, 320], [1000, 320], [1400, 320], [180, 620], [620, 620], [960, 620], [1300, 620]],
    crystal: [1480, 760], student: [110, 830],
    ext: { pre: [[-360, 600], [-160, 600], [-160, 170]], slots: [[-290, 400], [-290, 780], [-40, 330], [-40, 520]], view: [-400, -100, 2020, 1136] }, // a l'onada 50
    waves: [
      [["senyal", 8, 0.9]],
      [["senyal", 10, 0.8], ["procrastinacio", 2, 2.2]],
      [["senyal", 8, 0.7], ["paquet", 5, 0.9]],
      [["notificacio", 10, 0.6], ["senyal", 6, 0.8]],
      [["senyal", 8, 0.8], ["apagada", 1, 1], ["procrastinacio", 3, 2]],
      [["scroll", 8, 1], ["senyal", 8, 0.7]],
      [["procrastinacio", 5, 1.6], ["senyal", 12, 0.5]],
      [["senyal", 10, 0.6], ["interf", 8, 0.7], ["procrastinacio", 4, 1.6]],
      [["notificacio", 14, 0.4], ["senyal", 10, 0.6], ["paquet", 6, 1]],
      [["senyal", 14, 0.5], ["rap", 1, 1], ["scroll", 6, 1], ["procrastinacio", 5, 1.5]],
    ],
  },
);
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 203), id: 303, mode: "abf", name: "La Fosa de la Marea Negra", needs: 302,
  waves: TD_WORLDS.find(w => w.id === 203).waves.map(w => w.map(([t, n, g]) => t === "senyal" ? ["cuc", Math.ceil(n / 2), g * 1.6] : t === "paquet" ? ["llauna", Math.ceil(n / 2), g * 1.6] : [{ interf: "bossa", apagada: "mareanegra", rap: "calamar" }[t] || t, n, g])) }); // (el cuc amaga les del voltant: en ixen menys)
// ---- Abisme, món 4: la Marea (204 Informàtica, 304 Forestal; 08/12). Escalons de roca en ziga-zaga de dalt a baix. Cada
// tide.every onades la marea puja o baixa (tdbTide): amb la marea alta, els buits de baix (tide.low) queden sota l'aigua i
// les criatures que hi ha disparen a tide.slow del ritme, llevat de les d'aigua (i, a Informàtica, de buit); els buits
// d'arena (tide.sand) només es poden fer servir amb la marea baixa (amb l'alta també queden sota l'aigua).
TD_WORLDS.push(
  { id: 204, mode: "abi", name: "Els Escalons de la Marea", layout: "Marea", needs: 203, hp: 1.3, mana: 150, abyss: true,
    path: [[-60, 140], [1320, 140], [1320, 350], [280, 350], [280, 560], [1320, 560], [1320, 770], [1500, 770]],
    slots: [[160, 250], [560, 245], [960, 245], [560, 455], [960, 455], [1440, 455], [520, 665], [900, 665], [140, 665], [700, 862], [1110, 862]],
    tide: { every: 3, waterY: 610, low: [6, 7, 8], sand: [9, 10], slow: 0.55, steps: [300, 510, 720] }, // (steps: les vores dels escalons de roca)
    crystal: [1540, 770], student: [110, 830],
    ext: { pre: [[-360, 560], [-160, 560], [-160, 140]], slots: [[-290, 350], [-290, 720], [-40, 260], [-40, 460]], view: [-400, -100, 2020, 1136] }, // a l'onada 50
    waves: [
      [["ermita", 8, 0.9]],
      [["ermita", 10, 0.8], ["procrastinacio", 2, 2.2]],
      [["ermita", 8, 0.7], ["senyal", 6, 0.9]],
      [["notificacio", 10, 0.6], ["ermita", 6, 0.8]],
      [["ermita", 8, 0.8], ["ermitagran", 1, 1], ["procrastinacio", 3, 2]],
      [["scroll", 8, 1], ["ermita", 8, 0.7]],
      [["procrastinacio", 5, 1.6], ["ermita", 12, 0.5]],
      [["ermita", 10, 0.6], ["interf", 8, 0.7], ["procrastinacio", 4, 1.6]],
      [["notificacio", 14, 0.4], ["ermita", 10, 0.6], ["paquet", 6, 1]],
      [["ermita", 14, 0.5], ["mareograf", 1, 1], ["scroll", 6, 1], ["procrastinacio", 5, 1.5]],
    ],
  },
);
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 204), id: 304, mode: "abf", name: "Els Escalons de la Marea Negra", needs: 303,
  waves: TD_WORLDS.find(w => w.id === 204).waves.map(w => w.map(([t, n, g]) => t === "ermita" ? ["quitra", Math.ceil(n * 0.6), g * 1.4] : t === "senyal" ? ["cuc", Math.ceil(n / 2), g * 1.6] : t === "paquet" ? ["llauna", Math.ceil(n / 2), g * 1.6] : [{ interf: "bossa", ermitagran: "vessament", mareograf: "tortuga" }[t] || t, n, g])) });
// ---- Abisme, món 5: les Xemeneies (205 Informàtica, 305 Forestal; 08/12). Tot el mapa a fosques (TD_DARK_PLAN[5] = el
// camí sencer, sense raigs ni plàncton). Dues entrades (dalt i baix a l'esquerra) que s'ajunten i el camí que serpenteja
// entre xemeneies negres. Les fumaroles (vents.at) entren en erupció totes alhora cada vents.every s durant vents.on s:
// il·luminen vents.r al voltant (tdbVentLights). El Glitch tèrmic només es veu amb aquesta llum; l'Escòria s'hi fa crosta.
TD_WORLDS.push(
  { id: 205, mode: "abi", name: "Les Xemeneies del Silenci", layout: "Xemeneies", needs: 204, hp: 1.4, mana: 170, abyss: true,
    paths: [
      [[-60, 150], [420, 150], [420, 470], [760, 470], [760, 210], [1100, 210], [1100, 700], [1300, 700], [1300, 470], [1500, 470]],
      [[-60, 790], [420, 790], [420, 470], [760, 470], [760, 210], [1100, 210], [1100, 700], [1300, 700], [1300, 470], [1500, 470]],
    ],
    vents: { at: [[150, 470], [640, 760], [930, 90], [1200, 470], [940, 760]], every: 9, on: 2.6, r: 250 },
    slots: [[220, 310], [220, 640], [590, 320], [590, 620], [930, 360], [930, 590], [1200, 300], [1200, 860], [1430, 640], [1430, 300], [820, 860]],
    crystal: [1540, 470], student: [110, 860],
    ext: { pres: [[[-360, -60], [-160, -60], [-160, 150]], [[-360, 1000], [-160, 1000], [-160, 790]]], slots: [[-290, 330], [-290, 620], [-40, 330], [-40, 620]], view: [-400, -100, 2020, 1136] }, // a l'onada 50
    waves: [
      [["glitch", 8, 0.9]],
      [["glitch", 10, 0.8], ["procrastinacio", 2, 2.2]],
      [["glitch", 8, 0.7], ["senyal", 6, 0.9]],
      [["notificacio", 10, 0.6], ["glitch", 6, 0.8]],
      [["glitch", 8, 0.8], ["servidor", 1, 1], ["procrastinacio", 3, 2]],
      [["scroll", 8, 1], ["glitch", 8, 0.7]],
      [["procrastinacio", 5, 1.6], ["glitch", 12, 0.5]],
      [["glitch", 10, 0.6], ["interf", 8, 0.7], ["procrastinacio", 4, 1.6]],
      [["notificacio", 14, 0.4], ["glitch", 10, 0.6], ["paquet", 6, 1]],
      [["glitch", 14, 0.5], ["glitchmare", 1, 1], ["scroll", 6, 1], ["procrastinacio", 5, 1.5]],
    ],
  },
);
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 205), id: 305, mode: "abf", name: "Les Xemeneies de la Marea Negra", needs: 304,
  waves: TD_WORLDS.find(w => w.id === 205).waves.map(w => w.map(([t, n, g]) => t === "glitch" ? ["escoria", Math.ceil(n * 0.6), g * 1.4] : t === "senyal" ? ["cuc", Math.ceil(n / 2), g * 1.6] : t === "paquet" ? ["llauna", Math.ceil(n / 2), g * 1.6] : [{ interf: "bossa", servidor: "granescoria", glitchmare: "fumador" }[t] || t, n, g])) });
// ---- Abisme, món 6: el Remolí (206 Informàtica, 306 Forestal; 08/12). El camí és una espiral cap a la fosa del mig (on
// hi ha el cristall), amb dues entrades (dalt a l'esquerra i a la dreta) que s'ajunten. Tot a fosques (TD_DARK_PLAN[6]),
// amb marea (la fila de baix queda sota l'aigua), fumaroles a la fosa i corrents. currentsEnd: els trams de corrent es
// compten des del final del camí (així valen per a les dues entrades). Fons de roca amb cristalls de sofre (rocky).
TD_WORLDS.push(
  { id: 206, mode: "abi", name: "El Remolí del Silenci", layout: "Remolí", needs: 205, hp: 1.5, mana: 190, abyss: true, rocky: true,
    paths: [
      [[-60, 120], [1300, 120], [1300, 820], [240, 820], [240, 300], [1060, 300], [1060, 640], [480, 640], [480, 470], [700, 470]],
      [[1500, 470], [1300, 470], [1300, 820], [240, 820], [240, 300], [1060, 300], [1060, 640], [480, 640], [480, 470], [700, 470]],
    ],
    currentsEnd: [[2700, 3650, 1.5], [1350, 2080, 0.6], [60, 900, 1.4]],
    tide: { every: 3, waterY: 700, low: [], sand: [], slow: 0.55, steps: [700] },
    vents: { at: [[900, 450], [120, 240], [1420, 260], [1420, 650]], every: 9, on: 2.6, r: 240 },
    slots: [[400, 210], [700, 210], [1000, 210], [400, 730], [700, 730], [1000, 730], [360, 470], [1180, 560], [120, 470], [780, 390], [860, 555], [1180, 380]],
    crystal: [730, 470], student: [110, 860],
    ext: { pres: [[[-360, -60], [-160, -60], [-160, 120]], [[1600, 1000], [1560, 1000], [1560, 470]]], slots: [[-290, 330], [-290, 620], [-40, 330], [-40, 620]], view: [-400, -100, 2020, 1136] }, // a l'onada 50
    waves: [
      [["bucle", 8, 0.9]],
      [["bucle", 10, 0.8], ["procrastinacio", 2, 2.2]],
      [["bucle", 8, 0.7], ["senyal", 6, 0.9]],
      [["notificacio", 10, 0.6], ["bucle", 6, 0.8]],
      [["bucle", 8, 0.8], ["vortex", 1, 1], ["procrastinacio", 3, 2]],
      [["scroll", 8, 1], ["bucle", 8, 0.7]],
      [["procrastinacio", 5, 1.6], ["bucle", 12, 0.5]],
      [["bucle", 10, 0.6], ["glitch", 8, 0.7], ["procrastinacio", 4, 1.6]],
      [["notificacio", 14, 0.4], ["bucle", 10, 0.6], ["ermita", 6, 1]],
      [["bucle", 14, 0.5], ["silenci", 1, 1], ["scroll", 6, 1], ["procrastinacio", 5, 1.5]],
    ],
  },
);
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 206), id: 306, mode: "abf", name: "El Remolí de la Marea Negra", needs: 305,
  waves: TD_WORLDS.find(w => w.id === 206).waves.map(w => w.map(([t, n, g]) => t === "bucle" ? ["ancora", Math.ceil(n * 0.6), g * 1.4] : t === "senyal" ? ["cuc", Math.ceil(n / 2), g * 1.6] : t === "glitch" ? ["escoria", Math.ceil(n / 2), g * 1.6] : t === "ermita" ? ["quitra", Math.ceil(n / 2), g * 1.6] : [{ vortex: "xarxa", silenci: "reina" }[t] || t, n, g])) });

// (14/12) l'usuari: «la dificultat dels enemics és massa baixa, es passen tots els nivells molt fàcil» (a l'Abisme i a la
// Metròpoli). La vida de les distraccions (també dels caps) va pujant fins a ×hpRamp a l'onada 30 i des d'ahí es queda
// (les primeres onades, igual que abans: amb tot multiplicat des de l'onada 1, el bot no passava de la 9). Per a tornar-ho
// a ajustar, només cal canviar-ho ací. Es fa a tdbSpawn (04-criatures.js).
// ---- Acte 2 · la Glacera, món 1: la Pista (601 l'arxiu, 701 la taigà; 23/12). ice: els trams gelats, com a línies de punts del
// mapa (valen per a tots els camins que hi passen). Allà no se les pot frenar ni parar, van més de pressa i cada colp les espenta arrere (17-glacera.js)
TD_WORLDS.push(
  { id: 601, mode: "gli", name: "La Pista de l'arxiu", layout: "Pista", hp: 0.3, mana: 0, glac: true,
    // (norma de Marc, 23/12) mapes grans i sempre amb dues entrades. Més mapa = més buits, però ben separats (225 o més entre ells)
    view: [-600, -300, 2800, 1575],
    paths: [[[-660, 60], [60, 60], [60, 560], [560, 560], [560, 60], [1060, 60], [1060, 640], [1560, 640], [1560, 60], [2040, 60], [2040, 710]],
      [[60, 1335], [60, 980], [1060, 980], [1060, 640], [1560, 640], [1560, 60], [2040, 60], [2040, 710]]],
    ice: [[[60, 220], [60, 560], [400, 560]], [[560, 440], [560, 60], [860, 60]], [[260, 980], [880, 980]], [[1200, 640], [1560, 640], [1560, 360]], [[2040, 220], [2040, 500]]],
    slots: [[420, 310], [920, 570], [1200, 500], [700, 440], [760, 840], [1420, 370], [200, 430], [1250, 780], [920, 310], [1700, 440], [480, 770], [200, 180], [700, 180], [1200, 240], [1900, 310],
      [200, 770], [1700, 180], [1480, 780], [330, 1120], [-100, 200], [640, 1120], [1890, 560], [-400, 200]],
    crystal: [2040, 705], student: [-380, 660],
    ext: { pres: [[[-1060, -300], [-660, -300]], [[-1060, 1335]]], slots: [[-460, -130], [-830, -140], [-160, 1130], [-480, 1130], [-800, 1130]], view: [-1100, -440, 3420, 1924] },
    waves: [
      [["notificacio", 8, 0.9]],
      [["notificacio", 8, 0.8], ["cursorgel", 3, 1.6]],
      [["cursorgel", 6, 1.1], ["scroll", 3, 1.4]],
      [["notificacio", 10, 0.6], ["procrastinacio", 3, 2]],
      [["cursorgel", 6, 0.9], ["barra99", 1, 1], ["notificacio", 6, 0.8]],
      [["scroll", 6, 1], ["cursorgel", 8, 0.8]],
      [["procrastinacio", 5, 1.6], ["notificacio", 12, 0.5]],
      [["cursorgel", 10, 0.6], ["scroll", 6, 0.9], ["procrastinacio", 3, 1.8]],
      [["notificacio", 14, 0.4], ["cursorgel", 10, 0.6], ["procrastinacio", 5, 1.4]],
      [["cursorgel", 12, 0.5], ["pantallablava", 1, 1], ["scroll", 6, 1], ["procrastinacio", 5, 1.5]],
    ],
  },
);
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 601), id: 701, mode: "glf", name: "La Pista de la taigà",
  waves: TD_WORLDS.find(w => w.id === 601).waves.map(w => w.map(([t, n, g]) => [{ cursorgel: "gota", barra99: "escarabatpi", pantallablava: "tollcreix" }[t] || t, n, g])) });
// Glacera, món 2: el Torb. Dues valls separades per una serra, que s'ajunten al final (Marc, 23/12)
TD_WORLDS.push({ id: 602, mode: "gli", name: "El Torb de l'arxiu", layout: "Les dues valls", hp: 0.33, mana: 0, needs: 601, glac: true, torb: true,
  view: [-700, -340, 3000, 1688],
  paths: [[[-760, 0], [-100, 0], [-100, 330], [420, 330], [420, -120], [940, -120], [940, 330], [1460, 330], [1460, -20], [1960, -20], [1960, 500], [2120, 500]],
    [[-760, 960], [-300, 960], [-300, 680], [180, 680], [180, 1140], [720, 1140], [720, 690], [1200, 690], [1200, 1130], [1700, 1130], [1700, 800], [1960, 800], [1960, 500], [2120, 500]]],
  slots: [[960, 860], [1700, 140], [1440, 960], [160, 160], [-60, 840], [680, 20], [1820, 540], [1200, 160], [440, 1000], [20, 460], [1040, 500], [2100, 240], [-500, 820], [-360, 140], [2100, 700], [-300, -140], [1840, 940], [1660, -160], [280, 580], [560, 280], [1320, 560], [-260, 520], [1360, 1260], [-440, 1100], [760, 560], [1660, 1260]],
  crystal: [2120, 495], student: [-480, 560],
  ext: { pres: [[[-1260, -260], [-760, -260]], [[-1260, 1220], [-760, 1220]]], slots: [[-660, -400], [-660, 140], [-660, 1300], [-740, 780], [-860, 1420], [-880, 40], [-900, -400]], view: [-1200, -480, 3560, 2002] },
  waves: [
    [["notificacio", 9, 0.8]],
    [["notificacio", 8, 0.8], ["error404", 3, 1.6]],
    [["error404", 6, 1.1], ["scroll", 4, 1.3]],
    [["cursorgel", 6, 1], ["procrastinacio", 3, 2]],
    [["error404", 6, 0.9], ["captcha", 1, 1], ["notificacio", 8, 0.7]],
    [["scroll", 7, 0.9], ["error404", 8, 0.8]],
    [["cursorgel", 8, 0.9], ["notificacio", 12, 0.5]],
    [["error404", 10, 0.6], ["scroll", 6, 0.9], ["procrastinacio", 4, 1.7]],
    [["notificacio", 14, 0.4], ["error404", 10, 0.6], ["cursorgel", 6, 1]],
    [["error404", 12, 0.5], ["murgel", 1, 1], ["scroll", 7, 1], ["procrastinacio", 5, 1.5]],
  ],
});
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 602), id: 702, mode: "glf", name: "El Torb de la taigà", needs: 701, hp: 0.29,
  waves: TD_WORLDS.find(w => w.id === 602).waves.map(w => w.map(([t, n, g]) => [{ error404: "sutge", captcha: "motoneu", murgel: "bufada", cursorgel: "gota" }[t] || t, n, g])) });
// món 3, el Gel prim: una bassa a cada entrada i una altra on s'ajunten els camins (basses: x, y, rx, ry)
TD_WORLDS.push({ id: 603, mode: "gli", name: "El Gel prim de l'arxiu", layout: "Tres basses", hp: 0.36, mana: 0, needs: 602, glac: true, prim: true,
  view: [-700, -340, 3000, 1688],
  paths: [[[-760, 60], [-300, 60], [-300, -160], [300, -160], [300, 200], [620, 200], [620, 500], [1240, 500], [1240, 60], [1720, 60], [1720, 500], [2120, 500]],
    [[-760, 980], [-480, 980], [-480, 700], [60, 700], [60, 1120], [620, 1120], [620, 500], [1240, 500], [1240, 900], [1480, 900], [1480, 1160], [1900, 1160], [1900, 500], [2120, 500]]],
  basses: [[0, -160, 225, 150], [340, 1120, 215, 150], [930, 500, 235, 170]],
  slots: [[1080, 700], [850, 260], [1660, 1000], [1920, 320], [760, 760], [500, 20], [1380, 720], [140, 20], [-80, 840], [1380, 200], [1720, 700], [-460, -80], [460, 880], [1340, -100], [2080, 760], [1560, 440], [-640, 840], [-600, 220], [540, 1280], [380, -260], [-400, 540], [220, 320], [-80, 520], [1060, 60], [60, 1260], [-160, 140], [1960, 1280], [1840, -60]],
  crystal: [2120, 495], student: [-600, 420],
  ext: { pres: [[[-1260, -200], [-760, -200]], [[-1260, 1240], [-760, 1240]]], slots: [[-900, 0], [-940, 420], [-900, 1040], [-1060, -380], [-1060, 1420], [-640, 1160]], view: [-1200, -480, 3560, 2002] },
  waves: [
    [["notificacio", 10, 0.7]],
    [["notificacio", 8, 0.8], ["adjunt", 3, 1.8]],
    [["adjunt", 5, 1.4], ["scroll", 5, 1.2]],
    [["error404", 6, 1], ["procrastinacio", 3, 2]],
    [["adjunt", 6, 1.1], ["copiaseg", 1, 1], ["notificacio", 8, 0.7]],
    [["scroll", 8, 0.9], ["adjunt", 7, 1]],
    [["cursorgel", 9, 0.8], ["notificacio", 12, 0.5]],
    [["adjunt", 9, 0.8], ["error404", 6, 0.9], ["procrastinacio", 4, 1.7]],
    [["notificacio", 14, 0.4], ["adjunt", 10, 0.7], ["cursorgel", 6, 1]],
    [["adjunt", 11, 0.7], ["discple", 1, 1], ["scroll", 7, 1], ["procrastinacio", 5, 1.5]],
  ],
});
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 603), id: 703, mode: "glf", name: "El Gel prim de la taigà", needs: 702,
  waves: TD_WORLDS.find(w => w.id === 603).waves.map(w => w.map(([t, n, g]) => [{ adjunt: "bombmeta", copiaseg: "trencaglac", discple: "esquerda", error404: "sutge", cursorgel: "gota" }[t] || t, n, g])) });
// món 4, l'Allau: dos canals (canals: la x d'esquerra i dreta, a dalt i a baix de la vista) per on cau el que s'acumula dalt
TD_WORLDS.push({ id: 604, mode: "gli", name: "L'Allau de l'arxiu", layout: "Dos canals", hp: 0.39, mana: 0, needs: 603, glac: true, allau: true,
  view: [-700, -340, 3000, 1688],
  paths: [[[-760, 140], [-360, 140], [-360, -40], [560, -40], [560, 300], [900, 300], [900, 60], [1700, 60], [1700, 480], [2120, 480]],
    [[-760, 900], [-480, 900], [-480, 640], [480, 640], [480, 1120], [960, 1120], [960, 780], [1640, 780], [1640, 1060], [1960, 1060], [1960, 480], [2120, 480]]],
  canals: [[-50, 270, -130, 350], [1200, 1510, 1140, 1570]],
  slots: [[1820, 920], [700, 120], [1740, 640], [1060, 220], [1120, 920], [-600, -40], [1440, 920], [320, -180], [820, 880], [-100, -180], [-640, 700], [1340, -100], [800, 1260], [1400, 220], [-360, 500], [80, 140], [820, 440], [1000, -120], [-160, 800], [1880, 100], [1800, 1240], [620, -160], [620, 660], [2180, 300], [80, 460], [1680, -140], [500, 1260], [400, 360]],
  crystal: [2120, 475], student: [-600, 420],
  ext: { pres: [[[-1260, -200], [-760, -200]], [[-1260, 1200], [-760, 1200]]], slots: [[-920, 0], [-940, 420], [-920, 1000], [-1060, -380], [-1060, 1400], [-580, 1180]], view: [-1200, -480, 3560, 2002] },
  waves: [
    [["notificacio", 10, 0.7]],
    [["notificacio", 8, 0.8], ["correucadena", 4, 1.5]],
    [["correucadena", 6, 1.2], ["scroll", 5, 1.2]],
    [["adjunt", 5, 1.2], ["procrastinacio", 3, 2]],
    [["correucadena", 5, 1.2], ["reenviat", 1, 1], ["notificacio", 8, 0.7]],
    [["scroll", 8, 0.9], ["correucadena", 6, 1.1]],
    [["error404", 6, 1.1], ["notificacio", 12, 0.6]],
    [["correucadena", 7, 0.9], ["adjunt", 4, 1.1], ["procrastinacio", 4, 1.7]],
    [["notificacio", 14, 0.4], ["correucadena", 7, 0.9], ["error404", 6, 1]],
    [["correucadena", 8, 0.8], ["bolaneu", 1, 1], ["scroll", 7, 1], ["procrastinacio", 5, 1.5]],
  ],
});
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 604), id: 704, mode: "glf", name: "L'Allau de la taigà", needs: 703,
  waves: TD_WORLDS.find(w => w.id === 604).waves.map(w => w.map(([t, n, g]) => [{ correucadena: "fangvessant", reenviat: "esllavissada", bolaneu: "bosborratxo", adjunt: "bombmeta", error404: "sutge" }[t] || t, n, g])) });
// món 5, l'Aurora: una cortina de llum que passeja pel mapa i canvia de color a cada volta
TD_WORLDS.push({ id: 605, mode: "gli", name: "L'Aurora de l'arxiu", layout: "La cortina", hp: 0.40, /* (24/12: l'Ieti ja no és de gel; l'Alba, 0,42) */ mana: 0, needs: 604, glac: true, aurora: true,
  view: [-700, -340, 3000, 1688],
  paths: [[[-760, 60], [-200, 60], [-200, -140], [420, -140], [420, 260], [1000, 260], [1000, -60], [1560, -60], [1560, 500], [2120, 500]],
    [[-760, 1000], [-420, 1000], [-420, 700], [160, 700], [160, 1120], [760, 1120], [760, 700], [1300, 700], [1300, 1120], [1860, 1120], [1860, 500], [2120, 500]]],
  slots: [[1720, 640], [1720, 340], [2040, 660], [840, 120], [-280, 840], [1400, 120], [20, 860], [260, 0], [1060, 860], [-340, -80], [-620, 860], [560, 0], [1160, 560], [2060, 320], [-80, 560], [1180, -200], [420, 1260], [-20, 120], [1600, 1260], [1420, 420], [460, 960], [1720, 40], [860, 540], [-440, 240], [1500, 840], [560, 440], [1300, 1260], [1140, 260]],
  crystal: [2120, 495], student: [-600, 440],
  ext: { pres: [[[-1260, -240], [-760, -240]], [[-1260, 1240], [-760, 1240]]], slots: [[-920, -60], [-940, 440], [-900, 1060], [-1060, -400], [-1060, 1420], [-580, 1200]], view: [-1200, -480, 3560, 2002] },
  waves: [
    [["notificacio", 10, 0.7]],
    [["notificacio", 8, 0.8], ["pixelmort", 4, 1.5]],
    [["pixelmort", 6, 1.2], ["scroll", 5, 1.2]],
    [["adjunt", 4, 1.2], ["procrastinacio", 3, 2]],
    [["pixelmort", 5, 1.2], ["salvapantalles", 1, 1], ["notificacio", 8, 0.7]],
    [["scroll", 8, 0.9], ["pixelmort", 6, 1.1]],
    [["error404", 6, 1.1], ["notificacio", 12, 0.6]],
    [["pixelmort", 6, 1.1], ["adjunt", 4, 1.1], ["procrastinacio", 4, 1.7]],
    [["notificacio", 14, 0.4], ["pixelmort", 7, 1], ["error404", 4, 1.1]],
    [["pixelmort", 7, 1], ["contrasenya", 1, 1], ["scroll", 7, 1], ["procrastinacio", 5, 1.5]],
  ],
});
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 605), id: 705, hp: 0.42, mode: "glf", name: "L'Aurora de la taigà", needs: 704,
  waves: TD_WORLDS.find(w => w.id === 605).waves.map(w => w.map(([t, n, g]) => [{ pixelmort: "mosquitartic", salvapantalles: "virusantic", contrasenya: "foczombi", adjunt: "fangvessant", error404: "sutge" }[t] || t, n, g])) });
// món 6, el Cor del glaciar: un llac al mig amb el Cor. dreceres: per on el creuen quan és gelat, una per camí (22-glacera-cor.js)
TD_WORLDS.push({ id: 606, mode: "gli", name: "El Cor del glaciar", layout: "El llac", hp: 0.27, /* (24/12: en Marc no podia passar l'última onada; l'Alba, 0,34) */ mana: 0, needs: 605, glac: true,
  llac: [800, 500, 560, 300], dreceres: [[[170, 330], [1430, 330]], [[170, 670], [1430, 670]]],
  view: [-700, -340, 3000, 1688],
  paths: [[[-760, 60], [-60, 60], [-60, 330], [170, 330], [170, -80], [1430, -80], [1430, 330], [1740, 330], [1740, 500], [2130, 500]],
    [[-760, 960], [-60, 960], [-60, 670], [170, 670], [170, 1080], [1430, 1080], [1430, 670], [1740, 670], [1740, 500], [2130, 500]]],
  slots: [[800, 105], [800, 895], [1580, 500], [40, 500], [400, 110], [1200, 890], [1200, 110], [400, 890], [1570, 180], [1570, 820], [40, -90], [40, 1190], [-190, 330], [-190, 670], [1890, 340], [1890, 670], [-400, 210], [-400, 810], [1580, -110], [1580, 1130], [-330, -110], [-330, 1130], [-430, 500], [2115, 250], [2115, 760], [1830, 90], [1830, 930]],
  crystal: [2130, 495], student: [-620, 500],
  ext: { pres: [[[-1260, -240], [-760, -240]], [[-1260, 1240], [-760, 1240]]], slots: [[-920, -60], [-940, 500], [-920, 1060], [-1060, -400], [-1060, 1420], [-580, 1240]], view: [-1200, -480, 3560, 2002] },
  waves: [
    [["notificacio", 10, 0.7]],
    [["notificacio", 8, 0.8], ["versiosg", 4, 1.4]],
    [["versiosg", 6, 1.1], ["scroll", 5, 1.2]],
    [["pixelmort", 5, 1.1], ["procrastinacio", 3, 2]],
    [["versiosg", 6, 1.1], ["arxiucorr", 1, 1], ["notificacio", 8, 0.7]],
    [["correucadena", 6, 1.1], ["versiosg", 6, 1]],
    [["error404", 7, 1], ["notificacio", 12, 0.6]],
    [["versiosg", 8, 0.9], ["adjunt", 5, 1.1], ["procrastinacio", 4, 1.7]],
    [["notificacio", 14, 0.4], ["versiosg", 8, 0.9], ["pixelmort", 5, 1.1]],
    [["versiosg", 9, 0.8], ["zeroabs", 1, 1], ["scroll", 7, 1], ["procrastinacio", 5, 1.5]],
  ],
});
TD_WORLDS.push({ ...TD_WORLDS.find(w => w.id === 606), id: 706, hp: 0.34, mode: "glf", name: "La Boca del glaciar", needs: 705,
  waves: TD_WORLDS.find(w => w.id === 606).waves.map(w => w.map(([t, n, g]) => [{ versiosg: "blocderiva", arxiucorr: "icecapgirat", zeroabs: "desgel", pixelmort: "mosquitartic", correucadena: "bombmeta", error404: "sutge", adjunt: "fangvessant" }[t] || t, n, g])) });
const TD_ACT2_HP = { abyss: 2.2, metro: 1.2, glac: 3 }, TD_ACT2_RAMP = 30;
for (const w of TD_WORLDS) if (w.abyss || w.metro || w.glac) w.hpRamp = TD_ACT2_HP[w.abyss ? "abyss" : w.metro ? "metro" : "glac"];
// (16/12) la Metròpoli era un mur (al bot, ni l'equip final passava el món 1): les distraccions hi tenen menys vida
// (22/12) Marc: «més difícil». Era el planeta més fàcil dels tres al bot; ara es lleva menys vida, sobretot als primers mons
const TD_METRO_EASE = { 1: 1.15, 2: 1.05, 3: 1, 4: 0.9, 5: 0.95, 6: 0.7 }; // (abans, 0,5 a tots)
for (const w of TD_WORLDS) if (w.metro && w.hp) w.hp = +(w.hp * (TD_METRO_EASE[w.id % 100] || 0.5)).toFixed(3);

// (24/12) Marc: «són molt fàcils els nivells de la Metròpoli». El bot no comprava ni el ◆5 ni el ×2 i jugava sense Matrícules: amb un equip com el de
// veres (tools/td-real.py) passava els cinc primers mons d'una tirada. Puja la vida des de l'onada 30 cap avant (hpRamp); les primeres onades, igual
const TD_MONS_RAMP = { // onada 30 cap avant, per sala i món (abans, 1,2 a la Metròpoli i 3 a la Glacera)
  mti: [3.4, 3.1, 5.4, 5, 4.4, 2.4], mtf: [7, 3, 3.1, 2.1, 3.1, 1.5], gli: [9, 9, 11, 8, 4.8, 5.3], glf: [12, 12, 10, 7.5, 6.8, 8] };
for (const w of TD_WORLDS) if ((w.metro || w.glac) && !w.event && TD_MONS_RAMP[w.mode]) w.hpRamp = TD_MONS_RAMP[w.mode][w.id % 100 - 1] || w.hpRamp;

// Un món s'obri quan s'ha superat el d'abans (needs)
// Un món s'obri quan el d'abans arriba a l'onada 50 (o, de les partides d'abans de les 100 onades, si ja l'havies superat)
const tdSecretObert = w => tdEstacioOn() && [1, 2].includes(td.estacio.niv[w.secret]?.e); // un nivell secret, descobert i encara sense muntar (js/td/nivells.js)
const tdMonApart = w => !!((w.base || w).secret || (w.base || w).primavera); // un nivell que no va en la fila dels altres: onades escrites, premi propi i sense pergamins
const tdApartObert = w => w.secret ? tdSecretObert(w) : typeof tdPrimObert === "function" && tdPrimObert(); // (els de la primavera, des del dia 7 del desgel: primavera.js)
const tdWorldShut = w => tdMonApart(w) ? !tdApartObert(w) : !!w.needs && !(typeof td !== "undefined" && (td.worlds?.[w.needs]?.clears > 0 || td.worlds?.[w.needs]?.best >= TD_IDLE.openAt));
// Vida que lleven al cristall les que hi arriben, segons el món (el 2 com abans el 6, ×2,25; i el 6, cinc vegades això).
// A més, les distraccions normals (no els caps ni els gegants) en lleven més com més avançada l'onada: +1 cada 50 (×3 a la 100)
const TD_LIVES_WORLD = [1, 2.25, 4.5, 6.75, 9, 11.25], TD_LIVES_WAVE = 50;
const tdLivesMult = w => (tdMonApart(w) ? 1 : TD_LIVES_WORLD[Math.min(TD_LIVES_WORLD.length, tdWorldNum(w)) - 1] || 1) * ((w.base || w).livesK || 1); // (14/12) livesK: els mons de la Metròpoli amb dues entrades, la meitat
const tdWorldNum = w => TD_WORLDS.filter(o => o.mode === w.mode).findIndex(o => o.id === (w.base || w).id) + 1; // per id: el món 6 canvia d'objecte en canviar el camí
