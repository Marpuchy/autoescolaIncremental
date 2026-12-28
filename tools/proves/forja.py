# La Forja: les dues sales, les finestretes sense criatures, les notes amagades, i que a la web no hi haja res. Ús: python3 tools/proves/forja.py
import os, re, mimetypes
from base import *
R = os.path.abspath(os.path.join(os.path.dirname(__file__), "../..")); HOST = re.search(r'CLOUD_PROD_HOST = "([^"]+)"', open(R + "/js/cloud.js").read()).group(1)
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
with sync_playwright() as p:
    for vw, vh in ((1440, 860), (820, 1100), (390, 844)):
        b, pg, er, _ = open_page(p, vw, vh, mobile=vw < 500); ev = pg.evaluate
        ev("async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.planets(); setDevOpen(false); closeRoom(); tdFestes = () => []; for (const k of tdComicKeys()) td.comics[k] = 1; td.notes = {}; }")
        for m in ("fji", "fjf"):
            ev("m => tdOpenLobby(m)", m); pg.wait_for_timeout(400)
            ok(f"{vw}, {m}: tots els punts, amb títol", ev("[...document.querySelectorAll('#td-lobby-scene .hub-hit')].map(e => e.dataset.td + (e.getAttribute('aria-label') === 'undefined' ? '!' : '')).sort().join()") == "bestiary,exit,gacha,grimori,mail,student,study,upgrades,worlds")
            for s in ("grimori", "gacha", "worlds", "upgrades", "bestiary", "study", "student", "mail"):
                r = ev("s => { try { tdSpot(s); const e = document.getElementById('td-panel') || document.body, u = /undefined|NaN/.test(e.innerText); tdClosePanel(); return u ? 'text' : ''; } catch (x) { return String(x); } }", s); ok(f"{vw}, {m}: finestreta {s}", not r, r)
            r = ev("""m => { const svg = document.querySelector('#td-lobby-scene svg'), M = svg.getScreenCTM(), mal = []; for (const e of TD_EGGS.filter(e => e.at === m)) { const x = M.a * e.x + M.e, y = M.d * e.y + M.f; if (tdEggAt(svg, x, y, true) !== e.id) mal.push(e.id); tdEggFind(e.id); if (!td.notes[e.id] || document.getElementById('notes-dialog').hidden) mal.push('nota ' + e.id); if (e.id.endsWith(TD_EGGS.filter(q => q.at === m)[2].id) && !document.getElementById('notes-dialog').innerText.includes(TD_NOTE_PLACES[m].who)) mal.push('firma'); tdNotesClose(); } return mal; }""", m); ok(f"{vw}, {m}: les tres notes es troben, i torna la firma", not r, r)
        ev("$('td-lobby').hidden || tdCloseLobby(); tdOpenShip('forja')"); pg.wait_for_timeout(500); ok(f"{vw}: el vestíbul s'obri", ev("tdShipRoom") == "forja" and ev("[...document.querySelectorAll('#ship-scene .hub-hit')].map(e => e.dataset.shipspot).sort().join()") == "go:control,sala:fjf,sala:fji")
        r = ev("""() => { const svg = document.querySelector('#ship-scene svg'), M = svg.getScreenCTM(), mal = [], E = TD_EGGS.filter(e => e.at === 'forja'); for (const e of E) { if (tdEggAt(svg, M.a * e.x + M.e, M.d * e.y + M.f, true) !== e.id) mal.push(e.id); tdEggFind(e.id); if (!td.notes[e.id] || document.getElementById('notes-dialog').hidden) mal.push('nota ' + e.id); if (e === E.at(-1) && !document.getElementById('notes-dialog').innerText.includes('Brau i Alma')) mal.push('firma'); tdNotesClose(); } return E.length === 3 ? mal : ['quantes ' + E.length]; }"""); ok(f"{vw}: les tres notes del vestíbul, i la firma", not r, r)
        for m in ("fji", "fjf"):
            ev("m => tdShipSpot('sala:' + m)", m); pg.wait_for_timeout(300); ok(f"{vw}: la porta porta a {m}, i eixir torna al vestíbul", ev("m => { const a = tdRoom === m && !$('td-lobby').hidden; tdSpot('exit'); return a; }", m)); pg.wait_for_timeout(300); ok(f"{vw}: de {m}, al vestíbul", ev("!$('ship').hidden && tdShipRoom === 'forja'"), ev("tdShipRoom"))
        ok(f"{vw}: els botons del mòbil tenen nom", ev("$('ship-actions').innerText").count("undefined") == 0); ok(f"{vw}: res es desborda", ev("document.documentElement.scrollWidth <= innerWidth"))
        ev("tdSave()"); pg.reload(); pg.wait_for_timeout(1500); ok(f"{vw}: les notes es guarden", pg.wait_for_function("['fji-lingot','fjf-regadora'].every(k => td.notes?.[k])", timeout=9000)); ok(f"{vw}: sense errors", not er, er[:3]); b.close()
    b = p.chromium.launch(); ctx = b.new_context(viewport={"width": 1280, "height": 800}); D = []
    def f(r):
        u = r.request.url
        if HOST not in u: return r.abort()
        q = re.sub(r"[?#].*", "", u.split(HOST, 1)[1]).lstrip("/").split("autoescolaIncremental/", 1)[-1] or "index.html"; D.append(q)
        r.fulfill(body=open(R + "/" + q, "rb").read(), content_type=mimetypes.guess_type(q)[0] or "text/plain") if os.path.isfile(R + "/" + q) else r.fulfill(status=404)
    ctx.route("**/*", f); pg = ctx.new_page(); er = []; pg.on("pageerror", lambda e: er.append(str(e))); pg.goto(f"https://{HOST}/autoescolaIncremental/index.html"); pg.wait_for_timeout(1500); pg.click("text=Marc"); pg.wait_for_timeout(3000)
    ok("web: ni sala, ni planeta, ni notes, ni es descarrega el dibuix", pg.evaluate("cloudProd() && !TD_ROOMS.fji && !TD_A2_PLANETS.forja && !TD_NOTE_PLACES.fji && !TD_EGG['fji-lingot']") and not [x for x in D if "forja-art" in x]); ok("web: sense errors", not er, er); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
