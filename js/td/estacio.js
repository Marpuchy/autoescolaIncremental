// ===== ESTUDI: L'ESTACIÓ (26/12) =====
// Pla complet a docs/pendent-estacio.md. Quan TOTS DOS heu recuperat la Glacera, a la sala de control de la nau hi ha una taula
// amb un holograma: el plànol de l'estació, un anell de set trossos al voltant del planeta. Els nivells secrets, a js/td/nivells.js.
// Tancada a la web publicada fins que estiga tota la missió: amb TD_ESTACIO_LIVE false ni es veu ni es descarrega.
const TD_ESTACIO_LIVE = false;
const tdMeu = () => tdViewingOf && tdPropia || td; // la teua partida, encara que estigues de visita a l'altra sala
const tdEstacioOn = () => TD_ESTACIO_LIVE || tdA2Test();
const tdEstacioOberta = () => tdEstacioOn() && (!!tdMeu().comics.estacio1 || (!tdViewingOf && tdGlacHeart())); // (una vegada començada no es tanca, encara que la partida de l'altre no haja arribat del núvol)

// Els set trossos, en ordre. peca: [Marc, Alba]; npc: qui ajuda a trobar-la; viu: qui hi viurà (el seu cap ix ací al plànol); planeta: com queda en fer-la
const TD_ESTACIO = [
  { sala: "El moll", art: "moll", paret: "#33261f", terra: "#6b5337", on: "terra", npc: "tofol", viu: ["set"], peca: ["La lent", "Terra viva"], planeta: "Un cercle de llum damunt de la neu.", icona: '<circle r="19" fill="#bfeaf2"/><circle r="25" fill="none" stroke-width="5"/>' },
  { sala: "La sala de control", art: "control", paret: "#33261f", terra: "#6b5337", on: "terra", npc: "tofol", peca: ["La memòria", "Els anells de l'arbre"], planeta: "Terra fosca enmig del blanc.", icona: '<rect x="-20" y="-20" width="40" height="40" rx="6"/><path d="M-9 -9H9V9H-9Z" fill="#6af0ff" stroke="none"/>' },
  { sala: "El mirador", art: "mirador", paret: "#241d2c", terra: "#4a4054", on: "abisme", npc: "ona", viu: ["ona", "filo"], peca: ["El casc", "Algues d'oxigen"], planeta: "El llac respira.", icona: '<path d="M-24 14A24 26 0 0 1 24 14Z"/><path d="M-13 6A13 14 0 0 1 13 6Z" fill="#9fe8f4" stroke="none"/>' },
  { sala: "Comunicacions", art: "comunicacions", paret: "#33221f", terra: "#63463a", on: "abisme", npc: "ona", peca: ["L'antena", "El filtre d'aigua"], planeta: "El primer riu.", icona: '<path d="M-20 -14A26 26 0 0 0 14 20Z"/><path d="M-3 3L16 -16" fill="none"/><circle cx="18" cy="-18" r="5" fill="#ff6a5a" stroke="none"/>' },
  { sala: "El taller i l'hivernacle", art: "taller", paret: "#3a2a22", terra: "#5f4a34", on: "metropoli", npc: "set", viu: ["tofol"], peca: ["Els braços", "Les llavors"], planeta: "Brots verds.", icona: '<path d="M-20 20L-8 -6L16 -14" fill="none"/><circle cx="-8" cy="-6" r="7"/><path d="M16 -14l12 -6M16 -14l10 8" fill="none"/>' },
  { sala: "La galeria dels espills", art: "espills", paret: "#1d1730", terra: "#3a3160", on: "metropoli", npc: "set", peca: ["Els espills", "Els vidres"], planeta: "Les primeres flors.", icona: '<path d="M0 24L-24 -10L-10 -22L0 -6L10 -22L24 -10Z" fill="#dff6ff"/>' },
  { sala: "La sala del sol", art: "sol", paret: "#7a4a16", terra: "#8a5a22", on: "glacera", npc: "filo", peca: ["El sol", "El sol"], planeta: "L'anell es tanca i es fa de dia.", icona: `<circle r="17" fill="#ffd97a"/>${Array.from({ length: 8 }, (_, k) => `<path transform="rotate(${k * 45})" d="M24 0H32"/>`).join("")}` },
];
// Les peces es fan en l'orde que es vulga (Marc, 26/12), menys l'última. El planeta canvia segons quantes n'hi ha
const tdPecaTe = i => td.estacio.niv[i + 1]?.e === 3; // i: 0-6
const tdPecesFetes = () => TD_ESTACIO.filter((_, i) => tdPecaTe(i)).length;
// muntar la peça n (1-7): un tros més i tres cors més amb qui l'ha ajudat a trobar (la crida js/td/nivells.js)
function tdPecaFeta(n = TD_ESTACIO.findIndex((_, i) => !tdPecaTe(i)) + 1) {
  const e = TD_ESTACIO[n - 1]; if (!e || tdViewingOf || tdPecaTe(n - 1)) return [];
  tdNiv(n).e = 3; tdPrimDia(); /* (si és l'última, ací comença la primavera) */ tdSave(); tdFet("peca", String(n)); return tdAmistatPuja(e.npc, TD_PUNTS.peca);
}
const tdNiv = n => td.estacio.niv[n] ||= { e: 0, falla: 0, ajuda: 0, llegida: 0 };

