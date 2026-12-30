// ===== ESTUDI: DIBUIXOS · l'estudiant (ajolot i granoteta), pells i peces equipades (un tros de js/td/art/: l'ordre dels <script> importa) =====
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
const TD_DRUID_CAPE = { base: ["#2f4a26", "#1c2e16"], setes: ["#5a2218", "#2a0e08"], molsa: ["#34501e", "#1c2e10"], nacre: ["#5e5688", "#30284e"], tortuga: ["#7a5a2a", "#3a2810"], pellsofre: ["#8a7a14", "#3a3008"], cuquesllum: ["#1c2a4a", "#0c1428"], molsaurb: ["#4a4e52", "#26282c"] };
function tdDruidBack(skin = "base") {
  const [c, k] = TD_DRUID_CAPE[skin] || TD_DRUID_CAPE.base, spots = [[18, 132, -30], [26, 112, -20], [114, 112, 20], [122, 132, 30], [14, 100, -40], [126, 100, 40]];
  const deco = ([x, y, r], i) => skin === "cuquesllum" // cuques de llum a la capa (l'abdomen s'encén)
    ? `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y - 2}" rx="3" ry="4" fill="#3a2a10"/><circle class="cq c${i % 3}" cx="${x}" cy="${y + 3}" r="3.6" fill="#e8ff6a"/><circle cx="${x}" cy="${y + 3}" r="8" fill="#e8ff6a" opacity="0.18"/></g>`
    : skin === "molsaurb" // rajoles amb heura enfilada
    ? `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 9}" y="${y - 5}" width="18" height="10" rx="1" fill="#8a5a3a" stroke="#3a2418" stroke-width="1"/><path d="M${x - 9} ${y} H${x + 9} M${x} ${y - 5} V${y}" stroke="#3a2418" stroke-width="0.8"/><path d="M${x - 8} ${y + 6} L${x - 4} ${y + 1} L${x - 1} ${y + 5} L${x + 3} ${y} L${x + 6} ${y + 4}" stroke="#5aa83a" stroke-width="2" fill="none"/></g>`
    : skin === "pellsofre" // cristalls de sofre a la capa
    ? `<path transform="rotate(${r} ${x} ${y})" d="M${x - 5} ${y + 6} L${x - 4} ${y - 4} L${x} ${y - 10} L${x + 4} ${y - 4} L${x + 5} ${y + 6} Z" fill="#f2d23a" stroke="#8a7010" stroke-width="1.1"/><path d="M${x} ${y - 9} V${y + 5}" stroke="#fff6b0" stroke-width="0.8" opacity="0.7" transform="rotate(${r} ${x} ${y})"/>`
    : skin === "tortuga" // escuts de closca de tortuga (hexàgons ambre)
    ? `<path transform="rotate(${r} ${x} ${y})" d="M${x - 10} ${y} L${x - 5} ${y - 9} H${x + 5} L${x + 10} ${y} L${x + 5} ${y + 9} H${x - 5} Z" fill="#a8803a" stroke="#4a3418" stroke-width="1.4"/>`
    : skin === "setes"
    ? `<g transform="rotate(${r} ${x} ${y})"><path d="M${x} ${y + 3} V${y - 2}" stroke="#f6e6c8" stroke-width="3"/><path d="M${x - 8} ${y - 1} Q${x} ${y - 12} ${x + 8} ${y - 1} Z" fill="#cf4a34" stroke="#5a1a10" stroke-width="1"/><circle cx="${x - 2}" cy="${y - 5}" r="1.3" fill="#fff6e8"/><circle cx="${x + 3}" cy="${y - 3}" r="1" fill="#fff6e8"/></g>`
    : skin === "molsa"
    ? `<g>${[[-5, 0, 5], [2, -3, 5.6], [6, 2, 4]].map(([a, b, rr]) => `<circle cx="${x + a}" cy="${y + b}" r="${rr}" fill="#6a9a36" stroke="#2f5418" stroke-width="0.8"/>`).join("")}${i % 2 ? "" : `<path d="M${x} ${y - 4} q3 -8 0 -14 M${x} ${y - 9} q-5 -1 -6 -4 M${x} ${y - 13} q5 -1 5 -4" stroke="#a8d060" stroke-width="1.6" fill="none" stroke-linecap="round"/>`}</g>`
    : skin === "nacre"
    ? `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 5 L-8 -6 Q0 -12 8 -6 Z" fill="#e6e0f2" stroke="#9a90b8" stroke-width="0.9"/>${[-5, -2.5, 0, 2.5, 5].map(dx => `<path d="M0 5 L${dx * 1.4} -8" stroke="#b8b0d8" stroke-width="0.6"/>`).join("")}</g>`
    : `<path d="M${x - 9} ${y} Q${x} ${y - 7} ${x + 9} ${y} Q${x} ${y + 7} ${x - 9} ${y} Z" fill="#4f7a34" stroke="#2a4a1c" stroke-width="1.2" transform="rotate(${r} ${x} ${y})"/>`;
  const tip = skin === "cuquesllum" ? `<path d="M70 26 C62 18 58 10 62 2" stroke="#3a5a8a" stroke-width="2" fill="none"/><circle class="cq c1" cx="62" cy="2" r="4" fill="#e8ff6a"/><circle cx="62" cy="2" r="9" fill="#e8ff6a" opacity="0.2"/>`
    : skin === "molsaurb" ? `<path d="M70 26 C64 18 60 10 60 2" stroke="#5aa83a" stroke-width="2.4" fill="none"/>${[6, 12, 18].map(y => `<path d="M${61 + y / 6} ${y} l-5 -2 l2 -4 l4 3 M${61 + y / 6} ${y} l5 -3 l-1 -4 l-3 4" stroke="#7ac84e" stroke-width="1.6" fill="#5aa83a"/>`).join("")}`
    : skin === "pellsofre" ? `<path d="M64 24 L66 6 L70 0 L74 6 L76 24 Z" fill="#f2d23a" stroke="#8a7010" stroke-width="1.4"/><path d="M70 2 V22" stroke="#fff6b0" stroke-width="1"/>`
    : skin === "tortuga" ? `<path d="M70 26 C62 18 60 10 64 2 C66 10 68 16 70 26" fill="#5a9a4a" stroke="#2a5a22" stroke-width="1.6"/><path d="M70 26 C76 18 80 12 78 6" stroke="#5a9a4a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
    : skin === "setes" ? `<path d="M70 26 C64 18 62 12 64 6" stroke="${k}" stroke-width="2" fill="none"/><path d="M56 8 Q64 -6 72 8 Z" fill="#cf4a34" stroke="#5a1a10" stroke-width="1.2"/><circle cx="62" cy="3" r="1.4" fill="#fff6e8"/><circle cx="67" cy="5" r="1.1" fill="#fff6e8"/>`
    : skin === "molsa" ? `<path d="M70 26 C62 18 58 8 60 0" stroke="#4f7a24" stroke-width="2" fill="none"/>${[2, 6, 10, 14, 18].map((y, i) => `<path d="M${60 + i * 2} ${y} q-6 0 -8 -3 M${60 + i * 2} ${y} q6 -1 7 -4" stroke="#8ac84e" stroke-width="2" fill="none" stroke-linecap="round"/>`).join("")}`
    : skin === "nacre" ? `<path d="M70 26 C64 20 60 12 62 6" stroke="${k}" stroke-width="2" fill="none"/><path d="M62 6 C54 6 52 -4 60 -6 C66 -7 68 -1 64 2 C62 3 60 1 61 -1" fill="#f4eefc" stroke="#9a90b8" stroke-width="1.2"/>`
    : `<path d="M70 26 C58 18 52 8 56 0 C62 10 66 16 70 26" fill="${c}" stroke="${k}" stroke-width="2"/>`;
  const dots = skin === "cuquesllum" ? [[40, 70], [70, 60], [100, 70], [30, 104], [56, 96], [86, 96], [110, 104], [70, 124]].map(([x, y], i) => `<circle class="cq c${i % 3}" cx="${x}" cy="${y}" r="2.6" fill="#e8ff6a"/>`).join("")
    : skin === "molsaurb" ? `<path d="M20 140 Q34 110 52 112 Q66 90 88 104 Q106 92 122 118" stroke="#5aa83a" stroke-width="3" fill="none"/>${[[34, 118], [58, 104], [88, 104], [112, 112]].map(([x, y]) => `<path d="M${x} ${y} l-6 -4 l3 -6 l5 5 l5 -6 l2 7 Z" fill="#5aa83a" stroke="#2f6a22" stroke-width="0.8"/>`).join("")}`
    : skin === "pellsofre" ? [[48, 66, -14], [70, 60, 0], [92, 66, 14], [40, 92, -20], [70, 88, 4], [100, 92, 20]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x - 6} ${y + 8} L${x - 5} ${y - 5} L${x} ${y - 13} L${x + 5} ${y - 5} L${x + 6} ${y + 8} Z" fill="#f2d23a" stroke="#8a7010" stroke-width="1.3"/><path d="M${x} ${y - 11} V${y + 6} M${x - 4} ${y - 4} L${x} ${y}" stroke="#fff6b0" stroke-width="0.9" opacity="0.7"/></g>`).join("")
    : skin === "tortuga" ? [[50, 62], [90, 62], [70, 84], [42, 96], [98, 96]].map(([x, y]) => `<path d="M${x - 12} ${y} L${x - 6} ${y - 11} H${x + 6} L${x + 12} ${y} L${x + 6} ${y + 11} H${x - 6} Z" fill="#a8803a" stroke="#4a3418" stroke-width="1.6"/><path d="M${x - 5} ${y - 3} q5 -4 10 0" stroke="#e0c080" stroke-width="1.2" fill="none" opacity="0.7"/>`).join("")
      + `<path d="M12 130 Q70 116 128 130" stroke="#e0b860" stroke-width="3" fill="none"/>`
    : skin === "setes" ? [[34, 96], [50, 70], [92, 74], [106, 98], [30, 124], [112, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff6e8" opacity="0.8"/>`).join("")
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
  tortuga: { band: "#4a7a3a", twig: "#6a4a22", book: ["#6a4a1e", "#8a6a2a", "#3a2810"], trim: "#e0b860" },
  pellsofre: { band: "#c8a818", twig: "#5a4a14", book: ["#6a5a10", "#9a8418", "#2a2406"], trim: "#ffe24a" },
  cuquesllum: { band: "#2a3a5a", twig: "#3a2a1a", book: ["#1c2a4a", "#2a3a6a", "#0c1428"], trim: "#e8ff6a" },
  molsaurb: { band: "#6a6e72", twig: "#4a3a2a", book: ["#4a4e52", "#62676c", "#26282c"], trim: "#7ac84e" },
};
function tdDruidHat(skin = "base") {
  const L = TD_DRUID_LOOK[skin] || TD_DRUID_LOOK.base, spots = [[30, 46, -30], [42, 42, -15], [56, 39, -5], [84, 39, 5], [98, 42, 15], [110, 46, 30]];
  const item = ([x, y, r], i) => skin === "cuquesllum" // cuques de llum posades a la diadema
    ? `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y - 1}" rx="2.4" ry="3.2" fill="#3a2a10"/><circle class="cq c${i % 3}" cx="${x}" cy="${y + 2.6}" r="2.8" fill="#e8ff6a"/></g>`
    : skin === "molsaurb" // rajoletes i fulles d'heura
    ? i % 2 ? `<rect transform="rotate(${r} ${x} ${y})" x="${x - 5}" y="${y - 3.5}" width="10" height="7" rx="1" fill="#8a5a3a" stroke="#3a2418" stroke-width="0.9"/>`
      : `<path transform="rotate(${r} ${x} ${y})" d="M${x} ${y + 3} l-5 -3 l2 -5 l3 3 l3 -4 l2 5 Z" fill="#5aa83a" stroke="#2f6a22" stroke-width="0.9"/>`
    : skin === "pellsofre" // cristallets de sofre a la diadema
    ? `<path transform="rotate(${r} ${x} ${y})" d="M${x - 3} ${y + 3} L${x - 2.4} ${y - 3} L${x} ${y - 8} L${x + 2.4} ${y - 3} L${x + 3} ${y + 3} Z" fill="#f2d23a" stroke="#8a7010" stroke-width="0.9"/>`
    : skin === "tortuga" // fulletes d'alga i escutets de closca
    ? i % 2 ? `<path transform="rotate(${r} ${x} ${y})" d="M${x - 6} ${y} L${x - 3} ${y - 5} H${x + 3} L${x + 6} ${y} L${x + 3} ${y + 5} H${x - 3} Z" fill="#a8803a" stroke="#4a3418" stroke-width="1"/>`
      : `<path d="M${x} ${y + 2} C${x - 4} ${y - 6} ${x + 3} ${y - 10} ${x - 1} ${y - 16}" stroke="#5a9a4a" stroke-width="3" fill="none" stroke-linecap="round" transform="rotate(${r} ${x} ${y})"/>`
    : skin === "setes" // bolets d'amanita (barret roig amb pigues)
    ? `<g transform="rotate(${r} ${x} ${y})"><path d="M${x} ${y + 2} V${y - 3}" stroke="#f6e6c8" stroke-width="3"/><path d="M${x - 7} ${y - 2} Q${x} ${y - 12} ${x + 7} ${y - 2} Z" fill="#cf4a34" stroke="#5a1a10" stroke-width="1"/><circle cx="${x - 2}" cy="${y - 6}" r="1.2" fill="#fff6e8"/><circle cx="${x + 3}" cy="${y - 4}" r="1" fill="#fff6e8"/></g>`
    : skin === "molsa" // coixinets de molsa i un brot de falguera
    ? `<g>${[[-4, 0, 4.4], [2, -2, 5], [6, 2, 3.6]].map(([a, b, rr]) => `<circle cx="${x + a}" cy="${y + b}" r="${rr}" fill="#7aa83e" stroke="#2f5418" stroke-width="0.8"/>`).join("")}${i % 2 ? `<path d="M${x} ${y - 4} q2 -6 0 -11 M${x} ${y - 8} q-4 -1 -5 -3 M${x} ${y - 11} q4 -1 4 -3" stroke="#a8d060" stroke-width="1.4" fill="none" stroke-linecap="round"/>` : ""}</g>`
    : skin === "nacre" // petxines de pelegrí i perles
    ? `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 4 L-7 -5 Q0 -10 7 -5 Z" fill="#f4eefc" stroke="#9a90b8" stroke-width="0.9"/>${[-4, -2, 0, 2, 4].map(dx => `<path d="M0 4 L${dx * 1.3} -7" stroke="#c8bede" stroke-width="0.6"/>`).join("")}<circle cx="${i % 2 ? 9 : -9}" cy="2" r="2.2" fill="#fffaff" stroke="#c8c0dc" stroke-width="0.6"/></g>`
    : `<path d="M${x - 8} ${y} Q${x} ${y - 7} ${x + 8} ${y} Q${x} ${y + 6} ${x - 8} ${y} Z" fill="#6fbf4a" stroke="#2f6a22" stroke-width="1.2" transform="rotate(${r} ${x} ${y})"/>`;
  const top = skin === "cuquesllum" ? `<g transform="translate(70 34)"><circle r="12" fill="#e8ff6a" opacity="0.18"/><ellipse cy="-2" rx="4" ry="5.4" fill="#3a2a10"/><path d="M-4 -5 q-7 -4 -9 2 M4 -5 q7 -4 9 2" stroke="#cfe4ff" stroke-width="1.6" fill="#cfe4ff" opacity="0.6"/><circle class="cq c0" cy="4" r="4.4" fill="#e8ff6a"/></g>`
    : skin === "molsaurb" ? `<g transform="translate(70 36)"><rect x="-9" y="-6" width="18" height="11" rx="1.5" fill="#8a5a3a" stroke="#3a2418" stroke-width="1.2"/><path d="M-9 -0.5 H9 M0 -6 V-0.5 M-4 -0.5 V5 M5 -0.5 V5" stroke="#3a2418" stroke-width="0.9"/><path d="M-10 -6 Q-2 -14 8 -10" stroke="#5aa83a" stroke-width="2" fill="none"/><path d="M8 -10 l-3 -4 l5 -1 Z M-3 -12 l-4 -2 l2 -4 Z" fill="#7ac84e"/></g>`
    : skin === "pellsofre" ? `<g transform="translate(70 34)"><circle r="14" fill="#ffe24a" opacity="0.15"/>${[-8, 0, 8].map((x, i) => `<path d="M${x - 4} 4 L${x - 3} -6 L${x} ${-12 - (i === 1 ? 5 : 0)} L${x + 3} -6 L${x + 4} 4 Z" fill="#f2d23a" stroke="#8a7010" stroke-width="1.1"/>`).join("")}</g>`
    : skin === "tortuga" ? `<g transform="translate(70 34)"><ellipse cx="0" cy="0" rx="9" ry="6.5" fill="#7a9a4a" stroke="#2a3a18" stroke-width="1.2"/><path d="M-4 -3 L4 -3 M-5 1 H5 M0 -5 V5" stroke="#3a4a1e" stroke-width="0.9"/>
      <circle cx="11" cy="-1" r="3.2" fill="#8ac06a" stroke="#2a3a18" stroke-width="1"/><circle cx="12" cy="-2" r="0.9" fill="#0a1a08"/>${[[-7, 5], [6, 5], [-8, -4], [5, -5]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="2.6" ry="1.6" fill="#8ac06a"/>`).join("")}</g>`
    : skin === "setes" ? `<g transform="translate(70 37)"><path d="M0 4 V-4" stroke="#f6e6c8" stroke-width="4"/><path d="M-10 -2 Q0 -18 10 -2 Z" fill="#cf4a34" stroke="#5a1a10" stroke-width="1.2"/>${[[-4, -8], [3, -10], [5, -5], [-6, -4]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.4" fill="#fff6e8"/>`).join("")}</g>`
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
TD_BOOK_EMBLEM.cuquesllum = `<ellipse cx="${bkPt(50, 40)[0].toFixed(1)}" cy="${bkPt(50, 40)[1].toFixed(1)}" rx="3" ry="4.4" fill="#3a2a10"/>${bkDot(50, 62, 5, "#e8ff6a")}${bkDot(30, 30, 1.6, "#e8ff6a")}${bkDot(74, 24, 1.4, "#e8ff6a")}${bkDot(76, 76, 1.4, "#e8ff6a")}`;
TD_BOOK_EMBLEM.molsaurb = `<path d="${bkD("M14 30 L86 30 L86 70 L14 70 Z")}" fill="#8a5a3a" stroke="#c8d4b0" stroke-width="1"/><path d="${bkD("M14 50 L86 50 M50 30 L50 50 M32 50 L32 70 M68 50 L68 70")}" stroke="#3a2418" stroke-width="0.9" fill="none"/><path d="${bkD("M10 84 Q30 40 60 44 Q80 46 90 14")}" stroke="#7ac84e" stroke-width="1.6" fill="none"/>`;
TD_BOOK_EMBLEM.pellsofre = `<path d="${bkD("M50 12 L62 34 L58 84 L42 84 L38 34 Z")}" fill="#f2d23a" stroke="#ffe24a" stroke-width="1.2"/><path d="${bkD("M50 12 L50 84 M38 34 L50 46 L62 34")}" stroke="#fff6b0" stroke-width="1" fill="none"/>`;
TD_BOOK_EMBLEM.tortuga = `<path d="${bkD("M50 14 L80 30 L80 66 L50 84 L20 66 L20 30 Z")}" fill="#a8803a" stroke="#e0b860" stroke-width="1.2"/><path d="${bkD("M50 34 L64 42 L64 58 L50 66 L36 58 L36 42 Z")}" fill="#7a5a2a" stroke="#e0b860" stroke-width="1"/>
    <path d="${bkD("M50 14 L50 34 M80 30 L64 42 M80 66 L64 58 M50 84 L50 66 M20 66 L36 58 M20 30 L36 42")}" stroke="#e0b860" stroke-width="1"/>`;
const tdDruidBook = (front, skin = "base", suit = null) => { const L = suit?.look || TD_DRUID_LOOK[skin] || TD_DRUID_LOOK.base;
  return front.replace(/#5e1f38/g, L.book[0]).replace(/#7a2a4a/g, L.book[1]).replace(/#3a1426/g, L.book[2]).replace(/#ffc23f/g, L.trim)
    .replace(/<path d="M93\.3 127\.8[^>]*\/>/, suit?.emblem || TD_BOOK_EMBLEM[skin] || TD_BOOK_EMBLEM.base); };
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
const TD_SKIN_KIT = {}; // pells dels planetes nous amb el seu barret (ajolot) o la seua capa, diadema i llibre (granoteta): 18-glacera.js
const TD_AXO_SKINS = {
  leucistic: { body: "#fde6ee", body2: "#f6cddb", shade: "#f2c3d3", belly: "#fff6f9", line: "#2e1d26", gill: "#f59ab0", gillL: "#cf5a7c", mouth: "#e96a8e", tongue: "#f7a6c0" },
  // Pell bioluminescent (món 2): verd neó, com els ajolots que brillen amb llum ultraviolada; a més, una aura verda (CSS)
  // Pell de núvol (món 4): blanc i blau cel, amb borrallons de núvol per damunt (TD_AXO_WEAR.nuvol)
  nuvol:     { body: "#f6f9ff", body2: "#e2ecfe", shade: "#cfdcf8", belly: "#ffffff", line: "#1e2a44", gill: "#9fc8ff", gillL: "#5a8ad8", mouth: "#7aa0e0", tongue: "#bcd6ff" },
  // Pell de fumarola (l'Abisme, món 2): basalt negre amb esquerdes de lava lila (TD_AXO_WEAR.fumarola)
  fumarola:  { body: "#3e3846", body2: "#332e3a", shade: "#2a2530", belly: "#544a5e", line: "#f4ecff", gill: "#a98bff", gillL: "#6b4fd0", mouth: "#7a4bff", tongue: "#c8a8ff" },
  // Pell de router (reservada per a un planeta més tecnològic; ara no la dona cap artefacte): gris metall blavós,
  // branquies de leds verds, pistes de circuit pel cos (TD_AXO_WEAR.router) i el barret-router (HATS.router)
  // Pell abissal (l'Abisme, món 6): negre blavós com el fons, panxa fosca i branquies blau elèctric; els fotòfors, a TD_AXO_WEAR.abissal
  // (15/12) Pell de rètol de neó (la Metròpoli, món 5; la clau «fosfo» és la de la pell fosforescent d'abans): fosca com
  // la nit, amb els ulls i les branquies rosa neó; el tub de neó del contorn i el rètol, a TD_AXO_WEAR.pellfosfo
  fosfo:     { body: "#221a36", body2: "#1c162e", shade: "#140f22", belly: "#2e2446", line: "#ff6ae0", gill: "#ff4ad8", gillL: "#ffc0f4", mouth: "#0c0814", tongue: "#ff4ad8" },
  abissal:   { body: "#1a1e30", body2: "#141828", shade: "#0c0f1c", belly: "#2a3048", line: "#6a7aa8", gill: "#5ad8ff", gillL: "#2a6aa8", mouth: "#0a0c18", tongue: "#5ad8ff" },
  router:    { body: "#8a9ab0", body2: "#76869c", shade: "#647488", belly: "#d4dce8", line: "#0e1622", gill: "#7fff9a", gillL: "#20a050", mouth: "#3a5a7a", tongue: "#7fd1ff" },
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
    // amb l'antena de l'ermità al cap: barret de router (gris metall, cinta de leds i el senyal wifi en lloc d'estreles)
    router:    { d: "#1e242c", l: "#5a6878", c: "#36404c", band: "#1a2a20", star: "#7fff9a" },
    // pell abissal: negre blavós com el fons, cinta blau elèctric amb fotòfors i, a la punta, l'esquer d'un rap abissal
    abissal:   { d: "#0a0d1a", l: "#262c48", c: "#141828", band: "#1a3a6a", star: "#5ad8ff" },
    // (15/12) pell de rètol de neó: barret fosc amb la cinta de neó rosa i, en lloc d'estreles, figures de tub de neó
    fosfo:     { d: "#120e1c", l: "#2e2448", c: "#1c1630", band: "#ff4ad8", star: "#4af0ff" },
  };
  const hat = skin => { const H = HATS[skin] || HATS.leucistic;
    const deco = skin === "nuvol" ? [[-8, -24, 1], [20, -36, 0.7], [-30, -14, 0.6]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-12 4 C-16 4 -16 -3 -11 -3 C-11 -9 -3 -10 -1 -5 C1 -11 10 -11 11 -5 C16 -6 18 0 15 4 Z" fill="#fff" stroke="#c4d6f6" stroke-width="1.2"/></g>`).join("")
        + `<g transform="translate(64 -36)"><path d="M-9 4 C-12 4 -12 -2 -8 -2 C-8 -7 -1 -8 0 -4 C2 -8 9 -8 9 -3 C13 -3 13 4 9 4 Z" fill="#fff" stroke="#c4d6f6" stroke-width="1"/></g>`
      : skin === "fumarola" ? `<path d="M-30 -10 l8 -6 l-2 -8 l9 -5 M10 -40 l4 8 l-6 6 M30 -20 l-6 -6" stroke="#7a4bff" stroke-width="4" fill="none" opacity="0.5" stroke-linecap="round"/><path class="lv lv0" d="M-30 -10 l8 -6 l-2 -8 l9 -5 M10 -40 l4 8 l-6 6 M30 -20 l-6 -6" stroke="#d8c8ff" stroke-width="1.4" fill="none" stroke-linecap="round"/>
          <g class="lava">${[[64, -44, 0], [58, -54, 1], [68, -60, 2]].map(([x, y, i]) => `<circle class="fum f${i}" cx="${x}" cy="${y}" r="${5 - i}" fill="#8a7aa0" opacity="0.45"/>`).join("")}</g><circle cx="63" cy="-35" r="4" fill="#7a4bff"/><circle cx="63" cy="-35" r="2" fill="#d8c8ff"/>`
      : skin === "biolum" ? [[-8, -24, 3], [20, -32, 2], [-28, -13, 2], [24, -13, 1.6], [63, -35, 3.4]].map(([x, y, r], i) => `<g class="tw tw${i % 3}"><circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="${H.band}" opacity="0.25"/><circle cx="${x}" cy="${y}" r="${r}" fill="${H.star}"/></g>`).join("")
      : skin === "router" ? `${[-40, -28, -16, -4, 8, 20, 32, 44].map((x, i) => `<circle class="tw tw${i % 3}" cx="${x}" cy="-1.5" r="2" fill="${i % 3 === 1 ? "#7fd1ff" : i % 3 === 2 ? "#ffb347" : H.star}"/>`).join("")}
          <g transform="translate(-6 -22)" stroke="${H.star}" stroke-width="2.6" fill="none" stroke-linecap="round"><path d="M-12 -4 A16 16 0 0 1 12 -4" opacity="0.5"/><path d="M-7 1 A9 9 0 0 1 7 1" opacity="0.8"/><circle cx="0" cy="5" r="2" fill="${H.star}" stroke="none"/></g>
          <path d="M14 -40 l4 -3 M22 -36 l4 -2 M-30 -14 l-4 -2" stroke="#8a5a2a" stroke-width="2" stroke-linecap="round" opacity="0.7"/><circle cx="63" cy="-35" r="4.5" fill="#2a3240" stroke="${H.star}" stroke-width="1.6"/><circle class="tw tw0" cx="63" cy="-35" r="1.8" fill="${H.star}"/>`
      : skin === "abissal" ? `${[-40, -26, -12, 2, 16, 30, 44].map((x, i) => `<g class="tw tw${i % 3}"><circle cx="${x}" cy="-1.5" r="4" fill="${H.star}" opacity="0.25"/><circle cx="${x}" cy="-1.5" r="1.8" fill="${i % 2 ? "#b8f4ff" : H.star}"/></g>`).join("")}
          ${[[-8, -26, 2.2], [18, -34, 1.6], [-28, -14, 1.6], [26, -16, 1.3]].map(([x, y, r], i) => `<g class="tw tw${(i + 1) % 3}"><circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="${H.star}" opacity="0.18"/><circle cx="${x}" cy="${y}" r="${r}" fill="#b8f4ff"/></g>`).join("")}
          <path d="M63 -35 C70 -30 72 -20 68 -12" stroke="#262c48" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <g class="tw tw1"><circle cx="68" cy="-10" r="9" fill="${H.star}" opacity="0.22"/><circle cx="68" cy="-10" r="4.2" fill="${H.star}"/><circle cx="67" cy="-11.4" r="1.6" fill="#fff"/></g>`
      : skin === "fosfo" ? `${[[-8, -24, 7, H.star, 0], [63, -35, 5.5, H.band, 1]].map(([x, y, r, c, k]) => { const d = [0,1,2,3,4,5,6,7,8,9].map(i => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; return `${i ? "L" : "M"}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`; }).join(" ") + " Z";
            return `<path d="${d}" stroke="${c}" stroke-width="5" fill="none" opacity="0.25" stroke-linejoin="round"/><path class="nf n${k}" d="${d}" stroke="${c}" stroke-width="1.8" fill="none" stroke-linejoin="round"/>`; }).join("")}
          <path d="M20 -28 C16 -34 10 -30 14 -25 L20 -20 L26 -25 C30 -30 24 -34 20 -28 Z" stroke="${H.band}" stroke-width="1.6" fill="none" class="nf n2"/><circle cx="-30" cy="-13" r="1.6" fill="${H.star}"/><circle cx="26" cy="-12" r="1.3" fill="${H.band}"/>`
      : skin === "tunica" ? `<path d="M-14 -30 A9 9 0 1 0 -4 -18 A7 7 0 1 1 -14 -30 Z" fill="${H.star}"/>${STAR5(18, -32, 4, H.star)}${STAR5(-30, -12, 3, H.star)}${STAR5(26, -14, 2.6, "#fff")}${STAR5(63, -35, 6, H.star)}`
      : `${STAR5(-8, -24, 7, H.star)}<circle cx="20" cy="-32" r="1.8" fill="${H.star}"/><circle cx="-28" cy="-13" r="1.6" fill="${H.star}"/><circle cx="24" cy="-13" r="1.3" fill="#fff"/>${STAR5(63, -35, 5.5, H.star)}`;
    return `<ellipse cx="0" cy="3" rx="72" ry="13" fill="${H.d}"/><path d="M-66 5 A66 10 0 0 0 66 5" stroke="${H.l}" stroke-width="2" fill="none" opacity="0.7"/>
    <path d="M-52 3 C-51 -16 -38 -38 -8 -46 C10 -51 28 -46 40 -38 C47 -33 56 -31 62 -35 C60 -25 50 -21 41 -23 C46 -15 51 -6 52 3 A52 9 0 0 1 -52 3 Z" fill="${H.c}"/>
    <path d="M-52 3 C-51 -16 -38 -38 -8 -46 C-24 -35 -33 -18 -33 3 L-33 10 A52 9 0 0 1 -52 3 Z" fill="${H.l}"/>
    <path d="M-51 -6 A51 9 0 0 0 51 -6 L52 3 A52 9 0 0 1 -52 3 Z" fill="${H.band}"/>${deco}`; };
  let HAT = hat("leucistic");
  const cache = {};
  return (skin = "leucistic", hatK) => cache[skin + "|" + (hatK || "")] ||= (pal => { P = pal; HAT = (typeof TD_SUIT_ART !== "undefined" && TD_SUIT_ART[hatK]?.hat) || TD_SKIN_KIT[hatK || skin]?.hat || hat(hatK || skin); return `<defs>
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
  // la pell abissal: fotòfors (punts de llum blava i cian) en fileres pel cos i el cap, que parpellegen (.tw)
  abissal: { front: () => `<g class="fotofors">${[[60, 52], [72, 46], [84, 44], [108, 44], [120, 46], [132, 52], [44, 80], [148, 80], [62, 118], [72, 124], [120, 124], [130, 118], [86, 132], [106, 132], [96, 24]]
      .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 4 ? 2.2 : 3}" fill="${i % 3 ? "#5ad8ff" : "#bff8ff"}" opacity="0.25"/><circle class="tw tw${i % 3}" cx="${x}" cy="${y}" r="${i % 4 ? 1.3 : 1.8}" fill="${i % 3 ? "#5ad8ff" : "#e8fbff"}"/>`).join("")}</g>` },
  // les branquies de termoclina (món 4; a %BACK%, entre les branquies i el cap, perquè el cap les tape on toca): a cada branquia, filaments que ondulen com la marea, de colors de temperatura
  // (taronja calent dalt, groc, blau fred baix) i, al mig, la línia de la termoclina que puja i baixa (.thermo)
  antena: { back: () => { const FAN = "M0 -16 C-2 -22 4 -28 10 -26 C14 -30 22 -28 22 -21 C28 -20 31 -12 26 -7 C32 -3 31 6 25 8 C29 13 26 21 19 20 C17 27 8 28 5 22 C0 24 -2 20 0 16 Z";
    // cada branquia, pintada de dalt a baix amb els colors de la temperatura (degradat), les línies de les capes d'aigua i
    // la termoclina (línia blanca de punts) que puja i baixa
    const side = (x, y, flip) => `<g transform="translate(${x} ${y}) ${flip ? "scale(-1 1)" : ""} rotate(-4)">
      <path d="${FAN}" fill="url(#tc-grad)"/>
      <path d="M3 -12 Q14 -16 24 -14 M5 -2 Q16 -3 28 -2 M4 9 Q14 12 24 14" stroke="#ffffff" stroke-width="1.1" fill="none" opacity="0.45" stroke-linecap="round"/>
      <g class="thermo"><path d="M1 0 Q8 -3 15 0 Q22 3 29 0" stroke="#fff" stroke-width="1.8" fill="none" stroke-dasharray="3 2.4" stroke-linecap="round"/></g>
      ${[[14, -20, 0], [22, 4, 1], [10, 16, 2]].map(([a, b, k]) => `<circle class="bub b${k}" cx="${a}" cy="${b}" r="1.6" fill="none" stroke="#fff" stroke-width="0.8" opacity="0.8"/>`).join("")}</g>`;
    return `<defs><linearGradient id="tc-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a3a"/><stop offset="0.35" stop-color="#ffc24a"/><stop offset="0.55" stop-color="#9fe4ff"/><stop offset="1" stop-color="#2a6aff"/></linearGradient></defs>
      <g class="termoclina">${side(40, 66, true)}${side(152, 66, false)}</g>`; } },
  // la càmera tèrmica (món 5): l'ajolot la sosté a l'altura de sempre, sense estirar el braç, amb la pota de davant esquerra; a la pantalla, una silueta
  // en colors de calor (blau fred, groc, roig) i el punt de mira; la llumeta de gravar parpelleja
  camera: { hides: ["foot-l"], front: () => `<g class="camera">
      <g transform="translate(24 106) rotate(-6)"><rect x="-22" y="-16" width="44" height="32" rx="5" fill="#2a2e36" stroke="#14161a" stroke-width="2"/>
        <rect x="-18" y="-12" width="28" height="24" rx="2" fill="url(#cam-heat)"/>
        <path d="M-7 8 C-9 0 -6 -6 -4 -7 C-2 -9 2 -9 3 -6 C6 -4 6 2 4 8 Z" fill="#ff3a2a" opacity="0.85"/><circle cx="-1" cy="-3" r="3" fill="#ffe27a"/>
        <path d="M-4 0 h6 M-1 -3 v6" stroke="#fff" stroke-width="0.9" opacity="0.8"/>
        <rect x="12" y="-12" width="7" height="24" rx="2" fill="#1a1c22"/><circle cx="15.5" cy="-6" r="2" class="tw tw0" fill="#ff3a2a"/><circle cx="15.5" cy="2" r="1.6" fill="#5a6070"/><circle cx="15.5" cy="8" r="1.6" fill="#5a6070"/>
        <rect x="-10" y="16" width="10" height="8" rx="2" fill="#2a2e36" stroke="#14161a" stroke-width="1.4"/></g>
      <defs><linearGradient id="cam-heat" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#2a3aff"/><stop offset="0.45" stop-color="#5ad8ff"/><stop offset="0.7" stop-color="#ffd27a"/><stop offset="1" stop-color="#ff6a3a"/></linearGradient></defs></g>
      <ellipse cx="40" cy="120" rx="11" ry="9" fill="${TD_AXO_SKINS.leucistic.body}"/>` },
  // la llanterna del rap: una canya fosca que l'ajolot sosté amb la pota de davant esquerra (alçada) i, a la punta,
  // l'esquer del rap, una bombeta que brilla i fa pampallugues
  // l'antena de l'ermità (món 4): una antena de router rovellada clavada al cap, amb el llum de dalt que parpelleja i un
  // cranc ermità menut (amb el seu routeret per closca) enfilat a mitja altura
  // (reservat, amb la pell de router: TD_AXO_SKINS.router) pistes de circuit i l'antena de l'ermità al barret
  router: { front: () => `<g class="circuit">${["M66 58 L74 50 H86", "M126 58 L118 50 H106", "M40 86 H50 L56 80", "M152 86 H142 L136 80", "M62 132 V124 L70 118", "M130 132 V124 L122 118"]
      .map(d => `<path d="${d}" stroke="#3a4c62" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/><path d="${d}" stroke="#c8e4ff" stroke-width="0.9" fill="none" opacity="0.6"/>`).join("")}
      ${[[86, 50, 0], [106, 50, 1], [56, 80, 2], [136, 80, 0], [70, 118, 1], [122, 118, 2], [66, 58, 2], [126, 58, 0]].map(([x, y, i]) => `<circle class="tw tw${i}" cx="${x}" cy="${y}" r="3.2" fill="${["#7fff9a", "#7fd1ff", "#ffb347"][i]}" stroke="#0e1622" stroke-width="0.8"/>`).join("")}</g>
      <g class="antena" transform="translate(116 22) scale(1.45) translate(-122 -30)"><path d="M122 30 L134 -8" stroke="#5a5048" stroke-width="3.6" stroke-linecap="round"/><path d="M122.6 30 L134.4 -6" stroke="#aab3c0" stroke-width="1.2" stroke-linecap="round"/>
      <ellipse cx="121" cy="31" rx="7" ry="3" fill="#3a3028" stroke="#2a2018" stroke-width="1"/>${[[126, 18], [130, 6]].map(([x, y]) => `<path d="M${x - 4} ${y + 1} h8" stroke="#8a5a2a" stroke-width="1.6" stroke-linecap="round"/>`).join("")}
      <circle class="tw tw0" cx="134.5" cy="-9" r="3" fill="#7fff9a"/><circle cx="134.5" cy="-9" r="7" fill="#7fff9a" opacity="0.2"/>
      <g transform="translate(131 14)"><rect x="-1" y="-6" width="11" height="8" rx="2" fill="#2a3240" stroke="#7fd1ff" stroke-width="1"/><circle cx="3" cy="-2" r="1" fill="#7fff9a"/><circle cx="7" cy="-2" r="1" fill="#7fd1ff"/>
        <path d="M-1 0 C-5 1 -6 -2 -4 -4 M0 2 l-3 4 M4 2 l-1 4 M8 2 l1 4" stroke="#e8705a" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="-4" cy="-4" r="1" fill="#0a1220"/></g></g>` },
  llumrap: { hides: ["foot-l"], front: () => `<g class="llanterna"><path d="M40 120 Q30 86 22 56 Q16 36 2 26" stroke="#2a2030" stroke-width="4.4" fill="none" stroke-linecap="round"/>
      <path d="M39 114 Q30 86 23 60" stroke="#5a4a6a" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M2 26 Q-6 28 -6 38" stroke="#2a2030" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <g class="esquer"><circle cx="-6" cy="46" r="16" fill="#5ff0ff" opacity="0.18"/><circle cx="-6" cy="46" r="9" fill="#bff8ff" opacity="0.35"/>
        <path d="M-6 38 C0 38 2 46 -2 50 C-4 52 -8 52 -10 50 C-14 46 -12 38 -6 38 Z" fill="#e8ffff" stroke="#5ff0ff" stroke-width="1.6"/><circle cx="-8" cy="43" r="1.6" fill="#fff"/>
        ${[-1, 0, 1].map(k => `<path d="M${-6 + k * 3} 51 q${k * 2} 5 ${k * 1} 8" stroke="#bff8ff" stroke-width="1" fill="none"/>`).join("")}</g></g>
      <ellipse cx="40" cy="120" rx="11" ry="9" fill="${TD_AXO_SKINS.leucistic.body}"/>` },
});
// ---- la Metròpoli (món 1): l'antena de conill, dues varetes d'antena de televisor clavades a les branquies, amb una
// boleta a cada punta (la llumeta de dalt s'encén i s'apaga)
Object.assign(TD_AXO_WEAR, {
  // l'imant de nevera (món 4): l'imant de ferradura roig amb les puntes de plata, a la mà, amb cargolets enganxats
  imant: { hides: ["foot-l"], front: `<g class="imant"><g transform="translate(24 106) rotate(-10)"><path d="M-14 -16 V2 Q-14 16 0 16 Q14 16 14 2 V-16 H6 V2 Q6 8 0 8 Q-6 8 -6 2 V-16 Z" fill="#c03a2a" stroke="#6a1a12" stroke-width="1.6"/>
      <rect x="-14" y="-22" width="8" height="7" fill="#cfd6e0" stroke="#5a6270" stroke-width="1"/><rect x="6" y="-22" width="8" height="7" fill="#cfd6e0" stroke="#5a6270" stroke-width="1"/>
      <path d="M-10 -26 l-2 -5 M10 -26 l3 -4" stroke="#8a93a2" stroke-width="2" stroke-linecap="round"/></g></g>` },
  // les branquies de LED (món 3): tires de llum de colors enrotllades a les branquies, que canvien de color
  branquiesled: { front: `<g class="branquiesled">${[[30, 52, -1], [162, 52, 1]].map(([x, y, s]) => [0, 1, 2].map(k => `<path d="M${x} ${y + k * 10 - 10} q${s * -14} -4 ${s * -22} ${-6 + k * 4}" stroke="${["#ff5ab0", "#4ad8ff", "#ffd23f"][k]}" stroke-width="3.4" fill="none" stroke-linecap="round" class="led l${k}"/>`).join("")).join("")}</g>` },
  // el timbre de bici (món 2): la campaneta platejada a la mà, amb la paleta
  timbre: { hides: ["foot-l"], front: `<g class="timbre"><g transform="translate(24 106)"><rect x="-4" y="6" width="8" height="12" rx="2" fill="#2a2e36"/>
      <path d="M-15 6 Q-15 -14 0 -14 Q15 -14 15 6 Z" fill="#cfd6e0" stroke="#5a6270" stroke-width="1.8"/><path d="M-9 -4 Q0 -10 7 -6" stroke="#fff" stroke-width="2" fill="none" opacity="0.8"/>
      <circle cx="0" cy="-15" r="2.6" fill="#8a93a2"/><path d="M14 2 L24 -4" stroke="#8a93a2" stroke-width="3" stroke-linecap="round"/></g></g>` },
  antenaconill: { front: `<g class="antenaconill">${[[30, 52, 10, 8], [162, 52, 182, 8]].map(([x, y, x2, y2], i) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#3a3f48" stroke="#14161a" stroke-width="1.4"/>
      <path d="M${x} ${y} L${x2} ${y2}" stroke="#8a93a2" stroke-width="3" stroke-linecap="round"/><path d="M${x} ${y} L${x2} ${y2}" stroke="#d8dde6" stroke-width="1" stroke-linecap="round"/>
      <circle cx="${x2}" cy="${y2}" r="4.4" fill="#cfd6e0" stroke="#5a6270" stroke-width="1.2"/><circle class="ac ac${i}" cx="${x2}" cy="${y2}" r="7" fill="#4ad8ff" opacity="0.4"/>`).join("")}</g>` },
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
  // la corona de sofre (món 5 de la granoteta): cristalls grocs de sofre (prismes punxeguts) clavats a la diadema, que
  // brillen a fosques (.sofre-c) i un fumet groguenc
  sofre: { front: (() => { const cr = (x, y, h, r, k) => `<g transform="translate(${x} ${y}) rotate(${r})"><path class="sofre-c c${k % 3}" d="M-5 0 L-4 ${-h * 0.7} L0 ${-h} L4 ${-h * 0.7} L5 0 Z" fill="#f2d23a" stroke="#a08010" stroke-width="1"/>
      <path d="M0 ${-h} L0 0 M-4 ${-h * 0.7} L0 ${-h * 0.45}" stroke="#fff6b0" stroke-width="0.9" opacity="0.8"/></g>`;
    return `<g class="sofre"><circle cx="70" cy="26" r="30" fill="#ffe24a" opacity="0.08"/>${cr(46, 40, 14, -30, 0)}${cr(56, 34, 18, -16, 1)}${cr(64, 31, 22, -5, 2)}${cr(72, 30, 26, 2, 0)}${cr(80, 31, 22, 8, 1)}${cr(88, 34, 18, 18, 2)}${cr(96, 40, 14, 30, 0)}
      ${[[60, 38], [76, 37], [92, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff6b0"/>`).join("")}</g>`; })() },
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
// ---- la Metròpoli (món 1): la corona de cables reciclats, cables de colors trenats en arc, tres clavilles dretes i una
// bombeta menuda al davant
Object.assign(TD_ARTIFACT_WEAR, {
  // el bastó de ferralla reciclada (món 4): un tub gris amb cargols, una clau anglesa lligada, un engranatge dalt i una
  // flor que hi ha crescut
  bastoferralla: { front: `<g class="bastoferralla"><path d="M104 158 L106 66" stroke="#6a6e76" stroke-width="6" stroke-linecap="round"/><path d="M104 158 L106 66" stroke="#9aa0aa" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
      ${[140, 116, 92].map(y => `<rect x="${(100.5 + (158 - y) * 0.022).toFixed(1)}" y="${y}" width="9" height="5" rx="1.5" fill="#a8532a" stroke="#5a2a10" stroke-width="0.8"/>`).join("")}
      <path d="M98 126 L113 104 M95 128 a4 4 0 1 0 6 -2 M110 100 l6 -2 l-2 6" stroke="#cfd6e0" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <g transform="translate(106 60)"><circle r="10" fill="none" stroke="#b8b03a" stroke-width="4" stroke-dasharray="4 3"/><circle r="4" fill="#5a5420"/>
        ${[0, 72, 144, 216, 288].map(a => `<ellipse rx="2.4" ry="4.4" transform="rotate(${a}) translate(0 -4.6)" fill="#ff9ad8"/>`).join("")}<circle r="2" fill="#ffd23f"/></g></g>` },
  // el pal de selfie florit (món 3): el pal a la mà dreta, amb heura enrotllada i una flor rosa on anava el mòbil
  palselfie: { front: `<g class="palselfie"><path d="M104 158 L106 70" stroke="#8a93a2" stroke-width="4" stroke-linecap="round"/>
      <path d="M105 150 Q98 140 106 130 Q113 120 105 110 Q98 100 106 90 Q112 82 106 74" stroke="#3fdc8a" stroke-width="2.4" fill="none"/>
      ${[[101, 136], [110, 116], [101, 98], [110, 84]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.6" ry="2.2" fill="#3fdc8a"/>`).join("")}
      <g transform="translate(106 62)">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse rx="4" ry="8" transform="rotate(${a}) translate(0 -8)" fill="#ff9ad8"/>`).join("")}<circle r="5" fill="#ffd23f"/></g></g>` },
  // el casc de bici amb flors (món 2): un casc verd amb ranures, margarides enganxades i la llumeta roja de darrere
  cascflors: { front: `<g class="cascflors"><path d="M36 46 Q38 16 70 14 Q102 16 104 46 Z" fill="#3fdc8a" stroke="#1a6a3a" stroke-width="2"/>
      <path d="M52 22 Q56 34 54 44 M70 16 V44 M88 22 Q84 34 86 44" stroke="#1a6a3a" stroke-width="3" fill="none"/>
      ${[[46, 32], [78, 26], [96, 38]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="2.4" ry="4.6" transform="rotate(${a}) translate(0 -4)" fill="#fff"/>`).join("")}<circle r="2.6" fill="#ffd23f"/></g>`).join("")}
      <circle class="cl" cx="103" cy="40" r="3" fill="#ff3a2a"/></g>` },
  coronacables: { front: (() => { const arc = (c, dy) => `<path d="M40 ${44 + dy} Q70 ${18 + dy} 100 ${44 + dy}" stroke="${c}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
    const plug = (x, y, r, c) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-3.5" y="-10" width="7" height="9" rx="1.5" fill="${c}" stroke="#2a2e36" stroke-width="0.9"/><path d="M-1.6 -10 v-4 M1.6 -10 v-4" stroke="#d8c070" stroke-width="1.2"/></g>`;
    return `<g class="coronacables">${arc("#e0514a", 0)}${arc("#ffd23f", 3)}${arc("#4ab8ff", 6)}
      ${[46, 56, 66, 76, 86, 94].map((x, i) => `<path d="M${x} ${(44 - (1 - ((x - 70) / 30) ** 2) * 13 + 1).toFixed(1)} v4" stroke="#2a2e36" stroke-width="1" opacity="0.6"/>`).join("")}
      ${plug(52, 36, -30, "#3fdc8a")}${plug(88, 36, 30, "#c58cff")}${plug(70, 30, 0, "#ff8a3a")}
      <g class="bombeta"><circle cx="70" cy="35" r="8" fill="#ffe27a" opacity="0.3"/><circle cx="70" cy="35" r="4.6" fill="#fff6c0" stroke="#c8963a" stroke-width="1"/><rect x="67.6" y="38.6" width="4.8" height="3" rx="0.8" fill="#8a93a2"/></g></g>`; })() },
});
// Pells de la granoteta: color original → nou (cos, potes, panxa, somriure)
const TD_FROG_SKINS = { setes: { "#6cc96a": "#cf4a34", "#4fa64d": "#a3342a", "#d4f5b5": "#f6e6c8", "#2c5e2c": "#5a1a10" },
  molsa: { "#6cc96a": "#5a8a34", "#4fa64d": "#3f6a24", "#d4f5b5": "#cfe4a0", "#2c5e2c": "#1f3a12" }, // pell de molsa (món 5 del bosc)
  nacre: { "#6cc96a": "#e6e0f2", "#4fa64d": "#c4bcdc", "#d4f5b5": "#fffaff", "#2c5e2c": "#5a4a7a" }, // pell de nàcar (l'Abisme, món 2)
  pellsofre: { "#6cc96a": "#e8c830", "#4fa64d": "#c8a818", "#d4f5b5": "#fff4b0", "#2c5e2c": "#5a4a08" }, // pell de sofre (l'Abisme, món 6)
  tortuga: { "#6cc96a": "#8ab05a", "#4fa64d": "#6a8a3e", "#d4f5b5": "#f0e4b0", "#2c5e2c": "#2a3a18" }, // closca de tortuga (l'Abisme, món 4): pell de tortuga marina
  cuquesllum: { "#6cc96a": "#3a6a4a", "#4fa64d": "#2a5038", "#d4f5b5": "#d8ffa8", "#2c5e2c": "#14281c" }, // (14/12) pell de cuques de llum (la Metròpoli, món 5)
  molsaurb: { "#6cc96a": "#8a948a", "#4fa64d": "#6a7468", "#d4f5b5": "#c8d4b0", "#2c5e2c": "#2a3028" } }; // (14/12) pell de molsa urbana (la Metròpoli, món 6): gris d'asfalt // closca de tortuga (l'Abisme, món 4): pell de tortuga marina

// Estudiant amb els artefactes posats. attrs: atributs extra de l'<svg> (posició i mida dins d'un altre SVG)
let tdAxoUid = 0;
const TD_AXO_HATS = [];
TD_AXO_WEAR.pellcircuit = TD_AXO_WEAR.router; // (14/12) la pell de circuit del Nucli: la pell de router reservada (pistes de circuit) // caps que canvien el barret de l'ajolot (tdAxoSvg: HATS; les pells ja el canvien soles)
// Cada dibuix de l'estudiant porta els seus id (degradats, retalls) amb un sufix propi: si n'hi ha diversos a la pàgina
// i el primer està amagat (la sala, la vitrina…), els altres perdien el degradat (la pantalla de la càmera, les branquies)
let tdDibuixUid = 0;
// Un dibuix amb id propis (retalls, degradats), amb un sufix nou cada vegada. Si no, hi ha dos dibuixos amb el mateix id i, quan el primer és en una
// pantalla amagada, el navegador perd el retall: l'Iceberg eixia quadrat al combat (Marc, 28/12)
function tdIdsUnics(svg) {
  if (!svg.includes(' id="')) return svg;
  const ids = [...new Set([...svg.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))], k = `-s${++tdDibuixUid}`;
  return ids.reduce((out, id) => out.split(`id="${id}"`).join(`id="${id}${k}"`).split(`url(#${id})`).join(`url(#${id}${k})`).split(`href="#${id}"`).join(`href="#${id}${k}"`), svg);
}
function tdStudentSvg(equipped = [], attrs = "", force = null) { return tdIdsUnics(tdStudentSvg0(equipped, attrs, force)); }
function tdStudentSvg0(equipped = [], attrs = "", force = null) { // force: un vestit concret (per a ensenyar-lo)
  const druid = typeof tdRoom !== "undefined" && tdBase(tdRoom) === "forestal"; // al bosc, l'Alba (granoteta druida)
  // (22/12) amb un vestit posat (16-vestits.js), la pell i el que es porta al cap no es veuen: només el vestit i la mà
  let suit = force, capTriat = false; if (typeof tdSuitOn === "function" && typeof td !== "undefined" && td && equipped === td.equipped) { const [L, v, c] = tdLook(); equipped = L; suit = force || v; capTriat = c && !force; } // (el que es veu: l'armari d'aparença, state.js)
  // (30/12) «m:id»: la peça, de metall (38-metalls.js); el metall va damunt del seu dibuix
  const metall = new Set(equipped.filter(id => id.startsWith("m:")).map(id => id.slice(2))); if (metall.size) equipped = equipped.map(id => id.replace(/^m:/, ""));
  const ferro = id => metall.has(id) && typeof TD_METALLS !== "undefined" && TD_METALLS[id]?.svg || "";
  const S = suit && TD_SUIT_ART[suit], SX = suit && tdSuitFx(suit); // (SX: els efectes, només per Nadal)
  if (S) equipped = equipped.filter(id => TD_ARTIFACTS[id]?.slot !== "pell" && (capTriat || TD_ARTIFACTS[id]?.slot !== "cap"));
  if (!druid) { // a Informàtica, en Marc (ajolot)
    // el que va a la pell (la túnica) es pinta primer: el bastó o l'orbe i la mà queden per damunt
    const w = [...equipped].sort((a, b) => (TD_ARTIFACTS[b]?.slot === "pell") - (TD_ARTIFACTS[a]?.slot === "pell")).flatMap(id => [TD_AXO_WEAR[id], ferro(id) && { front: ferro(id) }]).filter(Boolean), skin = equipped.map(id => TD_ARTIFACTS[id]?.skin).find(Boolean);
    const part = x => typeof x === "function" ? x() : x || "";
    if (S) w.unshift(S);
    const hatK = S ? suit : equipped.find(id => TD_AXO_HATS.includes(id)); // (un cap que canvia el barret)
    let art = tdAxoSvg(skin, hatK).replace("%BACK%", w.map(x => part(x.back)).join("")).replace("%FRONT%", w.map(x => part(x.front)).join(""));
    for (const cls of w.flatMap(x => x.hides || [])) art = art.replace(new RegExp(`<path class="${cls}"[^>]*/>`, "g"), "");
    if (w.some(x => x.noGills)) art = art.replace(/<g class="branquies">[\s\S]*?<\/g><\/g>/, ""); // (15/12) les branquies de cables o de pantalla en fan les veus
    // les peces pintades amb el color de l'ajolot (la mà que agafa el bastó) agafen el de la pell que porta
    if (skin && TD_AXO_SKINS[skin]) for (const k of ["body", "body2", "shade"]) art = art.split(TD_AXO_SKINS.leucistic[k]).join(TD_AXO_SKINS[skin][k]);
    // ids únics per dibuix: si n'hi ha dos a la pàgina (la sala, amagada, i el combat), el retall de la boca no es perd
    const uid = `a${++tdAxoUid}`;
    art = art.replace(/(id="|url\(#)axo-/g, `$1${uid}-axo-`);
    return `<svg viewBox="2 -32 196 196" preserveAspectRatio="xMidYMax meet" class="td-student-svg axolot${skin ? ` skin-${skin}` : ""}" aria-label="Estudiant (ajolot)" overflow="visible" ${attrs}>${SX ? `<g class="sfx">${SX.back}</g>${art}<g class="sfx">${SX.front}</g>` : art}</svg>`;
  }
  const w = [...equipped].sort((a, b) => (TD_ARTIFACTS[a]?.slot === "ma") - (TD_ARTIFACTS[b]?.slot === "ma")).map(id => TD_ARTIFACT_WEAR[id] || ferro(id) ? { ...TD_ARTIFACT_WEAR[id], id } : null).filter(Boolean); // (el de la mà, damunt de tot)
  const skin = S?.skin || equipped.map(id => TD_FROG_SKINS[id]).find(Boolean) || {}; // pell: canvia els colors de la granoteta
  const paint = str => Object.entries(skin).reduce((t, [a, b]) => t.split(a).join(b), str);
  const skinId = equipped.find(id => TD_FROG_SKINS[id]) || "base", K = TD_SKIN_KIT[skinId]; // (la pell també canvia la diadema i el llibre)
  const front = paint(tdDruidBook(TD_STUDENT_FRONT, skinId, S || K));
  const pinta = L => L.map(x => paint(x.front || "") + ferro(x.id)).join(""), slot = x => TD_ARTIFACTS[x.id]?.slot, pell = [...metall].find(id => TD_ARTIFACTS[id]?.slot === "pell" && equipped.includes(id));
  const FX = S || TD_FROG_SKIN_FX[skinId] || {}; // (15/12) la pell: detall i efectes (cuques de llum que volen, molsa que creix)
  // (amb la pell de metall: la pell, el del cap i, damunt, el de la mà. Si al cap hi ha una altra cosa, el casc de la pell no ix)
  const davant = !pell ? pinta(w) + (FX.over || "") : pinta(w.filter(x => slot(x) === "pell").map(x => ({ front: x.front }))) + (FX.over || "") + (w.some(x => slot(x) === "cap") ? ferro(pell).replace(/<g class="mt-cap">/g, '<g display="none">') : ferro(pell)) + pinta(w.filter(x => slot(x) !== "pell"));
  return `<svg viewBox="-4 -12 152 160" class="td-student-svg druid" aria-label="Estudiant (granoteta)" overflow="visible" ${attrs}>${SX ? `<g class="sfx">${SX.back}</g>` : ""}${S ? S.back : K?.back || tdDruidBack(skinId)}${paint(TD_STUDENT_BACK)}${FX.body || ""}
    ${w.map(x => x.back || "").join("")}${S && !capTriat ? S.hat : w.some(x => x.noHat) ? "" : K?.hat || tdDruidHat(skinId)}${w.flatMap(x => x.hides || []).reduce((f, cls) => f.replace(new RegExp(`<ellipse class="${cls}"[^>]*/>`), ""), front)}${davant}${SX ? `<g class="sfx">${SX.front}</g>` : ""}</svg>`;
}
// ---- (15/12) la Metròpoli, peces noves de l'ajolot (en Marc va triar les idees): branquies de cables i de pantalla, l'esprai
// de grafiti i el comandament de la tele a la pota, i la pell de rètol de neó. Les de la pota l'alcen i l'agafen de veritat:
// el braç i el palmell (el cercle) van darrere de l'objecte (tdAxoPaw; el color, el de la pell que porta)
const tdAxoPaw = (x, y) => ({ back: `<ellipse cx="${x + 4}" cy="${y + 4}" rx="11" ry="9" fill="${TD_AXO_SKINS.leucistic.body}"/>`, front: "" }); // (15/12) sense braç: el cerclet de la pota, darrere de l'objecte
Object.assign(TD_AXO_WEAR, {
  // Branquies de cables (Televisor, món 1): a cada costat, tres cables de colors que fan de ventall, amb una clavilla a cada
  // punta (jack, USB i endoll), que espurnegen per torns
  antenaconill: { noGills: true, back: (() => {
    const plug = [ // (cap a +x)
      `<rect x="-1" y="-4" width="10" height="8" rx="2" fill="#2a2e36"/><rect x="9" y="-2.2" width="9" height="4.4" fill="#d8dde6"/><path d="M13 -2.2 v4.4 M16 -2.2 v4.4" stroke="#5a6270" stroke-width="0.9"/><circle cx="19" r="2.3" fill="#d8dde6"/>`,
      `<rect x="-1" y="-5" width="10" height="10" rx="2" fill="#2a2e36"/><rect x="9" y="-4" width="11" height="8" fill="#d8dde6" stroke="#5a6270" stroke-width="0.8"/><rect x="12.5" y="-2.2" width="2.4" height="1.8" fill="#5a6270"/><rect x="16" y="-2.2" width="2.4" height="1.8" fill="#5a6270"/>`,
      `<rect x="-1" y="-6.5" width="11" height="13" rx="3.5" fill="#f2f2f2" stroke="#8a93a2" stroke-width="1"/><path d="M10 -3 h7 M10 3 h7" stroke="#d8dde6" stroke-width="2.4" stroke-linecap="round"/><path d="M2 -3 v6" stroke="#c4c9d2" stroke-width="1"/>`];
    const side = (sx, cols) => [[48, 56, 22, 30], [46, 66, 14, 62], [48, 76, 22, 96]].map(([x0, y0, x1, y1], k) => {
      const X0 = sx < 0 ? x0 : 192 - x0, X1 = sx < 0 ? x1 : 192 - x1, cx = (X0 + X1) / 2, cy = (y0 + y1) / 2 + (k - 1) * 6 - 6;
      const a = Math.atan2(y1 - cy, X1 - cx) * 180 / Math.PI, d = `M${X0} ${y0} Q${cx} ${cy} ${X1} ${y1}`;
      return `<path d="${d}" stroke="#14161a" stroke-width="8.5" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${cols[k]}" stroke-width="6.4" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#fff" stroke-width="1.2" fill="none" opacity="0.35" transform="translate(0 -1.4)"/>
        <g transform="translate(${X1} ${y1}) rotate(${a.toFixed(0)})">${plug[k]}<g class="spk s${(k + (sx > 0 ? 1 : 0)) % 3}" transform="translate(22 0)"><path d="M0 0 l4 -4 l-1 3 l5 -2 M0 0 l5 2 l-2 1 l5 3" stroke="#ffe14a" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle r="4" fill="#ffe14a" opacity="0.35"/></g></g>`; }).join("");
    return `<g class="cables">${side(-1, ["#ff4a6a", "#ffd23f", "#4ad8ff"])}${side(1, ["#7fff9a", "#c58cff", "#ff9a3a"])}</g>`; })() },
  // Branquies de pantalla (Influencer, món 3): tres tires de píxels LED a cada costat, on passen cors i «m'agrada»
  branquiesled: { noGills: true, back: (() => {
    const HEART = [".X.X.", "XXXXX", "XXXXX", ".XXX.", "..X.."], LIKE = ["..X..", ".XX..", "XXXXX", "XXXXX", "XXXX."];
    const px = (P, ox, c) => P.map((r, j) => [...r].map((q, i) => q === "X" ? `<rect x="${(ox + i * 1.7).toFixed(1)}" y="${(-4.2 + j * 1.7).toFixed(1)}" width="1.5" height="1.5" fill="${c}"/>` : "").join("")).join("");
    const strip = (k, f) => `<g transform="translate(0 ${(k - 1) * 13}) rotate(${[-22, 0, 22][k]})"><rect x="-4" y="-6.5" width="40" height="13" rx="4" fill="#0c0f16" stroke="#3a4050" stroke-width="1.4"/>
      <rect x="-4" y="-6.5" width="40" height="13" rx="4" fill="none" stroke="${["#ff4ad8", "#4af0ff", "#ffd23f"][k]}" stroke-width="3" opacity="0.3" class="led l${k}"/>
      <g clip-path="url(#scr-clip)"><g class="scr c${k}">${[0, 1, 2, 3, 4, 5].map(n => px(n % 2 ? LIKE : HEART, n * 12, n % 2 ? "#4af0ff" : ["#ff4a8a", "#ff4ad8", "#ffd23f"][(n / 2 + k) % 3 | 0])).join("")}</g></g>
      <path d="M-2 -3 H34 M-2 0 H34 M-2 3 H34" stroke="#0c0f16" stroke-width="0.4" opacity="0.6"/></g>`;
    return `<defs><clipPath id="scr-clip"><rect x="-1" y="-5" width="35" height="10" rx="3"/></clipPath></defs><g class="pantalla">
      <g transform="translate(48 66) scale(-1 1)">${[0, 1, 2].map(k => strip(k)).join("")}</g><g transform="translate(144 66)">${[0, 1, 2].map(k => strip(k)).join("")}</g></g>`; })() },
  // Esprai de grafiti neó (Repartidor, món 2): la llauna negra amb la franja rosa que regalima, a la pota; de la boquilla
  // ix un núvol de pintura rosa i cian
  timbre: { hides: ["foot-l"], front: (() => { const P = tdAxoPaw(30, 112);
    return `<g class="esprai">${P.back}<g transform="translate(30 112) rotate(-10)">
      <rect x="-8.5" y="-28" width="17" height="42" rx="3.5" fill="#1c1a26" stroke="#0a0a10" stroke-width="1.4"/>
      <path d="M-8.5 -17 H8.5 V-6 H-8.5 Z" fill="#ff4ad8"/><path d="M-5 -6 q0 6 1.6 8 q1.6 -2 0.8 -8 Z M2 -6 q0 4 1.2 5 q1.2 -1 0.6 -5 Z" fill="#ff4ad8"/>
      <path d="M-3 -14 l1.4 3 l3 0.4 l-2.2 2 l0.6 3 l-2.8 -1.4 l-2.8 1.4 l0.6 -3 l-2.2 -2 l3 -0.4 Z" fill="#4af0ff" transform="translate(3 0)"/>
      <path d="M5 -24 V10" stroke="#fff" stroke-width="2" opacity="0.2" stroke-linecap="round"/>
      <path d="M-8.5 -28 Q0 -37 8.5 -28 Z" fill="#cfd6e0" stroke="#5a6270" stroke-width="1"/><rect x="-3.4" y="-38" width="6.8" height="5.4" rx="1.2" fill="#2a2e36"/><circle cx="-3.4" cy="-35.6" r="1.1" fill="#ff4ad8"/></g>
      <g class="mist">${[0, 1, 2, 3, 4].map(i => `<circle class="ms m${i}" cx="20" cy="74" r="${3 + i * 0.6}" fill="${i % 2 ? "#4af0ff" : "#ff4ad8"}"/>`).join("")}</g>${P.front}</g>`; })() },
  // Comandament de la tele (Gòlem, món 4): un comandament vell amb botons de colors, a la pota, que apunta amunt i fa
  // el raig infraroig (roig, a polsos)
  imant: { hides: ["foot-l"], front: (() => { const P = tdAxoPaw(30, 114);
    return `<g class="comandament">${P.back}<g transform="translate(30 114) rotate(-24)">
      <rect x="-7.5" y="-40" width="15" height="50" rx="5.5" fill="#2a2e36" stroke="#101216" stroke-width="1.4"/><path d="M4 -36 V4" stroke="#fff" stroke-width="1.6" opacity="0.15" stroke-linecap="round"/>
      <path d="M-3 -40 Q0 -44 3 -40 Z" fill="#7a1a24"/><circle cx="0" cy="-33" r="2.6" fill="#ff3a4a"/>
      ${["#ff3a4a", "#3fdc6a", "#ffd23f", "#4a8aff"].map((c, i) => `<rect x="${-5.6 + i * 3}" y="-27.5" width="2.2" height="2.2" rx="0.6" fill="${c}"/>`).join("")}
      ${[0, 1, 2].map(r => [0, 1, 2].map(c => `<circle cx="${-3.6 + c * 3.6}" cy="${-20 + r * 4}" r="1.2" fill="#8a93a2"/>`).join("")).join("")}
      <circle cx="0" cy="-2" r="3.6" fill="none" stroke="#8a93a2" stroke-width="1.2"/><circle cx="0" cy="-2" r="1.2" fill="#cfd6e0"/>
      <g class="ir">${[-14, 0, 14].map(a => `<path d="M0 -44 L${(Math.sin(a * Math.PI / 180) * 26).toFixed(1)} ${(-44 - Math.cos(a * Math.PI / 180) * 26).toFixed(1)}" stroke="#ff3a5a" stroke-width="1.6" stroke-dasharray="3 3" stroke-linecap="round"/>`).join("")}
        <path d="M-7 -54 A9 9 0 0 1 7 -54 M-11 -62 A14 14 0 0 1 11 -62" stroke="#ff3a5a" stroke-width="1.2" fill="none"/></g></g>${P.front}</g>`; })() },
  // Pell de rètol de neó (Nit fosca, món 5): el tub de neó rosa que ressegueix el cap (amb les grapes que el subjecten i un
  // tros que fa pampallugues, com un rètol vell), el del cos en cian i, a la panxa, un rètol menut que diu «OBERT»
  pellfosfo: { front: () => { const head = "M156 70 A60 43 0 1 0 36 70 A60 43 0 1 0 156 70 Z", cos = "M78 106 H114 Q130 106 130 120 V128 Q130 142 114 142 H78 Q62 142 62 128 V120 Q62 106 78 106 Z";
    const tube = (d, c, k, extra = "") => `<path d="${d}" stroke="${c}" stroke-width="7" fill="none" opacity="0.22" ${extra}/><path class="nf n${k}" d="${d}" stroke="${c}" stroke-width="2.6" fill="none" ${extra}/><path d="${d}" stroke="#fff" stroke-width="0.8" fill="none" opacity="0.6" ${extra}/>`;
    return `<g class="neo">${tube(head, "#ff4ad8", 0, 'stroke-dasharray="150 10 40 6 400"')}${tube("M68 32 A60 43 0 0 1 96 27", "#ff4ad8", 3)}${tube(cos, "#4af0ff", 1)}
      ${[[38, 84], [154, 84], [66, 33], [126, 33], [64, 116], [128, 116]].map(([x, y]) => `<rect x="${x - 2.5}" y="${y - 2.5}" width="5" height="5" rx="1" fill="#5a6270" stroke="#2a2e36" stroke-width="0.8"/>`).join("")}
      <path d="M152 70 Q170 88 166 112" stroke="#2a2e36" stroke-width="1.6" fill="none"/>
      <g class="nf n2"><text x="96" y="131" text-anchor="middle" font-size="9.5" font-weight="900" font-family="system-ui, sans-serif" letter-spacing="0.6" fill="none" stroke="#ffe14a" stroke-width="2.4" opacity="0.3">OBERT</text>
        <text x="96" y="131" text-anchor="middle" font-size="9.5" font-weight="900" font-family="system-ui, sans-serif" letter-spacing="0.6" fill="#fff7c0" stroke="#ffe14a" stroke-width="0.6">OBERT</text></g></g>`; } },
});
// ---- (15/12) la granoteta: el cerclet de la mà, darrere dels bastons nous i les pells amb més detall i efectes
Object.assign(TD_ARTIFACT_WEAR.bastoferralla, { hides: ["hand-r"] });
TD_ARTIFACT_WEAR.bastoferralla.front = `<ellipse cx="105" cy="126" rx="11" ry="7.5" fill="#4fa64d" transform="rotate(-12 105 126)"/>` + TD_ARTIFACT_WEAR.bastoferralla.front; // (el cerclet de la mà, darrere del bastó)
Object.assign(TD_ARTIFACT_WEAR.palselfie, { hides: ["hand-r"] });
TD_ARTIFACT_WEAR.palselfie.front = `<ellipse cx="105" cy="128" rx="11" ry="7.5" fill="#4fa64d" transform="rotate(-12 105 128)"/>` + TD_ARTIFACT_WEAR.palselfie.front; // (el cerclet de la mà, darrere del bastó)
// el que la pell afig a la granoteta: «body», damunt del cos (davall del llibre i les mans) i «over», damunt de tot
const TD_FROG_SKIN_FX = (() => {
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const inBody = (x, y) => ((x - 70) / 50) ** 2 + ((y - 106) / 36) ** 2 < 1 && ((x - 70) / 34) ** 2 + ((y - 118) / 24) ** 2 > 1 && y < 134;
  const pts = n => { const P = []; while (P.length < n) { const x = 20 + rnd() * 100, y = 72 + rnd() * 62; if (inBody(x, y)) P.push([x, y]); } return P; };
  const fly = (x, y, i) => `<g transform="translate(${x} ${y})"><g class="ff f${i}"><circle r="7" fill="#e8ff6a" opacity="0.2"/><path class="wg" d="M-1 -3 q-6 -5 -7 1 Z M1 -3 q6 -5 7 1 Z" fill="#cfe4ff" opacity="0.55"/>
    <ellipse cy="-1.6" rx="2" ry="2.8" fill="#3a2a10"/><circle class="cq c${i % 3}" cy="2" r="2.4" fill="#f4ff9a"/></g></g>`;
  return {
    // cuques de llum: taques fosques de granota, plaques que s'encenen com l'abdomen d'una cuca i cuques que volen al voltant
    cuquesllum: { body: `<g class="frogfx">${[[22, 108, 3], [32, 124, 2.4], [112, 104, 3.2], [118, 122, 2.6], [50, 84, 2.2], [90, 84, 2.4], [26, 74, 2.4], [114, 72, 2.4], [58, 50, 2], [82, 48, 2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#14281c" opacity="0.7"/>`).join("")}
        ${[[36, 108, 0], [104, 108, 1], [70, 84, 2], [24, 92, 1], [116, 90, 0], [50, 128, 2], [90, 128, 0]].map(([x, y, k]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="#e8ff6a" opacity="0.16"/><circle class="cq c${k}" cx="${x}" cy="${y}" r="2.6" fill="#f4ffb0"/>`).join("")}
        <path d="M44 116 Q70 128 96 116" stroke="#e8ff6a" stroke-width="2" fill="none" opacity="0.25" stroke-dasharray="2 4" stroke-linecap="round"/></g>`,
      over: `<g class="frogfx">${[[8, 84], [134, 70], [18, 34], [124, 28], [4, 128], [138, 118]].map(([x, y], i) => fly(x, y, i)).join("")}</g>` },
    // molsa urbana: pell d'asfalt (granulada), esquerdes amb molsa que hi creix, la ratlla groga gastada a la panxa, un
    // brot al cap i heura que s'enfila pel costat; espores que pugen
    molsaurb: { body: `<g class="frogfx">${pts(70).map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.6 + rnd() * 0.9).toFixed(1)}" fill="${i % 3 ? "#5a625a" : "#c4ccc0"}" opacity="0.8"/>`).join("")}
        ${["M28 90 l6 6 l-2 7 l7 5", "M110 86 l-5 7 l3 6 l-6 6", "M30 54 l5 6 l-2 5", "M108 52 l-4 5 l3 6", "M44 132 l6 -4 l5 3", "M96 132 l-5 -4 l-6 3", "M66 80 l3 5 l-2 4"].map(d => `<path d="${d}" stroke="#2a3028" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}
        ${[[34, 96, 0], [39, 108, 1], [106, 99, 2], [103, 111, 0], [33, 62, 1], [107, 62, 2], [56, 131, 0], [85, 131, 1], [67, 87, 2]].map(([x, y, k]) => `<g transform="translate(${x} ${y})"><g class="ms m${k}"><circle cx="-2" r="2.6" fill="#3f7a2a"/><circle cx="2" cy="-1" r="2.4" fill="#5aa83a"/><circle cy="-3" r="2" fill="#7ac84e"/></g></g>`).join("")}
        <path d="M44 120 Q70 130 96 120" stroke="#e8c84a" stroke-width="3" fill="none" stroke-dasharray="7 5" opacity="0.55"/><path d="M50 124 l3 -1 M78 127 l4 0" stroke="#c8d4b0" stroke-width="3" opacity="0.6"/>
        <g transform="translate(70 46)"><g class="sw"><path d="M0 0 C-1 -6 1 -10 0 -14" stroke="#5aa83a" stroke-width="1.8" fill="none"/><path d="M0 -10 C-6 -14 -9 -10 -7 -7 C-4 -7 -2 -8 0 -10 Z M0 -13 C5 -18 9 -14 7 -11 C4 -11 2 -11 0 -13 Z" fill="#7ac84e" stroke="#2f6a22" stroke-width="0.6"/></g></g></g>`,
      over: `<g class="frogfx"><path d="M12 144 C8 130 16 120 14 108 C12 98 20 92 26 90" stroke="#3f7a2a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        ${[[12, 134, -30], [15, 120, 20], [14, 106, -20], [22, 93, 30]].map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="sw s${i % 2}"><path d="M0 0 l-6 -3 l2 -5 l4 3 l4 -4 l2 5 Z" fill="#5aa83a" stroke="#2f6a22" stroke-width="0.7"/></g></g>`).join("")}
        ${[[30, 96], [108, 90], [70, 60], [50, 120], [94, 122]].map(([x, y], i) => `<circle class="sp p${i % 3}" cx="${x}" cy="${y}" r="1.3" fill="#c8f0a0"/>`).join("")}</g>` },
  };
})();
const TD_STUDENT_SVG = tdStudentSvg();

