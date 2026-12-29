# Cap funció repetida entre fitxers: els <script> compartixen l'espai global i la segona substituïx la primera sense avisar
# (29/12: tdbCel era del Generador d'aurora i de les Úniques de l'Estació, i el Generador trencava el combat). Ús: python3 tools/proves/noms.py
import re, pathlib, sys
R = pathlib.Path(__file__).resolve().parents[2]; mal = 0
for page in ("index.html", "tddemo.html", "tdnadal.html"):
    on = {}
    for f in re.findall(r'<script src="([^"?]+)', (R / page).read_text()):
        if not (R / f).exists(): continue
        for n in set(re.findall(r"^(?:async )?function (\w+)", (R / f).read_text(), re.M)): on.setdefault(n, []).append(f)
    for n, L in on.items():
        if len(L) > 1: mal += 1; print("MAL", page, n, L)
print("TOT BÉ" if not mal else f"{mal} MAL"); sys.exit(bool(mal))
