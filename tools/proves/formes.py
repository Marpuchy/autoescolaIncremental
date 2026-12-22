# Les 5 formes de les Matrícules de neó: python tools/proves/formes.py id1,id2 eixida.png
from base import *
import sys
ids=sys.argv[1].split(',')
with sync_playwright() as p:
    b, pg, errs, t = open_page(p, 5*220+20, 236*len(ids)+20)
    pg.evaluate("""(ids)=>{ const d=document.createElement('div'); d.style.cssText='position:fixed;inset:0;z-index:99999;background:#0b0f18;display:grid;grid-template-columns:repeat(5,210px);gap:8px;padding:10px;font:600 12px system-ui;color:#cfd6e0';
      d.innerHTML=ids.flatMap(id=>[0,1,2,3,4].map(p=>`<div style="text-align:center"><div class="q" style="width:210px;height:210px">${tdFormSvg(id,p).replace('<svg ','<svg style="width:210px!important;height:210px!important;max-width:none!important;max-height:none!important" ')}</div>${id} ${p}</div>`)).join(''); document.body.appendChild(d); }""", ids)
    pg.wait_for_timeout(500); pg.screenshot(path=sys.argv[2]); print(errs[:3])
