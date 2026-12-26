# Les dues Úniques de l'Estació, dins del joc: js/td/art/24-estacio-uniques.js. Ús: python3 estacio_uniques.py (des d'esta carpeta)
import re, pathlib
from estacio_falco import falco2
from estacio_manta import manta
net = lambda s: re.sub(r"(\d)\.0(?=\D)", r"\1", re.sub(r'\s+(/?>)', r'\1', re.sub(r"\n\s*", "", s)))
F, M = net(falco2(1, 14, 6)), net(manta("or", .34))
out = pathlib.Path(__file__).resolve().parents[2] / "js/td/art/24-estacio-uniques.js"
out.write_text(f"""// ===== ESTUDI: DIBUIXOS · les Úniques de l'Estació (els fa tools/esbossos/estacio_uniques.py; aprovades per Marc el 26/12) =====
// Falcó solar: .ad (ales de darrere) .cues .ap (ales de davant). Manta de l'alba: .cua .al (cada ala) .cos. vol: la mateixa, solta i mirant a la dreta (la que ix volant).
(() => {{
  const F = `{F}`, M = `{M}`, cos = (g, r) => `${{runeBase("#ffd27a")}}<g class="dir"><g class="b"><g class="bitxo">${{g}}</g></g></g>${{sparks("#ffd27a")}}`;
  TD_ART.falcosolar = {{ svg: cos(`<g transform="translate(1 -8) scale(0.5)">${{F}}</g>`), throw: {{ c: true }}, proj: `<circle r="7" fill="#fff0b8" stroke="#ffc23f" stroke-width="3"/>`, vol: `<g transform="scale(0.6) translate(-124 -122)">${{F}}</g>` }};
  TD_ART.mantalba = {{ svg: cos(`<g transform="translate(64 40) rotate(22) scale(0.46)">${{M}}</g>`), throw: {{ c: true }}, proj: `<ellipse rx="9" ry="6" fill="#fff2c4" stroke="#ffd27a" stroke-width="3"/>`, vol: `<g transform="rotate(90) scale(0.62)">${{M}}</g>` }};
}})();
""")
print(len(F), len(M), F.count("<path"), M.count("<path"))
