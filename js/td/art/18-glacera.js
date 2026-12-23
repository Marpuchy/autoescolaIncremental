// ===== ESTUDI: DIBUIXOS · la Glacera (planeta 4): criatures de l'arxiu polar i de la taigà, i les seues distraccions =====
// El mateix estil de neó precís de la Metròpoli (TD_FI, 13-metropoli-precisa.js): formes exactes, tres gruixos de línia i peces reals
// que es llancen (.pc.kN). viewBox 0-120, els peus a y ≈ 106. Les animacions: td/18-glacera.css
(() => {
const { f, N, P, B, D, C, mir, pc } = TD_FI, G = TD_GLOW, SNOW = "#e8f8ff", ICE = "#a8ecff";

{ // Floc de Koch: les quatre primeres iteracions de la corba de veritat, cada una un poc més gran. Es veu la que toca (.kl; kc0-kc3)
  const c = G.alg, cx = 60, cy = 52;
  const koch = (R, n, ox = cx, oy = cy) => { let p = [0, 1, 2].map(i => { const a = -Math.PI / 2 + i * Math.PI * 2 / 3; return [ox + Math.cos(a) * R, oy + Math.sin(a) * R]; });
    for (let k = 0; k < n; k++) { const q = []; p.forEach(([x, y], i) => { const [X, Y] = p[(i + 1) % p.length], dx = (X - x) / 3, dy = (Y - y) / 3, s = -Math.sqrt(3) / 2;
      q.push([x, y], [x + dx, y + dy], [x + dx * 1.5 - dy * s, y + dy * 1.5 + dx * s], [x + 2 * dx, y + 2 * dy]); }); p = q; }
    return "M" + p.map(v => v.map(f).join(" ")).join(" L") + " Z"; };
  const RS = [27, 32, 36, 40], W = [3.2, 2.8, 2.3, 1.8];
  const inner = (R, n) => Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3 - Math.PI / 2, q = (r, b = 0) => `${f(cx + Math.cos(a + b) * r)} ${f(cy + Math.sin(a + b) * r)}`; const L = R * (i % 2 && !n ? 0.36 : 0.62);
    return `M${cx} ${cy} L${q(L)}` + (n > 1 ? ` M${q(L * 0.95, 0.3)} L${q(L * 0.62)} L${q(L * 0.95, -0.3)}` : ""); }).join(" ");
  const flake = (R, n) => B(koch(R, n), "#17123a", c, W[n]) + D(inner(R, n), ICE, n > 1 ? 1.3 : 1.6, 0.85) + C(cx, cy, 3.2, "#fff");
  Object.assign(TD_ART, { flockoch: { svg: `${runeBase(c)}<path d="M60 92 V104" stroke="${c}" stroke-width="1.4" stroke-dasharray="2 4" opacity="0.6"/><g class="sura">${RS.map((R, n) => `<g class="kl l${n}">${flake(R, n)}</g>`).join("")}</g>`,
    projs: RS.map((R, n) => `<path d="${koch(9 + n * 2, n, 0, 0)}" fill="#17123a" stroke="${n > 2 ? "#fff" : c}" stroke-width="${2 - n * 0.2}" stroke-linejoin="round"/><circle r="2" fill="#fff"/>`), throw: { c: [60, 52] } } });
  TD_ART.flockoch.proj = TD_ART.flockoch.projs[1]; }

{ // Pingüí del terminal: de cara, amb el terminal a la panxa i les tres ordres (.pc.k0-k2: les línies que llança)
  const c = G.prg, dark = "#0a1c18", am = "#ffb84a";
  const cos = mir((x, s) => s < 0 ? `M60 12 C${x(15)} 12 ${x(23)} 23 ${x(24)} 37 C${x(31)} 50 ${x(34)} 68 ${x(31)} 84 C${x(28)} 97 ${x(16)} 103 60 103 ` : `C${x(16)} 103 ${x(28)} 97 ${x(31)} 84 C${x(34)} 68 ${x(31)} 50 ${x(24)} 37 C${x(23)} 23 ${x(15)} 12 60 12 Z`);
  const fin = x => `M${x(28)} 50 C${x(40)} 58 ${x(46)} 72 ${x(43)} 86 C${x(36)} 82 ${x(32)} 74 ${x(32)} 66 `, peu = x => `M${x(20)} 106 L${x(17)} 99 Q${x(10)} 95 ${x(4)} 101 L${x(3)} 106 L${x(8)} 104 L${x(12)} 107 L${x(15)} 104 Z `;
  const cara = mir((x, s) => s < 0 ? `M60 27 C${x(6)} 19 ${x(19)} 22 ${x(19)} 34 C${x(19)} 46 ${x(9)} 51 60 51 ` : `C${x(9)} 51 ${x(19)} 46 ${x(19)} 34 C${x(19)} 22 ${x(6)} 19 60 27 Z`);
  const ord = ["ls", "cd", "rm"], cols = [c, "#7fd1ff", "#ff6a6a"];
  const txt = (x, y, s, i, a = "start") => `<text x="${x}" y="${y}" font-size="${s}" font-family="ui-monospace, Menlo, monospace" font-weight="800" fill="${cols[i]}" text-anchor="${a}">${ord[i]}</text>`;
  Object.assign(TD_ART, { pingui: { svg: `${runeBase(c)}${P(mir(peu), am)}<g class="wad">${B(mir(fin), dark, c, 2.4)}${B(cos, dark, c, 3)}${P(cara, SNOW)}
      <g class="ulls">${mir(x => "") }${C(51.5, 35, 4, "#0a1c18")}${C(68.5, 35, 4, "#0a1c18")}${C(50.2, 33.6, 1.4, "#fff")}${C(67.2, 33.6, 1.4, "#fff")}</g>${P("M53 41 Q60 37.5 67 41 L60 49 Z", am)}${D("M54.5 42 Q60 44 65.5 42", "#a8641a", 1.2, 1)}
      <rect x="39" y="57" width="42" height="37" rx="5" fill="#04100c" stroke="${c}" stroke-width="2"/><path d="M39 64.5 H81" stroke="${c}" stroke-width="1.2" opacity="0.7"/>${C(44, 60.8, 1.5, "#ff6a6a")}${C(48.6, 60.8, 1.5, "#ffd23f")}${C(53.2, 60.8, 1.5, c)}
      ${[0, 1, 2].map(i => `<text x="43" y="${73 + i * 8.6}" font-size="8" font-family="ui-monospace, Menlo, monospace" font-weight="700" fill="#5a8a74">$</text>` + pc(i, txt(50, 73 + i * 8.6, 8.4, i))).join("")}<rect class="cur" x="63" y="84" width="4.4" height="7" fill="${c}"/></g>`,
    projs: ord.map((_, i) => `<rect x="-13" y="-9" width="26" height="18" rx="4" fill="#04100c" stroke="${cols[i]}" stroke-width="2"/>${txt(0, 4.4, 13, i, "middle")}`), throw: { c: [60, 75] } } });
  TD_ART.pingui.proj = TD_ART.pingui.projs[0]; }

