// ===== ESTUDI: els còmics dels Cors (23/12) =====
// Quan aconseguiu el Cor d'un planeta, una pàgina de còmic conta com el van recuperar l'ajolot i la granoteta, junts.
// Les vinyetes ixen d'una en una (tocar, → o el botó) i al final es veu la pàgina sencera. Es guarda en td.comics i es pot
// tornar a llegir des de la vitrina de la nau. Per a un planeta nou: una entrada a TD_COMICS amb sis vinyetes.
//
// Cada vinyeta es dibuixa amb el centre a (0,0) i rep l'amplària i l'alçària que es veuran (W, H; com a mínim 400×300), així
// val igual per a la pàgina apaïsada (PC) i per a la vertical (mòbil).

const CM_INK = "#0b0d16";
// Les pàgines: mida i, per a cada vinyeta, les cantonades (en píxels de pàgina). Les vores tortes són del còmic
const CM_PAGES = {
  wide: { w: 1200, h: 764, p: [
    [[0, 0], [742, 0], [702, 226], [0, 226]], [[756, 0], [1200, 0], [1200, 226], [716, 226]],
    [[0, 240], [352, 240], [392, 530], [0, 530]], [[366, 240], [1200, 240], [1200, 530], [406, 530]],
    [[0, 544], [596, 544], [556, 764], [0, 764]], [[610, 544], [1200, 544], [1200, 764], [570, 764]]] },
  tall: { w: 400, h: 716, p: [
    [[0, 0], [400, 0], [400, 128], [0, 144]], [[0, 152], [190, 144.4], [204, 312], [0, 312]], [[198, 144], [400, 136], [400, 312], [212, 312]],
    [[0, 320], [400, 320], [400, 520], [0, 536]], [[0, 544], [204, 535.8], [190, 716], [0, 716]], [[212, 535.5], [400, 528], [400, 716], [198, 716]]] },
};

