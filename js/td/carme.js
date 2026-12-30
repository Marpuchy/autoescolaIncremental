// ===== ESTUDI: Carme, al taller de l'Estació, i les peces de metall (Marc, 30/12) =====
// Ve a viure al taller quan teniu les restes del Cor de la Forja (tdForjaHeart). Té el seu banc, i la farga va enmig, entre el de Tòfol i el d'ella.
// Mentre Tòfol no hi viu, la farga està apagada i diu que li falta un ajudant. Quan hi són els dos, blinda les peces ja fusionades: es tria, es paga en
// saber i ixen de metall. Una de metall fa el mateix efecte a tots els planetes (tdArtAway, state.js). No es desfà; a l'armari es pot triar quin dels dos aspectes es veu.
// Partida: td.metall[id] = quan es va fer; npc.vist.carme0, que ja s'ha presentat; npc.dit.carme1, que ja t'ha contat el que fa.
// No ix en recórrer TD_NPCS (com Baga): no té cors ni missions. Mentre la Forja no està oberta, a la web no n'hi ha res.
const TD_METALL_PREU = 75000;
const tdCarmeOn = () => tdForjaOn() && !!tdCarme && tdEstacioOberta() && tdForjaHeart(), tdCarmeFoc = () => tdCarmeOn() && tdNpcViu("tofol");
if (tdForjaOn()) {
  Object.defineProperty(TD_NPCS, "carme", { value: { nom: "Carme", trobat: "carme0", tard: true } });
  Object.defineProperty(TD_NPC_CASA, "carme", { value: [958, 872, 262] }); // x, peus, alçària
  Object.defineProperty(TDE_CAP, "carme", { value: "40 -14 160 160" });
}
// (s'afig als dibuixos dels altres quan es descarreguen: lobby.js, tdAct2Load)
function tdCarmeDibuix() { if (tdForjaOn() && typeof TD_ESTACIO_ART !== "undefined" && !("carme" in TD_ESTACIO_ART)) Object.defineProperty(TD_ESTACIO_ART, "carme", { value: { nom: "Carme", fons: ["#2a1a14", "#5a2f1c"], car: {} } }); }
const tdCarmeSvg = (cara, vb = "0 0 240 256", o = {}) => tdIdsUnics(`<svg viewBox="${vb}" aria-hidden="true">${tdCarme({ postura: "dreta", ...o, cara: cara === "cansada" || cara === "trist" ? "cansada" : cara === "por" || cara === "preocupat" ? "por" : "normal", boca: true })}</svg>`);

