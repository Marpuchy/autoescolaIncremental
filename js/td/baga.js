// ===== ESTUDI: Baga, un personatge més de l'Estació (28/12) =====
// Tot el seu és ací: qui és, com creix, com parla, les missions, els minijocs i on viu. Els còmics, a comic-baga.js; les xarrades, a baga-xarrades.js; els
// dibuixos, a js/data/td-baga-art.js (tools/esbossos/baga_art.py). Fa servir els mateixos motors que els altres quatre (amistat.js, missions.js, xarrada.js).
// No ix en recórrer TD_NPCS (Object.keys): apareix més tard i per una altra porta (tdBagaCistell), i el que es fa «a tots» és per als quatre.
// Partida: npc.vist.baga0, npc.viu.baga, npc.mis.baga i npc.amis.baga, com els altres; els colors que tria qui juga, npc.tria.jers0-4 (1-8).
const TD_BAGA_DIES = 4, TD_BAGA_COL = ["#e8b83a", "#e0524e", "#3f9a8a", "#7a4aa8", "#ff9ad0", "#4a8ad8", "#8ac84a", "#f4ead4"], TD_BAGA_JERS = [1, 4, 2, 3, 5]; // (el jersei, si encara no s'ha triat)
Object.defineProperty(TD_NPCS, "baga", { value: { nom: "Baga", trobat: "baga0", tard: true } });
const tdBagaEtapa = () => Math.min(3, tdMisFetes("baga")); // creix amb cada missió gran
const tdBagaJersei = () => TD_BAGA_JERS.map((c, i) => TD_BAGA_COL[(tdMeu().npc.tria[`jers${i}`] || c) - 1]);
const tdBagaArt = (s = tdBagaEtapa()) => { const A = TD_BAGA_ART[s]; if (s !== 2) return A; const J = tdBagaJersei(); return { ...A, cos: A.cos.replace(/@@J(\d)@@/g, (_, i) => J[i]) }; };
// (s'afig als dibuixos dels altres quan es descarreguen: lobby.js, tdAct2Load)
function tdBagaDibuix() { if (typeof TD_ESTACIO_ART === "undefined" || typeof TD_BAGA_ART === "undefined" || "baga" in TD_ESTACIO_ART) return; Object.defineProperty(TD_ESTACIO_ART, "baga", { get: () => tdBagaArt() }); Object.defineProperty(TDE_CAP, "baga", { get: () => tdBagaArt().cap }); }

// ---------------------------------------------------------------- com parla: li ixen «sh» on no toquen, a l'atzar, i cada vegada menys
const TD_BAGA_XX = [0.62, 0.34, 0.12, 0];
function tdBagaParla(t, p = TD_BAGA_XX[tdBagaEtapa()], azar = Math.random) {
  return t.replace(/\p{L}+/gu, m => { if (m.length < 2 || m === "Baga" || azar() >= p) return m; return m.replace(/ss|s(?!h)|ç|z|c(?=[eiéèíï])/giu, s => s[0] === s[0].toUpperCase() ? "Sh" : "sh"); });
}

