// ===== ESTUDI: els minijocs de les missions dels 10 cors (26/12): el rellotge, les caixes, els papers, la seqüència i els jerseis =====
// Van amb el mateix marc que els primers (jocs-estacio.js: TD_MINI, J.cos, J.diu, J.guanya). Tampoc ací es perd res: si no ix, es torna a provar.

// ---------------------------------------------------------------- el rellotge (Tòfol): engranatges, però amb més eixos i peces que sobren
const TD_RELL = [
  { fi: [344, 70], eixos: [[46.4, 237.1], [122.7, 275.5], [204.7, 103.3], [183.6, 226.8], [162.4, 166.5], [240.7, 189.2], [47.1, 59.4], [256.3, 348.3], [266.2, 276.2], [268.4, 62]], peces: [1, 4, 1], gir: 1, sol: [0, 3, 2, 1, 2, 0, 0, 0, 0, 2] },
  { fi: [200, 64], eixos: [[323.9, 59.4], [103.1, 182.3], [216.3, 257.7], [323.1, 200], [127.1, 269.2], [67.9, 152.1], [119.9, 332.8], [263.8, 68.9], [275.7, 119.6], [266.4, 182.9]], peces: [3, 3, 1], gir: -1, sol: [0, 0, 3, 0, 2, 0, 1, 1, 1, 2] },
];
TD_MINI.rellotge = tdJocEngr(TD_RELL, "Per dins del rellotge", "Toca un eix per a posar-hi una roda. Torna a tocar per a canviar-la de mida. L'última roda ha de girar cap on diu la fletxa. En sobraran.", ["Això és la minutera. Ara, l'hora.", "Va! …Ja el pots parar, si vols. Però va."]);

// ---------------------------------------------------------------- les caixes (Ona): sonar, amb més roques
const TD_CAIXES = [{ n: 2, roques: 6, llavor: 5 }, { n: 2, roques: 7, llavor: 23 }];
TD_MINI.caixes = tdJocSonar(TD_CAIXES, "Les caixes que falten", "Toca l'aigua per a llançar un so. Si torna daurat, és una caixa: toca-la per a pujar-la. Si torna gris, és una roca.", ["Dues! En queden dues, més fondo!", "Les quatre! Amunt!"],
  p => `<path d="M0 -16V${(-p.y).toFixed(0)}" stroke="#e8d8b8" stroke-width="2.5"/><path d="M-17 -15H17V13H-17Z" fill="#b98a52" stroke="#3a2614" stroke-width="3"/><path d="M-17 -1H17" stroke="#3a2614" stroke-width="3"/><path d="M-5 -8h10v8h-10Z" fill="#f4ead4"/>`);

