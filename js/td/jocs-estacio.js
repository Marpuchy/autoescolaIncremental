// ===== ESTUDI: els minijocs de les missions de l'Estació (26/12): engranatges, sonar i punt =====
// Cada joc = una entrada a TD_MINI: { titol, ajuda, rondes, pinta(J) }. El marc (tdMiniObri) posa la finestra, les rondes i el final; el joc
// pinta dins de J.cos i crida J.guanya() quan la ronda està feta. No hi ha rellotge ni es perd res: si no ix, es torna a provar.
const TD_MINI = {};
let tdMini = null; // { nom, G, ronda, el, cos, fi }
function tdMiniObri(nom, fi) {
  const G = TD_MINI[nom]; if (!G || tdMini) return;
  const el = document.createElement("div"); el.id = "td-mini"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", G.titol);
  el.innerHTML = `<div class="mj-cap"><h2>${G.titol}</h2><span class="mj-ronda"></span><button class="secondary small" data-mj="ix" aria-label="Deixar-ho per a després">✕</button></div><p class="mj-ajuda"></p><div class="mj-cos"></div><p class="mj-diu" role="status"></p>`;
  document.body.append(el); tdMini = { ...tdMiniEines, nom, G, ronda: 0, el, cos: el.querySelector(".mj-cos"), fi, back: document.activeElement, calm: matchMedia("(prefers-reduced-motion: reduce)").matches };
  el.addEventListener("click", ev => { if (ev.target.closest('[data-mj="ix"]')) tdMiniTanca(false); });
  tdMiniRonda(0);
}
function tdMiniRonda(n) {
  const J = tdMini, part = J.G.parts?.[n], G = part?.[0] || J.G; J.part = n; J.ronda = part ? part[1] : n; J.feta = false; /* (parts: cada ronda és un altre joc, amb el tauler que es diga) */ J.el.classList.remove("feta"); J.el.querySelector(".mj-ronda").textContent = J.G.rondes > 1 ? `${n + 1} de ${J.G.rondes}` : ""; J.el.querySelector(".mj-ajuda").textContent = G.ajuda; J.diu(""); J.cos.innerHTML = ""; J.net?.(); J.net = null; J.cos.onclick = J.cos.onkeydown = J.cos.oninput = J.cos.onchange = null; G.pinta(J);
}
function tdMiniTanca(guanyat) { const J = tdMini; if (!J) return; J.net?.(); clearTimeout(J.t); tdMini = null; J.el.remove(); if (J.back?.isConnected) J.back.focus?.({ preventScroll: true }); J.fi?.(guanyat); }
const tdMiniEines = {
  diu(t) { this.el.querySelector(".mj-diu").textContent = t; },
  guanya(t = "Fet!") { if (this.feta) return; this.feta = true; this.el.classList.add("feta"); this.diu(t); this.t = setTimeout(() => { if (tdMini !== this) return; this.part + 1 < this.G.rondes ? tdMiniRonda(this.part + 1) : tdMiniTanca(true); }, this.calm ? 700 : 1500); },
};