// ---------------------------------------------------------------- l'arribada: quatre dies després, alguna cosa es mou dins del cistell de la llana, al mirador
const tdBagaHora = () => { const t = tdMeu().npc.dit.idofilo; return !!t && tdNpcIdo("filo") && !tdMeu().npc.viu.baga && Date.now() - t >= TD_BAGA_DIES * 864e5; };
const TD_BAGA_LLOC = [[482, 868, 104], [480, 872, 134], [478, 874, 166], [476, 876, 186]]; // a terra, davant del banc, entre les agulles i el cistell (a la dreta hi ha una cosa amagada). Cada vegada més gran
Object.defineProperty(TD_NPC_CASA, "baga", { get: () => TD_BAGA_LLOC[tdBagaEtapa()] }); Object.defineProperty(TD_NPC_VISITA, "baga", { value: [800, 850, 180] });
TD_ESTACIO[2].viu.push("baga");
const tdBagaCistell = i => i !== 2 || !tdBagaHora() ? [] : [{ spot: "cistell", title: "Alguna cosa es mou al cistell", hit: [600, 720, 150, 160], svg: `<g pointer-events="none"><g class="bg-mou"><circle cx="668" cy="794" r="22" fill="#c9302a"/><path d="M650 788Q668 772 686 786M648 798Q668 784 689 797" stroke="#ff8a7a" stroke-width="3" fill="none" stroke-linecap="round"/><g transform="translate(672 776) rotate(-7) scale(0.42)"><path d="M-34 0L-26 -46Q-24 -58 0 -58Q24 -58 26 -46L34 0Z" fill="#e8b84a"/><path d="M10 -57Q24 -56 26 -46L34 0H16Z" fill="#b07f22"/><path d="M-38 -4H38V7H-38Z" fill="#fff0b8"/></g></g><path d="M612 804Q672 818 732 804V814Q672 828 612 814Z" fill="#d8a868"/><g transform="translate(724 734)"><g class="npc-sura"><circle r="18" fill="#ffc23f" stroke="#2a1b0c" stroke-width="3"/><path d="M-5 -5Q-4 -11 1 -11T7 -4Q6 0 1 2V5" stroke="#2a1b0c" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="1" cy="10.5" r="2.6" fill="#2a1b0c"/></g></g></g>` }];
function tdBagaObri() { if (!tdBagaHora() || tdlg) return; tdComicOpen("bagaix", () => { const ara = Date.now(); tdMeuFes(S => { S.comics.bagaix ||= ara; S.npc.viu.baga ||= ara; }); tdSave(); tdOpenShip("sala3"); setTimeout(() => tdDialegObri("baga0"), 260); }); }
const tdBagaParlen = () => tdMeu().npc.viu.baga ? (tdNpcConegut("baga") ? false : (tdDialegObri("baga0"), true)) : true; // (si es va tancar la primera xarrada, torna a presentar-se)
let tdBagaDit = false; // (en entrar a la nau, una pista; una vegada per sessió)
const tdBagaAvis = () => { if (tdBagaDit || !tdBagaHora()) return; tdBagaDit = true; setTimeout(() => toast("🧺 Se sent alguna cosa al mirador", "good"), 1200); };

tdDialegs({
  baga0: { qui: ["baga"], nom: "Un soroll al cistell", per: "", lin: [["baga", "curiosa", "Hola. Tu qui eres? Jo soc jo."], ["baga", "normal", "Ací posa «Baga». Estava cosit dins. Això soc jo?"], ["baga", "content", "Sé comptar! Un, dos, tres, sis!"], ["baga", "curiosa", "Per què eres tan gran? Per què tens dues potes i prou? T'han caigut?"], ["baga", "pensa", "Este barret fa olor de sopa. De qui és?"]], despres: () => { if (!$("ship").hidden) tdShipGo(tdShipRoom); } },
  bagatofol: { qui: ["tofol", "baga"], niv: 2, nom: "Pols als ulls", per: "", lin: [["baga", "curiosa", "Per què tens els ulls mullats?", "preocupat"], ["tofol", "enfadat", "És pols. Ací dalt n'hi ha molta.", "curiosa"], ["baga", "pensa", "Ací dalt no hi ha terra. D'on ix la pols?"], ["tofol", "sorpres", "…Fas moltes preguntes, tu."], ["baga", "content", "Sí! I tu fas poques respostes!"], ["tofol", "trist", "Tens les seues mans. Les huit."], ["baga", "curiosa", "De qui?"], ["tofol", "content", "D'algú que també em feia seure quan jo no volia. Va. Seu. Et faré un tamboret de la teua mida.", "content"]] },
  bagaona: { qui: ["ona", "baga"], niv: 3, nom: "De qui eres", per: "", lin: [["ona", "content", "Jo torne les coses als seus amos! És la meua faena!"], ["baga", "curiosa", "I a mi, a qui em tornaràs?", "sorpres"], ["ona", "preocupat", "A tu? Tu no estàs perduda."], ["baga", "pensa", "Estava en un cistell. Ningú sabia que hi era. Això és perduda."], ["ona", "trist", "A mi també em van trobar aixina. Jo vaig tardar molts anys a preguntar-ho.", "preocupat"], ["baga", "curiosa", "I de qui eres?"], ["ona", "content", "D'ací. I tu també. Mira: ja t'he tornat!", "riu"]] },
  bagaella: { qui: ["baga"], niv: 8, nom: "Ma mare", per: "", lin: [["baga", "normal", "Tòfol diu que em semble a ella. Ona també. Tu també la coneixies."], ["baga", "curiosa", "Era alta?"], ["baga", "pensa", "Tots em conteu coses que deia. Les he apuntades. En tinc trenta-dues."], ["baga", "trist", "Però ningú em pot contar com sonava."], ["baga", "sorpres", "Ahir vaig dir «la jaqueta!» i Tòfol es va quedar quiet. Quiet del tot."], ["baga", "content", "Diu que sonava aixina."]] },
});

