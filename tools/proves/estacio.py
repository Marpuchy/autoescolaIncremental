# L'Estació: amagada a la web publicada (simulada, sense xarxa), còmic una sola vegada, plànol, cine i partida. Ús: python3 tools/proves/estacio.py
import os, re, json, mimetypes
from playwright.sync_api import sync_playwright
R = os.path.abspath(os.path.join(os.path.dirname(__file__), "../..")); HOST = re.search(r'CLOUD_PROD_HOST = "([^"]+)"', open(R + "/js/cloud.js").read()).group(1)
ok = lambda n, v, x="": print("bé " if v else "MAL", n, "" if v else x)
def web(ctx, demanats): # la web publicada, servida des del disc; la resta de la xarxa, tallada
    def f(r):
        u = r.request.url
        if HOST not in u: return r.abort()
        p = re.sub(r"[?#].*", "", u.split(HOST, 1)[1]).lstrip("/"); p = p.split("autoescolaIncremental/", 1)[-1] or "index.html"; demanats.append(p)
        if not os.path.isfile(R + "/" + p): return r.fulfill(status=404)
        r.fulfill(body=open(R + "/" + p, "rb").read(), content_type=mimetypes.guess_type(p)[0] or "text/plain")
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
    ok("web: el dibuix no es descarrega", not [x for x in D if "estacio-art" in x]); ok("web: el cine no l'ensenya", pg.evaluate("(tdCineOpen('comics'), !$('ship-info').textContent.includes('El missatge'))")); ok("web: cap error", not er, er); ctx.close()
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
        pg.wait_for_timeout(400); ok(f"{nom}: el plànol s'obri i cap", pg.evaluate("!!document.querySelector('.tde-planol') && $('ship-info').scrollHeight <= $('ship-info').clientHeight && document.documentElement.scrollWidth <= innerWidth"))
        pg.evaluate("tdShipSpot('missatges')"); pg.click("[data-missatge=abans]"); pg.wait_for_timeout(300); ok(f"{nom}: el missatge s'obri i cap", pg.evaluate("document.querySelectorAll('.tde-vin').length === 2 && document.querySelector('.tde-mis').scrollHeight <= document.querySelector('.tde-mis').clientHeight + 2 && $('ship-info').scrollHeight <= $('ship-info').clientHeight"))
        for n in range(8): pg.evaluate(f"td.estacio.fetes = {n}; tdPlanolOpen()"); T = [pg.evaluate("s => (tdPlanolTria(s), document.querySelector('.tde-text').textContent)", s) for s in ("p0", "p3", "p6", "tofol", "filo")]; ok(f"{nom}: {n} peces", all(T) and "undefined" not in "".join(T) and pg.evaluate("document.querySelectorAll('.tde-holo').length") == 7 - n, T)
        pg.evaluate("tdSave()"); pg.reload(); pg.wait_for_timeout(1500); ok(f"{nom}: les peces es guarden", pg.evaluate("td.estacio.fetes") == 7)
        ok(f"{nom}: partida trencada", pg.evaluate("['x', -3, 99, null].map(v => { const r = JSON.parse(localStorage.getItem(TD_SAVE_KEY)); r.estacio = { fetes: v }; td = tdNewState(); tdLoad(JSON.stringify(r)); return td.estacio.fetes; })") == [0, 0, 7, 0]); ok(f"{nom}: cap error", not er, er)
