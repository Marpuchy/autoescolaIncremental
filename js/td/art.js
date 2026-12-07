// ===== ESTUDI: DIBUIXOS (defensors, distraccions, estudiant) =====
// Estil: símbols d'energia sobre fons fosc (com a «Animation vs. Math»): cada criatura és una construcció feta amb els
// símbols de la seua assignatura, en traços de neó (halo de color + tub de color + nucli blanc), surant damunt d'un cercle
// de runes. Sense ulls ni boques. Les peces menudes (classes `al` / `ar`) són el que dispara: en disparar ixen volant
// com a projectil i es tornen a formar (td.css). Totes: viewBox 0 0 120 120, base a y ≈ 108.
// Projectils (`proj`): dibuix menut centrat en 0,0 (≈ 20×20).

const TD_GLOW = { alg: "#9d8bff", prg: "#3fdc8a", maq: "#5ad8ff", mnt: "#8fd45a", pin: "#e8a64a", fau: "#4fd1c5", dad: "#f5d04a", cns: "#c58cff", gold: "#ffc23f", myth: "#ff5ab0", bad: "#ff5a4a" };

// Traç de neó: halo ample i transparent + tub de color + nucli blanc
function tube(d, c, w = 7, extra = "") {
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}>
    <path d="${d}" stroke="${c}" stroke-width="${w * 2.6}" opacity="0.18"/>
    <path d="${d}" stroke="${c}" stroke-width="${w}"/>
    <path d="${d}" stroke="#fff" stroke-width="${Math.max(1.2, w * 0.32)}" opacity="0.9"/></g>`;
}
// Text-símbol amb el mateix acabat de neó
function glyphText(x, y, size, t, c, font = "ui-monospace, Consolas, monospace", extra = "") {
  const base = `x="${x}" y="${y}" font-size="${size}" font-weight="800" text-anchor="middle" font-family="${font}" ${extra}`;
  return `<text ${base} fill="none" stroke="${c}" stroke-width="${size * 0.22}" opacity="0.2" stroke-linejoin="round">${t}</text>
    <text ${base} fill="#fff" stroke="${c}" stroke-width="${size * 0.07}" paint-order="stroke">${t}</text>`;
}
// Cercle de runes de la base (gira a poc a poc) i nucli d'energia
const runeBase = c => `<g class="rune"><ellipse cx="60" cy="108" rx="34" ry="8" fill="${c}" opacity="0.12"/>
  <ellipse cx="60" cy="108" rx="34" ry="8" fill="none" stroke="${c}" stroke-width="1.6" stroke-dasharray="3 5" opacity="0.8"/>
  <ellipse cx="60" cy="108" rx="24" ry="5.5" fill="none" stroke="${c}" stroke-width="1" opacity="0.5"/></g>`;
const core = (x, y, c, r = 4.5) => `<g class="core"><circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="${c}" opacity="0.25"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/></g>`;
const sparks = c => `<g class="sparks">${[[30, 60], [92, 50], [84, 92], [38, 92]].map(([x, y], i) =>
  `<circle cx="${x}" cy="${y}" r="1.6" fill="${c}" style="animation-delay:${i * 0.4}s"/>`).join("")}</g>`;

const GA = TD_GLOW.alg, GP = TD_GLOW.prg;
const GM = TD_GLOW.mnt, GN = TD_GLOW.pin, GB = "#c98a4a"; // fulla, ambre i fusta
const GQ = TD_GLOW.maq; // blau elèctric
const GF = TD_GLOW.fau; // turquesa de riu
// Peces de la Màquina: la bola de càrrega de la Tesla (amb espurnes) i un electró (e⁻) del condensador
const bolaTesla = (x, y) => `<g transform="translate(${x} ${y})"><circle r="13" fill="${GQ}" opacity="0.2"/><circle r="6.5" fill="#e8fbff" stroke="${GQ}" stroke-width="2.4"/>
  ${tube("M7 -2 L11 -6 L10 -1 L15 -4 M-7 2 L-11 5 L-10 0 L-15 3", "#e8fbff", 1.4)}</g>`;
const electro = (x, y) => `<g transform="translate(${x} ${y})"><circle r="10" fill="${GQ}" opacity="0.22"/><circle r="5" fill="#e8fbff" stroke="${GQ}" stroke-width="2"/>${tube("M-2.4 0 H2.4", GQ, 1.8)}</g>`;
// Ona quadrada del rellotge de CPU (a la cara del cristall)
const ONA_CPU = tube("M40 66 H46 V52 H54 V66 H62 V52 H70 V66 H76", "#e8fbff", 2.6);
// Resistència: el cos (puntes bombades i cintura més estreta) i una banda de color (x al centre, des de y, alta h)
const RES_BODY = "M34 44 C22 44 22 68 34 68 C40 68 42 65 48 65 H72 C78 65 80 68 86 68 C98 68 98 44 86 44 C80 44 78 47 72 47 H48 C42 47 40 44 34 44 Z";
const banda = (x, y, h, c, edge = "#fff") => `<rect x="${x - 3.2}" y="${y}" width="6.4" height="${h}" rx="2" fill="${c}" stroke="${edge}" stroke-width="1" stroke-opacity="0.7"/>`;
// Peces de Fauna (centrades a x, y)
const LENT = (x, y) => `<g><circle cx="${x}" cy="${y}" r="6" fill="#bff7f0" opacity="0.35"/><path d="M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2} Z" fill="#fff"/></g>`;
const HAM = (x, y) => `<g>${tube(`M${x} ${y - 8} V${y + 3} Q${x} ${y + 9} ${x - 6} ${y + 9} Q${x - 11} ${y + 9} ${x - 11} ${y + 3} L${x - 8} ${y + 5}`, "#e8fbff", 2.4)}<circle cx="${x}" cy="${y - 9}" r="2.2" fill="none" stroke="#e8fbff" stroke-width="1.6"/></g>`;
const ABELLA = (x, y) => `<g><ellipse cx="${x - 2}" cy="${y - 6}" rx="5" ry="3.4" fill="#e8fbff" opacity="0.75" transform="rotate(-25 ${x - 2} ${y - 6})"/><ellipse cx="${x + 3}" cy="${y - 6}" rx="5" ry="3.4" fill="#e8fbff" opacity="0.75" transform="rotate(25 ${x + 3} ${y - 6})"/>
  <ellipse cx="${x}" cy="${y}" rx="7.5" ry="5.2" fill="#ffc23f"/><path d="M${x - 2} ${y - 5} v10 M${x + 2.5} ${y - 5} v10" stroke="#1a1204" stroke-width="2"/><circle cx="${x - 6}" cy="${y}" r="2.6" fill="#1a1204"/></g>`;
// Peces del bosc (centrades en x, y): pinya, flama, gla, sàmara, anella de marcatge i fulla
const pinya = (x, y) => `<g><ellipse cx="${x}" cy="${y}" rx="11" ry="13" fill="${GB}" opacity="0.2"/><ellipse cx="${x}" cy="${y}" rx="5.6" ry="8" fill="#5a3412" stroke="${GB}" stroke-width="2.2"/>
  <path d="M${x - 5} ${y - 3} L${x} ${y + 1} L${x + 5} ${y - 3} M${x - 5} ${y + 2} L${x} ${y + 6} L${x + 5} ${y + 2}" stroke="#ffd9a0" stroke-width="1.3" fill="none"/>${tube(`M${x} ${y - 8} V${y - 12}`, GB, 2)}</g>`;
const flama = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -14 C9 -4 10 6 0 12 C-10 6 -9 -4 0 -14 Z" fill="#ff8a3a" opacity="0.3" transform="scale(1.6)"/>
  <path d="M0 -14 C9 -4 10 6 0 12 C-10 6 -9 -4 0 -14 Z" fill="#ff8a3a" stroke="#ffc23f" stroke-width="2"/><path d="M0 -4 C4 1 4 6 0 9 C-4 6 -4 1 0 -4 Z" fill="#fff6c8"/></g>`;
const gla = (x, y) => `<g><circle cx="${x}" cy="${y + 2}" r="12" fill="${GM}" opacity="0.18"/><path d="M${x - 6} ${y} Q${x - 6} ${y + 12} ${x} ${y + 13} Q${x + 6} ${y + 12} ${x + 6} ${y} Z" fill="#7a5a1a" stroke="#e8c070" stroke-width="2"/>
  <path d="M${x - 8} ${y} Q${x} ${y - 7} ${x + 8} ${y} Z" fill="#4a3a1a" stroke="${GB}" stroke-width="2" stroke-linejoin="round"/>${tube(`M${x} ${y - 4} V${y - 8}`, GB, 1.6)}</g>`;
// Sàmara d'auró: la llavor (nou) i l'ala ampla, amb els nervis que ixen de la nou i s'obrin cap a la vora
const samara = (x, y, dir = 1, k = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${dir * k} ${k})">
  <path d="M0 0 C2 -16 10 -34 24 -44 C34 -40 36 -30 30 -20 C24 -10 12 -4 0 0 Z" fill="${GN}" opacity="0.24"/>
  ${tube("M0 0 C2 -16 10 -34 24 -44 C34 -40 36 -30 30 -20 C24 -10 12 -4 0 0", GN, 2.6)}
  ${tube("M3 -3 Q12 -20 26 -38 M5 -6 Q16 -16 30 -24 M4 -4 Q14 -26 20 -40", GN, 1.1, 'opacity="0.6"')}
  <ellipse cx="0" cy="0" rx="6" ry="7.5" fill="#6a4a1a" stroke="#ffd9a0" stroke-width="2" transform="rotate(-20)"/></g>`;
// Anella de marcatge (de les que es posen a la pota dels ocells): un cilindre de metall curt amb la plaqueta del número
const anella = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse rx="15" ry="11" fill="${TD_GLOW.gold}" opacity="0.14"/>
  <path d="M-11 -5 V5 A11 4.5 0 0 0 11 5 V-5" fill="#9aa3b0" stroke="#eef2f7" stroke-width="2"/>
  <ellipse cy="-5" rx="11" ry="4.5" fill="#2a2f38" stroke="#eef2f7" stroke-width="2"/>
  <path d="M-6 2.5 H-1 M2 3 H7 M-4 6 H4" stroke="#3a4250" stroke-width="1.4" stroke-linecap="round"/></g>`;
