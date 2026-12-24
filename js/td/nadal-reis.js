// ===== ESDEVENIMENT DE NADAL · els dos nivells de 50 onades (23/12), després dels 24 dels joguets (nadal-mon.js) =====
// 🌟 «El camí dels Reis»: s'obri en passar els joguets; en acabar-lo, l'Estrella dels Reis (criatura Única).
// 🧪 «El taller dels Reis»: s'obri en passar el camí; en acabar-lo, la fórmula de fusió: l'Estrella + el Tió = el Tió dels Reis (24/12,
// Marc: les dues es gasten, i la nova hereta el nivell més alt). Com els joguets: només Matrícules evolucionades, dins de l'iframe, i fins al 6 de gener. La fusió no
// caduca: si tens la fórmula (clears del nivell > 0), també es pot fer des del grimori (tdFusioHtml).
// Ids 971-976 (camí) i 961-966 (taller), un per sala. No canviar-los.

Object.assign(TD_ENEMIES, {
  carbonet:     { name: "Carbonet", hp: 24, speed: 84, lives: 1, mana: 4, saber: 2, size: 58, noGiant: true, weak: "aigua", strong: "foc",
                  lore: "Li van dir que era un càstig. Ell només volia ser un regal.", desc: "Menut i ràpid: sempre en colla.", why: "Un poal d'aigua i s'apaga. El foc, en canvi, és el seu element." },
  camellet:     { name: "Camell de drap", hp: 130, speed: 42, lives: 2, mana: 9, saber: 5, size: 104, spawn: { every: 3.2, max: 2, type: "carbonet" }, weak: "foc", strong: "aigua",
                  lore: "Porta els sacs dels altres des de fa segles. Ningú li ha preguntat mai què voldria ell.", desc: "Carregat de carbó: cada 3,2 s se li'n cau un tros (fins a 2).", why: "És de drap i palla. I d'aigua, en duu de sobra." },
  engranet:     { name: "Engranatge fugitiu", hp: 34, speed: 80, lives: 1, mana: 4, saber: 3, size: 66, noGiant: true, dash: { every: 2.6, mult: 2, dur: 0.7 }, weak: "electric", strong: "fisic",
                  lore: "Li faltava una dent i el van llançar. Ara roda pel seu compte.", desc: "Cada 2,6 s agafa volada (×2).", why: "El corrent el fa girar al revés. Als colps, ja hi està fet." },
  robotllauna:  { name: "Robot de llauna", hp: 170, speed: 38, lives: 2, mana: 10, saber: 6, size: 96, likes: { every: 6, hits: 3, say: "🔩 clac!", color: "#9adbe6" }, weak: "electric", strong: "arca",
                  lore: "Sap dir una frase. La va aprendre per a un xiquet que ja té barba.", desc: "Cada 6 s es tanca la carcassa: para 3 colps.", why: "Un curtcircuit i es desmunta. Als encanteris no els entén: no estan al manual." },
  camellcorda:  { name: "El Camell de corda", hp: 900, speed: 27, lives: 15, mana: 130, saber: 110, size: 168, boss: true, shortcut: { every: 6, jump: 120, say: "🐪 passa llarga!", color: "#ffd27a" }, spawn: { type: "carbonet", every: 3, max: 6 }, weak: "foc", strong: "aigua",
                  lore: "Fa anys que busca una estrela per a seguir-la. L'Oblit li va apagar l'última.", desc: "Cada 6 s fa una passa llarga i avança 120. Va perdent carbó (fins a 6).", why: "Fusta i palla: crema. L'aigua la porta dalt." },
  muntanyacarbo:{ name: "La Muntanya de carbó", hp: 2600, speed: 20, lives: 20, mana: 150, saber: 160, size: 190, boss: true, spawn: { type: "carbonet", every: 1.7, max: 14 }, honk: { every: 8, radius: 260, push: 36, say: "🪨 esllavissada!", color: "#ff8a4a" }, weak: "aigua", strong: "foc",
                  lore: "Tot el carbó que s'ha regalat mai, junt. Cada tros recorda el nom de qui el va rebre, i cap era tan roín.", desc: "Li cauen carbonets (fins a 14). Cada 8 s s'esllavissa i espenta les del voltant (36).", why: "L'aigua l'apaga per dins. El foc l'aviva." },
  maquinajoguets:{ name: "La Màquina de joguets", hp: 2300, speed: 19, lives: 20, mana: 160, saber: 180, size: 194, boss: true, spawn: { type: "engranet", every: 2, max: 12 }, likes: { every: 8, hits: 6, say: "⚙️ blindada", color: "#9adbe6" }, honk: { every: 9, radius: 250, push: 36, say: "📢 més de pressa!", color: "#ffd23f" }, weak: "electric", strong: "fisic",
                  lore: "La van construir per a fer un joguet per a cada xiquet. Mai li van dir quan parar.", desc: "Trau engranatges (fins a 12), cada 8 s es blinda (6 colps) i cada 9 s accelera la cadena (36).", why: "Si li fas saltar els ploms, para. Els colps, els dona ella." },
});
const TD_REIS_FOES = ["carbonet", "camellet", "engranet", "robotllauna", "camellcorda", "muntanyacarbo", "maquinajoguets"];
for (const id of TD_REIS_FOES) { TD_ENEMIES[id].xmas = true; TD_ENEMY_GLOW[id] = "#c58cff"; }

