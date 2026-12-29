// ===== ESTUDI: DIBUIXOS · etiquetes d'element, pergamins i formes de les Matrícules (un tros de js/td/art/: l'ordre dels <script> importa) =====
// Embolcalls
// Icona de l'element al racó de les cartes (equip, triar criatura al combat)
const tdElemDot = id => { const d = TD_DEFENDERS[id], E = TD_ELEMENTS[d.el], F = TD_ELEMENTS[d.el2];
  return F ? `<span class="td-elem-dot dual" style="--ec:${E.color};--ec2:${F.color}" aria-label="${E.name} i ${F.name}">${E.icon}${F.icon}</span>`
    : `<span class="td-elem-dot" style="--ec:${E.color}" aria-label="${E.name}">${E.icon}</span>`; };
// L'element d'una criatura o d'una debilitat, amb la icona i el color
const tdElemTag = (el, el2) => (TD_ELEMENTS[el] ? `<span class="td-elem" style="--ec:${TD_ELEMENTS[el].color}">${TD_ELEMENTS[el].icon} ${TD_ELEMENTS[el].name}</span>` : "") + (el2 ? " " + tdElemTag(el2) : "");
// Dany que es mostra: un número o, si és a l'atzar (codi spaghetti), «de – a»
// Ecoducte: el % de vida que lleva puja amb el dany de la criatura (nivell, estrelles i millores), fins a un 35 %
const tdBridgeTax = dmg => Math.min(TD_DEFENDERS.ecoducte.bridge.maxTax, TD_DEFENDERS.ecoducte.bridge.tax * dmg / TD_DEFENDERS.ecoducte.dmg);
const tdDmgText = (id, dmg) => { const d = TD_DEFENDERS[id], r = d.randDmg;
  if (d.role === "bridge") return `${(tdBridgeTax(dmg) * 100).toFixed(1).replace(".", ",")} % de vida`;
  return r ? `${fmtNum(dmg * r[0])}–${fmtNum(dmg * r[1])}` : fmtNum(dmg); };
function tdCreatureSvg(id, extraClass = "") {
  return tdIdsUnics(`<svg viewBox="-6 -10 132 132" class="tdc tdc-${id} ${TD_ART[id].cls || ""} ${extraClass}" aria-hidden="true" overflow="visible">${TD_ART[id].svg}</svg>`);
}
// Una criatura dibuixada amb una de les seues formes de l'Abisme (TD_MH_FORMS), sense tocar TD_ART
function tdFormSvg(id, p) {
  const f = typeof TD_MH_FORMS !== "undefined" && TD_MH_FORMS[id]?.[p];
  const mt = !f && typeof TD_MH_METRO !== "undefined" && TD_MH_METRO[id]; // (15/12) les de l'Abisme a la Metròpoli
  if (mt) return tdIdsUnics(`<svg viewBox="-6 -10 132 132" class="tdc tdc-${id} ${mt.cls}${p >= 4 ? " neo4" : ""}" aria-hidden="true" overflow="visible">${p >= 4 ? mt.svg : mt.phases[p]}</svg>`);
  if (!f && typeof tdMhGlac === "function" && tdPlanetOf(tdModeOf(id)) === "metropoli") { const A = tdGlacArt(id, p); return tdIdsUnics(`<svg viewBox="-6 -10 132 132" class="tdc tdc-${id} ${A.cls}" aria-hidden="true" overflow="visible">${A.svg}</svg>`); } // (les de la Metròpoli, a la Glacera)
  if (!f && tdForjaForma(id)) { const A = tdForjaArt(id, p); return tdIdsUnics(`<svg viewBox="-6 -10 132 132" class="tdc tdc-${id} ${A.cls}" aria-hidden="true" overflow="visible">${A.svg}</svg>`); } // (les de la Glacera, a la Forja)
  if (!f) return tdCreatureSvg(id);
  return tdIdsUnics(`<svg viewBox="-6 -10 132 132" class="tdc tdc-${id} ${f.cls || ""}" aria-hidden="true" overflow="visible">${f.svg}</svg>`);
}
function tdEnemySvg(id) {
  const R = typeof tdRoom !== "undefined" ? tdRoom : null, abyss = R && TD_ABYSS_ENEMY_ART[R]?.[id]; // a l'Abisme, la pell de cada sala
  const forest = !abyss && R && tdBase(R) === "forestal" && !TD_MODE_BASE[R] && typeof TD_FOREST_ENEMY_ART !== "undefined" && TD_FOREST_ENEMY_ART[id];
  return tdIdsUnics(`<svg viewBox="0 0 100 100" class="tde tde-${id}${forest ? " forest" : ""}${abyss ? " abyss" : ""}" aria-hidden="true" overflow="visible">${abyss || forest || TD_ENEMY_ART[id]}</svg>`);
}