// ---------------------------------------------------------------- el taller: la farga enmig i el seu banc
const tdFargaSvg = foc => { // peus a (0,0)
  const M = "#4a4450", M2 = "#332e3a", ll = "#d8a04a", P = (d, f, x = "") => `<path d="${d}" fill="${f}" ${x}/>`, L = (d, c, w, x = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  return `<ellipse cx="0" cy="-2" rx="104" ry="13" fill="#000" opacity=".35"/>
    ${/* campana i fumeral, que va al sostre */P("M-20 -900H20V-318H-20Z", M)}${P("M4 -900H20V-318H4Z", M2)}${[-760, -640, -520, -400].map(y => P(`M-25 ${y}H25V${y + 14}H-25Z`, "#94692a") + P(`M-25 ${y}H25V${y + 4}H-25Z`, "#f0cf86")).join("")}
    ${P("M-24 -322H24L88 -214H-88Z", M)}${P("M4 -322H24L88 -214H16Z", M2)}${P("M-94 -220H94V-202H-94Z", "#94692a")}${P("M-94 -220H94V-214H-94Z", "#f0cf86")}${[-70, -35, 0, 35, 70].map(x => `<circle cx="${x}" cy="-208" r="3" fill="#2a1b0c"/>`).join("")}
    ${L("M-80 -204V-116M80 -204V-116", "#6a5a4a", 9)}${L("M-82 -204V-116", "#9a8468", 3)}
    ${/* la pica, amb les restes del Cor */foc ? '<ellipse cx="0" cy="-128" rx="78" ry="46" fill="#ff8a2a" opacity=".22"/>' : ""}${P("M-86 -122H86L72 -84H-72Z", "#5a4238")}${P("M10 -122H86L72 -84H14Z", "#40302a")}
    ${foc ? `<g transform="translate(-30 -116)"><path class="fus-foc" d="M-34 0Q-40 -34 -16 -56Q-16 -36 -4 -42Q-8 -70 16 -84Q14 -56 32 -46Q50 -26 40 0Z" fill="#ff8a2a"/></g><g transform="translate(26 -116)"><path class="fus-foc b" d="M-30 0Q-32 -26 -12 -40Q-10 -26 0 -32Q0 -54 18 -62Q16 -40 28 -32Q40 -18 34 0Z" fill="#ff6a1e"/></g><path class="fus-foc b" d="M-34 -116Q-34 -142 -10 -156Q8 -142 26 -150Q40 -134 34 -116Z" fill="#ffe27a"/>` : ""}
    ${[[-58, -118, 15], [-34, -122, 13], [-12, -118, 16], [14, -122, 14], [38, -118, 16], [60, -119, 13]].map(([x, y, r], i) => `<path d="M${x - r} ${y + 5}L${x - r * .6} ${y - r * .6}L${x + r * .3} ${y - r * .8}L${x + r} ${y}L${x + r * .6} ${y + 8}Z" fill="${foc ? ["#7a2a14", "#c8481c", "#a03a18"][i % 3] : ["#3a3440", "#2a2530", "#453e4a"][i % 3]}"/>${foc ? L(`M${x - r * .5} ${y + 1}L${x} ${y - r * .4}L${x + r * .5} ${y}`, "#ffc45a", 2) : ""}`).join("")}
    <g transform="translate(2 ${foc ? -136 : -130}) scale(.62)">${tdForjaTros(0, -24, 0, -12, foc ? "M-5 -4L1 1L6 4" : "")}${tdForjaTros(3, 12, 2, 10, foc ? "M-7 -2L0 -1L6 3" : "")}</g>
    ${P("M-90 -124H90V-112H-90Z", "#8a93a2")}${P("M-90 -124H90V-120H-90Z", "#c4ccd8")}
    ${/* el cos, de pedra */P("M-76 -88H76V0H-76Z", "#6a5a50")}${P("M16 -88H76V0H16Z", "#54463e")}${L("M-76 -58H76M-76 -30H76M-40 -88V-58M4 -88V-58M46 -88V-58M-58 -58V-30M-16 -58V-30M26 -58V-30M58 -58V-30M-40 -30V0M4 -30V0M46 -30V0", "#3a302a", 3)}
    ${/* la manxa: qui falta */`<g transform="translate(-112 -58)">${P("M-30 -26L34 -8V8L-30 26Z", "#8a4f2c")}${L("M-22 -23V23M-10 -19V19M2 -15V15M14 -12V12", "#5a2f18", 3)}${P("M-34 -30L36 -9V-3L-34 -22ZM-34 30L36 9V3L-34 22Z", ll)}${L("M-34 -26L-52 -44", "#a8743f", 7)}${P("M34 -6H46V6H34Z", "#8a93a2")}</g>`}`;
};
const tdCarmeBanc = foc => { // dalt a l'esquerra, (0,0) és a terra, enmig
  const P = (d, f, x = "") => `<path d="${d}" fill="${f}" ${x}/>`, L = (d, c, w, x = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  return `<ellipse cx="0" cy="0" rx="132" ry="13" fill="#000" opacity=".35"/>
    ${P("M-112 -92H112V-4H-112Z", "#6b3f22")}${P("M20 -92H112V-4H20Z", "#54301a")}${L("M-112 -48H112M-6 -92V-4", "#3a2010", 4)}${[[-60, -70], [54, -70], [-60, -26], [54, -26]].map(([x, y]) => P(`M${x - 16} ${y - 4}H${x + 16}V${y + 4}H${x - 16}Z`, "#e8b45a")).join("")}
    ${P("M-126 -108H126V-90H-126Z", "#a8683c")}${P("M-126 -108H126V-102H-126Z", "#cf9058")}${P("M-104 -4H-86V4H-104ZM86 -4H104V4H86Z", "#3a2010")}
    ${/* l'enclusa, a la vora */P("M-78 -108H-20L-28 -118H-36V-132H-12Q-14 -144 -34 -146H-92Q-106 -146 -116 -154Q-114 -134 -86 -132H-64V-118H-72Z", "#667286")}${P("M-116 -154Q-106 -146 -92 -146H-34Q-20 -145 -14 -138H-88Q-108 -140 -116 -154Z", "#c9d3df")}
    ${foc ? P("M-74 -152H-34V-146H-74Z", "#ff7a2a") + P("M-70 -152H-46V-149H-70Z", "#ffe27a") : ""}
    ${/* tenalles, un pot de reblons i una campaneta de bronze amb verdet */L("M14 -112L50 -128M14 -124L50 -112", "#8a93a2", 5)}<circle cx="31" cy="-119.6" r="4" fill="#4a5262"/>${P("M62 -136H86V-108H62Z", "#b87a3a")}${P("M62 -136H86V-130H62Z", "#e8b45a")}${[[67, -138], [74, -141], [81, -138]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.4" fill="#aeb9c8"/>`).join("")}
    <g transform="translate(108 -108)">${P("M-16 0Q-12 -6 -11 -18Q-10 -30 0 -31Q10 -30 11 -18Q12 -6 16 0Z", "#a87a3a")}${P("M3 -31Q10 -30 11 -18Q12 -6 16 0H5Z", "#7f5a26")}${L("M-13 -4H13M-10 -20H10", "#5fae96", 2.6)}${L("M0 -31v-6", "#5a3a18", 4)}</g>`;
};
function tdCarmeCasa(i) { // les capes que posa al taller (la cinquena sala)
  if (i !== 4 || !tdCarmeOn() || typeof TD_ESTACIO_ART === "undefined") return [];
  const foc = tdCarmeFoc(), [x, y, h] = TD_NPC_CASA.carme, a = h * 240 / 256, avis = tdCarmeAvis();
  return [{ svg: `<g pointer-events="none"><g transform="translate(786 846)">${tdIdsUnics(tdFargaSvg(foc))}</g></g>` }, { svg: `<g transform="translate(1170 872)" pointer-events="none">${tdCarmeBanc(foc)}</g>` },
    { spot: "npc:carme", title: "Carme", hit: [x - 80, y - h, 160, h], svg: tdNpcAlLloc("carme", TD_NPC_CASA.carme, `<svg data-viu="carme" x="${x - a / 2}" y="${y - h}" width="${a}" height="${h}" viewBox="0 0 240 256">${tdNpcDins("carme", "fora")}</svg>`) + (avis ? `<g transform="translate(${x + 78} ${y - h * 0.98})"><g class="npc-sura"><path d="M0 26L-9 14H9Z" fill="#ffc23f"/><circle r="18" fill="#ffc23f" stroke="#2a1b0c" stroke-width="3"/><path d="M0 -10V3" stroke="#2a1b0c" stroke-width="6" stroke-linecap="round"/><circle cy="11" r="3.6" fill="#2a1b0c"/></g></g>` : "") }];
}

// ---------------------------------------------------------------- què diu
const TD_CARME_DIU = {
  // sense Tòfol: el foc, apagat
  sola: ["normal: He plantat l'enclusa ací. Si no molesta. I si molesta, també, que pesa molt. ¶ cansada: Però el foc està apagat. Una ha de colpejar i un altre ha de manxar, i jo només tinc dos braços. ¶ normal: Em falta un ajudant. Algú que entenga de ferro i que no parle massa."],
  espera: ["cansada: Encara no. Sense algú a la manxa, açò és un banc amb molta cendra.", "normal: Vaig fent net. Tinc els reblons per mides. I per colors. I per simpatia.", "normal: No busque un fort. Busque un que sàpia quan ha de parar.", "cansada: He provat a manxar amb el peu i colpejar amb la mà. No ho proves."],
  // amb Tòfol: el que fa
  foc: ["normal: Mira'l! Encés a la primera. El teu amic manxa com si li haguera fet alguna cosa. ¶ normal: A dins he posat les restes del Cor. Allà baix ja no podien fer res. Ací sí. ¶ normal: Porta'm les peces que t'han ajuntat. Els posaré metall pel mig, i faran el mateix efecte a qualsevol planeta. ¶ cansada: No et cobraré ferro, que en sobra. Em pagues en saber, que d'això no en tinc."],
  hola: ["normal: Bon foc hui. Què portes?", "normal: Deixa-la damunt de l'enclusa. Amb el mànec cap a tu.", "normal: Si t'arribe a cremar alguna cosa, m'ho dius abans que faça olor."],
  parla: ["normal: Tòfol diu que colpege massa fort. Jo dic que ell sent massa bé.", "cansada: A la Forja no hi havia nits. Ací, quan s'apaga la llum, encara em quede dreta una estona.", "normal: El bronze sona i el ferro contesta. Ja ho sentiràs.", "normal: La campaneta de la vora és d'allà baix. Quan passa la nau, tremola una miqueta.", "cansada: Vaig arribar un colp tard. Per això ara els conte. Un, dos i tres. Ni un més.", "normal: Saps què m'agrada d'ací? Que el foc s'apaga quan jo vull.", "normal: M'he fet amiga de les tomaqueres. Els va bé la calor de la farga.", "normal: Un picot fa forats. Jo els tape. A ma casa no ho entenien."],
  nega: "normal: Fas bé. El metall no té marxa arrere.", fent: "normal: Aparta't. Un…", tot: "normal: No queda res per blindar. Hauré de fer cassoles.", res: "normal: Encara no en tens cap d'ajuntada. Primer que te la solden, i després vens.",
};
const TD_CARME_FET = {
  fusremoli: "normal: L'aigua ha trobat els solcs a soles. Jo només he picat al costat.", fusrapgel: "cansada: M'ha mossegat el martell. ¶ normal: Em cau bé.", fuscorrent: "normal: Cada color és una calor diferent. El blau és el que més m'ha costat.", fusventestel: "normal: Plata, i ben freda. L'he haguda de colpejar amb guants.",
  fuscosmos: "normal: Dins del metall també hi ha nit. L'he polida fins que han eixit les estreles.", fuscircuit: "normal: Li he deixat un forat a cada fulla. Per a que continuen eixint.", fuslliris: "normal: Els lliris, de tres colps cadascun. Els pètals no en volen més.", fuscalfanal: "normal: El calamar no ha volgut eixir. L'he forjat per fora i ell tan tranquil.",
  fusbanyes: "normal: Les flors, d'esmalt. No es marciran. ¶ cansada: Ja n'he vist prou, de coses que s'apaguen.", fuscoral: "normal: Pica el nas, eh? El sofre i jo som vells coneguts.", fusbolet: "normal: Els topos són reblons. De nit fan llum, no t'espantes.", fusnacre: "normal: Tretze plaques. Un, dos i tres a cada una. Compta.",
};
const tdCarmeAvis = () => !tdMeu().npc.vist.carme0 || (tdCarmeFoc() && !tdMeu().npc.dit.carme1);
let tdCarmeUlt = -1;
const tdCarmeAzar = L => { let i; do i = Math.floor(Math.random() * L.length); while (L.length > 1 && i === tdCarmeUlt); tdCarmeUlt = i; return L[i]; };
function tdCarmeParla() { // la porta de xarrada.js
  if (tdlg || !tdCarmeOn()) return; const N = tdMeu().npc, diu = (t, o = {}) => tdDialegObri("xarrada", { qui: ["carme"], nom: "Carme", lin: tdXarraLin("carme", t), ...o }), apunta = f => { tdNpcFes(f); };
  const torna = () => { if (!$("ship").hidden) tdShipGo(tdShipRoom); }, obri = () => { tdDialegTanca(); tdMetallObri(); };
  if (!tdCarmeFoc()) { if (N.vist.carme0) return diu(tdCarmeAzar(TD_CARME_DIU.espera)); return diu(TD_CARME_DIU.sola[0], { ultima: () => apunta(q => { q.vist.carme0 ||= Date.now(); }), despres: torna }); }
  if (!N.dit.carme1) return diu(TD_CARME_DIU.foc[0], { ultima: () => { apunta(q => { q.vist.carme0 ||= Date.now(); q.dit.carme1 = Date.now(); }); tdlgTria([["Vejam-ho", obri], ["Més tard", () => tdDialegTanca()]]); }, despres: torna });
  diu(tdCarmeAzar(TD_CARME_DIU.hola), { ultima: () => tdlgTria([["Blindar una peça", obri], ["Parlem", () => { tdDialegTanca(); diu(tdCarmeAzar(TD_CARME_DIU.parla)); }]]) });
}

// ---------------------------------------------------------------- la finestra: les peces ja fusionades, i com queden de metall
const tdMetallPot = () => tdCarmeFoc() && !!tdMeu().npc.dit.carme1;
const tdMetallLlista = () => Object.keys(TD_FUSIONS).filter(k => tdFusBases().includes(tdFusBase(k)) && tdFusEstat(k) === "feta" && TD_METALLS[k]);
const tdMetallFet = k => !!tdMeu().metall?.[k];
if (tdForjaOn()) TD_FUS_FONS.carme = { d: `<path d="M0 0H600V200H0Z" fill="#2c1a14"/><path d="M0 40H600M0 80H600M0 120H600M80 0V40M220 0V40M360 0V40M500 0V40M20 40V80M160 40V80M300 40V80M440 40V80M560 40V80M80 80V120M220 80V120M360 80V120M500 80V120" stroke="#1e110c" stroke-width="3"/><circle cx="470" cy="110" r="120" fill="#ff8a2a" opacity=".2"/><path d="M394 150V74Q470 20 546 74V150Z" fill="#5a4a42"/><path d="M412 150V84Q470 44 528 84V150Z" fill="#1a0e08"/><path class="fus-foc" d="M424 150Q420 110 446 92Q446 110 462 102Q458 72 484 60Q482 90 502 100Q522 122 512 150Z" fill="#ff8a2a"/><path class="fus-foc b" d="M442 150Q442 122 464 108Q488 124 492 150Z" fill="#ffe27a"/><path d="M40 0V26M112 0V18" stroke="#8a93a2" stroke-width="4"/><path d="M22 60Q26 52 27 40Q28 26 40 25Q52 26 53 40Q54 52 58 60Z" fill="#a87a3a"/><path d="M25 55H55M28 38H52" stroke="#5fae96" stroke-width="3"/><path d="M99 46Q102 40 103 32Q104 19 112 18Q120 19 121 32Q122 40 125 46Z" fill="#8a6230"/><path d="M101 42H123" stroke="#5fae96" stroke-width="3"/>`,
  t: '<path d="M0 154H600V200H0Z" fill="#6b3f22"/><path d="M0 154H600V163H0Z" fill="#cf9058"/><path d="M40 182H200M340 186H540" stroke="#3a2010" stroke-width="3" stroke-linecap="round"/><path d="M356 154H414L406 144H398V132H422Q420 122 400 120H344Q330 120 320 112Q322 132 350 134H370V144H362Z" fill="#667286"/><path d="M320 112Q330 120 344 120H400Q414 121 420 127H346Q328 126 320 112Z" fill="#c9d3df"/>' };
const TD_METALL_ART = (k, cls) => `<svg class="${cls}" viewBox="${tdFusBase(k) === "forestal" ? "-4 -12 152 160" : "2 -32 196 196"}" aria-hidden="true">${tdIdsUnics(`<g>${TD_METALLS[k].svg}</g>`)}</svg>`; // (la peça de metall, a soles)
const tdMetallCap = () => `<div class="fus-cap"><button class="small secondary hub-card-close" data-shipinfo="close" aria-label="Tancar">✕</button><h3>La farga de Carme</h3>${tdFusParada("carme")}</div>`;
function tdMetallHtml(segur = null) {
  const L = tdMetallLlista(), falten = TD_METALL_PREU - tdMeu().saber;
  return `<div class="td-card tde-card tde-reg fus-card fus-carme" role="dialog" aria-label="La farga de Carme" tabindex="-1">${tdMetallCap()}<p class="fus-nota">Una peça de metall fa el mateix efecte a tots els planetes. A l'armari podràs triar quin dels dos aspectes es veu.</p>
    <div class="tde-llista">${L.map(k => { const F = TD_FUSIONS[k], e = tdMetallFet(k);
      return `<section class="fus-rec ${e ? "feta" : "apunt"}"><div class="fus-fila mt-fila"><figure>${tdFusFigura(k, [k])}<figcaption>${F.name}</figcaption></figure><b aria-hidden="true">➜</b><figure class="fus-res">${tdFusFigura(k, [`m:${k}`])}<figcaption>De metall<small>${e ? TD_METALLS[k].de : "???"}</small></figcaption></figure></div>
        ${e ? '<p class="fus-ok">✔ Feta</p>' : segur === k ? `<div class="fus-segur"><p>No es pot desfer. Segur?</p><button data-mtfes="${k}">🔥 Al foc!</button><button class="secondary" data-mtno>Encara no</button></div>` : falten > 0 ? `<button disabled>⚒️ Et falten ${fmtNum(falten)} de saber</button>` : `<button data-mt="${k}">⚒️ Blindar-la · ${fmtNum(TD_METALL_PREU)} de saber</button>`}</section>`; }).join("")}</div>
    ${L.length ? "" : '<p class="fus-nota">Ací eixiran les peces que hages fusionat.</p>'}</div>`;
}
function tdMetallObri() {
  if (!tdMetallPot()) return; const c = tdCaixa(), L = tdMetallLlista(); c.innerHTML = tdMetallHtml(); c.hidden = false; c.querySelector(".fus-card").focus({ preventScroll: true });
  tdFusDiu("carme", !L.length ? TD_CARME_DIU.res : L.every(tdMetallFet) ? TD_CARME_DIU.tot : tdCarmeAzar(TD_CARME_DIU.hola));
}
// ---- fer-la: paga, i a partir d'ara és de metall (i es veu de metall)
function tdMetallFes(k) {
  if (tdViewingOf || !tdMetallPot() || !tdMetallLlista().includes(k) || tdMetallFet(k) || td.saber < TD_METALL_PREU) return false;
  td.saber -= TD_METALL_PREU; td.metall[k] = Date.now(); const L = td.look?.[tdFusBase(k)], s = TD_ARTIFACTS[k].slot; if (L?.[s] === k) L[s] = `m:${k}`;
  tdSave(); return true;
}
function tdMetallAnima(k) { // al foc, tres colps i de metall
  if (!tdMetallFes(k)) return; const F = TD_FUSIONS[k], c = tdCaixa(), calm = matchMedia("(prefers-reduced-motion: reduce)").matches, Q = TD_CARME_DIU;
  c.innerHTML = `<div class="td-card tde-card tde-reg fus-card fus-carme mt-fent${calm ? " calm" : ""}" role="dialog" aria-label="${F.name}, de metall" tabindex="-1">${tdMetallCap().replace('<div class="fus-parada">', '<div class="fus-parada mt-lloc">')}
    <div class="fus-escena mt-escena"><div class="fus-rajos" aria-hidden="true"></div>
      <svg class="mt-farga" viewBox="0 0 320 300" aria-hidden="true"><ellipse cx="160" cy="286" rx="150" ry="12" fill="#000" opacity=".3"/>
        <g transform="translate(74 286) scale(.8)">${["<path d='M-84 0V-150Q0 -224 84 -150V0Z' fill='#5a4a42'/><path d='M8 -196Q60 -184 84 -150V0H30Z' fill='#463830'/><path d='M-60 -6V-134Q0 -184 60 -134V-6Z' fill='#1a0e08'/>", '<path class="fus-foc" d="M-50 -6Q-54 -70 -20 -96Q-20 -66 -4 -78Q-8 -124 20 -142Q18 -96 38 -80Q62 -46 50 -6Z" fill="#ff8a2a"/>', '<path class="fus-foc b" d="M-30 -6Q-30 -48 0 -72Q32 -48 34 -6Z" fill="#ffe27a"/>'].join("")}</g>
        <g transform="translate(170 286)"><path d="M-30 0H30L20 -14V-30H40Q36 -50 14 -52H-40Q-54 -52 -64 -62Q-62 -36 -34 -30H-20V-14Z" fill="#667286"/><path d="M-64 -62Q-54 -52 -40 -52H14Q30 -51 37 -42H-38Q-56 -44 -64 -62Z" fill="#c9d3df"/></g></svg>
      <div class="mt-peca">${TD_METALL_ART(k, "mt-crua")}${TD_METALL_ART(k, "mt-roent")}</div>
      <svg class="mt-carme" viewBox="0 0 240 256" aria-hidden="true">${tdIdsUnics(`<g>${tdCarme({ postura: "colpeja" })}</g>`)}</svg>
      <div class="mt-guspires" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<i style="--a:${-80 + i * 20}deg;--r:${46 + (i * 29) % 40}px"></i>`).join("")}</div>
      <div class="fus-nova">${tdFusFigura(k, [`m:${k}`])}</div><div class="fus-flaix"></div></div>
    <div class="fus-fi"><h4>⚒️ ${F.name}<small>De metall</small></h4><p class="fus-nota">${TD_METALLS[k].de}. Ara fa el mateix a tots els planetes.</p><button data-mttorna>Molt bé</button></div></div>`;
  c.hidden = false; const C = c.querySelector(".fus-card"); C.focus({ preventScroll: true });
  const fi = () => { if (C.isConnected) { C.classList.add("fet"); tdFusDiu("carme", TD_CARME_FET[k]); } }; if (calm) fi(); else { tdFusDiu("carme", Q.fent); setTimeout(fi, 4500); }
}
document.addEventListener("click", ev => {
  const b = ev.target.closest?.(":is(#ship-info, #tde-caixa) :is([data-mt], [data-mtfes], [data-mtno], [data-mttorna])"); if (!b) return; const D = b.dataset, y = b.closest(".fus-card").scrollTop;
  if (D.mtfes) return tdMetallAnima(D.mtfes); if ("mttorna" in D) return tdMetallObri();
  const c = tdCaixa(); c.innerHTML = tdMetallHtml(D.mt || null); const C = c.querySelector(".fus-card"), f = C.querySelector(D.mt ? "[data-mtfes]" : "[data-mt]"); C.scrollTop = y; f?.focus({ preventScroll: true });
  if (D.mt) { f.closest(".fus-segur").scrollIntoView({ block: "nearest" }); tdFusDiu("carme", "normal: Tres colps i ja està. Però després no la puc tornar a fer blana."); } else tdFusDiu("carme", TD_CARME_DIU.nega);
});