Object.assign(TD_ENEMY_ART, (() => {
  const sh = (rx, ry = 4) => `<ellipse cx="50" cy="96" rx="${rx}" ry="${ry}" fill="#000" opacity="0.4"/>`, eye = (x, y, r = 2.6) => eyeGlow(x, y, r, "#c58cff");
  const gear = (x, y, r, n, c, s, w = 2.4) => { const P = []; for (let i = 0; i < n; i++) for (const [k, q] of [[-0.3, r * 0.78], [-0.18, r], [0.18, r], [0.3, r * 0.78]]) { const a = (i + k) / n * Math.PI * 2; P.push(`${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`); } return `<path d="M${P.join("L")}Z" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`; };
  const coal = (d, hot = "") => `<path d="${d}" fill="#23222c" stroke="#08080c" stroke-width="2.6" stroke-linejoin="round"/>${hot}`;
  // camell de perfil (mira a l'esquerra; tdXmasFace el gira): cos de tela amb costures, dos bonys i alforges
  const camell = (body, dark, key) => `<path d="M34 66V93M44 68V94M68 68V94M78 66V93" stroke="${dark}" stroke-width="7" stroke-linecap="round"/><path d="M30 95H38M40 96H48M64 96H72M74 95H82" stroke="#1a1008" stroke-width="4.4" stroke-linecap="round"/>
    <path d="M86 54q9 6 5 20" stroke="${dark}" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M90 72l-4 8l8 0Z" fill="#c8483a"/>
    <path d="M28 60C28 50 34 48 38 48C40 32 52 32 55 46C60 30 74 32 76 47C86 48 90 56 87 66C84 76 72 75 58 75C42 75 28 74 28 60Z" fill="${body}" stroke="#3a2410" stroke-width="2.6"/>
    <path d="M32 66C22 64 17 54 19 40L12 38C6 37 6 28 12 26L20 19C27 15 34 20 33 29C31 40 34 46 40 49Z" fill="${body}" stroke="#3a2410" stroke-width="2.6" stroke-linejoin="round"/><path d="M25 18L27 9L32 18Z" fill="${dark}" stroke="#3a2410" stroke-width="1.8"/><path d="M9 34H16" stroke="#3a2410" stroke-width="1.8" stroke-linecap="round"/><circle cx="9.6" cy="29.6" r="1.2" fill="#3a2410"/>
    <path d="M36 44C46 52 68 52 78 44L82 60C68 66 46 66 33 60Z" fill="#7a2a5a" stroke="#34102a" stroke-width="2"/><path d="M34 57C46 63 68 63 81 57" stroke="#f2c84a" stroke-width="2.6" fill="none"/><path d="M42 50l3 5l3 -5M56 52l3 5l3 -5M70 50l3 5l3 -5" stroke="#f2c84a" stroke-width="2" fill="none"/>
    <path d="M46 58H66L70 80H42Z" fill="#6a4a2e" stroke="#2a1a0c" stroke-width="2.2" stroke-linejoin="round"/><path d="M45 60q4 -8 9 -5q5 -6 9 0q5 0 4 5Z" fill="#23222c" stroke="#08080c" stroke-width="1.6"/><path d="M14 36L30 40M19 24L31 30" stroke="#f2c84a" stroke-width="2.2"/>${key}${eye(22, 27, 2.8)}`;
  return {
    carbonet: `${sh(24)}<g class="xboing">${coal("M26 78L20 56L34 34L56 28L78 42L82 66L68 86L42 90Z", `<path d="M34 34L46 52L26 78M46 52L68 50L78 42M68 50L68 86" stroke="#4a4858" stroke-width="2" fill="none"/><path d="M40 70l6 6M62 74l5 -6M56 38l4 6" stroke="#ff7a3a" stroke-width="3" stroke-linecap="round"/>`)}${eye(42, 60, 4)}${eye(61, 59, 4)}<path d="M44 73q7 5 14 0" stroke="#ff7a3a" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`,
    camellet: `${sh(38)}${camell("#c89a62", "#9a7040", "")}`,
    engranet: `${sh(22)}<g class="xspin">${gear(50, 56, 34, 9, "#b88a34", "#4a3208", 2.8)}<circle cx="50" cy="56" r="20" fill="#7a5a1e" stroke="#4a3208" stroke-width="2.2"/><path d="M50 38V44M50 68V74M32 56H38M62 56H68" stroke="#e8c060" stroke-width="2.6" stroke-linecap="round"/></g><path d="M8 60H18M4 70H16M10 80H20" stroke="#e8c060" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>${eye(43, 54, 3.8)}${eye(57, 54, 3.8)}`,
    robotllauna: `${sh(30)}<path d="M38 78V92M62 78V92" stroke="#5a6a7a" stroke-width="10"/><path d="M29 94H45M55 94H71" stroke="#26303a" stroke-width="7" stroke-linecap="round"/><path d="M22 52H12V70M78 52H88V70" stroke="#5a6a7a" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M7 70q5 9 10 0M83 70q5 9 10 0" stroke="#26303a" stroke-width="4" fill="none"/>
      <rect x="22" y="46" width="56" height="35" rx="4" fill="#4a90a4" stroke="#16323c" stroke-width="2.8"/><rect x="31" y="53" width="38" height="20" rx="2" fill="#c8483a" stroke="#5a1a14" stroke-width="2"/>${gear(43, 63, 7, 8, "#f2c84a", "#6a4e14", 1.4)}<circle cx="59" cy="59" r="3" fill="#ffe27a"/><circle cx="59" cy="67" r="3" fill="#7fe0a0"/><path d="M26 50v0M74 50v0M26 77v0M74 77v0" stroke="#d8e8ee" stroke-width="3.6" stroke-linecap="round"/>
      <rect x="29" y="17" width="42" height="27" rx="4" fill="#5aa4b8" stroke="#16323c" stroke-width="2.8"/><path d="M50 17V8" stroke="#aeb6c6" stroke-width="3"/><circle cx="50" cy="7" r="4" fill="#c8483a"/><path d="M25 25V36M75 25V36" stroke="#f2c84a" stroke-width="5" stroke-linecap="round"/><path d="M39 37H61M44 34.6V39.4M50 34.6V39.4M56 34.6V39.4" stroke="#16323c" stroke-width="2.2"/><path d="M62 74l8 -4M30 41l6 -3" stroke="#a8602a" stroke-width="2.4"/>${eye(41, 27, 4)}${eye(59, 27, 4)}`,
    camellcorda: `${sh(42, 4.4)}<g transform="translate(74 40)"><g class="xk"><path d="M0 0H9" stroke="#6a4e14" stroke-width="4"/><path d="M8 0C8 -9 20 -9 19 0C20 9 8 9 8 0Z" fill="none" stroke="#f2c84a" stroke-width="4"/></g></g>${camell("#a8703a", "#6a4220", `<path d="M20 18L18 5L24 11L27 2L31 11L36 6L34 19Z" fill="#f2c84a" stroke="#6a4e14" stroke-width="1.8" stroke-linejoin="round"/><circle cx="27" cy="13" r="2" fill="#c8483a"/>`)}`,
    muntanyacarbo: `${sh(46, 4.4)}${coal("M4 94L12 68L24 60L30 38L44 30L54 12L66 28L76 36L80 58L92 70L96 94Z", `<path d="M24 60L40 66L30 38M40 66L58 52L54 12M58 52L80 58L66 28M58 52L62 78L92 70M40 66L34 94M62 78L58 94M62 78L40 66" stroke="#45434f" stroke-width="2.2" fill="none"/><g class="xsmoke"><path d="M20 82l8 -5M70 88l9 -4M46 44l5 -8M72 46l5 6M48 84l6 3" stroke="#ff7a3a" stroke-width="3.6" stroke-linecap="round"/></g>`)}<path d="M36 74Q50 90 66 74L60 72L56 77L50 72L45 77L41 72Z" fill="#ff7a3a" stroke="#7a2a0a" stroke-width="1.8" stroke-linejoin="round"/><path d="M60 14l10 -8l4 4l-8 8" fill="#c8483a" stroke="#4a1218" stroke-width="1.8"/><path d="M66 9q6 -7 11 -2q-4 5 -11 2" fill="#f2c84a"/>${eye(41, 57, 5)}${eye(61, 56, 5)}`,
    maquinajoguets: `${sh(46, 4.6)}<rect x="10" y="42" width="80" height="48" rx="5" fill="#7a3a8a" stroke="#2a0f34" stroke-width="3"/><path d="M10 78H90" stroke="#2a0f34" stroke-width="3"/><path d="M14 42L22 24H60L66 42Z" fill="#9a54aa" stroke="#2a0f34" stroke-width="2.6" stroke-linejoin="round"/><path d="M26 24L20 8H62L56 24Z" fill="#c8a03a" stroke="#4a3208" stroke-width="2.4" stroke-linejoin="round"/><path d="M28 9q4 -8 10 -3q6 -7 11 0q6 -3 7 3Z" fill="#c8483a"/>
      <path d="M72 42V16H82V42" fill="#5a6a7a" stroke="#26303a" stroke-width="2.4"/><g class="xsmoke"><circle cx="77" cy="10" r="5" fill="#8a8296" opacity="0.7"/><circle cx="84" cy="2" r="6" fill="#8a8296" opacity="0.5"/></g>
      <g class="xspin" >${gear(76, 61, 12, 8, "#f2c84a", "#6a4e14", 2)}<circle cx="76" cy="61" r="4" fill="#6a4e14"/></g><rect x="17" y="66" width="44" height="17" rx="2" fill="#12060f" stroke="#2a0f34" stroke-width="2.4"/><path d="M17 68h44v4h-44Z" fill="#c8483a"/><rect x="23" y="74" width="9" height="9" fill="#2a6a9a"/><path d="M27.5 74v9M23 78.5h9" stroke="#fff" stroke-width="1.6"/><path d="M42 83l5 -10l5 10Z" fill="#4ab87a"/>
      ${[22, 40, 58, 76].map(x => `<circle cx="${x}" cy="91" r="6" fill="#26303a" stroke="#0c0f14" stroke-width="2"/><circle cx="${x}" cy="91" r="2" fill="#aeb6c6"/>`).join("")}<path d="M24 47H54M24 47v0" stroke="#ffe27a" stroke-width="2.4" stroke-dasharray="1 6" stroke-linecap="round"/>${eye(30, 56, 5)}${eye(49, 56, 5)}`,
  };
})());
for (const id of ["camellet", "camellcorda"]) TD_ENEMY_ART[id] = `<g class="xf">${TD_ENEMY_ART[id]}</g>`; // (de perfil)