// ---------------------------------------------------------------- peces de dibuix
const cmRnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const cmF = n => +n.toFixed(1);
let cmUid = 0;
// un dibuix que porta id propis (clips): amb un sufix, perquè el mateix Cor hi ix diverses vegades (i la nau en té un d'amagat)
const cmIds = svg => { const k = `-c${++cmUid}`; return svg.replace(/\bid="([^"]+)"/g, `id="$1${k}"`).replace(/url\(#([^)]+)\)/g, `url(#$1${k})`); };
const cmRect = (W, H, fill, extra = "") => `<rect x="${-W / 2 - 4}" y="${-H / 2 - 4}" width="${W + 8}" height="${H + 8}" fill="${fill}" ${extra}/>`;
// l'ajolot («informatic») o la granoteta («forestal»), amb els peus a y; el de qui juga, amb la roba que porta
function cmWho(base, x, y, size, { rot = 0, flip = false, cls = "" } = {}) {
  const r = tdRoom, mine = tdBase(r) === base; let svg;
  try { if (!mine) tdRoom = base; svg = tdStudentSvg(mine ? td.equipped : [], `x="${-size / 2}" y="${cmF(-size * 0.95)}" width="${size}" height="${size}"`); } finally { tdRoom = r; }
  return `<g transform="translate(${cmF(x)} ${cmF(y)}) rotate(${rot})${flip ? " scale(-1 1)" : ""}"><g class="${cls}">${svg}</g></g>`;
}
const cmHeart = (pl, x, y, s, cls = "") => `<g transform="translate(${cmF(x)} ${cmF(y)}) scale(${s})"><g class="${cls}">${cmIds(tdHeartSvg(pl))}</g></g>`;
const cmFoe = (id, x, y, size, rot = 0, cls = "") => `<g transform="translate(${cmF(x)} ${cmF(y)}) rotate(${rot})"><g class="${cls}">${tdEnemySvg(id).replace(/<svg /, `<svg x="${-size / 2}" y="${-size / 2}" width="${size}" height="${size}" `)}</g></g>`;
// ratlles de velocitat: falques que van de la vora cap al centre
function cmLines(W, H, x, y, r, col, op, n = 46, seed = 9) {
  const q = cmRnd(seed), R = Math.hypot(W, H); let d = "";
  for (let i = 0; i < n; i++) { const a = (i + q() * 0.7) / n * Math.PI * 2, w = 0.008 + q() * 0.022, r0 = r * (0.9 + q() * 0.7);
    d += `M${cmF(x + Math.cos(a) * r0)} ${cmF(y + Math.sin(a) * r0)}L${cmF(x + Math.cos(a - w) * R)} ${cmF(y + Math.sin(a - w) * R)}L${cmF(x + Math.cos(a + w) * R)} ${cmF(y + Math.sin(a + w) * R)}Z`; }
  return `<path d="${d}" fill="${col}" opacity="${op}"/>`;
}
// trama de punts, com la d'un còmic imprés: més grossos cap avall (o cap amunt)
function cmDots(W, H, col, op, { up = false, from = 0.35, step = 13 } = {}) {
  let d = ""; const rows = Math.ceil(H * (1 - from) / step);
  for (let j = 0; j <= rows; j++) { const r = 0.6 + 4.6 * j / rows, y = (up ? -1 : 1) * (H / 2 - (rows - j) * step);
    for (let x = -W / 2 + (j % 2) * step / 2; x <= W / 2; x += step) d += `M${cmF(x - r)} ${cmF(y)}a${cmF(r)} ${cmF(r)} 0 1 0 ${cmF(2 * r)} 0a${cmF(r)} ${cmF(r)} 0 1 0 ${cmF(-2 * r)} 0`; }
  return `<path d="${d}" fill="${col}" opacity="${op}"/>`;
}
// taca de tinta de vores rebels (l'Oblit no té cara: és un forat)
function cmBlob(x, y, rx, ry, n, amp, seed) {
  const q = cmRnd(seed), P = Array.from({ length: n * 2 }, (_, i) => { const a = i / (n * 2) * Math.PI * 2, k = i % 2 ? 1 + amp * (0.5 + q()) : 1 - amp * 0.35 * q(); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; });
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], m0 = mid(P[P.length - 1], P[0]);
  return `M${cmF(m0[0])} ${cmF(m0[1])}` + P.map((p, i) => { const m = mid(p, P[(i + 1) % P.length]); return `Q${cmF(p[0])} ${cmF(p[1])} ${cmF(m[0])} ${cmF(m[1])}`; }).join("") + "Z";
}
// tentacle: ample al principi i acabat en punta (x0,y0) → (x1,y1), corbat k
function cmArm(x0, y0, x1, y1, w, k) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const c = t => [x0 + dx * t + nx * k * L * (t < 0.5 ? 1 : -0.6), y0 + dy * t + ny * k * L * (t < 0.5 ? 1 : -0.6)], a = c(0.33), b = c(0.72);
  const at = (p, s) => `${cmF(p[0] + nx * s)} ${cmF(p[1] + ny * s)}`;
  return `M${at([x0, y0], w)}C${at(a, w * 0.8)} ${at(b, w * 0.45)} ${cmF(x1)} ${cmF(y1)}C${at(b, -w * 0.45)} ${at(a, -w * 0.8)} ${at([x0, y0], -w)}Z`;
}
const cmSfx = (t, x, y, size, col, rot = -8) => `<g transform="translate(${cmF(x)} ${cmF(y)}) rotate(${rot})"><text class="cm-sfx" text-anchor="middle" font-size="${size}" fill="${col}" stroke="${CM_INK}" stroke-width="${cmF(size * 0.17)}">${t}</text></g>`;
const cmStar = (x, y, r, fill = "#ffe27a") => `<path d="M${cmF(x)} ${cmF(y - r)}l${cmF(r * 0.28)} ${cmF(r * 0.72)}l${cmF(r * 0.72)} ${cmF(r * 0.28)}l${cmF(-r * 0.72)} ${cmF(r * 0.28)}l${cmF(-r * 0.28)} ${cmF(r * 0.72)}l${cmF(-r * 0.28)} ${cmF(-r * 0.72)}l${cmF(-r * 0.72)} ${cmF(-r * 0.28)}l${cmF(r * 0.72)} ${cmF(-r * 0.28)}Z" fill="${fill}"/>`;
const cmLeaf = (x, y, r, a, fill = "#8fe06a") => `<path transform="translate(${cmF(x)} ${cmF(y)}) rotate(${cmF(a)})" d="M${-r} 0Q0 ${-r * 0.8} ${r} 0Q0 ${r * 0.8} ${-r} 0ZM${-r * 0.8} 0H${r * 0.7}" fill="${fill}" stroke="#1f4a22" stroke-width="1.4"/>`;
const cmSky = (W, H, n, seed, col = "#fff") => { const q = cmRnd(seed); return Array.from({ length: n }, () => `<circle cx="${cmF((q() - 0.5) * W)}" cy="${cmF((q() - 0.5) * H)}" r="${cmF(0.6 + q() * 1.6)}" fill="${col}" opacity="${cmF(0.3 + q() * 0.6)}"/>`).join(""); };
const cmBubbles = (W, H, n, seed) => { const q = cmRnd(seed); return Array.from({ length: n }, () => { const r = 2 + q() * 7, x = (q() - 0.5) * W, y = (q() - 0.5) * H; return `<circle cx="${cmF(x)}" cy="${cmF(y)}" r="${cmF(r)}" fill="#bff4ff" fill-opacity="0.12" stroke="#bff4ff" stroke-width="1.3" opacity="0.7"/><path d="M${cmF(x - r * 0.5)} ${cmF(y - r * 0.2)}q${cmF(r * 0.1)} ${cmF(-r * 0.4)} ${cmF(r * 0.5)} ${cmF(-r * 0.4)}" stroke="#fff" stroke-width="1.2" fill="none" opacity="0.8"/>`; }).join(""); };
// un raig de màgia: el feix (dos tons) i el que porta dins (estreles o fulles)
function cmRay(x0, y0, x1, y1, w, kind, seed) {
  const star = kind === "star", c = star ? ["#7a5cff", "#cfc4ff"] : ["#3fae4a", "#d6ffb0"], q = cmRnd(seed), n = Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0) / 34));
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, taper = k => `M${cmF(x0 + nx * w * 0.35 * k)} ${cmF(y0 + ny * w * 0.35 * k)}L${cmF(x1 + nx * w * k)} ${cmF(y1 + ny * w * k)}L${cmF(x1 - nx * w * k)} ${cmF(y1 - ny * w * k)}L${cmF(x0 - nx * w * 0.35 * k)} ${cmF(y0 - ny * w * 0.35 * k)}Z`;
  return `<path d="${taper(1)}" fill="${c[0]}" opacity="0.55"/><path class="cm-beat" d="${taper(0.5)}" fill="${c[1]}"/>` + Array.from({ length: n }, (_, i) => { const t = (i + 0.4 + q() * 0.4) / n, s = (q() - 0.5) * w * 1.8, x = x0 + dx * t + nx * s, y = y0 + dy * t + ny * s, r = 6 + q() * 6;
    return star ? cmStar(x, y, r, i % 3 ? "#ffe27a" : "#fff") : cmLeaf(x, y, r + 1, q() * 360, i % 3 ? "#8fe06a" : "#e6ffb8"); }).join("");
}

// ---------------------------------------------------------------- la Terra
// les dues sales, partides per una diagonal: a l'esquerra la de l'ajolot i a la dreta la de la granoteta
const cmSplit = (W, H, L, R, line = "#f4efe2") => { const k = H * 0.16, id = `cms${++cmUid}`;
  return `<clipPath id="${id}a"><path d="M${-W / 2 - 4} ${-H / 2 - 4}H${k}L${-k} ${H / 2 + 4}H${-W / 2 - 4}Z"/></clipPath><clipPath id="${id}b"><path d="M${W / 2 + 4} ${-H / 2 - 4}H${k}L${-k} ${H / 2 + 4}H${W / 2 + 4}Z"/></clipPath>
    <g clip-path="url(#${id}a)">${L}</g><g clip-path="url(#${id}b)">${R}</g><path d="M${k} ${-H / 2 - 6}L${-k} ${H / 2 + 6}" stroke="${CM_INK}" stroke-width="13"/><path d="M${k} ${-H / 2 - 6}L${-k} ${H / 2 + 6}" stroke="${line}" stroke-width="6"/>`; };
