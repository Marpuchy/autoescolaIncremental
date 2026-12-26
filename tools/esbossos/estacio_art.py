# Escriu js/data/td-estacio-art.js (personatges, expressions i canvis per a sempre) i js/data/td-moll-art.js (El moll).
# Ús, des d'esta carpeta, després d'estacio_cares.py (que escriu cares.json): python3 estacio_art.py
import json,re,os
from math import *
from estacio_moll import moll
from estacio_personatges import CT
src=open("estacio_pagina.py").read(); i=src.index("def extres():"); j=src.index("EXT=extres()"); exec(src[i:j].replace("from pers import","from estacio_personatges import")); EXT=extres()
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),"../../js/data/"); J=json.load(open("cares.json"))
net=lambda s:re.sub(r"(\d+\.\d{2})\d+",r"\1",s)
J["tofol"]["cos"]=J["tofol"]["cos"].replace(f'<path d="{CT}',f'@@D@@<path d="{CT}',1); assert "@@D@@" in J["tofol"]["cos"] # (el que va per darrere de la panxa)
for w,e in EXT.items(): J[w]["canvi"]={"id":e[0],"svg":net(e[1]),"darrere":len(e)>2}
w=lambda f,n,v,t:open(R+f,"w").write(f"// GENERAT per tools/esbossos/estacio_art.py: {t}\nconst {n} = {json.dumps(v,ensure_ascii=False,separators=(',',':'))};\n")
w("td-estacio-art.js","TD_ESTACIO_ART",J,"els personatges de l'Estació. Al cos, @@U@@ i @@B@@ són els ulls i la boca; @@D@@, el que va darrere de la panxa")
w("td-moll-art.js","TD_MOLL_ART",re.sub(r'class="(\w+)"',r'class="ml-\1"',net(moll())),"El moll (classes ml-, td/24-estacio.css)")
