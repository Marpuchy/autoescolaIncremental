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
        # es presenta, i les tres missions senceres
        ev("tdDev.carme(true)"); pg.wait_for_timeout(700); ok(f"{vw}: amb Tòfol, la farga encesa", ev("tdCarmeFoc() && TD_NPC_CASA.tofol[0] > 500 && document.querySelectorAll('#ship-scene [data-viu]').length === 2"))
        ev("tdXarra('carme')"); ev(diu); ok(f"{vw}: es presenta, i encara no blinda", ev("tdNpcConegut('carme') && tdCor('carme') === 1 && !tdMetallPot()"))
        ev("() => { for (const k in TD_DIALEGS) td.npc.vist[k] ||= 1; for (const k in TD_ENCARRECS) td.npc.enc[k] = 90; td.npc.amis.carme = 200; tdSave(); }")
        for m in range(3):
            ev("m => { td.npc.amis.carme = Math.max(td.npc.amis.carme, (m + 1) * 50); }", m); ok(f"{vw}: el sostre és als {(m + 1) * 5} cors", ev("tdAmisSostre('carme')") == (m + 1) * 50 and not ev("tdMissioFalta('carme')"), ev("tdMissioFalta('carme')"))
            for pas in range(40):
                if ev("tdMisFetes('carme')") > m: break
                if ev("!!tdMini"):
                    n = ev("tdMini.nom"); ev("""async () => { const J0 = tdMini; for (let i = 0; i < 5000 && tdMini === J0; i++) { if (!J0.feta) { if (J0.colp) { if (Math.abs(J0.fase() - 1) < 0.05) { J0.colp(); } } else { const r = [...J0.cos.querySelectorAll('[data-ona]:not(:disabled)')]; for (const q of r) { q.value = J0.vol[+q.dataset.ona]; q.dispatchEvent(new Event('input', { bubbles: true })); } r[0]?.dispatchEvent(new Event('change', { bubbles: true })); } } await new Promise(r => setTimeout(r, 25)); } }""")
                    ok(f"{vw}: el joc «{n}» es pot guanyar", not ev("!!tdMini"))
                elif ev("!!tdComic"): ev("() => { for (let i = 0; i < 12; i++) tdComicNext(); tdComicClose(); }")
                elif ev("!!tdlg"):
                    o = ev(diu)
                    if o: ev("m => { const b = document.querySelectorAll('#td-dialeg [data-op]'); b[m === 1 && tdlg.ops[1][0] !== 'Blindar una peça' ? b.length - 1 : 0].click(); }", m); ev(diu)
                else:
                    k = ev("tdMissioBusca('carme')")
                    if k: ev("k => { const O = TD_OBJECTES[k]; tdOpenShip(O.sala); $('ship-info').hidden = true; }", k); pg.wait_for_timeout(250); ok(f"{vw}: el tros «{k}» es veu i es toca", ev("k => { const r = document.querySelector(`#ship-scene [data-shipspot=\"obj:${k}\"]`); if (!r) return false; tdShipSpot('obj:' + k); return tdMissioBusca('carme') !== k; }", k))
                    else: ev("() => { tdOpenShip('sala5'); $('ship-info').hidden = true; tdXarra('carme'); const p = document.querySelector('#td-dialeg [data-op]'); }")
                pg.wait_for_timeout(130)
                if ev("!!tdlg && tdlg.ops?.[1]?.[0] === 'Blindar una peça'"): ev("document.querySelectorAll('#td-dialeg [data-op]')[0].click()"); pg.wait_for_timeout(80)
            ev("() => { while (tdlg) tdDialegTanca(); tdOpenShip('sala5'); $('ship-info').hidden = true; }"); pg.wait_for_timeout(300)
            ok(f"{vw}: missió {m + 1}, feta", ev("tdMisFetes('carme')") == m + 1, ev("td.npc.mis.carme")); ok(f"{vw}: i es veu a la sala", ev("m => m === 0 ? tdMetallPot() && document.querySelectorAll('#ship-scene .npc-sala').length === 0 : !!document.querySelector('#ship-scene .cr-hora')", m))
            if len(sys.argv) > 1: pg.screenshot(path=f"{sys.argv[1]}/carme-{vw}-m{m + 1}.png")
        ok(f"{vw}: la tria de la campana", ev("tdTria('campana')") == 2); ok(f"{vw}: a la campana es pot tocar", ev("() => { tdShipSpot('campana'); return document.querySelector('.cr-toc').classList.contains('on'); }"))
        # escenes, encàrrecs i xarrades
        ok(f"{vw}: totes les cares existixen", ev("""() => { const C = new Set(TD_CARME_CARES), mal = []; const mira = L => { for (const l of L) { if (l[0] === 'carme' && !C.has(l[1])) mal.push(l[1]); if (l[0] !== 'carme' && TD_ESTACIO_ART[l[0]] && !TD_ESTACIO_ART[l[0]].car[l[1]] && l[1] !== 'curiosa') mal.push(l[0] + l[1]); if (l[3]) { const q = l[3]; } } }; for (const D of Object.values(TD_DIALEGS)) if (D.qui.includes('carme')) mira(D.lin); for (const M of TD_MISSIONS.carme) for (const P of M.passos) if (P.lin) mira(P.qui ? P.lin : P.lin.map(l => ['carme', ...l])); const X = TD_XARRA.carme, T = [...X.normal, ...X.prou, ...[X.festa, X.fet, X.altre].flatMap(o => Object.values(o).flat())]; for (const F of T) { mira(tdXarraLin('carme', F.t)); for (const o of F.o || []) mira(tdXarraLin('carme', o[2])); } return mal; }""") == [], "")
        for e in ("ratlla", "malla"):
            r = ev("""async e => { const N = td.npc, E = TD_ENCARRECS[e]; N.viu.baga = N.vist.baga0 = 1; N.amis.baga = N.amis.carme = N.amis.tofol = 150; N.mis.baga = 30; N.mis.tofol = 30; delete N.enc[e]; let n = 0; while (!tdEncMeu(e) && n++ < 12) { const P = tdEncPas(e); if (!P) return 'no pot ' + tdEncN(e); N.dit['enc' + e] = 1; tdOpenShip(P.amb === 'baga' ? 'sala3' : 'sala5'); $('ship-info').hidden = true; if (!tdEncFes(P.amb, e)) return 'no fa ' + n; let k = 0; while (tdlg && k++ < 60) { if (tdlg.estat === 'tria') document.querySelector('#td-dialeg [data-op]').click(); else tdlgAvanca(); } await new Promise(r => setTimeout(r, 120)); while (tdlg) tdDialegTanca(); } return tdEncMeu(e); }""", e); ok(f"{vw}: l'encàrrec «{e}»", r is True, r)
        for d in ("carmetofol", "carmeona", "carmebaga", "carmeset", "carmefilo"):
            r = ev("""async d => { const D = TD_DIALEGS[d]; delete td.npc.vist[d]; for (const q of D.qui) { td.npc.viu[q] ||= 1; td.npc.vist[TD_NPCS[q].trobat] ||= 1; td.npc.amis[q] = 150; } tdOpenShip('sala' + ({ ona: 3, baga: 3, set: 1, filo: 3 }[D.qui[0]] || 5)); $('ship-info').hidden = true; tdDialegObri(d); if (!tdlg) return 'no obri'; const n = Object.keys(tdlg.viu).length; if (D.qui[0] !== 'filo' && n < 2) { const v = Object.keys(tdlg.viu).join(); tdDialegTanca(); return 'nomes ' + v; } let k = 0; while (tdlg && k++ < 60) tdlgAvanca(); return tdDialegVist(d); }""", d); ok(f"{vw}: l'escena «{d}»", r is True, r)
        ev("() => { tdOpenShip('sala5'); $('ship-info').hidden = true; tdDev.fusions(true); tdMetallObri(); }"); pg.wait_for_timeout(200)
        n = ev("document.querySelectorAll('[data-mt]').length"); ok(f"{vw}: ixen les dotze", n == 12, n)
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