// Meitat de l'agulla de la brúixola: triangle de 24 que ix del punt (x, y) cap amunt (rot gira al voltant d'eixe punt)
const agulla = (fill, edge, x, y, rot = 0) => `<path d="M${x} ${y - 24} L${x + 7} ${y} H${x - 7} Z" fill="${fill}" stroke="${edge}" stroke-width="2" stroke-linejoin="round" transform="rotate(${rot} ${x} ${y})"/>`;
const fulla = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${tube("M-10 0 Q0 -10 10 0 Q0 10 -10 0 M-10 0 H8", GM, 2.6)}</g>`;

const TD_ART = {
  // ---------------------------------------------------------------- ACTE 2: L'ABISME (Estació del Silenci)
  // Hipocamp integral: el cos és un ∫ (el cap dalt, amb el morro cap a la dreta; la cua cargolada a baix) amb l'aleta dorsal de ventall.
  // A la panxa, l'àrea sota la corba: dues barres de Riemann (les peces que llança) damunt d'una zona que s'il·lumina
  // amb l'àrea acumulada (--area, de 0 a 1). Al costat de la cua, el dx.
  hipocamp: {
    svg: `${runeBase(GA)}<path class="area" d="M30 40 H60 C58 56 64 74 56 92 H30 Z" fill="${GA}"/>
      <path d="M30 40 V92" stroke="${GA}" stroke-width="1.4" stroke-dasharray="3 4" opacity="0.7"/>
      <g class="b">${tube("M86 26 C74 14 62 22 62 38 C62 58 68 76 58 92 C52 102 40 100 41 92 C42 86 50 86 50 92", GA, 7)}
        ${tube("M85 25 L99 31", GA, 4.6)}${tube("M70 17 l2 -7 M76 16 l4 -6", GA, 2)}
        ${tube("M68 46 C80 44 84 52 82 62 M68 52 L80 50 M68 58 L80 58", GA, 2, 'opacity="0.85"')}
        ${glyphText(84, 100, 13, "dx", GA)}${core(62, 40, GA, 3)}</g>
      <g class="al">${tube("M34 48 H54 V56 H34 Z", GA, 2.6)}</g><g class="ar">${tube("M34 66 H57 V74 H34 Z", GA, 2.6)}</g>${sparks(GA)}`,
    proj: tube("M-11 -4 H11 V4 H-11 Z", GA, 2.6), throw: { l: [44, 52], r: [45, 70] },
  },
  // Tremolosa transistor: la rajada elèctrica vista de dalt (disc redó, cua curta amb dues aletes). Al disc, el símbol
  // del transistor (cercle, base, col·lector i emissor amb la fletxa). A cada costat, un òrgan elèctric en forma de
  // llamp (les peces que llança).
  tremolosa: {
    svg: `${runeBase(GQ)}<g class="b">${tube("M18 58 C20 38 40 32 60 32 C80 32 100 38 102 58 C100 74 80 82 60 82 C40 82 20 74 18 58 Z", GQ, 6)}
        ${tube("M60 82 V112", GQ, 3.4)}${tube("M60 92 l-7 6 M60 92 l7 6 M60 104 l-5 5 M60 104 l5 5", GQ, 2.4)}
        <circle cx="60" cy="57" r="14" fill="none" stroke="${GQ}" stroke-width="2.4"/>${tube("M45 57 H53 M53 49 V65 M53 52 L65 46 V40 M53 62 L65 68 V74", GQ, 2.2)}
        <path d="M60 66 L65 68 L61 71" fill="${GQ}"/></g>
      <g class="al">${tube("M30 48 L36 56 L31 58 L37 68", "#ffe27a", 3)}</g><g class="ar">${tube("M90 48 L84 56 L89 58 L83 68", "#ffe27a", 3)}</g>${sparks(GQ)}`,
    proj: tube("M-3 -10 L3 -2 L-2 0 L4 10", "#ffe27a", 3), throw: { l: [33, 58], r: [87, 58] },
  },
  // Estrella de mar graf: els cinc braços són arestes del node del mig a cinc nodes; les puntes veïnes també es connecten
  // (un pentàgon). Llança els cinc nodes de les puntes alhora (.al, cada un amb la seua classe .n0–.n4).
  estrellagraf: (() => { const C = TD_GLOW.dad, P = [0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; return [60 + Math.cos(a) * 36, 64 + Math.sin(a) * 36]; });
    const f = v => v.toFixed(1), node = ([x, y], r = 6) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#1a1608" stroke="${C}" stroke-width="2.6"/><circle cx="${f(x)}" cy="${f(y)}" r="2.2" fill="#fff"/>`;
    return {
      svg: `${runeBase(C)}<g class="b"><path d="${P.map(([x, y], i) => `M60 64 Q${f((60 + x) / 2 + (i % 2 ? 5 : -5))} ${f((64 + y) / 2)} ${f(x)} ${f(y)}`).join(" ")}" stroke="${C}" stroke-width="9" fill="none" stroke-linecap="round" opacity="0.35"/>
          ${P.map(([x, y]) => tube(`M60 64 L${f(x)} ${f(y)}`, C, 3.4)).join("")}${tube(`M${P.map(([x, y]) => `${f(x)} ${f(y)}`).join(" L")} Z`, C, 1.6, 'opacity="0.6"')}
          ${node([60, 64], 8)}</g>
        <g class="al">${P.map((p, k) => `<g class="n${k}">${node(p)}</g>`).join("")}</g>${sparks(C)}`,
      proj: `<circle r="10" fill="${C}" opacity="0.2"/><circle r="6" fill="#1a1608" stroke="${C}" stroke-width="2.6"/><circle r="2.2" fill="#fff"/>`, throw: { l: [60, 64] },
    }; })(),
  // Nàutil de Fibonacci: la closca és l'espiral daurada dins dels quadrats de Fibonacci (1, 1, 2, 3, 5), i els tentacles
  // ixen per baix a l'esquerra. Dues cambres menudes de la closca (els quadrats d'1) són les peces que llança.
  nautil: {
    svg: `${runeBase(GA)}<g class="b">${tube("M40 88 H90 V38 H40 Z M40 58 H70 V88 M70 58 V38 M70 52 H90", GA, 1.6, 'opacity="0.55"')}
        ${tube("M62 70 A6 6 0 0 1 56 64 A8 8 0 0 1 64 56 A14 14 0 0 1 78 70 A20 20 0 0 1 58 90 A32 32 0 0 1 26 58", GA, 5.4)}
        ${tube("M34 82 Q22 88 16 98 M38 86 Q30 96 30 106 M30 76 Q18 76 10 84", GA, 2.6)}</g>
      <g class="al">${tube("M42 40 H52 V50 H42 Z", GA, 2.4)}</g><g class="ar">${tube("M76 92 H86 V102 H76 Z", GA, 2.4)}</g>${sparks(GA)}`,
    proj: tube("M-6 -6 H6 V6 H-6 Z M-2 2 A3 3 0 0 1 2 -2", GA, 2.4), throw: { l: [47, 45], r: [81, 97] },
  },
  // Pop de Taylor: un cap redó amb els huit braços estesos (cada un és un terme: s'encén quan ha pegat, .arm0–7). Les
  // Pop de Taylor (amb aspecte de medusa): la campana amb la Σ i els huit tentacles, que són els huit termes de la
  // sèrie (s'encenen quan han pegat, .arm0–7). No llança peces: cada tentacle emet ones de so (arcs) que esclaten en zona.
  poptaylor: {
    svg: `${runeBase(GA)}<g class="b"><path d="M30 54 C30 22 90 22 90 54 C84 50 78 58 70 54 C64 50 56 58 50 54 C44 50 36 58 30 54 Z" fill="#1a1430" stroke="${GA}" stroke-width="3"/>
        <path d="M38 40 C44 30 60 28 70 32" stroke="#fff" stroke-width="2.4" fill="none" opacity="0.35" stroke-linecap="round"/>${glyphText(60, 46, 13, "Σ", GA)}
        ${Array.from({ length: 8 }, (_, i) => { const x0 = 34 + i * 7.4, w = (i % 2 ? 5 : -5); return `<g class="arm arm${i}">${tube(`M${x0.toFixed(1)} 56 C${(x0 + w).toFixed(1)} 70 ${(x0 - w).toFixed(1)} 84 ${(x0 + w * 0.6).toFixed(1)} ${100 - (i % 3) * 4}`, GA, 2.6)}</g>`; }).join("")}</g>${sparks(GA)}`,
    proj: `<g fill="none" stroke="${GA}" stroke-linecap="round"><path d="M-2 -12 Q8 0 -2 12" stroke-width="3"/><path d="M-10 -8 Q-3 0 -10 8" stroke-width="2.4" opacity="0.7"/></g>`, throw: { c: [60, 60] },
  },

  // Leviatan del límit: una serp de mar que s'enrosca en un ∞ (el lim x→∞), amb el cap a dalt i aletes de vela.
  // Leviatan del límit: una serp de mar que no para de nadar fent un ∞ (el lim x→∞). El rastre del ∞ queda marcat; el
  // Leviatan del límit: una serp de mar que no para de nadar fent un ∞ (el lim x→∞). El rastre del ∞ queda marcat; el
  // cos és un tros del traç que hi corre i el cap el seguix (animateMotion). Al llarg del cos, huit escates (.sc0–.sc7)
  // que van amb ell: les dispara d'una en una i, quan se n'ha quedat sense, esclata i les torna a fer créixer.
  leviatan: (() => { const INF = "M60 68 C42 42 8 42 8 68 C8 94 42 94 60 68 C78 42 112 42 112 68 C112 94 78 94 60 68", T = 4.6;
    const dash = (w, c, o = 1) => `<path d="${INF}" pathLength="100" stroke="${c}" stroke-width="${w}" fill="none" opacity="${o}" stroke-dasharray="42 58" stroke-linecap="round"><animate attributeName="stroke-dashoffset" values="42;-58" dur="${T}s" repeatCount="indefinite"/></path>`;
    const along = f => `<animateMotion path="${INF}" dur="${T}s" begin="${(f * T - T).toFixed(2)}s" repeatCount="indefinite" rotate="auto"/>`; // f: tros del cos darrere del cap
    return {
      svg: `${runeBase(GA)}<path d="${INF}" stroke="${GA}" stroke-width="2" fill="none" opacity="0.25" stroke-dasharray="3 5"/>
        <g class="b">${dash(22, GA, 0.16)}${dash(10, GA)}${dash(3, "#fff", 0.85)}
          ${Array.from({ length: 8 }, (_, k) => `<g class="sc sc${k}">${along(0.05 + k * 0.045)}<path d="M-4 -7 L5 0 L-4 7 Z" fill="#c58cff" stroke="#fff" stroke-width="1"/></g>`).join("")}
          <g>${along(0)}<g transform="scale(0.95)">
            <path d="M-12 -4 C-18 -14 -26 -16 -32 -14 C-24 -12 -20 -8 -16 -3 Z M-12 4 C-18 14 -26 16 -32 14 C-24 12 -20 8 -16 3 Z" fill="#5a3ab8" stroke="#c58cff" stroke-width="1"/>
            <path d="M-6 -8 C-12 -16 -22 -22 -30 -22 C-22 -18 -16 -12 -12 -6 Z" fill="#c58cff"/>
            <path d="M-12 -7 C-4 -11 6 -10 12 -7 L27 -3.5 C29 -3 29 -1.2 27 -1 L12 -0.6 C4 0 -6 -1 -12 0 Z" fill="#1a1430" stroke="${GA}" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M-11 1.6 C-4 2 6 2.4 12 2.8 L24 4 C25.5 4.4 25 6 23.6 6.2 L12 7.2 C4 8 -6 7 -11 5 Z" fill="#1a1430" stroke="${GA}" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M-6 0 L24 2 L-6 2.4 Z" fill="#8e7dff" opacity="0.8"/>
            ${[2, 6, 10, 14, 18, 22].map(x => `<path d="M${x} -0.8 l1.2 2.2 l1.2 -2.2 Z M${x} 3.2 l1.2 -2.2 l1.2 2.2 Z" fill="#fff"/>`).join("")}
            <path d="M-2 -9.6 L4 -14 L5 -8.8 M8 -8.8 L14 -12 L13 -6.8" fill="#c58cff" stroke="#c58cff" stroke-width="0.8" stroke-linejoin="round"/>
            <path d="M0 -7 Q5 -9 10 -6.6" stroke="#c58cff" stroke-width="1.2" fill="none"/>
            <path d="M2 -6.2 Q6 -8 9 -5.6 Q6 -4 2 -6.2 Z" fill="#e8ddff"/><path d="M5.4 -7.4 L6 -4.8" stroke="#1a1430" stroke-width="0.9"/>
            <circle cx="5.6" cy="-6" r="4.6" fill="#8e7dff" opacity="0.25"/><circle cx="24" cy="-2.6" r="0.8" fill="#c58cff"/>
            <path d="M-10 -3 Q-6 -2 -4 -4 M-10 4 Q-6 3 -4 5" stroke="#c58cff" stroke-width="0.8" fill="none" opacity="0.8"/></g></g>
          ${glyphText(60, 112, 11, "lim", GA)}</g>${sparks(GA)}`,
      proj: `<path d="M-7 -9 L8 0 L-7 9 Z" fill="#c58cff" stroke="#fff" stroke-width="1.2"/>`, throw: { c: [60, 68] },
    }; })(),

  // Cranc try/catch: el cos de cranc i les pinces són claus { }: try a l'esquerra i catch a la dreta. Llança les claus.
  cranctry: {
    svg: `${runeBase(GP)}<g class="b"><path d="M34 72 C34 56 86 56 86 72 C86 86 72 92 60 92 C48 92 34 86 34 72 Z" fill="#0f2a1c" stroke="${GP}" stroke-width="3"/>
        ${tube("M38 86 l-10 12 M44 90 l-6 14 M82 86 l10 12 M76 90 l6 14", GP, 2.4)}${tube("M50 60 V50 M70 60 V50", GP, 2.4)}<circle cx="50" cy="48" r="3" fill="#fff"/><circle cx="70" cy="48" r="3" fill="#fff"/>
        ${glyphText(60, 80, 10, "try", GP)}</g>
      <g class="al">${glyphText(24, 50, 26, "{", GP)}</g><g class="ar">${glyphText(96, 50, 26, "}", GP)}</g>${sparks(GP)}`,
    proj: glyphText(0, 8, 24, "{}", GP), throw: { l: [24, 42], r: [96, 42] },
  },
  // Bernat ermità recol·lector: viu dins d'una paperera (la closca, amb el símbol de reciclar) que s'omple de brossa
  // Bernat ermità recol·lector: un bernat ermità de veritat, amb una paperera de reciclatge tombada de closca (la boca
  // a l'esquerra). Del forat ix el cos: dues pinces (la dreta, la gran), els ulls de tija i les potes. Dins de la
  // paperera, la brossa (--gc) puja fins a omplir-la. Llança boles de paper arrugat (de la boca de la paperera).
  bernat: {
    svg: `${runeBase(GP)}<g class="b"><path d="M46 52 H96 Q104 52 104 70 Q104 88 96 88 H46 Z" fill="#0f2a1c" stroke="${GP}" stroke-width="3"/>
        <path class="gc-fill" d="M48 86 H96 Q102 86 102 70 Q102 54 96 54 H48 Z" fill="${GP}" opacity="0.45"/>
        ${tube("M58 52 V88 M72 52 V88 M86 52 V88", GP, 1.2, 'opacity="0.4"')}<ellipse cx="46" cy="70" rx="7" ry="18" fill="#08160f" stroke="${GP}" stroke-width="3"/>
        ${tube("M74 64 l5 -7 l5 7 M86 70 l-3 7 h-8 M70 70 l3 7", GP, 1.8)}
        <g class="legs">${tube("M42 80 Q32 90 26 100 M40 76 Q28 82 20 92 M44 84 Q40 96 38 104", "#ff9a6a", 2.6)}</g>
        <path d="M40 62 C30 58 22 62 20 70 C24 74 32 74 40 70 Z" fill="#ff7a4a" stroke="#ffb08a" stroke-width="1.6"/><path d="M20 70 l-6 -4 l2 8 Z" fill="#ff7a4a"/>
        <path d="M42 72 C36 74 32 80 34 84 C38 84 42 80 44 76 Z" fill="#ff7a4a" stroke="#ffb08a" stroke-width="1.4"/>
        <g class="eyes">${tube("M42 56 L38 42 M46 56 L48 42", "#ff9a6a", 1.8)}<circle cx="38" cy="40" r="2.6" fill="#fff"/><circle cx="48" cy="40" r="2.6" fill="#fff"/></g></g>
      <g class="al"><circle cx="58" cy="40" r="6" fill="#e8eef6" stroke="#9aa8b8" stroke-width="1.6"/><path d="M55 38 l5 3 M57 43 l4 -4" stroke="#9aa8b8" stroke-width="1"/></g>
      <g class="ar"><circle cx="84" cy="38" r="6" fill="#e8eef6" stroke="#9aa8b8" stroke-width="1.6"/><path d="M81 36 l5 3 M83 41 l4 -4" stroke="#9aa8b8" stroke-width="1"/></g>${sparks(GP)}`,
    proj: `<circle r="7" fill="#e8eef6" stroke="#9aa8b8" stroke-width="1.6"/><path d="M-3 -2 l6 3 M-1 4 l4 -5" stroke="#9aa8b8" stroke-width="1.2"/>`, throw: { l: [58, 40], r: [84, 38] },
  },

  // Anguila async/await: el cos llarg i ondulat acaba en una fletxa =>; damunt, les promeses (dues càpsules amb ⟳)
  // Tortuga async/await: una tortuga marina (lenta: sempre espera) amb la closca feta de promeses (hexàgons amb ⟳).
  // Tortuga async/await, vista de dalt i nadant cap a l'esquerra: les aletes de davant grans (remen), les de darrere
  // menudes i el cap. La closca és la cua de promeses: cada escut hexagonal (.prom) s'encén per cada promesa que té
  // pendent damunt d'una distracció (fins a 5) i s'apaga quan fa await. Llança els escuts de la vora (.al / .ar).
  anguilasync: (() => { const hex = (x, y, r) => `M${[0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return `${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`; }).join(" L")} Z`;
    const S = [[44, 62], [60, 62], [76, 62], [52, 50], [68, 50]];
    return {
      svg: `${runeBase(GP)}<g class="b">
          <g class="flip fl">${tube("M40 50 C30 34 16 28 10 30 C14 40 26 50 38 56", GP, 3.4)}</g><g class="flip fr">${tube("M40 76 C30 92 16 98 10 96 C14 86 26 76 38 70", GP, 3.4)}</g>
          ${tube("M84 54 C92 46 98 46 100 50 C98 56 90 58 86 58 M84 72 C92 80 98 80 100 76 C98 70 90 68 86 68", GP, 2.6)}
          <path d="M30 63 C30 40 90 38 94 63 C90 88 30 86 30 63 Z" fill="#0f2a1c" stroke="${GP}" stroke-width="3"/>
          ${S.map(([x, y], i) => `<path class="prom p${i}" d="${hex(x, y, 7)}" fill="${GP}" fill-opacity="0.06" stroke="${GP}" stroke-width="1.6"/>`).join("")}
          <path d="M30 63 C24 56 16 56 12 60 C10 64 12 68 16 70 C22 72 26 68 30 63 Z" fill="#0f2a1c" stroke="${GP}" stroke-width="2.6"/><circle cx="18" cy="61" r="1.8" fill="#fff"/>
          ${glyphText(62, 104, 10, "await", GP)}</g>
        <g class="al"><path d="${hex(60, 76, 6)}" fill="#0f2a1c" stroke="${GP}" stroke-width="2.2"/>${glyphText(60, 79, 7, "⟳", GP)}</g>
        <g class="ar"><path d="${hex(84, 63, 6)}" fill="#0f2a1c" stroke="${GP}" stroke-width="2.2"/>${glyphText(84, 66, 7, "⟳", GP)}</g>${sparks(GP)}`,
      proj: `<path d="${hex(0, 0, 8)}" fill="#0f2a1c" stroke="${GP}" stroke-width="2.4"/>${glyphText(0, 3, 9, "⟳", GP)}`, throw: { l: [60, 76], r: [84, 63] },
    }; })(),

  // Anguila de corrent altern: el cos és una ona sinusoidal de neó; dues càrregues damunt, + i − (les peces).
  anguilaac: {
    svg: `${runeBase(GQ)}<g class="b">${tube("M14 74 C24 50 34 50 44 74 C54 98 64 98 74 74 C84 50 94 50 104 70", GQ, 6)}
        ${tube("M104 70 l8 -2 M104 70 l6 6", GQ, 3)}<circle cx="100" cy="66" r="2.4" fill="#fff"/></g>
      <g class="al"><circle cx="34" cy="36" r="10" fill="#0a1a2a" stroke="#ff5a4a" stroke-width="2.6"/>${tube("M28 36 H40 M34 30 V42", "#ff5a4a", 2.4)}</g>
      <g class="ar"><circle cx="78" cy="36" r="10" fill="#0a1a2a" stroke="${GQ}" stroke-width="2.6"/>${tube("M72 36 H84", GQ, 2.4)}</g>${sparks(GQ)}`,
    proj: `<circle r="9" fill="#0a1a2a" stroke="#ffe27a" stroke-width="2.4"/>`, projR: `<circle r="9" fill="#0a1a2a" stroke="${GQ}" stroke-width="2.4"/><path d="M-5 0 H5" stroke="${GQ}" stroke-width="2.4"/>`, throw: { l: [34, 36], r: [78, 36] },
  },
  // Turbina mareomotriu: una torre clavada al fons amb un rotor de tres pales que gira (.rotor). No llança peces: cada
  // volta fa una ona de vent que corre pel camí (com el front de la Brigada, però de vent).
  turbina: {
    svg: `${runeBase(GQ)}<g class="b">${tube("M56 104 L58 56 H62 L64 104", GQ, 3.4)}<path d="M50 104 H70" stroke="${GQ}" stroke-width="4"/>
        <g class="rotor">${[0, 120, 240].map(r => `<path transform="rotate(${r} 60 52)" d="M60 52 C56 40 58 24 60 16 C62 24 64 40 60 52 Z" fill="#0a1a2a" stroke="${GQ}" stroke-width="2.4"/>`).join("")}</g>
        <circle cx="60" cy="52" r="6" fill="#0a1a2a" stroke="${GQ}" stroke-width="2.6"/></g>
      ${sparks(GQ)}`,
    proj: "", throw: { c: [60, 52] }, // no llança res: el rotor fa ones de vent que corren pel camí
  },
  // Catxalot sonar: el cap quadrat i enorme (el meló del sonar, que brilla), el cos que s'estreny i la cua. Del cap ixen
  // els arcs del sonar (no llança peça: el ping ix del cap).
  catxalot: {
    svg: `${runeBase(GQ)}<g class="face"><g class="b"><path d="M18 50 C18 40 24 36 36 36 H66 C82 38 96 52 100 64 L110 56 L108 74 L100 70 C92 82 70 88 50 86 H30 C22 86 18 80 18 72 Z" fill="#0a1a2a" stroke="${GQ}" stroke-width="3"/>
        <path d="M22 46 C22 42 26 40 32 40 H50 C54 46 54 60 50 66 H22 Z" fill="${GQ}" opacity="0.25"/>${tube("M22 78 H40", GQ, 1.6, 'opacity="0.6"')}
        <circle cx="48" cy="56" r="2.6" fill="#fff"/>${[0, 1, 2].map(i => `<path class="ping" style="animation-delay:${i * 0.4}s" d="M${12 - i * 6} ${46 - i * 5} Q${4 - i * 6} 58 ${12 - i * 6} ${70 + i * 5}" stroke="${GQ}" stroke-width="2.4" fill="none"/>`).join("")}<circle class="mouth" cx="16" cy="58" r="1" fill="none"/></g></g>${sparks(GQ)}`,
    proj: `<path d="M-4 -10 Q6 0 -4 10 M2 -8 Q10 0 2 8" stroke="${GQ}" stroke-width="3" fill="none" stroke-linecap="round"/>`, projScale: 2.6, throw: { c: [16, 58] },
  },
  // Peix pallasso k-means: el peix (taronja amb les franges blanques) i, dins del cos, dues creus de centroide (×), que
  // són les peces que llança.
  pallasso: {
    svg: `${runeBase(TD_GLOW.dad)}<g class="b"><path d="M22 64 C32 42 76 40 88 62 L104 50 L102 78 L88 68 C76 88 32 86 22 64 Z" fill="#ff8a2a" stroke="${TD_GLOW.dad}" stroke-width="2.6"/>
        <path d="M44 46 C40 56 40 72 44 82 M66 46 C62 56 62 72 66 82" stroke="#fff" stroke-width="6" fill="none"/><path d="M44 46 C40 56 40 72 44 82 M66 46 C62 56 62 72 66 82" stroke="#1a1608" stroke-width="1.4" fill="none"/>
        <circle cx="32" cy="60" r="3" fill="#1a1608"/>${[[30, 100], [48, 96], [72, 100], [90, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${TD_GLOW.dad}" opacity="0.7"/>`).join("")}</g>
      <g class="al">${tube("M50 58 l8 8 M58 58 l-8 8", TD_GLOW.dad, 2.6)}</g><g class="ar">${tube("M72 58 l8 8 M80 58 l-8 8", TD_GLOW.dad, 2.6)}</g>${sparks(TD_GLOW.dad)}`,
    proj: tube("M-6 -6 L6 6 M6 -6 L-6 6", TD_GLOW.dad, 3), throw: { l: [54, 62], r: [76, 62] },
  },
  // Balena big data: una balena de perfil amb la boca oberta on entren els bits (0 i 1) com si foren krill. El brollador
  // Balena big data: una balena de perfil (mira a l'esquerra) amb la boca oberta on entren els bits (0 i 1) com si foren
  // krill. La panxa és un dipòsit amb sis nivells (.lvl0–.lvl5) que s'encenen de baix a dalt amb les dades; la cua
  // (.tail) es mou. El brollador són dos bits (les peces que llança).
  balena: (() => { const C = TD_GLOW.dad;
    const lv = [[81, 29, 55], [76.6, 22.5, 68.5], [72.2, 19, 77], [67.8, 16.5, 82.5], [63.4, 15, 87], [59, 14.5, 90]] // [y, x de la vora esquerra i dreta del cos]
      .map(([y, x0, x1], i) => `<rect class="lvl lvl${i}" x="${x0 + 3}" y="${y}" width="${x1 - x0 - 6}" height="3.6" rx="1.8" fill="${C}"/>`).join("");
    return {
      svg: `${runeBase(C)}<g class="b"><g class="tail">${tube("M92 56 L110 42 M92 60 L112 70", C, 4)}<path d="M108 38 L114 46 L110 46 Z M110 66 L116 72 L110 74 Z" fill="${C}"/></g>
          <path d="M14 58 C20 36 72 32 94 54 C88 76 60 88 34 86 C22 84 14 74 14 58 Z" fill="#141a2a" stroke="${C}" stroke-width="3"/>
          <path d="M14 62 C22 60 30 62 40 66" stroke="${C}" stroke-width="1.6" fill="none" opacity="0.7"/><circle cx="30" cy="52" r="2.6" fill="#fff"/>
          <path d="M30 84 C40 88 70 86 84 70" stroke="${C}" stroke-width="1.2" fill="none" opacity="0.5" stroke-dasharray="2 3"/>${lv}
          <g class="krill">${glyphText(8, 66, 9, "0", C)}${glyphText(2, 58, 9, "1", C)}${glyphText(6, 76, 9, "1", C)}</g></g>
        <g class="al">${glyphText(46, 28, 13, "0", C)}</g><g class="ar">${glyphText(58, 22, 13, "1", C)}</g>${sparks(C)}`,
      proj: glyphText(0, 5, 14, "1", C), throw: { l: [46, 24], r: [58, 18] },
    }; })(),

  // Kraken neuronal: el cap és un cervell de nodes, i els tentacles són capes d'una xarxa neuronal (nodes units per
  // Kraken neuronal: un calamar gegant de perfil vertical. El mantell (punxegut, amb les aletes de dalt) té dins una
  // xarxa neuronal de tres capes (3-4-2) que s'encén; baix, huit braços que s'enrosquen amb ventoses de nodes. Els
  // dos tentacles llargs de caça acaben en una neurona (les peces que llança).
  kraken: (() => { const C = TD_GLOW.dad, L = [[[50, 30], [60, 26], [70, 30]], [[46, 42], [56, 40], [64, 40], [74, 42]], [[54, 52], [66, 52]]];
    const edges = L[0].flatMap(a => L[1].map(b => `M${a} L${b}`)).concat(L[1].flatMap(a => L[2].map(b => `M${a} L${b}`))).join(" ");
    return {
      svg: `${runeBase(C)}<g class="b"><g class="head"><path d="M60 8 C76 18 82 36 80 58 L72 62 H48 L40 58 C38 36 44 18 60 8 Z" fill="#1a1608" stroke="${C}" stroke-width="3"/>
          <path d="M44 22 L30 30 L42 34 M76 22 L90 30 L78 34" fill="#1a1608" stroke="${C}" stroke-width="2.4" stroke-linejoin="round"/>
          <g class="neuro"><path d="${edges}" stroke="${C}" stroke-width="1" opacity="0.5"/>${L.flatMap((l, k) => l.map(([x, y]) => `<circle class="nrn" style="animation-delay:${k * 0.35}s" cx="${x}" cy="${y}" r="2.6" fill="${C}"/>`)).join("")}</g></g>
          ${[[45, 16, 90], [49, 24, 100], [53, 34, 107], [57, 48, 110], [63, 72, 110], [67, 86, 107], [71, 96, 100], [75, 104, 90]].map(([x0, x1, y1], i) => `<g class="tent" style="animation-delay:${-i * 0.4}s; transform-origin:${x0}px 62px">` + tube(`M${x0} 62 C${x0} 76 ${x1} ${y1 - 22} ${x1} ${y1} q${x1 < 60 ? -6 : 6} 0 ${x1 < 60 ? -4 : 4} -6`, C, 3) + "</g>").join("")}
          ${[[34, 84], [40, 96], [80, 96], [86, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff" opacity="0.8"/>`).join("")}</g>
        <g class="al">${tube("M48 62 C36 70 22 64 16 52", C, 2.4)}<circle cx="15" cy="50" r="5" fill="#1a1608" stroke="${C}" stroke-width="2.4"/></g>
        <g class="ar">${tube("M72 62 C84 70 98 64 104 52", C, 2.4)}<circle cx="105" cy="50" r="5" fill="#1a1608" stroke="${C}" stroke-width="2.4"/></g>${sparks(C)}`,
      proj: `<circle r="9" fill="${C}" opacity="0.2"/><circle r="5" fill="#1a1608" stroke="${C}" stroke-width="2.4"/>`, throw: { l: [15, 50], r: [105, 50] },
    }; })(),

  // ---------------------------------------------------------------- ACTE 2: L'ABISME (Cúpula de kelp)
  // Repoblació de posidònia: una mata de fulles llargues de cinta que ixen del rizoma (amb les beines brunes de baix).
  // Dalt de tot, dues olives de mar (els fruits verds): les peces que llança.
  posidonia: {
    svg: `${runeBase(GM)}<g class="b"><path d="M38 100 Q60 92 82 100 Q60 106 38 100 Z" fill="#5a3a1a" stroke="${GB}" stroke-width="2"/>
        ${[[-16, -4, 70], [-8, -2, 82], [0, 0, 90], [8, 2, 80], [16, 4, 66]].map(([dx, c, h]) => tube(`M${60 + dx * 0.6} 98 C${60 + dx} ${98 - h * 0.4} ${60 + dx + c * 3} ${98 - h * 0.7} ${60 + dx * 1.3 + c * 4} ${98 - h}`, GM, 4.4)).join("")}
        ${tube("M52 98 L50 86 M60 98 V84 M68 98 L70 86", GB, 3)}</g>
      <g class="al"><ellipse cx="44" cy="26" rx="5" ry="7" fill="#9fd45a" stroke="#3a6a2a" stroke-width="1.6"/><path d="M44 19 v-3" stroke="#3a6a2a" stroke-width="1.6"/></g>
      <g class="ar"><ellipse cx="80" cy="30" rx="5" ry="7" fill="#9fd45a" stroke="#3a6a2a" stroke-width="1.6"/><path d="M80 23 v-3" stroke="#3a6a2a" stroke-width="1.6"/></g>${sparks(GM)}`,
    proj: `<ellipse rx="5" ry="7" fill="#9fd45a" stroke="#3a6a2a" stroke-width="1.6"/>`, throw: { l: [44, 26], r: [80, 30] },
  },
  // Boia del transecte: una boia taronja de mostreig damunt del rodet de la cinta mètrica (groga, amb les marques), i
  // la cinta que en penja. Als costats, dos flotadors de la cinta: les peces que llança.
  boiatransecte: {
    svg: `${runeBase(GN)}<g class="b"><circle cx="60" cy="78" r="18" fill="#2a2016" stroke="${GN}" stroke-width="3"/><circle cx="60" cy="78" r="6" fill="${GN}"/>
        ${[0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * Math.PI * 2; return `<path d="M${(60 + Math.cos(a) * 9).toFixed(1)} ${(78 + Math.sin(a) * 9).toFixed(1)} L${(60 + Math.cos(a) * 16).toFixed(1)} ${(78 + Math.sin(a) * 16).toFixed(1)}" stroke="${GN}" stroke-width="1.6"/>`; }).join("")}
        <path d="M60 60 C46 60 42 38 60 30 C78 38 74 60 60 60 Z" fill="#ff7a2a" stroke="#ffc23f" stroke-width="2.4"/><path d="M48 48 H72" stroke="#fff" stroke-width="4"/>
        ${tube("M60 30 V20", GN, 2.4)}<circle cx="60" cy="18" r="3" fill="#ffc23f"/>
        <path d="M78 80 Q92 86 100 98" stroke="#f5d04a" stroke-width="4" fill="none"/>${[0, 1, 2].map(i => `<path d="M${84 + i * 6} ${84 + i * 5} l3 -3" stroke="#2a2016" stroke-width="1.4"/>`).join("")}</g>
      <g class="al"><ellipse cx="30" cy="66" rx="7" ry="5" fill="#ff7a2a" stroke="#ffc23f" stroke-width="2"/></g>
      <g class="ar"><ellipse cx="96" cy="62" rx="7" ry="5" fill="#ff7a2a" stroke="#ffc23f" stroke-width="2"/></g>${sparks(GN)}`,
    proj: `<ellipse rx="7" ry="5" fill="#ff7a2a" stroke="#ffc23f" stroke-width="2"/>`, throw: { l: [30, 66], r: [96, 62] },
  },
  // Banc de peixos: una bola de peixos que giren junts (la bola s'infla amb --crowd). Dos peixos de fora: les peces.
  bancpeixos: {
    svg: `${runeBase(GF)}<g class="b"><g class="crowd">${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2, r = i % 2 ? 22 : 13, x = 60 + Math.cos(a) * r, y = 62 + Math.sin(a) * r * 0.8, rot = a * 180 / Math.PI + 90;
        return `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)})" d="M-7 0 Q0 -4 7 0 Q0 4 -7 0 Z M-7 0 l-4 -3 v6 Z" fill="${GF}" stroke="#fff" stroke-width="0.6" opacity="0.9"/>`; }).join("")}</g></g>
      <g class="al"><path transform="translate(30 40)" d="M-8 0 Q0 -5 8 0 Q0 5 -8 0 Z M-8 0 l-5 -4 v8 Z" fill="${GF}" stroke="#fff" stroke-width="0.8"/></g>
      <g class="ar"><path transform="translate(92 44)" d="M-8 0 Q0 -5 8 0 Q0 5 -8 0 Z M-8 0 l-5 -4 v8 Z" fill="${GF}" stroke="#fff" stroke-width="0.8"/></g>${sparks(GF)}`,
    proj: `<path d="M-8 0 Q0 -5 8 0 Q0 5 -8 0 Z M-8 0 l-5 -4 v8 Z" fill="${GF}" stroke="#fff" stroke-width="0.8"/>`, throw: { l: [30, 40], r: [92, 44] },
  },
  // Boia de reserva marina: la boia groga de marca especial (forma de pal, amb la creu groga dalt), dins d'un anell de
  // corda amb flotadors (el límit de la reserva). No llança res: delimita.
  boiareserva: {
    svg: `${runeBase(TD_GLOW.cns)}<g class="b"><ellipse cx="60" cy="98" rx="38" ry="10" fill="none" stroke="#f5d04a" stroke-width="2" stroke-dasharray="5 6"/>
        ${[-30, -10, 10, 30].map(x => `<circle cx="${60 + x}" cy="${98 + (Math.abs(x) > 20 ? -3 : 7)}" r="3" fill="#f5d04a"/>`).join("")}
        <path d="M48 96 L52 50 H68 L72 96 Z" fill="#f5d04a" stroke="#a8862a" stroke-width="2"/><path d="M52 66 H68 M51 80 H69" stroke="#a8862a" stroke-width="2"/>
        ${tube("M60 50 V34", TD_GLOW.cns, 2.4)}${tube("M52 26 L68 42 M68 26 L52 42", "#f5d04a", 4)}</g>${sparks(TD_GLOW.cns)}`,
    proj: "", throw: { c: [60, 40] },
  },
  // Coral git: un corall que creix com un graf de git. El tronc amb els commits (nodes), una branca a cada costat que
  // ix d'un commit, i la de la dreta torna a ajuntar-se (merge). Les puntes de les branques són els commits que llança.
  // Pòlips menuts al llarg de les branques (el toc de corall).
  coralgit: {
    svg: `${runeBase(GP)}<g class="b">${tube("M60 104 V36", GP, 7)}${tube("M60 84 C46 80 42 68 42 52", GP, 5)}
        ${tube("M60 76 C76 72 78 60 78 46", GP, 5)}${tube("M78 58 C80 66 72 68 60 66", GP, 3, 'opacity="0.8"')}
        ${[[60, 92], [60, 66], [60, 42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#0a1a12" stroke="${GP}" stroke-width="2.6"/><circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/>`).join("")}
        ${[[50, 78], [43, 64], [70, 72], [78, 52], [60, 54], [60, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#ff8ab8" opacity="0.85"/>`).join("")}</g>
      <g class="al"><circle cx="42" cy="44" r="7" fill="#0a1a12" stroke="${GP}" stroke-width="3"/><circle cx="42" cy="44" r="2.6" fill="#fff"/></g>
      <g class="ar"><circle cx="78" cy="38" r="7" fill="#0a1a12" stroke="${GP}" stroke-width="3"/><circle cx="78" cy="38" r="2.6" fill="#fff"/></g>${sparks(GP)}`,
    proj: `<circle r="10" fill="${GP}" opacity="0.2"/><circle r="7" fill="#0a1a12" stroke="${GP}" stroke-width="3"/><circle r="2.6" fill="#fff"/>`, throw: { l: [42, 44], r: [78, 38] },
  },
  // ---------------------------------------------------------------- ÀLGEBRA LINEAL (violeta)
  // Sumador: un + gran d'energia; els dos + menuts de les espatles són els que llança
  sumador: {
    svg: `${runeBase(GA)}<g class="b">${tube("M60 42 V100 M31 71 H89", GA, 9)}${core(60, 71, GA)}</g>
      <g class="al">${tube("M30 22 V42 M20 32 H40", GA, 4)}</g><g class="ar">${tube("M90 22 V42 M80 32 H100", GA, 4)}</g>${sparks(GA)}`,
    proj: tube("M0 -7 V7 M-7 0 H7", GA, 3.4), throw: { l: [30, 32], r: [90, 32] },
  },
  // Sumatori Σ: la Σ gran al mig (creix colp a colp i, plena, ix volant) i els dos + dels braços, com el Sumador
  sumatori: {
    svg: `${runeBase(GA)}<g class="b">${tube("M60 86 V104 M48 104 H72", GA, 5)}<circle cx="60" cy="60" r="30" fill="none" stroke="${GA}" stroke-width="1.6" stroke-dasharray="4 6" opacity="0.7"/>${core(60, 92, GA, 3.2)}</g>
      <g class="sig">${tube("M44 38 H76 V46 M44 38 L62 60 L44 82 H76 V74", "#ff3b4e", 7)}</g>
      <g class="al">${tube("M24 30 V50 M14 40 H34", GA, 4)}</g><g class="ar">${tube("M96 30 V50 M86 40 H106", GA, 4)}</g>${sparks(GA)}`,
    proj: tube("M0 -7 V7 M-7 0 H7", GA, 3.4), throw: { l: [24, 40], r: [96, 40] },
  },
  // Escalar ×2: una × que gira sense parar (més ràpid quan dispara); llança el 2 de l'exponent
  // Vector: la lletra v amb la fletxa damunt; la fletxa és la llança que travessa
  vector: {
    // en repòs: la V i la fletxa per damunt. En disparar, la fletxa es posa dins de la V, que gira per a
    // apuntar (.aim), i ix disparada
    svg: `${runeBase(GA)}<g class="aim"><g class="b">${tube("M38 56 L60 100 L82 56", GA, 9)}${core(60, 100, GA, 3.6)}</g>
      <g class="al">${tube("M37 32 H79 M70 24 L81 32 L70 40", GA, 5)}</g></g>${sparks(GA)}`,
    proj: tube("M-15 0 H12 M4 -7 L13 0 L4 7", GA, 4.6), throw: { l: [58, 32] },
  },
  // Transposada: una T que gira 90° (es transposa) en disparar; llança un raig que rebota
  // Determinant |A|: la A entre les dues barres d'or (que llança com a colps), amb una aurèola
  determinant: {
    svg: `${runeBase(TD_GLOW.gold)}<g class="b">${tube("M44 102 L60 40 L76 102 M50 82 H70", GA, 8)}
      <g class="halo">${tube("M44 26 Q60 18 76 26 Q60 32 44 26", TD_GLOW.gold, 2.6)}</g>${core(60, 62, TD_GLOW.gold, 3.6)}</g>
      <g class="al">${tube("M24 34 V102", TD_GLOW.gold, 7)}</g><g class="ar">${tube("M96 34 V102", TD_GLOW.gold, 7)}</g>${sparks(TD_GLOW.gold)}`,
    proj: tube("M0 -30 V30", TD_GLOW.gold, 6), projScale: 1.15, throw: { l: [24, 68], r: [96, 68] },
  },
  // Diagonalitzador λ: una lambda gegant que camina, amb la matriu diagonal orbitant-la
  lambda: {
    svg: `${runeBase(TD_GLOW.myth)}<g class="b">${tube("M44 28 L86 102 M65 64 L38 102", TD_GLOW.myth, 10)}${core(44, 28, TD_GLOW.myth, 5)}</g>
      <g class="al"><g class="orbit">${tube("M84 30 H104 V50 H84 Z", GA, 2.6)}${[0, 1, 2].map(i => `<circle cx="${88 + i * 6}" cy="${34 + i * 6}" r="2.2" fill="#fff"/>`).join("")}</g></g>${sparks(TD_GLOW.myth)}`,
    proj: `${tube("M-10 -10 H10 V10 H-10 Z", GA, 2.6)}${[-6, 0, 6].map(d => `<circle cx="${d}" cy="${d}" r="2.2" fill="#fff"/>`).join("")}`, throw: { l: [94, 40] },
  },

  // ---------------------------------------------------------------- PROGRAMACIÓ I (verd terminal)
  // Punt i coma: el punt i la coma, i dos punts que suren als costats i són la munició
  puntcoma: {
    svg: `${runeBase(GP)}<g class="b"><g class="hop"><circle cx="60" cy="46" r="20" fill="${GP}" opacity="0.15"/><circle cx="60" cy="46" r="9" fill="#fff" stroke="${GP}" stroke-width="5"/>
      ${tube("M62 72 C70 74 70 86 64 94 C60 99 54 102 48 104", GP, 8)}</g></g>
      <g class="al"><circle cx="30" cy="54" r="5" fill="#fff" stroke="${GP}" stroke-width="3"/></g>
      <g class="ar"><circle cx="90" cy="54" r="5" fill="#fff" stroke="${GP}" stroke-width="3"/></g>${sparks(GP)}`,
    proj: `<circle r="8" fill="${GP}" opacity="0.25"/><circle r="4.5" fill="#fff" stroke="${GP}" stroke-width="2.4"/>`, throw: { l: [30, 54], r: [90, 54] },
  },
  // Comentari //: dues barres i línies de text que s'apaguen; llança barres que alenteixen
  // Bucle for: un anell-fletxa que gira cada ràfega, amb la paraula for dins
  // If / else: el rombe de decisió amb l'interrogant; les branques sí / no són els braços
  ifelse: {
    svg: `${runeBase(GP)}<g class="b">${tube("M60 36 L90 68 L60 100 L30 68 Z", GP, 7)}${glyphText(60, 78, 28, "?", GP)}</g>
      <g class="al">${tube("M28 62 L12 46 M12 46 H22 M12 46 V56", "#7fd49c", 4)}</g>
      <g class="ar">${tube("M92 62 L108 46 M108 46 H98 M108 46 V56", "#ff8a8a", 4)}</g>${sparks(GP)}`,
    proj: tube("M-8 8 L8 -8 M8 -8 H0 M8 -8 V0", "#7fd49c", 4), projR: tube("M-8 8 L8 -8 M8 -8 H0 M8 -8 V0", "#ff8a8a", 4), throw: { l: [18, 52], r: [102, 52] },
  },
  // Compilador: </> gegant amb un engranatge d'energia damunt; la barra és el seu bastó
  compilador: {
    svg: `${runeBase(TD_GLOW.gold)}<g class="al">${tube("M44 48 L22 72 L44 96 M76 48 L98 72 L76 96", GP, 8)}</g><g class="b">
      <g class="gear"><circle cx="60" cy="28" r="12" fill="none" stroke="${TD_GLOW.gold}" stroke-width="6" stroke-dasharray="4.4 3"/><circle cx="60" cy="28" r="7" fill="none" stroke="#fff" stroke-width="2"/></g></g>
      ${tube("M68 46 L52 102", TD_GLOW.gold, 6)}</g>${sparks(TD_GLOW.gold)}`,
    proj: tube("M-8 -12 L-20 0 L-8 12 M8 -12 L20 0 L8 12", GP, 5), projScale: 1, throw: { l: [60, 72] },
  },
  // Stack Overflow: una pila de blocs d'energia que trontolla i vessa espurnes per dalt
  stack: {
    svg: `${runeBase(TD_GLOW.myth)}<g class="b">${[0, 1, 2, 3].map(i =>
        `<g class="blk" style="animation-delay:${i * 0.15}s">${tube(`M${36 + (i % 2) * 4} ${98 - i * 17} H${84 - (i % 2) * 4}`, i === 3 ? "#ff8a1f" : GP, 9)}</g>`).join("")}
      <g class="flame">${[[52, 36], [60, 28], [68, 34], [56, 22], [65, 18]].map(([x, y], i) =>
        `<circle cx="${x}" cy="${y}" r="${3.4 - i * 0.4}" fill="#ffe27a" stroke="#ff8a1f" stroke-width="2" style="animation-delay:${i * 0.12}s"/>`).join("")}</g></g>`,
    proj: `<circle r="9" fill="#ff8a1f" opacity="0.3"/><circle r="5" fill="#ffe27a" stroke="#ff8a1f" stroke-width="2"/>`, throw: { c: [60, 28] },
  },

  // ================================================================ MÀQUINA (electrònica): blau elèctric
  // Bobina de Tesla: base, el cilindre amb el bobinat de fil en espiral i el toroide de dalt; la bola de càrrega que
  // sura damunt del toroide és el que llança (en tocar, el raig salta de distracció en distracció)
  tesla: {
    svg: `${runeBase(TD_GLOW.gold)}<g class="b">${tube("M38 98 H82 V106 H38 Z", GQ, 5)}${tube("M50 50 V98 M70 50 V98", GQ, 4)}
      ${Array.from({ length: 12 }, (_, i) => tube(`M50 ${54 + i * 3.6} L70 ${52 + i * 3.6}`, "#b8f0ff", 1.4, 'opacity="0.8"')).join("")}
      <g class="torus">${tube("M38 44 C38 36 82 36 82 44 C82 52 38 52 38 44 Z", GQ, 6)}${tube("M50 44 C50 41 70 41 70 44 C70 47 50 47 50 44 Z", GQ, 2)}</g>
      ${core(60, 76, GQ, 3.2)}</g>
      <g class="al">${bolaTesla(60, 22)}</g>${sparks(GQ)}`,
    proj: bolaTesla(0, 0), throw: { l: [60, 22] },
  },
  // Rellotge de CPU: el cristall de quars de la placa (la càpsula de metall ovalada amb les dues potes) i, a la cara,
  // l'ona quadrada del rellotge: és el que llança a cada tic (baixa al camí) i es torna a dibuixar
  rellotge: {
    svg: `${runeBase(TD_RARITIES.epic.color)}<g class="b">${tube("M50 92 V104 M70 92 V104", "#d8dde6", 3)}
      <rect x="34" y="30" width="52" height="62" rx="20" fill="#12303f"/>${tube("M54 30 H66 A20 20 0 0 1 86 50 V72 A20 20 0 0 1 66 92 H54 A20 20 0 0 1 34 72 V50 A20 20 0 0 1 54 30 Z", GQ, 4.4)}
      ${tube("M44 40 H76", GQ, 1.4, 'opacity="0.5"')}${core(60, 82, GQ, 2.4)}
      <g class="al">${ONA_CPU}</g></g>${sparks(GQ)}`,
    proj: ONA_CPU, throw: { l: [60, 60] },
  },
  // Resistència: el cilindre amb les puntes bombades i les potes doblegades cap avall (punxada a la placa), amb les
  // bandes de colors de debò (marró, negre, roig, or = 1 kΩ). Llança la roja i la marró, que es tornen a pintar
  resistencia: {
    svg: `${runeBase(GQ)}<g class="b">${tube("M26 56 H20 V100 M94 56 H100 V100", "#d8dde6", 3)}
      <path d="${RES_BODY}" fill="#12303f"/>${tube(RES_BODY, GQ, 4)}
      ${banda(52, 47.5, 17, "#2a2f38", GQ)}${banda(82, 45.5, 21, TD_GLOW.gold)}${core(58, 56, GQ, 2)}
      <g class="al">${banda(64, 47.5, 17, "#ff5a4a")}</g><g class="ar">${banda(38, 45, 22, "#c97a3a")}</g></g>${sparks(GQ)}`,
    proj: banda(0, -8.5, 17, "#ff5a4a"), projR: banda(0, -11, 22, "#c97a3a"), throw: { l: [64, 56], r: [38, 56] },
  },
  // Condensador: les dues plaques paral·leles amb els fils (com el símbol del circuit), + a una i − a l'altra; entre les
  // plaques es veu com puja la càrrega (--q). No dispara: es carrega com un canó i, ple, llança l'electró gran
  condensador: {
    // gira sencer cap a la distracció (.aim, com el Vector): l'electró ix per la boca de dalt, entre les plaques
    svg: `${runeBase(TD_GLOW.myth)}<g class="b"><g class="aim">${tube("M22 70 H44 M76 70 H98 M22 70 V100 M98 70 V100", GQ, 3.4)}
      <rect class="charge" x="47" y="40" width="26" height="58" rx="2" fill="${GQ}" opacity="0.35"/>
      ${tube("M45 36 V102", GQ, 7)}${tube("M75 36 V102", GQ, 7)}
      ${tube("M30 52 H38 M34 48 V56", "#ffffff", 2.4)}${tube("M82 52 H90", "#ffffff", 2.4)}
      <g class="arc">${tube("M47 50 L54 56 L50 61 L58 66 L53 72 L60 78 L56 84 L66 90 L73 96", "#e8fbff", 1.6)}${tube("M73 44 L66 50 L70 56 L62 60", "#b8f0ff", 1.2)}</g>
      <g class="al"><g class="q">${electro(0, 0)}</g></g></g>${core(60, 108, TD_GLOW.myth, 3.4)}</g>${sparks(TD_GLOW.myth)}`,
    proj: `<g transform="scale(1.6)">${electro(0, 0)}</g>`, throw: { c: [60, 68] },
  },

  // ================================================================ FORESTAL: bioluminescència (verd fulla i ambre)
  // Mateix acabat de neó, però fet de coses del bosc. Les peces que llancen (al / ar) es tornen a formar al cos.
  // Pi: la silueta del pi a capes amb el tronc; les dues pinyes que li pengen són les que llança
  pi: {
    svg: `${runeBase(GM)}<g class="b"><g class="sway">${tube("M60 16 L76 38 H67 L84 60 H74 L92 84 H28 L46 60 H36 L53 38 H44 Z", GM, 6)}
      ${tube("M52 50 L60 44 L68 50 M46 72 L60 64 L74 72", GM, 2.4, 'opacity="0.7"')}</g>${tube("M60 84 V104", GB, 7)}${core(60, 76, GM, 3.4)}</g>
      <g class="al">${pinya(36, 68)}</g><g class="ar">${pinya(84, 68)}</g>${sparks(GM)}`,
    proj: pinya(0, 0), throw: { l: [36, 68], r: [84, 68] },
  },
  // ---- Fauna
  // Prismàtics: els binocles damunt d'un trípode, amb les dues lents; el reflex de cada lent és el que llança
  prismatics: {
    svg: `${runeBase(GF)}<g class="b">${tube("M60 74 L42 104 M60 74 L78 104 M60 74 V104", GB, 3)}
      ${tube("M36 30 h16 M68 30 h16", GF, 3)}<rect x="37" y="26" width="14" height="8" rx="3" fill="#0d2a2c"/><rect x="69" y="26" width="14" height="8" rx="3" fill="#0d2a2c"/>
      <rect x="30" y="34" width="28" height="42" rx="13" fill="#0d2a2c"/><rect x="62" y="34" width="28" height="42" rx="13" fill="#0d2a2c"/>
      ${tube("M43 34 h2 a13 13 0 0 1 13 13 v16 a13 13 0 0 1 -13 13 h-2 a13 13 0 0 1 -13 -13 v-16 a13 13 0 0 1 13 -13 Z M75 34 h2 a13 13 0 0 1 13 13 v16 a13 13 0 0 1 -13 13 h-2 a13 13 0 0 1 -13 -13 v-16 a13 13 0 0 1 13 -13 Z", GF, 3.4)}
      ${tube("M57 46 H63 M57 62 H63", GF, 3)}${tube("M44 58 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 M76 58 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0", "#bff7f0", 2.2)}
      ${core(60, 80, GF, 2.6)}</g>
      <g class="al">${LENT(44, 58)}</g><g class="ar">${LENT(76, 58)}</g>${sparks(GF)}`,
    proj: LENT(0, 0), throw: { l: [44, 58], r: [76, 58] },
  },
  // Canya de pescar: la canya inclinada amb el rodet a baix i l'ham penjant del fil a la punta (.tip: d'on ix el fil)
  canya: {
    svg: `${runeBase(GF)}<g class="b">${tube("M30 100 L98 22", GB, 4.4)}${tube("M44 84 l6 4 M60 66 l6 4 M76 48 l6 4", GF, 2.2)}
      ${tube("M40 92 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0", GF, 3)}${tube("M40 92 l6 -4", "#bff7f0", 2)}
      <circle class="tip" cx="98" cy="22" r="1.5" fill="#bff7f0"/><path class="fil" d="M98 22 V50" stroke="#bff7f0" stroke-width="1.2" opacity="0.8"/>${core(40, 92, GF, 2.4)}</g>
      <g class="al">${HAM(98, 58)}</g>${sparks(GF)}`,
    proj: HAM(0, 0), throw: { l: [98, 58] },
  },
  // Rusc d'abelles: el rusc de palla (anells que s'estrenyen cap amunt) penjat d'una branca, amb la porteta;
  // les dues abelles que volen al voltant són les que ix a picar
  rusc: {
    svg: `${runeBase(GF)}<g class="b">${tube("M18 22 Q60 14 104 24", GB, 4)}${tube("M60 18 V28", GB, 3)}
      <path d="M60 28 C80 28 90 48 90 70 C90 90 78 100 60 100 C42 100 30 90 30 70 C30 48 40 28 60 28 Z" fill="#3a2a10"/>
      ${[40, 52, 64, 76, 88].map((y, i) => tube(`M${36 - (i === 0 ? -6 : 0)} ${y} Q60 ${y + 6} ${84 + (i === 0 ? -6 : 0)} ${y}`, "#ffc23f", 2.6, 'opacity="0.85"')).join("")}
      <ellipse cx="60" cy="84" rx="7" ry="6" fill="#120c04"/>${tube("M53 84 a7 6 0 1 1 14 0", GF, 1.6)}${core(60, 60, "#ffc23f", 2.4)}</g>
      <g class="al">${ABELLA(24, 56)}</g><g class="ar">${ABELLA(98, 48)}</g>${sparks("#ffc23f")}`,
    proj: ABELLA(0, 0), throw: { l: [24, 56], r: [98, 48] },
  },
  // Cérvol de la brama: un tòtem de fusta tallada (tres blocs amb gravats que brillen) coronat pel cap del cérvol, de
  // cara, amb la cornamenta gran; quan brama, el tòtem s'encén de baix a dalt i la cornamenta resplendeix
  cervol: {
    svg: `${runeBase(TD_GLOW.myth)}<g class="b">
      <path d="M44 74 h32 v30 h-32 z M46 50 h28 v24 h-28 z" fill="#2a1a0c"/>${tube("M44 74 h32 v30 h-32 Z M46 50 h28 v24 h-28 Z", GB, 3)}
      <g class="gravats">${tube("M53 82 v14 M60 80 v18 M67 82 v14", GF, 2.2)}${tube("M52 70 l8 -8 l8 8 M52 62 l8 -8 l8 8", GF, 2.2)}</g>
      <g class="cap"><path d="M48 50 C46 38 52 30 60 30 C68 30 74 38 72 50 L66 58 H54 Z" fill="#2a1a0c"/>${tube("M48 50 C46 38 52 30 60 30 C68 30 74 38 72 50 L66 58 H54 Z", GB, 3)}
        ${tube("M48 38 L38 34 M72 38 L82 34", GB, 3)}${tube("M54 44 l4 2 M66 44 l-4 2", GF, 2)}
        <g class="antlers">${tube("M54 32 C50 22 44 14 34 8 M46 18 L38 20 M50 24 L42 28 M40 12 L36 4 M66 32 C70 22 76 14 86 8 M74 18 L82 20 M70 24 L78 28 M80 12 L84 4", "#e8ffd8", 3)}</g></g>
      ${core(60, 90, TD_GLOW.myth, 2.8)}</g>${sparks(TD_GLOW.myth)}`,
    proj: "",
  },
  // Anells del tronc: la secció d'un tronc dreta, amb l'escorça i els anells que s'encenen; l'anell del mig ix volant
  anells: {
    svg: `${runeBase(GM)}<g class="b">${tube("M60 26 C84 26 98 42 98 64 C98 88 82 102 60 102 C36 102 22 86 22 64 C22 42 38 26 60 26 Z", GB, 8)}
      <g class="rings">${tube("M60 37 A27 27 0 1 1 59.9 37", GM, 3)}${tube("M60 55 A9 9 0 1 1 59.9 55", GM, 2.6)}</g>
      ${tube("M66 40 L74 30", GB, 2.6)}${core(60, 64, GM, 3.4)}</g>
      <g class="al">${tube("M60 46 A18 18 0 1 1 59.9 46", "#e8ffb0", 3.4)}</g>${sparks(GM)}`,
    proj: tube("M0 -12 A12 12 0 1 1 -0.1 -12", "#e8ffb0", 3.6), throw: { c: [60, 64] },
  },
  // Contrafoc: el bidó de goteig dels incendis controlats (dipòsit, nansa i bec corbat); la flama del bec és el que tira
  contrafoc: {
    svg: `${runeBase(TD_GLOW.gold)}<g class="b">${tube("M40 52 H74 V100 H40 Z", "#ff8a3a", 7)}${tube("M44 52 V40 Q57 30 70 40 V52", "#ff8a3a", 4)}
      ${tube("M74 60 Q92 58 94 38", "#ffc23f", 4.4)}${tube("M46 66 H68 M46 80 H68", "#ff8a3a", 2, 'opacity="0.6"')}${core(57, 88, "#ffc23f", 3.4)}</g>
      <g class="al flicker">${flama(94, 28, 1.1)}</g>${sparks("#ff8a3a")}`,
    proj: flama(0, 0, 0.9), throw: { l: [94, 28] },
  },
  // Brigada forestal: el bidó de la torxa de degoteig del Contrafoc i, creuat darrere, el batefocs de la brigada;
  // la flama del broc és la que llança (i el front de foc que ix de les línies)
  brigada: {
    svg: `${runeBase(TD_GLOW.gold)}<g class="b">${tube("M84 104 L30 24", GB, 4.4)}<path d="M14 26 L30 10 L44 24 L28 40 Z" fill="#3a1408" stroke="#ff8a3a" stroke-width="3" stroke-linejoin="round"/>${tube("M21 27 L33 15 M27 33 L39 21", "#ff8a3a", 1.6, 'opacity="0.7"')}
      ${tube("M40 56 H74 V102 H40 Z", "#ff3b2a", 7)}${tube("M44 56 V44 Q57 34 70 44 V56", "#ff3b2a", 4)}
      ${tube("M74 64 Q92 62 94 42", "#ffc23f", 4.4)}${tube("M40 72 H74 M40 86 H74", "#ffc23f", 3, 'opacity="0.85"')}${core(57, 94, "#ffc23f", 3.2)}</g>
      <g class="al flicker">${flama(94, 32, 1.1)}</g>${sparks("#ff8a3a")}`,
    proj: flama(0, 0, 0.9), throw: { l: [94, 32] },
  },
  // Carrasca mil·lenària: tronc retorçut, capçada de fulles lobulades i arrels; la gla que penja és la que deixa caure
  carrasca: {
    svg: `${runeBase(TD_GLOW.myth)}<g class="b">${tube("M53 104 Q57 88 50 72 M67 104 Q63 88 72 70 M60 96 V74 M53 104 Q42 104 34 109 M67 104 Q78 104 86 109", GB, 6)}
      <g class="sway">${tube("M30 56 Q20 42 34 32 Q34 16 52 18 Q60 8 70 18 Q88 16 88 32 Q102 42 92 56 Q98 70 82 70 Q72 78 60 70 Q48 78 38 70 Q22 70 30 56 Z", GM, 6)}
      ${[[44, 42, -30], [62, 32, 10], [78, 46, 40], [54, 56, -10], [70, 58, 20]].map(([x, y, r]) => tube(`M${x - 6} ${y} Q${x} ${y - 6} ${x + 6} ${y} Q${x} ${y + 6} ${x - 6} ${y}`, GM, 2, `transform="rotate(${r} ${x} ${y})" opacity="0.8"`)).join("")}</g>
      ${core(60, 44, TD_GLOW.myth, 4)}</g>
      <g class="al">${gla(42, 80)}</g>${sparks(TD_GLOW.myth)}`,
    proj: gla(0, 0), throw: { l: [42, 80] },
  },
  // Brúixola: la caixa redona amb les marques. L'agulla té dues meitats iguals, la roja i la blanca: gira perquè la
  // que toca dispare apunte a l'enemic (la blanca ha de fer mitja volta) i la meitat llançada torna a créixer
  bruixola: {
    svg: `${runeBase(GN)}<g class="b">${tube("M60 34 A30 30 0 1 1 59.9 34", GN, 6)}
      ${tube("M60 40 V46 M60 82 V88 M36 64 H42 M78 64 H84", GN, 2.4)}${tube("M60 26 V34", GN, 4)}</g>
      <g class="aim"><g class="al">${agulla("#ff5a4a", "#ffd0c4", 60, 64)}</g><g class="ar">${agulla("#e9eef5", "#ffffff", 60, 64, 180)}</g>${core(60, 64, GN, 3)}</g>${sparks(GN)}`,
    proj: agulla("#ff5a4a", "#ffd0c4", -12, 0, 90), projR: agulla("#e9eef5", "#ffffff", -12, 0, 90), throw: { l: [60, 52], r: [60, 76] },
  },
  // Disàmara: dues sàmares (llavors alades) d'auró unides pel peduncle; la de l'esquerra vola girant fins a l'altra punta del mapa
  samara: {
    svg: `${runeBase(GN)}<g class="b">${tube("M60 82 Q62 94 60 104", GB, 3)}${core(60, 82, GN, 3)}</g>
      <g class="al"><g class="flutter">${samara(56, 80, -1, 1.05, -4)}</g></g><g class="ar"><g class="flutter">${samara(64, 80, 1, 1.05, 4)}</g></g>${sparks(GN)}`,
    // en l'aire gira en horitzontal com un helicòpter: la llavor davall i l'ala que fa voltes al seu voltant (vista de
    // costat, l'ala passa d'un costat a l'altre i s'estreny quan està de cara)
    proj: `<g class="samara-spin">${samara(0, 0, -1, 0.8, 18)}</g>`,
    projR: `<g class="samara-spin rev">${samara(0, 0, 1, 0.8, -18)}</g>`, throw: { l: [44, 58], r: [76, 58] },
  },
  // Anellador: una ploma gran amb l'anella al cànem; les dues anelles amb plaqueta dels costats són les que llança
  anellador: {
    svg: `${runeBase(TD_GLOW.gold)}<g class="b">${tube("M60 104 V26", "#fff3d8", 3)}
      ${tube("M60 26 Q40 44 44 84 L60 92 Q78 72 74 44 Q70 32 60 26 Z", GN, 5)}
      ${[40, 52, 64, 76].map(y => tube(`M60 ${y} L${48 + (y - 40) * 0.05} ${y + 8} M60 ${y} L${71 - (y - 40) * 0.05} ${y + 6}`, GN, 1.6, 'opacity="0.75"')).join("")}
      ${tube("M50 98 Q60 92 70 98 Q60 104 50 98", TD_GLOW.gold, 3)}${core(60, 58, TD_GLOW.gold, 3.4)}</g>
      <g class="al">${anella(30, 52, 0.8)}</g><g class="ar">${anella(90, 52, 0.8)}</g>${sparks(TD_GLOW.gold)}`,
    proj: anella(0, 0, 0.8), throw: { l: [30, 52], r: [90, 52] },
  },
  // Projecte integrador: el quadern de camp obert (en V) amb el pla dibuixat; al voltant orbiten les peces de tots
  // els mòduls (fulla, anella i flama), i és això el que llança
  projecte: {
    svg: `${runeBase(TD_GLOW.myth)}<g class="b">${tube("M60 58 L26 50 L26 92 L60 102 L94 92 L94 50 Z M60 58 V102", "#fff3d8", 4)}
      ${tube("M34 62 L42 56 L50 64 M34 76 Q42 70 52 78", GM, 2.2)}${tube("M77 62 L80 72 L90 75 L80 78 L77 88 L74 78 L64 75 L74 72 Z", GN, 2)}
      ${core(60, 80, TD_GLOW.myth, 3.6)}</g>
      <g class="al"><g class="orbit">${fulla(60, 22)}${anella(92, 42, 0.7)}${flama(28, 40, 0.6)}</g></g>${sparks(TD_GLOW.myth)}`,
    proj: `${fulla(-6, -4, 0.7)}${anella(8, 6, 0.55)}`, throw: { c: [60, 36] },
  },
};

// ---------------------------------------------------------------- DISTRACCIONS: icones corruptes, en roig i colors apagats
// viewBox 0 0 100 100, base a y ≈ 96
// Ulls i taques bioluminescents de les distraccions fosques de l'Abisme: segueixen sent siluetes negres, però el que
// brilla es veu de lluny (i davall de la foscor, s'endevina)
const eyeGlow = (x, y, r, c, pupil = true) => `<g class="eyeglow"><circle cx="${x}" cy="${y}" r="${(r * 2.6).toFixed(1)}" fill="${c}" opacity="0.28"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>${pupil ? `<circle cx="${x - r * 0.25}" cy="${y - r * 0.25}" r="${(r * 0.38).toFixed(1)}" fill="#fff"/>` : ""}</g>`;
const spotGlow = (pts, c) => pts.map(([x, y, r = 2.2]) => `<circle cx="${x}" cy="${y}" r="${(r * 2.2).toFixed(1)}" fill="${c}" opacity="0.22"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("");
const TD_ENEMY_GLOW = { paquet: "#7fd1ff", llauna: "#ff7a5a", router: "#7fd1ff", fumarolasil: "#ff7a3a", bombona: "#f2c200", illa: "#3cc46a", senyal: "#c58cff", cuc: "#8a7a5a", apagada: "#ffe27a", rap: "#ffe27a", mareanegra: "#ff8a3a", calamar: "#ffe27a", rumor: "#ff9ad8", tribunal: "#ffd27a", spam: "#b8ff4a", forkbomb: "#ff7a2f", videojoc: "#7a5cff", ransomware: "#ff3b4e", reels: "#ff5ab0", deadline: "#ff8a3a", notificacio: "#ffb347", procrastinacio: "#c7a4ff", son: "#7fb8ff", scroll: "#ff8a6a", meme: "#ffd23f", series: "#ff5a4a", diumenge: "#7fb8ff" };
const TD_ENEMY_ART = {
  // ---- Abisme (acte 2), mons 2 i 3. De perfil miren a l'esquerra
  // Paquet perdut: un sobre de dades amb aletes, que deixa una cua de bits
  paquet: `<ellipse cx="50" cy="96" rx="24" ry="3.5" fill="#7fd1ff" opacity="0.2"/>
    <g class="legs-a"><path d="M74 48 l14 -8 M74 56 l16 0 M74 64 l14 8" stroke="#7fd1ff" stroke-width="2.4" stroke-dasharray="3 4" stroke-linecap="round"/></g>
    <rect x="18" y="36" width="56" height="40" rx="5" fill="#1a2a3a" stroke="#7fd1ff" stroke-width="3"/><path d="M18 40 L46 60 L74 40" stroke="#7fd1ff" stroke-width="2.6" fill="none"/>
    <text x="46" y="73" font-size="11" font-weight="800" fill="#bfe4ff" text-anchor="middle">01</text><circle cx="28" cy="50" r="3" fill="#ffe27a"/>`,
  // Llauna: una llauna de refresc rovellada que roda, amb l'anella a dalt
  llauna: `<ellipse cx="50" cy="96" rx="22" ry="3.5" fill="#000" opacity="0.3"/>
    <g class="legs-a"><rect x="30" y="30" width="40" height="62" rx="6" fill="#c8402a" stroke="#6a1a0a" stroke-width="2.4"/>
    <rect x="30" y="46" width="40" height="18" fill="#f4f6f8" opacity="0.85"/><path d="M34 52 q8 -4 16 0 t16 0" stroke="#c8402a" stroke-width="2" fill="none"/>
    ${[[38, 78], [60, 36], [52, 84], [64, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#8a5a2a" opacity="0.8"/>`).join("")}</g>
    <ellipse cx="50" cy="30" rx="20" ry="5" fill="#aab3c0" stroke="#6b7480" stroke-width="1.6"/><path d="M50 30 q8 -8 14 -2 q-6 4 -14 2" fill="none" stroke="#d8dde6" stroke-width="2.4"/>`,
  // El Router caigut: una caixa amb antenes torçades i llumetes; un rellotge de càrrega gira davant
  router: `<ellipse cx="50" cy="96" rx="38" ry="4" fill="#7fd1ff" opacity="0.2"/>
    ${tube("M28 52 L18 20 M50 52 L52 14 M72 52 L84 22", "#aab3c0", 3)}
    <rect x="14" y="50" width="72" height="34" rx="6" fill="#1a1e28" stroke="#7fd1ff" stroke-width="3"/>
    <g class="legs-a">${[24, 34, 44, 54, 64, 74].map((x, i) => `<circle cx="${x}" cy="74" r="2.6" fill="${["#3cc46a", "#ffe27a", "#e0514a"][i % 3]}"/>`).join("")}</g>
    <g class="ring" style="transform-origin:50px 62px"><circle cx="50" cy="62" r="7" fill="none" stroke="#bfe4ff" stroke-width="2.4" stroke-dasharray="30 14"/></g>
    <path d="M86 84 l8 10 M14 84 l-6 10" stroke="#aab3c0" stroke-width="3" stroke-linecap="round"/>`,
  // La Fumarola del Silenci: una xemeneia negra que camina, amb fum fosc i bombolles
  fumarolasil: `<ellipse cx="50" cy="96" rx="34" ry="4" fill="#000" opacity="0.4"/>
    <path d="M22 94 L34 44 H66 L78 94 Z" fill="#2a2a30" stroke="#4a4a54" stroke-width="2.4"/><path d="M30 70 L70 70 M27 82 L73 82" stroke="#4a4a54" stroke-width="2"/>
    <ellipse cx="50" cy="44" rx="16" ry="5" fill="#ff7a3a" opacity="0.8"/>
    <g class="legs-a">${[[44, 30, 10], [56, 18, 12], [46, 6, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0c0c10" opacity="0.85"/>`).join("")}</g>
    ${[[20, 40, 4], [82, 34, 5], [76, 58, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#e6fbff" stroke-width="1.6"/>`).join("")}
    <circle cx="40" cy="60" r="3" fill="#ff7a3a"/><circle cx="58" cy="60" r="3" fill="#ff7a3a"/>`,
  // La Bombona: una bombona de busseig groga amb la vàlvula, que perd aire
  bombona: `<ellipse cx="50" cy="96" rx="32" ry="4" fill="#000" opacity="0.3"/>
    <g class="legs-a"><rect x="24" y="34" width="52" height="58" rx="22" fill="#f2c200" stroke="#8a6a00" stroke-width="2.6"/>
    <path d="M30 52 H70 M30 74 H70" stroke="#8a6a00" stroke-width="2" opacity="0.6"/><path d="M34 44 Q40 40 46 44" stroke="#fff6c0" stroke-width="3" fill="none"/></g>
    <rect x="42" y="22" width="16" height="14" rx="3" fill="#aab3c0" stroke="#4b5361" stroke-width="2"/><circle cx="62" cy="26" r="6" fill="#e0514a" stroke="#6a1a0a" stroke-width="2"/>
    ${[[70, 16, 4], [78, 8, 3], [66, 6, 2.4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#e6fbff" stroke-width="1.4"/>`).join("")}`,
  // L'Illa de plàstic: un munt de bosses, ampolles i taps que sura
  illa: `<ellipse cx="50" cy="96" rx="44" ry="5" fill="#000" opacity="0.3"/>
    <path d="M6 86 Q14 56 40 54 Q60 46 82 58 Q96 70 94 88 Z" fill="#3a6a6a" stroke="#1a3a3a" stroke-width="2.4"/>
    <g class="legs-a"><rect x="20" y="58" width="12" height="26" rx="4" transform="rotate(-20 26 70)" fill="#7fd4ff" opacity="0.85" stroke="#2a7ad8" stroke-width="1.4"/>
    <rect x="60" y="52" width="10" height="24" rx="3" transform="rotate(25 65 64)" fill="#3cc46a" opacity="0.85" stroke="#145a2a" stroke-width="1.4"/>
    <path d="M38 64 Q34 46 46 42 H56 Q66 46 62 64 Q50 70 38 64 Z" fill="#eef4fb" opacity="0.8" stroke="#c8d4e2" stroke-width="1.6"/></g>
    ${[[30, 82, "#e0514a"], [52, 80, "#ffe27a"], [76, 80, "#c58cff"], [86, 70, "#ffa24a"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c}" stroke="#000" stroke-opacity="0.3"/>`).join("")}
    <path d="M0 90 Q10 86 20 90 T40 90 T60 90 T80 90 T100 90" stroke="#bfe4ff" stroke-width="2" fill="none" opacity="0.6"/>`,
  // Senyal fantasma: unes barres de cobertura translúcides amb ull, que s'esfumen per darrere
  senyal: `<ellipse cx="50" cy="96" rx="22" ry="3.5" fill="#c58cff" opacity="0.2"/>
    <g opacity="0.8"><path d="M24 40 Q50 20 76 40 L78 86 Q70 80 62 86 Q54 80 46 86 Q38 80 30 86 Q26 82 22 86 Z" fill="#2a1a40" stroke="#c58cff" stroke-width="2.4"/></g>
    <g class="legs-a">${[0, 1, 2, 3].map(i => `<rect x="${32 + i * 9}" y="${70 - i * 8}" width="6" height="${8 + i * 8}" rx="1" fill="#c58cff" opacity="${0.4 + i * 0.15}"/>`).join("")}</g>
    <circle cx="36" cy="44" r="4" fill="#fff"/><circle cx="35" cy="44" r="2" fill="#2a1a40"/>`,
  // Cuc de quitrà: un cuc negre i lluent envoltat d'una taca de foscor
  cuc: `<ellipse cx="50" cy="80" rx="46" ry="22" fill="#000" opacity="0.45" class="tar-halo"/>
    <g class="legs-a"><path d="M14 78 C22 62 34 62 42 74 C50 86 62 86 70 72 C76 62 86 62 90 70" stroke="#14100a" stroke-width="18" fill="none" stroke-linecap="round"/>
    <path d="M14 78 C22 62 34 62 42 74 C50 86 62 86 70 72 C76 62 86 62 90 70" stroke="#3a3020" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="2 10"/></g>
    <path d="M18 70 q4 -3 8 0" stroke="#8a7a5a" stroke-width="1.6" fill="none"/>${eyeGlow(16, 75, 2.8, "#ffb347")}
    ${spotGlow([[42, 76, 1.6], [70, 70, 1.6], [86, 66, 1.4]], "#ff8a3a")}`,
  // L'Apagada: un endoll gegant arrencat, amb el cable que s'arrossega i la bombeta fosa
  apagada: `<ellipse cx="50" cy="96" rx="36" ry="4" fill="#000" opacity="0.4"/>
    <path d="M90 86 C76 96 64 80 52 88" stroke="#1a1e28" stroke-width="8" fill="none" stroke-linecap="round"/>
    <rect x="16" y="40" width="40" height="48" rx="8" fill="#2a2e38" stroke="#aab3c0" stroke-width="2.6"/>
    ${tube("M26 40 V24 M46 40 V24", "#d8dde6", 4)}
    <g class="legs-a"><circle cx="70" cy="44" r="14" fill="#3a3a44" stroke="#6b7480" stroke-width="2"/><path d="M64 40 l12 8 M76 40 l-12 8" stroke="#e0514a" stroke-width="2.4"/><rect x="64" y="56" width="12" height="8" rx="2" fill="#6b7480"/></g>
    <circle cx="28" cy="60" r="3" fill="#ffe27a" opacity="0.4"/><circle cx="44" cy="60" r="3" fill="#ffe27a" opacity="0.4"/>`,
  // El Rap de la fosa: un peix enorme i fosc amb una boca plena de dents i l'esquer de llum penjat del cap
  rap: `<ellipse cx="50" cy="96" rx="40" ry="4" fill="#000" opacity="0.4"/>
    <path d="M10 60 C12 36 40 26 66 34 C82 40 92 52 94 64 C88 78 70 90 46 88 C26 86 10 78 10 60 Z" fill="#1a1426" stroke="#3a2a4a" stroke-width="2.4"/>
    <path d="M94 64 L106 50 L104 78 Z" fill="#1a1426" stroke="#3a2a4a" stroke-width="2"/>
    <path d="M10 62 C20 56 32 58 40 62 C32 72 20 74 10 68 Z" fill="#0a0610"/>${[14, 20, 26, 32].map(x => `<path d="M${x} 59 l2 5 l2 -5 M${x} 70 l2 -4 l2 4" stroke="#e6e6e6" stroke-width="1.2" fill="none"/>`).join("")}
    ${eyeGlow(44, 46, 3.6, "#9dfcff")}${spotGlow([[58, 60], [70, 56], [76, 68, 1.8]], "#5ff0ff")}
    <g class="legs-a"><path d="M40 32 C40 14 24 6 14 14" stroke="#3a2a4a" stroke-width="2.4" fill="none"/><circle cx="14" cy="16" r="6" fill="#ffe27a"/><circle cx="14" cy="16" r="12" fill="#ffe27a" opacity="0.25"/></g>`,
  // La Marea negra: una onada de petroli que avança, amb reflexos irisats
  mareanegra: `<ellipse cx="50" cy="96" rx="44" ry="5" fill="#000" opacity="0.5"/>
    <path d="M4 94 C6 60 24 30 52 26 C76 22 92 40 90 56 C84 46 72 44 64 52 C74 56 80 70 78 94 Z" fill="#0c0a08" stroke="#2a241a" stroke-width="2.4"/>
    <g class="legs-a"><path d="M20 70 Q36 60 52 66 M24 82 Q40 74 60 80" stroke="url(#tdb-sheen)" stroke-width="3" fill="none" opacity="0.7"/></g>
    <path d="M52 26 C60 18 72 18 80 26" stroke="#3a3428" stroke-width="3" fill="none"/>
    ${eyeGlow(30, 50, 3.6, "#ff8a3a")}${eyeGlow(44, 44, 3.6, "#ff8a3a")}`,
  // El Calamar de petroli: un calamar negre amb els tentacles i taques de petroli
  calamar: `<ellipse cx="50" cy="96" rx="36" ry="4" fill="#000" opacity="0.4"/>
    <path d="M60 18 C82 24 90 44 80 58 L40 62 C32 44 40 22 60 18 Z" fill="#14100a" stroke="#3a3028" stroke-width="2.4"/>
    <path d="M60 18 L64 6 L70 18" fill="#14100a" stroke="#3a3028" stroke-width="2"/>
    <g class="legs-a">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${44 + i * 7} 60 C${40 + i * 7} 74 ${30 + i * 6} 84 ${18 + i * 6} ${90 - (i % 2) * 4}" stroke="#14100a" stroke-width="${5 - i * 0.4}" fill="none" stroke-linecap="round"/>`).join("")}</g>
    <circle cx="50" cy="46" r="13" fill="#ffe27a" opacity="0.25"/><circle cx="50" cy="46" r="5" fill="#ffe27a"/><circle cx="49" cy="46" r="2.4" fill="#14100a"/>
    ${spotGlow([[66, 30, 1.8], [74, 44, 1.8], [58, 56, 1.6]], "#c89aff")}
    ${[[70, 34], [62, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="url(#tdb-sheen)" opacity="0.8"/>`).join("")}`,
  // ---- Abisme (acte 2), món 1. De perfil miren a l'esquerra
  // Interferència: un peix fet de soroll estàtic (ratlles grises que tremolen) amb el contorn de senyal elèctric
  interf: `<ellipse cx="50" cy="96" rx="26" ry="3.5" fill="#bfe4ff" opacity="0.2"/>
    <path d="M18 52 Q40 26 70 44 L88 30 L84 52 L88 74 L70 60 Q40 78 18 52 Z" fill="#1a1e28"/>
    <g class="legs-a">${[36, 42, 48, 54, 60, 66].map((y, i) => `<path d="M${24 + (i % 2) * 6} ${y} H${64 - (i % 3) * 4}" stroke="${["#aab3c0", "#e6e6e6", "#6b7480"][i % 3]}" stroke-width="2.4" stroke-dasharray="${3 + i % 3} ${2 + (i % 2) * 2}"/>`).join("")}</g>
    ${tube("M18 52 Q40 26 70 44 L88 30 L84 52 L88 74 L70 60 Q40 78 18 52 Z", "#7fd1ff", 2.6)}<circle cx="28" cy="48" r="3.4" fill="#7fd1ff"/>`,
  // Bossa de plàstic: sura com una medusa; les nanses a dalt i tires de plàstic penjant
  bossa: `<ellipse cx="50" cy="96" rx="24" ry="3.5" fill="#fff" opacity="0.15"/>
    <g class="legs-a"><path d="M30 58 Q26 72 32 86 M42 60 Q40 76 46 90 M56 60 Q60 76 54 88 M68 58 Q74 70 68 84" stroke="#e8eef6" stroke-width="3" fill="none" opacity="0.7" stroke-linecap="round"/></g>
    <path d="M26 58 Q22 30 36 22 H64 Q78 30 74 58 Q50 66 26 58 Z" fill="#eef4fb" opacity="0.75" stroke="#c8d4e2" stroke-width="2"/>
    <path d="M36 22 Q34 8 44 10 Q48 16 46 24 M64 22 Q66 8 56 10 Q52 16 54 24" stroke="#c8d4e2" stroke-width="3" fill="none"/>
    <path d="M34 30 Q40 44 36 54 M60 30 Q56 44 62 54" stroke="#fff" stroke-width="2" opacity="0.7" fill="none"/>`,
  // El Cable trencat: un tram de cable submarí gruixut que s'arrossega; el cap partit treu espurnes i fils de coure
  cabletrencat: `<ellipse cx="50" cy="96" rx="40" ry="4" fill="#ffe27a" opacity="0.18"/>
    <path d="M92 70 C78 92 60 60 44 76 C32 88 22 78 20 64" stroke="#1a1e28" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M92 70 C78 92 60 60 44 76 C32 88 22 78 20 64" stroke="#3a4250" stroke-width="12" fill="none" stroke-linecap="round"/>
    ${[78, 62, 46, 32].map(x => `<path d="M${x} 66 v20" stroke="#f2c200" stroke-width="2" opacity="0.6"/>`).join("")}
    <g class="legs-a"><path d="M20 62 l-10 -8 M20 62 l-12 2 M20 62 l-8 10 M20 62 l-2 -12" stroke="#e8964a" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M8 50 l4 6 -6 2 5 6 M4 66 l6 2 -4 5 6 3" stroke="#ffe27a" stroke-width="2.2" fill="none"/></g><circle cx="20" cy="62" r="6" fill="#ffe27a" opacity="0.5"/>`,
  // La Murena del Silenci: el cap i el coll llarg que ixen ondulant, la boca oberta amb dents, verd fosc amb taques
  murena: `<ellipse cx="50" cy="96" rx="40" ry="4" fill="#4ad8ff" opacity="0.15"/>
    <path d="M96 88 C80 92 74 70 62 72 C52 74 52 90 40 88 C30 86 30 64 22 58" stroke="#2a4a3a" stroke-width="22" fill="none" stroke-linecap="round"/>
    ${spotGlow([[84, 86, 2.6], [66, 74, 2.6], [48, 86, 2.6], [34, 72, 2.6]], "#d8f060")}
    <path d="M30 60 Q14 40 4 50 L18 58 L4 62 Q14 74 30 66 Z" fill="#2a4a3a"/><path d="M6 51 L18 58 L6 61" fill="#4a0a14"/>
    <path d="M8 52 l3 3 3 -3 3 3 M8 61 l3 -3 3 3 3 -3" stroke="#fff" stroke-width="1.4" fill="none"/>
    <circle cx="22" cy="50" r="9" fill="#e6f0a0" opacity="0.28"/><circle cx="22" cy="50" r="3.6" fill="#e6f0a0"/><circle cx="21" cy="50" r="1.6" fill="#1a1e28"/>
    <path d="M40 46 Q60 40 74 52" stroke="#3a6a4a" stroke-width="4" fill="none"/>`,
  // La Taca d'oli: una taca negra de petroli que s'arrossega, amb reflexos irisats i gotes
  tacaoli: `<ellipse cx="50" cy="96" rx="44" ry="4" fill="#000" opacity="0.3"/>
    <path d="M8 88 Q4 66 20 58 Q22 40 42 42 Q54 28 70 40 Q92 42 90 64 Q98 80 86 90 Z" fill="#0e0c0a"/>
    <path d="M24 64 Q40 54 56 62 Q70 70 82 62" stroke="url(#td-oil-sheen)" stroke-width="5" fill="none" opacity="0.8"/>
    <path d="M34 50 Q46 44 58 50" stroke="#7a5ac8" stroke-width="3" fill="none" opacity="0.6"/>${eyeGlow(34, 76, 3, "#c89aff")}${eyeGlow(48, 75, 3, "#c89aff")}
    <g class="legs-a"><path d="M18 90 q-2 6 2 8 M60 90 q-2 7 2 9" stroke="#0e0c0a" stroke-width="5" stroke-linecap="round"/></g>
    <defs><linearGradient id="td-oil-sheen" x1="0" x2="1"><stop offset="0" stop-color="#4ad8ff"/><stop offset="0.5" stop-color="#c89aff"/><stop offset="1" stop-color="#7fd49c"/></linearGradient></defs>`,
  // La Xarxa fantasma: una xarxa de pesca perduda, mig transparent, amb boies taronja i un ham
  xarxafantasma: `<ellipse cx="50" cy="96" rx="40" ry="4" fill="#bfe4ff" opacity="0.15"/>
    <path d="M10 30 Q50 14 90 30 L82 84 Q50 96 18 84 Z" fill="#bfe4ff" opacity="0.08"/>
    <g opacity="0.75">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${10 + i * 2} ${30 + i * 10} Q50 ${16 + i * 13} ${90 - i * 2} ${30 + i * 10}" stroke="#d8e4f0" stroke-width="1.6" fill="none"/>`).join("")}
    ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${14 + i * 12} 26 Q${16 + i * 11} 60 ${20 + i * 10} 88" stroke="#d8e4f0" stroke-width="1.6" fill="none"/>`).join("")}</g>
    <g class="legs-a">${[[14, 28], [38, 20], [62, 20], [86, 28]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#ff8a1f" stroke="#c8641a" stroke-width="1.4"/>`).join("")}</g>
    <path d="M50 88 v8 q0 4 -4 4 q-4 0 -4 -4" stroke="#aab3c0" stroke-width="2.4" fill="none"/>`,
  // Rumor: una bafarada de còmic amb els tres punts (algú està escrivint…) i les ones del xiuxiueig que s'escampen
  rumor: `<ellipse cx="50" cy="96" rx="26" ry="4" fill="#ff9ad8" opacity="0.22"/>
    <g class="ring" style="transform-origin:50px 52px">${tube("M14 34 Q6 52 14 70 M86 34 Q94 52 86 70", "#ff9ad8", 2, 'opacity="0.55"')}</g>
    <path d="M22 30 H78 Q86 30 86 38 V62 Q86 70 78 70 H48 L34 84 L36 70 H22 Q14 70 14 62 V38 Q14 30 22 30 Z" fill="#2a0f20"/>
    ${tube("M22 30 H78 Q86 30 86 38 V62 Q86 70 78 70 H48 L34 84 L36 70 H22 Q14 70 14 62 V38 Q14 30 22 30 Z", "#ff9ad8", 3.6)}
    <g class="legs-a">${[34, 50, 66].map((x, i) => `<circle cx="${x}" cy="50" r="5" fill="#ffd8f0" opacity="${0.5 + i * 0.25}"/>`).join("")}</g>`,
  // El Tribunal: un faristol del tribunal amb el birret de graduació damunt i el micròfon; la franja del davant pren el
  // color de l'element al qual és feble (--shift)
  tribunal: `<ellipse cx="50" cy="96" rx="34" ry="4.5" fill="#ffd27a" opacity="0.3"/>
    <path d="M24 50 H76 L72 92 H28 Z" fill="#2a1a10"/>${tube("M24 50 H76 L72 92 H28 Z", "#ffd27a", 3.4)}
    <rect x="30" y="62" width="40" height="10" rx="2" style="fill:var(--shift,#ffd27a)" opacity="0.85"/>
    ${tube("M60 50 Q64 38 58 30", "#d8dde6", 2)}<circle cx="57" cy="29" r="4" fill="#3a3a44" stroke="#d8dde6" stroke-width="1.6"/>
    <path d="M18 22 L50 10 L82 22 L50 34 Z" fill="#141018" stroke="#ffd27a" stroke-width="2.4" stroke-linejoin="round"/><rect x="38" y="28" width="24" height="10" rx="2" fill="#141018" stroke="#ffd27a" stroke-width="2"/>
    <g class="tail" style="transform-origin:76px 22px">${tube("M76 22 L84 38", "#ffd27a", 1.8)}<circle cx="84" cy="40" r="3" style="fill:var(--shift,#ffd27a)"/></g>`,
  // Spam: un sobre de correu groc-verd neó amb una @ al segell, que tremola; en vénen molts alhora
  spam: `<ellipse cx="50" cy="96" rx="24" ry="3.5" fill="#b8ff4a" opacity="0.22"/>
    <g class="legs-a"><rect x="20" y="40" width="60" height="42" rx="5" fill="#141a08"/>${tube("M25 40 H75 Q80 40 80 45 V77 Q80 82 75 82 H25 Q20 82 20 77 V45 Q20 40 25 40 Z", "#b8ff4a", 3.6)}
    ${tube("M22 44 L50 66 L78 44", "#e4ff9a", 2.6)}<circle cx="68" cy="34" r="10" fill="#ff4a5a"/>${glyphText(68, 38.5, 13, "@", "#fff")}</g>`,
  // Fork bomb: una bomba rodona amb la metxa encesa, i dins un arbre de processos que es ramifica (cada node en fa dos)
  forkbomb: `<ellipse cx="50" cy="96" rx="34" ry="4.5" fill="#ff7a2f" opacity="0.3"/>
    <circle cx="48" cy="60" r="32" fill="#1a0e08"/>${tube("M48 28 A32 32 0 1 1 47.9 28", "#ff7a2f", 4)}
    <rect x="42" y="20" width="12" height="10" rx="2" fill="#3a2a20" stroke="#ff7a2f" stroke-width="2"/>
    ${tube("M48 20 Q52 8 62 8 Q70 8 72 2", "#c8a07a", 2.4)}<g class="badge"><circle cx="72" cy="2" r="6" fill="#ffc23f" opacity="0.6"/><circle cx="72" cy="2" r="3" fill="#fff"/></g>
    ${tube("M48 44 V54 M48 54 L36 64 M48 54 L60 64 M36 64 L30 76 M36 64 L42 76 M60 64 L54 76 M60 64 L66 76", "#ffb07a", 2.2)}
    ${[[48, 44], [36, 64], [60, 64], [30, 76], [42, 76], [54, 76], [66, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#ffd8b0"/>`).join("")}`,
  notificacio: `<ellipse cx="50" cy="96" rx="16" ry="3.5" fill="${TD_GLOW.bad}" opacity="0.25"/>
    ${tube("M30 70 C34 62 32 50 34 42 C37 30 63 30 66 42 C68 50 66 62 70 70 Z M44 78 Q50 84 56 78", "#ffb347", 4.6)}
    <g class="badge"><circle cx="70" cy="30" r="16" fill="${TD_GLOW.bad}" opacity="0.25"/><circle cx="70" cy="30" r="11" fill="${TD_GLOW.bad}"/>
    <text x="70" y="35" font-size="14" font-weight="900" text-anchor="middle" fill="#fff" font-family="system-ui">1</text></g>`,
  procrastinacio: `<ellipse cx="50" cy="96" rx="38" ry="4" fill="#9b6cd6" opacity="0.25"/>
    <path d="M10 92 C8 68 26 52 50 52 C76 52 92 68 90 92 Z" fill="#2a1f3d" stroke="#9b6cd6" stroke-width="4"/>
    ${tube("M50 62 A16 16 0 1 1 49.9 62 M50 70 V78 L56 82", "#c7a4ff", 3.4)}
    <text class="zz" x="70" y="46" font-size="12" font-weight="800" fill="#c7a4ff" font-family="ui-monospace, monospace">demà</text>`,
  son: `<ellipse cx="50" cy="96" rx="24" ry="3.5" fill="#4aa8ff" opacity="0.2"/>
    ${tube("M58 22 C40 26 34 46 42 60 C50 74 70 74 80 64 C64 66 52 56 52 42 C52 32 56 26 58 22 Z", "#7fb8ff", 4)}
    <g class="zz">${glyphText(30, 70, 22, "Z", "#7fb8ff")}${glyphText(18, 48, 14, "z", "#7fb8ff")}</g>`,
  scroll: `<ellipse cx="50" cy="96" rx="18" ry="3.5" fill="${TD_GLOW.bad}" opacity="0.2"/>
    ${tube("M32 16 H68 Q74 16 74 22 V82 Q74 88 68 88 H32 Q26 88 26 82 V22 Q26 16 32 16 Z", "#ff8a6a", 4)}
    <svg x="30" y="22" width="40" height="60" viewBox="30 22 40 60"><g class="feed">${[24, 34, 44, 54, 64, 74, 84, 94].map((y, i) => `<rect x="34" y="${y}" width="${i % 2 ? 20 : 30}" height="4" rx="2" fill="#ffd0c4" opacity="0.85"/>`).join("")}</g></svg>`,
  meme: `<ellipse cx="50" cy="96" rx="22" ry="3.5" fill="#ffd23f" opacity="0.2"/>
    ${tube("M50 22 A32 32 0 1 1 49.9 22", "#ffd23f", 4.4)}
    ${tube("M32 44 L42 50 L32 56 M68 44 L58 50 L68 56 M32 64 Q50 86 68 64 Z", "#ffd23f", 3.4)}`,
  series: `<ellipse cx="50" cy="96" rx="36" ry="4.5" fill="${TD_GLOW.bad}" opacity="0.3"/>
    <g class="ant">${tube("M36 18 L48 30 M64 18 L52 30", TD_GLOW.bad, 4.6)}</g>${tube("M14 30 H86 Q90 30 90 34 V82 Q90 86 86 86 H14 Q10 86 10 82 V34 Q10 30 14 30 Z", TD_GLOW.bad, 4.6)}
    <path d="M42 46 L62 58 L42 70 Z" fill="#fff" stroke="${TD_GLOW.bad}" stroke-width="3" stroke-linejoin="round"/>
    <g class="badge">${glyphText(72, 80, 9, "EP 99", TD_GLOW.bad)}</g>`,
  // Pestanyes obertes: finestra del navegador amb tres pestanyes dalt (la de davant encesa) i dues finestres més darrere
  pestanyes: `<ellipse cx="50" cy="96" rx="34" ry="4" fill="#5ad8ff" opacity="0.22"/>
    ${tube("M26 34 H82 V74 H26 Z", "#2a6a8a", 3)}${tube("M20 40 H76 V80 H20 Z", "#3a8aaa", 3)}
    <path d="M14 46 H74 V88 H14 Z" fill="#0b1a24"/>
    ${tube("M14 50 H74 V88 H14 Z", "#5ad8ff", 4)}
    ${tube("M16 50 L19 40 H34 L37 50 M37 50 L40 42 H52 L55 50 M55 50 L58 42 H68 L71 50", "#5ad8ff", 3)}
    <path d="M19 41 H34 L37 50 H16 Z" fill="#5ad8ff" opacity="0.35"/>
    ${tube("M22 60 H62 M22 68 H52 M22 76 H58", "#bfeeff", 2.4, 'opacity="0.7"')}
    <g class="badge">${tube("M80 38 V50 M74 44 H86", "#ffd84a", 3.2)}</g>`,
  // Pestanya: una sola, menuda, amb la creueta de tancar
  pestanyeta: `<ellipse cx="50" cy="96" rx="20" ry="3" fill="#5ad8ff" opacity="0.2"/>
    <path d="M18 88 L26 56 H74 L82 88 Z" fill="#0b1a24"/>${tube("M18 88 L26 56 H74 L82 88 Z", "#5ad8ff", 4)}
    ${tube("M40 66 L52 78 M52 66 L40 78", "#bfeeff", 3)}`,
  // L'Algoritme: un ull gran dins d'un botó de «play», amb miniatures de vídeos que li giren al voltant. L'iris i
  // les miniatures agafen el color de l'element a què és feble ara (--shift, el posa el combat)
  algoritme: `<ellipse cx="50" cy="96" rx="36" ry="4.5" fill="#ff5ab0" opacity="0.28"/>
    <g class="ring" style="transform-origin:50px 52px">${[0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * Math.PI * 2, x = 50 + Math.cos(a) * 40, y = 52 + Math.sin(a) * 40;
      return `<rect x="${(x - 7).toFixed(1)}" y="${(y - 5).toFixed(1)}" width="14" height="10" rx="2" fill="#141024" style="stroke:var(--shift,#ff5ab0)" stroke-width="2"/><path d="M${(x - 2).toFixed(1)} ${(y - 3).toFixed(1)} L${(x + 3).toFixed(1)} ${y.toFixed(1)} L${(x - 2).toFixed(1)} ${(y + 3).toFixed(1)} Z" fill="#fff" opacity="0.8"/>`; }).join("")}</g>
    <path d="M30 24 L80 52 L30 80 Z" fill="none" stroke="#ff5ab0" stroke-width="11" stroke-linejoin="round" opacity="0.18"/>
    <path d="M30 24 L80 52 L30 80 Z" fill="#141024" stroke="#ff5ab0" stroke-width="4" stroke-linejoin="round"/>
    <path d="M30 52 Q44 38 58 52 Q44 66 30 52 Z" fill="#fff"/>
    <circle cx="44" cy="52" r="8" style="fill:var(--shift,#ff5ab0)"/><circle cx="44" cy="52" r="3.4" fill="#000"/><circle cx="41.5" cy="49.5" r="1.6" fill="#fff"/>`,
  // Videojoc: un comandament amb la creu i els botons de colors; dalt, un «+1 nivell» que puja
  videojoc: `<ellipse cx="50" cy="96" rx="30" ry="4" fill="#7a5cff" opacity="0.25"/>
    <path d="M22 50 C14 50 8 62 10 76 C12 88 22 90 28 82 L36 72 H64 L72 82 C78 90 88 88 90 76 C92 62 86 50 78 50 Z" fill="#160f2a"/>
    ${tube("M22 50 C14 50 8 62 10 76 C12 88 22 90 28 82 L36 72 H64 L72 82 C78 90 88 88 90 76 C92 62 86 50 78 50 Z", "#7a5cff", 3.6)}
    ${tube("M28 56 V68 M22 62 H34", "#bfb0ff", 2.6)}${[[70, 56, "#ff5a6a"], [78, 62, "#3fdc8a"], [62, 62, "#4ad8ff"], [70, 68, "#ffd84a"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${c}"/>`).join("")}
    <g class="badge">${glyphText(50, 38, 11, "+1", "#bfb0ff")}</g>`,
  // Ransomware: un cadenat roig amb la calavera al pany i monedes que el volten (el rescat)
  ransomware: `<ellipse cx="50" cy="96" rx="34" ry="4.5" fill="#ff3b4e" opacity="0.3"/>
    ${tube("M34 46 V32 A16 16 0 0 1 66 32 V46", "#ff8a8a", 5)}
    <rect x="22" y="44" width="56" height="46" rx="8" fill="#2a0c10"/>${tube("M30 44 H70 Q78 44 78 52 V82 Q78 90 70 90 H30 Q22 90 22 82 V52 Q22 44 30 44 Z", "#ff3b4e", 4)}
    <path d="M42 62 C42 54 58 54 58 62 C58 66 55 68 54 72 H46 C45 68 42 66 42 62 Z" fill="#fff"/><circle cx="46.5" cy="62" r="2.4" fill="#2a0c10"/><circle cx="53.5" cy="62" r="2.4" fill="#2a0c10"/>
    <g class="ring" style="transform-origin:50px 66px">${[0, 1, 2, 3].map(i => { const a = i / 4 * Math.PI * 2, x = 50 + Math.cos(a) * 40, y = 66 + Math.sin(a) * 36; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="#ffc23f" stroke="#8a5a1a" stroke-width="1.4"/>`; }).join("")}</g>`,
  // Reels: un mòbil dret amb el «play» i, damunt, el cor de «m'agrada» que palpita; a la dreta, la barra que avança
  reels: `<ellipse cx="50" cy="96" rx="20" ry="3.5" fill="#ff5ab0" opacity="0.22"/>
    <rect x="30" y="18" width="40" height="72" rx="8" fill="#1a0f1a"/>${tube("M38 18 H62 Q70 18 70 26 V82 Q70 90 62 90 H38 Q30 90 30 82 V26 Q30 18 38 18 Z", "#ff5ab0", 4)}
    <path d="M44 44 L60 54 L44 64 Z" fill="#fff" stroke="#ff5ab0" stroke-width="2" stroke-linejoin="round"/>${tube("M64 30 V78", "#ff9ad8", 2, 'opacity="0.6"')}
    <g class="badge"><path d="M50 32 C46 26 38 30 42 36 L50 42 L58 36 C62 30 54 26 50 32 Z" fill="#ff3b6a" stroke="#fff" stroke-width="1.4"/></g>
    ${tube("M38 80 H56", "#ff9ad8", 2.4)}`,
  // La data d'entrega: un full de calendari amb el dia encerclat en roig i un rellotge que corre; flames a les vores
  deadline: `<ellipse cx="50" cy="96" rx="36" ry="4.5" fill="#ff8a3a" opacity="0.3"/>
    <path d="M18 24 H82 V90 H18 Z" fill="#1a120c"/>${tube("M18 24 H82 V90 H18 Z M18 38 H82 M32 16 V30 M68 16 V30", "#ff8a3a", 4)}
    ${[[30, 52], [44, 52], [58, 52], [30, 66], [44, 66], [30, 80]].map(([x, y]) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" rx="1.5" fill="#5a3a24"/>`).join("")}
    ${tube("M66 74 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0", TD_GLOW.bad, 3.4)}<g class="ring" style="transform-origin:66px 74px">${tube("M66 74 V66 M66 74 L71 77", "#fff", 2)}</g>
    <g class="badge">${tube("M14 30 Q10 20 16 12 Q16 20 22 22 M86 30 Q90 20 84 12 Q84 20 78 22", "#ffb347", 2.4)}</g>`,
  diumenge: `<ellipse cx="50" cy="96" rx="34" ry="4.5" fill="#4a7fc8" opacity="0.3"/>
    ${tube("M60 10 C34 12 16 34 18 58 C20 82 44 96 68 90 C48 84 34 68 36 48 C38 30 50 16 60 10 Z", "#7fb8ff", 4.4)}
    ${tube("M54 34 H88 V74 H54 Z M54 44 H88", TD_GLOW.bad, 3.4)}
    ${glyphText(71, 66, 16, "DG", "#7fb8ff", "system-ui")}`,
};

// ---------------------------------------------------------------- DISTRACCIONS DEL BOSC: les mateixes, disfressades
// Mateix truc i mateix nom; al bosc pareixen bestioles i plantes (TD_FOREST_ENEMIES a data.js). viewBox 0 0 100 100, base a y ≈ 96.
// De perfil miren a l'esquerra (cap a on van).
// ---- Acte 2, l'Abisme: les distraccions antigues amb pell de la mar (TD_ABYSS_ENEMIES a data.js). Miren a l'esquerra.
const SPIN = 'style="transform-box:fill-box;transform-origin:50% 50%;animation:ab-spin 2.4s linear infinite"';
const TD_ABYSS_ENEMY_ART = {
  abi: {
    // Ping: peix llanterna fosc amb la boca de dents, i l'esquer davant que parpelleja verd (la llumeta del router)
    notificacio: `<ellipse cx="50" cy="96" rx="18" ry="3.5" fill="#3fdc8a" opacity="0.25"/>
      <path d="M24 58 Q30 38 54 40 Q74 42 76 58 L90 46 L88 70 L76 62 Q70 78 50 78 Q28 76 24 58 Z" fill="#141c2a" stroke="#4a6a8a" stroke-width="2.4"/>
      <path d="M24 60 Q34 66 44 60 M28 61 l3 4 3 -4 3 4 3 -4" stroke="#e8f0f8" stroke-width="1.6" fill="none"/>
      <path d="M36 42 Q30 22 16 26" stroke="#4a6a8a" stroke-width="2.4" fill="none"/><g class="badge"><circle cx="15" cy="27" r="10" fill="#3fdc8a" opacity="0.3"/><circle cx="15" cy="27" r="5" fill="#9fffc8"/></g>
      <g class="legs-a"><path d="M54 78 l-4 8 M62 76 l2 8" stroke="#4a6a8a" stroke-width="2.4" stroke-linecap="round"/></g>`,
    // Spinner de càrrega: un nàutil amb la closca de la roda de «carregant…» que gira, i els tentacles al davant
    procrastinacio: `<ellipse cx="50" cy="96" rx="38" ry="4" fill="#9b6cd6" opacity="0.25"/>
      <circle cx="58" cy="60" r="32" fill="#1e1830" stroke="#9b6cd6" stroke-width="3"/>
      <g ${SPIN}>${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<circle cx="${(58 + Math.cos(a) * 21).toFixed(1)}" cy="${(60 + Math.sin(a) * 21).toFixed(1)}" r="4.6" fill="#c7a4ff" opacity="${(0.15 + i * 0.085).toFixed(2)}"/>`; }).join("")}</g>
      <g class="legs-a">${tube("M28 70 Q16 74 12 86 M30 76 Q22 84 22 94 M32 64 Q18 62 10 70", "#c7a4ff", 2.6)}</g>`,
    // Medusa de pop-ups: la campana és una finestra emergent (barra de títol amb la ×) i els tentacles pengen
    scroll: `<ellipse cx="50" cy="96" rx="24" ry="3.5" fill="#4ad8ff" opacity="0.2"/>
      <g class="legs-a">${tube("M32 62 Q28 76 34 90 M44 62 Q42 80 48 94 M56 62 Q60 80 54 92 M68 62 Q74 74 68 88", "#7fe8ff", 2.2, 'opacity="0.8"')}</g>
      <path d="M22 62 Q20 24 50 22 Q80 24 78 62 Z" fill="#14283a" stroke="#7fe8ff" stroke-width="3"/>
      <path d="M26 36 H74" stroke="#7fe8ff" stroke-width="2"/><path d="M64 27 l6 6 M70 27 l-6 6" stroke="#ff5a4a" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M32 46 H64 M32 53 H56" stroke="#7fe8ff" stroke-width="2.4" opacity="0.6"/>`,
    scrollet: `<ellipse cx="50" cy="96" rx="14" ry="3" fill="#4ad8ff" opacity="0.2"/>
      <g class="legs-a">${tube("M42 78 Q40 86 44 92 M58 78 Q60 86 56 92", "#7fe8ff", 2, 'opacity="0.8"')}</g>
      <path d="M34 78 Q32 56 50 54 Q68 56 66 78 Z" fill="#14283a" stroke="#7fe8ff" stroke-width="2.6"/><path d="M36 64 H64" stroke="#7fe8ff" stroke-width="1.6"/>
      <path d="M57 58 l4 4 M61 58 l-4 4" stroke="#ff5a4a" stroke-width="2" stroke-linecap="round"/>`,
  },
  abf: {
    // Microplàstic: un peix fet de trossets de plàstic de colors apegats (triangles, tapes, fils), amb la línia de pesca
    // enrotllada; nada amb la cua de bossa
    notificacio: `<ellipse cx="50" cy="96" rx="24" ry="4" fill="#fff" opacity="0.15"/>
      <g class="legs-a"><path d="M76 58 L94 44 L90 60 L96 76 Z" fill="#eef4fb" opacity="0.75" stroke="#c8d4e2" stroke-width="1.6"/></g>
      <path d="M16 60 Q22 36 50 36 Q76 38 78 60 Q74 82 48 84 Q22 82 16 60 Z" fill="#1c2a30" opacity="0.85" stroke="#e8eef6" stroke-width="2"/>
      ${[[28, 54, "#ff6a8a", 0], [40, 46, "#4ad8ff", 30], [56, 46, "#ffd23f", -20], [66, 58, "#7fd49c", 50], [52, 64, "#ff9a3a", 10], [36, 70, "#c58cff", -40], [60, 74, "#4ad8ff", 70], [44, 58, "#ffd23f", 80]].map(([x, y, c, r], k) => k % 2 ? `<rect x="${x - 5}" y="${y - 3.5}" width="10" height="7" rx="2" fill="${c}" transform="rotate(${r} ${x} ${y})"/>` : `<path d="M${x - 5} ${y + 4} L${x} ${y - 5} L${x + 5} ${y + 4} Z" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`).join("")}
      <path d="M18 56 C34 50 60 70 76 62 M22 70 C40 60 56 76 72 70" stroke="#e8eef6" stroke-width="1.4" fill="none" opacity="0.8"/>
      <circle cx="26" cy="56" r="4" fill="#fff"/><circle cx="25" cy="56" r="2" fill="#0a1220"/>
      <g class="legs-b"><path d="M44 84 l-4 8 M56 83 l3 8" stroke="#e8eef6" stroke-width="2.4" stroke-linecap="round"/></g>`,
    // Pneumàtic: una roda vella (goma amb el dibuix) que roda pel fons, amb algues i una petxina damunt
    procrastinacio: `<ellipse cx="50" cy="96" rx="38" ry="4" fill="#000" opacity="0.3"/>
      <g ${SPIN}><circle cx="50" cy="62" r="33" fill="#1a1a1a" stroke="#3a3a3a" stroke-width="3"/>
      ${Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2; return `<path d="M${(50 + Math.cos(a) * 28).toFixed(1)} ${(62 + Math.sin(a) * 28).toFixed(1)} L${(50 + Math.cos(a) * 33).toFixed(1)} ${(62 + Math.sin(a) * 33).toFixed(1)}" stroke="#4a4a4a" stroke-width="3"/>`; }).join("")}
      <circle cx="50" cy="62" r="16" fill="#0c2a2c" stroke="#2a2a2a" stroke-width="3"/></g>
      <path d="M32 34 q-4 -12 2 -20 M40 30 q2 -12 -2 -18 M62 30 q4 -10 0 -16" stroke="#5ab04a" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M66 36 L60 28 Q66 24 72 28 Z" fill="#f0d8c8" stroke="#c8a088" stroke-width="1"/>`,
    // Anelles de llauna: les sis anelles de plàstic transparent d'un paquet de llaunes (2 × 3)
    scroll: `<ellipse cx="50" cy="96" rx="28" ry="3.5" fill="#fff" opacity="0.15"/>
      <g class="legs-a"><path d="M14 46 Q50 34 86 46 V72 Q50 84 14 72 Z" fill="#e8f4ff" opacity="0.12" stroke="#d8e8f4" stroke-width="1.6"/>
      ${[24, 50, 76].map(x => [52, 68].map(y => `<ellipse cx="${x}" cy="${y}" rx="10" ry="6.5" fill="#0c2a2c" stroke="#e8f4ff" stroke-width="2.6"/>`).join("")).join("")}</g>`,
    scrollet: `<ellipse cx="50" cy="96" rx="16" ry="3" fill="#fff" opacity="0.15"/>
      <g class="legs-a"><path d="M30 66 Q50 58 70 66 V84 Q50 92 30 84 Z" fill="#e8f4ff" opacity="0.12" stroke="#d8e8f4" stroke-width="1.4"/>
      ${[40, 60].map(x => `<ellipse cx="${x}" cy="75" rx="8" ry="5.5" fill="#0c2a2c" stroke="#e8f4ff" stroke-width="2.4"/>`).join("")}</g>`,
  },
};
const TD_FOREST_ENEMY_ART = {
  // Escarabat piloter: de perfil, caminant cap enrere amb el cap avall i empenyent amb les potes de darrere la bola de
  // fems (que va davant, a l'esquerra, i roda)
  rumor: `<ellipse cx="50" cy="96" rx="34" ry="4" fill="#ff9ad8" opacity="0.18"/>
    <g class="ring" style="transform-origin:28px 70px"><circle cx="28" cy="70" r="20" fill="#5a3a22" stroke="#c8a070" stroke-width="2.4"/>${tube("M14 64 Q28 58 42 66 M16 78 Q30 72 40 80 M22 54 L30 86", "#3a2414", 1.6, 'opacity="0.7"')}</g>
    <g class="legs-a">${tube("M52 78 L44 72 M60 82 L58 92 M70 82 L74 92", "#1a1210", 2.6)}</g><g class="legs-b">${tube("M56 80 L52 92 M66 82 L66 92", "#1a1210", 2.6)}</g>
    <path d="M50 72 C50 60 62 54 74 56 C84 58 90 66 88 74 C86 82 74 84 64 82 C56 81 50 78 50 72 Z" fill="#1a2a1a" stroke="#7aff9a" stroke-width="2.2"/>
    <path d="M70 56 V82" stroke="#7aff9a" stroke-width="1.2" opacity="0.6"/>
    <path d="M86 70 C92 70 96 74 94 80 C90 82 86 80 84 76 Z" fill="#1a2a1a" stroke="#7aff9a" stroke-width="2"/>${tube("M94 78 L98 84 M92 80 L94 86", "#7aff9a", 1.4)}`,
  // La Tempesta: un núvol de tempesta fosc amb la pluja i un llamp; la vora pren el color de l'element al qual és feble
  tribunal: `<ellipse cx="50" cy="96" rx="36" ry="4.5" fill="#ffd27a" opacity="0.22"/>
    <g class="legs-a">${tube("M28 70 L24 82 M40 72 L36 86 M58 72 L54 84 M70 70 L66 82", "#8ac8ff", 2, 'opacity="0.8"')}</g>
    <path d="M18 62 C8 62 8 48 18 46 C18 34 32 28 42 34 C46 22 66 20 72 34 C84 30 94 40 88 50 C96 54 92 64 82 64 Z" fill="#2a2e3e" stroke="var(--shift,#c8d0e0)" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M30 50 C40 44 60 44 74 50" stroke="#4a5068" stroke-width="3" fill="none"/>
    <g class="badge"><path d="M52 60 L44 76 H52 L46 92 L62 70 H54 L60 60 Z" fill="#ffe27a" stroke="#fff" stroke-width="1.2"/></g>`,
  // Estornell: un ocellet negre de perfil (mirant a l'esquerra) amb pigues irisades i el bec groc; bat les ales
  spam: `<ellipse cx="50" cy="96" rx="22" ry="3.5" fill="#b8ff4a" opacity="0.18"/>
    <g class="legs-a">${tube("M48 80 L46 92 M56 80 L58 92", "#e8b84a", 2)}</g>
    <path d="M30 62 C30 50 42 44 56 48 C70 52 78 62 82 70 L92 74 L80 76 C72 82 56 84 44 80 C34 77 30 70 30 62 Z" fill="#141018" stroke="#5a6a8a" stroke-width="2"/>
    <g class="ant"><path d="M46 58 C54 46 70 46 76 56 C68 60 56 62 46 58 Z" fill="#241c30" stroke="#8a7aff" stroke-width="1.6"/></g>
    ${[[40, 66, "#7affd0"], [50, 72, "#c58cff"], [60, 70, "#7affd0"], [44, 56, "#c58cff"], [66, 64, "#ffd84a"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${c}"/>`).join("")}
    <path d="M30 60 L18 63 L30 66 Z" fill="#ffc23f"/><circle cx="36" cy="58" r="2.2" fill="#fff"/><circle cx="36" cy="58" r="1" fill="#000"/>`,
  // La plaga: un escarabat perforador gros (vist des de dalt), negre amb reflexos, i les galeries que fa a l'escorça
  forkbomb: `<ellipse cx="50" cy="96" rx="36" ry="4.5" fill="#ff7a2f" opacity="0.25"/>
    ${tube("M10 88 Q20 80 18 70 Q16 60 26 56 M90 88 Q80 80 82 70 Q84 60 74 56", "#8a5a30", 2.4, 'opacity="0.6"')}
    <g class="legs-a">${tube("M32 50 L18 44 M30 64 L14 66 M34 78 L20 86", "#3a2a20", 3)}</g><g class="legs-b">${tube("M68 50 L82 44 M70 64 L86 66 M66 78 L80 86", "#3a2a20", 3)}</g>
    <ellipse cx="50" cy="66" rx="20" ry="26" fill="#1a1210" stroke="#ff7a2f" stroke-width="2.4"/>
    <path d="M50 42 V92" stroke="#ff7a2f" stroke-width="1.6" opacity="0.7"/><path d="M38 54 Q44 50 46 58 M62 54 Q56 50 54 58" stroke="#ffb07a" stroke-width="1.4" fill="none" opacity="0.6"/>
    <ellipse cx="50" cy="36" rx="11" ry="9" fill="#241814" stroke="#ff7a2f" stroke-width="2"/>
    <g class="ant">${tube("M44 30 Q38 20 32 18 M56 30 Q62 20 68 18", "#ffb07a", 1.8)}</g><circle cx="45" cy="34" r="1.6" fill="#ffc23f"/><circle cx="55" cy="34" r="1.6" fill="#ffc23f"/>`,
  // Cuc de llum: l'abdomen s'encén i s'apaga com la llumeta del mòbil; ales de baix, antenes
  notificacio: `<ellipse cx="50" cy="96" rx="16" ry="3.5" fill="#d8ff6a" opacity="0.25"/>
    <g class="badge"><ellipse cx="62" cy="62" rx="20" ry="16" fill="#d8ff6a" opacity="0.28"/><ellipse cx="62" cy="62" rx="12" ry="9" fill="#efffb0" stroke="#d8ff6a" stroke-width="3"/></g>
    <path d="M36 50 Q50 30 66 44" fill="#3a3a22" opacity="0.6"/>${tube("M40 54 Q54 26 70 46", "#c8d6a0", 2.4)}
    <ellipse cx="40" cy="58" rx="12" ry="9" fill="#2a2a1a" stroke="#ffb347" stroke-width="3"/><circle cx="30" cy="56" r="6" fill="#2a2a1a" stroke="#ffb347" stroke-width="2.6"/>
    <g class="ant">${tube("M27 51 Q20 40 14 38 M30 50 Q28 38 22 32", "#ffb347", 1.6)}</g><g class="legs-a">${tube("M36 66 L32 80 M52 66 L56 80", "#ffb347", 1.8)}</g><g class="legs-b">${tube("M44 66 L44 80", "#ffb347", 1.8)}</g>`,
  // Caragol: closca d'espiral enorme i el cos que s'allarga, amb les dues banyes; la baba darrere
  procrastinacio: `<ellipse cx="50" cy="96" rx="40" ry="4" fill="#9b6cd6" opacity="0.25"/>${tube("M70 93 H94", "#c7a4ff", 2, 'opacity="0.5"')}
    <path d="M8 92 Q8 80 22 80 H74 Q86 80 88 92 Z" fill="#3a2f2a" stroke="#d6b48a" stroke-width="3.4"/>
    <g class="ant">${tube("M18 82 Q14 68 10 58 M24 81 Q24 66 22 54", "#d6b48a", 2.4)}<circle cx="10" cy="57" r="2.6" fill="#fff"/><circle cx="22" cy="53" r="2.6" fill="#fff"/></g>
    <path d="M60 30 C82 30 92 48 88 64 C84 80 64 86 50 82 C32 78 28 56 40 46 C50 38 66 42 68 54 C70 66 56 70 50 62" fill="#2a1f3d" stroke="#c7a4ff" stroke-width="4.4" stroke-linecap="round"/>
    ${tube("M60 30 C82 30 92 48 88 64 C84 80 64 86 50 82 C32 78 28 56 40 46 C50 38 66 42 68 54 C70 66 56 70 50 62", "#c7a4ff", 2, 'opacity="0.6"')}`,
  // Rosella: quatre pètals rojos, el centre fosc amb els estams, la tija peluda; el pol·len que llança són els Z
  son: `<ellipse cx="50" cy="96" rx="20" ry="3.5" fill="#ff5a4a" opacity="0.2"/>${tube("M50 94 Q46 72 52 50", "#7fbf5a", 3)}
    ${tube("M48 80 Q36 74 30 78 Q38 84 48 82", "#7fbf5a", 2.4)}
    <g class="petals">${[[-34, 0], [34, 0], [0, -30], [0, 30]].map(([dx, dy], i) => `<ellipse cx="${52 + dx * 0.55}" cy="${36 + dy * 0.55}" rx="17" ry="14" fill="#e8322a" stroke="#ff8a7a" stroke-width="2" transform="rotate(${i * 45} ${52 + dx * 0.55} ${36 + dy * 0.55})"/>`).join("")}
    <circle cx="52" cy="36" r="9" fill="#1a1a2a" stroke="#7fb8ff" stroke-width="2"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${(52 + Math.cos(i) * 12).toFixed(1)}" cy="${(36 + Math.sin(i) * 12).toFixed(1)}" r="1.8" fill="#1a1a2a"/>`).join("")}</g>
    <g class="zz">${glyphText(84, 20, 14, "z", "#7fb8ff")}</g>`,
  // Brot de falguera: l'espiral que es desenrotlla (com el feed infinit), amb les fulletes als costats
  scroll: `<ellipse cx="50" cy="96" rx="18" ry="3.5" fill="#7fbf5a" opacity="0.25"/>
    <g class="feed-spin">${tube("M50 94 C50 70 70 60 70 40 C70 24 56 16 44 22 C34 28 36 42 46 44 C54 46 56 36 50 34", "#9fdc5a", 5)}</g>
    ${[[52, 78, -1], [54, 66, 1], [62, 56, -1]].map(([x, y, d]) => tube(`M${x} ${y} Q${x + d * 14} ${y - 6} ${x + d * 20} ${y + 2}`, "#9fdc5a", 2.4)).join("")}
    ${[[40, 82], [66, 70], [44, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#ff8a6a"/>`).join("")}`,
  // Camaleó: la cua en espiral, la cresta i l'ull que gira; la llengua fora (de riure)
  meme: `<ellipse cx="50" cy="96" rx="26" ry="3.5" fill="#ffd23f" opacity="0.2"/><g transform="translate(4 18)">${tube("M14 70 H88", "#8a6a3a", 4)}
    <path d="M24 66 C24 48 40 40 56 42 C70 44 78 52 78 64 Z" fill="#4a7a2a" stroke="#ffd23f" stroke-width="3.4" stroke-linejoin="round"/>
    ${tube("M78 62 C90 62 94 50 86 46 C80 44 78 52 84 54", "#ffd23f", 3.4)}${tube("M30 50 L36 40 L42 46 L48 38 L54 44", "#ffd23f", 2.4)}
    <path d="M24 66 C14 66 8 58 12 50 C16 44 24 44 28 50 Z" fill="#4a7a2a" stroke="#ffd23f" stroke-width="3"/>
    <circle cx="20" cy="52" r="5" fill="#fff" stroke="#ffd23f" stroke-width="2"/><circle class="eye-roll" cx="19" cy="51" r="2.2" fill="#1a1a1a"/>
    ${tube("M10 60 Q2 62 -2 58", "#ff7a9a", 2.2)}<g class="legs-a">${tube("M34 66 L30 74 M66 64 L70 72", "#ffd23f", 2.2)}</g><g class="legs-b">${tube("M52 66 L56 74", "#ffd23f", 2.2)}</g></g>`,
  // Corro de bolets: tres bolets en rogle (el del mig, gros) i el micel·li brillant per davall
  series: `<ellipse cx="50" cy="96" rx="40" ry="5" fill="${TD_GLOW.bad}" opacity="0.25"/>
    ${tube("M8 94 Q30 88 50 94 Q70 100 92 92 M22 92 Q30 98 40 94 M60 96 Q70 90 80 96", "#ffb3a0", 1.4, 'class="myc" opacity="0.7"')}
    ${[[20, 94, 0.7], [80, 94, 0.75], [50, 96, 1.15]].map(([x, y, k], i) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="shroom" style="animation-delay:${-i * 0.45}s">
      <path d="M-7 0 Q-8 -18 -5 -26 H5 Q8 -18 7 0 Z" fill="#f2e2c8" stroke="#ffb3a0" stroke-width="2.4"/>
      <path d="M-24 -24 Q-22 -46 0 -48 Q22 -46 24 -24 Q0 -18 -24 -24 Z" fill="#c8321e" stroke="${TD_GLOW.bad}" stroke-width="3"/>
      ${[[-12, -36], [4, -42], [12, -30], [-2, -30]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3" fill="#fff4e0"/>`).join("")}</g></g>`).join("")}`,
  // Llop de la lluna: assegut de perfil udolant, amb el musell amunt; darrere, la lluna creixent
  // Formiga reina: de perfil, mirant a l'esquerra: cap amb mandíbules i antenes, tòrax i abdomen enorme (ple d'ous),
  // sis potes i restes d'ales al llom
  pestanyes: `<ellipse cx="50" cy="96" rx="36" ry="4" fill="#ff8a3a" opacity="0.22"/>
    <path d="M44 50 Q56 32 72 42" fill="#ffd8a8" opacity="0.25"/>
    <g class="legs-a">${tube("M32 66 L22 88 M48 68 L58 90", "#ff9a4a", 2.4)}</g><g class="legs-b">${tube("M40 68 L38 90", "#ff9a4a", 2.4)}</g>
    <ellipse cx="70" cy="64" rx="24" ry="17" fill="#3a1a0c" stroke="#ff8a3a" stroke-width="3.4"/>
    ${tube("M58 56 Q70 52 84 58 M56 66 Q70 64 88 68", "#ff8a3a", 1.6, 'opacity="0.6"')}
    <ellipse cx="42" cy="62" rx="10" ry="8" fill="#3a1a0c" stroke="#ff8a3a" stroke-width="3"/>
    <circle cx="24" cy="58" r="9" fill="#3a1a0c" stroke="#ff8a3a" stroke-width="3"/><circle cx="20" cy="55" r="2" fill="#ffd8a8"/>
    ${tube("M17 63 L9 67 M17 61 L11 59", "#ff9a4a", 2)}<g class="ant">${tube("M24 50 Q20 36 10 32 M27 50 Q30 38 24 28", "#ff9a4a", 1.8)}</g>`,
  // Formiga obrera: la mateixa, menuda i prima
  pestanyeta: `<ellipse cx="50" cy="96" rx="20" ry="3" fill="#ff8a3a" opacity="0.2"/>
    <g class="legs-a">${tube("M38 76 L30 90 M56 76 L64 90", "#ff9a4a", 2.4)}</g><g class="legs-b">${tube("M46 76 L46 90", "#ff9a4a", 2.4)}</g>
    <ellipse cx="64" cy="72" rx="14" ry="10" fill="#3a1a0c" stroke="#ff8a3a" stroke-width="3"/>
    <ellipse cx="46" cy="72" rx="7" ry="6" fill="#3a1a0c" stroke="#ff8a3a" stroke-width="2.6"/>
    <circle cx="31" cy="68" r="7.5" fill="#3a1a0c" stroke="#ff8a3a" stroke-width="2.6"/><g class="ant">${tube("M31 61 Q27 50 19 46 M34 61 Q37 50 31 42", "#ff9a4a", 1.6)}</g>`,
  // Papallona irisada: vista de cara, ales grans de dalt i menudes de baix del color de l'element a què és feble ara
  // (--shift), amb ulls a les ales i el cos fosc al mig
  algoritme: `<ellipse cx="50" cy="96" rx="34" ry="4.5" fill="#ff5ab0" opacity="0.25"/>
    <g class="wings" style="transform-origin:50px 50px">
    <path d="M48 46 C34 18 6 14 8 34 C10 50 30 56 48 52 Z M52 46 C66 18 94 14 92 34 C90 50 70 56 52 52 Z" style="fill:var(--shift,#ff5ab0)" opacity="0.85" stroke="#fff" stroke-width="2"/>
    <path d="M48 56 C34 60 16 76 26 86 C34 92 46 76 49 62 Z M52 56 C66 60 84 76 74 86 C66 92 54 76 51 62 Z" style="fill:var(--shift,#ff5ab0)" opacity="0.6" stroke="#fff" stroke-width="2"/>
    <circle cx="26" cy="34" r="7" fill="#141024"/><circle cx="26" cy="34" r="3" fill="#fff"/><circle cx="74" cy="34" r="7" fill="#141024"/><circle cx="74" cy="34" r="3" fill="#fff"/></g>
    <ellipse cx="50" cy="56" rx="4.5" ry="22" fill="#141024" stroke="#ffd8f0" stroke-width="2"/>
    ${tube("M48 36 Q42 22 36 18 M52 36 Q58 22 64 18", "#ffd8f0", 1.8)}`,
  // Llebre: de perfil mirant a l'esquerra, amb les orelles llargues enrere i les potes de darrere grosses, a mig salt
  videojoc: `<ellipse cx="50" cy="96" rx="26" ry="3.5" fill="#c8a07a" opacity="0.25"/>
    <g class="legs-a">${tube("M34 78 L28 90 M42 80 L40 92", "#e8d8c0", 2.4)}</g><g class="legs-b">${tube("M66 76 Q80 80 84 92 M60 78 Q70 86 72 94", "#e8d8c0", 3)}</g>
    <path d="M26 66 C26 54 40 48 56 50 C72 52 82 60 80 72 C78 82 64 84 50 82 C36 82 26 78 26 66 Z" fill="#5a4a3a" stroke="#e8d8c0" stroke-width="3"/>
    <circle cx="80" cy="66" r="5" fill="#f4ece0"/>
    <path d="M30 62 C22 62 16 56 18 50 C20 44 30 44 34 50 Z" fill="#5a4a3a" stroke="#e8d8c0" stroke-width="2.6"/>
    <g class="ant">${tube("M28 48 Q34 30 44 22 M30 48 Q40 34 50 30", "#e8d8c0", 2.8)}</g><circle cx="24" cy="52" r="2" fill="#fff"/>`,
  // La processionària: una filera d'erugues peludes, una darrere l'altra, i el niu de seda damunt
  ransomware: `<ellipse cx="50" cy="96" rx="42" ry="4.5" fill="#ff3b4e" opacity="0.25"/>
    ${tube("M10 70 Q30 64 50 72 T92 70", "#f4f0e4", 1, 'opacity="0.5"')}
    ${[[16, 82], [30, 84], [44, 85], [58, 85], [72, 84], [86, 82]].map(([x, y], i) => `<g class="${i % 2 ? "legs-a" : "legs-b"}"><circle cx="${x}" cy="${y}" r="7.5" fill="#5a3a1a" stroke="#ff8a3a" stroke-width="2"/>
      ${tube(`M${x - 6} ${y - 6} l-3 -4 M${x} ${y - 7} v-5 M${x + 6} ${y - 6} l3 -4`, "#ffc23f", 1, 'opacity="0.8"')}</g>`).join("")}
    <circle cx="12" cy="80" r="2" fill="#fff"/>`,
  // Cranc de riu: de perfil mirant a l'esquerra, closca roja amb segments, pinces grans davant, antenes i potes
  reels: `<ellipse cx="50" cy="96" rx="34" ry="4" fill="#ff5ab0" opacity="0.2"/>
    <g class="legs-a">${tube("M44 74 L36 88 M60 76 L56 90", "#ff8a6a", 2.2)}</g><g class="legs-b">${tube("M52 76 L46 90 M68 74 L70 88", "#ff8a6a", 2.2)}</g>
    <path d="M30 70 C30 56 46 50 62 52 C78 54 90 60 92 70 C88 78 70 80 56 80 C42 80 32 78 30 70 Z" fill="#6a1a12" stroke="#ff6a4a" stroke-width="3.4"/>
    ${tube("M50 54 Q52 66 50 78 M64 53 Q66 66 64 79 M78 56 Q80 66 78 77", "#ff9a7a", 1.4, 'opacity="0.7"')}
    <g class="ant">${tube("M30 64 Q16 50 6 52 M32 62 Q22 44 14 40", "#ff9a7a", 1.4)}</g>
    <path d="M30 66 Q20 66 14 62" stroke="#ff6a4a" stroke-width="3" fill="none"/><path d="M14 62 C4 58 2 48 10 46 C16 46 18 54 14 56 C20 54 22 60 14 62 Z" fill="#8a2a1a" stroke="#ff6a4a" stroke-width="2.4"/>
    <circle cx="34" cy="62" r="2" fill="#fff"/>`,
  // La riuada: una ona d'aigua que es caragola, amb escuma blanca i un tronc que s'emporta
  deadline: `<ellipse cx="50" cy="96" rx="40" ry="5" fill="#4ab8e8" opacity="0.3"/>
    <path d="M6 94 C8 60 26 30 56 24 C80 20 94 36 90 52 C86 64 72 66 66 58 C62 52 68 44 74 46 C66 38 50 42 44 56 C36 74 50 90 94 94 Z" fill="#12405a" stroke="#4ab8e8" stroke-width="3.6" stroke-linejoin="round"/>
    ${tube("M14 84 C20 62 34 42 56 36 M24 90 C30 74 40 62 54 56", "#9fe0ff", 1.8, 'opacity="0.7"')}
    <g class="badge">${[[58, 24], [70, 22], [82, 30], [90, 42], [88, 52]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3 + (i % 2)}" fill="#e8f8ff"/>`).join("")}</g>
    <g transform="rotate(-18 40 80)"><rect x="24" y="74" width="34" height="9" rx="4.5" fill="#6a4a2a" stroke="#c89a5a" stroke-width="1.6"/><circle cx="56" cy="78.5" r="3" fill="#c89a5a"/></g>`,
  diumenge: `<ellipse cx="50" cy="96" rx="34" ry="4.5" fill="#4a7fc8" opacity="0.3"/>
    ${tube("M84 6 C70 8 62 20 64 32 C66 44 78 50 90 46 C80 44 72 36 74 26 C75 16 80 10 84 6 Z", "#ffe8a0", 2.8)}
    <path d="M30 94 C26 76 30 60 36 50 L30 34 L22 22 L30 24 L34 16 L40 26 C44 30 48 34 50 40 C58 48 72 56 74 74 C76 86 70 94 60 94 Z" fill="#2a3450" stroke="#7fb8ff" stroke-width="3.4" stroke-linejoin="round"/>
    <g class="tail">${tube("M60 94 C74 92 86 90 90 80", "#7fb8ff", 4)}</g>${tube("M38 64 V94 M50 70 V94", "#7fb8ff", 1.6, 'opacity="0.6"')}
    <circle cx="35" cy="30" r="2.2" fill="#ffe8a0"/>${tube("M20 18 Q14 10 16 4 M14 22 Q6 18 4 12", "#7fb8ff", 1.6, 'class="howl"')}`,
};

// ---------------------------------------------------------------- ESTUDIANT: la granoteta (l'Alba, colors de l'autoescola) amb barret de mag
// Els artefactes equipats es porten posats (com l'equipament de la granoteta): cada un té `wear` en aquestes coordenades.
const TD_STUDENT_BACK = `<ellipse cx="70" cy="146" rx="54" ry="6" fill="#000" opacity="0.3"/>
  <ellipse cx="24" cy="126" rx="22" ry="14" fill="#4fa64d"/><ellipse cx="116" cy="126" rx="22" ry="14" fill="#4fa64d"/>
  <ellipse cx="70" cy="106" rx="52" ry="38" fill="#6cc96a"/><ellipse cx="70" cy="118" rx="32" ry="22" fill="#d4f5b5"/>
  <circle cx="40" cy="64" r="21" fill="#6cc96a"/><circle cx="100" cy="64" r="21" fill="#6cc96a"/>
  <g class="eyes"><circle cx="40" cy="62" r="14" fill="#fff"/><circle cx="100" cy="62" r="14" fill="#fff"/>
    <circle cx="45" cy="63" r="8" fill="#23262d"/><circle cx="105" cy="63" r="8" fill="#23262d"/><circle cx="48" cy="59" r="3" fill="#fff"/><circle cx="108" cy="59" r="3" fill="#fff"/></g>
  <ellipse cx="30" cy="96" rx="9" ry="6" fill="#ff8fa3" opacity="0.75"/><ellipse cx="110" cy="96" rx="9" ry="6" fill="#ff8fa3" opacity="0.75"/>
  <path d="M54 92 Q70 104 86 92" stroke="#2c5e2c" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
const TD_STUDENT_HAT = `<g class="hat"><path d="M30 46 L66 2 Q70 -2 74 2 L110 46 Z" fill="#3a4a8e" stroke="#1a1a4e" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M16 46 Q70 58 124 46 Q70 38 16 46 Z" fill="#2b3a7a" stroke="#1a1a4e" stroke-width="2"/>
  <path d="M34 42 Q70 50 106 42" stroke="#9d8bff" stroke-width="2.5" fill="none"/>
  <g fill="#ffe27a"><path d="M68 16 l2.4 5 5.4 0.8 -4 3.8 1 5.4 -4.8 -2.6 -4.8 2.6 1 -5.4 -4 -3.8 5.4 -0.8 z"/><circle cx="54" cy="34" r="2"/><circle cx="86" cy="28" r="1.7"/></g></g>`;
// Al bosc, la granoteta és druida: caputxa de molsa i capa de fulles darrere, corona de branquetes amb fulles i una
// floreta (en lloc del barret de mag) i el llibre d'herbes (pell verda amb una fulla) en lloc del grimori.
// La capa de darrere també canvia amb la pell: color i el que hi ha cosit (fulles, bolets, molsa i falgueres, petxines)
const TD_DRUID_CAPE = { base: ["#2f4a26", "#1c2e16"], setes: ["#5a2218", "#2a0e08"], molsa: ["#34501e", "#1c2e10"], nacre: ["#5e5688", "#30284e"] };
function tdDruidBack(skin = "base") {
  const [c, k] = TD_DRUID_CAPE[skin] || TD_DRUID_CAPE.base, spots = [[18, 132, -30], [26, 112, -20], [114, 112, 20], [122, 132, 30], [14, 100, -40], [126, 100, 40]];
  const deco = ([x, y, r], i) => skin === "setes"
    ? `<g transform="rotate(${r} ${x} ${y})"><path d="M${x} ${y + 3} V${y - 2}" stroke="#f6e6c8" stroke-width="3"/><path d="M${x - 8} ${y - 1} Q${x} ${y - 12} ${x + 8} ${y - 1} Z" fill="#cf4a34" stroke="#5a1a10" stroke-width="1"/><circle cx="${x - 2}" cy="${y - 5}" r="1.3" fill="#fff6e8"/><circle cx="${x + 3}" cy="${y - 3}" r="1" fill="#fff6e8"/></g>`
    : skin === "molsa"
    ? `<g>${[[-5, 0, 5], [2, -3, 5.6], [6, 2, 4]].map(([a, b, rr]) => `<circle cx="${x + a}" cy="${y + b}" r="${rr}" fill="#6a9a36" stroke="#2f5418" stroke-width="0.8"/>`).join("")}${i % 2 ? "" : `<path d="M${x} ${y - 4} q3 -8 0 -14 M${x} ${y - 9} q-5 -1 -6 -4 M${x} ${y - 13} q5 -1 5 -4" stroke="#a8d060" stroke-width="1.6" fill="none" stroke-linecap="round"/>`}</g>`
    : skin === "nacre"
    ? `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 5 L-8 -6 Q0 -12 8 -6 Z" fill="#e6e0f2" stroke="#9a90b8" stroke-width="0.9"/>${[-5, -2.5, 0, 2.5, 5].map(dx => `<path d="M0 5 L${dx * 1.4} -8" stroke="#b8b0d8" stroke-width="0.6"/>`).join("")}</g>`
    : `<path d="M${x - 9} ${y} Q${x} ${y - 7} ${x + 9} ${y} Q${x} ${y + 7} ${x - 9} ${y} Z" fill="#4f7a34" stroke="#2a4a1c" stroke-width="1.2" transform="rotate(${r} ${x} ${y})"/>`;
  const tip = skin === "setes" ? `<path d="M70 26 C64 18 62 12 64 6" stroke="${k}" stroke-width="2" fill="none"/><path d="M56 8 Q64 -6 72 8 Z" fill="#cf4a34" stroke="#5a1a10" stroke-width="1.2"/><circle cx="62" cy="3" r="1.4" fill="#fff6e8"/><circle cx="67" cy="5" r="1.1" fill="#fff6e8"/>`
    : skin === "molsa" ? `<path d="M70 26 C62 18 58 8 60 0" stroke="#4f7a24" stroke-width="2" fill="none"/>${[2, 6, 10, 14, 18].map((y, i) => `<path d="M${60 + i * 2} ${y} q-6 0 -8 -3 M${60 + i * 2} ${y} q6 -1 7 -4" stroke="#8ac84e" stroke-width="2" fill="none" stroke-linecap="round"/>`).join("")}`
    : skin === "nacre" ? `<path d="M70 26 C64 20 60 12 62 6" stroke="${k}" stroke-width="2" fill="none"/><path d="M62 6 C54 6 52 -4 60 -6 C66 -7 68 -1 64 2 C62 3 60 1 61 -1" fill="#f4eefc" stroke="#9a90b8" stroke-width="1.2"/>`
    : `<path d="M70 26 C58 18 52 8 56 0 C62 10 66 16 70 26" fill="${c}" stroke="${k}" stroke-width="2"/>`;
  const dots = skin === "setes" ? [[34, 96], [50, 70], [92, 74], [106, 98], [30, 124], [112, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff6e8" opacity="0.8"/>`).join("")
    : skin === "nacre" ? `<path d="M22 120 Q40 104 58 116 M86 114 Q102 102 120 118" stroke="#d8ccff" stroke-width="4" fill="none" opacity="0.35" stroke-linecap="round"/>` : "";
  return `<path d="M8 146 C2 118 8 92 22 80 C30 54 46 30 70 26 C94 30 110 54 118 80 C132 92 138 118 132 146 Z" fill="${c}" stroke="${k}" stroke-width="2.5" stroke-linejoin="round"/>
  ${tip}${dots}${spots.map(deco).join("")}`;
}
const TD_DRUID_BACK = tdDruidBack();
// La diadema i el llibre de la druida canvien amb la pell (forma i color): fulles i flor (sense pell), bolets d'amanita
// (pell de bolet), molsa i falgueres (pell de molsa) i petxines i perles (pell de nàcar)
const TD_DRUID_LOOK = {
  base:  { band: "#6b4a2a", twig: "#7a5230", book: ["#2f5a2a", "#3f7034", "#1c3416"], trim: "#ffc23f" },
  setes: { band: "#5a3a22", twig: "#6b4a2a", book: ["#a3342a", "#cf4a34", "#5a1a10"], trim: "#fff6e8" },
  molsa: { band: "#3f6a24", twig: "#4f3a20", book: ["#3f5a22", "#5a7a30", "#1f3a12"], trim: "#c8ec7a" },
  nacre: { band: "#c4bcdc", twig: "#9a90b8", book: ["#8a80b0", "#b8b0d8", "#4a3e6a"], trim: "#ffffff" },
};
function tdDruidHat(skin = "base") {
  const L = TD_DRUID_LOOK[skin] || TD_DRUID_LOOK.base, spots = [[30, 46, -30], [42, 42, -15], [56, 39, -5], [84, 39, 5], [98, 42, 15], [110, 46, 30]];
  const item = ([x, y, r], i) => skin === "setes" // bolets d'amanita (barret roig amb pigues)
    ? `<g transform="rotate(${r} ${x} ${y})"><path d="M${x} ${y + 2} V${y - 3}" stroke="#f6e6c8" stroke-width="3"/><path d="M${x - 7} ${y - 2} Q${x} ${y - 12} ${x + 7} ${y - 2} Z" fill="#cf4a34" stroke="#5a1a10" stroke-width="1"/><circle cx="${x - 2}" cy="${y - 6}" r="1.2" fill="#fff6e8"/><circle cx="${x + 3}" cy="${y - 4}" r="1" fill="#fff6e8"/></g>`
    : skin === "molsa" // coixinets de molsa i un brot de falguera
    ? `<g>${[[-4, 0, 4.4], [2, -2, 5], [6, 2, 3.6]].map(([a, b, rr]) => `<circle cx="${x + a}" cy="${y + b}" r="${rr}" fill="#7aa83e" stroke="#2f5418" stroke-width="0.8"/>`).join("")}${i % 2 ? `<path d="M${x} ${y - 4} q2 -6 0 -11 M${x} ${y - 8} q-4 -1 -5 -3 M${x} ${y - 11} q4 -1 4 -3" stroke="#a8d060" stroke-width="1.4" fill="none" stroke-linecap="round"/>` : ""}</g>`
    : skin === "nacre" // petxines de pelegrí i perles
    ? `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 4 L-7 -5 Q0 -10 7 -5 Z" fill="#f4eefc" stroke="#9a90b8" stroke-width="0.9"/>${[-4, -2, 0, 2, 4].map(dx => `<path d="M0 4 L${dx * 1.3} -7" stroke="#c8bede" stroke-width="0.6"/>`).join("")}<circle cx="${i % 2 ? 9 : -9}" cy="2" r="2.2" fill="#fffaff" stroke="#c8c0dc" stroke-width="0.6"/></g>`
    : `<path d="M${x - 8} ${y} Q${x} ${y - 7} ${x + 8} ${y} Q${x} ${y + 6} ${x - 8} ${y} Z" fill="#6fbf4a" stroke="#2f6a22" stroke-width="1.2" transform="rotate(${r} ${x} ${y})"/>`;
  const top = skin === "setes" ? `<g transform="translate(70 37)"><path d="M0 4 V-4" stroke="#f6e6c8" stroke-width="4"/><path d="M-10 -2 Q0 -18 10 -2 Z" fill="#cf4a34" stroke="#5a1a10" stroke-width="1.2"/>${[[-4, -8], [3, -10], [5, -5], [-6, -4]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.4" fill="#fff6e8"/>`).join("")}</g>`
    : skin === "molsa" ? `<g transform="translate(70 37)"><path d="M0 4 V-4" stroke="#f0e4c8" stroke-width="3"/><path d="M-7 -3 Q0 -12 7 -3 Z" fill="#c8743a"/><circle cx="-2" cy="-7" r="1.2" fill="#ffe4c0"/><g class="tw tw1"><ellipse cx="9" cy="-6" rx="1.8" ry="2.2" fill="#dff8ff" opacity="0.85"/></g></g>`
    : skin === "nacre" ? `<g transform="translate(70 36)"><circle r="7" fill="#bfe9ff" opacity="0.35"/><circle r="4.6" fill="#fffaff" stroke="#c8c0dc" stroke-width="1"/><circle cx="-1.6" cy="-1.6" r="1.4" fill="#fff"/></g>`
    : `<g transform="translate(70 37)">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="3.4" ry="5.5" cy="-5" fill="#f7f0ff" transform="rotate(${a})"/>`).join("")}<circle r="3" fill="#ffd23f"/></g>`;
  return `<g class="hat">
  <path d="M42 46 Q34 30 26 26 M34 36 Q26 34 22 38 M98 46 Q106 30 114 26 M106 36 Q114 34 118 38" stroke="${L.twig}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M24 48 Q70 34 116 48" stroke="${L.band}" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${spots.map(item).join("")}${top}</g>`;
}
const TD_DRUID_HAT = tdDruidHat();
// el llibre: les tapes del color de la pell i l'emblema de la coberta (fulla, bolet, falguera o petxina). L'emblema es
// dibuixa en un quadrat de 0 a 100 i es posa en perspectiva dins de la tapa dreta (que s'allunya cap a la dreta: la
// vora de fora és més curta); la mà dreta, que es pinta després, en tapa el cantó si hi arriba
const bkPt = (u, v) => { u /= 100; v /= 100; return [74 * (1 - u) * (1 - v) + 98 * u * (1 - v) + 98 * u * v + 74 * (1 - u) * v, 117 * (1 - u) * (1 - v) + 123 * u * (1 - v) + 140 * u * v + 149 * (1 - u) * v]; };
const bkD = d => d.replace(/(-?\d+(?:\.\d+)?)[ ,](-?\d+(?:\.\d+)?)/g, (m, a, b) => bkPt(+a, +b).map(n => n.toFixed(1)).join(" ")); // (només ordres absolutes M L Q C Z)
const bkDot = (u, v, r, fill) => { const [x, y] = bkPt(u, v); return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(r * 0.8).toFixed(1)}" ry="${r}" fill="${fill}"/>`; };
const TD_BOOK_EMBLEM = {
  base: `<path d="${bkD("M20 82 Q30 14 84 22 Q78 86 20 82 Z")}" fill="#9fdc6a" stroke="#e8ffb0" stroke-width="1.2"/><path d="${bkD("M20 82 Q50 50 76 30")}" stroke="#e8ffb0" stroke-width="1" fill="none"/>`,
  setes: `<path d="${bkD("M42 86 L44 56 L58 56 L60 86 Z")}" fill="#f6e6c8" stroke="#fff6e8" stroke-width="0.8"/><path d="${bkD("M14 60 Q50 -6 88 60 Z")}" fill="#cf4a34" stroke="#fff6e8" stroke-width="1.2"/>
    ${bkDot(36, 38, 1.5, "#fff6e8")}${bkDot(56, 26, 1.3, "#fff6e8")}${bkDot(70, 44, 1.2, "#fff6e8")}${bkDot(48, 46, 1, "#fff6e8")}`,
  molsa: `<path d="${bkD("M34 94 Q46 52 66 8")}" stroke="#c8ec7a" stroke-width="1.6" fill="none"/>${[0, 1, 2, 3, 4].map(i => { const u = 36 + i * 6.6, v = 82 - i * 17;
      return `<path d="${bkD(`M${u} ${v} Q${u - 14} ${v - 2} ${u - 20} ${v - 12} M${u} ${v} Q${u + 12} ${v - 6} ${u + 20} ${v - 16}`)}" stroke="#c8ec7a" stroke-width="1.3" fill="none" stroke-linecap="round"/>`; }).join("")}`,
  nacre: `<path d="${bkD("M50 88 L12 34 Q50 4 88 34 Z")}" fill="#fffaff" stroke="#ffffff" stroke-width="1"/>${[18, 32, 50, 68, 82].map(u => `<path d="${bkD(`M50 88 L${u} ${u === 50 ? 12 : u < 50 ? 26 - (u - 18) * 0.4 : 26 - (82 - u) * 0.4}`)}" stroke="#b8b0d8" stroke-width="0.8"/>`).join("")}
    <path d="${bkD("M40 88 L60 88 L58 96 L42 96 Z")}" fill="#fffaff" stroke="#b8b0d8" stroke-width="0.8"/>`,
};
const tdDruidBook = (front, skin = "base") => { const L = TD_DRUID_LOOK[skin] || TD_DRUID_LOOK.base;
  return front.replace(/#5e1f38/g, L.book[0]).replace(/#7a2a4a/g, L.book[1]).replace(/#3a1426/g, L.book[2]).replace(/#ffc23f/g, L.trim)
    .replace(/<path d="M93\.3 127\.8[^>]*\/>/, TD_BOOK_EMBLEM[skin] || TD_BOOK_EMBLEM.base); };
// El llibre el llig la granoteta: des de davant se'n veu la coberta, oberta en V i en perspectiva (el llom, al centre,
// és el que està més a prop; les vores de fora se'n van cap enrere i es veuen més curtes). Per dalt sobreïxen les fulles.
const TD_STUDENT_FRONT = `<g class="td-book">
  <path d="M39 119 Q54 108 70 110 Q86 108 101 119 L70 114 Z" fill="#fff6d8" stroke="#c9b48e" stroke-width="1"/>
  <path d="M70 112 L38 120 L38 142 L70 154 Z" fill="#5e1f38" stroke="#3a1426" stroke-width="2" stroke-linejoin="round"/>
  <path d="M70 112 L102 120 L102 142 L70 154 Z" fill="#7a2a4a" stroke="#3a1426" stroke-width="2" stroke-linejoin="round"/>
  <path d="M74 117 L98 123 L98 140 L74 149 Z" fill="none" stroke="#ffc23f" stroke-width="1.2" opacity="0.8"/>
  <path d="M93.3 127.8 L93.3 125.8 L79.9 124.1 L88.3 132.1 L79.9 141.1 L93.3 137.8 L93.3 135.8" fill="none" stroke="#ffc23f" stroke-width="2.2" stroke-linejoin="miter" stroke-linecap="square"/>
  <path d="M70 112 L70 154" stroke="#3a1426" stroke-width="3.5"/>
  <path d="M68 120 h4 M68 146 h4" stroke="#ffc23f" stroke-width="1.6"/></g>
  <ellipse class="hand-l" cx="38" cy="140" rx="12" ry="7" fill="#4fa64d"/><ellipse class="hand-r" cx="102" cy="140" rx="12" ry="7" fill="#4fa64d"/>`;
// A Informàtica l'estudiant és en Marc: un ajolot de cara, sense vores (silueta de colors plans), sobre quatre potes,
// amb el cap gran i rodó, les branquies en ventall, la boca oberta i un barret de mag tou (sempre posat). Els seus
// espais són branquies, mà i pell (TD_EQUIP_SLOTS_AXO). P = paleta de la pell (TD_AXO_SKINS); %BACK% i %FRONT%, artefactes.
const TD_AXO_SKINS = {
  leucistic: { body: "#fde6ee", body2: "#f6cddb", shade: "#f2c3d3", belly: "#fff6f9", line: "#2e1d26", gill: "#f59ab0", gillL: "#cf5a7c", mouth: "#e96a8e", tongue: "#f7a6c0" },
  // Pell bioluminescent (món 2): verd neó, com els ajolots que brillen amb llum ultraviolada; a més, una aura verda (CSS)
  // Pell de núvol (món 4): blanc i blau cel, amb borrallons de núvol per damunt (TD_AXO_WEAR.nuvol)
  nuvol:     { body: "#f6f9ff", body2: "#e2ecfe", shade: "#cfdcf8", belly: "#ffffff", line: "#1e2a44", gill: "#9fc8ff", gillL: "#5a8ad8", mouth: "#7aa0e0", tongue: "#bcd6ff" },
  // Pell de fumarola (l'Abisme, món 2): basalt negre amb esquerdes de lava lila (TD_AXO_WEAR.fumarola)
  fumarola:  { body: "#3e3846", body2: "#332e3a", shade: "#2a2530", belly: "#544a5e", line: "#f4ecff", gill: "#a98bff", gillL: "#6b4fd0", mouth: "#7a4bff", tongue: "#c8a8ff" },
  biolum:    { body: "#9affb8", body2: "#6af094", shade: "#4fd87c", belly: "#d8ffe4", line: "#0c3a1c", gill: "#2aff7a", gillL: "#10b850", mouth: "#18a04e", tongue: "#7aff9a" },
};
const tdAxoSvg = (() => {
  let P = TD_AXO_SKINS.leucistic; // paleta activa (la fan servir les peces de baix)
  const pt = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  function taper(x0, y0, x1, y1, w0, w1, bend = 0) {
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, mx = (x0 + x1) / 2 + nx * bend, my = (y0 + y1) / 2 + ny * bend, wm = (w0 + w1) / 2;
    return `M${pt(x0 + nx * w0, y0 + ny * w0)} Q${pt(mx + nx * wm, my + ny * wm)} ${pt(x1 + nx * w1, y1 + ny * w1)} L${pt(x1 - nx * w1, y1 - ny * w1)} Q${pt(mx - nx * wm, my - ny * wm)} ${pt(x0 - nx * w0, y0 - ny * w0)} Z`;
  }
  const blob = (x, y, rx, ry) => `M${pt(x + rx, y)} A${rx} ${ry} 0 1 0 ${pt(x - rx, y)} A${rx} ${ry} 0 1 0 ${pt(x + rx, y)} Z`;
  const digit = (x, y, ang, len, w) => { const a = ang * Math.PI / 180; return taper(x, y, x + Math.cos(a) * len, y + Math.sin(a) * len, w, 0.5); };
  // pota: de gruixuda (unida al cos) a prima, amb el peu i quatre dits en punta cap a `dir` (graus)
  const leg = (bx, by, fx, fy, dir, w0 = 15) => [taper(bx, by, fx, fy, w0, 10), blob(fx, fy, 11, 7.5),
    ...[-40, -13, 13, 40].map((d, i) => digit(fx, fy, dir + d, 7 - Math.abs(i - 1.5) * 0.6, 3.6))];
  // Cap ample i baix i cos rodó: dues peces que s'ajunten fent unes entradetes als costats (la cara queda rodanxona)
  // El cap ho ocupa quasi tot; el cos és una base curta davall i les potes, bonyets que ixen de la vora de baix
  const HEAD = blob(96, 70, 62, 45);
  const rrect = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;
  const BODY = rrect(56, 100, 80, 46, 20); // rectangular amb les vores corbes
  const TAIL = "";
  // De cara: les de davant, grans i a baix; les de darrere, més menudes, un poc més amunt i per fora (al fons)
  const BACK = [blob(62, 143, 15, 10), blob(130, 143, 15, 10)]; // potes de darrere: més fosques (queden al fons)
  const SIL = [blob(78, 149, 12.5, 9.5), blob(114, 149, 12.5, 9.5), BODY];
  const MOUTH = "M64 76 Q96 67 128 76 Q124 110 96 112 Q68 110 64 76 Z";
  const FAN = "M0 -16 C-2 -22 4 -28 10 -26 C14 -30 22 -28 22 -21 C28 -20 31 -12 26 -7 C32 -3 31 6 25 8 C29 13 26 21 19 20 C17 27 8 28 5 22 C0 24 -2 20 0 16 Z";
  const gill = (x, y, rot, flip) => `<g transform="translate(${x} ${y}) ${flip ? "scale(-1 1)" : ""} rotate(${rot})">
    <path d="${FAN}" fill="${P.gill}"/>
    <path d="M4 -10 Q12 -16 18 -18 M5 0 Q14 -1 22 -2 M4 10 Q12 14 17 16" stroke="${P.gillL}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.55"/></g>`;
  // Barret de mag tou: copa ampla (tapa tota la coroneta), punta caiguda cap a un costat amb una estrela, sense vores
  const STAR5 = (x, y, r, c) => `<path d="${[0,1,2,3,4,5,6,7,8,9].map(i => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; return `${i ? "L" : "M"}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`; }).join(" ")} Z" fill="${c}"/>`;
  // Capes: primer l'ala sencera (darrere de tot), damunt la copa, que acaba en un arc (la seua base vista en perspectiva),
  // i la cinta seguint el mateix arc: així l'ala no es menja la copa ni la copa l'ala
  // el barret canvia amb la pell: colors i el que hi porta (estreles, llumetes de neó, núvols, lava i fum, la lluna)
  const HATS = {
    leucistic: { d: "#26336e", l: "#3a4c9a", c: "#2f3f86", band: "#9d8bff", star: "#ffe27a" },
    biolum:    { d: "#0a2e16", l: "#1f7a3a", c: "#145a2a", band: "#2aff7a", star: "#b8ffcc" },
    nuvol:     { d: "#6a8cc8", l: "#eef4ff", c: "#cfdcf8", band: "#5a8ad8", star: "#ffffff" },
    fumarola:  { d: "#120e18", l: "#3a3046", c: "#241c2c", band: "#7a4bff", star: "#d8c8ff" },
    tunica:    { d: "#0e1230", l: "#2a3270", c: "#1a2050", band: "#ffd27a", star: "#ffd27a" },
  };
  const hat = skin => { const H = HATS[skin] || HATS.leucistic;
    const deco = skin === "nuvol" ? [[-8, -24, 1], [20, -36, 0.7], [-30, -14, 0.6]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-12 4 C-16 4 -16 -3 -11 -3 C-11 -9 -3 -10 -1 -5 C1 -11 10 -11 11 -5 C16 -6 18 0 15 4 Z" fill="#fff" stroke="#c4d6f6" stroke-width="1.2"/></g>`).join("")
        + `<g transform="translate(64 -36)"><path d="M-9 4 C-12 4 -12 -2 -8 -2 C-8 -7 -1 -8 0 -4 C2 -8 9 -8 9 -3 C13 -3 13 4 9 4 Z" fill="#fff" stroke="#c4d6f6" stroke-width="1"/></g>`
      : skin === "fumarola" ? `<path d="M-30 -10 l8 -6 l-2 -8 l9 -5 M10 -40 l4 8 l-6 6 M30 -20 l-6 -6" stroke="#7a4bff" stroke-width="4" fill="none" opacity="0.5" stroke-linecap="round"/><path class="lv lv0" d="M-30 -10 l8 -6 l-2 -8 l9 -5 M10 -40 l4 8 l-6 6 M30 -20 l-6 -6" stroke="#d8c8ff" stroke-width="1.4" fill="none" stroke-linecap="round"/>
          <g class="lava">${[[64, -44, 0], [58, -54, 1], [68, -60, 2]].map(([x, y, i]) => `<circle class="fum f${i}" cx="${x}" cy="${y}" r="${5 - i}" fill="#8a7aa0" opacity="0.45"/>`).join("")}</g><circle cx="63" cy="-35" r="4" fill="#7a4bff"/><circle cx="63" cy="-35" r="2" fill="#d8c8ff"/>`
      : skin === "biolum" ? [[-8, -24, 3], [20, -32, 2], [-28, -13, 2], [24, -13, 1.6], [63, -35, 3.4]].map(([x, y, r], i) => `<g class="tw tw${i % 3}"><circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="${H.band}" opacity="0.25"/><circle cx="${x}" cy="${y}" r="${r}" fill="${H.star}"/></g>`).join("")
      : skin === "tunica" ? `<path d="M-14 -30 A9 9 0 1 0 -4 -18 A7 7 0 1 1 -14 -30 Z" fill="${H.star}"/>${STAR5(18, -32, 4, H.star)}${STAR5(-30, -12, 3, H.star)}${STAR5(26, -14, 2.6, "#fff")}${STAR5(63, -35, 6, H.star)}`
      : `${STAR5(-8, -24, 7, H.star)}<circle cx="20" cy="-32" r="1.8" fill="${H.star}"/><circle cx="-28" cy="-13" r="1.6" fill="${H.star}"/><circle cx="24" cy="-13" r="1.3" fill="#fff"/>${STAR5(63, -35, 5.5, H.star)}`;
    return `<ellipse cx="0" cy="3" rx="72" ry="13" fill="${H.d}"/><path d="M-66 5 A66 10 0 0 0 66 5" stroke="${H.l}" stroke-width="2" fill="none" opacity="0.7"/>
    <path d="M-52 3 C-51 -16 -38 -38 -8 -46 C10 -51 28 -46 40 -38 C47 -33 56 -31 62 -35 C60 -25 50 -21 41 -23 C46 -15 51 -6 52 3 A52 9 0 0 1 -52 3 Z" fill="${H.c}"/>
    <path d="M-52 3 C-51 -16 -38 -38 -8 -46 C-24 -35 -33 -18 -33 3 L-33 10 A52 9 0 0 1 -52 3 Z" fill="${H.l}"/>
    <path d="M-51 -6 A51 9 0 0 0 51 -6 L52 3 A52 9 0 0 1 -52 3 Z" fill="${H.band}"/>${deco}`; };
  let HAT = hat("leucistic");
  const cache = {};
  return (skin = "leucistic") => cache[skin] ||= (pal => { P = pal; HAT = hat(skin); return `<defs>
    <linearGradient id="axo-fin-${P.body.slice(1)}" x1="0" x2="1" y1="0" y2="0.3"><stop offset="0" stop-color="${P.belly}" stop-opacity="0.9"/><stop offset="1" stop-color="${P.tongue}" stop-opacity="0.72"/></linearGradient></defs>
  <ellipse cx="96" cy="152" rx="64" ry="5.5" fill="#000" opacity="0.28"/>
  <!-- aleta de la cua: transparent per dalt i per baix, acaba en punta -->
  <g class="tail"><path d="M126 113 C138 109 147 104 155 99 C166 93 173 103 168 112 C160 127 144 140 126 149 Z" transform="rotate(-6 126 126) translate(126 130) scale(0.87 0.9) translate(-126 -130)" fill="${P.tongue}"/></g>
  <g class="branquies">${gill(40, 66, -4, true)}${gill(152, 66, -4)}</g>
  %BACK%
  <g class="silueta">
    <g fill="${P.shade}">${BACK.map(d => `<path d="${d}"/>`).join("")}</g>
    <g fill="${P.body}"><path class="foot-l" d="${SIL[0]}"/><path class="foot-r" d="${SIL[1]}"/><path d="${SIL[2]}"/></g>
    <clipPath id="axo-cos"><path d="${BODY}"/></clipPath>
    <g clip-path="url(#axo-cos)">
      <ellipse cx="96" cy="133" rx="26" ry="13" fill="${P.belly}"/>
      <path d="${HEAD}" transform="translate(0 4)" fill="${P.shade}"/>
    </g>
    <path d="${HEAD}" fill="${P.body}"/>
  </g>
  <!-- cara -->
  <g>
    <g class="eyes"><circle cx="58" cy="64" r="5.2" fill="${P.line}"/><circle cx="134" cy="64" r="5.2" fill="${P.line}"/></g>
    <clipPath id="axo-boca"><path d="${MOUTH}"/></clipPath>
    <path d="${MOUTH}" fill="${P.mouth}"/>
    <g clip-path="url(#axo-boca)"><ellipse cx="96" cy="112" rx="26" ry="15" fill="${P.tongue}"/></g>
    <ellipse cx="48" cy="80" rx="10" ry="6" fill="${P.tongue}" opacity="0.6"/><ellipse cx="144" cy="80" rx="10" ry="6" fill="${P.tongue}" opacity="0.6"/>
    <path d="M43 78 l7 1 M43 82.5 l7 1 M142 79 l7 -1 M142 83.5 l7 -1" stroke="#e05a80" stroke-width="1.8" stroke-linecap="round"/>
  </g>
  <g class="hat" transform="translate(92 36) rotate(-7)">${HAT}</g>
  %FRONT%`; })(TD_AXO_SKINS[skin] || TD_AXO_SKINS.leucistic);
})();
// Artefactes posats a l'ajolot: `back` va darrere del cap (davant de les branquies) i `front`, damunt de tot
const TD_AXO_WEAR = {
  // Túnica estelada (món 6): una túnica de mag blau nit, amb estreles i lluna, la vora i el coll d'or i un fermall al
  // pit; va per damunt del cos (no tapa la cara) i les potes de davant hi ixen per baix
  tunica: {
    // la capa, darrere del cos: ix pels costats i acaba un poc més avall, amb el folre morat
    back: `<g class="tunica-capa"><path d="M58 104 Q40 122 36 150 Q96 162 156 150 Q152 122 134 104 Z" fill="#141a3e" stroke="#ffd27a" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M44 146 Q96 156 148 146 L150 150 Q96 160 42 150 Z" fill="#6b4fd0" opacity="0.8"/></g>`,
    // el vestit: comença just davall de la barbeta (seguint la vora del cap), s'eixampla un poc; les potes de davant
  // es tornen a pintar damunt (si un altre artefacte n'alça una, l'amaga ací també)
    front: `<g class="tunica"><path d="M60 106 Q96 130 132 106 L140 144 Q96 151 52 144 Z" fill="#1f2558" stroke="#ffd27a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M60 106 Q96 130 132 106" fill="none" stroke="#ffd27a" stroke-width="4" stroke-linecap="round"/>
      <path d="M96 118 V148" stroke="#ffd27a" stroke-width="1.6" opacity="0.75"/>
      <path d="M53 140 Q96 147 139 140" fill="none" stroke="#ffd27a" stroke-width="1.4" opacity="0.6"/>
      ${[[70, 128, 3], [80, 139, 2.2], [122, 126, 2.4], [62, 116, 1.8], [112, 138, 2.6]].map(([x, y, r], i) => `<path class="tw tw${i % 3}" d="M${x} ${y - r * 1.6} L${x + r * 0.45} ${y - r * 0.45} L${x + r * 1.6} ${y} L${x + r * 0.45} ${y + r * 0.45} L${x} ${y + r * 1.6} L${x - r * 0.45} ${y + r * 0.45} L${x - r * 1.6} ${y} L${x - r * 0.45} ${y - r * 0.45} Z" fill="#fff3c0"/>`).join("")}
      <path d="M126 130 A6 6 0 1 0 131 139 A4.6 4.6 0 1 1 126 130 Z" fill="#ffd27a"/>
      <circle cx="96" cy="118" r="5" fill="#ffd27a" stroke="#8a5a1a" stroke-width="1.4"/><circle cx="96" cy="118" r="2.2" fill="#5ad8ff"/></g>
      ${[[78, "l"], [114, "r"]].map(([x, k]) => `<path class="foot-${k}" d="M${x + 12.5} 149 A12.5 9.5 0 1 0 ${x - 12.5} 149 A12.5 9.5 0 1 0 ${x + 12.5} 149 Z" fill="${TD_AXO_SKINS.leucistic.body}"/>`).join("")}` },
  // Orbe abissal (món 5): una bola de cristall amb un remolí blau i bambolletes dins, que l'ajolot sosté amb la pota
  // de davant esquerra (alçada: el peu de terra desapareix, com amb el bastó); el remolí gira a poc a poc
  orbe: { hides: ["foot-l"], front: () => `<g class="orbe" transform="translate(-26 4)"><circle cx="66" cy="98" r="22" fill="#4ad8ff" opacity="0.16"/>
      <circle cx="66" cy="98" r="15" fill="#06223a" stroke="#7fe8ff" stroke-width="2.4"/>
      <g class="remoli" style="transform-origin:66px 98px; transform-box:view-box"><path d="M66 98 m-9 0 a9 9 0 1 1 9 9 a6 6 0 1 1 -6 -6 a3 3 0 1 1 3 3" stroke="#4ad8ff" stroke-width="2" fill="none" stroke-linecap="round"/></g>
      <circle cx="60" cy="92" r="3.4" fill="#fff" opacity="0.7"/><circle cx="72" cy="104" r="1.4" fill="#bff4ff"/><circle cx="62" cy="106" r="1" fill="#bff4ff"/></g>
      <ellipse cx="40" cy="120" rx="11" ry="9" fill="${TD_AXO_SKINS.leucistic.body}"/>` },
  // Pell de núvol: la textura, borrallons de núvol (cercles junts amb l'ombra blava a baix) pel cap i el cos
  nuvol: { front: `<g class="nuvol-tex" opacity="0.75">${[[44, 74, 0.9], [148, 74, 0.9], [40, 96, 0.7], [152, 96, 0.7], [78, 120, 0.8], [116, 124, 0.85], [96, 138, 0.7]].map(([x, y, k]) =>
      `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-14 4 C-18 4 -18 -3 -13 -3 C-13 -9 -5 -10 -3 -5 C-1 -11 8 -11 9 -5 C14 -6 16 0 13 4 Z" fill="#ffffff" stroke="#c4d6f6" stroke-width="1.2"/><path d="M-13 4 Q0 1 13 4" stroke="#9fb8e6" stroke-width="1.2" fill="none"/></g>`).join("")}</g>` },
  // Corona de LEDs (món 3): llumetes de colors cosides als ventalls de les branquies, que fan pampallugues per torns
  leds: { front: `<g class="leds">${[[14, 52], [24, 66], [12, 80], [28, 90], [20, 100], [178, 52], [168, 66], [180, 80], [164, 90], [172, 100]]
      .map(([x, y], i) => { const c = ["#3fdc8a", "#4ad8ff", "#ff4a5a", "#ffd84a", "#c58cff"][i % 5];
        return `<g class="led l${i % 3}"><circle cx="${x}" cy="${y}" r="7" fill="${c}" opacity="0.3"/><circle cx="${x}" cy="${y}" r="3.4" fill="${c}" stroke="#1a1a1a" stroke-width="1"/><circle cx="${x - 1}" cy="${y - 1}" r="1.1" fill="#fff"/></g>`; }).join("")}
      ${["M14 52 Q20 60 24 66 Q16 72 12 80 Q22 86 28 90 Q22 96 20 100", "M178 52 Q172 60 168 66 Q176 72 180 80 Q170 86 164 90 Q170 96 172 100"].map(d => `<path d="${d}" stroke="#2a2a2a" stroke-width="1.2" fill="none" opacity="0.7"/>`).join("")}</g>` },
  // Pols d'estrelles (id auriculars): purpurina daurada, cian i rosa sobre els ventalls de les branquies, que titil·la
  auriculars: { front: `<g class="pols">${[[14, 52, 5.4, "#ffe27a"], [26, 72, 4.2, "#bff3ff"], [10, 84, 3.6, "#ff9ae8"], [30, 46, 3, "#fff"], [22, 94, 3.8, "#ffe27a"], [34, 60, 2.6, "#ff9ae8"],
      [178, 52, 5.4, "#ffe27a"], [166, 72, 4.2, "#bff3ff"], [182, 84, 3.6, "#ff9ae8"], [162, 46, 3, "#fff"], [170, 94, 3.8, "#ffe27a"], [158, 60, 2.6, "#bff3ff"]]
      .map(([x, y, r, c], i) => `<path class="tw tw${i % 3}" d="M${x} ${y - r * 1.6} L${x + r * 0.45} ${y - r * 0.45} L${x + r * 1.6} ${y} L${x + r * 0.45} ${y + r * 0.45} L${x} ${y + r * 1.6} L${x - r * 0.45} ${y + r * 0.45} L${x - r * 1.6} ${y} L${x - r * 0.45} ${y - r * 0.45} Z" fill="${c}"/>`).join("")}
      ${[[18, 60], [26, 86], [10, 70], [174, 60], [166, 86], [182, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff" opacity="0.85"/>`).join("")}</g>` },
  // Bastó d'aprenent (id cafe): dret davant seu (pot tapar-li la cara), agafat amb la pota de davant esquerra, que
  // s'alça (el peu de terra desapareix) i el subjecta un poc per davall de l'espatla
  cafe: { hides: ["foot-l"], front: () => `<g class="basto" transform="translate(-23 0)"><path d="M80 160 Q83 120 76 80 Q73 64 76 52" stroke="#5a3418" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M80.6 156 Q83.2 120 76.6 82" stroke="#8a5a30" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M76 52 Q68 48 68 40 M76 52 Q83 45 80 37" stroke="#5a3418" stroke-width="3" fill="none" stroke-linecap="round"/>
      <g class="cristall"><circle cx="74" cy="41" r="11" fill="#5ad8ff" opacity="0.22"/><path d="M74 32 L79.5 41 L74 50 L68.5 41 Z" fill="#bff3ff"/><circle cx="74" cy="41" r="2.2" fill="#5ad8ff"/></g>
      <path d="M58 30 l1.5 3 3 1.5 -3 1.5 -1.5 3 -1.5 -3 -3 -1.5 3 -1.5 z M90 26 l1 2 2 1 -2 1 -1 2 -1 -2 -2 -1 2 -1 z" fill="#ffe27a"/></g>
      <ellipse cx="57" cy="120" rx="11" ry="9" fill="${TD_AXO_SKINS.leucistic.body}"/>` },
};
// ---- l'Abisme (mons 1-3): branquies de fibra òptica, pell de fumarola i llanterna del rap
Object.assign(TD_AXO_WEAR, {
  // fils de fibra òptica que ixen dels ventalls de les branquies, amb la punta encesa (s'encenen per torns)
  fibra: { front: `<g class="fibra">${[[18, 50, -150], [12, 64, 180], [16, 80, 160], [24, 92, 140], [30, 44, -120],
      [174, 50, -30], [180, 64, 0], [176, 80, 20], [168, 92, 40], [162, 44, -60]].map(([x, y, a], i) => { const r = a * Math.PI / 180, L = 14 + (i % 3) * 4, x2 = x + Math.cos(r) * L, y2 = y + Math.sin(r) * L, c = i % 2 ? "#5ff0ff" : "#c58cff";
      return `<path d="M${x} ${y} Q${((x + x2) / 2 + Math.sin(r) * 3).toFixed(1)} ${((y + y2) / 2 - Math.cos(r) * 3).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#e8f4ff" stroke-width="1.4" fill="none" opacity="0.8"/>
        <g class="tip t${i % 3}"><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="5" fill="${c}" opacity="0.35"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="2" fill="#fff"/></g>`; }).join("")}</g>` },
  // les esquerdes de lava de la pell de fumarola (bateguen); la pell la canvia TD_AXO_SKINS.fumarola
  fumarola: { front: `<g class="lava">${["M40 46 l7 6 l-3 8 l7 6", "M150 44 l-6 7 l4 7 l-7 7", "M70 34 l5 6 l-2 6", "M118 32 l-4 7 l3 5", "M36 92 l8 3 l2 8",
      "M156 94 l-7 4 l-1 8", "M66 116 l6 6 l-3 8", "M124 118 l-5 7 l3 7", "M96 26 l-3 6 l4 5"].map((d, i) => `<path d="${d}" stroke="#7a4bff" stroke-width="4.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.45"/><path class="lv lv${i % 3}" d="${d}" stroke="#d8c8ff" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}
      ${[[30, 34], [160, 30], [96, 10]].map(([x, y], i) => `<circle class="fum f${i}" cx="${x}" cy="${y}" r="5" fill="#8a7aa0" opacity="0.4"/>`).join("")}</g>` },
  // la llanterna del rap: una canya fosca que l'ajolot sosté amb la pota de davant esquerra (alçada) i, a la punta,
  // l'esquer del rap, una bombeta que brilla i fa pampallugues
  llanterna: { hides: ["foot-l"], front: () => `<g class="llanterna"><path d="M40 120 Q30 86 22 56 Q16 36 2 26" stroke="#2a2030" stroke-width="4.4" fill="none" stroke-linecap="round"/>
      <path d="M39 114 Q30 86 23 60" stroke="#5a4a6a" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M2 26 Q-6 28 -6 38" stroke="#2a2030" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <g class="esquer"><circle cx="-6" cy="46" r="16" fill="#5ff0ff" opacity="0.18"/><circle cx="-6" cy="46" r="9" fill="#bff8ff" opacity="0.35"/>
        <path d="M-6 38 C0 38 2 46 -2 50 C-4 52 -8 52 -10 50 C-14 46 -12 38 -6 38 Z" fill="#e8ffff" stroke="#5ff0ff" stroke-width="1.6"/><circle cx="-8" cy="43" r="1.6" fill="#fff"/>
        ${[-1, 0, 1].map(k => `<path d="M${-6 + k * 3} 51 q${k * 2} 5 ${k * 1} 8" stroke="#bff8ff" stroke-width="1" fill="none"/>`).join("")}</g></g>
      <ellipse cx="40" cy="120" rx="11" ry="9" fill="${TD_AXO_SKINS.leucistic.body}"/>` },
});
// Peces dels artefactes: `back` es pinta davall del barret (diadema), `front` damunt de tot.
// `hides`: parts de la granoteta que deixen de veure's (la mà dreta, si l'artefacte la fa servir: només en té dues)
const TD_ARTIFACT_WEAR = {
  // Bastó de lliris de mar (món 6 del bosc): bastó alt de fusta de platja retorçuda (blanca i polida per la mar) amb
  // cintes d'or; a dalt, dues branques fan un arc que sosté una perla de lluna que brilla, envoltada de cinc lliris de mar
  // (sis pètals blancs i la corona groga) i dues petxines; espurnes al voltant. La mà dreta l'agafa
  lliris: { front: (() => { const L = (x, y, k, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">
        ${[0, 60, 120, 180, 240, 300].map(a => `<path d="M0 -2 C-4 -6 -3.6 -12 0 -15 C3.6 -12 4 -6 0 -2 Z" fill="#fffaf0" stroke="#d8cfbc" stroke-width="0.7" transform="rotate(${a})"/>`).join("")}
        <circle r="4" fill="#ffe27a" stroke="#c8963a" stroke-width="0.9"/>${[0, 72, 144, 216, 288].map(a => `<path d="M0 0 L0 -6" stroke="#c8963a" stroke-width="0.8" transform="rotate(${a})"/>`).join("")}</g>`;
    return `<g class="basto-lliris"><circle cx="105" cy="16" r="30" fill="#bfe9ff" opacity="0.16"/>
      <path d="M104 160 Q98 128 105 98 Q111 74 104 50" stroke="#9a8c74" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M104.8 154 Q99.6 128 106 100 Q111 78 105.4 56" stroke="#efe6d2" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M100 120 Q108 112 101 104 M108 92 Q100 84 108 76" stroke="#ffd27a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M104 50 Q86 40 88 20 Q90 4 104 0 Q120 4 122 20 Q124 40 106 50" stroke="#9a8c74" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M104 50 Q88 40 90 20 Q92 6 104 2" stroke="#efe6d2" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <g class="perla"><circle cx="105" cy="24" r="13" fill="#bfe9ff" opacity="0.35"/><circle cx="105" cy="24" r="8" fill="#eaf6ff" stroke="#9ad0f0" stroke-width="1.4"/>
        <circle cx="102" cy="21" r="2.6" fill="#fff"/></g>
      ${L(86, 14, 0.75, -20)}${L(124, 14, 0.75, 20)}${L(105, -4, 0.9, 0)}${L(90, 44, 0.6, -40)}${L(120, 44, 0.6, 40)}
      <path d="M96 58 q-4 -8 4 -8 q8 0 4 8 z" fill="#ffd9c8" stroke="#c89a8a" stroke-width="0.8"/><path d="M112 60 q-4 -8 4 -8 q8 0 4 8 z" fill="#ffd9c8" stroke="#c89a8a" stroke-width="0.8"/>
      ${[[78, 8], [132, 4], [80, 38], [134, 36], [106, -20]].map(([x, y], i) => `<path class="tw tw${i % 3}" d="M${x} ${y - 4} L${x + 1} ${y - 1} L${x + 4} ${y} L${x + 1} ${y + 1} L${x} ${y + 4} L${x - 1} ${y + 1} L${x - 4} ${y} L${x - 1} ${y - 1} Z" fill="#fff6c8"/>`).join("")}</g>
      <ellipse cx="101" cy="124" rx="11" ry="7.5" fill="#4fa64d" transform="rotate(-12 101 124)"/>`; })(), hides: ["hand-r"] },
  // Corona de cendra (món 4 del bosc): branquetes negres cremades entre les fulles de la corona, amb flors noves (blanques
  // i roses) que hi han tornat a nàixer
  cendra: { front: `<g class="cendra">${[[44, 40, -30], [58, 32, -10], [82, 32, 10], [96, 40, 30]].map(([x, y, r]) => `<path d="M${x} ${y} l${(r / 5).toFixed(0)} -12" stroke="#1a1412" stroke-width="3.2" stroke-linecap="round"/><path d="M${x + r / 5} ${y - 12} l-3 -4 M${x + r / 5} ${y - 12} l3 -5" stroke="#1a1412" stroke-width="2" stroke-linecap="round"/>`).join("")}
      ${[[50, 36, "#fff"], [70, 30, "#ffb3d0"], [90, 36, "#fff"]].map(([x, y, c]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-3.4" rx="2.2" ry="3.4" fill="${c}" transform="rotate(${a})"/>`).join("")}<circle r="1.8" fill="#ffd84a"/></g>`).join("")}
      ${[[62, 26], [78, 26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#ff8a3a" class="tdb-ember"/>`).join("")}</g>` },
  // Fona de vímet (món 3 del bosc): una forca en Y de vímet trenat agafada amb la mà dreta, amb la goma tensa i una
  // pedreta de riu a la bossa
  fona: { front: `<g class="fona"><path d="M104 150 L104 118 M104 118 Q96 106 92 92 M104 118 Q112 106 116 92" stroke="#8a6438" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M104 148 L104 120 M101 136 l6 -4 M101 128 l6 -4 M96 104 l5 -2 M108 102 l5 2" stroke="#c89a5a" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M92 92 Q104 112 116 92" stroke="#3a2a1a" stroke-width="2" fill="none"/><ellipse cx="104" cy="104" rx="5.5" ry="4" fill="#9aa4ae" stroke="#5a6470" stroke-width="1.4"/></g>
      <ellipse cx="104" cy="128" rx="11" ry="7.5" fill="#4fa64d" transform="rotate(-12 104 128)"/>`, hides: ["hand-r"] },
  // Banyes de cervatell (món 2 del bosc): dues banyetes curtes amb una forqueta, de vellut, que ixen d'entre les fulles
  // de la corona; van darrere de la corona perquè la base quede tapada per les fulles
  banyes: { back: `<g class="banyes">${[-1, 1].map(k => { const x = 70 + k * 18;
    return `<path d="M${x} 44 Q${x + k * 2} 30 ${x + k * 8} 18 M${x + k * 3} 30 Q${x + k * 10} 28 ${x + k * 15} 22" stroke="#8a5a32" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M${x} 44 Q${x + k * 2} 30 ${x + k * 8} 18 M${x + k * 3} 30 Q${x + k * 10} 28 ${x + k * 15} 22" stroke="#c8925a" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="${x + k * 8}" cy="18" r="2.6" fill="#f0d0a8"/><circle cx="${x + k * 15}" cy="22" r="2.2" fill="#f0d0a8"/>`; }).join("")}</g>` },
  // Bastó de la natura (id capallop): dret davant seu (pot tapar-li la cara), branca torta amb fulles i una llavor que
  // brilla a dalt; la mà dreta es torna a pintar damunt i l'agafa (com l'ajolot)
  capallop: { front: `<g class="basto-natura"><path d="M104 158 Q108 120 102 84 Q98 60 104 40" stroke="#6b4a2a" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      <path d="M104.6 152 Q108 120 102.6 86" stroke="#8a6440" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M104 40 Q96 34 96 24 M104 40 Q113 32 111 22 M102 80 Q110 76 116 70" stroke="#6b4a2a" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${[[94, 22, -40], [113, 20, 30], [118, 68, 50], [96, 108, -60]].map(([x, y, r]) => `<path d="M${x - 7} ${y} Q${x} ${y - 6} ${x + 7} ${y} Q${x} ${y + 6} ${x - 7} ${y} Z" fill="#6fbf4a" transform="rotate(${r} ${x} ${y})"/>`).join("")}
      <g class="llavor"><circle cx="104" cy="28" r="10" fill="#b8ff7a" opacity="0.25"/><circle cx="104" cy="28" r="4.5" fill="#d8ffb0"/><circle cx="104" cy="28" r="2" fill="#fff"/></g></g>
      <ellipse cx="105" cy="124" rx="11" ry="7.5" fill="#4fa64d" transform="rotate(-12 105 124)"/>`, hides: ["hand-r"] },
  // Pell de molsa (món 5 del bosc): coixinets de molsa pel cap i el cos (boletes verdes de dos tons amb fils clars), uns
  // brotets amb dues fulles, una falguera menuda, un bolet i gotes de rosada que brillen
  molsa: { back: (() => {
    const tuft = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${[[-7, 1, 5], [-2, -3, 6], [4, -2, 5.5], [8, 2, 4.5], [0, 3, 5], [-5, 4, 4]].map(([a, b, r]) => `<circle cx="${a}" cy="${b + 1.4}" r="${r}" fill="#2f5418"/>`).join("")}
      ${[[-7, 1, 5], [-2, -3, 6], [4, -2, 5.5], [8, 2, 4.5], [0, 3, 5], [-5, 4, 4]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#7aa83e"/><circle cx="${a - r * 0.3}" cy="${b - r * 0.35}" r="${r * 0.4}" fill="#a8d060" opacity="0.8"/>`).join("")}
      ${[[-6, -2], [0, -7], [6, -5], [3, 0]].map(([a, b]) => `<path d="M${a} ${b} l-1 -5 M${a} ${b} l2 -4" stroke="#c8ec7a" stroke-width="0.9" stroke-linecap="round"/><circle cx="${a - 1}" cy="${b - 5.6}" r="0.9" fill="#e8ff9a"/>`).join("")}</g>`;
    const brot = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 V-10" stroke="#5a8a2a" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M0 -8 C-6 -10 -8 -15 -6 -17 C-2 -15 0 -12 0 -8 Z M0 -9 C6 -11 8 -16 6 -18 C2 -16 0 -13 0 -9 Z" fill="#9ad65a"/></g>`;
    const gota = (x, y) => `<g class="tw tw1"><ellipse cx="${x}" cy="${y}" rx="2.2" ry="2.6" fill="#dff8ff" opacity="0.85"/><circle cx="${x - 0.7}" cy="${y - 0.9}" r="0.7" fill="#fff"/></g>`;
    return `<g class="molsa-tex">${tuft(70, 47, 0.75)}${tuft(20, 84, 0.8)}${tuft(122, 86, 0.8)}${tuft(26, 122, 0.95)}${tuft(116, 124, 0.9)}
      ${brot(72, 42, 6)}${brot(18, 80, -16)}${brot(120, 120, 14)}
      <g transform="translate(12 108) rotate(-24)"><path d="M0 0 Q2 -10 0 -20" stroke="#4f7a24" stroke-width="1.4" fill="none"/>${[-4, -8, -12, -16].map((y, i) => `<path d="M0 ${y} q-6 -1 -${7 - i} -4 M0 ${y} q6 -1 ${7 - i} -4" stroke="#8ac84e" stroke-width="2" fill="none" stroke-linecap="round"/>`).join("")}</g>
      <g transform="translate(128 84)"><path d="M0 0 V-6" stroke="#f0e4c8" stroke-width="2.4"/><path d="M-6 -5 Q0 -13 6 -5 Z" fill="#c8743a"/><circle cx="-2" cy="-8" r="0.9" fill="#ffe4c0"/></g>
      ${gota(78, 50)}${gota(26, 90)}${gota(32, 126)}${gota(110, 128)}</g>`; })() },
  // pell de bolet: les pigues blanques de l'amanita (els colors canvien amb frogSkin)
  setes: { back: `<g fill="#fff6e8">${[[52, 84, 4.5], [86, 80, 3.5], [100, 100, 5], [38, 108, 4], [104, 124, 3.5], [30, 124, 3], [70, 76, 2.8], [28, 58, 3.2], [108, 56, 3], [44, 50, 2.4], [96, 48, 2.4]]
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>` },
};
// ---- l'Abisme (mons 1-3) de la granoteta: diadema de petxines, pell de nàcar i bastó del calamar
Object.assign(TD_ARTIFACT_WEAR, {
  // una diadema de petxines de pelegrí, estreletes de mar i perles entre les fulles de la corona
  petxines: { front: (() => { const shell = (x, y, r, c) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 4 L-8 -6 Q0 -12 8 -6 Z" fill="${c}" stroke="#a8786a" stroke-width="0.9"/>
      ${[-5, -2.5, 0, 2.5, 5].map(dx => `<path d="M0 4 L${dx * 1.4} -8" stroke="#a8786a" stroke-width="0.7"/>`).join("")}<path d="M-3 4 h6 v2 h-6 z" fill="${c}" stroke="#a8786a" stroke-width="0.7"/></g>`;
    const star = (x, y, k, c) => `<path transform="translate(${x} ${y}) scale(${k})" d="${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 2.4 : 6; return `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }).join(" ")} Z" fill="${c}" stroke="#a0402a" stroke-width="0.6"/>`;
    return `<g class="petxines">${shell(50, 36, -24, "#ffd9c8")}${shell(70, 28, 0, "#fff0e0")}${shell(90, 36, 24, "#ffc8d8")}${star(60, 30, 0.8, "#ff8a5a")}${star(80, 30, 0.8, "#ffb347")}
      ${[[42, 42], [56, 34], [64, 30], [76, 30], [84, 34], [98, 42]].map(([x, y], i) => `<circle class="perla p${i % 3}" cx="${x}" cy="${y}" r="2.2" fill="#f8f4ff" stroke="#c8c0dc" stroke-width="0.6"/>`).join("")}</g>`; })() },
  // la pell de nàcar: vetes irisades (rosa, blau cel i verd aigua) que es mouen per damunt del cos
  nacre: { back: `<g class="nacre-tex">${[["M30 70 Q60 56 92 72", "#ffc8e8"], ["M26 92 Q64 80 108 96", "#bfe9ff"], ["M34 116 Q70 104 104 120", "#c8ffe4"], ["M50 50 Q72 42 96 52", "#e0d0ff"]]
      .map(([d, c], i) => `<path class="nv n${i % 3}" d="${d}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.55"/>`).join("")}
      ${[[40, 60], [100, 84], [60, 104], [88, 124]].map(([x, y], i) => `<circle class="tw tw${i % 3}" cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join("")}</g>` },
  // el bastó del calamar: una branca de corall vermell amb un calamar bioluminescent enroscat dalt; la mà dreta l'agafa
  calamar: { front: `<g class="basto-calamar"><path d="M104 158 Q100 124 106 92 Q110 70 104 50" stroke="#a83a4a" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M104.6 152 Q101 124 106.6 94" stroke="#ff7a8a" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M106 96 Q114 90 116 82 M104 70 Q96 66 94 58" stroke="#a83a4a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <g class="calamar"><circle cx="104" cy="28" r="26" fill="#5ff0ff" opacity="0.12"/>
        <path d="M104 4 C112 10 114 26 110 38 L98 38 C94 26 96 10 104 4 Z" fill="#f0d8ff" stroke="#a98bff" stroke-width="1.4"/>
        <path d="M104 4 L96 14 L100 16 Z M104 4 L112 14 L108 16 Z" fill="#d8b8ff" stroke="#a98bff" stroke-width="0.9"/>
        ${[[101, 18], [107, 22], [102, 28], [106, 32]].map(([x, y], i) => `<circle class="tw tw${i % 3}" cx="${x}" cy="${y}" r="1.4" fill="#5ff0ff"/>`).join("")}
        <circle cx="100" cy="36" r="2.4" fill="#fff" stroke="#3a2a5a" stroke-width="0.8"/><circle cx="108" cy="36" r="2.4" fill="#fff" stroke="#3a2a5a" stroke-width="0.8"/>
        <circle cx="100.4" cy="36.4" r="1.1" fill="#1a1030"/><circle cx="108.4" cy="36.4" r="1.1" fill="#1a1030"/>
        <g class="tent">${[-6, -2, 2, 6].map((dx, i) => `<path d="M${104 + dx * 0.7} 39 Q${104 + dx * 1.6} 48 ${104 + dx * (i % 2 ? 0.4 : 1.4)} 56" stroke="#e0c0ff" stroke-width="1.8" fill="none" stroke-linecap="round"/>`).join("")}
          <path d="M102 39 Q92 52 102 62 Q108 66 106 72" stroke="#e0c0ff" stroke-width="2" fill="none" stroke-linecap="round"/></g></g></g>
      <ellipse cx="104" cy="126" rx="11" ry="7.5" fill="#4fa64d" transform="rotate(-12 104 126)"/>`, hides: ["hand-r"] },
});
// Pells de la granoteta: color original → nou (cos, potes, panxa, somriure)
const TD_FROG_SKINS = { setes: { "#6cc96a": "#cf4a34", "#4fa64d": "#a3342a", "#d4f5b5": "#f6e6c8", "#2c5e2c": "#5a1a10" },
  molsa: { "#6cc96a": "#5a8a34", "#4fa64d": "#3f6a24", "#d4f5b5": "#cfe4a0", "#2c5e2c": "#1f3a12" }, // pell de molsa (món 5 del bosc)
  nacre: { "#6cc96a": "#e6e0f2", "#4fa64d": "#c4bcdc", "#d4f5b5": "#fffaff", "#2c5e2c": "#5a4a7a" } }; // pell de nàcar (l'Abisme, món 2)

// Estudiant amb els artefactes posats. attrs: atributs extra de l'<svg> (posició i mida dins d'un altre SVG)
let tdAxoUid = 0;
function tdStudentSvg(equipped = [], attrs = "") {
  const druid = typeof tdRoom !== "undefined" && tdBase(tdRoom) === "forestal"; // al bosc, l'Alba (granoteta druida)
  if (!druid) { // a Informàtica, en Marc (ajolot)
    // el que va a la pell (la túnica) es pinta primer: el bastó o l'orbe i la mà queden per damunt
    const w = [...equipped].sort((a, b) => (TD_ARTIFACTS[b]?.slot === "pell") - (TD_ARTIFACTS[a]?.slot === "pell")).map(id => TD_AXO_WEAR[id]).filter(Boolean), skin = equipped.map(id => TD_ARTIFACTS[id]?.skin).find(Boolean);
    const part = x => typeof x === "function" ? x() : x || "";
    let art = tdAxoSvg(skin).replace("%BACK%", w.map(x => part(x.back)).join("")).replace("%FRONT%", w.map(x => part(x.front)).join(""));
    for (const cls of w.flatMap(x => x.hides || [])) art = art.replace(new RegExp(`<path class="${cls}"[^>]*/>`, "g"), "");
    // les peces pintades amb el color de l'ajolot (la mà que agafa el bastó) agafen el de la pell que porta
    if (skin && TD_AXO_SKINS[skin]) for (const k of ["body", "body2", "shade"]) art = art.split(TD_AXO_SKINS.leucistic[k]).join(TD_AXO_SKINS[skin][k]);
    // ids únics per dibuix: si n'hi ha dos a la pàgina (la sala, amagada, i el combat), el retall de la boca no es perd
    const uid = `a${++tdAxoUid}`;
    art = art.replace(/(id="|url\(#)axo-/g, `$1${uid}-axo-`);
    return `<svg viewBox="2 -32 196 196" preserveAspectRatio="xMidYMax meet" class="td-student-svg axolot${skin ? ` skin-${skin}` : ""}" aria-label="Estudiant (ajolot)" overflow="visible" ${attrs}>${art}</svg>`;
  }
  const w = equipped.map(id => TD_ARTIFACT_WEAR[id]).filter(Boolean);
  const skin = equipped.map(id => TD_FROG_SKINS[id]).find(Boolean) || {}; // pell: canvia els colors de la granoteta
  const paint = str => Object.entries(skin).reduce((t, [a, b]) => t.split(a).join(b), str);
  const skinId = equipped.find(id => TD_FROG_SKINS[id]) || "base"; // (la pell també canvia la diadema i el llibre)
  const front = paint(tdDruidBook(TD_STUDENT_FRONT, skinId));
  return `<svg viewBox="-4 -12 152 160" class="td-student-svg druid" aria-label="Estudiant (granoteta)" overflow="visible" ${attrs}>${tdDruidBack(skinId)}${paint(TD_STUDENT_BACK)}
    ${w.map(x => x.back || "").join("")}${tdDruidHat(skinId)}${w.flatMap(x => x.hides || []).reduce((f, cls) => f.replace(new RegExp(`<ellipse class="${cls}"[^>]*/>`), ""), front)}${w.map(x => paint(x.front || "")).join("")}</svg>`;
}
const TD_STUDENT_SVG = tdStudentSvg();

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
  return `<svg viewBox="-6 -10 132 132" class="tdc tdc-${id} ${TD_ART[id].cls || ""} ${extraClass}" aria-hidden="true" overflow="visible">${TD_ART[id].svg}</svg>`;
}
// Una criatura dibuixada amb una de les seues formes de l'Abisme (TD_MH_FORMS), sense tocar TD_ART
function tdFormSvg(id, p) {
  const f = typeof TD_MH_FORMS !== "undefined" && TD_MH_FORMS[id]?.[p];
  if (!f) return tdCreatureSvg(id);
  return `<svg viewBox="-6 -10 132 132" class="tdc tdc-${id} ${f.cls || ""}" aria-hidden="true" overflow="visible">${f.svg}</svg>`;
}
function tdEnemySvg(id) {
  const R = typeof tdRoom !== "undefined" ? tdRoom : null, abyss = R && TD_ABYSS_ENEMY_ART[R]?.[id]; // a l'Abisme, la pell de cada sala
  const forest = !abyss && R && tdBase(R) === "forestal" && !TD_MODE_BASE[R] && typeof TD_FOREST_ENEMY_ART !== "undefined" && TD_FOREST_ENEMY_ART[id];
  return `<svg viewBox="0 0 100 100" class="tde tde-${id}${forest ? " forest" : ""}${abyss ? " abyss" : ""}" aria-hidden="true" overflow="visible">${abyss || forest || TD_ENEMY_ART[id]}</svg>`;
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
      <g class="rotor" style="animation-delay:-${i * 0.05}s">${tube(`M${x - 16} ${y} H${x + 16}`, GF, 2, 'opacity="0.9"')}</g>${tube(`M${x} ${y} V${y + 4}`, "#d8dde6", 3)}`).join("")}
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
const abKelp = (x, h, c = "#4fa07a", dl = 0) => `<g class="ph-kelp" style="animation-delay:-${dl}s">${tube(`M${x} 110 C${x - 6} ${110 - h * 0.35} ${x + 6} ${110 - h * 0.65} ${x} ${110 - h}`, c, 2.4)}
  <path d="M${x} ${110 - h * 0.45} q-7 -3 -9 -9 q6 1 9 6 Z M${x} ${110 - h * 0.75} q7 -3 9 -9 q-6 1 -9 6 Z" fill="${c}" opacity="0.8"/></g>`;
const abBarnacle = (x, y, r = 3.4) => `<g class="ph-barn"><path d="M${x - r} ${y + r * 0.6} L${x - r * 0.45} ${y - r} L${x + r * 0.45} ${y - r} L${x + r} ${y + r * 0.6} Z" fill="#c9cfc4" stroke="#6f7f78" stroke-width="0.8"/>
  <ellipse cx="${x}" cy="${y - r * 0.9}" rx="${r * 0.42}" ry="${r * 0.22}" fill="#2b3633"/></g>`;
const abBubbles = (c = "#bff4ff") => `<g class="ph-bub">${[[28, 90, 2.2], [94, 84, 1.8], [80, 100, 1.5], [40, 70, 1.4]].map(([x, y, r], i) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="0.9" style="animation-delay:-${i * 0.8}s"/>`).join("")}</g>`;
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
const abTents = (list, k = 1) => list.map(([x, y, s], i) => `<g class="ph-tent" style="animation-delay:-${i * 0.35}s">${tube(`M${x} ${y} C${x + s * 4 * k} ${y + 8 * k} ${x + s * 10 * k} ${y + 8 * k} ${x + s * 8 * k} ${y + 14 * k} C${x + s * 6 * k} ${y + 18 * k} ${x + s * 2 * k} ${y + 16 * k} ${x + s * 4 * k} ${y + 12 * k}`, "#6a4bd8", 2.2)}<circle cx="${x + s * 4 * k}" cy="${y + 12 * k}" r="1.6" fill="${AB_CYAN}"/></g>`).join("");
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
      <g class="ph-plank">${[[22, 50], [100, 44], [92, 98], [28, 98], [60, 112]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.7" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:-${i * 0.5}s"/>`).join("")}</g>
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
      ${[[44, 94, -1], [52, 98, -1], [68, 98, 1], [76, 94, 1]].map(([x, y, s], i) => `<g class="ph-tent" style="animation-delay:-${i * 0.35}s">${tube(`M${x} ${y} C${x + s * 4} ${y + 8} ${x + s * 10} ${y + 8} ${x + s * 8} ${y + 14} C${x + s * 6} ${y + 18} ${x + s * 2} ${y + 16} ${x + s * 4} ${y + 12}`, "#6a4bd8", 2.2)}<circle cx="${x + s * 4}" cy="${y + 12}" r="1.6" fill="${AB_CYAN}"/></g>`).join("")}
      ${[[36, 58, -1], [34, 74, -1], [84, 58, 1], [86, 74, 1]].map(([x, y, s], i) => `<g class="ph-tent" style="animation-delay:-${i * 0.5 + 0.2}s">${tube(`M${x} ${y} C${x + s * 8} ${y - 2} ${x + s * 12} ${y + 6} ${x + s * 9} ${y + 10}`, "#6a4bd8", 2)}<circle cx="${x + s * 9}" cy="${y + 10}" r="1.4" fill="${AB_VIO}"/></g>`).join("")}
      ${abOrbit(AB_VIO, "tdq4-front", abPearls())}
      <path d="M60 40 L92 72 L60 104 L28 72 Z" fill="#0a0718" stroke="#2a1a5a" stroke-width="2"/>${tube("M60 44 L88 72 L60 100 L32 72 Z", AB_VIO, 3)}
      <g class="ph-veins">${tube("M60 44 V56 M60 100 V88 M32 72 H44 M88 72 H76 M46 58 L52 64 M74 58 L68 64 M46 86 L52 80 M74 86 L68 80", AB_CYAN, 1.6)}</g>
      <circle cx="60" cy="72" r="15" fill="#0d1838"/>${abBloch(AB_CYAN, 1.5)}
      <g class="qubit">${tube("M60 72 L69 62", AB_VIO, 2.6)}<circle cx="69" cy="62" r="2.6" fill="#fff"/></g>${core(60, 72, AB_CYAN, 2.6)}
      ${abOrbitFront(AB_CYAN, "tdq4-front", abPearls())}
      ${tube("M60 40 C60 30 70 28 66 16", "#6a4bd8", 2.4)}</g>
      <g class="ph-motes">${[[24, 96], [98, 92], [90, 40], [30, 44], [60, 112]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:-${i * 0.6}s"/>`).join("")}</g>
      <g class="al">${abLure(66, 12)}</g>`, proj: abLure(0, 0), throw: { l: [66, 12] } },
  ],
};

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
  return `<circle cx="${(60 + Math.cos(a) * r * 1.5).toFixed(1)}" cy="${(108 + Math.sin(a) * r * 0.3).toFixed(1)}" r="${(1.4 + (i % 2)).toFixed(1)}" fill="${i % 2 ? cA : cB}" style="animation-delay:-${(i * 0.3).toFixed(1)}s"/>`; }).join("")}</g>`;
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
    <g class="ph-float" style="animation-delay:-1.1s">${xbShroom(96, 96, 0.58, { lift: 10, noStem: true, fill: "#2a1a5a", capOp: 0.6, edge: AB_VIO, gills: AB_CYAN, frill: 30, frillC: AB_VIO, dots: AB_CYAN })}</g>
    <g class="ph-float" style="animation-delay:-0.5s">${xbShroom(60, 94, 0.95, { lift: 12, noStem: true, fill: "#2a1a5a", capOp: 0.6, edge: "#c0a8ff", gills: AB_CYAN, frill: 34, frillC: "#8a6cff", dots: "#eafdff" })}</g>
    ${core(60, 70, AB_CYAN, 2.6)}</g>${xbMat(20, AB_VIO, AB_CYAN)}
    <g class="ph-motes">${[[14, 80], [106, 74], [34, 30], [88, 24], [60, 14]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:-${i * 0.6}s"/>`).join("")}</g>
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
      : `<ellipse cx="${end[0]}" cy="${end[1]}" rx="${16 - p * 3}" ry="4.5" fill="${G}" opacity="0.14"/><g class="${p === 0 ? "" : p === 1 ? "rotor slow" : "rotor"}" style="animation-delay:-${i * 0.05}s">${tube(`M${end[0] - 16 + p * 3} ${end[1]} H${end[0] + 16 - p * 3}`, p === 0 ? "#6f7f78" : G, 2, 'opacity="0.9"')}</g>`;
    return `<g class="${K >= 0.4 ? "ph-tent" : ""}" style="animation-delay:-${i * 0.4}s">${tube(path, p === 0 ? "#9aa8a2" : K >= 0.7 ? "#7a4bff" : "#d8dde6", K >= 0.7 ? 2.6 : 3.4)}${tip}</g>`;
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
    ${p >= 3 ? `<g class="ph-motes">${[[18, 40], [102, 46], [26, 90], [96, 84]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:-${i * 0.6}s"/>`).join("")}</g>` : ""}`,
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
  return `<g class="ph-kelp" style="animation-delay:-${sw}s">${tube(stalk, c, 2.4)}${blades}${blads}</g>`;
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
    ${p >= 1 && p <= 2 ? abBubbles(p === 2 ? "#c8d0ff" : "#bff4ff") : ""}${p >= 3 ? `<g class="ph-motes">${[[18, 40], [102, 46], [24, 80], [98, 84], [60, 4]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:-${i * 0.6}s"/>`).join("")}</g>` : ""}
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
    ${p >= 4 ? `<g class="ph-plank">${[-30, -18, -6, 6, 18].map((sx, i) => `<circle cx="${sx}" cy="${-17 + (i % 2) * 4}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:-${i * 0.4}s"/>`).join("")}</g>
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
    ${p >= 3 ? `<g class="ph-motes">${[[14, 40], [104, 44], [22, 84], [100, 80]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:-${i * 0.6}s"/>`).join("")}</g>` : ""}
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
    ${p >= 3 ? `<g class="ph-motes">${[[14, 30], [106, 40], [22, 88], [100, 92]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:-${i * 0.6}s"/>`).join("")}</g>` : abBubbles("#c8d0ff")}`;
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
const brSmoke = (x, y, n, c, dark) => `<g class="ph-smoke">${Array.from({ length: n }, (_, i) => `<circle cx="${x + (i % 2 ? 3 : -3)}" cy="${y - 4}" r="${6 + (i % 3) * 1.5}" fill="${dark}" stroke="${c}" stroke-width="1" style="animation-delay:-${(i * 3 / n).toFixed(2)}s"/>`).join("")}</g>`;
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
    ${p >= 1 && p <= 2 ? abBubbles(p === 2 ? "#c8d0ff" : "#bff4ff") : ""}${p >= 3 ? `<g class="ph-motes">${[[14, 40], [104, 46], [20, 84], [102, 80]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:-${i * 0.6}s"/>`).join("")}</g>` : ""}
    <g class="al flicker">${S(...at)}</g>`, proj: S(0, 0), throw: { l: at } };
}
TD_MH_FORMS.brigada = [0, 1, 2, 3, 4].map(brForm);

// ---- Les Matrícules de Marc a l'Abisme ----
const abBase = p => p >= 3 ? `<g class="ph-vortex"><ellipse cx="60" cy="108" rx="${32 + p * 3}" ry="8" fill="#1a0e3a" opacity="0.55"/><ellipse cx="60" cy="108" rx="${32 + p * 3}" ry="8" fill="none" stroke="${AB_VIO}" stroke-width="1.6" stroke-dasharray="10 6" class="ph-vd"/></g>` : runeBase([AB_GREY, "#6ab8c8", "#8a8cff"][p]);
const abMotes = (pts = [[14, 40], [104, 46], [20, 84], [102, 80]]) => `<g class="ph-motes">${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? AB_VIO : AB_CYAN}" style="animation-delay:-${i * 0.6}s"/>`).join("")}</g>`;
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
      `<g class="ph-tent" style="animation-delay:-${i * 0.3}s">${tube(`M${x} ${y} C${x + s * 4} ${y + 10} ${x - s * 6} ${y + 18} ${x + s * 2} ${y + 26}`, i % 2 ? "#8a5cff" : AB_VIO, 1.8)}<circle cx="${x + s * 2}" cy="${y + 26}" r="1.4" fill="${AB_CYAN}"/></g>`).join("") : "";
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
    return `<rect x="${(60 - iw / 2).toFixed(1)}" y="${(cy - ih / 2).toFixed(1)}" width="${iw.toFixed(1)}" height="${ih.toFixed(1)}" rx="${irx.toFixed(1)}" fill="none" stroke="${c}" stroke-width="${2 - i * 0.4}"${p >= 3 ? ' class="ph-veins"' : ""} style="animation-delay:-${i * 0.4}s"/>`; }).join("");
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
const spBells = (pts, c, k = 1) => pts.map(([x, y], i) => `<g class="ph-bell" style="animation-delay:-${(i * 0.3).toFixed(1)}s"><path d="M${x - 4 * k} ${y + 2 * k} C${x - 4 * k} ${y - 4 * k} ${x + 4 * k} ${y - 4 * k} ${x + 4 * k} ${y + 2 * k} Z" fill="${c}" opacity="0.55" stroke="${c}" stroke-width="1"/>${tube(`M${x - 2 * k} ${y + 2 * k} q-1 ${4 * k} 0 ${7 * k} M${x + 2 * k} ${y + 2 * k} q1 ${4 * k} 0 ${7 * k}`, c, 0.8)}</g>`).join("");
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
    ${[[110, 50, "0"], [20, 30, "1"], [92, 98, "0"], [38, 40, "1"], [78, 74, "1"]].map(([x, y, t], i) => `<text class="ifx-pop" style="animation-delay:${1.5 + i * 0.12}s" x="${x}" y="${y}" font-size="12" font-weight="900" fill="#5ff0ff" font-family="ui-monospace, monospace">${t}</text>`).join("")}`,
  // les dues valves es tanquen damunt de la gemma (que fa de perla)
  matriu: `<g class="ifx-l">${tube("M58 18 C18 30 18 94 58 106", "#a98bff", 5)}</g><g class="ifx-r">${tube("M62 18 C102 30 102 94 62 106", "#a98bff", 5)}</g><circle class="ifx-pearl" cx="60" cy="62" r="10" fill="#eafdff"/>`,
  // ulls de bou un dins de l'altre que s'acosten fins a la gemma
  vm: ifxArc(4, i => `<rect class="ifx-zoom" style="animation-delay:${1.4 + i * 0.18}s" x="${60 - 46}" y="${62 - 46}" width="92" height="92" rx="46" fill="none" stroke="${i % 2 ? "#5ff0ff" : "#a98bff"}" stroke-width="4"/>`),
  // de la gemma ixen les punxes de l'eriçó i la Σ
  sumatori: ifxArc(24, (i, a) => `<path class="ifx-spine" style="animation-delay:${1.5 + (i % 6) * 0.04}s" d="M${(60 + Math.cos(a) * 12).toFixed(1)} ${(62 + Math.sin(a) * 12).toFixed(1)} L${(60 + Math.cos(a) * 56).toFixed(1)} ${(62 + Math.sin(a) * 56).toFixed(1)}" stroke="${i % 2 ? "#5ff0ff" : "#a98bff"}" stroke-width="3" stroke-linecap="round"/>`)
    + `<text class="ifx-pop" style="animation-delay:1.9s" x="60" y="74" text-anchor="middle" font-size="34" font-weight="900" fill="#5ff0ff">Σ</text>`,
  // els fideus s'enrotllen a la gemma i en floreixen campanetes
  spaghetti: `<path class="ifx-draw" pathLength="100" d="M10 20 C40 30 30 60 60 62 C90 64 80 96 110 104" fill="none" stroke="#a98bff" stroke-width="4"/><path class="ifx-draw" pathLength="100" d="M110 20 C80 34 92 60 60 62 C28 64 40 96 10 104" fill="none" stroke="#5ff0ff" stroke-width="3"/>
    ${[[30, 40], [86, 38], [34, 88], [90, 86], [60, 30], [60, 96]].map(([x, y], i) => `<path class="ifx-pop" style="animation-delay:${1.9 + i * 0.08}s" d="M${x - 7} ${y + 3} C${x - 7} ${y - 7} ${x + 7} ${y - 7} ${x + 7} ${y + 3} Z" fill="#a98bff" opacity="0.8"/>`).join("")}`,
  // la gemma puja a la cúpula i en baixa un feix de llum
  dron: `<path class="ifx-beam" d="M48 40 L18 118 H102 L72 40 Z" fill="#5ff0ff" opacity="0.35"/><path class="ifx-draw" pathLength="100" d="M30 46 A30 28 0 0 1 90 46" fill="none" stroke="#a98bff" stroke-width="4"/>`,
  // de la gemma creixen tiges de kelp amb vesícules que s'encenen
  pimare: [24, 44, 60, 76, 96].map((x, i) => `<g class="ifx-grow" style="animation-delay:${1.4 + i * 0.07}s">${tube(`M${x} 112 C${x - 8} 90 ${x + 8} 70 ${x} ${40 - (i % 2) * 14}`, i % 2 ? "#a98bff" : "#7a4bff", 3)}<circle cx="${x}" cy="${60 - (i % 2) * 10}" r="4" fill="#5ff0ff"/></g>`).join(""),
  // l'ós es fa bola (el «tun»), fa una volta i s'obri
  os: `<g class="ifx-roll"><circle cx="60" cy="62" r="26" fill="#1c0e44" stroke="#b48cff" stroke-width="4"/>${[0, 1, 2, 3].map(i => `<path d="M${40 + i * 11} 44 Q${38 + i * 11} 62 ${40 + i * 11} 80" stroke="#5ff0ff" stroke-width="2" fill="none"/>`).join("")}</g>`,
  // de la gemma ixen fils de micorriza que s'encenen
  xarxa: ifxArc(10, (i, a) => `<path class="ifx-draw" style="animation-delay:${1.4 + (i % 5) * 0.06}s" pathLength="100" d="M60 62 Q${(60 + Math.cos(a + 0.5) * 30).toFixed(0)} ${(62 + Math.sin(a + 0.5) * 30).toFixed(0)} ${(60 + Math.cos(a) * 56).toFixed(0)} ${(62 + Math.sin(a) * 56).toFixed(0)}" fill="none" stroke="${i % 2 ? "#5ff0ff" : "#a98bff"}" stroke-width="2.4"/><circle class="ifx-pop" style="animation-delay:${1.9 + (i % 5) * 0.06}s" cx="${(60 + Math.cos(a) * 56).toFixed(0)}" cy="${(62 + Math.sin(a) * 56).toFixed(0)}" r="3.4" fill="#5ff0ff"/>`),
  // l'ombra d'una manta passa per damunt de la gemma
  aguila: `<g class="ifx-glide"><path d="M-40 62 C-20 50 0 20 20 14 C10 40 16 54 30 62 C16 70 10 84 20 110 C0 104 -20 74 -40 62 Z" fill="#2a1060" opacity="0.85" stroke="#a98bff" stroke-width="2.4"/><path d="M30 62 H70" stroke="#a98bff" stroke-width="2"/></g>`,
  // la gemma cau dins de la xemeneia: fum negre que puja i esquerdes de lava
  brigada: `${[0, 1, 2, 3, 4].map(i => `<circle class="ifx-smoke" style="animation-delay:${1.4 + i * 0.1}s" cx="${60 + (i % 2 ? 6 : -6)}" cy="62" r="${10 + i * 3}" fill="#08040e" stroke="#a98bff" stroke-width="1.6"/>`).join("")}
    <g class="ifx-c">${tube("M60 70 L54 86 L60 98 L52 112 M60 70 L70 88 L64 104", "#5ff0ff", 2)}</g>`,
};

// ---- Cúpula de kelp (Forestal a l'Abisme): Gestió de monts. Formigó i corall, kelp i la falç, la Gran Barrera
const tetra = (x, y, s = 1, rot = 0, c = "#a8b0b8") => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <path d="M0 0 L0 -15 M0 0 L-13 8 M0 0 L13 8" stroke="#3a4250" stroke-width="11" stroke-linecap="round"/><path d="M0 0 L0 -15 M0 0 L-13 8 M0 0 L13 8" stroke="${c}" stroke-width="8" stroke-linecap="round"/>
  <circle r="6" fill="${c}" stroke="#3a4250" stroke-width="1.4"/><path d="M-2 -13 v-1 M-11 7 h-1" stroke="#fff" stroke-width="1.4" opacity="0.6" stroke-linecap="round"/></g>`;
const coralBranch = (x, y, s = 1, c = "#ff8a7a") => `<g transform="translate(${x} ${y}) scale(${s})">${tube("M0 0 V-14 M0 -6 L-7 -13 M0 -9 L6 -17 M-7 -13 L-9 -18 M6 -17 L9 -21", c, 2.4)}${[[0, -14], [-9, -18], [9, -21]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.8" fill="#ffe0e4"/>`).join("")}</g>`;
const kelpFrond = (c = "#b08a3a") => `<path d="M-16 8 C-10 -4 -2 -10 6 -14 C12 -16 16 -12 14 -6 C10 2 2 6 -8 10 Z" fill="${c}" stroke="#6a5020" stroke-width="1.4"/><path d="M-12 6 C-2 -2 6 -8 12 -10" stroke="#e0c070" stroke-width="1" fill="none"/><circle cx="-14" cy="9" r="3" fill="#d8b050" stroke="#6a5020" stroke-width="1"/>`;
const SICKLE = `<g class="sickle">${tube("M88 104 L94 34", "#a08048", 3)}<path d="M94 34 C110 30 116 44 108 54 C106 46 102 40 94 40 Z" fill="#dfe8f2" stroke="#6b7480" stroke-width="1.4"/></g>`;
Object.assign(TD_ART, {
  // Escullera artificial: tres tetràpodes de formigó apilats, amb corall i algues que hi creixen; llança el de dalt
  escullera: {
    svg: `${runeBase(TD_RARITIES.epic.color)}<g class="b"><ellipse cx="60" cy="104" rx="38" ry="7" fill="#2a3040" opacity="0.6"/>
      ${tetra(42, 92, 1.15, 8)}${tetra(78, 94, 1.1, -14)}${tetra(60, 70, 1.05, 30)}
      ${coralBranch(34, 86, 0.8, "#ff8a7a")}${coralBranch(84, 84, 0.7, "#ffb36b")}${coralBranch(66, 60, 0.6, "#c58cff")}
      ${tube("M24 104 C20 92 28 86 22 76 M98 104 C102 94 96 88 100 80", "#4f9a6a", 2)}
      <g class="reef-fish">${[[30, 56, 1], [92, 62, -1]].map(([x, y, s]) => `<path d="M${x} ${y} q${s * 6} -4 ${s * 10} 0 q${-s * 4} 4 ${-s * 10} 0 Z M${x} ${y} l${-s * 4} -3 v6 Z" fill="#ffd27a"/>`).join("")}</g></g>
      <g class="al">${tetra(60, 30, 0.9, 0)}</g>${sparks(TD_RARITIES.epic.color)}`,
    proj: tetra(0, 0, 0.9, 0), throw: { l: [60, 30] },
  },
  // Tala selectiva de kelp: tres tiges de kelp amb boies, una tija ja tallada i la falç llarga de la tala; llança la fronda
  talakelp: {
    svg: `${runeBase(TD_RARITIES.llegendari.color)}<g class="b"><path d="M24 106 Q60 92 100 106 Z" fill="#3a3024" stroke="#6a5020" stroke-width="2"/>
      ${pmKelp(36, 76, "#b08a3a", "#e0c070", 0.3)}${pmKelp(58, 92, "#c89a40", "#f0d080", 0)}
      ${tube("M76 100 C74 92 78 88 76 82", "#b08a3a", 2.6)}<ellipse cx="76" cy="82" rx="3" ry="1.6" fill="#f0d080"/>
      ${SICKLE}${core(60, 100, TD_RARITIES.llegendari.color, 2.4)}</g>
      <g class="al"><g transform="translate(24 30)">${kelpFrond()}</g></g>${sparks(TD_RARITIES.llegendari.color)}`,
    proj: kelpFrond(), throw: { l: [24, 30] },
  },
  // Gran Barrera de corall: un monticle d'escull amb corall cervell, banyes de cérvol, un ventall i una anemone; uns
  // peixets hi fan voltes i, de tant en tant, en pugen ous (la fresa). Llança branques de corall
  barrera: {
    svg: `${runeBase(TD_RARITIES.mitic.color)}<g class="b"><path d="M18 106 C22 88 40 80 60 80 C80 80 98 88 102 106 Z" fill="#3a2a38" stroke="#8a5a7a" stroke-width="2"/>
      <circle cx="44" cy="88" r="13" fill="#d8a070" stroke="#8a5a3a" stroke-width="1.6"/>${tube("M34 86 q5 -6 10 0 t10 0 M36 92 q4 -5 8 0 t8 0 M38 81 q4 -4 8 0", "#8a5a3a", 1.2)}
      <g class="fan"><path d="M78 84 C70 70 72 52 84 44 C96 52 98 70 90 84 Z" fill="#c58cff" opacity="0.55" stroke="#c58cff" stroke-width="1.6"/>${tube("M84 84 V48 M84 70 L76 58 M84 66 L92 54 M84 76 L78 70 M84 76 L90 70", "#e8c8ff", 1)}</g>
      ${coralBranch(60, 82, 1.6, "#ff7a8a")}${coralBranch(30, 96, 0.9, "#ffb36b")}${coralBranch(96, 98, 0.8, "#ff8aa8")}
      <g class="anemone">${[-8, -4, 0, 4, 8].map(dx => tube(`M${66 + dx * 0.3} 96 q${dx * 0.5} -6 ${dx} -12`, "#7fe8d8", 1.6)).join("")}</g>
      <g class="reef-fish">${[[24, 62, 1, "#ffd27a"], [96, 50, -1, "#7fd4ff"], [70, 34, 1, "#ff9a5a"]].map(([x, y, s, c]) => `<path d="M${x} ${y} q${s * 6} -4 ${s * 10} 0 q${-s * 4} 4 ${-s * 10} 0 Z M${x} ${y} l${-s * 4} -3 v6 Z" fill="${c}"/>`).join("")}</g>
      <g class="eggs">${[[44, 70], [60, 62], [80, 66], [52, 54]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#ffe0ea" style="animation-delay:-${i * 0.7}s"/>`).join("")}</g>
      ${core(60, 96, TD_RARITIES.mitic.color, 2.6)}</g>
      <g class="al">${coralBranch(30, 40, 1.2, "#ff7a8a")}</g>${sparks(TD_RARITIES.mitic.color)}`,
    proj: coralBranch(0, 10, 1.2, "#ff7a8a"), throw: { l: [30, 34] },
  },
});
// dibuixos de les zones que deixen al camí (tdbZone amb html)
const TD_ZONE_ART = {
  reef: rs => `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="#2a3040" opacity="0.45" stroke="#a8b0b8" stroke-width="2" stroke-dasharray="3 6"/>
    <g class="tdb-reef">${tetra(-rs * 0.35, -4, 1.1, 20)}${tetra(rs * 0.3, -2, 1, -25)}${tetra(0, -18, 0.95, 60)}${coralBranch(-rs * 0.55, 6, 0.7, "#ff8a7a")}${coralBranch(rs * 0.6, 4, 0.6, "#c58cff")}</g>`,
  kelpnet: rs => `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="#3a3024" opacity="0.3"/><g class="tdb-kelpnet">
    <path d="M${-rs} 6 C${-rs * 0.5} -14 ${rs * 0.2} 16 ${rs} -6" stroke="#b08a3a" stroke-width="14" fill="none" stroke-linecap="round"/>
    <path d="M${-rs} 6 C${-rs * 0.5} -14 ${rs * 0.2} 16 ${rs} -6" stroke="#e0c070" stroke-width="2" fill="none" stroke-dasharray="6 6"/>
    ${[-0.6, -0.2, 0.2, 0.6].map(k => `<path d="M${k * rs} -16 L${k * rs + 8} 16 M${k * rs + 8} -16 L${k * rs} 16" stroke="#6a5020" stroke-width="1.6" opacity="0.8"/>`).join("")}
    <circle cx="${-rs}" cy="6" r="6" fill="#d8b050" stroke="#6a5020" stroke-width="1.4"/></g>`,
  coral: rs => `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="#ff7a8a" opacity="0.22" stroke="#ff7a8a" stroke-width="2" stroke-dasharray="4 8"/>
    <g class="tdb-coralp">${coralBranch(0, 6, 1.4, "#ff7a8a")}${coralBranch(-rs * 0.4, 8, 0.9, "#ffb36b")}${coralBranch(rs * 0.42, 10, 1, "#c58cff")}
    <circle cx="${-rs * 0.15}" cy="10" r="6" fill="#d8a070" stroke="#8a5a3a" stroke-width="1.2"/></g>`,
};

// ---- Cúpula: Quadern de camp. El disc de Secchi, la roseta CTD i el ROV Nereida
const secchiDisc = (s = 1) => `<g transform="scale(${s})"><ellipse rx="16" ry="6" fill="#f4f6f8" stroke="#2a3040" stroke-width="1.6"/>
  <path d="M0 0 L-16 0 A16 6 0 0 1 0 -6 Z M0 0 L16 0 A16 6 0 0 1 0 6 Z" fill="#1a1e26"/><circle r="1.6" fill="#ffd23f"/></g>`;
const ctdRosette = (s = 1) => `<g transform="scale(${s})"><rect x="-13" y="-18" width="26" height="36" rx="3" fill="none" stroke="#9aa4b4" stroke-width="2.4"/>
  ${[-9, -3, 3, 9].map(x => `<rect x="${x - 2.4}" y="-14" width="4.8" height="26" rx="2" fill="#d8dee8" stroke="#6b7480" stroke-width="0.8"/><rect x="${x - 2.4}" y="-14" width="4.8" height="4" fill="#4aa8ff"/>`).join("")}
  <rect x="-4" y="6" width="8" height="12" rx="2" fill="#f2c200" stroke="#8a6a00" stroke-width="1"/><path d="M0 -18 V-24" stroke="#9aa4b4" stroke-width="2"/></g>`;
// el ROV, de perfil mirant a la dreta (el gir el fa el moviment): bastidor groc, flotador, focus, propulsors i el braç de pinça
const ROV = `<g class="rov-body"><rect x="-26" y="-22" width="52" height="14" rx="3" fill="#ffd23f" stroke="#8a6a00" stroke-width="1.6"/>
  <rect x="-24" y="-8" width="48" height="22" rx="2" fill="#2b313b" stroke="#ffd23f" stroke-width="2.4"/><path d="M-24 3 H24 M-8 -8 V14 M8 -8 V14" stroke="#ffd23f" stroke-width="1.4"/>
  <g class="rov-prop"><ellipse cx="-30" cy="2" rx="4" ry="8" fill="#4b5361" stroke="#9aa4b4" stroke-width="1.2"/><path d="M-30 -6 V10" stroke="#bfe8ff" stroke-width="1.4"/></g>
  <circle cx="18" cy="-2" r="5" fill="#0a1220" stroke="#9aa4b4" stroke-width="1.4"/><circle cx="18" cy="-2" r="2.2" fill="#7fe8ff"/>
  <g class="rov-lamp"><path d="M26 -16 L80 -30 L80 0 Z" fill="#fff6c0" opacity="0.12"/><rect x="22" y="-19" width="6" height="6" rx="1.4" fill="#fff6c0" stroke="#8a6a00" stroke-width="1"/></g>
  <g class="rov-claw">${tube("M10 14 L22 22 L32 18", "#9aa4b4", 2.6)}<g class="rov-jaw"><path d="M32 18 l8 -5 M32 18 l8 5" stroke="#d8dee8" stroke-width="2.6" stroke-linecap="round"/></g></g>
  <path d="M-10 -22 C-14 -40 -30 -44 -40 -40" stroke="#f2c200" stroke-width="2" fill="none" class="rov-tether"/></g>`;
Object.assign(TD_ART, {
  // Disc de Secchi: el carret amb la corda graduada (marques cada metre) i el disc penjant; el disc és el que tira
  secchi: {
    svg: `${runeBase(TD_RARITIES.epic.color)}<g class="b"><rect x="34" y="88" width="52" height="16" rx="4" fill="#3a4250" stroke="#9aa4b4" stroke-width="1.6"/>
      <circle cx="46" cy="72" r="16" fill="#2b313b" stroke="#ffd23f" stroke-width="2.4"/><circle cx="46" cy="72" r="9" fill="none" stroke="#e6e6e6" stroke-width="3" stroke-dasharray="3 2" class="reel"/><circle cx="46" cy="72" r="2.4" fill="#ffd23f"/>
      ${tube("M46 88 L46 104 M62 88 L74 30", "#9aa4b4", 2.4)}<path d="M74 30 L86 30" stroke="#9aa4b4" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M86 30 V62" stroke="#e6e6e6" stroke-width="1.4" stroke-dasharray="5 3" class="rope"/>
      <path d="M86 30 Q66 36 50 58" stroke="#e6e6e6" stroke-width="1.4" fill="none" stroke-dasharray="5 3"/></g>
      <g class="al"><g transform="translate(86 66)">${secchiDisc(1.1)}</g></g>${sparks(TD_RARITIES.epic.color)}`,
    proj: secchiDisc(1.1), throw: { l: [86, 66] },
  },
  // Roseta CTD: el pal del cabrestant amb la roseta d'ampolles penjada; la sonda baixa per la línia
  ctd: {
    svg: `${runeBase(TD_RARITIES.llegendari.color)}<g class="b"><rect x="22" y="94" width="40" height="12" rx="3" fill="#3a4250" stroke="#9aa4b4" stroke-width="1.6"/>
      <circle cx="42" cy="86" r="10" fill="#2b313b" stroke="#f2c200" stroke-width="2.4"/><circle cx="42" cy="86" r="5" fill="none" stroke="#e6e6e6" stroke-width="2.4" class="reel"/>
      ${tube("M30 94 L50 24 L96 24", "#9aa4b4", 3.4)}<circle cx="96" cy="24" r="4" fill="#4b5361" stroke="#9aa4b4" stroke-width="1.4"/>
      <path d="M96 28 V52" stroke="#e6e6e6" stroke-width="1.4" class="cable"/>
      <g class="thermo-gauge"><rect x="68" y="92" width="34" height="12" rx="3" fill="#0a1220" stroke="#4aa8ff" stroke-width="1.4"/><path d="M72 98 h6 l3 -3 l3 6 l3 -3 h11" stroke="#7fd4ff" stroke-width="1.4" fill="none" class="trace"/></g>
      ${core(42, 86, TD_RARITIES.llegendari.color, 2)}</g>
      <g class="al"><g transform="translate(96 70)">${ctdRosette(1)}</g></g>${sparks(TD_RARITIES.llegendari.color)}`,
    proj: ctdRosette(1), throw: { l: [96, 70] },
  },
  // ROV Nereida: la gàbia (TMS) on descansa, el cable que el lliga a la superfície i el ROV, que ix a córrer pel camí
  rov: {
    svg: `${runeBase(TD_RARITIES.mitic.color)}<g class="b"><path d="M24 106 V62 H96 V106" fill="#1a1e26" stroke="#9aa4b4" stroke-width="3"/>
      ${[40, 56, 72, 88].map(x => `<path d="M${x} 62 V106" stroke="#4b5361" stroke-width="2"/>`).join("")}<path d="M20 62 H100" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>
      ${tube("M60 62 V40 C60 24 40 20 30 12", "#f2c200", 2.6)}<rect x="52" y="48" width="16" height="8" rx="2" fill="#3a4250" stroke="#9aa4b4" stroke-width="1"/>
      ${core(60, 52, TD_RARITIES.mitic.color, 2)}</g>
      <g class="walk"><g transform="translate(60 92) scale(0.9)">${ROV}</g></g>${sparks(TD_RARITIES.mitic.color)}`,
    proj: ctdRosette(0.6),
  },
});
// la termoclina: una cortina d'aigua freda que travessa el camí (perpendicular), amb ones i cristallets de gel
TD_ZONE_ART.thermo = (rs, ang) => `<g transform="rotate(${(ang + 90).toFixed(1)})"><g class="tdb-thermo">
  <rect x="${-rs * 1.5}" y="-14" width="${rs * 3}" height="28" rx="14" fill="url(#tdb-thermog)" opacity="0.75"/>
  ${[-8, 0, 8].map((y, i) => `<path class="th-wave" style="animation-delay:-${i * 0.4}s" d="M${-rs * 1.4} ${y} q${rs * 0.175} -5 ${rs * 0.35} 0 t${rs * 0.35} 0 t${rs * 0.35} 0 t${rs * 0.35} 0 t${rs * 0.35} 0 t${rs * 0.35} 0 t${rs * 0.35} 0 t${rs * 0.35} 0" stroke="#e6fbff" stroke-width="1.6" fill="none" opacity="0.7"/>`).join("")}
  ${[-1, -0.4, 0.3, 0.9].map((k, i) => `<path class="th-ice" style="animation-delay:-${i * 0.5}s" d="M${k * rs} ${(i % 2 ? -6 : 6)} m-4 0 h8 m-4 -4 v8 m-3 -3 l6 6 m0 -6 l-6 6" stroke="#fff" stroke-width="1.2"/>`).join("")}
  <linearGradient id="tdb-thermog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa8ff" stop-opacity="0"/><stop offset="0.5" stop-color="#9ae0ff"/><stop offset="1" stop-color="#4aa8ff" stop-opacity="0"/></linearGradient></g></g>`;
TD_ZONE_ART.secchi = rs => `<g class="tdb-secchi"><path d="M${-rs * 0.55} 0 L${-rs * 0.25} -420 H${rs * 0.25} L${rs * 0.55} 0 Z" fill="url(#tdb-secchig)" opacity="0.55"/>
  <ellipse rx="${rs}" ry="${rs * 0.42}" fill="#e8f6ff" opacity="0.2" stroke="#e8f6ff" stroke-width="2"/>${secchiDisc(1.3)}
  <linearGradient id="tdb-secchig" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8f6ff" stop-opacity="0.9"/><stop offset="1" stop-color="#e8f6ff" stop-opacity="0"/></linearGradient></g>`;

// ---- Cúpula: Fauna. L'Escórpora, el Tauró balena i la Medusa immortal
Object.assign(TD_ART, {
  // Escórpora: al lloc, només el forat entre les roques; el peix (.walk) ix i es gita al camí, del color de la pedra,
  // amb l'aleta d'espines que s'alça quan punxa
  escorpora: {
    svg: `${runeBase(TD_RARITIES.epic.color)}<g class="b"><path d="M18 106 C20 90 36 82 60 82 C84 82 100 90 102 106 Z" fill="#4a3a36" stroke="#7a5a50" stroke-width="2"/>
      <ellipse cx="60" cy="98" rx="20" ry="7" fill="#1a1210"/><path d="M30 92 q6 -8 14 -4 M78 90 q8 -6 14 0" stroke="#7a5a50" stroke-width="2" fill="none"/></g>
      <g class="walk"><g transform="translate(60 88)"><g class="esc-fish">
        <path d="M-34 4 C-30 -10 -12 -16 6 -14 C22 -12 32 -6 34 2 C24 8 6 12 -10 12 C-22 12 -30 10 -34 4 Z" fill="#c0603a" stroke="#6a2a1a" stroke-width="2"/>
        ${[[-20, 0, 4.5], [-4, -6, 3.5], [12, -2, 5], [24, 0, 3], [-8, 6, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#7a3a2a" opacity="0.6"/>`).join("")}
        <path d="M34 2 L46 -6 L44 12 Z" fill="#c0603a" stroke="#6a2a1a" stroke-width="1.6"/><path d="M-34 4 q-6 -2 -8 3 q5 2 8 0" fill="#e08a5a"/>
        <circle cx="-26" cy="-4" r="3.6" fill="#ffd27a" stroke="#3a1a0a" stroke-width="1.2"/><circle cx="-26" cy="-4" r="1.5" fill="#1a0a06"/>
        <path d="M-30 -8 l-4 -5 M-24 -9 l2 -6" stroke="#e08a5a" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M-6 10 q-6 7 -14 7 M8 10 q4 7 12 7" stroke="#e08a5a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <g class="dorsal"><path d="M-18 -12 L-12 -26 L-8 -14 L-2 -30 L2 -14 L8 -28 L12 -13 L18 -24 L22 -10 Z" fill="#ff9a7a" fill-opacity="0.5" stroke="#a83a2a" stroke-width="1.4"/></g></g></g></g>${sparks(TD_RARITIES.epic.color)}`,
    proj: `<circle r="2" fill="#ff9a7a"/>`,
  },
  // Tauró balena, de perfil (mira a l'esquerra; es gira cap a on menja): el cap pla amb la boca ampla al davant, la
  // mandíbula que baixa per a obrir-la de bat a bat, les escletxes de les brànquies, les crestes del costat, el tauler de
  // taques i ratlles pàl·lides, la cua alta i una rèmora davall
  taurobalena: {
    svg: `${runeBase(TD_RARITIES.llegendari.color)}<g class="b"><g class="shark"><g transform="translate(62 72) scale(1.3) translate(-62 -72)">
      <g class="tail"><path d="M98 61 C106 51 112 41 118 33 C116 49 112 59 108 66 C112 72 114 80 116 88 C108 82 102 76 99 70 Z" fill="#2e4c6a" stroke="#14283a" stroke-width="1.6"/></g>
      <path d="M58 51 C62 43 66 37 72 33 C73 41 74 47 76 52 Z" fill="#2e4c6a" stroke="#14283a" stroke-width="1.6"/>
      <path d="M86 57 L91 50 L93 59 Z" fill="#2e4c6a" stroke="#14283a" stroke-width="1.2"/>
      <path d="M8 64 C10 57 20 53 34 52 C56 49 80 53 98 61 L100 66 L100 70 C90 80 70 88 50 90 C32 91 18 88 12 82 C9 79 7 76 7 72 Z" fill="#3a5a7a" stroke="#14283a" stroke-width="2"/>
      <path d="M12 80 C24 87 42 90 58 89 C76 88 90 80 100 70 C92 84 74 93 54 94 C34 95 20 91 12 82 Z" fill="#e6edf4" stroke="#14283a" stroke-width="1.2"/>
      <path d="M32 60 C56 56 80 60 98 64 M32 70 C56 70 80 69 99 67" stroke="#5f84a8" stroke-width="1.6" fill="none"/>
      ${[46, 56, 66, 76, 86].map(x => `<path d="M${x} 55 Q${x + 2} 70 ${x} ${86 - (x - 46) * 0.2}" stroke="#c8d8e8" stroke-width="1" fill="none" opacity="0.5"/>`).join("")}
      <g class="spots">${[[36, 58], [42, 64], [48, 58], [50, 74], [56, 64], [60, 80], [64, 58], [68, 70], [74, 62], [76, 78], [82, 66], [88, 72], [92, 64], [40, 76], [54, 84], [70, 84]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.4 + (i % 3) * 0.45}" fill="#eef4fa"/>`).join("")}</g>
      <g class="gills">${[0, 1, 2, 3, 4].map(i => `<path d="M${28 + i * 3.4} 61 q2.4 8 0 16" stroke="#14283a" stroke-width="1.5" fill="none"/>`).join("")}</g>
      <g class="pec"><path d="M42 84 C38 92 32 100 26 104 C38 102 48 96 54 88 Z" fill="#2e4c6a" stroke="#14283a" stroke-width="1.4"/></g>
      <g class="remora"><path d="M60 93 q9 -1 17 1 q-8 3 -17 1 Z" fill="#8a96a4" stroke="#4a5664" stroke-width="0.8"/></g>
      <circle cx="21" cy="62" r="1.9" fill="#0a1220"/><circle cx="20.5" cy="61.5" r="0.6" fill="#fff"/>
      <path class="mouth" d="M6 66 C13 66 21 67 28 69 C21 71 13 72 6 72 Z" fill="#0a1220"/>
      <g class="jaw"><path d="M6 72 C13 72 21 71 28 69 L30 77 C22 81 14 81 9 79 C7 77 6 74 6 72 Z" fill="#e6edf4" stroke="#14283a" stroke-width="1.2"/></g>
      <path d="M6 66 C13 66 21 67 28 69" stroke="#c8d8e8" stroke-width="1.4" fill="none"/></g></g>
      ${core(62, 112, TD_RARITIES.llegendari.color, 1.8)}</g>${sparks(TD_RARITIES.llegendari.color)}`,
    proj: `<circle r="3" fill="#e6fff4"/>`,
  },
  // Gamba pistola amb la forma de la galera (mantis shrimp), de perfil (mira a l'esquerra; es gira cap a on dispara):
  // el cos llarg i pla de segments verds amb ratlles grogues, la closca curta, el cap amb els ulls en peduncles (cadascun
  // pel seu compte), les antenes taronja amb les paletes blaves, les potes taronja i el ventall blau i taronja de la cua.
  // I la pinça blava enorme davall del cap, amb el dit de dalt (.snap) armat que es tanca de colp per a disparar
  gambapistola: {
    svg: `${runeBase(TD_RARITIES.mitic.color)}<g class="b"><g class="shrimp"><g transform="translate(76 72) scale(0.78) translate(-60 -72)">
      ${(() => { // l'abdomen corbat cap avall (com una gamba): els segments en arc al voltant de (50, 108)
        const C = [50, 108], R = 40, seg = (a, i) => { const r = a * Math.PI / 180, x = C[0] + R * Math.cos(r), y = C[1] + R * Math.sin(r);
          return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a + 90).toFixed(1)})"><path d="M-4.4 -9.6 C-1 -11 3 -11 4.6 -9 L4.6 8.6 C2.4 10.4 -2 10.4 -4.4 9 Z" fill="${i % 2 ? "#3cc46a" : "#4fd88a"}" stroke="#145a2a" stroke-width="1.2"/><path d="M-2.6 -6.6 h5.4" stroke="#ffe27a" stroke-width="1.3"/><circle cx="0" cy="1" r="1.1" fill="#145a2a" opacity="0.7"/><path d="M0 9.6 q-1.6 4 0 7" stroke="#ff8a3a" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>`; };
        const angs = [-88, -76, -64, -52, -40, -28], end = -18, r = end * Math.PI / 180;
        return `<g transform="translate(${(C[0] + R * Math.cos(r)).toFixed(1)} ${(C[1] + R * Math.sin(r)).toFixed(1)}) rotate(${end + 90})"><g class="fan"><path d="M-2 -8 C6 -14 18 -10 19 0 C18 10 6 14 -2 8 Z" fill="#2a9ad8" stroke="#0a3a5a" stroke-width="1.6"/>
          <path d="M3 -6 l12 -3 M3 0 l15 0 M3 6 l12 3" stroke="#ff8a3a" stroke-width="1.8" stroke-linecap="round"/><path d="M-5 -4 L3 0 L-5 4 Z" fill="#3cc46a" stroke="#145a2a" stroke-width="1.2"/>
          <circle cx="12" cy="-7" r="1.4" fill="#ffe27a"/><circle cx="12" cy="7" r="1.4" fill="#ffe27a"/></g></g>` + angs.slice().reverse().map((a, k) => seg(a, angs.length - 1 - k)).join(""); })()}
      <path d="M26 66 C26 58 34 55 44 56 C50 57 52 60 52 64 L52 80 C46 83 36 83 30 80 C27 76 26 71 26 66 Z" fill="#2a9a4a" stroke="#145a2a" stroke-width="1.6"/>
      <path d="M30 62 C36 59 44 59 50 62" stroke="#7fe8a8" stroke-width="1.4" fill="none"/>${[[34, 66], [40, 64], [46, 67], [36, 73], [44, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#145a2a" opacity="0.7"/>`).join("")}
      ${[38, 44, 50].map(x => `<path d="M${x} 81 l-2 8 l-3 5" stroke="#ff5a3a" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}
      <path d="M26 64 C22 64 18 66 16 69 C18 72 22 73 27 72 Z" fill="#4fd88a" stroke="#145a2a" stroke-width="1.4"/>
      <path d="M20 66 C12 56 8 46 10 36 M22 65 C20 52 22 44 28 38" stroke="#ff8a3a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <path d="M18 68 C12 64 8 60 6 54 C10 56 16 60 20 66 Z" fill="#2a9ad8" stroke="#0a3a5a" stroke-width="1.2"/><path d="M8 56 L16 64" stroke="#ff8a3a" stroke-width="1"/>
      <g class="eye-l"><path d="M24 64 L21 52" stroke="#3cc46a" stroke-width="2.8" stroke-linecap="round"/><ellipse cx="21" cy="49" rx="4" ry="4.6" fill="#d8e050" stroke="#5a5a0a" stroke-width="1"/><path d="M17 49 H25" stroke="#2a2a10" stroke-width="1.4"/></g>
      <g class="eye-r"><path d="M27 64 L30 52" stroke="#3cc46a" stroke-width="2.8" stroke-linecap="round"/><ellipse cx="30" cy="49" rx="4" ry="4.6" fill="#d8e050" stroke="#5a5a0a" stroke-width="1"/><path d="M26 49 H34" stroke="#2a2a10" stroke-width="1.4"/></g>
      <g transform="translate(-14 -2) translate(44 76) scale(1.55) translate(-44 -76)"><g class="bigclaw"><linearGradient id="gp-claw" x1="0" y1="0" x2="1" y2="0"><stop offset="0.35" stop-color="#2a7ad8"/><stop offset="1" stop-color="#3cc46a"/></linearGradient><path d="M46 75 L40 79" stroke="#3cc46a" stroke-width="5" stroke-linecap="round"/>
        <path d="M40 70 C34 69 28 71 26 75 L26 82 C19 82 10 83 3 85 C8 87.5 16 88 26 88 C32 91 40 91 44 87 C47 82 47 73 40 70 Z" fill="url(#gp-claw)" stroke="#0a2a5a" stroke-width="0.8"/>
        <path d="M41 72 C44 77 44 84 41 88" stroke="#0a2a5a" stroke-width="0.8" fill="none" opacity="0.7"/>
        <path d="M24 82.2 l-1.6 -1.6 l-1.6 1.6 l-1.6 -1.6 l-1.6 1.6 l-1.6 -1.6 l-1.6 1.6 l-1.6 -1.4 l-1.6 1.4" stroke="#e6fbff" stroke-width="1" fill="none" stroke-linejoin="round"/>
        <path d="M37 75 C32 75 29 77 28 80" stroke="#9ad0ff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.8"/>
        ${[[34, 82, 1.6], [38, 85, 1.2], [31, 86, 1.1], [36, 79, 1]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#9ad0ff" opacity="0.75"/>`).join("")}
        <path d="M3.6 85 l3 0" stroke="#fff" stroke-width="1.6"/>
        <g class="snap"><path d="M30 70 C22 62 12 61 5 66 C2 68.5 0 72 -1.5 77 C2 74.5 6.5 74.5 10 76.5 C17 79 24 81 30 80 Z" fill="#2a7ad8" stroke="#0a2a5a" stroke-width="0.8"/>
          <path d="M6 76 l1.6 1.4 l1.6 -1.2 l1.6 1.4 l1.6 -1.2 l1.6 1.4 l1.6 -1.2 l1.6 1.4 l1.6 -1.2" stroke="#e6fbff" stroke-width="1" fill="none" stroke-linejoin="round"/>
          <path d="M25 69 C19 66 12 66 7 70" stroke="#9ad0ff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.8"/>
          ${[[18, 72, 1.4], [13, 71, 1.1], [22, 75, 1]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#9ad0ff" opacity="0.75"/>`).join("")}
          <path d="M-1 76 l1.4 -2.2" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/><circle cx="28" cy="75" r="2.4" fill="#4aa8ff" stroke="#0a2a5a" stroke-width="0.8"/><circle cx="28" cy="75" r="0.9" fill="#0a2a5a"/></g>
        <ellipse class="jet" cx="2" cy="79" rx="3" ry="3" fill="#e6fbff" opacity="0"/></g></g></g></g>
      ${core(76, 72, TD_RARITIES.mitic.color, 1.5)}</g>${sparks(TD_RARITIES.mitic.color)}`,
    proj: `<circle r="7" fill="#bff4ff" fill-opacity="0.2" stroke="#e6fbff" stroke-width="2"/><circle cx="-2" cy="-2" r="2" fill="#fff"/><path d="M6 0 h10 M6 -4 h7 M6 4 h7" stroke="#e6fbff" stroke-width="1.4" opacity="0.7"/>`, throw: { c: [2, 80] },
  },
});

// ---- Cúpula: Conservació. Biorock, Corredor biològic i Santuari de cetacis
// la balena geperuda, de perfil mirant a l'esquerra: el cap amb els bonys, els solcs de la gola, les aletes pectorals llargues
// i blanques i la cua. k: grandària
const HUMPBACK = (k = 1, baby = false) => `<g transform="scale(${k}${baby ? " 1.12" : ""})">
  <g class="hb-tail"><path d="M42 -1 C47 -5 51 -10 54 -17 C57 -20 60 -19 61 -16 C58 -12 57 -6 55 -1 C57 4 58 10 61 14 C60 17 57 18 54 15 C51 9 47 4 42 1 Z" fill="#33414f" stroke="#141a22" stroke-width="1.4"/>
    <path d="M55 -1 C57 4 58 10 61 14 C59 15 57 15 55 13 C53 9 52 4 50 1 Z" fill="#dfe6ee" opacity="0.85"/><path d="M58 -18 l1.5 2 M60 -15 l1.4 1.6 M60 13 l1.4 -1.6" stroke="#141a22" stroke-width="0.8"/></g>
  <path d="M-46 -2 C-45 -11 -32 -16 -12 -15 C6 -14 22 -11 34 -6 C40 -3 44 -1 46 0 C40 4 26 9 6 11 C-14 13 -34 11 -44 5 C-46 3 -46 0 -46 -2 Z" fill="#33414f" stroke="#141a22" stroke-width="1.6"/>
  <path d="M-45 3 C-34 9 -16 12 4 10 C-8 15 -30 15 -44 7 Z" fill="#dfe6ee"/>
  ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-42 + i * 3} ${4.5 + i * 1.2} C${-30 + i * 2} ${7 + i * 1.1} ${-14 + i} ${8 + i * 0.8} ${-2 + i * 0.5} ${8 + i * 0.6}" stroke="#8a96a4" stroke-width="0.8" fill="none"/>`).join("")}
  <path d="M-45.5 0.5 C-40 2.4 -33 2.6 -26 1" stroke="#141a22" stroke-width="0.9" fill="none"/>
  <path d="M10 -14 C13 -17 16 -19 19 -18 C18 -15 17 -13 16 -12 Z" fill="#33414f" stroke="#141a22" stroke-width="1"/><path d="M-4 -15 C0 -17 4 -17 8 -15" stroke="#141a22" stroke-width="0.8" fill="none" opacity="0.6"/>
  ${baby ? "" : [[-42, -6, 0.9], [-38, -9, 0.9], [-34, -11, 0.9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#46535f"/>`).join("")}
  <path d="M-22 -14 l2 -2 M-19 -14.5 l2 -2" stroke="#141a22" stroke-width="1" stroke-linecap="round"/>
  ${(baby ? [] : [[14, 5], [28, -2]]).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#e6e0d0" stroke="#8a96a4" stroke-width="0.5"/>`).join("")}
  <circle cx="-29" cy="-2" r="${baby ? 2.4 : 2}" fill="#0a0e14"/><circle cx="-29.7" cy="-2.8" r="${baby ? 0.9 : 0.7}" fill="#fff"/><circle cx="-28.4" cy="-1.3" r="0.35" fill="#fff"/><path d="M-31.5 -4.6 q2.4 -1 5 0" stroke="#141a22" stroke-width="0.5" fill="none" opacity="0.4"/>
  <g class="hb-fin"><path d="M-24 6 C-14 14 -2 22 12 30 C14 31 15 29 13 28 C4 20 -6 12 -14 5 Z" fill="#e6edf4" stroke="#8a96a4" stroke-width="1"/>
    ${[0.2, 0.4, 0.6, 0.8].map(t => `<circle cx="${(-24 + 36 * t).toFixed(1)}" cy="${(6 + 24 * t + 0.6).toFixed(1)}" r="1.1" fill="#c8d2dc"/>`).join("")}</g></g>`;
Object.assign(TD_ART, {
  // Biorock: una cúpula de barres d'acer damunt de l'arena, amb el cable que puja fins a una boia amb una placa solar; el
  // corrent hi fa créixer una capa blanca de calç (com més descàrregues, més: --calc) i trossets de corall
  biorock: {
    svg: `${runeBase(TD_RARITIES.llegendari.color)}<g class="b"><ellipse cx="60" cy="104" rx="40" ry="6" fill="#c8b88a" opacity="0.5"/>
      ${tube("M24 104 C24 72 40 56 60 56 C80 56 96 72 96 104 M36 104 C36 80 46 66 60 66 C74 66 84 80 84 104 M60 56 V104 M26 88 H94 M30 76 H90 M40 64 H80", "#7a8494", 2.6)}
      <g class="calc" style="opacity: calc(0.15 + var(--calc, 0) * 0.85)">${tube("M24 104 C24 72 40 56 60 56 C80 56 96 72 96 104 M26 88 H94", "#f4f2ea", 5)}${[[30, 84], [44, 62], [76, 62], [90, 84], [60, 56], [52, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#f4f2ea"/>`).join("")}</g>
      ${coralBranch(36, 90, 0.6, "#ff8a7a")}${coralBranch(82, 90, 0.55, "#c58cff")}${coralBranch(60, 70, 0.5, "#ffb36b")}
      ${tube("M60 56 C62 40 72 30 84 22", "#2b313b", 2)}<g class="buoy"><ellipse cx="88" cy="22" rx="10" ry="5" fill="#f2c200" stroke="#8a6a00" stroke-width="1.2"/><rect x="80" y="12" width="16" height="6" rx="1" fill="#2a4a8a" stroke="#9aa4b4" stroke-width="1"/><path d="M84 12 v6 M88 12 v6 M92 12 v6" stroke="#9aa4b4" stroke-width="0.6"/></g>
      <g class="zaps">${[[38, 74], [82, 74], [60, 60]].map(([x, y], i) => `<path d="M${x} ${y} l3 -5 l-4 -1 l3 -5" stroke="#7fd4ff" stroke-width="1.6" fill="none" style="animation-delay:-${i * 0.4}s"/>`).join("")}</g>
      ${core(60, 92, TD_RARITIES.llegendari.color, 2)}</g>${sparks(TD_RARITIES.llegendari.color)}`,
    proj: `<circle r="3" fill="#7fd4ff"/>`,
  },
  // Corredor biològic: un passadís de posidònia entre dos pals amb una corda de boies en arc, i els peixos que el creuen;
  // llança els peixos del passadís
  corredor: {
    svg: `${runeBase(TD_RARITIES.llegendari.color)}<g class="b"><path d="M14 104 Q60 96 106 104 Z" fill="#c8b88a" opacity="0.6"/>
      ${[20, 30, 40, 50, 60, 70, 80, 90, 100].map((x, i) => `<path class="posi" style="animation-delay:-${i * 0.3}s" d="M${x} 104 C${x - 2} 94 ${x + 3} 86 ${x + (i % 2 ? 4 : -2)} ${78 - (i % 3) * 4}" stroke="${["#3f8a4a", "#4fa35a", "#6ac25a"][i % 3]}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`).join("")}
      ${tube("M22 104 V48 M98 104 V48", "#8a6438", 3.6)}<path d="M22 50 Q60 30 98 50" stroke="#e6e6e6" stroke-width="1.6" fill="none"/>
      ${[0.2, 0.4, 0.6, 0.8].map(k => { const x = 22 + 76 * k, y = 50 - Math.sin(k * Math.PI) * 15; return `<circle cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="4" fill="#f5d04a" stroke="#a8862a" stroke-width="1.2"/>`; }).join("")}
      <g class="cor-school">${[[34, 66, 1], [48, 72, 1], [62, 64, 1], [76, 70, 1], [56, 80, 1]].map(([x, y]) => `<path d="M${x} ${y} q6 -4 12 0 q-6 4 -12 0 Z M${x} ${y} l-4 -3 v6 Z" fill="#cfe8e0"/>`).join("")}</g>
      ${core(60, 96, TD_RARITIES.llegendari.color, 2)}</g>
      <g class="al"><g transform="translate(60 40)"><path d="M-6 0 q6 -4 12 0 q-6 4 -12 0 Z M-6 0 l-4 -3 v6 Z" fill="#cfe8e0"/></g></g>${sparks(TD_RARITIES.llegendari.color)}`,
    proj: `<path d="M8 0 q-8 -5 -16 0 q8 5 16 0 Z M-8 0 l-5 -4 v8 Z" fill="#cfe8e0" stroke="#5a8a80" stroke-width="0.8"/><circle cx="4" cy="-1" r="0.9" fill="#0a1220"/>`, projScale: 1.9, throw: { c: [60, 40] },
  },
  // Santuari de cetacis: la mare balena geperuda amb la cria al costat, damunt d'una boia del santuari; la mare canta
  santuari: {
    svg: `${runeBase(TD_RARITIES.mitic.color)}<g class="b"><g class="mother"><g transform="translate(62 58)">${HUMPBACK(1)}</g></g>
      <g class="calf"><g transform="translate(70 86) scale(0.42)">${HUMPBACK(1, true)}</g></g>
      <g class="notes">${[0, 1].map(i => `<text x="${18 + i * 10}" y="${40 - i * 8}" font-size="10" fill="#7fd4ff" style="animation-delay:-${i * 0.8}s">${i ? "♪" : "♫"}</text>`).join("")}</g>
      ${core(60, 102, TD_RARITIES.mitic.color, 1.8)}</g>${sparks(TD_RARITIES.mitic.color)}`,
    proj: `<circle r="3" fill="#7fd4ff"/>`, whale: `<g transform="translate(0 0)">${HUMPBACK(1.8)}</g>`,
  },
});

// ---- Matrícules d'Honor de l'Abisme (onada 100 dels mons 1-3). Les de l'Estació, de neó; les de la Cúpula, de colors
const GOLD = "#ffc23f";
Object.assign(TD_ART, {
  // Espiral àuria: un cavallet de mar que té per cos la closca d'un nàutil (l'espiral àuria amb les cambres). El cap
  // i el musell ixen per dalt a la dreta i la cua s'enrotlla per baix. La closca s'omple de llum amb l'àrea (--area).
  // Llança cambres de la closca (quarts de disc daurats, .al / .ar).
  espiral: (() => { const sept = [[64, 72, 58, 66], [64, 72, 70, 60], [64, 72, 79, 72], [64, 72, 60, 91], [64, 72, 30, 68], [64, 72, 40, 40], [64, 72, 86, 56]];
    const ch = `<path d="M-7 7 A14 14 0 0 1 7 -7 L7 7 Z" fill="#2a1e08" stroke="${GOLD}" stroke-width="2.2"/><path d="M-3 7 A10 10 0 0 1 7 -3" fill="none" stroke="#fff3c0" stroke-width="1"/>`;
    return {
      svg: `${runeBase(GMH)}<g class="b"><circle cx="57" cy="62" r="32" fill="#1a1430" stroke="${GA}" stroke-width="2.4"/>
        <circle class="area" cx="57" cy="62" r="30" fill="${GOLD}"/>
        ${sept.map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}" stroke="${GA}" stroke-width="1.2" opacity="0.55"/>`).join("")}
        <g class="spir">${tube("M64 72 a4 4 0 0 1 -4 -4 a7 7 0 0 1 7 -7 a11 11 0 0 1 11 11 a18 18 0 0 1 -18 18 a29 29 0 0 1 -29 -29 a29 29 0 0 1 29 -29", GOLD, 4.4)}</g>
        <g class="head">${tube("M80 48 C86 40 82 32 86 26 C76 14 64 20 66 32", GA, 6)}${tube("M85 25 L100 31", GA, 4.2)}${tube("M71 17 l2 -7 M77 16 l4 -6 M82 19 l6 -4", GA, 1.8)}</g>
        <g class="fin">${tube("M89 34 l8 -2 M89 40 l8 1", GA, 1.6, 'opacity="0.8"')}</g>
        <g class="tail">${tube("M40 88 C34 100 22 102 20 94 C18 87 27 85 29 91", GA, 4.4)}</g>
        ${core(64, 72, GMH, 3)}</g>
      <g class="al"><g transform="translate(24 40)">${ch}</g></g><g class="ar"><g transform="translate(104 66) rotate(90)">${ch}</g></g>${sparks(GOLD)}`,
      proj: ch, throw: { l: [24, 40], r: [104, 66] },
    }; })(),
  // Cranc reial del runtime: un cranc reial gegant (closca ampla i espinosa, potes llargues) que du a l'esquena un
  // contenidor de brossa (el recol·lector: s'omple amb --gc). Les pinces són { } (el try/catch): les llança.
  crancreial: {
    svg: `${runeBase(GMH)}<g class="b">
        <g class="legs">${tube("M40 84 Q22 86 12 104 M42 88 Q30 96 24 108 M44 80 Q24 76 10 88 M80 84 Q98 86 108 104 M78 88 Q90 96 96 108 M76 80 Q96 76 110 88", GP, 2.8)}
          ${[[18, 96], [102, 96], [16, 82], [104, 82]].map(([x, y]) => `<path d="M${x} ${y} l3 -4 l1 5" stroke="${GP}" stroke-width="1.4" fill="none"/>`).join("")}</g>
        <path d="M30 82 C30 62 90 62 90 82 C90 94 76 100 60 100 C44 100 30 94 30 82 Z" fill="#0f2a1c" stroke="${GP}" stroke-width="3"/>
        ${[36, 46, 56, 64, 74, 84].map((x, i) => `<path d="M${x} ${70 + (i % 2) * 2} l2 -5 l2 5" fill="${GP}" opacity="0.8"/>`).join("")}
        <path d="M38 40 H82 L86 70 H34 Z" fill="#08160f" stroke="${GP}" stroke-width="2.6"/>
        <path class="gc-fill" d="M37 68 H83 L80 43 H40 Z" fill="${GP}" opacity="0.45"/>
        ${tube("M48 40 V70 M60 40 V70 M72 40 V70", GP, 1.1, 'opacity="0.45"')}${tube("M34 38 H86", GP, 3)}
        ${tube("M54 50 l6 -8 l6 8 M66 58 l-4 7 h-8 M50 58 l4 7", GP, 1.6)}
        ${tube("M52 88 L49 78 M68 88 L71 78", "#ff9a6a", 1.8)}<circle cx="49" cy="76" r="2.8" fill="#fff"/><circle cx="71" cy="76" r="2.8" fill="#fff"/>
        ${core(60, 92, GMH, 2.4)}</g>
      <g class="al">${glyphText(18, 70, 30, "{", GP)}</g><g class="ar">${glyphText(102, 70, 30, "}", GP)}</g>${sparks(GP)}`,
    proj: glyphText(0, 9, 26, "{}", GP), throw: { l: [18, 60], r: [102, 60] },
  },
  // Estrella de Dijkstra: una estrella de mar de braços gruixuts i corbats (de veritat), amb el graf complet dins (les
  // arestes entre totes les puntes) i el camí mínim marcat en roig. Els nodes de les puntes (.n0–.n4) són el que llança;
  // els de mig braç brillen. Fa llum (llum: 150).
  dijkstra: (() => { const C = TD_GLOW.dad, f = v => v.toFixed(1);
    const P = [0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; return [60 + Math.cos(a) * 40, 66 + Math.sin(a) * 40, a]; });
    const arm = ([x, y, a]) => { const n = a + Math.PI / 2, w = 9, bx = 60 + Math.cos(n) * w, by = 66 + Math.sin(n) * w, cx = 60 - Math.cos(n) * w, cy = 66 - Math.sin(n) * w;
      const mx = (60 + x) / 2 + Math.cos(n) * 3, my = (66 + y) / 2 + Math.sin(n) * 3;
      return `M${f(bx)} ${f(by)} Q${f(mx + Math.cos(n) * 4)} ${f(my + Math.sin(n) * 4)} ${f(x)} ${f(y)} Q${f(mx - Math.cos(n) * 6)} ${f(my - Math.sin(n) * 6)} ${f(cx)} ${f(cy)}`; };
    const node = ([x, y], r = 6) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#1a1608" stroke="${C}" stroke-width="2.6"/><circle cx="${f(x)}" cy="${f(y)}" r="2.2" fill="#fff"/>`;
    const mid = P.map(([x, y]) => [60 + (x - 60) * 0.55, 66 + (y - 66) * 0.55]);
    return {
      svg: `${runeBase(GMH)}<g class="b"><circle cx="60" cy="66" r="54" fill="${C}" opacity="0.06"/>
        <path d="${P.map(arm).join(" ")} Z" fill="#2a2008" stroke="${C}" stroke-width="2.6" stroke-linejoin="round"/>
        ${P.map((p, i) => P.slice(i + 1).map(q => `<path d="M${f(p[0])} ${f(p[1])} L${f(q[0])} ${f(q[1])}" stroke="${C}" stroke-width="1" opacity="0.4"/>`).join("")).join("")}
        <g class="sp">${tube(`M${f(P[1][0])} ${f(P[1][1])} L${f(mid[1][0])} ${f(mid[1][1])} L${f(mid[3][0])} ${f(mid[3][1])} L${f(P[3][0])} ${f(P[3][1])}`, GMH, 2.4)}</g>
        <path class="sp-flow" d="M${f(P[1][0])} ${f(P[1][1])} L${f(mid[1][0])} ${f(mid[1][1])} L${f(mid[3][0])} ${f(mid[3][1])} L${f(P[3][0])} ${f(P[3][1])}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 9" stroke-linecap="round"/>
        ${mid.map(p => `<g class="mid">${node(p, 4)}</g>`).join("")}${node([60, 66], 8)}${core(60, 66, GMH, 2.4)}</g>
      <g class="al">${P.map((p, k) => `<g class="n${k}">${node(p)}</g>`).join("")}</g>${sparks(C)}`,
      proj: `<circle r="11" fill="${C}" opacity="0.25"/><circle r="6" fill="#1a1608" stroke="${C}" stroke-width="2.6"/><circle r="2.2" fill="#fff"/>`, throw: { l: [60, 66] },
    }; })(),
  // Observatori submarí: una boia oceanogràfica gran (pal groc amb franges, la creu, el panell solar i el llum que
  // parpelleja), el rodet de la cinta als peus i el disc de Secchi penjant d'una corda. Llança discs de Secchi menuts.
  observatori: {
    svg: `${runeBase(GMH)}<g class="b"><ellipse cx="60" cy="100" rx="30" ry="7" fill="#0a2a3a" stroke="#5ad8ff" stroke-width="1.4" opacity="0.8"/>
        <path d="M50 100 L53 44 H67 L70 100 Z" fill="#f5d04a" stroke="#a8862a" stroke-width="2"/><path d="M52 62 H68 M51 80 H69" stroke="#e8582a" stroke-width="5"/>
        <path d="M44 44 H76 L72 36 H48 Z" fill="#2a3a52" stroke="#8ab0d8" stroke-width="1.6"/>${[50, 56, 62, 68].map(x => `<path d="M${x} 37 V43" stroke="#8ab0d8" stroke-width="0.8"/>`).join("")}
        ${tube("M60 36 V22", "#c8d0d8", 2)}<path d="M52 26 L60 18 L68 26 M60 18 V30" stroke="#f5d04a" stroke-width="3" fill="none"/>
        <g class="lamp"><circle cx="60" cy="14" r="9" fill="#fff6d0" opacity="0.35"/><circle cx="60" cy="14" r="4" fill="#fff6d0" stroke="#e8a64a" stroke-width="1.6"/></g>
        <circle cx="34" cy="92" r="10" fill="#2a2016" stroke="${GN}" stroke-width="2.4"/><circle cx="34" cy="92" r="3.4" fill="${GN}"/>
        <path d="M42 90 C50 88 50 70 52 66" stroke="#f5d04a" stroke-width="3" fill="none"/>
        <g class="swing"><path d="M70 70 C82 72 88 76 90 84" stroke="#c8d0d8" stroke-width="1.2" fill="none"/><g transform="translate(90 88) scale(0.8)">${secchiDisc(1)}</g></g>
        ${core(60, 92, GMH, 2.2)}</g>
      <g class="al"><g transform="translate(24 54) scale(0.75)">${secchiDisc(1)}</g></g><g class="ar"><g transform="translate(98 52) scale(0.75)">${secchiDisc(1)}</g></g>${sparks(GN)}`,
    proj: `<g transform="scale(0.8)">${secchiDisc(1)}</g>`, throw: { l: [24, 54], r: [98, 52] },
  },
  // Banc de tonyines: cinc tonyines que fan voltes (llom blau fosc, ventre de plata, pínnules grogues i la cua en
  // mitja lluna). En caçar (.hunt) el banc es tanca i accelera. No llança peces: ix tot el banc pel camí.
  // Banc de tonyines: una tonyina roja gegant (la guia del banc) de perfil, amb el llom blau fosc, el ventre de plata,
  // les pínnules grogues i la cua en mitja lluna (.tail, bat), i darrere el banc de tonyines menudes que gira (.school).
  // En caçar (.hunt), la gran s'estira cap avant i el banc es tanca. No llança peces: ix tot el banc pel camí.
  tonyines: (() => {
    const tuna = (s = 1) => `<g transform="scale(${s})"><path d="M-22 0 C-14 -9 6 -10 18 -3 C21 -1 21 1 18 3 C6 10 -14 9 -22 0 Z" fill="#c8d4e0" stroke="#24344c" stroke-width="1"/>
      <path d="M-22 0 C-14 -9 6 -10 18 -3 C10 -4 -6 -3 -20 -1 Z" fill="#1c3a6a"/><path d="M-21 0 L-31 -9 L-28 0 L-31 9 Z" fill="#1c3a6a" stroke="#24344c" stroke-width="0.8"/>
      ${[-16, -12, -8].map(x => `<path d="M${x} -5 l1.6 -2.4 l1.2 2" fill="#ffc23f"/><path d="M${x} 5 l1.6 2.4 l1.2 -2" fill="#ffc23f"/>`).join("")}
      <path d="M-2 -7 L-10 -13 L-6 -6 Z" fill="#1c3a6a"/><circle cx="12" cy="-1" r="1.6" fill="#0a1220"/></g>`;
    // la gran, centrada en (0, 0), el musell a +x (uns 100 de llarg)
    const big = (s = 1) => `<g transform="scale(${s})">
      <g class="tail"><path d="M-44 0 C-50 -8 -54 -15 -62 -24 C-56 -12 -55 -6 -55 0 C-55 6 -56 12 -62 24 C-54 15 -50 8 -44 0 Z" fill="#12305a" stroke="#0a1a30" stroke-width="1"/></g>
      <path d="M-44 0 L-40 -4 L-40 4 Z" fill="#12305a"/>
      <path d="M44 0 C40 -10 28 -16 10 -17 C-10 -18 -28 -12 -36 -4 L-44 0 L-36 4 C-28 12 -10 18 10 17 C28 16 40 10 44 0 Z" fill="#dfe6ee" stroke="#1a2a44" stroke-width="1.2"/>
      <path d="M44 0 C40 -10 28 -16 10 -17 C-10 -18 -28 -12 -36 -4 L-44 0 C-26 -5 -6 -7 14 -6 C28 -5 38 -3 44 0 Z" fill="#12305a"/>
      <path d="M40 -2 C26 -5 4 -6 -20 -4 C-6 -2 18 -1 40 -2 Z" fill="#3a7ac0" opacity="0.7"/>
      <path d="M30 6 C14 10 -6 10 -26 6" stroke="#b8c6d6" stroke-width="1" fill="none"/><path d="M26 10 C12 13 -4 13 -20 10" stroke="#b8c6d6" stroke-width="0.8" fill="none"/>
      <path d="M6 -17 L-2 -30 L-10 -17 Z" fill="#12305a" stroke="#0a1a30" stroke-width="0.8"/><path d="M-16 -15 L-22 -25 L-24 -13 Z" fill="#d8b040"/><path d="M-16 15 L-22 25 L-24 13 Z" fill="#d8b040"/>
      ${[-28, -32, -36, -40].map(x => `<path d="M${x} ${-9 - (x + 28) * -0.15} l-2 -3.4 l-1.6 3.2 Z M${x} ${9 + (x + 28) * -0.15} l-2 3.4 l-1.6 -3.2 Z" fill="#ffc23f" stroke="#3a2a08" stroke-width="0.5"/>`).join("")}
      <path d="M26 -10 C30 -2 30 6 26 12" stroke="#1a2a44" stroke-width="1.4" fill="none"/>
      <path class="pec" d="M20 2 C12 4 4 9 -4 14 C6 12 14 8 22 5 Z" fill="#1c3a6a" stroke="#0a1a30" stroke-width="0.8"/>
      <circle cx="35" cy="-4" r="3.6" fill="#f4f6f8" stroke="#1a2a44" stroke-width="1"/><circle cx="35.6" cy="-4" r="2" fill="#0a1220"/><circle cx="36.2" cy="-4.8" r="0.7" fill="#fff"/>
      <path d="M44 0 L38 1.6" stroke="#1a2a44" stroke-width="1.2"/></g>`;
    return {
      tuna, big,
      svg: `${runeBase(GMH)}<g class="b"><ellipse cx="60" cy="60" rx="50" ry="34" fill="#0a2a4a" opacity="0.35"/>
        <g class="school">${Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2, x = 60 + Math.cos(a) * 40, y = 56 + Math.sin(a) * 22, r = a * 180 / Math.PI + 90;
          return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(0)})" opacity="0.8">${tuna(0.5)}</g>`; }).join("")}</g>
        <g class="bub">${[[24, 40], [92, 36], [100, 70], [30, 80]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.6 + i % 2}" fill="none" stroke="#bff4ff" stroke-width="1" style="animation-delay:-${i * 0.6}s"/>`).join("")}</g>
        <g class="boss"><g transform="translate(58 64)">${big(0.95)}</g></g>
        ${core(60, 100, GMH, 2.2)}</g>${sparks(GF)}`,
      proj: tuna(0.8), throw: { c: [60, 64] },
    }; })(),
  // Bosc submarí: un bosc de kelp alt (tiges amb flotadors i frondes daurades) que naix d'una pradera de posidònia
  // (cintes verdes als peus), i la falç de la tala. Llança frondes de kelp (com la Tala).
  boscsubmari: {
    svg: `${runeBase(GMH)}<g class="b"><path d="M16 106 Q60 92 104 106 Z" fill="#2a2a18" stroke="#6a5020" stroke-width="2"/>
      <g class="sway s0">${pmKelp(30, 86, "#b08a3a", "#e0c070", 0.2)}</g><g class="sway s1">${pmKelp(50, 98, "#c89a40", "#f0d080", 0)}</g><g class="sway s2">${pmKelp(72, 78, "#a8823a", "#e0c070", 0.4)}</g>
      ${[[22, 1], [40, -1], [60, 1], [80, -1], [96, 1]].map(([x, s]) => `<path d="M${x} 104 C${x + s * 4} 96 ${x - s * 3} 90 ${x + s * 5} 82" stroke="#5fae4a" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M${x + 3} 104 C${x + 3 + s * 3} 98 ${x + 1} 94 ${x + 3 + s * 4} 88" stroke="#8fd45a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join("")}
      ${SICKLE}${core(60, 100, GMH, 2.4)}</g>
      <g class="al"><g transform="translate(24 30)">${kelpFrond()}</g></g><g class="ar"><g transform="translate(96 26) scale(-1 1)">${kelpFrond("#c89a40")}</g></g>${sparks(GM)}`,
    proj: kelpFrond(), projR: `<g transform="scale(-1 1)">${kelpFrond("#c89a40")}</g>`, throw: { l: [24, 30], r: [96, 26] },
  },
});
// La brossa que deixa caure el Cranc reial: un munt de paper, llandes i bosses que frena
TD_ZONE_ART.brossa = rs => `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="${GP}" opacity="0.1" stroke="${GP}" stroke-width="2" stroke-dasharray="3 7"/>
  ${[[-0.5, -0.05, 0], [0.1, 0.12, 1], [0.45, -0.08, 2], [-0.15, -0.2, 1], [-0.6, 0.18, 2], [0.3, 0.25, 0]].map(([a, b, k]) => { const x = (a * rs).toFixed(1), y = (b * rs).toFixed(1);
    return k === 0 ? `<circle cx="${x}" cy="${y}" r="7" fill="#e8eef6" stroke="#9aa8b8" stroke-width="1.4"/>` : k === 1 ? `<rect x="${x}" y="${y}" width="8" height="11" rx="2" transform="rotate(70 ${x} ${y})" fill="#c8d0d8" stroke="#6b7480" stroke-width="1"/>`
      : `<path d="M${x} ${y} q6 -8 12 0 q-2 6 -6 6 q-4 0 -6 -6 Z" fill="#dff6ff" opacity="0.7" stroke="#9ad8ff" stroke-width="1"/>`; }).join("")}`;
// Dibuixos de les coses que roden pel camí (fronts amb dibuix propi): l'espiral àuria i el banc de tonyines (mirant a +x)
const TD_ROLL_ART = {
  aurea: `<circle r="44" fill="${GOLD}" opacity="0.12"/><g class="aurea-spin">${tube("M0 0 a4 4 0 0 1 -4 -4 a7 7 0 0 1 7 -7 a11 11 0 0 1 11 11 a18 18 0 0 1 -18 18 a29 29 0 0 1 -29 -29 a29 29 0 0 1 29 -29 a12 12 0 0 1 6 1", GOLD, 4)}
    ${tube("M-26 -26 H26 V26 H-26 Z M-26 -8 H8 V26 M8 -8 V-26", GOLD, 1, 'opacity="0.45"')}</g><circle r="4" fill="#fff"/>`,
  tuna: `<ellipse rx="80" ry="38" fill="#5ad8ff" opacity="0.1"/>${[[-30, -24, 0.8], [-44, 14, 0.85], [-64, -4, 0.75], [-14, 26, 0.75], [-70, 26, 0.7], [-8, -30, 0.7]].map(([x, y, k], i) =>
    `<g transform="translate(${x} ${y})"><g class="tuna-sw" style="animation-delay:-${(i * 0.13).toFixed(2)}s">${TD_ART.tonyines.tuna(k)}</g></g>`).join("")}
    <g transform="translate(26 0)"><g class="tuna-sw big">${TD_ART.tonyines.big(0.8)}</g></g>
    ${[-60, -70, -52].map((x, i) => `<path d="M${x} ${-10 + i * 10} h-${18 + i * 6}" stroke="#bff4ff" stroke-width="2" stroke-linecap="round" opacity="0.5"/>`).join("")}`,
};

// Degradats i retalls amb id dins dels dibuixos: el navegador fa servir el primer element amb eixe id del document, i si
// és dins d'una cosa amagada (el grimori tancat, una altra sala) no el pinta i la peça ix buida (la pinça de la Gamba
// pistola, només la vora). Es trauen dels dibuixos i es posen una sola vegada en un <svg> sempre present
(() => {
  const defs = {}, re = /<(linearGradient|radialGradient|clipPath)\b[^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<\/\1>/g;
  const hoist = s => typeof s === "string" ? s.replace(re, (m, tag, id) => { defs[id] ||= m; return ""; }) : s;
  for (const a of Object.values(TD_ART)) for (const k of Object.keys(a)) a[k] = hoist(a[k]);
  const put = () => { if (document.getElementById("td-art-defs")) return;
    document.body.insertAdjacentHTML("afterbegin", `<svg id="td-art-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.values(defs).join("")}</defs></svg>`); };
  if (document.body) put(); else document.addEventListener("DOMContentLoaded", put);
})();
