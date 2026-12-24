from base import *
import sys
with sync_playwright() as p:
    for tag,w,h,mob in (('h',1500,844,False),('v',390,844,True)):
        b, pg, errs, t = open_page(p, w, h, mobile=mob)
        pg.evaluate("async()=>{ tdDev.unlockAll(); tdDev.planets(); await tdAct2Load(); for(const k in TD_COMICS) td.comics[k]=1; const s=tdbGlacBackground.toString().replace('${tdbIceArt(world)}','${tdbIceArt(world)}${G.B.llac?tdbLlac(G,T.llac,window.ESTAT):\"\"}'); (0,eval)('tdbGlacBackground='+s); }")
        pg.add_script_tag(path='/home/claude/rev/cor-fons.js')
        for room,id,st in (('gli',606,'gelat'),('gli',606,'desfet'),('glf',706,'gelat'),('glf',706,'desfet')):
            if tag=='v' and st=='desfet': continue
            r=pg.evaluate("""([room,id,st])=>{ window.ESTAT=st; if(tdb) tdStopBattle(); const i=TD_WORLDS.findIndex(w=>w.id===id); if(i>=0) TD_WORLDS.splice(i,1); TD_WORLDS.push({...COR_MON,id,mode:room}); tdRoom=room; td.worlds[id]={best:0,clears:0}; tdOpenBattle(id); if(!tdb) return 'no'; tdb.speed=0; document.querySelectorAll('.toast').forEach(e=>e.remove()); return tdb.world.name }""",[room,id,st]); pg.wait_for_timeout(700)
            pg.evaluate("()=>document.querySelectorAll('.toast,.tdb-banner').forEach(e=>e.remove())")
            pg.locator('#tdb-map').screenshot(path=f'/tmp/cf_{tag}_{id}_{st}.png'); print(r,errs[:3]); errs.clear()
        b.close()
