// ===== ESTUDI: DIBUIXOS · colors i peces comunes (tube, glyphText, runes…) (un tros de js/td/art/: l'ordre dels <script> importa) =====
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
  `<circle cx="${x}" cy="${y}" r="1.6" fill="${c}" style="animation-delay:calc(${i * 0.4}s / var(--tv, 1))"/>`).join("")}</g>`;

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

