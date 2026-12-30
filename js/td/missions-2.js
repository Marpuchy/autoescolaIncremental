// ===== ESTUDI: les missions dels 10 cors (26/12) =====
// La segona missió gran de cada personatge (missions.js en té el motor). Canvien coses per a sempre: les tries es guarden a td.npc.tria (tdTria) i les veieu els
// dos. Els còmics d'estes missions són gran<qui> (comic-grans.js) i els minijocs nous, a jocs-estacio-2.js.
//   rellotge  1 el posa en marxa · 2 el deixa parat      caixa  1 l'obriu ja · 2 espereu l'amo      nit84  1 li ho contes · 2 esperes que ho pregunte
const TD_TRIES = ["rellotge", "caixa", "nit84"];
// la meua tria o, si encara no l'he feta, la de l'altre (per a pintar les sales; dins de la missió, sempre la meua)
const tdTriaMeua = k => tdMeu().npc.tria?.[k] || 0;
const tdTria = k => tdTriaMeua(k) || Number(tdShareOther?.data?.npc?.tria?.[k]) || 0;
const tdMissio2 = w => tdMisFetes(w) >= 2 || Number(tdShareOther?.data?.npc?.mis?.[w]) >= 20; // feta per qualsevol dels dos: els canvis són de tots dos
const tdPobleTornat = () => tdEstacioOberta() && tdMissio2("filo");

TD_MISSIONS.tofol.push({ cor: 10, nom: "La roda del calaix", cal: { filo: 6 }, passos: [
  { lin: [["preocupat", "Una vegada et vaig dir que, si un dia te la demanava, me la donares."], ["normal", "La roda. És al calaix de baix. Jo l'obric i el tanque, però no la trac."], ["pensa", "Trenta anys feta, i mai li he preguntat a ningú si està bé posar-la. T'ho pregunte a tu."]],
    tria: "rellotge", o: [["Posa-la", 3, "sorpres: Així, de cop? ¶ trist: Deixarà de ser el seu. ¶ pensa: …O serà dels dos. ¶ content: Dels dos. Això no ho havia pensat mai."], ["Deixa'l parat", 3, "sorpres: Parat? ¶ trist: Parat encara marca l'hora d'ella. Les cinc i vint. ¶ content: No tot el que està parat està trencat. Gràcies."]] },
  { lin: () => tdTriaMeua("rellotge") === 1 ? [["normal", "Abans cal netejar-lo. Té pols de tres despatxos i mig bocata."], ["content", "Tu les mans i jo els ulls. Bé: tu les mans i els ulls. Jo mane."]] : [["normal", "Però el vull net. Parat i net. Que es veja que és perquè vull i no perquè no sé."], ["content", "L'obrim, el netegem i el tornem a tancar. Sense tocar la busca, eh?"]] },
  { joc: "rellotge", abans: "content: El rellotge, va. Que el tinc obert i se m'ompli de pols." },
  { comic: "grantofol" },
  { lin: () => tdTriaMeua("rellotge") === 1 ? [["sorpres", "Sents? Tic, tac. Fa trenta anys que no el sentia, i encara sé quin ve després."], ["content", "Es queda a la paret. Quan t'atabales, vine i escolta'l. És gratis."]] : [["pensa", "Les cinc i vint. A les cinc i vint sempre em cridava per a berenar."], ["content", "Es queda a la paret. Dues vegades al dia, a més, té raó."]] },
] });

