# Les que potencien les altres (Estació de neteja, Clínica i Farmàcia de guàrdia): arriben a totes les criatures del mapa, i a totes els servix d'alguna cosa.
# Ús: python3 tools/proves/farmacia.py
from base import *
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
# el mapa ple: quines s'han quedat sense visita
PLE = """([w, ids, qui]) => { const W = TD_WORLDS.find(x => x.id === w); tdRoom = W.mode; if (tdb) tdStopBattle(); for (const x of TD_WORLDS) td.worlds[x.id] = { best: 100, clears: 1 }; for (const id of [qui, ...ids]) td.owned[id] = { copies: 1, level: 1, stars: 1 };
  td.team = [qui, ...ids]; td.uniqTeam[W.mode] = []; tdOpenBattle(w); tdb.speed = 0; tdb.god = true; tdb.mana = 1e6; tdb.nolim = true; tdPlaceMaxProva = 99; tdb.world.slots.forEach((_, i) => tdbPlace(i, i ? ids[(i - 1) % ids.length] : qui));
  tdb.demo = true; tdbSpawn('notificacio', 10); for (const e of tdb.enemies) { e.hp = e.maxHp = 1e9; e.def = { ...e.def, speed: 0 }; } for (let s = 0; s < 40; s += 0.05) tdbUpdate(0.05);
  const T = Object.values(tdb.towers).filter(o => o.id !== qui), r = [T.length, T.filter(o => !o.cleanAt).map(o => o.id)]; tdStopBattle(); return r; }"""
JS="""([room,id,net,seed])=>{ let r=seed; const R0=Math.random; Math.random=()=>(r=(r*16807)%2147483647)/2147483647; try{
 tdRoom=room; if(tdb)tdStopBattle(); td.worlds={}; td.owned[id]={copies:1,level:1,stars:1}; td.team=[id]; td.uniqTeam[room]=tdUniq(id)?[id]:[]; const W=TD_WORLDS.find(w=>w.mode===room&&!w.soon&&!w.event);
 tdOpenBattle(W.id); tdb.speed=0; tdb.god=true; tdb.mana=1e6; const P=tdb.paths[0], S=tdb.world.slots, dm=s=>{let m=1e9;for(let q=0;q<=P.total;q+=10){const[x,y]=P.at(q);m=Math.min(m,Math.hypot(x-s[0],y-s[1]))}return m}, si=S.map((s,i)=>[dm(s),i]).sort((a,b)=>a[0]-b[0])[0][1];
 tdbPlace(si,id); const t=tdb.towers[si]; if(!t)return null; const by={id:'clinica',up:0,stats:{ability:1},slot:si};
 for(let k=0;k<30;k++)tdbSpawn('notificacio',k*Math.min(28,P.total/32)); for(const e of tdb.enemies){e.hp=e.maxHp=1e9;e.def={...e.def,speed:60,sleep:null,weak:null,strong:null}}
 const hi=P.total-30; for(let s=0;s<30;s+=.05){for(const e of tdb.enemies)if(e.dist>hi)e.dist=0; if(net)for(const o of Object.values(tdb.towers)){o.cleans=[{by,until:1e9}];} tdbUpdate(.05)}
 const d=tdb.enemies.reduce((a,e)=>a+1e9-Math.max(0,e.hp),0); tdStopBattle(); return d/30 }catch(e){return String(e)} finally{Math.random=R0} }"""
with sync_playwright() as p:
    b, pg, er, _ = open_page(p, 1440, 900); ev = pg.evaluate
    ev("async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.allCreatures(1); tdDev.planets(); setDevOpen(false); closeRoom(); tdFestes = () => []; tdA2TestLvl = 4; tdMhApply(); window.tdPlaceMaxProva = 0; }"); pg.wait_for_timeout(1200)
    for room, quis in (("abf", ("corredor", "clinica")), ("mtf", ("clinica",))):
        ids = ev("room => Object.keys(TD_DEFENDERS).filter(k => tdModeOf(k) === room && !tdUniq(k) && TD_DEFENDERS[k].role !== 'cleaner' && TD_DEFENDERS[k].dmg > 0 && tdStats(k, 0, 1).dmg > 0)", room)
        for q in quis:
            for w in ev("room => TD_WORLDS.filter(w => w.mode === room && !w.soon && !w.event && !w.secret).map(w => w.id)", room):
                k = (w * 7) % max(1, len(ids) - 4); r = ev(PLE, [w, ids[k:k + 5], q]); ok(f"{q}, món {w}: visita les {r[0]} del mapa", r[0] >= 5 and not r[1], r)
        for i in ids:
            v = [sum(ev(JS, [room, i, n, s]) or 0 for s in (11, 222)) / 2 for n in (0, 1)]; ok(f"{room}: a {i} li servix", v[1] >= v[0] * 1.15, v)
    ok("sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