// ---------------------------------------------------------------- engranatges (Tòfol): fer arribar el gir fins a la politja, i en el sentit bo
// taulers: tools/esbossos/engranatges_nivells.py (cada un té solució, i com a molt dues). peces: quantes de menudes, mitjanes i grans
const TD_ENGR = [
  { fi: [262, 140], eixos: [[308.9, 288.3], [270.4, 229.6], [119.7, 56.6], [96, 255.4], [180.6, 224.7]], peces: [1, 1, 2], gir: 1, sol: [0, 3, 0, 3, 2] },
  { fi: [306, 100], eixos: [[317.8, 162.9], [180.1, 250.7], [359.2, 358.6], [186.3, 129], [243.7, 187.1], [112.1, 284.7]], peces: [2, 2, 1], gir: -1, sol: [1, 2, 0, 0, 3, 2] },
  { fi: [344, 90], eixos: [[347.9, 159.6], [171.8, 239.4], [230.6, 129.9], [49.8, 260.3], [243.6, 243.4], [185.6, 110.8], [143.8, 153.8], [280, 89.3], [113.6, 266]], peces: [2, 3, 2], gir: -1, sol: [0, 2, 2, 2, 0, 0, 3, 1, 1] },
];
const TD_ENGR_R = [0, 26, 38, 52], TD_ENGR_M = [56, 336];
/** com giren: [motor, …eixos, final] → 1, -1 o 0 (quieta); null si dues es toquen malament o s'encallen */
function tdEngrGir(T, S) {
  const N = [[...TD_ENGR_M, 38], ...T.eixos.map((e, i) => [...e, TD_ENGR_R[S[i]]]), [...T.fi, 38]], c = N.map(() => 0), q = [0]; c[0] = 1;
  for (let i = 0; i < N.length; i++) for (let j = 0; j < i; j++) if (N[i][2] && N[j][2] && Math.hypot(N[i][0] - N[j][0], N[i][1] - N[j][1]) < N[i][2] + N[j][2] - 2.5) return null;
  while (q.length) { const a = q.pop(); for (let b = 0; b < N.length; b++) if (b !== a && N[b][2] && Math.abs(Math.hypot(N[a][0] - N[b][0], N[a][1] - N[b][1]) - N[a][2] - N[b][2]) <= 2.5) { if (c[b] === c[a]) return null; if (!c[b]) { c[b] = -c[a]; q.push(b); } } }
  return c;
}
const tdEngrDents = (r, n, col, vora) => { let d = ""; for (let i = 0; i < n; i++) for (const [k, q] of [[-0.27, -4], [-0.15, 4.5], [0.15, 4.5], [0.27, -4]]) { const a = (i + k) / n * Math.PI * 2; d += `${d ? "L" : "M"}${(Math.cos(a) * (r + q)).toFixed(1)} ${(Math.sin(a) * (r + q)).toFixed(1)}`; }
  return `<path d="${d}Z" fill="${col}" stroke="${vora}" stroke-width="2.5" stroke-linejoin="round"/><circle r="${r * 0.62}" fill="none" stroke="${vora}" stroke-width="2.5" opacity="0.55"/><path d="M0 ${-r * 0.6}V${r * 0.6}M${-r * 0.6} 0H${r * 0.6}" stroke="${vora}" stroke-width="4" opacity="0.55"/><circle r="6" fill="${vora}"/>`; };
// (un joc d'engranatges = una llista de taulers, el nom i el que es diu en acabar cada un)
const tdJocEngr = (L, titol, ajuda, dits) => ({ titol, rondes: L.length, ajuda,
  pinta(J) {
    const T = L[J.ronda], S = T.eixos.map(() => 0); J.S = S;
    const queden = () => T.peces.map((n, i) => n - S.filter(x => x === i + 1).length);
    const arc = g => `<path d="M-24 -46A52 52 0 0 1 24 -46" fill="none" stroke="#ffe27a" stroke-width="6" stroke-linecap="round"/><path d="M${g > 0 ? 24 : -24} -46l${g > 0 ? -5 : 5} -14m${g > 0 ? 5 : -5} 14l${g > 0 ? -16 : 16} 1" fill="none" stroke="#ffe27a" stroke-width="6" stroke-linecap="round"/>`;
    const G = [0, 1, 2, 3].map(k => k && tdEngrDents(TD_ENGR_R[k], [0, 9, 13, 18][k], ["", "#e0a84a", "#c98a3a", "#a8702e"][k], "#4a2f12"));
    const pinta = (mal = -1) => {
      const c = tdEngrGir(T, S) || S.map(() => 0), q = queden(), gira = (v, r) => v ? ` class="mj-gira${v < 0 ? " r" : ""}" style="--t:${(r / 13).toFixed(1)}s"` : "";
      J.cos.innerHTML = `<svg class="mj-tauler" viewBox="0 0 400 400" role="group" aria-label="Tauler"><rect width="400" height="400" rx="18" fill="#2a1d14"/><path d="M0 80H400M0 160H400M0 240H400M0 320H400" stroke="#36261a" stroke-width="3"/>
        <g transform="translate(${TD_ENGR_M})"><g${gira(1, 38)}>${tdEngrDents(38, 13, "#ff9a5a", "#5a2410")}</g></g><g transform="translate(${T.fi})"><g${gira(c.at(-1), 38)}>${tdEngrDents(38, 13, c.at(-1) === T.gir ? "#7dffb0" : "#8aa0b8", "#1f2f3a")}</g>${arc(T.gir)}</g>
        ${T.eixos.map((e, i) => `<g class="mj-eix${i === mal ? " mal" : ""}" data-eix="${i}" tabindex="0" role="button" aria-label="Eix ${i + 1}: ${["buit", "roda menuda", "roda mitjana", "roda gran"][S[i]]}" transform="translate(${e})"><circle r="24" fill="transparent"/><g class="mj-r">${S[i] ? `<g${gira(c[i + 1], TD_ENGR_R[S[i]])}>${G[S[i]]}</g>` : '<circle r="11" fill="#120c08" stroke="#c98a3a" stroke-width="3"/><circle r="3.5" fill="#c98a3a"/>'}</g></g>`).join("")}</svg>
        <div class="mj-peces" aria-label="Rodes que et queden">${[1, 2, 3].map(k => `<span class="${q[k - 1] ? "" : "zero"}"><svg viewBox="-58 -58 116 116" aria-hidden="true">${G[k]}</svg><b>×${q[k - 1]}</b></span>`).join("")}<button class="secondary small" data-mj="buida">Buidar</button></div>`;
      if (!J.feta && c.at(-1) === T.gir) J.guanya(dits[J.ronda]); else if (c.at(-1) === -T.gir) J.diu("Gira… però al revés. Cal una roda de més, o una de menys.");
    };
    const toca = i => { if (J.feta) return; const q = queden(), v = S[i]; let mal = false; J.diu("");
      for (let k = 1; k <= 4; k++) { const n = (v + k) % 4; if (!n) { S[i] = 0; break; } if (!q[n - 1]) continue; S[i] = n; if (tdEngrGir(T, S)) break; mal = true; S[i] = v; }
      if (mal && S[i] === v && !v) J.diu("Ahí no en cap cap: xocaria amb la del costat."); pinta(S[i] === v ? i : -1); J.cos.querySelector(`[data-eix="${i}"]`)?.focus({ preventScroll: true }); };
    J.cos.onclick = ev => { const e = ev.target.closest("[data-eix]"); if (e) toca(+e.dataset.eix); else if (ev.target.closest('[data-mj="buida"]') && !J.feta) { S.fill(0); J.diu(""); pinta(); } };
    J.cos.onkeydown = ev => { const e = ev.target.closest?.("[data-eix]"); if (e && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); toca(+e.dataset.eix); } };
    pinta();
  } });
