# Els gestos de les formes de neó (atac i habilitat), fotograma a fotograma: python tools/proves/gestos.py id1,id2 eixida.jpg [zoom 200]
from base import *
from PIL import Image
import sys,io
ids=sys.argv[1].split(','); Z=int(sys.argv[3]) if len(sys.argv)>3 else 300
A=[0.04,0.12,0.2,0.28,0.4,0.6,0.85]; H=[0.1,0.25,0.4,0.52,0.7,1.0,1.4]
W=290; S=Image.new('RGB',(W*7,W*2*len(ids)))
with sync_playwright() as p:
    for r,id in enumerate(ids):
        b,pg,errs,t=open_page(p,700,700,page_url=f"tddemo.html?d={id}&w=4")
        pg.evaluate("""Z=>{ const t0=()=>Object.values(tdb.towers).find(t=>t.slot===0); window._t=t0; const [x,y]=TD_WORLDS.find(w=>w.id===999).slots[0]; document.getElementById('tdb-svg').setAttribute('viewBox',`${x-Z/2} ${y-Z/2-10} ${Z} ${Z}`);
          tdb.stopUntil=1e15; tdb.anim &&= tdb.anim; window._adv=(s)=>{ const n=Math.ceil(s/0.02); for(let k=0;k<n;k++) tdbUpdate(s/n); document.getAnimations().forEach(a=>{ try{ if(a.playState!=='finished'){a.pause(); a.currentTime+=s*1000; if(a.currentTime>=a.effect.getComputedTiming().endTime) a.finish();} }catch(e){} }); };
          window._stop=()=>document.getAnimations().forEach(a=>a.pause()); }""",Z)
        for q,(cls,ts) in enumerate((('atk',A),('hab',H))):
            ok=pg.evaluate("""cls=>{ let g=0; while((_t().svg.classList.contains('atk')||_t().svg.classList.contains('hab'))&&g++<400) tdbUpdate(0.02); if (cls==='hab') { while(_t().svg.classList.contains('atk')&&g++<200) tdbUpdate(0.02); const e=()=>tdbInRange(_t()).find(o=>o.hp>0); while(!e()&&g++<2000) tdbUpdate(0.02); if (_t().id==='crancreial') _t().scrap=8; tdbSpecial(_t(),e()); }
              else { while(!_t().svg.classList.contains('atk')&&g++<3000) tdbUpdate(0.02); }  _stop(); return _t().svg.classList.contains(cls)?1:0; }""",cls)
            pre=0
            for c,tt in enumerate(ts):
                pg.evaluate("s=>_adv(s)",tt-pre); pre=tt
                S.paste(Image.open(io.BytesIO(pg.screenshot())).convert('RGB').resize((W,W)),(c*W,(r*2+q)*W))
            if not ok: print(id,'sense',cls)
            fi=pg.evaluate("()=>{for(let i=0;i<60;i++)tdbUpdate(0.02); return _t().svg.className.baseVal}")
        print(id,errs[:2],fi); b.close()
S.save(sys.argv[2],quality=88)
