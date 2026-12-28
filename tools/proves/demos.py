# La demostració del grimori (tddemo.html): que cada criatura hi tinga el dibuix i el codi. Ús: python3 tools/proves/demos.py
from base import *
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
with sync_playwright() as p:
    b, pg, er, _ = open_page(p, 700, 500, "tddemo.html?d=falcosolar"); ev = pg.evaluate
    ok("totes tenen dibuix", not (L := ev("Object.keys(TD_DEFENDERS).filter(id => !TD_ART[id]?.svg && !TD_ART[id])")), L)
    ok("totes les Úniques tenen el seu tir", not (L := ev("Object.keys(TD_DEFENDERS).filter(id => TD_DEFENDERS[id].uqShot && !TDB_UQ_SHOT[TD_DEFENDERS[id].uqShot])")), L)
    b.close()
    for id in ("falcosolar", "mantalba", "granreina", "tioreis", "sumador"):
        b, pg, er, _ = open_page(p, 700, 500, f"tddemo.html?d={id}"); ev = pg.evaluate
        ev("() => { window.nh = 0; const f = tdbHit; tdbHit = function () { nh++; return f.apply(this, arguments); }; }")
        for i in range(8): pg.wait_for_timeout(800); id in ("falcosolar", "mantalba") and pg.screenshot(path=f"/tmp/dm_{id}_{i}.png")
        ok(f"{id}: arranca i pega", ev("!!tdb && nh > 0"), ev("nh")); ok(f"{id}: sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