TD_MISSIONS.ona.push({ cor: 10, nom: "La caixa sense amo", cal: { set: 8 }, passos: [
  { lin: [["normal", "Te'n recordes, de la caixa? La del telegrama que diu «encara soc ací»."], ["preocupat", "He mirat el paper a contrallum. Porta una marca: una torre. I jo només conec algú que visca en una torre."], ["sorpres", "És de Set? I si és seua… l'obrim ja, o li ho preguntem primer?"]],
    tria: "caixa", o: [["Obrim-la ja", -3, "preocupat: Ja? Sense dir-li res? ¶ trist: …Val. Però jo no obric mai el que no és meu. Ho faig per tu, eh?"], ["Primer, Set", 3, "riu: Sabia que ho diries! ¶ content: Les coses perdudes s'han d'obrir davant de qui les ha perdut."]] },
  { qui: ["ona", "set"], lin: () => tdTriaMeua("caixa") === 1 ? [["ona", "preocupat", "Set… L'hem oberta. Perdona. És paper de la teua torre.", "sorpres"], ["set", "normal", "No passa res. Era meua? No sabia que tenia una caixa.", "preocupat"], ["set", "sorpres", "Només hi ha un paper! Diu «1 de 5»! Falten quatre! És un joc de buscar!", "sorpres"], ["ona", "riu", "De buscar en sé jo! Apagueu la llum!", "content"]]
    : [["ona", "content", "Set! Coneixes açò? No l'he oberta, eh? T'esperava.", "sorpres"], ["set", "sorpres", "És paper de la meua torre! Del despatx de baix! Obri-la! Obrim-la! Qui l'obri?", "riu"], ["set", "preocupat", "Diu «1 de 5». Falten quatre.", "sorpres"], ["ona", "riu", "Doncs a buscar-les! Apagueu la llum!", "content"]] },
  { joc: "caixes", abans: "content: Falten caixes! Són ací baix, ho sent! Bé, encara no, però ho sentiré!" },
  { joc: "papers", abans: "preocupat: Els papers estan fets un desastre. L'aigua no llig, saps? M'ajudes?" },
  { qui: ["ona", "set"], lin: [["ona", "normal", "«Encara en falten setze.» I firma amb una B.", "sorpres"], ["set", "error", "Huitanta-quatre i setze. Són cent. Són… són… cent.", "preocupat"], ["set", "trist", "Biel fa la be com un huit que s'ha deixat la porta oberta. És ell. Un cada any.", "trist"], ["ona", "content", "I si te les enviava, és que sabia on estaves. T'estava trobant, Set. A poc a poc.", "sorpres"]] },
  { comic: "granona" },
] });

TD_MISSIONS.set.push({ cor: 10, nom: "Huitanta-quatre", cal: { filo: 6, tofol: 6 }, passos: [
  { lin: [["normal", "Tinc un forat."], ["preocupat", "A la memòria, no a la llanda. Recorde fins al huitanta-quatre, i després ja és de matí i no hi ha ningú."], ["trist", "Tòfol diu que la nit encara hi és, però desordenada. Jo no la vull mirar. La mires tu per mi?"]] },
  { lin: [["normal", "Va així: jo t'ensenye llums i tu me les tornes, en el mateix orde."], ["content", "És com un joc! Bé, no ho és. Però si fem com que sí, em fa menys por."]] },
  { joc: "sequencia", abans: "preocupat: La nit. Encara falta. ¶ normal: Jo mire a l'altra banda, val?" },
  { comic: "granset" },
  { lin: [["preocupat", "Ja està? Ho has vist tot?"], ["trist", "Fas una cara com la de Filomena quan no vol dir una cosa."]],
    tria: "nit84", o: [["Va cridar el teu nom", 3, "sorpres: Va dir «falta Set»? Va dir això? ¶ trist: O siga que no se'n va anar. ¶ content: Se'l van emportar! No em va deixar! …Puc estar content i trist? El manual no ho diu."], ["Quan tu vulgues, t'ho conte", 3, "normal: Val. Hui no. ¶ preocupat: Però és una cosa roïna, o una cosa bona? ¶ content: No m'ho digues! Si fóra roïna ja estaries plorant."]] },
  { lin: () => tdTriaMeua("nit84") === 1 ? [["normal", "He canviat la llista de gent que m'ha deixat. Ara està buida."], ["content", "L'he guardada igual. És una llista molt neta."]] : [["normal", "He apuntat al manual: «Pregunta pendent». Amb data i tot."], ["content", "La data és «un dia». És una data de veres, ho he mirat."]] },
] });

