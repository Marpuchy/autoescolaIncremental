from base import *
with sync_playwright() as p:
    b, pg, errs, t = open_page(p, 1200, 1000)
    pg.add_script_tag(path='/home/claude/rev/cor-ene.js')
    pg.evaluate("""()=>{ const cel=(n,k,sub='')=>`<div style="text-align:center"><svg viewBox="-12 -22 124 124" width="230" height="230" style="max-width:none;overflow:visible">${COR[k]}</svg><div style="font:800 17px system-ui;color:#fff">${n}</div><div style="font:600 13px system-ui;color:#cfe4f4">${sub}</div></div>`;
      const fila=(t,c,L)=>`<div style="background:${c};padding:12px 16px 18px"><div style="font:900 20px system-ui;color:#ffe08a;margin-bottom:4px">${t}</div><div style="display:flex;justify-content:space-around;flex-wrap:wrap">${L.join('')}</div></div>`;
      const d=document.createElement('div'); d.id='F'; d.style='position:absolute;left:0;top:0;width:1200px;z-index:99999'; d.innerHTML=fila('Marc','#0d1a30',[cel('Versió sense guardar','versio','enemigo nuevo'),cel("L'Arxiu corrupte",'arxiu','jefe de la 50'),cel('El Zero Absolut · A','zeroA','jefe final'),cel('El Zero Absolut · B','zeroB','jefe final')])+fila('Alba','#2a5470',[cel('Bloc a la deriva','bloc','enemigo nuevo'),cel("L'Iceberg capgirat",'iceA','jefe de la 50'),cel('…al darse la vuelta','iceB','con media vida')])+fila('El Desgel · jefe final de Alba','#1c3a50',[cel('Fase 1 · la gota','des1'),cel('Fase 2 · la riuada','des2'),cel("Fase 3 · l'última onada",'des3')]); document.body.append(d) }""")
    pg.locator('#F').screenshot(path='/mnt/user-data/outputs/mundo6-enemigos.png'); print(errs[:3])
