// ===== ESDEVENIMENT DE NADAL · el món «La nit dels joguets oblidats» (dades, dibuixos dels enemics, fons i premis) =====
// 24 onades (com un calendari d'advent) amb enemics propis: els joguets que l'Oblit s'ha endut perquè ningú els recorda.
// A la 12 ix el Cavallet i a la 24 el Trencanous: cada un dona un vestit (js/td/art/16-vestits.js), amb una bonificació mentre dura Nadal.
// Es juga només amb Matrícules d'Honor evolucionades, al màxim: en tries fins a 10 abans d'entrar (24/12, ho va demanar Marc). El combat va dins d'un iframe a part (tdnadal.html?ev=…, nadal-camp.js), que no toca la partida; en acabar cada
// onada, la pàgina de fora en guarda el progrés, els vestits i el saber (tdXmasMonSave).
// Ids 981-986 (un per sala, el mateix mapa; no 901-906: molts efectes miren id % 100 i els heretaria). La vida dels enemics
// depén de fins a quin planeta has arribat (TD_XMAS_HP). S'hi entra per la sala de Nadal (js/td/nadal.js), només en les dates.

Object.assign(TD_ENEMIES, {
  soldadet:     { name: "Soldadet de plom", hp: 30, speed: 72, lives: 1, mana: 5, saber: 3, size: 74, weak: "foc", strong: "fisic",
                  lore: "En falten tres de la caixa i ningú se n'ha adonat. Ell sí: encara passa llista cada nit.",
                  desc: "Marxa en formació, sempre en grup.", why: "El plom es fon de seguida; els colps, en canvi, només li fan bonys." },
  baldufa:      { name: "Baldufa sense corda", hp: 26, speed: 78, lives: 1, mana: 5, saber: 3, size: 70, noGiant: true, dash: { every: 3, mult: 1.9, dur: 0.8 }, weak: "natura", strong: "electric",
                  lore: "Fa anys que gira sense que ningú la llance. Si para, haurà d'admetre que ja no hi ha ningú jugant.",
                  desc: "Cada 3 s agafa volada i accelera un moment (×1,9).", why: "Una arrel al camí i cau. És de fusta: el corrent no li fa res." },
  trenet:       { name: "Trenet sense vies", hp: 92, speed: 46, lives: 2, mana: 8, saber: 4, size: 92, spawn: { every: 2.6, max: 3, type: "vagonet" }, weak: "electric", strong: "arca",
                  lore: "Li van regalar vies en forma de huit i va creure que el món era això. Ara busca l'eixida.",
                  desc: "Cada 2,6 s deixa anar un vagonet que va darrere seu (fins a 3).", why: "Va amb piles: un curtcircuit i s'acaba el viatge. La màgia no l'atura: porta horari." },
  vagonet:      { name: "Vagonet", hp: 22, speed: 66, lives: 1, mana: 2, saber: 1, size: 54, hidden: true, weak: "electric", strong: "arca",
                  lore: "Porta un caramel de l'any que va deixar de córrer.", desc: "Es desenganxa del Trenet i continua sol." },
  osset:        { name: "Osset esparracat", hp: 190, speed: 34, lives: 2, mana: 10, saber: 5, size: 96, healPct: { radius: 150, pct: 0.008, others: true }, weak: "foc", strong: "arca",
                  lore: "Li falta un ull de tant que el van abraçar. Encara obri els braços quan sent passos al passadís.",
                  desc: "Lent i molt resistent. Abraça els altres joguets de prop (150; els ossets, no): recuperen un 0,8 % de vida per segon.", why: "És tot cotó. I la màgia ja la va conéixer: algú se l'estimava." },
  caixasorpresa:{ name: "Caixa de sorpresa", hp: 74, speed: 50, lives: 1, mana: 7, saber: 4, size: 82, splitInto: "molleta", weak: "fisic", strong: "foc",
                  lore: "Tothom sap ja què hi ha dins. Ella continua fent la cançoneta, per si de cas.",
                  desc: "Quan es trenca, en salten dues molles menudes i molt ràpides.", why: "Un bon colp i la tapa se'n va. El vernís vell aguanta la calor." },
  molleta:      { name: "Molla sorpresa", hp: 16, speed: 96, lives: 1, mana: 1, saber: 1, size: 50, hidden: true, weak: "fisic", strong: "foc",
                  lore: "Sorpresa!", desc: "Ix de la Caixa de sorpresa, botant." },
  cavallet:     { name: "El Cavallet balancí", hp: 900, speed: 28, lives: 15, mana: 110, saber: 90, size: 150, boss: true, shortcut: { every: 6, jump: 110, say: "🐴 al galop!", color: "#ffd27a" }, weak: "foc", strong: "arca",
                  lore: "Va arribar embolicat amb un llaç roig més gran que ell. Ha recorregut mil quilòmetres sense moure's d'una habitació, i hui ha decidit moure's.",
                  desc: "Cada 6 s fa un galop i avança de colp 110.", why: "La fusta seca crema de pressa. Ja ha sentit tots els contes: la màgia no l'impressiona." },
  trencanous:   { name: "El Trencanous rovellat", hp: 1900, speed: 22, lives: 20, mana: 140, saber: 120, size: 168, boss: true, spawn: { type: "soldadet", every: 2.6, max: 10 },
                  honk: { every: 7, radius: 260, push: 40, say: "🥁 en marxa!", color: "#ffd23f" }, likes: { every: 9, hits: 5, say: "🛡 guàrdia" }, weak: "electric", strong: "fisic",
                  lore: "Va ser el rei d'una nit sencera, fa molts Nadals. L'Oblit li va prometre que, si manava els altres, algú tornaria a mirar-lo. Encara espera, amb la boca oberta i cap nou.",
                  desc: "Crida soldadets (fins a 10). Cada 7 s els mana avançar (40), i cada 9 s alça la guàrdia: para 5 colps.", why: "El rovell fa bon contacte. Trencar coses, en canvi, és el seu ofici." },
});
for (const id of ["soldadet", "baldufa", "trenet", "vagonet", "osset", "caixasorpresa", "molleta", "cavallet", "trencanous"]) TD_ENEMIES[id].xmas = true;

