# Blai i Quim (js/td/parella.js): les notes de l'Estació, l'enhorabona del final i les dotze pedres de l'asteroide. Ús: python3 tools/proves/parella.py [carpeta de captures]
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *
mal = []; out = sys.argv[1] if len(sys.argv) > 1 else None
def ok(c, t):
    print("  ✓" if c else "  ✗", t)
    if not c: mal.append(t)
with sync_playwright() as p:
    b, pg, er, _ = open_page(p, 1440, 860); ev = pg.evaluate
    foto = lambda n: out and pg.screenshot(path=f"{out}/pa_{n}.png")
    ev("async()=>{await tdAct2Load(); tdDev.news(); setDevOpen(false); tdFestes=()=>[]; tdShareOther=null; td.notes={}; for(const k in TD_COMICS) td.comics[k]=1}")
    # les notes de l'Estació
    ok(ev("()=>{const v=td.estacio.niv[2].e; td.estacio.niv[2].e=1; const r=tdEggHi(TD_EGG['ane-boto']); td.estacio.niv[2].e=v; return !r&&tdEggHi(TD_EGG['ane-boto'])}"), "cada nota ix quan la seua sala està muntada")
    for i, e in ((1, "caixa"), (2, "boto"), (4, "canal"), (5, "davantals"), (6, "espill")):
        ev(f"tdOpenShip('sala{i}')"); pg.wait_for_timeout(350); foto(f"sala{i}")
        ev(f"tdEggFind('ane-{e}')"); ok(ev(f"!!td.notes['ane-{e}'] && !document.getElementById('notes-dialog').hidden"), f"nota de la sala {i}")
        if i == 6: ok("Som Blai i Quim" in ev("document.getElementById('notes-dialog').textContent"), "amb les cinc, se sap qui eren"); foto("firma")
        ev("tdNotesClose()")
    # els 30 dies
    ev("tdPrimForca={dia:29,hora:12}"); ok(not ev("tdGlaceraViva()||tdPedraPorta()||tdPlaceOn('primavera')||tdPlaceOn('mirador')"), "el dia 29, ni planeta viu, ni pedres, ni notes")
    ev("tdPrimForca={dia:30,hora:12}"); ok(ev("tdGlaceraViva()&&tdPedraPorta()&&tdPlaceOn('primavera')"), "el dia 30, sí")
    ok(ev("()=>{const f=d=>{tdPrimForca={dia:d,hora:12}; return ['pri-capsa','pri-fulla','pri-llavors'].filter(k=>tdEggHi(TD_EGG[k])).length}; return [30,32,34].map(f).join()}") == "1,2,3", "i les notes del desgel, a poc a poc")
    # les pedres
    ev("()=>{tdPrimForca={dia:30,hora:12}; document.getElementById('ship').hidden=true; tdOpenSpace(); const t=tdMapaHora(); tdMapaMou(t,true); tdAst={n:3,t0:t-9,L:null}}"); pg.wait_for_timeout(500)
    ok(ev("document.getElementById('tdsp-ast').matches('.porta[role=button]')"), "la pedra que passa es pot tocar"); foto("mapa")
    c = ev("()=>{const r=document.querySelector('#tdsp-ast .dit').getBoundingClientRect(); return [r.x+r.width/2,r.y+r.height/2,r.width]}"); ok(c[2] >= 40, f"i és prou gran per al dit ({c[2]:.0f} px)")
    pg.mouse.click(c[0], c[1]); pg.wait_for_timeout(300); ok(ev("!document.getElementById('notes-dialog').hidden && tdPedresTens().length===1"), "en clicar-la, ix un missatge"); foto("pedra")
    ok(ev("getComputedStyle(document.getElementById('tdsp-ast')).display") == "none" and ev("tdAst.t0-tdMapaHora()") > 400, "i la pròxima tarda el de sempre"); ev("tdNotesClose()")
    L = [ev("tdPedresTens()[0]")]
    for _ in range(11): L.append(ev("()=>{const a=tdPedresTens(); tdPedraObri(); tdNotesClose(); return tdPedresTens().find(i=>!a.includes(i))}"))
    ok(sorted(L) == list(range(12)) and L[-1] == 11, f"ixen les dotze sense repetir-ne cap, i l'última és el final {L}")
    ok(not ev("tdPedraPorta()"), "quan ja les teniu totes, l'asteroide torna a ser una pedra")
    ok(ev("()=>{const n=JSON.parse(JSON.stringify(td.notes)); return Object.keys(tdCleanNotes(n)).filter(k=>/^ast-/.test(k)).length}") == 12, "sobreviuen a tornar a llegir la partida")
    ev("()=>{td.notes={}; tdShareOther={data:{notes:{'ast-1':5}},at:Date.now()+9e6,ok:true}}"); ok(ev("Object.keys(tdNotesOther()).length ? !tdPedresFalten().includes(0) : true"), "les que ha trobat l'altra persona no es repetixen")
    # els missatges
    ev("()=>{td.notes={'ast-1':1,'ast-5':1,'ast-9':1}; tdShareOther=null; tdOpenShip('control'); tdMissatgesOpen('pedres')}"); pg.wait_for_timeout(300)
    ok(ev("document.querySelectorAll('.tde-pedres li').length===12 && document.querySelectorAll('.tde-pedres .falta').length===9"), "al registre, en orde i amb els buits"); foto("registre")
    ev("tdMissatgesOpen()"); ok(ev("document.querySelectorAll('.tde-fila').length") == 3 and ev("!tdMissatgeLlegit('final')"), "tres missatges, i l'enhorabona per llegir"); foto("llista")
    ev("tdMissatgesOpen('final')"); pg.wait_for_timeout(200); ok(ev("tdMissatgeLlegit('final')"), "en obrir-la, queda llegida"); foto("final")
    ev("()=>{const id=TD_FINAL_PREMI[tdA2Room()]; delete td.owned[id]; delete td.notes['msg-final']; document.getElementById('ship-info').hidden=true; tdMissatges.p=TD_FINAL_PREMI; tdShareOther={data:{estacio:{niv:{7:{e:3}}}},at:Date.now()+9e6,ok:true}; tdFinalVa()}"); pg.wait_for_timeout(300)
    ok(ev("!!document.getElementById('suit-dialog') && !tdMissatgeLlegit('final')"), "el premi del final"); ev("document.querySelector('[data-suit=ok]').click()"); pg.wait_for_timeout(200)
    ok("Enhorabona" in ev("document.getElementById('ship-info').textContent") and not ev("document.getElementById('ship-info').hidden"), "i en tancar-lo, arriba l'enhorabona")
    for w, h in ((820, 1100), (390, 800)):
        pg.set_viewport_size(dict(width=w, height=h))
        for k in ("final", "pedres"):
            ev(f"tdMissatgesOpen('{k}')"); pg.wait_for_timeout(150); foto(f"{k}{w}")
            ok(ev("document.documentElement.scrollWidth<=document.documentElement.clientWidth && (()=>{const r=document.querySelector('#ship-info .td-card').getBoundingClientRect(); return r.bottom<=innerHeight+1&&r.right<=innerWidth+1})()"), f"{k} cap a {w}")
    # amb «reduir el moviment», la pedra s'espera quieta
    pg.emulate_media(reduced_motion="reduce"); ev("()=>{document.getElementById('ship-info').hidden=true; document.getElementById('ship').hidden=true; tdOpenSpace(); tdAst={n:3,t0:tdMapaHora()-1,L:null}}"); pg.wait_for_timeout(400)
    a = ev("document.querySelector('#tdsp-ast .toc').getAttribute('transform')"); pg.wait_for_timeout(500); ok(a and a == ev("document.querySelector('#tdsp-ast .toc').getAttribute('transform')"), "amb el moviment reduït, no es mou"); foto("mapa390")
    ok(ev("(()=>{const r=document.querySelector('#tdsp-ast .dit').getBoundingClientRect(); return r.width>=40})()"), "i al mòbil també és prou gran")
    ok(not er, f"sense errors {er[:3]}"); b.close()
print("TOT BÉ" if not mal else f"MAL: {mal}"); sys.exit(bool(mal))
