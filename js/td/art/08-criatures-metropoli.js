// ===== ESTUDI: DIBUIXOS · criatures de la Metròpoli (un tros de js/td/art/: l'ordre dels <script> importa) =====
// Mateix estil que les de la Terra: símbols de la seua assignatura en neó damunt de fons fosc, sense cares.
Object.assign(TD_ART, {
  // Engranatge π (alg, rara): un engranatge de sis dents (.gt .t0–.t5, la t0 a dalt) que gira dins de .gw; al botó del
  // mig, π (no gira: és l'eix). Llança la dent de dalt (la que falta fa la volta i torna a créixer, .grow) i gira 60°
  engranatge: (() => { const C = TD_GLOW.alg, cx = 60, cy = 56;
    const tooth = i => `<g class="gt t${i}" transform="rotate(${i * 60} ${cx} ${cy})"><g class="gti">${tube(`M${cx - 6} ${cy - 29} L${cx - 5} ${cy - 41} H${cx + 5} L${cx + 6} ${cy - 29}`, C, 2.8)}</g></g>`;
    return {
      svg: `${runeBase(C)}<g class="b"><g class="gw" style="transform-box:view-box;transform-origin:${cx}px ${cy}px">
          <circle cx="${cx}" cy="${cy}" r="30" fill="#160f2a"/>${[0, 1, 2, 3, 4, 5].map(tooth).join("")}
          ${tube(`M${cx + 30} ${cy} A30 30 0 1 1 ${cx + 29.99} ${cy - 0.5}`, C, 4)}
          ${[30, 150, 270].map(a => { const r = a * Math.PI / 180; return tube(`M${(cx + Math.cos(r) * 12).toFixed(1)} ${(cy + Math.sin(r) * 12).toFixed(1)} L${(cx + Math.cos(r) * 26).toFixed(1)} ${(cy + Math.sin(r) * 26).toFixed(1)}`, C, 2.6); }).join("")}
          ${[90, 210, 330].map(a => { const r = a * Math.PI / 180; return `<circle cx="${(cx + Math.cos(r) * 19).toFixed(1)}" cy="${(cy + Math.sin(r) * 19).toFixed(1)}" r="4.2" fill="none" stroke="${C}" stroke-width="1.6" opacity="0.7"/>`; }).join("")}</g>
        ${tube(`M${cx + 12} ${cy} A12 12 0 1 1 ${cx + 11.99} ${cy - 0.3}`, C, 3)}${glyphText(cx, cy + 6, 17, "π", C, "Georgia, serif")}</g>${sparks(C)}`,
      proj: tube("M-6 6 L-5 -6 H5 L6 6", C, 2.8), throw: { c: [cx, cy - 36] },
    }; })(),
  // Braç robòtic bucle (prg, comuna): un braç de cadena de muntatge (base amb «for» al panell, espatla, colze i canell)
  // que acaba en una pinza oberta (.al, la peça que llança; el projectil és la mateixa pinza, apuntant a la dreta)
  bracrobot: (() => { const C = TD_GLOW.prg;
    const bar = (x1, y1, x2, y2, w) => { const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a) * w / 2, ny = Math.cos(a) * w / 2, f = v => v.toFixed(1);
      const d = `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} L${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} Z`;
      return `<path d="${d}" fill="#0c1f14"/>${tube(d, C, 2.6)}`; };
    const joint = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0c1f14"/>${tube(`M${x + r} ${y} A${r} ${r} 0 1 1 ${x + r - 0.01} ${y - 0.3}`, C, 2.6)}`;
    const claw = `<path d="M-8 -5 H-1 V5 H-8 Z" fill="#0c1f14"/>${tube("M-8 -5 H-1 V5 H-8 Z M-1 -3 L6 -10 L14 -6 M-1 3 L6 10 L14 6", C, 2.6)}`;
    return {
      svg: `${runeBase(C)}<g class="b">${tube("M40 104 H80 V92 H40 Z", C, 3)}<path d="M40 104 H80 V92 H40 Z" fill="#0c1f14" opacity="0.8"/>${glyphText(60, 101.5, 8, "for", C)}
        ${bar(60, 86, 46, 54, 11)}${bar(46, 54, 78, 36, 9)}${joint(60, 86, 7)}${joint(46, 54, 6)}${joint(78, 36, 4.6)}
        <g class="al"><g transform="translate(88 31) rotate(-29)">${claw}</g></g>${core(60, 86, C, 2.6)}</g>${sparks(C)}`,
      proj: claw, throw: { l: [88, 31] },
    }; })(),
  // Transformador d'alta tensió (maq, comuna): el nucli de ferro (una E de xapes) amb dues bobines enrotllades; a dalt,
  // dos borns d'alta tensió (aïlladors de plats) i, entre les puntes, l'arc elèctric (.al, la peça que llança: una espurna)
  transformador: (() => { const C = TD_GLOW.maq, Y = "#ffe27a";
    const coil = x => `<rect x="${x - 12}" y="56" width="24" height="36" rx="5" fill="#0a1a24"/>${tube(`M${x - 12} 61 Q${x - 12} 56 ${x - 7} 56 H${x + 7} Q${x + 12} 56 ${x + 12} 61 V87 Q${x + 12} 92 ${x + 7} 92 H${x - 7} Q${x - 12} 92 ${x - 12} 87 Z`, C, 2.6)}
      ${[62, 68, 74, 80, 86].map(y => `<path d="M${x - 11} ${y} Q${x} ${y + 3} ${x + 11} ${y}" stroke="${C}" stroke-width="1.4" fill="none" opacity="0.75"/>`).join("")}`;
    const bushing = x => `${tube(`M${x} 50 V30`, C, 2.4)}${[46, 40, 34].map(y => `<ellipse cx="${x}" cy="${y}" rx="6" ry="2.2" fill="#0a1a24" stroke="${C}" stroke-width="1.8"/>`).join("")}<circle cx="${x}" cy="28" r="2.6" fill="#fff"/>`;
    const spark = tube("M-12 0 L-5 -5 L-1 3 L5 -4 L12 1", Y, 2.6);
    return {
      svg: `${runeBase(C)}<g class="b"><path d="M28 50 H92 V98 H28 Z" fill="#0a1a24" opacity="0.85"/>${tube("M28 50 H92 V98 H28 Z M28 74 H92", C, 3)}
        ${coil(44)}${coil(76)}${bushing(46)}${bushing(74)}
        <g class="al"><g transform="translate(60 26)">${spark}</g></g>${core(60, 74, C, 2.6)}</g>${sparks(C)}`,
      proj: spark, throw: { l: [60, 26] },
    }; })(),
  // Àbac de neó (alg, rara): el marc i tres varetes amb deu boletes cada una (.bd .v0–.v2, .i0–.i9); llança la boleta de
  // més a la dreta de la vareta que toca i, quan la buida, se li torna a omplir de colp (.refill)
  abac: (() => { const C = TD_GLOW.alg, bead = (x, y) => `<circle cx="${x}" cy="${y}" r="2.9" fill="#fff" stroke="${C}" stroke-width="1.6"/>`;
    return {
      svg: `${runeBase(C)}<g class="b"><path d="M24 36 H96 V98 H24 Z" fill="#160f2a"/>${tube("M24 36 H96 V98 H24 Z", C, 3.4)}${tube("M24 36 V30 M96 36 V30 M24 98 V104 M96 98 V104", C, 3)}
        ${glyphText(60, 47, 8, "Σ", C)}${[52, 67, 82].map((y, v) => `${tube(`M26 ${y} H94`, C, 1.6)}<g class="vareta v${v}">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<g class="bd i${i}">${bead((36 + i * 5.9).toFixed(1), y)}</g>`).join("")}</g>`).join("")}</g>${sparks(C)}`,
      proj: `<circle r="4.4" fill="${C}" opacity="0.3"/>${bead(0, 0)}`, throw: { c: [90, 52] },
    }; })(),
  // Fractal de neó (alg, llegendària): el triangle de Sierpinski (el gran, .lv1 i .lv2, que s'encenen per torns). Les peces
  // que llança són els triangles del mig, els invertits que toquen les cantonades dels altres (.inn .k0 el gran, .k1–.k3 els
  // menuts): ixen d'un en un i tornen a créixer
  fractal: (() => { const C = TD_GLOW.alg, f = v => v.toFixed(1);
    const tri = (x, y, s, n) => n === 0 ? `M${f(x)} ${f(y - s)} L${f(x + s * 0.866)} ${f(y + s / 2)} L${f(x - s * 0.866)} ${f(y + s / 2)} Z ` :
      tri(x, y - s / 2, s / 2, n - 1) + tri(x + s * 0.433, y + s / 4, s / 2, n - 1) + tri(x - s * 0.433, y + s / 4, s / 2, n - 1);
    const mid = (x, y, s) => `M${f(x + s * 0.433)} ${f(y - s / 4)} L${f(x)} ${f(y + s / 2)} L${f(x - s * 0.433)} ${f(y - s / 4)} Z`; // el triangle invertit del mig
    const piece = (d, k) => `<g class="inn k${k}"><path d="${d}" fill="${C}" fill-opacity="0.4"/>${tube(d, C, 2)}</g>`;
    return {
      svg: `${runeBase(C)}<g class="b"><path d="M60 22 L102 94 L18 94 Z" fill="#160f2a"/>
        ${piece(mid(60, 70, 48), 0)}${piece(mid(60, 46, 24), 1)}${piece(mid(80.8, 82, 24), 2)}${piece(mid(39.2, 82, 24), 3)}
        <g class="lv lv2">${tube(tri(60, 70, 48, 2), C, 1.8)}</g><g class="lv lv1">${tube(tri(60, 70, 48, 1), C, 2.4)}</g>${tube("M60 22 L101.6 94 L18.4 94 Z", C, 3.4)}</g>${sparks(C)}`,
      proj: `<path d="${mid(0, -2, 22)}" fill="${C}" fill-opacity="0.45"/>${tube(mid(0, -2, 22), C, 2.4)}`, throw: { c: [60, 70] },
    }; })(),
  // Rellotge de la torre (alg, mítica): una torre de rellotge (base amb porta en arc, cos, teulada punxeguda amb una
  // campana al campanar, .bell, que sona en disparar), l'esfera gran amb les dotze marques (.tk .k0–.k11; les de les 12, 3,
  // 6 i 9 amb el número romà), l'agulla llarga (.mh, avança una hora a cada tir) i la curta (.hh), i, a la finestra de baix,
  // el pèndol que oscil·la (.pend). Llança la marca on apunta l'agulla
  rellotgetorre: (() => { const C = TD_GLOW.alg, D = "#160f2a", G = "#ffd27a", cx = 60, cy = 44, R = 27, f = v => v.toFixed(1);
    const tick = i => { const a = i * Math.PI / 6 - Math.PI / 2, big = i % 3 === 0, r1 = big ? R - 8.5 : R - 6, r2 = R - 2.2;
      return `<g class="tk k${i}"><path d="M${f(cx + Math.cos(a) * r1)} ${f(cy + Math.sin(a) * r1)} L${f(cx + Math.cos(a) * r2)} ${f(cy + Math.sin(a) * r2)}" stroke="${C}" stroke-width="${big ? 6 : 4.4}" stroke-linecap="round" opacity="0.45"/><path d="M${f(cx + Math.cos(a) * r1)} ${f(cy + Math.sin(a) * r1)} L${f(cx + Math.cos(a) * r2)} ${f(cy + Math.sin(a) * r2)}" stroke="#fff" stroke-width="${big ? 2.8 : 1.8}" stroke-linecap="round"/></g>`; };
    const roman = [["XII", 0], ["III", 3], ["VI", 6], ["IX", 9]].map(([t, i]) => { const a = i * Math.PI / 6 - Math.PI / 2; return `<text x="${f(cx + Math.cos(a) * (R - 14))}" y="${f(cy + Math.sin(a) * (R - 14) + 2.4)}" text-anchor="middle" font-size="6" font-family="Georgia, serif" font-weight="700" fill="${G}">${t}</text>`; }).join("");
    return {
      svg: `${runeBase(C)}<g class="b">
        <path d="M38 76 H82 V104 H38 Z" fill="${D}"/>${tube("M38 76 H82 V104 H38 Z", C, 2.6)}${tube("M52 104 V92 Q60 84 68 92 V104", C, 2)}
        <path d="M54 80 H66 V90 H54 Z" fill="#0b0716"/><g class="pend" style="transform-box:view-box;transform-origin:60px 80px">${tube("M60 80 V87", G, 1.4)}<circle cx="60" cy="88" r="2.4" fill="${G}"/></g>
        ${tube("M30 22 L60 2 L90 22 Z", C, 2.4)}<path d="M30 22 L60 2 L90 22 Z" fill="${D}" opacity="0.85"/>
        <g class="bell" style="transform-box:view-box;transform-origin:60px 9px"><path d="M55 17 Q55 10 60 10 Q65 10 65 17 Z" fill="${G}" opacity="0.9"/><circle cx="60" cy="18" r="1.4" fill="${G}"/></g>
        <circle cx="${cx}" cy="${cy}" r="${R + 5}" fill="${D}"/>${tube(`M${cx + R + 5} ${cy} A${R + 5} ${R + 5} 0 1 1 ${cx + R + 4.99} ${cy - 0.4}`, C, 3.4)}
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="#1d1436"/>${tube(`M${cx + R} ${cy} A${R} ${R} 0 1 1 ${cx + R - 0.01} ${cy - 0.4}`, G, 1.2, 'opacity="0.7"')}
        <g class="sweep" style="transform-box:view-box;transform-origin:${cx}px ${cy}px"><path d="M${cx} ${cy} L${cx} ${cy - R + 2} A${R - 2} ${R - 2} 0 0 1 ${f(cx + Math.sin(0.5) * (R - 2))} ${f(cy - Math.cos(0.5) * (R - 2))} Z" fill="${C}" opacity="0.18"/></g>
        ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(tick).join("")}${roman}
        <g class="hh" style="transform-box:view-box;transform-origin:${cx}px ${cy}px">${tube(`M${cx} ${cy + 3} L${cx} ${cy - 11}`, G, 3.2)}</g>
        <g class="mh" style="transform-box:view-box;transform-origin:${cx}px ${cy}px">${tube(`M${cx} ${cy + 5} V${cy - 19}`, "#fff", 2.2)}<path d="M${cx - 2.6} ${cy - 16} L${cx} ${cy - 21} L${cx + 2.6} ${cy - 16} Z" fill="#fff"/></g>
        <circle cx="${cx}" cy="${cy}" r="3" fill="${G}" stroke="#fff" stroke-width="1"/></g>${sparks(C)}`,
      proj: `<rect x="-8" y="-4" width="16" height="8" rx="4" fill="${C}" opacity="0.3"/><rect x="-6" y="-2" width="12" height="4" rx="2" fill="#fff" stroke="${C}" stroke-width="1.6"/>`, throw: { c: [cx, cy - 22] },
    }; })(),
  // Dron depurador (prg, èpica): un quadricòpter (les hèlixs, .rot, giren) amb la icona del bug a la panxa i, penjat davall,
  // el punt roig del breakpoint (.al, el que llança)
  drondebug: (() => { const C = TD_GLOW.prg, R = "#ff3b4e", dot = `<circle r="11" fill="${R}" opacity="0.25"/><circle r="6" fill="${R}" stroke="#fff" stroke-width="1.4"/>`;
    return {
      svg: `${runeBase(C)}<g class="fly"><ellipse class="fly-shadow" cx="60" cy="108" rx="24" ry="5" fill="#000" opacity="0.35"/><g class="b"><g class="hover">${tube("M30 46 H90 M60 46 V40 M30 46 V38 M90 46 V38", C, 2.6)}
        <g class="rot r0" style="transform-box:fill-box;transform-origin:center">${tube("M18 38 H42", C, 2.4)}</g><g class="rot r1" style="transform-box:fill-box;transform-origin:center">${tube("M78 38 H102", C, 2.4)}</g>
        <path d="M42 46 H78 Q82 46 82 50 V66 Q82 72 76 72 H44 Q38 72 38 66 V50 Q38 46 42 46 Z" fill="#0c1f14"/>${tube("M42 46 H78 Q82 46 82 50 V66 Q82 72 76 72 H44 Q38 72 38 66 V50 Q38 46 42 46 Z", C, 3)}
        ${tube("M54 54 Q60 50 66 54 V62 Q60 68 54 62 Z M54 58 H48 M66 58 H72 M56 52 L52 48 M64 52 L68 48", C, 1.8)}${tube("M60 72 V82", C, 1.8)}
        <g class="al"><g transform="translate(60 90)">${dot}</g></g></g></g></g>${sparks(C)}`,
      proj: dot, throw: { l: [60, 90] },
    }; })(),
  // Satèl·lit de ping (prg, llegendària): el cos amb dues ales de plaques solars i la parabòlica, que emet arcs (.arc,
  // s'obrin quan fa ping). El ping és un senyal (un anell), no una peça
  satelit: (() => { const C = TD_GLOW.prg, D = "#0c1f14", box = d => `<path d="${d}" fill="${D}"/>${tube(d, C, 2.6)}`;
    return {
      svg: `${runeBase(C)}<g class="fly"><ellipse class="fly-shadow" cx="60" cy="108" rx="30" ry="5" fill="#000" opacity="0.3"/><g class="b"><g class="orbit">${box("M48 50 H72 V74 H48 Z")}
        ${[["M14 54 H44 V70 H14 Z", "M24 54 V70 M34 54 V70"], ["M76 54 H106 V70 H76 Z", "M86 54 V70 M96 54 V70"]].map(([d, g]) => box(d) + tube(g, C, 1.2)).join("")}
        ${tube("M44 62 H48 M72 62 H76", C, 2)}${tube("M48 46 Q60 30 72 46", C, 3)}${tube("M60 40 V28", C, 2)}<circle class="tip" cx="60" cy="26" r="3" fill="#fff"/>
        <g class="arcs">${[10, 18, 26].map((r, i) => `<g class="arc a${i}">${tube(`M${60 - r * 0.7} ${26 - r * 0.7} Q60 ${26 - r * 1.1} ${60 + r * 0.7} ${26 - r * 0.7}`, C, 1.6)}</g>`).join("")}</g>
        ${glyphText(60, 90, 9, "ping", C)}</g></g></g>${sparks(C)}`,
      proj: `<circle r="10" fill="none" stroke="${C}" stroke-width="2.4" opacity="0.7"/><circle r="5" fill="none" stroke="#fff" stroke-width="1.6"/><circle r="2" fill="#fff"/>`, throw: { c: [60, 26] },
    }; })(),
  // Git de la ciutat (prg, mítica): el graf de commits, la branca principal (.trunk, el corrent hi puja) i una branca que s'hi
  // ajunta; els commits (.cm .k0–.k6) s'encenen per torns i són el que llança; al costat, les marques del conflicte
  gitciutat: (() => { const C = TD_GLOW.prg, D = "#0c1f14", nodes = [[40, 96], [40, 72], [40, 50], [40, 26], [70, 64], [70, 48], [86, 44]];
    const node = ([x, y], k) => `<g class="cm k${k}"><circle cx="${x}" cy="${y}" r="5.6" fill="${D}"/>${tube(`M${x + 5.6} ${y} A5.6 5.6 0 1 1 ${x + 5.59} ${y - 0.4}`, C, 2.4)}<circle cx="${x}" cy="${y}" r="2" fill="#fff"/></g>`;
    return {
      svg: `${runeBase(C)}<g class="b">${tube("M40 100 V22 M40 84 Q40 70 70 64 V40 Q70 30 40 26", C, 3.4)}<path class="trunk" d="M40 100 V22 M40 84 Q40 70 70 64 V40 Q70 30 40 26" stroke="#fff" stroke-width="1.4" fill="none" stroke-dasharray="4 14" opacity="0.8"/>
        ${tube("M70 64 Q86 58 86 44", C, 2.4, 'opacity="0.8"')}${nodes.map(node).join("")}
        <g class="mk">${glyphText(86, 84, 9, "&lt;&lt;&lt;&lt;", "#ff8a6a")}${glyphText(86, 98, 9, "&gt;&gt;&gt;&gt;", "#ffd23f")}</g></g>${sparks(C)}`,
      proj: `<circle r="9" fill="${C}" opacity="0.25"/><circle r="5.6" fill="${D}" stroke="${C}" stroke-width="2.4"/><circle r="2" fill="#fff"/>`, throw: { c: [40, 26] },
    }; })(),
  // Escala mecànica (maq, èpica): de perfil, el bastidor en diagonal amb els graons (.st, corren cap avall: va en contra),
  // la barana amb el passamà i el graó de dalt (.al, el que llança)
  escala: (() => { const C = TD_GLOW.maq, D = "#0a1a24", step = `<path d="M-7 -3 H7 V4 H-7 Z" fill="${D}"/>${tube("M-7 -3 H7 V4 M-7 -3 V4", C, 2.2)}`;
    return {
      svg: `${runeBase(C)}<g class="b" transform="translate(4 0)"><path d="M16 100 H34 L84 42 H102 V56 H90 L40 106 H16 Z" fill="${D}"/>${tube("M16 100 H34 L84 42 H102 V56 H90 L40 106 H16 Z", C, 3)}
        <g><g class="st">${tube([0, 1, 2, 3, 4, 5].map(i => `M${(38 + i * 8).toFixed(1)} ${(92 - i * 9.4).toFixed(1)} h8 v-9.4`).join(" "), C, 2)}</g></g>
        ${tube("M18 86 Q20 78 30 78 L80 22 Q86 16 96 18", C, 3)}<path class="hand" d="M18 86 Q20 78 30 78 L80 22 Q86 16 96 18" stroke="#fff" stroke-width="1.4" fill="none" stroke-dasharray="3 9"/>
        ${tube("M30 78 V96 M80 22 V44", C, 1.4, 'opacity="0.7"')}<g class="al"><g transform="translate(94 49)">${step}</g></g></g>${sparks(C)}`,
      proj: step, throw: { l: [98, 49] },
    }; })(),
  // Grua torre (maq, llegendària): el màstil de gelosia, el braç (.jib, es gronxa i gira en deixar caure la biga) amb el
  // contrapès i la cabina; del carro penja el cable amb el ganxo (.hk, puja i baixa) i la biga d'acer (.al, la que llança)
  grua: (() => { const C = TD_GLOW.maq, D = "#0a1a24", box = (d, w = 2.4) => `<path d="${d}" fill="${D}"/>${tube(d, C, w)}`;
    const beam = `<path d="M-14 -4 H14 V4 H-14 Z" fill="${D}"/>${tube("M-14 -4 H14 V4 H-14 Z", C, 2.2)}${tube("M-12 0 H12", C, 0.9, 'opacity="0.6"')}`;
    return {
      svg: `${runeBase(C)}<g class="b">${tube("M44 104 V26 M56 104 V26", C, 3)}${tube([0, 1, 2, 3, 4, 5, 6].map(i => `M44 ${104 - i * 11} L56 ${93 - i * 11}`).join(" "), C, 1.4)}
        <g class="jib" style="transform-box:view-box;transform-origin:50px 26px">${tube("M14 26 H106 M50 26 L50 12 M50 12 L22 26 M50 12 L100 26", C, 2.6)}${box("M14 26 H28 V38 H14 Z", 2)}${box("M56 28 H66 V38 H56 Z", 1.8)}
          <g class="hk">${tube("M92 26 V56", C, 1.4)}${tube("M88 56 Q92 64 96 56", C, 2)}<g class="al"><g transform="translate(92 68)">${beam}</g></g></g></g>
        <circle class="lamp" cx="50" cy="11" r="2.4" fill="#ff3b4e"/></g>${sparks(C)}`,
      proj: beam, throw: { l: [92, 68] },
    }; })(),
  // Accelerador de partícules (maq, mítica): l'anell (vist de dalt, inclinat) sobre una plataforma, amb els tubs del feix
  // que n'ixen pels costats, vuit imants (bobines amb un llum que s'encén en cadena, .mag) i dues partícules amb estela
  // (.pa, .pb; giren de veritat per l'anell, offset-path, i cada tir més ràpid: --lap). Al mig, el detector (anells que
  // giren, .det) amb la «c». A prop de la llum (.light) l'anell es torna blanc
  accelerador: (() => { const C = TD_GLOW.maq, D = "#0a1a24", ring = "M102 60 A42 24 0 1 1 101.99 59.6";
    const part = (cls, c, d) => [0, 1, 2, 3].map(k => `<g class="pt ${cls}${k ? " tr" : ""}" style="offset-path:path('${ring}');animation-delay:calc(${d} - var(--lap, 2.2s) * ${(k * 0.025).toFixed(3)})">${k ? `<circle r="${(3.4 - k * 0.6).toFixed(1)}" fill="${c}" opacity="${(0.7 - k * 0.15).toFixed(2)}"/>` : `<circle r="9" fill="${c}" opacity="0.3"/><circle r="4" fill="#fff"/>`}</g>`).join("");
    const mag = i => { const a = i * Math.PI / 4, x = 60 + Math.cos(a) * 42, y = 60 + Math.sin(a) * 24, deg = (Math.atan2(Math.cos(a) * 24, -Math.sin(a) * 42) * 180 / Math.PI + 90).toFixed(0);
      return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg})"><rect x="-6" y="-5" width="12" height="10" rx="2" fill="${D}" stroke="${C}" stroke-width="1.6"/><path d="M-3 -5 V5 M0 -5 V5 M3 -5 V5" stroke="${C}" stroke-width="0.8" opacity="0.7"/><circle class="mag m${i}" cx="0" cy="-7.5" r="1.8" fill="#24445a"/></g>`; };
    return {
      svg: `${runeBase(C)}<g class="b"><ellipse cx="60" cy="66" rx="52" ry="30" fill="#000" opacity="0.35"/>
        ${tube("M6 60 H18 M102 60 H114", C, 4)}${tube("M6 54 V66 M114 54 V66", C, 2)}
        <ellipse cx="60" cy="60" rx="42" ry="24" fill="${D}"/><path class="ringglow" d="${ring}" fill="none" stroke="#fff" stroke-width="7" opacity="0"/>${tube(ring, C, 5)}${tube("M90 60 A30 16 0 1 1 89.99 59.7", C, 1.2, 'opacity="0.5"')}
        ${[0, 1, 2, 3, 4, 5, 6, 7].map(mag).join("")}
        <g class="det" style="transform-box:view-box;transform-origin:60px 60px"><ellipse cx="60" cy="60" rx="14" ry="9" fill="none" stroke="${C}" stroke-width="1.4" stroke-dasharray="3 3"/></g>
        <path d="M51 53 H69 V67 H51 Z" fill="${D}"/>${tube("M51 53 H69 V67 H51 Z", C, 2)}<g class="cglyph">${glyphText(60, 64, 9, "c", C)}</g>
        <circle class="cflash" cx="60" cy="60" r="10" fill="#fff" opacity="0"/>
        <g class="parts">${part("pa", "#ffe27a", "0s")}${part("pb", "#ff5ab0", "calc(var(--lap, 2.2s) * -0.5)")}</g></g>${sparks(C)}`,
      proj: `<circle r="10" fill="#ffe27a" opacity="0.35"/><circle r="4.4" fill="#fff"/>`, throw: { c: [60, 36] },
    }; })(),
  // Semàfor lògic (dad, rara): el semàfor amb visera i, al costat, la porta AND. Les tres llums (.lt .l0 roja, .l1 àmbar,
  // .l2 verda) són el que llança, per torns; la que ix s'apaga i torna a encendre's
  semaforlogic: (() => { const C = TD_GLOW.dad, D = "#211c08";
    const lt = (y, c, k) => `<g class="lt l${k}"><circle cx="60" cy="${y}" r="13" fill="${c}" opacity="0.18"/><circle cx="60" cy="${y}" r="8" fill="${c}" opacity="0.9"/><circle cx="57.5" cy="${y - 2.5}" r="2.2" fill="#fff" opacity="0.7"/></g>`;
    return {
      svg: `${runeBase(C)}<g class="b">${tube("M60 104 V84", C, 3)}<path d="M46 18 H74 Q78 18 78 22 V82 Q78 86 74 86 H46 Q42 86 42 82 V22 Q42 18 46 18 Z" fill="${D}"/>${tube("M46 18 H74 Q78 18 78 22 V82 Q78 86 74 86 H46 Q42 86 42 82 V22 Q42 18 46 18 Z", C, 3)}
        ${lt(32, "#ff3b4e", 0)}${lt(52, "#ffb347", 1)}${lt(72, "#3fdc8a", 2)}${[32, 52, 72].map(y => tube(`M50 ${y - 9} Q60 ${y - 14} 70 ${y - 9}`, C, 1.4)).join("")}
        <g class="gate">${tube("M82 40 H92 Q104 40 104 50 Q104 60 92 60 H82 Z M76 46 H82 M76 54 H82 M104 50 H110", C, 2.2)}${glyphText(92, 53, 6, "AND", C)}</g></g>${sparks(C)}`,
      proj: `<circle r="11" fill="currentColor" opacity="0.25"/><circle r="6" fill="currentColor"/><circle cx="-2" cy="-2" r="1.8" fill="#fff"/>`, throw: { c: [60, 32] },
    }; })(),
  // Radar de velocitat (dad, èpica): la caixa de la càmera de trànsit al pal, la lent (que fa el flaix), les ones del radar
  // (.wv, bateguen) i la pantalla dels km/h (.kmh, mostra la velocitat de l'última); llança la multa (.al, el paper que ix)
  radarvel: (() => { const C = TD_GLOW.dad, D = "#211c08", ticket = `<path d="M-8 -6 H8 V6 H-8 Z" fill="#fff6d0" stroke="${C}" stroke-width="1.6"/><path d="M-5 -2 H5 M-5 1.5 H3" stroke="#ff3b4e" stroke-width="1.4"/>`;
    return {
      svg: `${runeBase(C)}<g class="b">${tube("M60 104 V64", C, 3.4)}<path d="M32 30 H86 Q90 30 90 34 V60 Q90 64 86 64 H32 Q28 64 28 60 V34 Q28 30 32 30 Z" fill="${D}"/>${tube("M32 30 H86 Q90 30 90 34 V60 Q90 64 86 64 H32 Q28 64 28 60 V34 Q28 30 32 30 Z", C, 3)}
        <circle cx="42" cy="47" r="9" fill="${D}"/>${tube("M51 47 A9 9 0 1 1 50.99 46.6", C, 2.4)}<circle class="lens" cx="42" cy="47" r="3.6" fill="#fff"/>
        <path d="M56 38 H84 V56 H56 Z" fill="#0b0904"/>${tube("M56 38 H84 V56 H56 Z", C, 1.8)}<text class="kmh" x="70" y="51" text-anchor="middle" font-size="10" font-family="ui-monospace, monospace" font-weight="800" fill="#ff8a6a">88</text>
        ${[8, 15, 22].map((r, i) => `<g class="wv w${i}">${tube(`M${(24 - r * 0.5).toFixed(1)} ${(47 - r).toFixed(1)} Q${(24 - r * 1.2).toFixed(1)} 47 ${(24 - r * 0.5).toFixed(1)} ${(47 + r).toFixed(1)}`, C, 1.8)}</g>`).join("")}
        ${glyphText(70, 76, 7, "km/h", C)}<g class="al"><g transform="translate(76 70)">${ticket}</g></g></g>${sparks(C)}`,
      proj: ticket, throw: { l: [76, 70] },
    }; })(),
  // Mapa de calor (dad, llegendària): una pantalla amb la quadrícula de colors (de blau a roig, .px; parpellegen com un
  // mapa viu) i l'escala de color al costat; llança els píxels de la pantalla
  mapacalor: (() => { const C = TD_GLOW.dad, D = "#211c08", cols = ["#2a6aff", "#3fd8ff", "#7fff6a", "#ffe14a", "#ff8a3a", "#ff3b4e"], v = [[0, 1, 2, 3, 2], [1, 3, 4, 5, 3], [2, 4, 5, 4, 2], [1, 2, 3, 2, 1]];
    let n = 0;
    return {
      svg: `${runeBase(C)}<g class="b">${tube("M60 104 V90 M46 104 H74", C, 3)}<path d="M20 28 H100 V90 H20 Z" fill="${D}"/>${tube("M20 28 H100 V90 H20 Z", C, 3)}
        ${v.map((row, j) => row.map((k, i) => `<rect class="px p${n++}" x="${26 + i * 12}" y="${34 + j * 13}" width="11" height="12" rx="1.5" fill="${cols[k]}" opacity="0.85" style="animation-delay:calc(${(-((i * 7 + j * 3) % 10) * 0.31).toFixed(2)}s / var(--tv, 1))"/>`).join("")).join("")}
        ${cols.map((c, i) => `<rect x="88" y="${78 - i * 8}" width="6" height="7" fill="${c}"/>`).join("")}<path class="scan" d="M22 34 H86" stroke="#fff" stroke-width="1.2" opacity="0.5"/></g>${sparks(C)}`,
      proj: `<rect x="-6" y="-6" width="12" height="12" rx="2" fill="#ff8a3a" stroke="#fff" stroke-width="1.4"/><rect x="-9" y="-9" width="18" height="18" rx="4" fill="#ff3b4e" opacity="0.25"/>`, throw: { c: [56, 50] },
    }; })(),
  // Bessó digital (dad, mítica): un cub sòlid i, al costat, la seua còpia hologràfica (ratllada, .holo-cube); quan clona una
  // criatura, en lloc del cub hologràfic hi ix el dibuix d'eixa criatura en holograma (.holo, el posa tdbBessoPick)
  besso: (() => { const C = TD_GLOW.dad, D = "#211c08", cube = (x, y, s, dash) => { const d = `M${x} ${y} h${s} v${s} h${-s} Z M${x} ${y} l${s / 2} ${-s / 2} h${s} v${s} l${-s / 2} ${s / 2} M${x + s} ${y} l${s / 2} ${-s / 2}`;
      return dash ? tube(d, C, 2, 'stroke-dasharray="4 3" opacity="0.8"') : `<path d="M${x} ${y} h${s} v${s} h${-s} Z" fill="${D}"/>${tube(d, C, 3)}`; };
    return {
      svg: `${runeBase(C)}<g class="b" transform="translate(4 0)">${cube(22, 56, 30, false)}<g class="holo-cube">${cube(64, 40, 30, true)}</g><g class="holo"></g>
        <g class="beam">${tube("M52 56 L64 40 M52 86 L64 70", C, 1.2, 'stroke-dasharray="2 4" opacity="0.7"')}</g>${glyphText(37, 76, 9, "1", C)}<g class="tag">${glyphText(79, 60, 9, "1'", C)}</g>
        <path class="scanl" d="M60 30 H100" stroke="#bff" stroke-width="1" opacity="0.6"/></g>${sparks(C)}`,
      proj: `<path d="M-6 -2 h8 v8 h-8 Z M-6 -2 l4 -4 h8 v8 l-4 4 M2 -2 l4 -4" fill="none" stroke="${C}" stroke-width="2"/>`, throw: { c: [37, 70] },
    }; })(),
});
