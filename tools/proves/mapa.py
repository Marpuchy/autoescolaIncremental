# El mapa del sistema solar i la partida de l'altre: els planetes hi són encara que el núvol tarde, i l'Estació s'hi veu tal com està. Ús: python3 tools/proves/mapa.py
from base import *
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
with sync_playwright() as p:
    b, pg, er, _ = open_page(p); ev = pg.evaluate
    ev("""async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.planets(); setDevOpen(false); for (const k in TD_COMICS) td.comics[k] = 1; localStorage.setItem(CLOUD_WHO_KEY, 'marc'); tdShareLocal = () => null; tdSave(); }"""); pg.wait_for_timeout(300)
    ids = "tdPlanetsShown().filter(p => !p.esbos).map(p => p.id).join()"; dib = "[...document.querySelectorAll('#space .tdsp-planet')].map(g => g.dataset.planet).filter(q => !TD_PLANETS.find(p => p.id === q).esbos).join()"; tots = "terra,abisme,metropoli,glacera"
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
    R = ev("TD_PLANETS.filter(p => !p.hidden).sort((a, b) => a.orbit - b.orbit).map(p => { const L = Array.from({ length: 360 }, (_, i) => tdOrbitPla(p, i * Math.PI / 180)), D = Array.from({ length: 360 }, (_, i) => Math.hypot(...tdOrbit3(p, i * Math.PI / 180))); return { id: p.id, inc: p.inc, prop: Math.min(...D), lluny: Math.max(...D), sol: Math.min(...L.map(q => Math.hypot(q[0] - 800, q[1] - 450))) - p.r * TD_MAPA.k, dins: L.every(q => { const r = p.r * tdSpaceK(q[2]); return q[0] > TD_MAPA.x + r && q[0] < TD_MAPA.x + TD_MAPA.w - r && q[1] > TD_MAPA.y + r && q[1] < TD_MAPA.y + TD_MAPA.h - r; }) }; })")
    ok("en 3D cap planeta en pot tocar un altre, i la Glacera és la de més enfora", len(R) == 9 and R[-1]["id"] == "glacera" and all(R[i + 1]["prop"] > R[i]["lluny"] + 20 for i in range(8)), R)
    ok("cada òrbita té el seu angle", len({round(x["inc"] / 10) for x in R}) >= 6 and max(x["inc"] for x in R) >= 80, R)
    ok("cap planeta passa per damunt del sol ni se n'ix del mapa", all(x["sol"] > 250 and x["dins"] for x in R), R)
    R = ev("TD_PLANETS.slice(0, 4).map(p => { let s = 0; const a0 = tdOrbitAt(p, 0); while (s < 1200) { s += 0.5; const a = tdOrbitAt(p, s); if (s > 20 && Math.hypot(a[0] - a0[0], a[1] - a0[1]) < 30) break; } return s; })"); ok("com més lluny, més lent (període com a³ᐟ²)", R == sorted(R) and abs(R[3] / R[0] - (2220 / 640) ** 1.5) < 0.2, R)
    R = ev("() => { const p = TD_PLANETS[2], q = s => tdOrbit3(p, tdOrbitE(p, s)), L = Array.from({ length: 300 }, (_, i) => { const a = q(i), b = q(i + 0.1); return [Math.hypot(...a), Math.hypot(...a.map((v, k) => v - b[k]))]; }).sort((a, b) => a[0] - b[0]); return L[0][1] / L.at(-1)[1]; }"); ok("prop del sol va més de pressa", 1.11 < R < 1.15, R)
    ev("() => { tdSpaceSel = 'terra'; $('space').hidden = false; tdRenderSpace(); tdLlunaMou(0); }"); a = ev("[...document.querySelectorAll('.tdsp-lluna')].map(g => g.style.display)"); ev("tdLlunaMou(2 * Math.PI / (TD_KEPLER / 640 ** 1.5 * TD_LLUNA.voltes) * 0.75)"); c = ev("[...document.querySelectorAll('.tdsp-lluna')].map(g => g.style.display)"); ok("la Lluna passa per davant i per darrere", a == ["none", ""] and c == ["", "none"], [a, c])
    for q, k in (("terra", "earth"), ("abisme", "enter"), ("metropoli", "enter"), ("glacera", "enter")):
        ev("q => { tdSpaceSel = q; tdRenderSpace(); }", q); r = ev("[...document.querySelectorAll('.tdsp-card > button')].map(b => b.dataset.space)"); ok(f"{q}: descripció i baixar-hi", ev("document.querySelector('.tdsp-lore').textContent.length") > 60 and r[:1] == [k] and ("extra" in r) == (q == "glacera"), r)
    pg.click(".tdsp-card [data-space='extra']"); pg.wait_for_timeout(300); ok("des de la Glacera, a l'Estació", ev("!$('ship').hidden && $('space').hidden && tdShipRoom") == "sala1", ev("tdShipRoom"))
    ev("() => { tdOpenSpace(); cancelAnimationFrame(tdSpaceRaf); }"); r = ev("() => { const [a, b] = ['terra', 'abisme'].map(q => document.getElementById('tdsp-' + q)), davant = () => !!(b.compareDocumentPosition(a) & 4), k = (za, zb) => { tdSpaceTapa([{ g: a, x: 0, y: 0, z: za }, { g: b, x: 9, y: 0, z: zb }]); return davant(); }; return [k(1, 0), k(0, 1), k(1, 0)]; }"); ok("el planeta de davant tapa el de darrere", r == [True, False, True], r)
    # la llum (planetes-llum.js) i els dibuixos
    r = ev("() => { const g = document.querySelector('#tdsp-terra .tdsp-ll'), e = g.querySelector('radialGradient'), f = (x, y) => { tdLlumPosa(g.parentNode, x, y, 0); return [Math.sign(+e.getAttribute('cx')), Math.sign(+e.getAttribute('cy'))].join(); }; return [f(300, 100), f(1300, 900)]; }"); ok("el costat clar de cada planeta és el del sol", r == ["1,1", "-1,-1"], r)
    ok("el fons de llum es pinta una vegada", ev("(() => { const c = document.querySelector('.tdsp-llum canvas'); tdRenderSpace(); return c && c === document.querySelector('.tdsp-llum canvas') && document.querySelectorAll('.tdsp-llum').length === 2; })()"))
    r = ev("[0, 10, 24, 40].map(s => { TD_PLANETS_DIBUIX.mou(s); const y = q => +document.querySelector(`#tdsp-diainit .dn-niv[data-q=${q}]`).getAttribute('transform').split(' ')[1].replace(')', ''); return [y('a'), y('b')]; })"); ok("Dia i Nit: el que perd l'un ho guanya l'altre", all(abs(a + b) < 0.01 for a, b in r) and len({a for a, b in r}) == 4, r)
    # els planetes que han de vindre (planetes-nous.js): la fitxa, el cinturó, el cometa, i a la web publicada no ixen
    N = ev("TD_PLANETS.filter(p => p.esbos).map(p => p.id)"); ok("cinc parades noves", N == ["forja", "geoda", "ou", "formiguer", "diainit"], N)
    for q in N:
        ev("q => { tdSpaceSel = q; tdRenderSpace(); }", q); r = ev("q => { const c = document.querySelector('.tdsp-card'), p = TD_PLANETS.find(x => x.id === q); return [c.textContent.includes(p.lore), !c.querySelector('[data-space=enter]')]; }", q); ok(f"{q}: fitxa de plantilla", all(r), r)
    r = ev("() => { const D = p => Array.from({ length: 60 }, (_, i) => Math.hypot(...tdOrbit3(p, i * Math.PI / 30))), q = k => D(TD_PLANETS.find(p => p.id === k)), L = TD_ROQUES.flatMap(D); return [Math.max(...q('abisme')), Math.min(...L), Math.max(...L), Math.min(...q('metropoli'))]; }"); ok("el cinturó va entre l'Abisme i la Metròpoli", r == sorted(r), r)
    r = ev("(() => { tdCinturoMou(3); return ['t', 'd'].map(k => document.querySelectorAll('#tdsp-cint-' + k + ' .tdsp-roca').length); })()"); ok("roques per darrere i per davant del sol", min(r) > 15 and sum(r) == 76, r)
    r = ev("[0, 20, 40, 60, 130, 200, 400].map(s => { const [x, y] = tdOrbitAt(TD_COMETA, s), e = tdOrbitE(TD_COMETA, s), M = (TD_COMETA.fase + s * TD_KEPLER / TD_COMETA.orbit ** 1.5) % (2 * Math.PI); return Math.abs(e - TD_COMETA.ex * Math.sin(e) - M) < 1e-6 && Math.hypot(x - 800, y - 450) > 400; })"); ok("el cometa seguix la seua òrbita", all(r), r)
    ok("sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
