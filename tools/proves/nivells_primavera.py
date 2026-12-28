# Els dos nivells de la primavera: quan s'obrin, l'aigua, les habilitats, el premi i les notes
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *
mal = []
def ok(t, c, x=""):
    print("  ✓" if c else "  ✗", t, "" if c else x)
    if not c: mal.append(t)
with sync_playwright() as p:
    for vw, vh, mob in ((1440, 860, False), (390, 800, True)):
        b, pg, er, _ = open_page(p, vw, vh, mobile=mob); ev = pg.evaluate
        ev("async()=>{await tdAct2Load(); tdDev.news(); setDevOpen(false); td.suits={got:[],on:{}}; for(const i of [621,721]) delete td.worlds[i]; for(const k in td.notes) if(/^pri-(v|tr)/.test(k)) delete td.notes[k]; tdPrimForca={dia:6,hora:12}}")
        ev("tdOpenLobby('gli')"); ok(f"{vw}: el dia 6 no ix ni es pot obrir", ev("(tdOpenBattle(621), !tdb) && !tdWorldsHtml().includes(\"De l'antena\")"))
        ev("tdPrimForca.dia=7"); ok(f"{vw}: el dia 7, sí", ev("tdWorldsHtml().includes(\"De l'antena\")") and ev("(tdRoom='glf', tdWorldsHtml().includes('Del desgel al poble'))")); ev("tdRoom='gli'")
        ok(f"{vw}: 225 o més entre buits i dues entrades", ev("TD_WORLDS.filter(w=>w.primavera).every(w=>w.paths.length===2&&w.slots.length===28&&w.slots.every((a,i)=>w.slots.every((c,j)=>i===j||Math.hypot(a[0]-c[0],a[1]-c[1])>=225)))"))
        for i, n in ((621, "gli"), (721, "glf")):
            ev("([i,n])=>{ if(tdb) tdStopBattle(); tdCloseLobby(); tdOpenLobby(n); tdOpenBattle(i); tdbStartWave(); tdb.speed=0; tdb.spawnQueue=[] }", [i, n]); pg.wait_for_timeout(300)
            v = ev("""()=>{const P=tdb.paths[0], A=tdbAigua(P), r=A.find(a=>a.rap), l=A.find(a=>!a.rap), va=(t,d)=>{const e=tdbSpawn(t,d,false,P); const k=tdbSisVelocitat(e); e.hp=0; tdb.enemies=tdb.enemies.filter(o=>o!==e); e.el.remove(); return k}; return [va('notificacio',r.de+20),va('notificacio',l.de+20),va('notificacio',10),va('borrisso',r.de+20)]}""")
            ok(f"{vw}/{i}: corrent, remolí, camí i qui vola", v == [1.65, 0.6, 1, 1], v)
            v = ev("""()=>{const P=tdb.paths[0], r=tdbAigua(P).find(a=>a.rap); const e=tdbSpawn('eixam',50,false,P), b=tdbSpawn('bota',60,false,P), c=tdbSpawn('bota',r.de+30,false,P); e.hp=e.maxHp*0.2; b.hp=b.maxHp*0.4; for(let k=0;k<3;k++) tdbUpdate(0.05); const o=[tdb.enemies.filter(x=>x.type==='mosquitet').length,!!b.net,!!c.net,c.hp<c.maxHp*0.83]; for(const x of tdb.enemies){x.hp=0;x.el.remove()} tdb.enemies=[]; return o}""")
            ok(f"{vw}/{i}: l'eixam en solta tres, i les botes perden el fang", v == [3, True, True, True], v)
            v = ev("""()=>{const P=tdb.paths[0], r=tdbAigua(P).find(a=>a.rap), e=tdbSpawn('bombaaigua',50,false,P), c=tdbSpawn('castor',60,false,P); e.xucT=0; tdbUpdate(0.05); const g=tdbRapid(r); tdb.xuclaT=0; c.hp=c.maxHp*0.45; tdbUpdate(0.05); tdbUpdate(0.05); const n=tdb.rescloses.length, d=document.querySelectorAll('.co-tros.tapat').length, z=tdbRapid(r); tdbUpdate(0.05); const o=[g,n,d,z,tdb.rescloses.length]; for(const x of tdb.enemies){x.hp=0;x.el.remove()} tdb.enemies=[]; return o}""")
            ok(f"{vw}/{i}: la Bomba gira l'aigua i el Castor en tapa dues", v == [False, 2, 2, False, 2], v)
            ok(f"{vw}/{i}: sense desplaçament de costat", ev("document.documentElement.scrollWidth") <= vw)
            s = ["brot", "flora"][i == 721]; v = ev("i=>{tdb.wave=30; tdbFinish(true,false,tdbLevelPrize(i)); return [td.suits.got.slice(), tdb.end.prize.name, tdb.end.news.length, JSON.parse(localStorage.getItem(TD_SAVE_KEY)).suits.got.length]}", i)
            ok(f"{vw}/{i}: el premi és el vestit, i es guarda", s in v[0] and v[1].startswith("Vestit") and v[2] == 1 and v[3] >= 1, v)
            ev("s=>{tdStopBattle(); tdSuitWear(s); tdRenderLobby()}", s); ok(f"{vw}/{i}: es pot posar i ix a l'armari", ev("s=>tdSuitOn()===s&&tdSuitsHtml().includes(TD_SUITS[s].name)&&!tdXmasSuits(TD_SUITS[s].base).includes(s)", s))
            k = ["pri-valvula", "pri-tronc"][i == 721]; ok(f"{vw}/{i}: ha eixit la nota", ev("k=>!!document.querySelector(`#td-lobby-scene [data-egg='${k}']`)", k))
        er = [e for e in er if "guanyat" not in e]; ok(f"{vw}: sense errors", not er, er[:3]); b.close()
    # (la prova guanya de colp: l'avís de l'estat no compta)
    # les demos del grimori i la sala de Nadal, que no carreguen primavera.js
    for u in ("tddemo.html?d=mamut&w=3", "tdnadal.html"):
        b, pg, er, _ = open_page(p, 900, 600, u); pg.wait_for_timeout(1500); ok(f"{u}: sense errors", not er, er[:2]); b.close()
print("TOT BÉ" if not mal else f"MAL: {mal}"); sys.exit(bool(mal))