TD_MISSIONS.filo.push({ cor: 10, nom: "El poble", cal: { ona: 8, tofol: 8 }, passos: [
  { lin: [["normal", "Seu, rei. T'he de contar una cosa i no vull que m'interrompes comptant punts."], ["trist", "Quan va vindre l'Oblit, se'n van anar huit cases. Jo me'n recorde de tots. Noms, no: talles."], ["compta", "I he fet huit jerseis. Un, dos, tres… Huit. Esta vegada sí."]],
    o: [["Els els portem", 3, "sorpres: Portar-los? I si no els volen? ¶ content: Bah. Un jersei sempre es vol. El que no es vol és admetre-ho."], ["I si ja no tornen?", -3, "trist: Doncs aniran abrigats allà on estiguen. ¶ enfadat: Que un jersei no és un ham, criatura! ¶ normal: Va, ajuda'm."]] },
  { joc: "jerseis", abans: "compta: De qui era cada un… Vine, que jo te'ls dic i tu me'ls dones." },
  { busca: "estesa1", recorda: ["normal: Dos per planeta, i penjats ben alts, que els vegen. ¶ content: Comença per la Terra, per la sala d'estudi."] }, { busca: "estesa2", recorda: ["normal: Ara, a l'Abisme. A l'Estació del Silenci, que allí fa una humitat…"] },
  { busca: "estesa3", recorda: ["normal: A la Metròpoli, al gratacel. ¶ preocupat: Allí tots van amb màniga curta. No ho entenc."] }, { busca: "estesa4", recorda: ["normal: I els últims, a casa. A l'arxiu de la Glacera. ¶ trist: Per si algú ja està de tornada."] },
  { lin: [["normal", "Ja estan tots? Hala. Ara, a esperar, que d'això en sé molt."], ["compta", "Un, dos… …Sents? Hi ha algú a la porta."], ["sorpres", "I porta una manta. Quina manta més horrorosa! …Un moment. Eixa manta la conec."]] },
  { comic: "granfilo" },
] });

// el que diu quan ja és l'hora però encara falta una cosa (la dels 5 cors, a missions.js)
const TD_MISSIO_FALTA_2 = {
  tofol: { filo: "pensa: Hi ha una cosa que li vull demanar a una persona que en sàpia, de deixar coses a mitges. ¶ normal: L'aranya. Però em fa vergonya. Fes-te'n més amic i m'acompanyes." },
  ona: { set: "normal: Crec que he trobat una cosa de Set. ¶ preocupat: Però no el conec prou per a dir-li-ho bé. ¶ content: Tu sí! Bé, quasi! Jugueu un poc més!" },
  set: { filo: "preocupat: Hi ha una cosa que em fa por. ¶ normal: Filomena sap què es fa quan fa por. Però no m'ho vol dir a mi: diu que t'ho dirà a tu quan sigueu més amics.", tofol: "normal: Per a mirar una cosa que tinc trencada em cal Tòfol. ¶ preocupat: I ell no obri res de ningú si no t'hi té confiança a tu." },
  filo: { ona: "normal: Per a buscar la gent que falta em cal algú que sàpia buscar. ¶ content: L'Ona. Fes-te'n més amic, rei, que jo sola no sé nadar.", tofol: "normal: Tinc huit adreces i cap ulleres que m'hi arriben. ¶ content: Demana-li-ho a Tòfol. Però bé, eh? Que és d'esclatar i després li sap greu." },
};
// els jerseis estesos: un fil entre dos pals, i dos jerseis que s'hi queden
const tdEstesa = (a, b) => () => { const J = (x, c, d) => `<g transform="translate(${x} -78)"><path d="M-20 0L-8 -5Q0 1 8 -5L20 0L30 24L19 29L15 20V46H-15V20L-19 29L-30 24Z" fill="${c}" stroke="#00000055" stroke-width="2.5" stroke-linejoin="round"/><path d="M-15 28H15M-15 37H15" stroke="${d}" stroke-width="5"/></g>`; return `<ellipse cy="5" rx="92" ry="10" fill="#000" opacity="0.4"/><path d="M-84 4V-92M84 4V-92" stroke="#7a5230" stroke-width="8" stroke-linecap="round"/><path d="M-84 -84Q0 -72 84 -84" stroke="#f4e6d0" stroke-width="3.5" fill="none"/>${J(-36, ...a)}${J(36, ...b)}`; };
Object.assign(TD_OBJECTES, {
  estesa1: { de: "filo", sala: "informatic", nom: "Un fil per a estendre", trobat: "🧶 Dos jerseis estesos. En queden sis", dibuix: tdEstesa(["#c9483a", "#ffd27a"], ["#3f8a7a", "#e8f0d8"]) },
  estesa2: { de: "filo", sala: "abi", nom: "Un fil per a estendre", trobat: "🧶 Dos jerseis estesos. En queden quatre", dibuix: tdEstesa(["#e0a03a", "#7a3a1a"], ["#5a7ac0", "#ffe0a0"]) },
  estesa3: { de: "filo", sala: "mti", nom: "Un fil per a estendre", trobat: "🧶 Dos jerseis estesos. En queden dos", dibuix: tdEstesa(["#b05a9a", "#ffe0f0"], ["#6aa84a", "#fff4c0"]) },
  estesa4: { de: "filo", sala: "gli", nom: "Un fil per a estendre", trobat: "🧶 Huit jerseis repartits. Torna amb Filomena", dibuix: tdEstesa(["#d86a3a", "#fff0d0"], ["#4a6a9a", "#c8e0f8"]) },
});
Object.assign(TD_OBJ_LLOC, { estesa1: [600, 840, 1], estesa2: [905, 850, 1], estesa3: [690, 850, 1], estesa4: [720, 850, 1] });

