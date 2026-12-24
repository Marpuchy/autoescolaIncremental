// ===== ESTUDI: DIBUIXOS · criatures de la Terra (TD_ART) (un tros de js/td/art/: l'ordre dels <script> importa) =====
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
    svg: `${runeBase(GQ)}<g class="face"><g class="b"><path d="M18 50 C18 40 24 36 36 36 H66 C82 38 96 52 100 64 L110 56 L108 74 L100 70 C92 82 70 88 50 86 H30 C22 86 18 80 18 72 Z" fill="#0a1a2a"/>${tube("M18 50 C18 40 24 36 36 36 H66 C82 38 96 52 100 64 L110 56 L108 74 L100 70 C92 82 70 88 50 86 H30 C22 86 18 80 18 72 Z", GQ, 2.6)}
        <path d="M22 46 C22 42 26 40 32 40 H50 C54 46 54 60 50 66 H22 Z" fill="${GQ}" opacity="0.25"/>${tube("M22 78 H40", GQ, 1.6, 'opacity="0.6"')}
        <circle cx="48" cy="56" r="2.6" fill="#fff"/>${[0, 1, 2].map(i => `<path class="ping" style="animation-delay:calc(${i * 0.4}s / var(--tv, 1))" d="M${12 - i * 6} ${46 - i * 5} Q${4 - i * 6} 58 ${12 - i * 6} ${70 + i * 5}" stroke="${GQ}" stroke-width="2.4" fill="none"/>`).join("")}<circle class="mouth" cx="16" cy="58" r="1" fill="none"/></g></g>${sparks(GQ)}`,
    proj: `<path d="M-4 -10 Q6 0 -4 10 M2 -8 Q10 0 2 8" stroke="${GQ}" stroke-width="3" fill="none" stroke-linecap="round"/>`, projScale: 2.6, throw: { c: [16, 58] },
  },
  // Peix pallasso k-means: el peix (taronja amb les franges blanques) i, dins del cos, dues creus de centroide (×), que
  // són les peces que llança.
  pallasso: {
    svg: `${runeBase(TD_GLOW.dad)}<g class="b"><path d="M22 64 C32 42 76 40 88 62 L104 50 L102 78 L88 68 C76 88 32 86 22 64 Z" fill="#ff8a2a"/>
        <path d="M44 46 C40 56 40 72 44 82 M66 46 C62 56 62 72 66 82" stroke="#fff" stroke-width="6" fill="none"/><path d="M44 46 C40 56 40 72 44 82 M66 46 C62 56 62 72 66 82" stroke="#1a1608" stroke-width="1.4" fill="none"/>
        <circle cx="32" cy="60" r="3" fill="#1a1608"/>${tube("M22 64 C32 42 76 40 88 62 L104 50 L102 78 L88 68 C76 88 32 86 22 64 Z", TD_GLOW.dad, 3.2)}${[[30, 100], [48, 96], [72, 100], [90, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${TD_GLOW.dad}" opacity="0.7"/>`).join("")}</g>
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
          <path d="M14 58 C20 36 72 32 94 54 C88 76 60 88 34 86 C22 84 14 74 14 58 Z" fill="#141a2a"/>${tube("M14 58 C20 36 72 32 94 54 C88 76 60 88 34 86 C22 84 14 74 14 58 Z", C, 2.6)}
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
          <g class="neuro"><path d="${edges}" stroke="${C}" stroke-width="1" opacity="0.5"/>${L.flatMap((l, k) => l.map(([x, y]) => `<circle class="nrn" style="animation-delay:calc(${k * 0.35}s / var(--tv, 1))" cx="${x}" cy="${y}" r="2.6" fill="${C}"/>`)).join("")}</g></g>
          ${[[45, 16, 90], [49, 24, 100], [53, 34, 107], [57, 48, 110], [63, 72, 110], [67, 86, 107], [71, 96, 100], [75, 104, 90]].map(([x0, x1, y1], i) => `<g class="tent" style="animation-delay:calc(${-i * 0.4}s / var(--tv, 1)); transform-origin:${x0}px 62px">` + tube(`M${x0} 62 C${x0} 76 ${x1} ${y1 - 22} ${x1} ${y1} q${x1 < 60 ? -6 : 6} 0 ${x1 < 60 ? -4 : 4} -6`, C, 3) + "</g>").join("")}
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
      <g class="gear"><circle cx="60" cy="28" r="12" fill="none" stroke="${TD_GLOW.gold}" stroke-width="6" stroke-dasharray="4.4 3"/><circle cx="60" cy="28" r="7" fill="none" stroke="#fff" stroke-width="2"/></g>
      ${tube("M68 46 L52 102", TD_GLOW.gold, 6)}</g>${sparks(TD_GLOW.gold)}`, // (08/12: sobrava un </g>)
    proj: tube("M-8 -12 L-20 0 L-8 12 M8 -12 L20 0 L8 12", GP, 5), projScale: 1, throw: { l: [60, 72] },
  },
  // Stack Overflow: una pila de blocs d'energia que trontolla i vessa espurnes per dalt
  stack: {
    svg: `${runeBase(TD_GLOW.myth)}<g class="b">${[0, 1, 2, 3].map(i =>
        `<g class="blk" style="animation-delay:calc(${i * 0.15}s / var(--tv, 1))">${tube(`M${36 + (i % 2) * 4} ${98 - i * 17} H${84 - (i % 2) * 4}`, i === 3 ? "#ff8a1f" : GP, 9)}</g>`).join("")}
      <g class="flame">${[[52, 36], [60, 28], [68, 34], [56, 22], [65, 18]].map(([x, y], i) =>
        `<circle cx="${x}" cy="${y}" r="${3.4 - i * 0.4}" fill="#ffe27a" stroke="#ff8a1f" stroke-width="2" style="animation-delay:calc(${i * 0.12}s / var(--tv, 1))"/>`).join("")}</g></g>`,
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

