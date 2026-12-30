# L'Estació: amagada a la web publicada (simulada, sense xarxa), còmic una sola vegada, plànol, cine i partida. Ús: python3 tools/proves/estacio.py
import os, re, json, mimetypes
from playwright.sync_api import sync_playwright
R = os.path.abspath(os.path.join(os.path.dirname(__file__), "../..")); HOST = re.search(r'CLOUD_PROD_HOST = "([^"]+)"', open(R + "/js/cloud.js").read()).group(1)
ok = lambda n, v, x="": print("bé " if v else "MAL", n, "" if v else x)
def web(ctx, demanats, oberta=False): # la web publicada, servida des del disc; la resta de la xarxa, tallada
    def f(r):
        u = r.request.url
        if HOST not in u: return r.abort()
        p = re.sub(r"[?#].*", "", u.split(HOST, 1)[1]).lstrip("/"); p = p.split("autoescolaIncremental/", 1)[-1] or "index.html"; demanats.append(p)
        if not os.path.isfile(R + "/" + p): return r.fulfill(status=404)
        d = open(R + "/" + p, "rb").read()
        if p == "js/td/estacio.js": assert b"TD_ESTACIO_LIVE = true" in d; d = d if oberta else d.replace(b"TD_ESTACIO_LIVE = true", b"TD_ESTACIO_LIVE = false")
        r.fulfill(body=d, content_type=mimetypes.guess_type(p)[0] or "text/plain")
    ctx.route("**/*", f)
