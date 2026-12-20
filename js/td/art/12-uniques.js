// ===== ESTUDI: DIBUIXOS · les criatures Úniques (regals: no ixen a l'altar) (un tros de js/td/art/) =====
// La Granoteta reina (el regal d'aniversari d'Alba) i el Tió (el regal de Nadal). Mateix estil que les altres: traços de
// neó, sense ulls ni boques. Peces que s'animen: .cape (la capa), .crown, .scepter (el ceptre, el que llança), .gifts
// (els regals del Tió, el que llança), .cap (la barretina), .blanket (la manta).
(() => {
const f = v => (+v).toFixed(1);
const WA = "#4fd1ff", LL = "#ffc23f", FR = "#6ee07a", FRD = "#123a1c";   // aigua, llum (or) i la pell de la granoteta
const WD = "#c8925a", WDD = "#2a1a0c", RD = "#ff4a4a", RDD = "#3a0c0c";  // fusta, barretina
// un regal: capsa amb la cinta i el llaç (centrat a x, y; costat s)
const gift = (x, y, s, c, r = LL) => `<g transform="translate(${f(x)} ${f(y)})"><rect x="${f(-s / 2)}" y="${f(-s / 2)}" width="${f(s)}" height="${f(s)}" rx="1.5" fill="${c}" opacity="0.85" stroke="#fff" stroke-width="0.8"/>
  <path d="M0 ${f(-s / 2)} V${f(s / 2)} M${f(-s / 2)} 0 H${f(s / 2)}" stroke="${r}" stroke-width="${f(s * 0.16)}"/>
  <path d="M0 ${f(-s / 2)} c${f(-s * 0.35)} ${f(-s * 0.4)} ${f(-s * 0.5)} ${f(-s * 0.05)} 0 0 c${f(s * 0.35)} ${f(-s * 0.4)} ${f(s * 0.5)} ${f(-s * 0.05)} 0 0" fill="none" stroke="${r}" stroke-width="1.4"/></g>`;

const A = {};
// Granoteta reina: asseguda damunt d'un nenúfar, amb la capa de fulles d'aigua darrere, la corona d'or amb una gota de
// llum i el ceptre (una vareta de jonc amb una gota d'aigua encesa) a la mà dreta
A.granreina = { svg: `${runeBase(WA)}<g class="b">
    <g class="lily"><ellipse cx="60" cy="100" rx="40" ry="9" fill="#0f2a1c"/>${tube("M24 100 A36 8 0 1 0 60 92 L58 100", FR, 1.8)}</g>
    <g class="cape"><path d="M34 52 C22 66 20 86 26 98 C40 92 80 92 94 98 C100 86 98 66 86 52 Z" fill="#0b2a3a" opacity="0.9"/>
      ${tube("M34 52 C22 66 20 86 26 98 M86 52 C98 66 100 86 94 98", WA, 2.2)}
      ${[[30, 74], [40, 86], [80, 86], [90, 74]].map(([x, y]) => tube(`M${x} ${y} q${x < 60 ? 6 : -6} -6 ${x < 60 ? 4 : -4} -14`, WA, 1.2)).join("")}</g>
    <path d="M40 94 C34 82 36 64 46 56 C52 52 68 52 74 56 C84 64 86 82 80 94 Z" fill="${FRD}"/>
    ${tube("M40 94 C34 82 36 64 46 56 C52 52 68 52 74 56 C84 64 86 82 80 94", FR, 2.6)}
    ${tube("M48 94 C46 86 50 76 60 74 C70 76 74 86 72 94", "#bff5a8", 1.4)}
    ${tube("M40 94 C32 94 28 98 34 100 M80 94 C88 94 92 98 86 100", FR, 2.2)}
    <g class="head"><path d="M42 58 C40 46 48 38 60 38 C72 38 80 46 78 58 Z" fill="${FRD}"/>${tube("M42 58 C40 46 48 38 60 38 C72 38 80 46 78 58", FR, 2.6)}
      ${[47, 73].map(x => `<circle cx="${x}" cy="40" r="6" fill="${FRD}"/>${tube(`M${x - 6} 41 A6 6 0 1 1 ${x + 6} 41`, FR, 2)}`).join("")}</g>
    <g class="crown"><path d="M47 32 L49 22 L54 28 L60 18 L66 28 L71 22 L73 32 Z" fill="#3a2a08"/>${tube("M47 32 L49 22 L54 28 L60 18 L66 28 L71 22 L73 32 Z", LL, 2)}
      <path d="M60 22 c-2 3 -2 5 0 6 c2 -1 2 -3 0 -6" fill="${WA}"/>${core(60, 25.5, WA, 1.6)}</g>
    ${tube("M44 70 C38 74 36 80 40 84", FR, 2.4)}
    ${tube("M76 70 C82 70 86 66 88 62", FR, 2.4)}
    <g class="al scepter">${tube("M88 86 L94 30", LL, 2.4)}<path d="M94 16 c-5 7 -5 12 0 14 c5 -2 5 -7 0 -14" fill="${WA}" opacity="0.85"/>${tube("M94 16 c-5 7 -5 12 0 14 c5 -2 5 -7 0 -14", WA, 1.4)}${core(94, 24, "#fff", 1.8)}</g>
  </g>${sparks(LL)}`,
  throw: { l: [94, 24] }, proj: `<g transform="rotate(30)">${tube("M0 10 L0 -4", LL, 2)}<path d="M0 -12 c-4 5 -4 8 0 9 c4 -1 4 -4 0 -9" fill="${WA}"/>${core(0, -7, "#fff", 1.4)}</g>` };

// Tió: el tronc ajagut amb les dues potes de pal, la barretina roja al cap, la manta de quadres que el tapa i una pila
// de regals al costat (els que va llançant: tornen a eixir de davall de la manta)
A.tio = { svg: `${runeBase(RD)}<g class="b">
    ${tube("M40 86 L36 104 M52 88 L50 104", WD, 3)}
    <g class="log"><path d="M26 58 H88 A10 16 0 0 1 88 90 H26 A10 16 0 0 1 26 58 Z" fill="${WDD}"/>
      ${tube("M26 58 H88 M26 90 H88", WD, 2.6)}${tube("M26 58 A10 16 0 0 0 26 90 A10 16 0 0 0 26 58", WD, 2.6)}
      ${tube("M24 66 A4 7 0 1 0 25 66 M23 70 A1.6 2.6 0 1 0 24 70", WD, 1.2)}
      ${tube("M44 66 q10 -3 20 0 M40 82 q14 3 28 0", "#7a5230", 1.2)}</g>
    <g class="blanket"><path d="M46 56 C50 52 90 52 96 58 L100 84 C92 90 56 92 48 86 Z" fill="#3a2a08" opacity="0.92"/>
      ${[56, 66, 76, 86].map(x => `<path d="M${x} 54 L${x + 2} 90" stroke="${RD}" stroke-width="2" opacity="0.8"/>`).join("")}
      ${[64, 74].map(y => `<path d="M47 ${y + 2} C60 ${y - 1} 86 ${y - 1} 98 ${y}" stroke="${RD}" stroke-width="2" opacity="0.8"/>`).join("")}
      ${tube("M46 56 C50 52 90 52 96 58 L100 84 C92 90 56 92 48 86 Z", LL, 1.8)}</g>
    <g class="cap"><path d="M18 60 C16 46 28 36 40 40 C46 42 44 50 38 52 C32 54 26 56 24 62 Z" fill="${RDD}"/>
      ${tube("M18 60 C16 46 28 36 40 40 C46 42 44 50 38 52 C32 54 26 56 24 62", RD, 2.4)}<circle cx="41" cy="45" r="3" fill="${RD}"/></g>
    <g class="gifts"><g class="al">${gift(84, 98, 12, "#c02a2a")}</g><g class="ar">${gift(98, 100, 9, "#2a8a3a", "#fff")}</g><g class="hop">${gift(92, 89, 8, "#2a5ac0")}</g></g>
  </g><g class="snow">${[[20, 30], [96, 30], [70, 20], [30, 18], [106, 52]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff" style="animation-delay:${i * 0.5}s"/>`).join("")}</g>`,
  throw: { l: [84, 98], r: [98, 100] }, proj: gift(0, 0, 12, "#c02a2a") };

Object.assign(TD_ART, A);
})();
