# El cine: còmics per planeta i personatge, criatures amb filtres, i l'última vegada vista. Ús: python3 tools/proves/cine.py [carpeta]
import sys
from base import *
D = sys.argv[1] if len(sys.argv) > 1 else None
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
with sync_playwright() as p:
    for vw, vh in ((1440, 860), (390, 844)):
        b, pg, er, _ = open_page(p, vw, vh); ev = pg.evaluate
        def foto(n):
            if D: pg.wait_for_timeout(300); ev("document.querySelectorAll('.toast').forEach(t => t.remove())"); pg.screenshot(path=f"{D}/{n}_{vw}.png")
        ev("async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.planets(); tdDev.evolved(); tdDev.uniques(); setDevOpen(false); for (const k in TD_COMICS) td.comics[k] = 1; tdOpenShip('cine'); tdCineOpen('comics'); }"); pg.wait_for_timeout(700)
        G = ev("[...document.querySelectorAll('.cine-grup')].map(d => d.dataset.cineg)"); ok(f"{vw}: els còmics, per planeta i personatge", G == ["terra", "abisme", "metropoli", "glacera", "forja", "estacio", "npc:tofol", "npc:ona", "npc:set", "npc:filo", "npc:baga", "npc:carme"], G)
        n = ev("document.querySelectorAll('.cine-film').length"); ok(f"{vw}: hi són tots", n == ev("tdComicKeys().length"), n); ok(f"{vw}: només el primer obert", ev("document.querySelectorAll('.cine-grup[open]').length") == 1); foto("comics")
        pg.click("[data-cineg='npc:ona'] summary"); pg.click("[data-cineg='npc:ona'] .cine-film"); pg.wait_for_timeout(300); ok(f"{vw}: s'obri el còmic triat", ev("TD_COMICS[tdComic?.pl]?.npc") == "ona"); ev("tdComicClose()")
        pg.click("[data-cinetab='criatures']"); pg.wait_for_timeout(300); foto("criatures"); T = ev("tdCineL.length"); ok(f"{vw}: criatures de tota mena", ev("new Set(tdCineL.map(m => m.sec)).size") == 4, T)
        for k, v, c in (("sec", "gemmes", "m.sec === 'gemmes'"), ("rar", "mh", "m.rar === 'mh'"), ("rar", "unica", "m.rar === 'unica'"), ("camp", "prg", "m.camp === 'prg'"), ("pl", "abisme", "m.where === 'abisme'")):
            pg.select_option(f"[data-cinef='{k}']", v); r = ev(f"[tdCineL.length, tdCineL.every(m => {c})]"); ok(f"{vw}: filtre {k}={v}", 0 < r[0] < T and r[1], r); pg.click("[data-cinef0]")
        e = ev("tdCineL.find(m => m.el).el"); pg.select_option("[data-cinef='el']", e); ok(f"{vw}: filtre de tipus", ev("e => tdCineL.length && tdCineL.every(m => m.el === e)", e)); pg.click("[data-cinef0]"); ok(f"{vw}: llevar filtres", ev("tdCineL.length") == T)
        pg.fill("[data-cinef='q']", "gratac"); ok(f"{vw}: buscar pel nom", 0 < ev("tdCineL.length") < 6 and ev("document.activeElement.dataset.cinef") == "q"); pg.click("[data-cinef0]")
        ev("() => { td.cine = {}; const a = tdCinePeces(); td.cine[tdCineClau(a[5])] = Date.now() - 3 * 864e5; td.cine[tdCineClau(a[9])] = Date.now(); window.__v = [a[9].name, a[5].name]; }"); pg.select_option("[data-cinef='ord']", "vist"); r = ev("[tdCineL.slice(0, 2).map(m => m.name), window.__v, [...document.querySelectorAll('.cine-film small')].slice(0, 2).map(s => s.textContent)]"); ok(f"{vw}: per l'última vegada vista", r[0] == r[1] and "hui" in r[2][0] and "3 dies" in r[2][1], r); foto("vist")
        for o in ("rar", "nom", "lloc"): pg.select_option("[data-cinef='ord']", o); ok(f"{vw}: orde {o}", ev("tdCineL.length") == T)
        ev("tdCineOpen('fusions')"); ok(f"{vw}: el cartell de fusions va al seu filtre", ev("tdCineTab === 'criatures' && tdCineL.every(m => m.sec === 'fusions')")); ev("tdCinePlay(0)"); pg.wait_for_timeout(1500); ok(f"{vw}: es projecta, i s'apunta quan", ev("!!document.getElementById('td-cine') && Object.keys(td.cine).length === 3 && JSON.stringify((tdSave(), tdLoad(), Object.keys(td.cine).length)) === '3'"))
        ok(f"{vw}: sense desplaçament de costat", ev("document.documentElement.scrollWidth <= innerWidth")); ok(f"{vw}: sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
