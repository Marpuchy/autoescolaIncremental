# Rendiment d'un combat carregat: Q=0 python tools/proves/rendiment.py <arrel del repo> <món> [distraccions] (Q=auto: amb la qualitat automàtica)
from base import *
import base,sys,json,collections
root,W=sys.argv[1],int(sys.argv[2]); NE=int(sys.argv[3]) if len(sys.argv)>3 else 40; SP=float(sys.argv[4]) if len(sys.argv)>4 else 1; EXTRA=sys.argv[5] if len(sys.argv)>5 else ''
base.ROOT="file://"+root+"/"; import os; QQ=os.environ.get('Q','0'); VW=int(sys.argv[6]) if len(sys.argv)>6 else 1440
SETUP="""([w,NE,SP,Q]) => { let s=7; Math.random=()=>(s=(s*16807)%2147483647)/2147483647; tdDev.unlockAll(); tdDev.allCreatures(1); td.a2=td.a2||{taken:{},arrived:{}}; try{tdDev.act2(); setDevOpen(false);}catch(e){} document.body.classList.remove('space-open'); if($('space')) $('space').hidden=true;
  const mode=TD_WORLDS.find(x=>x.id===w).mode; let pool=Object.keys(TD_DEFENDERS).filter(id=>tdModeOf(id)===mode); const R={mh:0,mitic:1,llegendari:2,epic:3,rar:4,comu:5}; pool.sort((a,b)=>R[TD_DEFENDERS[a].rar]-R[TD_DEFENDERS[b].rar]);
  for (const id of pool) td.owned[id]=td.owned[id]||{copies:1,level:1,stars:1}; td.team=pool; closeRoom(); tdOpenBattle(w); tdDev.mana(9e9); tdDev.god(true); tdb.nolim=true;
  let k=0; tdb.world.slots.forEach((_,i)=>{ for(let q=0;q<pool.length;q++){ if (tdbPlace(i,pool[k++%pool.length])) break; } }); tdbStartWave(); tdb.speed=SP; if(typeof TDB_Q!=='undefined'&&Q!=='auto'){ TDB_Q.lock=true; tdbQSet(+Q); }
  const types=Object.keys(TD_ENEMIES).filter(k=>!TD_ENEMIES[k].boss&&!TD_ENEMIES[k].giant).slice(0,8); window._f=()=>{ while(tdb&&tdb.enemies.length<NE){ const P=tdb.paths[0], e=tdbSpawn(types[tdb.enemies.length%8], P.total*(0.15+0.6*Math.random())); if(!e)break; e.maxHp*=400; e.hp=e.maxHp; } }; _f(); setInterval(_f,500);
  return [Object.keys(tdb.towers).length, tdb.world.slots.length, mode]; }"""
with sync_playwright() as p:
    b,pg,errs,t=open_page(p,VW,900 if VW>500 else 800); print(W,pg.evaluate(SETUP,[W,NE,SP,QQ]))
    if EXTRA: pg.add_style_tag(content=EXTRA)
    pg.wait_for_timeout(4000)
    cdp=pg.context.new_cdp_session(pg); ev=[]; cdp.on("Tracing.dataCollected",lambda d:ev.extend(d["value"])); done=[]; cdp.on("Tracing.tracingComplete",lambda d:done.append(1))
    cdp.send("Tracing.start",{"categories":"devtools.timeline,disabled-by-default-devtools.timeline","transferMode":"ReportEvents"})
    fr=pg.evaluate("()=>new Promise(r=>{let n=0,t0=performance.now();const f=()=>{n++;performance.now()-t0>4000?r(n):requestAnimationFrame(f)};f()})")
    cdp.send("Tracing.end")
    while not done: pg.wait_for_timeout(50)
    S=collections.Counter()
    for e in ev:
        if e.get("ph")=="X" and e["name"] in("FunctionCall","FireAnimationFrame","UpdateLayoutTree","Layout","Paint","PrePaint","Layerize","Commit","RasterTask","TimerFire","CompositeLayers","ParseHTML"): S[e["name"]]+=e.get("dur",0)/1000/fr
    print(f"fps {fr/4:.0f}  ms/frame:", {k:round(v,2) for k,v in S.most_common()})
    print(pg.evaluate("()=>({dom:document.getElementsByTagName('*').length, svg:$('tdb-svg').getElementsByTagName('*').length, anims:document.getAnimations().length, projs:tdb.projs.length, en:tdb.enemies.length, fx:$('tdb-fx').getElementsByTagName('*').length, proj:$('tdb-proj').getElementsByTagName('*').length, tow:$('tdb-svg').querySelectorAll('.tdb-tower *').length, ene:$('tdb-svg').querySelectorAll('.tdb-enemy *').length})"),errs[:2])
    b.close()