// ---------------------------------------------------------------- dibuix
const tdePol = (r, a) => `${(r * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(-r * Math.cos(a * Math.PI / 180)).toFixed(1)}`;
const tdeTros = (r1, r2, a, b) => `M${tdePol(r1, a)}A${r1} ${r1} 0 0 1 ${tdePol(r1, b)}L${tdePol(r2, b)}A${r2} ${r2} 0 0 0 ${tdePol(r2, a)}Z`;
const TDE_PAS = 360 / TD_ESTACIO.length;
// el cap d'un personatge, dins d'un cercle de radi r (js/data/td-estacio-art.js)
const TDE_CAP = { tofol: "52 28 136 136", ona: "52 8 136 136", set: "50 0 140 140", filo: "48 0 144 144" };
function tdNpcCap(w, x, y, r, cara = "normal") {
  const A = TD_ESTACIO_ART[w], [ulls, boca] = A.car[cara] || A.car.normal, k = r - 2;
  const cos = A.cos.replace("@@D@@", "").replace("@@U@@", ulls).replace("@@B@@", boca).replace(/(\bid="|url\(#)/g, `$1cap-${w}-`);
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${A.fons[1]}" stroke="#ffd27a" stroke-width="4"/><clipPath id="capc-${w}"><circle cx="${x}" cy="${y}" r="${k}"/></clipPath><g clip-path="url(#capc-${w})"><svg x="${x - k}" y="${y - k}" width="${2 * k}" height="${2 * k}" viewBox="${TDE_CAP[w]}">${cos}</svg></g>`;
}
// la Glacera, gelada (0) o viva (7). (Marc, 28/12: el planeta no canvia fins que no està recuperat del tot, amb les set peces; l'anell sí que va creixent)
const tdGlaceraViva = () => tdPecesFetes() >= TD_ESTACIO.length, tdGlaceraN = () => tdGlaceraViva() ? 7 : 0;
let tdePlUid = 0;
function tdPlanetaViu(n, damunt = "", t = 60) { // (damunt: les flors i les cases, que giren amb el planeta)
  const B = (x, y, a, b, c) => `<path d="M${x - a} ${y}C${x - a} ${y - b * 1.2} ${x - a * 0.2} ${y - b} ${x + a * 0.1} ${y - b * 0.9}S${x + a * 1.1} ${y - b * 0.5} ${x + a} ${y + b * 0.1}S${x + a * 0.3} ${y + b} ${x - a * 0.1} ${y + b * 0.9}S${x - a} ${y + b * 0.7} ${x - a} ${y}Z" fill="${c}"/>`;
  const riu = (d, w, c) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`, R = "M62 -12C120 10 100 60 150 80S190 140 240 140M-30 -20C-80 0 -60 60 -110 90S-170 160 -220 160";
  let s = 3; const q = () => (s = (s * 16807) % 2147483647) / 2147483647, flors = m => Array.from({ length: m }, () => `<circle cx="${(q() * 360 - 170).toFixed(0)}" cy="${(q() * 290 - 135).toFixed(0)}" r="${[4, 5, 7][Math.floor(q() * 3)]}" fill="${["#ff9ad0", "#ffe27a", "#fff", "#c98aff"][Math.floor(q() * 4)]}"/>`).join("");
  const C = [
    `<circle cx="20" cy="-30" r="70" fill="#fff6cf"/>`,
    B(20, -30, 96, 60, "#8a7660") + B(-120, 90, 60, 34, "#8a7660"),
    B(20, -26, 58, 32, "#3fb4d8"),
    riu(R, 15, "#3fb4d8"),
    B(-70, -70, 120, 66, "#6fae55") + B(120, 60, 100, 60, "#7dbb5e") + B(-110, 120, 90, 50, "#6fae55") + B(20, -26, 58, 32, "#3fb4d8") + riu(R, 15, "#3fb4d8"),
    flors(34),
    B(-20, -110, 170, 80, "#5fa84c") + B(100, 60, 150, 100, "#76b858") + B(-100, 110, 140, 80, "#5fa84c") + B(20, -26, 74, 40, "#2fa4d0") + riu(R, 20, "#2fa4d0") + `<path d="M-170 -200Q0 -270 170 -200Q100 -170 60 -194T-50 -182T-170 -200Z" fill="#fff"/><path d="M-120 212Q0 180 120 212V260H-120Z" fill="#fff"/>` + flors(40),
  ];
  return `<circle r="246" fill="#7fe8ff" opacity="0.1"/><circle r="234" fill="#7fe8ff" opacity="0.16"/><clipPath id="tde-pl${++tdePlUid}"><circle r="222"/></clipPath><circle r="222" fill="#dbeaf5"/><g clip-path="url(#tde-pl${tdePlUid})">${tdPlanetGira(222, t, `${B(-100, -80, 110, 60, "#c4dbeb")}${B(110, 60, 120, 70, "#c4dbeb")}${B(-30, 140, 90, 40, "#cfe2ef")}${C.slice(0, n).join("")}${damunt}`, null, n < 5 ? "" : `${B(262, -96, 128, 74, "#7dbb5e")}${B(196, 96, 96, 52, "#5fa84c")}<path d="M206 -40L252 -132L284 -84L306 -112L352 -40Z" fill="#8a9a90"/><path d="M252 -132L234 -96L250 -104L262 -92L276 -98ZM306 -112L294 -92L306 -97L318 -92Z" fill="#fff"/>${B(640, -60, 120, 80, "#86c45e")}${B(704, 74, 84, 44, "#3fb4d8")}${B(612, 120, 74, 34, "#5fa84c")}<path d="M0 -26L11 0H-11Z" transform="translate(620 -40) scale(1.5)" fill="#2f6f44"/><path d="M0 -26L11 0H-11Z" transform="translate(652 -30) scale(1.8)" fill="#3a7f4e"/><path d="M0 -26L11 0H-11Z" transform="translate(690 -44) scale(1.5)" fill="#2f6f44"/>`)}<rect x="-230" y="-230" width="460" height="460" fill="#0a1430" opacity="${(0.62 * (1 - n / 7)).toFixed(2)}"/></g>`;
}
// L'Estació al mapa dels planetes (Marc, 26/12): l'anell, inclinat com el de Saturn: passa per darrere de la Glacera i per davant. Els trossos fets són
// de llanda i llum; els que falten, un dibuix a ratlles. I la Glacera, viva segons les peces. Fins que no llegiu la nota del plànol, res
const tdEstacioAlMapa = () => tdEstacioOberta() && !!tdMeu().estacio.nota;
function tdEstacioMapa(gel, llum = "") { // gel: el dibuix de la Glacera, mentre no està recuperada; llum: la del sol (planetes-llum.js)
  const n = tdPecesFetes(), T = f => TD_ESTACIO.map((_, i) => f(i * TDE_PAS + 1.5, (i + 1) * TDE_PAS - 1.5, i === 6, tdPecaTe(i))).join("");
  const cantell = T((a, b, sol, fet) => fet ? `<path d="${tdeTros(404, 300, a, b)}" fill="${sol ? "#8a5a14" : "#4a2f12"}"/>` : ""); // (el gruix, per davall)
  const cara = T((a, b, sol, fet) => fet ? `<path d="${tdeTros(404, 300, a, b)}" fill="#2a1b0c"/><path d="${tdeTros(396, 308, a, b)}" fill="${sol ? "#d99a28" : "#a8722a"}"/><path d="${tdeTros(396, 372, a, b)}" fill="${sol ? "#fff0b8" : "#ffd98a"}"/>${[6, 19, 32].map(g => `<path d="${tdeTros(362, 324, a + g, a + g + 10)}" fill="${sol ? "#fffbe6" : "#bff4ff"}"/>`).join("")}`
    : `<path d="${tdeTros(396, 312, a, b)}" fill="#bfa8ff" fill-opacity="0.1" stroke="#bfa8ff" stroke-width="9" stroke-dasharray="30 20" opacity="0.85"/>`);
  // mig anell: el de dalt (darrere) o el de baix (davant). El retall està quiet i el que hi ha dins gira
  const mig = k => `<g transform="rotate(-18) scale(0.205 0.072)"><clipPath id="tde-mig${k}"><rect x="-440" y="${k ? 0 : -440}" width="880" height="${k ? 900 : 440}"/></clipPath><g clip-path="url(#tde-mig${k})"><g transform="translate(0 95)"><g class="tdsp-anell">${cantell}</g></g><g class="tdsp-anell">${cara}</g></g></g>`;
  return `${mig(0)}${tdFarMapa(0)}${tdGlaceraViva() ? `<g transform="scale(0.165)">${tdPlanetaViu(7, tdPrimPlaneta() + tdPobleAlPlanol(), 22)}</g>` : gel}${llum}${mig(1)}${tdFarMapa(1)}`;
}
// Qui ix al plànol (Marc, 26/12): només qui ja viu a l'estació, a la seua sala. La resta de trossos no porten res; on està cada u ho diu el mapa dels
// planetes (tdPlanetaGent), i s'hi parla allí on està: del plànol estant, no
const tdPlanolCap = w => w && tdNpcConegut(w) && tdNpcViu(w) && !tdNpcIdo(w) ? w : null, tdPlanolGent = e => (e.viu || []).filter(tdPlanolCap);
// el plànol sencer (centre a 0,0; radi 440)
function tdPlanolSvg(n, sel = null) {
  const trossos = TD_ESTACIO.map((e, i) => {
    const a = i * TDE_PAS + 1.4, b = (i + 1) * TDE_PAS - 1.4, m = (i + 0.5) * TDE_PAS, fet = tdPecaTe(i), seg = ["pista", "obert", "peca"].includes(tdNivellEstat(i + 1)), sol = i === 6, G = tdPlanolGent(e), [x, y] = tdePol(352, m - [0, 10.5, 16.5][G.length]).split(" ");
    const fin = G.length > 1 ? [a + 1, a + 14] : G.length ? [a + 3, a + 21.5] : [a + 4, a + 9, b - 12.4, b - 7.4];
    const dins = fet ? `<path d="${tdeTros(396, 308, a, b)}" fill="${sol ? "#b98322" : "#8a5e20"}"/><path d="${tdeTros(396, 384, a, b)}" fill="${sol ? "#fff0b8" : "#ffd27a"}"/><path d="${tdeTros(322, 308, a, b)}" fill="#54380f"/>${fin.map(f => `<path d="${tdeTros(376, 330, f, f + 3.4)}" fill="${sol ? "#fffbe6" : "#bfa8ff"}" opacity="0.85"/>`).join("")}<g transform="translate(${x} ${y})" stroke="#2a1b0c" stroke-width="4" fill="#ffdf8c" stroke-linecap="round" stroke-linejoin="round">${e.icona}</g>`
      : `<path class="tde-holo" d="${tdeTros(396, 308, a, b)}"/>`;
    return `<g class="tde-tros${seg ? " seg" : ""}${sel === "p" + i ? " sel" : ""}" data-estacio="p${i}" tabindex="0" role="button" aria-label="${tdPecaTitol(i)}"><path d="${tdeTros(400, 304, a, b)}" fill="transparent"/>${dins}<path class="tde-vora" d="${tdeTros(400, 304, a, b)}"/></g>`; }).join("");
  const caps = TD_ESTACIO.map((e, i) => tdPlanolGent(e).map((w, k, G) => { const [x, y] = tdePol(351, (i + 0.5) * TDE_PAS + (G.length > 1 ? [1.6, 15][k] : 12.5)).split(" ").map(Number);
    return `<g class="tde-cap${sel === w ? " sel" : ""}" data-estacio="${w}" tabindex="0" role="button" aria-label="${TD_NPCS[w].nom}"><circle cx="${x}" cy="${y}" r="44" fill="transparent"/>${tdNpcCap(w, x, y, 37)}</g>`; }).join("")).join("");
  return `<svg class="tde-planol" viewBox="-446 -446 892 892" role="group" aria-label="Plànol de l'estació: ${n} de 7 trossos">${tdPlanetaViu(tdGlaceraN(), tdPrimPlaneta() + tdPobleAlPlanol())}<circle r="428" fill="none" stroke="#c08a30" stroke-width="3" stroke-dasharray="3 11"/>${trossos}${caps}<g class="tde-orbita"><g transform="translate(0 -428)"><circle r="17" fill="#ffc23f" opacity="0.3"/><circle r="11" fill="#ffe08a"/><circle r="7" fill="#fff8e0"/></g></g></svg>`;
}

// ---------------------------------------------------------------- la sala de control: el pedestal del plànol i la pantalla dels missatges
// (dos punts més de la nau, com el quadern: ship.js els posa després de la gata, i els missatges després de la finestra)
function tdEstacioTaula() {
  const n = tdPecesFetes(), t = TD_ESTACIO.map((_, i) => `<path d="${tdeTros(100, 74, i * TDE_PAS + 3, (i + 1) * TDE_PAS - 3)}" fill="${tdPecaTe(i) ? "#ffc23f" : "#bfa8ff"}" fill-opacity="${tdPecaTe(i) ? 0.9 : 0.16}" stroke="${tdPecaTe(i) ? "#ffe9a8" : "#cdbcff"}" stroke-width="4"/>`).join("");
  return { spot: "estacio", title: `El plànol de l'Estació: ${n} de 7 trossos`, hit: [862, 606, 176, 252], svg: `<g transform="translate(950 840)"><ellipse cy="14" rx="84" ry="15" fill="#000" opacity="0.32"/>
    <path d="M-58 4V14Q0 32 58 14V4Z" fill="#39414f"/><ellipse cy="4" rx="58" ry="13" fill="#59637e"/><path d="M-42 -6V4Q0 18 42 4V-6Z" fill="#4b5361"/><ellipse cy="-6" rx="42" ry="9.500" fill="#6a7488"/>
    <path d="M-25 -6L-19 -112H19L25 -6Q0 4 -25 -6Z" fill="#39414f"/><path d="M6 -112H19L25 -6Q16 -1 8 0Z" fill="#2b313d"/><path class="tde-llum" d="M-5 -2L-4 -108H4L5 -2Q0 0 -5 -2Z" fill="#bfa8ff"/><path d="M-24 -34Q0 -26 24 -34V-26Q0 -18 -24 -26ZM-21 -84Q0 -77 21 -84V-77Q0 -70 -21 -77Z" fill="#c08a30"/>
    <path d="M-22 -112L-74 -138H74L22 -112Q0 -106 -22 -112Z" fill="#4b5361"/><path d="M-76 -148V-138Q0 -112 76 -138V-148Z" fill="#59637e"/><ellipse cy="-148" rx="76" ry="16" fill="#7a8498"/><ellipse cy="-149" rx="60" ry="11" fill="#1c1838"/><ellipse class="tde-llum" cy="-149" rx="50" ry="8" fill="#bfa8ff"/>
    <path class="tde-llum" d="M-50 -149L-76 -196A78 28 0 0 1 76 -196L50 -149Z" fill="#bfa8ff" opacity="0.14"/><g class="tde-sura"><g transform="translate(0 -198) scale(0.78 0.34)">${t}</g><circle cy="-199" r="23" fill="#dff4ff" opacity="0.85"/><path d="M-18 -204q9 -7 17 0t17 -2M-15 -191q9 -6 17 0t13 -1" stroke="#7fc4e4" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>${tdNotaPosada() ? TDN_PAPER : ""}</g>` };
}
// una tele penjada a la paret esquerra, entre la porta i el fons: amb la mateixa càmera que tools/nau.js (P)
function tdMissatgesPantalla() {
  const nous = tdMissatges().filter(k => !tdMissatgeLlegit(k)).length, P = (x, y, z) => { const k = 1150 / (z + 3.1); return `${(800 + x * k).toFixed(1)} ${(410 + (1.45 - y) * k).toFixed(1)}`; };
  const Z0 = 2.08, Z1 = 3.3, Y0 = 1.16, Y1 = 2.04, D = -1.92; // de prop a lluny, de baix a dalt; D: el davant de la tele
  const T = (u, v) => P(D, Y0 + (Y1 - Y0) * v, Z0 + (Z1 - Z0) * u), pol = (L, a) => `<path d="M${L.map(([u, v]) => T(u, v)).join("L")}Z" ${a}/>`, rec = (a, b, c, d, at) => pol([[a, d], [c, d], [c, b], [a, b]], at), lin = (L, a) => `<path d="M${L.map(([u, v]) => T(u, v)).join("L")}" fill="none" stroke-linejoin="round" stroke-linecap="round" ${a}/>`;
  const marca = nous ? ' class="tde-llum"' : "";
  return { spot: "missatges", title: nous ? `Missatges: ${nous} per llegir` : "Els missatges rebuts", hit: [354, 268, 96, 206], svg: `<path d="M${[[Z0 - 0.02, Y1 - 0.02], [Z1 + 0.05, Y1 - 0.02], [Z1 + 0.05, Y0 - 0.06], [Z0 - 0.02, Y0 - 0.06]].map(([z, y]) => P(-2, y, z)).join("L")}Z" fill="#000" opacity="0.25"/>
    <path d="M${P(-2, Y1, Z0)}L${P(D, Y1, Z0)}L${P(D, Y0, Z0)}L${P(-2, Y0, Z0)}Z" fill="#14181f"/>${rec(0, 0, 1, 1, 'fill="#2b313d"')}${rec(0.045, 0.07, 0.955, 0.94, 'fill="#0a2038"')}
    ${Array.from({ length: 11 }, (_, i) => lin([[0.05, 0.12 + i * 0.075], [0.95, 0.12 + i * 0.075]], 'stroke="#123a5c" stroke-width="1.5"')).join("")}${pol([[0.07, 0.92], [0.42, 0.92], [0.2, 0.09], [0.07, 0.09]], 'fill="#7ff6ff" opacity="0.07"')}
    <g${marca}>${rec(0.14, 0.36, 0.86, 0.72, 'fill="#0a2038" stroke="#7ff6ff" stroke-width="4" stroke-linejoin="round"')}${lin([[0.16, 0.7], [0.5, 0.5], [0.84, 0.7]], 'stroke="#7ff6ff" stroke-width="4"')}</g>${lin([[0.3, 0.19], [0.7, 0.19]], 'stroke="#7ff6ff" stroke-width="3" opacity="0.6"')}
    ${nous ? `<ellipse cx="${T(0.85, 0.73).split(" ")[0]}" cy="${T(0.85, 0.73).split(" ")[1]}" rx="6" ry="9.5" fill="#ff5a5a" stroke="#0a2038" stroke-width="3"/>` : ""}${rec(0.46, 0.02, 0.54, 0.045, `fill="${nous ? "#ff5a5a" : "#3cc46a"}"`)}` };
}

// ---------------------------------------------------------------- les set sales: una per tros, i són sales de la nau (tdShipGo("sala1") … "sala7")
// Es va d'una a la següent per les portes, i amb l'anell tancat es dona la volta sencera. Dibuixos: js/data/td-estacio-sales-art.js
const tdSalaNum = id => /^sala[1-7]$/.test(id) ? +id[4] - 1 : -1; // (-1: no és una sala de l'Estació)
const tdSalaOberta = i => i >= 0 && tdEstacioOberta() && tdPecaTe(i) && typeof TD_ESTACIO_SALES !== "undefined";
// Les sales on viurà un personatge (les del seu cap al plànol) estan buides fins que hi arriba amb el seu equipatge (Marc, 26/12). Quan hi
// siguen les secundàries, tdNpcViu dirà qui ja s'ha mudat; de moment, ningú (en proves es pot moblar: tdDev.mobles)
let tdMoblesProva = false;
const tdNpcCasaN = w => TD_ESTACIO.findIndex(e => e.viu?.includes(w)); // on viu (Marc, 28/12: Filomena, al mirador amb Ona)
const tdNpcViu = w => (tdMoblesProva && !TD_NPCS[w].tard) || !!tdMeu().npc.viu[w];
const tdSalaMoblada = i => !TD_ESTACIO[i].viu || TD_ESTACIO[i].viu.some(tdNpcViu);
const tdMobles = (i, part) => { const m = tdSalaMoblada(i) ? TD_ESTACIO_SALES.mobles[TD_ESTACIO[i].art] || "" : "", [a, b = ""] = m.split("@@GENT@@"); return part === "davant" ? b : part === "darrere" ? a : a + b; }; // (els mobles que van davant de qui hi viu)
const tdSalaDibuix = (i, part) => `<g class="ml-g${tdGlaceraN()}">${(TD_ESTACIO_SALES[TD_ESTACIO[i].art] + tdMobles(i, part)).replaceAll("@@CEL@@", tdCelAra)}</g>`; // (el planeta, segons les peces)
// el que es pot tocar a cada sala, a més de les portes: [punt, títol, x, y, w, h] i el dibuixet que hi va damunt (per a que es note)
const TD_SALA_PUNTS = {
  moll: () => [{ spot: "estacio", title: "El plànol de l'Estació", hit: [1010, 490, 150, 176], svg: `<g transform="translate(1085 536)"><g class="tde-sura"><g transform="scale(0.62 0.26)">${tdMiniAnell()}</g><circle cy="-3" r="14" fill="#dff4ff"/></g></g>` },
    { spot: "mirar", title: "El telescopi", hit: [462, 510, 110, 160], svg: '<circle class="tde-llum" cx="501.6" cy="590.4" r="4" fill="#c4f6ff"/>' }],
  control: () => [{ spot: "estacio", title: "El plànol de l'Estació", hit: [690, 500, 220, 86], svg: `<g transform="translate(800 520)"><g class="tde-sura"><g transform="scale(0.7 0.24)">${tdMiniAnell()}</g><circle cy="-3" r="13" fill="#dff4ff"/></g></g>` },
    { spot: "mirar", title: "L'astrolabi: com està la Glacera", hit: [560, 90, 480, 400], svg: '<circle cx="800" cy="88" r="7" fill="#fff3c0"/>' }],
  mirador: () => [{ spot: "mirar", title: "El telescopi gran", hit: [900, 420, 330, 400], svg: '<circle class="tde-llum" cx="1140" cy="624.7" r="9" fill="#e8fcff"/>' }],
  comunicacions: () => [{ spot: "missatges", title: "Els missatges rebuts", hit: [490, 520, 624, 190], svg: '<circle class="tde-llum" cx="876" cy="682" r="8" fill="#7ff6ff"/>' }],
};
const tdMiniAnell = () => TD_ESTACIO.map((_, i) => `<path d="${tdeTros(100, 74, i * TDE_PAS + 3, (i + 1) * TDE_PAS - 3)}" fill="${tdPecaTe(i) ? "#ffc23f" : "#bfa8ff"}" fill-opacity="${tdPecaTe(i) ? 0.95 : 0.2}" stroke="${tdPecaTe(i) ? "#ffe9a8" : "#cdbcff"}" stroke-width="5"/>`).join("");
// en pantalles amples es veu el que hi ha als costats de l'escena: un muntant de ferro la remata a cada banda
const TD_SALA_MUNTANTS = [-44, 1600].map(x => `<g transform="translate(${x} 0)"><path d="M0 -900H44V1800H0Z" fill="#4f3c2b"/><path d="M0 -900H9V1800H0Z" fill="#7d6440"/><path d="M36 -900H44V1800H36Z" fill="#33261f"/>${Array.from({ length: 9 }, (_, i) => `<path d="M-6 ${30 + i * 118}H50V${52 + i * 118}H-6Z" fill="#94692a"/><path d="M-6 ${30 + i * 118}H50V${37 + i * 118}H-6Z" fill="#f0cf86"/><circle cx="6" cy="${45 + i * 118}" r="3" fill="#1a1315"/><circle cx="38" cy="${45 + i * 118}" r="3" fill="#1a1315"/>`).join("")}</g>`).join("");
// la comporta del moll, oberta: les plaques s'han recollit a la vora i es veu el passadís, amb la mateixa fletxa que les altres portes (Marc, 28/12: abans
// només es podia tocar el puntet del mig i pareixia que cap a la dreta no s'hi podia anar)
const TD_COMPORTA_OBERTA = `<g transform="translate(1322 449)"><circle r="117" fill="#1a1315"/>${Array.from({ length: 6 }, (_, i) => `<path transform="rotate(${i * 60})" d="M-52 -104A116 116 0 0 1 52 -104L30 -88Q0 -97 -30 -88Z" fill="${i % 2 ? "#d8ccb0" : "#f0e8d4"}"/>`).join("")}<path d="M-50 84V-14A50 50 0 0 1 50 -14V84Q0 98 -50 84Z" fill="#3a2a20"/><path d="M-32 78V-10A32 32 0 0 1 32 -10V78Q0 86 -32 78Z" fill="#ffe9a8" opacity="0.8" class="ml-pk"/><path d="M-50 84L-32 78H32L50 84Q0 98 -50 84Z" fill="#6b5337"/><path d="M-9 8L11 30L-9 52" stroke="#33261f" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cy="-132" r="13" fill="#1a1315"/><circle cy="-132" r="9" fill="#7dffb0"/></g>`;
// la sala, tal com la vol tdShipGo: { name, layers }
function tdSalaEstacio(i) {
  if (!tdSalaOberta(i)) return null;
  const e = TD_ESTACIO[i], N = TD_ESTACIO.length, S = TD_ESTACIO_SALES, L = [];
  // al mòbil es veu per dalt i per baix de l'escena: la paret i el terra continuen
  const terra = `<rect x="-1600" y="896" width="4800" height="910" fill="${e.terra}"/><path d="${Array.from({ length: 29 }, (_, k) => `M${800 + (k - 14) * 184} 896L${800 + (k - 14) * 420} 1800`).join("")}M-1600 1040H3200M-1600 1260H3200" stroke="${e.paret}" stroke-width="7"/><rect x="-1600" y="896" width="4800" height="910" fill="url(#ml-ombra)"/>`;
  L.push({ svg: `<rect x="-1600" y="-900" width="4800" height="1800" fill="${e.paret}"/><rect x="-1600" y="-900" width="4800" height="910" fill="#0b0a18" opacity="0.5"/>${i || tdPecaTe(6) ? "" : '<rect x="-1600" y="0" width="1601" height="900" fill="#0b0a18"/>'}<svg x="0" y="0" width="1600" height="900" viewBox="0 0 1600 900"${i === N - 1 ? ' class="ml-sensesol"' : ""}>${tdSalaDibuix(i, "darrere")}${i || tdPecaTe(6) ? "" : S.bastida}</svg>${terra}${TD_SALA_MUNTANTS}` });
  const porta = (k, x, flip) => { const j = (k + N) % N, ob = tdSalaOberta(j); L.push({ svg: `<g transform="translate(${x} 0)${flip ? " scale(-1 1)" : ""}">${ob ? S.oberta : S.tancada}</g>`, spot: ob ? `go:sala${j + 1}` : "lock", title: ob ? TD_ESTACIO[j].sala : "La comporta de la sala següent", hit: [x - 76, 334, 152, 326] }); };
  // si la sala d'abans encara no està muntada, la nau s'acobla en eixa porta (es poden fer en qualsevol orde)
  if (i && !tdSalaOberta(i - 1)) L.push({ svg: `<g transform="translate(102 0) scale(-1 1)">${S.oberta}</g>`, spot: "go:control", title: "La nau", hit: [26, 334, 152, 326] });
  else if (i || tdPecaTe(6)) porta(i - 1, 102, true);
  if (i) porta(i + 1, 1498, false);
  else { // el moll: la comporta gran és una roda, i a més hi ha la porta de la nau
    const ob = tdSalaOberta(1); L.push({ svg: `<circle cx="1322" cy="449" r="168" fill="#000" opacity="0.002"/>${ob ? TD_COMPORTA_OBERTA : '<circle cx="1322" cy="449" r="9" fill="#ff8a6a"/>'}`, spot: ob ? "go:sala2" : "lock", title: ob ? TD_ESTACIO[1].sala : "La comporta de la sala següent", hit: [1160, 280, 326, 340] });
    L.push({ spot: "go:control", title: "La nau", hit: [206, 338, 132, 318], svg: `<g transform="translate(272 0)"><path d="M-66 654V400Q-66 340 0 340Q66 340 66 400V654Z" fill="#8a5e20"/><path d="M-66 654V400Q-66 340 0 340V350Q-56 350 -56 402V654Z" fill="#ffd98a"/><path d="M-52 654V404Q-52 356 0 356Q52 356 52 404V654Z" fill="#2b313d"/><path d="M-45 654V406Q-45 364 0 364V654Z" fill="#d8dee8"/><path d="M45 654V406Q45 364 0 364V654Z" fill="#b8c0cc"/><path d="M0 364V654" stroke="#2b313d" stroke-width="4"/><path d="M-34 420H-12V520H-34ZM12 420H34V520H12Z" fill="#9adcf0"/><rect x="-24" y="372" width="48" height="13" rx="4" fill="#4aa8ff"/>${[[-59, 430], [-59, 520], [-59, 610], [59, 430], [59, 520], [59, 610]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#fff0c8"/>`).join("")}</g>` });
  }
  if (tdSalaMoblada(i)) L.push(...(TD_SALA_PUNTS[e.art]?.() || []));
  L.push(...tdNpcCasa(i)); // (js/td/missions.js)
  if (tdMobles(i, "davant")) L.push({ svg: `<svg x="0" y="0" width="1600" height="900" viewBox="0 0 1600 900" pointer-events="none">${tdMobles(i, "davant")}</svg>` });
  return { name: e.sala, estacio: true, layers: L, defs: '<linearGradient id="ml-ombra" x2="0" y2="1"><stop stop-color="#0b0a18" stop-opacity="0"/><stop offset="0.6" stop-color="#0b0a18" stop-opacity="0.75"/></linearGradient>' };
}
function tdMiraGlacera() { // pel telescopi o l'astrolabi: com està la Glacera ara
  const n = tdPecesFetes(), box = $("ship-info"), t = tdGlaceraViva() ? TD_ESTACIO[6].planeta : "Neu i nit.";
  box.innerHTML = `<div class="td-card tde-card" role="dialog" aria-label="La Glacera, pel telescopi"><button class="small secondary hub-card-close" data-shipinfo="close" aria-label="Tancar">✕</button><h3>🔭 La Glacera</h3><svg class="tde-planol tde-ull" viewBox="-250 -250 500 500" aria-hidden="true">${tdPlanetaViu(tdGlaceraN(), tdPrimPlaneta() + tdPobleAlPlanol())}</svg><div class="tde-text"><b>${n} de 7</b><p>${t}</p></div></div>`;
  box.hidden = false;
}

// ---------------------------------------------------------------- la finestra del plànol
let tdPlanolSel = null;
const tdPecaTitol = i => tdPecaTe(i) ? TD_ESTACIO[i].sala : "Un tros per descobrir";
// el que ensenya d'entrada: el que tens a mitges i, si no, el primer que falta
const tdPlanolInici = () => { for (const k of ["peca", "obert", "pista"]) { const i = TD_ESTACIO.findIndex((_, q) => tdNivellEstat(q + 1) === k); if (i >= 0) return i; } const i = TD_ESTACIO.findIndex((_, q) => !tdPecaTe(q)); return i < 0 ? 6 : i; };
function tdPlanolText(sel) {
  const meu = tdA2Room() === "forestal" ? 1 : 0;
  if (TD_NPCS[sel]) { return tdNpcIdo(sel) ? [TD_NPCS[sel].nom, "Va viure ací."] : tdNpcConegut(sel) ? [TD_NPCS[sel].nom, `Viu ací, a l'estació.`] : ["???", "Encara no el coneixes."]; }
  const i = sel ? +sel.slice(1) : tdPlanolInici(), e = TD_ESTACIO[i];
  if (i === 6 && typeof tdFinalPlanol === "function") { const F = tdFinalPlanol(); if (F) return F; } // (la setena, muntada: el final, js/td/final-estacio.js)
  return tdPecaTe(i) ? [e.sala, `${e.peca[meu]}, muntada.`] : tdNivellPlanol(i + 1); // (js/td/nivells.js)
}
// el que es pot fer amb el que has triat: parlar amb algú, o entrar a la sala (les que ja estan fetes)
const tdPlanolPeu = (sel, h, t, bot = "") => `<b>${h}</b><p>${t}</p>${bot}${TD_NPCS[sel] && tdNpcConegut(sel) && tdNpcViu(sel) && !tdNpcIdo(sel) ? `<button data-parla="${sel}">💬 Parlar</button>` : /^p\d$/.test(sel || "") && tdSalaOberta(+sel[1]) && tdShipRoom !== `sala${+sel[1] + 1}` ? `<button data-shipspot="go:sala${+sel[1] + 1}">🚪 Entrar</button>` : ""}`;
function tdPlanolOpen(sel = null) {
  if (typeof TD_ESTACIO_ART === "undefined") return;
  if (tdNotaPosada()) return tdNotaPlanolObri(); // (damunt hi ha un paper: primer, el paper)
  const n = tdPecesFetes(), box = $("ship-info"), [h, t, bot] = tdPlanolText(tdPlanolSel = sel);
  box.innerHTML = `<div class="td-card tde-card" role="dialog" aria-label="El plànol de l'Estació"><button class="small secondary hub-card-close" data-shipinfo="close" aria-label="Tancar">✕</button>
    <h3>🛰️ L'Estació <small>${n} de 7</small></h3>${tdPlanolSvg(n, sel)}<div class="tde-text" aria-live="polite">${tdPlanolPeu(sel, h, t, bot)}</div></div>`;
  box.hidden = false;
}
document.addEventListener("click", ev => { const g = ev.target.closest?.("#ship-info [data-estacio]"); if (g) tdPlanolTria(g.dataset.estacio); });
document.addEventListener("keydown", ev => { if (ev.key !== "Enter" && ev.key !== " ") return; const g = ev.target.closest?.("#ship-info [data-estacio]"); if (g) { ev.preventDefault(); tdPlanolTria(g.dataset.estacio); } });
function tdPlanolTria(sel) { // (sense tornar a pintar el dibuix: el sol seguix on era)
  tdPlanolSel = sel; const box = $("ship-info"), [h, t, bot] = tdPlanolText(sel);
  for (const g of box.querySelectorAll("[data-estacio]")) g.classList.toggle("sel", g.dataset.estacio === sel);
  box.querySelector(".tde-text").innerHTML = tdPlanolPeu(sel, h, t, bot);
}

// ---------------------------------------------------------------- els missatges
// Només els que arriben per holograma (Marc, 26/12): les notes de paper van al quadern (tdPaperets, js/td/nivells.js).
// Un missatge nou = una fitxa. arribat: quan el tens; llegit: si ja l'has vist; cos: el que ensenya en obrir-lo (es mou, com al còmic)
const tdVinyeta = (com, i, W, H) => `<div class="tde-vin cm-panel on now"><svg viewBox="${-W / 2} ${-H / 2} ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${TD_COMICS[com].panels[i].draw(W, H)}</svg></div>`;
const TD_MISSATGES = {
  // qui l'envia no se sap, i de moment no s'explica enlloc (Marc, 26/12)
  abans: { de: "Sense remitent", titol: "Abans", arribat: () => tdEstacioOberta(), llegit: () => !!td.comics.estacio1, comic: "estacio1", cos: () => `${tdVinyeta("estacio1", 2, 560, 330)}${tdVinyeta("estacio1", 3, 720, 405)}` },
};
const tdMissatges = () => Object.keys(TD_MISSATGES).filter(k => TD_MISSATGES[k].arribat()).reverse(); // (el més nou, dalt)
const tdMissatgeLlegit = k => TD_MISSATGES[k].llegit();
function tdMissatgesOpen(k = null) {
  const M = TD_MISSATGES[k], L = tdMissatges(), box = $("ship-info");
  box.innerHTML = `<div class="td-card tde-card tde-mis" role="dialog" aria-label="Missatges"><button class="small secondary hub-card-close" data-shipinfo="close" aria-label="Tancar">✕</button>
    <h3>📨 ${M ? M.titol : "Missatges"}</h3>${M ? `<p class="tde-de">${M.de}</p>${M.cos()}<div class="tde-bot"><button class="secondary" data-missatge="">◂ Missatges</button>${M.comic ? `<button data-shipinfo="comic:${M.comic}">📖 Tornar a vore el còmic</button>` : ""}</div>`
    : L.length ? `<div class="tde-llista">${L.map(q => `<button class="tde-fila" data-missatge="${q}"><span aria-hidden="true">${tdMissatgeLlegit(q) ? "✉️" : "📩"}</span><b>${TD_MISSATGES[q].titol}</b><small>${TD_MISSATGES[q].de}</small></button>`).join("")}</div>` : "<p>Encara no n'ha arribat cap.</p>"}</div>`;
  box.hidden = false; box.querySelector("[data-missatge]")?.focus({ preventScroll: true });
}
document.addEventListener("click", ev => { const b = ev.target.closest?.("#ship-info [data-missatge]"); if (b) tdMissatgesOpen(b.dataset.missatge || null); });
