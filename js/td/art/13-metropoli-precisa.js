// ===== ESTUDI: DIBUIXOS · la Metròpoli, redibuixada amb precisió (un tros de js/td/art/; va després de 12-uniques.js) =====
// (22/12) Marc vol el mateix estil de neó i la mateixa idea de cada dibuix, però amb les formes exactes i amb sentit: proporcions
// reals, peces que encaixen, simetries calculades i tres gruixos de línia (contorn, peça, detall). Cada dibuix substituïx
// l'antic (08-, 09- i 11-) i conserva les classes que mouen el combat i el CSS, i el punt d'on ix el que llança (throw).
const TD_FI = (() => {
  const f = v => +(+v).toFixed(2);
  // traç de neó: halo, color i nucli blanc proporcional (el de tube() té un mínim que fa blanques les línies fines)
  const N = (d, c, w = 2.6, o = 1) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ""}><path d="${d}" stroke="${c}" stroke-width="${f(w * 2.7)}" opacity="0.17"/><path d="${d}" stroke="${c}" stroke-width="${w}"/><path d="${d}" stroke="#fff" stroke-width="${f(w * 0.38)}" opacity="0.92"/></g>`;
  const P = (d, c, o = 1) => `<path d="${d}" fill="${c}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
  const B = (d, fill, c, w = 2.6) => P(d, fill) + N(d, c, w); // una peça: farciment fosc i contorn de neó
  const D = (d, c, w = 1, o = 0.75) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`; // un detall
  const C = (x, y, r, c, o = 1) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
  const R = (x, y, w, h) => `M${f(x)} ${f(y)} H${f(x + w)} V${f(y + h)} H${f(x)} Z`;
  const mir = fn => fn(v => f(60 - v), -1) + fn(v => f(60 + v), 1); // simetria exacta al voltant de x = 60
  const pc = (k, inner) => `<g class="pc k${k}">${inner}</g>`;
  return { f, N, P, B, D, C, R, mir, pc };
})();

// ---------------------------------------------------------------- les llegendàries
(() => {
const { f, N, P, B, D, C, R, mir, pc } = TD_FI, G = TD_GLOW;
const set = (id, o) => Object.assign(TD_ART[id], o);

{ // Fractal de neó: el triangle de Sierpinski exacte (equilàter de costat 98), tres nivells. Els invertits són els forats, i els
  // que llança: .inn .k0 el gran i .k1–.k3 els mitjans; els menuts (.lv) s'encenen per torns
  const c = G.alg, h = Math.sqrt(3) / 2, X = 11, Y = 99, S = 98;
  const inv = (x, y, s) => `M${f(x + s / 4)} ${f(y - s * h / 2)} H${f(x + s * 3 / 4)} L${f(x + s / 2)} ${f(y)} Z`; // el forat d'un triangle (x, y: la punta de baix a l'esquerra)
  const fills = (x, y, s) => [[x + s / 4, y - s * h / 2, s / 2], [x, y, s / 2], [x + s / 2, y, s / 2]]; // els tres fills: dalt, esquerra, dreta
  const n1 = fills(X, Y, S), n2 = n1.flatMap(t => fills(...t));
  const hole = (d, k, w, o) => `<g class="inn k${k}">${P(d, c, o)}${N(d, c, w)}</g>`;
  set("fractal", { svg: `${runeBase(c)}<g class="b">${P(`M${X} ${Y} H${X + S} L${X + S / 2} ${f(Y - S * h)} Z`, "#140d28")}
    <g class="lv lv2">${n2.map(t => P(inv(...t), c, 0.32) + D(inv(...t), c, 0.9, 0.9)).join("")}</g>
    ${hole(inv(X, Y, S), 0, 2.2, 0.42)}${n1.map((t, i) => hole(inv(...t), i + 1, 1.5, 0.36)).join("")}
    <g class="lv lv1">${N(`M${X} ${Y} H${X + S} L${X + S / 2} ${f(Y - S * h)} Z`, c, 3.2)}</g></g>${sparks(c)}`,
    proj: P(`M-11 ${f(-11 * h)} H11 L0 ${f(11 * h)} Z`, c, 0.45) + N(`M-11 ${f(-11 * h)} H11 L0 ${f(11 * h)} Z`, c, 2.2) }); }

{ // Satèl·lit de ping: el cos en caixa (cara, tapa i costat), dues ales de 2 × 4 cèl·lules amb la seua ròtula i, dalt, la
  // parabòlica de veritat: el plat obert cap amunt i el receptor al focus, aguantat per tres varetes (.tip: d'ací ix el ping)
  const c = G.prg, b = "#0b2015", b2 = "#123322";
  const ala = s => { const x0 = s < 0 ? 8 : 76, w = 36; return N(`M${s < 0 ? 44 : 76} 62 H${s < 0 ? 48 : 70}`, c, 2.4) + B(R(x0, 52, w, 20), b, c, 2.2) + D(`M${x0} 62 H${x0 + w} M${x0 + 9} 52 V72 M${x0 + 18} 52 V72 M${x0 + 27} 52 V72`, c, 1, 0.8) + P(`M${x0 + 3} 54.5 L${x0 + 7} 54.5 L${x0 + 3} 59.5 Z M${x0 + 21} 54.5 h4 l-4 5 Z`, "#dfffe9", 0.35); };
  set("satelit", { svg: `${runeBase(c)}<g class="fly"><ellipse class="fly-shadow" cx="60" cy="108" rx="30" ry="5" fill="#000" opacity="0.3"/><g class="b"><g class="orbit">
    ${ala(-1)}${ala(1)}
    ${B("M54 78 L51 86 H65 L62 78 Z", b, c, 1.6)}
    ${B("M48 50 L54 45 H76 L70 50 Z", b2, c, 1.8)}${B("M70 50 L76 45 V73 L70 78 Z", "#081710", c, 1.8)}${B(R(48, 50, 22, 28), b, c, 2.4)}
    <circle cx="59" cy="61" r="5.6" fill="#06120c" stroke="${c}" stroke-width="1.6"/><circle cx="59" cy="61" r="2.4" fill="#eafff2"/>${D("M52 71 H66 M52 74.4 H61", c, 1.2)}
    ${N("M61 47 V43", c, 2.4)}${B("M44 33 C46 41 53 44.5 61 44.5 C69 44.5 76 41 78 33 Z", b, c, 2.2)}
    <ellipse cx="61" cy="33" rx="17" ry="4.6" fill="${b2}" stroke="${c}" stroke-width="1.8"/>${D("M46.5 34.4 L60 24 M75.5 34.4 L60 24 M61 37.4 L60 24", "#cfeedd", 1.1, 0.9)}
    <circle class="tip" cx="60" cy="23.4" r="3" fill="#fff"/>
    <g class="arcs">${[9, 16, 23].map((r, i) => { const a = 0.87, x = Math.sin(a) * r, y = Math.cos(a) * r; return `<g class="arc a${i}">${N(`M${f(60 - x)} ${f(23.4 - y)} A${r} ${r} 0 0 1 ${f(60 + x)} ${f(23.4 - y)}`, c, 1.7)}</g>`; }).join("")}</g>
    ${glyphText(59, 98, 9, "ping", c)}</g></g></g>${sparks(c)}` }); }

{ // Grua torre: base, màstil de gelosia (creus iguals), corona de gir, cabina, punta de torre amb els tirants, ploma en gelosia,
  // contraploma amb els contrapesos, el carro amb el cable, el ganxo amb les eslingues (.hk) i la biga en I (.al, la que llança)
  const c = G.maq, b = "#0a1a24", W = "#dff6ff";
  const biga = `${P(R(-15, -5, 30, 10), b)}${N(R(-15, -5, 30, 2.6), c, 1.5)}${N(R(-15, 2.4, 30, 2.6), c, 1.5)}${N("M-13.6 -2.4 V2.4 M13.6 -2.4 V2.4", c, 1.5)}${D("M-7 -2 V2 M0 -2 V2 M7 -2 V2", c, 1.1, 0.8)}`;
  const y0 = 38, n = 6, t = (100 - y0) / n, mast = Array.from({ length: n }, (_, i) => { const y = y0 + i * t; return `M45 ${f(y)} L55 ${f(y + t)} M55 ${f(y)} L45 ${f(y + t)} M45 ${f(y + t)} H55`; }).join(" ");
  const k = 6, L0 = 56, dx = (102 - L0) / k, ploma = Array.from({ length: k }, (_, i) => `L${f(L0 + dx * (i + 0.5))} 21.5 L${f(L0 + dx * (i + 1))} 28`).join(" ");
  set("grua", { svg: `${runeBase(c)}<g class="b">${B("M34 106 L38 100 H62 L66 106 Z", b, c, 2)}${D(mast, c, 1.2, 0.9)}${N(`M45 100 V${y0} M55 100 V${y0}`, c, 2.6)}${B(R(42.5, 33.6, 15, 4.4), b, c, 1.8)}
    <g class="jib" style="transform-box:view-box;transform-origin:50px 26px">
      ${D("M50 7 L20 27 M50 7 L78 21.5 M50 7 L98 21.5", W, 1.1, 0.8)}${N("M46 33 L50 7 L54 33 M47.4 24 H52.6", c, 2)}
      ${N("M14 28 H46", c, 2.6)}${D("M16 28 V24 H44", c, 1, 0.7)}${B(R(15, 28, 13, 14), "#12303f", c, 2)}${D("M19.3 28.6 V41.4 M23.7 28.6 V41.4", c, 1.2, 0.8)}
      ${D(`M${L0} 28 ${ploma}`, c, 1.2, 0.9)}${N("M54 28 H106 L101 21.5 H54", c, 2.2)}
      ${B("M57 31 H68 L66.4 42 H57 Z", b, c, 1.8)}${P("M60 33.4 H65.6 L64.8 38.6 H60 Z", W, 0.8)}
      ${B(R(87.5, 28.6, 9, 3), b, c, 1.4)}
      <g class="hk">${D("M90.6 32 V48 M93.4 32 V48", W, 1, 0.9)}${B("M89 48 H95 V52.4 H89 Z", b, c, 1.4)}${D("M92 52.6 V54.4 A2.4 2.4 0 1 1 89.6 56.6", W, 1.5, 1)}${D("M92 57.6 L80 65 M92 57.6 L104 65", W, 1, 0.9)}<g class="al"><g transform="translate(92 70)">${biga}</g></g></g></g>
    <circle class="lamp" cx="50" cy="5" r="2.2" fill="#ff3b4e"/></g>${sparks(c)}`,
    proj: biga, throw: { l: [92, 70] } }); }

{ // Mapa de calor: el monitor amb el marc, la quadrícula de 5 × 4 (.px p0–p19) amb un focus de calor de veritat (la calor baixa
  // amb la distància) i l'escala al costat, amb les marques, alineada amb la quadrícula
  const c = G.dad, b = "#1c1807", ST = [[42, 92, 240], [52, 190, 235], [92, 214, 120], [250, 220, 80], [255, 140, 56], [255, 62, 74]];
  const col = v => { const x = Math.max(0, Math.min(0.999, v)) * 5, i = Math.floor(x), k = x - i; return `rgb(${ST[i].map((q, j) => Math.round(q + (ST[i + 1][j] - q) * k)).join(",")})`; };
  const calor = (i, j) => Math.max(Math.exp(-((i - 2.7) ** 2 + (j - 1.2) ** 2) / 2.6), 0.62 * Math.exp(-((i - 0.3) ** 2 + (j - 2.9) ** 2) / 1.3));
  set("mapacalor", { svg: `${runeBase(c)}<g class="b">${B("M55 88 H65 L67 100 H53 Z", b, c, 1.8)}${B("M42 104 Q42 100 46 100 H74 Q78 100 78 104 Z", b, c, 2)}
    ${B("M19 20 H101 Q105 20 105 24 V84 Q105 88 101 88 H19 Q15 88 15 84 V24 Q15 20 19 20 Z", b, c, 2.8)}${D(R(20.5, 25.5, 79, 57), c, 0.9, 0.5)}
    ${Array.from({ length: 20 }, (_, n) => { const i = n % 5, j = Math.floor(n / 5); return `<rect class="px p${n}" x="${f(23.4 + i * 12.9)}" y="${f(28.4 + j * 12.9)}" width="12" height="12" rx="1" fill="${col(calor(i, j))}" style="animation-delay:${(-((i * 7 + j * 3) % 10) * 0.31).toFixed(2)}s"/>`; }).join("")}
    ${Array.from({ length: 10 }, (_, i) => `<rect x="91.4" y="${f(28.4 + i * 5.07)}" width="4.4" height="5.2" fill="${col(1 - i / 9)}"/>`).join("")}${D("M97 29 H98.6 M97 41.3 H98.6 M97 53.8 H98.6 M97 66.3 H98.6 M97 78.6 H98.6", c, 1, 0.9)}
    <path class="scan" d="M23.4 34 H87" stroke="#fff" stroke-width="1.1" opacity="0.5"/><circle cx="60" cy="85.4" r="0.9" fill="${c}"/></g>${sparks(c)}`,
    proj: `<rect x="-9" y="-9" width="18" height="18" rx="3" fill="#ff3b4e" opacity="0.22"/><rect x="-6" y="-6" width="12" height="12" rx="1" fill="${col(0.86)}"/>${D("M-6 -6 H6 V6 H-6 Z", "#fff", 1.3, 1)}`, throw: { c: [60, 48] } }); }

{ // Heura: el mur de rajola a trencajunts amb la cornisa, i l'heura amb la tija que es ramifica. La fulla és la de l'heura de
  // veritat (cinc lòbuls i els nervis), cada una amb el seu peduncle a la tija; les sis clares (.pc) són el que llança
  const c = G.mnt, W = "#7c828e";
  const PT = [[0, 0], [-0.13, -0.16, -0.08, -0.4], [0.06, -0.38, 0.14, -0.33], [0.2, -0.52, 0.34, -0.66], [0.42, -0.46, 0.5, -0.27], [0.72, -0.2, 1, 0]];
  const mig = s => PT.slice(1).map(([a, b, x, y]) => `Q${f(a * s)} ${f(b * s)} ${f(x * s)} ${f(y * s)}`).join(" ");
  const tornada = s => { let o = ""; for (let i = PT.length - 1; i > 0; i--) { const [a, b] = PT[i], q = PT[i - 1], [x, y] = q.length > 2 ? q.slice(2) : q; o += ` Q${f(a * s)} ${f(-b * s)} ${f(x * s)} ${f(-y * s)}`; } return o; };
  const fulla = (s, k, viva) => `${P(`M0 0 ${mig(s)}${tornada(s)} Z`, viva ? "#24501a" : "#12260c")}${N(`M0 0 ${mig(s)}${tornada(s)} Z`, k, viva ? 1.5 : 1.2)}${D(`M0 0 H${f(s * 0.8)} M0 0 L${f(s * 0.27)} ${f(-s * 0.5)} M0 0 L${f(s * 0.27)} ${f(s * 0.5)}`, k, 0.8, 0.8)}`;
  const posa = (x, y, a, s, viva) => { const r = a * Math.PI / 180, q = 4; return D(`M${x} ${y} L${f(x + Math.cos(r) * q)} ${f(y + Math.sin(r) * q)}`, c, 1.4, 1) + `<g transform="translate(${f(x + Math.cos(r) * q)} ${f(y + Math.sin(r) * q)}) rotate(${a})">${fulla(s, viva ? "#a6ff70" : c, viva)}</g>`; };
  const files = Array.from({ length: 7 }, (_, r) => { const y = 32 + r * 10.4, xs = r % 2 ? [36.5, 53.5, 70.5, 87.5] : [45, 62, 79]; return `${r ? `M28 ${f(y)} H96 ` : ""}${xs.map(x => `M${x} ${f(y)} V${f(y + 10.4)}`).join(" ")}`; }).join(" ");
  set("heura", { svg: `${runeBase(c)}<g class="b"><g transform="translate(-2 0)">${P(R(28, 32, 68, 72.8), "#15171c")}${D(files, W, 1, 0.55)}${N("M28 32 V104.8 H96 V32", W, 2)}${B(R(24, 26, 76, 6), "#1d2027", W, 2)}</g>
    ${N("M44 105 C36 90 54 82 47 66 C41 52 55 44 51 24", c, 2.8)}${N("M48.4 76 C60 74 62 60 76 60 C86 60 88 52 86 44", c, 2)}${N("M43 94 C56 96 66 84 84 88", c, 2)}
    ${posa(44.6, 87, 175, 13)}${posa(61, 67, 60, 12)}${posa(49, 47, 195, 13)}</g>
    <g class="pcs">${[[51, 25, -75, 16], [47, 62, 190, 15], [50, 40, -15, 15], [86, 45, -80, 16], [78, 60, 35, 15], [83, 88, -10, 16]].map(([x, y, a, s], i) => pc(i, posa(x, y, a, s, true))).join("")}</g>${sparks(c)}`,
    proj: `<g transform="translate(-8 0)">${fulla(17, "#a6ff70", true)}</g>` }); }

{ // Estació de qualitat de l'aire: la caseta amb la teulada i les potes, el capçal que aspira l'aire (tub, plats i caperutxa), la
  // pantalla amb la lectura (.aqiv: es mou de veritat), la reixeta, els sis nivells (.pc) i la barra amb la fletxa
  const c = G.pin, b = "#1e1408", K = ["#3fdc8a", "#9fe86a", "#ffe14a", "#ff8a3a", "#ff3b4e", "#a03aff"];
  set("qualitat", { svg: `${runeBase(c)}<g class="b">${N("M39 90 V103 M81 90 V103 M34 104 H44 M76 104 H86", c, 2.4)}
    ${N("M60 36 V26", c, 3)}${B("M49 26 H71 L68 21 H52 Z", b, c, 1.8)}${D("M54 21 V17.4 M60 21 V17.4 M66 21 V17.4", c, 1.4, 1)}${B("M48 17.4 C50 9.6 70 9.6 72 17.4 Z", b, c, 2)}
    ${B(R(31, 41, 58, 49), b, c, 2.8)}${B("M27 41 L31 36 H89 L93 41 Z", "#2c1e0c", c, 2.2)}
    ${B(R(37, 46.4, 24, 13.4), "#0b1408", c, 1.4)}<text class="aqiv" x="49" y="56.8" text-anchor="middle" font-size="10" font-weight="800" font-family="ui-monospace, Consolas, monospace" fill="#8dff7a">42</text>
    ${D("M66 47.4 H83 M66 51.4 H83 M66 55.4 H83 M66 59.4 H83", c, 1.5, 0.85)}
    <g class="aqi">${K.map((k, i) => `<rect x="${f(37 + i * 7.667)}" y="73" width="7.2" height="8" fill="${k}"/>`).join("")}<rect x="37" y="83.4" width="46" height="2.6" fill="#0b0703"/><rect class="aqi-fill" x="37" y="83.4" width="0" height="2.6" fill="${K[0]}"/><path class="aqi-mark" d="M37.6 68.6 H43.4 L40.5 72.2 Z" fill="#fff"/></g></g>
    <circle class="alarm" cx="60" cy="14" r="6" fill="#ff3b4e" opacity="0"/><g class="smog">${[0, 1, 2].map(i => `<circle class="sm m${i}" cx="${48 + i * 12}" cy="8" r="${5 + i}" fill="#6a5a7a"/>`).join("")}</g>
    <g class="pcs">${K.map((k, i) => pc(i, C(40.6 + i * 7.667, 65, 2.3, k))).join("")}</g>${sparks(c)}`, throw: { c: [60, 65] } }); }

{ // Mapatxe del contenidor (en lloc del Falcó pelegrí, 22/12): el lladre del parc. Ix del contenidor (.bido) amb les mans a la vora
  // (.mans) i la tapa de casc (.tapa: cau damunt del contenidor quan ell és fora); .ull parpelleja i .cua es mou. A terra, el botí
  // que llança (.pc): una llanda, una raspa de peix i una poma mossegada. `rac` és ell sencer, botant (el robatori); `boti`, el que furta
  const c = G.fau, b = "#08201e", b2 = "#0f3632", W = "#e8ffd8", Y = "#ffd23f", S = "#c9d6e6", O = "#ff9a4a", bs = "#1a2430", bs2 = "#22303e";
  const ull = (x, y, r) => `<g class="ull">${C(x, y, r, Y)}${C(x, y, f(r * 0.6), "#08120f")}${C(x + r * 0.3, y - r * 0.3, f(r * 0.24), "#fff")}</g>`;
  const cuaM = (() => { const pts = [[86, 72], [104, 72], [114, 58], [106, 40]], q = t => { const u = 1 - t, k = [u*u*u, 3*u*u*t, 3*u*t*t, t*t*t], d = [-3*u*u, 3*u*u - 6*u*t, 6*u*t - 3*t*t, 3*t*t], S2 = (a, m) => pts.reduce((n, v, i) => n + v[m] * a[i], 0), dx = S2(d, 0), dy = S2(d, 1), L = Math.hypot(dx, dy); return [S2(k, 0), S2(k, 1), -dy / L, dx / L]; };
    const w = t => 7 * (t < 0.75 ? 1 : Math.sqrt(Math.max(0, 1 - ((t - 0.75) / 0.25) ** 2))), ts = Array.from({ length: 25 }, (_, i) => i / 24), vora = g => ts.map(t => { const [x, y, a, e] = q(t); return `${f(x + a * w(t) * g)} ${f(y + e * w(t) * g)}`; });
    const an = [0.34, 0.52, 0.7, 0.86].map(t => { const A = q(t - 0.045), Z = q(t + 0.045), k = 0.84; return P(`M${f(A[0] + A[2] * w(t) * k)} ${f(A[1] + A[3] * w(t) * k)} L${f(Z[0] + Z[2] * w(t) * k)} ${f(Z[1] + Z[3] * w(t) * k)} L${f(Z[0] - Z[2] * w(t) * k)} ${f(Z[1] - Z[3] * w(t) * k)} L${f(A[0] - A[2] * w(t) * k)} ${f(A[1] - A[3] * w(t) * k)} Z`, W, 0.9); }).join("");
    return B(`M${vora(1).join(" L")} L${vora(-1).reverse().join(" L")} Z`, b2, c, 2) + an; })();
  const cap = `${mir(X => B(`M${X(15)} 25 C${X(17)} 14 ${X(27)} 13 ${X(29)} 21 C${X(30)} 28 ${X(27)} 33 ${X(23)} 35 Z`, b, c, 2) + P(`M${X(19)} 25 C${X(20)} 19 ${X(25)} 18 ${X(26)} 23 C${X(26)} 27 ${X(24.6)} 29 ${X(23)} 30 Z`, W, 0.7))}
    ${B("M60 20 C74 20 85 27 88 38 C91 45 95 49 97 53 C90 57 84 60 78 63 C72 69 66 72 60 72 C54 72 48 69 42 63 C36 60 30 57 23 53 C25 49 29 45 32 38 C35 27 46 20 60 20 Z", b2, c, 2.3)}
    ${mir(X => P(`M${X(3)} 38 C${X(9)} 31 ${X(18)} 31 ${X(26)} 37 L${X(28)} 41 C${X(19)} 36.6 ${X(11)} 37 ${X(4)} 44 Z`, W, 0.92) + P(`M${X(4.6)} 45 C${X(11)} 38 ${X(20)} 38 ${X(30)} 46 L${X(34)} 52 C${X(26)} 57 ${X(14)} 58 ${X(7)} 53 Z`, "#050d0c") + P(`M${X(6.6)} 55 C${X(13)} 60 ${X(22)} 59 ${X(28)} 57 C${X(22)} 61 ${X(14)} 66 ${X(8)} 67 Z`, W, 0.92))}${ull(47, 47.6, 4)}${ull(73, 47.6, 4)}
    ${P("M54 57 C56 54 64 54 66 57 C66 62 63 66 60 66.6 C57 66 54 62 54 57 Z", W)}${P("M56 57 Q60 54.4 64 57 Q63 61 60 62 Q57 61 56 57 Z", "#08120f")}`;
  const mans = mir(X => B(`M${X(15)} 67 C${X(15)} 63 ${X(27)} 63 ${X(27)} 67 V76 C${X(27)} 80 ${X(24)} 80 ${X(23.6)} 77 C${X(23)} 81 ${X(19.4)} 81 ${X(19)} 77 C${X(18.4)} 80 ${X(15)} 80 ${X(15)} 76 Z`, b, c, 1.8));
  const tapa = `<g transform="rotate(-11 60 17)">${B("M34 19 C36 9 46 4 60 4 C74 4 84 9 86 19 Z", bs2, S, 2)}${B("M29 18 H91 V23 H29 Z", bs, S, 1.8)}${N("M53 4 V-1 H67 V4", S, 1.9)}${D("M46 9 C43 11 41 13 40 16", "#fff", 1.6, 0.8)}</g>`;
  const bido = `${B("M31 76 H89 L84 109 H36 Z", bs, S, 2.1)}${D("M42 82 L44 104 M51 82 L52 104 M60 82 V104 M69 82 L68 104 M78 82 L76 104", S, 2, 0.55)}${B("M27 70 H93 V77 H27 Z", bs2, S, 2)}${D("M34 97 L41 92 M80 104 L85 99", O, 2, 0.9)}`;
  const coses = [ // centrades en (0, 0)
    `${B("M-5 -7 H5 V7 H-5 Z", bs2, S, 1.5)}${P("M-5 -3 H5 V3.4 H-5 Z", "#ff5a4a")}${D("M-5 -3 H5 M-5 3.4 H5", S, 0.9, 1)}${N("M-5 -7 L3 -11.6", S, 1.3)}`,
    `${N("M-8 0 H5", W, 1.6)}${N("M-4.6 -4 V4 M-1 -5 V5 M2.6 -4 V4", W, 1.2)}${B("M5 -4.4 C10 -4 12 -1.4 12.6 0 C12 1.4 10 4 5 4.4 Z", b, W, 1.4)}${C(8.4, -1, 0.9, W)}${B("M-8 0 L-12.6 -4.6 L-11 0 L-12.6 4.6 Z", b, W, 1.3)}`,
    `${B("M0 -5 C4 -8 9 -5 8.4 -1 C5.4 -1.4 4.4 1.4 6.6 3.4 C5 7.4 2.4 8.6 0 7.4 C-3.6 9 -8.4 5 -8.4 -0.4 C-8.4 -5.4 -4 -7.6 0 -5 Z", "#4a1210", "#ff6a5a", 1.6)}${N("M0 -5 C0 -8 1 -9.6 2.6 -10.6", "#c8925a", 1.3)}${P("M1 -8 C-2 -11.6 -5.4 -10.6 -6 -10 C-4.4 -7.4 -1.6 -7 1 -8 Z", "#8fd45a")}`];
  const boti = `${B("M-2 -9 H2 L2.8 -6.2 L5.4 -8 L8 -5.4 L6.2 -2.8 L9 -2 V2 L6.2 2.8 L8 5.4 L5.4 8 L2.8 6.2 L2 9 H-2 L-2.8 6.2 L-5.4 8 L-8 5.4 L-6.2 2.8 L-9 2 V-2 L-6.2 -2.8 L-8 -5.4 L-5.4 -8 L-2.8 -6.2 Z", "#3a2a0a", Y, 1.6)}${C(0, 0, 2.8, "#0b0f18")}`;
  const rac = `${cuaM}${B("M42 58 C36 76 42 94 60 96 C78 94 84 76 78 58 Z", b2, c, 2.2)}${P("M50 64 C48 78 52 88 60 89 C68 88 72 78 70 64 Z", W, 0.85)}${mir(X => B(`M${X(9)} 92 C${X(8)} 99 ${X(20)} 100 ${X(20)} 94 L${X(17)} 88 Z`, b, c, 1.8))}${cap}<g transform="translate(0 10)">${mans}</g>`;
  TD_ART.mapatxe = { svg: `${runeBase(c)}<g class="b"><g class="cua">${cuaM}</g><g class="cap">${cap}</g>${bido}<g class="tapa">${tapa}</g><g class="mans">${mans}</g></g>
    <g class="pcs">${[[17, 100, 0], [106, 103, -14], [97, 90, 12]].map(([x, y, r], i) => pc(i, `<g transform="translate(${x} ${y}) rotate(${r})">${coses[i]}</g>`)).join("")}</g>${sparks(c)}`,
    proj: `<g transform="scale(1.3)">${coses[0]}</g>`, projs: coses.map(x => `<g transform="scale(1.3)">${x}</g>`), rac, boti, throw: { c: [60, 66] } }; }

{ // Compactadora de ferralla: una premsa hidràulica: la biga de dalt i les dues columnes, el cilindre amb la canya i el plat amb
  // nervis (.piston, baixa), la bala lligada amb fleixos (.bale, creix amb la ferralla), la tremuja, el braç amb la grapa i els cinc llums
  const c = G.cns, b = "#170d22", b2 = "#24143a", A = "#e8c070", A2 = "#c8925a";
  const bala = `${P(R(42, 70, 36, 30), "#241709")}${P("M44 72 L56 74 L52 83 L44 80 Z", "#6a6e76", 0.8)}${P("M58 72 L74 73 L70 82 L60 80 Z", "#a8532a", 0.85)}${P("M45 86 L58 84 L56 97 L46 96 Z", "#a8532a", 0.6)}${P("M62 85 L75 84 L76 96 L64 97 Z", "#6a6e76", 0.65)}${D("M44 72 L56 74 L52 83 L44 80 M58 72 L74 73 L70 82 L60 80 M45 86 L58 84 L56 97 M62 85 L75 84 L76 96 L64 97 L62 85", A, 0.9, 0.7)}${N("M50.6 70 V100 M69.4 70 V100", A, 1.5)}${N(R(42, 70, 36, 30), A2, 2.2)}`;
  set("compactadora", { svg: `${runeBase(c)}<g class="b">${P(R(30, 34, 60, 66), "#0d0714")}
    ${B(R(21, 32, 9, 68), b, c, 2.2)}${B(R(90, 32, 9, 68), b, c, 2.2)}${D("M25.5 40 V94 M94.5 40 V94", c, 1.1, 0.6)}${B(R(17, 100, 86, 6), b2, c, 2.4)}
    ${B("M78 18 L73 5 H101 L96 18 Z", b, c, 2)}${D("M79 9.4 H95 M80.4 13.6 H93.6", c, 1, 0.7)}${B(R(17, 18, 86, 14), b2, c, 2.6)}${[22, 98].map(x => C(x, 25, 1.5, "#e8d6ff")).join("")}
    ${B(R(52, 32, 16, 10), b, c, 1.8)}${D("M52 37 H45 Q42 37 42 34 V32", c, 1.4, 0.8)}
    <g class="piston">${P(R(57.4, 42, 5.2, 12), "#cfd6e0")}${D("M58.6 42 V54", "#fff", 1, 1)}${B("M34 54 H86 V58 L82 62 H38 L34 58 Z", b2, c, 2.2)}${D("M46 54.6 V61.4 M60 54.6 V61.4 M74 54.6 V61.4", c, 1.2, 0.8)}</g>
    ${pc(0, `<g class="bale">${bala}</g>`)}
    <g class="arm">${N("M99 40 H108 V58", c, 2.4)}<circle cx="108" cy="40" r="2.6" fill="${b}" stroke="${c}" stroke-width="1.6"/>${N("M108 58 L102.6 62 L103.6 69 M108 58 L113.4 62 L112.4 69", c, 2)}</g>
    ${[0, 1, 2, 3, 4].map(i => `<rect class="bitl" x="8" y="${90 - i * 10}" width="7" height="7" rx="1.5"/>`).join("")}</g><text class="scrapn" x="60" y="28.6" text-anchor="middle" font-size="10" font-weight="800" fill="${A}">0</text>${sparks(c)}`,
    proj: `<g transform="scale(0.56) translate(-60 -85)">${bala}</g>` }); }
})();
