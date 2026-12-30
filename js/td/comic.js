// ===== ESTUDI: els còmics dels Cors (23/12) =====
// Quan aconseguiu el Cor d'un planeta, una pàgina de còmic conta com el van recuperar l'ajolot i la granoteta, junts.
// Les vinyetes ixen d'una en una (tocar, → o el botó) i al final es veu la pàgina sencera. Es guarda en td.comics i es pot
// tornar a llegir des de la vitrina de la nau. Per a un planeta nou: una entrada a TD_COMICS, amb la seua pàgina i les seues escenes.
//
// Cada vinyeta es dibuixa amb el centre a (0,0) i rep l'amplària i l'alçària que es veuran (W, H; com a mínim 400×300), així
// val igual per a la pàgina apaïsada (PC) i per a la vertical (mòbil).

const CM_INK = "#0b0d16";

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
// una cosa llarga i flexible (tentacle, liana) que passa pels punts P: la grossària la diu w(t) (t de 0 a 1), sense
// talls ni colzes. from/to: només un tros, per a poder-la passar per darrere i per davant d'una cosa (primer el tros de
// darrere, després la cosa i després el de davant). Les vores són dues línies obertes: on es parteix no es veu cap ratlla
function cmLong(P, w, { fill, line = CM_INK, lw = 3.5, shine = null, cups = null, from = 0, to = 1 }) {
  const N = P.length - 1, at = t => { const u = Math.min(N - 1e-6, Math.max(0, t * N)), i = Math.floor(u), k = u - i, p = n => P[Math.max(0, Math.min(N, n))], [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    return [0, 1].map(m => 0.5 * (2 * b[m] + (c[m] - a[m]) * k + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * k * k + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * k * k * k)); };
  const M = Math.ceil(N * 14 * (to - from)) + 2, S = Array.from({ length: M + 1 }, (_, n) => { const t = from + (to - from) * n / M, [x, y] = at(t), [x0, y0] = at(t - 0.004), [x1, y1] = at(t + 0.004), L = Math.hypot(x1 - x0, y1 - y0) || 1; return { t, x, y, nx: -(y1 - y0) / L, ny: (x1 - x0) / L, w: w(t) }; });
  const side = (k, L = S) => L.map((q, n) => `${n ? "L" : "M"}${cmF(q.x + q.nx * q.w * k)} ${cmF(q.y + q.ny * q.w * k)}`).join("");
  const A = side(1), B = side(-1, [...S].reverse()), end = S[S.length - 1], tip = to >= 1 ? `<circle cx="${cmF(end.x)}" cy="${cmF(end.y)}" r="${cmF(end.w)}" fill="${fill}" stroke="${line}" stroke-width="${lw}"/>` : "";
  return `${tip}<path d="${A}${B.replace("M", "L")}Z" fill="${fill}"/><path d="${A}${B}" fill="none" stroke="${line}" stroke-width="${lw}" stroke-linejoin="round"/>${tip ? `<circle cx="${cmF(end.x)}" cy="${cmF(end.y)}" r="${cmF(Math.max(0.5, end.w - lw / 2))}" fill="${fill}"/>` : ""}
    ${shine ? `<path d="${side(0.42)}" fill="none" stroke="${shine}" stroke-width="${cmF(Math.max(1.6, lw * 0.7))}" stroke-linecap="round" opacity="0.8"/>` : ""}${cups ? S.filter((_, n) => n % 5 === 2).filter(q => q.w > 4).map(q => `<circle cx="${cmF(q.x - q.nx * q.w * 0.42)}" cy="${cmF(q.y - q.ny * q.w * 0.42)}" r="${cmF(q.w * 0.24)}" fill="${cups}"/>`).join("") : ""}`;
}
const cmTent = (P, w0, w1, o = {}) => cmLong(P, t => w1 + (w0 - w1) * (1 - t) ** 1.15, { fill: "#171925", line: "#6b7288", lw: 3, shine: "#3c425a", cups: "#6b7288", ...o }); // (de l'Oblit)
const cmVine = (P, w0, w1, o = {}) => cmLong(P, t => w1 + (w0 - w1) * (1 - t), { fill: "#5fae3c", line: "#14321a", lw: 3.2, shine: "#b8ec84", ...o });
const cmSfx = (t, x, y, size, col, rot = -8) => `<g transform="translate(${cmF(x)} ${cmF(y)}) rotate(${rot})"><text class="cm-sfx" text-anchor="middle" font-size="${size}" fill="${col}" stroke="${CM_INK}" stroke-width="${cmF(size * 0.17)}">${t}</text></g>`;
const cmStar = (x, y, r, fill = "#ffe27a") => `<path d="M${cmF(x)} ${cmF(y - r)}l${cmF(r * 0.28)} ${cmF(r * 0.72)}l${cmF(r * 0.72)} ${cmF(r * 0.28)}l${cmF(-r * 0.72)} ${cmF(r * 0.28)}l${cmF(-r * 0.28)} ${cmF(r * 0.72)}l${cmF(-r * 0.28)} ${cmF(-r * 0.72)}l${cmF(-r * 0.72)} ${cmF(-r * 0.28)}l${cmF(r * 0.72)} ${cmF(-r * 0.28)}Z" fill="${fill}"/>`;
const cmLeaf = (x, y, r, a, fill = "#8fe06a") => `<path transform="translate(${cmF(x)} ${cmF(y)}) rotate(${cmF(a)})" d="M${-r} 0Q0 ${-r * 0.8} ${r} 0Q0 ${r * 0.8} ${-r} 0ZM${-r * 0.8} 0H${r * 0.7}" fill="${fill}" stroke="#1f4a22" stroke-width="1.4"/>`;
const cmBubbles = (W, H, n, seed) => { const q = cmRnd(seed); return Array.from({ length: n }, () => { const r = 2 + q() * 7, x = (q() - 0.5) * W, y = (q() - 0.5) * H; return `<circle cx="${cmF(x)}" cy="${cmF(y)}" r="${cmF(r)}" fill="#bff4ff" fill-opacity="0.12" stroke="#bff4ff" stroke-width="1.3" opacity="0.7"/><path d="M${cmF(x - r * 0.5)} ${cmF(y - r * 0.2)}q${cmF(r * 0.1)} ${cmF(-r * 0.4)} ${cmF(r * 0.5)} ${cmF(-r * 0.4)}" stroke="#fff" stroke-width="1.2" fill="none" opacity="0.8"/>`; }).join(""); };
// un raig de màgia: el feix (dos tons) i el que porta dins (estreles o fulles)
function cmRay(x0, y0, x1, y1, w, kind, seed) {
  const star = kind === "star", c = star ? ["#7a5cff", "#cfc4ff"] : ["#3fae4a", "#d6ffb0"], q = cmRnd(seed), n = Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0) / 34));
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, taper = k => `M${cmF(x0 + nx * w * 0.35 * k)} ${cmF(y0 + ny * w * 0.35 * k)}L${cmF(x1 + nx * w * k)} ${cmF(y1 + ny * w * k)}L${cmF(x1 - nx * w * k)} ${cmF(y1 - ny * w * k)}L${cmF(x0 - nx * w * 0.35 * k)} ${cmF(y0 - ny * w * 0.35 * k)}Z`;
  return `<path d="${taper(1)}" fill="${c[0]}" opacity="0.55"/><path class="cm-beat" d="${taper(0.5)}" fill="${c[1]}"/>` + Array.from({ length: n }, (_, i) => { const t = (i + 0.4 + q() * 0.4) / n, s = (q() - 0.5) * w * 1.8, x = x0 + dx * t + nx * s, y = y0 + dy * t + ny * s, r = 6 + q() * 6;
    return star ? cmStar(x, y, r, i % 3 ? "#ffe27a" : "#fff") : cmLeaf(x, y, r + 1, q() * 360, i % 3 ? "#8fe06a" : "#e6ffb8"); }).join("");
}

