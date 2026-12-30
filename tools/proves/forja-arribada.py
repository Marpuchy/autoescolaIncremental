"""La Forja: arribar-hi (triar la Matrícula de la Glacera, el botó, el vestíbul, el còmic i el correu), el doble de criatures i el que es guarda d'un combat a mitges.
Ús: python3 tools/proves/forja-arribada.py"""
from base import *
mal = []
def ok(c, t): print("  ok" if c else "  MAL", t); c or mal.append(t)
with sync_playwright() as p:
    for w, h in ((1440, 900), (390, 844)):
        b, pg, er, _ = open_page(p, w, h)
        pg.evaluate("""async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.planets(); for (const w of TD_WORLDS) if (w.id > 800 && w.id < 1000) delete td.worlds[w.id];
          const r = tdA2Room(); delete td.a2.taken.glacera; delete td.a2.reached.forja; delete td.comics.forja1; for (const k of Object.keys(TD_COMICS)) if (!k.startsWith("forja")) td.comics[k] = 1; tdSave(); closeRoom(); tdOpenSpace(); tdSpaceSel = "glacera"; tdRenderSpace(); }""")
        ok(pg.evaluate("tdA2Unlocked('forja') && !tdA2Arrived('forja')"), f"{w}: oberta i sense haver-hi arribat")
        ok(pg.evaluate("!!TD_PLANETS.find(p => p.id === 'forja') && tdPlanetsShown().some(p => p.id === 'forja')"), f"{w}: ix al mapa")
        n = pg.locator('#space [data-space="pick"]').count(); ok(n >= 8 or n >= 4, f"{w}: {n} Matrícules per a triar")
        pg.locator('#space [data-space="pick"]').first.click(); pg.locator('#space [data-space="go2"]').click(); pg.wait_for_timeout(300)
        ok(pg.evaluate("tdA2Arrived('forja') && !!td.a2.taken.glacera[tdA2Room()] && tdSpaceSel === 'forja'"), f"{w}: se l'ha enduta")
        ok(pg.evaluate("tdA2Mail().some(m => m.id === 'a2-forja-diari') && !tdA2Mail().some(m => m.id === 'a2-forja-doble')"), f"{w}: el correu")
        ok(pg.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"{w}: sense desplaçament horitzontal")
        pg.locator('#space [data-space="enter"][data-to="forja"]').click(); pg.wait_for_timeout(1800)
        ok(pg.evaluate("tdComic?.pl === 'forja1' && tdShipRoom === 'forja'"), f"{w}: al vestíbul, i ix el còmic")
        pg.evaluate("() => { tdComicClose(); }"); pg.wait_for_timeout(900); ok(pg.evaluate("!!td.comics.forja1 && !tdComic"), f"{w}: una vegada i prou")
        C = pg.evaluate("""() => { const m = tdA2Room() === "forestal" ? 900 : 800, o = [], R = () => ["forja2", "forja3"].map(k => tdComicReady(k)).join(); o.push(R()); td.worlds[m + 3] = { best: 100, clears: 1 }; o.push(R()); td.worlds[m + 5] = { best: 100, clears: 1 }; o.push(R()); delete td.worlds[m + 3]; delete td.worlds[m + 5]; return o; }""")
        ok(C == ["false,false", "true,false", "true,true"], f"{w}: el capítol 2, amb el món 3; el 3, amb el món 5 {C}")
        K = pg.evaluate("""() => { const o = [], v = tdShareOther, m = tdA2Room() === "forestal" ? 900 : 800, x = m === 800 ? 906 : 806; tdShareOther = null; o.push(tdHeartHave("forja")); td.worlds[m + 6] = { best: 100, clears: 1 }; o.push(tdHeartHave("forja")); tdShareOther = { data: { forja6: true }, ok: true, at: Date.now() + 9e6 };
          const w = td.worlds[x]; td.worlds[x] = { best: 100, clears: 1 }; o.push(tdHeartHave("forja"), tdComicReady("forja"), tdA2Mail().some(q => q.id === "a2-cor-forja")); tdOpenShip("trofeus"); o.push(document.querySelectorAll("#ship-scene .sh-exhibit").length); return o; }""")
        ok(K[:5] == [False, False, True, True, True], f"{w}: el Cor, quan l'han acabat tots dos {K}"); pg.wait_for_timeout(500); pg.evaluate("tdComic && tdComicClose()"); pg.screenshot(path=f"/tmp/vitrina{w}.png")
        pg.evaluate("""() => { const m = tdA2Room() === "forestal" ? 900 : 800; delete td.worlds[806]; delete td.worlds[906]; tdShareOther = null; }""")
        L = pg.evaluate("""() => { const id = Object.keys(TD_DEFENDERS).find(i => TD_DEFENDERS[i].rar === "mh" && TD_DEFENDERS[i].mode === "fji"), o = []; tdRoom = "fji"; tdb = { dbl: false }; o.push(tdbLimit(id)); tdb.dbl = true; o.push(tdbLimit(id));
          td.worlds[805] = { best: 100, clears: 1 }; tdb.dbl = false; o.push(tdbLimit(id)); tdb.dbl = true; o.push(tdbLimit(id)); tdRoom = "informatic"; o.push(tdbLimit(id)); tdRoom = "fjf"; o.push(tdbLimit(id)); tdb = null; tdRoom = "informatic"; return o; }""")
        ok(L == [1, 2, 2, 4, 4, 2], f"{w}: el límit d'una Matrícula {L} (abans, abans ×2, després, després ×2, a la Terra, a l'altra carrera)")
        S = pg.evaluate("""() => { td.worlds[606] = { ...(td.worlds[606] || {}), run: null }; const k = Object.keys(td.worlds[606]); return [Math.max(...TD_WORLDS.filter(w => w.slots).map(w => w.slots.length))]; }""")
        ok(S[0] <= 60, f"{w}: cap mapa passa de 60 buits ({S[0]})"); ok(not er, f"{w}: sense errors {er[:2]}"); b.close()
print("TOT BÉ" if not mal else "MAL"); sys.exit(bool(mal))
