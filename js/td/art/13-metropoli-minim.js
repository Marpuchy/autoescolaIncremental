// ===== ESTUDI: DIBUIXOS · la Metròpoli en estil minimalista (un tros de js/td/art/; va després de 12-uniques.js) =====
// (22/12) L'estil el va triar Marc: siluetes geomètriques fosques en dos plans, una sola línia de neó i un o dos accents. Cara
// només en animals i robots: dues ranures de llum. Cada dibuix substituïx l'antic (08-, 09- i 11-) i conserva les classes que
// mouen el combat i el CSS (.inn, .px, .pc, .jib, .bird, .piston…) i el punt d'on ix el que llança (throw).
const TD_MIN = (() => {
  const P = (d, c, o = 1) => `<path d="${d}" fill="${c}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
  const L = (d, c, w = 1.8, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ""}/>`;
  // una peça: halo, farciment fosc, el pla clar (el costat de la llum) i la línia de neó
  const F = (d, fill, c, w = 1.8, pla = "", cp = "") => L(d, c, w * 3.6, 0.16) + P(d, fill) + (pla ? P(pla, cp) : "") + L(d, c, w);
  const lit = (d, c, w = 2.6) => L(d, c, w * 2.8, 0.25) + L(d, c, w); // una ranura de llum
  const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="${c}" opacity="0.18"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const mir = fn => fn(v => +(60 - v).toFixed(1)) + fn(v => +(60 + v).toFixed(1)); // (simètrica al voltant de x = 60)
  const pc = (k, inner) => `<g class="pc k${k}">${inner}</g>`;
  // els colors de cada camp: [fosc, pla clar, línia]
  const K = { alg: ["#15102e", "#221a4a", "#a493ff"], prg: ["#0a2418", "#123c28", "#4fe89a"], maq: ["#0b1d2b", "#143449", "#64dcff"], dad: ["#241d08", "#3b300e", "#f7d654"],
    mnt: ["#12200b", "#203814", "#9be060"], pin: ["#241808", "#3c2910", "#f0ae52"], fau: ["#0b2126", "#12363c", "#5ff0e0"], cns: ["#1b1028", "#2e1c44", "#cb96ff"],
    gris: ["#141a22", "#212a35", "#93a4b8"], taronja: ["#2c1a08", "#46290d", "#ffb347"], roig: ["#2e0c12", "#4a141d", "#ff5a5e"] };
  return { P, L, F, lit, dot, mir, pc, K };
})();