// ---- pergamins de cada camp: cada un és diferent (paper, corrons, cinta i segell amb el símbol del camp)
// Matemàtiques: pergamí morat amb Σ · Programació: paper de terminal verd amb { } · Màquina: plànol blau amb un circuit
// Monts: escorça amb una fulla · Quadern de camp: mapa amb la brúixola · Fauna: paper de riu amb una petjada
const TD_SCROLLS = {
  alg: { paper: "#efe2ff", edge: "#b8a4f0", roll: "#5a43d6", seal: "#7a5cff", glyph: `<text x="0" y="3.6" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">Σ</text>` },
  prg: { paper: "#0f2a1c", edge: "#3fdc8a", roll: "#1f6a45", seal: "#3fdc8a", lines: "#3fdc8a", glyph: `<text x="0" y="3.2" text-anchor="middle" font-size="8" font-weight="800" fill="#0f2a1c">{}</text>` },
  maq: { paper: "#1c4a7a", edge: "#7fe8ff", roll: "#12304f", seal: "#ffc23f", lines: "#7fe8ff", glyph: `<path d="M-3.5 2 L-1 -3 L0.5 0.5 L3.5 -2.5" stroke="#3a2a00" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` },
  mnt: { paper: "#e9dcc0", edge: "#8a6a3a", roll: "#6b4a2b", seal: "#4f9a3a", glyph: `<path d="M0 -4 C3 -2 3 2 0 4 C-3 2 -3 -2 0 -4 Z M0 -3 V4" fill="#bff7a0" stroke="#2f6a2a" stroke-width="0.8"/>` },
  pin: { paper: "#f2e6c4", edge: "#c9a050", roll: "#8a5a2a", seal: "#e0703a", map: true, glyph: `<circle r="3.4" fill="none" stroke="#fff" stroke-width="1"/><path d="M0 -3 L1 0 L0 3 L-1 0 Z" fill="#fff"/>` },
  dad: { paper: "#2a2410", edge: "#f5d04a", roll: "#6a5410", seal: "#f5d04a", lines: "#f5d04a", glyph: `<text x="0" y="3.4" text-anchor="middle" font-size="8.5" font-weight="800" fill="#2a2410">∀</text>` },
  cns: { paper: "#efe4ff", edge: "#a98ad8", roll: "#5a3a8a", seal: "#8a5ad6", glyph: `<path d="M0 0 C-1 -3 -4 -4 -4 -1 C-4 1 -1 1 0 0 C1 1 4 1 4 -1 C4 -4 1 -3 0 0 Z M0 0 C-1 2 -3 3 -2 4 M0 0 C1 2 3 3 2 4" fill="#fff" stroke="#fff" stroke-width="0.5"/>` },
  fau: { paper: "#d8eef0", edge: "#4aa8b0", roll: "#2a6a70", seal: "#2a8a8e", glyph: `<circle cx="0" cy="1.4" r="1.8" fill="#fff"/><circle cx="-2.4" cy="-1.4" r="0.9" fill="#fff"/><circle cx="0" cy="-2.6" r="0.9" fill="#fff"/><circle cx="2.4" cy="-1.4" r="0.9" fill="#fff"/>` },
};
function tdScrollSvg(s, cls = "") {
  const S = TD_SCROLLS[s] || TD_SCROLLS.alg;
  const lines = [6, 10, 14].map(y => `<path d="M8 ${y} H${y === 14 ? 18 : 24}" stroke="${S.lines || S.edge}" stroke-width="1.2" opacity="${S.lines ? 0.9 : 0.6}" stroke-linecap="round"/>`).join("");
  const map = S.map ? `<path d="M7 15 Q12 8 17 12 T25 6" stroke="#c0603a" stroke-width="1" stroke-dasharray="2 1.5" fill="none"/>` : lines;
  return `<svg viewBox="0 0 32 24" class="td-scroll ${cls}" aria-hidden="true">
    <rect x="4" y="3" width="24" height="17" fill="${S.paper}" stroke="${S.edge}" stroke-width="1"/>${map}
    <rect x="1.5" y="1.5" width="4" height="20" rx="2" fill="${S.roll}"/><rect x="26.5" y="1.5" width="4" height="20" rx="2" fill="${S.roll}"/>
    <path d="M22 19 l-1.5 4.5 l2.5 -1.4 l2.5 1.4 l-1.5 -4.5" fill="${S.seal}"/>
    <g transform="translate(23.5 17)"><circle r="4.8" fill="${S.seal}" stroke="#00000044"/>${S.glyph}</g></svg>`;
}

