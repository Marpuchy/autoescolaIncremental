# La llum dels mons (js/td/battle/29-llum.js). Ús: python3 tools/proves/llum.py
from base import *
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
with sync_playwright() as p:
    for vw, vh in ((1440, 860), (390, 844)):
        b, pg, er, _ = open_page(p, vw, vh); ev = pg.evaluate
        ev("async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.allCreatures(1); tdDev.planets(); setDevOpen(false); closeRoom(); tdFestes = () => []; for (const w of TD_WORLDS) td.worlds[w.id] = { best: 100, clears: 1 }; window.obri = w => { if (tdb) tdStopBattle(); const W = TD_WORLDS.find(x => x.id === w); tdRoom = W.mode; tdb = tdbNou(W, { idle: false, lives: 20, mana: 1e6 }); tdbBuildView(); tdb.last = performance.now(); tdbShow(); }; window.nn = () => document.querySelectorAll('.tdb-ll').length; window.pix = () => { const c = document.querySelector('canvas.tdb-ll'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let s = 0; for (let i = 3; i < d.length; i += 4) s += d[i]; return s; }; }")
        for w in ev("Object.keys(TDB_LLUMS).map(Number)"):
            ev("w => obri(w)", w); pg.wait_for_timeout(300); ok(f"{vw}, món {w}: la capa, i no molesten per a tocar", ev("nn() === 1 && [...document.querySelectorAll('.tdb-ll')].every(e => getComputedStyle(e).pointerEvents === 'none')"))
            a = ev("pix()"); ev("(() => { [0, 2, 5].forEach((s, i) => { const D = tdDeck(tdb.world.mode); D[i] && tdbPlace(s, D[i]); }); tdbLlum.mira(); })()"); ok(f"{vw}, món {w}: en posar una criatura, la llum canvia", a > 0 and ev("pix()") != a, a)
            ev("tdbBuildView(); tdbBuildView()"); ok(f"{vw}, món {w}: en tornar a pintar no s'acumulen", ev("nn()") == 1)
        ev("(() => { const w = TD_WORLDS.find(w => !TDB_LLUMS[w.id] && !w.soon && !w.event && !w.secret); w && obri(w.id); return !!w; })()") and ok(f"{vw}: un món sense fitxa es queda com estava", ev("nn()") == 0)
        ok(f"{vw}: sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