// ---- els dibuixos: joguets vells, de colors gastats, amb la clau de corda i els ulls de l'Oblit (lila)
Object.assign(TD_ENEMY_ART, (() => {
  const sh = (rx, ry = 4) => `<ellipse cx="50" cy="96" rx="${rx}" ry="${ry}" fill="#000" opacity="0.4"/>`;
  const eye = (x, y, r = 2.6) => eyeGlow(x, y, r, "#c58cff");
  const key = (x, y, s = 1, c = "#c8a03a") => `<g transform="translate(${x} ${y}) scale(${s})"><g class="xk"><path d="M0 0 H9" stroke="#6a4e14" stroke-width="4"/><path d="M8 0 C8 -9 20 -9 19 0 C20 9 8 9 8 0 Z" fill="none" stroke="${c}" stroke-width="4"/></g></g>`;
  return {
    soldadet: `${sh(20)}${key(66, 58, 0.8)}
      <path d="M41 74 V93 M57 74 V93" stroke="#1d2440" stroke-width="9"/><path d="M34 94 H46 M50 94 H62" stroke="#0c0f1a" stroke-width="6" stroke-linecap="round"/>
      <path d="M35 48 H63 L65 77 H33 Z" fill="#a8323a" stroke="#4a1218" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M36 50 L62 74 M62 50 L36 74" stroke="#d8d0c0" stroke-width="3.4"/><path d="M33 72 H65" stroke="#d8d0c0" stroke-width="4"/><rect x="45" y="69" width="8" height="7" fill="#c8a03a"/>
      <path d="M28 49 H40 M58 49 H70" stroke="#c8a03a" stroke-width="6" stroke-linecap="round"/>
      <path d="M33 52 L25 68" stroke="#a8323a" stroke-width="7" stroke-linecap="round"/><path d="M24 30 V88" stroke="#5a4630" stroke-width="4" stroke-linecap="round"/><path d="M24 30 V16" stroke="#aeb6c6" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="37" y="30" width="24" height="18" rx="5" fill="#c9a98a" stroke="#4a3526" stroke-width="2"/>
      <path d="M36 32 L38 8 Q49 2 60 8 L62 32 Z" fill="#191d2c" stroke="#05070d" stroke-width="2"/><path d="M35 31 Q49 36 63 31" stroke="#c8a03a" stroke-width="3" fill="none"/><circle cx="49" cy="18" r="4.4" fill="#c8a03a"/>
      ${eye(44, 39)}${eye(54, 39)}`,
    baldufa: `${sh(18)}<g class="xspin"><path d="M47 14 H53 V30 H47 Z" fill="#8a6a3e" stroke="#3a2a14" stroke-width="1.8"/><circle cx="50" cy="13" r="6" fill="#c8a03a" stroke="#6a4e14" stroke-width="2"/>
      <path d="M14 46 C14 30 86 30 86 46 C86 62 62 72 52 92 H48 C38 72 14 62 14 46 Z" fill="#2a6a7a" stroke="#0e2a34" stroke-width="2.6"/>
      <path d="M15 42 C28 54 72 54 85 42 L85 50 C72 63 28 63 15 50 Z" fill="#c8483a"/><path d="M24 58 C38 68 62 68 76 58 L70 65 C60 72 40 72 30 65 Z" fill="#d8b04a"/>
      <path d="M22 36 C34 30 52 29 62 31" stroke="#9adbe6" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.65"/></g>
      ${eye(40, 47, 3)}${eye(60, 47, 3)}<path d="M4 66 q10 8 22 8 M96 66 q-10 8 -22 8" stroke="#9adbe6" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.5"/>`,
    trenet: `${sh(42)}<path d="M52 34 H90 V78 H52 Z" fill="#2f5a3a" stroke="#0e2416" stroke-width="2.6"/><path d="M47 28 H95 V36 H47 Z" fill="#a8323a" stroke="#4a1218" stroke-width="2"/><rect x="62" y="43" width="20" height="16" rx="2" fill="#ffdf8a" stroke="#0e2416" stroke-width="2"/>
      <rect x="12" y="46" width="46" height="32" rx="14" fill="#3a7a4c" stroke="#0e2416" stroke-width="2.6"/><path d="M28 47 V77 M42 46 V78" stroke="#c8a03a" stroke-width="3"/>
      <path d="M21 46 L18 26 H36 L33 46 Z" fill="#22262e" stroke="#08090d" stroke-width="2"/><path d="M15 26 H39" stroke="#c8a03a" stroke-width="5" stroke-linecap="round"/>
      <g class="xsmoke"><circle cx="30" cy="17" r="5" fill="#8a8296" opacity="0.7"/><circle cx="38" cy="8" r="7" fill="#8a8296" opacity="0.5"/></g>
      <path d="M12 78 L3 90 H22 L24 78 Z" fill="#a8323a" stroke="#4a1218" stroke-width="2"/>
      ${[[32, 84, 9], [52, 84, 9], [76, 82, 11]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a8323a" stroke="#1a0a0c" stroke-width="3"/><path d="M${x - r + 2} ${y} H${x + r - 2} M${x} ${y - r + 2} V${y + r - 2}" stroke="#e0b8a0" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="2.4" fill="#c8a03a"/>`).join("")}<path d="M32 86 H76" stroke="#aeb6c6" stroke-width="3" stroke-linecap="round"/>
      ${eye(17, 58, 3.4)}`,
    vagonet: `${sh(34)}<path d="M4 72 H14" stroke="#aeb6c6" stroke-width="4"/><path d="M12 42 H88 L82 80 H18 Z" fill="#2a5a8a" stroke="#0c2036" stroke-width="3"/><path d="M14 52 H86" stroke="#d8b04a" stroke-width="4"/>
      <path d="M22 41 q4 -14 14 -10 q6 -14 16 -5 q12 -8 16 5 q10 0 10 10 Z" fill="#3a2a4a" stroke="#160e20" stroke-width="2"/><circle cx="44" cy="33" r="7" fill="#d86a8a"/><path d="M34 33 l-6 -4 v8 Z M54 33 l6 -4 v8 Z" fill="#d86a8a"/>
      ${[32, 68].map(x => `<circle cx="${x}" cy="84" r="11" fill="#a8323a" stroke="#1a0a0c" stroke-width="3"/><circle cx="${x}" cy="84" r="3" fill="#c8a03a"/>`).join("")}${eye(38, 64, 3)}${eye(62, 64, 3)}`,
    osset: `${sh(34)}<ellipse cx="33" cy="88" rx="14" ry="9" fill="#7a5636" stroke="#35220f" stroke-width="2.4"/><ellipse cx="67" cy="88" rx="14" ry="9" fill="#7a5636" stroke="#35220f" stroke-width="2.4"/><ellipse cx="32" cy="89" rx="7" ry="4.6" fill="#c8a27a"/><ellipse cx="68" cy="89" rx="7" ry="4.6" fill="#c8a27a"/>
      <path d="M22 56 C10 54 6 64 14 70 L30 72 Z M78 56 C90 54 94 64 86 70 L70 72 Z" fill="#8a6440" stroke="#35220f" stroke-width="2.4"/>
      <ellipse cx="50" cy="68" rx="27" ry="24" fill="#8a6440" stroke="#35220f" stroke-width="2.6"/><ellipse cx="50" cy="71" rx="16" ry="15" fill="#c8a27a"/>
      <path d="M58 62 l9 6 l-7 3 l8 7 l-12 -3 Z" fill="#f2ead8" stroke="#b8ac90" stroke-width="1"/><path d="M42 60 V82 M39 64 h6 M39 70 h6 M39 76 h6" stroke="#5a3a1e" stroke-width="1.8"/>
      <circle cx="28" cy="18" r="10" fill="#7a5636" stroke="#35220f" stroke-width="2.4"/><circle cx="72" cy="18" r="10" fill="#7a5636" stroke="#35220f" stroke-width="2.4"/><circle cx="28" cy="18" r="5" fill="#c8a27a"/><circle cx="72" cy="18" r="5" fill="#c8a27a"/>
      <ellipse cx="50" cy="33" rx="29" ry="23" fill="#8a6440" stroke="#35220f" stroke-width="2.6"/><ellipse cx="50" cy="42" rx="13" ry="9.5" fill="#d8b890"/><path d="M45 37 h10 l-5 6 Z" fill="#241408"/><path d="M50 43 V47 M44 49 q6 -4 12 0" stroke="#241408" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${eye(39, 29, 3.6)}<path d="M57 25 l9 8 M66 25 l-9 8" stroke="#241408" stroke-width="2.8" stroke-linecap="round"/><path d="M61 33 q3 7 0 11" stroke="#d8d0c0" stroke-width="1.6" fill="none"/>
      <path d="M50 54 C40 47 32 52 36 60 L50 56 L64 60 C68 52 60 47 50 54 Z" fill="#a8323a" stroke="#4a1218" stroke-width="1.8"/>`,
    caixasorpresa: `${sh(32)}<path d="M20 52 L80 52 L80 92 L20 92 Z" fill="#4a3a8a" stroke="#1a1238" stroke-width="2.8"/><path d="M50 52 L68 72 L50 92 L32 72 Z" fill="#d8b04a" stroke="#6a4e14" stroke-width="2"/>
      <path d="M20 52 L32 72 L20 92 M80 52 L68 72 L80 92" stroke="#7a68c8" stroke-width="2.4" fill="none"/><path d="M80 66 H88 V76 H95" stroke="#aeb6c6" stroke-width="4" fill="none" stroke-linejoin="round"/><circle cx="95" cy="76" r="4" fill="#a8323a"/>
      <path d="M20 52 L12 22 L70 10 L80 52 Z" fill="#241a48" stroke="#1a1238" stroke-width="2.4"/><path d="M12 22 L70 10 L71 18 L14 30 Z" fill="#6a58b8"/>
      <path d="M24 52 L20 34 L68 24 L75 52 Z" fill="#07050f"/>${eye(40, 43, 4)}${eye(58, 41, 4)}`,
    molleta: `${sh(20)}<g class="xboing"><path d="M36 92 H64 M36 84 L64 78 M36 74 L64 68 M36 64 L64 58" stroke="#8a93a6" stroke-width="5" stroke-linecap="round"/><path d="M64 88 L36 82 M64 78 L36 73 M64 68 L36 63" stroke="#596176" stroke-width="4" stroke-linecap="round"/>
      <circle cx="50" cy="38" r="21" fill="#e6d8c4" stroke="#5a4a3a" stroke-width="2.6"/><path d="M30 32 C22 10 44 14 50 20 C56 14 78 10 70 32 C60 24 40 24 30 32 Z" fill="#c8483a" stroke="#4a1218" stroke-width="2.2"/><circle cx="27" cy="17" r="4.6" fill="#ffd23f"/><circle cx="73" cy="17" r="4.6" fill="#ffd23f"/>
      ${eye(42, 37, 3.6)}${eye(58, 37, 3.6)}<path d="M39 47 Q50 57 61 47" stroke="#4a1218" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="50" cy="43" r="3.4" fill="#c8483a"/></g>`,
    cavallet: `${sh(44, 4)}<g class="xrock"><path d="M6 80 Q50 106 94 80" stroke="#3a2210" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M6 80 Q50 106 94 80" stroke="#a8323a" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M34 64 L25 88 M42 66 L40 91 M66 66 L64 91 M74 62 L80 87" stroke="#5a3a20" stroke-width="7" stroke-linecap="round"/>
      <path d="M84 46 C98 46 96 64 92 74 C88 66 86 62 80 56 Z" fill="#d8c49a" stroke="#6a5430" stroke-width="2"/>
      <path d="M26 44 C34 40 74 38 82 46 C88 56 82 70 72 70 H38 C28 70 24 58 26 44 Z" fill="#8a5a34" stroke="#35200e" stroke-width="2.6"/>
      <path d="M28 58 L22 38 L8 42 C2 42 2 33 8 30 L24 18 C30 12 40 14 44 22 L50 46 Z" fill="#9a683e" stroke="#35200e" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M28 16 L30 5 L37 14 Z" fill="#8a5a34" stroke="#35200e" stroke-width="2"/><path d="M36 13 C50 12 56 28 54 46 C50 42 47 40 46 34 C42 32 42 26 40 24 C37 21 36 18 36 13 Z" fill="#d8c49a" stroke="#6a5430" stroke-width="2"/>
      <path d="M12 28 L18 42 M20 21 L40 32 M16 35 L46 44" stroke="#c8a03a" stroke-width="2.6" fill="none"/>
      <path d="M48 39 C54 32 68 32 74 39 L72 58 H50 Z" fill="#a8323a" stroke="#4a1218" stroke-width="2.2"/><path d="M50 53 H72" stroke="#c8a03a" stroke-width="3"/><path d="M61 58 V70" stroke="#c8a03a" stroke-width="2.4"/><circle cx="61" cy="73" r="3.6" fill="none" stroke="#c8a03a" stroke-width="2.4"/>
      <path d="M76 50 l5 4 l-3 5 l4 4 M34 52 l-3 6 l4 4" stroke="#35200e" stroke-width="1.8" fill="none"/><circle cx="8" cy="35" r="1.6" fill="#241408"/>${eye(25, 26, 3)}</g>`,
    trencanous: `${sh(34, 4.6)}${key(70, 58, 1.05)}
      <path d="M40 74 V90 M60 74 V90" stroke="#d8d0c0" stroke-width="11"/><path d="M31 92 H46 M54 92 H69" stroke="#0c0f1a" stroke-width="8" stroke-linecap="round"/><path d="M34 82 H46 M54 82 H66" stroke="#0c0f1a" stroke-width="6"/>
      <path d="M31 48 H69 L73 79 H27 Z" fill="#8e2430" stroke="#38090f" stroke-width="2.6" stroke-linejoin="round"/><path d="M50 50 V78" stroke="#38090f" stroke-width="2"/>${[54, 61, 68].map(y => `<path d="M39 ${y} H61" stroke="#c8a03a" stroke-width="2.4"/><circle cx="39" cy="${y}" r="2.2" fill="#e8c860"/><circle cx="61" cy="${y}" r="2.2" fill="#e8c860"/>`).join("")}
      <path d="M27 75 H73" stroke="#1a1410" stroke-width="5"/><rect x="45" y="71.5" width="10" height="7.5" fill="#c8a03a" stroke="#6a4e14" stroke-width="1.4"/>
      <path d="M22 50 H37 M63 50 H78" stroke="#c8a03a" stroke-width="8" stroke-linecap="round"/><path d="M23 55 v5 M28 55 v5 M72 55 v5 M77 55 v5" stroke="#c8a03a" stroke-width="2"/>
      <path d="M28 54 L20 74" stroke="#8e2430" stroke-width="9" stroke-linecap="round"/><circle cx="19" cy="77" r="4.6" fill="#d8d0c0"/><path d="M12 96 L26 34" stroke="#5a4630" stroke-width="4" stroke-linecap="round"/><path d="M26 34 l5 -14 l-10 9 Z" fill="#c8a03a" stroke="#6a4e14" stroke-width="1.4"/>
      <path d="M72 54 L79 70" stroke="#8e2430" stroke-width="9" stroke-linecap="round"/><circle cx="80" cy="73" r="4.6" fill="#d8d0c0"/>
      <path d="M31 24 H69 V48 Q50 56 31 48 Z" fill="#c9a07a" stroke="#4a3020" stroke-width="2.4"/><path d="M27 25 C24 34 26 42 31 46 M73 25 C76 34 74 42 69 46" stroke="#d8d4cc" stroke-width="7" fill="none" stroke-linecap="round"/>
      <g class="xjaw"><rect x="37" y="38" width="26" height="12" rx="2" fill="#2a0a0c"/><path d="M38 39 H62 V43 H38 Z M38 46 H62 V49.4 H38 Z" fill="#f2ead8"/><path d="M42.5 39 V49 M47.5 39 V49 M52.5 39 V49 M57.5 39 V49" stroke="#8a7a60" stroke-width="1"/><path d="M40 50 H60 L55 60 H45 Z" fill="#d8d4cc" stroke="#8a8478" stroke-width="1.4"/></g>
      <path d="M50 35 C44 32 36 34 33 40 C40 41 46 40 50 37 C54 40 60 41 67 40 C64 34 56 32 50 35 Z" fill="#d8d4cc" stroke="#8a8478" stroke-width="1.2"/>
      <path d="M29 26 L32 3 H68 L71 26 Z" fill="#191d2c" stroke="#05070d" stroke-width="2.4" stroke-linejoin="round"/><path d="M28 25 Q50 32 72 25" stroke="#c8a03a" stroke-width="5" fill="none"/>
      <path d="M37 22 L36 9 L43 15 L50 6 L57 15 L64 9 L63 22 Z" fill="#c8a03a" stroke="#6a4e14" stroke-width="1.6"/><circle cx="50" cy="17" r="2.6" fill="#a8323a"/>
      <path d="M34 74 l5 -3 l3 4 M58 60 l6 3 l-2 5 M62 10 l5 4" stroke="#b8602a" stroke-width="2.4" fill="none" opacity="0.85"/>${eye(42, 31.5, 3)}${eye(58, 31.5, 3)}`,
  };
})());
for (const id of ["trenet", "vagonet", "cavallet"]) TD_ENEMY_ART[id] = `<g class="xf">${TD_ENEMY_ART[id]}</g>`; // (de perfil: es giren cap on van)
function tdXmasFace(e, dt) {
  if ((e.faceT = (e.faceT || 0) - dt) > 0) return;
  e.faceT = 0.15;
  const P = tdbP(e), [x0] = tdbS(...P.at(e.dist)), [x1] = tdbS(...P.at(e.dist + 8));
  if (Math.abs(x1 - x0) > 3 && e.faceR !== x1 > x0) { e.faceR = x1 > x0; e.el?.classList.toggle("xright", e.faceR); }
}
Object.assign(TD_ENEMY_GLOW, Object.fromEntries(Object.keys(TD_ENEMIES).filter(id => TD_ENEMIES[id].xmas).map(id => [id, "#c58cff"])));

// ---- el món: un per sala, tots amb el mateix mapa. hp: el planeta (com més lluny, criatures més fortes)
const TD_XMAS_WAVES = 24, TD_XMAS_SUIT_AT = { 12: 0, 24: 1 }; // (a quina onada cau cada vestit de TD_SUITS de la carrera)
const TD_XMAS_HP = { terra: [14, 4], abisme: [14, 4], metropoli: [45, 4] }; // [vida, com puja fins a l'onada 30]: a la mida de les Matrícules al màxim
const TD_XMAS_WORLD = {
  name: "La nit dels joguets oblidats", layout: "Nadal", mana: 240, waveMana: 70, event: "nadal", xmasMap: true,
  path: [[-60, 200], [1180, 200], [1180, 480], [300, 480], [300, 750], [1420, 750]],
  slots: [[330, 340], [580, 340], [830, 340], [1040, 340], [1330, 330], [1330, 590], [460, 615], [710, 615], [960, 615], [150, 600], [880, 75], [520, 75]],
  crystal: [1440, 745], student: [120, 400],
  waves: [
    [["soldadet", 6, 1]],
    [["soldadet", 9, 0.8]],
    [["baldufa", 5, 1.2], ["soldadet", 5, 0.9]],
    [["caixasorpresa", 4, 1.8], ["soldadet", 6, 0.8]],
    [["trenet", 2, 4], ["baldufa", 5, 1]],
    [["osset", 2, 4], ["soldadet", 10, 0.6]],
    [["caixasorpresa", 6, 1.4], ["baldufa", 6, 0.8]],
    [["trenet", 3, 3], ["soldadet", 12, 0.5]],
    [["osset", 3, 3], ["caixasorpresa", 5, 1.4]],
    [["baldufa", 14, 0.5], ["trenet", 2, 3]],
    [["osset", 3, 2.6], ["trenet", 3, 2.6], ["soldadet", 8, 0.5]],
    [["soldadet", 8, 0.6], ["cavallet", 1, 1], ["baldufa", 6, 0.8]],
    [["caixasorpresa", 10, 1], ["soldadet", 8, 0.6]],
    [["trenet", 5, 2], ["baldufa", 8, 0.7]],
    [["osset", 5, 2.2], ["soldadet", 14, 0.4]],
    [["caixasorpresa", 8, 1], ["trenet", 4, 2.2]],
    [["baldufa", 20, 0.4], ["osset", 3, 2.4]],
    [["trenet", 6, 1.8], ["caixasorpresa", 8, 1]],
    [["osset", 7, 1.8], ["baldufa", 10, 0.6]],
    [["cavallet", 1, 3], ["soldadet", 18, 0.35]],
    [["caixasorpresa", 14, 0.7], ["osset", 5, 2]],
    [["trenet", 8, 1.4], ["baldufa", 14, 0.5]],
    [["osset", 8, 1.5], ["trenet", 5, 1.6], ["soldadet", 16, 0.35]],
    [["soldadet", 10, 0.5], ["trencanous", 1, 1], ["osset", 4, 2.4], ["caixasorpresa", 6, 1.4]],
  ],
};
const TD_XMAS_ID = { informatic: 981, forestal: 982, abi: 983, abf: 984, mti: 985, mtf: 986 };
for (const [mode, id] of Object.entries(TD_XMAS_ID)) { const [hp, hpRamp] = TD_XMAS_HP[tdPlanetOf(mode)]; TD_WORLDS.push({ ...TD_XMAS_WORLD, id, mode, hp, hpRamp }); }

// ---- el fons: la plaça nevada, vista des de dalt. El camí són les vies del tren de joguina
function tdbXmasBackground(world) {
  let seed = 2412; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, f = n => +n.toFixed(1);
  const pts = world.path.map(p => p.join(",")).join(" "), segs = world.path.slice(1).map((b, i) => [world.path[i], b]);
  const line = (w, a) => `<polyline points="${pts}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${a}/>`;
  const far = (x, y, d) => segs.every(([[x0, y0], [x1, y1]]) => { const cx = Math.max(Math.min(x0, x1), Math.min(Math.max(x0, x1), x)), cy = Math.max(Math.min(y0, y1), Math.min(Math.max(y0, y1), y)); return Math.hypot(x - cx, y - cy) > d; })
    && world.slots.every(([a, b]) => Math.hypot(x - a, y - b) > d) && Math.hypot(x - world.crystal[0], y - world.crystal[1]) > d + 70 && Math.hypot(x - world.student[0], y - world.student[1]) > d + 60;
  const used = [], spots = (n, d, gap, box = [-700, -500, 3000, 1900]) => { const o = []; for (let k = 0; k < n * 40 && o.length < n; k++) { const x = box[0] + rnd() * box[2], y = box[1] + rnd() * box[3];
    if (far(x, y, d) && used.every(([a, b, g]) => Math.hypot(x - a, y - b) > gap + g)) { o.push([x, y]); used.push([x, y, gap]); } } return o; };
  const drifts = Array.from({ length: 46 }, () => `<ellipse cx="${f(-900 + rnd() * 3400)}" cy="${f(-600 + rnd() * 2100)}" rx="${f(90 + rnd() * 200)}" ry="${f(40 + rnd() * 90)}" fill="${rnd() < 0.5 ? "#2c4468" : "#223757"}" opacity="0.6"/>`).join("");
  // el llac gelat, amb les marques dels patins
  const lake = `<g transform="translate(740 912)"><ellipse rx="330" ry="86" fill="#1a2c48"/><ellipse rx="318" ry="78" fill="#4a7ea6"/><path d="M-250 -20 C-120 -60 60 30 220 -26 M-200 34 C-60 -10 40 50 180 24 M-60 -50 C0 -10 -40 30 20 60" stroke="#b8dcf0" stroke-width="2.4" fill="none" opacity="0.6"/></g>`;
  const pine = (x, y, r, lit) => { const ring = (q, n, c, o = 0) => `<path d="${Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n + o, z = i % 2 ? q * 0.66 : q; return `${i ? "L" : "M"}${f(Math.cos(a) * z)} ${f(Math.sin(a) * z)}`; }).join(" ")} Z" fill="${c}" stroke-linejoin="round"/>`;
    const cols = ["#ff5a5a", "#ffd23f", "#5affa0", "#5ac8ff"];
    return `<g transform="translate(${f(x)} ${f(y)})"><circle r="${f(r)}" fill="#0a1220" opacity="0.45" transform="translate(12 16)"/>${ring(r, 11, "#16402e")}${ring(r * 0.94, 11, "#dfeaf6", 0.14).replace("/>", ' opacity="0.28"/>')}${ring(r * 0.72, 10, "#1f5a3c", 0.2)}${ring(r * 0.46, 8, "#2c7a50")}${ring(r * 0.24, 7, "#e8f2fb", 0.3)}
      ${lit ? Array.from({ length: 10 }, (_, i) => { const a = i * 2.4, q = r * (0.3 + 0.055 * i); return `<circle cx="${f(Math.cos(a) * q)}" cy="${f(Math.sin(a) * q)}" r="9" fill="${cols[i % 4]}" opacity="0.22"/><circle cx="${f(Math.cos(a) * q)}" cy="${f(Math.sin(a) * q)}" r="3.8" fill="${cols[i % 4]}"/>`; }).join("") : ""}</g>`; };
  for (const x of [480, 640, 800, 960]) used.push([x, 905, 110]); // (el llac, net)
  const pines = spots(16, 86, 46, [-20, 20, 1640, 860]).map(([x, y], i) => pine(x, y, 34 + rnd() * 12, i % 2 === 0)).join("")
    + spots(24, 118, 74).map(([x, y], i) => pine(x, y, 50 + rnd() * 26, i % 3 === 0)).join("");
  // regals mig soterrats i joguets deixats
  const gifts = spots(9, 80, 34, [-200, -60, 2000, 1080]).map(([x, y], i) => { const [c, l] = [["#a8323a", "#f2d27a"], ["#2a5a8a", "#e8eef6"], ["#5a3a8a", "#7fe0a0"], ["#2f6a44", "#f08a8a"]][i % 4], s = f(17 + rnd() * 10);
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rnd() * 70 - 35)})"><rect x="${-s + 6}" y="${-s + 9}" width="${2 * s}" height="${2 * s}" fill="#0a1220" opacity="0.4"/><rect x="${-s}" y="${-s}" width="${2 * s}" height="${2 * s}" rx="3" fill="${c}"/><path d="M0 ${-s} V${s} M${-s} 0 H${s}" stroke="${l}" stroke-width="6"/><path d="M0 0 C-14 -14 -16 6 0 0 C14 -14 16 6 0 0" fill="none" stroke="${l}" stroke-width="4"/><path d="M${-s - 5} ${s + 5} q${s} -16 ${2 * s + 10} 0 Z" fill="#c8d8ea"/></g>`; }).join("");
  const steps = Array.from({ length: 5 }, () => { let x = -200 + rnd() * 1900, y = -100 + rnd() * 1100, a = rnd() * 6.28; return Array.from({ length: 12 }, (_, i) => { a += (rnd() - 0.5) * 0.5; x += Math.cos(a) * 26; y += Math.sin(a) * 26; const s = i % 2 ? 6 : -6;
    return `<ellipse cx="${f(x - Math.sin(a) * s)}" cy="${f(y + Math.cos(a) * s)}" rx="7" ry="4" transform="rotate(${f(a * 57.3)} ${f(x - Math.sin(a) * s)} ${f(y + Math.cos(a) * s)})" fill="#14233c" opacity="0.6"/>`; }).join(""); }).join("");
  const flakes = Array.from({ length: 130 }, () => `<circle cx="${f(-800 + rnd() * 3200)}" cy="${f(-500 + rnd() * 1900)}" r="${f(1 + rnd() * 2)}" fill="#fff" opacity="${f(0.15 + rnd() * 0.4)}"/>`).join("");
  const [cx, cy] = world.crystal;
  return `<rect x="-1600" y="-900" width="4800" height="2700" fill="#283f61"/>
    <radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.45" stop-color="#060a16" stop-opacity="0"/><stop offset="0.9" stop-color="#060a16" stop-opacity="0.6"/></radialGradient>
    <radialGradient id="tdb-pearl" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="300"><stop offset="0" stop-color="#ffd98a" stop-opacity="0.4"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
    ${drifts}${lake}${steps}${gifts}
    ${line(112, 'stroke="#0e1a30" opacity="0.4" transform="translate(6 12)"')}${line(104, 'stroke="#c4d6ea"')}${line(94, 'stroke="#101b30"')}${line(88, 'stroke="#1b2a45"')}
    ${line(66, 'stroke="#4a3426" stroke-dasharray="11 21" style="stroke-linecap:butt"')}${line(44, 'stroke="#8a93a6"')}${line(36, 'stroke="#1b2a45"')}${line(36, 'stroke="#4a3426" stroke-dasharray="11 21" style="stroke-linecap:butt"')}
    ${pines}${flakes}<circle cx="${cx}" cy="${cy}" r="300" fill="url(#tdb-pearl)"/>
    <rect x="-1600" y="-900" width="4800" height="2700" fill="url(#tdb-vig)" pointer-events="none"/>`;
}

