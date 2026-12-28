# El mapa del sistema solar i la partida de l'altre: els planetes hi són encara que el núvol tarde, i l'Estació s'hi veu tal com està. Ús: python3 tools/proves/mapa.py
from base import *
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
with sync_playwright() as p:
    b, pg, er, _ = open_page(p); ev = pg.evaluate
    ev("""async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.planets(); setDevOpen(false); for (const k in TD_COMICS) td.comics[k] = 1; localStorage.setItem(CLOUD_WHO_KEY, 'marc'); tdShareLocal = () => null; tdSave(); }"""); pg.wait_for_timeout(300)
    ids = "tdPlanetsShown().map(p => p.id).join()"; dib = "[...document.querySelectorAll('#space .tdsp-planet')].map(g => g.dataset.planet).join()"; tots = "terra,abisme,metropoli,glacera"
    ok("sense la partida de l'altre, els planetes on ja has estat hi són", ev(f"(() => {{ tdShareOther = null; return {ids}; }})()") == tots, ev(ids))
    # encara no hi has anat mai: cal esperar l'altre, i el mapa es completa a soles
    ev("""() => { delete td.a2.reached; tdShareOther = null; cloudGet = () => new Promise(ok => setTimeout(() => ok({ data: { abyss6: true, metro6: true } }), 700)); if (!$('ship').hidden) tdCloseShip(false); tdOpenSpace(); }""")
    ok("mentre arriba, falten", ev(dib) == "terra,abisme", ev(dib)); pg.wait_for_timeout(1100); ok("quan arriba, el mapa es repinta a soles", "metropoli" in ev(dib), ev(dib))
    ev("() => { tdShareOther = null; cloudGet = () => Promise.reject(new Error('sense xarxa')); tdOpenSpace(); }"); pg.wait_for_timeout(300); ok("sense xarxa, el mapa no es trenca", ev(dib) == "terra,abisme")
    # l'Estació
    ev("() => { tdDev.planets(); tdShareOther = { data: { abyss6: true, metro6: true, glac6: true }, at: Date.now() + 9e6, ok: true }; td.comics.estacio1 = 1; }")
    for n in (0, 3, 7):
        ev("n => { td.estacio = tdEstacioNet({ nota: 1, fetes: n }); $('space').hidden = false; tdSpaceSel = 'glacera'; tdRenderSpace(); }", n); r = ev("[document.querySelectorAll('#tdsp-glacera .tdsp-anell > path[stroke-dasharray]').length / 2, document.querySelector('.tdsp-card').textContent.includes('Estació')]"); ok(f"amb {n} trossos, {7 - n} per fer", r == [7 - n, True], r)
    ev("() => { td.estacio = tdEstacioNet({ nota: 0 }); tdRenderSpace(); }"); ok("sense la nota del plànol, res", ev("!document.querySelector('.tdsp-anell')"))
    ok("l'anell passa per darrere i per davant del planeta", ev("(() => { td.estacio = tdEstacioNet({ nota: 1, fetes: 7 }); tdRenderSpace(); const F = [...document.querySelector('#tdsp-glacera > g').children].map(g => !!g.querySelector('.tdsp-anell')); return F.indexOf(true) < F.indexOf(false) && F.lastIndexOf(true) > F.indexOf(false); })()"))
    ok("sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
