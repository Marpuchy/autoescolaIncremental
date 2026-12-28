# Els encàrrecs (js/td/encarrecs.js) de principi a fi, amb els minijocs jugats de veres i el que canvia. Ús: python3 tools/proves/encarrecs.py [carpeta de captures]
import sys
from base import *
D = sys.argv[1] if len(sys.argv) > 1 else None
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
def foto(pg, n):
    if D: pg.wait_for_timeout(300); pg.evaluate("document.querySelectorAll('.toast').forEach(t => t.remove())"); pg.screenshot(path=f"{D}/{n}.png")
SALA = {"set": 1, "ona": 3, "tofol": 5, "filo": 3}
with sync_playwright() as p:
    for qui, vw, vh, t in (("marc", 1440, 860, 0), ("parella", 390, 844, 1)):
        b, pg, er, _ = open_page(p, vw, vh); ev = pg.evaluate; mob = vw < 700
        ev("async q => { await tdAct2Load(); tdDev.unlockAll(); tdDev.planets(); setDevOpen(false); for (const k in TD_COMICS) if (k !== 'sopar') td.comics[k] = 1; localStorage.setItem(CLOUD_WHO_KEY, q); cloudGet = () => Promise.reject(new Error('')); tdShareOther = { data: { glac6: true, metro6: true, abyss6: true }, at: Date.now() + 9e6 }; tdFestes = () => []; td.estacio = tdEstacioNet({ nota: 1, fetes: 7 }); for (const w in TD_NPCS) { td.npc.vist[TD_NPCS[w].trobat] = 1; td.npc.mis[w] = 20; td.npc.viu[w] = 1; td.npc.amis[w] = 50; } for (const id in TD_DIALEGS) td.npc.vist[id] = 1; tdSave(); }", qui); pg.wait_for_timeout(300)
        ok(f"{qui}: amb 5 cors, cap", ev("Object.keys(TD_ENCARRECS).every(id => !tdEncPot(id))")); K = ["sabata", "cactus", "coll", "jersei", "ulleres"] + (["flor"] if qui == "parella" else ["manual", "llum", "senyal"]) + ["sopar"]
        r = ev("() => { const r = []; for (let c = 6; c <= 12; c++) { for (const w in TD_NPCS) td.npc.amis[w] = c * 10; r.push(Object.keys(TD_ENCARRECS).filter(tdEncPot).length); } return r; }"); ok(f"{qui}: ixen de mica en mica, cada u als seus cors", r == ([1, 2, 3, 6, 6, 8, 9] if qui == "marc" else [1, 2, 3, 4, 4, 6, 7]), r)
        ok(f"{qui}: la flor, només per a Forestal", ev("tdEncPot('flor')") == (qui == "parella")); ok(f"{qui}: el manual, la llum i el senyal, només per a Informàtica", ev("['manual', 'llum', 'senyal'].map(tdEncPot).join()") == ("false,false,false" if qui == "parella" else "true,true,true"))
        def nau(w): ev("n => { if (tdLobbyOpen()) tdCloseLobby(); if (tdViewingOf) cloudTdLeave(); tdOpenShip(`sala${n}`); $('ship-info').hidden = true; }", SALA[w]); pg.wait_for_timeout(500)
        def parla():
            for _ in range(8):
                ev("q => { for (let i = 0; i < 80 && tdlg; i++) { if (tdlg.estat === 'tria') { const o = tdlg.ops[Math.min(q, tdlg.ops.length - 1)]; tdlgTria(null); o[1](); } else tdlgAvanca(); } }", t); pg.wait_for_timeout(200)
                if not ev("!!tdlg"): return
        def cap(n):
            r = ev("(() => { const m = $('td-mini'); return [m.scrollHeight - m.clientHeight, m.scrollWidth - innerWidth]; })()"); ok(f"{qui}: {n} cap a la pantalla", r[0] <= 1 and r[1] <= 0, r)
        def juga():
            nom = ev("tdMini.nom"); cap(nom)
            for n in range(ev("tdMini.G.rondes")):
                pg.wait_for_function(f"tdMini?.ronda === {n}", timeout=6000); pg.wait_for_timeout(80); caixa = lambda: pg.locator("#td-mini svg").first.bounding_box()
                if nom == "sabata":
                    B = caixa(); k = B["width"] / 400
                    for x, y in ev("tdMini.P.filter(q => q.bo).map(q => [q.x, q.y])"): pg.mouse.click(B["x"] + x * k, B["y"] + y * k)
                elif nom == "collet":
                    sol = ev("JSON.stringify(tdMini.S)") and [[2, 1, 0, 3, 0, 0, 0, 2], [2, 1, 0, 2, 0, 0, 1, 2, 0]][n]
                    for i, s in enumerate(sol):
                        for _ in range(8):
                            if ev(f"tdMini.S[{i}]") == s: break
                            pg.click(f"[data-eix='{i}'] circle >> nth=0", force=True)
                elif nom == "punt2":
                    for f in ev("tdMini.F"):
                        if pg.locator("[data-punt='ja']").count(): pg.click("[data-punt='ja']")
                        for c in f: pg.click(f"[data-punt='{c}']")
                elif nom == "enfocar":
                    for l in "ab": pg.locator(f"[data-lent='{l}']").fill(str(ev(f"tdMini.E.{l}") + 2))
                elif nom == "flor":
                    m = ev("Math.sqrt(document.querySelectorAll('[data-neu]').length)"); x, y = ev("tdMini.on"); altre = 0 if (x, y) != (0, 0) else 1; pg.click(f"[data-neu='{altre}']"); foto(pg, f"flor{n}_{vw}"); pg.click(f"[data-neu='{int(y * m + x)}']")
                elif nom == "manual":
                    N = ev("tdMini.M.L.length"); mal0 = list(range(N))[::-1]
                    for k in mal0: pg.click(f"[data-instr='{k}']")
                    pg.click("[data-prova]"); pg.wait_for_timeout(200 + 540 * N); ok(f"{qui}: manual {n + 1}, si va mal ho diu", "Set:" in ev("document.querySelector('.mj-diu').textContent") and not ev("tdMini.feta"))
                    for k in mal0: pg.click(f"[data-instr='{k}']")
                    for k in range(N): pg.click(f"[data-instr='{k}']")
                    foto(pg, f"manual{n}a_{vw}"); pg.click("[data-prova]"); pg.wait_for_function("tdMini.feta", timeout=6000)
                elif nom == "cables":
                    foto(pg, f"cables{n}a_{vw}")
                    for i in ev("tdMini.T.cami"):
                        while not ev("tdMini.feta") and ev(f"tdMini.gira[{i}]") != 0: pg.click(f"[data-cable='{i}'] rect", force=True)
                elif nom == "senyal":
                    foto(pg, f"senyal{n}a_{vw}")
                    for k in ev("Object.keys(tdMini.S.v)"): pg.locator(f"[data-ona='{k}']").fill(str(ev(f"tdMini.S.v.{k}") - 2))
                elif nom == "cuina":
                    bo = ev("tdMini.bo"); mala = next(k for k in ("mel", "pa") if k not in bo)
                    for k in (bo[0], bo[1], mala): pg.click(f"[data-cosa='{k}']")
                    ok(f"{qui}: cuina {n + 1}, diu quantes en van bé", "Dues" in ev("document.querySelector('.mj-diu').textContent")); pg.click(f"[data-cosa='{mala}']"); pg.click(f"[data-cosa='{bo[2]}']")
                ok(f"{qui}: {nom} {n + 1}", ev("tdMini.feta")); foto(pg, f"{nom}{n}_{vw}")
            pg.wait_for_function("!tdMini", timeout=6000); pg.wait_for_timeout(200)
        for id in K:
            ev("id => { for (const k in TD_ENCARRECS) td.npc.enc[k] = 90; delete td.npc.enc[id]; for (const w in TD_NPCS) td.npc.amis[w] = 120; td.npc.dia.n = {}; }", id); passos = 0
            while not ev(f"tdEncMeu('{id}')") and passos < 14:
                passos += 1; P = ev(f"(() => {{ const P = tdEncPas('{id}'); return {{ amb: P.amb, busca: P.busca || null, dema: !!tdEncDema('{id}', P) }}; }})()")
                if P["busca"]:
                    s = ev(f"TD_OBJECTES['{P['busca']}'].sala"); ev("s => { if (!$('ship').hidden) tdCloseShip(false); $('space').hidden = true; if (tdLobbyOpen()) tdCloseLobby(); tdOpenLobby(s); }", s); pg.wait_for_timeout(800); foto(pg, f"{P['busca']}_{vw}"); pg.click(f"[data-td='obj:{P['busca']}']"); pg.wait_for_timeout(200)
                    if ev("!!tdMini"): juga()
                    continue
                nau(P["amb"]); T = ev(f"tdTeCosa('{P['amb']}')")
                if P["dema"]:
                    ok(f"{qui}/{id}: fins demà no es pot, i no porta senyal", not T); ev(f"tdXarraVa('{P['amb']}')"); parla(); n0 = ev(f"tdEncN('{id}')"); ev(f"td.npc.dit.enc{id} -= 864e5; td.npc.dia.n = {{}}"); ok(f"{qui}/{id}: continua igual", n0 == ev(f"tdEncN('{id}')")); continue
                if not T: ok(f"{qui}/{id}: porta el senyal", False)
                ev(f"tdXarraVa('{P['amb']}')")
                for _ in range(6):
                    if ev("!!tdlg"):
                        if ev("!!tdlg.D.canvi"): ev("while (tdlg.i < tdlg.D.lin.length - 1) tdlgAvanca(); tdlgSencera(); tdlgAvanca()"); ok(f"{qui}/{id}: el canvi es veu a l'escena", ev("tdlg.fi && document.querySelector('.dl-avis.on') !== null")); foto(pg, f"{id}_canvi_{vw}")
                        parla()
                    elif ev("!!tdMini"): juga()
                    elif ev("!!tdComic"): ev("(() => { for (let i = 0; i < 8; i++) tdComicNext(); tdComicClose(); })()"); pg.wait_for_timeout(300)
                    else: break
            r = ev("id => [tdEncMeu(id), JSON.parse(localStorage.getItem(TD_SAVE_KEY)).npc.enc[id], Object.keys(TD_ENCARRECS[id].cor).every(w => tdAmistat(w) > 120)]", id); ok(f"{qui}/{id}: fet, guardat i amb amistat", r == [True, 90, True], [r, passos])
        ev("for (const k in TD_ENCARRECS) if (tdEncPot(k)) td.npc.enc[k] = 90")
        for w in SALA: nau(w); foto(pg, f"sala_{w}_{vw}"); ok(f"{qui}: {w}, sense desplaçament", ev("document.documentElement.scrollWidth <= innerWidth"))
        ok(f"{qui}: el jersei, del color triat", ev("tdNpcSvg('ona', 'normal').includes(tdTria('colorona') === 2 ? '#5f9a5a' : '#e8b83a')")); ok(f"{qui}: tots amb totes les cares, sense marques pendents", ev("Object.keys(TD_NPCS).every(w => Object.keys(TD_ESTACIO_ART[w].car).every(c => !/@@|undefined|NaN/.test(tdNpcSvg(w, c))))"))
        ok(f"{qui}: l'altre ho veu sense haver-ho fet", ev("() => { const s = td.npc.enc, a = tdShareOther; tdShareOther = { data: { npc: { enc: { ...s } } }, at: a.at }; td.npc.enc = {}; const r = tdEncFet('coll') && !tdEncMeu('coll') && tdEncCasa('ona').length > 100; td.npc.enc = s; tdShareOther = a; return r; }"))
        nau("filo"); ev("tdFestes = () => ['nadal']; tdXarraVa('filo')"); parla(); pg.wait_for_timeout(300); ok(f"{qui}: en festa, es torna a sopar" if t == 0 else f"{qui}: en festa, també es pot dir que no", ev("!!tdComic") == (t == 0)); ev("tdComic && tdComicClose()"); ok(f"{qui}: el registre els ensenya", ev("(tdRegistreOpen(), document.querySelectorAll('.tde-enct + .tde-llista .tde-fila').length)") == 10); foto(pg, f"registre_{vw}")
        ok(f"{qui}: en netejar la partida, hi són", ev("JSON.stringify(tdNpcNet(JSON.parse(JSON.stringify(td.npc))).enc) === JSON.stringify(td.npc.enc) && (tdSave(), tdLoad(), !!td.comics.sopar)")); ok(f"{qui}: sense errors", not er, er[:3]); b.close()
    b, pg, er, _ = open_page(p, 800, 600)
    ok("les cares existixen", pg.evaluate("async () => { await tdAct2Load(); const mal = [], mira = (w, c) => { if (!TD_ESTACIO_ART[w].car[c]) mal.push(w + c); }; for (const E of Object.values(TD_ENCARRECS)) for (const P of E.passos) { for (const l of P.lin || []) { if (P.qui) { mira(l[0], l[1]); if (l[3]) mira(P.qui.find(q => q !== l[0]), l[3]); } else mira(P.amb, l[0]); } for (const t of [...(P.o || []).map(o => o[2]), ...(P.espera || []), ...(P.recorda || []), ...(P.abans ? [P.abans] : [])]) for (const l of tdXarraLin(P.amb, t)) mira(P.amb, l[1]); } return mal.join(); }") == "", pg.evaluate("1")); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