PLE = "for (const m of [0,100,200,300,400,500,600,700]) for (let i = 1; i <= 6; i++) td.worlds[m + i] = { best: 100, clears: 1 }; for (const k of tdComicKeys()) if (k !== 'estacio1') td.comics[k] = 1;"
with sync_playwright() as p:
    b = p.chromium.launch()
    # --- publicada
    ctx = b.new_context(viewport={"width": 1280, "height": 800}); D = []; web(ctx, D); pg = ctx.new_page(); er = []; pg.on("pageerror", lambda e: er.append(str(e)))
    pg.goto(f"https://{HOST}/autoescolaIncremental/index.html"); pg.wait_for_timeout(1500); pg.click("text=Marc"); pg.wait_for_timeout(2500)
    ok("web: és la publicada", pg.evaluate("cloudProd()")); pg.evaluate(PLE + "tdShareOther = { data: { glac6: true, metro6: true, abyss6: true, worlds: { 706: { clears: 1 } } } }; tdSavingSuspended = true;")
    ok("web: la Glacera, recuperada pels dos", pg.evaluate("tdGlacHeart()"))
    pg.evaluate("tdOpenShip('control')"); pg.wait_for_timeout(2500)
    ok("web: ni taula, ni botó, ni còmic", pg.evaluate("!document.querySelector('[data-shipspot=estacio], [data-shipspot=missatges]') && !document.getElementById('td-comic')"))
    ok("web: els nivells secrets, tampoc", pg.evaluate("(() => { td.estacio = { nota: 1, niv: { 1: { e: 1 } } }; const r = [!tdWorldsHtml().includes('1011'), !tdBookList('bestiary', 'terra').includes('xiuxiueig'), tdNivellEstat(1) === 'res', !tdMissioFes('tofol') && !tdMissioBusca('set'), (tdOpenBattle(1011, true), tdb?.world.id !== 1011)]; return r.every(Boolean); })()"))
    ok("web: el dibuix no es descarrega", not [x for x in D if "estacio-art" in x or "sales-art" in x]); ok("web: el cine no l'ensenya", pg.evaluate("(tdCineOpen('comics'), !$('ship-info').textContent.includes('El missatge'))")); ok("web: cap error", not er, er); ctx.close()
    # oberta (30/12): fins que els dos no tenen la Glacera, res; en tindre-la, el còmic i el plànol
    for fet in (False, True):
        ctx = b.new_context(viewport={"width": 1280, "height": 800}); web(ctx, [], True); pg = ctx.new_page(); er = []; pg.on("pageerror", lambda e: er.append(str(e))); pg.goto(f"https://{HOST}/autoescolaIncremental/"); pg.wait_for_timeout(1500); pg.evaluate("localStorage.setItem(CLOUD_WHO_KEY, 'marc')"); pg.reload(); pg.wait_for_timeout(1500)
        pg.evaluate("tdShareOther = { data: { glac6: %s, metro6: true, abyss6: true, worlds: { 706: { clears: %d } } } }; tdSavingSuspended = true; " % (("true", 1) if fet else ("false", 0)) + PLE); pg.evaluate("tdAct2Load()"); pg.evaluate("tdOpenShip('control')"); pg.wait_for_timeout(3000)
        ok(f"web oberta, Glacera {'dels dos' if fet else 'a mitges'}: {'ix' if fet else 'no ix res'}", pg.evaluate("[!!document.querySelector('[data-shipspot=estacio]'), tdComic?.pl === 'estacio1']") == [fet, fet], pg.evaluate("[!!document.querySelector('[data-shipspot=estacio]'), tdComic?.pl]")); ok("web oberta: la Forja, alhora", pg.evaluate("[tdA2Unlocked('forja'), tdPlanetDescobert(TD_PLANETS.find(p => p.id === 'forja')), tdEggsOn().some(e => /^(fj|vfo)/.test(e.id))]") == [fet] * 3 and pg.evaluate("!tdCarmeOn()")); ok("web oberta: cap error", not er, er); ctx.close()
    # --- local
    for nom, w, h in (("PC", 1440, 860), ("mòbil", 390, 844)):
        pg = b.new_page(viewport={"width": w, "height": h}); er = []; pg.on("pageerror", lambda e: er.append(str(e))); pg.goto(f"file://{R}/index.html"); pg.wait_for_timeout(1000); pg.click("text=Comú (proves)"); pg.wait_for_timeout(1500)
        pg.evaluate("for (const k of tdComicKeys()) if (k !== 'estacio1') td.comics[k] = 1; tdOpenShip('control')"); pg.wait_for_timeout(1500); ok(f"{nom}: sense la Glacera, res", pg.evaluate("!document.querySelector('[data-shipspot=estacio], [data-shipspot=missatges]')"))
        pg.evaluate("$('ship').hidden = true;" + PLE + "tdSave(); tdOpenShip('control')"); pg.wait_for_selector("#td-comic", timeout=9000); ok(f"{nom}: el còmic ix a soles a la nau", pg.evaluate("document.querySelector('#td-comic .cm-title')?.textContent") == "El missatge")
        for i in range(7):
            if not pg.evaluate("!!document.getElementById('td-comic')"): break
            pg.evaluate("document.querySelector('#td-comic [data-cm=next]').click()"); pg.wait_for_timeout(250)
        ok(f"{nom}: en acabar, llegit i guardat", pg.evaluate("!document.getElementById('td-comic') && !!JSON.parse(localStorage.getItem(TD_SAVE_KEY)).comics.estacio1"))
        pg.reload(); pg.wait_for_timeout(1500); pg.evaluate("tdOpenShip('control')"); pg.wait_for_timeout(4000); ok(f"{nom}: no es repetix", pg.evaluate("!document.getElementById('td-comic') && !!td.comics.estacio1"))
        if nom == "PC": pg.focus("rect[data-shipspot=estacio]"); pg.keyboard.press("Enter")
        else: pg.click("#ship-actions [data-shipspot=estacio]")
        pg.wait_for_timeout(300); pg.click("[data-paper]"); pg.wait_for_timeout(300); ok(f"{nom}: el plànol s'obri i cap", pg.evaluate("!!document.querySelector('.tde-planol') && $('ship-info').scrollHeight <= $('ship-info').clientHeight && document.documentElement.scrollWidth <= innerWidth"))
        pg.evaluate("tdShipSpot('missatges')"); pg.click("[data-missatge=abans]"); pg.wait_for_timeout(300); ok(f"{nom}: el missatge s'obri i cap", pg.evaluate("document.querySelectorAll('.tde-vin').length === 2 && document.querySelector('.tde-mis').scrollHeight <= document.querySelector('.tde-mis').clientHeight + 2 && $('ship-info').scrollHeight <= $('ship-info').clientHeight"))
        for n in range(8): pg.evaluate(f"td.estacio = tdEstacioNet({{ nota: 1, fetes: {n} }}); tdPlanolOpen()"); T = [pg.evaluate("s => (tdPlanolTria(s), document.querySelector('.tde-text').textContent)", s) for s in ("p0", "p3", "p6", "tofol", "filo")]; ok(f"{nom}: {n} peces", all(T) and "undefined" not in "".join(T) and pg.evaluate("document.querySelectorAll('.tde-holo').length") == 7 - n, T)
        pg.evaluate("tdSave()"); pg.reload(); pg.wait_for_timeout(1500); ok(f"{nom}: les peces es guarden", pg.evaluate("tdPecesFetes()") == 7)
        ok(f"{nom}: partida trencada", pg.evaluate("['x', -3, 99, null].map(v => { const r = JSON.parse(localStorage.getItem(TD_SAVE_KEY)); r.estacio = { fetes: v }; td = tdNewState(); tdLoad(JSON.stringify(r)); return tdPecesFetes(); })") == [0, 0, 7, 0]); ok(f"{nom}: cap error", not er, er)

    # --- el moll, els diàlegs i el joc de Set
    pg = b.new_page(viewport={"width": 390, "height": 844}); er = []; pg.on("pageerror", lambda e: er.append(str(e))); pg.goto(f"file://{R}/index.html"); pg.wait_for_timeout(1000); pg.click("text=Comú (proves)"); pg.wait_for_timeout(1500); ev = pg.evaluate
    ev("tdDev.news(); tdDev.estacio(0)"); pg.wait_for_timeout(1500); ev("td.comics.estacio1 = 1; td.estacio.nota = 1; td.npc.vist.tofol0 = 1")
    ok("sense peces, el moll està tancat", ev("(tdShipGo('sala1'), tdShipRoom)") == "control")
    ev("tdPlanolOpen('ona')"); ok("amb Ona encara no es pot parlar", ev("!document.querySelector('[data-parla=ona]')")); ok("ni amb Tòfol, del plànol estant", ev("(tdPlanolOpen(), !document.querySelector('[data-parla]'))")); 
    ev("(delete td.npc.vist.tofol0, tdDialegObri('tofol0'))"); ok("si no és ací, només la caixa i el retrat", ev("Object.keys(tdlg.viu).length === 0 && !!document.querySelector('.dl-ret svg')"))
    for _ in range(40):
        if not ev("!!tdlg"): break
        pg.click("#td-dialeg", position={"x": 60, "y": 200}); pg.wait_for_timeout(30)
    ev("tdNotesClose()"); ok("llegit tocant, i un cor més", ev("[tdDialegVist('tofol0'), tdAmistat('tofol')]") == [True, 10]); ev("tdDialegObri('tofol0'); tdlgBota(); tdDialegTanca()"); ok("repetir-lo no en dona més", ev("tdAmistat('tofol')") == 10)
    ev("tdDialegObri('tofol0')"); pg.keyboard.press("Escape"); ok("Escape tanca", ev("!tdlg && !document.getElementById('td-dialeg')")); ev("tdDialegObri('tofol0')"); pg.wait_for_timeout(50); ok("enrere (mòbil) tanca només el diàleg", ev("(navBack(), !tdlg && !$('ship').hidden)"))
    ok("fer peces: 7 trossos i els seus cors", ev("(() => { for (const w in TD_NPCS) td.npc.mis[w] = 20; for (let i = 0; i < 9; i++) tdPecaFeta(); return [tdPecesFetes(), tdAmistat('tofol'), tdAmistat('ona'), tdAmistat('set'), tdAmistat('filo')]; })()") == [7, 70, 60, 60, 30])
    ev("tdShipGo('sala1')"); pg.wait_for_timeout(500); ok("ara sí: El moll", "El moll" in ev("$('ship-title').textContent")); ok("buida, sense mobles ni punts", ev("!document.querySelector('#ship-scene [data-shipspot=mirar], #ship-scene [data-shipspot=estacio]')")); ev("tdDev.mobles(true)"); pg.click("#ship-actions [data-shipspot=mirar]"); ev("tdMoblesProva = false"); ok("amb els mobles, el telescopi", ev("!!document.querySelector('.tde-ull')"))
    ok("res es desborda", ev("document.documentElement.scrollWidth <= innerWidth"))
    # les set sales, caminant per les portes
    noms = ev("TD_ESTACIO.map(e => e.sala)"); aci = lambda: ev("$('ship-title').textContent.split('· ')[1]"); ev("tdShipGo('sala1')"); volta = [aci()]
    for i in range(7): pg.click(f"#ship-actions [data-shipspot='go:sala{(i + 1) % 7 + 1}']"); volta.append(aci())
    ok("la volta sencera, per les portes", volta == noms + [noms[0]], volta); ev("tdShipGo('sala3')"); pg.click("#ship-actions [data-shipspot='go:sala2']"); ok("i cap enrere", aci() == noms[1])
    ok("amb n peces, n sales i la següent tancada", ev("""() => { const mal = []; for (let n = 1; n <= 7; n++) { td.estacio = tdEstacioNet({ nota: 1, fetes: n }); for (let i = 1; i <= 7; i++) { tdShipGo('sala' + i); const dins = tdShipRoom === 'sala' + i; if (dins !== i <= n) mal.push([n, i]);
        if (dins && !!document.querySelector('#ship-scene [data-shipspot=lock]') !== (i === n && n < 7)) mal.push(['porta', n, i]); if (dins && $('ship-scene').innerHTML.includes('@@')) mal.push(['@@', i]); } } return mal; }""") == [])
    ev("td.estacio = tdEstacioNet({ nota: 1, fetes: 4 }); tdShipGo('control'); tdPlanolOpen('p3')"); pg.click("[data-shipspot='go:sala4']"); ok("del plànol, directe a una sala", aci() == noms[3]); pg.click("#ship-actions [data-shipspot=missatges]"); ok("a comunicacions, els missatges", ev("!!document.querySelector('[data-missatge]')"))
    ev("tdSave()"); pg.reload(); pg.wait_for_timeout(1500); pg.wait_for_function("tdShipRoom === 'sala4'", timeout=15000); ok("en recarregar, a la mateixa sala", ev("tdShipRoom") == "sala4", ev("tdShipRoom")); ev("td.comics.estacio1 = 1; td.estacio = tdEstacioNet({ nota: 1, fetes: 7 }); tdShipGo('sala1')")
    # tots els diàlegs, sencers, sense errors ni forats
    ev("for (const q of tdNpcTots()) { if (TD_NPCS[q].tard) td.npc.viu[q] = 1; td.npc.amis[q] = 150; }")
    for id in ev("Object.keys(TD_DIALEGS)"):
        r = ev("""id => { tdDialegObri(id); const D = TD_DIALEGS[id], bad = []; let maxim = 0;
          for (let i = 0; i < D.lin.length; i++) { tdlgSencera(); const [w, c, , re] = D.lin[i]; if (!TD_ESTACIO_ART[w].car[c]) bad.push(w + ':' + c); if (re && !D.qui.some(q => q !== w && TD_ESTACIO_ART[q].car[re])) bad.push('reac:' + re);
            const x = document.querySelector('.dl-txt'), k = document.querySelector('.dl-baix'); maxim = Math.max(maxim, k.offsetHeight); if (document.querySelector('.dl-ret').innerHTML.includes('@@')) bad.push('@@'); if (i < D.lin.length - 1) tdlgAvanca(); }
          if (D.canvi) { if (/calla/.test('') || document.querySelector('.dl-avis.on')) bad.push('abans'); tdlgAvanca(); if (!document.querySelector('.dl-avis.on') || !tdCanviFet(D.canvi)) bad.push('canvi'); }
          tdDialegTanca(); return [bad, maxim]; }""", id); ok(f"diàleg {id}", not r[0] and r[1] < 330, r)
    ok("el canvi es veu en altres escenes", ev("(tdNpcSvg('tofol', 'normal').length > tdNpcSvg('tofol', 'normal', undefined, 'peucs').length)"))
    ok("i si només l'ha vist l'altre, també", ev("(td.npc.vist = {}, [tdCanviFet('coll'), (tdShareOther = { data: { npc: { vist: { coll: 5 } } } }, tdCanviFet('coll')), tdCanviFet('peucs')])") == [False, True, False]); ev("tdShareOther = null")
    # el joc: totes les partides possibles
    ok("Set, amb poca amistat, sempre es pot guanyar; amb molta, només si comença ell", ev("""() => { const guanya = (n, meu, ll) => { if (meu) return [1, 2].some(q => n + q < 7 && guanya(n + q, false, ll)); const q = tdSetTorn(n, ll); if (q < 1 || q > 2 || n + q > 7) throw 1; return n + q >= 7 || guanya(n + q, true, ll); };
        return [guanya(0, true, false), guanya(0, false, false), guanya(0, true, true), guanya(0, false, true)]; }""") == [True, True, False, True])
    ev("td.npc.vist.set0 = 1; tdShipGo('sala1'); td.npc.amis.set = 150; tdDialegObri('set0'); clearInterval(tdlg.t); TD_JOCS.set.comenca()"); T = lambda: ev("(() => { for (let i = 0; i < 6 && tdlg.estat !== 'tria'; i++) tdlgAvanca(); return document.querySelector('.dl-ops').innerText; })()")
    t = T()
    while "Comença tu" not in t: pg.click(".dl-ops button >> nth=0"); t = T()
    pg.click(".dl-ops button >> nth=0"); T(); pg.click(".dl-ops button >> nth=0"); T(); vist = []
    for _ in range(4):
        n = T()
        if "altra" in n: break
        vist.append(n); B = pg.locator(".dl-ops button"); B.nth(B.count() - 1).click()
    ok("perdre, picar-se i guanyar", "He dit set" in ev("tdlg.text"), vist); pg.click(".dl-ops button >> text=Prou"); ev("tdlgSencera()"); pg.click("#td-dialeg", position={"x": 60, "y": 200}); ok("Prou: ix", ev("!tdlg")); ok("diàlegs i joc: cap error", not er, er)
