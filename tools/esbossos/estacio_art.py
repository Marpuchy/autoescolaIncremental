# Escriu js/data/td-estacio-art.js (personatges, expressions i canvis per a sempre) i js/data/td-estacio-sales-art.js (les set sales).
# Ús, des d'esta carpeta, després d'estacio_cares.py (que escriu cares.json): python3 estacio_art.py
import json,re,os
from math import *
import estacio_moll as M, estacio_sales as T
from estacio_personatges import CT
src=open("estacio_pagina.py").read(); i=src.index("def extres():"); j=src.index("EXT=extres()"); exec(src[i:j].replace("from pers import","from estacio_personatges import")); EXT=extres()
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),"../../js/data/"); J=json.load(open("cares.json"))
net=lambda s:re.sub(r"(\d+\.\d{2})\d+",r"\1",s)
J["tofol"]["cos"]=J["tofol"]["cos"].replace(f'<path d="{CT}',f'@@D@@<path d="{CT}',1); assert "@@D@@" in J["tofol"]["cos"] # (el que va per darrere de la panxa)
for w,e in EXT.items(): J[w]["canvi"]={"id":e[0],"svg":net(e[1]),"darrere":len(e)>2}
w=lambda f,n,v,t:open(R+f,"w").write(f"// GENERAT per tools/esbossos/estacio_art.py: {t}\nconst {n} = {json.dumps(v,ensure_ascii=False,separators=(',',':'))};\n")
w("td-estacio-art.js","TD_ESTACIO_ART",J,"els personatges de l'Estació. Al cos, @@U@@ i @@B@@ són els ulls i la boca; @@D@@, el que va darrere de la panxa")
# el cel va a banda (és el mateix a totes les sales); els colors del planeta són variables CSS: canvien amb les peces (.ml-g0 … .ml-g7)
M.rnd.seed(4); cel=M.cel()
for v,L in {"a":("#c6e2f2",),"b":("#e2f1fa",),"c":("#a6cbe2","#a0c6de"),"d":("#b9d9ec","#b4d6ea"),"e":("#94bcd6","#9cc4de")}.items():
    for c in L: cel=cel.replace(f'fill="{c}"',f'style="fill:var(--g{v},{c})"')
M.cel=lambda:"@@CEL@@"; prop=lambda s:re.sub(r'class="(\w+)"',r'class="ml-\1"',net(s))
S={"cel":prop(cel),"moll":prop(M.moll()),**{k:prop(f()) for k,f in T.SALES.items()},"oberta":prop(T.porta(True)),"tancada":prop(T.porta(False)),"bastida":prop(M.bastida()),"banc":prop(T.mirador_banc()),"mobles":{"moll":prop(M.moll_mobles()),"mirador":prop(T.mirador_mobles()),"taller":prop(T.taller_mobles())}}
w("td-estacio-sales-art.js","TD_ESTACIO_SALES",S,"les set sales de l'Estació (@@CEL@@: el que es veu per les finestres), les portes i la bastida del moll. Classes ml-, td/24-estacio.css")
print({k:len(v)//1024 for k,v in S.items()})
