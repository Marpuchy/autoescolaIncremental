// Els planetes que han de vindre (Marc, 28/12): cinc parades, i l'última són dos móns units (Dia i Nit). No tots són boles.
// De moment és una plantilla: només els dibuixos, al mapa i només en proves (esbos: true). Què hi passa en cada un, encara per decidir.
// Es carrega abans d'act2.js, que els posa a TD_PLANETS darrere dels quatre primers.
//
// La plantilla d'un planeta: id, name, icon, look (el dibuix, a planetes-dibuix.js) · lore · l'òrbita (orbit, ex, per, inc, node, fase; act2.js)
// · pes i dens (la massa i la densitat, en Terres: d'ací ixen la mida i, amb la distància, la velocitat; tdPlanetR i tdOrbitW) · dia: segons que tarda a girar sobre si mateix.
// Per a construir-ne un de veres: afegir-lo a TD_A2_PLANETS (data.js) i a tdA2Unlocked, i llevar-li esbos (docs/estudi.md, «Els planetes nous»).
// La Glacera és sempre la de més enfora: els nous van pels buits de dins. Entre l'Abisme i la Metròpoli hi ha el cinturó d'asteroides (TD_CINTURO).
const TD_PLANETS_NOUS = [
  { id: "forja", name: "La Forja", icon: "🌋", look: "forja", orbit: 400, ex: 0.03, inc: 60, per: 60, node: 160, pes: 0.35, dens: 1.4, dia: 72, fase: 3.6, esbos: true, lore: "Un planeta partit per la mitat. Entre els dos trossos, el nucli encara crema." },
  { id: "geoda", name: "La Geoda", icon: "💎", look: "geoda", orbit: 1530, ex: 0.02, per: 200, inc: 40, node: 90, pes: 2.4, dens: 1.1, dia: 135, fase: 4.9, esbos: true, lore: "Per fora, una pedra grisa. Pel forat del costat es veu que per dins és tota de cristall." },
  { id: "ou", name: "L'Ou", icon: "🥚", look: "ou", orbit: 715, ex: 0.04, per: 120, inc: 30, node: 97, pes: 0.4, dens: 0.55, dia: 95, fase: 0.2, esbos: true, lore: "Un ou tan gran que li ha crescut un bosc damunt. Ningú sap què hi ha dins." },
  { id: "formiguer", name: "El Formiguer", icon: "🐜", look: "formiguer", orbit: 1830, ex: 0.02, per: 20, inc: 28, node: 285, pes: 5.5, dens: 0.65, dia: 54, fase: 2.2, esbos: true, lore: "Un planeta buidat per dins. Una filera de formigues li fa la volta sense parar." },
  { id: "diainit", name: "Dia i Nit", icon: "🌗", look: "diainit", orbit: 1980, ex: 0.02, per: 160, inc: 14, node: 0, pes: 1.3, dens: 0.9, dia: 110, fase: 1.1, esbos: true, lore: "Dos móns bessons que giren junts. La llum passa de l'un a l'altre com si fora aigua, i la fosca torna per davall." },
];

// ---------------------------------------------------------------- el cinturó d'asteroides, al voltant del sol i entre l'Abisme i la Metròpoli
// Cada roca fa la seua òrbita (Kepler, com els planetes). Les de darrere van en un grup davall del sol i les de davant en un altre damunt. En una hi ha una caseta.
const TD_CINTURO = { orbit: 1230, ample: 52, inc: 18, node: 30, n: 76 };
const TD_ROQUES = Array.from({ length: TD_CINTURO.n }, (_, i) => { const z = n => { const v = Math.sin((i + 1) * n) * 43758.5453; return v - Math.floor(v); };
  return { orbit: TD_CINTURO.orbit + (z(12.9) + z(78.2) - 1) * TD_CINTURO.ample, ex: 0, inc: TD_CINTURO.inc, node: TD_CINTURO.node, fase: (i + z(39.3) * 0.9) / TD_CINTURO.n * Math.PI * 2, r: i ? 5 + z(4.1) ** 2 * 13 : 34, gir: z(9.7) * 50 - 25, casa: !i }; });