// ---------------------------------------------------------------- les missions (missions.js)
TD_MISSIONS.baga = [
  { cor: 5, nom: "El primer nus", lluny: "set", passos: [
    { lin: [["curiosa", "Què fan estes dues? Les agulles. Per a què són?"], ["sorpres", "He provat! Mira! He fet… he fet…"], ["preocupat", "No em puc moure. Crec que m'he teixit a mi."]],
      o: [["[Desfer-la a poc a poc]", 3, "riu: Em fas pessigolles! ¶ content: Ja! Una pota, dues potes, tres… totes les potes!"], ["No et mogues", 3, "preocupat: No puc. Eixe és el problema. ¶ content: …Ara sí!"]] },
    { qui: ["tofol", "baga"], lin: [["tofol", "normal", "Primera lliçó. Les mans."], ["baga", "curiosa", "Quines?"], ["tofol", "pensa", "…Totes. Una aguanta, l'altra fa. I si et tremolen, és pel fred."], ["baga", "curiosa", "I si no fa fred?"], ["tofol", "content", "Sempre fa fred, xiqueta. Sempre és pel fred.", "content"]] },
    { qui: ["ona", "baga"], lin: [["ona", "content", "Segona lliçó! Si se t'escapa un punt, no plores. Busca'l!"], ["baga", "sorpres", "Els punts s'escapen?"], ["ona", "riu", "Tots! Però mai se'n van lluny. Mira baix!"], ["baga", "content", "N'hi ha un! És menut! Està assustat!", "riu"], ["ona", "content", "Doncs digues-li que ja està. I torna'l a pujar."]] },
    { lin: [["content", "Ja sé! Mans, fred i buscar baix!"], ["normal", "Vull fer una cosa per a algú que estiga lluny. Que si està lluny segur que té fred."], ["curiosa", "Qui està lluny?"]],
      o: [["Set", 3, "curiosa: Eixe és el de les postals? El que diu hola? ¶ content: Li faré una bufanda! Què és una bufanda?"], ["Un amic amb la mà de huit dits", 3, "sorpres: HUIT? Com jo! ¶ content: Li faré una bufanda. Molt llarga. Bé, el que isca."]] },
    { joc: "nus", abans: "content: Jo teixisc i tu mires! ¶ pensa: Si m'equivoque m'ho dius. Però fluixet." },
    { comic: "bagabufanda" },
    { lin: [["riu", "LI HA AGRADAT! La porta posada! L'has vista?"], ["curiosa", "I el senyor del costat riu. Per què riu? Per què té la cara arrugada? El van guardar mal plegat?"], ["content", "I el barret ja no em cap. Mira. Em cau d'un costat."], ["normal", "Ona diu que això és créixer. No fa mal."]] },
  ] },
  { cor: 10, nom: "El jersei més lleig del món", cal: { tofol: 8, ona: 8 }, passos: [
    { lin: [["enfadat", "No ix!"], ["enfadat", "He mirat els seus jerseis un per un. Els punts són tots iguals. Tots! I els meus van cada u per on vol."], ["trist", "Ella ho feia bé. Jo soc filla d'ella i ho faig mal. Alguna cosa no quadra."]],
      o: [["El seu primer també era horrorós", 3, "sorpres: El seu? ¶ pensa: Una manta? Amb un costat més llarg que l'altre? ¶ curiosa: …I la va regalar?"], ["No cal que siga com el seu", 3, "pensa: No cal? ¶ curiosa: Això es pot? Fer-lo mal expressament? ¶ sorpres: No mal. Meu."]] },
    { qui: ["tofol", "baga"], lin: [["baga", "curiosa", "Tòfol. Els teus peücs estan foradats. Per què no els tires?"], ["tofol", "enfadat", "Tirar-los! Són els millors que tinc!", "sorpres"], ["baga", "pensa", "Però si no són perfectes."], ["tofol", "pensa", "Un és mig dit més llarg. El dret. Me'n vaig adonar el primer dia."], ["baga", "curiosa", "I no li ho vas dir?"], ["tofol", "content", "Per què? És el que em calfa més.", "content"]] },
    { lin: [["content", "Ja ho tinc. En faré un de meu. I tu tries els colors, que tu en saps."], ["riu", "No val dir que són lletjos. Encara que ho siguen. SOBRETOT si ho són!"]] },
    { joc: "lliure", abans: "content: Tria! El que vulgues! Ací no hi ha res que estiga mal!" },
    { comic: "bagajersei" },
    { lin: [["riu", "Els porteu TOTS! Que lletjos! Que lletjos que aneu!"], ["content", "Tòfol diu que li pica. I no se'l lleva. L'he vist dormir amb ell."], ["normal", "He pensat una cosa. Ella teixia perquè ningú tinguera fred. No perquè quedara bonic."], ["content", "Doncs jo ja sé teixir."]] },
  ] },
  { cor: 15, nom: "Pas enrere", cal: { tofol: 10, ona: 10 }, passos: [
    { lin: [["normal", "He acabat d'ordenar el cistell. Tres mesos. Tenia llana de color de quasi tot."], ["pensa", "I al fons hi ha un paper amb un dibuix: una cabanya, un ganxo al sostre i una fletxa."], ["preocupat", "És la seua lletra. Vols anar-hi tu primer? Jo vinc darrere. Un poc darrere."]],
      o: [["Hi anem junts", 3, "content: Junts. ¶ normal: Però tu obris la porta."], ["Jo vaig davant", 3, "normal: Val. ¶ pensa: Si és trist, m'avises. Si és bonic, també."]] },
    { busca: "mitges", recorda: ["normal: És a la taigà, a la cabanya d'ella. ¶ pensa: On penjava del sostre. Mira pel voltant de la llar.", "preocupat: Encara no l'has trobat? ¶ normal: No passa res. Porta molt de temps esperant. Un dia més no li fa mal."] },
    { lin: [["sorpres", "És una bufanda. Igual que la seua. Però menuda."], ["trist", "I està a mitges. Té les agulles posades encara."], ["pensa", "Hi ha una etiqueta. «Per a Baga. He deixat el final perquè el fem juntes.»"], ["trist", "…Ho sabia. Sabia que vindria jo."], ["normal", "No la vull acabar a soles. M'ajudes? Una passada tu i una jo."]] },
    { joc: "quatremans", abans: "normal: A poc a poc. Una passada tu i una jo. ¶ content: Si algú s'equivoca, pas enrere. El pas enrere també fa bufanda." },
    { comic: "bagafi" },
    { lin: [["content", "Calfa. Calfa molt."], ["normal", "Ja sé el secret, saps? El que no està en cap llibre. Una passada per a tu i una per a qui se l'ha de posar."], ["pensa", "El vaig descobrir ahir. I quan vaig dir-ho en veu alta, em va semblar que ja me l'havien contat."], ["content", "Tens la jaqueta oberta. Corda-te-la."], ["riu", "Fins dalt. FINS DALT!"]] },
  ] },
];
TD_MISSIO_FALTA.baga = { ido: "pensa: Vull fer una cosa per a algú que estiga lluny. ¶ curiosa: Però estem tots ací. Set també. ¶ normal: M'espere. Quan algú se'n vaja lluny, m'avises?" };
TD_MISSIO_FALTA_2.baga = { tofol: "pensa: Tòfol porta uns peücs foradats i no els tira. Li vull preguntar per què. ¶ preocupat: Però em fa cosa. Fes-te'n més amic i m'acompanyes.", ona: "curiosa: Ona diu que té una cosa per ensenyar-me i que encara no toca. ¶ normal: Si foreu més amics, tocaria abans?" };
TD_MISSIO_FALTA_3.baga = { tofol: "normal: He trobat un paper al fons del cistell. No m'atrevisc a desplegar-lo. ¶ pensa: Quan Tòfol i tu sigueu més amics, el mirem tots. Que si plore, que hi haja gent.", ona: "normal: He trobat un paper al fons del cistell. ¶ pensa: Ona sap què s'ha de fer amb les coses que algú va deixar. Fes-te'n més amic i li ho preguntem." };
Object.assign(TD_OBJECTES, { mitges: { de: "baga", sala: "glf", nom: "Una cosa penjada, a mitges", trobat: "🧣 Una bufanda a mitges, amb les agulles posades", dibuix: () => '<path d="M0 -400V-92" stroke="#f4e6d0" stroke-width="3"/><path d="M-34 -92H34" stroke="#8a5e20" stroke-width="7" stroke-linecap="round"/><path d="M-26 -92H26L30 -20Q24 -14 18 -20T4 -20T-10 -20T-26 -20Z" fill="#e0a93a"/><path d="M10 -92H26L30 -20Q24 -14 18 -20Z" fill="#b8801c"/><path d="M-22 -72l8 8l8 -7l8 9l8 -8l8 8l8 -8M-23 -44l8 8l8 -7l8 9l8 -8l8 8l10 -8" stroke="#ffd87a" stroke-width="3" fill="none"/><path d="M-40 -30L34 -10M40 -32L-32 -8" stroke="#e8d0a0" stroke-width="5" stroke-linecap="round"/><circle cx="-42" cy="-31" r="5" fill="#3f8a7a"/><circle cx="42" cy="-33" r="5" fill="#3f8a7a"/><path d="M-24 -20Q-40 6 -14 6T14 14" stroke="#e0a93a" stroke-width="3.5" fill="none" stroke-linecap="round"/>' } });
Object.assign(TD_OBJ_LLOC, { mitges: [208, 330, 1] });

