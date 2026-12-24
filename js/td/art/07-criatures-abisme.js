// ===== ESTUDI: DIBUIXOS · criatures i Matrícules de l'Abisme, art de les zones (un tros de js/td/art/: l'ordre dels <script> importa) =====
// ---- «Neó orgànic» (rework 07/12, estil de la Cúpula): els dibuixos plens i realistes es tornen com la resta de
// criatures. Cada forma plena queda fosca i tenyida del seu color, i el contorn passa a ser un tub de neó d'eixe color
// (halo + tub + nucli blanc, `tube`). Es fa sobre el text del dibuix, així que les classes i formes que animen no canvien.
// - forma amb color clar: dins fosc tenyit + tub del seu color · forma molt fosca: el tub agafa el color del traç o `fb`
// - les formes amb classe (.mouth, .jaw…) es tanquen en un <g> amb la classe perquè el tub es moga amb elles
const neoLum = h => { const n = parseInt(h.slice(1).replace(/^(.)(.)(.)$/, "$1$1$2$2$3$3"), 16); return (0.2126 * (n >> 16) + 0.7152 * (n >> 8 & 255) + 0.0722 * (n & 255)) / 255; };
function neoOrganic(svg, fb = "#4fd1c5", k = 1, urlCol = null) { // urlCol: el color de les formes amb degradat (url(#…))
  return svg.replace(/<(path|ellipse|rect|circle)\b([^>]*?)\/>/g, (all, tag, attrs) => {
    const get = a => (attrs.match(new RegExp(`\\s${a}="([^"]*)"`)) || [])[1];
    const fill = get("fill"), stroke = get("stroke"), sw = Number(get("stroke-width") || 0);
    if (!fill || fill === "none" || Number(get("opacity") ?? 1) < 0.4) return all; // (traços i vels, com estaven)
    const hex = /^#[0-9a-f]{3,6}$/i.test(fill) ? fill : null, L = hex ? neoLum(hex) : 0;
    if (tag === "circle" && Number(get("r")) < 3) { // taquetes i punts: llumetes plenes (bioluminescència)
      const c = hex && L > 0.22 ? hex : fb, r = Number(get("r")), at = attrs.replace(/\s(fill|stroke|stroke-width|opacity)="[^"]*"/g, "");
      return `<circle${at.replace(/\sr="[^"]*"/, ` r="${(r * 2.2).toFixed(1)}"`)} fill="${c}" opacity="0.22"/><circle${at} fill="${c}"/>`; }
    // el color del neó: el del farciment si és viu; si és fosc o quasi blanc, el del traç si és viu; si no, el del camp
    const col = !hex && urlCol && /^url/.test(fill) ? urlCol : hex && L > 0.22 && L < 0.8 ? hex : (stroke && /^#/.test(stroke) && neoLum(stroke) > 0.22 && neoLum(stroke) < 0.8 ? stroke : fb);
    const cls = get("class"), base = attrs.replace(/\s(fill|stroke|stroke-width|class|fill-opacity|opacity)="[^"]*"/g, "");
    const big = sw >= 1.6, w = big ? Math.max(1.8, sw * k) : Math.max(0.9, (sw || 1.2) * 0.85 * k);
    const shape = `<${tag}${base} fill="#060c12"/><${tag}${base} fill="${col}" fill-opacity="${L >= 0.8 ? 0.1 : 0.2}"/>`;
    // les siluetes grans, amb el tub sencer (halo + color + nucli); les peces menudes, només el traç de color
    const line = big && tag === "path" ? tube(get("d"), col, w)
      : big ? `<${tag}${base} fill="none" stroke="${col}" stroke-width="${(w * 2.6).toFixed(1)}" opacity="0.18"/><${tag}${base} fill="none" stroke="${col}" stroke-width="${w.toFixed(1)}"/><${tag}${base} fill="none" stroke="#fff" stroke-width="${Math.max(0.5, w * 0.32).toFixed(1)}" opacity="0.85"/>`
      : `<${tag}${base} fill="none" stroke="${col}" stroke-width="${w.toFixed(1)}" stroke-linejoin="round"/>`;
    return cls ? `<g class="${cls}">${shape}${line}</g>` : shape + line;
  });
}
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
      <g class="eggs">${[[44, 70], [60, 62], [80, 66], [52, 54]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#ffe0ea" style="animation-delay:calc(-${i * 0.7}s / var(--tv, 1))"/>`).join("")}</g>
      ${core(60, 96, TD_RARITIES.mitic.color, 2.6)}</g>
      <g class="al">${coralBranch(30, 40, 1.2, "#ff7a8a")}</g>${sparks(TD_RARITIES.mitic.color)}`,
    proj: coralBranch(0, 10, 1.2, "#ff7a8a"), throw: { l: [30, 34] },
  },
});
// dibuixos de les zones que deixen al camí (tdbZone amb html)
// Una tija de kelp que creix des del terra (x, y) cap amunt: el tub es va allargant (stroke-dashoffset segons --kg, el
// creixement del Bosc submarí; la Tala, sense creixement, ix sencera) i les fulles i flotadors ixen a mesura que la
// tija hi arriba. Mai es fa més gran que el cercle de la zona. side: -1 les de darrere del camí, 1 les de davant.
const kelpStalk = (x, y, h, i, c = "#d8b050", leaf = "#8fd45a") => { const s = i % 2 ? 1 : -1, d = `M${x} ${y} C${x + s * 8} ${y - h * 0.35} ${x - s * 8} ${y - h * 0.65} ${x + s * 4} ${y - h}`;
  const stem = tube(d, c, 3).replace(/<path /g, '<path pathLength="1" class="kp-stem" ');
  const leaves = [0.3, 0.5, 0.7, 0.88].map((k, j) => { const sd = j % 2 ? -s : s, px = x + s * (k < 0.5 ? 3 : k < 0.8 ? -4 : 3), py = y - h * k;
    return `<g class="kp-leaf" style="--at:${k}"><path d="M${px} ${py} q${sd * 12} -5 ${sd * 18} -14 q${-sd * 10} 2 ${-sd * 18} 14 Z" fill="${leaf}" fill-opacity="0.25" stroke="${leaf}" stroke-width="1.6"/>${j < 2 ? `<circle cx="${px}" cy="${py}" r="3" fill="#0c1408" stroke="${c}" stroke-width="1.6"/>` : ""}</g>`; }).join("");
  return `<g class="kp" style="animation-delay:calc(${(i * 0.07).toFixed(2)}s / var(--tv, 1))">${stem}${leaves}</g>`; };
const kelpPatch = (rs, side) => [0, 1, 2].map(i => { const x = (-0.6 + i * 0.6 + (side > 0 ? 0.3 : 0)) * rs, y = side * rs * (0.16 + (i % 2) * 0.08);
  return kelpStalk(+x.toFixed(1), +y.toFixed(1), Math.min(rs * 0.95, 40 + ((i * 7 + (side > 0 ? 3 : 0)) % 4) * 8), i + (side > 0 ? 3 : 0)); }).join("");
const TD_ZONE_ART = {
  reef: rs => `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="#2a3040" opacity="0.45" stroke="#a8b0b8" stroke-width="2" stroke-dasharray="3 6"/>
    <g class="tdb-reef">${tetra(-rs * 0.35, -4, 1.1, 20)}${tetra(rs * 0.3, -2, 1, -25)}${tetra(0, -18, 0.95, 60)}${coralBranch(-rs * 0.55, 6, 0.7, "#ff8a7a")}${coralBranch(rs * 0.6, 4, 0.6, "#c58cff")}</g>`,
  // (rework 07/12) on cau la fronda brota un bosquet de kelp que creix des del terra, de vora a vora del camí: les tiges
  // de darrere van davall de les distraccions (ací) i les de davant, per damunt (kelpnetFront): les distraccions passen
  // entremig. Neó daurat del kelp amb flotadors i fulles; creix amb --kg com abans.
  kelpnet: rs => `<ellipse rx="${rs}" ry="${rs * 0.42}" fill="#1a2a14" opacity="0.45"/><ellipse rx="${rs * 0.9}" ry="${rs * 0.36}" fill="none" stroke="#8fd45a" stroke-width="1.6" stroke-dasharray="3 7" opacity="0.5"/>
    <g class="tdb-kelpnet">${kelpPatch(rs, -1)}</g>`,
  kelpnetFront: rs => `<g class="tdb-kelpnet">${kelpPatch(rs, 1)}</g>`,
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
const ROV = neoOrganic(`<g class="rov-body"><rect x="-26" y="-22" width="52" height="14" rx="3" fill="#ffd23f" stroke="#8a6a00" stroke-width="1.6"/>
  <rect x="-24" y="-8" width="48" height="22" rx="2" fill="#2b313b" stroke="#ffd23f" stroke-width="2.4"/><path d="M-24 3 H24 M-8 -8 V14 M8 -8 V14" stroke="#ffd23f" stroke-width="1.4"/>
  <g class="rov-prop"><ellipse cx="-30" cy="2" rx="4" ry="8" fill="#4b5361" stroke="#9aa4b4" stroke-width="1.2"/><path d="M-30 -6 V10" stroke="#bfe8ff" stroke-width="1.4"/></g>
  <circle cx="18" cy="-2" r="5" fill="#0a1220" stroke="#9aa4b4" stroke-width="1.4"/><circle cx="18" cy="-2" r="2.2" fill="#7fe8ff"/>
  <g class="rov-lamp"><rect x="22" y="-19" width="6" height="6" rx="1.4" fill="#fff6c0" stroke="#8a6a00" stroke-width="1"/></g>
  <g class="rov-claw">${tube("M10 14 L22 22 L32 18", "#9aa4b4", 2.6)}<g class="rov-jaw"><path d="M32 18 l8 -5 M32 18 l8 5" stroke="#d8dee8" stroke-width="2.6" stroke-linecap="round"/></g></g>
  <path d="M-10 -22 C-14 -40 -30 -44 -40 -40" stroke="#f2c200" stroke-width="2" fill="none" class="rov-tether"/></g>`, TD_GLOW.pin);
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
    svg: `${runeBase(TD_RARITIES.mitic.color)}<g class="b">${neoOrganic(`<path d="M24 106 V62 H96 V106" fill="#1a1e26" stroke="#9aa4b4" stroke-width="3"/>
      ${[40, 56, 72, 88].map(x => `<path d="M${x} 62 V106" stroke="#4b5361" stroke-width="2"/>`).join("")}<path d="M20 62 H100" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>
      ${tube("M60 62 V40 C60 24 40 20 30 12", "#f2c200", 2.6)}<rect x="52" y="48" width="16" height="8" rx="2" fill="#3a4250" stroke="#9aa4b4" stroke-width="1"/>`, TD_GLOW.pin)}
      ${core(60, 52, TD_RARITIES.mitic.color, 2)}</g>
      <g class="walk"><g transform="translate(60 92) scale(0.9)">${ROV}</g></g>${sparks(TD_RARITIES.mitic.color)}`,
    proj: ctdRosette(0.6),
  },
});
// la termoclina: una cortina d'aigua freda que travessa el camí (perpendicular), amb ones i cristallets de gel
TD_ZONE_ART.thermo = (rs, ang) => `<g transform="rotate(${(ang + 90).toFixed(1)})"><g class="tdb-thermo">
  <rect x="${-rs * 1.5}" y="-14" width="${rs * 3}" height="28" rx="14" fill="url(#tdb-thermog)" opacity="0.75"/>
  ${[-8, 0, 8].map((y, i) => `<path class="th-wave" style="animation-delay:calc(-${i * 0.4}s / var(--tv, 1))" d="M${-rs * 1.4} ${y} q${rs * 0.175} -5 ${rs * 0.35} 0 t${rs * 0.35} 0 t${rs * 0.35} 0 t${rs * 0.35} 0 t${rs * 0.35} 0 t${rs * 0.35} 0 t${rs * 0.35} 0 t${rs * 0.35} 0" stroke="#e6fbff" stroke-width="1.6" fill="none" opacity="0.7"/>`).join("")}
  ${[-1, -0.4, 0.3, 0.9].map((k, i) => `<path class="th-ice" style="animation-delay:calc(-${i * 0.5}s / var(--tv, 1))" d="M${k * rs} ${(i % 2 ? -6 : 6)} m-4 0 h8 m-4 -4 v8 m-3 -3 l6 6 m0 -6 l-6 6" stroke="#fff" stroke-width="1.2"/>`).join("")}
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
  // Peix drac negre (07/12, ocupa el lloc del Tauró balena): de perfil, mirant a l'esquerra (.drac es gira cap on dispara).
  // Contorn gris; l'única llum és la del fil de la barbeta (.lure, d'on ix el raig); la mandíbula de baix (.jaw) gran i redona
  taurobalena: (() => {
    // (07/12) com el de la foto (Idiacanthus): de perfil, el cos llarguíssim i prim com una cinta que fa una corba en S
    // per damunt i la cua que s'aprima fins a un fil; el cap menut, mirant a l'esquerra, amb la boca oberta de bat a bat.
    // El contorn del cos es calcula d'una línia central (corbes de Bézier) amb el gruix que s'aprima cap a la cua
    // (07/12) el cos, molt llarg i embolicat: va d'una banda a l'altra i torna a passar pels mateixos llocs (es creua);
    // una corba suau (Catmull-Rom) que passa per estos punts, del coll a la punta de la cua
    // (07/12, la «P3» que va triar l'usuari: el cos fa una espiral de dues voltes, amb ones, que es tanca al voltant d'on
    // estarà la presa; el cap, a dalt a l'esquerra, es gira cap a dins i hi deixa caure la llum del fil)
    // (07/12) com la làmina de referència: el cap a l'esquerra amb la boca oberta i el fil de la barbeta, el cos llarg i
    // recte cap a la dreta, que al final es corba cap avall i torna cap a l'esquerra per baix fins a la cua; a la part de
    // darrere, l'aleta dorsal i l'anal de radis llargs (espines a banda i banda), una aleta pectoral prima i fotòfors al
    // ventre. pose(temps, ψ): una ona suau recorre el cos; ψ (angle de pantalla) és cap on mira el cap, sempre cap a
    // l'esquerra (entre 130° i 230°: no es gira cap a la dreta, on té el cos). tdbDracAnim (08-bucle) ho crida
    const f = v => v.toFixed(1), R = Math.PI / 180;
    const cr = (a, b, c, d, t) => [0, 1].map(k => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3));
    const B = [[46.0, 38], [60.4, 37], [74.8, 38], [89.2, 39], [100.9, 41], [110.8, 48], [115.3, 60], [112.6, 71], [103.6, 78], [89.2, 82], [73.0, 84], [56.8, 86], [42.4, 87], [31.6, 88]];
    const pose = (time, psi, charge = 1) => { // (charge 0..1: quants fotòfors de l'esquena estan encesos, segons la càrrega de l'especial)
      psi = Math.max(135, Math.min(225, ((psi % 360) + 360) % 360));
      // (el cap gira poc i el tros de davant del cos gira amb ell: es dobleguen al voltant del 4t punt)
      const rot = (psi - 180) * 0.5, piv = B[3];
      const W = B.map(([x, y], i) => { const k = i / (B.length - 1), w = Math.sin(i * 0.9 - time * 2) * 1.6 * k, q = [x + w * 0.4, y + w];
        if (i >= 3) return q; const a = rot * (3 - i) / 3 * R, dx = q[0] - piv[0], dy = q[1] - piv[1];
        return [piv[0] + dx * Math.cos(a) - dy * Math.sin(a), piv[1] + dx * Math.sin(a) + dy * Math.cos(a)]; });
      const n0 = [W[0][0], W[0][1]], pts = []; // (el cap encaixa al coll: es fon amb el cos)
      for (let k = 0; k < W.length - 1; k++) { const a = W[Math.max(0, k - 1)], b = W[k], c = W[k + 1], d = W[Math.min(W.length - 1, k + 2)];
        const n = Math.max(2, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / 2.5)); for (let m = 0; m < n; m++) pts.push(cr(a, b, c, d, m / n)); }
      pts.push(W.at(-1));
      const N = pts.length, top = [], bot = [], nrm = [], hh = [];
      pts.forEach((p, i) => { const q = pts[Math.min(N - 1, i + 1)], o = pts[Math.max(0, i - 1)], dx = q[0] - o[0], dy = q[1] - o[1], L = Math.hypot(dx, dy) || 1;
        const h = 1 + 3.8 * (1 - i / N) ** 0.8; nrm.push([-dy / L, dx / L]); hh.push(h); top.push([p[0] - dy / L * h, p[1] + dx / L * h]); bot.push([p[0] + dy / L * h, p[1] - dx / L * h]); });
      // les aletes: radis a banda i banda a la part de darrere, l'aleta pectoral (un radi llarg) i la cua en forquilla
      let fins = "";
      for (let i = Math.round(N * 0.5); i < N - 3; i += 2) { const [x, y] = pts[i], [nx, ny] = nrm[i], h = hh[i], l = 3.2 + 1.6 * Math.sin(i * 0.7);
        const tx = pts[i + 1][0] - x, ty = pts[i + 1][1] - y, tl = Math.hypot(tx, ty) || 1, bk = [-tx / tl * 1.4, -ty / tl * 1.4];
        for (const s2 of [1, -1]) fins += `M${f(x + nx * h * s2)} ${f(y + ny * h * s2)} l${f(nx * l * s2 + bk[0])} ${f(ny * l * s2 + bk[1])} `; }
      { const i = Math.round(N * 0.3), [x, y] = pts[i], [nx, ny] = nrm[i], h = hh[i]; fins += `M${f(x - nx * h)} ${f(y - ny * h)} l6 6 l1.5 -0.5 Z `; }
      { const e = pts[N - 1], o = pts[N - 3], dx = e[0] - o[0], dy = e[1] - o[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
        fins += `M${f(e[0])} ${f(e[1])} L${f(e[0] + ux * 7 - uy * 3.5)} ${f(e[1] + uy * 7 + ux * 3.5)} L${f(e[0] + ux * 4)} ${f(e[1] + uy * 4)} L${f(e[0] + ux * 7 + uy * 3.5)} ${f(e[1] + uy * 7 - ux * 3.5)} Z`; }
      const dl = pts.filter((_, i) => i > 1 && i < N * 0.55 && i % 2 === 0).map(([x, y], k) => { const i = 2 + k * 2, [nx, ny] = nrm[i]; return `M${f(x - nx * hh[i] * 0.55)} ${f(y - ny * hh[i] * 0.55)} h0.01`; });
      const on = Math.round(dl.length * Math.max(0, Math.min(1, charge))), dots = dl.slice(0, on).join(" "), dotsOff = dl.slice(on).join(" ");
      const head = `translate(${f(n0[0])} ${f(n0[1])}) rotate(${f(rot * 1.25)}) scale(0.95) translate(-49 -79)`;
      const line = `M${top.map(([x, y]) => `${f(x)} ${f(y)}`).join(" L")} L${bot.reverse().map(([x, y]) => `${f(x)} ${f(y)}`).join(" L")}`;
      return { body: line + " Z", line, fins, dots, dotsOff, head }; // (line: el contorn sense la vora del coll, perquè el cap s'hi fonga)
    };
    const P0 = pose(0, 186, 0.6);
    const fangs = (x0, y0, x1, y1, n, dir) => Array.from({ length: n }, (_, k) => { const t = (k + 0.5) / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, l = (k % 2 ? 3 : 5) * dir;
      return `<path d="M${f(x - 0.8)} ${f(y)} L${f(x + 0.2)} ${f(y + l)} L${f(x + 1)} ${f(y)}" fill="none" stroke="#eef4ff" stroke-width="0.8" stroke-linejoin="round"/>`; }).join("");
    return {
      svg: `${runeBase(TD_RARITIES.llegendari.color)}<g class="b"><g class="drac"><g>
        <path class="dfin" d="${P0.fins}" fill="#0b0c0f" stroke="#8a909c" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
        <path class="db" d="${P0.body}" fill="#0b0c0f"/><path class="dbl" d="${P0.line}" fill="none" stroke="#5a606c" stroke-width="3.6" opacity="0.25" stroke-linejoin="round"/>
        <path class="dbl" d="${P0.line}" fill="none" stroke="#7c828e" stroke-width="1.3" stroke-linejoin="round"/><path class="dbl" d="${P0.line}" fill="none" stroke="#c8ccd4" stroke-width="0.4" opacity="0.5"/>
        <path class="ddots-off" d="${P0.dotsOff}" stroke="#5a7a86" stroke-width="0.9" stroke-linecap="round" opacity="0.5"/><path class="ddots" d="${P0.dots}" stroke="#e8fdff" stroke-width="1.3" stroke-linecap="round" filter="drop-shadow(0 0 1.2px #bff8ff)"/>
        <g class="dhead" transform="${P0.head}"><!-- el cap com la làmina: allargat i seguit del cos, el musell rom, l'ull gran al davant, la vora de l'opercle, la mandíbula de dalt recta i la de baix llarga i oberta, dents d'agulla llargues, i el fil de la barbeta -->
        <path d="M15.5 77.6 L35 80.6 C29.5 86.4 23 89.2 17.5 89 Z" fill="#2a0810" opacity="0.92"/>
        <path d="M53 74.2 C44 72.4 32 70 24 70.4 C18 70.8 14.6 72.6 13.6 75.2 C13.2 76.6 14.2 77.6 16 77.8 L35 80.6 L36 82 C41 83.4 47 83.9 53 83.9 Z" fill="#0c0d10"/>${tube("M53 74.2 C44 72.4 32 70 24 70.4 C18 70.8 14.6 72.6 13.6 75.2 C13.2 76.6 14.2 77.6 16 77.8 L35 80.6 L36 82 C41 83.4 47 83.9 53 83.9", "#7c828e", 1.3)}<!-- (sense vora al coll: es fon amb el cos) -->
        ${[17.5, 20.5, 23.5, 26.5, 29.5, 32.5].map((x, i) => { const y = 77.9 + (x - 16) * 0.15; return `<path d="M${(x - 0.6).toFixed(1)} ${y.toFixed(1)} L${(x + 0.4).toFixed(1)} ${(y + 3.4 + (i % 2) * 2.6).toFixed(1)} L${(x + 0.8).toFixed(1)} ${(y + 0.1).toFixed(1)}" fill="none" stroke="#eef4ff" stroke-width="0.7" stroke-linejoin="round"/>`; }).join("")}
        <path d="M37 71.4 C39.6 74.6 40 79 37.6 83" fill="none" stroke="#7c828e" stroke-width="0.9"/><path d="M40.4 72 C42.6 75 42.8 79 41 82.6" fill="none" stroke="#5a606c" stroke-width="0.6"/>
        <circle cx="21" cy="73.4" r="2.5" fill="#0a0814" stroke="#cfe4ff" stroke-width="0.8"/><circle cx="20.6" cy="73.4" r="1.2" fill="#cfe4ff"/><circle cx="20.2" cy="73" r="0.4" fill="#fff"/>
        <g class="jaw">${neoOrganic(`<path d="M35 80.8 L37 83.4 C32 90 25 93.4 17.5 89.2 C23 89.2 29.5 86.4 35 80.8 Z" fill="#0c0d10" stroke="#7c828e" stroke-width="1.4"/>`, "#7c828e")}
          ${[[20.0, 89.0], [23.6, 88.2], [27.1, 86.7], [30.7, 84.5]].map(([x, y], i) => `<path d="M${(x - 0.7).toFixed(1)} ${y} L${(x - 0.6 + (i % 2) * 0.4).toFixed(1)} ${(y - 3.6 - (i % 2) * 2.4).toFixed(1)} L${(x + 0.5).toFixed(1)} ${(y - 0.4).toFixed(1)}" fill="none" stroke="#eef4ff" stroke-width="0.7" stroke-linejoin="round"/>`).join("")}
          <g class="barbel"><path d="M24 90.6 C19 97 10 96 6 90 C3.6 86.4 2 83 -1.4 81.2" fill="none" stroke="#c8ccd4" stroke-width="0.9"/><!-- (el fil va cap avant: la llumeta, davant de la boca) -->
            <g class="lure"><circle cx="-2" cy="80.8" r="6" fill="#fff" opacity="0.16"/><circle cx="-2" cy="80.8" r="3" fill="#fff" opacity="0.35"/><circle cx="-2" cy="80.8" r="1.9" fill="#fff"/></g></g></g>
        </g></g></g></g>`, // (sense espurnes ni nucli: només la llum del fil) (08/12: faltava tancar el <g class="b">)
      proj: `<circle r="3" fill="#fff"/>`, throw: { c: [34, 55] }, pose,
    }; })(),
  // Gamba pistola amb la forma de la galera (mantis shrimp), de perfil (mira a l'esquerra; es gira cap a on dispara):
  // el cos llarg i pla de segments verds amb ratlles grogues, la closca curta, el cap amb els ulls en peduncles (cadascun
  // pel seu compte), les antenes taronja amb les paletes blaves, les potes taronja i el ventall blau i taronja de la cua.
  // I la pinça blava enorme davall del cap, amb el dit de dalt (.snap) armat que es tanca de colp per a disparar
  gambapistola: {
    svg: `${runeBase(TD_RARITIES.mitic.color)}<g class="b">${neoOrganic(`<g class="shrimp"><g transform="translate(76 72) scale(0.78) translate(-60 -72)">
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
        <ellipse class="jet" cx="2" cy="79" rx="3" ry="3" fill="#e6fbff" opacity="0"/></g></g></g></g>`, TD_GLOW.fau, 1, "#4aa8ff")}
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
      <g class="zaps">${[[38, 74], [82, 74], [60, 60]].map(([x, y], i) => `<path d="M${x} ${y} l3 -5 l-4 -1 l3 -5" stroke="#7fd4ff" stroke-width="1.6" fill="none" style="animation-delay:calc(-${i * 0.4}s / var(--tv, 1))"/>`).join("")}</g>
      ${core(60, 92, TD_RARITIES.llegendari.color, 2)}</g>${sparks(TD_RARITIES.llegendari.color)}`,
    proj: `<circle r="3" fill="#7fd4ff"/>`,
  },
  // Estació de neteja (08/12, id corredor): una roca amb una anemone, la gamba netejadora (ratlles roges i blanques,
  // antenes blanques llargues) damunt, i el peix netejador (blau amb la ratlla negra) que hi descansa (.wrasse: quan ix a
  // netejar, s'amaga del dibuix i el porta tdbCleanerDraw)
  corredor: {
    svg: `${runeBase(TD_RARITIES.llegendari.color)}<g class="b">
      <path d="M16 104 C13 97 18 90 24 87 C21 79 29 72 38 74 C42 66 54 63 61 68 C67 62 79 64 83 71 C93 70 101 78 99 86 C105 90 107 98 104 104 Z" fill="#3a3550" stroke="#8a7cc8" stroke-width="2"/>
      <path d="M28 96 C34 90 40 93 44 88 M62 80 C66 76 72 78 74 74 M80 96 C86 92 92 94 96 90" stroke="#5a5078" stroke-width="1.4" fill="none"/>
      <g class="anem">${[-3, -2, -1, 0, 1, 2, 3].map(k => `<path class="tent" style="animation-delay:calc(-${(Math.abs(k) * 0.3).toFixed(1)}s / var(--tv, 1))" d="M${82 + k * 2.2} 72 C${82 + k * 4} 64 ${82 + k * 5.5} 58 ${82 + k * 6} ${52 + Math.abs(k) * 2}" stroke="#ff8ac8" stroke-width="2.2" fill="none" stroke-linecap="round"/>`).join("")}
        <ellipse cx="82" cy="72" rx="9" ry="3" fill="#c84a8a"/></g>
      <g class="shrimp"><g transform="translate(46 62)">
        <path d="M-14 2 C-10 -6 4 -8 12 -2 C14 0 14 3 11 4 C2 8 -10 8 -14 2 Z" fill="#ff5a4a" stroke="#ffd0c8" stroke-width="1"/>
        ${[-8, -3, 2, 7].map(x => `<path d="M${x} -5 C${x + 1} 0 ${x + 1} 4 ${x} 7" stroke="#fff4f0" stroke-width="1.6" fill="none"/>`).join("")}
        <path d="M-14 2 L-20 -2 L-19 3 L-21 7 Z" fill="#ff5a4a" stroke="#ffd0c8" stroke-width="0.8"/>
        <g class="ant"><path d="M12 -2 C22 -14 28 -26 26 -40 M11 -1 C24 -8 34 -16 38 -30" stroke="#fff" stroke-width="0.9" fill="none"/></g>
        ${[-6, -1, 4].map(x => `<path d="M${x} 6 l-1 6 M${x + 2} 6 l1 6" stroke="#ffd0c8" stroke-width="0.9"/>`).join("")}
        <circle cx="9" cy="-3" r="1.3" fill="#0a1220"/></g></g>
      <g class="wrasse"><g transform="translate(22 56) rotate(-18)"><path d="M-12 0 C-6 -5 6 -5 12 0 C6 5 -6 5 -12 0 Z" fill="#7fc8ff" stroke="#0a1626" stroke-width="1"/><path d="M-10 0 H11" stroke="#0a1626" stroke-width="2.2" stroke-linecap="round"/><path d="M-12 0 L-17 -4 L-16 0 L-17 4 Z" fill="#7fc8ff" stroke="#0a1626" stroke-width="0.8"/><circle cx="8" cy="-1.2" r="1" fill="#0a1626"/></g></g>
      ${core(60, 100, TD_RARITIES.llegendari.color, 2)}</g>${sparks(TD_RARITIES.llegendari.color)}`,
  },
  // Santuari de cetacis: la mare balena geperuda amb la cria al costat, damunt d'una boia del santuari; la mare canta
  santuari: {
    svg: `${runeBase(TD_RARITIES.mitic.color)}<g class="b"><g class="mother"><g transform="translate(62 58)">${HUMPBACK(1)}</g></g>
      <g class="calf"><g transform="translate(70 86) scale(0.42)">${HUMPBACK(1, true)}</g></g>
      <g class="notes">${[0, 1].map(i => `<text x="${18 + i * 10}" y="${40 - i * 8}" font-size="10" fill="#7fd4ff" style="animation-delay:calc(-${i * 0.8}s / var(--tv, 1))">${i ? "♪" : "♫"}</text>`).join("")}</g>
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
        ${core(60, 92, GMH, 2.2)}</g>
      ${sparks(GN)}`,
    // (rework 07/12: sense discs al voltant; els polsos ixen dels llums de la cinta del camí i .lamp és el far)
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
        <g class="school">${Array.from({ length: 8 }, (_, i) => { // (07/12) cada tonyina menuda va pel seu compte: la seua òrbita, velocitat i fondària
          const rx = 32 + (i * 7) % 16, ry = 15 + (i * 5) % 11, cx = 60 + ((i * 3) % 7) - 3, cy = 54 + ((i * 4) % 9) - 4, dur = 4.4 + ((i * 13) % 30) / 10, s = 0.42 + (i % 3) * 0.06;
          const path = `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${2 * rx} 0 a${rx} ${ry} 0 1 0 ${-2 * rx} 0`;
          return `<g opacity="${(0.65 + (i % 3) * 0.12).toFixed(2)}"><g class="tf">${tuna(s)}</g><animateMotion dur="${dur.toFixed(1)}s" begin="-${(i * 0.83 % dur).toFixed(2)}s" repeatCount="indefinite" rotate="auto" path="${path}"/></g>`; }).join("")}</g>
        <g class="bub">${[[24, 40], [92, 36], [100, 70], [30, 80]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.6 + i % 2}" fill="none" stroke="#bff4ff" stroke-width="1" style="animation-delay:calc(-${i * 0.6}s / var(--tv, 1))"/>`).join("")}</g>
        <g class="boss"><g transform="translate(58 64)">${big(0.95)}</g></g>
        ${core(60, 100, GMH, 2.2)}</g>${sparks(GF)}`,
      proj: tuna(0.8), throw: { c: [60, 64] },
    }; })(),
  // Bosc submarí: un bosc de kelp alt (tiges amb flotadors i frondes daurades) que naix d'una pradera de posidònia
  // (cintes verdes als peus), i la falç de la tala. Llança frondes de kelp (com la Tala).
  // Anell de corrent: l'anguila tancada en un anell ondulat (ona sinusoidal) al voltant del disc de la tremolosa, amb el
  // transistor al mig. L'anell gira (.ring) i porta els dos pols, + (roig) i − (blau); en cada pols (.zap) s'encén el de
  // la polaritat que toca (.pol-n: la −). No llança res: el pols ix de l'anell (tdbRingPulse).
  anell: (() => { const f = v => v.toFixed(1), N = 9, R0 = 40, cx = 60, cy = 58;
    // l'ona de l'anguila: la fase corre (l'anell ondula, no només gira) amb un <animate> del traç entre 8 fases
    const wave = ph => Array.from({ length: 121 }, (_, i) => { const a = i / 120 * Math.PI * 2, r = R0 + Math.sin(a * N + ph) * (5 + Math.sin(a * 2 + ph) * 1.5); return `${i ? "L" : "M"}${f(cx + Math.cos(a) * r)} ${f(cy + Math.sin(a) * r)}`; }).join(" ") + " Z";
    const ph = Array.from({ length: 9 }, (_, k) => wave(k / 8 * Math.PI * 2)), anim = dur => `<animate attributeName="d" values="${ph.join(";")}" dur="${dur}s" repeatCount="indefinite"/>`;
    const ring = tube(ph[0], GQ, 4.6).replace(/<path ([^>]*)\/>/g, (m, at) => `<path ${at}>${anim(1.8)}</path>`);
    // els rajos del voltant: llampets en zig-zag que canvien de forma (també amb <animate>) i espurnegen
    const bolt = (x, y, a, k) => { const zz = s => Array.from({ length: 5 }, (_, i) => { const t = i / 4, w = i % 4 ? (i % 2 ? 4 : -4) * s : 0; return `${i ? "L" : "M"}${f(x + Math.cos(a) * 14 * t - Math.sin(a) * w)} ${f(y + Math.sin(a) * 14 * t + Math.cos(a) * w)}`; }).join(" ");
      return `<path class="bolt" style="animation-delay:calc(-${(k * 0.17).toFixed(2)}s / var(--tv, 1))" d="${zz(1)}" stroke="#ffe27a" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" values="${zz(1)};${zz(-0.6)};${zz(0.4)};${zz(-1)};${zz(1)}" dur="${(0.5 + k * 0.07).toFixed(2)}s" repeatCount="indefinite"/></path>`; };
    const bolts = [0, 1, 2, 3, 4, 5].map(k => { const a = k / 6 * Math.PI * 2 + 0.3; return bolt(cx + Math.cos(a) * 48, cy + Math.sin(a) * 48, a, k); }).join("");
    const pole = (a, cls, col, plus) => { const x = cx + Math.cos(a) * R0, y = cy + Math.sin(a) * R0;
      return `<g class="${cls}"><circle cx="${f(x)}" cy="${f(y)}" r="13" fill="${col}" opacity="0.18" class="halo"/><circle cx="${f(x)}" cy="${f(y)}" r="8.5" fill="#0a1a2a" stroke="${col}" stroke-width="2.4"/>
        <path d="M${f(x - 4.5)} ${f(y)} H${f(x + 4.5)}${plus ? ` M${f(x)} ${f(y - 4.5)} V${f(y + 4.5)}` : ""}" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/></g>`; };
    return {
      svg: `${runeBase(GMH)}<g class="b"><circle cx="60" cy="58" r="52" fill="${GQ}" opacity="0.05"/>
        <g class="ring">${ring}<path class="flow" d="${ph[0]}" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="6 22" opacity="0.8">${anim(1.8)}</path>
          ${pole(Math.PI * 0.75, "pp", "#ff5a4a", true)}${pole(-Math.PI * 0.25, "pn", "#5ad8ff", false)}</g>
        <g class="bolts">${bolts}</g>
        <g class="disc"><ellipse cx="60" cy="58" rx="19" ry="16" fill="#0a1a2a" stroke="${GQ}" stroke-width="3"/>
          ${tube("M50 58 H55 M55 52 V64 M55 54 L64 50 V46 M55 62 L64 66 V70", GQ, 2)}</g>
        <g class="spark">${tube("M60 34 l3 -5 l-4 -1 l3 -6", "#ffe27a", 2)}${tube("M60 82 l-3 5 l4 1 l-3 6", "#ffe27a", 2)}</g>
        ${core(60, 104, GMH, 2.2)}</g>${sparks(GQ)}`,
    }; })(),
  // Central geotèrmica (MH, món 5): una boca de lava dins d'una roca (el nucli roent que batega), la turbina damunt amb
  // les pales que giren (.rotor), el corrent que puja pel pal en espiral, i dues xemeneies que treuen vapor (evolució de la Turbina)
  geotermica: {
    svg: `${runeBase(GMH)}<g class="b"><ellipse cx="60" cy="98" rx="46" ry="10" fill="#ff7a2a" opacity="0.08"/>
        ${tube("M16 104 C18 88 30 80 44 82 C50 74 70 74 76 82 C90 80 102 88 104 104 Z", GQ, 3.4)}
        <ellipse class="lavacore" cx="60" cy="92" rx="18" ry="7" fill="#ff7a2a"/><ellipse cx="60" cy="92" rx="10" ry="3.6" fill="#ffe0a0"/>
        ${tube("M28 88 V58 M92 88 V58", GQ, 3)}${tube("M23 58 H33 M87 58 H97", GQ, 3)}
        <g class="steam">${[28, 92].map((x, i) => `<path d="M${x} 52 q-5 -7 0 -14 q5 -7 0 -14" stroke="#e8f4ff" stroke-width="2.2" fill="none" opacity="0.6" style="animation-delay:calc(-${i * 0.6}s / var(--tv, 1))"/>`).join("")}</g>
        ${tube("M58 82 L59 40 H61 L62 82", GQ, 3)}
        ${tube("M56 76 C46 72 46 66 56 64 C66 62 66 56 56 54 C46 52 48 46 58 44", "#ffe27a", 2.6)}<circle cx="58" cy="44" r="2" fill="#ffe27a"/>
        <g class="rotor">${[0, 120, 240].map(r => `<path transform="rotate(${r} 60 36)" d="M60 36 C56 26 58 14 60 8 C62 14 64 26 60 36 Z" fill="#0a1a2a" stroke="${GQ}" stroke-width="2.2"/>`).join("")}
          <circle cx="60" cy="36" r="5" fill="#0a1a2a" stroke="${GQ}" stroke-width="2.4"/></g>
        ${core(60, 110, GMH, 2)}</g>${sparks("#ff8a3a")}`,
    proj: "", throw: { c: [60, 92] },
  },
  // Hidra de les xemeneies (MH, món 5, evolució del Peix drac negre; 08/12): un drac de quatre potes vist de cara, negre
  // amb el contorn gris del peix drac. Darrere, dues aletes de radis com ales (la vora encesa de lava); el pit amb plaques
  // ventrals i lava a les juntures, les espatles amb escates, les potes de davant obertes amb tres urpes i les de darrere
  // ajupides als costats; la cua ix per la dreta i acaba en una aleta. Tres colls amb espines, cada un amb un cap de peix
  // drac (cresta, banyes, boca oberta amb ullals, ull roig, el fotòfor de darrere de l'ull i el fil amb la llumeta,
  // .lure0-2). Cada cap va per lliure: es gronxa al seu ritme (.hd0-2) i s'apunta a la seua presa (.aim0-2, --aim)
  hidra: (() => { const f = v => v.toFixed(1), O = "#9a9aac", K = "#0c0a14", K2 = "#1e1a28", L = "#ff7a2a";
    const head = (h, x, y, dir, a, s) => { const c = Math.cos(a * Math.PI / 180), sn = Math.sin(a * Math.PI / 180), P = (u, v) => { const U = u * dir * s, V = v * s; return [x + U * c - V * sn, y + U * sn + V * c]; };
      return `<g class="aim aim${h}" style="transform-origin:${x}px ${y}px"><g class="hd hd${h}" style="transform-origin:${x}px ${y}px"><g transform="translate(${x} ${y}) rotate(${a}) scale(${dir * s} ${s})">
        <path d="M2 -9 L-5 -17 L6 -12 Z M10 -13 L8 -22 L15 -14 Z M17 -14 L18 -20 L21 -14 Z" fill="${K}" stroke="${O}" stroke-width="0.9" stroke-linejoin="round"/>
        <path d="M-4 -3 C0 -12 12 -16 24 -13 C30 -11 36 -8 40 -4 L36 -2 C28 -5 16 -5 6 1 Z" fill="${K}" stroke="${O}" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M6 -10 C12 -14 20 -14 27 -11" stroke="#c8c8d8" stroke-width="0.8" fill="none" opacity="0.6"/><circle cx="35" cy="-6" r="0.8" fill="#c8c8d8"/>
        <path d="M5 1 C12 10 24 14 34 9 C37 7 39 4 40 2 L35 2 C27 7 16 7 8 0 Z" fill="${K2}" stroke="${O}" stroke-width="1.3" stroke-linejoin="round"/>
        <circle cx="27" cy="1.5" r="7" fill="#fff" opacity="0.16"/><circle cx="27" cy="1.5" r="4" fill="#fff" opacity="0.35"/><circle class="lure lure${h}" cx="27" cy="1.5" r="2.4" fill="#fff"/>
        <path d="M12 -3 l0.8 3 M17 -4 l0.8 3.4 M22 -4.6 l0.8 3.4 M27 -4.4 l0.6 3 M31 -3.6 l1.2 6.4 M35.5 -2.6 l0.8 4.4 M14 4 l0.6 -2.6 M19 6 l0.6 -3 M24 7 l0.6 -3.4 M29 6 l1 -6" stroke="#f0f0f8" stroke-width="0.9" stroke-linecap="round"/>
        <ellipse cx="9" cy="-6" rx="3.4" ry="3" fill="#ff4a2a"/><path d="M9 -8.6 v5.2" stroke="#1a0404" stroke-width="1.1"/><circle cx="9.8" cy="-6.8" r="0.7" fill="#fff"/>
        <ellipse class="pof" cx="3" cy="-3" rx="2.2" ry="1.3" fill="#ff8ab0"/>
        <path d="M-2 0 C0 3 3 4 6 3 M0 -5 C2 -3 2 -1 1 1" stroke="${O}" stroke-width="0.7" fill="none" opacity="0.6"/></g></g></g>`; };
    // un coll: el contorn gris, el negre, una franja d'escates (traç discontinu) i espines al llarg (punts donats)
    const neck = (d, sp) => `<path d="${d}" stroke="${O}" stroke-width="10.4" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${K}" stroke-width="7.6" fill="none" stroke-linecap="round"/>
      <path d="${d}" stroke="#3a3448" stroke-width="3" fill="none" stroke-dasharray="2.2 2.4" stroke-linecap="round"/>
      ${sp.map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r}) translate(0 -4)" d="M-2.2 0.6 L0 -5 L2.2 0.6 Z" fill="${K}" stroke="${O}" stroke-width="0.8"/>`).join("")}`;
    // una pota: cuixa/braç, avantbraç i la mà amb tres urpes
    const limb = (pts, w, claw) => { const d = `M${pts.map(p => p.join(" ")).join(" L")}`;
      return `<path d="${d}" stroke="${O}" stroke-width="${w + 2.8}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${K}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        ${(() => { const [x, y] = pts.at(-1); return `<ellipse cx="${x}" cy="${y + 1}" rx="${w * 0.75}" ry="${w * 0.5}" fill="${K}" stroke="${O}" stroke-width="1.2"/>${[-1, 0, 1].map(k => `<path d="M${x + k * w * 0.45} ${y + 2} q${claw * 0.6 + k * 1.2} 4 ${claw + k * 1.6} 5" stroke="#f0f0f8" stroke-width="1.4" fill="none" stroke-linecap="round"/>`).join("")}`; })()}`; };
    // les aletes-ala de darrere: radis des de l'espatla i la membrana entre les puntes
    const wing = (x, y, dir) => { const tips = [[-40, -34], [-52, -18], [-54, 0], [-46, 14], [-32, 22]].map(([u, v]) => [x + u * dir, y + v]);
      return `<g class="wing w${dir > 0 ? "r" : "l"}" style="transform-origin:${x}px ${y}px"><path d="M${x} ${y} ${tips.map(([u, v], k) => `${k ? "Q" : "L"}${k ? `${f((u + tips[k - 1][0]) / 2 + dir * 3)} ${f((v + tips[k - 1][1]) / 2 + 2)} ` : ""}${f(u)} ${f(v)}`).join(" ")} Z" fill="${K2}" opacity="0.85" stroke="${L}" stroke-width="1.4" stroke-opacity="0.7"/>
        ${tips.map(([u, v]) => `<path d="M${x} ${y} L${f(u)} ${f(v)}" stroke="${O}" stroke-width="1.6"/><circle cx="${f(u)}" cy="${f(v)}" r="1.4" fill="${L}"/>`).join("")}</g>`; };
    return {
      svg: `${runeBase(GMH)}<g class="b"><ellipse cx="60" cy="104" rx="48" ry="7" fill="#ff7a2a" opacity="0.1"/>
        ${wing(44, 62, -1)}${wing(76, 62, 1)}
        <g class="tail">${neck("M80 94 C96 100 110 94 110 82 C110 74 102 72 100 78", [[92, 97, 20], [104, 92, 60], [110, 82, 100]])}
          <path d="M100 78 L94 70 L98 79 L92 76 L99 81 Z" fill="${K2}" stroke="${L}" stroke-width="1" stroke-linejoin="round"/></g>
        ${limb([[38, 84], [26, 92], [28, 101]], 8, -4)}${limb([[82, 84], [94, 92], [92, 101]], 8, 4)}
        <path d="M34 74 C30 60 44 50 60 50 C76 50 90 60 86 74 C90 84 86 96 74 100 C66 102 54 102 46 100 C34 96 30 84 34 74 Z" fill="${K}" stroke="${O}" stroke-width="1.9"/>
        ${[[40, 60], [46, 56], [74, 56], [80, 60], [37, 67], [83, 67]].map(([x, y]) => `<path d="M${x - 3} ${y} q3 -3 6 0" stroke="${O}" stroke-width="0.9" fill="none" opacity="0.7"/>`).join("")}
        ${[62, 69, 76, 83, 90].map((y, k) => { const w = 12 - Math.abs(k - 2) * 1.4; return `<path d="M${60 - w} ${y} Q60 ${y + 3} ${60 + w} ${y} L${60 + w - 0.6} ${y + 5.4} Q60 ${y + 8.4} ${60 - w + 0.6} ${y + 5.4} Z" fill="${K2}" stroke="${O}" stroke-width="0.9"/><path class="veta" d="M${60 - w + 1} ${y + 6.4} Q60 ${y + 9.2} ${60 + w - 1} ${y + 6.4}" stroke="${L}" stroke-width="1.1" fill="none"/>`; }).join("")}
        <path class="veta" d="M38 78 C42 84 42 90 40 94 M82 78 C78 84 78 90 80 94" stroke="${L}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        ${[[44, 70], [76, 70], [42, 80], [78, 80], [46, 90], [74, 90]].map(([x, y], i) => `<circle class="ph ph${i % 3}" cx="${x}" cy="${y}" r="1.5" fill="#ffb347"/>`).join("")}
        ${limb([[44, 76], [34, 88], [36, 100]], 9, -5)}${limb([[76, 76], [86, 88], [84, 100]], 9, 5)}
        ${neck("M48 58 C38 54 28 48 22 38", [[40, 53, -70], [32, 49, -60], [26, 44, -45]])}${neck("M60 54 C60 44 59 34 58 24", [[62, 46, 70], [62, 38, 80], [61, 30, 85]])}${neck("M72 58 C82 54 92 48 98 38", [[80, 53, 70], [88, 49, 60], [94, 44, 45]])}
        ${head(0, 22, 38, -1, 16, 0.78)}${head(1, 58, 24, -1, 34, 0.82)}${head(2, 98, 38, 1, -16, 0.78)}
        ${core(60, 112, GMH, 2)}</g>`,
      proj: "", throw: { c: [58, 28] },
    }; })(),
  // Reserva de la fosa (MH, món 6: Biorock + Boia de reserva): la vora d'una fosa (una esquerda fosca al fons), l'escull
  // de biorock (l'arc de ferros amb el calç blanc i coralls) que creix al voltant de la boia groga de la reserva, amb la
  // creu i el fanal que il·lumina (.lamp); bombolles que pugen de la fosa
  reservafosa: {
    svg: `${runeBase(GMH)}<g class="b"><path d="M8 104 C26 96 44 110 60 102 C76 94 94 108 112 100 L112 112 L8 112 Z" fill="#05070c" stroke="#3a4458" stroke-width="2"/>
        <path d="M14 104 C30 100 40 106 52 104 M68 100 C82 98 92 104 106 102" stroke="#5a6478" stroke-width="1.2" fill="none" opacity="0.7"/>
        <path d="M16 102 C16 64 36 46 60 46 C84 46 104 64 104 102" stroke="#7a8494" stroke-width="3" fill="none"/><path d="M30 102 C30 74 44 60 60 60 C76 60 90 74 90 102 M16 84 H104 M24 66 H96" stroke="#7a8494" stroke-width="2" fill="none"/>
        <path d="M16 102 C16 64 36 46 60 46 C84 46 104 64 104 102" stroke="#f4f2ea" stroke-width="5" fill="none" opacity="0.55" stroke-dasharray="10 6"/>
        ${[[22, 82, "#ff8ab0"], [36, 58, "#7fe8a8"], [84, 58, "#ffb347"], [98, 82, "#c58cff"], [60, 46, "#7fe8ff"]].map(([x, y, c]) => `<path d="M${x} ${y} l-4 -8 M${x} ${y} l0 -10 M${x} ${y} l4 -8" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`).join("")}
        <path d="M60 104 V76" stroke="#2a2a2a" stroke-width="3"/><ellipse cx="60" cy="92" rx="13" ry="7" fill="#f5c02a" stroke="#8a6a10" stroke-width="1.8"/>
        <path d="M49 88 L71 96 M71 88 L49 96" stroke="#c81e1e" stroke-width="2.6"/><rect x="56" y="68" width="8" height="10" rx="2" fill="#2a2a2a"/>
        <g class="lamp"><circle cx="60" cy="66" r="12" fill="#fff2b0" opacity="0.25"/><circle cx="60" cy="66" r="4.4" fill="#fff6d0" stroke="#e8a64a" stroke-width="1.4"/></g>
        <g class="bubs">${[[40, 104], [78, 106], [58, 108]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="2.2" fill="none" stroke="#bff4ff" stroke-width="1" style="animation-delay:calc(-${i * 0.8}s / var(--tv, 1))"/>`).join("")}</g>
        ${core(60, 112, GMH, 2)}</g>${sparks(GMH)}`,
  },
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
    `<g transform="translate(${x} ${y})"><g class="tuna-sw" style="animation-delay:calc(-${(i * 0.13).toFixed(2)}s / var(--tv, 1))">${TD_ART.tonyines.tuna(k)}</g></g>`).join("")}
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

// Rework 07/12: totes les criatures de la Cúpula (sala d'Alba a l'Abisme) en «neó orgànic», com la resta del joc. El
// cercle de runes, el nucli i les espurnes es queden igual; el tir (proj) també passa, perquè siga la mateixa peça del
// cos. El Peix drac negre (id taurobalena), la Gamba pistola i el ROV ja ho porten al dibuix: d'eixos, només el tir.
{
  const keep = /<g class="(?:rune|core|sparks)">[\s\S]*?<\/g>/g, done = new Set(["taurobalena", "gambapistola", "rov"]);
  const neo = (svg, c) => { const kept = []; return neoOrganic(svg.replace(keep, m => `@@${kept.push(m) - 1}@@`), c).replace(/@@(\d+)@@/g, (_, i) => kept[i]); };
  for (const [id, d] of Object.entries(TD_DEFENDERS)) {
    const A = TD_ART[id]; if (d.mode !== "abf" || !A) continue;
    const c = TD_GLOW[d.subj] || TD_GLOW.fau;
    if (!done.has(id) && typeof A.svg === "string") A.svg = neo(A.svg, c);
    for (const k of ["proj", "projR", "whale"]) if (typeof A[k] === "string") A[k] = neo(A[k], c); // (whale: la migració del Santuari)
  }
  TD_ROLL_ART.tuna = neo(TD_ROLL_ART.tuna, TD_GLOW.fau); // (l'atac del Banc de tonyines: el mateix banc i la tonyina gran que la criatura)
}
// Clínica de l'escull (MH, evolució de l'Estació de neteja): la mateixa roca, la gamba i el peix, amb una cúpula de
// bombolles (.dome) que brilla i una creu d'aigua; les bombolles pugen per dins (.bub)
TD_ART.clinica = { svg: TD_ART.corredor.svg.split(TD_RARITIES.llegendari.color).join(GMH)
  .replace('<g class="b">', `<g class="b"><path class="dome" d="M10 106 C8 50 32 18 60 18 C88 18 112 50 110 106" fill="#7ff0ff" fill-opacity="0.08" stroke="#9ff4ff" stroke-width="2" stroke-opacity="0.6"/>
    <path d="M24 60 C30 40 42 30 54 26" stroke="#fff" stroke-width="2.4" fill="none" opacity="0.5" stroke-linecap="round"/>
    ${[[30, 90, 0], [92, 84, 0.7], [60, 92, 1.4], [44, 80, 2.1], [78, 96, 2.8]].map(([x, y, d]) => `<circle class="bub" cx="${x}" cy="${y}" r="2.6" fill="none" stroke="#bff8ff" stroke-width="1.2" style="animation-delay:calc(-${d}s / var(--tv, 1))"/>`).join("")}
    <g transform="translate(96 30)"><circle r="9" fill="#0a2a3a" stroke="#9ff4ff" stroke-width="2"/><path d="M-5 0 H5 M0 -5 V5" stroke="#7fffc0" stroke-width="3" stroke-linecap="round"/></g>`) };
// Narval blanc de la boira (MH, món 6, evolució de la Balena big data; abans la Balena del remolí): un narval gros i
// blanc, vell i enfadat, en forma de gota (cap gros davant, cua prima darrere; aprimat en vertical), que nada per l'aire. L'ullal, blanc com
// un corn (del color del cos, llis; naix de dins del cap, ample a la base i inclinat cap avant). A l'espiracle, un cercle
// lila; damunt, a cada atac es va formant un cercle màgic (.mc1-.mc4, data-ch) fins a l'atac psíquic. Boca recta i, al final, l'ull roig; aletes (la de davant naix del cos, l'altra es veu darrere) i cua amb la vora lila; el ¬ al front que s'encén; al voltant, jirons de boira (.fogw). En bufar
// (.fire), obri la boca i n'ix boira (.puff). Tot dins de .nv, que és el que es gira (faceR): .b té animacions
// generals que li taparien el gir
TD_ART.balenaremoli = { svg: `${runeBase(GMH)}<g class="b"><g class="nv"><g class="fogw fw0"><ellipse cx="40" cy="100" rx="30" ry="7" fill="#eef4ff" opacity="0.35"/><ellipse cx="92" cy="98" rx="22" ry="6" fill="#eef4ff" opacity="0.3"/></g>
  <g class="body"><g transform="matrix(1 0 0 0.84 0 9.9)"><g class="tail"><path d="M100 62 C106 54 110 46 112 38 C116 44 120 46 122 46 C118 54 114 58 108 64 C114 70 118 78 120 86 C114 84 108 78 102 70 Z" fill="#dfe6ee" stroke="#9aa8b8" stroke-width="1.6"/>
      <path d="M112 38 C116 44 120 46 122 46 C118 54 114 58 108 64 C114 70 118 78 120 86" fill="none" stroke="#a86bff" stroke-width="2.2" stroke-linecap="round"/></g>
    <g class="finb"><path d="M56 82 C68 90 78 98 84 112 C70 108 60 100 54 90 Z" fill="#b8c4d2" stroke="#8a98a8" stroke-width="1.2"/><path d="M56 82 C68 90 78 98 84 112" fill="none" stroke="#8a5ad8" stroke-width="2" stroke-linecap="round" opacity="0.8"/></g>
    <path d="M8 62 C8 38 28 26 50 28 C72 30 92 48 108 62 C94 76 74 92 50 94 C28 96 8 84 8 62 Z" fill="#eef2f6" stroke="#9aa8b8" stroke-width="2"/>
    <path d="M12 76 C24 90 44 94 62 90 C78 86 94 76 104 66 C96 80 76 94 52 96 C30 98 14 90 12 76 Z" fill="#c8d2de"/>
    ${[[40, 34, 4], [52, 32, 3], [62, 38, 4.5], [74, 44, 3.4], [84, 52, 3], [48, 42, 2.4], [68, 50, 2.6], [92, 58, 2.2]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${(r * 0.7).toFixed(1)}" fill="#a8b4c4" opacity="0.65"/>`).join("")}
    <path d="M30 34 l7 5 M80 62 l6 2" stroke="#b4c0cc" stroke-width="1.6" stroke-linecap="round"/>
    <g class="fin" transform="translate(9 0)"><path d="M20 76 C30 80 40 86 46 92 C52 98 56 106 58 116 C44 112 32 104 24 94 C20 88 18 82 20 76 Z" fill="#dde4ec"/>
      <path d="M46 92 C52 98 56 106 58 116 C44 112 32 104 24 94" fill="none" stroke="#9aa8b8" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M46 92 C52 98 56 106 58 116" fill="none" stroke="#a86bff" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M24 82 C32 86 40 92 46 100" fill="none" stroke="#c8d2de" stroke-width="1.2" opacity="0.8"/></g>
    <g class="mouth"><path d="M9 74 L40 74" stroke="#4a5868" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M12 76.5 L38 76.5" stroke="#8a2a3a" stroke-width="1.2" fill="none" opacity="0.55"/></g>
    <g class="eye"><ellipse cx="44" cy="70" rx="3.6" ry="2.8" fill="#1a0a10"/><circle cx="44.4" cy="70" r="1.8" fill="#ff3b4e"/><circle cx="43.6" cy="69.2" r="0.7" fill="#fff"/></g>
    </g>
    <g class="spir"><ellipse cx="41" cy="33.6" rx="3.6" ry="1.7" fill="#5a3a8a"/><ellipse cx="41" cy="33.2" rx="2.4" ry="1" fill="#c89aff"/></g>
    <g class="mc" transform="translate(41 14) scale(1.3)">
      <g class="mc1"><ellipse rx="9" ry="3.2" fill="none" stroke="#c89aff" stroke-width="1.4"/><ellipse rx="2.4" ry="0.9" fill="#e0b8ff"/></g>
      <g class="mc2"><ellipse rx="15" ry="5.4" fill="none" stroke="#a86bff" stroke-width="1.6"/><ellipse rx="13" ry="4.6" fill="none" stroke="#c89aff" stroke-width="0.7"/></g>
      <g class="mc3"><g class="mcspin">${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<circle cx="${(Math.cos(a) * 14).toFixed(1)}" cy="${(Math.sin(a) * 5).toFixed(1)}" r="0.9" fill="#efe0ff"/>`; }).join("")}</g></g>
      <g class="mc4"><path d="${[0, 1].map(k => [0, 1, 2].map(i => { const a = (i / 3 + k / 6) * Math.PI * 2 - Math.PI / 2; return `${i ? "L" : "M"}${(Math.cos(a) * 9).toFixed(1)} ${(Math.sin(a) * 3.2).toFixed(1)}`; }).join(" ") + " Z").join(" ")}" fill="none" stroke="#e0b8ff" stroke-width="1"/>
        <ellipse rx="16" ry="6" fill="#a86bff" opacity="0.22"/></g></g></g>
  <g class="tusk"><path d="M22 57 C16 54 8 50 -8 47.6 C-9 47 -8.6 45.6 -7.6 45.8 C6 44.4 14 42.4 22 40 Z" fill="#eef2f6"/>
    <path d="M10 51.3 C4 49.6 -2 48.4 -8 47.6 C-9 47 -8.6 45.6 -7.6 45.8 C-2 45.2 4 44.4 11 43.2" fill="none" stroke="#9aa8b8" stroke-width="1.2" stroke-linejoin="round"/></g>
  <g class="puff">${[[4, 76, 7], [-4, 72, 9], [-12, 78, 8]].map(([x, y, r], i) => `<circle class="pf pf${i}" cx="${x}" cy="${y}" r="${r}" fill="#eef4ff" opacity="0.7"/>`).join("")}</g>
  <g class="fogw fw1"><ellipse cx="24" cy="94" rx="22" ry="6" fill="#eef4ff" opacity="0.4"/><ellipse cx="100" cy="90" rx="20" ry="5" fill="#eef4ff" opacity="0.35"/><ellipse cx="62" cy="108" rx="34" ry="6" fill="#eef4ff" opacity="0.3"/></g></g></g>` };
