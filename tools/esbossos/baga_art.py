# Escriu js/data/td-baga-art.js: un personatge de l'Estació en quatre etapes (0-3), amb el mateix format que td-estacio-art.js (cos, amb @@U@@ i @@B@@; car: ulls, boca,
# boca oberta). @@J0@@…@@J4@@: els colors que tria qui juga. Ús: python3 tools/esbossos/baga_art.py
import json, math, os, re
E = lambda x, y, rx, ry, c, r=0, o=1: f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{c}"' + (f' opacity="{o}"' if o != 1 else "") + (f' transform="rotate({r} {x:.1f} {y:.1f})"' if r else "") + "/>"
P = lambda d, c, s="": f'<path d="{d}" fill="{c}" {s}/>'
L = lambda d, c, w: f'<path d="{d}" stroke="{c}" stroke-width="{w:.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
B0, CL, OM, PO, P2, LL, UL, GA, IN = "#c9c0ea", "#e9e5f8", "#a79cd0", "#7d6fb0", "#e9e5f8", "#fbfaff", "#4b3d86", "#f2a7bd", "#1f1836"
def pel(x, y, rx, ry, n, h, c):
    q = [(x + (rx + (h if i % 2 else 0)) * math.cos(math.pi * i / n), y + (ry + (h if i % 2 else 0)) * math.sin(math.pi * i / n)) for i in range(2 * n)]
    return P("M" + "L".join(f"{a:.1f} {b:.1f}" for a, b in q) + "Z", c, f'stroke="{c}" stroke-width="3" stroke-linejoin="round"')
def didal(cx, cy, q, gir, c=("#e8b84a", "#b07f22", "#fff0b8")):
    return f'<g transform="translate({cx:.1f} {cy:.1f}) rotate({gir}) scale({q})">' + P("M-34 0L-26 -46Q-24 -58 0 -58Q24 -58 26 -46L34 0Z", c[0]) + P("M10 -57Q24 -56 26 -46L34 0H16Z", c[1]) + "".join(E(a, b, 2.6, 2.6, c[1]) for a, b in ((-16, -44), (-4, -46), (-19, -32), (-7, -33), (5, -33), (-21, -20), (-9, -20), (4, -20))) + P("M-38 -4H38V7H-38Z", c[0]) + P("M-38 -4H38V0H-38Z", c[2]) + "</g>"
