// ===== ESTUDI: DIBUIXOS · els vestits de l'estudiant (22/12, esdeveniment de Nadal) =====
// Un vestit és només estètic: es posa damunt del que portes (la pell i, a la granoteta, el que porta al cap no es veuen,
// però el seu efecte es queda) i canvia també el barret. El que va a la mà es continua veient, i les branquies de l'ajolot.
// Es guarden a td.suits = { got: [ids], on: { informatic: id, forestal: id } }. Els ids no es canvien mai.
const TD_SUITS = {
  noel:       { base: "informatic", name: "Pare Noel", icon: "🎅", desc: "Barret de punta caiguda, barba de cotó i abric de vellut." },
  trencanous: { base: "informatic", name: "Trencanous", icon: "🥁", desc: "Morrió amb plomall, casaca de gala i totes les dents." },
  reimag:     { base: "forestal", name: "Rei Mag", icon: "👑", desc: "Corona, mantell d'ermini i el llibre de les estreles." },
  neus:       { base: "forestal", name: "Esperit de l'hivern", icon: "❄️", desc: "Banyes de gel, pell de gebre i mantell de neu." },
};
const TD_SUIT_ART = (() => {
  const star = (x, y, r, c, n = 5, k = 0.45, extra = "") => `<path d="${Array.from({ length: n * 2 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r * k : r; return `${i ? "L" : "M"}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; }).join(" ")} Z" fill="${c}" ${extra}/>`;
  const flake = (x, y, r, c = "#fff", w = 1.3) => `<g transform="translate(${x} ${y})" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none">${[0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0 ${-r} V${r} M${-r * 0.3} ${-r * 0.85} L0 ${-r * 0.55} L${r * 0.3} ${-r * 0.85} M${-r * 0.3} ${r * 0.85} L0 ${r * 0.55} L${r * 0.3} ${r * 0.85}"/>`).join("")}</g>`;
  // vora de pell blanca: boletes al llarg d'una línia de punts
  const fur = (pts, r, c = "#f8f6f2", s = "#d5d2dc") => pts.map(([x, y]) => `<circle cx="${x}" cy="${y + 1.4}" r="${r}" fill="${s}"/>`).join("") + pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("");
  const arc = (x0, x1, y, dip, n) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1); return [+(x0 + (x1 - x0) * t).toFixed(1), +(y + dip * 4 * t * (1 - t)).toFixed(1)]; });
  const boots = c => `<path class="foot-l" d="M65.5 149 A12.5 9.5 0 0 1 90.5 149 A12.5 9.5 0 0 1 65.5 149 Z" fill="${c}"/><path class="foot-r" d="M101.5 149 A12.5 9.5 0 0 1 126.5 149 A12.5 9.5 0 0 1 101.5 149 Z" fill="${c}"/>`;
  return {
    // ---- ajolot (coordenades de TD_AXO_WEAR: cap centrat a 96,70; el barret, al voltant del 0,0 de la base de la copa)
    noel: {
      hat: `<path d="M-54 2 C-52 -18 -36 -42 -4 -47 C24 -51 52 -44 66 -20 C70 -12 71 -4 70 4 C62 -4 56 -12 46 -16 C52 -8 54 -2 54 4 A54 9 0 0 1 -54 2 Z" fill="#c4202e"/>
        <path d="M-54 2 C-52 -18 -36 -42 -4 -47 C-22 -36 -34 -20 -34 8 A54 9 0 0 1 -54 2 Z" fill="#e0404a"/><path d="M46 -16 C38 -26 24 -31 10 -31" stroke="#8e1420" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <circle cx="70" cy="9" r="10.5" fill="#d5d2dc"/><circle cx="70" cy="7.6" r="10" fill="#f8f6f2"/><circle cx="67" cy="4.6" r="3.4" fill="#fff"/>
        ${fur(arc(-60, 60, 1, 8, 13), 8.6)}`,
      back: "",
      front: `<g class="suit"><path d="M61 107 Q96 132 131 107 C137 118 139 134 138 144 Q96 152 54 144 C53 134 55 118 61 107 Z" fill="#c4202e"/><path d="M61 107 C55 118 53 134 54 144 Q60 145.6 66 146.4 C64 132 66 122 72 114 Z" fill="#e0404a"/>
        <path d="M54.5 131 Q96 140 137.6 131 L138 138.5 Q96 147.5 54.2 138.5 Z" fill="#1c1a22"/><rect x="87" y="133" width="18" height="12.5" rx="2.4" fill="none" stroke="#f2c84a" stroke-width="3.2"/>
        ${boots("#1c1a22")}${fur([[66, 146], [74, 148], [82, 149], [110, 149], [118, 148], [126, 146]], 4.6)}
        <path d="M40 86 C44 106 60 118 72 120 C78 130 114 130 120 120 C132 118 148 106 152 86 C146 96 136 103 127 104 Q113 115 96 115.5 Q79 115 65 104 C56 103 46 96 40 86 Z" fill="#d5d2dc" transform="translate(0 2.4)"/>
        <path d="M40 86 C44 106 60 118 72 120 C78 130 114 130 120 120 C132 118 148 106 152 86 C146 96 136 103 127 104 Q113 115 96 115.5 Q79 115 65 104 C56 103 46 96 40 86 Z" fill="#f8f6f2"/>
        <path d="M96 76 C86 66 68 68 60 80 C72 84 86 84 96 79 C106 84 120 84 132 80 C124 68 106 66 96 76 Z" fill="#d5d2dc" transform="translate(0 1.8)"/><path d="M96 76 C86 66 68 68 60 80 C72 84 86 84 96 79 C106 84 120 84 132 80 C124 68 106 66 96 76 Z" fill="#fff"/>
        <path d="M76 117 q6 5 12 4 M104 121 q8 0 12 -5 M56 105 q4 6 9 8" stroke="#d5d2dc" stroke-width="2" fill="none" stroke-linecap="round"/></g>` },
    trencanous: {
      hat: `<path d="M8 -50 C2 -66 14 -76 22 -72 C32 -74 34 -58 24 -46 Z" fill="#c4202e"/><path d="M14 -52 C10 -62 16 -70 22 -70 M20 -50 C20 -58 24 -64 27 -64" stroke="#ff7a7a" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M-46 4 L-41 -48 Q0 -58 41 -48 L46 4 A46 8.5 0 0 1 -46 4 Z" fill="#1c2036"/><path d="M-46 4 L-41 -48 Q-34 -50.4 -27 -51.8 L-28 10.6 Q-40 8.6 -46 4 Z" fill="#343a5e"/>
        <path d="M-41 -48 Q0 -39 41 -48 L41.6 -42 Q0 -33 -41.6 -42 Z" fill="#f2c84a"/>
        <path d="M-50 -1 A50 9 0 0 0 50 -1 L51 8 A51 10 0 0 1 -51 8 Z" fill="#f2c84a"/><path d="M-50 3.6 A50 9.4 0 0 0 50 3.6" stroke="#b8882a" stroke-width="1.8" fill="none"/>
        <path d="M-41 -40 Q-8 -14 6 -18 Q28 -16 41 -40" stroke="#f2c84a" stroke-width="3" fill="none" stroke-dasharray="1 4.6" stroke-linecap="round"/>
        <circle cx="4" cy="-20" r="11.5" fill="#f2c84a" stroke="#b8882a" stroke-width="1.6"/>${star(4, -20, 8, "#c4202e", 8, 0.5)}<circle cx="4" cy="-20" r="2.4" fill="#fff3c0"/>`,
      back: `<g class="suit"><path d="M40 82 C30 92 34 108 44 112 C52 112 54 98 52 88 Z M152 82 C162 92 158 108 148 112 C140 112 138 98 140 88 Z" fill="#f8f6f2" stroke="#d5d2dc" stroke-width="1.6"/></g>`,
      front: `<g class="suit"><path d="M60 106 Q96 131 132 106 L139 144 Q96 151 53 144 Z" fill="#c4202e"/><path d="M60 106 L53 144 Q60 145.6 67 146.4 L72 114 Z" fill="#e0404a"/>
        <path d="M66 110 L118 147 M126 110 L74 147" stroke="#f8f6f2" stroke-width="6"/><circle cx="96" cy="131" r="6" fill="#f2c84a" stroke="#b8882a" stroke-width="1.4"/>
        ${[[84, 121], [108, 121], [81, 140], [111, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#f2c84a"/>`).join("")}
        ${[[-1, 58], [1, 134]].map(([s, x]) => `<path d="M${x - 11} 113 Q${x} 101 ${x + 11} 113 Z" fill="#f2c84a" stroke="#b8882a" stroke-width="1.2"/>${[-8, -4, 0, 4, 8].map(d => `<path d="M${x + d} 113 v6" stroke="#f2c84a" stroke-width="2.4" stroke-linecap="round"/>`).join("")}`).join("")}
        ${boots("#1c1a22")}<path d="M66 144.6 h24 M102 144.6 h24" stroke="#f2c84a" stroke-width="3" stroke-linecap="round"/>
        <path d="M65 79 Q96 71 127 79 L125.6 88 Q96 81 66.4 88 Z M70 98 Q96 105 122 98 Q116 106.6 108 109.4 Q96 112.4 84 109.4 Q76 106.6 70 98 Z" fill="#fffaf0"/>
        <path d="M76 76.6 V86 M86 75.2 V84 M96 74.8 V83.6 M106 75.2 V84 M116 76.6 V86 M83 100.6 V109 M96 102 V111 M109 100.6 V109" stroke="#cfc4b0" stroke-width="1.5"/>
        <path d="M96 73 C88 63 72 63 62 71 C54 76 48 72 49 66 C44 76 54 83 66 80 C78 79 88 78 96 75 C104 78 114 79 126 80 C138 83 148 76 143 66 C144 72 138 76 130 71 C120 63 104 63 96 73 Z" fill="#2a2430"/>
        <circle cx="47" cy="82" r="8" fill="#ef5a6a" opacity="0.75"/><circle cx="145" cy="82" r="8" fill="#ef5a6a" opacity="0.75"/></g>` },
    // ---- granoteta (coordenades de TD_STUDENT_BACK: cos centrat a 70,106)
    reimag: {
      look: { band: "#f2c84a", twig: "#8a5a1a", book: ["#3a2468", "#523690", "#1c1038"], trim: "#ffd65a" },
      emblem: `<path d="${bkD("M50 8 L58 42 L92 50 L58 58 L50 92 L42 58 L8 50 L42 42 Z")}" fill="#ffd65a" stroke="#fff3c0" stroke-width="0.8"/>`,
      back: `<path d="M30 92 C20 56 40 34 70 32 C100 34 120 56 110 92 Z" fill="#43207a" stroke="#2c1050" stroke-width="2"/><path d="M4 147 C-2 116 8 88 26 78 C40 60 100 60 114 78 C132 88 142 116 136 147 Z" fill="#5a2a8e" stroke="#2c1050" stroke-width="2.4" stroke-linejoin="round"/>
        ${[[20, 104], [120, 104], [13, 124], [127, 124], [24, 136], [116, 136]].map(([x, y]) => star(x, y, 4.4, "#ffd65a", 4, 0.36)).join("")}
        ${fur([[3, 146], [2, 136], [2, 126], [4, 116], [8, 106], [13, 97], [137, 146], [138, 136], [138, 126], [136, 116], [132, 106], [127, 97]], 6)}
        ${[[2, 130], [6, 112], [138, 130], [134, 112]].map(([x, y]) => `<path d="M${x} ${y - 3} l1.6 5 h-3.2 Z" fill="#2a2430"/>`).join("")}`,
      hat: `<g class="hat"><path d="M33 47 C24 14 48 -2 70 -4 C92 -2 116 14 107 47 Q70 32 33 47 Z" fill="#7a3ab8"/><path d="M33 47 C24 14 48 -2 70 -4 C54 6 46 22 47 41.6 Q40 43.6 33 47 Z" fill="#9a5ad8"/><path d="M70 -4 C64 8 62 24 63 39 M70 -4 C80 8 84 24 83 39.4" stroke="#54228a" stroke-width="2" fill="none"/>
        <path d="M25 50 L20 20 L38 32 L46 9 L58 29 L70 3 L82 29 L94 9 L102 32 L120 20 L115 50 Q70 31 25 50 Z" fill="#f2c84a" stroke="#a87414" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M25 49 Q70 30 115 49 L114 57 Q70 38 26 57 Z" fill="#ffdc6e" stroke="#a87414" stroke-width="1.8"/>
        ${[[20, 19, "#ff5a6a"], [46, 8, "#5ad8ff"], [94, 8, "#5ad8ff"], [120, 19, "#ff5a6a"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.8" fill="${c}" stroke="#a87414" stroke-width="1.2"/>`).join("")}
        <path d="M70 19 L77.4 28.6 L70 38 L62.6 28.6 Z" fill="#e0304a" stroke="#a87414" stroke-width="1.4"/><path d="M70 20 L73.6 28 L67 27 Z" fill="#ff9aa6"/><ellipse cx="45" cy="34" rx="3.6" ry="4.6" fill="#3ac88a" stroke="#a87414" stroke-width="1.2"/><ellipse cx="95" cy="34" rx="3.6" ry="4.6" fill="#3ac88a" stroke="#a87414" stroke-width="1.2"/>
        <g class="suit-star">${star(70, -6, 11, "#fff3b0", 4, 0.3)}${star(70, -6, 6, "#ffffff", 4, 0.4)}</g></g>`,
      body: `${fur(arc(27, 113, 101, 7, 13), 6.4)}${[[36, 105], [53, 108], [87, 108], [104, 105]].map(([x, y]) => `<path d="M${x} ${y - 3} l1.8 5.6 h-3.6 Z" fill="#2a2430"/>`).join("")}<circle cx="70" cy="110.4" r="5.4" fill="#f2c84a" stroke="#a87414" stroke-width="1.4"/><circle cx="70" cy="110.4" r="2.6" fill="#e0304a"/>`, over: "" },
    neus: {
      skin: { "#6cc96a": "#bfe2f6", "#4fa64d": "#8fc2e2", "#d4f5b5": "#f4fbff", "#2c5e2c": "#2a567a" },
      look: { band: "#9ad4f2", twig: "#7ab8dc", book: ["#2a5a8a", "#4a86b8", "#143450"], trim: "#eaf8ff" },
      emblem: `<path d="${bkD("M50 10 L50 90 M16 30 L84 70 M16 70 L84 30 M40 18 L50 28 L60 18 M40 82 L50 72 L60 82")}" stroke="#f4fbff" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
      back: `<path d="M30 92 C20 56 40 34 70 32 C100 34 120 56 110 92 Z" fill="#24547e" stroke="#153a5c" stroke-width="2"/><path d="M2 147 L10 118 L4 108 L18 94 L16 80 L34 78 C48 60 92 60 106 78 L124 80 L122 94 L136 108 L130 118 L138 147 Z" fill="#2f6494" stroke="#153a5c" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M2 147 L10 118 L4 108 L18 94 L16 80 L34 78 C24 96 18 122 20 147 Z M138 147 L130 118 L136 108 L122 94 L124 80 L106 78 C116 96 122 122 120 147 Z" fill="#4a86b8"/>
        ${flake(16, 128, 6)}${flake(124, 128, 6)}${flake(24, 104, 4.4)}${flake(116, 104, 4.4)}`,
      hat: `<g class="hat">${[1, -1].map(s => `<g transform="translate(70 0) scale(${s} 1)"><path d="M32 42 C40 32 44 20 41 2 L47 14 L54 -2 C54 10 53 18 50 24 L64 14 C62 26 54 36 40 45 Z" fill="#d6f0fc" stroke="#5a9cc4" stroke-width="2" stroke-linejoin="round"/><path d="M39 40 C46 30 48 20 45 12 M47 30 L58 20" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>`).join("")}
        <path d="M34 48 L38 31 L46 41 L53 22 L61 37 L70 10 L79 37 L87 22 L94 41 L102 31 L106 48 Q70 33 34 48 Z" fill="#a8dcf6" stroke="#5a9cc4" stroke-width="2" stroke-linejoin="round"/><path d="M70 10 L70 38 L61 37 Z M53 22 L53 40 L46 41 Z M87 22 L87 40 L79 37 Z" fill="#f0faff"/>
        <path d="M33 48 Q70 32 107 48" stroke="#eaf8ff" stroke-width="5" fill="none" stroke-linecap="round"/><g class="suit-star">${flake(70, 3, 9, "#ffffff", 1.8)}</g></g>`,
      body: `${flake(28, 112, 5, "#fff", 1.4)}${flake(112, 112, 5, "#fff", 1.4)}<path d="M36 76 l2.4 5 M46 80 l1 5 M94 80 l-1 5 M104 76 l-2.4 5" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0.9"/>${fur(arc(27, 113, 101, 7, 13), 6, "#ffffff", "#c4def0")}
        <path d="M70 104 L76 111 L70 121 L64 111 Z" fill="#5ad0ff" stroke="#eaf8ff" stroke-width="1.6"/>`,
      over: `<g class="suit-snow">${[[4, 60], [136, 52], [14, 24], [128, 88], [-4, 98], [104, -8]].map(([x, y], i) => `<circle class="sf${i % 3}" cx="${x}" cy="${y}" r="${1.8 + (i % 3) * 0.5}" fill="#fff"/>`).join("")}</g>` },
  };
})();
// el vestit que porta posat l'estudiant de la sala (només el teu dibuix: el de la llista d'artefactes de la partida)
const tdSuitOn = (equipped = td?.equipped) => { if (typeof td === "undefined" || !td || equipped !== td.equipped) return null;
  const base = tdBase(tdRoom), id = td.suits?.on?.[base]; return TD_SUITS[id]?.base === base && td.suits.got.includes(id) ? id : null; };
const tdCleanSuits = s => { const got = Array.isArray(s?.got) ? [...new Set(s.got.filter(id => typeof id === "string" && /^[a-z]{2,20}$/.test(id)))].slice(0, 60) : [], on = {};
  for (const b of ["informatic", "forestal"]) if (got.includes(s?.on?.[b])) on[b] = s.on[b];
  return { got, on }; };
