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
});
