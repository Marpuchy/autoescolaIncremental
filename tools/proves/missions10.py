# Les missions dels 10 cors (js/td/missions-2.js) de principi a fi, amb els minijocs (jocs-estacio-2.js) jugats de veres, les dues tries i el que canvia.
# Ús: python3 tools/proves/missions10.py [carpeta de captures]
import sys
from base import *
D = sys.argv[1] if len(sys.argv) > 1 else None
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
def foto(pg, n):
    if D: pg.wait_for_timeout(300); pg.evaluate("document.querySelectorAll('.toast').forEach(t => t.remove())"); pg.screenshot(path=f"{D}/{n}.png")
PARLA = "q => { for (let i = 0; i < 80 && tdlg; i++) { if (tdlg.estat === 'tria') { const o = tdlg.ops[q]; tdlgTria(null); o[1](); } else tdlgAvanca(); } }"
with sync_playwright() as p:
    for qui, vw, vh, t in (("comu", 1440, 860, 0), ("parella", 390, 844, 1)):
        b, pg, er, _ = open_page(p, vw, vh); ev = pg.evaluate; mob = vw < 700
        ev("async q => { await tdAct2Load(); tdDev.unlockAll(); tdDev.planets(); setDevOpen(false); for (const k in TD_COMICS) if (!/^gran/.test(k)) td.comics[k] = 1; localStorage.setItem(CLOUD_WHO_KEY, q); tdShareOther = { data: { glac6: true, metro6: true, abyss6: true } }; td.estacio = tdEstacioNet({ nota: 1, fetes: 7 }); for (const w in TD_NPCS) { td.npc.vist[TD_NPCS[w].trobat] = 1; td.npc.mis[w] = 10; td.npc.viu[w] = 1; } tdFestes = () => []; tdSave(); }", qui); pg.wait_for_timeout(400)
        ok(f"{qui}: sense la missió, l'amistat s'atura als 10 cors", ev("() => { tdAmistatPuja('tofol', 999); return tdAmistat('tofol'); }") == 100)
        ok(f"{qui}: el que falta, i cada cosa té frase", ev("() => { const r = [tdMissioFalta('tofol')]; for (const w in TD_NPCS) for (const q in TD_MISSIONS[w][1].cal) if (!TD_MISSIO_FALTA_2[w][q]) r.push(w + q); for (const w in TD_NPCS) td.npc.amis[w] = 100; r.push(tdMissioFalta('tofol')); tdSave(); return r; }") == ["filo", None])
        def nau(n):
            ev("n => { if (tdLobbyOpen()) tdCloseLobby(); $('ship-info').hidden = true; tdOpenShip(`sala${n}`); }", n); pg.wait_for_timeout(700)
        def toca(w): pg.click(f"#ship-{'actions' if mob else 'scene'} [data-shipspot='npc:{w}']"); pg.wait_for_timeout(150); w == "set" and ev("(() => { while (tdlg.estat !== 'tria') tdlgAvanca(); const o = tdlg.ops[0]; tdlgTria(null); o[1](); })()") # (el menú de Set: Parlem)
        def parla(q=0):
            for _ in range(8):
                ev(PARLA, q); pg.wait_for_timeout(250)
                if not ev("!!tdlg"): return
        def cap(n):
            r = ev("(() => { const m = $('td-mini'); return [m.scrollHeight - m.clientHeight, m.scrollWidth - innerWidth]; })()"); ok(f"{qui}: {n} cap a la pantalla", r[0] <= 1 and r[1] <= 0, r)
        def final(w):
            pg.wait_for_function("!!tdComic", timeout=9000); ok(f"{qui}/{w}: el còmic", ev("tdComic.pl") == "gran" + w); ev("(() => { for (let i = 0; i < 8; i++) tdComicNext(); tdComicClose(); })()"); pg.wait_for_timeout(400)
        def fet(w):
            r = ev("w => [td.npc.mis[w], tdAmistat(w), !!td.comics['gran' + w], JSON.parse(localStorage.getItem(TD_SAVE_KEY)).npc.mis[w], tdViewingOf]", w); ok(f"{qui}/{w}: feta i guardada", r[0] == 20 and r[1] > 100 and r[2] and r[3] == 20 and not r[4], r); foto(pg, f"casa10_{w}_{vw}"); ok(f"{qui}/{w}: sense desplaçament", ev("document.documentElement.scrollWidth <= innerWidth"))
        # Tòfol
        nau(5); toca("tofol"); ok(f"{qui}: comença", ev("tdlg?.D.nom") == "La roda del calaix"); parla(t); pg.wait_for_selector("#td-mini"); ok(f"{qui}: la tria es guarda", ev("td.npc.tria.rellotge") == t + 1)
        for n in range(2):
            pg.wait_for_function(f"tdMini?.ronda === {n}")
            for i, s in enumerate(ev(f"TD_RELL[{n}].sol")):
                for _ in range(8):
                    if ev(f"tdMini.S[{i}]") == s: break
                    pg.click(f"[data-eix='{i}'] circle >> nth=0", force=True)
            foto(pg, f"rell{n}_{vw}"); cap("el rellotge"); ok(f"{qui}: rellotge {n + 1}, resolt tocant", ev("tdMini.feta"), ev("tdMini.S"))
        final("tofol"); parla(); pg.wait_for_timeout(300); fet("tofol"); ok(f"{qui}: el rellotge és a la paret, {'parat' if t else 'en marxa'}", ev("(document.querySelectorAll('#ship-scene .ms-pendol').length)") == 1 - t)
        # Ona, amb Set
        nau(3); toca("ona"); parla(t); pg.wait_for_selector("#td-mini"); ok(f"{qui}: les caixes", ev("[tdMini.nom, td.npc.tria.caixa].join()") == f"caixes,{t + 1}")
        for n in range(2):
            pg.wait_for_function(f"tdMini?.nom === 'caixes' && tdMini.ronda === {n}"); pg.wait_for_timeout(100); B = pg.locator("#td-mini svg").bounding_box(); k = B["width"] / 400; pg.mouse.click(B["x"] + 200 * k, B["y"] + 200 * k); pg.wait_for_timeout(500); foto(pg, f"caixes{n}_{vw}")
            for x, y in ev("tdMini.P.filter(q => q.bo).map(q => [q.x, q.y])"): pg.mouse.click(B["x"] + (x + 9) * k, B["y"] + (y - 9) * k); pg.wait_for_timeout(60)
            ok(f"{qui}: caixes {n + 1}", ev("tdMini.feta")); foto(pg, f"caixesb{n}_{vw}"); cap("les caixes")
        for n in range(2):
            pg.wait_for_function(f"tdMini?.nom === 'papers' && tdMini.ronda === {n}", timeout=6000); foto(pg, f"papers{n}_{vw}"); cap("els papers")
            for l in range(ev("tdMini.S.length")):
                d = ev(f"tdMini.S.indexOf({l})")
                if d != l:
                    for q in (l, d): R = pg.locator("#td-mini svg").bounding_box(); C, F = ev(f"[TD_PAPERS[{n}].c, TD_PAPERS[{n}].f]"); s = R["width"] / 400; pg.mouse.click(R["x"] + (10 + 380 / C * (q % C + 0.5)) * s, R["y"] + (10 + 280 / F * (q // C + 0.5)) * s)
            ok(f"{qui}: paper {n + 1} sencer", ev("tdMini.feta"), ev("tdMini.S")); foto(pg, f"papersb{n}_{vw}")
        pg.wait_for_function("!!tdlg", timeout=5000); foto(pg, f"dos_{vw}"); parla(); final("ona"); fet("ona")
        # Set
        nau(1); toca("set"); parla(t); pg.wait_for_selector("#td-mini"); ok(f"{qui}: la seqüència", ev("tdMini.nom") == "sequencia"); foto(pg, f"seq_{vw}"); cap("la seqüència")
        pg.wait_for_function("!tdMini.estat().mostra", timeout=6000); pg.click(f"[data-fin='{ev('(tdMini.seq[0] + 1) % 6')}']"); ok(f"{qui}: si t'equivoques, la torna a ensenyar", ev("tdMini.estat().mostra")); 
        for n in range(3):
            pg.wait_for_function(f"tdMini?.ronda === {n}", timeout=8000)
            while not ev("tdMini.feta"):
                pg.wait_for_function("!tdMini.estat().mostra", timeout=12000); E = ev("tdMini.estat()")
                for i in range(E["n"]): pg.click(f"[data-fin='{ev('tdMini.seq')[i]}']")
            ok(f"{qui}: seqüència {n + 1}", True)
        final("set"); parla(t); pg.wait_for_timeout(300); parla(); ok(f"{qui}: la tria de Set", ev("td.npc.tria.nit84") == t + 1); fet("set")
        # Filomena, i els jerseis per les sales
        nau(7); toca("filo"); parla(0); pg.wait_for_selector("#td-mini"); foto(pg, f"jerseis_{vw}"); cap("els jerseis"); pg.click(f"[data-jersei='{ev('(tdMini.toca() + 1) % 8')}']")
        for _ in range(8): pg.click(f"[data-jersei='{ev('tdMini.toca()')}']")
        ok(f"{qui}: els huit jerseis", ev("tdMini.feta")); foto(pg, f"jerseisb_{vw}"); pg.wait_for_timeout(1900); parla()
        for i, s in enumerate(("informatic", "abi", "mti", "gli")):
            ok(f"{qui}: toca estendre a {s}", ev("tdMissioBusca('filo')") == f"estesa{i + 1}"); ev("s => { if (!$('ship').hidden) tdCloseShip(false); if (tdLobbyOpen()) tdCloseLobby(); tdOpenLobby(s); }", s); pg.wait_for_timeout(1000); foto(pg, f"estesa{i + 1}_{vw}"); pg.click(f"[data-td='obj:estesa{i + 1}']"); pg.wait_for_timeout(200)
        ok(f"{qui}: abans, el planeta no té cases", ev("!tdPobleTornat() && !tdCelAra().includes(tdCases)"))
        ev("() => { if (tdViewingOf) { cloudTdLeave(); } }"); nau(7); toca("filo"); parla(); final("filo"); pg.wait_for_timeout(300); fet("filo"); ok(f"{qui}: el poble ha tornat", ev("tdPobleTornat() && tdCelAra().includes(tdCases) && tdPobleAlPlanol().length > 100"))
        nau(3); foto(pg, f"poble_{vw}"); ev("tdPlanolOpen()"); foto(pg, f"planol_{vw}"); ev("$('ship-info').hidden = true")
        # el que queda
        ok(f"{qui}: ja pot passar dels 10 cors", ev("(tdAmistatPuja('ona', 999), tdAmistat('ona'))") == 150); ok(f"{qui}: al cine hi ha els quatre", ev("tdComicKeys().filter(k => /^gran/.test(k) && td.comics[k]).length") == 4)
        ok(f"{qui}: només diuen les frases de la seua tria", ev("t => ['tofol', 'ona', 'set'].every(w => { td.npc.dia.n = {}; td.npc.fets = []; const S = new Set(); for (let i = 0; i < 3000; i++) { td.npc.rec[w] = []; const F = tdXarraTria(w).F; if (F.tria) S.add(F.tria[1]); } return S.size === 1 && S.has(t + 1); })", t))
        ok(f"{qui}: en netejar la partida, les tries hi són", ev("JSON.stringify(tdNpcNet(JSON.parse(JSON.stringify(td.npc))).tria) === JSON.stringify(td.npc.tria)")); ok(f"{qui}: i els còmics es guarden", ev("(tdSave(), tdLoad(), Object.keys(td.comics).filter(k => /^gran/.test(k)).length)") == 4)
        ok(f"{qui}: l'altre ho veu encara que no ho haja fet", ev("() => { const s = JSON.parse(JSON.stringify(td.npc)), a = tdShareOther; tdShareOther = { data: { ...a.data, npc: s } }; td.npc.tria = {}; for (const w in TD_NPCS) td.npc.mis[w] = 10; const r = tdTria('rellotge') === s.tria.rellotge && !tdTriaMeua('rellotge') && tdPobleTornat() && !!tdCasaCanvis('tofol'); td.npc = s; tdShareOther = a; return r; }"))
        ok(f"{qui}: sense errors", not er, er[:3]); b.close()
    b, pg, er, _ = open_page(p, 800, 600)
    ok("els taulers del rellotge tenen solució", pg.evaluate("TD_RELL.every(T => tdEngrGir(T, T.sol)?.at(-1) === T.gir && T.peces.every((n, i) => T.sol.filter(x => x === i + 1).length <= n))"))
    ok("les cares de les missions existixen", pg.evaluate("async () => { await tdAct2Load(); const mal = [], mira = (w, c) => { if (!TD_ESTACIO_ART[w].car[c]) mal.push(w + c); }; const T = [[1, 1, 1], [2, 2, 2]]; for (const [a, b, c] of T) { td.npc.tria = { rellotge: a, caixa: b, nit84: c }; for (const w in TD_MISSIONS) for (const M of TD_MISSIONS[w]) for (const P of M.passos) { const L = typeof P.lin === 'function' ? P.lin() : P.lin || []; for (const l of L) { if (P.qui) { mira(l[0], l[1]); if (l[3]) mira(P.qui.find(q => q !== l[0]), l[3]); } else mira(w, l[0]); } for (const o of P.o || []) for (const l of tdXarraLin(w, o[2])) mira(w, l[1]); for (const t of [...(P.recorda || []), ...(P.abans ? [P.abans] : [])]) for (const l of tdXarraLin(w, t)) mira(w, l[1]); } } for (const w in TD_MISSIO_FALTA_2) for (const t of Object.values(TD_MISSIO_FALTA_2[w])) for (const l of tdXarraLin(w, t)) mira(w, l[1]); return mal.join(); }") == ""); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