const cmBooks = (x, y, w, seed, cols) => { const q = cmRnd(seed); let out = "", at = x; while (at < x + w - 8) { const b = 8 + q() * 9, h = 26 + q() * 16; out += `<rect x="${cmF(at)}" y="${cmF(y - h)}" width="${cmF(b)}" height="${cmF(h)}" fill="${cols[Math.floor(q() * cols.length)]}" stroke="${CM_INK}" stroke-width="1.6"/>`; at += b + 1; }
  return out + `<rect x="${x - 4}" y="${y}" width="${w + 8}" height="6" fill="#3a2a22" stroke="${CM_INK}" stroke-width="1.6"/>`; };
const cmPine = (x, y, h, fill) => `<path d="M${cmF(x)} ${cmF(y - h)}L${cmF(x + h * 0.26)} ${cmF(y - h * 0.45)}H${cmF(x + h * 0.13)}L${cmF(x + h * 0.36)} ${cmF(y)}H${cmF(x - h * 0.36)}L${cmF(x - h * 0.13)} ${cmF(y - h * 0.45)}H${cmF(x - h * 0.26)}Z" fill="${fill}"/>`;
const cmOblit = (W, H, x, y, s, seed) => `<path d="${cmBlob(x, y, 150 * s, 92 * s, 13, 0.34, seed)}" fill="#565d70"/><path class="cm-drift" d="${cmBlob(x, y, 138 * s, 82 * s, 13, 0.34, seed + 3)}" fill="#12131c"/>`;
// les lletres i els símbols que l'Oblit es menja
const cmLetters = (pts, col = "#e8ecf6") => pts.map(([t, x, y, s, r, o]) => `<text x="${cmF(x)}" y="${cmF(y)}" transform="rotate(${r} ${cmF(x)} ${cmF(y)})" font-size="${s}" font-weight="800" font-family="Georgia, serif" fill="${col}" opacity="${o}">${t}</text>`).join("");
const cmShield = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#12131c" opacity="0.5"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#8a93aa" stroke-width="5" stroke-dasharray="26 9"/><circle cx="${x}" cy="${y}" r="${r + 8}" fill="none" stroke="#565d70" stroke-width="3" stroke-dasharray="6 14"/>`;

