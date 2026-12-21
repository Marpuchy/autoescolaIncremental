// ===== ESTUDI: DIBUIXOS · les criatures Úniques (regals: no ixen a l'altar) (un tros de js/td/art/) =====
// La Granoteta reina (el regal d'aniversari d'Alba) i el Tió (el regal de Nadal). Mateix estil que les altres: traços de
// neó, sense boques; a diferència de les altres, porten ulls que parpellegen (ho va demanar Marc). Peces que s'animen: .cape (la capa), .crown, .scepter (el ceptre, el que llança), .gifts
// (els regals del Tió, el que llança), .cap (la barretina), .blanket (la manta), .collar, .ripple, .rays, .ember,
// .branch, .holly.
(() => {
const f = v => (+v).toFixed(1);
const WA = "#4fd1ff", LL = "#ffc23f", FR = "#6ee07a", FRD = "#123a1c";   // aigua, llum (or) i la pell de la granoteta
const WD = "#c8925a", WDD = "#2a1a0c", RD = "#ff4a4a", RDD = "#3a0c0c";  // fusta, barretina
// un regal: capsa amb la cinta i el llaç (centrat a x, y; costat s)
// un ull que parpelleja (.eye: la classe anima l'escala vertical): blanc, nineta, brillantor
const eye = (x, y, r, look = 0) => `<g class="eye"><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff"/><circle cx="${f(x + look)}" cy="${f(y + r * 0.12)}" r="${f(r * 0.52)}" fill="#14161c"/>
  <circle cx="${f(x + look - r * 0.2)}" cy="${f(y - r * 0.18)}" r="${f(r * 0.2)}" fill="#fff"/></g>`;
const gift = (x, y, s, c, r = LL) => `<g transform="translate(${f(x)} ${f(y)})"><rect x="${f(-s / 2)}" y="${f(-s / 2)}" width="${f(s)}" height="${f(s)}" rx="1.5" fill="${c}" opacity="0.85" stroke="#fff" stroke-width="0.8"/>
  <path d="M0 ${f(-s / 2)} V${f(s / 2)} M${f(-s / 2)} 0 H${f(s / 2)}" stroke="${r}" stroke-width="${f(s * 0.16)}"/>
  <path d="M0 ${f(-s / 2)} c${f(-s * 0.35)} ${f(-s * 0.4)} ${f(-s * 0.5)} ${f(-s * 0.05)} 0 0 c${f(s * 0.35)} ${f(-s * 0.4)} ${f(s * 0.5)} ${f(-s * 0.05)} 0 0" fill="none" stroke="${r}" stroke-width="1.4"/></g>`;

const A = {};
// Granoteta reina: ajupida damunt del seu nenúfar (amb un lotus i ones d'aigua), la capa reial de fulles d'aigua, el
// collaret d'or amb una gota, la corona de tres gemmes entre els dos ulls (que parpellegen) i el ceptre de jonc amb anells d'or i una gota d'aigua encesa dins d'una lluna d'or
A.granreina = { svg: `${runeBase(WA)}<g class="b">
    <g class="ripple">${[0, 1].map(k => `<ellipse cx="60" cy="101" rx="${46 + k * 7}" ry="${11 + k * 2}" fill="none" stroke="${WA}" stroke-width="0.8" opacity="${0.45 - k * 0.2}"/>`).join("")}</g>
    <g class="lily"><path d="M60 101 L74 92 A40 9.5 0 1 1 64 91.6 Z" fill="#0f3a22"/>${tube("M60 101 L74 92 A40 9.5 0 1 1 64 91.6 Z", FR, 1.6)}
      ${[[-34, 2], [-22, 7], [0, 8.5], [22, 7], [34, 3], [-30, -4], [-12, -7]].map(([dx, dy]) => `<path d="M60 101 L${60 + dx} ${101 + dy}" stroke="${FR}" stroke-width="0.7" opacity="0.55"/>`).join("")}
      <g transform="translate(38 104) scale(0.8)">${[-50, -20, 10, 40].map((a, i) => `<path d="M0 0 C-3 -5 -2 -9 0 -11 C2 -9 3 -5 0 0" fill="#ff8ad0" opacity="${0.75 + i * 0.05}" transform="rotate(${a})"/>`).join("")}<circle r="1.6" cy="-1" fill="${LL}"/></g></g>
    <g class="cape"><path d="M40 58 C28 68 22 84 20 98 L26 95 L31 99 L37 95 L43 99 L49 96 L71 96 L77 99 L83 95 L89 99 L94 95 L100 98 C98 84 92 68 80 58 Z" fill="#0b2a3a" opacity="0.95"/>
      <path d="M44 62 C36 72 32 84 31 94 M76 62 C84 72 88 84 89 94" stroke="#1e5a7a" stroke-width="5" opacity="0.6"/>
      ${tube("M40 58 C28 68 22 84 20 98 L26 95 L31 99 L37 95 L43 99 L49 96 M71 96 L77 99 L83 95 L89 99 L94 95 L100 98 C98 84 92 68 80 58", WA, 2)}
      ${[[27, 80], [93, 80], [33, 70], [87, 70]].map(([x, y]) => `<path d="M${x} ${y} q${x < 60 ? 4 : -4} -5 ${x < 60 ? 2 : -2} -10 q${x < 60 ? -4 : 4} 4 ${x < 60 ? -2 : 2} 10" fill="${WA}" opacity="0.35"/>`).join("")}</g>
    ${tube("M41 80 C30 80 28 92 33 96 M79 80 C90 80 92 92 87 96", FR, 2.4)}
    <path d="M38 97 C32 86 33 68 44 60 C50 56 70 56 76 60 C87 68 88 86 82 97 Z" fill="${FRD}"/>
    ${tube("M38 97 C32 86 33 68 44 60 M76 60 C87 68 88 86 82 97", FR, 2.6)}
    <path d="M47 96 C44 86 48 74 60 72 C72 74 76 86 73 96 Z" fill="#2f6a34" opacity="0.8"/>${tube("M47 96 C44 86 48 74 60 72 C72 74 76 86 73 96", "#cfffb8", 1.2)}
    ${[80, 86, 92].map(y => `<path d="M${50 + (y - 80) * 0.1} ${y} Q60 ${y + 2} ${70 - (y - 80) * 0.1} ${y}" stroke="#cfffb8" stroke-width="0.7" opacity="0.5" fill="none"/>`).join("")}
    ${[[30, 97, -1], [90, 97, 1]].map(([x, y, sg]) => `${tube(`M${x} ${y} l${-4 * sg} 3 M${x} ${y} l${-1 * sg} 4 M${x} ${y} l${2 * sg} 3.5`, FR, 1.6)}${[[-4, 3], [-1, 4], [2, 3.5]].map(([dx, dy]) => `<circle cx="${x + dx * sg}" cy="${y + dy}" r="1" fill="${FR}"/>`).join("")}`).join("")}
    <g class="head"><path d="M38 62 C36 50 44 42 60 42 C76 42 84 50 82 62 C76 60 44 60 38 62 Z" fill="${FRD}"/>
      ${tube("M38 62 C36 50 44 42 60 42 C76 42 84 50 82 62", FR, 2.6)}
      ${[45, 75].map(x => `<circle cx="${x}" cy="44" r="7" fill="${FRD}"/>${tube(`M${x - 7} 45 A7 7 0 1 1 ${x + 7} 45`, FR, 2.2)}${eye(x, 44.5, 4.4, x < 60 ? 0.8 : -0.8)}`).join("")}
</g>
    <g class="collar">${tube("M44 63 Q60 71 76 63", LL, 1.3)}${[0.18, 0.36, 0.64, 0.82].map(t => { const x = 44 + 32 * t, y = 63 + 16 * t * (1 - t); return `<circle cx="${f(x)}" cy="${f(y)}" r="1.1" fill="${LL}"/>`; }).join("")}
      <circle cx="60" cy="67.4" r="2" fill="${LL}"/><path d="M60 68 c-2.6 3.2 -2.6 5.4 0 6.4 c2.6 -1 2.6 -3.2 0 -6.4" fill="${WA}"/>${core(60, 71.8, WA, 1)}</g>
    <g class="crown"><path d="M49 37 L50 27 L54.5 32 L60 23 L65.5 32 L70 27 L71 37 Z" fill="#3a2a08"/>${tube("M49 37 L50 27 L54.5 32 L60 23 L65.5 32 L70 27 L71 37 Z", LL, 1.8)}
      ${tube("M49 37 H71", LL, 2.4)}${[52, 56, 64, 68].map(x => `<circle cx="${x}" cy="37" r="0.9" fill="#fff6c8"/>`).join("")}
      <path d="M60 26.5 c-2 3 -2 5 0 6 c2 -1 2 -3 0 -6" fill="${WA}"/>${core(60, 30, WA, 1.4)}
      <circle cx="50" cy="26.5" r="1.4" fill="#ff6a9a"/><circle cx="70" cy="26.5" r="1.4" fill="#ff6a9a"/></g>
    ${tube("M43 72 C38 76 38 82 44 84 C48 85 50 82 48 80", FR, 2.4)}
    ${tube("M77 72 C83 72 86 68 88 64", FR, 2.4)}<circle cx="88.5" cy="63" r="2.4" fill="${FR}"/>
    <g class="al scepter">${tube("M86 92 L94 30", "#9ad86a", 2.4)}${[44, 58, 72, 86].map(y => { const x = 86 + (92 - y) / 62 * 8; return tube(`M${f(x - 2)} ${y} h4`, LL, 1.6); }).join("")}
      ${tube("M88 22 A7 7 0 1 0 100 22", LL, 2)}<path d="M94 12 c-5 7 -5 12 0 14 c5 -2 5 -7 0 -14" fill="${WA}" opacity="0.9"/>${tube("M94 12 c-5 7 -5 12 0 14 c5 -2 5 -7 0 -14", WA, 1.4)}${core(94, 20, "#fff", 1.8)}
      <g class="rays">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M${f(94 + Math.cos(a * Math.PI / 180) * 12)} ${f(20 + Math.sin(a * Math.PI / 180) * 12)} l${f(Math.cos(a * Math.PI / 180) * 3)} ${f(Math.sin(a * Math.PI / 180) * 3)}" stroke="${LL}" stroke-width="1.1" stroke-linecap="round"/>`).join("")}</g></g>
  </g>${sparks(LL)}`,
  throw: { l: [94, 20] },
  proj: `<g transform="rotate(30)">${tube("M0 14 L0 -2", "#9ad86a", 2)}${tube("M-2 6 h4 M-2 0 h4", LL, 1.2)}${tube("M-6 -6 A6 6 0 1 0 6 -6", LL, 1.6)}<path d="M0 -15 c-4 5 -4 9 0 10 c4 -1 4 -5 0 -10" fill="${WA}"/>${core(0, -9, "#fff", 1.4)}</g>` };

// Tió: el tronc ajagut amb els ulls al tall de davant, l'escorça (línies i nusos), el tall de davant amb els anells i una brasa (és de foc), una
// branqueta amb fulles que li creix (és de natura), neu damunt, les dues potes de pal, la barretina amb un brot de grèvol,
// la manta de quadres amb serrell i, al costat, els regals (els que llança tornen a eixir de davall de la manta) i un bastó de caramel
A.tio = { svg: `${runeBase(RD)}<g class="b">
    <g class="cane">${tube("M14 104 L14 86 A4 4 0 0 1 22 86", "#ffffff", 2.6)}${[90, 95, 100].map(y => `<path d="M12.8 ${y} l2.4 -2" stroke="${RD}" stroke-width="1.6"/>`).join("")}<path d="M19.6 84.4 l2.2 1.6" stroke="${RD}" stroke-width="1.6"/></g>
    ${tube("M38 86 L33 104 M33 104 h-3 M52 88 L51 104 M51 104 h3", WD, 3)}
    <g class="log"><path d="M26 58 H88 A10 16 0 0 1 88 90 H26 A10 16 0 0 1 26 58 Z" fill="${WDD}"/>
      ${tube("M26 58 H88 M26 90 H88", WD, 2.6)}
      ${tube("M36 64 q8 -2 14 1 t14 -1 M34 72 q10 3 22 0 t20 1 M36 84 q12 -3 24 0 t16 -1", "#7a5230", 1.1)}
      <ellipse cx="58" cy="78" rx="3" ry="2" fill="none" stroke="#7a5230" stroke-width="1"/><ellipse cx="44" cy="68" rx="2" ry="1.4" fill="none" stroke="#7a5230" stroke-width="1"/>
      <g class="branch">${tube("M70 58 q2 -8 8 -12", WD, 1.8)}<path d="M77 47 c4 -5 9 -4 10 -2 c-3 3 -6 4 -10 2" fill="#4ae08a"/><path d="M74 51 c-2 -5 -7 -6 -9 -5 c1 4 5 6 9 5" fill="#3ac07a"/></g>
      <g class="face"><ellipse cx="26" cy="74" rx="10" ry="16" fill="#5a3a1e"/>${tube("M26 58 A10 16 0 0 0 26 90 A10 16 0 0 0 26 58", WD, 2.6)}
        ${[[7, 11], [4.6, 7.4], [2.2, 3.6]].map(([rx, ry]) => `<ellipse cx="26" cy="74" rx="${rx}" ry="${ry}" fill="none" stroke="#c8925a" stroke-width="0.9" opacity="0.8"/>`).join("")}
        <path d="M26 78 l-5 7 M26 78 l6 8" stroke="#3a2410" stroke-width="0.9"/><g class="ember"><circle cx="26" cy="82" r="3.4" fill="#ff7a2a" opacity="0.35"/><circle cx="26" cy="82" r="1.5" fill="#ffd23f"/></g>
        ${eye(22.2, 70, 2.9, -0.5)}${eye(29.6, 70, 2.9, -0.5)}</g></g>
    <g class="blanket"><path d="M48 56 C52 51 90 51 97 57 L101 84 C94 92 60 93 50 87 Z" fill="#3a2a08" opacity="0.94"/>
      ${[58, 68, 78, 88].map(x => `<path d="M${x} 53 L${x + 2.4} 90" stroke="${RD}" stroke-width="2.2" opacity="0.85"/><path d="M${x + 4} 53 L${x + 6} 90" stroke="#fff6c8" stroke-width="0.6" opacity="0.5"/>`).join("")}
      ${[64, 75].map(y => `<path d="M49 ${y + 2} C62 ${y - 1} 86 ${y - 1} 99 ${y}" stroke="${RD}" stroke-width="2.2" opacity="0.85"/>`).join("")}
      ${tube("M48 56 C52 51 90 51 97 57 L101 84 C94 92 60 93 50 87 Z", LL, 1.8)}
      <path d="M52 54 C56 49 62 50 66 52 C70 49 78 49 82 52 C86 50 93 52 95 56 C84 53 62 53 52 56 Z" fill="#eef4ff"/>${tube("M52 54 C56 49 62 50 66 52 C70 49 78 49 82 52 C86 50 93 52 95 56", "#ffffff", 1.1)}
      ${Array.from({ length: 9 }, (_, i) => { const x = 52 + i * 5.6, y = 88.5 + Math.sin(i / 8 * Math.PI) * 2.6; return `<path d="M${f(x)} ${f(y)} l0 3.2" stroke="${LL}" stroke-width="1.1" stroke-linecap="round"/>`; }).join("")}</g>
    <g class="cap"><path d="M16 62 C13 46 26 34 40 38 C47 40 46 49 39 51 C33 53 27 56 24 63 Z" fill="${RDD}"/>
      ${tube("M16 62 C13 46 26 34 40 38 C47 40 46 49 39 51 C33 53 27 56 24 63", RD, 2.4)}
      <path d="M16 62 C18 58 22 58 24 63" stroke="#a01a1a" stroke-width="4" fill="none"/>
      <g class="holly"><path d="M18 56 c-5 -2 -8 1 -9 3 c4 1 7 0 9 -3 M20 56 c2 -5 6 -6 8 -5 c-1 4 -4 6 -8 5" fill="#3ac07a"/>${[[18.6, 57.8], [21, 58.6], [19.6, 60.2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#ff3a3a"/>`).join("")}</g></g>
    <circle class="butt" cx="101" cy="80" r="1" fill="none"/>
    <g class="gifts"><g class="al">${gift(84, 98, 12, "#c02a2a")}</g><g class="ar">${gift(98, 100, 9, "#2a8a3a", "#fff")}</g><g class="hop">${gift(92, 89, 8, "#2a5ac0")}</g></g>
  </g><g class="snow">${[[20, 26], [96, 28], [70, 18], [34, 16], [108, 50], [8, 44], [56, 10]].map(([x, y], i) => `<path d="M${x} ${y - 2.4} V${y + 2.4} M${x - 2.1} ${y - 1.2} L${x + 2.1} ${y + 1.2} M${x - 2.1} ${y + 1.2} L${x + 2.1} ${y - 1.2}" stroke="#fff" stroke-width="0.8" style="animation-delay:${i * 0.45}s"/>`).join("")}</g>`,
  throw: { l: [84, 98], r: [98, 100], c: [101, 80] }, proj: gift(0, 0, 12, "#c02a2a") };

Object.assign(TD_ART, A);
})();
