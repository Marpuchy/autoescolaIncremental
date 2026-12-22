// ===== ESTUDI: DIBUIXOS · les criatures Úniques (regals: no ixen a l'altar) (un tros de js/td/art/) =====
// La Granoteta reina (el regal d'aniversari d'Alba) i el Tió (el regal de Nadal). Refetes el 22/12 en l'estil minimalista
// que va triar Marc: siluetes geomètriques fosques en dos plans, una sola línia de neó i un o dos accents. Els ulls, dues
// ranures de llum que parpellegen (.eye); sense boca.
// Peces que s'animen: Granoteta: .ripple .lily .cape .sac (la gola) .head .crown .arm .scepter .orb (d'ací ixen els encanteris)
// Tió: .log (tot el tronc) .body .face .cap .tip .blanket .twig .ember .push .gifts (.al i .ar: els que llança) .butt .snow
(() => {
const f = v => (+v).toFixed(1);
const P = (d, c, o = 1) => `<path d="${d}" fill="${c}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
const L = (d, c, w = 1.8, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ""}/>`;
// una peça: halo, farciment fosc, el pla clar (la meitat de la llum) i la línia de neó
const F = (d, fill, c, w = 1.8, pla = "", cp = "") => L(d, c, w * 3.6, 0.16) + P(d, fill) + (pla ? P(pla, cp) : "") + L(d, c, w);
const lit = (d, c, w = 2.6) => L(d, c, w * 2.8, 0.25) + L(d, c, w); // una ranura de llum
const A = {};

// ------------------------------------------------------------------ Granoteta reina (aigua + llum)
const G = { b: "#0b2616", a: "#154527", c: "#6ef08a" }, AU = { b: "#3a2608", a: "#5e400e", c: "#ffc84a" }, WT = { b: "#0a2036", a: "#10344f", c: "#5fd0ff" };
const mir = fn => fn(v => f(58 - v)) + fn(v => f(58 + v)); // (simètrica al voltant de x = 58)
const DROP = "M0 -9 C-4 -3 -6 0 -6 3 A6 6 0 0 0 6 3 C6 0 4 -3 0 -9 Z";
const drop = F(DROP, "#0f4a70", "#8fe4ff", 1.6, "M0 -9 C4 -3 6 0 6 3 A6 6 0 0 1 0 9 Z", "#2a8fc0");
const crown = `<g class="crown">${F("M46.4 36 L44 18 L52 26 L58 14 L64 26 L72 18 L69.6 36 Z", AU.b, AU.c, 1.8, "M58 14 L64 26 L72 18 L69.6 36 H58 Z", AU.a)}<path d="M58 24.6 L61 29 L58 33 L55 29 Z" fill="${WT.c}"/></g>`;
const lotus = `<g>${F("M0 6 C-12 4 -15 -4 -14 -8 C-9 -7 -7 -5 -6 -3 C-6 -8 -3 -12 0 -14 C3 -12 6 -8 6 -3 C7 -5 9 -7 14 -8 C15 -4 12 4 0 6 Z", "#3a1028", "#ff8ac4", 1.6, "M0 6 V-14 C3 -12 6 -8 6 -3 C7 -5 9 -7 14 -8 C15 -4 12 4 0 6 Z", "#5e1c42")}</g>`;
A.granreina = { svg: `${runeBase(WT.c)}<g class="dir"><g class="b">
    <g class="ripple">${[0, 1].map(() => `<ellipse cx="58" cy="101" rx="46" ry="11" fill="none" stroke="${WT.c}" stroke-width="1"/>`).join("")}</g>
    <g class="lily">${F("M58 101 L46 110.4 A46 10 0 1 1 64 110.9 Z", G.b, G.c, 1.6)}</g>
    <g class="cape">${F("M42 58 C26 66 14 80 9 98 L22 94 L32 100 H84 L94 94 L107 98 C102 80 90 66 74 58 Z", WT.b, WT.c, 1.8, "M58 58 H74 C90 66 102 80 107 98 L94 94 L84 100 H58 Z", WT.a)}</g>
    ${F("M46 64 L40 78 C27 78 23 90 27 99 H89 C93 90 89 78 76 78 L70 64 Z", G.b, G.c, 1.8, "M58 64 H70 L76 78 C89 78 93 90 89 99 H58 Z", G.a)}
    ${L("M40 78 C46 82 47 90 45 99 M76 78 C70 82 69 90 71 99", G.c, 1.4, 0.6)}
    <g class="head"><g class="sac">${F("M44 63 C44 76 72 76 72 63 Z", G.a, G.c, 1.6)}</g>
      ${F("M29 53 C28 47 30 43 33 40 C31 29 46 25 50 35 H66 C70 25 85 29 83 40 C86 43 88 47 87 53 C85 63 72 68 58 68 C44 68 31 63 29 53 Z", G.b, G.c, 1.8, "M58 35 H66 C70 25 85 29 83 40 C86 43 88 47 87 53 C85 63 72 68 58 68 Z", G.a)}
      ${[41, 75].map(x => `<g class="eye">${lit(`M${x} 35.6 V41.6`, AU.c, 3.4)}</g>`).join("")}${crown}</g>
    <g class="arm">${L("M72 74 L82 79 L95 71", G.c, 7.4)}${L("M72 74 L82 79 L95 71", G.a, 4)}
      <g class="al scepter"><g transform="translate(97 24) rotate(5)">${L("M0 12 V74", AU.c, 6, 0.16)}${L("M0 12 V74", AU.c, 2.4)}${L("M-7 4 A8 8 0 0 0 7 4", AU.c, 2.2)}<g class="orb">${drop}</g></g></g>
      <circle cx="95.4" cy="71" r="3.8" fill="${G.a}" stroke="${G.c}" stroke-width="1.7"/></g>
  </g></g>${sparks(AU.c)}`,
  // el que llança el ceptre, per torns (14-uniques.js): una gota d'aigua, una flor de lotus i una coroneta d'or
  cast: [`<g transform="rotate(90) scale(1.1)">${drop}</g>`, lotus, `<g transform="scale(0.8) translate(-58 -24)">${crown}</g>`],
  crown: `<g transform="translate(-58 -24)">${crown}</g>`,
  throw: { l: [97, 24] },
  proj: `<g transform="rotate(90)">${drop}</g>` };

// ------------------------------------------------------------------ Tió (foc + natura)
const W = { b: "#24140b", a: "#3d2413", c: "#ffab6b" }, R = { b: "#33090f", a: "#54121b", c: "#ff5a5e" };
// un regal: el quadrat i la cinta en creu amb el llaç
const gift = (x, y, s, [b, a, c], r) => { const h = s / 2; return `<g transform="translate(${f(x)} ${f(y)})">${F(`M${-h} ${-h} H${h} V${h} H${-h} Z`, b, c, 1.5, `M0 ${-h} H${h} V${h} H0 Z`, a)}${L(`M0 ${-h} V${h} M${-h} 0 H${h}`, r, 1.4)}${L(`M0 ${-h} L${f(-h * 0.6)} ${f(-h - 3)} M0 ${-h} L${f(h * 0.6)} ${f(-h - 3)}`, r, 1.6)}</g>`; };
const GR = [R.b, R.a, R.c], GG = ["#0a2a16", "#13482a", "#5fe88a"], GB2 = ["#0b1c3e", "#14305f", "#6aa8ff"];
const MANTA = "M58 46 C80 46 98 58 104 72 C107 82 106 92 104 98 H60 C66 82 66 62 58 46 Z";
A.tio = { svg: `${runeBase(W.c)}<g class="dir"><g class="b">
    <g class="log">${L("M26 84 L17 107 M44 86 L50 107", W.c, 4.2)}
      <g class="body">${F("M34 42 C64 40 94 52 102 72 C105 82 104 92 101 98 C78 100 52 98 34 90 Z", W.b, W.c)}<g class="ember">${lit("M57 64 L61 68 L57.6 74 L61 79", "#ff8a3a", 1.8)}</g>
        <circle class="butt" cx="103" cy="86" r="1.5" fill="#000" opacity="0"/></g>
      <g class="twig">${L("M52 43 L58 30", W.c, 2.2)}${F("M58 30 C58 22 64 18 71 18 C71 26 66 31 58 30 Z", "#0d2e17", "#6ef08a", 1.5)}</g>
      <g class="blanket">${F(MANTA, R.b, R.c, 1.8, "M82 51.4 C94 57 101.6 65 104 72 C107 82 106 92 104 98 H84 C89 82 89 66 82 51.4 Z", R.a)}${L("M71 47.6 C78 64 78 82 73 98 M64.4 66 C80 65 94 68 103 72 M64 83 C78 82 94 83 105.6 85", AU.c, 1.3, 0.75)}</g>
      <g class="face"><ellipse cx="34" cy="66" rx="24" ry="26.6" fill="none" stroke="${W.c}" stroke-width="6" opacity="0.16"/><ellipse cx="34" cy="66" rx="21" ry="24" fill="${W.b}"/>${P("M34 42 A21 24 0 0 1 34 90 Z", W.a)}
        <ellipse class="push" cx="34" cy="66" rx="20" ry="23" fill="#ff3a30"/><ellipse cx="34" cy="66" rx="14.6" ry="17" fill="none" stroke="${W.c}" stroke-width="1.2" opacity="0.4"/><ellipse cx="34" cy="66" rx="21" ry="24" fill="none" stroke="${W.c}" stroke-width="1.8"/>
        ${[27, 41].map(x => `<g class="eye">${lit(`M${x} 61.4 V67.6`, "#fff2dc", 3)}</g>`).join("")}<circle cx="34" cy="74.6" r="2.8" fill="${R.c}"/></g>
      <g class="cap"><g class="tip">${F("M46 26 C30 11 8 16 4 34 C2.6 42 3 47 4 50 C5.4 54.6 12.6 54 13 49 C13.4 41 18 36 28 36 Z", R.b, R.c, 1.8, "M46 26 C30 11 8 16 4 34 C2.6 42 3 47 4 50 C8 36 20 26 46 26 Z", R.a)}</g>
        ${F("M15 52 C16 34 28 24 42 25 C52 28 55 40 53 52 C42 44 26 44 15 52 Z", R.b, R.c, 1.8, "M42 25 C52 28 55 40 53 52 C48.4 48.6 43 46.6 37 46 C44 40 45 32 42 25 Z", R.a)}${lit("M14.6 53 C26 44.6 42 44.6 53.4 53", AU.c, 2.4)}</g></g>
    <g class="gifts"><g class="hop">${gift(101, 93, 9, GB2, "#fff")}</g><g class="al">${gift(92, 101, 13, GR, AU.c)}</g><g class="ar">${gift(109, 102, 11, GG, AU.c)}</g></g>
  </g></g><g class="snow">${[[24, 6], [92, 28], [72, 14], [110, 42], [2, 10]].map(([x, y], i) => `<path d="M${x} ${y} h0.01" stroke="#dff0ff" stroke-width="2.4" stroke-linecap="round" style="animation-delay:${(-i * 0.7).toFixed(1)}s"/>`).join("")}</g>`,
  throw: { l: [92, 101], r: [109, 102] }, // (sense c: si no, no llançaria els regals del costat; el «Caga tió» busca .butt)
  proj: gift(0, 0, 13, GR, AU.c), projR: gift(0, 0, 12, GG, AU.c), projB: gift(0, 0, 12, GB2, "#fff"),
  lid: (c, r) => L("M-6 0 H6", c, 3) + L("M0 -1 L-4 -5 M0 -1 L4 -5", r, 1.6) };

Object.assign(TD_ART, A);
})();
