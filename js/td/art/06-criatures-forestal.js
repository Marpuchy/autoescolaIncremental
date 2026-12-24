// ===== ESTUDI: DIBUIXOS · criatures de Forestal i formes per fases (un tros de js/td/art/: l'ordre dels <script> importa) =====
// ---- Lògica i dades (Informàtica, groc) i Conservació (Forestal, lila)
const GD = TD_GLOW.dad, GC = TD_GLOW.cns;
// Peces: lletres de neó (V, F, ∀, ∃) centrades en x, y; un punt de dades; una espora; una llavor
const glif = (x, y, t, c, size = 22) => glyphText(x, y + size * 0.36, size, t, c);
const PUNT = (x, y, c = GD) => `<g><circle cx="${x}" cy="${y}" r="9" fill="${c}" opacity="0.25"/><circle cx="${x}" cy="${y}" r="4.6" fill="#fff" stroke="${c}" stroke-width="2"/></g>`;
const ESPORA = (x, y) => `<g><circle cx="${x}" cy="${y}" r="9" fill="${GC}" opacity="0.22"/><circle cx="${x}" cy="${y}" r="4" fill="#f4e8ff" stroke="${GC}" stroke-width="1.8"/>
  <circle cx="${x - 5}" cy="${y - 4}" r="1.6" fill="#f4e8ff"/><circle cx="${x + 5}" cy="${y + 3}" r="1.4" fill="#f4e8ff"/></g>`;
const LLAVOR = (x, y) => `<g><ellipse cx="${x}" cy="${y}" rx="10" ry="8" fill="${GC}" opacity="0.2"/><path d="M${x} ${y - 7} C${x + 6} ${y - 3} ${x + 5} ${y + 5} ${x} ${y + 7} C${x - 5} ${y + 5} ${x - 6} ${y - 3} ${x} ${y - 7} Z" fill="#5a3a1a" stroke="#e8c070" stroke-width="1.8"/>
  <path d="M${x} ${y - 4} V${y + 4}" stroke="#ffd9a0" stroke-width="1"/></g>`;
