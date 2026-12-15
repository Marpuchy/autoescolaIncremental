// ===== ESTUDI: DIBUIXOS · les Matrícules de l'Abisme imbuïdes a la Metròpoli (la Gemma de neó, en passar el món 5) =====
// (15/12) Dibuixos amb les animacions (td/12-mh-metropoli.css); les habilitats, encara per fer. Cada una canvia un dels dos elements per un
// de ciutat. TD_MH_METRO[id] = { name, el: [primer, segon], svg } (viewBox -6 -10 132 132, com TD_MH_FORMS).
const TD_MH_METRO = (() => {
const f = v => v.toFixed(1);
const fillD = (d, c, o = 1) => `<path d="${d}" fill="${c}" opacity="${o}"/>`;
const box = (d, c, w = 2.4, bg = "#0e0c16") => `${fillD(d, bg)}${tube(d, c, w)}`;
const NEON = { pink: "#ff4ad8", cyan: "#4af0ff", amber: "#ffb347", red: "#ff4a5a", green: "#3fdc6a", yellow: "#ffe14a", white: "#eef2ff" };
const M = {};

// 1 · Rotonda àuria (Espiral àuria): l'espiral àuria feta aparcament en espiral vist des de dalt, amb el carril, la línia
// del mig i cotxes (llums blanques i roges); al cap de fora, el cap del cavallet de mar; els quadres de Fibonacci, illes de cases
M.espiral = { name: "Rotonda àuria", el: ["buit", "llum"], svg: (() => {
  const C = [60, 60], b = Math.log(1.618) / (Math.PI / 2), pt = (t, k = 1) => { const r = 1.15 * Math.exp(b * t) * k, a = t + 2.2; return [C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r]; };
  const sp = (k, dr = 0) => { let d = ""; for (let t = 2.6; t <= 12.2; t += 0.12) { const [x, y] = pt(t); const [cx, cy] = [x - C[0], y - C[1]], L = Math.hypot(cx, cy) || 1; d += `${d ? "L" : "M"}${f(x + cx / L * dr)} ${f(y + cy / L * dr)} `; } return d; };
  const blocks = [[16, 14, 22, 22], [82, 12, 22, 16], [84, 70, 20, 26], [14, 72, 24, 20]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#141028" stroke="${TD_GLOW.alg}" stroke-width="0.8" opacity="0.6"/>${[0, 1, 2].map(i => `<rect x="${x + 3 + i * 6}" y="${y + 4}" width="3" height="3" fill="${NEON.yellow}" opacity="${0.3 + (i % 2) * 0.4}"/>`).join("")}`).join("");
  const [hx, hy] = pt(12.2), cars = [4.4, 6.2, 8, 9.6, 11].map((t, i) => { const [x, y] = pt(t); return `<g class="car c${i % 3}"><circle cx="${f(x)}" cy="${f(y)}" r="1.6" fill="${i % 2 ? NEON.white : NEON.red}"/><circle cx="${f(x)}" cy="${f(y)}" r="4" fill="${i % 2 ? NEON.white : NEON.red}" opacity="0.25"/></g>`; }).join("");
  return `${runeBase(TD_GLOW.alg)}<g class="b">${blocks}<path d="${sp(1)}" stroke="#141022" stroke-width="12" fill="none" stroke-linecap="round"/>
    ${tube(sp(1, -5.5), TD_GLOW.alg, 1.8)}${tube(sp(1, 5.5), NEON.yellow, 1.8)}<path class="lane" d="${sp(1)}" stroke="${NEON.yellow}" stroke-width="1" fill="none" stroke-dasharray="3 4" opacity="0.8"/>${cars}
    <g transform="translate(${f(hx)} ${f(hy)}) rotate(-20)"><g class="hhead">${box("M-6 -2 C-6 -14 6 -16 12 -10 L26 -12 L26 -6 L12 -4 C10 4 0 6 -6 -2 Z", TD_GLOW.alg, 2.2, "#1a1430")}
      ${tube("M-2 -12 L-6 -20 M2 -14 L2 -22 M6 -14 L10 -21", NEON.yellow, 1.6)}<circle cx="5" cy="-8" r="2.4" fill="${NEON.yellow}"/><circle cx="5.6" cy="-8.6" r="0.8" fill="#fff"/></g></g>
    ${core(60, 60, NEON.yellow, 3.4)}</g>${sparks(NEON.yellow)}`; })() };

// 2 · Cranc del camió del fem (Cranc reial): el contenidor de la closca, un camió del fem amb el llum taronja que gira; les
// pinces { } són braços hidràulics de grapa; a la tremuja, la ferralla que arreplega (5 llums: les peces per a la ulti)
M.crancreial = { name: "Cranc del camió del fem", el: ["electric", "fisic"], svg: (() => { const G = TD_GLOW.prg, A = NEON.amber;
  return `${runeBase(G)}<g class="b">${tube("M30 80 L16 72 L8 82 M30 86 L14 86 L8 96 M90 80 L104 72 L112 82 M90 86 L106 86 L112 96 M36 92 L28 102 M84 92 L92 102", G, 2.2)}
    ${box("M26 70 Q26 94 60 96 Q94 94 94 70 Z", G, 2.6, "#0c1a12")}
    ${box("M28 36 H92 L96 70 H24 Z", G, 2.6, "#0f2418")}${tube("M28 46 H92 M30 58 H90", G, 1, 'opacity="0.6"')}${tube("M40 36 V70 M60 36 V70 M80 36 V70", G, 0.9, 'opacity="0.45"')}
    ${box("M30 28 H90 L92 36 H28 Z", G, 2, "#14301e")}<path d="M44 22 Q46 12 58 14 L70 18 L64 28 Z M66 16 l6 -6 M52 14 l-2 -6" fill="#3a3f48" stroke="#9aa0aa" stroke-width="1.4"/>
    <rect x="57" y="4" width="6" height="6" rx="2" fill="${A}"/><g class="beacon"><path d="M60 7 L46 -2 M60 7 L74 -2" stroke="${A}" stroke-width="5" opacity="0.3" stroke-linecap="round"/></g>
    <g class="clawl">${tube("M24 60 L8 50 L6 38 M8 50 L18 40", A, 2.4)}<g class="pinch">${tube("M4 34 Q0 40 6 44 M10 34 Q16 38 12 44", "#cfd6e0", 2)}</g></g>
    <g class="clawr">${tube("M96 60 L112 50 L114 38 M112 50 L102 40", A, 2.4)}<g class="pinch">${tube("M116 34 Q120 40 114 44 M110 34 Q104 38 108 44", "#cfd6e0", 2)}</g></g>
    ${[0, 1, 2, 3, 4].map(i => `<rect class="led l${i}" x="${41 + i * 8}" y="62" width="5" height="4" rx="1" fill="${i < 3 ? A : "#2a2e36"}" stroke="${A}" stroke-width="0.6"/>`).join("")}
    <circle cx="48" cy="82" r="4" fill="#0c1a12" stroke="${G}" stroke-width="1.6"/><circle cx="72" cy="82" r="4" fill="#0c1a12" stroke="${G}" stroke-width="1.6"/><circle cx="48" cy="82" r="1.6" fill="#fff"/><circle cx="72" cy="82" r="1.6" fill="#fff"/>
    ${core(60, 50, G, 3)}</g>${sparks(A)}`; })() };

// 3 · Plànol del metro (Estrella de Dijkstra): l'estrella feta plànol de metro, cinc línies de colors amb colzes de 45°,
// estacions blanques i l'intercanviador al mig; un tren de llum hi corre
M.dijkstra = { name: "Plànol del metro", el: ["electric", "llum"], svg: (() => {
  const L = [["M60 54 V30 L50 20 V8", NEON.red], ["M60 54 H80 L94 40 H108", NEON.cyan], ["M60 54 L74 68 V82 L86 94", NEON.green], ["M60 54 L46 68 V82 L34 94", NEON.yellow], ["M60 54 H40 L26 40 H12", NEON.pink]];
  const st = [[50, 20], [50, 8], [80, 54], [108, 40], [74, 82], [86, 94], [46, 82], [34, 94], [40, 54], [12, 40], [60, 36], [94, 40], [26, 40]];
  return `${runeBase(TD_GLOW.dad)}<g class="b"><circle cx="60" cy="54" r="50" fill="#0c0e18" opacity="0.7"/>${L.map(([d, c]) => tube(d, c, 3.2)).join("")}
    ${st.map(([x, y]) => `<circle class="st s${(x + y) % 3}" cx="${x}" cy="${y}" r="3.4" fill="#fff" stroke="#0c0e18" stroke-width="1.6"/>`).join("")}
    <circle cx="60" cy="54" r="8" fill="#fff" stroke="#0c0e18" stroke-width="2.4"/><circle cx="60" cy="54" r="5" fill="none" stroke="${TD_GLOW.dad}" stroke-width="1.6"/>
    <g class="train"><g transform="translate(86 47) rotate(-45)"><rect x="-7" y="-3" width="14" height="6" rx="3" fill="${NEON.white}"/><circle cx="6" r="5" fill="${NEON.white}" opacity="0.3"/></g></g>
    ${core(60, 54, TD_GLOW.dad, 2.4)}</g>${sparks(TD_GLOW.dad)}`; })() };

// 4 · Anell d'alta tensió (Anell de corrent): l'anell és un cable d'alta tensió amb aïlladors de ceràmica, damunt d'una
// torreta amb el senyal de perill; dins, l'anguila feta de guspires que hi dona voltes
M.anell = { name: "Anell d'alta tensió", el: ["electric", "fisic"], svg: (() => { const G = TD_GLOW.maq;
  const ins = Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, x = 60 + Math.cos(a) * 34, y = 48 + Math.sin(a) * 34;
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a * 180 / Math.PI + 90)})">${[-4, 0, 4].map(dx => `<ellipse cx="${dx}" rx="2" ry="5.4" fill="#e8e2d8" stroke="#8a6a50" stroke-width="0.8"/>`).join("")}</g>`; }).join("");
  return `${runeBase(G)}<g class="b">${tube("M44 104 L52 80 H68 L76 104 M48 92 H72 M52 80 L66 104 M68 80 L54 104", "#8a93a2", 1.8)}
    ${box("M52 74 L60 60 L68 74 Z", NEON.yellow, 1.6, "#2a2408")}<path d="M60 64 L57 70 H61 L59 73" stroke="#2a2408" stroke-width="1.4" fill="none"/>
    <circle cx="60" cy="48" r="34" fill="none" stroke="#1a1e28" stroke-width="9"/>${tube("M94 48 A34 34 0 1 1 93.99 47.6", G, 3)}${ins}
    <g class="eel">${tube("M60 26 C74 26 82 36 82 48 C82 60 72 70 60 70 C48 70 38 60 38 48 C38 40 44 32 52 30", NEON.yellow, 1.6)}
    <path d="M52 30 l3 -4 l-1 3 l4 -2" stroke="${NEON.yellow}" stroke-width="1.6" fill="none"/><circle cx="60" cy="26" r="2" fill="#fff"/></g>
    ${glyphText(50, 52, 13, "+", NEON.red)}${glyphText(70, 52, 13, "−", G)}${core(60, 48, G, 2.6)}</g>${sparks(NEON.yellow)}`; })() };

// 5 · Central nuclear (Central geotèrmica): la torre de refrigeració (hiperbòlica) amb el núvol de vapor, la cúpula del
// reactor al costat amb el trèvol de la radiació que brilla, i els cables
M.geotermica = { name: "Central nuclear", el: ["electric", "foc"], svg: (() => { const G = TD_GLOW.maq, Y = NEON.yellow;
  const tref = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r * 0.25}" fill="${Y}"/>${[0, 120, 240].map(a => `<path d="M0 0 L${f(Math.cos((a - 90 - 30) * Math.PI / 180) * r)} ${f(Math.sin((a - 90 - 30) * Math.PI / 180) * r)} A${r} ${r} 0 0 1 ${f(Math.cos((a - 90 + 30) * Math.PI / 180) * r)} ${f(Math.sin((a - 90 + 30) * Math.PI / 180) * r)} Z" fill="${Y}" transform="scale(1)" opacity="0.95"/>`).join("")}<circle r="${r * 0.42}" fill="none" stroke="#1a1608" stroke-width="${r * 0.12}"/></g>`;
  return `${runeBase(G)}<g class="b">${[[48, 14, 14], [62, 8, 16], [76, 16, 12], [56, 24, 10]].map(([x, y, r], i) => `<circle class="steam s${i}" cx="${x}" cy="${y}" r="${r}" fill="#cfd8e8" opacity="0.22"/>`).join("")}
    ${box("M40 100 C46 76 46 56 42 34 H82 C78 56 78 76 84 100 Z", G, 2.6, "#0c1622")}${tube("M44 46 H80 M45 70 H79", G, 0.9, 'opacity="0.5"')}
    <g class="tref">${tref(62, 72, 10)}</g>${box("M84 100 V82 A16 16 0 0 1 116 82 V100 Z", NEON.amber, 2.2, "#1e140a")}<circle class="glow" cx="100" cy="82" r="5" fill="${NEON.amber}" opacity="0.5"/>${core(100, 84, NEON.amber, 2)}
    ${tube("M84 88 C76 88 70 96 62 96", "#8a93a2", 1.4)}${tube("M12 102 L22 44 L32 102 M15 84 H29 M18 66 H26 M12 102 L29 84 M32 102 L15 84 M14 54 H30 M22 44 V40", "#8a93a2", 1.2)}${tube("M14 54 Q28 60 42 50 M30 54 Q36 58 42 56", NEON.yellow, 0.9, 'opacity="0.7"')}</g>${sparks(Y)}`; })() };