{ // Dissipador: el ventilador quadrat (set pales que giren) davant de les aletes d'alumini, amb els dos tubs de coure que baixen al bloc
  const c = G.maq, cx = 60, cy = 50, cu = "#ffb07a", al = "#8fb8d0";
  const fins = Array.from({ length: 13 }, (_, i) => `M${f(24 + i * 6)} 13 V87`).join(" ");
  const blade = Array.from({ length: 7 }, (_, i) => `<path transform="rotate(${f(i * 360 / 7)} ${cx} ${cy})" d="M${cx - 3} ${cy - 7} C${cx - 9} ${cy - 15} ${cx - 8} ${cy - 23} ${cx - 1} ${cy - 26} C${cx + 6} ${cy - 25} ${cx + 9} ${cy - 21} ${cx + 9} ${cy - 18} C${cx + 4} ${cy - 17} ${cx + 3} ${cy - 12} ${cx + 4} ${cy - 6} Z" fill="#123a52" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/>`).join("");
  const star = s => [0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0 ${-s} V${s} M${f(-s * 0.3)} ${f(-s * 0.85)} L0 ${f(-s * 0.55)} L${f(s * 0.3)} ${f(-s * 0.85)} M${f(-s * 0.3)} ${f(s * 0.85)} L0 ${f(s * 0.55)} L${f(s * 0.3)} ${f(s * 0.85)}" stroke="${ICE}" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("") + `<circle r="1.8" fill="#fff"/>`;
  Object.assign(TD_ART, { dissipador: { svg: `${runeBase(c)}${N("M44 86 V95 Q44 99 48 99 H72 Q76 99 76 95 V86", cu, 3)}<rect x="46" y="95" width="28" height="9" rx="2" fill="#2a3a48" stroke="${al}" stroke-width="2"/>
      <rect x="20" y="13" width="80" height="74" rx="3" fill="#0c1c28"/>${D(fins, al, 2.2, 0.85)}${N("M20 13 H100 M20 87 H100", al, 2)}
      ${B("M34 20 H86 Q90 20 90 24 V76 Q90 80 86 80 H34 Q30 80 30 76 V24 Q30 20 34 20 Z", "#081822", c, 2.8)}<circle cx="${cx}" cy="${cy}" r="28" fill="#04101a" stroke="${c}" stroke-width="1.6"/>
      <g class="fan">${blade}</g><circle cx="${cx}" cy="${cy}" r="7.4" fill="#0c2434" stroke="${c}" stroke-width="2"/>${[[35, 25], [85, 25], [35, 75], [85, 75]].map(([x, y]) => C(x, y, 1.8, al)).join("")}
      ${pc(0, `<g transform="translate(${cx} ${cy})">${star(5)}</g>`)}`,
    proj: star(9), throw: { c: [60, 50] } } }); }

{ // Termòmetre: de mercuri, amb l'escala a banda i banda del zero. La columna (.merc) baixa en llançar la gota i torna a pujar
  const c = G.dad, m = "#ff5a3a";
  const tub = "M52 74 V19 A8 8 0 0 1 68 19 V74 A17 17 0 1 1 52 74 Z", marks = Array.from({ length: 9 }, (_, i) => `M${72} ${24 + i * 6} H${i % 4 ? 76 : 81}`).join(" ");
  Object.assign(TD_ART, { termometre: { svg: `${runeBase(c)}${B(tub, "#1c1a10", c, 3)}<path d="M57 26 V72 H63 V26 A3 3 0 0 0 57 26 Z" fill="#0c0a06"/>
      <g class="merc"><path d="M57 38 A3 3 0 0 1 63 38 V80 H57 Z" fill="${m}"/></g>${pc(0, C(60, 87.5, 11.5, m) + `<path d="M52.5 86 A8 8 0 0 1 57 80" stroke="#ffd0c0" stroke-width="2.6" fill="none" stroke-linecap="round"/>`)}
      ${D(marks, c, 2, 0.9)}${D("M55.4 22 V60", "#fff", 1.6, 0.5)}<text x="85" y="51" font-size="10" font-weight="800" fill="${c}" font-family="system-ui">0°</text><text x="85" y="75" font-size="8" font-weight="700" fill="${ICE}" font-family="system-ui">−40</text>
      ${P("M50 17 Q50 7 60 7 Q70 7 70 17 Q65 13.5 60 16 Q55 18 50 17 Z", SNOW)}<path d="M56 106 H64 M46 106 H52 M68 106 H74" stroke="${SNOW}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
    proj: `<path d="M0 -9 C5 -3 7 0 7 4 A7 7 0 0 1 -7 4 C-7 0 -5 -3 0 -9 Z" fill="${m}" stroke="#ffd0c0" stroke-width="1.4"/><circle cx="-2.4" cy="3" r="1.8" fill="#fff"/>`, throw: { c: [60, 88] } } }); }

{ // Avet nevat: quatre pisos simètrics i els tres grapats de neu que solta
  const c = G.mnt, T = [[8, 36, 15], [23, 56, 22], [41, 77, 29], [60, 97, 36]];
  const pis = ([t, b, w]) => mir((x, s) => s < 0 ? `M60 ${t} L${x(w)} ${b} Q${x(w * 0.72)} ${b - 1} ${x(w * 0.6)} ${b - 5} Q${x(w * 0.4)} ${b + 3} ${x(w * 0.2)} ${b - 3} Q${x(w * 0.1)} ${b + 1} 60 ${b + 1} ` : `Q${x(w * 0.1)} ${b + 1} ${x(w * 0.2)} ${b - 3} Q${x(w * 0.4)} ${b + 3} ${x(w * 0.6)} ${b - 5} Q${x(w * 0.72)} ${b - 1} ${x(w)} ${b} L60 ${t} Z`);
  const munt = (x, y, w, h) => `<path d="M${f(x - w)} ${y} Q${f(x - w)} ${f(y - h)} ${f(x - w * 0.25)} ${f(y - h)} Q${f(x + w * 0.2)} ${f(y - h * 1.35)} ${f(x + w * 0.55)} ${f(y - h * 0.7)} Q${f(x + w)} ${f(y - h * 0.6)} ${f(x + w)} ${y} Q${x} ${f(y + 3)} ${f(x - w)} ${y} Z" fill="${SNOW}"/><path d="M${f(x - w * 0.8)} ${f(y - 0.6)} Q${x} ${f(y + 2)} ${f(x + w * 0.9)} ${f(y - 1)}" stroke="#8fc0dc" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  Object.assign(TD_ART, { avetnevat: { svg: `${runeBase(c)}${B("M55 94 H65 V106 H55 Z", "#2a1c12", "#c8925a", 2)}<g class="copa">${[3, 2, 1, 0].map(i => B(pis(T[i]), i % 2 ? "#10281a" : "#0d2216", c, 2.4)).join("")}
      ${P("M60 6 L68 22 Q63 19 60 23 Q56 19 52 22 Z", SNOW)}${pc(0, munt(47, 53, 9, 7))}${pc(1, munt(76, 73, 10, 7.5))}${pc(2, munt(40, 92, 11, 8))}${P("M66 51 Q70 47 74 52 Q70 55 66 51 Z M72 93 Q78 87 85 94 Q78 97 72 93 Z M52 72 Q56 68 60 72 Q56 75 52 72 Z", "#b8dcee")}</g>`,
    proj: `<circle r="8" fill="${SNOW}"/><path d="M-6 4 A8 8 0 0 0 7 3 Q1 7 -6 4 Z" fill="#8fc0dc"/><circle cx="-10" cy="-5" r="2" fill="#fff"/><circle cx="-13" cy="3" r="1.5" fill="#fff"/>`, throw: { c: [60, 60] } } }); }

{ // Raquetes de neu: el parell clavat a la neu en creu, cada una amb el marc de fusta, els dos travessers i el cordat
  const c = G.pin, w = "#ffe2b0";
  const raq = (x, y, a, s = 1) => { const m = "M0 38 C-5 29 -17 14 -17 -9 C-17 -28 -10 -37 0 -37 C10 -37 17 -28 17 -9 C17 14 5 29 0 38 Z", net = "M-15 -20 L9 6 M-16 -6 L6 18 M-9 -32 L16 -6 M15 -20 L-9 6 M16 -6 L-6 18 M9 -32 L-16 -6 M0 -36 V-20 M0 10 V36";
    return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="${m}" fill="#1e140a"/>${D(net, w, 1.2, 0.75)}${N("M0 38 V52", c, 3.4)}${N(m, c, 3)}${N("M-16 -17 H16 M-15 9 H15", c, 2.2)}<path d="M-7 -8 H7 L5 3 H-5 Z" fill="#c8453a" stroke="#ffb0a0" stroke-width="1.2" stroke-linejoin="round"/></g>`; };
  Object.assign(TD_ART, { raquetes: { svg: `${runeBase(c)}${pc(0, raq(41, 55, 11))}${pc(1, raq(79, 55, -11))}${P("M16 106 Q22 92 38 95 Q48 86 60 93 Q74 86 84 95 Q99 93 104 106 Q60 113 16 106 Z", SNOW)}${D("M28 103 Q44 98 58 102 M70 100 Q84 98 94 103", "#8fc0dc", 1.8, 0.9)}
      <g class="petja">${[[30, 100], [90, 99]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.4" ry="1.7" fill="#7fb0cc"/>`).join("")}</g>`,
    proj: raq(0, 0, 90, 0.42), throw: { c: [60, 44] } } }); }

{ // Llebre àrtica: de perfil (mira a l'esquerra), blanca, amb les puntes de les orelles negres, asseguda a la porta del cau
  const c = G.fau, line = "#bff4ee", dk = "#16323a";
  const seu = `<g class="llebre">${B("M88 84 C94 82 98 86 96 91 C94 95 88 95 85 92 Z", SNOW, c, 1.6)}
      ${B("M50 41 C44 30 41 16 45 6 C52 12 56 27 57 39 Z M58 40 C57 28 60 15 67 8 C71 18 69 32 64 42 Z", SNOW, c, 2)}${P("M44.6 6 C49 9.6 51.6 14 53.4 19 L43 18 C42.8 13.6 43.4 9.4 44.6 6 Z M67 8 C68.8 12.4 69.4 17 69.2 21.4 L60.6 18.6 C62.2 14.4 64.4 10.8 67 8 Z", dk)}
      ${B("M52 60 C60 53 76 54 85 64 C94 74 93 90 84 96 H46 C42 96 42 91 47 90 L52 89 C46 80 45 68 52 60 Z", SNOW, c, 2.4)}${B("M33 50 C33 42 41 37 50 37 C60 37 67 43 67 51 C67 60 59 66 50 66 C44 66 41 63 37 61 C33 59 31 55 33 50 Z", SNOW, c, 2.4)}
      ${D("M66 94 C58 88 59 74 70 71 C78 69 85 74 86 81", c, 1.8, 0.8)}${D("M53 72 C52 80 50 86 45 93", c, 1.6, 0.7)}<g class="ulls">${C(46, 49, 3.1, "#0c2024")}${C(45, 47.9, 1.1, "#fff")}</g>${P("M32.6 51.6 Q35 49.6 37 52 Q35.4 54.4 33 54 Z", "#ff9aa8")}${D("M38 56 L27 54 M38 58 L28 60", line, 0.9, 0.8)}</g>`;
  const bota = `<g transform="translate(0 2)"><path d="M-20 -6 C-25 -10 -31 -8 -31 -3 C-31 1 -27 3 -23 3 C-18 6 -14 6 -8 5 L-18 12 L-14 13 L0 6 C6 7 12 5 16 3 L29 10 L31 7 L20 -3 C16 -9 4 -12 -8 -9 Z" fill="${SNOW}" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/><path d="M-22 -8 C-16 -14 -6 -17 2 -16 C-3 -11 -10 -8 -17 -6 Z" fill="${SNOW}" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/><path d="M2 -16 C-1 -13.4 -3.4 -12 -6 -10.8 L-7.4 -15.4 C-4 -16.2 -1 -16.4 2 -16 Z" fill="${dk}"/><circle cx="-26" cy="-4" r="1.7" fill="#0c2024"/><circle cx="20" cy="-5" r="3" fill="${SNOW}"/></g>`;
  Object.assign(TD_ART, { llebreartica: { svg: `${runeBase(c)}${B("M22 106 C22 82 38 68 62 68 C88 68 102 84 102 106 Z", "#7fb0cc", ICE, 2)}${P("M22 106 C22 82 38 68 62 68 C88 68 102 84 102 106 L94 106 C92 90 80 79 62 79 C44 79 33 90 31 106 Z", SNOW)}${P("M35 106 C36 91 47 82 62 82 C78 82 88 91 89 106 Z", "#0c2430")}
      ${pc(0, seu)}${P("M14 106 Q24 96 40 101 Q60 95 80 101 Q98 96 108 106 Q60 113 14 106 Z", SNOW)}${D("M34 105 Q50 100 66 104", "#8fc0dc", 1.6, 0.9)}`,
    proj: bota, throw: { c: [58, 70] } } }); }

{ // Líquen dels rens: un ram de branquetes que es dividixen de dos en dos (com el de veritat), damunt d'una pedra. Creix per onades (lq0-lq3)
  const c = G.cns, li = "#d8f0c0", cap = "#ff5a5a"; let sd = 5; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const ram = (x, y, len, a, n) => { const X = x + Math.sin(a) * len, Y = y - Math.cos(a) * len; let d = `M${f(x)} ${f(y)} L${f(X)} ${f(Y)} `, tips = [];
    if (!n) return [d, [[X, Y]]]; for (const s of [-1, 1]) { const [e, t] = ram(X, Y, len * (0.7 + rnd() * 0.1), a * 0.8 + s * (0.38 + rnd() * 0.16), n - 1); d += e; tips.push(...t); } return [d, tips]; };
  const mata = (x, y, len, a, n, w) => { const [d, t] = ram(x, y, len, a, n); return `<path d="${d}" fill="none" stroke="#5a7a52" stroke-width="${w * 2.1}" stroke-linecap="round" stroke-linejoin="round"/>${N(d, li, w)}${t.filter((_, i) => i % 3 === 1).map(([X, Y]) => C(X, Y, 1.9, cap)).join("")}`; };
  const pots = [[43, 38], [78, 44], [60, 26]];
  Object.assign(TD_ART, { liquen: { svg: `${runeBase(c)}${B("M22 104 L27 88 L42 79 L64 77 L84 81 L97 92 L99 104 Q60 111 22 104 Z", "#241c34", c, 2.6)}${D("M42 79 L48 92 L38 104 M64 77 L70 90 L88 94 M48 92 L70 90", c, 1.3, 0.55)}
      <g class="mates"><g class="lq m0">${mata(60, 80, 15, 0, 3, 2.4)}</g><g class="lq m1">${mata(41, 83, 12, -0.3, 3, 2)}</g><g class="lq m2">${mata(80, 84, 12, 0.28, 3, 2)}</g><g class="lq m3">${mata(29, 92, 8, -0.45, 2, 1.8)}${mata(92, 93, 8, 0.45, 2, 1.8)}</g></g>
      ${pots.map(([x, y], i) => `<g class="pot">` + pc(i, `<path d="M${x} ${y + 9} V${y + 2}" stroke="${li}" stroke-width="2.4" stroke-linecap="round"/><path d="M${x - 5} ${y - 2} Q${x} ${y - 7} ${x + 5} ${y - 2} Q${x + 3} ${y + 3} ${x} ${y + 3} Q${x - 3} ${y + 3} ${x - 5} ${y - 2} Z" fill="${cap}" stroke="#ffd0c8" stroke-width="1.2"/>`) + `</g>`).join("")}`,
    proj: `<path d="M-7 -1 Q0 -9 7 -1 Q4 5 0 5 Q-4 5 -7 -1 Z" fill="${cap}" stroke="#ffd0c8" stroke-width="1.6"/><path d="M0 5 V10" stroke="${li}" stroke-width="2.6" stroke-linecap="round"/><circle cx="10" cy="-6" r="1.6" fill="${li}"/><circle cx="12" cy="2" r="1.2" fill="${li}"/>`, throw: { c: [60, 34] } } }); }

// ================================================================ les èpiques
{ // Guineu polar: asseguda de perfil (mira a l'esquerra) damunt d'un paper de coordenades polars
  const c = G.alg, g = [16, 30, 44].map(r => `<circle cx="60" cy="58" r="${r}"/>`).join("") + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${f(60 + Math.cos(a) * 16)} ${f(58 + Math.sin(a) * 16)} L${f(60 + Math.cos(a) * 46)} ${f(58 + Math.sin(a) * 46)}"/>`; }).join("");
  Object.assign(TD_ART, { guineu: { svg: `${runeBase(c)}<g class="graella" fill="none" stroke="${c}" stroke-width="1" opacity="0.5">${g}</g>
      <g class="cuap">${B("M72 97 C92 104 112 92 110 72 C109 58 99 48 88 52 C94 60 93 74 84 80 C78 84 70 84 66 88 Z", SNOW, c, 2.4)}${D("M78 93 C92 94 102 84 101 70", "#b8c8e8", 2, 0.9)}${P("M88 52 C96 50 103 55 107 62 C101 60 96 60 93 62 C92 58 90.4 55 88 52 Z", "#8fa4d8")}</g>
      ${B("M49 62 C58 57 72 61 78 74 C84 87 81 99 75 103 H45 C40 103 41 98 46 97 C42 86 42 71 49 62 Z", SNOW, c, 2.4)}${D("M72 101 C64 96 64 83 74 79 M54 76 C54 86 52 93 47 100", c, 1.7, 0.75)}
      ${B("M23 55 C27 50 34 48 38 45 L39 30 C44 32 48 35 50 38 C54 37 58 37 61 38 L69 29 C71 34 72 41 71 47 C73 57 66 67 56 68 C47 69 42 64 36 61 C31 60 26 60 23.6 58.4 C22 57.4 22 56 23 55 Z", SNOW, c, 2.4)}
      ${P("M41 34 C44 36 46 38 47.6 40.4 L42 43 Z M67.6 33 C68.6 36.6 69 40 68.6 43 L63 40 Z", "#c8b8f0")}<g class="ulls">${C(47, 50.5, 3, "#1a1438")}${C(46, 49.4, 1.1, "#fff")}</g>${C(24.4, 55.6, 2.6, "#1a1438")}${D("M27 59.6 Q32 61 36 60", "#1a1438", 1.4, 0.8)}
      <text x="88" y="34" font-size="13" font-style="italic" font-weight="800" font-family="Georgia, serif" fill="${c}">θ</text>`,
    proj: `<path d="M0 0 L20 -8 A22 22 0 0 1 20 8 Z" fill="${c}" opacity="0.5" stroke="#fff" stroke-width="1.4"/>`, throw: { c: [60, 60] } } }); }

{ // Gossos de la cua: tres huskys en fila, lligats, amb el número de torn a l'arnés. El de davant és el 0 (.pc.k0-k2)
  const c = G.prg, fosc = "#33465a";
  const gos = n => `${B("M13 -13 C26 -14 29 -31 18 -37 C22 -29 18 -22 9 -21 Z", SNOW, c, 1.8)}${B("M-12 -34 C-2 -38 12 -32 17 -20 C21 -9 19 0 15 0 H-14 C-17 0 -16 -4 -12 -5 C-15 -14 -16 -26 -12 -34 Z", fosc, c, 2)}${P("M-12 -32 C-6 -30 -5 -18 -8 -5 L-13 -1.4 C-15 -2 -14 -4 -12 -5 C-15 -14 -15.6 -24 -12 -32 Z", SNOW)}
    ${B("M-33 -40 C-29 -44 -24 -45 -20 -46 L-19 -60 L-12 -51.4 H-5 L2 -60 L4 -45 C5 -36 -2 -29 -10 -29 C-17 -29 -21 -33 -26 -34 L-31 -34.6 C-34 -35.4 -34.6 -38.4 -33 -40 Z", fosc, c, 2)}${P("M-32.6 -39 C-27 -42 -22 -43 -18 -42 C-11 -41 -10 -34 -13 -30.4 C-18 -30.6 -22 -33.6 -27 -34.8 L-31 -35.4 C-33 -36 -33.4 -38 -32.6 -39 Z M-17 -47 C-15 -50 -10 -50 -9 -47 C-11 -45.6 -15 -45.6 -17 -47 Z", SNOW)}
    ${C(-14.4, -43.4, 2.2, "#7fe8ff")}${C(-14.8, -43.4, 1, "#0a1a2a")}${C(-32.4, -38.4, 1.9, "#0a1a2a")}<path d="M-13 -29 C-6 -25 2 -26 7 -30" stroke="#ff6a5a" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="3" cy="-15" r="6.4" fill="#04100c" stroke="${c}" stroke-width="1.4"/><text x="3" y="-11.8" text-anchor="middle" font-size="9" font-weight="800" font-family="ui-monospace, Menlo, monospace" fill="${c}">${n}</text>`;
  const corre = `<g transform="translate(2 12) scale(0.62)">${P("M20 -22 C30 -26 36 -36 32 -42 C32 -34 24 -30 16 -28 Z", SNOW)}<path d="M-14 -30 C0 -34 16 -30 22 -22 L34 -8 L30 -5 L16 -13 L2 -13 L-14 -8 L-28 -2 L-31 -6 L-18 -15 Z" fill="${fosc}" stroke="${c}" stroke-width="2.4" stroke-linejoin="round"/><path d="M-44 -34 C-40 -39 -34 -40 -30 -40 L-24 -50 L-20 -42 L-12 -46 L-12 -34 C-12 -26 -20 -22 -26 -24 L-41 -28 C-45 -29 -46 -32 -44 -34 Z" fill="${fosc}" stroke="${c}" stroke-width="2.4" stroke-linejoin="round"/><path d="M-43 -33 L-30 -36 L-24 -28 L-40 -29 Z" fill="${SNOW}"/><circle cx="-27" cy="-36" r="2.4" fill="#7fe8ff"/></g>`;
  Object.assign(TD_ART, { gossos: { svg: `${runeBase(c)}<path d="M40 72 Q52 80 64 70 Q78 78 90 66 L108 74" stroke="#ff9a7a" stroke-width="2" fill="none" stroke-linecap="round"/>${B("M104 104 V70 M104 70 H110", "none", "#c8925a", 3)}
      ${[[92, 94, 0.84, 2], [68, 100, 0.94, 1], [40, 106, 1.04, 0]].map(([x, y, s, n]) => pc(n, `<g transform="translate(${x} ${y}) scale(${s})">${gos(n)}</g>`)).join("")}`,
    proj: corre, throw: { c: [44, 78] } } }); }

{ // Superconductor: el disc de ceràmica fred, la boira de nitrogen i l'imant que hi sura damunt, amb les línies de camp que l'esquiven
  const c = G.maq, N1 = "#ff6a6a", S1 = "#5a9aff", ell = (cx, cy, rx, ry) => `M${cx - rx} ${cy} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy} A${rx} ${ry} 0 0 0 ${cx - rx} ${cy} Z`;
  const camp = [[24, 40], [34, 30], [44, 19]].map(([w, h]) => mir(x => `M60 ${52 - h * 0.62} C${x(w * 0.9)} ${52 - h} ${x(w)} ${52 + h * 0.2} ${x(w * 0.72)} ${78 - w * 0.14} `)).join("");
  Object.assign(TD_ART, { superconductor: { svg: `${runeBase(c)}${D(camp, c, 1.4, 0.6)}${B("M22 88 L28 104 H92 L98 88 Z", "#1a2a38", "#9fb4c6", 2.4)}${P(ell(60, 88, 38, 9), "#bfeefc", 0.35)}
      ${B(`M34 80 V89 A26 7.6 0 0 0 86 89 V80`, "#0a0e14", c, 2.4)}${B(ell(60, 80, 26, 7.6), "#161c26", c, 2.2)}${D("M42 80 A18 5 0 0 1 60 75", "#fff", 1.4, 0.5)}
      <g class="iman">${B("M42 44 L49 38 H85 L78 44 V60 H42 Z", "#3a4654", "#dfe8f0", 2.2)}<rect x="42" y="44" width="18" height="16" fill="${N1}"/><rect x="60" y="44" width="18" height="16" fill="${S1}"/><path d="M78 44 L85 38 V54 L78 60 Z" fill="#2f62b0"/><path d="M42 44 L49 38 H67 L60 44 Z" fill="#ff9a94"/><path d="M60 44 L67 38 H85 L78 44 Z" fill="#8fbcff"/>
        <text x="51" y="56.4" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="system-ui">N</text><text x="69" y="56.4" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="system-ui">S</text></g>
      <g class="boira">${[[26, 92, 8], [42, 97, 9], [60, 99, 10], [79, 97, 9], [95, 92, 8]].map(([x, y, r]) => C(x, y, r, "#e8f8ff", 0.34)).join("")}</g>${pc(0, C(60, 70, 2.6, "#fff") + `<circle cx="60" cy="70" r="5" fill="${c}" opacity="0.4"/>`)}`,
    proj: `<circle cx="-6" r="4" fill="#fff" stroke="${c}" stroke-width="1.6"/><circle cx="6" r="4" fill="#fff" stroke="${c}" stroke-width="1.6"/><path d="M-2 0 H2" stroke="${c}" stroke-width="2"/>`, throw: { c: [60, 66] } } }); }

{ // Mussol nival XOR: de cara, blanc amb les barres fosques, posat damunt de la porta lògica XOR. Llança una ploma blanca (1) i una de fosca (0)
  const c = G.dad, dk = "#2a3040";
  const cos = mir((x, s) => s < 0 ? `M60 10 C${x(15)} 10 ${x(25)} 20 ${x(25)} 34 C${x(33)} 46 ${x(34)} 68 ${x(22)} 86 Q${x(12)} 90 60 90 ` : `Q${x(12)} 90 ${x(22)} 86 C${x(34)} 68 ${x(33)} 46 ${x(25)} 34 C${x(25)} 20 ${x(15)} 10 60 10 Z`);
  const ala = x => `M${x(25)} 40 C${x(34)} 50 ${x(35)} 68 ${x(24)} 84 C${x(20)} 72 ${x(19)} 52 ${x(25)} 40 Z `, disc = x => `M60 24 C${x(6)} 18 ${x(21)} 20 ${x(21)} 33 C${x(21)} 44 ${x(8)} 49 60 46 `;
  const barres = [[54, 7], [54, 0], [61, 11], [61, 4], [68, 8], [68, 0], [75, 11], [75, 4], [81, 7], [81, 0]].map(([y, d]) => d ? mir(x => `M${x(d - 2.2)} ${y} Q${x(d)} ${y + 2.6} ${x(d + 2.2)} ${y} `) : `M57.8 ${y} Q60 ${y + 2.6} 62.2 ${y} `).join("") + [[16, 6], [16, 12], [20, 17]].map(([y, d]) => mir(x => `M${x(d - 1.4)} ${y} L${x(d + 1.4)} ${y + 1} `)).join("");
  const ploma = (fill, line) => `<path d="M-12 0 C-6 -6 6 -6 13 0 C6 6 -6 6 -12 0 Z" fill="${fill}" stroke="${line}" stroke-width="1.6"/><path d="M-16 0 H9 M-4 0 L0 -3.6 M2 0 L6 -3 M-4 0 L0 3.6 M2 0 L6 3" stroke="${line}" stroke-width="1.2" fill="none"/>`;
  Object.assign(TD_ART, { mussol: { svg: `${runeBase(c)}${D("M10 93 H34 M10 101 H34 M92 97 H110", c, 2, 0.9)}${B("M34 88 H60 Q82 88 94 97 Q82 106 60 106 H34 Q43 97 34 88 Z", "#1c1a10", c, 2.6)}${N("M28 88 Q37 97 28 106", c, 2.6)}
      <g class="au">${B(cos, SNOW, c, 2.6)}${D(barres, dk, 2, 0.85)}${B(mir(ala), "#dce8f2", c, 1.8)}${D(mir(x => `M${x(28)} 54 L${x(24)} 57 M${x(30)} 63 L${x(24)} 66 M${x(28)} 73 L${x(23.6)} 75 `), dk, 1.8, 0.8)}${P(mir(disc), "#fff")}${D(mir(disc), "#b8c8d8", 1.2, 0.9)}
        <g class="ulls">${[49.6, 70.4].map(x => C(x, 34, 6.6, "#ffc82a") + `<circle cx="${x}" cy="34" r="6.6" fill="none" stroke="${dk}" stroke-width="1.6"/>` + C(x, 34, 3.3, "#0c0e14") + C(x - 1.4, 32.4, 1.2, "#fff")).join("")}</g>${P("M57 38 Q60 36 63 38 L60 46 Z", dk)}${P("M50 86 q2 6 4 0 q2 6 4 0 Z M62 86 q2 6 4 0 q2 6 4 0 Z", "#2a3040")}</g>
      ${pc(0, `<g transform="translate(29 66) rotate(96) scale(0.72)">${ploma("#fff", "#8fa4b8")}</g>`)}${pc(1, `<g transform="translate(91 66) rotate(84) scale(0.72)">${ploma(dk, c)}</g>`)}`,
    projs: [ploma("#fff", "#8fa4b8"), ploma(dk, c)], throw: { c: [60, 60] } } }); TD_ART.mussol.proj = TD_ART.mussol.projs[0]; }

{ // Barrera d'allaus: els panells de taulons amb els puntals, la neu retinguda darrere i tres blocs damunt (.pc)
  const c = G.mnt, w = "#c8925a", w2 = "#8a5a34";
  const bloc = (x, y) => `<path d="M${x - 9} ${y - 6} L${x - 5} ${y - 11} H${x + 12} L${x + 9} ${y - 6} Z" fill="#fff"/><rect x="${x - 9}" y="${y - 6}" width="18" height="13" rx="2" fill="#dff4fd" stroke="#8fc0dc" stroke-width="1.5"/><path d="M${x + 9} ${y - 6} L${x + 12} ${y - 11} V${y + 2} L${x + 9} ${y + 7} Z" fill="#a4cce2"/>`;
  Object.assign(TD_ART, { barrerallaus: { svg: `${runeBase(c)}${P("M14 104 C14 70 24 44 42 40 C54 30 72 32 80 41 C98 44 107 70 107 104 Z", SNOW)}${D("M26 74 Q34 56 46 54 M78 52 Q92 58 97 76", "#a4cce2", 2.2, 0.9)}
      ${pc(0, bloc(37, 41))}${pc(1, bloc(60, 34))}${pc(2, bloc(84, 42))}${N("M34 58 L18 105 M86 58 L102 105", w2, 3.4)}
      ${[56, 67, 78, 89].map((y, i) => `<path d="M${20 - (i % 2)} ${y} H${100 + (i % 2)} V${y + 7} H${20 - (i % 2)} Z" fill="${i % 2 ? "#4a2e18" : "#573720"}" stroke="${w}" stroke-width="2" stroke-linejoin="round"/>`).join("")}${D("M30 59.6 H52 M66 59.6 H90 M26 70.6 H40 M58 81.6 H86 M34 92.6 H60", w, 1, 0.6)}
      ${[30, 60, 90].map(x => B(`M${x - 3.4} 49 L${x} 45 L${x + 3.4} 49 V106 H${x - 3.4} Z`, "#3a2414", c, 2)).join("")}${P("M22 56 Q30 49 40 54 Q50 49 58 54 Q70 48 80 54 Q90 49 99 56 Z", "#fff")}${P("M12 106 Q26 97 42 102 Q60 96 78 102 Q94 97 109 106 Q60 113 12 106 Z", SNOW)}`,
    proj: `<g transform="scale(0.9)">${bloc(0, 0)}</g>`, throw: { c: [60, 36] } } }); }

{ // Sonda de neu: un tall del mantell amb les seues capes (la feble, roja) i la sonda clavada, per trams, amb el banderí
  const c = G.pin, tram = (x0, y0, n, L) => Array.from({ length: n }, (_, i) => `<rect x="${x0 - 2.2}" y="${f(y0 + i * L)}" width="4.4" height="${f(L - 0.8)}" rx="1" fill="${i % 2 ? "#e8eef4" : "#ff5a4a"}" stroke="#2a1c10" stroke-width="0.8"/>`).join("");
  Object.assign(TD_ART, { sondaneu: { svg: `${runeBase(c)}${B("M20 72 L30 64 H102 L96 72 V104 H20 Z", "#3f7a9c", ICE, 2.2)}${P("M20 72 L30 64 H102 L96 72 Z", "#fff")}${P("M20 72 H96 V80 Q78 83 58 79.6 Q38 77 20 81 Z", SNOW)}${P("M20 81 Q38 77 58 79.6 Q78 83 96 80 V90 H20 Z", "#a8d4ea")}${P("M20 91 Q46 94 70 90.6 L96 92 V104 H20 Z", "#5f9cbe")}
      <path class="feble" d="M20 90.4 Q46 93.4 70 90 L96 91.4" fill="none" stroke="#ff5a4a" stroke-width="2.8" stroke-dasharray="5 4"/>${P("M96 72 L102 64 V95 L96 104 Z", "#2f6a8c")}
      <g class="pal">${pc(0, tram(58, 10, 8, 10) + `<path d="M55.4 90 H60.6 L58 97 Z" fill="#e8eef4" stroke="#2a1c10" stroke-width="0.8"/>` + `<circle cx="58" cy="7" r="3.6" fill="none" stroke="${c}" stroke-width="2.4"/>`)}${B("M61 16 L84 22 L61 30 Z", "#3a2410", c, 2.2)}<text x="67.6" y="25.8" font-size="7.6" font-weight="800" fill="${c}" font-family="system-ui">2 m</text></g><ellipse cx="58" cy="68.4" rx="7" ry="2.4" fill="#5f9cbe"/>
      <g class="ona" fill="none" stroke="#ff8a7a" stroke-width="1.8"><circle cx="58" cy="91" r="5"/><circle cx="58" cy="91" r="9.6" opacity="0.6"/></g>`,
    proj: `<g transform="rotate(-90) scale(0.62)"><g transform="translate(0 -46)">${tram(0, 0, 8, 10)}<path d="M-4 80 H4 L0 92 Z" fill="#fff" stroke="#2a1c10" stroke-width="1"/></g></g>`, throw: { c: [58, 50] } } }); }

{ // Linx boreal: ajupit darrere d'un caramull de neu, la cara de front amb els pinzells de les orelles i les patilles
  const c = G.fau, pel = "#b89a7c", pel2 = "#e8dcc8", dk = "#2a2220";
  const cap = `${B("M-15 -8 L-16 -25 L-6 -17 Q0 -18.6 6 -17 L16 -25 L15 -8 C18 -2 19 4 24 10 L15 11.6 L17 18 L8 16 Q0 21 -8 16 L-17 18 L-15 11.6 L-24 10 C-19 4 -18 -2 -15 -8 Z", pel, c, 2.2)}${P("M-13 -12 L-13.6 -20 L-8 -15.4 Z M13 -12 L13.6 -20 L8 -15.4 Z", dk)}<path d="M-16 -25 L-18.6 -36 M16 -25 L18.6 -36" stroke="${dk}" stroke-width="3" stroke-linecap="round"/><path d="M-16.6 -27 L-18.6 -36 M16.6 -27 L18.6 -36" stroke="${c}" stroke-width="0.9" stroke-linecap="round"/>
    ${P("M0 0 C8 0 13 6 11 11 C8 17 -8 17 -11 11 C-13 6 -8 0 0 0 Z M-24 10 L-15 5 L-13 11 L-17 18 L-15 11.6 Z M24 10 L15 5 L13 11 L17 18 L15 11.6 Z", pel2)}${D("M-4 -14 V-9 M0 -15 V-9 M4 -14 V-9 M-13 1 L-19 3 M13 1 L19 3", dk, 1.6, 0.85)}
    <g class="ulls">${[-7, 7].map(x => `<ellipse cx="${x}" cy="-3" rx="4" ry="3.4" fill="#ffc23f" stroke="${dk}" stroke-width="1.2"/><ellipse cx="${x}" cy="-3" rx="1.3" ry="2.9" fill="${dk}"/>`).join("")}</g>${P("M-3 3 H3 L0 6.6 Z", "#e08a84")}${D("M0 6.6 V9 M0 9 Q-3 12 -6 10 M0 9 Q3 12 6 10", dk, 1.3, 0.9)}`;
  const taca = p => p.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f(r * 0.7)}" fill="${dk}" opacity="0.75"/>`).join("");
  const salt = `<g transform="translate(4 4) scale(0.66)"><path d="M-8 -14 C6 -20 26 -18 34 -8 L48 4 L44 9 L28 2 L8 2 L-14 8 L-34 14 L-36 9 L-18 -2 Z" fill="${pel}" stroke="${c}" stroke-width="2.4" stroke-linejoin="round"/><path d="M34 -9 L42 -16 L45 -12 L38 -5 Z" fill="${dk}"/>${taca([[4, -10, 2.6], [14, -12, 2.6], [24, -9, 2.6], [10, -4, 2.2], [20, -3, 2.2]])}<g transform="translate(-24 -14) scale(0.86)">${cap}</g></g>`;
  Object.assign(TD_ART, { linx: { svg: `${runeBase(c)}${P("M12 106 C12 78 34 66 62 66 C92 66 109 82 109 106 Z", "#8fc0dc")}
      ${pc(0, `<g class="fel">${B("M98 74 L107 66 L111 71 L103 81 Z", dk, c, 1.8)}${B("M44 74 C56 58 86 56 98 72 C106 84 104 100 98 104 H48 C40 98 38 84 44 74 Z", pel, c, 2.4)}${taca([[66, 68, 3], [76, 66, 3], [87, 70, 3], [72, 76, 2.7], [83, 79, 2.7], [94, 82, 2.7], [68, 86, 2.5], [80, 90, 2.5]])}${D("M78 102 C74 92 80 82 92 84", c, 1.8, 0.7)}<g transform="translate(42 66) scale(1.12)">${cap}</g></g>`)}
      ${P("M8 106 C12 92 28 88 40 93 C52 86 68 88 76 95 C90 88 108 94 112 106 Q60 114 8 106 Z", SNOW)}${D("M22 102 Q34 96 46 101 M70 102 Q84 96 98 102", "#8fc0dc", 1.8, 0.9)}`,
    proj: salt, throw: { c: [52, 64] } } }); }

{ // Ren migrador: dret de perfil (mira a l'esquerra), amb les banyes grans, el collar blanc i l'esquella
  const c = G.cns, pel = "#5a4a52", pel2 = "#e8dce4", ba = "#e8c8a0";
  const banyes = N("M35 33 C29 25 33 14 25 4 M31.6 20 L21 17 M30 12 L20 9 M34 29 L23 28 M40 32 C46 25 60 22 63 6 M50 23.6 L58 27 M57.6 17.6 L66 19 M61 12 L55 5", ba, 2.8);
  const cosR = `${B("M34 42 C40 48 46 53 57 54 C70 51 85 52 93 60 C98 68 96 78 89 80 C76 84 58 84 48 80 C38 76 33 62 29 51 Z", pel, c, 2.4)}${P("M34 43 C40 50 45 55 52 57 C50 66 47 74 44 77 C37 71 32.6 60 30 51.4 Z", pel2)}${P("M93 60 C97 58 100 60 99 65 C98 68 96 69 95 67 Z", pel2)}`;
  const capR = `${B("M39 34 L51 30 L42 40 Z", pel, c, 1.6)}${B("M14 46 C14 40 23 35 31 32 C38 30 42 35 41 41 C39 48 30 51 24 53 C18 54.6 14 51 14 46 Z", pel, c, 2.2)}${P("M14.4 46 C14.8 42.6 18 40 21.6 38.4 C24 42 24 48 22 52.8 C17.6 53.6 14 50.6 14.4 46 Z", pel2)}${C(17, 44, 1.9, "#1a1218")}<g class="ulls">${C(31, 39, 2.7, "#1a1218")}${C(30.2, 38, 0.9, "#fff")}</g>`;
  const pota = (d, k) => `<g class="pt t${k}"><path d="${d}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${pel}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const dretes = pota("M56 78 L57 91 L56 104", 1) + pota("M80 78 L83 90 L81 104", 2) + pota("M45 76 L44 90 L43 104", 0) + pota("M90 74 L94 88 L92 104", 3);
  const corrent = pota("M56 78 L48 90 L34 94", 1) + pota("M80 78 L90 90 L104 92", 2) + pota("M45 76 L34 86 L22 86", 0) + pota("M90 74 L102 84 L112 80", 3);
  const terros = (x, y, r = 6) => `<path d="M${x - r} ${y + 2} Q${x - r} ${y - r} ${x} ${y - r} Q${x + r} ${y - r * 0.8} ${x + r} ${y + 2} Q${x} ${y + r * 0.8} ${x - r} ${y + 2} Z" fill="${SNOW}" stroke="#8fc0dc" stroke-width="1.4"/>`;
  Object.assign(TD_ART, { ren: { svg: `${runeBase(c)}${P("M16 106 Q28 97 46 102 Q66 96 84 102 Q98 97 108 106 Q60 113 16 106 Z", SNOW)}${dretes}${cosR}<g class="cr">${banyes}${capR}</g><path d="M36 45 C40 52 38 58 33 60" stroke="#ff6a5a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="33" cy="63" r="3.8" fill="#ffd23f" stroke="#fff" stroke-width="1"/>${pc(0, terros(34, 104))}${pc(1, terros(68, 105))}`,
    corre: `${corrent}${cosR}${banyes}${capR}`, proj: terros(0, 0, 8), throw: { c: [36, 98] } } }); }

// ---------------------------------------------------------------- les distraccions (viewBox 0-100, els peus a y ≈ 96)
const ull = (x, y, r, s = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${f(x - r * 0.3)}" cy="${f(y + r * 0.15)}" r="${f(r * 0.5)}" fill="#0a1a2a"/><path d="M${f(x - r * 1.2)} ${f(y - r * (s > 0 ? 1.2 : 0.4))} L${f(x + r * 1.2)} ${f(y - r * (s > 0 ? 0.4 : 1.2))}" stroke="#ff5a4a" stroke-width="2.8" stroke-linecap="round"/>`;
const ombra = (w, c = "#a8ecff") => `<ellipse cx="50" cy="96" rx="${w}" ry="4" fill="${c}" opacity="0.25"/>`, punxa = (x, y, w, h) => `<path d="M${x - w} ${y} H${x + w} L${x} ${y + h} Z" fill="#dff8ff"/>`;
Object.assign(TD_ENEMY_GLOW, { cursorgel: "#7fe8ff", barra99: "#7fe8ff", pantallablava: "#4a9aff", gota: "#5fb8f0", escarabatpi: "#e8b070", tollcreix: "#5fc8d8" });
Object.assign(TD_ENEMY_ART, {
  cursorgel: `${ombra(24)}${B("M32 12 V76 L46 63 L55 85 L67 80 L58 58 H78 Z", "#0c2438", "#7fe8ff", 3.4)}${ull(43, 40, 5, 1)}${ull(57, 46, 5, -1)}${punxa(38, 71, 3, 9)}${punxa(66, 58, 3.4, 10)}${punxa(74, 58, 2.4, 6)}`,
  // la finestra de càrrega, amb la barra quasi plena i dos peuets
  barra99: `${ombra(42)}${N("M30 84 V93 H22 M70 84 V93 H62", "#7fe8ff", 3.4)}${B("M10 24 H90 Q95 24 95 29 V79 Q95 84 90 84 H10 Q5 84 5 79 V29 Q5 24 10 24 Z", "#0c2034", "#7fe8ff", 3.6)}<path d="M5 37 H95" stroke="#7fe8ff" stroke-width="2"/>${C(12, 30.5, 2.4, "#ff5a4a")}${C(20, 30.5, 2.4, "#ffd23f")}${C(28, 30.5, 2.4, "#3fdc8a")}
    ${ull(38, 49, 6, 1)}${ull(62, 49, 6, -1)}<rect x="12" y="63" width="76" height="12" rx="6" fill="#04101c" stroke="#bfeefc" stroke-width="2"/><rect class="bfill" x="14.5" y="65.5" width="69" height="7" rx="3.5" fill="#5cf0a8"/><rect class="bshine" x="14.5" y="65.5" width="14" height="7" rx="3.5" fill="#fff" opacity="0.6"/>
    ${P("M6 25 Q10 14 24 18 Q34 10 48 17 Q62 11 72 18 Q88 13 94 25 Q50 30 6 25 Z", "#eaf8fd")}${[[14, 5, 9], [27, 3.6, 6], [73, 4, 7], [86, 5, 11]].map(([x, w, h]) => punxa(x, 84, w, h)).join("")}<text x="82" y="33.6" font-size="8.5" font-weight="800" text-anchor="middle" fill="#bfeefc" font-family="system-ui">99 %</text>`,
  // un monitor antic amb la pantalla blava i la cara trista de text
  pantallablava: `${ombra(40, "#4a9aff")}${B("M38 78 H62 L66 92 H34 Z", "#1a2634", "#9fb4c6", 2.6)}${B("M10 10 H90 Q95 10 95 15 V73 Q95 78 90 78 H10 Q5 78 5 73 V15 Q5 10 10 10 Z", "#1a2634", "#9fb4c6", 3.4)}<rect x="12" y="17" width="76" height="54" rx="3" fill="#0a4ad0"/><path d="M12 17 H88 V24 L12 58 Z" fill="#fff" opacity="0.07"/>
    ${C(28, 32, 4, "#fff")}${C(28, 47, 4, "#fff")}<path d="M50 27 Q38 39.5 50 52" stroke="#fff" stroke-width="4.6" fill="none" stroke-linecap="round"/><path d="M58 32 H81 M58 40 H76 M58 48 H79 M20 61 H62" stroke="#cfe0ff" stroke-width="3" stroke-linecap="round" opacity="0.85"/><rect class="bshine" x="67" y="58.6" width="5" height="6" fill="#fff"/>
    ${P("M12 17 H34 Q22 20 20 28 Q18 36 12 38 Z M88 71 H64 Q76 68 79 60 Q82 53 88 51 Z", "#dff4fd", 0.85)}${[[16, 4, 9], [26, 3, 6], [76, 3.4, 7], [86, 4, 10]].map(([x, w, h]) => punxa(x, 78, w, h)).join("")}`,
  gota: `${ombra(30, "#5fb8f0")}<ellipse cx="50" cy="93" rx="30" ry="5" fill="#2f86b8"/>${B("M50 8 C60 28 77 44 77 64 C77 81 65 91 50 91 C35 91 23 81 23 64 C23 44 40 28 50 8 Z", "#12486e", "#7fd0f8", 3.6)}${P("M33 62 C33 52 39 43 45 35 C43 47 39 55 40 68 C40 74 34 72 33 62 Z", "#dff8ff", 0.75)}${ull(43, 62, 5.6, 1)}${ull(61, 62, 5.6, -1)}${D("M44 76 Q52 71 60 76", "#dff8ff", 2.6, 1)}`,
  // l'escarabat de l'escorça: de perfil (mira a l'esquerra), èlitres ratllats, el cap ficat davall del pronot i serradures
  escarabatpi: `${ombra(42, "#e8b070")}${N("M34 78 L26 92 L20 93 M50 82 L46 94 M66 82 L72 94 M80 76 L90 90", "#a8683a", 3.6)}
    ${B("M42 30 C62 18 90 32 92 58 C93 74 82 82 66 82 H40 C36 66 36 46 42 30 Z", "#3a1e0e", "#e8a45a", 3.4)}${D("M48 34 C64 28 82 40 86 58 M46 44 C60 40 76 48 82 64 M45 54 C58 52 70 58 77 71 M44 64 C54 63 63 67 69 76", "#e8a45a", 1.8, 0.75)}
    ${B("M43 29 C28 26 14 38 13 54 C12 68 24 80 40 82 C36 66 36 46 43 29 Z", "#5a2c12", "#ffc07a", 3.2)}${B("M14 52 C6 54 4 64 9 71 C14 77 22 77 26 74 C18 69 14 62 14 52 Z", "#3a1e0e", "#e8a45a", 2.6)}${ull(24, 52, 5.4, 1)}
    ${N("M12 54 L4 44 L6 36", "#ffc07a", 2.4)}${C(6, 35, 3, "#ffc07a")}${N("M8 71 L1 75 M12 75 L6 81", "#ffe0b0", 2.6)}${[[4, 88], [12, 91], [18, 87], [86, 92]].map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="3" rx="1" fill="#e8c890" transform="rotate(${x * 7} ${x} ${y})"/>`).join("")}`,
  // un toll gros que s'alça, amb un avet tombat i un bloc de gel que s'hi enfonsen
  tollcreix: `${ombra(46, "#5fc8d8")}${N("M70 44 L86 10", "#a8683a", 3.6)}${B("M88 6 L94 20 L84 18 L90 30 L78 26 L80 36 L68 28 L74 22 L72 14 L80 16 Z", "#12301c", "#8fd45a", 2)}
    ${B("M4 88 C4 74 12 70 18 62 C22 48 34 40 46 44 C58 34 76 42 80 56 C92 62 97 74 96 88 Q50 98 4 88 Z", "#0f4458", "#5fd8e8", 3.6)}${P("M22 66 C26 54 34 49 44 51 C34 56 30 62 28 72 C26 78 20 74 22 66 Z", "#dff8ff", 0.6)}
    ${ull(42, 64, 7, 1)}${ull(64, 64, 7, -1)}${D("M42 82 Q54 74 66 82", "#dff8ff", 3.2, 1)}${B("M8 62 L16 48 L28 52 L26 66 Z", "#a8dcee", "#eafaff", 2)}${D("M10 88 Q20 83 30 88 M62 89 Q74 84 88 88", "#bff4fa", 2.2, 0.8)}`,
});
})();

// ================================================================ les peces d'equip del món 1 (les idees, triades per Marc el 23/12)
// Branquies de gebre (ajolot): tres branques de cristall a cada costat, amb les barbes a 60° com les del gebre de veritat. Creixen de la
// base a la punta, es trenquen i tornen a créixer, cada una al seu ritme
TD_AXO_WEAR.gebre = { noGills: true, back: (() => {
  const br = (L, k) => { let barb = ""; for (let i = 1; i < 6; i++) { const x = L * (0.14 + i * 0.145), b = L * (0.34 - Math.abs(i - 2.2) * 0.052), c = b * 0.5, s = b * 0.866; barb += `M${x.toFixed(1)} 0 l${c.toFixed(1)} ${(-s).toFixed(1)} M${x.toFixed(1)} 0 l${c.toFixed(1)} ${s.toFixed(1)} `; }
    return `<g class="gbr g${k}"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-6 0 H${L} ${barb}" stroke="#4aa8d8" stroke-width="5.4"/><path d="M-6 0 H${L} ${barb}" stroke="#c4f0ff" stroke-width="3"/><path d="M-6 0 H${L}" stroke="#fff" stroke-width="1.6"/></g><path d="M${L} -4 L${L + 7} 0 L${L} 4 L${L - 3} 0 Z" fill="#fff" stroke="#7fd0f0" stroke-width="1"/></g>`; };
  const side = f => [[-32, 42, -14], [0, 46, 0], [30, 42, 14]].map(([a, L, y], k) => `<g transform="translate(0 ${y}) rotate(${a})">${br(L, (k + f) % 3)}</g>`).join("");
  return `<g class="gebre"><g transform="translate(47 64) scale(-1 1)">${side(0)}</g><g transform="translate(145 64)">${side(1)}</g></g>`; })() };
// Gorro de llana (granoteta): de punt, amb la vora girada, les sanefes de flocs, les orelleres amb trena i el pompó amb neu
// (noHat: en lloc de la corona de fulles, 04-estudiant.js)
TD_ARTIFACT_WEAR.gorrollana = { noHat: true, back: [-1, 1].map(k => `<g transform="translate(${70 + k * 9} 0) scale(${k} 1)"><path d="M34 34 C46 32 56 42 55 56 C54 66 48 70 43 68 C36 60 34 48 34 34 Z" fill="#c8453a" stroke="#8e2c26" stroke-width="2"/><path d="M42 40 C49 43 51 52 49 60" stroke="#fdf3e4" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M47 68 C49 76 46 84 49 91" stroke="#fdf3e4" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M45.4 73 l4.4 2 M45.4 78 l4 2 M45.6 83 l4 2" stroke="#c8453a" stroke-width="1.5"/><path d="M45.6 95 L49 90 L53 95 M49 90 V97" stroke="#fdf3e4" stroke-width="2.2" stroke-linecap="round" fill="none"/></g>`).join(""), front: (() => {
  const f1 = v => v.toFixed(1), R = "#c8453a", D = "#8e2c26", W = "#fdf3e4", knit = (y, x0, x1) => { let d = ""; for (let x = x0; x < x1 - 1; x += 5) d += `M${x} ${y} l2.5 2.6 l2.5 -2.6 `; return d; };
  return `<g class="gorrollana" transform="translate(70 22) scale(1.1 1.06) translate(-70 0)"><path d="M36 20 C38 -4 54 -12 70 -12 C86 -12 102 -4 104 20 Z" fill="${R}" stroke="${D}" stroke-width="2"/><path d="M39 8 Q70 1 101 8 L103 16 Q70 9 37 16 Z" fill="${W}"/>
    <path d="${[46, 58, 70, 82, 94].map(x => { const y = 12.6 - Math.cos((x - 70) / 32 * 1.2) * 4; return `M${x - 3.4} ${y} h6.8 M${x - 1.8} ${y - 3} l3.6 6 M${x + 1.8} ${y - 3} l-3.6 6 `; }).join("")}" stroke="${R}" stroke-width="1.5" stroke-linecap="round"/>
    <path d="${knit(-6, 54, 86)}${knit(0, 44, 96)}" stroke="${D}" stroke-width="1.3" fill="none" opacity="0.6"/>
    <rect x="33" y="15" width="74" height="12" rx="6" fill="${W}" stroke="#d4bfa0" stroke-width="1.6"/><path d="${Array.from({ length: 11 }, (_, i) => `M${f1(39.6 + i * 6.1)} 17.6 v7 `).join("")}" stroke="#d4bfa0" stroke-width="1.6" stroke-linecap="round"/>
    <g class="pompo"><circle cx="70" cy="-17" r="9.5" fill="${W}" stroke="#d4bfa0" stroke-width="1.6"/><path d="M63 -20 l4 3 M70 -25 v5 M77 -20 l-4 3 M65 -11 l3 -3 M75 -11 l-3 -3" stroke="#d4bfa0" stroke-width="1.4" stroke-linecap="round"/><path d="M61.4 -20 Q64 -28 71 -27.4 Q78 -27 79 -19 Q74 -22 70 -20 Q65 -17.6 61.4 -20 Z" fill="#e8f8ff"/></g></g>`; })() };
