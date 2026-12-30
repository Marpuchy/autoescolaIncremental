# Les vinyetes de grup (js/td/comic-colla.js): només ixen els personatges desbloquejats, com a molt els que caben, i al cine els mateixos que quan es va llegir. Ús: python3 tools/proves/colla.py [carpeta]
from base import *
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
PREP = "async () => { await tdAct2Load(); tdDev.unlockAll(); setDevOpen(false); closeRoom(); tdFestes = () => []; tdComicCheck = () => {}; tdOpenShip('sala5'); $('ship-info').hidden = true; tdDev.carme(true); }"
# té: els desbloquejats; anats: els que se n'han anat
POSA = """([te, anats]) => { const N = td.npc, t = Date.now() - 9e6; for (const w of tdNpcTots()) { const h = te.includes(w) || anats.includes(w); if (h) { N.vist[TD_NPCS[w].trobat] = t; N.viu[w] = t; } else { delete N.vist[TD_NPCS[w].trobat]; delete N.viu[w]; }
  N.mis[w] = anats.includes(w) ? 30 : h ? 20 : 0; if (anats.includes(w)) N.dit['ido' + w] = t + 1000; else delete N.dit['ido' + w]; } td.comics = {}; tdSave(); }"""
# qui es dibuixa a cada vinyeta
QUI = """k => { const o = tdNpcSvg, b = tdBagaArt, R = []; let S; tdNpcSvg = (w, ...a) => { S.push(w); return o(w, ...a); }; try { TD_COMICS[k].panels.forEach(P => { S = []; P.draw(700, 460); S = [...new Set(S)]; R.push(S); }); } finally { tdNpcSvg = o; } return R; }"""
GRUPS = {"sopar": [3], "fitofol": [3, 6], "fifilo": [0, 1, 11, 12], "bagaix": [10], "bagabufanda": [3], "bagajersei": [9], "grancarme": None, "estacio2": [2, 3, 4, 5]}
CASOS = {"dos": (["tofol", "ona"], []), "quatre": (["tofol", "ona", "set", "filo"], []), "cinc": (["tofol", "ona", "set", "filo", "carme"], []), "despres": (["tofol", "ona", "carme", "baga"], ["set", "filo"])}
with sync_playwright() as p:
    for vw, vh in ((1440, 900), (390, 844)):
        b, pg, er, _ = open_page(p, vw, vh, mobile=vw < 500); ev = pg.evaluate; ev(PREP); pg.wait_for_timeout(700)
        for cas, (te, anats) in CASOS.items():
            ev(POSA, [te, anats])
            for k, L in GRUPS.items():
                if (k.startswith("baga") and cas != "despres") or (k == "fifilo" and cas == "despres") or (k == "grancarme" and "carme" not in te): continue
                R = ev(QUI, k); L = [len(R) - 1] if L is None else L; hi = {w for i in L for w in R[i]}
                ok(f"{vw} {cas} {k}: només els que té", hi <= set(te) | ({"filo"} if k in ("fifilo", "sopar") else set()), hi)
                ok(f"{vw} {cas} {k}: no en són massa", all(len(R[i]) <= 5 for i in L), R); ok(f"{vw} {cas} {k}: sempre els mateixos", R == ev(QUI, k))
                if len(te) >= 5 and k == "fitofol": ok(f"{vw} {cas} {k}: quatre, i Tòfol entre ells", len(R[3]) == 4 and "tofol" in R[3] and sorted(R[3]) == sorted(R[6]), R)
                if k == "estacio2": ok(f"{vw} {cas}: compten quatre", ev("() => new Set([0, 1, 2, 3].map(cfTorn)).size === 4 && [0, 1, 2, 3].every(cfTorn)"), ev("() => [0, 1, 2, 3].map(cfTorn)"))
                if len(sys.argv) > 1:
                    ev("k => { tdComicOpen(k); }", k); pg.wait_for_timeout(100)
                    for i in L:
                        if k == "estacio2" and i != L[-1]: continue
                        ev("i => { while (tdComic.n <= i) tdComicNext(); }", i); pg.wait_for_timeout(2600); pg.screenshot(path=f"{sys.argv[1]}/{vw}-{cas}-{k}-{i}.png")
                    ev("tdComicClose()"); ev("td.comics = {}"); pg.wait_for_timeout(50)
        # al cine: qui va arribar després de llegir-lo no hi ix, i qui se n'ha anat després, sí
        ev(POSA, [["tofol", "ona", "set", "filo", "carme"], []]); ev("() => { td.comics.fitofol = Date.now() - 5000; td.npc.viu.carme = Date.now() - 1000; td.npc.mis.set = 30; td.npc.dit.idoset = Date.now() - 1000; tdComicOpen('fitofol'); }")
        R = ev(QUI, "fitofol")[3]; ok(f"{vw}: al cine, com va ser", sorted(R) == ["filo", "ona", "set", "tofol"], R); ev("tdComicClose()")
        ok(f"{vw}: cap error", not er, er); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
