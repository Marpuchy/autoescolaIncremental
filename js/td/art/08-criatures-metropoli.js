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
});