// 6 · Narval radioactiu (Narval blanc de la boira): el narval blanc s'ha fet de ciutat. Nada en diagonal, amunt, entre
// el smog; contaminat: la pell negra amb tons verds, taques tòxiques que brillen i degota; tots els detalls, en verds
// i groc àcid (la llum de la panxa, l'ullal, la màscara, les vores); du una màscara de gas
// amb el filtre i ulleres de neó (l'ull roig, darrere del vidre); l'ullal és un tub de neó en espiral rosa i cian; de
// l'espiracle li ix fum, i el ¬ hi brilla. Davall, el banc de smog amb un rètol i un fanal apagats
M.balenaremoli = { name: "Narval radioactiu", el: ["ombra", "arca"],
  // (15/12, proposta d'habilitats, encara per fer) tot de radiació: la boira és un núvol radioactiu
  desc: "El Narval blanc, contaminat per la ciutat: negre i verd, amb la màscara de gas, el filtre amb el trèvol de la radiació i l'ullal de neó que brilla. Bufa un núvol radioactiu damunt del camí: les distraccions que hi entren s'irradien (perden vida tota l'estona, i com més estona hi estan, més dosi i més mal), obliden les habilitats, no es poden amagar a fosques ni saltar-se semàfors, i els hologrames s'hi desfan. Les que moren irradiades esclaten en un pols que irradia les del voltant. Cada 8 atacs, pluja radioactiva: cau damunt de tot el núvol, molt de mal i les deixa febles (reben més mal) uns segons.",
  svg: (() => {
  const V = "#9aff6a", P = "#d8ff4a", C = "#5affb0"; // (15/12) tot en verds tòxics, a joc amb el cos contaminat
  const body = "M14 64 C14 42 32 30 54 32 C74 34 92 48 104 60 C92 74 74 86 52 88 C30 90 14 82 14 64 Z";
  const tusk = `<path d="M18 61 L-20 52 L-21 50.4 L18 54 Z" fill="#26222e" stroke="#5a5470" stroke-width="1"/><path d="M18 57.5 L-20 51.2" stroke="${C}" stroke-width="5" opacity="0.18"/>`
    + [14, 8, 2, -4, -10, -16].map((x, k) => { const w = 3.4 - k * 0.35, y = 57.5 - (18 - x) * 0.165; return `<path d="M${f(x + 1.6)} ${f(y - w)} L${f(x - 1.6)} ${f(y + w)}" stroke="${k % 2 ? C : P}" stroke-width="2" stroke-linecap="round"/>`; }).join("")
    + `<circle cx="-20.5" cy="51.2" r="1.6" fill="#fff"/><circle cx="-20.5" cy="51.2" r="4" fill="${C}" opacity="0.3"/>`;
  return `${runeBase(V)}<g class="b"><g class="nv">
    <g class="smogsigns" opacity="0.55"><path d="M98 34 V104" stroke="#4a4458" stroke-width="2"/><path d="M98 34 Q98 28 104 28 H110" stroke="#4a4458" stroke-width="2" fill="none"/>
      <rect x="0" y="80" width="28" height="14" rx="2" fill="#17141f" stroke="#5a5070" stroke-width="1.4"/><path d="M5 87 H23" stroke="${P}" stroke-width="1.6" opacity="0.4" stroke-dasharray="4 2 6 3"/></g>
    <g class="fogw fw0">${[[18, 100, 22, 7], [52, 104, 30, 8], [92, 100, 24, 7]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#3a4a3c" opacity="0.55"/>`).join("")}</g>
    <g class="body" transform="rotate(-14 60 60)">
      <g class="tail"><path d="M100 58 C108 50 112 42 114 34 C118 40 122 42 124 42 C120 50 116 56 110 62 C116 68 120 76 122 84 C116 82 110 76 104 68 Z" fill="#142018" stroke="#3a6a3a" stroke-width="1.4"/>
        <path d="M114 34 C118 40 122 42 124 42 C120 50 116 56 110 62 C116 68 120 76 122 84" fill="none" stroke="${V}" stroke-width="2.4" stroke-linecap="round"/></g>
      <defs><linearGradient id="nsm-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#080c0a"/><stop offset="0.6" stop-color="#121c14"/><stop offset="1" stop-color="#22382a"/></linearGradient></defs>
      <path d="${body}" fill="url(#nsm-g)" stroke="#3a6a3a" stroke-width="2"/>
      <path d="M18 74 C30 86 50 90 68 86 C82 82 94 74 102 64" stroke="${P}" stroke-width="5" fill="none" opacity="0.2"/><path d="M18 74 C30 86 50 90 68 86 C82 82 94 74 102 64" stroke="${P}" stroke-width="1.6" fill="none"/>
      ${["M40 38 q8 4 14 2", "M60 40 q10 6 18 4", "M76 50 q6 4 12 4", "M50 48 q6 3 10 2"].map(d => `<path d="${d}" stroke="#7aff6a" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.45"/>`).join("")}
      ${[[62, 66, 2], [80, 62, 1.5], [56, 78, 1.6], [72, 76, 1.2]].map(([x, y, r], k) => `<circle cx="${x}" cy="${y}" r="${r * 2}" fill="#7aff6a" opacity="0.1"/><circle class="tox t${k % 3}" cx="${x}" cy="${y}" r="${r}" fill="#9aff6a" opacity="0.6"/>`).join("")}
      <path d="M56 86 q2 6 0 10 M74 84 q-1 5 1 8" stroke="#7aff6a" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.6"/>
      <g class="fin"><path d="M40 78 C48 84 54 92 56 104 C44 100 36 92 32 82 Z" fill="#1c2e20" stroke="#3a6a3a" stroke-width="1.2"/><path d="M40 78 C48 84 54 92 56 104" fill="none" stroke="${V}" stroke-width="2.2" stroke-linecap="round"/></g>
      <g class="mouth"><path d="M12 66 C12 60 18 58 24 60 L34 64 C36 70 32 76 24 76 C16 76 12 72 12 66 Z" fill="#2a2e2a" stroke="#7a8a7a" stroke-width="1.4"/>
        <circle cx="22" cy="70" r="5" fill="#16141c" stroke="${C}" stroke-width="1.6"/><circle cx="22" cy="70" r="0.9" fill="${P}"/>${[0, 120, 240].map(k => { const r = (k - 90) * Math.PI / 180, p0 = (k - 120) * Math.PI / 180, p1 = (k - 60) * Math.PI / 180; return `<path d="M${f(22 + Math.cos(p0) * 1.6)} ${f(70 + Math.sin(p0) * 1.6)} L${f(22 + Math.cos(p0) * 4)} ${f(70 + Math.sin(p0) * 4)} A4 4 0 0 1 ${f(22 + Math.cos(p1) * 4)} ${f(70 + Math.sin(p1) * 4)} L${f(22 + Math.cos(p1) * 1.6)} ${f(70 + Math.sin(p1) * 1.6)} Z" fill="${P}"/>`; }).join("")}<path d="M34 64 Q44 56 52 50" stroke="#7a8a7a" stroke-width="2.4" fill="none"/></g>
      <g class="eye"><circle cx="40" cy="58" r="6" fill="#1a0a10" stroke="${C}" stroke-width="1.8"/><circle cx="40" cy="58" r="9" fill="${C}" opacity="0.15"/><circle cx="40.6" cy="58" r="2.2" fill="#ff3b4e"/><circle cx="39.6" cy="57" r="0.8" fill="#fff"/><path d="M46 56 Q60 48 76 50" stroke="#7a8a7a" stroke-width="2" fill="none"/></g>
      <g class="spir"><ellipse cx="52" cy="33" rx="3.6" ry="1.7" fill="#0a100a"/><ellipse cx="52" cy="32.6" rx="2.2" ry="0.9" fill="${V}"/></g>
      <g class="tusk">${tusk}</g>
    </g>
    <g class="smogpuff">${[[48, 22, 5], [44, 12, 7], [50, 2, 8], [42, -6, 6]].map(([x, y, r], i) => `<circle class="sp s${i}" cx="${x}" cy="${y}" r="${r}" fill="#4a5a4a" opacity="${0.6 - i * 0.1}"/>`).join("")}<g class="neg">${glyphText(50, 6, 10, "¬", V)}</g></g>
    <g class="mc" transform="translate(48 -4) scale(1.1)"><g class="mc1"><ellipse rx="9" ry="3.2" fill="none" stroke="#9aff6a" stroke-width="1.4"/></g></g>
    <g class="puff">${[[0, 66, 6], [-8, 62, 8], [-14, 70, 7]].map(([x, y, r], i) => `<circle class="pf pf${i}" cx="${x}" cy="${y}" r="${r}" fill="#5a6a5a" opacity="0.7"/>`).join("")}</g>
    <g class="fogw fw1">${[[26, 94, 20, 6], [100, 92, 18, 5]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#4a5a4a" opacity="0.5"/>`).join("")}</g>
  </g></g>`; })() };

// 7 · Reflector del terrat (Observatori submarí): un terrat amb heura, el dipòsit d'aigua i un reflector gros sobre la forquilla
// que apunta amunt; el feix, ample, cap al cel
M.observatori = { name: "Reflector del terrat", el: ["llum", "electric"], svg: (() => { const G = TD_GLOW.pin;
  return `${runeBase(G)}<g class="b"><g class="sweep"><path class="beam" d="M70 40 L118 -8 L92 -10 L56 34 Z" fill="${NEON.white}" opacity="0.14"/><path d="M66 38 L108 -6" stroke="${NEON.white}" stroke-width="3" opacity="0.25"/></g>
    ${box("M14 78 H106 V102 H14 Z", "#6a6e76", 2, "#1a1c22")}${tube([22, 40, 58, 76, 94].map(x => `M${x} 84 h8 v6 h-8 Z`).join(" "), NEON.yellow, 0.9, 'opacity="0.6"')}
    ${tube("M14 78 C20 70 26 76 30 70 M106 78 C100 72 96 78 92 72", TD_GLOW.mnt, 1.6)}
    ${box("M18 56 H36 V76 H18 Z", "#8a93a2", 1.6, "#22252c")}${tube("M20 76 L18 78 M34 76 L36 78 M18 62 H36", "#8a93a2", 1)}
    ${tube("M60 78 V62 M48 78 L60 62 L72 78", "#8a93a2", 2)}${tube("M48 56 L60 62 L72 56", G, 2.2)}
    <g class="sweep"><g transform="translate(60 48) rotate(-40)">${box("M-14 -10 H10 L14 -14 V14 L10 10 H-14 Z", G, 2.4, "#1e1608")}<ellipse cx="13" cy="0" rx="4" ry="14" fill="${NEON.white}"/><ellipse cx="13" cy="0" rx="8" ry="18" fill="${NEON.white}" opacity="0.3"/>
      ${tube("M-14 -6 H6 M-14 6 H6", G, 0.9, 'opacity="0.6"')}</g></g>${core(60, 48, G, 2)}</g>${sparks(G)}`; })() };

// 8 · Murmuri d'estornells (Banc de tonyines): un núvol de centenars d'estornells que fa la forma d'una tonyina gegant
// damunt dels cables d'un fanal
M.tonyines = { name: "Murmuri d'estornells", el: ["ombra", "fisic"], svg: (() => { const G = TD_GLOW.fau;
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const inFish = (x, y) => (((x - 58) / 44) ** 2 + ((y - 44) / (18 - Math.abs(x - 58) * 0.12)) ** 2 < 1) || (x > 96 && x < 112 && Math.abs(y - 44) < (x - 96) * 1.1);
  const birds = []; while (birds.length < 280) { const x = 8 + rnd() * 106, y = 18 + rnd() * 52; if (inFish(x, y)) birds.push([x, y, rnd()]); }
  return `${runeBase(G)}<g class="b">${tube("M18 104 V64 Q18 56 26 56 H32", "#8a93a2", 1.8)}<circle cx="32" cy="58" r="3" fill="${NEON.amber}"/><circle cx="32" cy="58" r="8" fill="${NEON.amber}" opacity="0.25"/>
    ${tube("M-2 80 Q40 92 80 80 T124 78", "#4a5060", 1, 'opacity="0.8"')}${tube("M-2 86 Q40 98 80 86 T124 84", "#4a5060", 1, 'opacity="0.8"')}
    <path d="M14 44 C30 26 70 22 96 40 L112 28 L106 44 L112 60 L96 48 C70 66 30 62 14 44 Z" fill="${G}" opacity="0.08"/>
    <g class="flock">${[0, 1, 2].map(g => `<g class="fl f${g}">${birds.filter((_, i) => i % 3 === g).map(([x, y, k]) => `<path d="M${f(x - 1.8)} ${f(y - 0.8)} L${f(x)} ${f(y + 0.4)} L${f(x + 1.8)} ${f(y - 0.8)}" stroke="${k < 0.15 ? "#fff" : k < 0.55 ? G : "#1f3a3a"}" stroke-width="1" fill="none"/>`).join("")}</g>`).join("")}
    <circle cx="30" cy="42" r="2.2" fill="#fff"/></g>${[[44, 80], [52, 82], [86, 80]].map(([x, y]) => `<path d="M${x} ${y} q2 -4 4 0 M${x + 2} ${y - 1} v-2" stroke="#1f3a3a" stroke-width="1.6" fill="none"/>`).join("")}</g>${sparks(G)}`; })() };

// 9 · Farmàcia de guàrdia (Clínica de l'escull): una caseta amb la creu verda de neó, el tendal, el taulell amb pots i,
// al voltant, les marietes i les abelles que fan de netejadores
M.clinica = { name: "Farmàcia de guàrdia", el: ["llum", "natura"], svg: (() => { const G = TD_GLOW.cns, V = NEON.green;
  const lady = (x, y, a, k = 0) => `<g transform="translate(${x} ${y}) rotate(${a})"><g class="bug b${k}"><ellipse rx="4" ry="3.4" fill="#e83a2a"/><path d="M0 -3.4 V3.4" stroke="#111" stroke-width="0.8"/><circle cx="-1.8" cy="-0.6" r="0.9" fill="#111"/><circle cx="1.6" cy="1" r="0.9" fill="#111"/><circle cx="-4" r="1.6" fill="#111"/></g></g>`;
  const bee = (x, y, k = 1) => `<g transform="translate(${x} ${y})"><g class="bug b${k}"><ellipse rx="4" ry="2.8" fill="#ffd23f"/><path d="M-1 -2.6 V2.6 M1.6 -2.4 V2.4" stroke="#111" stroke-width="1"/><ellipse cx="-1" cy="-4" rx="2.6" ry="1.6" fill="#cfe4ff" opacity="0.7"/><ellipse cx="2" cy="-4" rx="2.4" ry="1.4" fill="#cfe4ff" opacity="0.7"/></g></g>`;
  return `${runeBase(G)}<g class="b">${box("M22 50 H98 V102 H22 Z", G, 2.4, "#160f20")}
    <path d="M16 50 L22 36 H98 L104 50 Z" fill="${V}" opacity="0.85"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${16 + i * 12.6} 50 q6.3 6 12.6 0" fill="${i % 2 ? "#e8fff0" : V}"/>`).join("")}
    ${box("M30 62 H70 V94 H30 Z", "#5ad8ff", 1.6, "#0c1622")}${tube("M30 74 H70 M30 86 H70", "#5ad8ff", 0.9)}
    ${[[34, 68, NEON.pink], [42, 68, NEON.yellow], [52, 69, V], [60, 68, "#fff"], [36, 80, NEON.cyan], [46, 80, NEON.pink], [58, 80, NEON.yellow]].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="5" height="6" rx="1.4" fill="${c}" opacity="0.85"/>`).join("")}
    ${box("M76 62 H92 V102 H76 Z", G, 1.6, "#1e1430")}<circle cx="89" cy="82" r="1.4" fill="${G}"/>
    <g transform="translate(60 18)"><rect x="-13" y="-13" width="26" height="26" rx="3" fill="#0c1a10"/><g class="cross">${tube("M-4 -10 H4 V-4 H10 V4 H4 V10 H-4 V4 H-10 V-4 H-4 Z", V, 2)}</g></g>${tube("M60 31 V36", "#8a93a2", 1.4)}
    ${lady(16, 30, -20, 0)}${lady(104, 72, 30, 2)}${bee(100, 26, 1)}${bee(14, 78, 3)}${core(60, 18, V, 1.8)}</g>${sparks(V)}`; })() };

// 10 · Hidra biònica (Hidra de les xemeneies): un drac de tres caps fet màquina: colls de vèrtebres metàl·liques amb
// cables, caps amb visera de leds i mandíbules de pistó, el pit amb el reactor, potes hidràuliques
M.hidra = { name: "Hidra biònica", el: ["ombra", "electric"], svg: (() => { const G = TD_GLOW.fau, R = NEON.red;
  const head = (x, y, a, fl = 1, k = 0) => `<g transform="translate(${x} ${y}) scale(${fl} 1) rotate(${a})"><g class="hd h${k}">${tube("M-6 -9 L-16 -18 M-2 -11 L-6 -22", G, 1.4)}
    ${box("M-12 -8 L4 -13 L20 -7 L24 -2 L6 -1 L-12 0 Z", "#9aa0aa", 1.8, "#22262e")}${box("M-8 3 L20 4 L15 10 L-4 9 Z", "#9aa0aa", 1.4, "#1a1d24")}
    <path d="M6 -1 L24 -2 L20 4 L6 3 Z" fill="${R}" opacity="0.35"/>${[8, 12, 16].map(dx => `<path d="M${dx} -1 l1.4 2.6 l1.4 -2.6 M${dx} 4 l1.4 -2.4 l1.4 2.4" stroke="#fff" stroke-width="0.8" fill="none"/>`).join("")}
    <path class="visor" d="M-2 -9 L10 -10" stroke="${R}" stroke-width="2.6" stroke-linecap="round"/><path d="M-2 -9 L10 -10" stroke="${R}" stroke-width="7" opacity="0.25" stroke-linecap="round"/>
    <circle cx="-8" cy="-3" r="2" fill="#5a6270"/><path d="M-12 -3 H-16" stroke="${G}" stroke-width="1.2"/></g></g>`;
  const neck = (x0, y0, x1, y1) => { const n = 6; let s = ""; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * 6; s += `<rect x="${f(x - 4.5)}" y="${f(y - 3)}" width="9" height="6" rx="2" fill="#2a2e36" stroke="#8a93a2" stroke-width="1"/>`; } return s; };
  return `${runeBase(G)}<g class="b">${tube("M44 74 C40 60 30 54 24 40 M76 74 C80 60 90 54 96 40 M60 66 V26", G, 1, 'opacity="0.5"')}
    ${neck(46, 70, 26, 40)}${neck(74, 70, 94, 40)}${neck(60, 66, 60, 26)}
    ${box("M38 96 L34 80 C34 66 46 62 60 62 C74 62 86 66 86 80 L82 96 Z", "#9aa0aa", 2.2, "#1a1d24")}${tube("M42 72 H78 M40 84 H80", "#5a6270", 1)}
    <circle cx="60" cy="80" r="7" fill="#0c1a1a" stroke="${G}" stroke-width="2"/>${core(60, 80, G, 2.8)}
    ${tube("M40 96 L34 104 M28 104 H40 M80 96 L86 104 M80 104 H92", "#9aa0aa", 2)}${tube("M86 88 C100 90 108 98 112 92", "#8a93a2", 2)}
    ${head(28, 36, -10, -1, 0)}${head(92, 36, -10, 1, 1)}${head(62, 20, -24, 1, 2)}</g>${sparks(R)}`; })() };

// 11 · Jardí vertical (Reserva de la fosa): un tros de façana feta jardí, jardineres en fileres amb plantes que pengen i la
// canonada del reg; al peu, l'asfalt esquerdat i un pneumàtic de ferralla fet jardinera
M.reservafosa = { name: "Jardí vertical", el: ["natura", "fisic"], svg: (() => { const G = TD_GLOW.cns, N = TD_GLOW.mnt;
  const plant = (x, y, k) => `<g class="pl p${k}">` + [0, 1, 2].map(i => `<path d="M${x + i * 8 - 8} ${y} q${(i - 1) * 3} ${-6 - k * 2} ${(i - 1) * 6} ${-9 - k}" stroke="${N}" stroke-width="1.8" fill="none"/><circle cx="${x + i * 8 - 8 + (i - 1) * 6}" cy="${y - 9 - k}" r="1.8" fill="${[NEON.pink, NEON.yellow, "#fff"][(i + k) % 3]}"/>`).join("") + `<path d="M${x - 10} ${y} q-2 8 -1 14 M${x + 10} ${y} q3 7 1 12" stroke="${N}" stroke-width="1.4" fill="none" opacity="0.8"/></g>`;
  return `${runeBase(G)}<g class="b">${box("M24 8 H96 V92 H24 Z", "#6a6e76", 2, "#1a1c22")}${tube("M24 30 H96 M24 54 H96 M24 76 H96", "#3a3e46", 0.8)}
    ${tube("M92 8 V92 M92 26 H28 M92 50 H28 M92 72 H28", NEON.cyan, 1, 'opacity="0.6"')}
    ${[[30, 26], [54, 26], [78, 26], [30, 50], [54, 50], [78, 50], [30, 72], [54, 72], [78, 72]].map(([x, y], i) => `${box(`M${x - 4} ${y} H${x + 14} V${y + 5} H${x - 4} Z`, G, 1.2, "#2a1a10")}${plant(x + 5, y, i % 3)}`).join("")}
    <path d="M10 94 H110 V102 H10 Z" fill="#26282c"/>${tube("M30 94 l4 4 l-2 4 M86 94 l-3 5 l4 3", "#6a6e76", 1)}
    <ellipse cx="102" cy="96" rx="12" ry="5" fill="#16181c" stroke="#5a6270" stroke-width="2.4"/>${plant(102, 94, 1)}${core(60, 50, G, 2)}</g>${sparks(N)}`; })() };

// 12 · Selva de l'autopista (Bosc submarí): un tram d'autopista elevada (pilars i tauler) que la selva s'ha menjat:
// heures i enfiladisses que pengen, bardisses i el cartell verd de la carretera tapat de fulles
M.boscsubmari = { name: "Selva de l'autopista", el: ["natura", "fisic"], svg: (() => { const G = TD_GLOW.mnt;
  const lf = (x, y, a, s = 6) => `<path d="M0 0 L${s * 0.2} ${-s * 0.5} L${s * 0.55} ${-s * 0.35} L${s} ${-s * 0.45} L${s * 0.75} 0 L${s} ${s * 0.45} L${s * 0.55} ${s * 0.35} L${s * 0.2} ${s * 0.5} Z" transform="translate(${x} ${y}) rotate(${a})" fill="${G}" opacity="0.9"/>`;
  return `${runeBase(G)}<g class="b">${box("M28 52 H40 V104 H28 Z", "#8a93a2", 1.8, "#22252c")}${box("M80 52 H92 V104 H80 Z", "#8a93a2", 1.8, "#22252c")}
    ${box("M4 40 H116 V54 H4 Z", "#8a93a2", 2.2, "#2a2d34")}${tube("M8 47 H20 M30 47 H42 M52 47 H64 M74 47 H86 M96 47 H108", NEON.yellow, 0.9)}${tube("M4 36 H116", "#8a93a2", 1.2)}${tube("M10 36 V40 M30 36 V40 M50 36 V40 M70 36 V40 M90 36 V40 M110 36 V40", "#8a93a2", 1)}
    ${box("M46 8 H86 V28 H46 Z", "#3fdc6a", 1.6, "#0f4a24")}${glyphText(62, 22, 9, "A-7", "#e8fff0", "system-ui, sans-serif")}${tube("M56 28 V36 M76 28 V36", "#8a93a2", 1.2)}
    ${[["M14 54 C12 66 18 74 14 88 M24 54 C26 62 22 70 26 78", [[14, 66, 30], [16, 82, -20], [24, 70, 60]]], ["M46 54 C44 64 50 72 46 84 M72 54 C76 60 70 70 74 82", [[46, 66, 10], [48, 80, -40], [72, 66, 90], [74, 78, 20]]],
      ["M100 54 C102 66 96 76 102 90 M110 54 C108 60 112 66 108 72", [[100, 66, -30], [102, 84, 40], [108, 70, 10]]]].map(([d, L], k) => `<g class="vine v${k}">${tube(d, G, 1.6)}${L.map(([x, y, a]) => lf(x, y, a)).join("")}</g>`).join("")}
    ${[[80, 14, -30], [84, 24, 60], [50, 12, 200], [30, 40, -60], [94, 40, 30], [60, 36, 120]].map(([x, y, a]) => lf(x, y, a)).join("")}
    ${[[22, 102, 14], [56, 104, 18], [100, 102, 14]].map(([x, y, r]) => `<path d="M${x - r} ${y} Q${x} ${y - r * 1.2} ${x + r} ${y} Z" fill="#14300c" stroke="${G}" stroke-width="1.4"/>`).join("")}
    ${core(60, 47, G, 1.8)}</g>${sparks(G)}`; })() };

return M;
})();

