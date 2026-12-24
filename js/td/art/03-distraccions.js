// ===== ESTUDI: DIBUIXOS · distraccions (Terra, Bosc i Abisme) (un tros de js/td/art/: l'ordre dels <script> importa) =====
// ---------------------------------------------------------------- DISTRACCIONS: icones corruptes, en roig i colors apagats
// viewBox 0 0 100 100, base a y ≈ 96
// Ulls i taques bioluminescents de les distraccions fosques de l'Abisme: segueixen sent siluetes negres, però el que
// brilla es veu de lluny (i davall de la foscor, s'endevina)
const eyeGlow = (x, y, r, c, pupil = true) => `<g class="eyeglow"><circle cx="${x}" cy="${y}" r="${(r * 2.6).toFixed(1)}" fill="${c}" opacity="0.28"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>${pupil ? `<circle cx="${x - r * 0.25}" cy="${y - r * 0.25}" r="${(r * 0.38).toFixed(1)}" fill="#fff"/>` : ""}</g>`;
const spotGlow = (pts, c) => `<g class="eyeglow">${pts.map(([x, y, r = 2.2]) => `<circle cx="${x}" cy="${y}" r="${(r * 2.2).toFixed(1)}" fill="${c}" opacity="0.22"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("")}</g>`; // (.eyeglow: el que es veu de nit, a fosques)
const TD_ENEMY_GLOW = { guardia: "#4ab8ff", ascensor: "#ffd23f", nucli: "#ffd23f", lladre: "#8e7dff", subestacio: "#ffd23f", nitfosca: "#8e7dff", ferralla: "#e8c070", robotferralla: "#e8c070", gruaimant: "#ffd23f", golem: "#e8c070", popup: "#ff5ab0", popupx: "#ff5ab0", recomanador: "#c58cff", influencer: "#ff9ad8", patinet: "#4ad8ff", embus: "#ffb347", repartidor: "#4ab8ff", bateria: "#7ad83a", tamagotchi: "#ff8ac8", televisor: "#ff3a2a", bucle: "#7fe8ff", ancora: "#8a9aac", vortex: "#7fe8ff", silenci: "#c58cff", xarxa: "#8ab0c8", reina: "#ff7a5a", glitch: "#ff5ab0", escoria: "#ff8a3a", servidor: "#ff8a3a", glitchmare: "#ff5ab0", granescoria: "#ff8a3a", fumador: "#ff6a2a", ermita: "#7fd1ff", quitra: "#8a7a5a", ermitagran: "#7fd1ff", mareograf: "#9fe4ff", vessament: "#ff8a3a", tortuga: "#7fe8a8", paquet: "#7fd1ff", llauna: "#ff7a5a", router: "#7fd1ff", fumarolasil: "#ff7a3a", bombona: "#f2c200", illa: "#3cc46a", senyal: "#c58cff", cuc: "#8a7a5a", apagada: "#ffe27a", rap: "#ffe27a", mareanegra: "#ff8a3a", calamar: "#ffe27a", rumor: "#ff9ad8", tribunal: "#ffd27a", spam: "#b8ff4a", forkbomb: "#ff7a2f", videojoc: "#7a5cff", ransomware: "#ff3b4e", reels: "#ff5ab0", deadline: "#ff8a3a", notificacio: "#ffb347", procrastinacio: "#c7a4ff", son: "#7fb8ff", scroll: "#ff8a6a", meme: "#ffd23f", series: "#ff5a4a", diumenge: "#7fb8ff" };
const TD_ENEMY_ART = {
  // ---- Abisme (acte 2), mons 2 i 3. De perfil miren a l'esquerra
  // ---- món 6 (el Remolí, 08/12)
  // Bucle infinit: una fletxa de codi que es mossega la cua (un cercle de fletxa amb «while(1)» dins) i dos ullets
  bucle: `<ellipse cx="50" cy="96" rx="28" ry="3.5" fill="#000" opacity="0.35"/>
    <g class="loopspin"><path d="M50 24 A28 28 0 1 1 22.6 56" fill="none" stroke="#1a3a5a" stroke-width="12" stroke-linecap="round"/><path d="M50 24 A28 28 0 1 1 22.6 56" fill="none" stroke="#7fe8ff" stroke-width="5" stroke-linecap="round"/>
      <path d="M14 50 L22 60 L32 50" fill="none" stroke="#7fe8ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
    <rect x="34" y="44" width="32" height="20" rx="4" fill="#0a1a2a" stroke="#5ad8ff" stroke-width="1.6"/><text x="50" y="58" text-anchor="middle" font-size="9" font-family="monospace" fill="#bff4ff">∞</text>
    ${spotGlow([[42, 72, 2.6], [58, 72, 2.6]], "#7fe8ff")}`,
  // Àncora perduda: una àncora rovellada amb algues i una cadena trencada, que s'arrossega pel fons
  ancora: `<ellipse cx="50" cy="96" rx="34" ry="4" fill="#000" opacity="0.4"/>
    <path d="M50 22 V84" stroke="#3a3a40" stroke-width="9" stroke-linecap="round"/><path d="M50 22 V84" stroke="#7a6a5a" stroke-width="5" stroke-linecap="round"/>
    <circle cx="50" cy="18" r="8" fill="none" stroke="#7a6a5a" stroke-width="4"/><path d="M34 34 H66" stroke="#7a6a5a" stroke-width="5" stroke-linecap="round"/>
    <path d="M18 66 C20 82 34 90 50 90 C66 90 80 82 82 66" fill="none" stroke="#3a3a40" stroke-width="9" stroke-linecap="round"/><path d="M18 66 C20 82 34 90 50 90 C66 90 80 82 82 66" fill="none" stroke="#8a7a68" stroke-width="5" stroke-linecap="round"/>
    <path d="M12 60 L18 66 L24 58 M76 58 L82 66 L88 60" fill="none" stroke="#8a7a68" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M44 46 C40 54 48 58 44 66 M56 40 C60 48 52 54 58 62" stroke="#3a7a4a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M58 10 l6 -4 M64 6 l6 -2" stroke="#5a5048" stroke-width="3" stroke-linecap="round"/>${eyeGlow(44, 30, 2.6, "#c8d4e4")}${eyeGlow(56, 30, 2.6, "#c8d4e4")}`,
  // El Vòrtex de dades: un remolí d'aigua i dades (0 i 1) que gira, amb un ull al mig
  vortex: `<ellipse cx="50" cy="96" rx="44" ry="4.5" fill="#000" opacity="0.45"/>
    <g class="loopspin">${[38, 28, 18].map((r, i) => `<ellipse cx="50" cy="56" rx="${r}" ry="${r * 0.8}" fill="none" stroke="${i % 2 ? "#5ad8ff" : "#bff4ff"}" stroke-width="${6 - i * 1.4}" stroke-linecap="round" stroke-dasharray="${(r * 3.2).toFixed(0)} ${(r * 1.6).toFixed(0)}" transform="rotate(${i * 70} 50 56)"/>`).join("")}
      ${[[16, 40, "0"], [84, 46, "1"], [26, 78, "1"], [74, 80, "0"], [50, 18, "1"]].map(([x, y, b]) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="10" font-family="monospace" fill="#7fe8ff">${b}</text>`).join("")}</g>
    <circle cx="50" cy="56" r="9" fill="#02101e" stroke="#5ad8ff" stroke-width="2"/>${eyeGlow(50, 56, 4, "#7fe8ff")}`,
  // El Silenci: una silueta enorme sense cara, feta de foscor, amb un forat de boca on no hi ha res, i taques lila
  silenci: `<ellipse cx="50" cy="96" rx="46" ry="5" fill="#000" opacity="0.5"/>
    <path d="M10 94 C8 60 22 20 50 12 C78 20 92 60 90 94 C80 88 72 96 62 90 C56 96 44 96 38 90 C28 96 20 88 10 94 Z" fill="#05040a" stroke="#3a2a5a" stroke-width="2.4"/>
    <path d="M24 40 C30 30 40 24 50 22 M76 40 C70 30 60 24 50 22" stroke="#5a3a8a" stroke-width="2" fill="none" opacity="0.6"/>
    <ellipse cx="50" cy="62" rx="12" ry="16" fill="#000"/><path d="M38 62 C40 50 60 50 62 62" stroke="#c58cff" stroke-width="1.4" fill="none" opacity="0.6"/>
    ${spotGlow([[30, 70, 2], [70, 70, 2], [40, 82, 1.6], [62, 84, 1.6], [50, 30, 2.2]], "#c58cff")}${eyeGlow(38, 44, 3.4, "#c58cff", false)}${eyeGlow(62, 44, 3.4, "#c58cff", false)}`,
  // La Xarxa d'arrossegament: una xarxa de pesca enorme, amb els flotadors taronja i el que ha atrapat (llaunes, bosses)
  xarxa: `<ellipse cx="50" cy="96" rx="46" ry="4.5" fill="#000" opacity="0.45"/>
    <path d="M6 30 C30 22 70 22 94 30 L84 90 C62 96 38 96 16 90 Z" fill="#14202a" opacity="0.6" stroke="#8ab0c8" stroke-width="2.4"/>
    ${[18, 32, 46, 60, 74].map(y => `<path d="M${8 + (y - 18) * 0.15} ${y + 12} C34 ${y + 6} 66 ${y + 6} ${92 - (y - 18) * 0.15} ${y + 12}" stroke="#8ab0c8" stroke-width="1.4" fill="none"/>`).join("")}
    ${[20, 34, 50, 66, 80].map(x => `<path d="M${x} 26 L${x + (x - 50) * 0.1} 92" stroke="#8ab0c8" stroke-width="1.4"/>`).join("")}
    ${[12, 30, 50, 70, 88].map(x => `<ellipse cx="${x}" cy="27" rx="5" ry="4" fill="#ff8a3a" stroke="#8a3a0a" stroke-width="1"/>`).join("")}
    <rect x="30" y="58" width="12" height="16" rx="3" fill="#a8b0b8" transform="rotate(-20 36 66)"/><path d="M58 62 C54 72 68 78 70 68 C72 60 62 56 58 62 Z" fill="#e8e8f0" opacity="0.7"/>
    ${eyeGlow(44, 44, 3.2, "#8ab0c8")}${eyeGlow(58, 44, 3.2, "#8ab0c8")}`,
  // La Reina de la Marea Negra: una onada de petroli amb corona de fem (llaunes i taps), ulls roigs i la marea a la falda
  reina: `<ellipse cx="50" cy="96" rx="48" ry="5" fill="#000" opacity="0.5"/>
    <path d="M4 94 C6 70 16 50 30 40 C26 30 38 22 50 26 C62 22 74 30 70 40 C84 50 94 70 96 94 C82 86 72 96 60 88 C50 96 40 88 30 94 C20 86 12 96 4 94 Z" fill="#0c0a08" stroke="#3a2a1a" stroke-width="2.4"/>
    <path d="M14 80 C24 72 34 82 44 74 C54 66 64 78 74 70 C82 64 88 72 92 70" stroke="url(#tdb-sheen)" stroke-width="2.4" fill="none" opacity="0.7"/>
    <g transform="translate(50 22)"><path d="M-18 4 L-14 -10 L-7 -2 L0 -14 L7 -2 L14 -10 L18 4 Z" fill="#5a5048" stroke="#2a221c" stroke-width="1.4"/>
      <rect x="-15" y="-6" width="6" height="8" rx="1.4" fill="#c83a3a"/><circle cx="0" cy="-4" r="3" fill="#3aa0e8"/><rect x="9" y="-6" width="6" height="8" rx="1.4" fill="#e8c83a"/></g>
    ${eyeGlow(40, 50, 4, "#ff5a3a")}${eyeGlow(60, 50, 4, "#ff5a3a")}<path d="M40 64 C46 70 54 70 60 64" stroke="#ff5a3a" stroke-width="2" fill="none" opacity="0.7"/>`,
  // ---- món 5 (les Xemeneies, 08/12)
  // Glitch tèrmic: una finestreta d'error trencada en franges desplaçades (cian/magenta), amb un termòmetre que bull i dos
  // ulls de píxel; les franges tremolen (.gl-a/.gl-b)
  glitch: `<ellipse cx="50" cy="96" rx="28" ry="3.5" fill="#000" opacity="0.35"/>
    <g class="gl-a"><rect x="20" y="34" width="56" height="14" fill="#1a0a20" stroke="#ff5ab0" stroke-width="2"/><rect x="26" y="50" width="56" height="14" fill="#0a1a24" stroke="#5ad8ff" stroke-width="2"/></g>
    <g class="gl-b"><rect x="16" y="66" width="56" height="14" fill="#1a0a20" stroke="#ff5ab0" stroke-width="2"/><path d="M22 40 h10 M60 56 h14 M24 72 h8" stroke="#fff" stroke-width="2" opacity="0.6"/></g>
    <rect x="78" y="30" width="7" height="34" rx="3.5" fill="#2a1418" stroke="#ff8a3a" stroke-width="1.6"/><rect x="79.6" y="44" width="3.8" height="18" rx="1.9" fill="#ff5a3a"/><circle cx="81.5" cy="68" r="5" fill="#ff5a3a" stroke="#ff8a3a" stroke-width="1.4"/>
    ${spotGlow([[36, 56, 3], [52, 56, 3]], "#ff5ab0")}<path d="M24 84 l4 6 l4 -6 l4 6 l4 -6 M48 84 l4 6 l4 -6 l4 6" stroke="#ff5ab0" stroke-width="2" fill="none" opacity="0.8"/>`,
  // Escòria: un tros de residu fos, negre i porós, amb esquerdes de lava que bateguen (.lavaq)
  escoria: `<ellipse cx="50" cy="94" rx="38" ry="5" fill="#000" opacity="0.4"/>
    <path d="M14 88 C8 72 16 56 30 52 C34 38 54 32 66 40 C82 38 94 54 88 70 C94 80 86 92 72 90 C58 96 30 96 14 88 Z" fill="#1c1612" stroke="#3a2a20" stroke-width="2.4"/>
    ${[[30, 64, 4], [58, 50, 3], [74, 66, 3.5], [44, 80, 2.6], [64, 82, 2.2], [36, 50, 2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0a0806"/>`).join("")}
    <path class="lavaq" d="M22 74 l10 -4 l6 6 l10 -6 M54 60 l8 6 l10 -4 M60 86 l6 -6 l8 2" stroke="#ff7a2a" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${eyeGlow(40, 64, 3, "#ffb347")}${eyeGlow(54, 62, 3, "#ffb347")}`,
  // El Servidor sobreescalfat: un rack de servidor roent (franges taronja), amb el ventilador parat, vapor per dalt i els
  // leds en roig
  servidor: `<ellipse cx="50" cy="96" rx="40" ry="4.5" fill="#000" opacity="0.45"/>
    <rect x="20" y="14" width="60" height="80" rx="5" fill="#1c1a1e" stroke="#ff8a3a" stroke-width="2.6"/>
    ${[22, 38, 54].map((y, i) => `<rect x="26" y="${y}" width="48" height="12" rx="2" fill="#2a2228" stroke="#5a3a2a" stroke-width="1.4"/><circle cx="66" cy="${y + 6}" r="2.2" class="tw tw${i}" fill="#ff3a2a"/><path d="M30 ${y + 6} h24" stroke="#ff8a3a" stroke-width="1.6" opacity="0.7"/>`).join("")}
    <circle cx="50" cy="80" r="10" fill="#120e10" stroke="#5a3a2a" stroke-width="1.6"/><path d="M50 72 v16 M42 80 h16 M44 74 l12 12 M56 74 l-12 12" stroke="#4a3a34" stroke-width="2"/>
    <g class="steam">${[30, 50, 70].map((x, i) => `<path d="M${x} 12 q-5 -7 0 -13 q5 -7 0 -13" stroke="#e0c8b8" stroke-width="2.4" fill="none" opacity="0.5" style="animation-delay:calc(-${i * 0.5}s / var(--tv, 1))"/>`).join("")}</g>
    <path d="M20 30 q-6 4 0 8 M80 46 q6 4 0 8" stroke="#ff5a2a" stroke-width="2" fill="none"/>${spotGlow([[40, 28, 2.6], [58, 28, 2.6]], "#ff5a2a")}`,
  // La Glitch mare: una finestra d'error enorme partida en franges, amb una boca de píxels i glitchets que se'n desprenen
  glitchmare: `<ellipse cx="50" cy="96" rx="44" ry="4.5" fill="#000" opacity="0.45"/>
    <g class="gl-a"><rect x="10" y="16" width="70" height="18" fill="#1a0a20" stroke="#ff5ab0" stroke-width="2.4"/><rect x="18" y="36" width="72" height="18" fill="#0a1a24" stroke="#5ad8ff" stroke-width="2.4"/></g>
    <g class="gl-b"><rect x="6" y="56" width="74" height="18" fill="#1a0a20" stroke="#ff5ab0" stroke-width="2.4"/><rect x="16" y="76" width="66" height="14" fill="#0a1a24" stroke="#5ad8ff" stroke-width="2.4"/></g>
    <path d="M14 22 h50 M20 42 h40 M24 62 h44" stroke="#fff" stroke-width="2" opacity="0.4"/>
    <path d="M30 66 h6 v4 h6 v-4 h6 v4 h6 v-4 h6" stroke="#ff5ab0" stroke-width="2.6" fill="none"/>
    ${[[90, 20], [94, 60], [4, 40]].map(([x, y], i) => `<rect class="chip c${i}" x="${x - 5}" y="${y - 4}" width="10" height="8" fill="#1a0a20" stroke="${i % 2 ? "#5ad8ff" : "#ff5ab0"}" stroke-width="1.6"/>`).join("")}
    ${eyeGlow(36, 44, 4.4, "#ff5ab0")}${eyeGlow(60, 44, 4.4, "#5ad8ff")}`,
  // La Gran escòria: una muntanya de residus fosos amb esquerdes de lava, llaunes i ferros enganxats i fum per dalt
  granescoria: `<ellipse cx="50" cy="96" rx="46" ry="5" fill="#000" opacity="0.45"/>
    <path d="M4 92 C2 70 12 50 26 46 C28 26 48 12 62 22 C78 18 94 36 92 56 C100 70 96 90 84 92 Z" fill="#1c1612" stroke="#3a2a20" stroke-width="2.6"/>
    <rect x="62" y="40" width="14" height="20" rx="3" fill="#5a5048" stroke="#2a221c" stroke-width="1.4" transform="rotate(18 69 50)"/><path d="M16 60 l20 -8" stroke="#6a5a4a" stroke-width="4" stroke-linecap="round"/>
    <path class="lavaq" d="M12 80 l12 -6 l8 8 l14 -8 l10 6 M40 40 l8 8 l10 -4 M70 70 l8 6 l10 -2" stroke="#ff7a2a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="smoke2">${[40, 56].map((x, i) => `<circle cx="${x}" cy="${10 - i * 6}" r="${8 + i * 3}" fill="#2a2220" opacity="0.6"/>`).join("")}</g>
    ${eyeGlow(36, 58, 4, "#ffb347")}${eyeGlow(54, 56, 4, "#ffb347")}`,
  // El Fumador negre: una xemeneia hidrotermal amb potes de roca, boca de lava a dalt i fum negre que puja
  fumador: `<ellipse cx="50" cy="96" rx="40" ry="4.5" fill="#000" opacity="0.45"/>
    <g class="legs-a">${[26, 40, 60, 74].map((x, i) => `<path d="M${x} 82 l${i < 2 ? -6 : 6} 12" stroke="#2a201a" stroke-width="6" stroke-linecap="round"/>`).join("")}</g>
    <path d="M22 86 L28 56 L32 40 L38 18 L62 18 L68 40 L72 58 L78 86 Z" fill="#14100e" stroke="#4a3426" stroke-width="2.6"/>
    <path d="M30 60 l10 4 M62 44 l-8 5 M34 76 l14 -4 M58 72 l10 4" stroke="#5a3a26" stroke-width="2"/>
    <ellipse cx="50" cy="18" rx="12" ry="4" fill="#ff6a2a"/><g class="smoke2">${[0, 1, 2].map(i => `<circle cx="${50 + (i - 1) * 6}" cy="${6 - i * 12}" r="${9 + i * 4}" fill="#14100e" opacity="0.75"/>`).join("")}</g>
    ${eyeGlow(42, 46, 4, "#ff6a2a")}${eyeGlow(58, 46, 4, "#ff6a2a")}`,
  // ---- món 4 (la Marea, 08/12)
  // Cranc ermità del router: un cranc amb un router vell per closca (antenes i llumetes); quan s'amaga, potes i ulls fora
  ermita: `<ellipse cx="50" cy="96" rx="30" ry="3.5" fill="#000" opacity="0.35"/>
    <g class="her-legs legs-a">${[0, 1, 2].map(i => `<path d="M${30 + i * 8} 80 l-${8 + i * 2} 12 M${54 + i * 8} 80 l${6 + i * 2} 12" stroke="#e8705a" stroke-width="3" stroke-linecap="round"/>`).join("")}
      <path d="M26 74 C14 70 10 60 18 56 C22 62 28 62 30 66" fill="#e8705a" stroke="#7a2a1a" stroke-width="1.6"/></g>
    <rect x="30" y="44" width="50" height="38" rx="6" fill="#2a3240" stroke="#7fd1ff" stroke-width="2.6"/>
    ${tube("M40 44 L34 22 M70 44 L76 22", "#aab3c0", 3)}${[42, 52, 62, 72].map((x, i) => `<circle cx="${x}" cy="72" r="2.4" fill="${i % 2 ? "#7fd1ff" : "#7fff9a"}"/>`).join("")}
    <path d="M36 54 H74" stroke="#7fd1ff" stroke-width="1.4" opacity="0.6"/>
    <g class="her-eyes"><path d="M24 62 V52 M30 62 V50" stroke="#e8705a" stroke-width="2"/>${eyeGlow(24, 51, 2.2, "#9dfcff")}${eyeGlow(30, 49, 2.2, "#9dfcff")}</g>`,
  // Taca de quitrà: una taca negra i lluent que llisca, amb bombolles i reflexos
  quitra: `<ellipse cx="50" cy="90" rx="44" ry="10" fill="#000" opacity="0.4"/>
    <g class="legs-a"><path d="M8 88 C10 70 26 62 40 66 C48 54 66 54 72 66 C86 64 94 76 92 88 Z" fill="#0d0b08" stroke="#2a241a" stroke-width="2.4"/></g>
    <path d="M24 78 Q40 70 56 76 M50 84 Q66 78 80 82" stroke="url(#tdb-sheen)" stroke-width="2.4" fill="none" opacity="0.6"/>
    ${[[30, 60, 4], [62, 50, 3], [78, 58, 2.6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1a160e" stroke="#3a3428" stroke-width="1.2"/>`).join("")}
    ${eyeGlow(30, 76, 2.6, "#ffb347")}${eyeGlow(42, 74, 2.6, "#ffb347")}`,
  // L'Ermità del Silenci: el cranc ermità gegant amb un servidor de rack per closca (cables penjant, llums que parpellegen)
  ermitagran: `<ellipse cx="50" cy="96" rx="44" ry="4.5" fill="#000" opacity="0.45"/>
    <g class="her-legs legs-a">${[0, 1, 2, 3].map(i => `<path d="M${18 + i * 7} 84 l-${8 + i * 2} 11 M${60 + i * 8} 84 l${6 + i * 2} 11" stroke="#d8604a" stroke-width="3.6" stroke-linecap="round"/>`).join("")}
      <path d="M16 74 C2 70 -2 54 8 48 C14 56 20 58 24 64 Z" fill="#d8604a" stroke="#6a2010" stroke-width="2"/><path d="M8 48 l-4 -6 M8 48 l4 -6" stroke="#6a2010" stroke-width="2"/></g>
    <rect x="24" y="20" width="64" height="66" rx="5" fill="#1e2430" stroke="#7fd1ff" stroke-width="3"/>
    ${[0, 1, 2, 3, 4].map(i => `<rect x="30" y="${26 + i * 12}" width="52" height="8" rx="1.5" fill="#2a3240" stroke="#4a5a70" stroke-width="1"/><circle cx="${74 - (i % 2) * 6}" cy="${30 + i * 12}" r="1.8" fill="${["#7fff9a", "#7fd1ff", "#ffb347"][i % 3]}"/>`).join("")}
    <path d="M86 70 C94 80 92 90 84 94 M80 84 C86 92 82 96 76 96" stroke="#2a3240" stroke-width="2.4" fill="none"/>
    <g class="her-eyes"><path d="M14 66 V52 M22 66 V50" stroke="#d8604a" stroke-width="2.6"/>${eyeGlow(14, 51, 3, "#9dfcff")}${eyeGlow(22, 49, 3, "#9dfcff")}</g>`,
  // El Mareògraf trencat: un mareògraf (pal amb regle de nivells i una boia) rovellat, amb una agulla que gira boja
  mareograf: `<ellipse cx="50" cy="96" rx="34" ry="4" fill="#000" opacity="0.4"/>
    <rect x="44" y="10" width="14" height="80" rx="3" fill="#3a3028" stroke="#9fe4ff" stroke-width="2.4"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M44 ${18 + i * 10} h${i % 2 ? 6 : 10}" stroke="#d8dde6" stroke-width="1.6"/>`).join("")}
    <circle cx="51" cy="34" r="20" fill="#1a2230" stroke="#9fe4ff" stroke-width="2.6"/>
    <g class="legs-a"><path d="M51 34 L64 24" stroke="#ff5a4a" stroke-width="3" stroke-linecap="round"/></g><circle cx="51" cy="34" r="3" fill="#d8dde6"/>
    <path d="M14 78 Q30 70 46 78 T78 78 T96 78" stroke="#4ab8ff" stroke-width="3" fill="none" opacity="0.8"/>
    <ellipse cx="74" cy="72" rx="10" ry="6" fill="#e8705a" stroke="#7a2a1a" stroke-width="1.6"/>
    ${[[30, 50], [62, 60], [36, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#8a5a2a" opacity="0.8"/>`).join("")}
    ${eyeGlow(44, 30, 2.6, "#9dfcff")}${eyeGlow(58, 30, 2.6, "#9dfcff")}`,
  // El Vessament: un barril bolcat que no para de vessar petroli, amb la taca que s'escampa davant
  vessament: `<ellipse cx="50" cy="94" rx="48" ry="7" fill="#000" opacity="0.5"/>
    <path d="M4 92 C10 80 30 76 46 82 C58 86 70 84 80 90 Z" fill="#0c0a08"/><path d="M14 88 Q30 82 46 86" stroke="url(#tdb-sheen)" stroke-width="2.6" fill="none" opacity="0.7"/>
    <g transform="rotate(-24 66 54)"><rect x="46" y="26" width="40" height="56" rx="6" fill="#3a6a5a" stroke="#1a2a24" stroke-width="2.6"/>
      <path d="M46 40 H86 M46 68 H86" stroke="#1a2a24" stroke-width="3"/><circle cx="66" cy="54" r="7" fill="#f2c200" stroke="#1a2a24" stroke-width="1.6"/><path d="M62 54 l4 -5 l4 5 Z" fill="#1a2a24"/></g>
    <g class="legs-a"><path d="M52 76 C46 82 42 84 36 86" stroke="#0c0a08" stroke-width="8" stroke-linecap="round"/></g>
    ${eyeGlow(58, 44, 3, "#ff8a3a")}${eyeGlow(70, 40, 3, "#ff8a3a")}`,
  // La Tortuga d'escombraries: una tortuga gegant amb la closca feta de fem del mar (ampolles, llaunes, xarxes)
  tortuga: `<ellipse cx="50" cy="96" rx="46" ry="4.5" fill="#000" opacity="0.45"/>
    <g class="legs-a"><path d="M22 82 C14 90 10 94 18 96 C26 96 30 90 32 84 Z M70 84 C74 92 80 96 86 94 C92 90 86 84 80 80 Z" fill="#4a7a5a" stroke="#1a3424" stroke-width="2"/></g>
    <path d="M6 64 C2 56 6 48 14 48 C20 48 24 54 26 60 Z" fill="#4a7a5a" stroke="#1a3424" stroke-width="2"/>
    <path d="M18 82 C18 50 40 30 62 30 C84 30 98 52 96 82 Z" fill="#2a3a30" stroke="#7fe8a8" stroke-width="2.6"/>
    <rect x="34" y="46" width="10" height="22" rx="4" fill="#3cc46a" opacity="0.7" transform="rotate(-20 39 57)"/><rect x="60" y="40" width="14" height="12" rx="2" fill="#c8402a" opacity="0.85"/>
    <path d="M30 70 L50 44 L74 70 M40 80 L62 52 L86 80" stroke="#cfd8d0" stroke-width="1.2" opacity="0.6" fill="none"/>
    <ellipse cx="82" cy="58" rx="6" ry="4" fill="#d8dde6" opacity="0.8"/>
    ${eyeGlow(10, 54, 2.6, "#7fe8a8")}`,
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
  // ---- Acte 2, la Metròpoli (els mateixos dibuixos a les dues sales; mateix estil de neó que les de la Terra)
  // La Bateria inflada: una bateria de mòbil unflada com un globus, amb el llamp de càrrega i les celles enfadades
  bateria: `<ellipse cx="50" cy="96" rx="26" ry="4" fill="#7ad83a" opacity="0.25"/>
    <g class="bat"><path d="M26 34 Q24 26 34 26 H66 Q76 26 74 34 Q86 60 76 84 Q74 92 64 92 H36 Q26 92 24 84 Q14 60 26 34 Z" fill="#101a10"/>
      ${tube("M26 34 Q24 26 34 26 H66 Q76 26 74 34 Q86 60 76 84 Q74 92 64 92 H36 Q26 92 24 84 Q14 60 26 34 Z M42 26 V18 H58 V26", "#7ad83a", 4)}
      ${tube("M53 52 L44 66 H51 L46 80 L58 62 H51 Z", "#ffe14a", 2.8)}
      ${tube("M33 38 L44 42 M67 38 L56 42", "#7ad83a", 2.8)}<circle cx="40" cy="46" r="3" fill="#d8ffb0"/><circle cx="60" cy="46" r="3" fill="#d8ffb0"/>
      <g class="badge">${glyphText(16, 54, 13, "+", TD_GLOW.bad)}${glyphText(85, 54, 13, "−", TD_GLOW.bad)}</g></g>`,
  // El Tamagotchi oblidat: una mascota de butxaca amb forma d'ou, l'anella del clauer, la pantalleta amb una cara de
  // píxels trista, tres botons i el globus que pita
  tamagotchi: `<ellipse cx="50" cy="96" rx="30" ry="4" fill="#ff8ac8" opacity="0.25"/>
    <g class="egg"><path d="M50 22 C26 22 16 48 18 68 C20 88 34 94 50 94 C66 94 80 88 82 68 C84 48 74 22 50 22 Z" fill="#24101e"/>
      ${tube("M50 22 C26 22 16 48 18 68 C20 88 34 94 50 94 C66 94 80 88 82 68 C84 48 74 22 50 22 Z M50 22 V18 M43 11 A7 7 0 1 1 43.1 11.5", "#ff8ac8", 4)}
      ${tube("M32 42 H68 V70 H32 Z", "#ffc8e8", 2.6)}
      ${[[39, 49], [42, 49], [55, 49], [58, 49], [39, 52], [58, 52], [44, 63], [47, 60], [50, 60], [53, 60], [56, 63], [61, 53]].map(([x, y]) => `<rect x="${x}" y="${y}" width="3" height="3" fill="#ffc8e8"/>`).join("")}
      ${[[37, 81], [50, 84], [63, 81]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#ffd23f"/>`).join("")}</g>
    <g class="beep">${tube("M74 8 h18 v13 h-11 l-4 4 v-4 h-3 z", TD_GLOW.bad, 2.4)}${glyphText(83, 20, 11, "!", TD_GLOW.bad)}</g>`,
  // El Televisor de tub: una tele vella amb l'antena de conill, la pantalla plena de neu i dos ulls rojos que s'hi
  // encenen, les rodetes i la reixeta de l'altaveu
  televisor: (() => { let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const snow = Array.from({ length: 46 }, () => `<rect x="${(20 + r() * 46).toFixed(1)}" y="${(39 + r() * 38).toFixed(1)}" width="${(1.5 + r() * 3).toFixed(1)}" height="1.6" fill="#cfd6e0" opacity="${(0.3 + r() * 0.6).toFixed(2)}"/>`).join("");
    return `<ellipse cx="50" cy="96" rx="40" ry="4.5" fill="#cfd6e0" opacity="0.22"/>
    <path d="M8 28 H92 V90 H8 Z" fill="#14161c"/>
    ${tube("M17 28 H83 Q92 28 92 37 V81 Q92 90 83 90 H17 Q8 90 8 81 V37 Q8 28 17 28 Z M42 28 L30 6 M58 28 L72 4 M20 90 V96 M80 90 V96", "#e0a060", 4)}
    ${tube("M24 35 H62 Q70 35 70 43 V74 Q70 82 62 82 H24 Q16 82 16 74 V43 Q16 35 24 35 Z", "#cfd6e0", 3)}
    <g class="snow">${snow}</g>
    ${tube("M24 51 L35 55 M60 51 L49 55 M34 72 Q42 67 50 72", TD_GLOW.bad, 2.6)}
    <g class="eyeglow"><circle cx="30" cy="59" r="4.4" fill="${TD_GLOW.bad}"/><circle cx="54" cy="59" r="4.4" fill="${TD_GLOW.bad}"/></g>
    ${tube("M81 37 A5 5 0 1 1 80.9 37 M81 51 A5 5 0 1 1 80.9 51 M76 66 H86 M76 72 H86 M76 78 H86", "#e0a060", 2.4)}`; })(),
  // ---- món 2, els Semàfors
  // El Patinet elèctric: de perfil (mira a l'esquerra), el manillar alt amb la pantalleta de la bateria, la plataforma i
  // les dues rodes, i les línies de velocitat de darrere
  patinet: `<ellipse cx="50" cy="96" rx="34" ry="4" fill="#4ad8ff" opacity="0.25"/>
    <g class="ride">${tube("M18 86 H74 M28 86 L22 26 M14 24 H32", "#4ad8ff", 4)}
      ${tube("M18 86 A9 9 0 1 1 17.9 86 M80 86 A9 9 0 1 1 79.9 86", "#cfd6e0", 3.2)}
      <rect x="18" y="32" width="11" height="7" rx="1.5" fill="#0a1a24" stroke="#4ad8ff" stroke-width="1.4"/><rect x="20" y="34" width="5" height="3" fill="#7fff6a"/>
      ${tube("M84 60 H96 M80 70 H94 M86 50 H94", "#4ad8ff", 2, 'opacity="0.55"')}
      <circle cx="25" cy="48" r="3" fill="${TD_GLOW.bad}"/></g>`,
  // L'Embús de l'hora punta: tres cotxes apilonats de perfil (miren a l'esquerra), amb els fars encesos, el de dalt tocant
  // el clàxon (les ones) i un núvol de fum
  embus: `<ellipse cx="50" cy="96" rx="44" ry="5" fill="#ffb347" opacity="0.25"/>
    <g class="cars">${[[8, 70, "#ff5a4a"], [40, 74, "#ffd23f"], [22, 44, "#4ab8ff"]].map(([x, y, c]) => `<g transform="translate(${x} ${y})">
      <path d="M2 14 V6 Q2 2 6 2 H12 L18 -8 H38 L46 2 H50 Q54 2 54 6 V14 Z" fill="#14161c"/>${tube("M2 14 V6 Q2 2 6 2 H12 L18 -8 H38 L46 2 H50 Q54 2 54 6 V14 Z M20 -5 H36 L41 1 H15 Z", c, 2.8)}
      ${tube("M12 15 A5 5 0 1 1 11.9 15 M44 15 A5 5 0 1 1 43.9 15", "#cfd6e0", 2.4)}<circle cx="4" cy="7" r="2.6" fill="#fff6c0"/></g>`).join("")}
      <g class="honk">${tube("M18 30 Q12 36 18 42 M12 26 Q2 36 12 46", "#ffb347", 2.6)}</g>
      <g class="smoke"><circle cx="90" cy="58" r="6" fill="#5a6070" opacity="0.5"/><circle cx="96" cy="48" r="4.4" fill="#5a6070" opacity="0.4"/></g>
      <circle cx="30" cy="42" r="3" fill="${TD_GLOW.bad}"/><circle cx="40" cy="42" r="3" fill="${TD_GLOW.bad}"/></g>`,
  // El Repartidor amb pressa: una motxilla quadrada de repartiment, amb rodes, el mòbil que pita damunt i el rellotge
  repartidor: `<ellipse cx="50" cy="96" rx="32" ry="4" fill="#4ab8ff" opacity="0.25"/>
    <g class="box"><path d="M20 28 H80 V82 H20 Z" fill="#0a1824"/>${tube("M20 28 H80 V82 H20 Z M20 40 H80 M44 28 V40 H56 V28", "#4ab8ff", 4)}
      ${tube("M30 92 A6 6 0 1 1 29.9 92 M70 92 A6 6 0 1 1 69.9 92 M30 86 V82 M70 86 V82", "#cfd6e0", 2.6)}
      ${tube("M33 54 L44 58 M67 54 L56 58 M40 72 Q50 66 60 72", TD_GLOW.bad, 2.6)}<circle cx="40" cy="62" r="3.4" fill="${TD_GLOW.bad}"/><circle cx="60" cy="62" r="3.4" fill="${TD_GLOW.bad}"/>
      <g class="ping"><rect x="56" y="4" width="16" height="22" rx="3" fill="#0a1824" stroke="#ffd23f" stroke-width="2"/>${glyphText(64, 20, 10, "3'", "#ffd23f")}</g>
      ${tube("M88 50 H98 M86 60 H96 M88 70 H98", "#4ab8ff", 2, 'opacity="0.55"')}</g>`,
  // ---- món 3, els Hologrames
  // La Finestra emergent: una finestra d'anunci amb la barra de dalt, la creueta, «GUANYA!» i un botó que parpelleja
  popup: `<ellipse cx="50" cy="96" rx="30" ry="4" fill="#ff5ab0" opacity="0.25"/>
    <g class="win"><path d="M14 26 H86 V84 H14 Z" fill="#1a0c18"/>${tube("M14 26 H86 V84 H14 Z M14 38 H86", "#ff5ab0", 3.6)}
      ${tube("M74 29 L81 35 M81 29 L74 35", "#fff", 2.2)}${glyphText(50, 58, 13, "GUANYA!", "#ffd23f")}
      <g class="ping"><rect x="34" y="66" width="32" height="11" rx="4" fill="#ff5ab0"/>${glyphText(50, 75, 8, "CLICA", "#1a0c18")}</g>
      <circle cx="24" cy="48" r="3" fill="${TD_GLOW.bad}"/></g>`,
  // La Creueta de tancar: només la X dins d'un quadradet, que fuig
  popupx: `<ellipse cx="50" cy="94" rx="20" ry="3" fill="#ff5ab0" opacity="0.25"/>
    <path d="M28 30 H72 V74 H28 Z" fill="#1a0c18"/>${tube("M28 30 H72 V74 H28 Z", "#ff5ab0", 4)}${tube("M38 40 L62 64 M62 40 L38 64", "#fff", 5)}`,
  // L'Algoritme de recomanacions: una pantalla amb el botó de «play» i, dalt, una fila de miniatures iguals que
  // es repetixen; un ull rodó que t'observa al mig del play
  recomanador: `<ellipse cx="50" cy="96" rx="40" ry="5" fill="#c58cff" opacity="0.25"/>
    <g class="feed"><path d="M10 32 H90 V86 H10 Z" fill="#140c22"/>${tube("M10 32 H90 V86 H10 Z", "#c58cff", 4)}
      ${[14, 34, 54, 74].map(x => `<rect x="${x}" y="12" width="14" height="10" rx="2" fill="#2a1c44" stroke="#c58cff" stroke-width="1.4"/><path d="M${x + 5} 14.5 L${x + 10} 17 L${x + 5} 19.5 Z" fill="#c58cff"/>`).join("")}
      ${tube("M38 44 L66 59 L38 74 Z", "#fff", 3.4)}<circle cx="46" cy="59" r="5" fill="${TD_GLOW.bad}"/>
      <rect x="16" y="78" width="68" height="3" rx="1.5" fill="#2a1c44"/><rect class="rbar" x="16" y="78" width="46" height="3" rx="1.5" fill="#ff3a2a"/></g>`,
  // L'Influencer de la plaça: l'anell de llum, el mòbil al pal de selfie, els cors que suren
  influencer: `<ellipse cx="50" cy="96" rx="32" ry="4" fill="#ff9ad8" opacity="0.25"/>
    <g class="infl">${tube("M50 92 V58 M40 92 L50 80 L60 92", "#8a93a2", 3)}
      <circle cx="50" cy="36" r="26" fill="none" stroke="#fff6e0" stroke-width="7" opacity="0.9"/><circle cx="50" cy="36" r="26" fill="none" stroke="#ffd23f" stroke-width="2"/>
      <rect x="39" y="20" width="22" height="34" rx="4" fill="#14101a" stroke="#ff9ad8" stroke-width="3"/>
      <circle cx="46" cy="34" r="2.8" fill="${TD_GLOW.bad}"/><circle cx="54" cy="34" r="2.8" fill="${TD_GLOW.bad}"/>${tube("M45 42 Q50 46 55 42", "#ff9ad8", 2)}
      <g class="hearts"><path d="M82 18 c-3 -5 -10 -2 -7 4 l7 7 l7 -7 c3 -6 -4 -9 -7 -4 Z" fill="#ff5ab0"/><path d="M16 24 c-2 -3 -7 -1 -5 3 l5 5 l5 -5 c2 -4 -3 -6 -5 -3 Z" fill="#ff5ab0" opacity="0.7"/></g></g>`,
  // ---- món 4, la Ferralla
  // El Munt de ferralla: cargols, una xapa, un cable i un engranatge amuntegats (sense cara: encara no és res)
  ferralla: `<ellipse cx="50" cy="90" rx="36" ry="5" fill="#e8c070" opacity="0.25"/>
    <path d="M14 90 Q22 66 40 70 Q50 56 64 66 Q82 62 88 90 Z" fill="#1c1812"/>${tube("M14 90 Q22 66 40 70 Q50 56 64 66 Q82 62 88 90", "#e8c070", 3)}
    ${tube("M30 80 L44 74 M58 72 L70 80 M48 64 Q40 54 52 50", "#8a93a2", 2.4)}<circle cx="64" cy="78" r="6" fill="none" stroke="#cfd6e0" stroke-width="2.4" stroke-dasharray="3 2"/>`,
  // El Robot de ferralla: un cap de microones amb la porta com a cara, un cos de bidó, un braç de rentadora i rodes de carro
  robotferralla: `<ellipse cx="50" cy="96" rx="30" ry="4" fill="#e8c070" opacity="0.25"/>
    <g class="bot"><path d="M28 12 H72 V38 H28 Z" fill="#1c1812"/>${tube("M28 12 H72 V38 H28 Z M34 17 H58 V33 H34 Z M64 18 V32", "#e8c070", 3)}
      <circle cx="42" cy="25" r="3" fill="${TD_GLOW.bad}"/><circle cx="51" cy="25" r="3" fill="${TD_GLOW.bad}"/>
      <path d="M32 40 H68 V80 H32 Z" fill="#1c1812"/>${tube("M32 40 H68 V80 H32 Z M32 52 H68 M32 66 H68", "#cfd6e0", 3)}
      ${tube("M32 48 Q16 52 18 66 M68 48 L80 60 L74 70", "#e8c070", 3.4)}<circle cx="18" cy="70" r="6" fill="none" stroke="#e8c070" stroke-width="2.6"/>
      ${tube("M38 90 A5 5 0 1 1 37.9 90 M62 90 A5 5 0 1 1 61.9 90 M38 84 V80 M62 84 V80", "#8a93a2", 2.4)}</g>`,
  // La Grua magnètica: el braç de la grua amb l'imant de ferradura penjat i ferralla enganxada
  gruaimant: `<ellipse cx="50" cy="96" rx="40" ry="5" fill="#e8c070" opacity="0.25"/>
    <g class="crane">${tube("M20 94 V10 H86 M20 24 L34 10 M20 40 L50 10", "#ffd23f", 3.4)}${tube("M76 10 V40", "#8a93a2", 2)}
      <path d="M60 42 H92 V54 Q92 76 76 76 Q60 76 60 54 Z M68 54 Q68 66 76 66 Q84 66 84 54 V48 H68 Z" fill="#c03a2a" stroke="#ff8a6a" stroke-width="2"/>
      <rect x="60" y="42" width="8" height="10" fill="#cfd6e0"/><rect x="84" y="42" width="8" height="10" fill="#cfd6e0"/>
      ${tube("M62 80 L56 90 M76 80 V92 M90 80 L94 88", "#e8c070", 2.4)}<circle cx="72" cy="58" r="3" fill="${TD_GLOW.bad}"/><circle cx="80" cy="58" r="3" fill="${TD_GLOW.bad}"/>
      <g class="mag">${tube("M52 70 Q44 64 48 56 M100 70 Q106 64 102 56", "#ff8a6a", 2, 'opacity="0.7"')}</g></g>`,
  // El Gòlem de ferralla: un cos gros de xapes reblades, un cap de bidó amb dos fars rojos, braços de tubs i un cor
  // d'engranatge que gira
  golem: `<ellipse cx="50" cy="96" rx="40" ry="5" fill="#e8c070" opacity="0.25"/>
    <g class="golem"><path d="M22 34 H78 L84 80 H16 Z" fill="#1c1812"/>${tube("M22 34 H78 L84 80 H16 Z M30 34 L26 80 M70 34 L74 80 M20 56 H80", "#e8c070", 3.4)}
      <path d="M36 10 H64 V32 H36 Z" fill="#1c1812"/>${tube("M36 10 H64 V32 H36 Z M36 18 H64", "#cfd6e0", 3)}<circle cx="44" cy="25" r="3.6" fill="${TD_GLOW.bad}"/><circle cx="56" cy="25" r="3.6" fill="${TD_GLOW.bad}"/>
      ${tube("M22 40 Q6 50 8 72 M78 40 Q94 50 92 72 M30 80 V94 M70 80 V94", "#8a93a2", 4)}
      <g class="cog" style="transform-box:fill-box;transform-origin:center;animation:ab-spin 3s linear infinite"><circle cx="50" cy="56" r="9" fill="none" stroke="#ffd23f" stroke-width="3" stroke-dasharray="4 3"/></g>
      ${[[26, 44], [74, 44], [26, 70], [74, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#cfd6e0"/>`).join("")}</g>`,
  // ---- món 5, els Apagons
  // El Lladre de coure: una ombra encaputxada (mira a l'esquerra), amb les tisores de tallar cable i la bossa de coure
  lladre: `<ellipse cx="50" cy="96" rx="28" ry="4" fill="#8e7dff" opacity="0.25"/>
    <g class="thief"><path d="M36 30 Q36 12 52 12 Q68 12 68 30 L74 90 H30 Z" fill="#0e0c18"/>${tube("M36 30 Q36 12 52 12 Q68 12 68 30 L74 90 H30 Z M38 32 Q52 40 66 32", "#8e7dff", 3.4)}
      <circle cx="44" cy="26" r="3" fill="${TD_GLOW.bad}"/><circle cx="54" cy="26" r="3" fill="${TD_GLOW.bad}"/>
      ${tube("M32 54 L14 46 M14 46 L8 40 M14 46 L8 52", "#cfd6e0", 2.6)}<circle cx="18" cy="50" r="3" fill="none" stroke="#cfd6e0" stroke-width="1.8"/>
      <path d="M68 52 Q90 50 88 74 Q86 84 74 82 Z" fill="#3a1e10" stroke="#e08a4a" stroke-width="2.4"/>${tube("M72 62 Q80 58 84 66 M74 70 Q80 68 84 74", "#e08a4a", 1.8)}</g>`,
  // La Subestació avariada: una caseta amb el senyal de perill, aïlladors de porcellana dalt i espurnes
  subestacio: `<ellipse cx="50" cy="96" rx="40" ry="5" fill="#ffd23f" opacity="0.25"/>
    <g class="sub"><path d="M14 40 H86 V92 H14 Z" fill="#16141a"/>${tube("M14 40 H86 V92 H14 Z M14 40 L50 22 L86 40", "#cfd6e0", 3.4)}
      ${[26, 50, 74].map(x => tube(`M${x} 22 V8 M${x - 4} 12 H${x + 4} M${x - 3} 16 H${x + 3}`, "#e8e0d0", 2.4)).join("")}
      <path d="M50 50 L64 76 H36 Z" fill="#ffd23f"/>${tube("M51 56 L46 66 H52 L48 74", "#16141a", 2)}
      <circle cx="30" cy="58" r="3.4" fill="${TD_GLOW.bad}"/><circle cx="70" cy="58" r="3.4" fill="${TD_GLOW.bad}"/>
      <g class="sparks">${tube("M26 6 L20 0 M74 6 L82 2 M50 4 L52 -4", "#ffd23f", 2)}</g></g>`,
  // La Nit sense llum: un núvol negre amb una lluna amagada, una bombeta fosa penjant i estreles apagades
  nitfosca: `<ellipse cx="50" cy="96" rx="40" ry="5" fill="#8e7dff" opacity="0.25"/>
    <g class="nit"><path d="M14 60 Q8 40 26 36 Q30 16 52 20 Q72 12 80 32 Q96 36 90 56 Q90 70 72 70 H30 Q14 72 14 60 Z" fill="#0b0a14"/>
      ${tube("M14 60 Q8 40 26 36 Q30 16 52 20 Q72 12 80 32 Q96 36 90 56 Q90 70 72 70 H30 Q14 72 14 60 Z", "#8e7dff", 3.4)}
      ${tube("M62 28 A12 12 0 1 0 70 50 A9 9 0 1 1 62 28", "#d8d0ff", 2.2, 'opacity="0.55"')}
      <circle cx="38" cy="46" r="3.6" fill="${TD_GLOW.bad}"/><circle cx="50" cy="46" r="3.6" fill="${TD_GLOW.bad}"/>
      ${tube("M48 70 V78", "#8a93a2", 2)}<path d="M42 80 Q42 92 48 92 Q54 92 54 80 Q54 76 48 76 Q42 76 42 80 Z" fill="#2a2830" stroke="#8a93a2" stroke-width="2"/>
      ${tube("M45 84 L51 88 M51 84 L45 88", "#5a5868", 1.4)}</g>`,
  // ---- món 6, la Torre central
  // El Guàrdia de seguretat: gorra amb visera, ulleres fosques, l'armilla amb l'escut i la targeta penjada; els braços
  // creuats
  guardia: `<ellipse cx="50" cy="96" rx="30" ry="4" fill="#4ab8ff" opacity="0.25"/>
    <g class="guard"><path d="M30 40 H70 L74 92 H26 Z" fill="#0c1220"/>${tube("M30 40 H70 L74 92 H26 Z", "#4ab8ff", 3.4)}
      <path d="M34 18 Q50 6 66 18 V28 H34 Z" fill="#0c1220"/>${tube("M34 18 Q50 6 66 18 V28 H34 Z M28 30 H66", "#4ab8ff", 3)}
      <rect x="38" y="31" width="24" height="7" rx="3" fill="#14161c" stroke="${TD_GLOW.bad}" stroke-width="1.6"/>
      ${tube("M30 58 H70 M36 54 L64 62", "#cfd6e0", 3.4)}<path d="M50 70 l7 3 v7 q0 6 -7 9 q-7 -3 -7 -9 v-7 Z" fill="#ffd23f"/>
      <rect x="22" y="62" width="10" height="13" rx="2" fill="#fff" stroke="#4ab8ff" stroke-width="1.4"/></g>`,
  // L'Ascensor espatllat: la cabina amb les portes mig obertes, el panell amb la fletxa i el rètol «FORA DE SERVEI»
  ascensor: `<ellipse cx="50" cy="96" rx="36" ry="5" fill="#ffd23f" opacity="0.25"/>
    <g class="lift"><path d="M16 14 H84 V92 H16 Z" fill="#14161c"/>${tube("M16 14 H84 V92 H16 Z M50 30 V92 M16 30 H84", "#cfd6e0", 3.4)}
      <rect x="22" y="18" width="56" height="9" rx="2" fill="#ffd23f"/>${glyphText(50, 25, 6.4, "FORA DE SERVEI", "#14161c")}
      <path d="M44 40 L38 50 H50 Z M56 50 L62 40 L68 50 Z" fill="#3fdc8a" opacity="0.4"/><path d="M50 36 L44 46 H56 Z" fill="${TD_GLOW.bad}"/>
      <circle cx="38" cy="62" r="3.6" fill="${TD_GLOW.bad}"/><circle cx="62" cy="62" r="3.6" fill="${TD_GLOW.bad}"/>${tube("M40 78 H60", TD_GLOW.bad, 2.4)}</g>`,
  // El Nucli de la Torre: un servidor gegant amb tres pantalles (el semàfor, l'anunci i el llamp de la llum), LEDs que
  // corren i un cor de cables
  nucli: `<ellipse cx="50" cy="96" rx="44" ry="5" fill="#ffd23f" opacity="0.3"/>
    <g class="core"><path d="M12 10 H88 V92 H12 Z" fill="#0c0e16"/>${tube("M12 10 H88 V92 H12 Z M12 34 H88 M12 58 H88", "#ffd23f", 3.6)}
      <circle cx="26" cy="22" r="5" fill="#ff3b4e"/><circle cx="38" cy="22" r="5" fill="#ffb347" opacity="0.5"/><circle cx="50" cy="22" r="5" fill="#3fdc8a" opacity="0.5"/>
      <rect x="60" y="16" width="22" height="12" rx="2" fill="#2a1c44" stroke="#c58cff" stroke-width="1.6"/>
      <circle cx="38" cy="46" r="4.6" fill="${TD_GLOW.bad}"/><circle cx="62" cy="46" r="4.6" fill="${TD_GLOW.bad}"/>
      ${tube("M54 62 L44 76 H52 L46 88", "#ffd23f", 2.6)}<g class="leds">${[20, 28, 70, 78].map((x, i) => `<rect x="${x}" y="${66 + (i % 2) * 10}" width="5" height="5" fill="#4ad8ff" class="ld l${i}"/>`).join("")}</g></g>`,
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
    ${[[20, 94, 0.7], [80, 94, 0.75], [50, 96, 1.15]].map(([x, y, k], i) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="shroom" style="animation-delay:calc(${-i * 0.45}s / var(--tv, 1))">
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

