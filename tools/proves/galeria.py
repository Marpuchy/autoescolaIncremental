# Criatures en gran: python tools/proves/galeria.py id1,id2 eixida.png [mida] [columnes]
from base import *
import sys
ids=sys.argv[1].split(','); out=sys.argv[2]; S=int(sys.argv[3]) if len(sys.argv)>3 else 330; cols=int(sys.argv[4]) if len(sys.argv)>4 else 4
with sync_playwright() as p:
    b, pg, errs, t = open_page(p, cols*(S+10)+20, (S+34)*((len(ids)+cols-1)//cols)+20)
    pg.evaluate("""([ids,S,cols])=>{ const d=document.createElement('div'); d.style.cssText=`position:fixed;inset:0;z-index:99999;background:#0b0f18;display:grid;grid-template-columns:repeat(${cols},${S}px);gap:10px;padding:10px;font:600 14px system-ui;color:#cfd6e0`;
      d.innerHTML=ids.map(id=>`<div style="text-align:center"><svg class="tdc tdc-${id}" style="width:${S}px!important;height:${S}px!important;max-width:none!important;max-height:none!important;overflow:visible" viewBox="-6 -10 132 132">${TD_ART[id].svg}</svg><div>${id}</div></div>`).join(''); document.body.appendChild(d); }""", [ids,S,cols])
    pg.wait_for_timeout(700); pg.screenshot(path=out); print(errs[:3])
