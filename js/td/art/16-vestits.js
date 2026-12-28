// ===== ESTUDI: DIBUIXOS · els vestits de l'estudiant (22/12, esdeveniment de Nadal) =====
// Un vestit es posa damunt del que portes (la pell i, a la granoteta, el que porta al cap no es veuen,
// però el seu efecte es queda) i canvia també el barret. El que va a la mà es continua veient, i les branquies de l'ajolot.
// Mentre dura Nadal, el vestit posat dona una bonificació a tots els mons (bonus: els mateixos noms que els artefactes; tdSuitBonus,
// dins de tdArtBonus) i es veu que està activa pels efectes del dibuix (TD_SUIT_FX). Fora de dates, només estètic.
// Es guarden a td.suits = { got: [ids], on: { informatic: id, forestal: id } }. Els ids no es canvien mai.
const TD_SUITS = {
  noel:       { base: "informatic", name: "Pare Noel", icon: "🎅", desc: "Barret de punta caiguda, barba de cotó i abric de vellut.", bonus: { saber: 0.5, waveMana: 0.25 } },
  trencanous: { base: "informatic", name: "Trencanous", icon: "🥁", desc: "Morrió amb plomall, casaca de gala i totes les dents.", bonus: { dmg: 0.2, bossDmg: 0.3 } },
  reimag:     { base: "forestal", name: "Rei Mag", icon: "👑", desc: "Corona, mantell d'ermini i el llibre de les estreles.", bonus: { saber: 0.5, waveMana: 0.25 } },
  neus:       { base: "forestal", name: "Esperit de l'hivern", icon: "❄️", desc: "Banyes de gel, pell de gebre i mantell de neu.", bonus: { dmg: 0.2, slowAll: 0.1 } },
  // (28/12, Marc) els de la primavera: el premi dels nivells 621 i 721. prim: no són de Nadal, només canvien el dibuix i tenen els efectes sempre
  brot:       { base: "informatic", prim: true, name: "Jardiner del desgel", icon: "🌻", desc: "Barret de palla amb flors, granota verda i botes d'aigua. Netes, de moment.", bonus: {} },
  flora:      { base: "forestal", prim: true, name: "Reina del prat", icon: "🌸", desc: "Corona de flors, mantell de pètals i una papallona que no se'n va.", bonus: {} },
};
// text curt de cada bonificació: [a la fitxa, al combat]
const TD_SUIT_BONUS = { saber: ["de saber", "✨"], waveMana: ["de maná en acabar cada onada", "🔮"], dmg: ["de dany", "⚔️"], bossDmg: ["de dany als caps", "💀"], slowAll: ["enemics més lents", "❄️"] };
const tdSuitPct = v => `${Math.round(v * 100)} %`;
const tdSuitBonusText = id => Object.entries(TD_SUITS[id].bonus).map(([k, v]) => k === "slowAll" ? `enemics un ${tdSuitPct(v)} més lents` : `+${tdSuitPct(v)} ${TD_SUIT_BONUS[k][0]}`).join(" i ");
// (es mira a cada fotograma i per a cada enemic: si és temporada, es torna a comprovar cada mig minut)
let tdSuitSeasonT = -1e9, tdSuitSeasonV = false;
const tdSuitSeason = () => { const n = performance.now(); if (n - tdSuitSeasonT > 3e4) { tdSuitSeasonT = n; tdSuitSeasonV = typeof tdInDates === "function" && typeof tdXmasOn === "function" && tdXmasOn(); } return tdSuitSeasonV; };
const tdSuitBonus = stat => { const id = tdSuitOn(); return id && tdSuitSeason() ? TD_SUITS[id].bonus[stat] || 0 : 0; };
const TD_SUIT_ART = (() => {
  const star = (x, y, r, c, n = 5, k = 0.45, extra = "") => `<path d="${Array.from({ length: n * 2 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r * k : r; return `${i ? "L" : "M"}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; }).join(" ")} Z" fill="${c}" ${extra}/>`;
  const flake = (x, y, r, c = "#fff", w = 1.3) => `<g transform="translate(${x} ${y})" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none">${[0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0 ${-r} V${r} M${-r * 0.3} ${-r * 0.85} L0 ${-r * 0.55} L${r * 0.3} ${-r * 0.85} M${-r * 0.3} ${r * 0.85} L0 ${r * 0.55} L${r * 0.3} ${r * 0.85}"/>`).join("")}</g>`;
  // vora de pell blanca: boletes al llarg d'una línia de punts
  const fur = (pts, r, c = "#f8f6f2", s = "#d5d2dc") => pts.map(([x, y]) => `<circle cx="${x}" cy="${y + 1.4}" r="${r}" fill="${s}"/>`).join("") + pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("");
  const petals = (x, y, q, c) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse transform="rotate(${a})" cy="${(-q * 0.62).toFixed(1)}" rx="${(q * 0.44).toFixed(1)}" ry="${(q * 0.62).toFixed(1)}" fill="${c}" stroke="#00000030" stroke-width="0.8"/>`).join("")}<circle r="${(q * 0.36).toFixed(1)}" fill="#ffc23f"/></g>`;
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
    brot: {
      hat: `<ellipse cx="0" cy="5" rx="86" ry="17" fill="#c9983a"/><ellipse cx="0" cy="2" rx="86" ry="16" fill="#f0cf78"/><path d="M-78 3Q0 21 78 3M-64 -4Q0 12 64 -4" stroke="#d8ae4e" stroke-width="2.4" fill="none"/>
        <path d="M-46 0C-46 -32 -30 -46 0 -46S46 -32 46 0Q0 13 -46 0Z" fill="#f6dc8e"/><path d="M-46 0C-46 -32 -30 -46 0 -46C-18 -38 -28 -22 -28 5Q-38 3.6 -46 0Z" fill="#fff0b8"/><path d="M-38 -22Q0 -10 38 -22M-27 -36Q0 -28 27 -36" stroke="#d8ae4e" stroke-width="2" fill="none"/>
        <path d="M-47 -10Q0 5 47 -10L48 2Q0 17 -48 2Z" fill="#d8402e"/>
        ${[[-34, 0, "#ff9ad0", 9], [-16, 6, "#ffffff", 10], [6, 7, "#ffe27a", 11], [27, 3, "#c98aff", 9]].map(([x, y, c, q]) => petals(x, y, q, c)).join("")}<path d="M38 -2q12 -12 24 -8q-4 14 -22 12Z" fill="#6fb552"/><path d="M-46 0q-14 -8 -22 0q8 10 22 6Z" fill="#6fb552"/>`,
      back: "",
      front: `<g class="suit"><path d="M61 112 Q96 126 131 112 C137 122 139 134 138 144 Q96 152 54 144 C53 134 55 122 61 112 Z" fill="#4a8a4c"/><path d="M61 112 C55 122 53 134 54 144 Q60 145.6 66 146.4 C64 132 66 124 72 117 Z" fill="#66a862"/>
        <path d="M66 114 L60 100 M126 114 L132 100" stroke="#3a7040" stroke-width="7" stroke-linecap="round"/><circle cx="68" cy="116" r="4" fill="#ffd27a" stroke="#a87414" stroke-width="1.4"/><circle cx="124" cy="116" r="4" fill="#ffd27a" stroke="#a87414" stroke-width="1.4"/>
        <path d="M82 124 H110 V137 Q96 144 82 137 Z" fill="#3a7040" stroke="#8fc87a" stroke-width="1.8" stroke-dasharray="3 2.4"/><path d="M96 125 V112 M96 116 q-9 -1 -10 -9 q10 -1 10 9 M96 113 q8 -1 10 -8 q-9 -2 -10 8" stroke="#3a7040" stroke-width="1.6" fill="#8fd86a"/>
        ${boots("#e8b830")}<path d="M66 143 h24 M102 143 h24" stroke="#fff0a8" stroke-width="3" stroke-linecap="round"/><path d="M68 152 q4 -4 8 0 M112 152 q4 -4 8 0" stroke="#7a4a2c" stroke-width="3" stroke-linecap="round" fill="none"/></g>` },
    // ---- granoteta (coordenades de TD_STUDENT_BACK: cos centrat a 70,106)
    flora: {
      look: { band: "#ff9ad0", twig: "#5f9a4a", book: ["#7a3a6a", "#a8568e", "#4a1c40"], trim: "#ffd0e8" },
      emblem: `<path d="${bkD("M50 50 C30 40 34 14 50 14 C66 14 70 40 50 50 C70 40 90 56 82 70 C72 84 54 70 50 50 C54 70 46 88 32 82 C14 76 26 48 50 50 Z")}" fill="#ffd0e8"/>`,
      back: `<path d="M30 92 C20 56 40 34 70 32 C100 34 120 56 110 92 Z" fill="#4a8a4c" stroke="#2c5a30" stroke-width="2"/>${[[8, 128, -64, "#f07ab8"], [18, 102, -38, "#ff9ad0"], [34, 86, -16, "#ffb8de"], [132, 128, 64, "#f07ab8"], [122, 102, 38, "#ff9ad0"], [106, 86, 16, "#ffb8de"], [24, 134, -30, "#ffc8e6"], [116, 134, 30, "#ffc8e6"]].map(([x, y, a, c]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 22C-22 12 -20 -18 0 -26C20 -18 22 12 0 22Z" fill="${c}" stroke="#a83a78" stroke-width="1.8"/><path d="M0 18V-14" stroke="#e85aa8" stroke-width="1.6" opacity="0.6"/></g>`).join("")}
        <path d="M2 147 Q8 118 30 104 L110 104 Q132 118 138 147 Z" fill="#5fa050" stroke="#2c5a30" stroke-width="2.2" stroke-linejoin="round"/>`,
      hat: `<g class="hat"><path d="M28 50 Q70 28 112 50" stroke="#4a8a3e" stroke-width="9" fill="none" stroke-linecap="round"/>${[[24, 44, -40], [44, 30, -20], [96, 30, 20], [116, 44, 40], [70, 22, 0]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 6C-10 -2 -7 -18 0 -24C7 -18 10 -2 0 6Z" fill="#6fb552" stroke="#3a7a32" stroke-width="1.4"/>`).join("")}
        ${petals(30, 46, 12, "#ffe27a")}${petals(110, 46, 12, "#ffe27a")}${petals(49, 35, 14, "#c98aff")}${petals(91, 35, 14, "#c98aff")}${petals(70, 28, 19, "#ff9ad0")}
        <g class="suit-star"><g transform="translate(97 8) rotate(16)"><path d="M0 0Q-14 -16 -20 -4Q-18 6 0 2Q-12 14 -7 16Q0 14 0 4Q0 14 7 16Q12 14 0 2Q18 6 20 -4Q14 -16 0 0Z" fill="#7ab8ff" stroke="#2a5a9a" stroke-width="1.4"/><path d="M0 -5V9" stroke="#2a1c14" stroke-width="2.6" stroke-linecap="round"/></g></g></g>`,
      body: `${Array.from({ length: 11 }, (_, i) => { const t = i / 10, x = 27 + 86 * t, y = 101 + 7 * 4 * t * (1 - t); return `<ellipse transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-34 + 68 * t).toFixed(0)})" cy="4" rx="6.4" ry="10" fill="${i % 2 ? "#ffb8de" : "#ff9ad0"}" stroke="#c85a98" stroke-width="1.2"/>`; }).join("")}${petals(70, 108, 8, "#ffffff")}`, over: "" },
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
// ---- efectes de temporada: el senyal que la bonificació del vestit està activa (només mentre dura Nadal). El vestit es queda; l'efecte torna l'any que ve si es
// canvien les dates. back: darrere de l'estudiant; front: davant. Només transform i opacity (15-nadal.css), res de filtres.
// .sfx-burst: l'esclat de quan s'acaba una onada (tdSuitCheer)
const TD_SUIT_FX = (() => {
  const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const star4 = (r, c) => `<path d="M0 ${-r} L${r * 0.22} ${-r * 0.22} L${r} 0 L${r * 0.22} ${r * 0.22} L0 ${r} L${-r * 0.22} ${r * 0.22} L${-r} 0 L${-r * 0.22} ${-r * 0.22} Z" fill="${c}"/>`;
  const flake = (r, w = 1.4) => `<g stroke="#fff" stroke-width="${w}" stroke-linecap="round" fill="none">${[0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0 ${-r} V${r} M${-r * 0.3} ${-r * 0.85} L0 ${-r * 0.5} L${r * 0.3} ${-r * 0.85} M${-r * 0.3} ${r * 0.85} L0 ${r * 0.5} L${r * 0.3} ${r * 0.85}"/>`).join("")}</g>`;
  const gift = (c, l) => `<rect x="-7" y="-7" width="14" height="14" rx="1.6" fill="${c}"/><path d="M0 -7 V7 M-7 -1 H7" stroke="${l}" stroke-width="2.8"/><path d="M0 -7 C-7 -14 -9 -5 0 -7 C7 -14 9 -5 0 -7" fill="none" stroke="${l}" stroke-width="2"/>`;
  const note = (c, two) => two ? `<path d="M-5 6 V-7 L6 -10 V3" stroke="${c}" stroke-width="2.4" fill="none"/><path d="M-5 -4 L6 -7" stroke="${c}" stroke-width="2.4"/><ellipse cx="-7.6" cy="6" rx="3.6" ry="2.8" fill="${c}"/><ellipse cx="3.4" cy="3" rx="3.6" ry="2.8" fill="${c}"/>`
    : `<path d="M2 6 V-9 C4 -5 9 -5 8 1" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="-1" cy="6.4" rx="3.8" ry="3" fill="${c}"/>`;
  // caiguda (x, y del punt de dalt), amb retard; H: fins on cau
  const at = (x, y, cls, delay, inner, style = "") => `<g transform="translate(${x} ${y})"><g class="${cls}" style="animation-delay:calc(${delay}s / var(--tv, 1));${style}">${inner}</g></g>`;
  const burst = (cx, cy, items) => `<g class="sfx-burst" transform="translate(${cx} ${cy})">${items.map((it, i) => { const a = -Math.PI * (0.08 + 0.84 * i / (items.length - 1)), d = 78 + (i % 3) * 22; return `<g class="sb" style="--dx:${(Math.cos(a) * d).toFixed(0)}px;--dy:${(Math.sin(a) * d).toFixed(0)}px;--r:${i % 2 ? 200 : -200}deg">${it}</g>`; }).join("")}</g>`;
  const B2 = ["#ff9ad0", "#ffe27a", "#ffffff", "#c98aff", "#ff7a6a"], flor = (c, q) => `${[0, 72, 144, 216, 288].map(a => `<ellipse transform="rotate(${a})" cy="${-q * 0.6}" rx="${q * 0.42}" ry="${q * 0.6}" fill="${c}"/>`).join("")}<circle r="${q * 0.34}" fill="#ffc23f"/>`;
  const herba = (cx, y, w) => each(9, i => { const x = cx + (i / 8 - 0.5) * 2 * w; return `<g transform="translate(${x.toFixed(0)} ${y + (i % 2) * 3})"><path d="M-6 0Q-7 -8 -11 -13M0 0Q0 -10 -2 -17M6 0Q8 -8 12 -12" stroke="${i % 2 ? "#5fb552" : "#4a9a44"}" stroke-width="3" fill="none" stroke-linecap="round"/>${i % 3 === 1 ? `<g transform="translate(-2 -19)">${flor(B2[i % 5], 6)}</g>` : ""}</g>`; });
  const petal = (cx, L) => L.map(([x, y], i) => at(x, y, "sfx-snow", -i * 0.9, `<ellipse rx="4.5" ry="2.6" transform="rotate(${i * 50})" fill="${B2[i % 5]}"/>`)).join("");
  const B = ["#ff4a4a", "#ffd23f", "#4ae08a", "#4ab8ff"];
  // la garlanda de llums en redó, a terra: mitja darrere i mitja davant
  const lights = (cx, cy, rx, ry, front) => `<path d="M${cx - rx} ${cy} A${rx} ${ry} 0 0 ${front ? 0 : 1} ${cx + rx} ${cy}" stroke="#1f6a3a" stroke-width="2.2" fill="none"/>${each(7, i => { const a = Math.PI * (i + (front ? 0.5 : 0)) / (front ? 7 : 6) * (front ? 1 : -1), x = (cx + Math.cos(a) * rx).toFixed(1), y = (cy + Math.sin(a) * ry).toFixed(1), c = B[i % 4];
    return `<g class="sfx-bulb k${i % 3}"><circle cx="${x}" cy="${y}" r="6.5" fill="${c}" opacity="0.28"/><circle cx="${x}" cy="${y}" r="3" fill="${c}"/></g>`; })}`;
  // la volta de l'estel: el mateix recorregut darrere i davant, i cada còpia només es veu a la seua mitja volta
  const comet = side => each(6, i => `<g class="sfx-orb ${side}" style="animation-delay:${(i * 0.13).toFixed(2)}s,${(i * 0.13).toFixed(2)}s">${i ? `<circle r="${(3.6 - i * 0.5).toFixed(1)}" fill="#ffe9a0" opacity="${(0.85 - i * 0.12).toFixed(2)}"/>` : `<circle r="13" fill="#ffe08a" opacity="0.28"/>${star4(11, "#fff6c8")}`}</g>`);
  return {
    // Pare Noel: garlanda de llums als peus, neu i regals que cauen i boten
    noel: { back: lights(96, 150, 88, 15, false),
      front: `${lights(96, 150, 88, 15, true)}${[[10, -26], [40, -40], [150, -36], [184, -20], [22, 10], [172, 14]].map(([x, y], i) => at(x, y, "sfx-snow", -i * 0.9, `<circle r="${2 + (i % 3) * 0.7}" fill="#fff"/>`)).join("")}
        ${[[4, "#2f8a4a", "#ffd23f"], [188, "#2a6ac0", "#fff"], [172, "#c4202e", "#ffd23f"]].map(([x, c, l], i) => at(x, 146, "sfx-gift", -i * 2, gift(c, l))).join("")}${burst(96, 60, each(9, i => gift(B[i % 4], "#fff") + "|").split("|").slice(0, 9))}` },
    // Trencanous: ones de tambor, notes que pugen i una anou que bota i es trenca
    trencanous: { back: `${[0, 1].map(i => `<g transform="translate(96 151)"><ellipse class="sfx-beat" style="animation-delay:calc(${-i * 0.8}s / var(--tv, 1))" rx="70" ry="13" fill="none" stroke="#f2c84a" stroke-width="3"/></g>`).join("")}`,
      front: `${[[6, 84, "#f2c84a", 1], [190, 92, "#ff7a7a", 0], [16, 118, "#ff7a7a", 0], [180, 58, "#f2c84a", 1]].map(([x, y, c, two], i) => at(x, y, "sfx-note", -i * 0.9, note(c, two))).join("")}
        <g transform="translate(182 146)"><g class="sfx-nut l"><path d="M0 -9 C-10 -9 -10 7 0 8 Z" fill="#a8703a"/><path d="M-3 -5 q-3 4 0 9" stroke="#6a4018" stroke-width="1.2" fill="none"/></g><g class="sfx-nut r"><path d="M0 -9 C10 -9 10 7 0 8 Z" fill="#c08a4e"/><path d="M3 -5 q3 4 0 9" stroke="#6a4018" stroke-width="1.2" fill="none"/></g><g class="sfx-crack">${[-60, -20, 20, 60].map(a => `<path transform="rotate(${a})" d="M0 -12 V-19" stroke="#ffe08a" stroke-width="2.4" stroke-linecap="round"/>`).join("")}</g></g>
        ${burst(96, 60, each(9, i => (i % 3 ? note(B[i % 4], i % 2) : star4(9, "#ffe08a")) + "|").split("|").slice(0, 9))}` },
    // els de la primavera: pètals que cauen, herba als peus i, en acabar l'onada, un esclat de flors
    brot: { back: "", front: `${herba(96, 152, 84)}${petal(96, [[6, -22], [36, -36], [152, -34], [188, -16], [20, 8], [176, 10]])}${burst(96, 60, each(9, i => flor(B2[i % 5], 9) + "|").split("|").slice(0, 9))}` },
    flora: { back: "", front: `${herba(70, 147, 74)}${petal(70, [[-12, -20], [150, -26], [12, -34], [130, -14], [-22, -10], [164, -12]])}${burst(70, 50, each(9, i => flor(B2[i % 5], 9) + "|").split("|").slice(0, 9))}` },
    // Rei Mag: l'estel d'Orient fa voltes amb la cua darrere; pols d'or i, als costats, l'encens que fuma i el cofre
    reimag: { back: `<g transform="translate(70 62)">${comet("b")}</g>`,
      front: `<g transform="translate(-12 134)"><path d="M-9 4 H9 L6 12 H-6 Z" fill="#c8963a"/><path d="M-9 4 C-9 -6 9 -6 9 4 Z" fill="#f2c84a"/><circle cy="-5" r="2" fill="#a87414"/>${[0, 1, 2].map(i => `<circle class="sfx-smoke" style="animation-delay:calc(${-i * 1.1}s / var(--tv, 1))" cy="-9" r="5" fill="#d8c8f0"/>`).join("")}</g>
        <g transform="translate(152 138)"><path d="M-12 -2 H12 V9 H-12 Z" fill="#6a3a18"/><path d="M-12 -2 L-10 -12 H10 L12 -2 Z" fill="#3a1e0c"/><ellipse cy="-3" rx="10" ry="4" fill="#f2c84a"/><path d="M-12 3 H12" stroke="#f2c84a" stroke-width="2"/><g class="sfx-bulb k0" transform="translate(4 -7)">${star4(6, "#fff6c8")}</g></g>
        ${[[14, 130], [36, 142], [104, 142], [126, 128], [2, 112]].map(([x, y], i) => at(x, y, "sfx-dust", -i * 0.8, `<circle r="${1.8 + (i % 2)}" fill="#ffd65a"/>`)).join("")}<g transform="translate(70 62)">${comet("f")}</g>${burst(70, 50, each(9, i => (i % 2 ? star4(10, "#fff0a8") : `<circle r="5" fill="#f2c84a"/><circle r="2.6" fill="#ffe99a"/>`) + "|").split("|").slice(0, 9))}` },
    // Esperit de l'hivern: aurora darrere, un cercle de gel que creix a terra i volves que giren
    neus: { back: `<defs><linearGradient id="sfx-au1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5affc8" stop-opacity="0"/><stop offset="0.6" stop-color="#5affc8" stop-opacity="0.5"/><stop offset="1" stop-color="#5affc8" stop-opacity="0"/></linearGradient><linearGradient id="sfx-au2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a88bff" stop-opacity="0"/><stop offset="0.6" stop-color="#8aa8ff" stop-opacity="0.5"/><stop offset="1" stop-color="#8aa8ff" stop-opacity="0"/></linearGradient></defs>
        ${[["a1", 1, 74, -34, 0], ["a2", 2, 60, -14, 1.3]].map(([k, g, h, y0, ph]) => `<g class="sfx-aurora ${k}">${each(13, i => { const t = i / 12, x = 70 + (t - 0.5) * 210, y = y0 + Math.sin(t * 7 + ph) * 13, q = h * (0.75 + 0.25 * Math.sin(t * 11 + ph)); // (tires que s'apaguen als costats: sense vores)
          return `<ellipse cx="${x.toFixed(0)}" cy="${(y + q / 2).toFixed(0)}" rx="13" ry="${(q * 0.72).toFixed(0)}" fill="url(#sfx-au${g})" opacity="${Math.sin(Math.PI * (0.06 + 0.88 * t)).toFixed(2)}"/>`; })}</g>`).join("")}
        <g transform="translate(70 145)"><g class="sfx-ice"><ellipse rx="80" ry="13" fill="#bfeaff" opacity="0.4"/>${each(10, i => { const a = i * Math.PI / 5, x = Math.cos(a) * 76, y = Math.sin(a) * 11; return `<path d="M${(x - 5).toFixed(1)} ${(y + 3).toFixed(1)} L${(x + Math.cos(a) * 5).toFixed(1)} ${(y - 13 - (i % 3) * 5).toFixed(1)} L${(x + 5).toFixed(1)} ${(y + 3).toFixed(1)} Z" fill="${i % 2 ? "#d6f2ff" : "#8fd0f2"}"/>`; })}</g></g>`,
      front: `${[[-12, -20, 6], [150, -26, 7], [12, -34, 4.5], [130, -14, 5], [-22, -10, 5], [164, -12, 4.5]].map(([x, y, r], i) => at(x, y, "sfx-flake", -i * 1.1, flake(r))).join("")}${burst(70, 50, each(9, i => flake(8 + (i % 2) * 3, 2) + "|").split("|").slice(0, 9))}` },
  };
})();
const tdSuitFx = id => TD_SUITS[id]?.prim || tdSuitSeason() ? TD_SUIT_FX[id] : null;
// una onada acabada: l'estudiant del combat ho celebra amb un esclat del seu vestit
function tdSuitCheer() { const s = $("tdb-student"); if (s && s.querySelector(".sfx-burst") && tdbSeen()) { tdbRestart(s, "cheer"); setTimeout(() => s.classList.remove("cheer"), 1400); } }

// el vestit que porta posat l'estudiant de la sala (només el teu dibuix: el de la llista d'artefactes de la partida)
const tdSuitOn = (equipped = td?.equipped) => { if (typeof td === "undefined" || !td || equipped !== td.equipped) return null;
  const base = tdBase(tdRoom), id = td.suits?.on?.[base]; return TD_SUITS[id]?.base === base && td.suits.got.includes(id) ? id : null; };
const tdCleanSuits = s => { const got = Array.isArray(s?.got) ? [...new Set(s.got.filter(id => typeof id === "string" && /^[a-z]{2,20}$/.test(id)))].slice(0, 60) : [], on = {};
  for (const b of ["informatic", "forestal"]) if (got.includes(s?.on?.[b])) on[b] = s.on[b];
  return { got, on }; };