// ---------------------------------------------------------------- els minijocs (jocs-estacio.js)
const tdBagaPunt = (x, y, c, col, o = 1) => c === "D" ? `<path d="M${x - 13} ${y - 11}Q${x - 2} ${y - 6} ${x} ${y + 12}Q${x + 2} ${y - 6} ${x + 13} ${y - 11}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>` : `<path d="M${x - 14} ${y + 3}Q${x - 7} ${y - 10} ${x} ${y + 1}T${x + 14} ${y - 2}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" opacity="${o}"/>`;
const tdBagaMini = (cara, x, y, h) => `<svg class="bg-mini" x="${x - h * 0.47}" y="${y - h}" width="${h * 0.94}" height="${h}" viewBox="0 0 240 256">${tdNpcSvg("baga", cara).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg>`;
// el primer nus: ella fa la passada i s'equivoca; cal tocar els punts que no són com els del dibuix. [el dibuix, on s'equivoca]
const TD_NUS = [["DDRDDR", [3]], ["RDRDDRRD", [2, 5]], ["DRRDRDDRDR", [1, 4, 8]]];
TD_MINI.nus = { titol: "El primer nus", rondes: TD_NUS.length, ajuda: "Dalt, el dibuix. Baix, el que ha fet ella. Toca els punts que no són iguals.",
  pinta(J) {
    const [F, M] = TD_NUS[J.ronda], n = F.length, w = 380 / n, X = i => 10 + w * (i + 0.5), be = new Set(), nom = c => c === "D" ? "dret" : "revés"; let cara = "content"; J.mal = () => M.filter(i => !be.has(i));
    const fet = i => M.includes(i) && !be.has(i) ? (F[i] === "D" ? "R" : "D") : F[i], z = Math.min(1, w / 34);
    const pinta = (ara = -1) => { J.cos.innerHTML = `<svg class="mj-tauler mj-llana" viewBox="0 0 400 320" role="group" aria-label="El dibuix: ${[...F].map(nom).join(", ")}"><rect width="400" height="320" rx="18" fill="#2c2440"/><rect x="8" y="16" width="384" height="58" rx="12" fill="#443a66"/>${[...F].map((c, i) => `<g transform="translate(${X(i)} 45) scale(${z})">${tdBagaPunt(0, 0, c, "#fff4e0", 0.85)}</g>`).join("")}
        <path d="M6 150H394" stroke="#c9a87a" stroke-width="7" stroke-linecap="round"/><circle cx="394" cy="150" r="9" fill="#e8b84a"/>${[...F].map((c, i) => `<g class="${i === ara ? "bg-torna" : ""}" transform="translate(${X(i)} 122) scale(${z})">${tdBagaPunt(0, 0, fet(i), be.has(i) ? "#7dffa0" : "#e8604a")}</g><rect data-nus="${i}" tabindex="0" role="button" aria-label="Punt ${i + 1}: ${nom(fet(i))}" x="${X(i) - w / 2}" y="82" width="${w}" height="66" fill="transparent" style="cursor:pointer"/>`).join("")}${tdBagaMini(cara, 200, 312, 150)}</svg>`; };
    const toca = i => { if (J.feta || be.has(i)) return; if (!M.includes(i)) { cara = "preocupat"; J.diu(tdBagaParla(["Ixe està bé! Crec.", "Ixe no, que ixe m'ha costat molt!", "Segur? Mira'l millor."][i % 3])); return pinta(); }
      be.add(i); cara = "sorpres"; J.diu(tdBagaParla(["Ai! Ixe s'havia girat!", "Ui. Pas enrere!", "Ja et tinc, punt!"][be.size % 3])); if (be.size < M.length) return pinta(i); cara = "riu"; pinta(i); J.guanya(tdBagaParla(["Un nus! He fet un nus bo!", "Ja quasi no m'enganxe!", "És una bufanda! És molt curta! És una BUFANDA!"][J.ronda])); };
    J.cos.onclick = ev => { const b = ev.target.closest("[data-nus]"); if (b) toca(+b.dataset.nus); };
    J.cos.onkeydown = ev => { const b = ev.target.closest?.("[data-nus]"); if (!b || (ev.key !== "Enter" && ev.key !== " ")) return; ev.preventDefault(); const i = +b.dataset.nus; toca(i); J.cos.querySelector(`[data-nus="${i}"]`)?.focus({ preventScroll: true }); };
    pinta();
  } };