TD_MINI.engranatges = tdJocEngr(TD_ENGR, "El muntacàrregues", "Toca un eix per a posar-hi una roda. Torna a tocar per a canviar-la de mida. La politja ha de girar cap on diu la fletxa.", ["Gira!", "Gira! I cap on toca!", "Puja! Puja!"]);


// ---------------------------------------------------------------- sonar (Ona): a fosques, un so i el que torna. Trobar el fons bo i deixar-hi una boia
const TD_SONAR = [{ n: 2, roques: 3, llavor: 7 }, { n: 3, roques: 5, llavor: 19 }];
function tdSonarMapa({ n, roques, llavor }) { const q = cmRnd(llavor * 977), P = []; while (P.length < n + roques) { const x = 45 + q() * 310, y = 60 + q() * 290; if (P.every(p => Math.hypot(p.x - x, p.y - y) > 78)) P.push({ x, y, bo: P.length < n }); } return P; }
// (un joc de sonar = una llista de fons, el que es diu en acabar cada un i marca(p): el que queda pintat on has encertat)
const tdJocSonar = (L, titol, ajuda, dits, marca) => ({ titol, rondes: L.length, ajuda,
  pinta(J) {
    const P = tdSonarMapa(L[J.ronda]), falten = () => P.filter(p => p.bo && !p.boia).length, R = 105; J.P = P;
    J.cos.innerHTML = `<svg class="mj-tauler mj-mar" viewBox="0 0 400 400" tabindex="0" role="application" aria-label="El fons de la mar, a fosques. Amb el teclat: fletxes per a moure't i Intro per a llançar un so"><defs><radialGradient id="mj-boia"><stop stop-color="#ffe9a0" stop-opacity="0.75"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient></defs><rect width="400" height="400" rx="18" fill="#04141c"/>
      <path d="M0 372Q60 350 120 368T250 360T400 370V400H0Z" fill="#0a2430"/><g class="mj-boies"></g><g class="mj-sons"></g><g class="mj-cursor" transform="translate(200 200)" opacity="0"><circle r="12" fill="none" stroke="#7ff6ff" stroke-width="3"/><path d="M-18 0H-8M8 0H18M0 -18V-8M0 8V18" stroke="#7ff6ff" stroke-width="3"/></g></svg>`;
    const svg = J.cos.querySelector("svg"), sons = svg.querySelector(".mj-sons"), boies = svg.querySelector(".mj-boies"), cur = svg.querySelector(".mj-cursor"); let C = [200, 200];
    const posa = (t, ms) => { const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.innerHTML = t; sons.append(g); setTimeout(() => g.remove(), ms); };
    const diu = () => J.diu(falten() ? `En falten ${falten()}` : ""); diu();
    const so = (x, y) => { if (J.feta) return; const prop = P.find(p => p.bo && !p.boia && Math.hypot(p.x - x, p.y - y) < 27);
      if (prop) { prop.boia = true; boies.insertAdjacentHTML("beforeend", `<g transform="translate(${prop.x.toFixed(0)} ${prop.y.toFixed(0)})"><circle r="62" fill="url(#mj-boia)"/>${marca(prop)}</g>`); diu(); if (!falten()) J.guanya(dits[J.ronda]); return; }
      posa(`<circle class="mj-so" cx="${x}" cy="${y}" r="${R}" fill="none" stroke="#7ff6ff" stroke-width="3" style="transform-origin:${x}px ${y}px"/>`, 1300);
      let sent = 0; for (const p of P) { const d = Math.hypot(p.x - x, p.y - y); if (p.boia || d > R) continue; sent++; const k = d / R, a = Math.atan2(p.y - y, p.x - x), v = 14 + k * 26; // com més lluny, menys clar d'on torna
        posa(`<g class="mj-eco" style="animation-delay:${(d / R * 0.55).toFixed(2)}s"><path d="M${(x + Math.cos(a - v / 90) * d).toFixed(1)} ${(y + Math.sin(a - v / 90) * d).toFixed(1)}A${d.toFixed(1)} ${d.toFixed(1)} 0 0 1 ${(x + Math.cos(a + v / 90) * d).toFixed(1)} ${(y + Math.sin(a + v / 90) * d).toFixed(1)}" fill="none" stroke="${p.bo ? "#ffd23f" : "#8a9aa4"}" stroke-width="${(11 - 6 * k).toFixed(1)}" stroke-linecap="round" opacity="${(1 - 0.55 * k).toFixed(2)}"/></g>`, 2600); }
      if (!sent) J.diu("Silenci. Per ací no hi ha res."); else diu(); };
    J.cos.onclick = ev => { const b = svg.getBoundingClientRect(); if (ev.target.closest("svg") !== svg) return; so((ev.clientX - b.left) / b.width * 400, (ev.clientY - b.top) / b.height * 400); };
    J.cos.onkeydown = ev => { const D = { ArrowLeft: [-14, 0], ArrowRight: [14, 0], ArrowUp: [0, -14], ArrowDown: [0, 14] }[ev.key]; if (D) { C = [Math.max(10, Math.min(390, C[0] + D[0])), Math.max(10, Math.min(390, C[1] + D[1]))]; cur.setAttribute("transform", `translate(${C})`); cur.setAttribute("opacity", "1"); } else if (ev.key === "Enter" || ev.key === " ") so(...C); else return; ev.preventDefault(); };
  } });