const TD_COMICS = {
  terra: { title: "El Cor de la Terra", end: "Queden més planetes.", bg: "#101a2c", panels: [
    { cap: "Cadascú a la seua sala, van estudiar els sis mons fins al final.", at: "tl", draw: (W, H) => { const f = H / 2 - 18;
      return cmSplit(W, H,
        `${cmRect(W, H, "#2c2560")}${cmDots(W, H, "#17123a", 0.7)}<circle cx="${-W * 0.4}" cy="-10" r="120" fill="#7a5cff" opacity="0.25"/>
          ${cmBooks(-W / 2 + 30, 22, W * 0.15, 5, ["#7a5cff", "#4ad8ff", "#ff8ab0", "#cfc4ff"])}
          <path d="M${-W / 2} ${f - 6}H0V${H / 2 + 6}H${-W / 2}Z" fill="#15102e" stroke="${CM_INK}" stroke-width="3"/>
          <g transform="translate(${-W * 0.41} ${f - 6})"><path d="M-10 0V-16H10V0Z" fill="#3a3560" stroke="${CM_INK}" stroke-width="2.5"/><rect x="-44" y="-76" width="88" height="62" rx="6" fill="#0f1430" stroke="${CM_INK}" stroke-width="4"/><path class="cm-beat" d="M-32 -62H4M-32 -51H20M-20 -40H28M-20 -29H8" stroke="#7fffd0" stroke-width="4.5" stroke-linecap="round"/></g>
          ${cmWho("informatic", -W * 0.2, f + 6, 172)}`,
        `${cmRect(W, H, "#1f5a3c")}${cmDots(W, H, "#0e2f22", 0.7)}<circle cx="${W * 0.36}" cy="${-H * 0.24}" r="38" fill="#fff3b0"/><circle cx="${W * 0.36}" cy="${-H * 0.24}" r="58" fill="#fff3b0" opacity="0.2"/>
          ${[[0.1, 120, "#17452f"], [0.22, 160, "#17452f"], [0.33, 126, "#17452f"], [0.46, 170, "#17452f"], [0.15, 84, "#0f3323"], [0.41, 96, "#0f3323"], [0.49, 78, "#0f3323"]].map(([k, h, c]) => cmPine(W * k, f, h, c)).join("")}
          <path d="M${-W / 2} ${f - 6}H${W / 2 + 6}V${H / 2 + 6}H${-W / 2}Z" fill="#0c2a1c" stroke="${CM_INK}" stroke-width="3"/>
          ${cmWho("forestal", W * 0.23, f + 4, 168)}`); } },
    { cap: "Però l'Oblit ja tenia el Cor.", at: "bl", draw: (W, H) => `${cmRect(W, H, "#8b93a6")}${cmDots(W, H, "#5b6377", 0.75, { up: true, from: 0.2 })}
        ${cmOblit(W, H, 10, -64, 1.08, 21)}
        ${cmHeart("terra", 10, 6, 1.12, "cm-float")}
        <path d="${cmArm(-120, -78, 34, 40, 21, 0.4)}${cmArm(138, -70, -22, 30, 21, -0.42)}${cmArm(70, -96, 44, 6, 13, -0.3)}" fill="#2b2f42" stroke="#12131c" stroke-width="3"/>
        ${cmLetters([["a", -178, 74, 34, -14, 1], ["∑", -128, 88, 40, 18, 1], ["9", 150, 96, 38, 20, 1], ["ß", 190, 40, 32, -20, 1], ["{ }", -186, 4, 28, 12, 1], ["ñ", 100, 126, 32, -10, 1]], "#1b2030") + cmLetters([["e", -96, -60, 24, 30, 0.5], ["π", 104, -72, 26, -24, 0.5], ["7", -40, -108, 20, 14, 0.3], ["o", 60, -112, 18, -14, 0.3]])}` },
    { cap: "Pel mateix costat, no hi havia manera.", at: "tl", draw: (W, H) => { const f = H / 2 - 14, hx = W / 2 - 84;
      return `${cmRect(W, H, "#e9a23b")}${cmLines(W, H, hx, 0, 84, "#c97a1e", 0.75, 34, 4)}${cmDots(W, H, "#8a4a12", 0.35)}
        ${cmShield(hx, 0, 70)}${cmHeart("terra", hx, 0, 0.86)}
        ${cmRay(-W / 2 + 128, -4, hx - 76, -14, 13, "star", 3)}${cmRay(-W / 2 + 128, 72, hx - 66, 30, 13, "leaf", 8)}
        <path d="${cmBlob(hx - 76, -14, 22, 24, 8, 0.7, 6)}${cmBlob(hx - 66, 32, 20, 20, 8, 0.7, 11)}" fill="#fff" stroke="${CM_INK}" stroke-width="3"/>
        ${cmWho("informatic", -W / 2 + 88, f - 82, 128, { rot: 7 })}${cmWho("forestal", -W / 2 + 84, f, 116, { rot: 5 })}
        ${cmSfx("TOC!", hx - 18, 118, 52, "#fff", -8)}`; } },
    { cap: "Un per cada costat, a la vegada: ara sí.", at: "tl", big: true, draw: (W, H) => { const f = H / 2 - 24, q = cmRnd(12), sx = W * 0.35;
      return `${cmRect(W, H, "#17224a")}${cmLines(W, H, 0, 0, 96, "#5ad8ff", 0.5, 58, 7)}${cmLines(W, H, 0, 0, 120, "#fff", 0.35, 34, 15)}
        ${Array.from({ length: 13 }, (_, i) => { const a = i / 13 * Math.PI * 2 + q() * 0.3, d = 112 + q() * 62, x = Math.cos(a) * d * 1.25, y = Math.sin(a) * d * 0.82; return `<path class="cm-shard" style="--i:${i % 4}" d="${cmBlob(x, y, 15 + q() * 14, 11 + q() * 10, 5, 0.4, 30 + i)}" fill="#12131c" stroke="#8a93aa" stroke-width="2"/>`; }).join("")}
        ${cmRay(-sx + 52, 26, -18, 4, 24, "star", 5)}${cmRay(sx - 52, 26, 18, 4, 24, "leaf", 6)}
        <circle r="92" fill="#fff" opacity="0.28" class="cm-beat"/><path d="${cmBlob(0, 0, 74, 70, 14, 0.42, 5)}" fill="#fff6c8" stroke="${CM_INK}" stroke-width="3"/>${cmHeart("terra", 0, 0, 1.18)}
        ${cmWho("informatic", -sx, f, 184, { rot: 9, cls: "cm-push" })}${cmWho("forestal", sx, f, 176, { rot: -9, cls: "cm-push r" })}
        ${cmSfx("CRAC!", W > 620 ? W * 0.17 : 0, W > 620 ? -H / 2 + 82 : H / 2 - 18, W > 620 ? 72 : 50, "#ffd23f", -7)}`; } },
    { cap: "Els savis els van dir: «Guardeu-lo vosaltres dos».", at: "tl", draw: (W, H) => { const g = H / 2 - 62;
      return `${cmRect(W, H, "#f0c46a")}<circle cy="-16" r="${H * 0.62}" fill="#ffe7a8"/><circle cy="-16" r="${H * 0.4}" fill="#fff6d8"/>${cmDots(W, H, "#c4803a", 0.4, { from: 0.5 })}
        <path d="M${-W / 2 - 6} ${g + 8}Q${-W / 4} ${g - 14} 0 ${g + 6}T${W / 2 + 6} ${g}V${H / 2 + 6}H${-W / 2 - 6}Z" fill="#7a9a4a" stroke="${CM_INK}" stroke-width="3"/>
        ${cmHeart("terra", 0, -26, 1.05, "cm-float")}
        ${/* la mussola vella, dalt d'una soca */""}<g transform="translate(${cmF(-Math.max(126, W * 0.24))} ${g})" stroke="${CM_INK}" stroke-width="3" stroke-linejoin="round"><path d="M-34 12L-28 -34H28L34 12Z" fill="#7a5232"/><ellipse cy="-34" rx="28" ry="8" fill="#c99a62"/><path d="M-30 -66C-32 -108 -26 -122 -30 -134L-12 -124Q0 -128 12 -124L30 -134C26 -122 32 -108 30 -66Q26 -36 0 -36Q-26 -36 -30 -66Z" fill="#b98a5a"/><path d="M-17 -72Q0 -86 17 -72Q18 -42 0 -41Q-18 -42 -17 -72Z" fill="#f2e2c0" stroke="none"/><path d="M-9 -66l4 5l5 -5l5 5l5 -5M-7 -54l3 4l4 -4l4 4l4 -4" fill="none" stroke="#b98a5a" stroke-width="2.4"/><circle cx="-12" cy="-104" r="12" fill="#fff6dc"/><circle cx="12" cy="-104" r="12" fill="#fff6dc"/><circle cx="-10" cy="-103" r="5" fill="${CM_INK}" stroke="none"/><circle cx="10" cy="-103" r="5" fill="${CM_INK}" stroke="none"/><path d="M-4 -97H4L0 -88Z" fill="#e8a02a"/></g>
        ${/* la tortuga centenària */""}<g transform="translate(${cmF(Math.max(110, W * 0.24))} ${g + 8})" stroke="${CM_INK}" stroke-width="3" stroke-linejoin="round"><path d="M28 -4V14H42V-6M-22 -4V14H-8V-6" fill="#8aa25a"/><path d="M-34 -22C-50 -30 -48 -62 -64 -66C-82 -68 -86 -48 -76 -42C-66 -36 -62 -16 -44 -6Z" fill="#8aa25a"/><path d="M-46 -4C-46 -58 -20 -78 8 -78C38 -78 58 -52 60 -4Q8 10 -46 -4Z" fill="#5a7a3a"/><path d="M-20 -52L8 -62L34 -50L28 -24L-12 -24ZM-20 -52L-36 -40M8 -62V-77M34 -50L48 -42M28 -24L38 -1M-12 -24L-24 0" fill="none" stroke="#33501f" stroke-width="2.6"/><circle cx="-71" cy="-56" r="3.4" fill="${CM_INK}" stroke="none"/><path d="M-79 -46q5 3 9 1" fill="none" stroke-width="2"/></g>`; } },
    { cap: "I des d'aquell dia, la Terra dorm a la nau.", at: "tl", draw: (W, H) => { const f = H / 2 - 16;
      return `${cmRect(W, H, "#252b4c")}<rect x="${-W / 2 + 20}" y="${-H / 2 + 22}" width="${W - 40}" height="${H * 0.5}" rx="26" fill="#070a18" stroke="${CM_INK}" stroke-width="9"/><g transform="translate(0 ${-H * 0.2})">${cmSky(W - 66, H * 0.42, 46, 3)}</g>
        <path d="M${-W * 0.17} ${-H / 2 + 24}V${-H / 2 + 22 + H * 0.5}M${W * 0.17} ${-H / 2 + 24}V${-H / 2 + 22 + H * 0.5}" stroke="#3a4270" stroke-width="9"/>
        ${cmDots(W, H, "#121630", 0.6, { from: 0.62 })}<path d="M${-W / 2 - 4} ${f - 10}H${W / 2 + 4}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#161a34" stroke="${CM_INK}" stroke-width="3"/>
        <path d="M-150 ${f + 8}L-50 -66H50L150 ${f + 8}Z" fill="#7fffd0" opacity="0.13" class="cm-beat"/>
        <path d="M-46 ${f}L-34 ${f - 62}H34L46 ${f}Z" fill="#4a5488" stroke="${CM_INK}" stroke-width="3.5"/><path d="M-30 ${f - 40}H30" stroke="#7fffd0" stroke-width="4" class="cm-beat"/>
        ${cmHeart("terra", 0, f - 122, 0.92, "cm-float")}<path d="M-46 ${f - 62}V${f - 150}Q-46 ${f - 196} 0 ${f - 196}Q46 ${f - 196} 46 ${f - 150}V${f - 62}Z" fill="#bff4ff" fill-opacity="0.12" stroke="#cfe8ff" stroke-width="3.5"/><path d="M-34 ${f - 80}V${f - 146}Q-33 ${f - 170} -18 ${f - 180}" stroke="#fff" stroke-width="4" fill="none" opacity="0.6" stroke-linecap="round"/>
        ${cmWho("informatic", -124, f + 4, 142, { rot: 3 })}${cmWho("forestal", 124, f + 2, 138, { rot: -3 })}`; } },
  ] },

  // ---------------------------------------------------------------- l'Abisme
  abisme: { title: "El Cor de l'Abisme", end: "Ja en són dos.", bg: "#041420", panels: [
    { cap: "L'Estació i la Cúpula: dues finestres al mateix fons.", at: "tl", draw: (W, H) => { const f = H / 2 - 18;
      const win = (x, y, r, sea, rim, inside) => `<circle cx="${cmF(x)}" cy="${cmF(y)}" r="${r}" fill="${sea}" stroke="${CM_INK}" stroke-width="17"/><circle cx="${cmF(x)}" cy="${cmF(y)}" r="${r}" fill="none" stroke="${rim}" stroke-width="9"/>${inside}`;
      return cmSplit(W, H,
        `${cmRect(W, H, "#16264a")}${cmDots(W, H, "#0a1430", 0.7)}${win(-W * 0.38, 34, 58, "#04101e", "#5a7ab0", `<path class="cm-beat" d="M${-W * 0.38 - 44} 46q44 -40 88 -6" stroke="#5ad8ff" stroke-width="3" fill="none" stroke-dasharray="8 8"/>`)}
          <path d="M${-W / 2} ${-H / 2 + 26}Q${-W / 4} ${-H / 2 + 84} 60 ${-H / 2 + 14}" stroke="${CM_INK}" stroke-width="15" fill="none"/><path d="M${-W / 2} ${-H / 2 + 26}Q${-W / 4} ${-H / 2 + 84} 60 ${-H / 2 + 14}" stroke="#e8a02a" stroke-width="8" fill="none"/>
          <path d="M${-W / 2} ${f - 6}H0V${H / 2 + 6}H${-W / 2}Z" fill="#0a1226" stroke="${CM_INK}" stroke-width="3"/>${cmWho("informatic", -W * 0.19, f + 6, 172)}`,
        `${cmRect(W, H, "#0f5a5e")}${cmDots(W, H, "#063038", 0.7)}${[0.08, 0.13, 0.35, 0.39, 0.44, 0.48, 0.1, 0.42].map((k, i) => { const x = W * k, h = H * (0.62 + (i % 3) * 0.14); return `<path class="cm-sway" d="M${cmF(x)} ${f}C${cmF(x - 22)} ${cmF(f - h * 0.35)} ${cmF(x + 22)} ${cmF(f - h * 0.65)} ${cmF(x)} ${cmF(f - h)}" stroke="${i % 2 ? "#7a9a3a" : "#4a7a2e"}" stroke-width="${15 - (i % 3) * 3}" fill="none" stroke-linecap="round"/>`; }).join("")}
          ${cmBubbles(W, H, 16, 5)}<path d="M${-W / 2} ${f - 6}H${W / 2 + 6}V${H / 2 + 6}H${-W / 2}Z" fill="#06262a" stroke="${CM_INK}" stroke-width="3"/>${cmWho("forestal", W * 0.24, f + 4, 168)}`, "#bff4ff"); } },
    { cap: "Al fons del Remolí, el Silenci i la Marea Negra no el soltaven.", at: "bl", draw: (W, H) => `${cmRect(W, H, "#0c3350")}
        <g class="cm-spin">${[230, 186, 144, 104].map((r, i) => `<circle r="${r}" fill="none" stroke="${i % 2 ? "#5ad8ff" : "#1f6a94"}" stroke-width="${15 - i * 2}" stroke-dasharray="${r * 1.5} ${r * 0.62}" opacity="0.55" stroke-linecap="round" transform="rotate(${i * 67})"/>`).join("")}</g>
        ${cmDots(W, H, "#04101e", 0.6, { from: 0.45 })}
        ${cmFoe("silenci", -Math.min(W * 0.31, 150), -38, 188, -6)}${cmFoe("reina", Math.min(W * 0.31, 150), -34, 192, 6)}
        ${cmHeart("abisme", 0, -6, 1, "cm-float")}
        <path d="${cmArm(-120, 40, 22, 26, 14, 0.24)}${cmArm(124, 44, -20, 6, 14, -0.24)}" fill="#050409" stroke="#3a2a58" stroke-width="2.4"/>` },
    { cap: "I de colp, van apagar la llum.", at: "tl", draw: (W, H) => { const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`;
      return `${cmRect(W, H, "#030409")}${cmDots(W, H, "#0c1020", 0.9, { from: 0.55 })}
        <g class="cm-blink">${eye(-114, 34, 9)}${eye(-62, 34, 9)}<ellipse cx="-88" cy="64" rx="7" ry="9" fill="none" stroke="#fff" stroke-width="4"/></g>
        <g class="cm-blink b">${eye(62, 24, 24)}${eye(122, 24, 24)}<circle cx="56" cy="26" r="13" fill="#030409"/><circle cx="116" cy="26" r="13" fill="#030409"/><circle cx="61" cy="20" r="4" fill="#fff"/><circle cx="121" cy="20" r="4" fill="#fff"/></g>
        <text x="10" y="-22" class="cm-sfx" text-anchor="middle" font-size="44" fill="#7d88a8" transform="rotate(-5)">clic.</text>`; } },
    { cap: "Un cable des de l'Estació. Un kelp des de la Cúpula. I un nus.", at: "tl", big: true, draw: (W, H) => { const f = H / 2 - 22, sx = W * 0.36;
      const rope = (d, a, b, w) => `<path d="${d}" stroke="${CM_INK}" stroke-width="${w + 7}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${a}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path class="cm-beat" d="${d}" stroke="${b}" stroke-width="${w * 0.35}" fill="none" stroke-linecap="round" stroke-dasharray="4 18"/>`;
      return `${cmRect(W, H, "#06314a")}${cmLines(W, H, 0, 6, 104, "#7fffd0", 0.42, 56, 11)}${cmLines(W, H, 0, 6, 126, "#fff", 0.3, 32, 19)}
        ${cmFoe("silenci", -W * (W > 620 ? 0.17 : 0.24), -H * 0.27, 112, -34, "cm-away")}${cmFoe("reina", W * (W > 620 ? 0.17 : 0.24), -H * 0.25, 116, 32, "cm-away r")}
        <circle cy="6" r="96" fill="#fff" opacity="0.25" class="cm-beat"/><path d="${cmBlob(0, 6, 76, 72, 15, 0.4, 9)}" fill="#d8fff2" stroke="${CM_INK}" stroke-width="3"/>${cmHeart("abisme", 0, 4, 1.18)}
        ${rope(`M${-sx + 40} ${f - 46}C${-sx + 110} ${f + 6} -90 70 -46 40C-10 16 26 60 58 34`, "#e8a02a", "#fff6c8", 11)}
        ${rope(`M${sx - 40} ${f - 46}C${sx - 110} ${f + 6} 90 78 48 48C10 20 -26 66 -60 42`, "#5a9a3a", "#d6ffb0", 12)}
        ${[[0.25, 30], [0.42, -20], [0.6, 24]].map(([k, a]) => cmLeaf(sx - 44 - (sx - 110) * k, f - 30 - k * 22, 13, a + 150, "#7ac84e")).join("")}
        ${cmBubbles(W, H, 18, 8)}${cmWho("informatic", -sx, f, 184, { rot: -8, cls: "cm-push l" })}${cmWho("forestal", sx, f, 176, { rot: 8, cls: "cm-push rr" })}
        ${cmSfx("FLAAASH!", 0, H / 2 - 16, W > 620 ? 62 : 44, "#7fffd0", -4)}`; } },
    { cap: "Els savis del fons només van dir: «Ara és cosa vostra».", at: "tl", draw: (W, H) => `${cmRect(W, H, "#0a2a44")}<circle cy="-14" r="${H * 0.58}" fill="#12466a"/><circle cy="-14" r="${H * 0.36}" fill="#1f6a94"/>${cmDots(W, H, "#04101e", 0.55, { from: 0.4 })}${cmBubbles(W, H, 12, 3)}
        ${cmHeart("abisme", 0, -22, 1.05, "cm-float")}
        ${/* el rap vell, amb el fanalet */""}<g transform="translate(${cmF(-Math.max(124, W * 0.22))} 22) scale(1.12)" stroke="${CM_INK}" stroke-width="3" stroke-linejoin="round"><path d="M-6 -44C4 -84 40 -84 46 -62" fill="none" stroke="#5a7ab0" stroke-width="5"/><circle cx="47" cy="-54" r="24" fill="#ffe27a" opacity="0.25" stroke="none" class="cm-beat"/><circle cx="47" cy="-54" r="9" fill="#fff3b0"/><path d="M-46 0L-76 -28Q-66 0 -76 30Z" fill="#33507e"/><path d="M-50 0C-44 -42 -8 -52 20 -40C40 -30 50 -14 48 2C46 34 14 48 -10 44C-34 40 -48 24 -50 0Z" fill="#46679a"/><path d="M48 0C30 -2 12 4 4 16C16 32 34 30 44 20Z" fill="#0a1226"/><path d="M12 9l5 9l5 -12l5 11l6 -13l4 11l5 -13M12 24l5 -7l5 9l6 -8l5 7" fill="none" stroke="#f4efe2" stroke-width="3"/><circle cx="12" cy="-18" r="9" fill="#f4efe2"/><circle cx="14" cy="-17" r="4" fill="${CM_INK}" stroke="none"/><path d="M-22 6q-14 10 -6 26" fill="none"/></g>
        ${/* el nàutil */""}<g transform="translate(${cmF(Math.max(112, W * 0.22))} 18) scale(1.1)" stroke="${CM_INK}" stroke-width="3" stroke-linejoin="round"><path class="cm-sway" d="M-26 24q-24 0 -32 16M-24 32q-16 4 -20 20M-16 36q-8 8 -8 22M-30 14q-22 -8 -34 2" fill="none" stroke="#f2b8a0" stroke-width="7" stroke-linecap="round"/><path d="M-30 30C-60 -10 -34 -62 14 -58C56 -54 68 -8 42 20C22 42 -6 44 -30 30Z" fill="#f4e6cc"/><path d="M-22 -34Q0 -20 2 2M8 -57Q18 -34 8 -8M42 -44Q36 -22 14 -6M58 -8Q36 -8 16 0M38 24Q26 8 12 6" fill="none" stroke="#c4683a" stroke-width="8" stroke-linecap="round"/><path d="M-30 30C-60 -10 -34 -62 14 -58C56 -54 68 -8 42 20C22 42 -6 44 -30 30Z" fill="none"/><path d="M-44 0C-20 -4 -4 10 -4 36Q-18 38 -30 30Q-42 16 -44 0Z" fill="#f2b8a0"/><circle cx="-25" cy="15" r="7" fill="#f4efe2"/><circle cx="-26" cy="15" r="3.2" fill="${CM_INK}" stroke="none"/></g>` },
    { cap: "Van pujar junts, fins on tornava a haver-hi llum.", at: "tl", draw: (W, H) => `${cmRect(W, H, "#0f6a94")}<path d="M${-W / 2 - 4} ${H * 0.12}H${W / 2 + 4}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#0b4a70"/>${cmDots(W, H, "#062c48", 0.75, { from: 0.3 })}
        ${[-0.42, -0.2, 0.02, 0.24].map((k, i) => `<path class="cm-beat" style="animation-delay:${-i * 0.7}s" d="M${cmF(W * k)} ${-H / 2 - 4}h${cmF(W * 0.12)}L${cmF(W * (k + 0.2))} ${H / 2}H${cmF(W * (k + 0.02))}Z" fill="#e6fbff" opacity="0.18"/>`).join("")}
        ${cmBubbles(W, H, 22, 14)}
        <g transform="translate(${W > 500 ? cmF(W * 0.1) : 0} ${W > 500 ? 0 : 22})"><g class="cm-float"><circle cy="6" r="128" fill="#bff4ff" fill-opacity="0.16" stroke="#eafcff" stroke-width="4"/><path d="M-104 -30Q-88 -80 -44 -100" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.85"/><path d="M96 66q-10 18 -26 28" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.6"/>
          ${cmHeart("abisme", 0, -44, 0.78)}${cmWho("informatic", -55, 92, 112, { rot: 5 })}${cmWho("forestal", 57, 92, 108, { rot: -5 })}</g></g>` },
  ] },
};

// ---------------------------------------------------------------- la pàgina
let tdComic = null; // el que s'està llegint: { pl, n, el, ... }
const cmTall = () => innerWidth < 760 || innerHeight > innerWidth;
function cmPageHtml(pl) {
  const C = TD_COMICS[pl], G = CM_PAGES[cmTall() ? "tall" : "wide"];
  return C.panels.map((P, i) => {
    const pts = G.p[i], xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
    const k = Math.max(400 / w, 300 / h), W = w * k, H = h * k, poly = pts.map(p => [(p[0] - x) * k - W / 2, (p[1] - y) * k - H / 2]);
    return `<figure class="cm-panel cm-${P.at}${P.big ? " big" : ""}" data-i="${i}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">
      <svg viewBox="${cmF(-W / 2)} ${cmF(-H / 2)} ${cmF(W)} ${cmF(H)}" aria-hidden="true" style="clip-path:polygon(${pts.map(p => `${cmF((p[0] - x) / w * 100)}% ${cmF((p[1] - y) / h * 100)}%`).join(",")})">${P.draw(W, H)}<polygon points="${poly.map(p => p.map(cmF).join(",")).join(" ")}" fill="none" stroke="${CM_INK}" stroke-width="${cmF(8 * k)}"/></svg>
      <figcaption>${P.cap}</figcaption></figure>`;
  }).join("");
}
function tdComicOpen(pl, after) {
  if (!TD_COMICS[pl] || tdComic) return;
  const C = TD_COMICS[pl], el = document.createElement("div");
  el.id = "td-comic"; el.style.setProperty("--cb", C.bg);
  el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", `Còmic: ${C.title}`);
  el.innerHTML = `<h2 class="cm-title">${C.title}</h2><div class="cm-view"><div class="cm-page"></div></div>
    <p class="cm-live" aria-live="polite"></p><div class="cm-bar"><button class="secondary small" data-cm="skip">Saltar</button><span class="cm-end">${C.end}</span><button data-cm="next">Següent ▸</button></div>`;
  document.body.append(el);
  tdComic = { pl, n: 0, el, after, back: document.activeElement, tall: null };
  el.addEventListener("click", ev => { const b = ev.target.closest("[data-cm]")?.dataset.cm; if (b === "skip" || (b === "next" && tdComic.n > C.panels.length)) tdComicClose(); else { tdComicNext(); el.querySelector('[data-cm="next"]').focus(); } }); // (tocar la pàgina no ha de llevar el focus del botó)
  addEventListener("keydown", tdComicKey, true); addEventListener("resize", tdComicFit);
  tdComicFit(); tdComicNext();
  el.querySelector('[data-cm="next"]').focus();
}
function tdComicKey(ev) {
  if (!tdComic) return;
  const done = tdComic.n > TD_COMICS[tdComic.pl].panels.length;
  if (ev.key === "Escape") tdComicClose();
  else if (ev.key === "ArrowRight") { if (done) return; tdComicNext(); }
  else if (ev.key === "Tab") { const B = [...tdComic.el.querySelectorAll("button")].filter(b => !b.hidden), i = B.indexOf(document.activeElement); B[(i + (ev.shiftKey ? B.length - 1 : 1)) % B.length].focus(); }
  else return;
  ev.preventDefault(); ev.stopPropagation();
}
// n: quantes vinyetes es veuen; una més que vinyetes, la pàgina sencera i «Continuar»
function tdComicNext() {
  const T = tdComic, N = TD_COMICS[T.pl].panels.length; if (T.n > N) return;
  T.n++;
  if (T.n === N && !T.cam) T.n++; // (al PC la pàgina ja es veu sencera: amb l'última, s'acaba)
  tdComicPaint();
}
function tdComicPaint() {
  const T = tdComic, C = TD_COMICS[T.pl], N = C.panels.length, end = T.n > N, now = Math.min(T.n, N) - 1;
  T.el.querySelectorAll(".cm-panel").forEach((p, i) => { p.classList.toggle("on", i < T.n); p.classList.toggle("now", i === now); }); // (només es mou la d'ara)
  T.el.classList.toggle("end", end);
  T.el.querySelector(".cm-live").textContent = C.panels[now].cap;
  T.el.querySelector('[data-cm="next"]').textContent = end ? "Continuar" : "Següent ▸";
  T.el.querySelector('[data-cm="skip"]').hidden = end;
  // al mòbil, la càmera s'acosta a la vinyeta que toca; al final, s'allunya i es veu tota la pàgina
  const G = CM_PAGES[T.tall ? "tall" : "wide"]; let s = T.fit, cx = G.w / 2, cy = G.h / 2;
  if (T.cam && !end) { const pts = G.p[now], xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
    s = Math.min(T.vw * 0.96 / w, T.vh * 0.8 / h); cx = Math.min(...xs) + w / 2; cy = Math.min(...ys) + h / 2; }
  T.el.querySelector(".cm-page").style.transform = `translate(${cmF(T.vw / 2 - cx * s)}px, ${cmF(T.vh / 2 - cy * s)}px) scale(${s.toFixed(4)})`;
}
function tdComicFit() {
  const T = tdComic; if (!T) return;
  const page = T.el.querySelector(".cm-page"), view = T.el.querySelector(".cm-view"), tall = cmTall(), G = CM_PAGES[tall ? "tall" : "wide"];
  if (T.tall !== tall) { T.tall = tall; page.innerHTML = cmPageHtml(T.pl); page.className = `cm-page ${tall ? "tall" : "wide"}`; page.style.width = G.w + "px"; page.style.height = G.h + "px"; }
  if (page.dataset.cap !== `${tall}`) { page.dataset.cap = `${tall}`; const k = page.getBoundingClientRect().width / G.w || 1, R = document.createRange(); // el cartellet, just de l'amplària del text (el navegador equilibra les línies, però deixa la caixa ampla)
    for (const c of page.querySelectorAll("figcaption")) { R.selectNodeContents(c); const st = getComputedStyle(c); c.style.width = Math.ceil(Math.max(...[...R.getClientRects()].map(b => b.width)) / k + parseFloat(st.paddingLeft) * 2 + parseFloat(st.borderLeftWidth) * 2 + 1) + "px"; } }
  T.vw = view.clientWidth; T.vh = view.clientHeight; T.fit = Math.min(T.vw * 0.97 / G.w, T.vh * 0.98 / G.h, 1.5); T.cam = tall || T.fit * innerWidth / T.vw < 0.65; page.classList.toggle("cam", T.cam); // (en pantalles menudes, la càmera va de vinyeta en vinyeta)
  if (T.n) tdComicPaint();
}
function tdComicClose() {
  const T = tdComic; if (!T) return;
  tdComic = null; removeEventListener("keydown", tdComicKey, true); removeEventListener("resize", tdComicFit);
  T.el.remove(); T.back?.isConnected && T.back.focus?.();
  if (!tdViewingOf && !td.comics[T.pl]) { td.comics[T.pl] = Date.now(); tdSave(); }
  T.after?.(); tdComicCheck();
}
// N'hi ha algun per a llegir? (es mira en entrar a la sala o a la nau i quan arriba la partida de l'altre). Amb una altra
// finestra oberta o un combat a la vista, no: ja eixirà en tornar a la sala
let tdComicT = 0;
function tdComicCheck() {
  clearTimeout(tdComicT);
  tdComicT = setTimeout(() => {
    if (tdComic || tdViewingOf || typeof TD_SB_EVENT !== "undefined") return;
    if ($("td-lobby").hidden && $("ship").hidden) return;
    if (!$("td-dialog").hidden || !$("td-battle").hidden || !$("td-summon").hidden || !$("ship-info").hidden || document.querySelector(".td-imbue, #xmas:not([hidden])")) return;
    const pl = Object.keys(TD_COMICS).find(p => !td.comics[p] && tdHeartHave(p));
    if (pl) tdComicOpen(pl);
  }, 700);
}
