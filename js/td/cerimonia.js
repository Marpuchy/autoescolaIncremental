// ===== ESTUDI: CERIMÒNIES · com es munta una mítica quan t'ix i una Matrícula quan la fusiones (23/12, ho va demanar Marc) =====
// Sense focs artificials: es veu la silueta i les peces de la criatura arriben d'una en una, de baix a dalt, cada una pel seu costat, i
// encaixen al seu lloc. Les peces es calculen soles a partir de qualsevol dibuix (tdPeces). Darrere, molt fluix, el cel del seu planeta.
// tdMunta la fan servir la invocació (tdsNext) i la fusió (tdForgeAnim), a lobby.js. Tot amb transform i opacity. Estils: td/19-cerimonia.css
const TD_CERE = {
  terra: { c: ["#ffd86a", "#ff5ab0", "#9d8bff"], bit: i => ["✦", "λ", "ᚠ", "∑", "❀", "Ω", "ᛉ", "{ }"][i % 8], n: 10 },
  abisme: { c: ["#4ad8ff", "#a98bff", "#5ff0ff"], bit: () => "", n: 12 },
  metropoli: { c: ["#ff4ad8", "#4af0ff", "#ffe14a"], bit: () => "", n: 10 },
  glacera: { c: ["#4dffb0", "#a78bff", "#dff8ff"], bit: i => i % 3 ? "" : "❄", n: 16 },
};
// el fons de cada planeta, a pantalla completa
function tdCereSky(pl, C) {
  const f = v => v.toFixed(0);
  if (pl === "abisme") return Array.from({ length: 6 }, (_, i) => `<path class="ce-raig" style="--i:${i}" d="M${180 + i * 250} -40 L${60 + i * 250} 940 H${240 + i * 270} L${250 + i * 250} -40 Z" fill="${C[i % 2 * 2]}" opacity="0.16"/>`).join("");
  if (pl === "metropoli") return Array.from({ length: 22 }, (_, i) => { const h = 150 + (i * 97) % 330, x = i * 74 - 10; return `<g class="ce-torre" style="--i:${i % 7}"><path d="M${x} 900 V${900 - h} H${x + 60} V900" fill="#0a0716" stroke="${C[i % 2]}" stroke-width="2.5"/>${Array.from({ length: 5 }, (_, k) => `<path d="M${x + 12} ${930 - h + k * 34} h${(i + k) % 3 ? 36 : 14}" stroke="${C[(i + k) % 3]}" stroke-width="6" opacity="${(i * k) % 3 ? 0.55 : 0.15}"/>`).join("")}</g>`; }).join("");
  if (pl === "glacera") return Array.from({ length: 9 }, (_, i) => { const x = i * 200 - 60, h = 420 + (i * 71) % 180; return `<path class="ce-aurora" style="--i:${i}" d="M${x} -40 C${x + 60} ${f(h * 0.3)} ${x - 50} ${f(h * 0.6)} ${x + 10} ${h} L${x + 190} ${h - 60} C${x + 130} ${f(h * 0.55)} ${x + 250} ${f(h * 0.3)} ${x + 190} -40 Z" fill="${C[i % 2]}" opacity="${0.2 + i % 3 * 0.07}"/>`; }).join("") + `<path d="M-20 900 L180 640 L330 780 L560 560 L790 800 L1010 610 L1220 790 L1430 600 L1640 900 Z" fill="#0a2036"/><path d="M180 640 L240 700 L200 716 L150 690 Z M560 560 L640 640 L580 668 L510 616 Z M1010 610 L1080 672 L1020 690 L960 660 Z M1430 600 L1500 684 L1440 690 L1380 660 Z" fill="#cfeaf6"/>`;
  return `<g class="ce-roda">${Array.from({ length: 24 }, (_, i) => { const a = i / 24 * 6.283; return `<path d="M${f(800 + Math.cos(a) * 250)} ${f(400 + Math.sin(a) * 250)} L${f(800 + Math.cos(a) * 1100)} ${f(400 + Math.sin(a) * 1100)}" stroke="${C[i % 3]}" stroke-width="${i % 3 ? 2 : 7}" opacity="0.28"/>`; }).join("")}${[300, 420, 560].map((r, i) => `<circle cx="800" cy="400" r="${r}" fill="none" stroke="${C[i]}" stroke-width="3" stroke-dasharray="${[40, 8, 90][i]} ${[20, 22, 30][i]}" opacity="0.35"/>`).join("")}</g>`;
}
function tdCereSkyAdd(host, before, id) {
  tdCereEnd(host); const pl = tdPlanetOf(tdModeOf(id)), T = TD_CERE[pl] || TD_CERE.terra, d = document.createElement("div");
  d.className = `ce ce-${pl}`; d.setAttribute("aria-hidden", "true");
  d.innerHTML = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${tdCereSky(pl, T.c)}</svg><div class="ce-bits">${Array.from({ length: T.n }, (_, i) => `<i style="left:${(i * 61.8) % 100}%;--d:${-(i * 1.37 % 8).toFixed(2)}s;--t:${7 + i * 0.83 % 5}s;--s:${0.6 + i * 0.37 % 0.8};--k:${T.c[i % 3]};--w:${i * 17 % 50 - 25}px">${T.bit(i)}</i>`).join("")}</div>`;
  host.insertBefore(d, before);
}
const tdCereEnd = host => host.querySelectorAll(":scope > .ce").forEach(n => n.remove());

// ---- les peces d'un dibuix: entre min i max trossos que s'entenen (una pota, el cap, un braç), no cada ratlla per separat.
// Es partixen els grups més grans i s'ajunten els veïns que ocupen el mateix lloc (el contorn amb el farciment, els detalls amb el cos)
function tdPeces(root, max = 12, min = 7) {
  const skip = n => ["defs", "title", "clipPath", "style"].includes(n.tagName) || n.matches?.(".mu-u"), // (.mu-u: les que cerimonia-totes.js mou a banda)
    kids = n => [...n.children].filter(c => !skip(c));
  const box = L => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const n of L) { const b = n.getBoundingClientRect(); if (!b.width && !b.height) continue; x0 = Math.min(x0, b.left); y0 = Math.min(y0, b.top); x1 = Math.max(x1, b.right); y1 = Math.max(y1, b.bottom); } return { x0, y0, x1, y1, a: Math.max(0, x1 - x0) * Math.max(0, y1 - y0) }; };
  const see = n => { const b = n.getBoundingClientRect(); return (b.width > 0.5 || b.height > 0.5) && getComputedStyle(n).opacity !== "0"; };
  const hold = n => n.hasAttribute("clip-path") || n.hasAttribute("mask") || n.matches(".core, .ulls");
  let P = kids(root).filter(see).map(n => ({ L: [n], ...box([n]) }));
  // partir: mentre n'hi haja poques, el grup més gran que es puga obrir
  const dins = n => n.tagName === "g" && kids(n).filter(see).length === 1 && kids(n).filter(see)[0].tagName === "g", uns = n => !!n.querySelector?.(".mu-u");
  const open = p => p.L.length === 1 && p.L[0].tagName === "g" && !hold(p.L[0]) && (kids(p.L[0]).filter(see).length > 1 || dins(p.L[0]) || (uns(p.L[0]) && kids(p.L[0]).some(see))) && !(kids(p.L[0]).length === 3 && kids(p.L[0]).every(c => c.tagName === "path" && c.getAttribute("d") === p.L[0].firstElementChild.getAttribute("d")));
  for (let guard = 0; guard < 60; guard++) { const O = P.filter(open).sort((a, b) => b.a - a.a), c = O.find(p => uns(p.L[0])) || O[0]; if (!c || (!uns(c.L[0]) && P.length >= min && c.a < 0.3 * box([root]).a)) break; if (P.length > 80) break; P.splice(P.indexOf(c), 1, ...kids(c.L[0]).filter(see).map(n => ({ L: [n], ...box([n]) }))); }
  // ajuntar: sempre veïns del mateix grup (l'orde de pintar no canvia), els que menys lloc nou ocupen
  const waste = (a, b) => { const u = box([...a.L, ...b.L]); return (u.a - Math.max(a.a, b.a)) / (u.a + 1); };
  for (;;) { let best = null, bw = P.length > max ? 1e9 : 0.04; for (let i = 0; i < P.length - 1; i++) { if (P[i].L[0].parentNode !== P[i + 1].L[0].parentNode) continue; { let n = P[i].L.at(-1).nextElementSibling, tall = false; while (n && n !== P[i + 1].L[0]) { if (n.matches(".mu-u")) tall = true; n = n.nextElementSibling; } if (tall) continue; } const w = waste(P[i], P[i + 1]) * (P.length > max ? Math.sqrt(P[i].a + P[i + 1].a) + 1 : 1); if (w < bw) { bw = w; best = i; } }
    if (best == null || P.length <= 3 || (P.length <= min && P.length <= max)) break; const L = [...P[best].L, ...P[best + 1].L]; P.splice(best, 2, { L, ...box(L) }); }
  return P.map(p => { const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); p.L[0].parentNode.insertBefore(g, p.L[0]); let n = p.L[0]; const last = p.L[p.L.length - 1]; while (n) { const nx = n === last ? null : n.nextSibling; g.append(n); n = nx; }
    return { g, x: (p.x0 + p.x1) / 2, y: (p.y0 + p.y1) / 2, y1: p.y1, a: p.a, late: p.L.some(m => m.matches?.(".core, .ulls, .pct")), rune: p.L[0].matches?.(".rune") }; });
}
// munta el dibuix de `root` (dins de `svg`): torna quant tarda (ms). done: en acabar, amb el dibuix com estava. step: entre peça i peça
function tdMunta(svg, root, { done, wait = 550, step = 300, fly = 620 } = {}) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { done?.(); return 250; }
  const html = root.innerHTML, all = svg.getBoundingClientRect(), S = Math.min(all.width, all.height, root.getBoundingClientRect().height * 1.4), ghost = root.cloneNode(true);
  ghost.classList.add("mu-ombra"); root.parentNode.insertBefore(ghost, root); root.classList.add("mu-peces"); ghost.classList.add("mu-peces");
  const P = tdPeces(root), R = root.getBoundingClientRect(), cx = R.left + R.width / 2, cy = R.top + R.height / 2;
  P.sort((a, b) => !!b.rune - !!a.rune || !!a.late - !!b.late || b.y1 - a.y1 || b.a - a.a); // de baix a dalt; els ulls i el nucli, al final
  if (P.length > 10) step *= 10 / P.length;
  P.forEach((p, i) => {
    const m = p.g.parentNode.getScreenCTM().inverse(); let vx = p.x - cx, vy = (p.y - cy) * 0.8 - R.height * 0.12, l = Math.hypot(vx, vy); if (l < R.width * 0.08) { vx = i % 2 ? -1 : 1; vy = -0.9; l = 1.35; }
    const loc = k => { const X = vx / l * S * k, Y = vy / l * S * k; return `translate(${(m.a * X + m.c * Y).toFixed(1)}px, ${(m.b * X + m.d * Y).toFixed(1)}px)`; }, r = (vx > 0 ? 1 : -1) * 14;
    p.g.style.transformBox = "fill-box"; p.g.style.transformOrigin = "center";
    // apareix al costat (es veu què és), agafa un poc d'impuls, entra i encaixa
    p.g.animate(p.rune ? [{ opacity: 0, transform: "scale(0.3)" }, { opacity: 1, transform: "scale(1)" }] : [{ opacity: 0, transform: `${loc(0.58)} rotate(${r}deg)` }, { opacity: 1, transform: `${loc(0.52)} rotate(${r}deg)`, offset: 0.24, easing: "ease-in-out" }, { opacity: 1, transform: `${loc(0.55)} rotate(${r * 1.15}deg)`, offset: 0.42, easing: "cubic-bezier(0.5, 0, 0.7, 0.6)" },
      { opacity: 1, transform: `${loc(-0.012)} rotate(0) scale(1.03)`, offset: 0.84, easing: "ease-out" }, { opacity: 1, transform: "none" }], { duration: fly, delay: wait + i * step, fill: "both" });
    // l'encaix: tot el que ja hi ha rep el colpet
    if (i) setTimeout(() => { if (root.isConnected && root.classList.contains("mu-peces")) svg.animate([{ transform: "none" }, { transform: `translate(${(-vx / l * 2.5).toFixed(1)}px, ${(-vy / l * 2.5).toFixed(1)}px)` }, { transform: "none" }], { duration: 130 }); }, wait + i * step + fly * 0.84);
  });
  const T = wait + (P.length - 1) * step + fly + 120;
  const end = () => { if (!root.classList.contains("mu-peces")) return; root.classList.remove("mu-peces"); root.innerHTML = html; ghost.remove(); done?.(); }; // (torna el dibuix com era: les seues animacions i el CSS)
  svg.tdMuntaEnd = end; setTimeout(() => { if (root.isConnected) end(); }, T);
  return T;
}
// en acabar, la criatura fa el gest de la seua habilitat (si no en té cap, el d'atacar)
const TD_CERE_GEST = { mamut: "alca", ieti: "crida", aurora: "tempesta", oracle: "veu", esperit: "colpeja", osblanc: "alca", llavors: "obri" };
function tdCereGest(node, id, wait = 250) { setTimeout(() => { if (!node?.isConnected) return; const g = TD_CERE_GEST[id] || "fire"; node.classList.add(g); setTimeout(() => node.classList.remove(g), 1300); }, wait); }

// ---- les que es munten a la seua manera (Marc, 23/12: cada una, segons el que és). Les altres, per peces (tdMunta).
// Cada una rep el svg i el grup amb el dibuix i torna quant tarda; en acabar, tdMiticStart ho deixa tot com estava
const tdMuG = (svg, html, before = null) => { const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.innerHTML = html; svg.insertBefore(g, before); return g; };
const TD_MUNTES = {
  // el Mamut: congelat dins d'un bloc de gel que es desfà a trossos, de dalt a baix, fins que es queda lliure
  mamut(svg, g) {
    const X = [-6, 22, 50, 76, 100, 122], Y = [-10, 16, 42, 68, 92, 110], pt = (i, j) => { const e = i > 0 && i < 5, d = j > 0 && j < 5; return [X[i] + (e ? ((i * 7 + j * 5) % 9) - 4 : 0), Y[j] + (d ? ((i * 5 + j * 3) % 9) - 4 : 0)]; }, T = [];
    for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const q = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)]; if (!((i === 0 || i === 4) && j === 0)) T.push([q, i, j]); }
    const ice = tdMuG(svg, T.map(([q, i, j]) => `<g><path d="M${q.map(p => p.join(" ")).join(" L")} Z" fill="${["#8fd4ec", "#a8e0f4", "#7cc6e2"][(i + j * 2) % 3]}" fill-opacity="0.8" stroke="#eafaff" stroke-width="1.4" stroke-linejoin="round"/><path d="M${q[0][0] + 5} ${q[0][1] + 13} L${q[0][0] + 13} ${q[0][1] + 5}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/></g>`).join(""));
    svg.animate([{ opacity: 0, transform: "translateY(-30px)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: "ease-out", fill: "backwards" });
    [...ice.children].forEach((n, k) => { const [, i, j] = T[k], at = 1300 + j * 520 + ((i * 3 + j) % 5) * 95, s = i < 2 ? -1 : i > 2 ? 1 : (j % 2 ? 1 : -1);
      n.style.transformBox = "fill-box"; n.style.transformOrigin = "center";
      n.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${s * 2}px, -2px) rotate(${s * 4}deg)`, opacity: 1, offset: 0.25, easing: "ease-in" }, { transform: `translate(${s * (14 + i % 3 * 5)}px, ${118 - Y[j]}px) rotate(${s * 70}deg) scale(0.75)`, opacity: 1, offset: 0.85 }, { transform: `translate(${s * (15 + i % 3 * 5)}px, ${118 - Y[j]}px) rotate(${s * 70}deg) scale(0.4, 0.15)`, opacity: 0 }], { duration: 850, delay: at, fill: "both" }); });
    g.style.transformBox = "fill-box"; g.style.transformOrigin = "50% 100%"; // i s'espolsa
    g.animate([0, -3, 3, -2.4, 1.6, 0].map(r => ({ transform: `rotate(${r}deg)` })), { duration: 620, delay: 4500 });
    return 5250;
  },
  // l'Ieti: comença pel més menut de dins, i la vista s'allunya: el que semblava ell era la panxa d'un altre, que era la panxa d'un altre
  ieti(svg, g) {
    const k = 0.37, C = [60, 66], A = (x, y) => [60 + (x - 60) * k, 88.4 + (y - 104) * k], c1 = A(...C), c2 = A(...A(...C)); // on cau el centre, un i dos nivells més endins
    const id = "mu-ieti", clip = tdMuG(svg, `<clipPath id="${id}"><rect x="-6" y="-10" width="132" height="124" rx="26"/></clipPath>`, svg.firstChild), w = tdMuG(svg, "", g); w.setAttribute("clip-path", `url(#${id})`); w.append(g);
    const at = ([x, y], z) => `translate(${C[0]}px, ${C[1]}px) scale(${z.toFixed(4)}) translate(${(-x).toFixed(3)}px, ${(-y).toFixed(3)}px)`;
    g.style.transformBox = "view-box"; g.style.transformOrigin = "0 0";
    const z2 = 1 / (k * k), z1 = 1 / k, E = "cubic-bezier(0.6, 0, 0.3, 1)";
    g.animate([{ transform: at(c2, z2), opacity: 0 }, { transform: at(c2, z2), opacity: 1, offset: 0.1 }, { transform: at(c2, z2), offset: 0.28, easing: E }, { transform: at(c1, z1), offset: 0.52 }, { transform: at(c1, z1), offset: 0.68, easing: E }, { transform: at(C, 1), offset: 0.95 }, { transform: at(C, 1) }], { duration: 4600, fill: "both" });
    return 4700;
  },
  // el Banc de llavors: cau una llavor, brota, i del brot va creixent la muntanya, la volta i, al final, s'obri la porta
  llavors(svg, g) {
    const A = TD_ART.llavors, terra = [60, 106], P = tdPeces(g, 9, 6).sort((a, b) => b.y1 - a.y1 || b.a - a.a);
    P.forEach((p, i) => { p.g.style.transformBox = "fill-box"; p.g.style.transformOrigin = "50% 100%"; p.g.animate([{ transform: "scale(0.2, 0)", opacity: 0 }, { transform: "scale(0.6, 0.4)", opacity: 1, offset: 0.3 }, { transform: "scale(0.97, 1.06)", opacity: 1, offset: 0.8 }, { transform: "none", opacity: 1 }], { duration: 760, delay: 2100 + i * 330, easing: "ease-out", fill: "both" }); });
    const brot = tdMuG(svg, `<g transform="translate(${terra.join(" ")}) scale(1.7)"><g>${A.brot}</g></g>`), b = brot.firstChild.firstChild, ll = tdMuG(svg, `<g>${A.projs[2]}</g>`), l = ll.firstChild;
    b.style.transformOrigin = "0 0"; b.animate([{ transform: "scale(0)" }, { transform: "scale(0.35, 0.6)", offset: 0.25 }, { transform: "scale(1)", offset: 0.6 }, { transform: "scale(1)", opacity: 1, offset: 0.8 }, { transform: "scale(0.7)", opacity: 0 }], { duration: 2300, delay: 1000, fill: "both" });
    l.animate([{ transform: "translate(60px, -20px) rotate(-40deg)", opacity: 0 }, { transform: "translate(60px, 0) rotate(-20deg)", opacity: 1, offset: 0.15, easing: "ease-in" }, { transform: "translate(60px, 98px) rotate(8deg)", opacity: 1, offset: 0.7, easing: "ease-out" }, { transform: "translate(60px, 93px) rotate(0)", opacity: 1, offset: 0.8 }, { transform: "translate(60px, 104px) scale(0.7, 0.3)", opacity: 0 }], { duration: 1300, fill: "both" });
    return 2100 + (P.length - 1) * 330 + 900;
  },
  // el Generador d'aurora: la bola es posa a girar, es tanca la campana i, dalt, s'encén l'aurora
  aurora(svg, g) {
    const q = c => [...g.querySelectorAll(c)];
    tdMuA(g.querySelector(".peu"), 60, 106, [{ transform: "translateY(26px) scale(0.6)", opacity: 0 }, { transform: "translateY(-2px)", opacity: 1, offset: 0.75 }, { transform: "none", opacity: 1 }], 200, 700);
    tdMuA(g.querySelector(".esf"), 60, 64, [{ transform: "translateY(-90px)", opacity: 0 }, { transform: "translateY(-60px)", opacity: 1, offset: 0.15, easing: "ease-in" }, { transform: "translateY(3px)", offset: 0.5 }, { transform: "translateY(-2px)", offset: 0.6 }, { transform: "none" }], 900, 900);
    tdMuA(g.querySelector(".esf"), 60, 64, [{ transform: "rotate(0)" }, { transform: "rotate(1440deg)" }], 1900, 3400, "cubic-bezier(0.5, 0, 0.3, 1)", "none");
    q(".vid").forEach(n => tdMuA(n, 60, 60, [{ transform: "translateY(-120px)", opacity: 0 }, { transform: "translateY(-96px)", opacity: 1, offset: 0.2, easing: "ease-in-out" }, { transform: "translateY(2px)", opacity: 1, offset: 0.86 }, { transform: "none", opacity: 1 }], 2300, 1200));
    tdMuA(g.querySelector(".camp"), 60, 64, [{ transform: "scale(0.4, 1)", opacity: 0 }, { transform: "none", opacity: 1 }], 3500, 600);
    q(".cort").forEach((n, i) => { n.style.transformBox = "fill-box"; n.style.transformOrigin = "50% 100%"; n.animate([{ transform: "scaleY(0)", opacity: 0 }, { transform: "scaleY(1.12)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }], { duration: 750, delay: 3950 + [1, 3, 0, 2][i] * 260, easing: "ease-out", fill: "both" }); });
    return 5600;
  },
  // l'Oracle: les tres runes dibuixen el prisma en l'aire, cada una un tros; després s'ompli i ix el tant per cent
  oracle(svg, g) {
    const pr = g.querySelector(".prisma"), R = g.querySelector(".runes"), J = TD_ART.oracle.projs, home = [[17, 40], [103, 36], [102, 72]];
    const via = [[[60, 4], [34, 24], [34, 62]], [[34, 62], [60, 86], [86, 62]], [[86, 62], [86, 24], [60, 4]]], via2 = [[[34, 24], [60, 34]], [[60, 34], [60, 86]], [[86, 24], [60, 34]]];
    [...g.children].forEach(n => { if (n !== pr && n !== R) tdMuA(n, 60, 106, [{ transform: "translateY(22px) scale(0.7)", opacity: 0 }, { transform: "none", opacity: 1 }], 200, 600); });
    tdMuA(R, 60, 60, [{ opacity: 0 }, { opacity: 0, offset: 0.99 }, { opacity: 1 }], 0, 5000);
    const L = tdMuG(svg, [...via, ...via2].map(v => `<path pathLength="1" d="M${v.map(p => p.join(" ")).join(" L")}" fill="none" stroke="#dff8ff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1"/>`).join(""));
    [...L.children].forEach((n, i) => { const at = i < 3 ? 1300 : 2700; n.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: i < 3 ? 1100 : 700, delay: at, fill: "both" }); n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1, delay: at, fill: "both" }); });
    L.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: 3900, fill: "forwards" });
    const P = tdMuG(svg, J.map(h => `<g><g transform="scale(0.8)">${h}</g></g>`).join("")), to = ([x, y], r = 0) => `translate(${x}px, ${y}px) rotate(${r}deg)`, T = 5000;
    [...P.children].forEach((n, i) => { const [a, b, c] = via[i], [d, e] = via2[i], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), m = 1300 + 1100 * l1 / (l1 + l2), H = home[i];
      n.animate([{ transform: to([H[0] + (H[0] > 60 ? 40 : -40), H[1] - 20], -90), opacity: 0, offset: 0 }, { transform: to(H), opacity: 1, offset: 600 / T }, { transform: to(H), offset: 800 / T, easing: "ease-in-out" }, { transform: to(a), offset: 1300 / T }, { transform: to(b), offset: m / T }, { transform: to(c), offset: 2400 / T, easing: "ease-in-out" }, { transform: to(d), offset: 2700 / T }, { transform: to(e), offset: 3400 / T }, { transform: to(e), offset: 3650 / T, easing: "ease-in-out" }, { transform: to(H), opacity: 1, offset: 4300 / T }, { transform: to(H), opacity: 1, offset: 0.995 }, { transform: to(H), opacity: 0 }], { duration: T, fill: "both" }); });
    tdMuA(pr, 60, 45, [{ opacity: 0 }, { opacity: 1 }], 3500, 800);
    const pc = g.querySelector(".pct"); tdMuA(pc, 60, 55, [{ transform: "scale(0.2)", opacity: 0 }, { transform: "scale(1.25)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }], 4300, 500);
    return 5100;
  },
  // l'Esperit: la ventisca s'arremolina, cada vegada més apretada, i va prenent forma: el cos, els punys i, al final, el cristall
  esperit(svg, g) {
    const V = tdMuG(svg, Array.from({ length: 4 }, (_, k) => `<g>${Array.from({ length: 11 }, (_, i) => { const a = i * 0.571 + k * 0.4, r = 30 + (i * 7 + k * 13) % 34, x = Math.cos(a) * r, y = Math.sin(a) * r; return i % 4 === 0 ? `<path d="M${x.toFixed(1)} ${y.toFixed(1)} A${r} ${r} 0 0 1 ${(Math.cos(a + 1.3) * r).toFixed(1)} ${(Math.sin(a + 1.3) * r).toFixed(1)}" fill="none" stroke="${k % 2 ? "#fff" : "#a8ecff"}" stroke-width="${2.6 - k * 0.3}" stroke-linecap="round" opacity="0.8"/>` : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${1.2 + (i + k) % 3 * 0.8}" fill="#fff"/>`; }).join("")}</g>`).join(""));
    [...V.children].forEach((n, k) => { const y = 24 + k * 23; n.animate([{ transform: `translate(60px, ${y}px) scale(2.1, 0.9) rotate(0)`, opacity: 0 }, { transform: `translate(60px, ${y}px) scale(1.7, 0.7) rotate(${300 + k * 60}deg)`, opacity: 1, offset: 0.25 }, { transform: `translate(60px, ${y}px) scale(0.95, 0.42) rotate(${1000 + k * 80}deg)`, opacity: 1, offset: 0.68 }, { transform: `translate(60px, ${y}px) scale(0.35, 0.18) rotate(${1500 + k * 90}deg)`, opacity: 0 }], { duration: 3900, delay: k * 90, easing: "linear", fill: "both" }); });
    const q = c => g.querySelector(c), J = [...g.children].filter(n => !n.matches(".esp, .cor, .puny, .esps, .torb")); J.forEach(n => tdMuA(n, 60, 106, [{ opacity: 0 }, { opacity: 1 }], 1200, 700));
    tdMuA(q(".torb"), 60, 98, [{ transform: "scale(1.9, 0.6)", opacity: 0 }, { transform: "none", opacity: 1 }], 1500, 900);
    tdMuA(q(".esp"), 60, 92, [{ transform: "scale(0.35, 0.2) skewX(24deg)", opacity: 0 }, { transform: "scale(0.7, 0.62) skewX(-16deg)", opacity: 0.45, offset: 0.4 }, { transform: "scale(0.98, 1.05) skewX(5deg)", opacity: 0.95, offset: 0.8 }, { transform: "none", opacity: 1 }], 1700, 1900);
    g.querySelectorAll(".puny").forEach((n, i) => tdMuA(n, i ? 108 : 12, 72, [{ transform: `translateX(${i ? -48 : 48}px) scale(0.2) rotate(${i ? -160 : 160}deg)`, opacity: 0 }, { transform: `translateX(${i ? 7 : -7}px) scale(1.06)`, opacity: 1, offset: 0.75 }, { transform: "none", opacity: 1 }], 3300 + i * 250, 700));
    tdMuA(q(".esps"), 60, 40, [{ transform: "scale(0.3) rotate(-90deg)", opacity: 0 }, { transform: "none", opacity: 1 }], 3900, 650);
    tdMuA(q(".cor"), 60, 34, [{ transform: "scale(0)", opacity: 0 }, { transform: "scale(1.35)", opacity: 1, offset: 0.6 }, { transform: "none", opacity: 1 }], 4500, 650);
    g.querySelectorAll(".neu").forEach((n, i) => tdMuA(n, 60, 20, [{ transform: "translateY(-26px)", opacity: 0 }, { transform: "none", opacity: 1 }], 4750 + i * 170, 420));
    return 5650;
  },
  // el Globus sonda: arriba desinflat a terra, s'unfla a colps d'aire i s'eleva
  globus(svg, g) {
    const pu = g.querySelector(".puja"), bal = g.querySelector(".bal"), fora = [...pu.children].filter(n => n !== bal && !n.matches(".pc")), cx = g.querySelector(".pc");
    [...g.children].forEach(n => { if (n !== pu) tdMuA(n, 60, 107, [{ opacity: 0 }, { opacity: 1 }], 100, 500); });
    tdMuA(cx, 60, 96, [{ transform: "translate(46px, 0) rotate(40deg)", opacity: 0 }, { transform: "translate(0, 0) rotate(0)", opacity: 1 }], 250, 600);
    const Z = [[0.42, 0.1], [0.5, 0.2], [0.58, 0.36], [0.68, 0.54], [0.8, 0.72], [0.92, 0.88], [1, 1]], y0 = 34, F = [{ transform: `translateY(${y0}px) scale(0.2, 0.05)`, opacity: 0, offset: 0 }], N = Z.length, D = 4300, a0 = 750;
    Z.forEach(([sx, sy], i) => { const t = (a0 + i * 400) / D, y = i < N - 1 ? y0 * (1 - i / (N - 1)) : 0, sq = i < N - 1; F.push({ transform: `translateY(${y.toFixed(1)}px) scale(${(sx * 1.07).toFixed(3)}, ${(sy * 1.07).toFixed(3)}) rotate(${sq ? (i % 2 ? 5 : -5) : 0}deg)`, opacity: 1, offset: t + 0.035, easing: "ease-out" }, { transform: `translateY(${y.toFixed(1)}px) scale(${sx}, ${sy}) rotate(${sq ? (i % 2 ? 3 : -3) : 0}deg)`, opacity: 1, offset: Math.min(0.99, t + 0.07) }); }); F.push({ transform: "none", opacity: 1, offset: 1 });
    tdMuA(bal, 60, 62, F, 0, D, "linear");
    fora.forEach(n => tdMuA(n, 60, 88, [{ transform: "scaleY(0)", opacity: 0 }, { transform: "none", opacity: 1 }], 2700, 700));
    tdMuA(pu, 60, 60, [{ transform: "translateY(9px)" }, { transform: "translateY(12px)", offset: 0.25, easing: "ease-in-out" }, { transform: "translateY(-16px)", offset: 0.8, easing: "ease-in-out" }, { transform: "none" }], 3500, 1700);
    return 5300;
  },
  // l'Ós: hi ha un munt de neu; el munt tremola, trau el cap i s'espolsa: era ell
  osblanc(svg, g) {
    const B = [[60, 90, 26], [34, 92, 22], [88, 92, 23], [48, 72, 23], [76, 70, 24], [60, 54, 20], [20, 98, 15], [104, 98, 15], [40, 56, 15], [82, 52, 14], [62, 104, 20], [30, 74, 17], [100, 76, 18], [88, 44, 18], [40, 44, 17], [62, 38, 18], [106, 92, 14], [12, 88, 13]];
    const M = tdMuG(svg, `<g>${B.map(([x, y, r], i) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${i % 3 === 1 ? "#d8ebf4" : "#f2fafd"}"/><path d="M${x - r * 0.6} ${y - r * 0.45} A${r * 0.75} ${r * 0.75} 0 0 1 ${x + r * 0.1} ${y - r * 0.74}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`).join("")}</g>`), W = M.firstChild, cap = g.querySelector(".cap");
    tdMuA(M, 60, 110, [{ transform: "translateY(-70px) scale(0.9, 1.1)", opacity: 0 }, { transform: "scale(1.08, 0.9)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }], 0, 650);
    const tremola = (at, k) => tdMuA(W, 60, 110, [0, -1, 1, -0.8, 0.8, 0].map(v => ({ transform: `rotate(${v * k}deg) translateX(${v * k * 0.4}px)` })), at, 480, "linear", "none"); tremola(1000, 2.5); tremola(1800, 4.5);
    tdMuA(g, 60, 110, [{ opacity: 0 }, { opacity: 0, offset: 0.99 }, { opacity: 1 }], 0, 3420);
    // el cap ix per dalt, mira i torna a baixar
    const C2 = tdMuG(svg, `<g>${cap.outerHTML}</g>`, M), c = C2.firstChild; tdMuA(cap, 46, 44, [{ opacity: 0 }, { opacity: 0, offset: 0.99 }, { opacity: 1 }], 0, 3700);
    c.animate([{ transform: "translate(18px, 34px)", opacity: 0 }, { transform: "translate(18px, 30px)", opacity: 1, offset: 0.05, easing: "ease-out" }, { transform: "translate(12px, -12px)", offset: 0.4 }, { transform: "translate(12px, -12px) rotate(-5deg)", offset: 0.62, easing: "ease-in-out" }, { transform: "none", opacity: 1, offset: 0.98 }, { transform: "none", opacity: 0 }], { duration: 1500, delay: 2250, fill: "both" });
    [...W.children].forEach((n, i) => { const [x, y] = B[i], s = x < 60 ? -1 : 1, o = 3500 + (110 - y) * 2 + i * 22; tdMuA(n, x, y, [{ transform: "none", opacity: 1 }, { transform: `translate(${s * (26 + i * 5 % 22)}px, ${-22 - i * 7 % 16}px) scale(0.72)`, opacity: 1, offset: 0.4, easing: "ease-in" }, { transform: `translate(${s * (52 + i * 9 % 34)}px, ${112 - y}px) scale(0.35, 0.2)`, opacity: 0 }], o, 850); });
    tdMuA(g, 66, 106, [0, -5, 5, -4, 4, -2.5, 2, 0].map(v => ({ transform: `rotate(${v}deg)` })), 3550, 950, "linear", "none");
    return 5200;
  },
};
// una animació amb el centre de gir en coordenades del dibuix (0-120)
// (si la peça ja porta un transform al dibuix, es mou un grup de fora: l'animació el substituiria)
function tdMuA(n, x, y, frames, delay, duration, easing = "ease-out", fill = "both") {
  if (n.hasAttribute("transform")) { if (!n.parentNode.matches(".mu-g")) { const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "mu-g"); n.replaceWith(g); g.append(n); } n = n.parentNode; }
  n.style.transformBox = "view-box"; n.style.transformOrigin = `${x}px ${y}px`; return n.animate(frames, { duration, delay, easing, fill });
}

// ---- la mítica (tdsNext i tdsShow, lobby.js). Torna quant tarda a muntar-se
function tdMiticStart(box, id) {
  const svg = box.querySelector(".tds-creature svg"); tdCereSkyAdd(box, box.querySelector(".tds-stage"), id);
  const html = svg.innerHTML, own = TD_MUNTES[id], calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm) return 300;
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); while (svg.firstChild) g.append(svg.firstChild); svg.append(g);
  if (!own) return tdMunta(svg, g, { wait: 750, done: () => { svg.innerHTML = html; } }) + 200;
  svg.classList.add("mu-peces"); const T = own(svg, g); setTimeout(() => { svg.classList.remove("mu-peces"); svg.innerHTML = html; }, T);
  return T + 150;
}
const tdMiticShow = (box, id) => tdCereGest(box.querySelector(".tds-creature svg"), id);