const tdRocaSvg = p => p.casa ? `<g transform="scale(${p.r})"><circle r="1.5" fill="#ffd27a" opacity="0.1"/><path d="M-1 0L-.5 .1H.6L1 -.02L.72 .5L.1 .86L-.6 .6Z" fill="#6b7486"/><path d="M-.5 .1H.6L1 -.02L.72 .5L.1 .86Z" fill="#4f5868"/><path d="M-1.02 .02Q0 -.2 1.02 0L.6 .14H-.55Z" fill="#3cc46a"/><path d="M-.4 -.04V-.5H.24V-.06Z" fill="#fff0d0"/><path d="M-.54 -.46L-.08 -.9L.38 -.46Z" fill="#e0604a"/><path d="M-.02 -.3h.16v.16h-.16Z" fill="#ffc84a"/><path d="M-.3 -.04v-.26h.16v.25Z" fill="#8a5a34"/><path d="M.68 -.04V-.24" stroke="#8a5a34" stroke-width=".08"/><circle cx=".68" cy="-.38" r=".2" fill="#2fa85a"/></g>${tdLlumCapa("caseta", p.r)}`
  : `<g transform="rotate(${p.gir.toFixed(0)}) scale(${p.r.toFixed(1)})"><path d="M-1 -.2L-.4 -.9L.5 -.8L1 0L.5 .85L-.5 .8Z" fill="#6b7486"/><path d="M1 0L.5 .85L-.5 .8L.1 .1Z" fill="#474f5e"/></g>`;