const cmOblit = (W, H, x, y, s, seed) => `<path d="${cmBlob(x, y, 150 * s, 92 * s, 13, 0.34, seed)}" fill="#565d70"/><path class="cm-drift" d="${cmBlob(x, y, 138 * s, 82 * s, 13, 0.34, seed + 3)}" fill="#12131c"/>`; // (l'Oblit no té cara)
// mig Cor (l'Oblit l'ha partit): retallat per una esquerda; side -1 l'esquerra, 1 la dreta
const cmHalf = (pl, side, x, y, s, rot = 0, cls = "") => { const id = `cmh${++cmUid}`, z = "M0 -64L7 -44L-8 -26L8 -8L-7 10L7 28L0 64";
  return `<g transform="translate(${cmF(x)} ${cmF(y)}) rotate(${rot}) scale(${s})"><clipPath id="${id}"><path d="${z}H${side * 64}V-64Z"/></clipPath><g class="${cls}"><g clip-path="url(#${id})">${cmIds(tdHeartSvg(pl))}</g><path d="M0 -46L7 -44L-8 -26L8 -8L-7 10L7 28L0 42" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" class="cm-beat"/></g></g>`; };
const cmPine = (x, y, h, fill) => `<path d="M${cmF(x)} ${cmF(y - h)}L${cmF(x + h * 0.26)} ${cmF(y - h * 0.45)}H${cmF(x + h * 0.13)}L${cmF(x + h * 0.36)} ${cmF(y)}H${cmF(x - h * 0.36)}L${cmF(x - h * 0.13)} ${cmF(y - h * 0.45)}H${cmF(x - h * 0.26)}Z" fill="${fill}"/>`;
// armari de servidors, amb les llumetes
const cmRack = (x, y, w, h, seed, dark = "#141a34") => { const q = cmRnd(seed); let o = `<rect x="${cmF(x)}" y="${cmF(y - h)}" width="${cmF(w)}" height="${cmF(h)}" fill="${dark}" stroke="${CM_INK}" stroke-width="3"/>`;
  for (let k = y - h + 9; k < y - 14; k += 17) { o += `<rect x="${cmF(x + 6)}" y="${cmF(k)}" width="${cmF(w - 12)}" height="12" fill="#26305c"/>`; for (let i = 0; i < 3; i++) o += `<circle cx="${cmF(x + 13 + i * 8)}" cy="${cmF(k + 6)}" r="2.4" fill="${["#7fffd0", "#5ad8ff", "#ff5a7a", "#ffe27a"][Math.floor(q() * 4)]}"${q() < 0.4 ? ' class="cm-beat"' : ""}/>`; }
  return o; };
// la campana de bussejar, amb els dos dins (i, a la tornada, el Cor)
function cmBell(x, y, s, { heart = false, chain = 0 } = {}) {
  return `<g transform="translate(${cmF(x)} ${cmF(y)}) scale(${s})">${chain ? `<path d="M0 -112V${-chain}" stroke="${CM_INK}" stroke-width="13"/><path d="M0 -112V${-chain}" stroke="#aebad0" stroke-width="6" stroke-dasharray="12 6"/>` : ""}
    <circle r="150" fill="#fff3b0" opacity="0.16" class="cm-beat"/><path d="M-22 -92V-116H22V-92Z" fill="#c98a2a" stroke="${CM_INK}" stroke-width="5"/>
    <circle r="98" fill="${heart ? "#1f7a9a" : "#2a5a7a"}" stroke="${CM_INK}" stroke-width="16"/><circle r="98" fill="none" stroke="#e8a83a" stroke-width="8"/>
    ${cmWho("informatic", -40, 68, 98)}${cmWho("forestal", 42, 68, 94)}${heart ? cmHeart("abisme", 0, -46, 0.62, "cm-float") : ""}
    <path d="M-88 46A99 99 0 0 0 88 46L74 92H-74Z" fill="#c98a2a" stroke="${CM_INK}" stroke-width="5" stroke-linejoin="round"/>${[-58, -29, 0, 29, 58].map(k => `<circle cx="${k}" cy="80" r="4.5" fill="#ffe0a0"/>`).join("")}
    <path d="M-76 -28Q-62 -66 -28 -78" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.8"/></g>`;
}
const cmFish = (x, y, s, c, flip = 1) => `<path transform="translate(${cmF(x)} ${cmF(y)}) scale(${s * flip} ${s})" d="M-14 0Q0 -11 14 0Q0 11 -14 0ZM-12 0L-23 -8V8Z" fill="${c}"/>`;

// un edifici de nit amb les finestres (lit: quina part n'hi ha enceses) i la vora de neó
const cmTower = (x, y, w, h, seed, { lit = 0.5, fill = "#150c2a", neon = null, win = ["#ffe27a", "#7ff6ff"] } = {}) => { const q = cmRnd(seed); let o = `<path d="M${cmF(x)} ${cmF(y)}V${cmF(y - h)}H${cmF(x + w)}V${cmF(y)}Z" fill="${fill}" stroke="${neon || CM_INK}" stroke-width="${neon ? 3.5 : 2.5}"/>`;
  for (let r = y - h + 11; r < y - 12; r += 18) for (let c = x + 8; c < x + w - 10; c += 14) if (q() < lit) o += `<rect x="${cmF(c)}" y="${cmF(r)}" width="7" height="9" fill="${win[Math.floor(q() * win.length)]}" opacity="${cmF(0.55 + q() * 0.45)}"/>`;
  return o; };
const cmStars = (W, H, n, seed) => { const q = cmRnd(seed); return Array.from({ length: n }, (_, i) => { const x = (q() - 0.5) * W, y = (q() - 0.5) * H; return i % 9 === 0 ? cmStar(x, y, 5 + q() * 5, "#fff") : `<circle cx="${cmF(x)}" cy="${cmF(y)}" r="${cmF(0.8 + q() * 1.7)}" fill="#fff" opacity="${cmF(0.4 + q() * 0.6)}"/>`; }).join(""); };