// ---- les onades: de 50, en grups que van creixent. pool: [qui, quant «pesa», gap, des de quina onada]
function tdXmasWaves50(pool, mid, last) {
  const out = [], b = n => n <= 24 ? 5 + n * 0.75 + n * n * 0.05 : 52 + (n - 24) * 1.15;
  for (let n = 1; n <= 50; n++) {
    const can = pool.filter(p => n >= p[3]), k = n < 4 ? 1 : n < 15 ? 2 : 3, W = [];
    for (let i = 0; i < Math.min(k, can.length); i++) { // (van rodant: cada onada en porta uns altres)
      const [id, w, gap] = can[(n * 2 + i * 3 + (n >> 2)) % can.length]; if (W.some(q => q[0] === id)) continue;
      const share = b(n) * (n === 25 || n === 50 ? 0.55 : 1) / k; W.push([id, Math.max(1, Math.min(20, Math.round(share / w))), +(Math.max(0.3, gap * (1 - n * 0.008))).toFixed(2)]);
    }
    if (n === 25) W.splice(1, 0, [mid, 1, 1]); if (n === 50) W.splice(1, 0, [last, 1, 1]);
    out.push(W);
  }
  return out;
}
const TD_REIS_WORLDS = {
  reis: { name: "El camí dels Reis", layout: "Nadal", mana: 260, waveMana: 75, event: "nadal", xmasMap: "reis",
    path: [[-60, 700], [300, 700], [300, 260], [720, 260], [720, 620], [1120, 620], [1120, 200], [1430, 200]],
    slots: [[165, 565], [165, 380], [435, 400], [580, 400], [435, 560], [510, 120], [860, 470], [980, 470], [860, 300], [980, 300], [1265, 350], [1265, 500]], crystal: [1450, 195], student: [130, 170],
    waves: tdXmasWaves50([["soldadet", 1, 0.7, 1], ["carbonet", 0.9, 0.5, 1], ["baldufa", 1.2, 0.7, 3], ["camellet", 5, 2.4, 9], ["caixasorpresa", 2.4, 1.1, 8], ["osset", 5.4, 2.2, 12], ["trenet", 4.4, 2, 16]], "camellcorda", "muntanyacarbo") },
  taller: { name: "El taller dels Reis", layout: "Nadal", mana: 260, waveMana: 75, event: "nadal", xmasMap: "taller",
    path: [[-60, 160], [420, 160], [420, 700], [760, 700], [760, 300], [1140, 300], [1140, 720], [1410, 720]],
    slots: [[140, 300], [285, 310], [285, 500], [560, 200], [590, 360], [590, 540], [900, 440], [1000, 440], [900, 590], [930, 165], [1290, 430], [1290, 580]], crystal: [1430, 715], student: [120, 580],
    waves: tdXmasWaves50([["engranet", 1.3, 0.6, 1], ["soldadet", 1, 0.6, 1], ["caixasorpresa", 2.4, 1, 3], ["robotllauna", 6, 2.2, 9], ["trenet", 4.4, 2, 12], ["baldufa", 1.2, 0.6, 11], ["osset", 5.4, 2.1, 15]], "trencanous", "maquinajoguets") },
};
const TD_REIS_HP = { reis: { terra: [8.5, 4], abisme: [8.5, 4], metropoli: [45, 4] }, taller: { terra: [9, 4], abisme: [9, 4], metropoli: [50, 4] } };
// els tres nivells de l'esdeveniment, en ordre (cada un s'obri en acabar l'anterior)
const TD_XMAS_LV = [
  { k: "joguets", tab: "🎁 Joguets", icon: "🎁", waves: TD_XMAS_WAVES, ids: TD_XMAS_ID, world: TD_XMAS_WORLD },
  { k: "reis", tab: "🌟 Camí dels Reis", icon: "🌟", waves: 50, ids: { informatic: 971, forestal: 972, abi: 973, abf: 974, mti: 975, mtf: 976 }, world: TD_REIS_WORLDS.reis, prize: "estrellareis" },
  { k: "taller", tab: "🧪 El taller", icon: "🧪", waves: 50, ids: { informatic: 961, forestal: 962, abi: 963, abf: 964, mti: 965, mtf: 966 }, world: TD_REIS_WORLDS.taller, prize: "tioreis" },
];
for (const L of TD_XMAS_LV.slice(1)) for (const [mode, id] of Object.entries(L.ids)) { const [hp, hpRamp] = TD_REIS_HP[L.k][tdPlanetOf(mode)]; TD_WORLDS.push({ ...L.world, id, mode, hp, hpRamp }); }

