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
  // Rellotge de la torre (alg, mítica): la torre i l'esfera amb les dotze marques (.tk .k0–.k11, la k0 a les 12); l'agulla
  // llarga (.mh) avança una hora a cada tir i la curta (.hh), a poc a poc. Llança la marca on apunta l'agulla
  rellotgetorre: (() => { const C = TD_GLOW.alg, cx = 60, cy = 46, f = v => v.toFixed(1);
    const tick = i => { const a = i * Math.PI / 6 - Math.PI / 2, r1 = i % 3 ? 20 : 17.5;
      return `<g class="tk k${i}"><path d="M${f(cx + Math.cos(a) * r1)} ${f(cy + Math.sin(a) * r1)} L${f(cx + Math.cos(a) * 25)} ${f(cy + Math.sin(a) * 25)}" stroke="${C}" stroke-width="5" stroke-linecap="round" opacity="0.4"/><path d="M${f(cx + Math.cos(a) * r1)} ${f(cy + Math.sin(a) * r1)} L${f(cx + Math.cos(a) * 25)} ${f(cy + Math.sin(a) * 25)}" stroke="#fff" stroke-width="${i % 3 ? 2 : 3}" stroke-linecap="round"/></g>`; };
    return {
      svg: `${runeBase(C)}<g class="b"><path d="M40 74 H80 V104 H40 Z" fill="#160f2a"/>${tube("M40 74 H80 V104 H40 Z M44 104 V82 Q60 72 76 82 V104", C, 2.6)}${tube("M32 30 L60 8 L88 30", C, 2.4)}
        <circle cx="${cx}" cy="${cy}" r="32" fill="#160f2a"/>${tube(`M${cx + 32} ${cy} A32 32 0 1 1 ${cx + 31.99} ${cy - 0.4}`, C, 3.6)}${tube(`M${cx + 27} ${cy} A27 27 0 1 1 ${cx + 26.99} ${cy - 0.4}`, C, 1.2, 'opacity="0.6"')}
        ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(tick).join("")}${glyphText(cx, cy + 15, 6, "mod 12", C)}
        <g class="hh" style="transform-box:view-box;transform-origin:${cx}px ${cy}px">${tube(`M${cx} ${cy} L${cx + 9} ${cy + 6}`, C, 3)}</g>
        <g class="mh" style="transform-box:view-box;transform-origin:${cx}px ${cy}px">${tube(`M${cx} ${cy + 4} V${cy - 19}`, "#fff", 2.4)}</g>${core(cx, cy, C, 2.4)}</g>${sparks(C)}`,
      proj: `<rect x="-6" y="-2" width="12" height="4" rx="2" fill="#fff" stroke="${C}" stroke-width="1.6"/><rect x="-8" y="-4" width="16" height="8" rx="4" fill="${C}" opacity="0.3"/>`, throw: { c: [cx, cy - 22] },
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
});