TD_MINI.sonar = tdJocSonar(TD_SONAR, "Cinc boies", "Toca l'aigua per a llançar un so. Si torna daurat, és un bon lloc: acosta't i toca'l per a deixar-hi la boia. Si torna gris, és una roca.", ["Dues! Anem més fondo!", "Cinc llums. Ara ningú es perdrà del tot."],
  p => `<path d="M0 10V${(372 - p.y).toFixed(0)}" stroke="#5a7a80" stroke-width="2.5"/><path d="M-11 0Q-11 14 0 14T11 0Z" fill="#ff7a4a"/><path d="M-11 0Q-11 -13 0 -13T11 0Z" fill="#fff4d8"/><circle cy="-17" r="5" fill="#ffd23f" class="cm-beat"/>`);


// ---------------------------------------------------------------- punt (Filomena): mirar la passada i fer-la de memòria. Si t'equivoques, dos punts arrere
// D: dret (fletxa avall) · R: revés (onada)
const TD_PUNT = [["DDRR", "DRDR"], ["DDRDDR", "RDDRDD"], ["DRRDDRRD", "DDRRDRDR"]];
const TD_PUNT_COL = ["#e8604a", "#ffd27a", "#5fb8a8"];
TD_MINI.punt = { titol: "El jersei a mitges", rondes: TD_PUNT.length, ajuda: "Mira bé la passada i, quan es tape, fes-la de memòria. Si t'equivoques, es desfan dos punts i els tornes a vore.",
  pinta(J, L = TD_PUNT, col = TD_PUNT_COL, dits = ["Mira tu quines mans!", "Aixina, aixina!", "Acabat! Ai, que ens ha quedat gran…"]) { // (L, col i dits: per a fer-ne un altre amb unes altres passades)
    const F = L[J.ronda]; let fila = 0, k = 0, vist = true, t = 0; J.F = F; J.estat = () => ({ fila, k, vist });
    const punt = (x, y, c, col, o = 1) => c === "D" ? `<path d="M${x - 13} ${y - 11}Q${x - 2} ${y - 6} ${x} ${y + 12}Q${x + 2} ${y - 6} ${x + 13} ${y - 11}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>` : `<path d="M${x - 14} ${y + 3}Q${x - 7} ${y - 10} ${x} ${y + 1}T${x + 14} ${y - 2}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" opacity="${o}"/>`;
    const pinta = (cau = -1) => { const n = F[0].length, w = 400 / n, X = i => w * (i + 0.5), fet = [];
      for (let r = 0; r < J.ronda; r++) for (const f of L[r]) fet.push([f, col[r % 3]]); for (let r = 0; r < fila; r++) fet.push([F[r], col[J.ronda % 3]]);
      const roba = fet.slice(-4).map(([f, c], i, A) => { const y = 250 - (A.length - i) * 32; return Array.from({ length: 12 }, (_, j) => punt(17 + j * 33.3, y, f[j % f.length], c)).join(""); }).join("");
      J.cos.innerHTML = `<svg class="mj-tauler mj-llana" viewBox="0 0 400 320" aria-hidden="true"><rect width="400" height="320" rx="18" fill="#3a241c"/>${roba}<path d="M6 262H394" stroke="#c9a87a" stroke-width="7" stroke-linecap="round"/><circle cx="394" cy="262" r="9" fill="#e8604a"/>
        ${[...F[fila]].map((c, i) => i < k ? punt(X(i), 288, c, col[J.ronda % 3]) : vist || i <= cau ? `<g class="${vist ? "" : "mj-torna"}">${punt(X(i), 288, c, "#fff4e0", 0.75)}</g>` : `<circle cx="${X(i)}" cy="288" r="${i === k ? 9 : 6}" fill="${i === k ? "#ffd27a" : "#6a4a3a"}"/>`).join("")}</svg>
        <div class="mj-ops">${vist ? '<button data-punt="ja">Ja me\'l sé</button>' : '<button data-punt="D"><svg viewBox="-20 -18 40 36" aria-hidden="true">' + punt(0, 0, "D", "#2a1c00") + '</svg>Dret</button><button data-punt="R"><svg viewBox="-20 -18 40 36" aria-hidden="true">' + punt(0, 0, "R", "#2a1c00") + "</svg>Revés</button>"}</div>`;
      if (!J.feta) J.cos.querySelector("button")?.focus({ preventScroll: true }); };
    const llig = () => [...F[fila]].map(c => c === "D" ? "dret" : "revés").join(", ");
    const mostra = () => { vist = true; k = 0; J.diu(`La passada: ${llig()}.`); pinta(); };
    J.cos.onclick = ev => { const b = ev.target.closest("[data-punt]")?.dataset.punt; if (!b || J.feta) return;
      if (b === "ja") { vist = false; J.diu(["Un, dos…", "Va, va, que jo compte.", "No em mires a mi, mira la llana."][Math.floor(Math.random() * 3)]); return pinta(); }
      if (F[fila][k] === b) { k++; if (k < F[fila].length) return pinta(); fila++; if (fila < F.length) return mostra(); fila = F.length - 1; pinta(); J.guanya(dits[J.ronda]); return; }
      const cau = k; k = Math.max(0, k - 2); J.diu("Ui, n'ha caigut un. Pas enrere i avant."); pinta(cau); clearTimeout(t); t = setTimeout(() => { if (tdMini === J && !vist && !J.feta) pinta(); }, 1400); };
    J.net = () => clearTimeout(t); mostra();
  } };
