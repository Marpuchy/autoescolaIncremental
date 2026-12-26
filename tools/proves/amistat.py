# L'amistat: nivells, diàlegs que s'obrin, recarregar, partides trencades i mode visita. Ús: python3 tools/proves/amistat.py
import os
from playwright.sync_api import sync_playwright
U = "file://" + os.path.abspath(os.path.join(os.path.dirname(__file__), "../../index.html"))
with sync_playwright() as p:
    pg = p.chromium.launch().new_page(); er = []; pg.on("pageerror", lambda e: er.append(str(e))); pg.goto(U); pg.wait_for_timeout(1000); pg.click("text=Comú (proves)"); pg.wait_for_timeout(1500)
    ok = lambda n, v: print("bé " if v else "MAL", n)
    ev = pg.evaluate; ev("Object.keys(TD_NPCS).forEach(w => td.npc.mis[w] = 10)") # (amb les missions d'arribada fetes: sense elles, l'amistat s'atura als 5 cors)
    ok("a zero, només els 4 primers", ev("tdDialegsOberts().length") == 4)
    ok("un cor no obri res", ev("tdAmistatPuja('tofol', 10)") == [])
    ok("a 6 cors, els de dos encara no (falta l'altre)", ev("tdAmistatPuja('tofol', 50)") == [])
    ok("Filomena a 6 obri els peücs", ev("tdAmistatPuja('filo', 60)") == ["peucs"])
    ok("Tòfol a 9 obri el seu", ev("(tdAmistatPuja('tofol', 29), tdAmistatPuja('tofol'))") == ["tofol3"])
    ok("màxim 150", ev("(tdAmistatPuja('tofol', 999), tdAmistat('tofol'))") == 150)
    ok("no existix: res", ev("tdAmistatPuja('ningu')") == [])
    ok("llegit passa darrere", ev("(tdDialegLlegit('tofol0'), tdDialegsOberts('tofol').at(-1))") == "tofol0")
    ok("un de tancat no es pot llegir", ev("(tdDialegLlegit('buscar'), tdDialegVist('buscar'))") is False)
    ev("td.estacio.nota = 1; tdSave()"); a = ev("JSON.stringify(td.npc)"); pg.reload(); pg.wait_for_timeout(1500); ok("en recarregar, igual", ev("JSON.stringify(td.npc)") == a)
    ok("partida trencada, neta", ev("JSON.stringify((({ amis, vist }) => ({ amis, vist }))(tdNpcNet({amis:{tofol:99,'<b>':3,ona:'x',set:-2},vist:null})))") == '{"amis":{"tofol":150},"vist":{}}')
    ok("partida d'abans (sense npc): la resta es carrega igual", ev("""() => { const r = JSON.parse(localStorage.getItem(TD_SAVE_KEY)), c = o => { td = tdNewState(); tdLoad(JSON.stringify(o)); const x = JSON.parse(JSON.stringify(td)), n = JSON.stringify(x.npc); delete x.npc; return [JSON.stringify(x), n]; };
        const amb = c(r); delete r.npc; const sense = c(r); return amb[0] === sense[0] && sense[1] === JSON.stringify(tdNpcNet(null)); }"""))
    ok("en visita no canvia", ev("(tdViewingOf = 'parella', tdAmistatPuja('ona', 3), tdAmistat('ona'))") == 0)
    ok("cap error de pàgina", not er); print(er)