// ---- Matrícula d'Honor (vermelles): fusions i evolució de l'onada 100 (TD_FORGE)
const GMH = "#ff3b4e";
// els dos cristalls de quars que giren en òrbita al voltant del processador (darrere del xip i, a la meitat de davant, damunt)
const QUARTZ = [0, 1].map(i => `<g class="quartz"><circle r="9" fill="${GQ}" opacity="0.25"/><rect x="-3.4" y="-5" width="6.8" height="10" rx="3" fill="#e8fbff" stroke="${GQ}" stroke-width="1.8"/>
  <animateMotion dur="3.2s" begin="-${i * 1.6}s" repeatCount="indefinite" path="M14 74 A46 14 0 1 0 106 74 A46 14 0 1 0 14 74"/></g>`).join("");
Object.assign(TD_ART, {
  // Dron de mostreig: quatre braços amb hèlices (en perspectiva), la brúixola digital al cos i la càmera amb dues lents
  // penjada davall (els flaixos de les lents són el que dispara). Vola: es dibuixa on és (tdbDrone)
  dron: {
    // el cercle de runes es queda al buit (d'ací es millora); el dron (.fly) s'enlaira i va damunt de les distraccions
    svg: `${runeBase(GMH)}<g class="fly"><ellipse class="fly-shadow" cx="60" cy="108" rx="22" ry="5" fill="#000" opacity="0.35"/><g class="b">
    ${tube("M40 46 L20 34 M80 46 L100 34 M42 56 L24 66 M78 56 L96 66", "#d8dde6", 3.4)}
    ${[[20, 32], [100, 32], [24, 64], [96, 64]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="4.5" fill="${GF}" opacity="0.14"/>
      <g class="rotor" style="animation-delay:calc(-${i * 0.05}s / var(--tv, 1))">${tube(`M${x - 16} ${y} H${x + 16}`, GF, 2, 'opacity="0.9"')}</g>${tube(`M${x} ${y} V${y + 4}`, "#d8dde6", 3)}`).join("")}
    <path d="M40 44 Q60 36 80 44 L84 56 Q60 64 36 56 Z" fill="#1a2028"/>${tube("M40 44 Q60 36 80 44 L84 56 Q60 64 36 56 Z", "#e9eef5", 2.6)}
    <ellipse cx="60" cy="47" rx="10" ry="3.6" fill="#2a1a0e"/>${tube("M50 47 A10 3.6 0 1 0 70 47 A10 3.6 0 1 0 50 47", GN, 1.8)}
    <g class="dneedle"><path d="M60 47 L68 46.2 L68 47.8 Z" fill="#ff5a4a"/><path d="M60 47 L52 46.2 L52 47.8 Z" fill="#e9eef5"/></g>
    ${tube("M44 60 L40 74 M76 60 L80 74 M36 74 H46 M74 74 H84", "#d8dde6", 2)}
    ${tube("M60 60 V66", "#d8dde6", 2.6)}<rect x="47" y="66" width="26" height="14" rx="6" fill="#0d2a2c"/>${tube("M53 66 H67 A6 6 0 0 1 73 72 V74 A6 6 0 0 1 67 80 H53 A6 6 0 0 1 47 74 V72 A6 6 0 0 1 53 66 Z", GF, 2.6)}
    ${core(60, 52, GMH, 1.6)}
    <g class="al">${LENT(54, 73)}</g><g class="ar">${LENT(66, 73)}</g></g></g>${sparks(GMH)}`,
    proj: LENT(0, 0), throw: { l: [54, 73], r: [66, 73] },
  },
  // Pi Mare: un pi vell que naix d'un tronc tallat amb els anells de creixement; les arrels ixen de la vora del tronc
  pimare: {
    svg: `${runeBase(GMH)}<g class="b">
    <ellipse cx="60" cy="97" rx="27" ry="8" fill="#3a2410"/>
    <g class="trunkrings">${[27, 20, 13, 7].map((r, i) => tube(`M${60 - r} 97 A${r} ${r * 0.3} 0 1 0 ${60 + r} 97 A${r} ${r * 0.3} 0 1 0 ${60 - r} 97`, i % 2 ? "#ffd9a0" : GM, i ? 1.6 : 2.8, i ? 'opacity="0.85"' : "")).join("")}</g>
    ${tube("M34 100 Q24 104 16 101 M86 100 Q96 104 104 101 M44 104 Q38 110 30 111 M76 104 Q82 110 90 111", GB, 3)}
    ${tube("M53 80 V96 M67 80 V96", GB, 6)}
    <g class="sway">${tube("M60 6 L74 24 H67 L82 42 H73 L90 62 H80 L98 80 H22 L40 62 H30 L47 42 H38 L53 24 H46 Z", GM, 6)}
    ${tube("M50 34 L60 28 L70 34 M44 54 L60 46 L76 54 M38 72 L60 64 L82 72", GM, 2.4, 'opacity="0.7"')}
    ${[[50, 40], [74, 56]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(0.75) translate(${-x} ${-y})">${pinya(x, y)}</g>`).join("")}</g>
    ${core(60, 97, GMH, 2.6)}</g>
    <g class="al">${pinya(32, 74)}</g><g class="ar">${pinya(88, 74)}</g>${sparks(GMH)}`,
    proj: pinya(0, 0), throw: { l: [32, 74], r: [88, 74], pulse: [60, 97] }, // l'anell ix del tronc tallat
  },
  // Processador quàntic: el xip amb les potes, el quars del rellotge en òrbita i el qubit (esfera de Bloch) al centre;
  // dalt, la bola de càrrega de la Tesla (és el que llança)
  quantic: {
    svg: `${runeBase(GMH)}<g class="b">
    ${[0, 1, 2, 3, 4].map(i => tube(`M${40 + i * 10} 48 V42 M${40 + i * 10} 96 V102 M34 ${54 + i * 9} H28 M86 ${54 + i * 9} H92`, "#d8dde6", 2)).join("")}
    <rect x="34" y="48" width="52" height="48" rx="6" fill="#0c1a2a"/>${tube("M40 48 H80 A6 6 0 0 1 86 54 V90 A6 6 0 0 1 80 96 H40 A6 6 0 0 1 34 90 V54 A6 6 0 0 1 40 48 Z", GQ, 3.6)}
    <circle cx="60" cy="72" r="14" fill="none" stroke="#bff4ff" stroke-width="1.6"/><ellipse cx="60" cy="72" rx="14" ry="5" fill="none" stroke="#bff4ff" stroke-width="1.2" stroke-dasharray="3 2"/>
    <g class="qubit">${tube("M60 72 L69 62", GMH, 2.6)}<circle cx="69" cy="62" r="2.6" fill="#fff"/></g>
    <defs><clipPath id="tdq-front"><rect x="0" y="74" width="120" height="40"/></clipPath></defs>
    <g class="orbit"><path class="orbit-back" d="M14 74 A46 14 0 0 1 106 74" fill="none" stroke="${GQ}" stroke-width="2.4" stroke-dasharray="6 5" opacity="0.6"/>${QUARTZ}</g>
    ${core(60, 72, GMH, 2.4)}
    <g class="orbit"><path class="orbit-front" d="M106 74 A46 14 0 0 1 14 74" fill="none" stroke="${GQ}" stroke-width="2.8" stroke-dasharray="6 5"/>
      <g clip-path="url(#tdq-front)">${QUARTZ}</g></g></g>
    <g class="al">${bolaTesla(60, 22)}</g>${sparks(GMH)}`,
    proj: bolaTesla(0, 0), throw: { l: [60, 22] },
  },
  // Codi Spaghetti: el rombe de l'If/else desfet en fideus de codi (if, else, goto), una forquilla que els enrotlla i
  // dos caps de fideu que ixen de l'embolic (és el que llança)
  spaghetti: {
    svg: `${runeBase(GMH)}<g class="b">
    ${tube("M30 92 C18 70 50 62 40 48 C30 34 62 30 66 44 C70 58 96 50 88 70 C80 90 52 70 46 86 C42 98 70 104 82 92", GP, 4, 'class="noodle"')}
    ${tube("M36 80 C48 66 70 80 74 62 C78 44 52 46 56 60 C60 74 88 82 84 98", "#7fd49c", 3, 'opacity="0.9"')}
    ${tube("M44 58 C56 52 62 70 76 64", "#ff8a8a", 2.6, 'opacity="0.9"')}
    ${glyphText(30, 60, 9, "if", GP)}${glyphText(92, 84, 9, "else", "#ff8a8a")}${glyphText(62, 100, 8, "goto", GMH)}
    <g class="fork">${tube("M78 14 L64 58 M74 12 L71 22 M78 13 L75 23 M82 14 L79 24", "#d8dde6", 2.6)}${tube("M58 60 C52 54 72 50 68 60 C64 68 52 64 58 60", GP, 2.4)}</g>
    ${core(62, 60, GMH, 2.6)}</g>
    <g class="al">${tube("M40 48 C34 40 28 46 22 38 C18 32 24 26 20 20", GP, 4)}</g>
    <g class="ar">${tube("M88 70 C96 64 100 72 106 64 C110 58 104 52 108 46", "#7fd49c", 3)}</g>${sparks(GMH)}`,
    proj: tube("M-13 6 C-9 -3 -3 9 1 0 C5 -9 10 3 13 -6", GP, 3), projR: tube("M-13 6 C-9 -3 -3 9 1 0 C5 -9 10 3 13 -6", "#7fd49c", 3), throw: { l: [22, 32], r: [104, 58] },
  },
});

// ---- Acte 2: les cinc formes de cada Matrícula a l'Abisme (fases 0–4, TD_MH_PHASES; tdMhApply les posa a TD_ART)
// 0 apagada (com una comuna: grisa, sense òrbita, animació bàsica) · 1 amb percebes i algues · 2 desperta (torna l'òrbita)
// 3 potenciada (corona de corall i plàncton) · 4 abissal (fusionada amb l'Abisme: pedra fosca, venes de llum, tentacles, esquer)
const AB_GREY = "#8fa89a", AB_TEAL = "#4fe3d6", AB_VIO = "#a98bff", AB_CYAN = "#5ff0ff";
const abKelp = (x, h, c = "#4fa07a", dl = 0) => `<g class="ph-kelp" style="animation-delay:calc(-${dl}s / var(--tv, 1))">${tube(`M${x} 110 C${x - 6} ${110 - h * 0.35} ${x + 6} ${110 - h * 0.65} ${x} ${110 - h}`, c, 2.4)}
  <path d="M${x} ${110 - h * 0.45} q-7 -3 -9 -9 q6 1 9 6 Z M${x} ${110 - h * 0.75} q7 -3 9 -9 q-6 1 -9 6 Z" fill="${c}" opacity="0.8"/></g>`;
const abBarnacle = (x, y, r = 3.4) => `<g class="ph-barn"><path d="M${x - r} ${y + r * 0.6} L${x - r * 0.45} ${y - r} L${x + r * 0.45} ${y - r} L${x + r} ${y + r * 0.6} Z" fill="#c9cfc4" stroke="#6f7f78" stroke-width="0.8"/>
  <ellipse cx="${x}" cy="${y - r * 0.9}" rx="${r * 0.42}" ry="${r * 0.22}" fill="#2b3633"/></g>`;
const abBubbles = (c = "#bff4ff") => `<g class="ph-bub">${[[28, 90, 2.2], [94, 84, 1.8], [80, 100, 1.5], [40, 70, 1.4]].map(([x, y, r], i) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="0.9" style="animation-delay:calc(-${i * 0.8}s / var(--tv, 1))"/>`).join("")}</g>`;
const abCoral = (x, y, c = "#ff7a8a", k = 1) => `<g class="ph-coral">${tube(`M${x} ${y} V${y - 12 * k} M${x} ${y - 6 * k} L${x - 7 * k} ${y - 13 * k} M${x} ${y - 9 * k} L${x + 6 * k} ${y - 16 * k} M${x - 7 * k} ${y - 13 * k} L${x - 9 * k} ${y - 18 * k}`, c, 2.2)}
  ${[[x, y - 12 * k], [x - 9 * k, y - 18 * k], [x + 6 * k, y - 16 * k]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.8" fill="#ffe0e4"/>`).join("")}</g>`;
const abPins = (c, w, broken = []) => [0, 1, 2, 3, 4].map(i => {
  const v = i * 10, bent = broken.includes(i);
  return tube(`M${40 + v} 48 V42 M${40 + v} 96 ${bent ? `L${44 + v} 101` : `V102`} M34 ${54 + i * 9} H28 M86 ${54 + i * 9} ${bent ? `L91 ${57 + i * 9}` : "H92"}`, c, w);
}).join("");
// la bola de càrrega de cada fase (és el que llança): apagada, humida, la de la Tesla i l'esquer abissal
const abBall0 = (x, y) => `<g transform="translate(${x} ${y})"><circle r="8" fill="${AB_GREY}" opacity="0.15"/><circle r="4.6" fill="#cfdcd6" stroke="${AB_GREY}" stroke-width="2"/></g>`;
const abBall1 = (x, y) => `<g transform="translate(${x} ${y})"><circle r="10" fill="${AB_TEAL}" opacity="0.18"/><circle r="5.4" fill="#e2fbf6" stroke="#6fd6c2" stroke-width="2.2"/><circle cx="-1.8" cy="-1.8" r="1.3" fill="#fff"/></g>`;
const abLure = (x, y) => `<g transform="translate(${x} ${y})"><circle r="16" fill="${AB_VIO}" opacity="0.18" class="ph-lureglow"/><circle r="10" fill="${AB_CYAN}" opacity="0.25"/>
  <circle r="7" fill="#eafdff" stroke="${AB_VIO}" stroke-width="2.4"/><path d="M-3 -1 Q0 -5 3 -1 Q0 3 -3 -1 Z" fill="${AB_VIO}" opacity="0.7"/>
  ${tube("M8 -3 L12 -7 L11 -2 L16 -5 M-8 3 L-12 6 L-11 1 L-16 4", AB_CYAN, 1.3)}</g>`;
const abBall2 = (x, y) => `<g transform="translate(${x} ${y})"><circle r="13" fill="#7fa0ff" opacity="0.2"/><circle r="6.5" fill="#eef2ff" stroke="#8f9cf0" stroke-width="2.4"/>
  ${tube("M7 -2 L11 -6 L10 -1 L15 -4 M-7 2 L-11 5 L-10 0 L-15 3", "#c8d8ff", 1.4)}</g>`;
const abBall3 = (x, y) => `<g transform="translate(${x} ${y})"><circle r="14" fill="${AB_VIO}" opacity="0.2" class="ph-lureglow"/><circle r="6.8" fill="#f0f0ff" stroke="${AB_VIO}" stroke-width="2.4"/>
  ${tube("M7 -2 L11 -6 L10 -1 L15 -4 M-7 2 L-11 5 L-10 0 L-15 3", AB_CYAN, 1.4)}</g>`;
// tentacles que naixen de les potes (s: cap a on s'enrotllen; k: com de llargs)
const abTents = (list, k = 1) => list.map(([x, y, s], i) => `<g class="ph-tent" style="animation-delay:calc(-${i * 0.35}s / var(--tv, 1))">${tube(`M${x} ${y} C${x + s * 4 * k} ${y + 8 * k} ${x + s * 10 * k} ${y + 8 * k} ${x + s * 8 * k} ${y + 14 * k} C${x + s * 6 * k} ${y + 18 * k} ${x + s * 2 * k} ${y + 16 * k} ${x + s * 4 * k} ${y + 12 * k}`, "#6a4bd8", 2.2)}<circle cx="${x + s * 4 * k}" cy="${y + 12 * k}" r="1.6" fill="${AB_CYAN}"/></g>`).join("");
const abChip = (fill, edge, w) => `<rect x="34" y="48" width="52" height="48" rx="6" fill="${fill}"/>${tube("M40 48 H80 A6 6 0 0 1 86 54 V90 A6 6 0 0 1 80 96 H40 A6 6 0 0 1 34 90 V54 A6 6 0 0 1 40 48 Z", edge, w)}`;
const abBloch = (c, w = 1.4) => `<circle cx="60" cy="72" r="14" fill="none" stroke="${c}" stroke-width="${w}"/><ellipse cx="60" cy="72" rx="14" ry="5" fill="none" stroke="${c}" stroke-width="${w * 0.8}" stroke-dasharray="3 2"/>`;
const abOrbit = (c, id, quartz) => `<defs><clipPath id="${id}"><rect x="0" y="74" width="120" height="40"/></clipPath></defs>
  <g class="orbit"><path d="M14 74 A46 14 0 0 1 106 74" fill="none" stroke="${c}" stroke-width="2.4" stroke-dasharray="6 5" opacity="0.6"/>${quartz}</g>`;
const abOrbitFront = (c, id, quartz) => `<g class="orbit"><path d="M106 74 A46 14 0 0 1 14 74" fill="none" stroke="${c}" stroke-width="2.8" stroke-dasharray="6 5"/><g clip-path="url(#${id})">${quartz}</g></g>`;
const abQuartz = (c, dur = 3.2) => [0, 1].map(i => `<g class="quartz"><circle r="9" fill="${c}" opacity="0.25"/><rect x="-3.4" y="-5" width="6.8" height="10" rx="3" fill="#e8fbff" stroke="${c}" stroke-width="1.8"/>
  <animateMotion dur="${dur}s" begin="-${i * dur / 2}s" repeatCount="indefinite" path="M14 74 A46 14 0 1 0 106 74 A46 14 0 1 0 14 74"/></g>`).join("");
const abPearls = () => [0, 1, 2].map(i => `<g class="pearl"><circle r="8" fill="${i % 2 ? AB_VIO : AB_CYAN}" opacity="0.3"/><circle r="3.6" fill="#f2fbff"/>
  <animateMotion dur="2.6s" begin="-${(i * 2.6 / 3).toFixed(2)}s" repeatCount="indefinite" path="M14 74 A46 14 0 1 0 106 74 A46 14 0 1 0 14 74"/></g>`).join("");
const TD_MH_FORMS = {
  quantic: [
    // De fase en fase el xip va girant cap al rombe de la forma abissal (0°, 9°, 20°, 33°, 45°) i els colors passen del
    // gris verdós al lila; les algues es tornen lila, ixen tentacles, aletes i, a la 3, l'esquer comença a créixer
    // 0 · Per adaptar: el xip apagat i esquerdat, dues potes torçades, el qubit parat cap avall, un quars caigut a terra
    { cls: "ph0", svg: `${runeBase(AB_GREY)}<g class="b">${abPins("#7d8a86", 2, [1, 3])}${abChip("#121a1c", AB_GREY, 2.6)}
      <path d="M48 50 L54 62 L50 70 L58 80" fill="none" stroke="#05090a" stroke-width="1.6"/>${abBloch("#6f7f78", 1.2)}
      ${tube("M60 72 L60 83", "#6f7f78", 2.2)}<circle cx="60" cy="72" r="3" fill="#9aa8a2"/>
      <g transform="translate(24 106) rotate(70)"><rect x="-3.4" y="-5" width="6.8" height="10" rx="3" fill="#b9c4bf" stroke="#6f7f78" stroke-width="1.4"/></g></g>
      <g class="al">${abBall0(60, 30)}</g>`, proj: abBall0(0, 0), throw: { l: [60, 30] } },
    // 1 · Adaptant-se: comença a girar; percebes, algues que naixen al peu (encara verdes), bombolles, el circuit brilla
    // fluix amb un toc lila i un quars torna a girar (lent); la bola de càrrega, humida
    { cls: "ph1", svg: `${runeBase("#8aa8b4")}${abKelp(22, 34, "#4f9a88", 0.6)}${abKelp(100, 26, "#5a8fa0", 1.4)}
      <g class="b">${abOrbit("#8fb4d0", "tdq1-front", abQuartz("#8fb4d0", 6).split("</g>")[0] + "</g>")}
      <g transform="rotate(9 60 72)">${abPins("#93a8b0", 2, [3])}${abChip("#0f1a24", "#93b4c8", 3)}
      ${abBloch("#b0c8e8", 1.3)}<g class="qubit">${tube("M60 72 L66 80", "#b0c8e8", 2.4)}</g>${core(60, 72, "#9ab0ff", 2)}
      ${abBarnacle(38, 52)}${abBarnacle(83, 54, 2.8)}${abBarnacle(80, 93)}${abBarnacle(44, 94, 2.6)}
      ${tube("M34 82 C40 86 36 92 42 96", "#5a8fa0", 1.6)}</g></g>${abBubbles("#c8d8ff")}
      <g class="al">${abBall1(60, 26)}</g>`, proj: abBall1(0, 0), throw: { l: [60, 26] } },
    // 2 · Despertada: més girat, el contorn ja blau-lila, l'òrbita sencera amb els quarsos, el qubit gira; les algues lila
    // i dos tentacles curts que naixen de les potes de baix
    { cls: "ph2", svg: `${runeBase("#8f9cf0")}${abKelp(20, 24, "#7a6ad0", 0.4)}
      <g class="b">${abOrbit("#7fa0ff", "tdq2-front", abQuartz("#7fa0ff"))}
      <g transform="rotate(20 60 72)">${abPins("#c8d0f0", 2)}${abChip("#0d1430", "#8fb0f0", 3.4)}
      ${abTents([[48, 98, -1], [72, 98, 1]], 0.7)}
      ${abBloch("#c8d8ff", 1.5)}<g class="qubit">${tube("M60 72 L69 62", "#9a8cff", 2.6)}<circle cx="69" cy="62" r="2.6" fill="#fff"/></g>
      ${core(60, 72, "#9a8cff", 2.3)}${abBarnacle(82, 93)}</g>${abOrbitFront("#7fa0ff", "tdq2-front", abQuartz("#7fa0ff"))}</g>${abBubbles("#c8d8ff")}
      <g class="al">${abBall2(60, 22)}</g>`, proj: abBall2(0, 0), throw: { l: [60, 22] } },
    // 3 · Potenciada: quasi un rombe; contorn lila amb venes cian que ja s'encenen, corall lila, quatre tentacles, aletes
    // petites, perles de plàncton a l'òrbita, el remolí comença a la base i la bola penja d'una tija curta
    { cls: "ph3", svg: `<g class="ph-vortex"><ellipse cx="60" cy="108" rx="36" ry="8" fill="#140c30" opacity="0.5"/>
        <ellipse cx="60" cy="108" rx="36" ry="8" fill="none" stroke="#9a8cff" stroke-width="1.6" stroke-dasharray="10 6" class="ph-vd"/></g>
      <g class="b">
      <g class="ph-fin" opacity="0.6"><path d="M32 74 C20 66 14 78 10 74 C15 84 23 86 33 82 Z" fill="${AB_VIO}" opacity="0.3" stroke="${AB_VIO}" stroke-width="1"/>
        <path d="M88 74 C100 66 106 78 110 74 C105 84 97 86 87 82 Z" fill="${AB_VIO}" opacity="0.3" stroke="${AB_VIO}" stroke-width="1"/></g>
      ${abOrbit("#9a8cff", "tdq3-front", abQuartz("#9a8cff", 2.6))}
      <g transform="rotate(33 60 72)">${abPins("#c8c0ff", 2)}${abChip("#0c0a26", "#a090ff", 3.6)}
      ${abTents([[44, 98, -1], [52, 100, -1], [68, 100, 1], [76, 98, 1]], 0.85)}
      <g class="ph-veins">${tube("M60 48 V56 M60 96 V88 M34 72 H44 M86 72 H76", AB_CYAN, 1.3)}</g>
      ${abBloch("#c8d8ff", 1.6)}<g class="qubit">${tube("M60 72 L69 62", AB_VIO, 2.6)}<circle cx="69" cy="62" r="2.6" fill="#fff"/></g>
      ${core(60, 72, "#c58cff", 2.4)}${abCoral(42, 50, "#c58cff", 0.8)}${abCoral(78, 50, AB_CYAN, 0.65)}</g>
      ${abOrbitFront("#9a8cff", "tdq3-front", abQuartz("#9a8cff", 2.6))}${tube("M60 42 C60 36 64 34 62 28", "#6a4bd8", 2.2)}</g>
      <g class="ph-plank">${[[22, 50], [100, 44], [92, 98], [28, 98], [60, 112]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.7" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:calc(-${i * 0.5}s / var(--tv, 1))"/>`).join("")}</g>
      <g class="al">${abBall3(62, 20)}</g>`, proj: abBall3(0, 0), throw: { l: [62, 20] } },
    // 4 · Abissal: el xip fet de pedra fosca, girat com un rombe, amb venes de llum lila i cian; huit tentacles-pota que
    // s'enrotllen, aletes translúcides als costats, dues òrbites creuades de perles de plàncton i, dalt, l'esquer
    // (la bola de càrrega penjada d'una tija, com els rapes de les fosses). Remolí fosc a la base
    { cls: "ph4", svg: `<g class="ph-vortex"><ellipse cx="60" cy="108" rx="40" ry="9" fill="#1a0e3a" opacity="0.6"/>
        <ellipse cx="60" cy="108" rx="40" ry="9" fill="none" stroke="${AB_VIO}" stroke-width="1.8" stroke-dasharray="10 6" class="ph-vd"/>
        <ellipse cx="60" cy="108" rx="26" ry="5.6" fill="none" stroke="${AB_CYAN}" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.8" class="ph-vd r"/></g>
      <g class="b">
      <g class="ph-fin"><path d="M30 72 C14 60 8 76 4 70 C10 84 20 88 32 82 Z" fill="${AB_VIO}" opacity="0.35" stroke="${AB_VIO}" stroke-width="1.2"/>
        <path d="M90 72 C106 60 112 76 116 70 C110 84 100 88 88 82 Z" fill="${AB_VIO}" opacity="0.35" stroke="${AB_VIO}" stroke-width="1.2"/></g>
      ${[[44, 94, -1], [52, 98, -1], [68, 98, 1], [76, 94, 1]].map(([x, y, s], i) => `<g class="ph-tent" style="animation-delay:calc(-${i * 0.35}s / var(--tv, 1))">${tube(`M${x} ${y} C${x + s * 4} ${y + 8} ${x + s * 10} ${y + 8} ${x + s * 8} ${y + 14} C${x + s * 6} ${y + 18} ${x + s * 2} ${y + 16} ${x + s * 4} ${y + 12}`, "#6a4bd8", 2.2)}<circle cx="${x + s * 4}" cy="${y + 12}" r="1.6" fill="${AB_CYAN}"/></g>`).join("")}
      ${[[36, 58, -1], [34, 74, -1], [84, 58, 1], [86, 74, 1]].map(([x, y, s], i) => `<g class="ph-tent" style="animation-delay:calc(-${i * 0.5 + 0.2}s / var(--tv, 1))">${tube(`M${x} ${y} C${x + s * 8} ${y - 2} ${x + s * 12} ${y + 6} ${x + s * 9} ${y + 10}`, "#6a4bd8", 2)}<circle cx="${x + s * 9}" cy="${y + 10}" r="1.4" fill="${AB_VIO}"/></g>`).join("")}
      ${abOrbit(AB_VIO, "tdq4-front", abPearls())}
      <path d="M60 40 L92 72 L60 104 L28 72 Z" fill="#0a0718" stroke="#2a1a5a" stroke-width="2"/>${tube("M60 44 L88 72 L60 100 L32 72 Z", AB_VIO, 3)}
      <g class="ph-veins">${tube("M60 44 V56 M60 100 V88 M32 72 H44 M88 72 H76 M46 58 L52 64 M74 58 L68 64 M46 86 L52 80 M74 86 L68 80", AB_CYAN, 1.6)}</g>
      <circle cx="60" cy="72" r="15" fill="#0d1838"/>${abBloch(AB_CYAN, 1.5)}
      <g class="qubit">${tube("M60 72 L69 62", AB_VIO, 2.6)}<circle cx="69" cy="62" r="2.6" fill="#fff"/></g>${core(60, 72, AB_CYAN, 2.6)}
      ${abOrbitFront(AB_CYAN, "tdq4-front", abPearls())}
      ${tube("M60 40 C60 30 70 28 66 16", "#6a4bd8", 2.4)}</g>
      <g class="ph-motes">${[[24, 96], [98, 92], [90, 40], [30, 44], [60, 112]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:calc(-${i * 0.6}s / var(--tv, 1))"/>`).join("")}</g>
      <g class="al">${abLure(66, 12)}</g>`, proj: abLure(0, 0), throw: { l: [66, 12] } },
  ],
};