const tdCinturoSvg = davant => davant ? '<g id="tdsp-cint-d"></g>' : `<g id="tdsp-cint-t">${TD_ROQUES.map((p, i) => `<g class="tdsp-roca" data-i="${i}">${tdRocaSvg(p)}</g>`).join("")}</g>`;
function tdCinturoMou(s) {
  const T = document.getElementById("tdsp-cint-t"), D = document.getElementById("tdsp-cint-d"); if (!T) return;
  for (const g of document.querySelectorAll("#space .tdsp-roca")) { const [x, y, z] = tdOrbitAt(TD_ROQUES[g.dataset.i], s), P = z >= 0 ? D : T; if (g.parentNode !== P) P.append(g); const casa = g.dataset.i === "0";
    // (la cara clara de cada roca, cap al sol)
    g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${tdSpaceK(z).toFixed(2)})${casa ? "" : ` rotate(${(Math.atan2(450 - y, 800 - x) * 180 / Math.PI + 145).toFixed(0)})`}`); if (casa) tdLlumPosa(g, x, y, z); }
}

// ---------------------------------------------------------------- l'asteroide (Marc, 28/12): no orbita. Passa de tant en tant, cada vegada per un lloc, i la gravetat li corba el camí
// És una roca en 3D que dona voltes sobre si mateixa (planetes-3d.js). El camí es calcula sencer quan apareix: el sol i cada planeta l'estiren segons el que pesen.
// (El seu temps va més de pressa que el dels planetes: si no, tardaria hores a creuar el mapa)
const TD_ASTEROIDE = { cada: 480, primer: 150, r: 40, v: 250, G: 9e6, pas: 1 / 30 };
const TD_AST_MALLA = td3.malla(9241, [1.28, 0.92, 0.86], 0.3), TD_AST_TROSSOS = [[0.32, 26, 8, 3], [0.55, -22, 6, 5], [0.8, 12, 5, 7], [1.1, -10, 4, 4], [1.45, 20, 3.4, 6]]; // [quant de temps va darrere, a quin costat, mida, com de ràpid gira]
const tdAsteroideSvg = () => `<g id="tdsp-ast" style="display:none"><g pointer-events="none"><path class="pols" fill="#cdb89a" opacity=".16"/><path class="pols" fill="#f0dfc4" opacity=".2"/>${TD_AST_TROSSOS.map(() => '<path class="tros" d="M-1 -.2L-.3 -.9L.7 -.6L1 .3L.2 .9L-.8 .6Z" fill="#8a7a70"/>').join("")}<g class="roca">${td3.pathsMalla(td3.tons(["#2a2430", "#5c5058", "#a08e84", "#e0cdb8"], 10), 0.02)}</g></g><g class="toc"><g class="nota" pointer-events="none"><circle r="1.5" fill="#ffe27a" opacity=".22"/><path d="M-.62 -.42H.62V.42H-.62Z" fill="#fff3cf" stroke="#5a3a1a" stroke-width=".1"/><path d="M-.6 -.38L0 .1L.6 -.38" fill="none" stroke="#5a3a1a" stroke-width=".1"/></g><circle class="dit" fill="transparent"/></g></g>`;
// el camí: [x, y, z] cada TD_ASTEROIDE.pas segons
function tdAsteroideCami(n, planetes) {
  const { v, G, pas } = TD_ASTEROIDE, z = td3.atzar(7919 * (n + 1) + 13); z(); const u = z() < 0.5 ? -1 : 1, A = [u * 3100, 300 + z() * 1300, -1900 + z() * 900], B = [-u * (250 + z() * 500), -500 + z() * 700, 500 + z() * 500], d = td3.unit(B.map((b, i) => b - A[i])), V = d.map(q => q * v), P = [...A], L = [];
  const cossos = [[[0, 0, 0], 1], ...planetes];
  for (let i = 0; i < 1200; i++) {
    L.push([...P]); for (const [c, pes] of cossos) { const q = c.map((k, j) => k - P[j]), h = Math.max(160, Math.hypot(...q)), a = G * pes / h ** 3 * pas; for (let j = 0; j < 3; j++) V[j] += q[j] * a; }
    for (let j = 0; j < 3; j++) P[j] += V[j] * pas; const [x, y] = tdPla(P); if (i > 200 && (Math.abs(x - 800) > 2900 || Math.abs(y - 450) > 1750)) break;
  }
  return L;
}
let tdAst = null; // la passada d'ara: { n, t0, L }
function tdAsteroideMou(t) {
  const g = document.getElementById("tdsp-ast"), porta = typeof tdPedraPorta === "function" && tdPedraPorta(), quiet = td3Quiet.matches; if (!g || (quiet && !porta)) return; const { cada, primer, pas, r } = TD_ASTEROIDE;
  if (g._porta !== porta) { g._porta = porta; g.classList.toggle("porta", porta); if (porta) { g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", "Una pedra amb un missatge"); } else for (const q of ["role", "tabindex", "aria-label"]) g.removeAttribute(q); }
  tdAst ||= { n: Math.floor(t / 60) % 1000, t0: t + primer, L: null }; let s = (t - tdAst.t0) * (porta ? 0.55 : 1); if (s < 0) { if (g.style.display !== "none") g.style.display = "none"; return; }
  tdAst.L ||= tdAsteroideCami(tdAst.n, tdMapaPlanetes().map(p => [tdOrbit3(p, tdOrbitE(p, t)), p.pes / TD_SOL_PES]));
  const L = tdAst.L, on = q => { const k = Math.max(0, Math.min(L.length - 1.001, q / pas)), i = Math.floor(k); return tdPla(L[i].map((v, j) => v + (L[i + 1][j] - v) * (k - i))); }, gran = z => 3600 / (3600 - Math.min(2600, z * 2300)); // (més prop, més gran)
  // (la que porta un missatge va a poc més de la meitat de velocitat, que s'ha de poder tocar)
  if (quiet) s = L.length * pas * 0.4; // (amb «reduir el moviment», la pedra que porta un missatge s'espera quieta)
  if (s > L.length * pas) { tdAst = { n: tdAst.n + 1, t0: t + cada, L: null }; g.style.display = "none"; return; }
  if (g.style.display) g.style.display = ""; const [x, y, z] = on(s), K = r * gran(z) * TD_MAPA.k, capa = document.getElementById(z < 0 ? "tdsp-ast-t" : "tdsp-ast-d"); if (g.parentNode !== capa) capa.append(g);
  const E = g._f ||= { pols: g.querySelectorAll(".pols"), tros: [...g.querySelectorAll(".tros")], roca: g.querySelector(".roca"), cares: [...g.querySelector(".roca").children] };
  // la pols que va deixant pel camí
  [[2.6, 0.8], [1.3, 0.45]].forEach(([dur, ample], q) => { const a = [], b = []; for (let i = 0; i <= 12; i++) { const h = Math.max(0, s - dur * i / 12), [X, Y, Z] = on(h), [X2, Y2] = on(h + 0.05), l = Math.hypot(X2 - X, Y2 - Y) || 1, w = r * gran(Z) * TD_MAPA.k * ample * (1 - i / 12) ** 0.8, nx = -(Y2 - Y) / l * w, ny = (X2 - X) / l * w; a.push([X + nx, Y + ny]); b.unshift([X - nx, Y - ny]); } E.pols[q].setAttribute("d", td3.pol([...a, ...b])); });
  TD_AST_TROSSOS.forEach(([dt, costat, mida, gir], i) => { const [X, Y, Z] = on(Math.max(0, s - dt)), k = gran(Z) * TD_MAPA.k; E.tros[i].setAttribute("transform", `translate(${(X + costat * k * 0.7).toFixed(1)} ${(Y + costat * k * 0.8).toFixed(1)}) rotate(${(s * gir * 22).toFixed(0)}) scale(${(mida * k).toFixed(1)})`); });
  // la roca, que volta de dos maneres alhora
  const a = s * 0.9, b = s * 0.55, [c1, s1, c2, s2] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b)], P = TD_AST_MALLA.V.map(([X, Y, Z]) => { const u = X * c1 + Z * s1, w = Z * c1 - X * s1; return [u * c2 - Y * s2, u * s2 + Y * c2, w]; });
  E.roca.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${K.toFixed(2)})`); td3.pintaMalla(E.cares, P, TD_AST_MALLA.F, td3.unit([800 - x, 450 - y, Math.max(-250, -z * 2300) + 300]), 10);
  if (porta) { const T = g._toc ||= [g.querySelector(".toc"), g.querySelector(".dit"), 24 / (g.ownerSVGElement.getScreenCTM()?.a || 1)]; T[0].setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${K.toFixed(2)})`); T[1].setAttribute("r", Math.max(1.8, T[2] / K).toFixed(2)); } // (amb el dit, un cercle de 24 px com a mínim)
}
// ja l'has llegida: esta pedra se'n va, i la pròxima tarda el de sempre
function tdAsteroideFora() { if (!tdAst) return; tdAst = { n: tdAst.n + 1, t0: tdMapaHora() + TD_ASTEROIDE.cada, L: null }; const g = document.getElementById("tdsp-ast"); if (g) g.style.display = "none"; }
// la fitxa d'un planeta que encara no està fet
const tdPlanetaEsbos = () => `<p class="muted">🔒 Encara no s'hi pot anar.</p><p class="muted">🧪 Plantilla: només es veu en proves.</p>`;
const tdMapaNous = () => tdNousVistos(); // (el cinturó va amb els planetes nous: mentre no se n'ha descobert cap, no es veu)
// Els planetes sense descobrir (Marc, 28/12): al mapa i al menú només es veu la silueta negra. Ni el nom, ni cap pista, ni cap color. En proves es poden destapar
let tdNousDestapats = false; const tdNousVistos = () => tdA2Test() && tdNousDestapats;