// Flor de la microreserva (centrada a la base de la tija, x, y; k = mida)
const FLOR = (x, y, k = 1, c = "#ff9ad8") => `<g transform="translate(${x} ${y}) scale(${k})">${tube("M0 0 Q-2 -10 0 -20", "#8ad06a", 2.2)}
  <path d="M0 -10 C-7 -10 -9 -15 -9 -17 C-4 -17 -1 -14 0 -10 Z" fill="#7cd36a"/>
  ${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-27" rx="3.6" ry="6.4" fill="${c}" stroke="#fff" stroke-width="0.8" transform="rotate(${a} 0 -21)"/>`).join("")}
  <circle cx="0" cy="-21" r="3" fill="#fff3c0"/></g>`;
Object.assign(TD_ART, {
  // Taula de veritat: el marc de la taula (capçalera p | ¬p i files de 0 i 1) i, damunt dels cantons, la V i la F que llança
  veritat: {
    svg: `${runeBase(GD)}<g class="b">${tube("M32 50 H88 V98 H32 Z M32 62 H88 M60 50 V98", GD, 3)}
      ${glif(46, 56, "p", "#fff3c0", 10)}${glif(74, 56, "¬p", "#fff3c0", 10)}
      ${[[46, 72, "1"], [74, 72, "0"], [46, 86, "0"], [74, 86, "1"]].map(([x, y, t]) => glif(x, y, t, GD, 11)).join("")}
      ${core(60, 104, GD, 2.6)}</g>
      <g class="al">${glif(40, 32, "V", "#7fff9a")}</g><g class="ar">${glif(80, 32, "F", "#ff8a7a")}</g>${sparks(GD)}`,
    proj: glif(0, 0, "V", "#7fff9a"), projR: glif(0, 0, "F", "#ff8a7a"), throw: { l: [40, 32], r: [80, 32] },
  },
  // Llei dels grans nombres: un histograma (les barres creixen amb la ràfega, --ramp) i la campana que s'hi ajusta;
  // el punt de dalt de la campana és el que llança
  grans: {
    svg: `${runeBase(GD)}<g class="b">${tube("M26 100 H94", GD, 2.4)}
      <g class="bars">${[[32, 14], [42, 30], [52, 46], [62, 52], [72, 40], [82, 22]].map(([x, h]) => `<rect x="${x - 4}" y="${100 - h}" width="8" height="${h}" rx="1.5" fill="${GD}" opacity="0.55" stroke="#fff3c0" stroke-width="1.4"/>`).join("")}</g>
      ${tube("M24 96 C40 94 46 50 60 46 C74 50 80 94 96 96", "#fff3c0", 2.4)}${glif(92, 40, "∞", GD, 13)}${core(60, 74, GD, 2.6)}</g>
      <g class="al">${PUNT(60, 38)}</g>${sparks(GD)}`,
    proj: PUNT(0, 0), throw: { l: [60, 38] },
  },
  // Quantificadors: el conjunt (una el·lipse amb els seus elements) i, a cada costat, la ∀ i la ∃ que es llancen per torns
  quantif: {
    svg: `${runeBase(GD)}<g class="b">${tube("M60 54 m-26 0 a26 22 0 1 0 52 0 a26 22 0 1 0 -52 0", GD, 3)}
      ${[[48, 48], [62, 42], [72, 56], [54, 64], [44, 58], [66, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff3c0"/>`).join("")}
      ${tube("M60 76 V102 M50 102 H70", GD, 3)}${core(60, 54, GD, 3)}</g>
      <g class="al">${glif(26, 34, "∀", "#fff3c0", 26)}</g><g class="ar">${glif(94, 34, "∃", "#fff3c0", 26)}</g>${sparks(GD)}`,
    proj: glif(0, 0, "∀", "#fff3c0", 26), projR: glif(0, 0, "∃", "#fff3c0", 26), throw: { l: [26, 34], r: [94, 34] },
  },
  // Mètode de Montecarlo: el quadrat amb el quart de cercle (per a calcular π) ple de punts a l'atzar (dins grocs, fora
  // roses) i el dau que gira quan tira; els dos punts dels cantons són els que llança
  montecarlo: {
    svg: `${runeBase(TD_GLOW.myth)}<g class="b">${tube("M32 44 H88 V100 H32 Z", GD, 3)}${tube("M32 44 A56 56 0 0 1 88 100", TD_GLOW.myth, 2.6)}
      ${[[38, 92], [46, 84], [52, 94], [40, 76], [58, 80], [50, 64], [64, 90], [44, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="${GD}"/>`).join("")}
      ${[[76, 54], [82, 66], [70, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="${TD_GLOW.myth}"/>`).join("")}
      <g class="dice"><rect x="50" y="16" width="20" height="20" rx="4" fill="#1a1626" stroke="#fff" stroke-width="2"/>${[[55, 21], [65, 31], [60, 26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.9" fill="#fff"/>`).join("")}</g>
      ${core(60, 72, TD_GLOW.myth, 3.2)}</g>
      <g class="al">${PUNT(24, 40, TD_GLOW.myth)}</g><g class="ar">${PUNT(96, 40)}</g>${sparks(TD_GLOW.myth)}`,
    proj: PUNT(0, 0, TD_GLOW.myth), projR: PUNT(0, 0), throw: { l: [24, 40], r: [96, 40] },
  },
  // Gla: una branca de carrasca (fulles amb punxes) amb dues glans penjant, que són les que llança
  gla: {
    svg: `${runeBase(GC)}<g class="b">${tube("M60 104 V70 Q60 54 46 44 M60 70 Q62 54 76 44 M60 84 Q50 78 40 80", GB, 4)}
      ${[[40, 36, -30], [80, 36, 30], [60, 30, 0], [32, 78, -70]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})">${tube(`M${x} ${y + 10} L${x - 5} ${y + 5} L${x - 3} ${y} L${x - 6} ${y - 5} L${x} ${y - 10} L${x + 6} ${y - 5} L${x + 3} ${y} L${x + 5} ${y + 5} Z`, GM, 2)}</g>`).join("")}
      ${core(60, 70, GC, 2.6)}</g>
      <g class="al">${gla(44, 56)}</g><g class="ar">${gla(76, 56)}</g>${sparks(GC)}`,
    proj: gla(0, 0), throw: { l: [44, 60], r: [76, 60] },
  },
  // Micorriza: un bolet (barret amb làmines, peu) i, davall de terra, la xarxa de fongs que s'escampa; les espores dels
  // costats del barret són les que llança
  micorriza: {
    svg: `${runeBase(GC)}<g class="b"><g class="myc-net">${tube("M60 98 Q44 104 30 100 M60 98 Q74 106 92 100 M44 102 Q40 110 30 112 M78 103 Q84 110 94 112", GC, 1.6, 'opacity="0.8"')}</g>
      ${tube("M54 98 Q52 80 55 64 H65 Q68 80 66 98 Z", "#f4e8ff", 3)}
      <path d="M30 64 C30 40 46 30 60 30 C74 30 90 40 90 64 Z" fill="#2a1a3a"/>${tube("M30 64 C30 40 46 30 60 30 C74 30 90 40 90 64 Z", GC, 3.6)}
      ${tube("M38 64 L42 58 M48 64 L50 57 M60 64 V56 M72 64 L70 57 M82 64 L78 58", GC, 1.4, 'opacity="0.8"')}
      ${[[46, 44], [62, 38], [74, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#f4e8ff" opacity="0.85"/>`).join("")}${core(60, 80, GC, 2.4)}</g>
      <g class="al">${ESPORA(22, 50)}</g><g class="ar">${ESPORA(98, 50)}</g>${sparks(GC)}`,
    proj: ESPORA(0, 0), throw: { l: [22, 50], r: [98, 50] },
  },
  // Ecoducte: el pont d'arc vist de davant, amb herba damunt i un cérvol menut que el creua (classe deer)
  ecoducte: {
    svg: `${runeBase(GC)}<g class="b"><path d="M20 58 H100 V104 H84 V86 C84 70 72 62 60 62 C48 62 36 70 36 86 V104 H20 Z" fill="#1e1830"/>
      ${tube("M20 58 H100 V104 H84 V86 C84 70 72 62 60 62 C48 62 36 70 36 86 V104 H20 Z", GC, 3.2)}
      ${tube("M24 72 H34 M86 72 H96 M24 86 H32 M88 86 H96", GC, 1.4, 'opacity="0.6"')}
      ${tube("M20 56 Q24 50 28 56 Q32 49 36 56 Q42 50 46 56 Q52 49 56 56 Q62 50 66 56 Q72 49 76 56 Q82 50 86 56 Q92 49 96 56 Q98 52 100 56", GM, 2.2)}
      <g class="deer">${tube("M52 50 V42 M62 50 V42 M50 42 Q56 38 64 40 L68 32 M68 32 L64 26 M68 32 L72 26", "#fff3d8", 2)}</g>
      ${core(60, 90, GC, 2.6)}</g>${sparks(GC)}`,
    proj: ESPORA(0, 0), throw: { c: [60, 58] },
  },
  // Microreserva: una parcel·la tancada (tanca de fusta) amb flors que hi creixen; les dues llavors dels costats, les que llança
  microreserva: {
    svg: `${runeBase(TD_GLOW.myth)}<g class="b"><path d="M24 96 Q60 86 96 96 V104 H24 Z" fill="#2a1a10"/>
      ${tube("M28 104 V74 M46 104 V74 M64 104 V74 M82 104 V74 M96 104 V76 M24 82 H98 M24 94 H98", GB, 2.6)}
      <g class="grow">${FLOR(38, 92, 1.1)}${FLOR(58, 90, 1.35, "#c58cff")}${FLOR(80, 92, 1.05, "#ffd84a")}</g>${core(60, 100, TD_GLOW.myth, 2.4)}</g>
      <g class="al">${LLAVOR(22, 48)}</g><g class="ar">${LLAVOR(98, 48)}</g>${sparks(TD_GLOW.myth)}`,
    proj: LLAVOR(0, 0), throw: { l: [22, 48], r: [98, 48] },
  },
});

// ---- Matrícules d'Honor del món 3
// Màquina de Turing: la cinta (caselles de 0 i 1) que passa pel capçal de lectura (triangle) d'una caixa amb engranatges;
// el 0 i l'1 dels extrems de la cinta són els que llança
const OSO = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">
  <path d="M-24 -6 C-26 -22 -10 -30 6 -28 C18 -27 26 -20 26 -8 L26 0 H-24 Z" fill="#3a2414"/>
  ${tube("M-24 -6 C-26 -22 -10 -30 6 -28 C18 -27 26 -20 26 -8", "#e8a64a", 2.6)}
  <g class="os-legs"><g class="legs-a">${tube("M-16 -4 V8 M14 -4 V8", "#e8a64a", 3.4)}</g><g class="legs-b">${tube("M-8 -4 V8 M20 -4 V8", "#c8862a", 3.4)}</g></g>
  <g class="os-head"><circle cx="30" cy="-24" r="11" fill="#3a2414"/>${tube("M30 -24 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0", "#e8a64a", 2.4)}
  <circle cx="24" cy="-34" r="4" fill="#3a2414" stroke="#e8a64a" stroke-width="2"/><circle cx="36" cy="-34" r="4" fill="#3a2414" stroke="#e8a64a" stroke-width="2"/>
  <ellipse cx="39" cy="-21" rx="5" ry="4" fill="#c8862a"/><circle cx="43" cy="-22" r="1.8" fill="#1a0c06"/></g></g>`;
Object.assign(TD_ART, {
  // Màquina virtual: un monitor que en té un altre dins (i dins d'aquell, un altre de menut: recursió), amb la roda
  // dentada del Compilador damunt; els claudàtors < > dels costats són el que llança
  vm: {
    svg: `${runeBase(GMH)}<g class="b"><rect x="32" y="40" width="56" height="44" rx="5" fill="#140a10"/>${tube("M37 40 H83 Q88 40 88 45 V79 Q88 84 83 84 H37 Q32 84 32 79 V45 Q32 40 37 40 Z", GMH, 3.4)}
      ${tube("M44 50 H76 V74 H44 Z", GP, 2.2)}${tube("M52 56 H68 V68 H52 Z", "#fff3c0", 1.6)}<rect x="57" y="60" width="6" height="4" fill="#fff3c0" opacity="0.8"/>
      ${tube("M60 84 V96 M48 98 H72", GMH, 3)}
      <g class="gear" style="transform-origin:60px 29px"><circle cx="60" cy="29" r="8" fill="none" stroke="${TD_GLOW.gold}" stroke-width="4.4" stroke-dasharray="3 2.2"/><circle cx="60" cy="29" r="4.4" fill="none" stroke="#fff" stroke-width="1.6"/></g>
      ${core(60, 62, GMH, 2.2)}</g>
      <g class="al">${tube("M24 50 L14 62 L24 74", GP, 4.5)}</g><g class="ar">${tube("M96 50 L106 62 L96 74", GP, 4.5)}</g>${sparks(GMH)}`,
    proj: tube("M4 -12 L-6 0 L4 12", GP, 4.5), projR: tube("M-4 -12 L6 0 L-4 12", GP, 4.5), throw: { l: [19, 62], r: [101, 62] },
  },
  // Àguila imperial: la roca amb l'anella es queda al buit (d'ací es millora) i l'àguila (.fly) s'enlaira i vola, com el
  // dron, damunt de la distracció més avançada, fent cercles (.soar). De perfil, mirant a l'esquerra (es gira cap on va),
  // amb les proporcions d'una àguila: cap pla i menut amb la cella marcada i el clatell daurat, bec gros i ganxut (cera
  // groga, punta fosca), cos llarg, les «calces» de plomes a les potes i les urpes grogues, cua ampla i ales llargues amb
  // els dits de les primàries cap amunt i enrere. Les ales baten amunt i avall (giren sobre la línia de l'espatla: ixen
  // per damunt del cos i baixen per davall); quan es posa a la roca les plega. Les plomes de la punta (.al/.ar) són el que llança
  aguila: {
    svg: `${runeBase(GMH)}<path d="M40 108 Q42 96 52 93 Q64 90 74 95 Q82 100 80 108 Z" fill="#3a2a20" stroke="${GB}" stroke-width="2"/>
      ${anella(60, 100, 0.5)}
      <g class="fly"><ellipse class="fly-shadow" cx="60" cy="108" rx="34" ry="5" fill="#000" opacity="0.3"/><g class="soar"><g class="b">
        <g class="wing wfar"><path d="M52 52 C56 40 62 30 68 24 C78 16 90 10 102 6 L99 12 L107 12 L101 17 L108 19 L101 22 L106 26 L97 27 C92 36 86 46 78 54 Z" fill="#1a0f08" stroke="#a87a30" stroke-width="1.6" stroke-linejoin="round"/>
          <g class="ar">${tube("M102 6 L108 2", "#ffd27a", 2.2)}</g></g>
        <path d="M86 56 L108 52 L111 58 L109 64 L111 69 L88 64 Z" fill="#3a2414" stroke="${TD_GLOW.gold}" stroke-width="1.6" stroke-linejoin="round"/>
        ${tube("M92 58 L108 56 M92 60 L109 61 M92 62 L108 66", "#ffd27a", 0.8, 'opacity="0.45"')}
        <path d="M30 52 C32 46 42 44 56 46 C70 48 82 52 90 58 C84 66 70 70 56 70 C44 70 34 64 30 52 Z" fill="#2a1608" stroke="${TD_GLOW.gold}" stroke-width="2"/>
        ${tube("M40 62 Q56 68 76 64 M44 56 Q58 60 72 58", "#8a5a28", 1.2, 'opacity="0.55"')}
        <path d="M54 66 C52 72 54 78 58 80 L66 80 C68 76 68 70 66 66 Z" fill="#3a2414" stroke="${TD_GLOW.gold}" stroke-width="1.4"/>
        ${tube("M58 80 L56 85 M61 80 L60 86 M64 80 L65 85", "#ffc23f", 2)}${tube("M56 85 L54 87 M60 86 L59 88 M65 85 L64 87", "#1a1008", 1.4)}
        <path d="M22 50 C20 42 26 36 34 36 C40 36 44 40 44 46 C46 50 42 54 36 55 C30 56 24 55 22 50 Z" fill="#c8963a" stroke="${TD_GLOW.gold}" stroke-width="1.6"/>
        <path d="M34 36 C40 37 46 42 48 50 C44 52 42 52 40 50 Z" fill="#e8c060" opacity="0.8"/>
        <circle cx="29" cy="44" r="2.4" fill="#ffd27a"/><circle cx="28.6" cy="44" r="1.3" fill="#000"/>${tube("M25 41.4 Q29 39.6 33 41.6", "#2a1608", 1.6)}
        <g class="beak"><path d="M24 44 C18 43 13 46 12 51 C13 53 15 52 16 50.6 C18 49.4 21 50 24 50.6 Z" fill="#ffc23f" stroke="#8a5a1a" stroke-width="0.8"/>
          <path d="M14.4 47.4 C12.6 48.8 12 51 12.6 52.6 C14 52 14.6 50.6 15.6 49.8 Z" fill="#3a2414"/><path d="M22 45 L25 44.2 L25 50.6 L22 50 Z" fill="#ffe27a"/></g>
        <path class="beak-open" d="M24 44 C18 42 13 43 11 47 L22 47.6 Z M23 50 C19 51 15 53 13 56 L23 52 Z" fill="#ffc23f" stroke="#8a5a1a" stroke-width="0.8" opacity="0"/>
        <path d="M62 52 Q66 48 70 51 Q66 55 62 52 Z" fill="#f4ecd8"/>
        <g class="wing wnear"><path d="M44 54 C48 40 54 30 60 24 C70 14 84 8 98 2 L95 9 L104 8 L97 14 L105 15 L97 20 L103 23 L93 25 C88 34 80 46 72 56 Z" fill="#2a1608" stroke="${TD_GLOW.gold}" stroke-width="2" stroke-linejoin="round"/>
          <path d="M48 52 C52 42 58 34 66 28 C64 38 62 46 60 54 Z" fill="#4a2e14"/>
          ${tube("M64 26 L80 22 M60 32 L82 30 M58 40 L80 38 M56 48 L76 46", "#ffd27a", 0.9, 'opacity="0.5"')}
          <path d="M72 56 L70 52 L66 55 L64 51 L60 54 L58 50 L54 53 L50 50 L46 54" fill="none" stroke="${TD_GLOW.gold}" stroke-width="1.2" opacity="0.7"/>
          <g class="al">${tube("M98 2 L104 -3", "#ffd27a", 2.2)}</g></g>
        ${core(56, 60, GMH, 1.6)}${anella(62, 76, 0.26)}</g></g></g>${sparks(GMH)}`,
    proj: `<path d="M-12 0 Q-2 -6 12 0 Q-2 6 -12 0 Z" fill="#ffd27a" stroke="${TD_GLOW.gold}" stroke-width="1.4"/><path d="M-11 0 H12" stroke="#5a3a1a" stroke-width="1.2"/>${tube("M-4 -3 L-8 -1 M0 -3 L-4 -1 M-4 3 L-8 1 M0 3 L-4 1", "#5a3a1a", 0.6)}`, throw: { l: [101, 0], r: [105, 4] },
  },
});
Object.assign(TD_ART, {
  // Matriu inversa: dos claudàtors grans amb les entrades de la matriu i el −1 a dalt; els claudàtors són el que llança
  matriu: {
    svg: `${runeBase(GMH)}<g class="b">${[[48, 52, "a"], [72, 52, "b"], [48, 76, "c"], [72, 76, "d"]].map(([x, y, t]) => glif(x, y, t, "#fff3c0", 14)).join("")}
      ${glif(92, 26, "-1", GA, 14)}${core(60, 98, GMH, 2.6)}</g>
      <g class="al">${tube("M38 34 H30 V94 H38", GA, 4)}</g><g class="ar">${tube("M82 34 H90 V94 H82", GA, 4)}</g>${sparks(GMH)}`,
    proj: tube("M6 -20 H-2 V20 H6", GA, 4), projR: tube("M-6 -20 H2 V20 H-6", GA, 4), throw: { l: [34, 64], r: [86, 64] },
  },
  // Xarxa del Bosc: tres bolets (el del mig, gros) units per davall per una xarxa de fongs que brilla; les espores dels
  // costats, el que llança
  xarxa: {
    svg: `${runeBase(GMH)}<g class="b"><g class="myc-net">${tube("M60 102 Q40 108 22 102 M60 102 Q80 110 98 102 M34 104 Q30 112 18 114 M86 105 Q92 112 104 114 M60 102 Q60 110 60 116", GC, 1.6, 'opacity="0.85"')}</g>
      ${[[24, 102, 0.55], [96, 102, 0.58], [60, 100, 0.95]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})">${tube("M-6 0 Q-8 -20 -4 -36 H4 Q8 -20 6 0 Z", "#f4e8ff", 3)}
        <path d="M-30 -36 C-30 -60 -14 -70 0 -70 C14 -70 30 -60 30 -36 Z" fill="#2a1a3a"/>${tube("M-30 -36 C-30 -60 -14 -70 0 -70 C14 -70 30 -60 30 -36 Z", GC, 3.4)}
        ${[[-14, -52], [2, -60], [14, -48]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.2" fill="#f4e8ff" opacity="0.85"/>`).join("")}</g>`).join("")}${core(60, 84, GMH, 2.4)}</g>
      <g class="al">${ESPORA(14, 46)}</g><g class="ar">${ESPORA(106, 46)}</g>${sparks(GMH)}`,
    proj: ESPORA(0, 0), throw: { l: [14, 46], r: [106, 46] },
  },
  turing: {
    svg: `${runeBase(GMH)}<g class="b"><rect x="38" y="66" width="44" height="34" rx="5" fill="#1a1010"/>${tube("M38 66 H82 V100 H38 Z", GMH, 3)}
      <g class="gear" style="transform-origin:52px 84px">${tube("M52 84 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M52 74 V77 M52 91 V94 M42 84 H45 M59 84 H62", GD, 2)}</g>
      ${core(70, 84, GMH, 2.6)}${tube("M60 66 L54 56 H66 Z", "#fff3c0", 2.2)}
      <g class="tape"><rect x="14" y="40" width="92" height="16" fill="#140c0c"/>${tube("M14 40 H106 M14 56 H106", GD, 2)}
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `${tube(`M${20 + i * 13} 40 V56`, GD, 1)}${glif(26 + i * 13, 48, "0110101"[i], "#fff3c0", 9)}`).join("")}</g></g>
      <g class="al">${glif(20, 26, "0", "#7fd8ff", 22)}</g><g class="ar">${glif(100, 26, "1", "#ff8a7a", 22)}</g>${sparks(GMH)}`,
    proj: glif(0, 0, "0", "#7fd8ff", 22), projR: glif(0, 0, "1", "#ff8a7a", 22), throw: { l: [20, 26], r: [100, 26] },
  },
  // Ós de la mel: el cau (una roca amb la boca fosca) i el pot de mel al costat; l'ós (classe walk, es mou pel mapa)
  // ix a córrer pel camí i torna a seure davant del cau a menjar mel
  os: {
    svg: `${runeBase(GMH)}<g class="b"><path d="M10 104 C8 70 30 46 58 46 C86 46 104 70 104 104 Z" fill="#20160e"/>${tube("M10 104 C8 70 30 46 58 46 C86 46 104 70 104 104", "#c8862a", 3)}
      <path d="M34 104 C34 82 46 70 58 70 C70 70 80 82 80 104 Z" fill="#06040a"/>
      <g class="pot"><path d="M88 86 H106 L104 104 H90 Z" fill="#8a5a1a" stroke="#ffc23f" stroke-width="2"/><path d="M86 86 H108" stroke="#ffc23f" stroke-width="3"/><path d="M92 86 Q94 92 92 96" stroke="#ffc23f" stroke-width="2.4" fill="none"/></g>
      ${core(58, 58, GMH, 2.4)}</g>
      <g class="walk">${OSO(42, 98, 0.78)}</g>${sparks(GMH)}`,
    proj: ESPORA(0, 0), throw: { c: [58, 80] },
  },
});

// ---- Xarxa del Bosc a l'Abisme: de bolets pansits a «Tapís de les fosses» (fases 0–4). Els tres bolets es van alçant i
// redreçant, els barrets es fan translúcids com campanes de medusa amb serrells, les làmines s'encenen de cian, la xarxa
// de davall es fa un tapís de bacteris que brillen; les espores, cada vegada més de llum. Del gris verdós al lila
const xbShroom = (x, y, k, o = {}) => {
  const cap = "M-30 -36 C-30 -60 -14 -70 0 -70 C14 -70 30 -60 30 -36 Z";
  const frills = o.frill ? `<g class="ph-tent">${[-24, -12, 0, 12, 24].map(f => tube(`M${f} -36 C${f - 3} ${-36 + o.frill * 0.4} ${f + 3} ${-36 + o.frill * 0.7} ${f} ${-36 + o.frill}`, o.frillC || AB_VIO, 1.6)).join("")}</g>` : "";
  const gills = o.gills ? tube("M-22 -38 L-14 -44 M-10 -37 L-6 -45 M0 -36 V-46 M10 -37 L6 -45 M22 -38 L14 -44", o.gills, 1.4) : "";
  return `<g transform="translate(${x} ${y - (o.lift || 0)}) scale(${k})"><g transform="rotate(${o.rot || 0} 0 -36)">
    ${o.noStem ? "" : tube("M-6 0 Q-8 -20 -4 -36 H4 Q8 -20 6 0 Z", o.stem || "#f4e8ff", 3)}${frills}
    <path d="${cap}" fill="${o.fill || "#2a1a3a"}" opacity="${o.capOp || 1}"/>${tube(cap, o.edge || GC, 3.4)}${gills}
    ${[[-14, -52], [2, -60], [14, -48]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.2" fill="${o.dots || "#f4e8ff"}" opacity="0.85"/>`).join("")}</g></g>`;
};
const xbNet = (c, op = 0.85, cls = "myc-net") => `<g class="${cls}">${tube("M60 102 Q40 108 22 102 M60 102 Q80 110 98 102 M34 104 Q30 112 18 114 M86 105 Q92 112 104 114 M60 102 Q60 110 60 116", c, 1.6, `opacity="${op}"`)}</g>`;
const xbMat = (n, cA, cB) => `<g class="ph-plank">${Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, r = 22 + (i % 3) * 8;
  return `<circle cx="${(60 + Math.cos(a) * r * 1.5).toFixed(1)}" cy="${(108 + Math.sin(a) * r * 0.3).toFixed(1)}" r="${(1.4 + (i % 2)).toFixed(1)}" fill="${i % 2 ? cA : cB}" style="animation-delay:calc(-${(i * 0.3).toFixed(1)}s / var(--tv, 1))"/>`; }).join("")}</g>`;
const xbSpore = (c, core = "#e6eeea", r = 4, glow = 9) => (x, y) => `<g><circle cx="${x}" cy="${y}" r="${glow}" fill="${c}" opacity="0.22"/><circle cx="${x}" cy="${y}" r="${r}" fill="${core}" stroke="${c}" stroke-width="1.8"/>
  <circle cx="${x - 5}" cy="${y - 4}" r="1.4" fill="${core}"/><circle cx="${x + 5}" cy="${y + 3}" r="1.2" fill="${core}"/></g>`;
const xbS0 = xbSpore(AB_GREY, "#cfdcd6", 3.4, 7), xbS1 = xbSpore("#8fb4d0", "#e8f2f8"), xbS2 = xbSpore("#8f9cf0", "#eef0ff"), xbS3 = xbSpore(AB_VIO, "#f2eeff", 4.4, 11);
const xbS4 = (x, y) => `<g><circle cx="${x}" cy="${y}" r="15" fill="${AB_VIO}" opacity="0.2" class="ph-lureglow"/><circle cx="${x}" cy="${y}" r="9" fill="${AB_CYAN}" opacity="0.3"/>
  <circle cx="${x}" cy="${y}" r="5" fill="#f2fdff" stroke="${AB_CYAN}" stroke-width="1.8"/>${[0, 1, 2, 3].map(i => `<circle cx="${(x + Math.cos(i * 1.57 + 0.4) * 9).toFixed(1)}" cy="${(y + Math.sin(i * 1.57 + 0.4) * 9).toFixed(1)}" r="1.3" fill="#fff"/>`).join("")}</g>`;
TD_MH_FORMS.xarxa = [
  // 0 · Per adaptar: els bolets pansits i ajupits (els barrets caiguts), grisos, la xarxa trencada i apagada
  { cls: "ph0", svg: `${runeBase(AB_GREY)}<g class="b">${tube("M60 102 Q40 108 30 104 M76 106 Q92 112 104 114", "#5f6f68", 1.4, 'opacity="0.6"')}
    ${xbShroom(24, 102, 0.55, { rot: -38, fill: "#161c1c", edge: AB_GREY, stem: "#9aa8a2", dots: "#6f7f78" })}
    ${xbShroom(96, 102, 0.58, { rot: 34, fill: "#161c1c", edge: AB_GREY, stem: "#9aa8a2", dots: "#6f7f78" })}
    ${xbShroom(60, 100, 0.95, { rot: 16, fill: "#161c1c", edge: "#a0b2aa", stem: "#b4c2bc", dots: "#7d8a86" })}</g>
    <g class="al">${xbS0(16, 60)}</g>`, proj: xbS0(0, 0), throw: { l: [16, 60] } },
  // 1 · Adaptant-se: es redrecen un poc; algues i percebes al peu, gotes de llum que tornen a la xarxa, bombolles
  { cls: "ph1", svg: `${runeBase("#8aa8b4")}${abKelp(14, 26, "#4f9a88", 0.6)}<g class="b">${xbNet("#8fb4d0", 0.5)}
    ${xbShroom(24, 102, 0.55, { rot: -20, fill: "#16202a", edge: "#93b4c8", dots: "#b0c8e8" })}
    ${xbShroom(96, 102, 0.58, { rot: 18, fill: "#16202a", edge: "#93b4c8", dots: "#b0c8e8" })}
    ${xbShroom(60, 100, 0.95, { rot: 6, fill: "#16202a", edge: "#a8c4d8", dots: "#c8d8ff" })}
    ${abBarnacle(46, 100)}${abBarnacle(76, 101, 2.6)}${core(60, 84, "#9ab0ff", 2)}</g>${abBubbles("#c8d8ff")}
    <g class="al">${xbS1(14, 50)}</g>`, proj: xbS1(0, 0), throw: { l: [14, 50] } },
  // 2 · Despertada: drets i un poc alçats; barrets blau-lila, serrells curts davall, la xarxa torna a brillar (torna l'enllaç)
  { cls: "ph2", svg: `${runeBase("#8f9cf0")}<g class="b">${xbNet("#8f9cf0", 0.9)}
    ${xbShroom(24, 102, 0.55, { lift: 2, fill: "#1a1a3a", edge: "#8fa0f0", frill: 8, frillC: "#7f8cf0", dots: "#c8d0ff" })}
    ${xbShroom(96, 102, 0.58, { lift: 2, fill: "#1a1a3a", edge: "#8fa0f0", frill: 8, frillC: "#7f8cf0", dots: "#c8d0ff" })}
    ${xbShroom(60, 100, 0.95, { lift: 3, fill: "#1a1a3a", edge: "#9aa8ff", frill: 10, frillC: "#8f9cf0", dots: "#e0e4ff" })}
    ${core(60, 84, "#9a8cff", 2.3)}</g>${xbMat(8, "#8f9cf0", "#c8d0ff")}
    <g class="al">${xbS2(14, 46)}</g><g class="ar">${xbS2(106, 46)}</g>`, proj: xbS2(0, 0), throw: { l: [14, 46], r: [106, 46] } },
  // 3 · Potenciada: els barrets ja són campanes lila translúcides amb les làmines cian enceses i serrells llargs; el tapís
  // de llum s'estén per la base i comença el remolí
  { cls: "ph3", svg: `<g class="ph-vortex"><ellipse cx="60" cy="108" rx="38" ry="8" fill="#140c30" opacity="0.5"/>
      <ellipse cx="60" cy="108" rx="38" ry="8" fill="none" stroke="#9a8cff" stroke-width="1.6" stroke-dasharray="10 6" class="ph-vd"/></g>
    <g class="b">${xbNet(AB_VIO, 0.95, "myc-net ph-veins")}
    ${xbShroom(24, 102, 0.55, { lift: 5, fill: "#2a1a5a", capOp: 0.75, edge: "#a090ff", gills: AB_CYAN, frill: 14, stem: "#c8c0ff", dots: AB_CYAN })}
    ${xbShroom(96, 102, 0.58, { lift: 5, fill: "#2a1a5a", capOp: 0.75, edge: "#a090ff", gills: AB_CYAN, frill: 14, stem: "#c8c0ff", dots: AB_CYAN })}
    ${xbShroom(60, 100, 0.95, { lift: 6, fill: "#2a1a5a", capOp: 0.75, edge: "#b0a0ff", gills: AB_CYAN, frill: 16, stem: "#d8d0ff", dots: "#e8fdff" })}
    ${core(60, 84, "#c58cff", 2.4)}</g>${xbMat(14, AB_VIO, AB_CYAN)}
    <g class="al">${xbS3(14, 44)}</g><g class="ar">${xbS3(106, 44)}</g>`, proj: xbS3(0, 0), throw: { l: [14, 44], r: [106, 44] } },
  // 4 · Abissal, Tapís de les fosses: tres campanes de llum que suren (sense peu, només serrells llargs que onegen), amb
  // les làmines cian; davall, el tapís de bacteris en un anell que batega, i la xarxa feta fils de llum cian i lila
  { cls: "ph4", svg: `<g class="ph-vortex"><ellipse cx="60" cy="108" rx="44" ry="10" fill="#1a0e3a" opacity="0.6"/>
      <ellipse cx="60" cy="108" rx="44" ry="10" fill="none" stroke="${AB_VIO}" stroke-width="1.8" stroke-dasharray="10 6" class="ph-vd"/>
      <ellipse cx="60" cy="108" rx="30" ry="6.4" fill="none" stroke="${AB_CYAN}" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.8" class="ph-vd r"/></g>
    <g class="b">${xbNet(AB_CYAN, 1, "myc-net ph-veins")}${tube("M22 102 Q40 96 60 102 Q80 96 98 102", AB_VIO, 1.4, 'opacity="0.8"')}
    <g class="ph-float">${xbShroom(24, 96, 0.55, { lift: 10, noStem: true, fill: "#2a1a5a", capOp: 0.6, edge: AB_VIO, gills: AB_CYAN, frill: 30, frillC: AB_VIO, dots: AB_CYAN })}</g>
    <g class="ph-float" style="animation-delay:calc(-1.1s / var(--tv, 1))">${xbShroom(96, 96, 0.58, { lift: 10, noStem: true, fill: "#2a1a5a", capOp: 0.6, edge: AB_VIO, gills: AB_CYAN, frill: 30, frillC: AB_VIO, dots: AB_CYAN })}</g>
    <g class="ph-float" style="animation-delay:calc(-0.5s / var(--tv, 1))">${xbShroom(60, 94, 0.95, { lift: 12, noStem: true, fill: "#2a1a5a", capOp: 0.6, edge: "#c0a8ff", gills: AB_CYAN, frill: 34, frillC: "#8a6cff", dots: "#eafdff" })}</g>
    ${core(60, 70, AB_CYAN, 2.6)}</g>${xbMat(20, AB_VIO, AB_CYAN)}
    <g class="ph-motes">${[[14, 80], [106, 74], [34, 30], [88, 24], [60, 14]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:calc(-${i * 0.6}s / var(--tv, 1))"/>`).join("")}</g>
    <g class="al">${xbS4(12, 40)}</g><g class="ar">${xbS4(108, 40)}</g>`, proj: xbS4(0, 0), throw: { l: [12, 40], r: [108, 40] } },
];

// ---- Dron de mostreig a l'Abisme: de dron caigut a Batiscaf abissal (fases 0–4). Es dibuixa amb paràmetres perquè el
// canvi siga gradual: els braços passen d'estar estesos (hèlices) a penjar com tentacles, les hèlices es tornen aletes i
// desapareixen, a dalt creix una cúpula de vidre que acaba sent la campana d'una medusa, la càmera es fa un focus que
// il·lumina el fons; colors del gris verdós al lila intens amb llum cian
const DR_EDGE = ["#8fa89a", "#6fc8e0", "#8a8cff", "#a06cff", "#b07cff"], DR_GLOW = ["#8fa89a", "#4fe0f0", "#6f7cff", "#9a5cff", AB_CYAN];
const DR_FILL = ["#141a1c", "#0e1c28", "#10133a", "#170c40", "#12083a"];
const drLens = p => (x, y) => p === 0 ? `<g><circle cx="${x}" cy="${y}" r="4.6" fill="#8fa89a" opacity="0.3"/><circle cx="${x}" cy="${y}" r="2.6" fill="#cfdcd6"/></g>`
  : p < 4 ? `<g><circle cx="${x}" cy="${y}" r="${6 + p}" fill="${DR_GLOW[p]}" opacity="0.35"/><path d="M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2} Z" fill="#fff"/></g>`
  : `<g><circle cx="${x}" cy="${y}" r="12" fill="${AB_VIO}" opacity="0.3" class="ph-lureglow"/><circle cx="${x}" cy="${y}" r="7" fill="${AB_CYAN}" opacity="0.45"/>
    <path d="M${x} ${y - 9} L${x + 2.4} ${y - 2.4} L${x + 9} ${y} L${x + 2.4} ${y + 2.4} L${x} ${y + 9} L${x - 2.4} ${y + 2.4} L${x - 9} ${y} L${x - 2.4} ${y - 2.4} Z" fill="#fff"/></g>`;
function drForm(p) {
  const K = [0, 0.15, 0.4, 0.7, 1][p], E = DR_EDGE[p], G = DR_GLOW[p], F = DR_FILL[p], tilt = [14, 7, 3, 0, 0][p], drop = [30, 16, 0, 0, 0][p];
  const lerp = (a, b) => a + (b - a) * K;
  const arms = [[[40, 46], [20, 32], [28, 98]], [[80, 46], [100, 32], [92, 98]], [[42, 56], [24, 66], [42, 108]], [[78, 56], [96, 66], [78, 108]]];
  const armSvg = arms.map(([[x0, y0], [xa, ya], [xb, yb]], i) => {
    const x1 = lerp(xa, xb), y1 = lerp(ya, yb), s = x0 < 60 ? -1 : 1, bent = p === 0 && i === 1;
    const end = bent ? [x0 + 12, y0 + 16] : [x1, y1];
    const path = K < 0.3 ? `M${x0} ${y0} L${end[0]} ${end[1]}` : `M${x0} ${y0} C${x0 + s * 10} ${y0 + 6} ${x1 - s * 8} ${(y0 + y1) / 2} ${x1} ${y1}`;
    const tip = p >= 4 ? `<circle cx="${x1}" cy="${y1}" r="2.6" fill="${AB_CYAN}"/><circle cx="${x1}" cy="${y1}" r="6" fill="${AB_CYAN}" opacity="0.3"/>`
      : p === 3 ? `<path d="M${x1 - 7} ${y1} Q${x1} ${y1 - 6} ${x1 + 7} ${y1} Q${x1} ${y1 + 4} ${x1 - 7} ${y1} Z" fill="${E}" opacity="0.7"/>` // aleta
      : `<ellipse cx="${end[0]}" cy="${end[1]}" rx="${16 - p * 3}" ry="4.5" fill="${G}" opacity="0.14"/><g class="${p === 0 ? "" : p === 1 ? "rotor slow" : "rotor"}" style="animation-delay:calc(-${i * 0.05}s / var(--tv, 1))">${tube(`M${end[0] - 16 + p * 3} ${end[1]} H${end[0] + 16 - p * 3}`, p === 0 ? "#6f7f78" : G, 2, 'opacity="0.9"')}</g>`;
    return `<g class="${K >= 0.4 ? "ph-tent" : ""}" style="animation-delay:calc(-${i * 0.4}s / var(--tv, 1))">${tube(path, p === 0 ? "#9aa8a2" : K >= 0.7 ? "#7a4bff" : "#d8dde6", K >= 0.7 ? 2.6 : 3.4)}${tip}</g>`;
  }).join("");
  const domeR = [0, 0, 8, 16, 26][p];
  const dome = domeR ? `<path d="M${60 - domeR} 44 A${domeR} ${domeR * 0.9} 0 0 1 ${60 + domeR} 44 Z" fill="${p >= 3 ? "#3a1e8a" : "#2a3a8a"}" opacity="${p >= 4 ? 0.55 : 0.4}"/>
    ${tube(`M${60 - domeR} 44 A${domeR} ${domeR * 0.9} 0 0 1 ${60 + domeR} 44`, p >= 3 ? AB_VIO : "#8fb0ff", 2)}
    ${p >= 3 ? `<path d="M${60 - domeR * 0.5} ${44 - domeR * 0.55} Q60 ${44 - domeR * 0.95} ${60 + domeR * 0.3} ${44 - domeR * 0.7}" fill="none" stroke="#fff" stroke-width="1.6" opacity="0.7"/>` : ""}` : "";
  const frills = p >= 3 ? `<g class="ph-tent">${[40, 50, 60, 70, 80].map((x, i) => tube(`M${x} 58 C${x - 3} ${64 + p} ${x + 3} ${68 + p * 2} ${x} ${72 + p * 3}`, i % 2 ? AB_VIO : "#8a5cff", 1.4)).join("")}</g>` : "";
  const beam = p >= 4 ? `<path class="ph-beam" d="M50 80 L30 118 H90 L70 80 Z" fill="url(#drbeam)"/><defs><linearGradient id="drbeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${AB_CYAN}" stop-opacity="0.45"/><stop offset="1" stop-color="${AB_VIO}" stop-opacity="0"/></linearGradient></defs>` : "";
  const extras = (p === 1 || p === 2 ? `${abBarnacle(42, 55, 2.6)}${abBarnacle(80, 56, 2.2)}` : "") + (p === 1 ? tube("M44 60 C40 66 46 70 42 76", "#4f9a88", 1.6) : "");
  const L = drLens(p);
  const base = p >= 3 ? `<g class="ph-vortex"><ellipse cx="60" cy="108" rx="${30 + p * 3}" ry="8" fill="#1a0e3a" opacity="0.55"/><ellipse cx="60" cy="108" rx="${30 + p * 3}" ry="8" fill="none" stroke="${AB_VIO}" stroke-width="1.6" stroke-dasharray="10 6" class="ph-vd"/></g>`
    : runeBase(p === 0 ? AB_GREY : G);
  return { cls: `ph${p}`, svg: `${base}<g class="fly"><ellipse class="fly-shadow" cx="60" cy="108" rx="22" ry="5" fill="#000" opacity="0.35"/>
    <g class="b" transform="translate(0 ${drop}) rotate(${tilt} 60 56)">${beam}${frills}${armSvg}${dome}
    <path d="M40 44 Q60 36 80 44 L84 56 Q60 64 36 56 Z" fill="${F}"/>${tube("M40 44 Q60 36 80 44 L84 56 Q60 64 36 56 Z", p === 0 ? "#a0b2aa" : E, 2.6)}
    <ellipse cx="60" cy="47" rx="10" ry="3.6" fill="#140c2a"/>${tube("M50 47 A10 3.6 0 1 0 70 47 A10 3.6 0 1 0 50 47", G, 1.8)}
    <g class="${p ? "dneedle" : ""}"><path d="M60 47 L68 46.2 L68 47.8 Z" fill="${p >= 3 ? AB_CYAN : "#ff5a4a"}"/><path d="M60 47 L52 46.2 L52 47.8 Z" fill="#e9eef5"/></g>
    ${tube("M60 60 V66", "#d8dde6", 2.6)}<rect x="47" y="66" width="26" height="14" rx="6" fill="${F}"/>${tube("M53 66 H67 A6 6 0 0 1 73 72 V74 A6 6 0 0 1 67 80 H53 A6 6 0 0 1 47 74 V72 A6 6 0 0 1 53 66 Z", G, 2.6)}
    ${core(60, 52, p >= 3 ? AB_VIO : G, 1.6)}${extras}
    <g class="al">${L(54, 73)}</g>${p >= 2 ? `<g class="ar">${L(66, 73)}</g>` : `<circle cx="66" cy="73" r="2.4" fill="${p ? "#9fd8e8" : "#5f6f68"}"/>`}</g></g>
    ${p >= 3 ? `<g class="ph-motes">${[[18, 40], [102, 46], [26, 90], [96, 84]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:calc(-${i * 0.6}s / var(--tv, 1))"/>`).join("")}</g>` : ""}`,
    proj: L(0, 0), throw: p >= 2 ? { l: [54, 73 + drop], r: [66, 73 + drop] } : { l: [54, 73 + drop] } };
}
TD_MH_FORMS.dron = [0, 1, 2, 3, 4].map(drForm);

// ---- Pi Mare a l'Abisme: de pi ofegat a Mare del kelp (fases 0–4). El pi es va apagant i ajupint mentre al seu lloc
// creix un kelp gegant (tiges que onegen amb fulles llargues i vesícules de llum); les pinyes es tornen vesícules; el
// tronc tallat acaba com un tapís que brilla. Colors: del gris verdós al lila intens i el cian
const PM_C = ["#8a9a8a", "#6fb8a8", "#7f8cff", "#a06cff", "#b07cff"], PM_G = ["#8fa89a", "#4fd8c8", "#6f9cff", "#9a5cff", AB_CYAN];
const pmBladder = p => (x, y) => p < 2 ? `<g><ellipse cx="${x}" cy="${y}" rx="10" ry="12" fill="${p ? "#4f9a88" : "#6f7f78"}" opacity="0.2"/><ellipse cx="${x}" cy="${y}" rx="5.6" ry="8" fill="#3a3a2a" stroke="${p ? "#8fb8a8" : "#8a9a8a"}" stroke-width="2.2"/>
    ${tube(`M${x - 4} ${y - 3} L${x + 4} ${y - 3} M${x - 4} ${y + 2} L${x + 4} ${y + 2}`, p ? "#8fb8a8" : "#8a9a8a", 1.2)}</g>`
  : `<g><circle cx="${x}" cy="${y}" r="${p >= 4 ? 10 : 10 + p}" fill="${PM_G[p]}" opacity="${p >= 4 ? 0.18 : 0.25}"/><ellipse cx="${x}" cy="${y}" rx="6" ry="7" fill="#f0f4ff" stroke="${PM_C[p]}" stroke-width="2.2"/>
    <ellipse cx="${x - 1.6}" cy="${y - 2}" rx="1.8" ry="2.4" fill="#fff"/>${tube(`M${x} ${y - 7} q3 -5 0 -9`, PM_C[p], 1.4)}</g>`;
function pmKelp(x, h, c, bl, sw = 0) {
  const top = 96 - h, mid = (96 + top) / 2;
  const stalk = `M${x} 96 C${x - 8} ${mid + 14} ${x + 8} ${mid - 10} ${x} ${top}`;
  const n = Math.max(2, Math.round(h / 16));
  const blades = Array.from({ length: n }, (_, i) => { const y = 92 - (i + 1) * h / (n + 0.6), s = i % 2 ? 1 : -1, L = 14 + (i % 3) * 3;
    return `<path d="M${x} ${y.toFixed(1)} C${x + s * L * 0.5} ${(y - 8).toFixed(1)} ${x + s * L} ${(y - 2).toFixed(1)} ${x + s * L * 1.1} ${(y + 6).toFixed(1)} C${x + s * L * 0.6} ${(y + 4).toFixed(1)} ${x + s * 4} ${(y + 3).toFixed(1)} ${x} ${y.toFixed(1)} Z" fill="${c}" opacity="0.55" stroke="${c}" stroke-width="1"/>`; }).join("");
  const blads = bl ? Array.from({ length: n - 1 }, (_, i) => { const y = 92 - (i + 1.5) * h / (n + 0.6), s = i % 2 ? -1 : 1;
    return `<circle cx="${(x + s * 5).toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${bl}"/><circle cx="${(x + s * 5).toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${bl}" opacity="0.3"/>`; }).join("") : "";
  return `<g class="ph-kelp" style="animation-delay:calc(-${sw}s / var(--tv, 1))">${tube(stalk, c, 2.4)}${blades}${blads}</g>`;
}
function pmForm(p) {
  const C = PM_C[p], G = PM_G[p], pineOp = [1, 1, 0.55, 0.2, 0][p], kH = [0, 34, 64, 88, 104][p], tilt = [9, 4, 2, 0, 0][p];
  const B = pmBladder(p);
  const pine = pineOp ? `<g opacity="${pineOp}" transform="rotate(${tilt} 60 96)"><g class="sway">${tube("M60 6 L74 24 H67 L82 42 H73 L90 62 H80 L98 80 H22 L40 62 H30 L47 42 H38 L53 24 H46 Z", C, 6)}
    ${tube("M50 34 L60 28 L70 34 M44 54 L60 46 L76 54 M38 72 L60 64 L82 72", C, 2.4, 'opacity="0.7"')}
    ${p === 1 ? tube("M40 62 C38 70 42 74 40 80 M80 62 C82 70 78 74 80 82 M47 42 C45 48 49 52 47 58", "#4f9a88", 1.6) : ""}</g></g>` : "";
  const kelp = kH ? (p >= 4 ? pmKelp(40, kH - 18, "#7a4bff", AB_CYAN, 0.6) + pmKelp(82, kH - 12, "#8a5cff", AB_CYAN, 1.3) + pmKelp(60, kH, AB_VIO, AB_CYAN, 0)
    : p === 3 ? pmKelp(44, kH - 30, "#7a4bff", AB_CYAN, 0.8) + pmKelp(62, kH, AB_VIO, AB_CYAN, 0)
    : pmKelp(p === 1 ? 92 : 78, kH, p === 1 ? "#4f9a88" : "#7f8cff", p === 2 ? "#c8d0ff" : null, 0.4)) : "";
  const stump = `<ellipse cx="60" cy="97" rx="27" ry="8" fill="${p >= 3 ? "#1a0e3a" : "#2a2418"}"/>
    <g class="trunkrings${p >= 3 ? " ph-veins" : ""}">${[27, 20, 13, 7].map((r, i) => tube(`M${60 - r} 97 A${r} ${r * 0.3} 0 1 0 ${60 + r} 97 A${r} ${r * 0.3} 0 1 0 ${60 - r} 97`, p >= 3 ? (i % 2 ? AB_CYAN : AB_VIO) : i % 2 ? (p ? "#c8d8c0" : "#a8b0a0") : C, i ? 1.6 : 2.8, i ? 'opacity="0.85"' : "")).join("")}</g>
    ${tube("M34 100 Q24 104 16 101 M86 100 Q96 104 104 101 M44 104 Q38 110 30 111 M76 104 Q82 110 90 111", p >= 3 ? "#7a4bff" : p ? "#7a8a70" : "#6a5a48", 3)}
    ${p >= 1 && p <= 2 ? abBarnacle(40, 96) + abBarnacle(80, 97, 2.6) : ""}${p === 3 ? abCoral(36, 96, "#c58cff", 0.6) : ""}`;
  const trunk = pineOp ? `<g opacity="${Math.max(pineOp, 0.4)}">${tube("M53 80 V96 M67 80 V96", p ? "#7a6a50" : "#6a5a48", 6)}</g>` : "";
  const base = p >= 3 ? `<g class="ph-vortex"><ellipse cx="60" cy="108" rx="${32 + p * 3}" ry="8" fill="#1a0e3a" opacity="0.55"/><ellipse cx="60" cy="108" rx="${32 + p * 3}" ry="8" fill="none" stroke="${AB_VIO}" stroke-width="1.6" stroke-dasharray="10 6" class="ph-vd"/></g>` : runeBase(p ? G : AB_GREY);
  const slots = p >= 2 ? [[32, 74], [88, 74]] : [[34, 80]];
  return { cls: `ph${p}`, svg: `${base}<g class="b">${stump}${trunk}${pine}${kelp}${core(60, 97, p >= 3 ? AB_CYAN : G, 2.4)}</g>
    ${p >= 1 && p <= 2 ? abBubbles(p === 2 ? "#c8d0ff" : "#bff4ff") : ""}${p >= 3 ? `<g class="ph-motes">${[[18, 40], [102, 46], [24, 80], [98, 84], [60, 4]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:calc(-${i * 0.6}s / var(--tv, 1))"/>`).join("")}</g>` : ""}
    <g class="al">${B(...slots[0])}</g>${slots[1] ? `<g class="ar">${B(...slots[1])}</g>` : ""}`,
    proj: B(0, 0), throw: slots[1] ? { l: slots[0], r: slots[1], pulse: [60, 97] } : { l: slots[0], pulse: [60, 97] } };
}
TD_MH_FORMS.pimare = [0, 1, 2, 3, 4].map(pmForm);

// ---- Ós de la mel a l'Abisme: d'ós xop a Ós d'aigua (un tardígrad gegant; fases 0–4). El cos es va allargant i fent de
// segments, li ixen més potes (4 → 6 → 8, amb urpes), les orelles es fan menudes i el morro es torna el tub de la boca;
// el pelatge es fa cutícula translúcida. El cau es fa una gruta i l'olla de mel, un pot de llum. Del gris al lila
const OS_E = ["#a8a090", "#7ac8c0", "#8a9cff", "#a07cff", "#b48cff"], OS_F = ["#2a241c", "#1a2a2c", "#1a1c40", "#221246", "#1c0e44"];
function tardOso(x, y, k, p) {
  const E = OS_E[p], F = OS_F[p], len = [0, 2, 6, 10, 14][p], seg = [0, 0, 2, 3, 4][p], legs = [4, 4, 6, 8, 8][p];
  const body = `M${-24 - len} -6 C${-26 - len} -22 -10 -30 6 -28 C18 -27 26 -20 26 -8 L26 0 H${-24 - len} Z`;
  const segs = seg ? tube(Array.from({ length: seg }, (_, i) => { const sx = 18 - (i + 1) * (44 + len) / (seg + 1); return `M${sx.toFixed(1)} -26 Q${(sx - 3).toFixed(1)} -14 ${sx.toFixed(1)} -2`; }).join(" "), E, 1.2, 'opacity="0.7"') : "";
  const xs = Array.from({ length: legs / 2 }, (_, i) => 16 - i * (40 + len) / (legs / 2 - 0.5));
  const claws = p >= 2 ? ` m-2 0 l-2 3 m4 -3 l0 3 m0 -3 l2 3` : "";
  const legA = xs.filter((_, i) => i % 2 === 0).map(x => `M${x.toFixed(1)} -4 V8${claws}`).join(" "), legB = xs.filter((_, i) => i % 2).map(x => `M${(x + 6).toFixed(1)} -4 V8${claws}`).join(" ");
  const ears = p <= 1 ? `<circle cx="24" cy="-34" r="4" fill="${F}" stroke="${E}" stroke-width="2"/><circle cx="36" cy="-34" r="4" fill="${F}" stroke="${E}" stroke-width="2"/>`
    : p === 2 ? `<circle cx="26" cy="-33" r="2.4" fill="${F}" stroke="${E}" stroke-width="1.6"/><circle cx="35" cy="-33" r="2.4" fill="${F}" stroke="${E}" stroke-width="1.6"/>` : "";
  const snout = p <= 1 ? `<ellipse cx="39" cy="-21" rx="5" ry="4" fill="${p ? "#4f8a88" : "#8a7a60"}"/><circle cx="43" cy="-22" r="1.8" fill="#1a0c06"/>`
    : `<path d="M38 -26 C46 -28 50 -24 50 -20 C50 -16 46 -14 38 -16 Z" fill="${F}" stroke="${E}" stroke-width="2"/><circle cx="50" cy="-20" r="${p >= 3 ? 2.6 : 1.8}" fill="${p >= 3 ? AB_CYAN : "#c8d0ff"}"/>
      ${p >= 3 ? tube("M44 -23 L49 -21 M44 -17 L49 -19", AB_CYAN, 0.9) : ""}`;
  const gills = p === 1 || p === 2 ? tube("M20 -26 l3 -2 M18 -22 l3 -2 M16 -18 l3 -2", p === 1 ? "#7ac8c0" : "#8a9cff", 1.1) : "";
  const glow = p >= 3 ? `<path d="${body}" fill="${AB_VIO}" opacity="0.18"/>${tube(`M${-18 - len} -14 Q0 -22 20 -14`, AB_CYAN, 1, 'opacity="0.6" class="ph-veins"')}
    ${p >= 4 ? `<g class="ph-plank">${[-30, -18, -6, 6, 18].map((sx, i) => `<circle cx="${sx}" cy="${-17 + (i % 2) * 4}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:calc(-${i * 0.4}s / var(--tv, 1))"/>`).join("")}</g>
      <path d="${body}" fill="none" stroke="${AB_CYAN}" stroke-width="5" opacity="0.18"/>` : ""}` : "";
  return `<g transform="translate(${x} ${y}) scale(${k})">
    <path d="${body}" fill="${F}" opacity="${p >= 3 ? 0.85 : 1}"/>${glow}${tube(`M${-24 - len} -6 C${-26 - len} -22 -10 -30 6 -28 C18 -27 26 -20 26 -8`, E, 2.6)}${segs}
    <g class="os-legs"><g class="legs-a">${tube(legA, E, 3.4)}</g><g class="legs-b">${tube(legB, p ? E : "#8a8070", 3.4)}</g></g>
    <g class="os-head"><circle cx="30" cy="-24" r="${p >= 3 ? 10 : 11}" fill="${F}"/>${tube(`M30 -24 m-${p >= 3 ? 10 : 11} 0 a${p >= 3 ? 10 : 11} ${p >= 3 ? 10 : 11} 0 1 0 ${p >= 3 ? 20 : 22} 0 a${p >= 3 ? 10 : 11} ${p >= 3 ? 10 : 11} 0 1 0 -${p >= 3 ? 20 : 22} 0`, E, 2.4)}
    ${ears}${snout}${gills}</g></g>`;
}
const osDrop = p => (x, y) => `<g><circle cx="${x}" cy="${y}" r="${8 + p}" fill="${p ? OS_E[p] : "#a8a090"}" opacity="0.25"/><path d="M${x} ${y - 7} C${x + 5} ${y - 1} ${x + 6} ${y + 5} ${x} ${y + 6} C${x - 6} ${y + 5} ${x - 5} ${y - 1} ${x} ${y - 7} Z" fill="${p >= 3 ? "#eafdff" : p ? "#d8f0e8" : "#c8b890"}" stroke="${p >= 3 ? AB_VIO : p ? OS_E[p] : "#8a7a60"}" stroke-width="1.8"/></g>`;
function osForm(p) {
  const E = OS_E[p], dark = ["#1a1610", "#12201e", "#121430", "#160c34", "#100828"][p];
  const cave = `<path d="M10 104 C8 70 30 46 58 46 C86 46 104 70 104 104 Z" fill="${dark}"/>${tube("M10 104 C8 70 30 46 58 46 C86 46 104 70 104 104", p ? (p >= 3 ? "#7a4bff" : E) : "#8a7a60", 3)}
    ${p >= 2 ? tube("M22 70 l-6 -6 M30 56 l-4 -8 M86 56 l4 -8 M96 72 l6 -6", p >= 3 ? AB_VIO : E, 1.8) : ""}
    <path d="M34 104 C34 82 46 70 58 70 C70 70 80 82 80 104 Z" fill="#06040a"/>${p >= 3 ? `<path d="M34 104 C34 82 46 70 58 70 C70 70 80 82 80 104 Z" fill="${AB_VIO}" class="ph-soft"/>` : ""}
    ${p >= 4 ? [[24, 92, 8], [92, 70, 6], [18, 80, 5], [70, 52, 5]].map(([x, y, h], i) => `<path d="M${x} ${y} l${h * 0.4} ${-h} l${h * 0.4} ${h} Z" fill="${i % 2 ? AB_CYAN : AB_VIO}" opacity="0.85"/><circle cx="${x + h * 0.4}" cy="${y - h * 0.4}" r="${h}" fill="${AB_CYAN}" opacity="0.15"/>`).join("") : ""}`;
  const pot = p >= 2 ? `<g class="pot"><path d="M88 86 H106 L104 104 H90 Z" fill="${p >= 3 ? "#3a1e8a" : "#2a3a8a"}" opacity="0.85" stroke="${p >= 3 ? AB_CYAN : "#8fb0ff"}" stroke-width="2"/><circle cx="97" cy="95" r="${p >= 3 ? 4 : 3}" fill="${p >= 3 ? AB_CYAN : "#c8d8ff"}"/><circle cx="97" cy="95" r="8" fill="${p >= 3 ? AB_CYAN : "#8fb0ff"}" opacity="0.25" class="ph-lureglow"/><path d="M86 86 H108" stroke="${p >= 3 ? AB_CYAN : "#8fb0ff"}" stroke-width="3"/></g>`
    : `<g class="pot"><path d="M88 86 H106 L104 104 H90 Z" fill="${p ? "#3a5a4a" : "#4a3a20"}" stroke="${p ? "#7ac8c0" : "#a08a50"}" stroke-width="2"/><path d="M86 86 H108" stroke="${p ? "#7ac8c0" : "#a08a50"}" stroke-width="3"/>${p ? abBarnacle(92, 100, 2.2) : ""}</g>`;
  const base = p >= 3 ? `<g class="ph-vortex"><ellipse cx="60" cy="108" rx="${34 + p * 3}" ry="8" fill="#1a0e3a" opacity="0.55"/><ellipse cx="60" cy="108" rx="${34 + p * 3}" ry="8" fill="none" stroke="${AB_VIO}" stroke-width="1.6" stroke-dasharray="10 6" class="ph-vd"/></g>` : runeBase(p ? E : AB_GREY);
  const D = osDrop(p);
  return { cls: `ph${p}`, svg: `${base}<g class="b">${cave}${pot}${core(58, 58, p >= 3 ? AB_CYAN : p ? E : "#a8a090", 2.4)}${p === 1 ? tube("M14 100 C10 92 16 88 12 80", "#4f9a88", 1.8) : ""}</g>
    <g class="walk">${tardOso(42, 98, p >= 4 ? 0.9 : 0.78, p)}</g>${p >= 1 && p <= 2 ? abBubbles("#c8e8f0") : ""}
    ${p >= 3 ? `<g class="ph-motes">${[[14, 40], [104, 44], [22, 84], [100, 80]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:calc(-${i * 0.6}s / var(--tv, 1))"/>`).join("")}</g>` : ""}
    ${p <= 1 ? `<g class="al">${D(82, 66)}</g>` : ""}`,
    proj: D(0, 0), throw: p <= 1 ? { l: [82, 66] } : { c: [58, 80] } };
}
TD_MH_FORMS.os = [0, 1, 2, 3, 4].map(osForm);

// ---- Àguila imperial a l'Abisme: d'àguila xopa a Àguila de mar (la rajada que es diu així; fases 0–4). A la 0 i la 1 és
// l'àguila de sempre posada a la roca amb les ales plegades (grisa i xopa; després amb aletes a les puntes); de la 2 en
// avant ja és una rajada que nada: el bec es fa el morro de la rajada, les ales són aletes llargues que baten, cua de
// fuet; a la 3 i la 4, taques de llum i, a la 4, banyes de manta i la punta de la cua encesa. Del gris al lila
const AG_E = ["#a8a090", "#7ac8c0", "#8a9cff", "#a07cff", "#b48cff"], AG_F = ["#1c1812", "#12201e", "#141838", "#1a0e40", "#140838"];
function agEagle(p) { // l'àguila de la fase 0–1, a partir del dibuix original: recolorida, posada, xopa
  const map = p === 0 ? { [TD_GLOW.gold]: "#a8a090", "#ffd27a": "#c8c0a8", "#ffc23f": "#b0a888", "#c8963a": "#8a8270", "#e8c060": "#a8a090", "#a87a30": "#7a7466", [GB]: "#6a6458", [GMH]: AB_GREY, "#8a5a28": "#5a564c", "#4a2e14": "#2e2a24" }
    : { [TD_GLOW.gold]: "#7ac8c0", "#ffd27a": "#bfeee8", "#ffc23f": "#8fd8d0", "#c8963a": "#5aa8a0", "#e8c060": "#7ac8c0", "#a87a30": "#4f8a88", [GB]: "#4f7a70", [GMH]: "#4fd8c8", "#8a5a28": "#3a6a66", "#4a2e14": "#1e3a38" };
  let svg = TD_ART.aguila.svg;
  for (const [a, b] of Object.entries(map)) svg = svg.split(a).join(b);
  svg = svg.replace('<g class="fly">', '<g class="fly landed">').replace(/<g class="sparks">[\s\S]*$/, "");
  const extra = p === 0 ? tube("M30 60 l0 6 M44 64 l0 5 M70 62 l0 6", "#8fb8c8", 1.2, 'opacity="0.7"')
    : `${tube("M98 2 C104 6 106 12 102 16 M102 6 C108 10 110 16 106 20", "#4fd8c8", 1.6)}${abBarnacle(46, 104, 2.4)}${abKelp(84, 22, "#4f9a88", 0.3)}`;
  return svg + extra + (p ? abBubbles("#c8e8f0") : "");
}
const agSpine = p => `<path d="M-12 0 Q-2 -5 12 0 Q-2 5 -12 0 Z" fill="${p >= 3 ? "#eafdff" : "#dfe4ff"}" stroke="${AG_E[p]}" stroke-width="1.4"/>${p >= 4 ? `<circle r="7" fill="${AB_CYAN}" opacity="0.3"/>` : ""}<path d="M-11 0 H12" stroke="${p >= 3 ? AB_VIO : "#5a6aa8"}" stroke-width="1.2"/>`;
function agRay(p) {
  const E = AG_E[p], F = AG_F[p], spots = p >= 3 ? (p >= 4 ? AB_CYAN : "#c8b8ff") : null;
  const dots = (pts, r) => spots ? pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 2 && p >= 4 ? AB_VIO : spots}" opacity="0.9"/>`).join("") : "";
  const far = `<g class="wing wfar"><path d="M56 50 C62 38 76 26 100 14 C96 28 88 42 76 54 Z" fill="${F}" stroke="${E}" stroke-width="1.6" stroke-linejoin="round" opacity="0.85"/>
    <g class="ar"><path d="M100 14 L106 9" stroke="${E}" stroke-width="2.4" stroke-linecap="round"/></g></g>`;
  const near = `<g class="wing wnear"><path d="M46 54 C52 40 66 22 98 4 C94 22 84 42 72 58 Z" fill="${F}" stroke="${E}" stroke-width="2.2" stroke-linejoin="round"/>
    ${tube("M56 50 C64 40 76 28 92 14 M60 54 C68 44 78 34 90 24", E, 0.8, 'opacity="0.45"')}${dots([[66, 38], [76, 30], [62, 48], [84, 24]], 2)}
    <g class="al"><path d="M98 4 L104 -1" stroke="${E}" stroke-width="2.4" stroke-linecap="round"/></g></g>`;
  const tailEnd = p >= 4 ? `<circle cx="120" cy="66" r="3" fill="${AB_CYAN}"/><circle cx="120" cy="66" r="6" fill="${AB_CYAN}" opacity="0.3"/>` : "";
  const horns = p >= 4 ? tube("M16 50 C10 44 10 40 14 38 M16 58 C10 62 10 66 14 68", AB_VIO, 2) : "";
  return `<g class="fly"><ellipse class="fly-shadow" cx="60" cy="108" rx="34" ry="5" fill="#000" opacity="0.3"/><g class="soar"><g class="b">
    ${far}
    ${tube("M90 58 C100 60 108 62 120 66", E, 1.8)}${tailEnd}
    <path d="M22 54 C26 46 40 44 56 46 C70 47 84 50 92 57 C84 63 70 66 56 66 C40 67 26 62 22 54 Z" fill="${F}" stroke="${E}" stroke-width="2"/>
    ${p >= 3 ? `<path d="M30 54 C40 50 60 50 82 56" fill="none" stroke="${AB_CYAN}" stroke-width="1" opacity="0.6" class="ph-veins"/>` : ""}${dots([[40, 56], [52, 52], [64, 58], [74, 54]], 1.8)}
    <path d="M22 54 C16 52 9 53 7 56 C9 59 16 60 22 58 Z" fill="${p >= 3 ? "#2a1a5a" : "#24305a"}" stroke="${E}" stroke-width="1.4"/>${horns}
    <circle cx="27" cy="51.5" r="2.2" fill="${p >= 3 ? AB_CYAN : "#dfe4ff"}"/><circle cx="27" cy="51.5" r="1" fill="#000"/>
    ${near}${core(56, 58, p >= 3 ? AB_CYAN : E, 1.6)}</g></g></g>
    ${p >= 3 ? `<g class="ph-motes">${[[14, 30], [106, 40], [22, 88], [100, 92]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:calc(-${i * 0.6}s / var(--tv, 1))"/>`).join("")}</g>` : abBubbles("#c8d0ff")}`;
}
function agForm(p) {
  if (p <= 1) return { cls: `ph${p}`, svg: agEagle(p), proj: agSpine(p).replace(/#dfe4ff/g, p ? "#bfeee8" : "#c8c0a8"), throw: TD_ART.aguila.throw };
  const base = p >= 3 ? `<g class="ph-vortex"><ellipse cx="60" cy="108" rx="${34 + p * 3}" ry="8" fill="#1a0e3a" opacity="0.55"/><ellipse cx="60" cy="108" rx="${34 + p * 3}" ry="8" fill="none" stroke="${AB_VIO}" stroke-width="1.6" stroke-dasharray="10 6" class="ph-vd"/></g>` : runeBase(AG_E[p]);
  const rock = `<path d="M40 108 Q42 96 52 93 Q64 90 74 95 Q82 100 80 108 Z" fill="${p >= 3 ? "#1a0e3a" : "#1c2238"}" stroke="${p >= 3 ? "#7a4bff" : AG_E[p]}" stroke-width="2"/>${p >= 3 ? abCoral(70, 96, AB_VIO, 0.5) : abBarnacle(50, 96, 2.4)}`;
  return { cls: `ph${p}`, svg: base + rock + agRay(p), proj: agSpine(p), throw: { l: [104, -1], r: [106, 9] } };
}
TD_MH_FORMS.aguila = [0, 1, 2, 3, 4].map(agForm);

// ---- Brigada forestal a l'Abisme: de bidó apagat a Fumarola negra (una xemeneia hidrotermal; fases 0–4). El bidó de la
// torxa es va cobrint de minerals i creixent fins a ser una xemeneia de roca amb venes de lava; el batefocs cau i al
// seu lloc creixen cucs de tub; la flama passa a brasa, bombolla d'aigua bullent, bombolla de magma lila i, a la 4, una
// bola de fum negre i lava; dalt, el fum negre que no para. Del gris al lila
const BR_E = ["#8a8a80", "#6ab8b0", "#8a8cff", "#a06cff", "#b07cff"];
const brShot = p => (x, y) => p === 0 ? `<g transform="translate(${x} ${y})"><circle r="6" fill="#8a7a60" opacity="0.3"/><circle r="3.4" fill="#b08a60" stroke="#6a5a48" stroke-width="1.2"/></g>`
  : p === 1 ? `<g transform="translate(${x} ${y})"><circle r="9" fill="#6ab8b0" opacity="0.2"/><circle r="5" fill="none" stroke="#bfeee8" stroke-width="1.8"/><circle cx="-1.6" cy="-1.6" r="1.2" fill="#fff"/></g>`
  : p === 2 ? `<g transform="translate(${x} ${y})"><circle r="10" fill="#8a8cff" opacity="0.22"/><circle r="5.6" fill="#2a2a6a" stroke="#c8d0ff" stroke-width="1.8"/><circle cx="-1.8" cy="-1.8" r="1.4" fill="#fff"/></g>`
  : p === 3 ? `<g transform="translate(${x} ${y})"><circle r="11" fill="${AB_VIO}" opacity="0.25"/><path d="M0 -7 C6 -6 8 0 6 5 C3 8 -4 8 -6 4 C-8 -1 -5 -6 0 -7 Z" fill="#3a1478" stroke="${AB_VIO}" stroke-width="2"/>${tube("M-3 -1 L1 2 L4 -1", AB_CYAN, 1)}</g>`
  : `<g transform="translate(${x} ${y})"><circle r="13" fill="${AB_VIO}" opacity="0.25" class="ph-lureglow"/><circle r="7" fill="#08040e" stroke="${AB_VIO}" stroke-width="2"/>
    ${tube("M-4 -2 L0 1 L-1 4 M2 -4 L4 0", AB_CYAN, 1.1)}<circle cx="3" cy="-3" r="2" fill="#16081c" opacity="0.8"/><circle cx="-3" cy="3" r="1.6" fill="#16081c" opacity="0.8"/></g>`;
const brWorm = (x, y, h, c, plume) => `<g class="ph-kelp">${tube(`M${x} ${y} C${x - 2} ${y - h * 0.5} ${x + 2} ${y - h * 0.8} ${x} ${y - h}`, "#d8d0c8", 2.4)}
  <path d="M${x - 5} ${y - h} Q${x} ${y - h - 9} ${x + 5} ${y - h} Q${x} ${y - h + 3} ${x - 5} ${y - h} Z" fill="${plume}" stroke="${c}" stroke-width="1"/></g>`;
// el fum ix de la boca (x, y) i puja: bufades que naixen menudes, s'eixamplen i s'esvaixen, una darrere l'altra
const brSmoke = (x, y, n, c, dark) => `<g class="ph-smoke">${Array.from({ length: n }, (_, i) => `<circle cx="${x + (i % 2 ? 3 : -3)}" cy="${y - 4}" r="${6 + (i % 3) * 1.5}" fill="${dark}" stroke="${c}" stroke-width="1" style="animation-delay:calc(-${(i * 3 / n).toFixed(2)}s / var(--tv, 1))"/>`).join("")}</g>`;
function brForm(p) {
  const E = BR_E[p], S = brShot(p);
  const base = p >= 3 ? `<g class="ph-vortex"><ellipse cx="60" cy="108" rx="${32 + p * 3}" ry="8" fill="#1a0e3a" opacity="0.55"/><ellipse cx="60" cy="108" rx="${32 + p * 3}" ry="8" fill="none" stroke="${AB_VIO}" stroke-width="1.6" stroke-dasharray="10 6" class="ph-vd"/></g>` : runeBase(p ? E : AB_GREY);
  let body;
  if (p <= 1) { // el bidó ajagut (0) o dret i amb percebes (1); el batefocs, a terra
    body = `${tube("M88 106 L34 98", p ? "#5a6a60" : "#6a5a48", 4)}<path d="M14 98 L26 90 L36 100 L24 108 Z" fill="#2a2420" stroke="${p ? "#6ab8b0" : "#8a7a60"}" stroke-width="2"/>
      <g transform="rotate(${p ? 0 : -14} 57 102)">${tube("M40 56 H74 V102 H40 Z", p ? "#4a7a74" : "#7a6a60", 7)}${tube("M44 56 V44 Q57 34 70 44 V56", p ? "#4a7a74" : "#7a6a60", 4)}
      ${tube("M74 64 Q92 62 94 42", p ? "#8ab8b0" : "#8a8070", 4.4)}${tube("M40 72 H74 M40 86 H74", p ? "#8ab8b0" : "#8a8070", 3, 'opacity="0.6"')}
      ${p ? abBarnacle(46, 64) + abBarnacle(68, 96, 2.6) + abBarnacle(50, 90, 2.2) : ""}</g>${p ? abKelp(100, 22, "#4f9a88", 0.3) : ""}`;
  } else if (p === 2) { // el bidó cobert de minerals, que ja és mig xemeneia; dos cucs de tub
    body = `<path d="M36 104 C36 80 38 60 42 50 L72 50 C76 60 78 80 78 104 Z" fill="#14163a"/>${tube("M36 104 C36 80 38 60 42 50 L72 50 C76 60 78 80 78 104", E, 4)}
      ${tube("M40 72 H74 M38 88 H76", "#5a5aa8", 2.6, 'opacity="0.7"')}${tube("M74 64 Q92 62 94 42", "#c8d0ff", 4)}
      ${[[40, 60], [72, 58], [44, 96], [70, 94]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#2a2a6a" stroke="#8a8cff" stroke-width="1"/>`).join("")}
      ${brWorm(24, 104, 26, "#8a8cff", "#c8a0ff")}${brWorm(92, 104, 20, "#8a8cff", "#c8a0ff")}${brSmoke(57, 46, 3, "#8a8cff", "#202044")}`;
  } else { // xemeneia de roca amb venes de lava (3: encara amb la forma del bidó; 4: alta i esquerdada)
    const tall = p >= 4, top = tall ? 26 : 42;
    body = `<path d="M${tall ? 30 : 34} 104 C${tall ? 32 : 36} 80 ${tall ? 40 : 40} 56 ${tall ? 48 : 46} ${top} L${tall ? 68 : 70} ${top} C${tall ? 78 : 76} 56 ${tall ? 86 : 80} 80 ${tall ? 90 : 82} 104 Z" fill="#0c0618"/>
      ${tube(`M${tall ? 30 : 34} 104 C${tall ? 32 : 36} 80 ${tall ? 40 : 40} 56 ${tall ? 48 : 46} ${top} L${tall ? 68 : 70} ${top} C${tall ? 78 : 76} 56 ${tall ? 86 : 80} 80 ${tall ? 90 : 82} 104`, "#7a4bff", 3.4)}
      <g class="ph-veins">${tube(tall ? "M58 30 L54 46 L60 58 L52 74 L58 90 L54 102 M70 50 L76 66 L72 80 M44 66 L40 82 L46 96" : "M58 46 L54 60 L60 72 L54 86 L58 100 M68 60 L72 76", AB_VIO, 1.8)}${tube(tall ? "M58 30 L54 46 L60 58 L52 74" : "M58 46 L54 60", AB_CYAN, 0.9)}</g>
      ${p === 3 ? tube("M74 64 Q92 62 94 42", "#a090ff", 3.6, 'opacity="0.7"') : ""}
      ${brWorm(20, 104, tall ? 34 : 26, AB_VIO, tall ? AB_CYAN : "#c8a0ff")}${brWorm(98, 104, tall ? 28 : 22, AB_VIO, tall ? AB_CYAN : "#c8a0ff")}${tall ? brWorm(28, 106, 20, AB_VIO, "#c8a0ff") + brWorm(92, 106, 18, AB_VIO, AB_CYAN) : ""}
      ${brSmoke(58, top - 4, tall ? 5 : 4, AB_VIO, "#08040e")}
      ${tall ? `<ellipse cx="60" cy="104" rx="32" ry="5" fill="${AB_VIO}" opacity="0.35" class="ph-soft"/>` : ""}`;
  }
  const at = p <= 1 ? [94, 32] : p === 2 ? [94, 34] : p === 3 ? [94, 34] : [58, 14];
  return { cls: `ph${p}`, svg: `${base}<g class="b">${body}${core(57, 94, p >= 3 ? AB_CYAN : p ? E : "#8a7a60", 2.6)}</g>
    ${p >= 1 && p <= 2 ? abBubbles(p === 2 ? "#c8d0ff" : "#bff4ff") : ""}${p >= 3 ? `<g class="ph-motes">${[[14, 40], [104, 46], [20, 84], [102, 80]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:calc(-${i * 0.6}s / var(--tv, 1))"/>`).join("")}</g>` : ""}
    <g class="al flicker">${S(...at)}</g>`, proj: S(0, 0), throw: { l: at } };
}
TD_MH_FORMS.brigada = [0, 1, 2, 3, 4].map(brForm);

// ---- Les Matrícules de Marc a l'Abisme ----
const abBase = p => p >= 3 ? `<g class="ph-vortex"><ellipse cx="60" cy="108" rx="${32 + p * 3}" ry="8" fill="#1a0e3a" opacity="0.55"/><ellipse cx="60" cy="108" rx="${32 + p * 3}" ry="8" fill="none" stroke="${AB_VIO}" stroke-width="1.6" stroke-dasharray="10 6" class="ph-vd"/></g>` : runeBase([AB_GREY, "#6ab8c8", "#8a8cff"][p]);
const abMotes = (pts = [[14, 40], [104, 46], [20, 84], [102, 80]]) => `<g class="ph-motes">${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:calc(-${i * 0.6}s / var(--tv, 1))"/>`).join("")}</g>`;
const PH_E = ["#a8a090", "#6ac8c8", "#8a8cff", "#a07cff", "#b48cff"];
// Màquina de Turing → Nàutil de Turing: la cinta s'enrotlla de fase en fase fins a ser la closca d'un nàutil, amb un 0 o
// un 1 a cada cambra; el capçal es fa tentacles. Llança el 0 i l'1 (a la 0 i la 1, només el 0)
function tuSpiral(cx, cy, R, turns, c, w, cells) {
  const r0 = 3.2, T = turns * Math.PI * 2, b = Math.log(R / r0) / T, pt = th => [cx + r0 * Math.exp(b * th) * Math.cos(th + Math.PI), cy + r0 * Math.exp(b * th) * Math.sin(th + Math.PI) * 0.92];
  const pts = Array.from({ length: 80 }, (_, i) => pt(T * i / 79));
  const path = "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L");
  let septa = "", glyphs = "";
  if (cells) for (let k = 0; k < cells; k++) { const th = T - k * 0.62, [x1, y1] = pt(th), [x0, y0] = pt(th - Math.PI * 2 > 0 ? th - Math.PI * 2 : 0), [mx, my] = pt(th - 0.31), [ix, iy] = pt(Math.max(0, th - 0.31 - Math.PI * 2));
    if (th < 0.6) break;
    septa += `M${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)} `;
    if (th > Math.PI * 1.6) glyphs += `<text x="${((mx + ix) / 2).toFixed(1)}" y="${((my + iy) / 2 + 3).toFixed(1)}" font-size="${Math.min(9, 3 + R * 0.12).toFixed(1)}" font-weight="800" text-anchor="middle" font-family="ui-monospace, monospace" fill="${k % 3 ? "#fff" : AB_CYAN}">${"0110101101"[k % 10]}</text>`; }
  return `<path d="${path} Z" fill="#0c0820" opacity="0.6"/>${tube(path, c, w)}${septa ? tube(septa, c, 1.1, 'opacity="0.8"') : ""}${glyphs}`;
}
function tuForm(p) {
  const E = PH_E[p], G0 = p >= 3 ? AB_CYAN : p ? "#9fe8f0" : "#c8c0a8", G1 = p >= 3 ? AB_VIO : p ? "#c8a0ff" : "#a8a090";
  let body = "";
  if (p <= 1) {
    body = `<g transform="rotate(${p ? 0 : -8} 60 100)"><rect x="38" y="66" width="44" height="34" rx="5" fill="${p ? "#10202a" : "#1a1612"}"/>${tube("M38 66 H82 V100 H38 Z", E, 3)}
      <g transform="translate(52 84)">${tube("M0 0 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M0 -10 V-7 M0 7 V10 M-10 0 H-7 M7 0 H10", p ? "#8ac8c8" : "#8a8070", 2)}</g>
      ${core(70, 84, p ? E : "#8a8070", 2.4)}${tube("M60 66 L54 56 H66 Z", p ? "#bfeee8" : "#b0a890", 2.2)}</g>
      <g class="tape">${p ? tuSpiral(98, 46, 10, 1.1, E, 2, 0) : ""}<path d="M${p ? 18 : 14} ${p ? 40 : 46} H${p ? 90 : 96} ${p ? "" : "L106 60"}" fill="none"/>
      <rect x="14" y="${p ? 40 : 44}" width="${p ? 76 : 80}" height="16" fill="#140c0c" transform="${p ? "" : "rotate(6 54 52)"}"/>${tube(p ? "M14 40 H90 M14 56 H90" : "M14 44 H94 M14 60 H94", E, 2, p ? "" : 'transform="rotate(6 54 52)"')}
      ${[0, 1, 2, 3, 4, 5].map(i => `<text x="${20 + i * 13}" y="${p ? 52 : 56}" font-size="9" font-weight="800" font-family="ui-monospace, monospace" fill="${p ? "#dff" : "#a8a090"}" transform="${p ? "" : "rotate(6 54 52)"}">${"011010"[i]}</text>`).join("")}</g>
      ${p ? abBarnacle(42, 98) + abBarnacle(78, 99, 2.4) + abKelp(104, 20, "#4f9a88", 0.4) : tube("M96 62 C100 72 94 80 98 90", "#6f7f78", 2)}`;
  } else {
    const R = [0, 0, 26, 34, 40][p], cy = p === 2 ? 54 : 58, turns = [0, 0, 1.3, 1.9, 2.4][p];
    const tents = p >= 3 ? [[26, 70, -1], [30, 76, -1], [36, 80, 1], [44, 82, 1], ...(p >= 4 ? [[22, 64, -1], [48, 80, 1]] : [])].map(([x, y, s], i) =>
      `<g class="ph-tent" style="animation-delay:calc(-${i * 0.3}s / var(--tv, 1))">${tube(`M${x} ${y} C${x + s * 4} ${y + 10} ${x - s * 6} ${y + 18} ${x + s * 2} ${y + 26}`, i % 2 ? "#8a5cff" : AB_VIO, 1.8)}<circle cx="${x + s * 2}" cy="${y + 26}" r="1.4" fill="${AB_CYAN}"/></g>`).join("") : "";
    body = (p === 2 ? `<rect x="46" y="80" width="30" height="22" rx="4" fill="#10142e"/>${tube("M46 80 H76 V102 H46 Z", E, 2.4)}${core(68, 92, E, 2)}${tube("M40 82 C38 90 42 94 40 100", "#7a6ad0", 1.6)}` : "")
      + tents + `<g class="ph-shell">${tuSpiral(62, cy, R, turns, p >= 3 ? AB_VIO : E, p >= 4 ? 3.2 : 2.6, p >= 3 ? 12 : 8)}</g>`
      + (p >= 3 ? `<path d="M${62 - R} ${cy - 6} C${54 - R} ${cy + 2} ${56 - R} ${cy + 14} ${64 - R} ${cy + 18}" fill="${AB_VIO}" opacity="0.35" stroke="${AB_VIO}" stroke-width="1.4"/>` : "")
      + (p >= 4 ? `<path d="${["M", 62 - R * 0.95, cy - R * 0.4, "C", 62 - R * 0.6, cy - R * 1.05, 62 + R * 0.6, cy - R * 1.05, 62 + R * 0.95, cy - R * 0.2].join(" ")}" fill="none" stroke="${AB_CYAN}" stroke-width="1.4" opacity="0.6" class="ph-veins"/>` : "");
  }
  const at = p <= 1 ? [[20, 26], null] : [[20, 20], [100, 20]];
  return { cls: `ph${p}`, svg: `${abBase(p)}<g class="b">${body}</g>${p >= 1 && p <= 2 ? abBubbles(p === 2 ? "#c8d0ff" : "#bff4ff") : ""}${p >= 3 ? abMotes() : ""}
    <g class="al">${glif(...at[0], "0", G0, 22)}</g>${at[1] ? `<g class="ar">${glif(...at[1], "1", G1, 22)}</g>` : ""}`,
    proj: glif(0, 0, "0", G0, 22), projR: glif(0, 0, "1", G1, 22), throw: at[1] ? { l: at[0], r: at[1] } : { l: at[0] } };
}
TD_MH_FORMS.turing = [0, 1, 2, 3, 4].map(tuForm);
// Matriu inversa → Petxina inversa: els dos claudàtors es corben de fase en fase fins a ser les valves d'una cloïssa
// gegant (amb costelles), i la perla del mig és el determinant. Llança les valves (a la 0 i la 1, només una)
const mtValve = (k, side, c, fill) => { // side -1: la de l'esquerra (centrada en 0,0 per al tir)
  const s = side, path = k === 0 ? `M${6 * -s} -30 H${-2 * -s} V30 H${6 * -s}` : `M${6 * -s} ${-30 - 4 * k} C${(-6 - 10 * k) * -s} ${-22 + 6 * k} ${(-6 - 10 * k) * -s} ${22 - 6 * k} ${6 * -s} ${30 + 4 * k}`;
  const ribs = fill ? tube(Array.from({ length: 5 }, (_, i) => { const y = -22 + i * 11; return `M${6 * -s} ${(y * 0.3).toFixed(1)} L${(-10 * k) * -s + (Math.abs(y) > 15 ? 4 * -s : 0)} ${y}`; }).join(" "), c, 1, 'opacity="0.6"') : "";
  return `${fill ? `<path d="${path} Z" fill="${fill}" opacity="0.75"/>` : ""}${tube(path, c, 4)}${ribs}`;
};
function mtForm(p) {
  const k = [0, 0.25, 0.55, 0.85, 1][p], E = p ? PH_E[p] : "#a8a090", fill = p >= 3 ? (p >= 4 ? "#2a1060" : "#221050") : null;
  const ent = p >= 3 ? "" : [[48, 52, "a"], [72, 52, "b"], [48, 76, "c"], [72, 76, "d"]].map(([x, y, t]) => glif(x, y, t, p ? "#dff" : "#a8a090", 14)).join("");
  const pearl = p >= 3 ? `<circle cx="60" cy="64" r="${p >= 4 ? 13 : 10}" fill="${AB_VIO}" opacity="0.25" class="ph-lureglow"/><circle cx="60" cy="64" r="${p >= 4 ? 9 : 7}" fill="#eef0ff" stroke="${p >= 4 ? AB_CYAN : AB_VIO}" stroke-width="2"/>
    <circle cx="57" cy="61" r="2.4" fill="#fff"/>${glif(60, 64, "-1", p >= 4 ? "#6a3acc" : "#5a3aa8", 8)}` : "";
  const mantle = p >= 4 ? `<g class="ph-tent">${tube("M40 92 C46 98 52 94 56 100 C60 94 66 98 70 92 C74 98 78 96 82 92", AB_VIO, 1.6)}</g>` : "";
  const extras = p === 1 || p === 2 ? abBarnacle(30, 96, 2.4) + abBarnacle(90, 34, 2.2) + (p === 1 ? abKelp(16, 22, "#4f9a88", 0.2) : "") : "";
  const tilt = p === 0 ? 'transform="rotate(-10 60 64)"' : "";
  const L = mtValve(k, -1, E, fill), R = mtValve(k, 1, E, fill);
  return { cls: `ph${p}`, svg: `${abBase(p)}<g class="b" ${tilt}>${ent}${pearl}${mantle}${p <= 2 ? glif(92, 26, "-1", p ? E : "#8a8070", 14) : ""}${core(60, 100, p >= 3 ? AB_CYAN : E, 2.4)}${extras}</g>
    ${p >= 1 && p <= 2 ? abBubbles(p === 2 ? "#c8d0ff" : "#bff4ff") : ""}${p >= 3 ? abMotes() : ""}
    <g class="al"><g transform="translate(34 64)${p === 0 ? " rotate(-10)" : ""}">${L}</g></g>${p >= 2 ? `<g class="ar"><g transform="translate(86 64)">${R}</g></g>` : `<g transform="translate(86 ${p ? 64 : 74}) rotate(${p ? 0 : 50})" opacity="${p ? 0.5 : 0.4}">${R}</g>`}`,
    proj: L, projR: R, throw: p >= 2 ? { l: [34, 64], r: [86, 64] } : { l: [34, 64] } };
}
TD_MH_FORMS.matriu = [0, 1, 2, 3, 4].map(mtForm);
// Màquina virtual → Escafandre virtual: el monitor s'arredoneix de fase en fase fins a ser el casc d'un bus, amb un ull
// de bou dins d'un altre (i dins, un altre); la roda dentada es fa la vàlvula de l'aire. Llança els claudàtors < >
function vmForm(p) {
  const E = PH_E[p], k = [0, 0.15, 0.45, 0.8, 1][p], w = 56 - 2 * k, h = 44 + 10 * k, rx = 5 + 22 * k, x = 60 - w / 2, y = 62 - h / 2 - 4 * k;
  const frame = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${p >= 3 ? "#0e0830" : p ? "#0c1a24" : "#141210"}"/>${tube(`M${x + rx} ${y} H${x + w - rx} A${rx} ${rx} 0 0 1 ${x + w} ${y + rx} V${y + h - rx} A${rx} ${rx} 0 0 1 ${x + w - rx} ${y + h} H${x + rx} A${rx} ${rx} 0 0 1 ${x} ${y + h - rx} V${y + rx} A${rx} ${rx} 0 0 1 ${x + rx} ${y} Z`, p ? E : "#8a8070", 3.4)}`;
  const bolts = p >= 2 ? Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return `<circle cx="${(60 + Math.cos(a) * (w / 2 - 4)).toFixed(1)}" cy="${(y + h / 2 + Math.sin(a) * (h / 2 - 4)).toFixed(1)}" r="1.8" fill="${p >= 3 ? AB_CYAN : "#c8d0ff"}"/>`; }).join("") : "";
  const cy = y + h / 2, lv = p >= 4 ? 3 : 2;
  const inner = Array.from({ length: lv }, (_, i) => { const s = [0.58, 0.34, 0.16][i], iw = w * s, ih = h * s, irx = Math.min(iw, ih) / 2 * k + 2 * (1 - k);
    const c = p === 0 ? (i ? "#6f7f78" : "#8a8070") : p >= 3 ? (i % 2 ? AB_CYAN : AB_VIO) : i ? "#dff" : E;
    return `<rect x="${(60 - iw / 2).toFixed(1)}" y="${(cy - ih / 2).toFixed(1)}" width="${iw.toFixed(1)}" height="${ih.toFixed(1)}" rx="${irx.toFixed(1)}" fill="none" stroke="${c}" stroke-width="${2 - i * 0.4}"${p >= 3 ? ' class="ph-veins"' : ""} style="animation-delay:calc(-${i * 0.4}s / var(--tv, 1))"/>`; }).join("");
  const crack = p === 0 ? `<path d="M40 46 L50 58 L46 66 L56 74" fill="none" stroke="#05090a" stroke-width="1.8"/>` : "";
  const neck = p >= 3 ? `<path d="M40 ${y + h - 2} Q60 ${y + h + 12} 80 ${y + h - 2} L84 100 H36 Z" fill="${p >= 4 ? "#1a0e40" : "#160c36"}" stroke="${E}" stroke-width="2.4"/>${tube("M40 100 H80", AB_VIO, 2)}`
    : tube("M60 84 V96 M48 98 H72", p ? E : "#8a8070", 3);
  const hose = p >= 3 ? `${tube(`M84 ${cy} C100 ${cy - 4} 104 ${cy + 20} 98 ${cy + 34}`, "#6a4bd8", 3)}${p >= 4 ? abBubbles("#c8f8ff") : ""}` : "";
  const valve = p >= 3 ? `<g class="gear" style="transform-box:fill-box;transform-origin:center"><circle cx="60" cy="${y - 8}" r="7" fill="none" stroke="${AB_VIO}" stroke-width="2.4"/>${tube(`M53 ${y - 8} H67 M60 ${y - 15} V${y - 1}`, AB_VIO, 1.6)}</g>${tube(`M60 ${y - 1} V${y + 1}`, AB_VIO, 2)}`
    : `<g class="${p ? "gear" : ""}" style="transform-box:fill-box;transform-origin:center"><circle cx="60" cy="29" r="8" fill="none" stroke="${p ? E : "#8a8070"}" stroke-width="4.4" stroke-dasharray="3 2.2"/><circle cx="60" cy="29" r="4.4" fill="none" stroke="#fff" stroke-width="1.6"/></g>`;
  const extras = p === 1 || p === 2 ? abBarnacle(34, 86, 2.4) + abBarnacle(84, 44, 2.2) + (p === 1 ? abKelp(16, 24, "#4f9a88", 0.3) : "") : "";
  const C = p >= 3 ? (p >= 4 ? AB_CYAN : AB_VIO) : p ? E : "#8a8070";
  const lb = tube("M24 50 L14 62 L24 74", C, 4.5), rb = tube("M96 50 L106 62 L96 74", C, 4.5);
  return { cls: `ph${p}`, svg: `${abBase(p)}<g class="b"${p === 0 ? ' transform="rotate(6 60 98)"' : ""}>${hose}${neck}${frame}${bolts}${inner}${crack}${valve}${core(60, cy, p >= 3 ? AB_CYAN : C, 2.2)}${extras}</g>
    ${p >= 1 && p <= 2 ? abBubbles(p === 2 ? "#c8d0ff" : "#bff4ff") : ""}${p >= 3 ? abMotes() : ""}
    <g class="al">${lb}</g>${p >= 2 ? `<g class="ar">${rb}</g>` : `<g opacity="0.35">${rb}</g>`}`,
    proj: tube("M4 -12 L-6 0 L4 12", C, 4.5), projR: tube("M-4 -12 L6 0 L-4 12", C, 4.5), throw: p >= 2 ? { l: [19, 62], r: [101, 62] } : { l: [19, 62] } };
}
TD_MH_FORMS.vm = [0, 1, 2, 3, 4].map(vmForm);
// Sumatori Σ → Eriçó Σ: al voltant de la Σ creix de fase en fase un eriçó de mar (cada vegada més punxes, més llargues i
// amb la punta encesa); els + que llança són punxes. La Σ (.sig) creix colp a colp com sempre
function smForm(p) {
  const E = PH_E[p], n = [0, 6, 12, 16, 24][p], L = [0, 6, 9, 14, 20][p], sc = p >= 4 ? AB_CYAN : p >= 3 ? AB_VIO : p ? E : "#8a8070";
  const body = p >= 2 ? `<circle cx="60" cy="60" r="${26 + p}" fill="${p >= 3 ? "#160a3a" : "#121838"}" opacity="0.85"/>` : "";
  const spines = n ? `<g class="ph-spines">${Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2 + 0.1, r0 = 26 + p, r1 = r0 + L * (i % 2 ? 0.75 : 1);
    return `<path d="M${(60 + Math.cos(a) * r0).toFixed(1)} ${(60 + Math.sin(a) * r0).toFixed(1)} L${(60 + Math.cos(a) * r1).toFixed(1)} ${(60 + Math.sin(a) * r1).toFixed(1)}" stroke="${i % 2 ? sc : E}" stroke-width="${p >= 4 ? 2.4 : 2}" stroke-linecap="round"/>${p >= 4 && i % 2 === 0 ? `<circle cx="${(60 + Math.cos(a) * r1).toFixed(1)}" cy="${(60 + Math.sin(a) * r1).toFixed(1)}" r="1.6" fill="${AB_CYAN}"/>` : ""}`; }).join("")}</g>` : "";
  const ring = `<circle cx="60" cy="60" r="${26 + p}" fill="none" stroke="${p ? E : "#8a8070"}" stroke-width="1.6" stroke-dasharray="${p >= 3 ? "none" : "4 6"}" opacity="0.8"/>`;
  const stand = p >= 3 ? "" : tube("M60 86 V104 M48 104 H72", p ? E : "#8a8070", 5);
  const sigC = p >= 4 ? AB_CYAN : p >= 3 ? "#c58cff" : p === 2 ? "#9a8cff" : p ? "#6ac8c8" : "#a8a090";
  const plus = tube("M0 -7 V7 M-7 0 H7", sc, 3.4);
  const extras = p === 1 || p === 2 ? abBarnacle(48, 102, 2.4) + abBarnacle(76, 100, 2.2) + (p === 1 ? abKelp(100, 22, "#4f9a88", 0.3) : "") : "";
  return { cls: `ph${p}`, svg: `${abBase(p)}<g class="b">${stand}${body}${spines}${ring}${core(60, p >= 3 ? 60 : 92, p >= 3 ? AB_CYAN : sc, 3)}${extras}</g>
    <g class="sig"${p === 0 ? ' style="opacity:0.7"' : ""}>${tube("M44 38 H76 V46 M44 38 L62 60 L44 82 H76 V74", sigC, 7)}</g>
    ${p >= 1 && p <= 2 ? abBubbles(p === 2 ? "#c8d0ff" : "#bff4ff") : ""}${p >= 3 ? abMotes() : ""}
    <g class="al"><g transform="translate(${p >= 3 ? 14 : 24} ${p >= 3 ? 24 : 40})">${plus}</g></g>${p >= 2 ? `<g class="ar"><g transform="translate(${p >= 3 ? 106 : 96} ${p >= 3 ? 24 : 40})">${plus}</g></g>` : ""}`,
    proj: plus, throw: p >= 2 ? { l: p >= 3 ? [14, 24] : [24, 40], r: p >= 3 ? [106, 24] : [96, 40] } : { l: [24, 40] } };
}
TD_MH_FORMS.sumatori = [0, 1, 2, 3, 4].map(smForm);
// Codi Spaghetti → Codi Sifonòfor: els fideus es tornen, de fase en fase, cadenes de campanetes de medusa (una colònia
// de sifonòfor) amb el flotador a dalt; la forquilla cau i desapareix. Llança els caps dels fideus (de la 2, amb campaneta)
const spNoodleA = "M30 92 C18 70 50 62 40 48 C30 34 62 30 66 44 C70 58 96 50 88 70 C80 90 52 70 46 86 C42 98 70 104 82 92";
const spNoodleB = "M36 80 C48 66 70 80 74 62 C78 44 52 46 56 60 C60 74 88 82 84 98";
const spBells = (pts, c, k = 1) => pts.map(([x, y], i) => `<g class="ph-bell" style="animation-delay:calc(-${(i * 0.3).toFixed(1)}s / var(--tv, 1))"><path d="M${x - 4 * k} ${y + 2 * k} C${x - 4 * k} ${y - 4 * k} ${x + 4 * k} ${y - 4 * k} ${x + 4 * k} ${y + 2 * k} Z" fill="${c}" opacity="0.55" stroke="${c}" stroke-width="1"/>${tube(`M${x - 2 * k} ${y + 2 * k} q-1 ${4 * k} 0 ${7 * k} M${x + 2 * k} ${y + 2 * k} q1 ${4 * k} 0 ${7 * k}`, c, 0.8)}</g>`).join("");
const spHead = (p, c) => p >= 2 ? `${tube("M-13 6 C-9 -3 -3 9 1 0 C5 -9 10 3 13 -6", c, 3)}<path d="M9 -10 C9 -16 17 -16 17 -10 Z" fill="${c}" opacity="0.7" stroke="${c}" stroke-width="1"/>` : tube("M-13 6 C-9 -3 -3 9 1 0 C5 -9 10 3 13 -6", c, 3);
function spForm(p) {
  const E = PH_E[p], cA = p ? (p >= 3 ? AB_VIO : E) : "#a8a090", cB = p ? (p >= 3 ? AB_CYAN : "#c8d0ff") : "#8a8070";
  const bellsA = [[40, 48], [66, 44], [88, 70], [46, 86], [30, 80], [58, 36]], bellsB = [[74, 62], [56, 60], [84, 92], [48, 70]];
  let body;
  if (p <= 1) body = `<g transform="translate(0 ${p ? 0 : 10}) scale(1 ${p ? 1 : 0.8})" transform-origin="60 104">${tube(spNoodleA, cA, 4)}${tube(spNoodleB, p ? "#7ac8c8" : "#7a7466", 3, 'opacity="0.9"')}</g>
    ${glyphText(30, 60, 9, "if", p ? "#bfeee8" : "#8a8070")}${glyphText(92, 84, 9, "else", p ? "#bfeee8" : "#8a8070")}
    ${p ? abBarnacle(70, 100, 2.2) + abKelp(102, 20, "#4f9a88", 0.4) : tube("M84 106 L104 100 M100 98 L106 96 M101 101 L107 99", "#7a7466", 2)}`;
  else if (p === 2) body = `${tube(spNoodleA, cA, 3.4)}${tube(spNoodleB, cB, 2.6, 'opacity="0.9"')}${spBells(bellsA.slice(0, 4), cA, 0.9)}${spBells(bellsB.slice(0, 2), cB, 0.8)}
    ${glyphText(30, 60, 9, "if", "#c8d0ff")}${glyphText(92, 84, 9, "else", "#c8d0ff")}`;
  else {
    const fl = p >= 4 ? 9 : 6;
    body = `<g class="ph-float"><ellipse cx="62" cy="${p >= 4 ? 18 : 24}" rx="${fl * 1.4}" ry="${fl}" fill="${AB_VIO}" opacity="0.45" stroke="${AB_CYAN}" stroke-width="1.6"/>${p >= 4 ? `<path d="M50 16 Q62 2 74 16" fill="none" stroke="${AB_CYAN}" stroke-width="1.4" opacity="0.7"/>` : ""}</g>
      ${tube(`M62 ${p >= 4 ? 26 : 30} C60 34 64 40 66 44`, cA, 2)}${tube(spNoodleA, cA, 2.4)}
      ${tube(spNoodleB, cB, 2, 'opacity="0.85"')}${spBells(bellsA, cA, p >= 4 ? 1.3 : 1.1)}${spBells(bellsB, cB, p >= 4 ? 1.2 : 1)}
      ${p >= 4 ? `<g class="ph-tent">${[[30, 92], [46, 96], [82, 96], [94, 90]].map(([x, y]) => tube(`M${x} ${y} C${x - 3} ${y + 6} ${x + 3} ${y + 10} ${x} ${y + 16}`, AB_VIO, 1.2)).join("")}</g>` : ""}
      ${glyphText(30, 60, 9, "if", AB_CYAN, undefined, 'class="ph-veins"')}${glyphText(92, 84, 9, "else", "#c8b8ff", undefined, 'class="ph-veins"')}${p >= 4 ? glyphText(62, 104, 8, "goto", AB_CYAN) : ""}`;
  }
  const extras = p >= 1 && p <= 2 ? abBubbles(p === 2 ? "#c8d0ff" : "#bff4ff") : p >= 3 ? abMotes() : "";
  const hA = `<g transform="translate(22 32)">${spHead(p, cA)}</g>`, hB = `<g transform="translate(104 58)">${spHead(p, cB)}</g>`;
  return { cls: `ph${p}`, svg: `${abBase(p)}<g class="b">${body}${core(62, 60, p >= 3 ? AB_CYAN : cA, 2.4)}</g>${extras}
    <g class="al">${hA}</g>${p >= 2 ? `<g class="ar">${hB}</g>` : ""}`,
    proj: spHead(p, cA), projR: spHead(p, cB), throw: p >= 2 ? { l: [22, 32], r: [104, 58] } : { l: [22, 32] } };
}
TD_MH_FORMS.spaghetti = [0, 1, 2, 3, 4].map(spForm);

// La cerimònia d'imbuir (tdA2Imbue): entre la gemma que cau i la forma abissal que apareix, cada arma té el seu efecte,
// fet amb les seues coses (coordenades del dibuix, 0–120). Les animacions, a td.css (.ifx-<id>)
const ifxArc = (n, f) => Array.from({ length: n }, (_, i) => f(i, i / n * Math.PI * 2)).join("");
const TD_IMBUE_FX = {
  // el qubit: dues òrbites que giren de pressa al voltant de la gemma i llamps lila
  quantic: `<g class="ifx-a"><ellipse cx="60" cy="62" rx="50" ry="16" fill="none" stroke="#a98bff" stroke-width="3" stroke-dasharray="8 6"/></g><g class="ifx-b"><ellipse cx="60" cy="62" rx="16" ry="50" fill="none" stroke="#5ff0ff" stroke-width="3" stroke-dasharray="8 6"/></g>
    <g class="ifx-c">${tube("M60 62 L30 30 L40 34 L18 10 M60 62 L96 26 L86 32 L108 6 M60 62 L92 98 L82 94 L104 114", "#a98bff", 2)}</g>`,
  // la cinta s'enrotlla en espiral des de fora fins a la gemma, amb 0 i 1
  turing: `<path class="ifx-draw" pathLength="100" d="M110 62 C110 20 20 14 14 60 C10 98 92 106 96 64 C100 32 36 30 34 60 C32 84 80 86 80 62 C80 46 50 46 52 62 C54 72 66 70 64 62" fill="none" stroke="#a98bff" stroke-width="4" stroke-linecap="round"/>
    ${[[110, 50, "0"], [20, 30, "1"], [92, 98, "0"], [38, 40, "1"], [78, 74, "1"]].map(([x, y, t], i) => `<text class="ifx-pop" style="animation-delay:calc(${1.5 + i * 0.12}s / var(--tv, 1))" x="${x}" y="${y}" font-size="12" font-weight="900" fill="#5ff0ff" font-family="ui-monospace, monospace">${t}</text>`).join("")}`,
  // les dues valves es tanquen damunt de la gemma (que fa de perla)
  matriu: `<g class="ifx-l">${tube("M58 18 C18 30 18 94 58 106", "#a98bff", 5)}</g><g class="ifx-r">${tube("M62 18 C102 30 102 94 62 106", "#a98bff", 5)}</g><circle class="ifx-pearl" cx="60" cy="62" r="10" fill="#eafdff"/>`,
  // ulls de bou un dins de l'altre que s'acosten fins a la gemma
  vm: ifxArc(4, i => `<rect class="ifx-zoom" style="animation-delay:calc(${1.4 + i * 0.18}s / var(--tv, 1))" x="${60 - 46}" y="${62 - 46}" width="92" height="92" rx="46" fill="none" stroke="${i % 2 ? "#5ff0ff" : "#a98bff"}" stroke-width="4"/>`),
  // de la gemma ixen les punxes de l'eriçó i la Σ
  sumatori: ifxArc(24, (i, a) => `<path class="ifx-spine" style="animation-delay:calc(${1.5 + (i % 6) * 0.04}s / var(--tv, 1))" d="M${(60 + Math.cos(a) * 12).toFixed(1)} ${(62 + Math.sin(a) * 12).toFixed(1)} L${(60 + Math.cos(a) * 56).toFixed(1)} ${(62 + Math.sin(a) * 56).toFixed(1)}" stroke="${i % 2 ? "#5ff0ff" : "#a98bff"}" stroke-width="3" stroke-linecap="round"/>`)
    + `<text class="ifx-pop" style="animation-delay:calc(1.9s / var(--tv, 1))" x="60" y="74" text-anchor="middle" font-size="34" font-weight="900" fill="#5ff0ff">Σ</text>`,
  // els fideus s'enrotllen a la gemma i en floreixen campanetes
  spaghetti: `<path class="ifx-draw" pathLength="100" d="M10 20 C40 30 30 60 60 62 C90 64 80 96 110 104" fill="none" stroke="#a98bff" stroke-width="4"/><path class="ifx-draw" pathLength="100" d="M110 20 C80 34 92 60 60 62 C28 64 40 96 10 104" fill="none" stroke="#5ff0ff" stroke-width="3"/>
    ${[[30, 40], [86, 38], [34, 88], [90, 86], [60, 30], [60, 96]].map(([x, y], i) => `<path class="ifx-pop" style="animation-delay:calc(${1.9 + i * 0.08}s / var(--tv, 1))" d="M${x - 7} ${y + 3} C${x - 7} ${y - 7} ${x + 7} ${y - 7} ${x + 7} ${y + 3} Z" fill="#a98bff" opacity="0.8"/>`).join("")}`,
  // la gemma puja a la cúpula i en baixa un feix de llum
  dron: `<path class="ifx-beam" d="M48 40 L18 118 H102 L72 40 Z" fill="#5ff0ff" opacity="0.35"/><path class="ifx-draw" pathLength="100" d="M30 46 A30 28 0 0 1 90 46" fill="none" stroke="#a98bff" stroke-width="4"/>`,
  // de la gemma creixen tiges de kelp amb vesícules que s'encenen
  pimare: [24, 44, 60, 76, 96].map((x, i) => `<g class="ifx-grow" style="animation-delay:calc(${1.4 + i * 0.07}s / var(--tv, 1))">${tube(`M${x} 112 C${x - 8} 90 ${x + 8} 70 ${x} ${40 - (i % 2) * 14}`, i % 2 ? "#a98bff" : "#7a4bff", 3)}<circle cx="${x}" cy="${60 - (i % 2) * 10}" r="4" fill="#5ff0ff"/></g>`).join(""),
  // l'ós es fa bola (el «tun»), fa una volta i s'obri
  os: `<g class="ifx-roll"><circle cx="60" cy="62" r="26" fill="#1c0e44" stroke="#b48cff" stroke-width="4"/>${[0, 1, 2, 3].map(i => `<path d="M${40 + i * 11} 44 Q${38 + i * 11} 62 ${40 + i * 11} 80" stroke="#5ff0ff" stroke-width="2" fill="none"/>`).join("")}</g>`,
  // de la gemma ixen fils de micorriza que s'encenen
  xarxa: ifxArc(10, (i, a) => `<path class="ifx-draw" style="animation-delay:calc(${1.4 + (i % 5) * 0.06}s / var(--tv, 1))" pathLength="100" d="M60 62 Q${(60 + Math.cos(a + 0.5) * 30).toFixed(0)} ${(62 + Math.sin(a + 0.5) * 30).toFixed(0)} ${(60 + Math.cos(a) * 56).toFixed(0)} ${(62 + Math.sin(a) * 56).toFixed(0)}" fill="none" stroke="${i % 2 ? "#5ff0ff" : "#a98bff"}" stroke-width="2.4"/><circle class="ifx-pop" style="animation-delay:calc(${1.9 + (i % 5) * 0.06}s / var(--tv, 1))" cx="${(60 + Math.cos(a) * 56).toFixed(0)}" cy="${(62 + Math.sin(a) * 56).toFixed(0)}" r="3.4" fill="#5ff0ff"/>`),
  // l'ombra d'una manta passa per damunt de la gemma
  aguila: `<g class="ifx-glide"><path d="M-40 62 C-20 50 0 20 20 14 C10 40 16 54 30 62 C16 70 10 84 20 110 C0 104 -20 74 -40 62 Z" fill="#2a1060" opacity="0.85" stroke="#a98bff" stroke-width="2.4"/><path d="M30 62 H70" stroke="#a98bff" stroke-width="2"/></g>`,
  // la gemma cau dins de la xemeneia: fum negre que puja i esquerdes de lava
  brigada: `${[0, 1, 2, 3, 4].map(i => `<circle class="ifx-smoke" style="animation-delay:calc(${1.4 + i * 0.1}s / var(--tv, 1))" cx="${60 + (i % 2 ? 6 : -6)}" cy="62" r="${10 + i * 3}" fill="#08040e" stroke="#a98bff" stroke-width="1.6"/>`).join("")}
    <g class="ifx-c">${tube("M60 70 L54 86 L60 98 L52 112 M60 70 L70 88 L64 104", "#5ff0ff", 2)}</g>`,
};

