// Els planetes que han de vindre (Marc, 28/12): cinc parades, i l'última són dos móns units (Dia i Nit). No tots són boles.
// De moment és una plantilla: només els dibuixos, al mapa i només en proves (esbos: true). Què hi passa en cada un, encara per decidir.
// Es carrega abans d'act2.js, que els posa a TD_PLANETS darrere dels quatre primers.
//
// La plantilla d'un planeta: id, name, icon, look (el dibuix, a planetes-dibuix.js) · r (mida) · lore · l'òrbita (orbit, ex, per, inc, node, fase; act2.js).
// Per a construir-ne un de veres: afegir-lo a TD_A2_PLANETS (data.js) i a tdA2Unlocked, i llevar-li esbos (docs/estudi.md, «Els planetes nous»).
// La Glacera és sempre la de més enfora: els nous van pels buits de dins. Entre l'Abisme i la Metròpoli hi ha el cinturó d'asteroides (TD_CINTURO).
const TD_PLANETS_NOUS = [
  { id: "forja", name: "La Forja", icon: "🌋", look: "forja", orbit: 450, ex: 0.03, per: 60, inc: 60, node: 160, r: 30, fase: 3.6, esbos: true, lore: "Un planeta partit per la mitat. Entre els dos trossos, el nucli encara crema." },
  { id: "geoda", name: "La Geoda", icon: "💎", look: "geoda", orbit: 1560, ex: 0.02, per: 200, inc: 40, node: 90, r: 32, fase: 4.9, esbos: true, lore: "Per fora, una pedra grisa. Pel forat del costat es veu que per dins és tota de cristall." },
  { id: "ou", name: "L'Ou", icon: "🥚", look: "ou", orbit: 800, ex: 0.05, per: 120, inc: 30, node: 97, r: 31, fase: 0.2, esbos: true, lore: "Un ou tan gran que li ha crescut un bosc damunt. Ningú sap què hi ha dins." },
  { id: "formiguer", name: "El Formiguer", icon: "🐜", look: "formiguer", orbit: 1740, ex: 0.02, per: 20, inc: 28, node: 285, r: 34, fase: 2.2, esbos: true, lore: "Un planeta buidat per dins. Una filera de formigues li fa la volta sense parar." },
  { id: "diainit", name: "Dia i Nit", icon: "🌗", look: "diainit", orbit: 1940, ex: 0.03, per: 160, inc: 14, node: 0, r: 34, fase: 1.1, esbos: true, lore: "Dos móns bessons que giren junts. La llum passa de l'un a l'altre com si fora aigua, i la fosca torna per davall." },
];

// ---------------------------------------------------------------- el cinturó d'asteroides, al voltant del sol i entre l'Abisme i la Metròpoli
// Cada roca fa la seua òrbita (Kepler, com els planetes). Les de darrere van en un grup davall del sol i les de davant en un altre damunt. En una hi ha una caseta.
const TD_CINTURO = { orbit: 1150, ample: 42, inc: 18, node: 30, n: 76 };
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

// ---------------------------------------------------------------- el cometa: una el·lipse molt allargada, i la cua sempre cap al costat contrari del sol. Es veu un dia de cada cinc (en proves, sempre)
const TD_COMETA = { orbit: 2000, ex: 0.7, per: 300, inc: 25, node: 240, fase: 5.6, cada: 5 };
const tdCometaHui = () => tdA2Test() || Math.floor(Date.now() / 864e5) % TD_COMETA.cada === 0;
const tdCometaSvg = () => `<g id="tdsp-cometa"><g class="cua"><path d="M0 -16Q160 -26 330 -4Q160 10 0 16Z" fill="#4ad8ff" opacity=".3"/><path d="M0 -10Q110 -14 220 0Q110 8 0 10Z" fill="#dff8ff" opacity=".45"/><path d="M0 14Q120 26 250 66Q110 50 -6 16Z" fill="#c9a0ff" opacity=".3"/></g><circle r="34" fill="#8fe8ff" opacity=".18"/><g class="nucli"><path d="M-20 -6L-8 -20L11 -18L21 -3L14 16L-5 20L-19 11Z" fill="#8fc8e0"/><path d="M-20 -6L-8 -20L11 -18L2 -2Z" fill="#e8faff"/><path d="M2 -2L21 -3L14 16Z" fill="#5f9ab8"/></g></g>`;
function tdCometaMou(s) {
  const g = document.getElementById("tdsp-cometa"); if (!g) return;
  const [x, y, z] = tdOrbitAt(TD_COMETA, s); g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${tdSpaceK(z).toFixed(2)})`); // (com més lluny del sol, més curta la cua)
  g.firstElementChild.setAttribute("transform", `rotate(${(Math.atan2(y - 450, x - 800) * 180 / Math.PI).toFixed(1)}) scale(${Math.max(0.15, Math.min(1.1, 900 / Math.hypot(x - 800, y - 450))).toFixed(2)} 1)`);
}
// la fitxa d'un planeta que encara no està fet
const tdPlanetaEsbos = () => `<p class="muted">🔒 Encara no s'hi pot anar.</p><p class="muted">🧪 Plantilla: només es veu en proves.</p>`;
const tdMapaNous = () => tdA2Test(); // (el cinturó i el cometa també són de la plantilla: a la web, quan s'òbriga el primer planeta nou)