// ---------------------------------------------------------------- les llegendàries
(() => {
const { P, L, F, lit, dot, mir, pc, K } = TD_MIN;
const set = (id, o) => Object.assign(TD_ART[id], o);
const rune = c => runeBase(c);

{ // Fractal de neó: el triangle i, a dins, els invertits que llança (.inn .k0 el gran; .k1–.k3 els menuts)
  const [b, a, c] = K.alg, tri = (x, y, s) => `M${x - s} ${y} H${x + s} L${x} ${y + s * 1.82} Z`;
  set("fractal", { svg: `${rune(c)}<g class="b">${F("M60 16 L105 98 H15 Z", b, c, 2, "M60 16 L105 98 H60 Z", a)}
    <g class="inn k0">${F(tri(60, 58, 21), "#5a48b8", c, 1.6)}</g>${[[60, 36], [37.5, 77], [82.5, 77]].map(([x, y], i) => `<g class="inn k${i + 1}">${F(tri(x, y, 10), "#3d3088", c, 1.4)}</g>`).join("")}</g>`,
    proj: F("M-10 -8 H10 L0 10 Z", "#5a48b8", c, 1.8) }); }

{ // Satèl·lit de ping: el cos, dues ales de panell i la parabòlica amb la punta (.tip: d'ací ix el ping)
  const [b, a, c] = K.prg;
  set("satelit", { svg: `${rune(c)}<g class="fly"><ellipse class="fly-shadow" cx="60" cy="108" rx="30" ry="5" fill="#000" opacity="0.3"/><g class="b"><g class="orbit">
    ${mir(X => L(`M${X(12)} 62 H${X(20)}`, c, 2.4) + F(`M${X(20)} 53 H${X(52)} V71 H${X(20)} Z`, a, c) + L(`M${X(36)} 53 V71`, c, 1.2, 0.6))}
    ${F("M48 48 H72 V72 L60 80 L48 72 Z", b, c, 1.8, "M60 48 H72 V72 L60 80 Z", a)}${lit("M55 61 H65", "#eafff2", 2.4)}
    ${L("M60 40 V27", c, 1.8)}${F("M44 33 C46 45 74 45 76 33 Z", b, c)}<circle class="tip" cx="60" cy="26" r="3" fill="#fff"/></g></g>
    <g class="arcs">${[11, 18, 25].map((r, i) => `<g class="arc a${i}">${L(`M${60 - r} ${22 - r * 0.35} Q60 ${22 - r * 1.05} ${60 + r} ${22 - r * 0.35}`, c, 1.8)}</g>`).join("")}</g></g>`,
    proj: `<circle r="9" fill="none" stroke="${c}" stroke-width="1.8" opacity="0.7"/><circle r="3" fill="#eafff2"/>` }); }

{ // Grua torre: el pal, la ploma (.jib, gira en llançar) amb el contrapés, el cable (.hk) i la biga d'acer (.al)
  const [b, a, c] = K.maq, T = K.taronja, biga = (x, y) => F(`M${x - 14} ${y - 4.5} H${x + 14} V${y + 4.5} H${x - 14} Z`, T[0], T[2], 1.8) + L(`M${x - 14} ${y} H${x + 14}`, T[2], 1, 0.5);
  set("grua", { svg: `${rune(c)}<g class="b">${F("M45 34 H55 L58 106 H42 Z", b, c, 1.8, "M50 34 H55 L58 106 H50 Z", a)}${L("M44.6 52 H55.6 M44 70 H56.4 M43 88 H57.2", c, 1.2, 0.5)}
    <g class="jib" style="transform-box:view-box;transform-origin:50px 26px">${L("M50 10 L24 26 M50 10 L104 26", c, 1.2, 0.6)}${F("M46 26 L50 9 L54 26 Z", b, c, 1.6)}${F("M18 26 H108 L104 32 H18 Z", b, c, 1.8, "M54 26 H108 L104 32 H54 Z", a)}
      ${F("M18 30 H32 V44 H18 Z", a, c)}${F("M42 32 H58 V44 H42 Z", b, c)}${lit("M54 36 V40", "#eafaff", 2)}
      <g class="hk">${L("M92 32 V56 M92 56 L82 63 M92 56 L102 63", c, 1.4)}<g class="al">${biga(92, 68)}</g></g><circle class="lamp" cx="50" cy="8" r="2.4" fill="${K.roig[2]}"/></g></g>`,
    proj: biga(0, 0) }); }

{ // Mapa de calor: una pantalla amb la quadrícula (.px p0–p19), del fosc al roig segons la calor
  const [b, , c] = K.dad, H = ["#3a2a10", "#7c4a14", "#e8842a", "#ff4a3a"], M = [0, 1, 1, 1, 0, 1, 2, 3, 2, 1, 1, 2, 3, 3, 2, 0, 1, 2, 1, 0];
  set("mapacalor", { svg: `${rune(c)}<g class="b">${L("M60 90 V104 M46 104 H74", c, 2.4)}${F("M18 24 H102 V90 H18 Z", b, c, 2)}
    ${M.map((h, i) => `<rect class="px p${i}" x="${24 + (i % 5) * 14.8}" y="${30 + Math.floor(i / 5) * 14}" width="12.8" height="12" fill="${H[h]}" style="animation-delay:${(-(i * 1.27) % 3.1).toFixed(2)}s"/>`).join("")}
    <path class="scan" d="M22 34 H98" stroke="${c}" stroke-width="1.2" opacity="0.5"/></g>`,
    proj: `<rect x="-6.4" y="-6" width="12.8" height="12" fill="${H[2]}"/><rect x="-6.4" y="-6" width="12.8" height="12" fill="none" stroke="${c}" stroke-width="1.6"/>`, throw: { c: [60, 52] } }); }

{ // Heura: un mur llis i una tija que s'hi enfila; les fulles (.pc) són el que llança
  const [b, a, c] = K.mnt, G = K.gris, fulla = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${F("M3 0 L0 -8.6 L8 -5 L17 0 L8 5 L0 8.6 Z", "#2c5a1a", c, 1.5)}</g>`;
  set("heura", { svg: `${rune(c)}<g class="b">${F("M30 24 H90 V104 H30 Z", G[0], G[2], 1.8, "M60 24 H90 V104 H60 Z", G[1])}${L("M30 51 H90 M30 78 H90 M52 24 V51 M72 51 V78 M48 78 V104", G[2], 1.1, 0.4)}
    ${L("M58 106 C40 94 74 84 58 70 C42 56 78 48 62 34 C58 30 60 22 64 16", c, 6, 0.16)}${L("M58 106 C40 94 74 84 58 70 C42 56 78 48 62 34 C58 30 60 22 64 16", c, 2.4)}</g>
    <g class="pcs">${[[51, 93, 160], [66, 84, -20], [53, 64, 190], [68, 50, 15], [58, 31, 200], [64, 18, -50]].map(([x, y, r], i) => pc(i, fulla(x, y, r, 1.25))).join("")}</g>`,
    proj: `<g transform="translate(-9 0)">${fulla(0, 0, 0, 1.15)}</g>` }); }

{ // Estació de qualitat de l'aire: la caixa damunt del pal, sis punts de color (.pc), la barra de l'índex i el fum de dalt
  const [b, a, c] = K.pin, C = ["#3fdc8a", "#9fe86a", "#ffe14a", "#ff8a3a", "#ff3b4e", "#a03aff"];
  set("qualitat", { svg: `${rune(c)}<g class="b">${L("M60 88 V106 M48 106 H72", c, 2.4)}${L("M60 32 V22", c, 2.4)}${F("M48 22 L60 12 L72 22 Z", b, c)}
    ${F("M28 32 H92 V88 H28 Z", b, c, 2, "M60 32 H92 V88 H60 Z", a)}
    <g class="aqi"><rect x="37" y="70" width="46" height="7" fill="#0c0804"/><rect class="aqi-fill" x="37" y="70" width="0" height="7" fill="${C[0]}"/>${L("M37 70 H83 V77 H37 Z", c, 1.2, 0.7)}<path class="aqi-mark" d="M37 67 l3 -5 l3 5 Z" fill="#fff"/></g></g>
    <circle class="alarm" cx="60" cy="17" r="6" fill="#ff3b4e" opacity="0"/><g class="smog">${[0, 1, 2].map(i => `<circle class="sm m${i}" cx="${48 + i * 12}" cy="10" r="${5 + i}" fill="#5a4c68"/>`).join("")}</g>
    <g class="pcs">${C.map((k, i) => pc(i, `<circle cx="${39.5 + i * 8.2}" cy="48" r="3" fill="${k}"/>`)).join("")}</g>`,
    proj: `<circle r="8" fill="#ff8a3a" opacity="0.2"/><circle r="4" fill="#ff8a3a"/>`, throw: { c: [60, 48] } }); }

{ // Falcó pelegrí: en picat, vist des de dalt (.face el gira cap a la distracció); les plomes (.pc) són el que llança
  const [b, a, c] = K.fau, Y = "#ffce3a", ploma = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})">${F("M0 -11 L4 2 L0 10 L-4 2 Z", "#1f6a68", c, 1.4)}</g>`;
  const bird = `${F("M54 78 L51 110 L60 104 L69 110 L66 78 Z", b, c)}
    ${mir(X => F(`M${X(7)} 36 C${X(24)} 40 ${X(38)} 60 ${X(42)} 100 L${X(28)} 86 L${X(24)} 94 L${X(16)} 78 L${X(7)} 84 Z`, a, c, 1.8, `M${X(7)} 36 C${X(24)} 40 ${X(38)} 60 ${X(42)} 100 C${X(34)} 74 ${X(22)} 56 ${X(7)} 48 Z`, "#1f5a5e"))}
    ${F("M60 12 C69 16 72 26 70 36 L68 68 L60 88 L52 68 L50 36 C48 26 51 16 60 12 Z", b, c, 1.8, "M60 12 C69 16 72 26 70 36 L68 68 L60 88 Z", a)}
    ${P("M55.6 13.6 L60 3 L64.4 13.6 L60 17 Z", Y)}${lit("M53.6 24 L57 26.4 M66.4 24 L63 26.4", Y, 2)}`;
  set("falco", { svg: `${rune(c)}<g class="face"><g class="bird" style="transform-box:view-box;transform-origin:60px 92px"><g class="b">${bird}</g><g class="pcs">${[[39, 70, 30], [81, 70, -30], [60, 92, 0]].map(([x, y, r], i) => pc(i, ploma(x, y, r))).join("")}</g></g></g>`,
    bird, proj: ploma(0, 0, 90) }); }

{ // Compactadora de ferralla: el bastidor, el pistó que baixa (.piston) i la bala de ferralla (.bale, creix amb la que porta)
  const [b, a, c] = K.cns, T = K.taronja, bala = (x, y, s) => F(`M${x - s} ${y - s} H${x + s} V${y + s} H${x - s} Z`, T[0], T[2], 1.8, `M${x} ${y - s} H${x + s} V${y + s} H${x} Z`, T[1]);
  set("compactadora", { svg: `${rune(c)}<g class="b">${F("M22 22 H98 V106 H86 V46 H34 V106 H22 Z", b, c, 2, "M60 22 H98 V106 H86 V46 H60 Z", a)}${F("M80 22 L74 8 H102 L96 22 Z", b, c)}
    <g class="piston">${L("M60 46 V54", c, 4)}${F("M38 54 H82 V62 H38 Z", a, c)}</g>
    ${pc(0, `<g class="bale">${F("M42 72 H78 V106 H42 Z", T[0], T[2], 1.8, "M60 72 H78 V106 H60 Z", T[1])}${L("M42 84 L78 80 M42 96 L78 93", T[2], 1.2, 0.6)}</g>`)}
    <g class="arm">${L("M98 40 H108 V60 M108 60 L102 69 M108 60 L114 69", c, 2.4)}</g>
    ${[0, 1, 2, 3, 4].map(i => `<rect class="bitl" x="9" y="${92 - i * 10}" width="7" height="7"/>`).join("")}</g><text class="scrapn" x="60" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="${T[2]}">0</text>`,
    proj: bala(0, 0, 9) + L("M-9 -2 L9 -4 M-9 4 L9 2", T[2], 1.1, 0.6) }); }
})();