// ---- els fons, vistos des de dalt: el desert de nit (palmeres, oasi, tendes) i el taller (fusta, cintes, bancs de treball)
function tdbReisBackground(world) {
  const desert = world.xmasMap === "reis"; let seed = desert ? 601 : 7713; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, f = n => +n.toFixed(1);
  const pts = world.path.map(p => p.join(",")).join(" "), segs = world.path.slice(1).map((b, i) => [world.path[i], b]), [cx, cy] = world.crystal;
  const line = (w, a) => `<polyline points="${pts}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${a}/>`;
  const far = (x, y, d) => segs.every(([[x0, y0], [x1, y1]]) => { const a = Math.max(Math.min(x0, x1), Math.min(Math.max(x0, x1), x)), b = Math.max(Math.min(y0, y1), Math.min(Math.max(y0, y1), y)); return Math.hypot(x - a, y - b) > d; })
    && world.slots.every(([a, b]) => Math.hypot(x - a, y - b) > d - 14) && Math.hypot(x - cx, y - cy) > d + 60 && Math.hypot(x - world.student[0], y - world.student[1]) > d + 50;
  const used = [], spots = (n, d, gap, box = [-700, -500, 3000, 1900]) => { const o = []; for (let k = 0; k < n * 50 && o.length < n; k++) { const x = box[0] + rnd() * box[2], y = box[1] + rnd() * box[3]; if (far(x, y, d) && used.every(([a, b, g]) => Math.hypot(x - a, y - b) > gap + g)) { o.push([x, y]); used.push([x, y, gap]); } } return o; };
  const vig = c => `<radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.45" stop-color="${c}" stop-opacity="0"/><stop offset="0.9" stop-color="${c}" stop-opacity="0.65"/></radialGradient>`;
  const glow = c => `<radialGradient id="tdb-pearl" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="320"><stop offset="0" stop-color="${c}" stop-opacity="0.42"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const end = `<circle cx="${cx}" cy="${cy}" r="320" fill="url(#tdb-pearl)"/><rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
  if (desert) {
    const dunes = Array.from({ length: 34 }, () => { const x = -900 + rnd() * 3400, y = -600 + rnd() * 2100, w = 160 + rnd() * 240, h = 24 + rnd() * 34; return `<path d="M${f(x - w)} ${f(y)}Q${f(x - w * 0.2)} ${f(y - h * 2)} ${f(x + w)} ${f(y)}Q${f(x)} ${f(y - h * 0.5)} ${f(x - w)} ${f(y)}Z" fill="${rnd() < 0.5 ? "#6a4a72" : "#4a3560"}" opacity="0.55"/>`; }).join("");
    const ripples = Array.from({ length: 60 }, () => { const x = -700 + rnd() * 3000, y = -400 + rnd() * 1700; return `<path d="M${f(x)} ${f(y)}q18 -8 36 0t36 0" stroke="#8a6488" stroke-width="2.4" fill="none" opacity="0.4" stroke-linecap="round"/>`; }).join("");
    const palm = (x, y, r) => { const a0 = rnd() * 6, L = (q, w, c) => Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${f((a0 + i * 0.785) * 57.3)})" d="M0 0Q${f(q * 0.5)} ${f(-w)} ${f(q)} 0Q${f(q * 0.5)} ${f(w)} 0 0Z" fill="${c}"/>`).join(""); return `<g transform="translate(${f(x)} ${f(y)})"><g transform="translate(14 18)" opacity="0.35">${L(r, r * 0.17, "#140c22")}</g>${L(r, r * 0.17, "#1f5a48")}<g transform="rotate(22) scale(0.72)">${L(r, r * 0.13, "#2f7a5a")}</g><circle r="${f(r * 0.13)}" fill="#8a5a34"/><circle cx="6" cy="3" r="4" fill="#c8783a"/><circle cx="-4" cy="6" r="4" fill="#c8783a"/></g>`; };
    const tent = (x, y, c) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rnd() * 60 - 30)})"><rect x="-38" y="-30" width="86" height="74" fill="#140c22" opacity="0.35"/><rect x="-46" y="-38" width="86" height="74" rx="4" fill="${c}"/><path d="M-46 -38L-3 -1L40 -38M-46 36L-3 -1L40 36" stroke="#00000055" stroke-width="3"/><path d="M-46 -38L-3 -1L-46 36Z" fill="#ffffff22"/><path d="M-46 -20H40M-46 18H40" stroke="#f2c84a" stroke-width="3" opacity="0.7"/><circle cx="-3" cy="-1" r="6" fill="#f2c84a"/></g>`;
    for (const x of [500, 620, 740]) used.push([x, 850, 100]);
    const oasis = `<g transform="translate(560 850)"><ellipse rx="230" ry="74" fill="#7a5a4a"/><ellipse rx="206" ry="60" fill="#1f5a7a"/><ellipse cx="-20" cy="-8" rx="150" ry="38" fill="#2f86a4"/><path d="M-120 -14q30 -10 60 0t60 0M10 18q24 -8 48 0t48 0" stroke="#bfeef8" stroke-width="3" fill="none" opacity="0.6" stroke-linecap="round"/><path d="M70 -20l4 -10l4 10l10 4l-10 4l-4 10l-4 -10l-10 -4Z" fill="#fff3b0" opacity="0.85"/></g>`;
    const prints = segs.flatMap(([[x0, y0], [x1, y1]]) => { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.floor(L / 34); return Array.from({ length: n }, (_, i) => { const t = (i + 0.5) / n, s = i % 2 ? 13 : -13, x = x0 + (x1 - x0) * t - (y1 - y0) / L * s, y = y0 + (y1 - y0) * t + (x1 - x0) / L * s; return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="7" ry="5" fill="#7a5668" opacity="0.8"/>`; }); }).join("");
    return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#553c68"/>${vig("#0c0618")}${glow("#ffe27a")}${dunes}${ripples}${oasis}
      ${line(112, 'stroke="#1c1030" opacity="0.4" transform="translate(6 12)"')}${line(104, 'stroke="#c89a7a"')}${line(92, 'stroke="#a87c70"')}${prints}
      ${spots(5, 96, 70, [-60, 20, 1720, 900]).map(([x, y], i) => tent(x, y, ["#8a2a4a", "#2a5a8a", "#6a3a8a"][i % 3])).join("")}${spots(18, 88, 44, [-20, 20, 1640, 880]).map(([x, y]) => palm(x, y, 46 + rnd() * 16)).join("")}${spots(24, 110, 70).map(([x, y]) => palm(x, y, 58 + rnd() * 26)).join("")}${end}`;
  }
  const planks = Array.from({ length: 34 }, (_, i) => `<path d="M-1600 ${-900 + i * 80}H3200" stroke="#241610" stroke-width="4" opacity="0.75"/>${Array.from({ length: 9 }, (_, k) => `<path d="M${f(-1500 + k * 520 + (i % 3) * 170)} ${-900 + i * 80}v80" stroke="#241610" stroke-width="4" opacity="0.6"/>`).join("")}`).join("");
  const gear = (x, y, r, c) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rnd() * 40)})"><circle r="${f(r + 6)}" cx="7" cy="9" fill="#120a08" opacity="0.4"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${f(-r * 0.15)}" y="${f(-r * 1.2)}" width="${f(r * 0.3)}" height="${f(r * 0.5)}" transform="rotate(${i * 36})" fill="${c}"/>`).join("")}<circle r="${f(r)}" fill="${c}"/><circle r="${f(r * 0.62)}" fill="#3a2418"/><circle r="${f(r * 0.24)}" fill="${c}"/><path d="M0 ${f(-r * 0.7)}V${f(r * 0.7)}M${f(-r * 0.7)} 0H${f(r * 0.7)}" stroke="${c}" stroke-width="${f(r * 0.16)}"/></g>`;
  const box = (x, y, i) => { const [c, l] = [["#a8323a", "#f2d27a"], ["#2a5a8a", "#e8eef6"], ["#5a3a8a", "#7fe0a0"], ["#2f6a44", "#f08a8a"]][i % 4], s = f(20 + rnd() * 12); return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rnd() * 70 - 35)})"><rect x="${-s + 7}" y="${-s + 10}" width="${2 * s}" height="${2 * s}" fill="#120a08" opacity="0.45"/><rect x="${-s}" y="${-s}" width="${2 * s}" height="${2 * s}" rx="3" fill="${c}"/><path d="M0 ${-s}V${s}M${-s} 0H${s}" stroke="${l}" stroke-width="6"/><path d="M0 0C-14 -14 -16 6 0 0C14 -14 16 6 0 0" fill="none" stroke="${l}" stroke-width="4"/></g>`; };
  const bench = (x, y) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rnd() < 0.5 ? 0 : 90})"><rect x="-66" y="-32" width="140" height="76" fill="#120a08" opacity="0.4"/><rect x="-74" y="-42" width="140" height="76" rx="4" fill="#a8703e" stroke="#4a2c16" stroke-width="4"/><path d="M-74 -16H66M-74 10H66" stroke="#7a4c28" stroke-width="2.4"/><circle cx="-48" cy="-22" r="11" fill="#c8483a"/><circle cx="-20" cy="-24" r="11" fill="#3a8ac8"/><circle cx="8" cy="-22" r="11" fill="#f2c84a"/><path d="M-50 18L-6 6" stroke="#d8dde6" stroke-width="6" stroke-linecap="round"/><path d="M-4 0l12 -4l4 12l-12 4Z" fill="#5a6270"/><path d="M34 -28v44l16 -6v-32Z" fill="#fff6dc"/><path d="M38 -14h8M38 -6h8M38 2h6" stroke="#8a7a60" stroke-width="2"/></g>`;
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#4a3024"/>${vig("#0c0604")}${glow("#ffd98a")}${planks}
    ${line(116, 'stroke="#120a08" opacity="0.45" transform="translate(6 12)"')}${line(106, 'stroke="#c8a03a"')}${line(96, 'stroke="#2a2026"')}${line(84, 'stroke="#3c323a"')}${line(84, 'stroke="#53464f" stroke-dasharray="5 29" style="stroke-linecap:butt"')}
    ${segs.map(([[x0, y0], [x1, y1]]) => { const n = Math.floor(Math.hypot(x1 - x0, y1 - y0) / 110), a = Math.atan2(y1 - y0, x1 - x0) * 57.3; return Array.from({ length: n }, (_, i) => { const t = (i + 0.5) / n; return `<path transform="translate(${f(x0 + (x1 - x0) * t)} ${f(y0 + (y1 - y0) * t)}) rotate(${f(a)})" d="M-9 -13L6 0L-9 13" stroke="#f2c84a" stroke-width="6" fill="none" opacity="0.55" stroke-linejoin="round" stroke-linecap="round"/>`; }).join(""); }).join("")}
    ${spots(6, 118, 84, [-60, 20, 1720, 900]).map(([x, y]) => bench(x, y)).join("")}${spots(12, 84, 40, [-40, 20, 1680, 900]).map(([x, y], i) => i % 3 ? box(x, y, i) : gear(x, y, 26 + rnd() * 14, i % 2 ? "#c8a03a" : "#8a93a6")).join("")}${spots(30, 120, 76).map(([x, y], i) => i % 4 === 0 ? bench(x, y) : i % 4 === 1 ? gear(x, y, 34 + rnd() * 22, "#8a93a6") : box(x, y, i)).join("")}${end}`;
}

// ---- premis i fusió
const tdXmasLvDone = (i, base) => Object.entries(TD_XMAS_LV[i].ids).some(([m, id]) => tdBase(m) === base && ((td.worlds[id]?.clears || 0) > 0 || (td.worlds[id]?.best || 0) >= TD_XMAS_LV[i].waves));
const tdXmasLvOpen = (i, base) => i === 0 || tdXmasLvDone(i - 1, base);
const tdFusioKnown = () => ["informatic", "forestal"].some(b => tdXmasLvDone(2, b)); // tens la fórmula?
const tdFusioReady = () => tdFusioKnown() && !td.owned.tioreis && !!td.owned.tio && !!td.owned.estrellareis;
// a la fitxa del grimori de l'Estrella i del Tió (i a la de l'esdeveniment)
const tdFusioHtml = () => td.owned.tioreis ? "" : tdFusioReady() ? `<button class="fusio-btn" data-fusio>🧪 Fusionar l'Estrella dels Reis i el Tió</button>`
  : tdFusioKnown() && !td.owned.tio ? `<p class="tdbook-text">🧪 Tens la fórmula de fusió, però et falta el Tió: recull-lo al correu de la sala.</p>` : "";
