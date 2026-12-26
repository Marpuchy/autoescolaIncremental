// ===== ESTUDI: COMBAT · els fons dels nivells secrets de l'Estació (26/12) =====
// TDB_FONS[fons](world): el dibuix del mapa (la fitxa del món diu quin). Les eines són les de la Glacera (tdbGlacKit): spot busca lloc lliure de camins i
// buits, i dr() torna a posar dret el que ho està (al mòbil, el mapa va girat).
const TDB_FONS = {};
// la secció prohibida: una rotonda de biblioteca, amb catifes i prestatges
TDB_FONS.seccio = world => {
  const K = tdbGlacKit(world, 77), { lines, rnd, f, pick, cx, cy, vx, vy, vw, vh } = K, LL = ["#c9553f", "#d8a23a", "#4a8f7a", "#5a6fc0", "#8a5ab0", "#c9b48a"];
  const taulons = Array.from({ length: 27 }, (_, i) => `M${vx - 100} ${vy - 60 + i * 70}h${vw + 200}`).join("") + Array.from({ length: 170 }, (_, i) => `M${f(vx + (i * 173.7) % vw)} ${vy - 60 + 70 * (i % 27)}v70`).join("");
  const el2 = (a, c, x = "") => `<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${f(a * 0.62)}" fill="${c}" ${x}/>`;
  const prest = () => { const w = pick([170, 220, 260]); let s = `<ellipse cx="8" cy="14" rx="${w * 0.56}" ry="16" fill="#000" opacity="0.38"/><rect x="${-w / 2}" y="-92" width="${w}" height="104" rx="6" fill="#4a3020"/><rect x="${-w / 2}" y="-92" width="${w}" height="9" rx="4" fill="#8a6038"/><rect x="${-w / 2}" y="-92" width="6" height="104" fill="#6a4830"/>`;
    for (const y of [-78, -34]) { s += `<rect x="${-w / 2 + 9}" y="${y}" width="${w - 18}" height="38" fill="#1a100b"/>`; for (let x = -w / 2 + 12; x < w / 2 - 18;) { const b = 7 + rnd() * 7, h = 22 + rnd() * 12; s += `<rect x="${f(x)}" y="${f(y + 38 - h)}" width="${f(b)}" height="${f(h)}" fill="${pick(LL)}" opacity="0.8"/>`; x += b + 1.6; } }
    return s; };
  const llum = () => `<ellipse cy="6" rx="24" ry="8" fill="#000" opacity="0.4"/><circle cy="-62" r="62" fill="#ffc86a" opacity="0.13"/><path d="M-13 6L-5 -2V-50H5V-2L13 6Z" fill="#8a6a34"/><path d="M-24 -48Q-20 -82 0 -82T24 -48Z" fill="#3f8a5a"/><path d="M-24 -48H24" stroke="#ffe9a8" stroke-width="5"/>`;
  const lliure = (x, y) => [[-120, 0], [-60, 0], [0, 0], [60, 0], [120, 0], [-100, -70], [0, -80], [100, -70]].every(([a, b]) => K.fr(x, y, a, b, 26));
  const piles = () => Array.from({ length: 3 }, (_, i) => `<rect x="${f(-22 + rnd() * 8)}" y="${-10 - i * 9}" width="38" height="9" rx="2" fill="${pick(LL)}"/>`).join("");
  return `<rect x="-4000" y="-3000" width="10000" height="8000" fill="#1b1626"/><path d="${taulons}" stroke="#272036" stroke-width="5" fill="none"/>${el2(1330, "#231c33")}${el2(870, "#2a2140")}${el2(430, "#3a2a52")}
    <path d="${Array.from({ length: 16 }, (_, i) => `M${cx} ${cy}L${f(cx + 1330 * Math.cos(i * Math.PI / 8))} ${f(cy + 825 * Math.sin(i * Math.PI / 8))}`).join("")}" stroke="#c9a24a" stroke-width="3" opacity="0.15"/>${[400, 870].map(a => `<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${f(a * 0.62)}" fill="none" stroke="#c9a24a" stroke-width="6" opacity="0.5"/>`).join("")}
    ${lines(112, 'stroke="#0e0a16"')}${lines(96, 'stroke="#6a2438"')}${lines(74, 'stroke="#8a3048"')}${lines(4, 'stroke="#e0b45a" stroke-dasharray="16 20" opacity="0.55"')}
    ${K.drets(24, prest, 90, lliure)}${K.drets(9, llum, 46)}${K.drets(12, piles, 40, (x, y) => K.fr(x, y, 0, 0, 24))}${el2(1700, "none", 'stroke="#0c0914" stroke-width="420" opacity="0.4"')}`;
};
// la clariana que calla: un cercle de pedres enmig del bosc
TDB_FONS.clariana = world => {
  const K = tdbGlacKit(world, 41), { lines, rnd, f, pick } = K, CX = 640, CY = 570;
  const arbre = () => { const z = 0.85 + rnd() * 0.5; return `<g transform="scale(${z.toFixed(2)})"><ellipse cx="8" cy="5" rx="50" ry="13" fill="#000" opacity="0.38"/><path d="M-9 5V-40H9V5Z" fill="#4a3322"/><path d="M0 -170L48 -92H24L62 -30H-62L-24 -92H-48Z" fill="${pick(["#2f6a48", "#2a5f50", "#3a7a44"])}"/><path d="M0 -170L-48 -92H-24L-62 -30H-22L-4 -92Z" fill="#fff" opacity="0.07"/></g>`; };
  const pedra = i => `<ellipse cx="6" cy="6" rx="46" ry="13" fill="#000" opacity="0.38"/><path d="M-32 6L-26 ${-84 - i % 3 * 8}Q-10 ${-108 - i % 3 * 8} 14 -98L30 -70L34 6Z" fill="#8a94a0"/><path d="M-32 6L-26 ${-84 - i % 3 * 8}Q-10 ${-108 - i % 3 * 8} 14 -98L-4 -80L-8 6Z" fill="#aab4be"/><path d="M-18 -86q14 -11 28 -5" stroke="#6fae55" stroke-width="9" stroke-linecap="round" fill="none"/>`;
  const alt = (x, y) => Math.hypot((x - CX) / 460, (y - CY) / 360) > 1 && [[0, 0, 34], [0, -60, 46], [0, -120, 34], [0, -185, 12], [-50, -20, 20], [50, -20, 20]].every(([a, b, m]) => K.fr(x, y, a, b, m));
  const mata = () => `<path d="M-16 4Q-12 -16 -20 -26M-5 4Q-4 -22 -2 -34M6 4Q8 -18 18 -28" stroke="${pick(["#4a8a4a", "#5fa050"])}" stroke-width="5" fill="none" stroke-linecap="round"/>`, bolet = () => `<path d="M-4 4V-10H4V4Z" fill="#e8dcc8"/><path d="M-13 -9Q0 -28 13 -9Z" fill="#c9483a"/><circle cx="-4" cy="-14" r="2" fill="#fff"/><circle cx="4" cy="-13" r="1.8" fill="#fff"/>`;
  const anell = Array.from({ length: 9 }, (_, i) => { const a = i * Math.PI * 2 / 9; return [CX + 262 * Math.cos(a), CY + 20 + 176 * Math.sin(a), i]; }).filter(([x, y]) => K.fr(x, y, 0, 0, 26) && K.fr(x, y, 0, -70, 20)).sort((a, b) => a[1] - b[1]);
  return `<rect x="-4000" y="-3000" width="10000" height="8000" fill="#142219"/>${K.plaques(34, ["#1c3022", "#18291d", "#20382a"], [120, 200], [50, 90], 'opacity="0.8"')}${K.blob(CX, CY, 470, 350, "#28452f")}${K.blob(CX, CY, 350, 260, "#38593c")}<circle cx="${CX}" cy="${CY}" r="250" fill="#c8f0a0" opacity="0.05"/>
    ${lines(112, 'stroke="#0c150f"')}${lines(96, 'stroke="#4a3826"')}${lines(68, 'stroke="#5e4830"')}${lines(40, 'stroke="#6a5238" opacity="0.5"')}
    ${anell.map(([x, y, i]) => `<g transform="${K.dr(x, y)}">${pedra(i)}</g>`).join("")}${K.drets(46, arbre, 62, alt)}${K.drets(26, mata, 24, (x, y) => K.fr(x, y, 0, 0, 14))}${K.drets(12, bolet, 22, (x, y) => K.fr(x, y, 0, 0, 12))}`;
};
