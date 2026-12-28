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
    # les òrbites (Kepler), la Lluna i la fitxa de cada planeta
    R = ev("""() => { const G = TD_PLANETS.slice(0, 4).map(p => Array.from({ length: 720 }, (_, i) => { const [x, y] = tdOrbitPla(p, i * Math.PI / 360); return [Math.atan2(y - 450, x - 800), Math.hypot(x - 800, y - 450)]; }));
      const d = (a, b) => Math.min(...a.map(([w, r]) => b.reduce((m, q) => Math.abs(Math.sin((q[0] - w) / 2)) < Math.abs(Math.sin((m[0] - w) / 2)) ? q : m)[1] - r)); return [0, 1, 2].map(i => Math.round(d(G[i], G[i + 1]))); }""")
    ok("cap òrbita en creua una altra, i la Glacera és la de més enfora", all(x > 20 for x in R), R)
    R = ev("TD_PLANETS.slice(0, 4).map(p => { let s = 0; const a0 = tdOrbitAt(p, 0); while (s < 900) { s += 0.5; const a = tdOrbitAt(p, s); if (s > 20 && Math.hypot(a[0] - a0[0], a[1] - a0[1]) < 6) break; } return s; })"); ok("com més lluny, més lent (període com a³ᐟ²)", R == sorted(R) and abs(R[3] / R[0] - (775 / 310) ** 1.5) < 0.2, R)
    R = ev("() => { const p = TD_PLANETS[2], v = s => { const a = tdOrbitAt(p, s), b = tdOrbitAt(p, s + 0.1); const pla = q => { const t = -p.rot * Math.PI / 180, x = q[0] - 800, y = q[1] - 450; return [x * Math.cos(t) - y * Math.sin(t), (x * Math.sin(t) + y * Math.cos(t)) / p.tilt]; }, [m, n] = [pla(a), pla(b)]; return [Math.hypot(...m), Math.hypot(m[0] - n[0], m[1] - n[1])]; }, L = Array.from({ length: 300 }, (_, i) => v(i)).sort((a, b) => a[0] - b[0]); return L[0][1] / L.at(-1)[1]; }"); ok("prop del sol va més de pressa", 1.2 < R < 1.35, R)
    ev("() => { tdSpaceSel = 'terra'; $('space').hidden = false; tdRenderSpace(); tdLlunaMou(0); }"); a = ev("[...document.querySelectorAll('.tdsp-lluna')].map(g => g.style.display)"); ev("tdLlunaMou(2 * Math.PI / (TD_KEPLER / 310 ** 1.5 * TD_LLUNA.voltes) * 0.75)"); c = ev("[...document.querySelectorAll('.tdsp-lluna')].map(g => g.style.display)"); ok("la Lluna passa per davant i per darrere", a == ["none", ""] and c == ["", "none"], [a, c])
    for q, k in (("terra", "earth"), ("abisme", "enter"), ("metropoli", "enter"), ("glacera", "enter")):
        ev("q => { tdSpaceSel = q; tdRenderSpace(); }", q); r = ev("[...document.querySelectorAll('.tdsp-card > button')].map(b => b.dataset.space)"); ok(f"{q}: descripció i baixar-hi", ev("document.querySelector('.tdsp-lore').textContent.length") > 60 and r[:1] == [k] and ("extra" in r) == (q == "glacera"), r)
    pg.click(".tdsp-card [data-space='extra']"); pg.wait_for_timeout(300); ok("des de la Glacera, a l'Estació", ev("!$('ship').hidden && $('space').hidden && tdShipRoom") == "sala1", ev("tdShipRoom"))
    ok("sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