// ---------------------------------------------------------------- els papers (Ona): tornar a ajuntar un telegrama trencat. Toques un tros i un altre, i es canvien de lloc
const TD_PAPERS = [{ c: 3, f: 2, num: "1 de 5", text: ["ENCARA", "SOC ACÍ"], ordre: [4, 2, 0, 5, 1, 3] }, { c: 4, f: 3, num: "5 de 5", text: ["ENCARA EN", "FALTEN SETZE"], firma: 1, ordre: [6, 9, 3, 0, 11, 2, 8, 5, 1, 10, 4, 7] }];
TD_MINI.papers = { titol: "Els papers mullats", rondes: TD_PAPERS.length, ajuda: "Toca un tros i després un altre, i es canviaran de lloc. Quan el paper estiga sencer, es podrà llegir.",
  pinta(J) {
    const T = TD_PAPERS[J.ronda], w = 380 / T.c, h = 280 / T.f, N = T.c * T.f, S = [...T.ordre]; let tria = -1; J.S = S; // S[lloc] = tros
    const q = cmRnd(41 + J.ronda), dent = {}, pt = (x, y, k) => dent[k] ||= [x + (q() - 0.5) * 11, y + (q() - 0.5) * 11];
    // les vores són esgarrades: cada costat té quatre punts moguts, i són els mateixos per als dos trossos que s'hi toquen
    const vora = i => { const a = i % T.c, b = Math.floor(i / T.c), P = [], cost = (x0, y0, x1, y1, k, rev, fix) => { const L = [0, 1, 2, 3, 4].map(n => { const x = x0 + (x1 - x0) * n / 4, y = y0 + (y1 - y0) * n / 4; return fix || !n || n === 4 ? [x, y] : pt(x, y, k + n); }); P.push(...(rev ? L.reverse() : L)); };
      cost(a * w, b * h, (a + 1) * w, b * h, `h${a}.${b}.`, false, !b); cost((a + 1) * w, b * h, (a + 1) * w, (b + 1) * h, `v${a + 1}.${b}.`, false, a === T.c - 1); cost(a * w, (b + 1) * h, (a + 1) * w, (b + 1) * h, `h${a}.${b + 1}.`, true, b === T.f - 1); cost(a * w, b * h, a * w, (b + 1) * h, `v${a}.${b}.`, true, !a);
      return `M${P.map(p => p.map(v => v.toFixed(1)).join(" ")).join("L")}Z`; };
    const V = Array.from({ length: N }, (_, i) => vora(i));
    const paper = `<rect width="380" height="280" fill="#efe0bd"/><path d="M0 0H380V54H0Z" fill="#7a8ad8"/><text x="18" y="37" font-size="25" font-weight="900" fill="#fff" letter-spacing="3">TELEGRAMA</text><path d="M306 246V160L322 140L338 160V246Z" fill="none" stroke="#5a4a9a" stroke-width="5" stroke-linejoin="round"/><path d="M322 140V118M306 184H338M306 212H338" stroke="#5a4a9a" stroke-width="5"/><circle cx="322" cy="192" r="50" fill="none" stroke="#5a4a9a" stroke-width="4" stroke-dasharray="9 6"/>
      ${T.text.map((t, i) => `<text x="18" y="${106 + i * 40}" font-size="${T.c > 3 ? 31 : 36}" font-weight="900" fill="#2a2038" font-family="ui-monospace, monospace">${t}</text>`).join("")}<path d="M18 170H250" stroke="#b8a47c" stroke-width="4" stroke-dasharray="14 8"/><text x="18" y="252" font-size="26" font-weight="800" fill="#8a4a3a">${T.num}</text>${T.firma ? '<text x="170" y="256" font-size="62" font-style="italic" font-weight="700" fill="#2a3a9a" font-family="cursive, serif">B</text>' : ""}<path d="M150 60Q190 130 130 200T160 280" stroke="#8fb8c8" stroke-width="26" fill="none" opacity="0.28"/>`;
    const pinta = () => { const ok = S.every((t, i) => t === i);
      J.cos.innerHTML = `<svg class="mj-tauler" viewBox="0 0 400 300" role="group" aria-label="El paper"><rect width="400" height="300" rx="18" fill="#123038"/><g transform="translate(10 10)">${V.map((d, i) => `<clipPath id="mjp${i}"><path d="${d}"/></clipPath>`).join("")}
        ${S.map((t, l) => `<g class="mj-tros${tria === l ? " tria" : ""}" data-tros="${l}" tabindex="0" role="button" aria-pressed="${tria === l}" aria-label="Lloc ${l + 1}, tros ${t + 1}" transform="translate(${((l % T.c) - (t % T.c)) * w} ${(Math.floor(l / T.c) - Math.floor(t / T.c)) * h})"><g clip-path="url(#mjp${t})">${paper}</g>${ok ? "" : `<path class="mj-vora" d="${V[t]}"/>`}</g>`).join("")}</g></svg>`;
      if (ok) J.guanya(["«Encara soc ací.»", "«Encara en falten setze.» I una B."][J.ronda]); };
    const toca = l => { if (J.feta) return; if (tria < 0) tria = l; else { [S[tria], S[l]] = [S[l], S[tria]]; tria = -1; } pinta(); J.cos.querySelector(`[data-tros="${l}"]`)?.focus({ preventScroll: true }); };
    J.cos.onclick = ev => { const e = ev.target.closest("[data-tros]"); if (e) toca(+e.dataset.tros); };
    J.cos.onkeydown = ev => { const e = ev.target.closest?.("[data-tros]"); if (e && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); toca(+e.dataset.tros); } };
    pinta();
  } };

