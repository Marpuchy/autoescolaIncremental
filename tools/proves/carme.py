# Carme, al taller de l'Estació, i les peces de metall (js/td/carme.js): on és, què diu, pagar, l'efecte a tots els planetes i els dos aspectes a l'armari. Ús: python3 tools/proves/carme.py [carpeta]
from base import *
import sys
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
PREP = "async () => { await tdAct2Load(); tdDev.unlockAll(); setDevOpen(false); closeRoom(); tdFestes = () => []; tdDev.carme(false); for (const k of tdComicKeys()) td.comics[k] = 1; tdOpenShip('sala5'); $('ship-info').hidden = true; }"
diu = "() => { let n = 0; while (tdlg && tdlg.estat !== 'tria' && n++ < 40) { tdlgAvanca(); } return tdlg ? tdlg.ops.map(o => o[0]) : null; }"
with sync_playwright() as p:
    for vw, vh in ((1440, 900), (820, 1100), (390, 844)):
        b, pg, er, _ = open_page(p, vw, vh, mobile=vw < 500); ev = pg.evaluate; ev(PREP); pg.wait_for_timeout(500)
        ok(f"{vw}: hi és, amb la farga apagada", ev("!!document.querySelector('#ship-scene [data-viu=carme]') && !tdCarmeFoc() && !tdSalaMoblada(4)"))
        ev("tdXarra('carme')"); t = ev("tdlg.D.lin.map(l => l[2]).join(' ')"); ok(f"{vw}: diu que li falta un ajudant", "ajudant" in t, t); ok(f"{vw}: i no obri res", ev(diu) is None and ev("!tdMetallPot() && !tdMetallFes('fusremoli')"))
        ev("() => { tdDev.carme(true); $('ship-info').hidden = true; tdXarra('carme'); }"); ok(f"{vw}: amb Tòfol, la farga encesa", ev("tdCarmeFoc() && TD_NPC_CASA.tofol[0] > 500 && document.querySelectorAll('#ship-scene [data-viu]').length === 2")); ok(f"{vw}: ho conta i es pot entrar", ev(diu) == ["Vejam-ho", "Més tard"])
        pg.click("[data-op='0']"); pg.wait_for_timeout(200); n = ev("document.querySelectorAll('[data-mt]').length"); ok(f"{vw}: ixen les dotze", n == 12, n)
        s = ev("td.saber")
        pg.click("[data-mt='fusremoli']"); pg.click("[data-mtno]"); ok(f"{vw}: es pot dir que no", ev("td.saber") == s and not ev("td.metall.fusremoli"))
        pg.click("[data-mt='fusremoli']"); pg.click("[data-mtfes='fusremoli']"); ok(f"{vw}: paga i és de metall", ev("td.saber") == s - ev("TD_METALL_PREU") and ev("td.metall.fusremoli > 0"))
        if len(sys.argv) > 1: pg.wait_for_timeout(2100); pg.screenshot(path=f"{sys.argv[1]}/carme-{vw}-colp.png")
        pg.wait_for_timeout(5000); ok(f"{vw}: no es paga dues vegades", ev("() => { const s = td.saber; return !tdMetallFes('fusremoli') && td.saber === s; }"))
        ok(f"{vw}: res es desborda", ev("document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll('.fus-card')].every(e => e.scrollWidth <= e.clientWidth + 1)"))
        pg.click("[data-mttorna]"); ok(f"{vw}: sense saber no es pot", ev("() => { td.saber = 10; tdMetallObri(); return !document.querySelector('[data-mt]') && !tdMetallFes('fuscosmos'); }"))
        # l'efecte, i l'armari
        ok(f"{vw}: el mateix a tots els planetes", ev("""() => { tdCloseShip?.(); tdOpenLobby('gli'); td.equipped = ['fusremoli']; const s = tdArtEfectes('fusremoli')[0][0], v = () => tdArtBonus(s); const a = v(), t = td.metall.fusremoli, lluny = TD_ARTIFACTS.fusremoli.de.every(q => tdArtHome(q) !== tdHerePlanet()); delete td.metall.fusremoli; const c = v(); td.metall.fusremoli = t; return lluny ? Math.abs(c - a * 0.75) < 1e-9 && a > 0 : a === c; }"""))
        ok(f"{vw}: a l'armari, els dos aspectes", ev("""() => { td.look = {}; const q = () => tdStudentSvg(td.equipped).replace(/-s\\d+|a\\d+-/g, '').length, m = q(); tdLookTab = true; tdEquipSlot = 'ma'; tdSpot('student'); const B = [...document.querySelectorAll('[data-look$="fusremoli"]')].map(b => b.dataset.look); document.querySelector('[data-look="ma|fusremoli"]').click(); const o = q(); document.querySelector('[data-look="ma|m:fusremoli"]').click(); return B.join() === 'ma|m:fusremoli,ma|fusremoli' && o < m && q() === m && tdArtBonus('x') === 0; }"""))
        if len(sys.argv) > 1: pg.screenshot(path=f"{sys.argv[1]}/carme-{vw}-armari.png")
        ev("tdClosePanel()")
        for sala, id in (("servidors", "lava"), ("hivernacle", "espasa")): # els records de la Forja
            ok(f"{vw}: a la nau, el record «{id}», i la seua fitxa", ev("""([r, id]) => { $('td-lobby').hidden || tdCloseLobby(); tdOpenShip(r); const n = !!document.querySelector(`#ship-scene [data-shipspot="memo:${id}"]`); tdShipSpot('memo:' + id); const t = $('ship-info').innerText, f = !$('ship-info').hidden && t.includes(SHIP_MEMOS[id].name) && !/undefined/.test(t); $('ship-info').hidden = true; const c = td.worlds[806], d = td.worlds[906]; delete td.worlds[806]; delete td.worlds[906]; tdShipGo(r); const s = !!document.querySelector(`#ship-scene [data-shipspot="memo:${id}"]`); td.worlds[806] = c; td.worlds[906] = d; return n && f && !s; }""", [sala, id]))
        ok(f"{vw}: sense errors", not er, er[:3])
        if vw == 1440:
            ok("es guarda i torna", ev("""() => { td.look = { informatic: { ma: 'm:fusremoli' } }; td.comics.forja2 = 5; td.metall.res = 1; td.metall.tunica = 1; const s = JSON.stringify(td); tdLoad(s); return td.look.informatic.ma === 'm:fusremoli' && Object.keys(td.metall).join() === 'fusremoli' && td.comics.forja2 === 5; }"""))
            ok("una de metall que no tens no es veu", ev("() => { td.metall = {}; return tdLook()[0].every(v => v !== 'm:fusremoli'); }"))
            ok("pell de metall amb una cosa al cap: sense el casc", ev("() => { const r = tdRoom; tdRoom = 'forestal'; const a = tdStudentSvg(['m:fusnacre']), b = tdStudentSvg(['m:fusnacre', 'm:fusbanyes']); tdRoom = r; return a.includes('class=\"mt-cap\"') && !b.includes('class=\"mt-cap\"'); }"))
        b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