def etapa(s):
    H = [64, 60, 55, 50][s]; B = [38, 43, 48, 54][s]; G = [24, 40, 58, 76][s]; by = -(G * 0.5 + B * 0.78); hy = by - B * 0.72 - H * 0.66; w = [9, 9.5, 10, 10.5][s]
    o = E(0, 1, B + G * 0.8, 6, "#000", 0, 0.25)
    def pota(k, i):
        a = B * 0.72; gx = B * 0.72 + G * (0.62 - i * 0.13); gy = by - G * (0.34 - i * 0.2) + i * 5; fx = B * 0.6 + G * (0.98 - i * 0.24) + (2 - i) * 4; m = lambda t: (gx + (fx - gx) * t, gy * (1 - t)); u, v = m(0.45), m(0.66)
        return L(f"M{k*a:.1f} {by + i*7 - 6:.1f}L{k*gx:.1f} {gy:.1f}", OM, w) + L(f"M{k*gx:.1f} {gy:.1f}L{k*fx:.1f} 0", PO, w * 0.86) + f'<path d="M{k*u[0]:.1f} {u[1]:.1f}L{k*v[0]:.1f} {v[1]:.1f}" stroke="{P2}" stroke-width="{w*0.86:.1f}"/>' + E(k * gx, gy, w * 0.56, w * 0.56, B0)
    o += "".join(pota(k, i) for i in (0, 1) for k in (-1, 1)) + pel(0, by, B, B * 0.92, 20, 5, B0) + E(-3, by - 1, B * 0.86, B * 0.78, CL) + E(B * 0.5, by + B * 0.2, B * 0.36, B * 0.62, OM, 0, 0.35)
    if s == 2: # una mànega llarga i una curta, ratlles que no lliguen
        o += P(f"M{-B*1.04:.1f} {by-B*0.45:.1f}Q0 {by-B*0.95:.1f} {B*1.04:.1f} {by-B*0.45:.1f}L{B*1.1:.1f} {by+B*0.72:.1f}L{-B*1.0:.1f} {by+B*0.46:.1f}Z", "@@J0@@", 'stroke="#4a2a3a" stroke-width="3" stroke-linejoin="round"')
        for j in range(3): yy = by - B * 0.36 + j * B * 0.34; o += f'<path d="M{-B*1.0:.1f} {yy:.1f}L{B*1.05:.1f} {yy + 3 + j*5:.1f}" stroke="@@J{j+1}@@" stroke-width="{7 + j*2}"/>'
        o += E(-B * 0.3, by - B * 0.02, 6, 6, "@@J4@@") + E(B * 0.42, by + B * 0.3, 8, 7, "@@J4@@") + L(f"M{B*0.9:.1f} {by+B*0.7:.1f}q8 10 2 22", "@@J1@@", 3)
    o += "".join(pota(k, 3) for k in (-1, 1)); ma = [(B * 0.95, by - 8, B * 0.62, by - 24), (B + 8, by + 4, B * 0.42, by + 12), (B + 12, by - 4, B + 24, by - 38), (B + 10, by + 6, B * 0.4, by + 16)][s]
    o += pel(0, hy, H, H * 0.88, 26, 5.5, B0) + E(-3, hy - 2, H * 0.92, H * 0.78, CL) + E(-H * 0.4, hy - H * 0.42, H * 0.3, H * 0.15, LL, -28, 0.8) + E(0, hy + H * 0.34, H * 0.58, H * 0.38, LL, 0, 0.75)
    t = [0.42, 0.5, 0.62, 0.66][s] * H; T = f"M-7 {hy-H*0.8:.1f}C{-t*0.9:.1f} {hy-H*0.8-t*1.5:.1f} {t*0.9:.1f} {hy-H*0.8-t*1.5:.1f} 7 {hy-H*0.8:.1f}"
    if s: o += L(T, OM, 8.5) + L(T, B0, 4.5)
    o += "@@U@@" + "".join(E(k * H * 0.62, hy + H * 0.4, H * 0.14, H * 0.09, GA, 0, 0.8) for k in (-1, 1)) + "@@B@@"
    if s == 0: o += didal(0, hy - H * 0.6, 1.12, -5)
    if s == 1: o += didal(H * 0.44, hy - H * 0.66, 0.62, 24)
    if s == 3:
        o += P(f"M{-H*0.86:.1f} {hy+H*0.66:.1f}Q0 {hy+H*1.12:.1f} {H*0.86:.1f} {hy+H*0.66:.1f}L{H*0.92:.1f} {hy+H*1.02:.1f}Q0 {hy+H*1.5:.1f} {-H*0.92:.1f} {hy+H*1.02:.1f}Z", "#e0a93a") + P(f"M{H*0.36:.1f} {hy+H*0.86:.1f}Q{H*0.66:.1f} {hy+H*0.78:.1f} {H*0.86:.1f} {hy+H*0.66:.1f}L{H*0.92:.1f} {hy+H*1.02:.1f}Q{H*0.7:.1f} {hy+H*1.16:.1f} {H*0.4:.1f} {hy+H*1.23:.1f}Z", "#b8801c") + L(f"M{-H*0.7:.1f} {hy+H*0.94:.1f}l9 9l9 -7l9 10l9 -7l9 9l9 -8l9 8l9 -10", "#ffd87a", 3) + didal(0, hy + H * 1.62, 0.3, 0)
    for k in (-1, 1): o += L(f"M{k*B*0.7:.1f} {by-8:.1f}L{k*ma[0]:.1f} {ma[1]:.1f}", OM, w) + L(f"M{k*ma[0]:.1f} {ma[1]:.1f}L{k*ma[2]:.1f} {ma[3]:.1f}", PO, w * 0.86) + E(k * ma[0], ma[1], w * 0.56, w * 0.56, B0)
    if s in (1, 3): # les agulles i el que està fent
        h = 20 if s == 1 else 46; o += L(f"M{-B*0.7:.1f} {ma[3]-14:.1f}L{B*0.5:.1f} {ma[3]+8:.1f}", "#e8d6ae", 4.5) + L(f"M{B*0.7:.1f} {ma[3]-14:.1f}L{-B*0.5:.1f} {ma[3]+8:.1f}", "#c9b48a", 4.5) + P(f"M-17 {ma[3]+2:.1f}H17V{ma[3]+h:.1f}H-17Z", "#d83b3b") + f'<path d="M-17 {ma[3]+h*0.45:.1f}H17" stroke="#fff3d8" stroke-width="5"/>'
    if s == 0: o += E(0, by + 12, 15, 15, "#d83b3b") + L(f"M-10 {by+8:.1f}q10 -7 20 1M-11 {by+15:.1f}q12 -6 22 1M-3 {by:.1f}q8 10 3 24", "#f0686a", 1.8)
    # ---- les cares
    r = H * 0.27; ex = H * 0.37; ey = hy + H * 0.06; my = hy + H * 0.42; dos = lambda f: "".join(f(k) for k in (-1, 1)); ullal = P(f"M1 {my+1:.1f}h6l-3 7Z", "#fff")
    menuts = dos(lambda k: E(k * H * 0.76, ey - 2, r * 0.4, r * 0.4, IN) + E(k * H * 0.76 - 1.5, ey - 4, r * 0.13, r * 0.13, "#fff") + E(k * H * 0.6, ey - H * 0.36, r * 0.27, r * 0.27, IN))
    obert = lambda q=1, dx=0, dy=0: dos(lambda k: E(k * ex, ey, r * q, r * 1.06 * q, IN) + E(k * ex + dx, ey + dy, r * 0.68 * q, r * 0.7 * q, UL) + E(k * ex + dx, ey + dy, r * 0.42 * q, r * 0.42 * q, "#0f0a20") + E(k * ex - r * 0.3 + dx, ey - r * 0.34 + dy, r * 0.34, r * 0.34, "#fff") + E(k * ex + r * 0.34 + dx, ey + r * 0.36 + dy, r * 0.16, r * 0.16, "#fff"))
    arc = dos(lambda k: L(f"M{k*ex-r*0.85:.1f} {ey+3:.1f}Q{k*ex:.1f} {ey-r*1.25:.1f} {k*ex+r*0.85:.1f} {ey+3:.1f}", IN, 5)); cella = lambda a, b: dos(lambda k: L(f"M{k*(ex-r*0.8):.1f} {ey-r*1.35+a:.1f}L{k*(ex+r*0.7):.1f} {ey-r*1.35+b:.1f}", IN, 4))
    llagr = dos(lambda k: P(f"M{k*(ex+r*0.5):.1f} {ey+r*0.7:.1f}q-6 10 0 14q6 -4 0 -14Z", "#9fe0ff"))
    gran = lambda a, h, d=0: P(f"M{-a} {my+d:.1f}Q0 {my+3+d:.1f} {a} {my+d:.1f}Q{a-1} {my+h+d:.1f} 0 {my+h+d:.1f}Q{1-a} {my+h+d:.1f} {-a} {my+d:.1f}Z", "#4a2350") + ullal
    rod = lambda q: E(0, my + 5, 6 * q, 7 * q, "#4a2350") + P(f"M1 {my-1:.1f}h5l-2.5 5Z", "#fff"); somr = L(f"M-8 {my:.1f}Q0 {my+6:.1f} 8 {my:.1f}", IN, 2.8) + ullal; baix = L(f"M-8 {my+6:.1f}Q0 {my:.1f} 8 {my+6:.1f}", IN, 2.8)
    car = {"normal": [obert(), somr, gran(8, 10)], "content": [arc, gran(9, 13), gran(10, 17)], "riu": [arc, gran(12, 18), gran(13, 21)], "sorpres": [obert(1.14), rod(0.9), rod(1.25)], "curiosa": [obert(1.06, 0, -3) + dos(lambda k: L(f"M{k*(ex-r*0.7):.1f} {ey-r*(1.75 if k > 0 else 1.35):.1f}h{k*r*1.3:.1f}", IN, 4)), rod(0.6), gran(8, 11)],
      "trist": [obert(1, 0, 3) + cella(-5, 4) + llagr, baix, gran(8, 9, 2)], "preocupat": [obert(0.94, 0, 2) + cella(-5, 3), L(f"M-9 {my+3:.1f}q4 -4 9 0t9 0", IN, 2.8), gran(7, 9, 1)], "enfadat": [obert(0.94) + cella(5, -5), baix, gran(9, 11, 2)], "pensa": [obert(0.96, 4, -5), L(f"M-3 {my+3:.1f}h11", IN, 2.8), gran(7, 9)], "dorm": [dos(lambda k: L(f"M{k*ex-r*0.8:.1f} {ey:.1f}Q{k*ex:.1f} {ey+r*0.8:.1f} {k*ex+r*0.8:.1f} {ey:.1f}", IN, 4.5)), somr, somr]}
    z = [1.08, 1.06, 1.03, 0.99][s]; g = lambda t: f'<g transform="translate(120 249) scale({z})">{t}</g>'; net = lambda t: re.sub(r"(\d)\.0(?=\D)", r"\1", t)
    cy = 249 + hy * z; a, b = o.split("@@U@@"); b, c = b.split("@@B@@") # (cada tros amb la seua escala, perquè els ulls i la boca es posen a part)
    return {"nom": "Baga", "fons": ["#2c2440", "#4a3c6a"], "cap": f"{120-H*z*1.25:.0f} {cy-H*z*1.35:.0f} {H*z*2.5:.0f} {H*z*2.5:.0f}", "cos": net(g(a) + "@@U@@" + g(b) + "@@B@@" + g(c)), "car": {k: [net(g((menuts if i == 0 else "") + t)) for i, t in enumerate(v)] for k, v in car.items()}}
if __name__ == "__main__":
    A = [etapa(s) for s in range(4)]; f = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../js/data/td-baga-art.js")
    open(f, "w").write(f"// GENERAT per tools/esbossos/baga_art.py: un personatge de l'Estació, en quatre etapes. Els seus textos i missions, a js/td/baga.js\nconst TD_BAGA_ART = {json.dumps(A, ensure_ascii=False, separators=(',', ':'))};\n"); print(os.path.getsize(f) // 1024, "KB")