// ---- premis: a l'onada 12 i a la 24, un vestit de la teua carrera (una vegada; es queda per a sempre)
const tdXmasSuits = base => Object.keys(TD_SUITS).filter(id => TD_SUITS[id].base === base && !TD_SUITS[id].prim);
// (el dibuix de la carrera del vestit, encara que la sala siga una altra)
const tdSuitSvg = (id, worn = false) => { const r = tdRoom, base = TD_SUITS[id].base; if (tdBase(r) !== base) tdRoom = base;
  try { return tdStudentSvg(worn && tdBase(r) === base ? td.equipped : [], "", id); } finally { tdRoom = r; } };
function tdSuitWear(id, on = true) {
  if (tdViewingOf) { toast("👀 És la partida de l'altra persona", "bad"); return; }
  const base = TD_SUITS[id].base; if (on && !td.suits.got.includes(id)) return;
  if (on) td.suits.on[base] = id; else delete td.suits.on[base];
  tdSave(); tdbRedrawStudent();
  if (tdb) for (const t of Object.values(tdb.towers)) tdbApplyBuff(t); // (el dany de les que ja estan posades)
}
function tdSuitShow(id) {
  $("suit-dialog")?.remove();
  const S = TD_SUITS[id], back = document.activeElement, d = document.createElement("div");
  d.id = "suit-dialog"; d.innerHTML = `<div class="td-card suit-card" role="dialog" aria-modal="true" aria-label="Vestit nou"><p class="suit-kicker">Vestit nou</p><h2>${S.icon} ${S.name}</h2><div class="suit-art">${tdSuitSvg(id, true)}</div>
    <p>${S.desc}</p><p class="suit-bonus"><strong>${tdSuitBonusText(id)}</strong><br>A tots els mons, mentre el portes i fins al 6 de gener.</p><div class="suit-btns"><button class="secondary" data-suit="later">Després</button><button data-suit="wear">Posar-me'l</button></div></div>`;
  document.body.append(d);
  const close = () => { d.remove(); back?.isConnected && back.focus?.({ preventScroll: true }); };
  d.addEventListener("click", ev => { const b = ev.target.closest("[data-suit]"); if (b?.dataset.suit === "wear") tdSuitWear(id); if (b || ev.target === d) close(); });
  d.addEventListener("keydown", ev => { ev.stopPropagation(); if (ev.key === "Escape") close(); });
  d.querySelector('[data-suit="wear"]').focus({ preventScroll: true });
}
// a la fitxa de l'estudiant: els vestits de la carrera (els que falten, mentre dure l'esdeveniment)
function tdSuitsHtml() {
  const base = tdBase(tdRoom), on = tdXmasOn(), ids = [...tdXmasSuits(base).filter(id => td.suits.got.includes(id) || on), ...Object.keys(TD_SUITS).filter(id => TD_SUITS[id].prim && TD_SUITS[id].base === base && td.suits.got.includes(id))];
  if (!ids.length) return "";
  return `<section class="suits"><h3>🧥 Vestits</h3><div class="suits-row">${ids.map((id, i) => { const S = TD_SUITS[id], got = td.suits.got.includes(id), w = td.suits.on[base] === id;
    return got ? `<button class="suit-item${w ? " on" : ""}" data-wear="${id}" aria-pressed="${w}"><span class="suit-mini">${tdSuitSvg(id)}</span><strong>${S.name}</strong>${on && !S.prim ? `<span class="suit-bonus">${tdSuitBonusText(id)}</span>` : ""}<span class="muted">${w ? "✔ Posat · toca per a llevar-lo" : "Toca per a posar-te'l"}</span></button>`
      : `<div class="suit-item lost"><span class="suit-mini">${tdSuitSvg(id)}</span><strong>${S.name}</strong><span class="suit-bonus">${tdSuitBonusText(id)}</span><span class="muted">Onada ${Object.keys(TD_XMAS_SUIT_AT)[i]} de l'esdeveniment de Nadal</span></div>`; }).join("")}</div>
    <p class="td-hint">${on ? "La bonificació val a tots els mons mentre portes el vestit, fins al 6 de gener: si el veus amb efectes, està activa." : "Fora de Nadal, els vestits només canvien el dibuix."} Tapa la pell i el barret, però les seues millores continuen.</p></section>`;
}

// ---- l'entrada, des de la sala de Nadal
// les carreres que pots jugar (la teua; el jugador de proves, les dues) i el món: el del planeta més lluny on has arribat
const tdXmasBases = () => { const who = cloudWho(); return ["informatic", "forestal"].filter(b => !who || PLAYERS[who]?.test || ROOM_OWNER[b] === who); };
const tdXmasMode = base => ({ terra: { informatic: "informatic", forestal: "forestal" }, ...Object.fromEntries(Object.entries(TD_A2_PLANETS).map(([k, p]) => [k, p.rooms])) })[tdXmasReached("metropoli") ? "metropoli" : tdXmasReached("abisme") ? "abisme" : "terra"][base];
let tdXmasPick = null, tdXmasLv = 0; // (la carrera i el nivell triats: TD_XMAS_LV, nadal-reis.js)
const TD_XMAS_TEXT = {
  joguets: "L'Oblit s'ha endut els joguets que ningú recordava i els ha donat corda. A la 12 ve el Cavallet i a la 24, el Trencanous.",
  reis: "L'Oblit ha omplit el camí de carbó perquè els Reis no hi arriben. A la 25 ve el Camell de corda i a la 50, la Muntanya de carbó.",
  taller: "El taller no para de fer joguets que ningú ha demanat. A la 25 torna el Trencanous i a la 50, la Màquina de joguets.",
};
function tdXmasMonHtml() {
  const bases = tdXmasBases(); if (!bases.includes(tdXmasPick)) tdXmasPick = bases.includes(tdBase(tdRoom)) ? tdBase(tdRoom) : bases[0];
  const base = tdXmasPick; if (!tdXmasLvOpen(tdXmasLv, base)) tdXmasLv = 0;
  const L = TD_XMAS_LV[tdXmasLv], id = L.ids[tdXmasMode(base)], p = td.worlds[id] || { best: 0, clears: 0 }, at = p.run?.snap?.wave, mhs = tdXmasMhs(), equip = tdXmasEquip(base);
  const best = Math.max(...Object.entries(L.ids).filter(([k]) => tdBase(k) === base).map(([, i]) => td.worlds[i]?.best || 0)), prize = n => L.k === "joguets" ? TD_XMAS_SUIT_AT[n] !== undefined : n === L.waves;
  const suits = L.k === "joguets" ? `<div class="suits-row">${tdXmasSuits(base).map((s, i) => { const got = td.suits.got.includes(s); return `<div class="suit-item${got ? " on" : ""}"><span class="suit-mini">${tdSuitSvg(s)}</span><strong>${TD_SUITS[s].name}</strong><span class="suit-bonus">${tdSuitBonusText(s)}</span><span class="muted">${got ? "✔ Ja és teu" : `Onada ${Object.keys(TD_XMAS_SUIT_AT)[i]}`}</span></div>`; }).join("")}</div>`
    : `<div class="xm-prize${td.owned[L.prize] || td.owned.tioreis ? " on" : ""}"><span class="suit-mini">${tdCreatureSvg(L.prize)}</span><div><strong>${L.k === "reis" ? "🌟 Estrella dels Reis" : "🧪 Fórmula: Estrella dels Reis + Tió"}</strong><span class="muted">${td.owned[L.prize] || td.owned.tioreis ? "✔ Ja és teu" : L.k === "reis" ? "Criatura Única, en acabar l'onada 50" : "Fusiona-les en el Tió dels Reis. L'Estrella i el Tió es gasten."}</span>${L.k === "taller" ? tdFusioHtml() : ""}</div></div>`;
  return `<div class="td-card xm-card xm-mon" role="dialog" aria-label="${L.world.name}"><button class="small secondary hub-card-close" data-xmas="close" aria-label="Tancar">✕</button>
    <h3>${L.icon} ${L.world.name}</h3>
    <div class="xm-lvs" role="group" aria-label="Nivell">${TD_XMAS_LV.map((q, i) => { const ok = tdXmasLvOpen(i, base); return `<button class="small${i === tdXmasLv ? "" : " secondary"}" data-xmas-lv="${i}" aria-pressed="${i === tdXmasLv}"${ok ? "" : ` disabled title="Acaba abans «${TD_XMAS_LV[i - 1].world.name}»"`}>${ok ? q.tab : `🔒 ${q.world.name}`} <span>${tdXmasLvDone(i, base) ? "✓" : q.waves}</span></button>`; }).join("")}</div>
    <p>${TD_XMAS_TEXT[L.k]} Si una onada va mal, es torna a fer.</p>
    ${bases.length > 1 ? `<div class="xm-rooms" role="group" aria-label="Amb qui jugues">${bases.map(b => `<button class="small${b === base ? "" : " secondary"}" data-xmas-room="${b}" aria-pressed="${b === base}">${b === "forestal" ? "🐸 Granoteta" : "🎓 Ajolot"}</button>`).join("")}</div>` : ""}
    <ol class="xm-cal${L.waves > 24 ? " long" : ""}" aria-label="Millor onada: ${best} de ${L.waves}">${Array.from({ length: L.waves }, (_, i) => { const n = i + 1; return `<li class="${n <= best ? "done" : ""}${prize(n) ? " prize" : ""}">${n <= best ? "✓" : prize(n) ? "🎁" : n}</li>`; }).join("")}</ol>
    ${suits}
    <h4>El teu equip <span class="xm-n">${equip.length} / ${TD_XMAS.equip}</span></h4>
    ${mhs.length ? `<p class="muted">Tria fins a ${TD_XMAS.equip} Matrícules evolucionades. Van al nivell màxim; el maná sí que compta.${at > 1 ? " Si en lleves una que ja està posada, torna el maná que t'havia costat." : ""}</p><div class="xm-mhs eq">${mhs.slice().reverse().map(i => { const on = equip.includes(i); return `<button class="xm-mh${on ? " on" : ""}" data-xmas-eq="${i}" aria-pressed="${on}"${!on && equip.length >= TD_XMAS.equip ? " disabled" : ""}><span class="xm-mh-art">${tdXmasMhArt(i)}</span><span>${tdXmasMhName(i)}</span><em>${tdXmasMhTag(i)}</em></button>`; }).join("")}</div>` : `<p>${tdXmasNoMhs()}</p>`}
    <div class="xm-go"><span class="muted">${at ? `En marxa: onada ${at}` : p.clears ? `Acabat ${p.clears}×` : "Fins al 6 de gener"}</span>${at > 1 ? `<button class="secondary" data-xmas="mon-reset">↻ Des de l'inici</button>` : ""}<button data-xmas="mon-go"${equip.length ? "" : " disabled"}>▶ ${at > 1 ? "Continuar" : "Començar"}</button></div></div>`;
}
function tdXmasMonOpen() { $("xmas-info").innerHTML = tdXmasMonHtml(); $("xmas-info").hidden = false; }
// l'equip de l'esdeveniment (24/12, Marc: fer-se'l abans, i de 10). Es recorda en este dispositiu. Si no n'has triat cap: les que ja hi tens
// posades i, després, les més avançades
const TD_XMAS_EQ = base => `estudi-nadal-equip-${base}`;
function tdXmasEquip(base) {
  const mhs = tdXmasMhs(); let L = null; try { L = JSON.parse(localStorage.getItem(TD_XMAS_EQ(base))); } catch { /* (sense memòria) */ }
  if (Array.isArray(L)) return L.filter((id, i, a) => mhs.includes(id) && a.indexOf(id) === i).slice(0, TD_XMAS.equip);
  const posades = Object.values(TD_XMAS_LV[tdXmasLv].ids).filter(id => tdBase(TD_WORLDS.find(w => w.id === id)?.mode) === base).flatMap(id => td.worlds[id]?.run?.snap?.towers || []).map(t => t[1]);
  return [...new Set([...posades, ...mhs.slice().reverse()])].filter(id => mhs.includes(id)).slice(0, TD_XMAS.equip);
}
function tdXmasEquipTria(id) {
  const base = tdXmasPick, L = tdXmasEquip(base), box = $("xmas-info"), y = box.querySelector(".xm-card")?.scrollTop || 0, y0 = box.scrollTop;
  const N = L.includes(id) ? L.filter(x => x !== id) : L.length < TD_XMAS.equip ? [...L, id] : L; try { localStorage.setItem(TD_XMAS_EQ(base), JSON.stringify(N)); } catch { /* */ }
  tdXmasMonOpen(); const c = box.querySelector(".xm-card"); if (c) c.scrollTop = y; box.scrollTop = y0; box.querySelector(`[data-xmas-eq="${id}"]`)?.focus({ preventScroll: true });
}
let tdXmasMonNow = null; // { id, base, lv } del combat obert
function tdXmasMonGo(reset) {
  const base = tdXmasPick, mhs = tdXmasEquip(base), lv = tdXmasLv, id = TD_XMAS_LV[lv].ids[tdXmasMode(base)]; if (!id || !tdXmasLvOpen(lv, base) || !mhs.length || !tdXmasOn() || tdViewingOf) return;
  if (reset) { delete td.worlds[id]?.run; tdSave(); }
  let snap = td.worlds[id]?.run?.snap; // (les que ja no són a l'equip se'n van i tornen el maná: el seguix guardant l'onada)
  if (snap) snap = { ...snap, mana: snap.mana + snap.towers.filter(t => !mhs.includes(t[1])).reduce((q, t) => q + (+t[3] || TD_MH_ORIG(t[1])?.cost || 0), 0), towers: snap.towers.filter(t => mhs.includes(t[1])) };
  tdXmasCampClose(); tdXmasMonNow = { id, base, lv };
  const o = document.createElement("div"); o.id = "xmas-camp"; o.className = "mon";
  o.innerHTML = `<iframe title="${TD_XMAS_LV[lv].world.name}" src="tdnadal.html?ev=${id}&m=${encodeURIComponent(tdXmasMhQuery(mhs))}&s=${td.suits.on[base] || ""}${tdLookOpen(base) && td.look?.[base] ? `&l=${encodeURIComponent(JSON.stringify(td.look[base]))}` : ""}${snap ? `&r=${encodeURIComponent(JSON.stringify(snap))}` : ""}"></iframe>`;
  $("xmas").appendChild(o); $("xmas-info").hidden = true;
}
// el que diu l'iframe: { best, clears, run, saber, seen }. Només es creu el que té sentit
function tdXmasMonSave(m) {
  if (!tdXmasMonNow || tdViewingOf || !tdXmasOn()) return;
  const w = tdRun(tdXmasMonNow.id), n = Math.max(0, Math.min(TD_XMAS_LV[tdXmasMonNow.lv].waves, m.best | 0));
  w.best = Math.max(w.best || 0, n);
  if (m.won) w.clears = (w.clears || 0) + 1;
  if (m.snap && Number.isInteger(m.snap.wave) && Array.isArray(m.snap.towers)) w.run = { snap: m.snap }; else if (m.won) delete w.run;
  td.saber += Math.max(0, Math.min(1e5, Math.round(+m.saber || 0)));
  for (const t of Array.isArray(m.seen) ? m.seen : []) if (TD_ENEMIES[t]?.xmas && !td.seen.includes(t)) td.seen.push(t);
  if (tdXmasMonNow.lv && (m.won || n >= TD_XMAS_LV[tdXmasMonNow.lv].waves)) tdXmasPrize(tdXmasMonNow.lv, tdXmasMonNow.base);
  if (!tdXmasMonNow.lv) for (const at of Object.keys(TD_XMAS_SUIT_AT)) if (n >= at) { const id = tdXmasSuits(tdXmasMonNow.base)[TD_XMAS_SUIT_AT[at]]; if (!td.suits.got.includes(id)) { td.suits.got.push(id); tdSuitShow(id); } }
  tdSave();
}