// Cada còmic té la seua composició (cantonades de cada vinyeta, en píxels de pàgina: apaïsada i vertical) i les seues
// escenes: que no siguen el mateix amb un altre fons (Marc, 23/12). I quasi sense text: que ho conte el dibuix
const TD_COMICS = {
  // la Terra: l'Oblit parteix el Cor; cadascú en recupera la meitat des del seu costat (la informàtica i el bosc) i les ajunten
  terra: { title: "El Cor de la Terra", bg: "#101a2c",
    pages: {
      wide: { w: 1200, h: 764, p: [[[0, 0], [1200, 0], [1200, 196], [0, 212]], [[0, 226], [642, 217.4], [562, 494], [0, 494]], [[656, 217.2], [1200, 210], [1200, 494], [576, 494]],
        [[0, 508], [430, 508], [396, 764], [0, 764]], [[444, 508], [1200, 508], [1200, 764], [410, 764]]] },
      tall: { w: 400, h: 716, p: [[[0, 0], [400, 0], [400, 130], [0, 142]], [[0, 150], [214, 143.6], [186, 336], [0, 336]], [[222, 143.3], [400, 138], [400, 336], [194, 336]],
        [[0, 344], [400, 344], [400, 460], [0, 472]], [[0, 480], [400, 468], [400, 716], [0, 716]]] } },
    panels: [
    { cap: "L'Oblit va partir el Cor.", at: "tl", draw: (W, H) => { const f = H / 2 - 26, a = Math.min(W * 0.24, 330), id = `cms${++cmUid}`, q = cmRnd(4);
      return `<linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#4a3aa8"/><stop offset="0.5" stop-color="#8b93a6"/><stop offset="1" stop-color="#2f8a56"/></linearGradient>${cmRect(W, H, `url(#${id})`)}${cmDots(W, H, "#1a1f3a", 0.45, { up: true, from: 0.1 })}
        ${Array.from({ length: Math.ceil(W / 2 / 62) }, (_, i) => cmRack(-W / 2 + i * 62 - 8, H / 2 + 6, 52, 62 + q() * 74, 5 + i)).join("")}${Array.from({ length: Math.ceil(W / 2 / 48) }, (_, i) => cmPine(W / 2 - i * 48, H / 2 + 6, 90 + q() * 84, i % 2 ? "#0f3323" : "#17452f")).join("")}
        <path d="M-70 ${H / 2 + 6}L0 ${f - 6}L70 ${H / 2 + 6}Z" fill="#4a5060"/>
        ${(() => { // un tentacle a cada costat que dona la volta a la seua meitat: per darrere, la vora de fora, per davant i la punta
          const k = Math.max(1.2, W / 1300), arm = o => cmTent([[70 * k, -100], [a * 0.62, -84], [a * 0.86, -34], [a + 26, 6], [a + 74, 22], [a + 66, 56], [a + 14, 52], [a - 34, 30], [a - 48, -2], [a - 30, -22]], 30, 4.5, o), two = o => `${arm(o)}<g transform="scale(-1 1)">${arm(o)}</g>`;
          return `${two({ to: 0.5 })}${cmOblit(W, H, 0, -78, k, 21)}${cmHalf("terra", -1, -a + 2, 14, 1.75, -10)}${cmHalf("terra", 1, a - 2, 14, 1.75, 10)}${two({ from: 0.44 })}`; })()}`; } },
    { draw: (W, H) => { const f = H / 2 - 20, hx = W * 0.2, hy = -H * 0.17;
      return `${cmRect(W, H, "#2c2570")}${cmDots(W, H, "#17123a", 0.7)}<path d="M${-W / 2} ${f - 30}L${-W * 0.1} ${f - 120}V${-H / 2}H${-W / 2}Z" fill="#1c1850"/>
        ${[[-0.5, 1, 74], [-0.36, 0.86, 58], [-0.25, 0.72, 44], [0.38, 0.8, 58], [0.5, 0.95, 70]].map(([k, h, w], i) => cmRack(W * k - (i > 2 ? w : 0), f, w, H * h, 11 + i)).join("")}
        <path d="M${-W / 2 - 4} ${f - 4}H${W / 2 + 4}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#100c2a" stroke="${CM_INK}" stroke-width="3"/><path class="cm-beat" d="M${-W / 2} ${f + 9}H${-W * 0.14}l12 8H${W / 2}" stroke="#5ad8ff" stroke-width="3" fill="none"/>
        ${(() => { const T = [[W / 2 + 50, -H / 2 - 20], [W * 0.43, -H * 0.24], [hx + 92, hy + 40], [hx + 36, hy + 48], [hx - 30, hy + 38], [hx - 84, hy + 18], [hx - 78, hy - 18], [hx - 30, hy - 22], [hx + 14, hy - 8], [hx + 26, hy - 30]]; return `${cmTent(T, 36, 4.5, { to: 0.58 })}${cmHalf("terra", -1, hx + 6, hy - 2, 1.45, -10)}${cmTent(T, 36, 4.5, { from: 0.53 })}`; })()}
        ${cmRay(-W * 0.2 + 44, f - 92, hx + 62, hy + 56, 20, "star", 5)}<path d="${cmBlob(hx + 72, hy + 48, 32, 29, 9, 0.7, 7)}" fill="#fff6c8" stroke="${CM_INK}" stroke-width="3"/>
        ${cmWho("informatic", -W * 0.24, f + 6, 186, { rot: 12, cls: "cm-push" })}${cmSfx("ZAP!", hx - 10, f - 10, 58, "#ffd23f", -9)}`; } },
    { draw: (W, H) => { const f = H / 2 - 20, hx = -W * 0.2, hy = -H * 0.12, fx = W * 0.3;
      const buit = `cmt${++cmUid}`, N = [[hx - 150, hy + 96], [hx - 104, hy + 30], [hx - 66, hy - 26], [hx - 10, hy - 44], [hx + 64, hy - 40], [hx + 84, hy - 14], [hx + 36, hy - 4], [hx - 16, hy - 12], [hx - 30, hy - 32]]; // el tentacle, dins del buit
      const V = [[W * 0.07, f + 14], [W * 0.115, f - 54], [W * 0.06, hy + 92], [hx + 100, hy + 80], [hx + 44, hy + 74], [hx - 8, hy + 62], [hx + 2, hy + 38], [hx + 50, hy + 42], [hx + 100, hy + 34], [hx + 116, hy + 10], [hx + 98, hy + 4]]; // la liana, que ix de terra
      return `${cmRect(W, H, "#3f9a5a")}<circle cx="${W * 0.34}" cy="${-H * 0.3}" r="34" fill="#fff3b0"/>${[0.02, 0.12, 0.24, 0.36, 0.48].map((k, i) => cmPine(W * k, f, H * (0.52 + (i % 2) * 0.16), i % 2 ? "#2a7a48" : "#1f6a3e")).join("")}${cmDots(W, H, "#0e3a22", 0.55)}
        <path d="M${-W / 2 - 4} ${-H / 2 - 4}H${-W * 0.03}C${-W * 0.1} ${-H * 0.2} ${-W * 0.09} ${H * 0.1} ${W * 0.02} ${f + 8}H${-W / 2 - 4}Z" fill="#5a3a24" stroke="${CM_INK}" stroke-width="4"/><path d="M${-W * 0.42} ${-H / 2}Q${-W * 0.36} 0 ${-W * 0.44} ${f}M${-W * 0.1} ${-H / 2}Q${-W * 0.15} ${-H * 0.3} ${-W * 0.11} ${-H * 0.22}M${-W * 0.12} ${H * 0.2}Q${-W * 0.1} ${H * 0.3} ${-W * 0.04} ${f}" stroke="#3a2416" stroke-width="5" fill="none"/>
        <ellipse cx="${hx - 26}" cy="${hy}" rx="82" ry="92" fill="#0a0b12" stroke="#3a2416" stroke-width="9"/><clipPath id="${buit}"><ellipse cx="${hx - 26}" cy="${hy}" rx="78" ry="88"/><rect x="${hx}" y="${hy - 90}" width="200" height="180"/></clipPath><g clip-path="url(#${buit})">${cmTent(N, 19, 4, { to: 0.55 })}</g>${cmVine(V, 11, 4, { to: 0.48 })}
        <path d="M${-W / 2 - 4} ${f - 2}Q0 ${f - 14} ${W / 2 + 4} ${f - 2}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#1f5a30" stroke="${CM_INK}" stroke-width="3"/>
        ${cmHalf("terra", 1, hx + 4, hy + 6, 1.6, 8)}${cmTent(N, 19, 4, { from: 0.49 })}${cmVine(V, 11, 4, { from: 0.43 })}
        ${[[W * 0.115 + 20, f - 42, 15, 12], [W * 0.1 - 22, f - 66, 14, 200], [W * 0.09 + 10, hy + 92, 14, -50], [hx + 104, hy + 98, 13, 110], [hx + 74, hy + 62, 12, -60], [hx + 124, hy + 26, 12, -30]].map(([x, y, n, g]) => cmLeaf(x, y, n, g, "#8fe06a")).join("")}
        ${[[0.2, 0], [0.45, -26], [0.72, -10]].map(([k, d], i) => cmLeaf(fx - 46 - (fx - W * 0.12 - 60) * k, f - 58 + d, 7, i * 60, "#e6ffb8")).join("")}
        ${cmWho("forestal", fx, f + 4, 184, { rot: 13, cls: "cm-push" })}${cmSfx("CREC!", W * 0.12, -H / 2 + 66, 58, "#e6ffb8", 6)}`; } },
    { draw: (W, H) => { const f = H / 2 - 58, sil = (b, x, r, fl) => `<g style="filter:brightness(0.13)">${cmWho(b, x, f - 6, 138, { rot: r, flip: fl })}</g>`;
      return `${cmRect(W, H, "#ff9a5a")}<circle cy="${f - 30}" r="150" fill="#ffc46a"/><circle cy="${f - 30}" r="98" fill="#fff3b0"/>${cmDots(W, H, "#c4502a", 0.4, { up: true, from: 0.3 })}
        <path d="M${-W / 2 - 4} ${f - 20}Q0 ${f + 34} ${W / 2 + 4} ${f - 20}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#1c1420"/>
        ${sil("informatic", -122, 14)}${sil("forestal", 122, -14)}${cmHalf("terra", -1, -56, f - 132, 0.9, 12, "cm-float")}${cmHalf("terra", 1, 56, f - 132, 0.9, -12, "cm-float")}
        <path d="M${-W * 0.46} ${f - 62}h44M${-W * 0.48} ${f - 40}h36M${W * 0.46} ${f - 62}h-44M${W * 0.48} ${f - 40}h-36" stroke="#1c1420" stroke-width="5" stroke-linecap="round"/>`; } },
    { big: true, draw: (W, H) => { const petit = W < 640, sx = petit ? W * 0.31 : 260, z = petit ? 0.78 : 1, y = petit ? -H * 0.13 : -8, q = cmRnd(12);
      return `${cmRect(W, H, "#1f8ad0")}${cmLines(W, H, 0, y, 104, "#fff", 0.5, 60, 7)}${cmLines(W, H, 0, y, 130, "#7fffd0", 0.55, 36, 15)}
        ${[[-0.46, -0.4], [-0.3, -0.48], [0.3, -0.48], [0.47, -0.38], [0.5, 0.05], [-0.5, 0.02]].map(([a, b], i) => `<path class="cm-shard" style="--i:${i % 4}" d="${cmBlob(W * a, H * b, 30 + q() * 16, 20 + q() * 10, 6, 0.45, 30 + i)}" fill="#12131c"/>`).join("")}
        <path d="${cmBlob(0, y, 98, 94, 16, 0.42, 5)}" fill="#fff" stroke="${CM_INK}" stroke-width="3"/>
        ${cmWho("informatic", -sx, H / 2 + (petit ? 24 : 46), 290 * z, { rot: 9, cls: "cm-push" })}${cmWho("forestal", sx, H / 2 + (petit ? 22 : 44), 280 * z, { rot: -9, cls: "cm-push r" })}
        <g class="cm-joinl">${cmHalf("terra", -1, 0, y - 2, 1.6)}</g><g class="cm-joinr">${cmHalf("terra", 1, 0, y - 2, 1.6)}</g>${cmSfx("CLAC!", 0, H / 2 - (petit ? 14 : 22), petit ? 44 : 66, "#ffd23f", -5)}`; } },
  ] },

  // l'Abisme: baixen els dos en una campana de bussejar, se'ls apaga la llum, i allà baix el lleven als dos que el guarden
  abisme: { title: "El Cor de l'Abisme", bg: "#041420",
    pages: {
      wide: { w: 1200, h: 764, p: [[[0, 0], [300, 0], [270, 764], [0, 764]], [[314, 0], [912, 0], [905, 160], [307.7, 176]], [[307.2, 190], [904.4, 174], [894, 430], [297, 420]],
        [[296.5, 434], [893.4, 444], [880, 764], [283.6, 764]], [[926, 0], [1200, 0], [1200, 764], [894, 764]]] },
      tall: { w: 400, h: 716, p: [[[0, 0], [150, 0], [136, 310], [0, 316]], [[158, 0], [400, 0], [400, 112], [153, 118]], [[152.6, 126], [400, 120], [400, 298], [144.4, 309.6]],
        [[0, 324], [400, 306], [400, 498], [0, 508]], [[0, 516], [400, 506], [400, 716], [0, 716]]] } },
    panels: [
    { cap: "Avall.", at: "bl", draw: (W, H) => { const y = k => -H / 2 + H * k, q = cmRnd(9);
      return `${cmRect(W, H, "#5ac8e8")}${[[0.16, "#2f9ac8"], [0.34, "#1a6a9a"], [0.52, "#0f4470"], [0.7, "#082848"], [0.86, "#030c1a"]].map(([k, c], i) => `<path d="M${-W / 2 - 4} ${cmF(y(k))}Q${-W / 4} ${cmF(y(k) - 16)} 0 ${cmF(y(k))}T${W / 2 + 4} ${cmF(y(k))}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="${c}"/>`).join("")}
        ${[-0.3, 0.02, 0.28].map((k, i) => `<path class="cm-beat" style="animation-delay:${-i}s" d="M${W * k} ${y(0)}h40L${W * k + 90} ${y(0.5)}h-60Z" fill="#fff" opacity="0.2"/>`).join("")}
        <path d="M-150 ${y(0) - 6}H150L112 ${y(0) + 34}Q0 ${y(0) + 58} -112 ${y(0) + 34}Z" fill="#4a5488" stroke="${CM_INK}" stroke-width="4"/><path d="M-34 ${y(0) + 40}H34V${y(0) + 58}H-34Z" fill="#e8a83a" stroke="${CM_INK}" stroke-width="4"/>
        ${Array.from({ length: 9 }, (_, i) => cmFish(-150 + q() * 130, y(0.2) + q() * H * 0.1, 0.8 + q() * 0.5, "#ffe27a")).join("")}${[[130, 0.3], [152, 0.36]].map(([x, k]) => cmFish(x, y(k), 1.5, "#ff9ab8", -1)).join("")}
        <g class="cm-float" transform="translate(-136 ${cmF(y(0.62))})"><path d="M-28 0Q-26 -34 0 -34Q26 -34 28 0Q14 8 0 0Q-14 8 -28 0ZM-18 6q-6 22 2 40M0 4q6 24 -2 46M18 6q8 20 0 38" fill="#c9a6ff" fill-opacity="0.7" stroke="#e6d9ff" stroke-width="3" stroke-linecap="round"/></g>
        ${cmDots(W, H, "#030c1a", 0.5, { from: 0.55 })}${cmBell(26, y(0.52), 1, { chain: H * 0.52 - 58 })}
        <g class="cm-blink"><circle cx="70" cy="${y(0.91)}" r="13" fill="#c58cff"/><circle cx="112" cy="${y(0.905)}" r="13" fill="#c58cff"/></g><g class="cm-blink b"><circle cx="152" cy="${y(0.955)}" r="10" fill="#ff5a3a"/><circle cx="182" cy="${y(0.952)}" r="10" fill="#ff5a3a"/></g>`; } },
    { draw: (W, H) => { const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`;
      return `${cmRect(W, H, "#030409")}${cmDots(W, H, "#0c1326", 0.9, { from: 0.4 })}
        <g class="cm-blink">${eye(-134, 24, 11)}${eye(-76, 24, 11)}<ellipse cx="-105" cy="56" rx="8" ry="10" fill="none" stroke="#fff" stroke-width="4.5"/></g>
        <g class="cm-blink b">${eye(68, 14, 28)}${eye(138, 14, 28)}<circle cx="60" cy="16" r="15" fill="#030409"/><circle cx="130" cy="16" r="15" fill="#030409"/><circle cx="66" cy="9" r="5" fill="#fff"/><circle cx="136" cy="9" r="5" fill="#fff"/></g>${cmSfx("clic.", -4, -62, 46, "#7d88a8", -5)}`; } },
    { draw: (W, H) => { const b = Math.min(W * 0.3, 210), g = H / 2 - 34;
      return `${cmRect(W, H, "#0c3350")}<g transform="translate(0 -20)"><g class="cm-spin">${[330, 270, 212, 156].map((r, i) => `<circle r="${r}" fill="none" stroke="${i % 2 ? "#5ad8ff" : "#1f6a94"}" stroke-width="${17 - i * 2}" stroke-dasharray="${r * 1.5} ${r * 0.62}" opacity="0.45" stroke-linecap="round" transform="rotate(${i * 67})"/>`).join("")}</g></g>
        ${cmFoe("silenci", -b, -26, 330, 7)}${cmFoe("reina", b, -20, 330, -7)}${cmDots(W, H, "#04101e", 0.5, { from: 0.5 })}
        <path d="M${-W / 2 - 4} ${g}Q${-W / 4} ${g - 24} -60 ${g - 6}L-34 ${g - 40}H34L60 ${g - 6}Q${W / 4} ${g - 22} ${W / 2 + 4} ${g}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#040c18" stroke="${CM_INK}" stroke-width="3"/>
        ${cmHeart("abisme", 0, g - 98, 1.02, "cm-float")}<path d="M${-W * 0.36} ${g + 8}L0 ${g - 150}L44 ${g - 48}Z" fill="#fff3b0" opacity="0.22" class="cm-beat"/>${cmBell(-W * 0.38, g + 6, 0.27)}`; } },
    { big: true, draw: (W, H) => { const f = H / 2 - 16, sx = W * 0.33, hx = -4, hy = -22, bx = sx - 6, by = f - 40;
      // la màgia de la granoteta: del llibre ixen fulles i estreles soltes que volen en arc fins al Cor (cap cinta: pareixia un
      // braç), i el Cor sura dins d'un cercle màgic, amb mitja anella per darrere i mitja per davant
      const q = cmRnd(21), C = [[bx - 30, by - 4], [bx - 120, by + 26], [hx + 120, hy + 120], [hx + 44, hy + 62]], arc = t => [0, 1].map(m => (1 - t) ** 3 * C[0][m] + 3 * (1 - t) ** 2 * t * C[1][m] + 3 * (1 - t) * t * t * C[2][m] + t ** 3 * C[3][m]);
      const fulles = Array.from({ length: 26 }, (_, i) => { const t = i / 25, [x, y] = arc(t), e = 7 + 20 * Math.sin(Math.PI * t), px = x + (q() - 0.5) * e * 2, py = y + (q() - 0.5) * e * 1.5, n = 5 + q() * 7; return `<g class="cm-beat" style="animation-delay:${cmF(-t * 1.5)}s">${i % 3 === 0 ? cmStar(px, py, n + 2, "#f4ffb0") : i % 3 === 1 ? cmLeaf(px, py, n + 2, 200 + q() * 90, "#8fe06a") : `<circle cx="${cmF(px)}" cy="${cmF(py)}" r="${cmF(n * 0.4)}" fill="#d6ffb0"/>`}</g>`; }).join("");
      const volta = Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2 + 0.2; return cmLeaf(hx + Math.cos(a) * 92, hy + Math.sin(a) * 88, 11, a * 180 / Math.PI + 90, i % 2 ? "#8fe06a" : "#c8f59a"); }).join("");
      const anella = front => [[82, 24, 14, 5], [68, 18, -26, 3.5]].map(([a, b, y, w]) => `<path d="M${hx - a} ${hy + y}A${a} ${b} 0 0 ${front ? 0 : 1} ${hx + a} ${hy + y}" fill="none" stroke="#a6f57a" stroke-width="${w * 2.6}" opacity="0.35"/><path d="M${hx - a} ${hy + y}A${a} ${b} 0 0 ${front ? 0 : 1} ${hx + a} ${hy + y}" fill="none" stroke="#eaffd0" stroke-width="${w}"/>`).join("");
      return `${cmRect(W, H, "#06314a")}${cmLines(W, H, hx, hy, 100, "#7fffd0", 0.4, 54, 11)}
        <path d="M${-sx + 10} ${f - 130}L${W * 0.06} ${-H / 2 - 10}H${-W / 2 - 10}V${-H * 0.1}Z" fill="#fff6c8" opacity="0.5"/>
        ${cmFoe("silenci", -W * 0.17, -H * 0.31, 138, -28, "cm-away")}${cmFoe("reina", W * 0.27, -H * 0.31, 140, 24, "cm-away r")}
        <circle cx="${hx}" cy="${hy}" r="116" fill="#8fff6a" opacity="0.18" class="cm-beat"/><circle cx="${hx}" cy="${hy}" r="78" fill="#1f7a5a" stroke="#d6ffb0" stroke-width="5"/><circle cx="${hx}" cy="${hy}" r="68" fill="none" stroke="#d6ffb0" stroke-width="2" stroke-dasharray="3 9" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="58" fill="#a6f57a" opacity="0.3"/>${volta}${anella(false)}<g class="cm-float">${cmHeart("abisme", hx, hy, 1.02)}</g>${anella(true)}${cmBubbles(W, H, 14, 8)}
        ${cmWho("informatic", -sx, f + 2, 176, { rot: 8, cls: "cm-push" })}<path d="${cmBlob(-sx + 62, f - 158, 20, 20, 8, 0.8, 6)}" fill="#fff" stroke="${CM_INK}" stroke-width="2.6"/>
        ${cmWho("forestal", sx, f - 4, 186, { rot: -7, cls: "cm-push r" })}<ellipse cx="${bx - 2}" cy="${by + 3}" rx="36" ry="9" fill="#eaffc0" opacity="0.6" class="cm-beat"/>${fulles}
        ${cmSfx("FIUUUM!", -34, H / 2 - 16, 44, "#b8ff8a", -6)}`; } },
    { draw: (W, H) => { const y = k => -H / 2 + H * k, tall = H > W, q = cmRnd(6), by = tall ? y(0.42) : 6, bs = tall ? 1.12 : 0.92;
      return `${cmRect(W, H, "#0b4a70")}${[[0.62, "#0a3658"], [0.82, "#06223e"]].map(([k, c]) => `<path d="M${-W / 2 - 4} ${cmF(y(k))}Q0 ${cmF(y(k) + 22)} ${W / 2 + 4} ${cmF(y(k))}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="${c}"/>`).join("")}<path d="M${-W / 2 - 4} ${y(0) - 6}H${W / 2 + 4}V${cmF(y(0.14))}Q${W / 4} ${cmF(y(0.18))} 0 ${cmF(y(0.14))}T${-W / 2 - 4} ${cmF(y(0.14))}Z" fill="#9aeaf8"/>
        ${[-0.42, -0.14, 0.16].map((k, i) => `<path class="cm-beat" style="animation-delay:${-i * 0.7}s" d="M${cmF(W * k)} ${y(0)}h${cmF(W * 0.14)}L${cmF(W * (k + 0.24))} ${cmF(y(0.8))}H${cmF(W * (k - 0.02))}Z" fill="#fff" opacity="0.2"/>`).join("")}${cmDots(W, H, "#04182c", 0.55, { from: 0.55 })}
        ${Array.from({ length: 16 }, () => { const x = (q() - 0.5) * W, yy = y(0.5 + q() * 0.46); return `<circle class="cm-beat" style="animation-delay:${cmF(-q() * 3)}s" cx="${cmF(x)}" cy="${cmF(yy)}" r="${cmF(3 + q() * 5)}" fill="${["#7fffd0", "#ffe27a", "#5ad8ff", "#ff9ab8"][Math.floor(q() * 4)]}"/>`; }).join("")}
        ${[[-0.38, 0.6, 1.3, 1], [0.36, 0.68, 1.6, -1], [-0.3, 0.86, 1.1, 1], [0.3, 0.3, 1.2, -1]].map(([a, k, s, d]) => cmFish(W * a, y(k), s, "#ffe27a", d)).join("")}
        ${Array.from({ length: tall ? 15 : 8 }, (_, i) => { const r = 5 + q() * 14, x = (q() - 0.5) * 110; return `<circle cx="${cmF(x)}" cy="${cmF(by + 130 * bs + i * (tall ? H * 0.028 : 9))}" r="${cmF(r)}" fill="#eafcff" fill-opacity="0.3" stroke="#eafcff" stroke-width="2.4"/>`; }).join("")}
        <g class="cm-float">${cmBell(0, by, bs, { heart: true })}</g><path d="M${-150 * bs} ${by + 60}v64M${150 * bs} ${by + 60}v64M${-172 * bs} ${by + 20}v44M${172 * bs} ${by + 20}v44" stroke="#eafcff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`; } },
  ] },

  // la Metròpoli: el Cor fa de pila dalt de la Torre; pugen els dos (l'ascensor no va), salten damunt del botó i la ciutat
  // s'apaga: per fi es veuen les estrelles
  metropoli: { title: "El Cor de la Metròpoli", bg: "#160a24",
    pages: {
      wide: { w: 1200, h: 764, p: [[[0, 0], [372, 0], [404, 356], [0, 384]], [[386, 0], [690, 0], [672, 333.5], [418, 355]], [[704, 0], [1200, 0], [1200, 290], [686.6, 332.5]],
        [[0, 398], [566, 351], [610, 764], [0, 764]], [[580, 350], [1200, 304], [1200, 764], [624, 764]]] },
      tall: { w: 400, h: 716, p: [[[0, 0], [196, 0], [184, 214], [0, 226]], [[204, 0], [400, 0], [400, 202], [192, 213.5]], [[0, 234], [400, 210], [400, 338], [0, 350]],
        [[0, 358], [400, 346], [400, 520], [0, 532]], [[0, 540], [400, 528], [400, 716], [0, 716]]] } },
    panels: [
    { cap: "Amunt.", at: "tl", draw: (W, H) => { const b = H / 2 - 26, t = -H / 2 + 92;
      return `${cmRect(W, H, "#5a1f7a")}<path d="M${-W / 2 - 4} ${-H * 0.1}H${W / 2 + 4}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#8a2a8a"/><path d="M${-W / 2 - 4} ${H * 0.14}H${W / 2 + 4}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#c43a8a"/>${cmDots(W, H, "#2a0f4a", 0.5, { up: true, from: 0.2 })}${cmLines(W, H, 0, t - 26, 84, "#ff8ae8", 0.35, 30, 5)}
        ${[[-0.5, 74, 0.5], [-0.34, 58, 0.36], [0.2, 60, 0.4], [0.34, 78, 0.54]].map(([k, w, h], i) => cmTower(W * k, H / 2 + 6, w, H * h, 3 + i, { neon: i % 2 ? "#4af0ff" : "#ff4ad8", lit: 0.7 })).join("")}
        <path d="M-88 ${H / 2 + 6}L-38 ${t + 34}H38L88 ${H / 2 + 6}Z" fill="#150c2a" stroke="${CM_INK}" stroke-width="12"/><path d="M-88 ${H / 2 + 6}L-38 ${t + 34}H38L88 ${H / 2 + 6}Z" fill="#150c2a" stroke="#ffd23f" stroke-width="4.5"/>
        ${Array.from({ length: 9 }, (_, i) => { const k = i / 9, y = t + 48 + (b - t - 90) * k, w = 30 + 42 * k; return `<path class="${i % 3 ? "" : "cm-beat"}" d="M${cmF(-w)} ${cmF(y)}H${cmF(w)}" stroke="${["#7ff6ff", "#ffe27a", "#ff8ae8"][i % 3]}" stroke-width="${cmF(5 + 4 * k)}" stroke-dasharray="${cmF(8 + 6 * k)} ${cmF(5 + 4 * k)}"/>`; }).join("")}
        <path d="M-30 ${t + 34}L-24 ${t + 14}H24L30 ${t + 34}Z" fill="#3a2a5a" stroke="${CM_INK}" stroke-width="4"/><circle cy="${t - 32}" r="62" fill="#ff8ae8" opacity="0.25" class="cm-beat"/>${cmHeart("metropoli", 0, t - 34, 0.88)}
        <path d="M-22 ${t + 16}C-52 ${t + 6} -56 ${t - 30} -30 ${t - 40}M22 ${t + 16}C52 ${t + 6} 56 ${t - 30} 30 ${t - 40}" stroke="${CM_INK}" stroke-width="10" fill="none"/><path d="M-22 ${t + 16}C-52 ${t + 6} -56 ${t - 30} -30 ${t - 40}M22 ${t + 16}C52 ${t + 6} 56 ${t - 30} 30 ${t - 40}" stroke="#ffd23f" stroke-width="4.5" fill="none"/>
        <path d="M${-W / 2 - 4} ${b + 6}H${W / 2 + 4}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#1a0f2e" stroke="${CM_INK}" stroke-width="3"/>${cmWho("informatic", -58, H / 2 - 6, 92, { rot: -4 })}${cmWho("forestal", 58, H / 2 - 8, 88, { rot: 4 })}`; } },
    { draw: (W, H) => { const f = H / 2 - 34, y = -H / 2;
      return `${cmRect(W, H, "#3a4258")}<path d="M${-W * 0.38} ${y + 92}H${W * 0.38}V${f}H${-W * 0.38}Z" fill="#59637e" stroke="${CM_INK}" stroke-width="5"/><path d="M0 ${y + 92}V${f}" stroke="${CM_INK}" stroke-width="5"/><path d="M${-W * 0.34} ${y + 112}V${f - 14}M${W * 0.34} ${y + 112}V${f - 14}" stroke="#8a95b4" stroke-width="5" opacity="0.6"/>${cmDots(W, H, "#1a2036", 0.5)}
        <rect x="-122" y="${y + 24}" width="244" height="50" rx="9" fill="#150c2a" stroke="${CM_INK}" stroke-width="5"/><rect x="-115" y="${y + 31}" width="230" height="36" rx="6" fill="none" stroke="#ff5a5a" stroke-width="2.5"/><text class="cm-beat" y="${y + 57}" text-anchor="middle" font-size="24" font-weight="800" fill="#ff8a7a" letter-spacing="1">FORA DE SERVEI</text>
        <path d="M${-W / 2 - 4} ${f}H${W / 2 + 4}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#1c2236" stroke="${CM_INK}" stroke-width="3"/>
        <g transform="translate(${W * 0.43} 0)"><rect x="-13" y="-26" width="26" height="50" rx="5" fill="#1c2236" stroke="${CM_INK}" stroke-width="3"/><path class="cm-beat" d="M0 -18L8 -5H-8Z" fill="#ffd23f"/><path d="M0 16L8 3H-8Z" fill="#59637e"/></g>
        ${cmWho("informatic", -78, f + 14, 156)}${cmWho("forestal", 80, f + 12, 150)}${cmSfx("...", 0, -34, 60, "#fff", 0)}`; } },
    { draw: (W, H) => { const F = [H / 2 - 20, 24, -72], L = -W / 2 - 6, R = W / 2 + 6, q = Math.min(W * 0.36, 260);
      const stair = (x0, y0, x1, y1) => { const n = 7; let d = `M${cmF(x0)} ${cmF(y0)}`; for (let i = 1; i <= n; i++) d += `V${cmF(y0 + (y1 - y0) * i / n)}H${cmF(x0 + (x1 - x0) * i / n)}`; return `<path d="${d}" fill="none" stroke="${CM_INK}" stroke-width="15" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#ffd23f" stroke-width="7" stroke-linejoin="round"/>`; };
      return `${cmRect(W, H, "#2a1650")}${[["#3a1f6a", -H / 2 - 6, F[2]], ["#1f3a6a", F[2], F[1]], ["#5a1f5a", F[1], F[0]]].map(([c, a, b]) => `<path d="M${L} ${a}H${R}V${b}H${L}Z" fill="${c}"/>`).join("")}${cmDots(W, H, "#120828", 0.5)}
        ${F.map(y => `<path d="M${L} ${y}H${R}" stroke="${CM_INK}" stroke-width="16"/><path class="cm-beat" d="M${L} ${y - 3}H${R}" stroke="#ff4ad8" stroke-width="3.5"/>`).join("")}
        ${stair(-q * 0.62, F[0] - 6, q * 0.42, F[1] - 6)}${stair(q * 0.7, F[1] - 6, -q * 0.34, F[2] - 6)}
        ${cmFoe("televisor", -q * 1.02, F[0] - 50, 104, -8)}${cmFoe("golem", q * 1.08, F[1] - 46, 96, 8)}${cmFoe("repartidor", -q * 0.98, F[2] - 36, 84, 0)}
        ${cmWho("forestal", -q * 0.1, F[0] - 52, 82, { rot: 12, cls: "cm-push" })}${cmWho("informatic", q * 0.2, F[1] - 48, 84, { rot: -12, cls: "cm-push r" })}
        <path d="M${-q * 0.1 - 62} ${F[0] - 74}h-26M${-q * 0.1 - 58} ${F[0] - 92}h-20M${q * 0.2 + 56} ${F[1] - 66}h26M${q * 0.2 + 54} ${F[1] - 84}h20" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>${cmSfx("TAP TAP TAP", q * 0.72, F[0] - 26, 32, "#ffd23f", -5)}`; } },
    { big: true, draw: (W, H) => { const f = H / 2 - 12;
      return `${cmRect(W, H, "#e8402a")}${cmLines(W, H, 0, f - 40, 120, "#ffb03a", 0.75, 48, 4)}${cmDots(W, H, "#7a1414", 0.4, { up: true, from: 0.3 })}
        ${cmFoe("nucli", 0, -H / 2 + 100, 244, -3)}<circle cy="${-H / 2 + 150}" r="37" fill="#150c2a" stroke="#ffd23f" stroke-width="5"/>${cmHeart("metropoli", 0, -H / 2 + 150, 0.58)}
        <path d="M${-W / 2 - 4} ${f - 4}H${W / 2 + 4}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#2a1a3a" stroke="${CM_INK}" stroke-width="3"/>
        <path d="M-150 ${f + 8}L-138 ${f - 20}H138L150 ${f + 8}Z" fill="#ffd23f" stroke="${CM_INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-120 ${f - 6}l14 -13h14l-14 13ZM-72 ${f - 6}l14 -13h14l-14 13ZM-24 ${f - 6}l14 -13h14l-14 13ZM24 ${f - 6}l14 -13h14l-14 13ZM72 ${f - 6}l14 -13h14l-14 13Z" fill="${CM_INK}"/>
        <path d="M-108 ${f - 20}Q-104 ${f - 44} 0 ${f - 46}Q104 ${f - 44} 108 ${f - 20}Z" fill="#ff2a3a" stroke="${CM_INK}" stroke-width="5"/><path d="M-84 ${f - 32}Q-50 ${f - 40} 0 ${f - 40}" stroke="#ff9a9a" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M-128 ${f - 40}l-34 -16M-122 ${f - 54}l-22 -26M128 ${f - 40}l34 -16M122 ${f - 54}l22 -26" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
        <g class="cm-jump">${cmWho("informatic", -58, f - 34, 132, { rot: -9 })}${cmWho("forestal", 58, f - 34, 128, { rot: 9 })}</g>${cmSfx("PAM!", W < 480 ? W / 2 - 108 : 200, -H / 2 + (W < 480 ? 62 : 74), W < 480 ? 46 : 66, "#fff", 9)}`; } },
    { draw: (W, H) => { const f = H / 2 - 34, q = cmRnd(31), mx = -W * 0.3, hx = W * 0.31, hw = 98, hy = f + 8;
      const cor = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"]; // les finestres en forma de cor de l'edifici 12 (la nota de R-07)
      return `${cmRect(W, H, "#0b1238")}<path d="M${-W / 2 - 4} ${H * 0.02}H${W / 2 + 4}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#14205a"/>${cmDots(W, H, "#070b26", 0.6, { up: true, from: 0.35 })}<g transform="translate(0 ${-H * 0.14})">${cmStars(W, H * 0.72, 96, 17)}</g>
        <path d="M${W * 0.02} ${-H * 0.42}l-54 24" stroke="#fff" stroke-width="3.5" stroke-linecap="round" class="cm-beat"/>${cmStar(W * 0.02 + 5, -H * 0.42 - 2, 11, "#fff")}
        <circle cx="${mx}" cy="${-H * 0.25}" r="56" fill="#fff3d0" opacity="0.18" class="cm-beat"/><circle cx="${mx}" cy="${-H * 0.25}" r="40" fill="#fff3d0"/><circle cx="${mx - 13}" cy="${-H * 0.25 - 10}" r="8" fill="#e6d6a8"/><circle cx="${mx + 14}" cy="${-H * 0.25 + 9}" r="11" fill="#e6d6a8"/><circle cx="${mx + 10}" cy="${-H * 0.25 - 20}" r="5" fill="#e6d6a8"/>
        ${Array.from({ length: Math.ceil(W / 58) + 1 }, (_, i) => cmTower(-W / 2 - 10 + i * 58, H / 2 + 6, 52, 70 + q() * 62, 40 + i, { fill: "#0a0c22", lit: 0.05, win: ["#ffc46a"] })).join("")}
        <path d="M${hx - hw / 2} ${H / 2 + 6}V${hy - 172}H${hx + hw / 2}V${H / 2 + 6}Z" fill="#0d1030" stroke="${CM_INK}" stroke-width="3"/>${cor.map((r, j) => [...r].map((c, i) => `<rect x="${cmF(hx - hw / 2 + 8 + i * 12.2)}" y="${cmF(hy - 160 + j * 14)}" width="8.4" height="10" fill="${c === "1" ? "#ffc46a" : "#1a2050"}"${c === "1" ? ' class="cm-beat"' : ""}/>`).join("")).join("")}
        <path d="M${-W / 2 - 4} ${f}H${W / 2 + 4}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#1c1838" stroke="${CM_INK}" stroke-width="4"/><path d="M${-W / 2 - 4} ${f + 11}H${W / 2 + 4}" stroke="#2e2858" stroke-width="5"/>
        <circle cx="${-W * 0.06}" cy="${f - 48}" r="92" fill="#ff8ae8" opacity="0.18" class="cm-beat"/>${cmHeart("metropoli", -W * 0.06, f - 62, 0.92, "cm-float")}${cmWho("informatic", -W * 0.06 - 92, f + 8, 122, { rot: 4 })}${cmWho("forestal", -W * 0.06 + 92, f + 6, 118, { rot: -4 })}`; } },
  ] },
};

// ---------------------------------------------------------------- la pàgina
let tdComic = null; // el que s'està llegint: { pl, n, el, ... }
const cmTall = () => innerWidth < 760 || innerHeight > innerWidth;
function cmPageHtml(pl) {
  const C = TD_COMICS[pl], G = C.pages[cmTall() ? "tall" : "wide"];
  return C.panels.map((P, i) => {
    const pts = G.p[i], xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
    const k = Math.max(400 / w, 300 / h), W = w * k, H = h * k, poly = pts.map(p => [(p[0] - x) * k - W / 2, (p[1] - y) * k - H / 2]);
    return `<figure class="cm-panel cm-${P.at || "tl"}${P.big ? " big" : ""}${w > 300 ? " ample" : ""}" data-i="${i}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">
      <svg viewBox="${cmF(-W / 2)} ${cmF(-H / 2)} ${cmF(W)} ${cmF(H)}" aria-hidden="true" style="clip-path:polygon(${pts.map(p => `${cmF((p[0] - x) / w * 100)}% ${cmF((p[1] - y) / h * 100)}%`).join(",")})">${P.draw(W, H)}<polygon points="${poly.map(p => p.map(cmF).join(",")).join(" ")}" fill="none" stroke="${CM_INK}" stroke-width="${cmF(8 * k)}"/></svg>
      ${P.cap ? `<figcaption style="margin:0 ${cmF(Math.max(0, x + w - pts[P.at?.[0] === "b" ? 2 : 1][0]))}px 0 ${cmF(Math.max(0, pts[P.at?.[0] === "b" ? 3 : 0][0] - x))}px">${P.cap}</figcaption>` : ""}</figure>`;
  }).join("");
}
function tdComicOpen(pl, after, ara = null) { // ara: es repetix i passa hui (qui hi ix, el d'ara: comic-colla.js)
  if (!TD_COMICS[pl] || tdComic) return;
  const C = TD_COMICS[pl], el = document.createElement("div");
  el.id = "td-comic"; el.style.setProperty("--cb", C.bg);
  el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", `Còmic: ${C.title}`);
  el.innerHTML = `<h2 class="cm-title">${C.title}</h2><div class="cm-view"><div class="cm-page"></div></div>
    <p class="cm-live" aria-live="polite"></p><div class="cm-bar"><button class="secondary small" data-cm="skip">Saltar</button><button data-cm="next">Següent ▸</button></div>`;
  document.body.append(el);
  tdComic = { pl, n: 0, el, after, ara, back: document.activeElement, tall: null };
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
  T.el.querySelectorAll(".cm-panel").forEach((p, i) => { p.classList.toggle("on", i < T.n); p.classList.toggle("now", i === now || (!!C.viu && i < now)); }); // (només es mou la d'ara; si és «viu», també les que ja han eixit)
  T.el.classList.toggle("end", end);
  T.el.querySelector(".cm-live").textContent = C.panels[now].cap || "";
  T.el.querySelector('[data-cm="next"]').textContent = end ? "Continuar" : "Següent ▸";
  T.el.querySelector('[data-cm="skip"]').hidden = end;
  // al mòbil, la càmera s'acosta a la vinyeta que toca; al final, s'allunya i es veu tota la pàgina
  const G = C.pages[T.tall ? "tall" : "wide"]; let s = T.fit, cx = G.w / 2, cy = G.h / 2;
  if (G.full) cy = Math.floor(G.p[now][0][1] / G.pas) * G.pas + G.full / 2; // (uns quants fulls: es veu el de la vinyeta d'ara)
  if (T.cam && !end) { const pts = G.p[now], xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
    s = Math.min(T.vw * 0.96 / w, T.vh * 0.8 / h); cx = Math.min(...xs) + w / 2; cy = Math.min(...ys) + h / 2; }
  T.el.querySelector(".cm-page").style.transform = `translate(${cmF(T.vw / 2 - cx * s)}px, ${cmF(T.vh / 2 - cy * s)}px) scale(${s.toFixed(4)})`;
}
function tdComicFit() {
  const T = tdComic; if (!T) return;
  const page = T.el.querySelector(".cm-page"), view = T.el.querySelector(".cm-view"), tall = cmTall(), G = TD_COMICS[T.pl].pages[tall ? "tall" : "wide"];
  if (T.tall !== tall) { T.tall = tall; page.innerHTML = cmPageHtml(T.pl); page.className = `cm-page ${tall ? "tall" : "wide"}`; page.style.width = G.w + "px"; page.style.height = G.h + "px"; }
  if (page.dataset.cap !== `${tall}`) { page.dataset.cap = `${tall}`; const k = page.getBoundingClientRect().width / G.w || 1, R = document.createRange(); // el cartellet, just de l'amplària del text (el navegador equilibra les línies, però deixa la caixa ampla)
    for (const c of page.querySelectorAll("figcaption")) { R.selectNodeContents(c); const st = getComputedStyle(c); c.style.width = Math.ceil(Math.max(...[...R.getClientRects()].map(b => b.width)) / k + parseFloat(st.paddingLeft) * 2 + parseFloat(st.borderLeftWidth) * 2 + 1) + "px"; } }
  T.vw = view.clientWidth; T.vh = view.clientHeight; T.fit = Math.min(T.vw * 0.97 / G.w, T.vh * 0.98 / (G.full || G.h), 1.5); T.cam = tall || T.fit * innerWidth / T.vw < 0.65; page.classList.toggle("cam", T.cam || !!G.full); // (en pantalles menudes, la càmera va de vinyeta en vinyeta)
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
// Els capítols d'un planeta: part 1 (en baixar-hi per primera vegada), 2 (món 3) i 3 (món 5); sense part, el del Cor. En l'ordre de la història
const tdComicPl = k => TD_COMICS[k].pl || k;
const tdComicKeys = () => { const P = Object.keys(TD_COMICS).filter(k => !TD_COMICS[k].part); const lloc = k => P.indexOf(tdComicPl(k)) + 1 || 999; return Object.keys(TD_COMICS).sort((a, b) => lloc(a) - lloc(b) || (TD_COMICS[a].part || 9) - (TD_COMICS[b].part || 9)); };
const tdComicOver = k => tdHeartHave(tdComicPl(k)) || !!td.comics[tdComicPl(k)]; // (amb el Cor aconseguit, els capítols d'abans no ixen sols: són al cine)
const tdComicAlli = pl => $("ship").hidden ? !$("td-lobby").hidden && tdPlanetOf(tdRoom) === pl : tdShipRoom === pl; // ets al planeta: al vestíbul o a una de les seues sales
function tdComicReady(k) {
  const { part, quan } = TD_COMICS[k], pl = tdComicPl(k), base = tdA2Room(); if (quan) return quan(); if (pl === "glacera" && !tdGlacOn()) return false; if (!part || tdComicOver(k)) return tdHeartHave(pl);
  if (part === 1) return pl === "terra" || (tdA2Arrived(pl) && tdComicAlli(pl)); // (Marc, 24/12: el de l'arribada, quan baixes al planeta, no en obrir la nau)
  return tdClearedIn(TD_A2_PLANETS[pl]?.rooms[base] || base, part === 2 ? 3 : 5);
}
function tdComicCheck() {
  clearTimeout(tdComicT);
  tdComicT = setTimeout(() => {
    if (tdComic || tdViewingOf || typeof TD_SB_EVENT !== "undefined") return;
    if ($("td-lobby").hidden && $("ship").hidden) return;
    if (!$("td-dialog").hidden || !$("td-battle").hidden || !$("td-summon").hidden || !$("ship-info").hidden || document.querySelector(".td-imbue, #xmas:not([hidden])")) return;
    const pl = tdComicKeys().find(k => !td.comics[k] && tdComicReady(k) && !(TD_COMICS[k].part && !TD_COMICS[k].quan && tdComicOver(k)));
    if (pl) tdComicOpen(pl);
  }, 700);
}
