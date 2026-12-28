# El pas de les distraccions no es talla (08-bucle.js, tdbPas), i les dues llanternes separades (state.js). Ús: python3 tools/proves/pas.py
from base import *
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
with sync_playwright() as p:
    b, pg, er, _ = open_page(p, 1440, 860); ev = pg.evaluate
    ev("async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.planets(); setDevOpen(false); closeRoom(); tdFestes = () => []; for (const k in TD_COMICS) td.comics[k] = 1; for (const w of TD_WORLDS) td.worlds[w.id] = { best: 100, clears: 1 }; }")
    ev("""() => { window.obri = w => { if (tdb) tdStopBattle(); tdRoom = TD_WORLDS.find(x => x.id === w).mode; tdOpenBattle(w); tdb.god = true; tdb.demo = true; const ty = tdWorldTypes(tdb.world.base || tdb.world); for (let k = 0; k < 5; k++) { tdbSpawn(ty[k % ty.length], 60 + k * 60); const e = tdb.enemies.at(-1); e.hp = e.maxHp = 1e9; } };
      window.alt = async ms => { const E = [...tdb.enemies], M = E.map(() => [0, 0]), t = performance.now(); while (performance.now() - t < ms) { await new Promise(requestAnimationFrame); E.forEach((e, i) => { if (!e.el?.isConnected) return; const m = /translate\\(0 (-?[\\d.]+)\\)/.exec(e.el.getAttribute('transform')); M[i][0] = Math.max(M[i][0], m ? -m[1] : 0); M[i][1]++; }); } return M.map(m => m[0]); }; }""")
    for w, q in ((1, 0), (1, 3), (101, 3), (601, 0), (603, 3), (701, 0), (201, 0)):
        ev("([w, q]) => { obri(w); tdbQSet(q); TDB_Q.lock = true; }", [w, q]); a = ev("alt(2200)"); c = ev("alt(2200)"); ok(f"món {w}, qualitat {q}: caminen al principi i continuen", min(a) > 0.8 and min(c) > 0.8, (a, c))
    r = ev("async () => { obri(1); await alt(900); for (const e of tdb.enemies) e.stunT = 9; await alt(900); return Math.max(...await alt(500)); }"); ok("parades, quietes", r < 0.5, r)
    ev("tdStopBattle()")
    # les llanternes
    prova = """([inf, fo, w203, w703, sala]) => { const S = tdNewState(); S.artRoom = sala; const D = { informatic: { artifacts: inf, equipped: Object.keys(inf) }, forestal: { artifacts: fo, equipped: Object.keys(fo) } }; S.artifacts = D[sala].artifacts; S.equipped = D[sala].equipped; const al = sala === 'informatic' ? 'forestal' : 'informatic'; S.artBank = { [al]: D[al] }; if (w203) S.worlds[203] = { best: w203, clears: 0 }; if (w703) S.worlds[703] = { best: w703, clears: 0 };
      const K = localStorage.getItem(TD_SAVE_KEY); localStorage.setItem(TD_SAVE_KEY, JSON.stringify(S)); tdLoad(); tdSave(); tdLoad(); const g = b => (td.artRoom === b ? td : td.artBank[b] || { artifacts: {}, equipped: [] }); const R = [g('informatic').artifacts, g('informatic').equipped, g('forestal').artifacts]; K ? localStorage.setItem(TD_SAVE_KEY, K) : localStorage.removeItem(TD_SAVE_KEY); return R; }"""
    for n, a, vol in (("Marc, encara a la seua sala", [{"llanterna": 3}, {}, 60, 0, "informatic"], [{"llumrap": 3}, ["llumrap"], {}]), ("Marc, se n'havia anat a Forestal", [{"cafe": 2}, {"llanterna": 2}, 60, 0, "informatic"], [{"cafe": 2, "llumrap": 2}, ["cafe"], {}]),
                      ("Marc, el Rap no li havia donat res", [{"cafe": 2}, {}, 50, 0, "forestal"], [{"cafe": 2, "llumrap": 1}, ["cafe"], {}]), ("Alba, la de pescador", [{}, {"llanterna": 4}, 0, 80, "forestal"], [{}, [], {"llanterna": 4}]), ("algú sense cap", [{"cafe": 1}, {}, 20, 0, "informatic"], [{"cafe": 1}, ["cafe"], {}])):
        r = ev(prova, a); ok(f"llanternes: {n}", r == vol, r)
    ok("sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