// ---------------------------------------------------------------- la seqüència (Set): repetir les llums i els sons, i cada vegada n'hi ha una més
// cada llum té color, forma i to, per a poder-la recordar com es vulga. El so ix només ací i es pot llevar
const TD_SEQ = [[2, 4], [3, 5], [4, 6]], TD_SEQ_BIEL = [["…dotze, tretze…", "…trenta, trenta-u…", "…quaranta…"], ["…cinquanta-dos…", "…seixanta…", "…setanta-u…"], ["…huitanta…", "…huitanta-tres…", "…huitanta-quatre…"]];
const TD_SEQ_L = [["#ff6a7a", 262, "M-20 -20H20V20H-20Z", "quadrat"], ["#ffd23f", 330, "M0 -25L24 19H-24Z", "triangle"], ["#7dffb0", 392, "M0 -27L27 0L0 27L-27 0Z", "rombe"], ["#7ff6ff", 494, "M-23 0A23 23 0 1 0 23 0A23 23 0 1 0 -23 0Z", "cercle"], ["#b8a0ff", 587, "M-8 -25H8V-8H25V8H8V25H-8V8H-25V-8H-8Z", "creu"], ["#ff9ae0", 698, "M0 -26L7 -8L26 -8L11 4L17 23L0 12L-17 23L-11 4L-26 -8L-7 -8Z", "estrela"]];
let tdSeqMut = false;
TD_MINI.sequencia = { titol: "La nit de l'apagada", rondes: TD_SEQ.length, ajuda: "Mira quines finestres s'encenen i torna a tocar-les en el mateix orde. Cada vegada n'hi ha una més.",
  pinta(J) {
    const [de, fins] = TD_SEQ[J.ronda], seq = Array.from({ length: fins }, () => 0); for (let i = 0; i < fins; i++) do seq[i] = Math.floor(Math.random() * 6); while (i && seq[i] === seq[i - 1]);
    let n = de, k = 0, mostra = true, T = [], ctx = null; J.seq = seq; J.estat = () => ({ n, k, mostra });
    const mes = (f, ms) => T.push(setTimeout(() => { if (tdMini === J && !J.feta) f(); }, ms));
    const to = (f, ms = 0.3) => { if (tdSeqMut) return; try { ctx ||= new AudioContext(); const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime; o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.11, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + ms); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + ms); } catch { /* (sense so, també es pot jugar) */ } };
    J.cos.innerHTML = `<svg class="mj-tauler" viewBox="0 0 400 400" role="group" aria-label="La torre, de nit"><rect width="400" height="400" rx="18" fill="#0a0720"/>${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 61) % 180}" r="${1 + i % 2}" fill="#cfd8ff" opacity="0.6"/>`).join("")}<path d="M0 400V250H44V400ZM356 400V210H400V400Z" fill="#150e34"/><path d="M52 400V58L200 14L348 58V400Z" fill="#1c1440" stroke="#4a3a8a" stroke-width="5" stroke-linejoin="round"/>
      ${TD_SEQ_L.map(([c, , d, nom], i) => `<g class="mj-fin" data-fin="${i}" tabindex="0" role="button" aria-label="Finestra ${nom}" transform="translate(${132 + (i % 2) * 136} ${118 + Math.floor(i / 2) * 104})" style="--c:${c}"><rect x="-58" y="-44" width="116" height="88" rx="10" fill="#0d0828" stroke="${c}" stroke-width="4"/><rect class="mj-llum" x="-58" y="-44" width="116" height="88" rx="10" fill="${c}"/><path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"/><path class="mj-llum" d="${d}" fill="#0d0828"/></g>`).join("")}</svg>
      <div class="mj-ops"><button class="secondary small" data-seq="torna">Tornar a vore-la</button><button class="secondary small" data-seq="so" aria-pressed="${!tdSeqMut}">${tdSeqMut ? "🔇 Sense so" : "🔊 Amb so"}</button></div>`;
    const encen = (i, ms) => { const e = J.cos.querySelector(`[data-fin="${i}"]`); e.classList.add("on"); to(TD_SEQ_L[i][1], ms / 1000); T.push(setTimeout(() => e.classList.remove("on"), ms)); };
    const ensenya = (espera = 500) => { T.forEach(clearTimeout); T = []; J.cos.querySelectorAll(".mj-fin.on").forEach(e => e.classList.remove("on")); mostra = true; k = 0; J.cos.classList.add("mj-mira"); const pas = 620 - J.ronda * 60; J.diu("Mira…");
      for (let i = 0; i < n; i++) mes(() => encen(seq[i], pas * 0.68), espera + i * pas); mes(() => { mostra = false; J.cos.classList.remove("mj-mira"); J.diu(`Et toca: ${n} llums`); }, espera + n * pas); };
    const toca = i => { if (J.feta || mostra) return; encen(i, 260);
      if (seq[k] !== i) { mostra = true; J.diu("No era eixa. Torna-la a mirar, que no fa mal."); to(120, 0.4); mes(() => ensenya(300), 1100); return; }
      if (++k < n) return; mostra = true; const L = TD_SEQ_BIEL[J.ronda], t = L[Math.min(L.length - 1, n - de)]; if (n >= fins) return J.guanya(`Biel: «${t}»`); n++; J.diu(`Biel: «${t}»`); mes(() => ensenya(200), 1300); };
    J.cos.onclick = ev => { const f = ev.target.closest("[data-fin]"), b = ev.target.closest("[data-seq]")?.dataset.seq; if (f) return toca(+f.dataset.fin); if (b === "torna" && !J.feta) ensenya(200); if (b === "so") { tdSeqMut = !tdSeqMut; const B = J.cos.querySelector('[data-seq="so"]'); B.textContent = tdSeqMut ? "🔇 Sense so" : "🔊 Amb so"; B.setAttribute("aria-pressed", !tdSeqMut); } };
    J.cos.onkeydown = ev => { const e = ev.target.closest?.("[data-fin]"); if (e && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); toca(+e.dataset.fin); } };
    J.net = () => { T.forEach(clearTimeout); J.cos.classList.remove("mj-mira"); ctx?.close(); }; ensenya(900);
  } };

// ---------------------------------------------------------------- els jerseis (Filomena): de qui és cada un, pel que en recorda
const TD_JERSEIS = [ // [de qui, el que en diu, el dibuix]
  ["Els bessons", "Els bessons de la font no s'han separat mai. Ni per a dormir. Ni per a vestir-se.", '<path d="M-52 -30L-34 -40Q-22 -30 -10 -40H10Q22 -30 34 -40L52 -30L62 26L46 31L42 0V44H-42V0L-46 31L-62 26Z" fill="@"/><path d="M-41 20H41M-41 31H41" stroke="#fff0d0" stroke-width="5"/>', "#c9483a"],
  ["El forner", "Al forner, tot el que es posa li acaba blanc. Este ja li l'he fet aixina.", '<path d="M-46 -34L-14 -42Q0 -32 14 -42L46 -34L60 22L42 28L38 0V44H-38V0L-42 28L-60 22Z" fill="@"/><circle cy="-14" r="4" fill="#b8a888"/><circle cy="6" r="4" fill="#b8a888"/><circle cy="26" r="4" fill="#b8a888"/>', "#f4eee0"],
  ["La cartera", "La cartera perdia les cartes pel camí. Li vaig dir: xica, tu el que necessites és una butxaca.", '<path d="M-36 -34L-12 -42Q0 -32 12 -42L36 -34L50 24L34 29L30 0V44H-30V0L-34 29L-50 24Z" fill="@"/><path d="M-22 6H22V36H-22Z" fill="#ffd27a" stroke="#7a5a1a" stroke-width="3"/><path d="M-14 6V-6H14V6" fill="#fff" stroke="#7a5a1a" stroke-width="3"/>', "#3f7a9a"],
  ["El campaner", "El campaner vivia dalt de tot, amb tot l'aire al coll.", '<path d="M-15 -50H15V-30H-15Z" fill="@"/><path d="M-15 -44H15M-15 -37H15" stroke="#00000040" stroke-width="3"/><path d="M-36 -26L-15 -32H15L36 -26L50 26L34 31L30 4V46H-30V4L-34 31L-50 26Z" fill="@"/>', "#6a5aa8"],
  ["El pescador", "El pescador sempre venia amb les mànegues xopes. Doncs mira: sense mànegues.", '<path d="M-28 -38L-14 -42Q0 -26 14 -42L28 -38Q24 -14 32 -4V44H-32V-4Q-24 -14 -28 -38Z" fill="@"/><path d="M-31 8q8 -8 16 0t16 0t16 0t14 0M-31 24q8 -8 16 0t16 0t16 0t14 0" stroke="#d8f4ff" stroke-width="4" fill="none"/>', "#2f8a94"],
  ["Qui tocava l'acordió", "Este era per a tocar l'acordió. Que els braços li anaven i li venien, i jo volia que li arribara la llana.", '<path d="M-26 -34L-10 -40Q0 -32 10 -40L26 -34L66 -28V-10L26 -8V42H-26V-8L-66 -10V-28Z" fill="@"/><path d="M-60 -28V-10M-52 -29V-9M-44 -30V-9M-36 -32V-8M60 -28V-10M52 -29V-9M44 -30V-9M36 -32V-8" stroke="#fff0c0" stroke-width="4"/>', "#b0587a"],
  ["El gos de la mestra", "El de la mestra no és per a la mestra. És per a qui la seguia a tot arreu.", '<path d="M-44 -18Q0 -28 40 -20L54 -32L62 -14L46 -2V10H42V34H28V12H-24V34H-38V12H-46Z" fill="@"/><path d="M-20 -22V11M-4 -24V11M12 -24V11" stroke="#7a3a1a" stroke-width="5"/>', "#e0a03a"],
  ["La menuda que plorava", "I la menuda que plorava. Este l'he fet a ull: era aixina, i ara deu ser aixina. Tota cames i braços.", '<path d="M-22 -46L-9 -52Q0 -44 9 -52L22 -46L42 34L30 39L20 0V54H-20V0L-30 39L-42 34Z" fill="@"/><path d="M0 -20C-10 -32 -20 -14 0 0C20 -14 10 -32 0 -20Z" fill="#ff8a9a"/>', "#6aa85a"],
];
const tdJerseiSvg = i => `<svg viewBox="-70 -58 140 116" aria-hidden="true"><g stroke="#2a1810" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${TD_JERSEIS[i][2].replaceAll("@", TD_JERSEIS[i][3])}</g></svg>`;
TD_MINI.jerseis = { titol: "Huit talles", rondes: 1, ajuda: "Filomena te'n conta una de cada u. Toca el jersei que creus que és el seu.",
  pinta(J) {
    const o = [3, 6, 0, 5, 7, 2, 4, 1], fet = []; let k = 0; J.toca = () => o[k]; // (l'orde en què els diu; els jerseis estan estesos en un altre)
    const lloc = [2, 5, 7, 0, 4, 1, 6, 3];
    const pinta = (mal = -1) => { J.cos.innerHTML = `<p class="mj-pista">${J.feta || k >= 8 ? "Huit. Ni un de més ni un de menys." : `«${TD_JERSEIS[o[k]][1]}»`}</p><div class="mj-jers">${lloc.map(i => `<button class="secondary${i === mal ? " mal" : ""}" data-jersei="${i}"${fet.includes(i) ? " disabled" : ""} aria-label="${fet.includes(i) ? TD_JERSEIS[i][0] : `Jersei ${lloc.indexOf(i) + 1}`}">${tdJerseiSvg(i)}<small>${fet.includes(i) ? TD_JERSEIS[i][0] : "?"}</small></button>`).join("")}</div>`; };
    J.cos.onclick = ev => { const b = ev.target.closest("[data-jersei]"); if (!b || J.feta || b.disabled) return; const i = +b.dataset.jersei;
      if (i !== o[k]) { J.diu(["Ui, no. Això no li entraria ni amb sabó.", "No, no. Mira-te'l bé.", "Eixe és d'un altre. Torna'l a penjar."][Math.floor(Math.random() * 3)]); return pinta(i); }
      fet.push(i); k++; J.diu(k < 8 ? `${TD_JERSEIS[i][0]}. En queden ${8 - k}` : ""); pinta(); if (k === 8) J.guanya("Tots. No me n'he deixat cap."); else J.cos.querySelector("button:not(:disabled)")?.focus({ preventScroll: true }); };
    pinta();
  } };
