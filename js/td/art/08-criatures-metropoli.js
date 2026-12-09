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
      svg: `${runeBase(C)}<g class="b">${tube("M30 104 H70 V92 H30 Z", C, 3)}<path d="M30 104 H70 V92 H30 Z" fill="#0c1f14" opacity="0.8"/>${glyphText(50, 101.5, 8, "for", C)}
        ${bar(50, 86, 38, 54, 11)}${bar(38, 54, 70, 36, 9)}${joint(50, 86, 7)}${joint(38, 54, 6)}${joint(70, 36, 4.6)}
        <g class="al"><g transform="translate(80 31) rotate(-29)">${claw}</g></g>${core(50, 86, C, 2.6)}</g>${sparks(C)}`,
      proj: claw, throw: { l: [80, 31] },
    }; })(),
});
