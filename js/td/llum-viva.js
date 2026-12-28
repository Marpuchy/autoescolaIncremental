// ===== ESTUDI: la llum de veres (PROVA; Marc, 28/12) =====
// La sala d'estudi i el món 1, il·luminats per la targeta gràfica en compte de pintats. Només en proves, amb un botó per a comparar-ho amb la llum pintada.
//   · La sala: l'habitació és de geometria de veres (parets, terra, sostre) i cada moble, un tros a la seua distància. Els dibuixos s'hi projecten amb la mateixa
//     càmera del generador (tools/sala-estudi.js), sense la llum pintada (.ll-p), i la llum es calcula a cada punt: distància, cara, ombres i l'aire.
//     El que es mou (.ls-dalt, el portal, el pergamí) seguix sent el dibuix de sempre, damunt del llenç, i es desplaça amb la seua profunditat.
//   · El món 1: el terra té relleu (el camí, enfonsat; les lloses) i el llenç va davall de les criatures. Els tirs també fan llum.
// Si no hi ha WebGL2 o es perd el context, es queda la llum pintada. La tria es guarda a part (LV_CLAU), mai a la partida.
const LV_CLAU = "estudi-llum-viva";
const tdLV = (() => {
  const quiet = matchMedia("(prefers-reduced-motion: reduce)");
  let on = false, falla = false; try { on = localStorage.getItem(LV_CLAU) === "1"; } catch { /* sense memòria */ }
  const pot = () => typeof tdA2Test === "function" && tdA2Test() && !falla;
  // ---------------------------------------------------------------- ferramentes de WebGL
  const QUAD = `#version 300 es
in vec2 p; out vec2 uv; uniform vec4 R; void main(){ uv = mix(R.xy, R.zw, p); gl_Position = vec4(p * 2. - 1., 0., 1.); }`;
  // el mateix, però només el tros del mapa on arriba una llum (vis: el que es veu)
  const QUAD_R = `#version 300 es
in vec2 p; out vec2 uv; uniform vec4 R, vis; void main(){ uv = mix(R.xy, R.zw, p); vec2 q = (uv - vis.xy) / vis.zw; gl_Position = vec4(q.x * 2. - 1., 1. - q.y * 2., 0., 1.); }`;
  function motor(cls) { // un llenç amb el seu context; es fa una vegada i es reaprofita
    const c = document.createElement("canvas"); c.className = cls; const gl = c.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "high-performance" }); if (!gl) return null;
    const M = { c, gl, prog: {}, viu: true }; c.addEventListener("webglcontextlost", ev => { ev.preventDefault(); M.viu = false; falla = true; canvia(false); });
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const S = (t, s) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); return h; };
    M.fes = (nom, vs, fs) => { const p = gl.createProgram(); gl.attachShader(p, S(gl.VERTEX_SHADER, vs)); gl.attachShader(p, S(gl.FRAGMENT_SHADER, fs)); gl.bindAttribLocation(p, 0, "p"); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); const u = {}; return M.prog[nom] = { p, u: n => n in u ? u[n] : u[n] = gl.getUniformLocation(p, n) }; };
    M.tex = (font, mips, T = gl.createTexture()) => { gl.bindTexture(gl.TEXTURE_2D, T); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, font); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); if (mips) gl.generateMipmap(gl.TEXTURE_2D); return T; };
    M.posa = (n, T, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, T); gl.uniform1i(n, i); };
    return M;
  }
  // un dibuix SVG solt → un llenç de w × h (l'SVG ha de portar-ho tot dins: els estils de la pàgina no hi arriben)
  const pinta = (dins, defs, [x, y, W, H], w, h) => new Promise((si, no) => { const i = new Image(); i.onload = () => { const c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d").drawImage(i, 0, 0, w, h); si(c); }; i.onerror = () => no(new Error("no s'ha pogut pintar un tros"));
    i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="${x} ${y} ${W} ${H}"><defs>${defs}</defs>${dins}</svg>`); });
  const rgb = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);
  const COMU = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform float T;
float gra(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
vec3 to(vec3 c){ c *= 1.05; c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14); return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }
`;

  // ================================================================ la sala d'estudi
  const SW = 4.5, SH = 4.5, SB = 9, F = 1500, REG = [-200, -100, 2000, 1100]; // la càmera del generador, i el tros de dibuix que es projecta
  const MOBLES = { // z: a quina distància; vol: com d'inflat (el que li dona volum); caixa: si és una caixa de veres
    planta: { z: 8.4, vol: 0.5 }, peu: { z: 6.8, vol: 0, caixa: [2.6, 0, 6.8, 3.3, 0.95, 7.5] }, prestatgeria: { z: 2.6, vol: 0, caixa: [-4.5, 0, 2.6, -4.05, 3.2, 5] }, bestiari: { z: 4.6, vol: 0.55 },
    llibres4: { z: 3.2, vol: 0.4 }, llibres3: { z: 2.1, vol: 0.4 }, estudiant: { z: 2.4, vol: 2.6, brilla: 0.22 }, grimori: { z: 2.3, vol: 0.55 }, bustia: { z: 1.7, vol: 0.9 } };
  const TAPEN = [[2.6, 0, 6.8, 3.3, 0.95, 7.5], [-4.5, 0, 2.6, -4.05, 3.2, 5], [3.64, 0, 4.55, 3.76, 0.95, 4.67], [3.4, 0.95, 4.42, 4, 1.15, 4.78], [-2.26, 0, 2.25, -2.14, 0.95, 2.37], [-2.5, 0.95, 2.12, -1.9, 1.15, 2.48], [-1.47, 0, 1.76, -1.39, 0.9, 1.84], [-1.62, 0.9, 1.63, -1.24, 1.29, 1.97], [1.58, 0, 2.25, 2.22, 1.02, 2.6], [-4.08, 0, 8.22, -3.72, 0.42, 8.58], [-3.7, 0, 3.2, -3.4, 0.22, 3.4]];
  const FLAMES = [[-2.2, 3.4, 6.5, 0], [-0.9, 3.8, 7.6, 1], [1.3, 3.6, 7.2, 0], [2.6, 3.3, 6, 0], [0.3, 3.55, 5, 0], ...[[-1, 5.8], [-1, 8.5], [1, 3.2], [1, 5.9], [1, 8.4]].map(([s, z]) => [s * (SW - 0.133), 2.79, z, 0])].map(([x, y, z, b], i) => ({ p: [x, i < 5 ? y + 0.13 : y, z], c: rgb(b ? "#4aa8ff" : "#ffae5c"), f: i < 5 ? (b ? 0.62 : 0.42) : 0.62 }));
  const FS_SALA = COMU + `
uniform vec2 cam; uniform vec4 reg; uniform sampler2D tex; uniform int mode; uniform float z0, vol, brilla, hot; uniform vec3 b0, b1; uniform vec2 px;
uniform vec3 Lp[12], Lc[12]; uniform vec3 K0[11], K1[11]; uniform vec3 portal; uniform float qual;
const vec3 SALA = vec3(4.5, 4.5, 9.);
float caixa(vec3 a, vec3 d, vec3 m, vec3 M){ vec3 i = 1. / d, t0 = (m - a) * i, t1 = (M - a) * i, n = min(t0, t1), f = max(t0, t1); float A = max(max(n.x, n.y), n.z), B = min(min(f.x, f.y), f.z); return A < B && B > 0.01 && A < .985 ? 0. : 1.; }
float lliure(vec3 a, vec3 b, int jo){ vec3 d = b - a; float v = 1.; for (int i = 0; i < 11; i++) { if (i == jo) continue; v *= caixa(a, d, K0[i], K1[i]); if (v < .5) break; } return v; }
// la lluna: es torna arrere pel raig fins a la paret del fons i es mira si ix per una finestra; com més lluny, més perduda la vora i més oberta
const vec3 LD = vec3(-.05, 1., .95);
float lluna(vec3 p){ float t = (9. - p.z) / LD.z; if (t < 0.) return 0.; vec2 q = p.xy + LD.xy * t; float s = .02 + .075 * t, v = 0.; for (float k = -1.; k < 2.; k += 2.) { vec2 h = q - vec2(3.1 * k, 0.); float d = h.y > 3.25 ? length(h - vec2(0., 3.25)) - .45 : max(abs(h.x) - .45, 1.8 - h.y); v += 1. - smoothstep(-s, s, d); } return v; }
int jo = -1;
vec3 llum(vec3 p, vec3 n, vec3 v, float esp, float g){
  vec3 L = vec3(.020, .021, .040) * (.75 + .25 * n.y);
  { vec3 d = normalize(vec3(-.45, .62, -.75)); L += vec3(.085, .080, .135) * pow(max(0., dot(n, d) * .5 + .5), 2.) * smoothstep(8., 1., p.z); } // la claror de l'habitació, darrere de qui mira: dona volum al que hi ha davant
  for (int i = 0; i < 12; i++) { vec3 d = Lp[i] - p; float r2 = dot(d, d), r = sqrt(r2); d /= r; float a = 1. / (r2 + .12) * smoothstep(5.5, 1.5, r); if (a < .002) continue; float c = max(0., dot(n, d) * .85 + .15); vec3 H = normalize(d + v); L += Lc[i] * a * (c + esp * pow(max(0., dot(n, H)), 40.) * 2.); }
  // el portal és una llum gran: uns quants punts repartits per l'el·lipse, i per això les ombres ixen amb la vora suau
  float N = qual > .5 ? 6. : 3.; for (float k = 0.; k < N; k++) { float w = (k + g) / N, a = w * 6.2832 * 1.618 * N, q = sqrt((k + .5) / N); vec3 S = vec3(cos(a) * q * 1.0, 2.05 + sin(a) * q * 1.3, 8.95), d = S - p; float r2 = dot(d, d); d /= sqrt(r2); float c = max(0., dot(n, d) * .9 + .1) * max(0., d.z); if (c <= 0.) continue; float s = lliure(p + n * .02, S, jo); vec3 H = normalize(d + v); L += portal * s * (c + esp * pow(max(0., dot(n, H)), 24.) * 1.6) * 15. / (r2 + 2.2) / N; }
  float m = lluna(p); if (m > .003) { vec3 d = normalize(LD); float c = max(0., dot(n, d)); if (c > 0.) L += vec3(.50, .64, 1.) * 1.35 * m * c * lliure(p + n * .02, p + LD * ((9. - p.z) / LD.z), jo); }
  return L; }
// el que es queda a l'aire: l'integral de cada llum al llarg de la mirada, i els raigs de la lluna a passos
vec3 aire(vec3 a, vec3 d, float t, float g){ vec3 A = vec3(0.); for (int i = 0; i < 12; i++) { vec3 q = a - Lp[i]; float b = dot(d, q), h = sqrt(max(1e-4, dot(q, q) - b * b)); h = max(h, .035); A += Lc[i] * (atan((t + b) / h) - atan(b / h)) * (i == 10 ? 0. : 1.) / h * .0065; }
  { vec3 q = a - vec3(0., 2.05, 8.7); float b = dot(d, q), h = sqrt(max(1e-4, dot(q, q) - b * b)); h = length(vec2(h, .9)); A += portal * (atan((t + b) / h) - atan(b / h)) / h * .035; }
  float n = qual > .5 ? 14. : 7., z = 0.; for (float k = 0.; k < n; k++) { float s = t * (k + g) / n; vec3 p = a + d * s; if (p.z > 3.) z += lluna(p) * exp(-(9. - p.z) * .22); } A += vec3(.50, .64, 1.) * z * t / n * .055; return A; }
vec4 mostra(vec2 s, float l){ return textureLod(tex, (s - reg.xy) / reg.zw, l); }
void main(){
  vec2 s = uv; vec3 C = vec3(cam.x, 1.7 + cam.y, -4.), R = vec3((s.x - 800.) / 1500. - cam.x / 13., (380. - s.y) / 1500. - cam.y / 13., 1.), D = normalize(R); float g = gra(gl_FragCoord.xy), rl = length(R); vec3 p, n; vec4 c; float esp = .25, guany = 6., t;
  if (mode == 0) { // l'habitació
    float tb = 13., tx = R.x > 0. ? (4.5 - C.x) / R.x : (-4.5 - C.x) / R.x, ty = R.y > 0. ? (4.5 - C.y) / R.y : -C.y / R.y; t = min(tb, min(tx, ty)); p = C + R * t; n = t == tb ? vec3(0., 0., -1.) : t == tx ? vec3(-sign(R.x), 0., 0.) : vec3(0., -sign(R.y), 0.);
    vec2 f = vec2(800. + p.x / (p.z + 4.) * 1500., 380. - (p.y - 1.7) / (p.z + 4.) * 1500.); c = mostra(f, 0.);
    // el relleu: les lloses del terra i les pedres de les parets tenen la vora rebaixada, i cada una està un poc torta
    vec2 w = n.y != 0. ? vec2(p.x, p.z - 1.2) / .9 : n.x != 0. ? vec2(p.z, p.y) / vec2(1.2, .6) : vec2(p.x, p.y) / vec2(1.2, .6); if (n.y == 0.) w.x += .5 * mod(floor(w.y), 2.); vec2 id = floor(w), q = fract(w) - .5, e = smoothstep(.44, .5, abs(q)) * sign(q); float r1 = fract(sin(dot(id, vec2(12.9, 78.2))) * 43758.5), r2 = fract(r1 * 91.7);
    vec2 k = e * .55 + (vec2(r1, r2) - .5) * .07; float lluny = smoothstep(13., 5., t); k *= mix(.35, 1., lluny); if (n.y > 0.) n = normalize(n + vec3(k.x, 0., k.y)); else if (n.y == 0.) n = normalize(n + (n.x != 0. ? vec3(0., k.y, k.x) : vec3(k.x, k.y, 0.)) * .8);
    esp = n.y > .5 ? .5 : .08; guany = n.y > .5 ? 7. : 6.;
  } else { t = z0 + 4.; p = C + R * t; vec2 f = s + 1500. * vec2(cam.x, -cam.y) * (1. / t - 1. / 13.); c = mostra(f, 0.); if (c.a < .02) discard; n = vec3(0., 0., -1.); guany = 3.;
    if (mode == 2) { vec3 i = 1. / R, a = (b0 - C) * i, b = (b1 - C) * i, m = min(a, b); float A = max(max(m.x, m.y), m.z); vec3 h = C + R * A; if (all(greaterThan(h, b0 - .03)) && all(lessThan(h, b1 + .03))) { p = h; n = A == m.x ? vec3(-sign(R.x), 0., 0.) : A == m.y ? vec3(0., -sign(R.y), 0.) : vec3(0., 0., -1.); } }
    else { // un dibuix pla, inflat: la seua silueta, desenfocada, fa de relleu
      vec2 h = vec2(0.); for (float l = 3.; l < 7.; l++) { float q = exp2(l) * .9 * px.x; h += (vec2(mostra(f + vec2(q, 0.), l).a, mostra(f + vec2(0., q), l).a) - vec2(mostra(f - vec2(q, 0.), l).a, mostra(f - vec2(0., q), l).a)); } n = normalize(vec3(-h.x * vol, h.y * vol, -1.)); p.z -= .12 * vol; } }
  vec3 alb = pow(c.rgb / max(c.a, .001), vec3(2.2)), v = -D; float M = max(alb.r, max(alb.g, alb.b)), neo = smoothstep(.22, .7, M - min(alb.r, min(alb.g, alb.b)));
  bool fin = mode == 0 && p.z > 8.99 && (p.y > 3.25 ? length(vec2(abs(p.x) - 3.1, p.y - 3.25)) < .43 : abs(abs(p.x) - 3.1) < .43 && p.y > 1.83); // (el cel de la finestra no rep llum: en té)
  vec3 base = mode == 0 ? min(alb * mix(guany, 1., smoothstep(.01, .06, M)) + .010, vec3(.95)) : min(alb * 1.6 + .016, vec3(.95));
  vec3 L = llum(p, n, v, esp, g); float ac = 1.; if (mode == 0 && n.y > .5) for (int i = 0; i < 11; i++) { if (K0[i].y > .01) continue; vec2 q = max(max(K0[i].xz - p.xz, p.xz - K1[i].xz), 0.); ac *= mix(.35, 1., smoothstep(0., .28, length(q))); }
  vec3 r = base * L * ac * 1.15 + alb * (brilla + (mode == 0 ? .5 * neo : .05)) + hot * (base * .25 + vec3(.02, .017, .04)); if (fin) r = alb * 1.5 + vec3(.006, .010, .030); r += aire(C, D, t * rl, g); r *= 1. - .35 * smoothstep(.55, 1.05, length((s - vec2(800., 450.)) / vec2(1100., 700.)));
  o = vec4(to(r) + (g - .5) / 255., 1.) * c.a; if (mode == 0) o = vec4(o.rgb / max(c.a, .001), 1.); }`;
  const sala = { M: null, peces: {}, cam: [0, 0], cap: [0, 0], clau: "", raf: 0,
    toca: () => on && pot() && !$("td-lobby").hidden && tdRoom === "informatic",
    async munta() { // la crida tdRenderLobby cada vegada que pinta la sala
      const box = $("td-lobby-scene"), svg = box.querySelector("svg"); box.classList.toggle("lv", false); this.box = box; this.svg = svg; if (!this.toca()) { this.M?.c.remove(); return; }
      if (!this.M) { this.M = motor("lv-llenc"); if (!this.M) { falla = true; return; } this.M.fes("sala", QUAD, FS_SALA); }
      const grups = {}; for (const g of svg.querySelectorAll("[data-v]")) { const k = g.cloneNode(true); k.querySelectorAll(".ll-p, .ls-dalt").forEach(e => e.remove());
        // el que mou el CSS (la bandereta, la carta de la bústia) es copia com està ara
        const A = g.querySelectorAll(".td-mailbox-flag, .td-mailbox-letter"), B = k.querySelectorAll(".td-mailbox-flag, .td-mailbox-letter"); A.forEach((e, i) => { const s = getComputedStyle(e); B[i].style.cssText = `transform-origin:${e.style.transformOrigin || "0 0"};transform:${s.transform};opacity:${s.opacity};animation:none`; });
        (grups[g.dataset.v] ||= []).push(new XMLSerializer().serializeToString(k)); }
      const defs = [...svg.querySelectorAll(":scope > defs")].map(d => d.innerHTML).join(""), torn = this.torn = (this.torn || 0) + 1, q = Math.min(1.5, Math.max(0.6, devicePixelRatio * box.clientWidth / 1600));
      try { await Promise.all(Object.entries(grups).map(async ([nom, L]) => { const s = L.join(""), P = this.peces[nom] ||= {}; if (P.s === s && P.q === q) return; const c = await pinta(s, defs, REG, Math.round(REG[2] * q), Math.round(REG[3] * q)); if (torn !== this.torn) return; P.s = s; P.q = q; P.T = this.M.tex(c, true, P.T); })); } catch (e) { console.error(e); falla = true; return; }
      if (torn !== this.torn || !this.toca()) return; box.append(this.M.c); box.classList.add("lv"); this.dalt = [...svg.querySelectorAll(".ls-dalt, .sl-scroll, .hub-hit, .td-egg")].map(e => ({ e, z: this.fons(e), b: e.getAttribute("transform") || "" })); this.corre(); },
    fons(e) { if (e.dataset.z) return +e.dataset.z; const k = e.dataset.td || ""; if (e.dataset.egg) return e.dataset.egg === "inf-flama" ? 7.6 : e.dataset.egg === "inf-fitxa" ? 2.15 : 9; return { grimori: 2.3, bestiary: 4.6, upgrades: 7.1, student: 2.4, mail: 1.7, study: 3.5, gacha: 4.3 }[k] ?? 9; },
    corre() { cancelAnimationFrame(this.raf); const f = now => { if (!this.toca() || !this.M.c.isConnected || !this.M.viu) { this.box.classList.remove("lv"); return; } this.raf = requestAnimationFrame(f); if (document.hidden) return; mesura(now); this.pinta(now / 1000); }; this.raf = requestAnimationFrame(f); },
    pinta(t) {
      const { M, peces, cam } = this, { gl, c } = M, w = this.box.clientWidth, h = this.box.clientHeight, dpr = Math.min(1.5, devicePixelRatio, Math.sqrt(1.7e6 / (w * h))) * fi.k, W = Math.round(w * dpr), H = Math.round(h * dpr); if (!w || !peces.sala?.T) return; if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
      const q = quiet.matches; for (let i = 0; i < 2; i++) cam[i] += ((q ? 0 : this.cap[i]) - cam[i]) * 0.07;
      const k = Math.min(w / 1600, h / 900), x0 = 800 - w / k / 2, y0 = 450 - h / k / 2; gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const { p, u } = M.prog.sala; gl.useProgram(p); gl.uniform4f(u("R"), x0, y0 + h / k, x0 + w / k, y0); gl.uniform2f(u("cam"), ...cam); gl.uniform4f(u("reg"), ...REG); gl.uniform2f(u("px"), 1 / peces.sala.q, 0); gl.uniform1f(u("qual"), fi.k > 0.7 ? 1 : 0);
      const tem = i => q ? 1 : 0.88 + 0.12 * Math.sin(t * (7 + i % 3) + i * 9) * Math.sin(t * 3.1 + i * 5) + 0.07 * Math.sin(t * 17 + i * 3);
      const L = [...FLAMES.map((f, i) => [f.p, f.c, f.f * tem(i)]), [[0, 0.35, 4.3], rgb("#ff4fb4"), q ? 0.3 : 0.3 + 0.12 * Math.sin(t * 1.4)], [[2.95, 1.5, 7.1], rgb("#5fe0ff"), 0.22]]; gl.uniform3fv(u("Lp"), L.flatMap(l => l[0])); gl.uniform3fv(u("Lc"), L.flatMap(l => l[1].map(v => v * l[2])));
      gl.uniform3fv(u("K0"), TAPEN.flatMap(b => b.slice(0, 3))); gl.uniform3fv(u("K1"), TAPEN.flatMap(b => b.slice(3))); const bat = (q ? 1 : 1 + 0.1 * Math.sin(t * 0.9)) * 1.5; gl.uniform3f(u("portal"), 0.40 * bat, 0.25 * bat, 1.0 * bat);
      const calent = this.box.querySelector(".td-art.hot")?.dataset.spot, SP = { grimori: "grimori", bestiary: "bestiari", upgrades: "peu", study: "prestatgeria", student: "estudiant", mail: "bustia" }[calent];
      const tros = (nom, mode, m = {}) => { const P = peces[nom]; if (!P?.T) return; M.posa(u("tex"), P.T, 0); gl.uniform1i(u("mode"), mode); gl.uniform1f(u("z0"), m.z || 9); gl.uniform1f(u("vol"), m.vol || 0); gl.uniform1f(u("brilla"), m.brilla || 0); gl.uniform1f(u("hot"), nom === SP ? 1 : 0); if (m.caixa) { gl.uniform3f(u("b0"), ...m.caixa.slice(0, 3)); gl.uniform3f(u("b1"), ...m.caixa.slice(3)); } gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
      tros("sala", 0); for (const [nom, m] of Object.entries(MOBLES).sort((a, b) => b[1].z - a[1].z)) tros(nom, m.caixa ? 2 : 1, m);
      if (this.dalt && (Math.abs(cam[0] - (this.ux ?? 9)) > 0.0006 || Math.abs(cam[1] - (this.uy ?? 9)) > 0.0006)) { [this.ux, this.uy] = cam; for (const d of this.dalt) { const g = F * (1 / 13 - 1 / (d.z + 4)), dx = cam[0] * g, dy = -cam[1] * g; d.e._dx = dx; d.e._dy = dy; d.e.setAttribute("transform", `translate(${dx.toFixed(2)} ${dy.toFixed(2)}) ${d.b}`); } }
    } };
  // on mira la càmera: segons el ratolí o com s'inclina el mòbil
  addEventListener("pointermove", ev => { if (ev.pointerType !== "touch") sala.cap = [(ev.clientX / innerWidth - 0.5) * 0.5, -(ev.clientY / innerHeight - 0.5) * 0.2]; }, { passive: true });
  addEventListener("deviceorientation", ev => { if (ev.gamma == null) return; sala.cap = [Math.max(-1, Math.min(1, ev.gamma / 25)) * 0.25, Math.max(-1, Math.min(1, (ev.beta - 45) / 25)) * -0.1]; }, { passive: true });

  // ================================================================ el món 1, la Biblioteca Arcana
  // El terra, amb relleu: el camí s'enfonsa entre les lloses. Primer es guarda a quina distància és cada punt del camí (es fa una vegada); a cada quadre, cada
  // llum pinta el seu cercle (només on arriba) i les va sumant; i al final es junten el dibuix, la llum i la claror de l'aire.
  const FS_DIST = COMU + `uniform vec4 S[48]; uniform int nS; void main(){ float d = 1e4; for (int i = 0; i < nS; i++) { vec2 a = S[i].xy, b = S[i].zw - a, q = uv - a; d = min(d, length(q - b * clamp(dot(q, b) / dot(b, b), 0., 1.))); } o = vec4(clamp((d - 43.) / 128. + .5, 0., 1.), 0., 0., 1.); }`;
  const RELLEU = `uniform sampler2D dist; uniform vec4 vis;
float dc(vec2 p){ return (textureLod(dist, (p - vis.xy) / vis.zw, 0.).r - .5) * 128.; }
float alt(vec2 p){ return smoothstep(-9., 5., dc(p)) * 26.; } // (el camí, a 0; les lloses, a 26)
vec3 nor(vec2 p){ float e = 2.; vec2 g = vec2(alt(p + vec2(e, 0.)) - alt(p - vec2(e, 0.)), alt(p + vec2(0., e)) - alt(p - vec2(0., e))) / (2. * e);
  float dins = step(dc(p), -6.); vec2 w = dins > .5 ? p / vec2(50., 50.) : p / 100., id = floor(w), q = fract(w) - .5, k = smoothstep(.45, .5, abs(q)) * sign(q); float r1 = fract(sin(dot(id, vec2(12.9, 78.2))) * 43758.5), r2 = fract(r1 * 91.7); return normalize(vec3(-g * .9 + k * .16 + (vec2(r1, r2) - .5) * .03, 1.)); }
`;
  const FS_LLUM = COMU + RELLEU + `uniform vec3 Lp, Lc; uniform float Lr; uniform vec4 oc[24]; uniform int nO, jo;
void main(){ vec2 d2 = Lp.xy - uv; float r = length(d2); if (r > Lr) discard; float h = alt(uv); vec3 P = vec3(uv, h), d = Lp - P; float l = length(d); d /= l; vec3 n = nor(uv);
  float a = 1. / (1. + l * l / 8000.) * pow(1. - smoothstep(0., 1., r / Lr), 1.2), c = max(0., dot(n, d) * .72 + .28); vec3 H = normalize(d + vec3(0., 0., 1.)); float s = pow(max(0., dot(n, H)), 60.) * .8, v = 1., g = gra(gl_FragCoord.xy);
  // la vora de les lloses fa ombra dins del camí
  for (float k = 0.; k < 9.; k++) { float t = (k + g) / 9.; t *= min(1., 130. / max(r, 1.)); v = min(v, 1. - .75 * smoothstep(0., 9., alt(uv + d2 * t) - (h + (Lp.z - h) * t))); }
  // i les criatures i les distraccions, també: cada una és un pal gros que tapa el que té darrere
  for (int i = 0; i < nO; i++) { if (i == jo) continue; vec2 q = oc[i].xy - uv; float t = dot(q, d2) / (r * r); if (t < 0. || t > .96) continue; float e = length(q - d2 * t), z = h + (Lp.z - h) * t, R = oc[i].z; v *= 1. - (1. - smoothstep(R * .35, R * (1. + t * .2) + r * .03, e)) * smoothstep(oc[i].w + 26., oc[i].w * .6, z - 26.) * .92; }
  o = vec4(Lc * a * (c + s) * v, 1.); }`;
  const FS_FINAL = COMU + RELLEU + `uniform sampler2D tex, llum; uniform vec3 Gp[24], Gc[24]; uniform int nG; uniform float clar;
void main(){ vec4 c = textureLod(tex, (uv - vis.xy) / vis.zw, 0.); vec3 alb = pow(c.rgb, vec3(2.2)); float d = dc(uv), dins = 1. - smoothstep(-9., 5., d), M = max(alb.r, max(alb.g, alb.b)); vec3 n = nor(uv);
  vec3 pedra = mix(vec3(.105, .110, .165), vec3(.150, .150, .215), dins); vec2 id = floor(uv / (dins > .5 ? 50. : 100.)); pedra *= .93 + .14 * fract(sin(dot(id, vec2(41.3, 17.7))) * 9631.7);
  vec3 b = pedra + alb * 1.6; vec3 L = texelFetch(llum, ivec2(gl_FragCoord.xy), 0).rgb * 4.; vec3 amb = vec3(.045, .050, .090) * (.55 + .45 * n.z) * mix(1., .75, dins * smoothstep(-30., 0., d)) * clar;
  vec3 r = b * (amb + L) + alb * .35; for (int i = 0; i < nG; i++) { float q = length(uv - Gp[i].xy) / Gp[i].z; r += Gc[i] * exp(-q * q * 5.); } o = vec4(to(r * 1.5) + (gra(gl_FragCoord.xy) - .5) / 255., 1.); }`;
  const mon = { M: null, raf: 0, vista: "",
    toca: () => typeof tdb === "undefined" || !tdb || (tdb.world.base || tdb.world).id !== 1 ? null : on && pot() && !$("td-battle").hidden,
    async munta() { // la crida tdbBuildView, i en canviar de mida
      const map = $("tdb-map"); map?.classList.remove("lv"); if (!this.toca()) { this.M?.c.remove(); return; }
      if (!this.M) { this.M = motor("lv-llenc"); if (!this.M) { falla = true; return; } const { gl } = this.M; this.flot = !!gl.getExtension("EXT_color_buffer_float") || !!gl.getExtension("EXT_color_buffer_half_float"); this.M.fes("dist", QUAD, FS_DIST); this.M.fes("llum", QUAD_R, FS_LLUM); this.M.fes("final", QUAD, FS_FINAL); }
      const torn = this.torn = (this.torn || 0) + 1, V = tdb.view, w = map.clientWidth, h = map.clientHeight; if (!w || !h) return; const k = Math.min(w / V[2], h / V[3]), vis = [V[0] - (w / k - V[2]) / 2, V[1] - (h / k - V[3]) / 2, w / k, h / k], q = Math.min(1.5, devicePixelRatio, Math.sqrt(1.9e6 / (w * h)));
      const bg = $("tdb-bg").cloneNode(true); bg.querySelector("rect[fill^='url(#tdb-vig']")?.remove(); let c; try { c = await pinta(new XMLSerializer().serializeToString(bg), "", vis, Math.round(w * q), Math.round(h * q)); } catch (e) { console.error(e); return; } if (torn !== this.torn || !this.toca()) return;
      const { M } = this, { gl } = M; this.vis = vis; this.q = q; this.T = M.tex(c, false, this.T); const seg = []; for (const C of tdb.paths) { const P = C.pts || (C.points || []); if (P.length) for (let i = 1; i < P.length; i++) seg.push([...tdbS(...P[i - 1]), ...tdbS(...P[i])]); else { let a = C.at(0); for (let d = 40; d < C.total + 40; d += 40) { const b = C.at(Math.min(C.total, d)), z = seg.at(-1), A = tdbS(...a), B = tdbS(...b); if (z && Math.abs((z[2] - z[0]) * (B[1] - z[1]) - (z[3] - z[1]) * (B[0] - z[0])) < 1) { z[2] = B[0]; z[3] = B[1]; } else seg.push([...A, ...B]); a = b; } } }
      // a quina distància del camí és cada punt
      const D = this.D ||= {}, dw = Math.round(w * q / 2), dh = Math.round(h * q / 2); D.T ||= gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, D.T); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, dw, dh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
      D.F ||= gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, D.F); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, D.T, 0); gl.viewport(0, 0, dw, dh); gl.disable(gl.BLEND); const { p, u } = M.prog.dist; gl.useProgram(p); gl.uniform4f(u("R"), vis[0], vis[1], vis[0] + vis[2], vis[1] + vis[3]); const S = seg.slice(0, 48); gl.uniform4fv(u("S"), S.flat()); gl.uniform1i(u("nS"), S.length); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      $("tdb-svg").before(M.c); map.classList.add("lv"); this.corre(); },
    corre() { cancelAnimationFrame(this.raf); const f = now => { if (!this.toca() || !this.M.c.isConnected || !this.M.viu) { $("tdb-map")?.classList.remove("lv"); return; } this.raf = requestAnimationFrame(f); if (document.hidden) return; mesura(now); this.pinta(now / 1000); }; this.raf = requestAnimationFrame(f); },
    pinta(t) {
      const { M, vis } = this, { gl, c } = M, map = $("tdb-map"), w = map.clientWidth, h = map.clientHeight, dpr = this.q * fi.k, W = Math.round(w * dpr), H = Math.round(h * dpr); if (!w) return;
      if (c.width !== W || c.height !== H || !this.LF) { c.width = W; c.height = H; this.LT ||= gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.LT); if (this.flot) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, W, H, 0, gl.RGBA, gl.HALF_FLOAT, null); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); this.LF ||= gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.LF); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.LT, 0); }
      const q = quiet.matches, tem = i => q ? 1 : 0.92 + 0.08 * Math.sin(t * (6 + i % 3) + i * 7) * Math.sin(t * 2.7 + i * 4), col = s => s.split(",").map(v => (v / 255) ** 2.2);
      // les llums de sempre (el cristall, els fanals, les criatures) i, a més, cada tir que vola
      const L = tdbLlum.llums().map((l, i) => ({ x: l.x, y: l.y + (l.terra || 0) * 0.55, z: l.slot != null ? 62 : 78, c: col(l.c), f: l.f * tem(i) * (l.slot != null ? 1.5 : l.r > 500 ? 1.5 : 1.3), r: l.r * 1.75, slot: l.slot }));
      for (const p of tdb.projs.slice(0, 14)) { const [x, y] = [p.x, p.y]; if (!Number.isFinite(x)) continue; const D = TD_DEFENDERS[p.t.id]; L.push({ x, y: y + 22, z: 40, c: rgb(TD_GLOW[D.subj] || "#c8d2ff"), f: 0.75, r: 210, tir: 1 }); }
      const O = [...Object.values(tdb.towers).map(T => { const [x, y] = tdbS(...tdb.world.slots[T.slot]); return { v: [x, y + 32, 17, 62], slot: T.slot }; }), { v: [...(([x, y]) => [x, y + 58])(tdbS(...tdb.world.student)), 58, 46], slot: -1 }, ...tdb.enemies.filter(e => e.hp > 0).slice(0, 12).map(e => { const [x, y] = tdbS(...tdbPos(e)); return { v: [x, y, e.size * 0.2, e.size * 0.62] }; })].slice(0, 24);
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.LF); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); { const { p, u } = M.prog.llum; gl.useProgram(p); M.posa(u("dist"), this.D.T, 0); gl.uniform4f(u("vis"), ...vis); gl.uniform4fv(u("oc[0]"), O.flatMap(o => o.v)); gl.uniform1i(u("nO"), O.length);
        for (const l of L) { gl.uniform4f(u("R"), l.x - l.r, l.y - l.r, l.x + l.r, l.y + l.r); gl.uniform3f(u("Lp"), l.x, l.y, l.z); gl.uniform3f(u("Lc"), ...l.c.map(v => v * l.f * 0.25 * 2.2)); gl.uniform1f(u("Lr"), l.r); gl.uniform1i(u("jo"), l.slot != null ? O.findIndex(o => o.slot === l.slot) : -1); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.disable(gl.BLEND); { const { p, u } = M.prog.final, G = L.slice(0, 24); gl.useProgram(p); gl.uniform4f(u("R"), vis[0], vis[1] + vis[3], vis[0] + vis[2], vis[1]); gl.uniform4f(u("vis"), ...vis); M.posa(u("tex"), this.T, 0); M.posa(u("dist"), this.D.T, 1); M.posa(u("llum"), this.LT, 2); gl.uniform1f(u("clar"), 1); gl.uniform3fv(u("Gp[0]"), G.flatMap(l => [l.x, l.y - 26, l.tir ? 70 : l.r * 0.34])); gl.uniform3fv(u("Gc[0]"), G.flatMap(l => l.c.map(v => v * l.f * (l.tir ? 0.10 : 0.035)))); gl.uniform1i(u("nG"), G.length); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    } };

  // ---------------------------------------------------------------- com va, i la qualitat: si no arriba a 40 quadres per segon, es pinta amb menys punts
  const fi = { k: 1, n: 0, t: 0, fps: 0 };
  function mesura(now) { fi.n++; if (!fi.t) fi.t = now; if (now - fi.t < 1000) return; fi.fps = Math.round(fi.n * 1000 / (now - fi.t)); fi.n = 0; fi.t = now; if (on && fi.fps < 40 && fi.k > 0.4) fi.k = Math.max(0.4, fi.k * 0.8); boto(); }

  // ================================================================ el botó de proves
  let B = null; const lloc = () => sala.box && !$("td-lobby").hidden && tdRoom === "informatic" ? "sala" : typeof tdb !== "undefined" && tdb && !$("td-battle").hidden && mon.toca() !== null ? "mon" : null;
  function boto() { const l = typeof tdA2Test === "function" && tdA2Test() && lloc(); if (!l) { B?.remove(); B = null; return; } if (!B) { B = document.createElement("button"); B.id = "lv-boto"; B.className = "small secondary"; B.addEventListener("click", () => canvia(!on)); document.body.append(B); }
    B.textContent = falla ? "💡 Ací no hi ha targeta gràfica per a la llum de veres" : `💡 Llum ${on ? "de veres" : "pintada"} · ${fi.fps || "…"} fps${on && fi.k < 1 ? ` · qualitat ${Math.round(fi.k * 100)} %` : ""}`; B.setAttribute("aria-pressed", on); }
  // amb la llum pintada també es mesura, per a comparar
  { const f = now => { requestAnimationFrame(f); if (!B || on || document.hidden) return; mesura(now); }; requestAnimationFrame(f); } setInterval(() => { if (!!B !== !!lloc()) boto(); }, 700);
  function canvia(v) { on = v && !falla; try { localStorage.setItem(LV_CLAU, on ? "1" : "0"); } catch { /* sense memòria */ } fi.n = fi.t = fi.fps = 0; fi.k = 1; if (!$("td-lobby").hidden) tdRenderLobby(); if (typeof tdb !== "undefined" && tdb && !$("td-battle").hidden) mon.munta(); boto(); }
  addEventListener("resize", () => { clearTimeout(mon.tr); mon.tr = setTimeout(() => { if (mon.toca()) mon.munta(); }, 220); });
  return { sala, mon, motor, pinta, rgb, COMU, QUAD, mesura, fi, quiet, canvia, get on() { return on; }, pot, falla(e) { console.error(e); falla = true; canvia(false); } };
})();