// ---------------------------------------------------------------- els canvis per a sempre
// a les sales: el rellotge de Tòfol i les caixes d'Ona (tdNpcCasa els posa darrere d'ells). Pel finestral i al plànol: les cases del poble
function tdCasaCanvis(w) {
  if (w === "tofol" && tdMissio2("tofol")) { const va = tdTria("rellotge") !== 2; return `<g transform="translate(${tdCarmeFoc() ? "680 384" : "648 442"})"><circle r="56" fill="#4a2f12"/><circle r="50" fill="#f4ead4" stroke="#d9a441" stroke-width="7"/>${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30})" d="M0 -41V${i % 3 ? -36 : -32}" stroke="#4a3520" stroke-width="4" stroke-linecap="round"/>`).join("")}<g class="${va ? "ms-hora" : ""}"><path d="M0 0L14 -16" stroke="#4a3520" stroke-width="7" stroke-linecap="round" transform="rotate(${va ? 0 : 119})"/></g><g class="${va ? "ms-minut" : ""}"><path d="M0 4V-34" stroke="#4a3520" stroke-width="5" stroke-linecap="round" transform="rotate(120)"/></g><circle r="5" fill="#d9a441"/><g class="${va ? "ms-pendol" : ""}"><path d="M0 56V104" stroke="#d9a441" stroke-width="5"/><circle cy="110" r="13" fill="#e0b45a" stroke="#4a2f12" stroke-width="3"/></g></g>`; }
  if (w === "filo") return tdFiloRaco(); if (w === "baga") return tdBagaRaco();
  if (w === "ona" && tdMissio2("ona")) return `<g transform="translate(906 742) scale(0.9)">${[[0, 0, 1], [62, -6, 0.86], [28, -44, 0.8]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 -42H34V0H-34Z" fill="#8a6a44"/><path d="M-34 -42H34M-34 -21H34M-34 0H34" stroke="#5a4028" stroke-width="4"/><path d="M-9 -29h18v13h-18Z" fill="#f4ead4"/></g>`).join("")}</g>`;
  return "";
}
const tdCases = (() => { let s = 11; const q = () => (s = (s * 16807) % 2147483647) / 2147483647, C = [-6.6, -5.9, -5.1, -4.5, -3.7, -0.9, -0.2, 0.6, 5.4, 6.1, 9.8, 10.5, 11.3].flatMap(a => { const r = 4350 - q() * 26, z = 1.35 + q() * 0.5; return [a, a + 24].map(g => `<g transform="translate(${(800 + r * Math.sin(g * Math.PI / 180)).toFixed(0)} ${(4878 - r * Math.cos(g * Math.PI / 180)).toFixed(0)}) rotate(${g}) scale(${z.toFixed(2)})"><path d="M-13 0V-15H13V0Z" fill="#7a5034"/><path d="M-17 -14L0 -28L17 -14Z" fill="#c9583a"/><path d="M6 -22V-31H11V-18Z" fill="#5a3a26"/><rect x="-7" y="-11" width="7" height="8" fill="#ffe08a"/><circle cx="-3" cy="-7" r="15" fill="#ffd27a" opacity="0.18"/></g>`); }).join(""); return `<g class="ml-plan" style="transform-origin:800px 4878px">${C}</g>`; })();
const tdCelAra = () => tdPobleTornat() ? TD_ESTACIO_SALES.cel.replace('<g class="ml-sol">', () => `${tdCases}<g class="ml-sol">`) : TD_ESTACIO_SALES.cel;
const tdPobleAlPlanol = () => tdPobleTornat() ? [[-95, 40], [-62, 58], [-124, 66], [88, -64], [116, -40]].slice(0, tdPrimCases()).map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-9 0V-10H9V0Z" fill="#7a5034"/><path d="M-12 -9L0 -20L12 -9Z" fill="#c9583a"/><rect x="-4" y="-8" width="6" height="6" fill="#ffe08a"/></g>`).join("") : "";

// ---------------------------------------------------------------- frases noves, de quan ja us coneixeu de veres (xarrada.js: tria, [quina, valor])
for (const [w, L] of Object.entries({
  tofol: [
    { c: [10, 15], tria: ["rellotge", 1], t: "content: Hui m'ha despertat el rellotge. ¶ sorpres: M'havia oblidat que servien per a això." }, { c: [10, 15], tria: ["rellotge", 2], t: "normal: Són les cinc i vint. ¶ pensa: No em mires així. En algun lloc, ho són." },
    { c: [10, 15], t: "pensa: Saps quins ajudants valen la pena? Els que no diuen «jo ja t'ho deia». ¶ content: Tu no ho dius. Ho penses, però no ho dius." }, { c: [10, 15], t: "preocupat: He somiat que feia unes ulleres per a mi. ¶ normal: Em vaig despertar abans de posar-me-les.", o: [["Fem-les", 3, "sorpres: De veres? ¶ enfadat: No! Bé. Ja ho parlarem."], ["Quin malson", 1, "content: Tampoc tant! ¶ pensa: Un poc sí."]] },
  ],
  ona: [
    { c: [10, 15], tria: ["caixa", 1], t: "preocupat: Encara em sap mal haver obert la caixa. ¶ content: Però Set diu que els regals també s'obrin sense preguntar. En sap molt!" }, { c: [10, 15], tria: ["caixa", 2], t: "content: Vam fer bé d'esperar Set. ¶ riu: Has vist quina cara? Era tot ulls! Bé, és tot ulls sempre!" },
    { c: [10, 15], t: "normal: He trobat una ampolla amb un missatge. ¶ sorpres: Deia «si trobes açò, fes una volta». ¶ riu: N'he fet tres, per si de cas!" }, { c: [10, 15], t: "preocupat: I quan ho haja tornat tot? Què buscaré? ¶ content: No m'ho digues! Ja ho buscaré!", o: [["Sempre es perd alguna cosa", 3, "riu: És veritat! La gent és un desastre! Quina sort!"], ["Descansaràs", 1, "sorpres: Descansar? Com? ¶ normal: M'hauràs d'ensenyar."]] },
  ],
  set: [
    { c: [10, 15], tria: ["nit84", 1], t: "content: Hui he dit «falta Set» en veu alta. Quatre vegades. ¶ normal: M'agrada com sona." }, { c: [10, 15], tria: ["nit84", 2], t: "normal: Hui tampoc t'ho pregunte. ¶ content: Però he obert la porta un poc. La de preguntar. És una manera de dir." },
    { c: [10, 15], t: "sorpres: Setze! ¶ content: He comptat fins a setze i no ha passat res roí! ¶ normal: Demà, fins a dèsset." }, { c: [10, 15], t: "normal: Filomena diu que les coses que fan por s'han de fer agafat d'algú. ¶ preocupat: Tinc dues mans. Me'n deixes una?", o: [["Té", 3, "content: Està calenta! ¶ normal: Avisa'm si vols que te la torne."], ["Per a què?", -1, "trist: Per a res. ¶ normal: Era per tindre-la."]] },
  ],
  filo: [
    { c: [10, 15], t: "content: Hui hi ha hagut huit persones a dinar. Huit! ¶ compta: He fet per a trenta. ¶ normal: Mai se sap." }, { c: [10, 15], t: "normal: El forner ja torna a enfornar. ¶ content: El pa li ix cremat, com sempre. Quina alegria." },
    { c: [10, 15], t: "compta: Trenta-un, trenta-dos, trenta… ¶ preocupat: Què estava comptant? ¶ normal: Res. Devia estar bé, si no me'n recorde." }, { c: [10, 15], t: "normal: T'he fet un gorret. ¶ content: No fa fred, ja ho sé. És per a quan en faça i jo no et veja.", o: [["Me'l pose", 3, "content: Ai, que bonic que estàs. ¶ preocupat: Estira't això. Aixina."], ["Quin color…", 1, "enfadat: És mostassa! ¶ normal: És el que quedava."]] },
  ],
})) TD_XARRA[w].normal.push(...L);
