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
    ${Array.from({ length: 20 }, (_, n) => { const i = n % 5, j = Math.floor(n / 5); return `<rect class="px p${n}" x="${f(23.4 + i * 12.9)}" y="${f(28.4 + j * 12.9)}" width="12" height="12" rx="1" fill="${col(calor(i, j))}" style="animation-delay:calc(${(-((i * 7 + j * 3) % 10) * 0.31).toFixed(2)}s / var(--tv, 1))"/>`; }).join("")}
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
    fulla, proj: `<g transform="translate(-8 0)">${fulla(17, "#a6ff70", true)}</g>` }); }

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

// ---------------------------------------------------------------- les mítiques
(() => {
const { f, N, P, B, D, C, R, mir, pc } = TD_FI, G = TD_GLOW, W = "#ffffff";
const set = (id, o) => Object.assign(TD_ART[id], o);
const pol = (cx, cy, r, a, ry = r) => [cx + r * Math.cos(a), cy + ry * Math.sin(a)];
const E = (x, y, rx, ry = rx) => `M${f(x + rx)} ${f(y)} A${rx} ${ry} 0 1 1 ${f(x - rx)} ${f(y)} A${rx} ${ry} 0 1 1 ${f(x + rx)} ${f(y)} Z`; // el·lipse exacta, tancada
const piv = (x, y) => `style="transform-box:view-box;transform-origin:${x}px ${y}px"`;

{ // Rellotge de la torre: sòcol, canya amb porta d'arc i la finestra del pèndol, la caixa quadrada amb l'esfera inscrita, la cornisa i el
  // campanar obert amb la teulada. Dotze marques exactes (.tk, el que llança), minutera de 60 i les hores romanes als quatre quarts
  const c = G.alg, b = "#160f2a", b2 = "#1d1436", O = "#ffd27a", cx = 60, cy = 45, r = 26;
  const L = (a, r1, r2) => { const t = a - Math.PI / 2, [x, y] = pol(cx, cy, r1, t), [X, Y] = pol(cx, cy, r2, t); return `M${f(x)} ${f(y)} L${f(X)} ${f(Y)}`; };
  const tk = i => { const q = i % 3 === 0; return `<g class="tk k${i}">${N(L(i * Math.PI / 6, q ? 19 : 20.6, 24), c, q ? 3.4 : 2.2)}${D(L(i * Math.PI / 6, q ? 19 : 20.6, 24), W, q ? 2 : 1.2, 1)}</g>`; };
  const min = Array.from({ length: 60 }, (_, i) => i % 5 ? L(i * Math.PI / 30, 23, 24.4) : "").join(" ");
  const roman = [["XII", 0], ["III", 3], ["VI", 6], ["IX", 9]].map(([t, i]) => { const [x, y] = pol(cx, cy, 14.2, i * Math.PI / 6 - Math.PI / 2); return `<text x="${f(x)}" y="${f(y + 2.1)}" text-anchor="middle" font-size="6" font-family="Georgia, serif" font-weight="700" fill="${O}">${t}</text>`; }).join("");
  set("rellotgetorre", { svg: `${runeBase(c)}<g class="b">
    ${B(R(40, 78, 40, 26), b, c, 2.4)}${D("M45 81 V101 M75 81 V101", c, 1.1, 0.7)}${B(R(35, 103, 50, 5), b2, c, 2)}
    ${B("M54 103 V96 A6 6 0 0 1 66 96 V103 Z", "#0b0716", c, 1.7)}${D("M60 90.4 V103", c, 0.9, 0.8)}
    ${B("M50 79 H70 V88 H50 Z", "#0b0716", O, 1.1)}<g class="pend" ${piv(60, 79)}>${D("M60 79 V84.6", O, 1.2, 1)}${C(60, 85.2, 2, O)}</g>
    ${B("M29 74 H91 L87 79 H33 Z", b2, c, 2)}
    <g class="bell" ${piv(60, -1)}>${P("M59.4 -2 H60.6 V1 H59.4 Z", O)}${P("M55 10 C56.4 7.6 56 4.6 57.2 2.4 C58.2 0.6 61.8 0.6 62.8 2.4 C64 4.6 63.6 7.6 65 10 Z", O)}${C(60, 11, 1.3, "#fff3cf")}</g>
    ${B("M48 -1 H52 V13 H48 Z", b, c, 1.6)}${B("M68 -1 H72 V13 H68 Z", b, c, 1.6)}${B("M44 -1 L60 -10 L76 -1 Z", b2, c, 2)}
    ${B(R(30, 15, 60, 59), b, c, 2.6)}${B("M26 15 L31 11 H89 L94 15 Z", b2, c, 2)}
    ${mir(X => D(`M${X(27)} 24 V${18} H${X(21)} M${X(27)} 65 V71 H${X(21)}`, c, 1.2, 0.8))}
    ${P(E(cx, cy, r), b2)}${N(E(cx, cy, r), c, 2.4)}${D(min, O, 0.7, 0.7)}
    <g class="sweep" ${piv(cx, cy)}><path d="M${cx} ${cy} V${cy - 22} A22 22 0 0 1 ${f(cx + 22 * Math.sin(0.52))} ${f(cy - 22 * Math.cos(0.52))} Z" fill="${c}" opacity="0.2"/></g>
    ${Array.from({ length: 12 }, (_, i) => tk(i)).join("")}${roman}
    <g class="hh" ${piv(cx, cy)}>${P(`M${cx - 1.5} ${cy + 3} L${cx - 1.9} ${cy - 8} L${cx} ${cy - 12} L${cx + 1.9} ${cy - 8} L${cx + 1.5} ${cy + 3} Z`, O)}</g>
    <g class="mh" ${piv(cx, cy)}>${P(`M${cx - 1.1} ${cy + 5} L${cx - 1.4} ${cy - 15} L${cx} ${cy - 20} L${cx + 1.4} ${cy - 15} L${cx + 1.1} ${cy + 5} Z`, W)}</g>
    ${C(cx, cy, 2.6, O)}${C(cx, cy, 1, b)}</g>${sparks(c)}`,
    proj: `${N("M-6 0 H6", c, 4.6)}${D("M-6 0 H6", W, 2.6, 1)}`, throw: { c: [cx, cy - 21] } }); }

{ // Git de la ciutat: el graf de commits de veritat, en graella: la principal (columna 1), una branca que n'ix i s'hi torna a fondre
  // (columna 2) i una que encara no (columna 3, el conflicte). Darrere, la silueta de la ciutat; a baix, el bloc del conflicte
  const c = G.prg, b = "#0c1f14", X1 = 32, X2 = 56, X3 = 78, O = "#ffd23f", V = "#ff8a6a";
  const nodes = [[X1, 98], [X1, 74], [X1, 50], [X1, 20], [X2, 62], [X2, 38], [X3, 44]];
  const br = `M${X1} 86 C${X1} 76 ${X2} 80 ${X2} 70 V38 C${X2} 26 ${X1} 34 ${X1} 24`, br3 = `M${X2} 62 C${X2} 52 ${X3} 60 ${X3} 50 V44`;
  const nus = ([x, y], k) => `<g class="cm k${k}">${P(E(x, y, 5.4), b)}${N(E(x, y, 5.4), k === 6 ? O : c, 2.2)}${C(x, y, 2, W)}</g>`;
  const sky = "M10 106 V60 H20 V40 H26 V34 H38 V56 H46 V28 H54 V20 H58 V28 H66 V50 H72 V36 H86 V58 H94 V46 H104 V106", fin = [[13, 66], [13, 74], [22, 46], [41, 62], [49, 34], [61, 34], [61, 42], [68, 56], [82, 42], [89, 64], [97, 52], [97, 60], [100, 68]];
  const fletxes = (x, y, s, k) => D(Array.from({ length: 4 }, (_, i) => `M${x + i * 5 + (s > 0 ? 0 : 3)} ${y - 2.6} l${s * 3} 2.6 l${-s * 3} 2.6`).join(" "), k, 1.6, 1);
  set("gitciutat", { svg: `${runeBase(c)}<g class="b">${P(sky + " Z", "#0a1812", 0.95)}${D(sky, c, 1.1, 0.38)}${fin.map(([x, y]) => P(R(x, y, 3, 3.6), O, 0.4)).join("")}
    ${N(br3, O, 2)}${N(br, c, 2.6)}${N(`M${X1} 98 V20`, c, 3)}<path class="trunk" d="M${X1} 98 V20 ${br}" stroke="#fff" stroke-width="1.5" fill="none" stroke-dasharray="4 14" opacity="0.85"/>
    ${nodes.map(nus).join("")}
    ${N(`M${X1 + 7.5} 20 H46`, c, 1.1)}${B("M46 14 H76 V26 H46 L43 20 Z", b, c, 1.6)}<text x="60.6" y="23" text-anchor="middle" font-size="8.4" font-weight="800" font-family="ui-monospace, Consolas, monospace" fill="#fff">HEAD</text>
    ${B(R(68, 72, 42, 32), "#0a1310", c, 1.7)}${P(R(70, 74, 38, 8.6), V, 0.16)}${P(R(70, 93.4, 38, 8.6), O, 0.16)}
    <g class="mk">${fletxes(73, 78.4, -1, V)}${D("M73 86.6 H78 M80 86.6 H85 M87 86.6 H92 M73 89.6 H78 M80 89.6 H85 M87 89.6 H92", W, 1.2, 0.9)}${fletxes(73, 97.8, 1, O)}${D("M96 78.4 H105 M96 97.8 H102", W, 1.4, 0.6)}</g></g>${sparks(c)}`,
    proj: `${C(0, 0, 9, c, 0.22)}${P(E(0, 0, 5.4), b)}${N(E(0, 0, 5.4), c, 2.2)}${C(0, 0, 2, W)}`, throw: { c: [X1, 20] } }); }

{ // Accelerador de partícules: l'anell en perspectiva (el·lipse 42 × 24, la mateixa per on giren les partícules, .pt), el tub del feix amb
  // les dues vores, vuit imants dipolars col·locats a la tangent, els injectors tangents (per on entren de veritat) i els pilars.
  // Al mig, el detector: anells concèntrics amb els sectors (.det) i la «c» de la velocitat de la llum
  const c = G.maq, b = "#0a1a24", b2 = "#10293a", Rx = 42, Ry = 24, X0 = 60, Y0 = 56, ring = `M102 ${Y0} A42 24 0 1 1 101.99 ${Y0 - 0.4}`;
  const part = (cls, k, d) => [0, 1, 2, 3].map(n => `<g class="pt ${cls}${n ? " tr" : ""}" style="offset-path:path('${ring}');animation-delay:calc(${d} - var(--lap, 2.2s) * ${(n * 0.025).toFixed(3)})">${n ? C(0, 0, f(3.2 - n * 0.6), k, 0.7 - n * 0.15) : C(0, 0, 8, k, 0.3) + C(0, 0, 3.4, W)}</g>`).join("");
  // vuit punts a la mateixa distància damunt de l'el·lipse (amb angles iguals s'amuntegarien als costats)
  const arcs = (() => { const M = 1440, q = [0]; for (let j = 1; j <= M; j++) { const [x, y] = pol(0, 0, Rx, j * 2 * Math.PI / M, Ry), [X, Y] = pol(0, 0, Rx, (j - 1) * 2 * Math.PI / M, Ry); q.push(q[j - 1] + Math.hypot(x - X, y - Y)); } return Array.from({ length: 8 }, (_, i) => q.findIndex(d => d >= q[M] * (i + 0.5) / 8) * 2 * Math.PI / M); })();
  const iman = i => { const a = arcs[i], [x, y] = pol(X0, Y0, Rx, a, Ry), g = Math.atan2(Ry * Math.cos(a), -Rx * Math.sin(a)) * 180 / Math.PI, s = 1 + Math.sin(a) * 0.14, flip = Math.sin(a) > 0 ? 180 : 0;
    return { y, svg: `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g + flip)}) scale(${f(s)})">${B("M-7 -6.4 H7 V6.4 H-7 Z", b2, c, 1.6)}${D("M-4.4 -6 V6 M-2.2 -6 V6 M2.2 -6 V6 M4.4 -6 V6", c, 0.9, 0.8)}${P("M-7 -1.8 H7 V1.8 H-7 Z", b)}${D("M-7 -1.8 H7 M-7 1.8 H7", c, 0.9, 1)}<circle class="mag m${i}" cx="0" cy="${flip ? 9.4 : -9.4}" r="1.6" fill="#24445a"/></g>` }; };
  const im = Array.from({ length: 8 }, (_, i) => iman(i)), pil = [[21.2, 65.2], [44, 78.2], [76, 78.2], [98.8, 65.2]];
  set("accelerador", { svg: `${runeBase(c)}<g class="b">
    ${pil.map(([x, y]) => B(`M${f(x - 2.4)} ${y} H${f(x + 2.4)} V${f(y + 26)} H${f(x - 2.4)} Z`, b, c, 1.3) + N(`M${f(x - 5)} ${f(y + 26)} H${f(x + 5)}`, c, 1.7)).join("")}
    ${P(E(X0, Y0, Rx, Ry), b)}<path class="ringglow" d="${ring}" fill="none" stroke="#fff" stroke-width="9" opacity="0"/>
    ${[[60, 80, 4, 80], [60, 32, 116, 32]].map(([x, y, X, Y]) => { const s = Math.sign(X - x); return B(`M${x} ${y - 2.4} H${X - s * 12} V${y + 2.4} H${x} Z`, b, c, 1.2) + B(`M${X - s * 12} ${y - 5} H${X} V${y + 5} H${X - s * 12} Z`, b2, c, 1.6) + D(`M${X - s * 8} ${y - 4.4} V${y + 4.4} M${X - s * 4} ${y - 4.4} V${y + 4.4}`, c, 1, 0.8); }).join("")}
    <path d="${ring}" fill="none" stroke="${c}" stroke-width="13" opacity="0.13"/><path d="${ring}" fill="none" stroke="${c}" stroke-width="7.4"/><path d="${ring}" fill="none" stroke="${b}" stroke-width="4.6"/><path d="${ring}" fill="none" stroke="#fff" stroke-width="0.9" opacity="0.55"/>
    ${im.sort((p, q) => p.y - q.y).map(m => m.svg).join("")}
    ${B(E(X0, Y0, 19, 11), b2, c, 1.8)}${D(E(X0, Y0, 15.4, 8.8), c, 0.9, 0.7)}<g transform="translate(${X0} ${Y0}) scale(1 0.578)"><g class="det" ${piv(0, 0).replace("view-box", "fill-box").replace("0px 0px", "center")}>${D(Array.from({ length: 12 }, (_, i) => { const [x, y] = pol(0, 0, 12, i * Math.PI / 6), [X, Y] = pol(0, 0, 15.4, i * Math.PI / 6); return `M${f(x)} ${f(y)} L${f(X)} ${f(Y)}`; }).join(" "), c, 1.6, 0.9)}</g></g>
    ${P(E(X0, Y0, 11.6, 6.8), "#06121a")}<g class="cglyph">${glyphText(X0, Y0 + 3.4, 11, "c", c)}</g>
    <circle class="cflash" cx="${X0}" cy="${Y0}" r="10" fill="#fff" opacity="0"/><g class="parts">${part("pa", "#ffe27a", "0s")}${part("pb", "#ff5ab0", "calc(var(--lap, 2.2s) * -0.5)")}</g></g>${sparks(c)}`,
    proj: `${C(0, 0, 10, "#ffe27a", 0.3)}${C(0, 0, 4.2, W)}`, throw: { c: [X0, Y0 - Ry] } }); }

{ // Bessó digital: dos cubs isomètrics idèntics: l'original, sòlid, al seu pedestal i la còpia, només arestes, dins del con de llum del
  // projector (també les de darrere). Entre els dos, el cable de dades (.beam). En clonar, la criatura ix al lloc de la còpia (.holo)
  const c = G.dad, b = "#211c08", H = "#7fe9ff", h = Math.sqrt(3) / 2, e = 22, xa = 33, xb = 87, yc = 52;
  const v = (x, y, s = e) => ({ t: [x, y - s], tr: [x + s * h, y - s / 2], br: [x + s * h, y + s / 2], bt: [x, y + s], bl: [x - s * h, y + s / 2], tl: [x - s * h, y - s / 2], m: [x, y] });
  const p = a => a.map(f).join(" "), hex = q => `M${p(q.t)} L${p(q.tr)} L${p(q.br)} L${p(q.bt)} L${p(q.bl)} L${p(q.tl)} Z`, mig = q => `M${p(q.m)} L${p(q.tl)} M${p(q.m)} L${p(q.tr)} M${p(q.m)} L${p(q.bt)}`;
  const A = v(xa, yc), Z = v(xb, yc), q0 = v(0, 0, 9);
  const u = (x, y, s, t) => `<text transform="matrix(${f(h)} ${0.5 * s} 0 1 ${f(x)} ${f(y)})" text-anchor="middle" font-size="13" font-weight="800" font-family="ui-monospace, Consolas, monospace" fill="#fff">${t}</text>`;
  const ped = (x, k, w) => B(`M${x - w} 82 H${x + w} L${x + w - 3} 88 H${x - w + 3} Z`, b, k, 1.8) + B(R(x - 7, 88, 14, 12), b, k, 1.6) + B(R(x - 15, 100, 30, 5), b, k, 1.8);
  set("besso", { svg: `${runeBase(c)}<g class="b">${ped(xa, c, 20)}${ped(xb, H, 20)}
    ${P(`M${p(A.t)} L${p(A.tr)} L${p(A.m)} L${p(A.tl)} Z`, "#6a5814")}${P(`M${p(A.tl)} L${p(A.m)} L${p(A.bt)} L${p(A.bl)} Z`, "#3a300c")}${P(`M${p(A.tr)} L${p(A.br)} L${p(A.bt)} L${p(A.m)} Z`, b)}${N(mig(A), c, 1.8)}${N(hex(A), c, 2.8)}
    ${u((A.tl[0] + A.m[0]) / 2, yc + 10, 1, "1")}${D(`M${f(xa)} ${yc + e} V82`, c, 1.4, 0.7)}
    <path d="M${xb - 6} 82 L${f(Z.bl[0] - 5)} 30 H${f(Z.br[0] + 5)} L${xb + 6} 82 Z" fill="${H}" opacity="0.09"/>${D(`M${xb - 6} 82 L${f(Z.bl[0] - 5)} 30 M${xb + 6} 82 L${f(Z.br[0] + 5)} 30`, H, 0.9, 0.45)}<ellipse cx="${xb}" cy="82" rx="8" ry="2.2" fill="${H}" opacity="0.85"/>
    <g class="holo-cube"><g stroke-dasharray="none">${D(`M${p(Z.m)} L${p(Z.t)} M${p(Z.m)} L${p(Z.bl)} M${p(Z.m)} L${p(Z.br)}`, H, 0.9, 0.4)}${P(hex(Z), H, 0.07)}${N(mig(Z), H, 1.3, 0.85)}${N(hex(Z), H, 1.8, 0.95)}${D([-14, -8, -2, 4, 10, 16].map(y => { const w = Math.min(e * h, (e - Math.abs(y)) / 0.5 * h) - 1; return `M${f(xb - w)} ${yc + y} H${f(xb + w)}`; }).join(" "), H, 0.7, 0.35)}</g></g>
    <g transform="translate(8 0)"><g class="holo"></g></g>
    <g class="beam"><path d="M${xa + 7} 94 H${xb - 7}" stroke="${c}" stroke-width="5" opacity="0.16"/><path d="M${xa + 7} 94 H${xb - 7}" stroke="${c}" stroke-width="1.8" stroke-dasharray="5 4"/></g>
    <g class="tag">${u((Z.tl[0] + Z.m[0]) / 2, yc + 10, 1, "1'")}</g><path class="scanl" d="M${f(Z.bl[0] - 3)} 30 H${f(Z.br[0] + 3)}" stroke="#dff" stroke-width="1.2" opacity="0.7"/></g>${sparks(c)}`,
    proj: `${P(hex(q0), b)}${N(mig(q0), c, 1.3)}${N(hex(q0), c, 1.8)}`, throw: { c: [xa, yc] } }); }

{ // Ailant, l'arbre del cel: l'illa de roca facetada amb la gespa i les arrels que en pengen; el tronc retorçat s'obri en tres branques
  // que sostenen la copa (cercles units, contorn exacte). Les fulles són compostes com les de l'ailant: un nervi amb parelles de folíols
  const c = G.mnt, b = "#14240c", O = "#ffd27a", T = "#e8b07a", S = "#aeb6c8";
  const copa = [[31, 36, 15], [47, 22, 16], [68, 18, 17], [88, 30, 16], [84, 44, 11], [38, 45, 10], [60, 38, 17]];
  const foliol = s => `M0 0 C${f(s * 0.3)} ${f(-s * 0.32)} ${f(s * 0.75)} ${f(-s * 0.26)} ${f(s)} 0 C${f(s * 0.75)} ${f(s * 0.26)} ${f(s * 0.3)} ${f(s * 0.32)} 0 0 Z`;
  const fulla = (x, y, a, s) => { const parelles = [0.15, 0.42, 0.69].map((t, i) => [-1, 1].map(k => `<path d="${foliol(s * (0.44 - i * 0.05))}" transform="translate(${f(s * (t - 0.5))} 0) rotate(${k * 58})"/>`).join("")).join("");
    return `<g transform="translate(${x} ${y}) rotate(${a})"><g fill="#ffe9a8" stroke="${O}" stroke-width="0.7">${parelles}<path d="${foliol(s * 0.42)}" transform="translate(${f(s * 0.36)} 0)"/></g>${D(`M${f(-s * 0.62)} 0 H${f(s * 0.5)}`, "#b8741e", 1, 1)}</g>`; };
  const posa = [[26, 34, -20], [43, 18, -50], [58, 32, 15], [70, 12, -20], [92, 28, 25], [80, 42, 60], [38, 44, 130], [77, 27, -65]];
  set("ailant", { svg: `${runeBase(c)}<g class="fly"><ellipse class="fly-shadow" cx="60" cy="108" rx="30" ry="6" fill="#000" opacity="0.3"/><g class="b">
    ${N("M36 80 C34 88 38 92 35 100 M50 90 C48 96 52 99 50 105 M74 89 C77 95 73 99 76 104 M86 79 C89 86 85 91 88 97", T, 1.4)}
    ${B("M22 71 L98 71 L90 80 L80 85 L70 97 L60 102 L52 94 L40 88 L31 80 Z", "#1c1f2c", S, 2.2)}${D("M31 80 L46 77 L52 94 M46 77 L60 102 M46 77 L62 72 L70 97 M62 72 L80 85 M46 77 L38 72 M80 85 L84 72", S, 1, 0.6)}
    ${B("M20 71 C22 67 28 66 34 67 C42 65 50 66 56 66 C66 65 78 65 86 67 C93 66 98 68 100 71 C96 74 90 72 86 75 C82 72 76 72 72 74.6 C66 72 58 72 52 75 C46 72 40 72 36 74.6 C30 72 24 74 20 71 Z", b, c, 1.8)}
    ${copa.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="none" stroke="${c}" stroke-width="4" opacity="0.13"/>`).join("")}${copa.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${b}" stroke="${c}" stroke-width="4.8"/>`).join("")}${copa.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${b}" stroke="#e6ffd0" stroke-width="1"/>`).join("")}${copa.map(([x, y, r]) => C(x, y, f(r - 0.45), b)).join("")}
    ${D("M22 32 C24 26 29 23 34 24 M38 16 C42 10 48 9 53 11 M60 8 C66 4 73 5 77 9 M84 19 C91 18 97 23 98 29", c, 1.3, 0.6)}
    ${B("M46 68 C52 64 53 58 52 52 C50 46 44 42 38 38 L41 35.6 C47 39 52 42 56 46 C58 40 58 32 57 24 L60.6 24 C62 32 62.4 39 63 45 C67 42 74 39 82 34 L84 37 C77 42 70 47 67.4 53 C66 59 68 64 75 68 C70 67.4 67 67.6 65 70 C62 67.6 58 67.6 55.6 70 C53 67.6 50 67.6 46 68 Z", "#3a2010", T, 1.9)}${D("M56 65 C59 59 55 54 58 48 M62 64 C64 58 61 54 62.6 49", T, 1.1, 0.75)}</g>${sparks(c)}
    <g class="pcs">${posa.map(([x, y, a], i) => pc(i, fulla(x, y, a, 13))).join("")}</g><g class="fall">${[[30, 52], [72, 52], [92, 50], [48, 58]].map(([x, y], i) => `<g class="lf f${i}">${fulla(x, y, 30 * i, 8)}</g>`).join("")}</g></g>`,
    proj: fulla(0, 0, 0, 17), throw: { c: [60, 28] } }); }

{ // Sismògraf: el tambor (un cilindre horitzontal que gira a l'eix, .drum és la roda) amb el paper i la traça d'un terratrèmol de veritat
  // (calma, ona P menuda, ona S gran i la cua que s'apaga); el marc aguanta la massa penjada d'un moll, i de la massa ix la ploma
  const c = G.pin, b = "#22160a", b2 = "#33210e", V = "#ff8a6a", S = "#cfd6e0", yd = 66, rd = 17, x0 = 27, x1 = 91, k = 0.32;
  const ona = Array.from({ length: 129 }, (_, i) => { const t = i / 128, x = x0 + 5 + t * (x1 - x0 - 4), pS = t > 0.2 && t < 0.4 ? 1.7 * Math.sin((t - 0.2) * 5 * Math.PI) : 0, sS = t >= 0.4 ? 11.5 * Math.min(1, (t - 0.4) * 16) * Math.exp(-(t - 0.4) * 5.2) : 0; return `${i ? "L" : "M"}${f(x)} ${f(yd + (pS + sS) * Math.sin(i * 0.98))}`; }).join(" ");
  const cil = `M${x0} ${yd - rd} H${x1} A${f(rd * k)} ${rd} 0 0 1 ${x1} ${yd + rd} H${x0} A${f(rd * k)} ${rd} 0 0 1 ${x0} ${yd - rd} Z`;
  const moll = "M60 14.6 V17 " + Array.from({ length: 7 }, (_, i) => `L${i % 2 ? 56 : 64} ${f(18.4 + i * 1.7)}`).join(" ") + " L60 30.4 V32";
  set("sismograf", { svg: `${runeBase(c)}<g class="b">
    ${B(R(12, 98, 96, 7), b2, c, 2.2)}${mir(X => N(`M${X(40)} 105 V108 M${X(34)} 105 V108`, c, 2))}
    ${B(`M18 98 L22.6 ${yd} H27.4 L32 98 Z`, b, c, 1.7)}${B(`M88 98 L92.6 ${yd} H97.4 L102 98 Z`, b, c, 1.7)}
    ${N("M106 98 V12 H60", c, 2.4)}${D("M106 26 L92 12", c, 1.6, 0.9)}${B(R(55, 9.6, 10, 5), b2, c, 1.4)}${D(moll, S, 1.3, 1)}
    ${B(cil, "#f4e6c8", c, 2.2)}${P(cil, "#2a1a08", 0.88)}${D([-12.6, -8, 8, 12.6].map(d => { const s = k * Math.sqrt(rd * rd - d * d); return `M${f(x0 + s * 0)} ${yd + d} H${f(x1 + s)}`; }).join(" "), c, 0.8, 0.5)}
    ${N(ona, V, 1.5)}
    ${B(E(x0, yd, f(rd * k), rd), b2, c, 2)}<g transform="translate(${x0} ${yd}) scale(${k} 1)"><g class="drum" style="transform-box:fill-box;transform-origin:center"><circle r="13" fill="none" stroke="${c}" stroke-width="1.2" opacity="0.6"/>${D("M0 -13 V13 M-11.26 -6.5 L11.26 6.5 M-11.26 6.5 L11.26 -6.5", c, 2, 0.9)}</g></g>${C(x0, yd, 2.2, S)}
    ${B("M51 32 H69 L67 43 H53 Z", b2, S, 1.8)}${D("M53 36 H67", S, 1, 0.7)}${N("M60 43 V47", S, 1.8)}${P("M57.6 46 H62.4 L60 53.4 Z", W)}</g>${sparks(c)}${pc(0, C(60, 53.4, 5, V, 0.3) + C(60, 53.4, 2.4, V))}`,
    proj: `${C(0, 0, 8, V, 0.25)}${P("M0 -8 C2 -4 5.4 -1 5.4 2.6 A5.4 5.4 0 0 1 -5.4 2.6 C-5.4 -1 -2 -4 0 -8 Z", V)}${C(-1.8, 2.6, 1.3, W, 0.85)}`, throw: { c: [60, 53] } }); }

{ // Rat penat del pont: un robot penjat cap per avall. La biga de gelosia (triangles iguals i reblons als nusos), les urpes agafades al
  // cordó de baix, les dues ales plegades (els dits de metall ixen tots del canell) i el cap del revés: les orelles són dues botzines
  const c = G.fau, b = "#08201e", b2 = "#0f3632", S = "#8a93a2", S2 = "#cfd6e0", K = "#e8fffb", n = 6, x0 = 6, st = 18;
  const gel = Array.from({ length: n }, (_, i) => `M${x0 + i * st} 13 L${x0 + (i + 0.5) * st} 3 L${x0 + (i + 1) * st} 13`).join(" ");
  const orella = mir((X, s) => { const [x, y] = [X(27), 95], a = s * -50; return `<g transform="translate(${x} ${y}) rotate(${a})">${B("M-4.6 -21 C-5 -12 -8 -6 -13 0 H13 C8 -6 5 -12 4.6 -21 Z", b2, c, 2)}${D("M-5.4 -13 H5.4 M-7.6 -7.6 H7.6", c, 1, 0.8)}${B(E(0, 0, 13, 6), b, c, 2)}${D(E(0, 0, 8.6, 3.8), K, 1.2, 0.9)}<g transform="scale(1 0.5)"><circle class="spk" r="3.6" fill="${c}" style="transform-box:fill-box;transform-origin:center"/></g></g>`; });
  set("ratpenat", { svg: `${runeBase(c)}<g class="b">
    ${P(R(x0, 3, n * st, 10), "#0d1218")}${D(gel, S, 1.7, 1)}${B(R(x0 - 2, 0.6, n * st + 4, 3.6), "#1c232c", S, 1.5)}${B(R(x0 - 2, 12, n * st + 4, 4), "#1c232c", S, 1.5)}${Array.from({ length: n + 1 }, (_, i) => C(x0 + i * st, 14, 1, S2)).join("")}
    <g class="hang" ${piv(60, 16)}>
      ${mir(X => N(`M${X(4.4)} 29 V21`, S2, 2) + N(`M${X(4.4)} 21 C${X(0.6)} 21 ${X(0.6)} 11 ${X(2.4)} 10.6 M${X(4.4)} 21 V10.4 M${X(4.4)} 21 C${X(8.2)} 21 ${X(8.2)} 11 ${X(6.4)} 10.6`, S2, 1.4))}
      ${orella}
      ${B("M47 70 C45 76 45.6 86 50 91 C55 95.6 65 95.6 70 91 C74.4 86 75 76 73 70 Z", b2, c, 2.2)}
      ${B("M48.6 83 C52 80.6 68 80.6 71.4 83 L69.6 88.4 C65 90.4 55 90.4 50.4 88.4 Z", "#050d0c", c, 1.4)}${C(55, 85.4, 2.4, "#ff3b4e")}${C(65, 85.4, 2.4, "#ff3b4e")}${C(55.6, 84.8, 0.8, W)}${C(65.6, 84.8, 0.8, W)}
      ${D("M53.4 77.6 H66.6", K, 1.2, 0.9)}${P("M55 77.6 L56.6 73.6 L58.2 77.6 Z M61.8 77.6 L63.4 73.6 L65 77.6 Z", K)}
      ${mir(X => B(`M${X(-1.4)} 27 C${X(12)} 26 ${X(24)} 36 ${X(27)} 51 C${X(28.6)} 59 ${X(26)} 65 ${X(20)} 69 C${X(15)} 73 ${X(8)} 74 ${X(0)} 72 C${X(1.6)} 58 ${X(1.6)} 42 ${X(-1.4)} 27 Z`, b, c, 2.4)
        + D(`M${X(20)} 66 C${X(21)} 52 ${X(17)} 38 ${X(7)} 28.4 M${X(20)} 66 C${X(16)} 54 ${X(10)} 42 ${X(2.6)} 34 M${X(20)} 66 C${X(14)} 60 ${X(8)} 54 ${X(2)} 50`, "#7ab8b0", 1.5, 0.95) + C(X(20), 66, 2.4, S2) + N(`M${X(21)} 67 C${X(25)} 69 ${X(27)} 72 ${X(26)} 75`, S2, 1.5))}</g></g>
    <g class="sonar">${[12, 22, 32].map((r, i) => `<path class="sn s${i}" d="M${60 - r} ${f(97 + r * 0.2)} Q60 ${f(97 + r * 0.9)} ${60 + r} ${f(97 + r * 0.2)}" stroke="${c}" stroke-width="2.2" fill="none"/>`).join("")}</g>`,
    proj: `${N(E(0, 0, 10), c, 1.8, 0.7)}${N(E(0, 0, 5.8), c, 1.6)}${C(0, 0, 2, W)}`, throw: { c: [60, 98] } }); }

{ // Horta urbana: el bancal elevat (posts, dues taules amb la veta i la terra), la tomaquera entutorada amb fulles i tres tomates (.pc, el
  // que llança), dos enciams i la regadora penjada del pal, inclinada: les gotes (.dp) ixen del rosset i cauen damunt dels enciams
  const c = G.cns, b = "#1c1228", F = "#d8935a", b2 = "#2a170a", V = "#8fd45a", bv = "#14260c", H = "#7fd1ff";
  const full = (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${B("M0 0 C2 -3 4 -2.6 5 -4.6 C7 -4 8 -5 9.4 -4 C10.6 -2.6 13 -1.6 14 0 C13 1.6 10.6 2.6 9.4 4 C8 5 7 4 5 4.6 C4 2.6 2 3 0 0 Z", bv, V, 1.2)}${D("M1 0 H12 M5 0 L7 -2.4 M5 0 L7 2.4", V, 0.7, 0.8)}</g>`;
  const tom = (x, y, r = 5.2) => `<g transform="translate(${x} ${y})">${B(`M0 ${-r * 0.82} C${r * 0.7} ${-r * 1.1} ${r * 1.08} ${-r * 0.4} ${r} ${r * 0.16} C${r * 0.9} ${r * 0.8} ${r * 0.4} ${r} 0 ${r * 0.94} C${-r * 0.4} ${r} ${-r * 0.9} ${r * 0.8} ${-r} ${r * 0.16} C${-r * 1.08} ${-r * 0.4} ${-r * 0.7} ${-r * 1.1} 0 ${-r * 0.82} Z`, "#c22a20", "#ff6a5a", 1.4)}${P(`M0 ${-r * 0.9} L${r * 0.62} ${-r * 0.7} L${r * 0.2} ${-r * 0.46} L${r * 0.3} ${r * 0.02} L0 ${-r * 0.4} L${-r * 0.3} ${r * 0.02} L${-r * 0.2} ${-r * 0.46} L${-r * 0.62} ${-r * 0.7} Z`, "#7fdc5a")}${D(`M${-r * 0.6} ${r * 0.1} Q${-r * 0.55} ${r * 0.5} ${-r * 0.25} ${r * 0.62}`, W, 1, 0.8)}</g>`;
  const enc = x => `${mir(X => { const q = d => f(X(d) - 60 + x); return B(`M${q(0)} 81 C${q(7)} 81 ${q(12)} 77 ${q(12.6)} 71 C${q(11)} 71.6 ${q(10.6)} 69.6 ${q(9)} 70.4 C${q(8.4)} 68.4 ${q(6.6)} 69.4 ${q(5.6)} 68 C${q(3)} 72 ${q(1)} 76 ${q(0)} 81 Z`, bv, V, 1.5); })}${B(`M${x} 81 C${x - 6.4} 76 ${x - 6.6} 68 ${x - 3.6} 64.4 C${x - 2.4} 65.6 ${x - 1.4} 63.4 ${x} 63.6 C${x + 1.4} 63.4 ${x + 2.4} 65.6 ${x + 3.6} 64.4 C${x + 6.6} 68 ${x + 6.4} 76 ${x} 81 Z`, "#1e3a12", V, 1.6)}${D(`M${x} 80 V67 M${x} 76 L${x - 2.6} 71 M${x} 76 L${x + 2.6} 71`, V, 0.9, 0.9)}`;
  set("horta", { svg: `${runeBase(c)}<g class="b">
    ${N("M106 82 V24 H88", F, 2.2)}${D("M106 36 L95 24", F, 1.5, 0.9)}${D("M88 24 V29", "#cfd6e0", 1.4, 1)}
    ${N("M30 82 V14", F, 1.7)}${N("M30 81 C34 72 27 64 31 55 C34 46 28 38 31 29 C32 25 31 22 33 18", V, 2)}${D("M28 66 L33 68 M28 44 L33.4 46 M28.6 28 L33 30", "#e8d6b0", 1.3, 1)}
    ${full(31, 60, -158, 1.05)}${full(32, 54, -24, 1.1)}${full(30, 40, -152, 1)}${full(31, 32, -28, 1)}${full(31, 25, -138, 0.85)}${full(32.6, 19, -62, 0.8)}${D("M31 50 Q24 48 22 50 M31 58 Q38 60 41 62 M30 70 Q24 68 22 70 M31 38 Q38 38 41 41", V, 1.2, 1)}
    ${enc(58)}${enc(82)}
    ${P("M14 84 C22 79 34 80.6 44 80 C58 79.4 74 80.6 90 80 C98 80 103 81 106 84 Z", "#3a2412")}
    ${B(R(15, 83, 90, 10), b2, F, 1.9)}${B(R(15, 93, 90, 10), b2, F, 1.9)}${D("M22 87 H44 M50 89.6 H76 M82 86.6 H98 M24 98 H52 M60 96.6 H88 M70 100 H96", F, 0.9, 0.5)}${B(R(11, 80, 7, 27), "#3a200e", F, 1.9)}${B(R(102, 80, 7, 27), "#3a200e", F, 1.9)}${[88, 98].map(y => C(14.5, y, 1.1, "#ffe2bd") + C(105.5, y, 1.1, "#ffe2bd")).join("")}
    <g transform="rotate(-20 88 40)">${B("M79 34 H98 L100 52 H77 Z", b, c, 2)}${D("M78 48 H99.4", c, 1.1, 0.7)}${N("M81 34 C82 26 95 26 96 34", c, 1.8)}${N("M99 38 C107 38 107 49 100 49", c, 1.8)}${B("M77.6 49 L63 38.4 L64.8 35.4 L78.4 43 Z", b, c, 1.6)}${B("M65.4 33 L61 40.4 L58.6 38.6 L62.6 31.6 Z", b, c, 1.5)}</g></g>${sparks(c)}
    <g class="drops">${[61, 65, 69].map((x, i) => `<path class="dp d${i}" d="M${x} ${46 + i % 2 * 2} c-2.4 3.6 -1.6 5.6 0 5.6 c1.6 0 2.4 -2 0 -5.6 Z" fill="${H}"/>`).join("")}</g>
    <g class="pcs">${[[21, 54], [42, 66], [42, 46]].map(([x, y], i) => pc(i, tom(x, y))).join("")}</g><g class="harvest"></g>`,
    proj: tom(0, 0, 6), throw: { c: [34, 56] } }); }
})();
