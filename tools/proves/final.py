# El final de l'Estació (js/td/final-estacio.js) i les seues dues Úniques (js/td/battle/27-uniques-estacio.js). Ús: python3 tools/proves/final.py [carpeta de captures]
import sys
from base import *
D = sys.argv[1] if len(sys.argv) > 1 else None
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x, flush=True); v or mal.append(n)
def foto(pg, n):
    if D: pg.evaluate("document.querySelectorAll('.toast').forEach(t => t.remove())"); pg.screenshot(path=f"{D}/{n}.png")
with sync_playwright() as p:
    for qui, id, vw, vh in (("comu", "falcosolar", 1440, 860), ("parella", "mantalba", 390, 844)):
        b, pg, er, _ = open_page(p, vw, vh); ev = pg.evaluate; N = f"{qui} {vw}"
        ev("""async q => { await tdAct2Load(); tdDev.unlockAll(); setDevOpen(false); for (const k in TD_COMICS) if (!/estacio[234]/.test(k)) td.comics[k] = 1; localStorage.setItem(CLOUD_WHO_KEY, q); tdShareOther = { data: { glac6: true } }; tdShareFetch = async () => tdShareOther.data;
          td.estacio = tdEstacioNet({ nota: 1, fetes: 6 }); td.estacio.niv[7] = { e: 2, falla: 0, ajuda: 0, llegida: 0 }; for (const w in TD_NPCS) td.npc.vist[TD_NPCS[w].trobat] = 1; td.saber = 9e6; for (const k of ['falcosolar', 'mantalba']) delete td.owned[k]; tdSave(); tdOpenShip('control'); tdPlanolOpen('p6'); }""", qui); pg.wait_for_timeout(900)
        pg.click("[data-nivell='munta']"); pg.wait_for_timeout(300); t = ev("document.querySelector('#ship-info .tde-text').innerText"); ok(f"{N}: amb la meua meitat, a esperar l'altra", "es farà de dia" in t and not ev("!!document.querySelector('[data-final]')"), t); foto(pg, f"espera_{vw}")
        ev("tdFinalVa()"); ok(f"{N}: i no comença sol", ev("!tdComic && !td.comics.estacio2"))
        ev("tdShareOther.data.estacio = { niv: { 7: { e: 3 } } }; tdFinalMira(); tdPlanolOpen('p6')"); pg.wait_for_timeout(200); ok(f"{N}: amb les dues, el botó", ev("!!document.querySelector('[data-final]')")); foto(pg, f"boto_{vw}"); ok(f"{N}: sense desplaçament", ev("document.documentElement.scrollWidth <= innerWidth"))
        pg.click("[data-final]"); pg.wait_for_timeout(300); ok(f"{N}: primer, la nit", ev("tdComic?.pl") == "estacio2"); ev("tdComicClose()"); pg.wait_for_timeout(200)
        ok(f"{N}: després, el dia", ev("tdComic?.pl") == "estacio3")
        # es talla a mitges: en tornar, seguix pel segon
        ev("(() => { tdComic.after = null; const T = tdComic; delete td.comics.estacio3; T.el.remove(); tdComic = null; tdShareOther.data = { glac6: true }; tdPlanolOpen('p6'); })()"); ok(f"{N}: si es talla, el botó seguix", ev("!!document.querySelector('[data-final]')")); pg.click("[data-final]"); pg.wait_for_timeout(200); ok(f"{N}: i va pel segon", ev("tdComic?.pl") == "estacio3")
        for k in ("estacio3", "estacio4"):
            ok(f"{N}: {k}", ev("tdComic?.pl") == k); [(ev("tdComicNext()"), pg.wait_for_timeout(60)) for _ in range(9)]; pg.wait_for_timeout(3200); foto(pg, f"{k}_{vw}"); ev("tdComicClose()"); pg.wait_for_timeout(500)
        ok(f"{N}: naix la seua Única, i només la seua", ev("k => !!td.owned[k] && !td.owned[k === 'falcosolar' ? 'mantalba' : 'falcosolar']", id))
        ok(f"{N}: la fitxa", ev("!!document.querySelector('#suit-dialog .uniq-card')")); foto(pg, f"fitxa_{vw}"); ev("document.querySelector('[data-suit=ok]')?.click()")
        r = ev("k => { const S = JSON.parse(localStorage.getItem(TD_SAVE_KEY)); tdLoad(); return [!!S.owned[k], !!td.comics.estacio2 && !!td.comics.estacio3 && !!td.comics.estacio4, Object.values(td.uniqTeam).some(L => L.includes(k)), tdFinalFet(), tdFinalPlanol() === null, td.npc.fets.some(f => f.k === 'dia')]; }", id); ok(f"{N}: tot guardat, i ja no hi torna", all(r), r)
        ev("tdCloseShip(false); tdRoom = tdA2Room(); tdOpenLobby(tdRoom)"); ok(f"{N}: al grimori, a les Úniques", ev("k => tdBookList('grimori', 'uniq').includes(k)", id)); ok(f"{N}: sense errors", not er, er[:3]); b.close()
    # es formen senceres, també quan es veuen menudes (mòbil i demostració)
    for vw, vh, url in ((390, 844, "index.html"), (420, 300, "tddemo.html?d=mantalba"), (420, 300, "tddemo.html?d=falcosolar")):
        b, pg, er, _ = open_page(p, vw, vh, url); ev = pg.evaluate
        if "demo" not in url: ev("""async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.uniques(); setDevOpen(false); closeRoom(); for (const k in TD_COMICS) td.comics[k] = 1; tdRoom = 'forestal'; tdOpenBattle(101); tdb.mana = 1e6; tdbPlace(1, 'mantalba'); }""")
        r0 = ev("(() => { const b = Object.values(tdb.towers)[0].svg.querySelector('.viu').getBBox(); return b.width * b.height; })()"); pg.wait_for_timeout(3600); r1 = ev("(() => { const b = Object.values(tdb.towers)[0].svg.querySelector('.viu').getBBox(); return b.width * b.height; })()"); ok(f"es forma sencera ({vw}, {url})", r1 > 25000 and r1 > r0 * 1.5, (r0, r1)); ok("  sense errors", not er, er[:3]); b.close()
    # el combat
    b, pg, er, _ = open_page(p); ev = pg.evaluate
    ev("""async () => { await tdAct2Load(); tdDev.unlockAll(); setDevOpen(false); for (const k in TD_COMICS) td.comics[k] = 1; for (const q of ['falcosolar', 'mantalba']) td.owned[q] = { level: 1, stars: 1, copies: 1 }; td.uniqTeam = { informatic: ['falcosolar', 'mantalba'] }; td.team = []; delete td.worlds[5]; tdRoom = 'informatic'; tdOpenBattle(5, true); tdb.speed = 0; tdb.mana = 1e6; tdb.god = true; tdbStartWave(); tdb.spawnQueue = []; for (const e of tdb.enemies) e.el.remove(); tdb.enemies = []; window.PAS = s => { for (let i = 0; i < s / 0.05; i++) tdbUpdate(0.05); }; window.BO = d => { const e = tdbSpawn('notificacio', d, false, tdb.paths[0]); e.hp = e.maxHp = 1e8; e.def = { ...e.def, speed: 0, weak: null, strong: null }; return e; };
      window.PROP = () => { const P = tdb.paths[0]; let m = [1e9]; tdb.world.slots.forEach((s, i) => { for (let d = 200; d < P.total - 200; d += 20) { const [x, y] = P.at(d), q = Math.hypot(x - s[0], y - s[1]); if (q < m[0]) m = [q, i, d]; } }); return m; }; }""")
    r = ev("() => { const [, s, d] = PROP(), a = BO(d), b2 = BO(d - 60); b2.hp = b2.maxHp = 2e8; tdbPlace(s, 'falcosolar'); const t = tdb.towers[s]; t.cd = 0; PAS(0.2); PAS(1.2); const x1 = 2e8 - b2.hp, x0 = 1e8 - a.hp; t.cd = 9; t.solar = 0; PAS(5); const ple = t.solar; t.cd = 0; const h = b2.hp; PAS(1); return [x1 > 0, x0, ple, +((h - b2.hp) / x1).toFixed(2)]; }"); ok("el Falcó va a la més forta, i esperant es carrega fins al doble", r[0] and r[1] == 0 and r[2] > 4.99 and r[3] > 1.7, r)
    r = ev("() => { for (const e of tdb.enemies) e.el.remove(); tdb.enemies = []; tdb.vols = []; for (const k in tdb.towers) tdbSell(tdb.towers[k]); const [, s, d] = PROP(), L = [d, d - 80, d - 200, d - 340, d - 700].map(BO); tdbPlace(s, 'mantalba'); tdb.towers[s].cd = 0; PAS(1.9); return [L.map(e => e.hp < 1e8), L[1].slowT > 0]; }"); ok("la Manta toca totes les que té davall, i les de lluny no", r[0] == [True, True, True, True, False] and r[1], r)
    r = ev("() => { const t = Object.values(tdb.towers)[0]; for (const e of tdb.enemies) e.el.remove(); tdb.enemies = []; tdb.vols = []; t.cd = 99; const P = tdb.paths[0], L = [100, P.total * 0.3, P.total * 0.6, P.total - 120].map(BO); TD_SPECIAL_FX.primerallum(t, TD_DEFENDERS.mantalba.special, L[0], 1); PAS(5); const m = L.every(e => e.hp < 1e8); tdbSell(t); tdb.vols = []; tdbPlace(3, 'falcosolar'); const f = Object.values(tdb.towers)[0]; f.cd = 99; for (const e of L) e.hp = 1e8; L[1].maxHp = L[1].hp = 3e8; TD_SPECIAL_FX.migdia(f, TD_DEFENDERS.falcosolar.special, L[0], 1); PAS(4); const n = L.filter((e, i) => e.hp < (i === 1 ? 3e8 : 1e8)).length; tdbSell(f); PAS(0.2); return [m, n, tdb.vols.length]; }"); ok("«Primera llum» recorre tot el camí i «Migdia» fa tres picats; retirar-la a mig vol no deixa res", r == [True, 3, 0], r)
    ok("combat sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