// punt lliure: cinc tires i huit colors. No hi ha res mal fet; el que es tria és el que porta ella (i els altres, al còmic)
TD_MINI.lliure = { titol: "El jersei més lleig del món", rondes: 1, ajuda: "Toca cada tros per a canviar-li el color. Ací no hi ha errades.",
  pinta(J) {
    const N = tdMeu().npc, C = TD_BAGA_JERS.map((c, i) => N.tria[`jers${i}`] || c), NOM = ["El cos", "La ratlla de dalt", "La del mig", "La de baix", "Els botons"], TO = ["groc", "roig", "verd", "lila", "rosa", "blau", "verd clar", "cru"]; let tocs = 0; J.colors = () => [...C];
    const pinta = (f = -1) => { const c = i => TD_BAGA_COL[C[i] - 1]; const z = (i, d) => `<g data-tros="${i}" tabindex="0" role="button" aria-label="${NOM[i]}: ${TO[C[i] - 1]}" style="cursor:pointer" class="${f === i ? "bg-torna" : ""}">${d}</g>`;
      J.cos.innerHTML = `<svg class="mj-tauler mj-llana" viewBox="0 0 400 320"><rect width="400" height="320" rx="18" fill="#2c2440"/>${z(0, `<path d="M112 62Q200 28 262 66L352 120L330 176L282 152L288 290L108 262L112 150L46 236L8 200Z" fill="${c(0)}" stroke="#1f1836" stroke-width="6" stroke-linejoin="round"/>`)}${z(1, `<path d="M113 98L280 104" stroke="${c(1)}" stroke-width="26"/>`)}${z(2, `<path d="M112 152L283 166" stroke="${c(2)}" stroke-width="32"/>`)}${z(3, `<path d="M110 212L285 236" stroke="${c(3)}" stroke-width="38"/>`)}${z(4, [[172, 124, 13], [226, 190, 17], [150, 236, 11]].map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q + 9}" fill="transparent"/><circle cx="${x}" cy="${y}" r="${q}" fill="${c(4)}" stroke="#1f1836" stroke-width="4"/><path d="M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8" stroke="#1f1836" stroke-width="3"/>`).join(""))}<path d="M112 62Q200 28 262 66Q190 92 112 62Z" fill="#1f1836" opacity="0.5" pointer-events="none"/><path d="M286 288q14 14 4 28" stroke="${c(1)}" stroke-width="5" fill="none" stroke-linecap="round"/></svg><div class="mj-ops"><button data-lli="atzar">Sorpresa</button><button data-lli="ja">Acabat!</button></div>`; };
    const toca = i => { C[i] = C[i] % TD_BAGA_COL.length + 1; tocs++; pinta(i); if (tocs % 3 === 1) J.diu(tdBagaParla(["Ui, que lleig! M'encanta!", "Això fa mal als ulls. Més!", "Este color, qui l'ha inventat?", "No combina gens. Perfecte!", "Una màniga llarga i una curta. Com la vida, diu Tòfol."][Math.floor(tocs / 3) % 5])); };
    J.cos.onclick = ev => { if (J.feta) return; const g = ev.target.closest("[data-tros]"), b = ev.target.closest("[data-lli]")?.dataset.lli; if (g) return toca(+g.dataset.tros); if (b === "atzar") { for (let i = 0; i < 5; i++) C[i] = 1 + Math.floor(Math.random() * 8); pinta(); J.diu(tdBagaParla("Hala! Quin susto!")); } else if (b === "ja") { tdNpcFes(Q => C.forEach((c, i) => { Q.tria[`jers${i}`] = c; })); J.guanya(tdBagaParla("És horrorós. És MEU!")); } };
    J.cos.onkeydown = ev => { const g = ev.target.closest?.("[data-tros]"); if (!g || (ev.key !== "Enter" && ev.key !== " ")) return; ev.preventDefault(); const i = +g.dataset.tros; toca(i); J.cos.querySelector(`[data-tros="${i}"]`)?.focus({ preventScroll: true }); };
    pinta(); J.diu(tdBagaParla("Tria, tria!"));
  } };
// a quatre mans: una passada tu i una ella. Si no l'esperes, t'ho diu; a mitan se n'escapa un, i es fa pas enrere. No es pot perdre
const TD_MANS = { n: 24, cau: 14, diu: { 2: "Una per a tu.", 5: "I una per a qui se l'ha de posar.", 9: "Mira. Van iguals, els teus i els meus.", 12: "Ella feia açò cada nit?", 18: "Ja quasi. No córregues.", 22: "No vull que s'acabe. Bé, sí. Bé." } };
TD_MINI.quatremans = { titol: "A quatre mans", rondes: 1, ajuda: "Fes el teu punt i espera el seu. Una passada tu i una ella.",
  pinta(J) {
    const { n: N, cau, diu } = TD_MANS; let n = 0, torn = true, caigut = false, enrere = false, t = 0; J.quants = () => ({ n, torn, enrere }); J.net = () => clearTimeout(t);
    J.cos.innerHTML = `<svg class="mj-tauler mj-llana" viewBox="0 0 400 320" aria-hidden="true"><rect width="400" height="320" rx="18" fill="#2c2440"/><circle cx="200" cy="20" r="230" fill="#ffd27a" opacity="0.06"/><path d="M118 34H282V74H118Z" fill="#e0a93a"/><path d="M122 46l13 12l13 -11l13 12l13 -11l13 12l13 -11l13 12l13 -11l13 12l13 -11l13 12" stroke="#ffd87a" stroke-width="5" fill="none"/><g class="bg-punts"></g><g class="bg-ella"></g></svg><div class="mj-ops"><button data-mans="1">El teu punt</button></div>`;
    const P = J.cos.querySelector(".bg-punts"), El = J.cos.querySelector(".bg-ella"), B = J.cos.querySelector("[data-mans]"), lloc = i => [138 + (i % 6) * 25, 92 + Math.floor(i / 6) * 28];
    const cara = c => { El.innerHTML = tdBagaMini(c, 200, 318, 118); }, pinta = (nou = false) => { P.innerHTML = `<path d="M118 73H282V${82 + Math.ceil(n / 6) * 28}H118Z" fill="#b8801c"/>` + Array.from({ length: n }, (_, i) => { const [x, y] = lloc(i); return `<g class="${nou && i === n - 1 ? "mj-punt1" : ""}">${tdBagaPunt(x, y, "D", i % 2 ? "#c9c0ea" : "#ffc23f")}</g>`; }).join(""); };
    const seg = () => { if (diu[n]) J.diu(diu[n]); if (n === N) { B.disabled = true; cara("content"); return J.guanya("Ja està. L'hem acabada."); } if (n === cau && !caigut) { caigut = enrere = true; cara("sorpres"); B.textContent = "Pas enrere"; B.disabled = false; torn = true; return J.diu("Se n'ha escapat un! No passa res. Pas enrere."); } };
    J.cos.onclick = ev => { if (J.feta || !ev.target.closest("[data-mans]")) return;
      if (enrere) { n -= 2; enrere = false; pinta(); cara("content"); B.textContent = "El teu punt"; return J.diu("Ja està. Ara, altra vegada. Tu."); }
      if (!torn) { cara("riu"); return J.diu(["Espera'm!", "Ara em toca a mi!", "Que corres molt!"][n % 3]); }
      n++; torn = false; pinta(true); seg(); if (n === N) return; B.classList.add("bg-espera"); t = setTimeout(() => { if (tdMini !== J || J.feta) return; n++; torn = true; B.classList.remove("bg-espera"); pinta(true); cara(n > 16 ? "content" : "normal"); seg(); }, J.calm ? 350 : 700); };
    cara("normal"); B.focus({ preventScroll: true });
  } };

// ---------------------------------------------------------------- la postal que contesta la bufanda (missions-3.js: tdPostals), i el racó, al final
const TD_POSTAL_BAGA = TD_POSTALS.push(["La bufanda", "He rebut un paquet. És una bufanda de quatre dits. Em cap justa: el meu coll només en fa mig. Biel diu que m'afavorix. No me la lleve ni per a comptar.", "🧣"]) - 1;
// el que queda al racó quan ja l'heu acabat: el jersei lleig, estés amb els altres
const tdBagaRaco = () => { if (tdMisFetes("baga") < 3) return ""; const J = tdBagaJersei(); return `<g transform="translate(466 480) rotate(-4) scale(0.95)" pointer-events="none"><g class="gl-roba"><path d="M-13 0L-34 14L-28 24L-13 15V36L15 32V15L22 18L25 9L13 0Q0 8 -13 0Z" fill="${J[0]}" stroke="#1f1836" stroke-width="1.6"/><path d="M-13 9L14 10" stroke="${J[1]}" stroke-width="4"/><path d="M-13 18L15 20" stroke="${J[2]}" stroke-width="5"/><path d="M-13 28L15 27" stroke="${J[3]}" stroke-width="5"/><circle cx="-3" cy="14" r="2.6" fill="${J[4]}"/><circle cx="6" cy="24" r="3" fill="${J[4]}"/></g></g>`; };