// ---- (15/12) les formes de pas a la Metròpoli (fases 0-3; la 4 és TD_MH_METRO[id].svg), esbossos per a revisar.
// 0: arriba ferida (el dibuix de l'Abisme, gris i caigut, esquerdat) · 1: s'hi acostuma (torna un poc el color, la
// ciutat se li enganxa —«a»— i darrere ja s'endevina la forma nova) · 2: desperta (meitat i meitat: les dues formes
// fonent-se, «a» + «b») · 3: potenciada (la forma de la Metròpoli, amb l'ombra de l'Abisme i restes: algues i percebes).
(() => {
const f = v => v.toFixed(1), N = { pink: "#ff4ad8", cyan: "#4af0ff", amber: "#ffb347", red: "#ff4a5a", green: "#3fdc6a", yellow: "#ffe14a" };
const ins = (x, y, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})">${[-3, 0, 3].map(d => `<ellipse cx="${d}" rx="1.5" ry="4" fill="#e8e2d8" stroke="#8a6a50" stroke-width="0.6"/>`).join("")}</g>`;
const lf = (x, y, a, s = 5, c = TD_GLOW.mnt) => `<path d="M0 0 L${s * 0.2} ${-s * 0.5} L${s * 0.55} ${-s * 0.35} L${s} ${-s * 0.45} L${s * 0.75} 0 L${s} ${s * 0.45} L${s * 0.55} ${s * 0.35} L${s * 0.2} ${s * 0.5} Z" transform="translate(${x} ${y}) rotate(${a})" fill="${c}"/>`;
const bird = (x, y, c = TD_GLOW.fau) => `<path d="M${f(x - 2.4)} ${f(y - 1)} L${x} ${f(y + 0.6)} L${f(x + 2.4)} ${f(y - 1)}" stroke="${c}" stroke-width="1.2" fill="none"/>`;
const tref = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r * 1.15}" fill="#1a1608"/>${[0, 120, 240].map(k => { const p0 = (k - 120) * Math.PI / 180, p1 = (k - 60) * Math.PI / 180;
  return `<path d="M${f(Math.cos(p0) * r * 0.4)} ${f(Math.sin(p0) * r * 0.4)} L${f(Math.cos(p0) * r)} ${f(Math.sin(p0) * r)} A${r} ${r} 0 0 1 ${f(Math.cos(p1) * r)} ${f(Math.sin(p1) * r)} L${f(Math.cos(p1) * r * 0.4)} ${f(Math.sin(p1) * r * 0.4)} Z" fill="${N.yellow}"/>`; }).join("")}<circle r="${r * 0.22}" fill="${N.yellow}"/></g>`;
const cone = (x, y) => `<path d="M${x - 5} ${y} L${x} ${y - 13} L${x + 5} ${y} Z" fill="#ff7a2a"/><path d="M${x - 3.4} ${y - 5} H${x + 3.4}" stroke="#fff" stroke-width="1.6"/><rect x="${x - 7}" y="${y - 1}" width="14" height="2.4" rx="1" fill="#2a2e36"/>`;
// el que la ciutat hi posa, per Matrícula (a: fase 1; b: a més, fase 2)
const P = {
  espiral: { a: `<path d="M38 64 A24 24 0 0 1 82 50" stroke="${N.yellow}" stroke-width="1.6" fill="none" stroke-dasharray="4 4"/>${cone(22, 104)}`,
    b: `${[[12, 20], [90, 14], [96, 80]].map(([x, y]) => `<rect x="${x}" y="${y}" width="16" height="14" rx="2" fill="#141028" stroke="${TD_GLOW.alg}" stroke-width="0.8"/><rect x="${x + 3}" y="${y + 4}" width="3" height="3" fill="${N.yellow}"/><rect x="${x + 9}" y="${y + 4}" width="3" height="3" fill="${N.yellow}" opacity="0.4"/>`).join("")}${[[40, 70, N.red], [70, 36, "#fff"], [84, 60, N.red]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${c}"/><circle cx="${x}" cy="${y}" r="4.4" fill="${c}" opacity="0.25"/>`).join("")}` },
  crancreial: { a: `<rect x="56" y="6" width="8" height="6" rx="2" fill="#5a4a2a"/>${[[40, 40], [76, 54], [52, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#8a4a1a" opacity="0.45"/>`).join("")}`,
    b: `<rect x="56" y="6" width="8" height="6" rx="2" fill="${N.amber}"/><path d="M60 9 L46 2 M60 9 L74 2" stroke="${N.amber}" stroke-width="5" opacity="0.3"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${42 + i * 8}" y="74" width="5" height="4" rx="1" fill="${i < 2 ? N.amber : "#2a2e36"}" stroke="${N.amber}" stroke-width="0.6"/>`).join("")}${tube("M14 30 L6 22 M106 30 L114 22", N.amber, 2)}` },
  dijkstra: { a: `${tube("M60 50 L60 12", N.red, 2.4)}${[[60, 22], [60, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff" stroke="#0c0e18" stroke-width="1.2"/>`).join("")}`,
    b: `${tube("M60 50 L94 40", N.cyan, 2.4)}${tube("M60 50 L32 84", N.yellow, 2.4)}${[[94, 40], [32, 84], [77, 45], [46, 67]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff" stroke="#0c0e18" stroke-width="1.2"/>`).join("")}` },
  anell: { a: `${ins(28, 40, 90)}${ins(92, 56, 90)}`,
    b: `${ins(60, 30)}${ins(60, 86)}${ins(40, 70, 45)}${ins(80, 36, 45)}${tube("M46 104 L54 86 H66 L74 104 M50 96 H70", "#8a93a2", 1.6)}` },
  geotermica: { a: `${tref(30, 92, 5)}${[[30, 36, 6], [36, 28, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#cfd8e8" opacity="0.25"/>`).join("")}`,
    b: `<path d="M86 104 C90 86 90 72 86 56 H112 C108 72 108 86 112 104 Z" fill="#0c1622" stroke="${TD_GLOW.maq}" stroke-width="1.8" opacity="0.9"/>${tref(99, 80, 5)}${[[96, 48, 7], [104, 40, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#cfd8e8" opacity="0.25"/>`).join("")}` },
  balenaremoli: { a: `${["M40 40 q8 4 14 2", "M62 44 q10 6 18 4", "M30 60 q6 3 10 2"].map(d => `<path d="${d}" stroke="#2a3a2a" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.55"/>`).join("")}<circle cx="64" cy="70" r="2" fill="#9aff6a" opacity="0.7"/>`,
    b: `<path d="M12 70 C12 64 18 62 24 64 L34 68 C36 74 32 80 24 80 C16 80 12 76 12 70 Z" fill="#2a2e2a" stroke="#7a8a7a" stroke-width="1.2"/><circle cx="22" cy="74" r="4" fill="#16141c" stroke="#5affb0" stroke-width="1.4"/>${tref(22, 74, 2.6)}
      ${[4, -2, -8].map((x, k) => `<path d="M${x + 1.4} ${46 - k * 0.6} L${x - 1.4} ${50 - k * 0.6}" stroke="${k % 2 ? "#5affb0" : "#d8ff4a"}" stroke-width="1.8" stroke-linecap="round"/>`).join("")}<ellipse cx="60" cy="62" rx="40" ry="24" fill="#1a3a1e" opacity="0.35"/>` },
  observatori: { a: `${lf(44, 100, -60)}${lf(50, 94, -100)}${lf(70, 98, -40)}${tube("M20 104 H100", "#6a6e76", 1.6)}`,
    b: `<g transform="translate(60 22) rotate(-35)"><rect x="-9" y="-7" width="16" height="14" rx="2" fill="#1e1608" stroke="${TD_GLOW.pin}" stroke-width="1.8"/><ellipse cx="8" rx="3" ry="9" fill="#fff"/></g><path d="M66 18 L110 -14 L94 -16 L62 12 Z" fill="#fff" opacity="0.14"/>` },
  tonyines: { a: [[30, 28], [36, 24], [90, 30], [96, 26], [86, 84]].map(([x, y]) => bird(x, y)).join(""),
    b: [[22, 30], [28, 26], [34, 32], [40, 22], [46, 28], [80, 24], [86, 30], [92, 22], [98, 28], [104, 34], [74, 84], [80, 88], [86, 82], [92, 86], [40, 86], [46, 90]].map(([x, y]) => bird(x, y)).join("") + `<path d="M8 96 Q60 110 112 96" stroke="#4a5060" stroke-width="1" fill="none"/>` },
  clinica: { a: `<g transform="translate(92 74)"><rect x="-6" y="-6" width="12" height="12" rx="2" fill="#0c1a10"/><path d="M-1.6 -4 H1.6 V-1.6 H4 V1.6 H1.6 V4 H-1.6 V1.6 H-4 V-1.6 H-1.6 Z" fill="${N.green}"/></g><g transform="translate(26 40)"><ellipse rx="3.4" ry="2.8" fill="#e83a2a"/><circle cx="-3.4" r="1.4" fill="#111"/></g>`,
    b: `<path d="M18 46 Q60 6 102 46 L96 52 Q60 18 24 52 Z" fill="${N.green}" opacity="0.8"/><g transform="translate(60 8)"><rect x="-9" y="-9" width="18" height="18" rx="2" fill="#0c1a10"/>${tube("M-3 -7 H3 V-3 H7 V3 H3 V7 H-3 V3 H-7 V-3 H-3 Z", N.green, 1.6)}</g><g transform="translate(100 30)"><ellipse rx="3.4" ry="2.4" fill="#ffd23f"/><path d="M-1 -2.4 V2.4" stroke="#111"/></g>` },
  hidra: { a: `${[[42, 60], [78, 60], [60, 46]].map(([x, y]) => `<rect x="${x - 5}" y="${y - 3}" width="10" height="6" rx="1.6" fill="#2a2e36" stroke="#8a93a2" stroke-width="1"/><circle cx="${x - 3}" cy="${y}" r="0.8" fill="#cfd6e0"/><circle cx="${x + 3}" cy="${y}" r="0.8" fill="#cfd6e0"/>`).join("")}${tube("M50 74 Q44 84 52 92", "#8a93a2", 1)}`,
    b: `${[[22, 20], [96, 20], [60, 6]].map(([x, y]) => `<path d="M${x - 6} ${y} L${x + 6} ${y - 1}" stroke="${N.red}" stroke-width="2.4" stroke-linecap="round"/><path d="M${x - 6} ${y} L${x + 6} ${y - 1}" stroke="${N.red}" stroke-width="6" opacity="0.25" stroke-linecap="round"/>`).join("")}<circle cx="60" cy="76" r="6" fill="#0c1a1a" stroke="${TD_GLOW.fau}" stroke-width="1.8"/><circle cx="60" cy="76" r="2.4" fill="#fff"/>` },
  reservafosa: { a: `${[[26, 98], [86, 98]].map(([x, y]) => `<rect x="${x}" y="${y}" width="12" height="5" fill="#2a1a10" stroke="${TD_GLOW.cns}" stroke-width="0.9"/>${lf(x + 3, y, -80, 4)}${lf(x + 8, y, -110, 4)}`).join("")}`,
    b: `${[[30, 60], [50, 46], [72, 46], [90, 60]].map(([x, y], i) => `${lf(x, y, -60 - i * 20, 6)}<circle cx="${x + 3}" cy="${y - 6}" r="1.6" fill="${[N.pink, N.yellow, "#fff", N.pink][i]}"/>`).join("")}<path d="M10 104 H110" stroke="#26282c" stroke-width="4"/>${tube("M40 104 l3 -3 l-2 -3", "#6a6e76", 0.9)}` },
  boscsubmari: { a: `${[[40, 60, -30], [70, 40, 20], [86, 70, -60], [56, 80, 40]].map(([x, y, a]) => lf(x, y, a)).join("")}<path d="M14 104 H106 V108 H14 Z" fill="#26282c"/>`,
    b: `<path d="M4 46 H116 V56 H4 Z" fill="#2a2d34" stroke="#8a93a2" stroke-width="1.6" opacity="0.9"/>${tube("M10 51 H22 M34 51 H46 M74 51 H86 M98 51 H110", N.yellow, 0.8)}<rect x="48" y="10" width="26" height="12" rx="1.6" fill="#0f4a24" stroke="${N.green}" stroke-width="1.2"/>${glyphText(61, 19, 7, "A-7", "#e8fff0", "system-ui, sans-serif")}` },
};
// les restes de l'Abisme a la fase 3 (algues que pengen i percebes)
const relic = `<g class="relic">${[[22, 104], [96, 104], [40, 106]].map(([x, y], i) => `<path d="M${x} ${y} q${i % 2 ? 4 : -4} -10 0 -18 q${i % 2 ? -4 : 4} -8 0 -14" stroke="#5aa86a" stroke-width="2" fill="none" opacity="0.8"/>`).join("")}
  ${[[30, 100], [88, 98], [78, 104]].map(([x, y]) => `<path d="M${x - 3} ${y} L${x} ${y - 4} L${x + 3} ${y} Z" fill="#cfc8b8" stroke="#8a8270" stroke-width="0.6"/>`).join("")}</g>`;
const cracks = `<g class="cracks">${["M40 30 l6 8 l-3 6 l6 6", "M80 40 l-5 7 l4 6", "M56 70 l4 6 l-3 5"].map(d => `<path d="${d}" stroke="#0a0a0e" stroke-width="2.2" fill="none" stroke-linecap="round"/>`).join("")}<path d="M28 106 l4 -3 M90 106 l3 -4 M60 108 l-2 -3" stroke="#6a6e76" stroke-width="2" stroke-linecap="round"/></g>`;
for (const [id, M] of Object.entries(TD_MH_METRO)) {
  M.cls = "mtform"; // (les animacions de td/12-mh-metropoli.css només van amb aquesta classe)
  const A = TD_ART[id].svg, X = P[id] || { a: "", b: "" };
  // (15/12, vesprada) transicions més suaus: les dues formes es fonen poc a poc (l'una s'esvaïx mentre l'altra apareix)
  M.phases = [
    `<g style="filter:grayscale(0.85) brightness(0.6)" transform="rotate(7 60 106)">${A}</g>${cracks}`,
    `<g opacity="0.18" style="filter:grayscale(0.4)">${M.svg}</g><g style="filter:saturate(0.55) brightness(0.88)">${A}</g><g opacity="0.85">${X.a}</g>`,
    `<g opacity="0.5">${M.svg}</g><g opacity="0.62">${A}</g>${X.a}${X.b}<ellipse cx="60" cy="108" rx="38" ry="9" fill="none" stroke="${N.pink}" stroke-width="1.4" opacity="0.6"/>`,
    `<g opacity="0.22" style="filter:grayscale(0.3)">${A}</g><g style="filter:saturate(0.85)">${M.svg}</g>${relic}`];

}
})();
