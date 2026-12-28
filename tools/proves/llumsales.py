# La llum de les sales (js/td/llum-sales.js): totes en tenen, no molesta per a tocar, es guarda i no es menja quadres. Ús: python3 tools/proves/llumsales.py
from base import *
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
FPS = "() => new Promise(r => { let n = 0; const t = performance.now(), f = () => { n++; performance.now() - t < 2500 ? requestAnimationFrame(f) : r(n / (performance.now() - t) * 1000); }; requestAnimationFrame(f); })"
with sync_playwright() as p:
    for vw, vh in ((1440, 860), (390, 844)):
        b, pg, er, _ = open_page(p, vw, vh, mobile=vw < 500); ev = pg.evaluate
        ev("async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.planets(); setDevOpen(false); closeRoom(); tdFestes = () => []; for (const k of tdComicKeys()) td.comics[k] = 1; for (const w of TD_WORLDS) td.worlds[w.id] = { best: 100, clears: 1 }; td.estacio = tdEstacioNet({ nota: 1, fetes: 7 }); }")
        S = ev("Object.keys(TD_ROOMS)"); ok(f"{vw}: cap sala sense llum", ev("[...Object.keys(TD_ROOMS), 'abisme', 'metropoli', 'glacera', 'control', 'servidors', 'hivernacle', 'trofeus', ...TD_ESTACIO.map((e, i) => 'sala' + (i + 1))].filter(k => k !== 'informatic' && !TD_SALES_LLUM[k])") == [])
        for k in ev("Object.keys(TD_SALES_LLUM)"):
            lob = k in S; q = "#td-lobby-scene" if lob else "#ship-scene"
            ev("([k, lob]) => { $('ship').hidden = true; tdCloseLobby(); lob ? tdOpenLobby(k) : tdOpenShip(k); }", [k, lob]); pg.wait_for_timeout(150)
            ev("document.querySelectorAll('#td-comic,#td-dialeg').forEach(e => e.remove())")
            r = ev("""q => { const s = document.querySelector(q), I = [...s.querySelectorAll('.ls-llum')], mal = []; if (!I.length || I.length > 2) mal.push('imatges ' + I.length);
              for (const h of s.querySelectorAll('.hub-hit')) { const b = h.getBoundingClientRect(), x = b.x + b.width / 2, y = b.y + b.height / 2; if (x < 0 || x > innerWidth || y < 0 || y > innerHeight) continue; const e = document.elementFromPoint(x, y); if (e?.closest('.ls-llum')) mal.push('tapa ' + h.getAttribute('aria-label')); }
              return mal; }""", q); ok(f"{vw}, {k}", not r, r)
        t = ev("() => { tdOpenLobby('forestal'); const a = performance.now(); for (let i = 0; i < 20; i++) tdSalaLlum('forestal', TD_FOREST_ART.layers); return (performance.now() - a) / 20; }"); ok(f"{vw}: guardada, tornar-la a posar no costa res ({t:.2f} ms)", t < 1)
        c = pg.context.new_cdp_session(pg); c.send("Emulation.setCPUThrottlingRate", {"rate": 4}); ev("tdOpenLobby('forestal')"); pg.wait_for_timeout(500); amb = ev(FPS); ev("() => { window.ll0 = TD_SALES_LLUM.forestal; delete TD_SALES_LLUM.forestal; tdRenderLobby(); }"); pg.wait_for_timeout(500); sense = ev(FPS); ev("TD_SALES_LLUM.forestal = ll0"); ok(f"{vw}: quadres per segon amb la CPU a un quart, {amb:.0f} (sense la llum, {sense:.0f})", amb > sense * 0.85)
        ok(f"{vw}: sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