function tdUniqDialog(kicker, title, art, text, btn = "D'acord") {
  $("suit-dialog")?.remove();
  const back = document.activeElement, d = document.createElement("div"); d.id = "suit-dialog";
  d.innerHTML = `<div class="td-card suit-card uniq-card" role="dialog" aria-modal="true" aria-label="${title}"><p class="suit-kicker">${kicker}</p><h2>${title}</h2>${art}<p>${text}</p><div class="suit-btns"><button data-suit="ok">${btn}</button></div></div>`;
  document.body.append(d); const close = () => { d.remove(); back?.isConnected && back.focus?.({ preventScroll: true }); };
  d.addEventListener("click", ev => { if (ev.target === d || ev.target.closest('[data-suit="ok"]')) close(); }); d.addEventListener("keydown", ev => { ev.stopPropagation(); if (ev.key === "Escape") close(); });
  d.querySelector('[data-suit="ok"]').focus({ preventScroll: true }); return d;
}
const tdUniqGive = (id, base) => { const r = tdRoom; tdRoom = tdBase(r || "") === base ? r : base; try { tdGiftCreature(id); } finally { tdRoom = r; } };
// la cerimònia d'una Única (la mateixa pantalla de la invocació), damunt de qualsevol pantalla: el regal, el premi o la fusió
function tdUniqShow(id, tag, after) {
  if (tdsRun) { after?.(); return; }
  const box = $("td-summon"), home = box.parentNode, next = box.nextSibling, host = document.createElement("div"); host.id = "uniq-host"; host.setAttribute("role", "dialog"); host.setAttribute("aria-label", TD_DEFENDERS[id].name);
  document.body.append(host); host.append(box); tdReveal([{ id, stars: 5, tag, after: () => { home.insertBefore(box, next); host.remove(); after?.(); } }]);
}
// les distraccions guardades: on hi havia el Tió o l'Estrella, el Tió dels Reis (un); de l'altra, es torna el maná
function tdFusioSnap(s) {
  if (!Array.isArray(s?.towers)) return; let fet = s.towers.some(t => t[1] === "tioreis");
  s.towers = s.towers.filter(t => { if (t[1] !== "tio" && t[1] !== "estrellareis") return true; if (fet) { s.mana = (s.mana || 0) + (t[3] || 0); return false; } fet = true; t[1] = "tioreis"; return true; });
}
function tdFusioFes() { // les dues es gasten
  if (!tdFusioReady() || tdViewingOf) return false; const V = ["tio", "estrellareis"], nivell = Math.max(...V.map(id => td.owned[id].level || 1)), sales = Object.keys(td.uniqTeam).filter(m => td.uniqTeam[m].some(id => V.includes(id)));
  if (tdb && Object.values(tdb.towers || {}).some(t => V.includes(t.realId || t.id))) tdStopBattle(); // (un combat en marxa amb elles: es repren des de l'inici de l'onada, ja amb la nova)
  for (const id of V) delete td.owned[id]; for (const m of Object.keys(td.uniqTeam)) td.uniqTeam[m] = td.uniqTeam[m].filter(id => !V.includes(id)); td.favs = td.favs.filter(id => !V.includes(id));
  tdUniqGive("tioreis", tdBase(tdRoom || tdXmasPick || "informatic")); td.owned.tioreis.level = nivell; for (const m of sales) if (!td.uniqTeam[m].includes("tioreis") && tdTeam(m).length < tdTeamMax(m)) td.uniqTeam[m].push("tioreis");
  for (const w of Object.values(td.worlds)) { tdFusioSnap(w?.run?.snap); if (w?.run?.tens !== w?.run?.snap) tdFusioSnap(w?.run?.tens); }
  tdSave(); return true;
}
function tdXmasPrize(i, base) {
  if (i === 1 && !td.owned.estrellareis && !td.owned.tioreis) { tdUniqGive("estrellareis", base); tdSave(); tdUniqShow("estrellareis", "NOVA!", () => tdUniqDialog("Criatura Única", "🌟 Estrella dels Reis", `<div class="uniq-art rar-unica">${tdCreatureSvg("estrellareis")}</div>`, "Ja és teua, a ★5. La trobaràs al grimori, a la pestanya 🎁 Úniques, i val a totes les sales i planetes.")); }
  if (i === 2 && !td.owned.tioreis) { if (tdFusioReady()) tdFusioShow(); else tdUniqDialog("Fórmula nova", "🧪 Fórmula de fusió", `<div class="fusio-row"><span>${tdCreatureSvg("estrellareis")}</span><b>+</b><span>${tdCreatureSvg("tio")}</span></div>`, "Et falta el Tió: recull-lo al correu de la sala i fusiona'ls des del grimori."); }
}
function tdFusioShow() {
  const d = tdUniqDialog("Fórmula de fusió", "🧪 Estrella dels Reis + Tió", `<div class="fusio-row"><span class="fa">${tdCreatureSvg("estrellareis")}</span><b>+</b><span class="fb">${tdCreatureSvg("tio")}</span></div>`, `En naix una criatura Única nova, que comença al nivell ${Math.max(td.owned.tio?.level || 1, td.owned.estrellareis?.level || 1)} (el més alt de les dues). <strong>L'Estrella i el Tió es gasten: no els tornaràs a tindre.</strong>`, "Més tard");
  const b = document.createElement("button"); b.textContent = "✨ Fusionar"; b.dataset.fusioGo = ""; d.querySelector(".suit-btns").append(b); b.focus({ preventScroll: true });
  b.addEventListener("click", () => { if (!tdFusioReady() || tdViewingOf) return;
    if (!tdFusioFes()) return; d.remove(); const fi = () => { if (!$("td-lobby").hidden) { tdRefreshAll?.(); if (!$("td-dialog").hidden && tdBook.tab === "uniq") { tdBook.page = tdBookList("grimori", "uniq").indexOf("tioreis") + 1; tdRenderPanel(); } } };
    tdUniqShow("tioreis", "🧪 Fusió feta", fi); });
}
if (typeof document !== "undefined") document.addEventListener("click", ev => { if (ev.target.closest?.("[data-fusio]") && tdFusioReady() && !tdViewingOf) tdFusioShow(); });
