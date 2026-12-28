# Les missions d'arribada dels personatges (js/td/missions.js) de principi a fi, amb els minijocs (jocs-estacio.js) jugats de veres i el de visita.
# Ús: python3 tools/proves/missions.py [carpeta de captures]
import sys
from base import *
D = sys.argv[1] if len(sys.argv) > 1 else None
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
def foto(pg, n):
    if D: pg.wait_for_timeout(250); pg.evaluate("document.querySelectorAll('.toast').forEach(t => t.remove())"); pg.screenshot(path=f"{D}/{n}.png")
PARLA = "q => { for (let i = 0; i < 80 && tdlg; i++) { if (tdlg.estat === 'tria') { const o = tdlg.ops[q]; tdlgTria(null); o[1](); } else tdlgAvanca(); } }"
with sync_playwright() as p:
    for qui, vw, vh in (("comu", 1440, 860), ("parella", 390, 844)):
        b, pg, er, _ = open_page(p, vw, vh); ev = pg.evaluate; mob = vw < 700
        ev("async q => { await tdAct2Load(); tdDev.unlockAll(); setDevOpen(false); for (const k in TD_COMICS) if (!/arriba/.test(k)) td.comics[k] = 1; localStorage.setItem(CLOUD_WHO_KEY, q); tdShareOther = { data: { glac6: true, metro6: true, abyss6: true } }; td.estacio = tdEstacioNet({ nota: 1, fetes: 4 }); for (const w in TD_NPCS) td.npc.vist[TD_NPCS[w].trobat] = 1; tdFestes = () => []; tdSave(); }", qui); pg.wait_for_timeout(400)
        # el sostre i el que falta
        ok(f"{qui}: sense la missió, l'amistat s'atura als 5 cors", ev("() => { for (const w in TD_NPCS) td.npc.amis[w] = 0; tdAmistatPuja('tofol', 999); return tdAmistat('tofol'); }") == 50)
        ok(f"{qui}: falta la sala, després un altre personatge, i després res", ev("() => { const r = [tdMissioFalta('tofol')]; td.estacio = tdEstacioNet({ nota: 1, fetes: 7 }); r.push(tdMissioFalta('tofol')); td.npc.amis.ona = 30; r.push(tdMissioFalta('tofol')); for (const w in TD_NPCS) td.npc.amis[w] = 50; tdSave(); return r; }") == ["peca", "ona", None])
        sala = {"tofol": "informatic", "ona": "abf", "set": "mti", "filo": "glf"}
        vis = lambda s: qui == "parella" and s in ("informatic", "mti")
        def entra(s):
            ev("s => { if (!$('ship').hidden) tdCloseShip(false); if (tdLobbyOpen()) tdCloseLobby(); tdOpenLobby(s); }", s); pg.wait_for_timeout(900)
            if vis(s): ok(f"{qui}: de visita a {s}", ev("tdViewingOf === 'marc'"))
        def parla(q=0):
            for _ in range(8):
                ev(PARLA, q); pg.wait_for_timeout(220)
                if not ev("!!tdlg"): return
        def final(w, n):
            pg.wait_for_function("!!tdComic", timeout=6000); ok(f"{qui}/{w}: el còmic", ev("tdComic.pl") == "arriba" + w)
            ev("(() => { for (let i = 0; i < 8; i++) tdComicNext(); tdComicClose(); })()"); pg.wait_for_timeout(900)
            r = ev("w => [tdViewingOf, !!td.npc.viu[w], td.npc.mis[w], tdShipRoom, !!document.querySelector(`#ship-scene [data-shipspot='npc:${w}']`), tdAmistat(w), !!td.comics['arriba' + w], !!JSON.parse(localStorage.getItem(TD_SAVE_KEY)).npc.viu[w]]", w)
            ok(f"{qui}/{w}: viu a la seua sala, guardat", r[:5] == [None, True, 10, f"sala{n}", True] and r[5] >= 55 and r[6] and r[7], r); foto(pg, f"casa_{w}_{vw}"); ok(f"{qui}/{w}: sense desplaçament", ev("document.documentElement.scrollWidth <= innerWidth"))
            pg.click(f"#ship-scene [data-shipspot='npc:{w}']" if not mob else f"#ship-actions [data-shipspot='npc:{w}']"); ok(f"{qui}/{w}: i s'hi parla", ev("!!tdlg")); ev("tdDialegTanca()")
            ok(f"{qui}/{w}: ja no és a l'altra sala", ev("w => !tdNpcPosat(w)", w))
        # Tòfol: escena, sac, escena, engranatges, còmic
        entra("informatic"); pg.click("[data-td='npc:tofol']"); ok(f"{qui}: comença la missió", ev("tdlg?.D.nom") == "La mudança d'un talp"); parla(0); pg.wait_for_timeout(250);
        ok(f"{qui}: a buscar el sac", ev("tdMissioBusca('tofol')") == "sac"); entra("forestal"); foto(pg, f"sac_{vw}"); pg.click("[data-td='obj:sac']"); pg.wait_for_timeout(200); ok(f"{qui}: agafat, i ja no hi és", ev("tdMissioBusca('tofol') === null && !document.querySelector(\"[data-td='obj:sac']\")"))
        entra("informatic"); pg.click("[data-td='npc:tofol']"); parla(); pg.wait_for_selector("#td-mini"); ok(f"{qui}: els engranatges", ev("tdMini.nom") == "engranatges"); pg.click("[data-mj='ix']"); ok(f"{qui}: es pot deixar i tornar", ev("!tdMini && tdMisPas('tofol')") == 4); pg.click("[data-td='npc:tofol']"); parla(); pg.wait_for_selector("#td-mini")
        for n in range(ev("TD_ENGR.length")):
            pg.wait_for_function(f"tdMini?.ronda === {n}"); sol = ev(f"TD_ENGR[{n}].sol")
            for i, s in enumerate(sol):
                for _ in range(8):
                    if ev(f"tdMini.S[{i}]") == s: break
                    pg.click(f"[data-eix='{i}'] circle >> nth=0", force=True)
            if n == 2: foto(pg, f"engranatges_{vw}")
            ok(f"{qui}: tauler {n + 1}, resolt tocant", ev("tdMini.feta"), ev("tdMini.S")); ok(f"{qui}: tauler {n + 1} cap", ev("$('td-mini').scrollHeight <= $('td-mini').clientHeight + 1 && $('td-mini').scrollWidth <= innerWidth"))
        final("tofol", 5)
        # Ona: escena, sonar, còmic
        entra("abf"); pg.click("[data-td='npc:ona']"); parla(1); pg.wait_for_selector("#td-mini")
        for n in range(2):
            pg.wait_for_function(f"tdMini?.ronda === {n}"); pg.wait_for_timeout(100); B = pg.locator("#td-mini svg").bounding_box(); k = B["width"] / 400
            pg.mouse.click(B["x"] + 200 * k, B["y"] + 200 * k); pg.wait_for_timeout(500); foto(pg, f"sonar_{n}_{vw}")
            for x, y in ev("tdMini.P.filter(q => q.bo).map(q => [q.x, q.y])"): pg.mouse.click(B["x"] + (x + 12) * k, B["y"] + (y - 9) * k); pg.wait_for_timeout(60)
            ok(f"{qui}: sonar {n + 1}", ev("tdMini.feta"))
            if n: foto(pg, f"boies_{vw}")
        final("ona", 3)
        # Set: escena, tres amagatalls, còmic
        entra("mti"); pg.click("[data-td='npc:set']"); parla(0); pg.wait_for_timeout(200); ok(f"{qui}: Set s'amaga i a la caixa no hi ha ningú", ev("!tdNpcPosat('set') && tdMissioBusca('set')") == "amaga1")
        for i, s in enumerate(("informatic", "abf", "glf")):
            entra(s); foto(pg, f"amaga{i + 1}_{vw}"); pg.click(f"[data-td='obj:amaga{i + 1}']"); parla(); pg.wait_for_timeout(120); ok(f"{qui}: amagatall {i + 1}", ev("tdMisPas('set')") == 3 + i, ev("tdMisPas('set')"))
        final("set", 1)
        # Filomena: escena, punt (amb un error), escena, còmic
        entra("glf"); pg.click("[data-td='npc:filo']"); parla(0); pg.wait_for_selector("#td-mini"); foto(pg, f"punt_{vw}")
        pg.click("[data-punt='ja']"); pg.click("[data-punt='D']"); pg.click("[data-punt='D']"); pg.click("[data-punt='D']"); ok(f"{qui}: un error torna dos punts arrere", ev("tdMini.estat().k") == 0)
        for n in range(3):
            pg.wait_for_function(f"tdMini?.ronda === {n}")
            for f in ev(f"TD_PUNT[{n}]"):
                if pg.locator("[data-punt='ja']").count(): pg.click("[data-punt='ja']")
                for c in f: pg.click(f"[data-punt='{c}']")
            if n == 2: foto(pg, f"punt3_{vw}")
            ok(f"{qui}: punt {n + 1}", ev("tdMini.feta"))
        pg.wait_for_function("!!tdlg", timeout=5000); parla(); final("filo", 3)
        ok(f"{qui}: amb la missió feta, l'amistat pot seguir", ev("(tdAmistatPuja('ona', 40), tdAmistat('ona'))") > 90); ok(f"{qui}: el menú de Set, amb el registre", ev("(tdXarra('set'), tdlgSencera(), tdlg.ops.map(o => o[0]).join())") == "Parlem,El registre,Juguem"); ev("tdDialegTanca()")
        ok(f"{qui}: al cine hi ha els quatre", ev("tdComicKeys().filter(k => /^arriba/.test(k) && td.comics[k]).length") == 4)
        # (amb file:// i add_init_script, Chromium a vegades buida el localStorage en recarregar, també en una pàgina buida: si passa, es torna a posar i es repetix)
        tot = ev("(localStorage.setItem('sentinella', '1'), Object.entries(localStorage))")
        for _ in range(8):
            pg.reload(); pg.wait_for_timeout(1500)
            if ev("localStorage.getItem('sentinella')"): break
            ev("T => T.forEach(([k, v]) => localStorage.setItem(k, v))", tot)
        ok(f"{qui}: en recarregar, tot igual", ev("Object.keys(TD_NPCS).every(w => td.npc.viu[w] && td.npc.mis[w] === 10) && !!td.comics.arribafilo"), ev("JSON.stringify([tdViewingOf, td.npc.viu, td.npc.mis, td.npc.amis, Object.keys(td.comics).filter(k => /arriba/.test(k)), td.estacio.nota])"))
        ok(f"{qui}: sense errors", not er, er[:3]); b.close()
    b, pg, er, _ = open_page(p, 800, 600)
    ok("tots els taulers tenen solució, i sense tocar res no giren", pg.evaluate("TD_ENGR.every(T => tdEngrGir(T, T.sol)?.at(-1) === T.gir && !tdEngrGir(T, T.sol.map(() => 0)).at(-1))")); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
