# L'armari d'aparença i els vestits: ixen a tots els espais, tapen el vestit posat, la bonificació no canvia i a l'iframe de Nadal també es veu. Ús: python3 tools/proves/aparenca.py
from base import *
import sys
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
with sync_playwright() as p:
    for vw, vh in ((1440, 900), (820, 1100), (390, 844)):
        b, pg, er, _ = open_page(p, vw, vh, mobile=vw < 500); ev = pg.evaluate
        ev("async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.suits(); tdDev.allArtifacts(); setDevOpen(false); closeRoom(); tdFestes = () => []; for (const k of tdComicKeys()) td.comics[k] = 1; for (const w of [606, 706]) td.worlds[w] = { best: 100, clears: 1 }; }")
        for m, posat, altre in (("informatic", "noel", "brot"), ("forestal", "reimag", "flora")):
            ev("([m, s]) => { td.look = {}; td.equipped = []; tdOpenLobby(m); tdSuitWear(s); tdLookTab = true; tdSpot('student'); }", [m, posat]); pg.wait_for_timeout(250)
            n = ev("tdEquipSlots().map(s => { document.querySelector(`#td-panel [data-eslot=\"${s.id}\"]`)?.click(); return document.querySelectorAll('[data-look^=\"pell|v:\"]').length; })"); ok(f"{vw}, {m}: els vestits, a tots els espais", all(x == 3 for x in n), n)
            ok(f"{vw}, {m}: bonificació igual i es veu l'altre", ev("""([a, b]) => { const B = tdSuitBonus('saber'), h = k => TD_SUIT_ART[k].hat.trim().slice(0, 70), v = k => tdStudentSvg(td.equipped).includes(h(k)), abans = v(a); document.querySelector(`[data-look="pell|v:${b}"]`).click(); return abans && !v(a) && v(b) && tdSuitOn() === a && tdSuitBonus('saber') === B; }""", [posat, altre]))
            ok(f"{vw}, {m}: una pell el tapa, i tornar a l'equip el torna", ev("""a => { const p = Object.keys(td.artifacts).find(i => tdArtSlot(i) === 'pell' && (tdBase(tdRoom) === 'forestal' ? TD_FROG_SKINS[i] : TD_ARTIFACTS[i].skin || TD_AXO_WEAR[i])); tdSetLook('pell', p); const x = tdLook()[1] === null && tdLook()[0].includes(p); tdSetLook('pell', ''); return x && tdLook()[1] === a; }""", posat))
            if m == "forestal": ok(f"{vw}: el del cap, en lloc del barret del vestit", ev("""() => { const h = TD_SUIT_ART.reimag.hat.trim().slice(0, 60), a = tdStudentSvg(td.equipped).includes(h); return ['banyes', 'gorrollana', 'cascrescat', 'cascflors'].filter(k => { tdSetLook('cap', k); const s = tdStudentSvg(td.equipped); tdSetLook('cap', ''); return s.includes(h) || !a; }); }""") == [])
            ok(f"{vw}, {m}: res es desborda", ev("document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll('.td-inv')].every(e => e.scrollWidth <= e.clientWidth + 1)"))
            if len(sys.argv) > 1: ev("b => { tdSetLook('pell', 'v:' + b); }", altre); pg.screenshot(path=f"{sys.argv[1]}/ap-{vw}-{m}.png")
            ev("tdClosePanel()")
        ok(f"{vw}: sense errors", not er, er[:3]); b.close()
    b, pg, er, U = open_page(p, 1200, 800); base = pg.url.split("?")[0].rsplit("/", 1)[0]
    pg.goto(base + '/tdnadal.html?ev=981&m=quantic&s=noel&l=%7B%22pell%22%3A%22v%3Abrot%22%7D'); pg.wait_for_timeout(2500)
    ok("Nadal: es veu l'aparença i la bonificació és del vestit posat", pg.evaluate("tdLook()[1] === 'brot' && tdSuitOn() === 'noel'")); ok("Nadal: sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
