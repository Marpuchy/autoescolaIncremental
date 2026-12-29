# La Forja: el món 1 (el Calor, les criatures i els caps), les dues sales, les finestretes, les notes amagades, i que a la web no hi haja res. Ús: python3 tools/proves/forja.py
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
        for w, C in ((801, "parabola compcalent soldador portanot"), (901, "violeta mostracendra sarglava lliri")):
            r = ev("""([w, C]) => { const W = TD_WORLDS.find(o => o.id === w), mal = []; if (!$('ship').hidden) tdCloseShip(false); if (tdb) tdStopBattle(); delete td.worlds[w]; tdRoom = W.mode; td.team = C.slice(); td.equipped = []; for (const c of C) td.owned[c] = { copies: 1, level: 1, stars: 1 };
              const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]); W.slots.forEach((a, i) => W.slots.slice(i + 1).forEach(b => D(a, b) < 225 && mal.push('buits junts'))); if (W.paths.length !== 2) mal.push('entrades'); if (W.waves.flat().some(([t]) => tdBeastHome(t).planet !== 'forja' || tdBeastHome(t).mode !== W.mode)) mal.push('distraccions de fora: un altre món');
              tdOpenBattle(w); if (!tdb) return ['no obri']; tdb.god = true; tdb.mana = 1e6; tdb.wave = 5; W.slots.forEach((_, i) => { const c = C[(i + (i >> 2)) % 4]; if (!tdb.towers[i]) tdbPlace(i, c); });
              let calenta = 0, para = 0, obert = 0, fons = 0, crosta = 0; const fill = () => { while (tdb.enemies.filter(e => e.hp > 0).length < 12) { const T = [...new Set(W.waves.flat().map(o => o[0]))], t = T.find(q => TD_ENEMIES[q].boss && !tdb.enemies.some(e => e.type === q && e.hp > 0)) || T.find(q => !TD_ENEMIES[q].boss); tdbSpawn(t, 300 + Math.random() * 3000); } };
              for (let i = 0; i < 1600; i++) { fill(); tdbUpdate(0.05); for (const t of Object.values(tdb.towers)) { calenta += t.calR > 1; para += t.calPara > 0; obert += !!t.obertC; } for (const e of tdb.enemies) { fons += !!e.guarded && e.type === 'procesfons'; crosta += !!e.guarded && e.type === 'crostacendra'; if (!Number.isFinite(e.hp)) mal.push('vida'); } }
              tdbRender(); if (!calenta) mal.push('cap calenta'); if (!para) mal.push('cap descansa'); for (const c of C) if (!tdb.dmg[c]) mal.push('sense mal: ' + c); if (w === 901 && !(obert && crosta)) mal.push('lliri o crosta'); if (w === 801 && !fons) mal.push('segon pla'); if (!TDB_LLUMS[w]) mal.push('sense llum');
              tdStopBattle(); return [...new Set(mal)]; }""", [w, C.split()]); ok(f"{vw}, món {w}: dues entrades, el Calor, les criatures i els caps", not r, r)
            ok(f"{vw}, món {w}: al bestiari, només les de la sala", ev("w => { const W = TD_WORLDS.find(o => o.id === w); tdRoom = W.mode; const L = tdBookList('bestiary', 'forja'); return L.length === 3 && L.every(t => W.waves.flat().some(o => o[0] === t)); }", w))
            ok(f"{vw}, món {w}: res es desborda", ev("document.documentElement.scrollWidth <= innerWidth"))
        ok(f"{vw}: les notes es guarden", ev("() => { tdSave(); td.notes = {}; tdLoad(); return ['fji-lingot', 'fjf-regadora', 'vfo-test'].every(k => td.notes[k]); }")); ok(f"{vw}: sense errors", not er, er[:3]); b.close()
    b = p.chromium.launch(); ctx = b.new_context(viewport={"width": 1280, "height": 800}); D = []
    def f(r):
        u = r.request.url
        if HOST not in u: return r.abort()
        q = re.sub(r"[?#].*", "", u.split(HOST, 1)[1]).lstrip("/").split("autoescolaIncremental/", 1)[-1] or "index.html"; D.append(q)
        r.fulfill(body=open(R + "/" + q, "rb").read(), content_type=mimetypes.guess_type(q)[0] or "text/plain") if os.path.isfile(R + "/" + q) else r.fulfill(status=404)
    ctx.route("**/*", f); pg = ctx.new_page(); er = []; pg.on("pageerror", lambda e: er.append(str(e))); pg.goto(f"https://{HOST}/autoescolaIncremental/index.html"); pg.wait_for_timeout(1500); pg.click("text=Marc"); pg.wait_for_timeout(3000)
    ok("web: ni sala, ni planeta, ni món, ni criatures, ni notes, ni es descarrega el dibuix", pg.evaluate("cloudProd() && !TD_ROOMS.fji && !TD_A2_PLANETS.forja && !TD_NOTE_PLACES.fji && !TD_EGG['fji-lingot'] && !TD_DEFENDERS.parabola && !TD_ENEMIES.procesfons && !TD_ELEMENTS.magma && !TD_WORLDS.some(w => w.forja)") and not [x for x in D if "forja-art" in x]); ok("web: sense errors", not er, er); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
