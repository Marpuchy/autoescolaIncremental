# Els mons dels nivells 2 a 7 (js/td/data-estacio-2.js, la part dels mapes) a partir de nivells_mapes.py. Ús: python3 nivells_mapes.py && python3 nivells_dades.py
import json, pathlib
from math import *
from nivell1_mapes import dcam, dist
M = json.load(open("/tmp/mapes.json"))
D = {
 "1012": ("informatic", "La còpia de la còpia", "El huit", "eco: true", "copia"), "1112": ("forestal", "L'anell que falta", "Els anells", "eco: true", "anells"),
 "1013": ("abi", "La cambra de pressió", "L'espiral avall", None, "cambra"), "1113": ("abf", "El jardí fondo", "Les terrasses", None, "jardi"),
 "1014": ("abi", "La línia morta", "L'encreuament", "cable: true", "linia"), "1114": ("abf", "El filtre", "Els tubs", "cable: true", "filtre"),
 "1015": ("mti", "El torn de nit", "La cadena", "arcs: [0.26, 0.5, 0.74]", "fabrica"), "1115": ("mtf", "Les llandes", "El voltant", "arcs: [0.26, 0.5, 0.74]", "llandes"),
 "1016": ("mti", "La sala dels miralls", "La ziga-zaga", None, "miralls"), "1116": ("mtf", "L'hivernacle trencat", "Els passadissos", None, "hivernacle"),
 "1017": ("gli", "L'òrbita", "L'anell", "orbita: 60", "orbita"), "1117": ("glf", "La primera matinada", "La pujada", "orbita: 60", "matinada"),
}
def vidres(m): # a la banda de fora de les corbes
    V = []
    for P in m["paths"]:
        for a, b, c in zip(P, P[1:], P[2:]):
            u = ((b[0]-a[0])/dist(a, b), (b[1]-a[1])/dist(a, b)); v = ((c[0]-b[0])/dist(b, c), (c[1]-b[1])/dist(b, c)); w = (u[0]-v[0], u[1]-v[1]); L = hypot(*w)
            if L < .7: continue
            for r in (112, 125, 100, 140, 160):
                q = (round(b[0]+w[0]/L*r), round(b[1]+w[1]/L*r))
                if -640 < q[0] < 2240 and -200 < q[1] < 1290 and all(dist(q, s) > 104 for s in m["slots"]) and all(dist(q, s) > 260 for s in V) and dcam(q, m["paths"]) > 78 and dist(q, m["crystal"]) > 150: V.append(q); break
    return V
J = lambda o: json.dumps(o, separators=(", ", ": "))
s = "const TD_MAPES_ESTACIO = { // (els fa tools/esbossos/nivells_dades.py)\n"
for k, (mode, nom, lay, extra, fons) in D.items():
    m = M[k]
    if k[3] == "3": extra = "fondos: " + J(sorted(sorted(range(26), key=lambda i: dist(m["slots"][i], m["crystal"]))[:8]))
    if k[3] == "6": extra = "vidres: " + J(vidres(m)); print(k, "vidres", len(vidres(m)))
    s += f'  {k}: {{ id: {k}, secret: {k[3]}, mode: "{mode}", name: "{nom}", layout: "{lay}", {extra}, fons: "{fons}", view: [-700, -340, 3000, 1688],\n    paths: {J(m["paths"])},\n    slots: {J(m["slots"])},\n    crystal: {J(m["crystal"])}, student: {J(m["student"])} }},\n'
p = pathlib.Path(__file__).resolve().parents[2] / "js/td/data-estacio-2.js"; t = p.read_text() if p.exists() else "// MAPES\n// FI\n"
a, b = t.index("// MAPES\n") + 9, t.index("// FI\n"); p.write_text(t[:a] + s + "};\n" + t[b:])
