# Baga (js/td/baga.js): l'arribada, les tres missions amb els minijocs jugats de veres, com parla i el que queda després.
# Ús: python3 tools/proves/baga.py [carpeta de captures]
import sys
from base import *
D = sys.argv[1] if len(sys.argv) > 1 else None
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
PARLA = "q => { for (let i = 0; i < 80 && tdlg; i++) { if (tdlg.estat === 'tria') { const o = tdlg.ops[q]; tdlgTria(null); o[1](); } else tdlgAvanca(); } }"
with sync_playwright() as p:
    for qui, vw, vh, t in (("comu", 1440, 860, 0), ("parella", 390, 844, 1)):
        b, pg, er, _ = open_page(p, vw, vh); ev = pg.evaluate; mob = vw < 700
        def foto(n):
            if D: pg.wait_for_timeout(300); ev("document.querySelectorAll('.toast').forEach(t => t.remove())"); pg.screenshot(path=f"{D}/{n}_{vw}.png")
        ev("async q => { await tdAct2Load(); tdDev.unlockAll(); tdDev.planets(); setDevOpen(false); tdFestes = () => []; for (const k in TD_COMICS) if (!/^baga/.test(k)) td.comics[k] = 1; localStorage.setItem(CLOUD_WHO_KEY, q); tdDev.baga(-1); tdShareOther = { data: { glac6: true, metro6: true, abyss6: true, npc: { amis: {}, mis: {}, enc: {}, tria: {} } }, at: Date.now() + 9e6, ok: true }; for (const id in TD_DIALEGS) if (id !== 'baga0') td.npc.vist[id] = 1; }", qui); pg.wait_for_timeout(700)
        toca = lambda s: (pg.click(f"#ship-{'actions' if mob else 'scene'} [data-shipspot='{s}']"), pg.wait_for_timeout(200))
        def parla(q=0):
            for _ in range(8):
                ev(PARLA, q); pg.wait_for_timeout(250)
                if not ev("!!tdlg"): return
        def comic(k): pg.wait_for_function("!!tdComic", timeout=12000); ok(f"{qui}: el còmic {k}", ev("tdComic.pl") == k); ev("(() => { for (let i = 0; i < 40; i++) tdComicNext(); tdComicClose(); })()"); pg.wait_for_timeout(700)
        def cap(n): r = ev("(() => { const m = $('td-mini'); return [m.scrollHeight - m.clientHeight, m.scrollWidth - innerWidth]; })()"); ok(f"{qui}: {n} cap a la pantalla", r[0] <= 1 and r[1] <= 0, r)
        def fet(n, k): r = ev("k => [td.npc.mis.baga, !!td.comics[k], JSON.parse(localStorage.getItem(TD_SAVE_KEY)).npc.mis.baga, tdBagaEtapa(), !!tdViewingOf]", k); ok(f"{qui}: missió {n} feta i guardada", r == [n * 10, True, n * 10, n, False], r); ok(f"{qui}: sense desplaçament", ev("document.documentElement.scrollWidth <= innerWidth")); foto(f"baga{n}")
        # abans i l'arribada
        ok(f"{qui}: fins als quatre dies, res", ev("() => { const v = td.npc.dit.idofilo; td.npc.dit.idofilo = Date.now() - 3.9 * 864e5; const r = !tdBagaHora() && !tdBagaCistell(2).length; td.npc.dit.idofilo = v; return r; }"))
        ok(f"{qui}: amb Filomena encara ací, tampoc", ev("() => { td.npc.mis.filo = 20; const r = !tdBagaHora(); td.npc.mis.filo = 30; return r; }"))
        ok(f"{qui}: abans d'arribar no es nota enlloc", ev("() => { tdMoblesProva = true; const a = tdNpcViu('baga'); tdMoblesProva = false; tdRegistreOpen(); const t = $('ship').textContent + (document.querySelector('.tde-reg')?.textContent || ''); document.querySelectorAll('#tde-caixa, #ship-info').forEach(e => { e.hidden = true; }); return !a && !tdNpcConegut('baga') && !/Baga/.test(t) && !Object.keys(TD_NPCS).includes('baga') && !tdPostals().includes(TD_POSTAL_BAGA); }"))
        foto("cistell"); toca("cistell"); comic("bagaix"); ok(f"{qui}: i es presenta", ev("tdlg?.D.nom") == "Un soroll al cistell"); foto("hola"); ev("tdDialegTanca()"); pg.wait_for_timeout(300)
        ev("tdShipGo('sala3')"); pg.wait_for_timeout(400)
        if not ev("tdNpcConegut('baga')"): toca("npc:baga"); ok(f"{qui}: si es tanca, torna a presentar-se", ev("tdlg?.D.nom") == "Un soroll al cistell")
        parla(); ok(f"{qui}: ja viu al mirador", ev("tdNpcConegut('baga') && !!document.querySelector('[data-viu=baga]') && !tdBagaHora()")); foto("baga0")
        # com parla
        ok(f"{qui}: el sh, a l'atzar i cada vegada menys", ev("() => { const T = 'Un, dos, tres, sis! Per què les finestres són tan altes?', n = e => { let k = 0; for (let i = 0; i < 400; i++) k += (tdBagaParla(T, TD_BAGA_XX[e]).match(/sh/gi) || []).length; return k; }, N = [0, 1, 2, 3].map(n); return N[0] > N[1] && N[1] > N[2] && N[2] > 0 && N[3] === 0 && tdBagaParla('dos tres', 1) === 'dosh tresh' && tdBagaParla('Baga', 1) === 'Baga'; }"))
        # 5 cors
        ev("td.npc.amis.baga = 50; td.npc.mis.set = 20"); ok(f"{qui}: sense ningú lluny, s'espera", ev("tdMissioFalta('baga')") == "ido"); ev("td.npc.mis.set = 30")
        ok(f"{qui}: cada cosa que falta té frase", ev("() => !!TD_MISSIO_FALTA.baga.ido && [TD_MISSIO_FALTA_2, TD_MISSIO_FALTA_3].every((F, i) => Object.keys(TD_MISSIONS.baga[i + 1].cal).every(q => F.baga[q]))"))
        toca("npc:baga"); ok(f"{qui}: comença", ev("tdlg?.D.nom") == "El primer nus", ev("tdlg?.D.nom")); parla(t); pg.wait_for_selector("#td-mini")
        for r in range(3):
            pg.wait_for_function(f"tdMini?.ronda === {r} && !tdMini.feta", timeout=6000); r == 2 and (cap("el nus"), foto("nus")); pg.click("[data-nus='0']"); ok(f"{qui}: un punt bo no compta", ev("tdMini.mal().length") == len(ev("TD_NUS")[r][1]))
            for i in ev("TD_NUS")[r][1]: pg.click(f"[data-nus='{i}']")
            ok(f"{qui}: ronda {r + 1}", ev("!tdMini || tdMini.feta"))
        pg.wait_for_function("!tdMini", timeout=6000); parla(); comic("bagabufanda"); parla(); pg.wait_for_timeout(300); fet(1, "bagabufanda"); ok(f"{qui}: arriba la postal", ev("tdPostals().includes(TD_POSTAL_BAGA)"))
        # 10 cors
        ev("td.npc.amis.baga = 100; td.npc.amis.ona = 70"); ok(f"{qui}: li falta Ona", ev("tdMissioFalta('baga')") == "ona"); ev("td.npc.amis.ona = 150")
        toca("npc:baga"); parla(t); pg.wait_for_selector("#td-mini"); cap("el jersei"); c0 = ev("tdMini.colors()"); pg.click("[data-tros='1']"); pg.click("[data-tros='4'] circle >> nth=1"); c1 = ev("tdMini.colors()"); ok(f"{qui}: els colors canvien", c1[1] != c0[1] and c1[4] != c0[4], [c0, c1]); foto("lliure"); pg.click("[data-lli='ja']")
        ok(f"{qui}: i es queden", ev("[0,1,2,3,4].map(i => td.npc.tria['jers' + i])") == c1); pg.wait_for_function("!tdMini", timeout=6000); parla(); comic("bagajersei"); parla(); pg.wait_for_timeout(300); fet(2, "bagajersei"); ok(f"{qui}: el jersei és el que heu triat", ev("tdBagaArt().cos.includes(TD_BAGA_COL[td.npc.tria.jers1 - 1]) && !tdBagaArt().cos.includes('@@J')"))
        # 15 cors
        ev("td.npc.amis.baga = 150"); toca("npc:baga"); parla(t); ok(f"{qui}: toca buscar", ev("tdMissioBusca('baga')") == "mitges")
        ev("() => { tdCloseShip(false); tdOpenLobby('glf'); }"); pg.wait_for_timeout(1000); foto("mitges"); pg.click("[data-td='obj:mitges']"); pg.wait_for_timeout(200); ok(f"{qui}: trobada", ev("td.npc.mis.baga") == 22); ev("() => { if (tdViewingOf) cloudTdLeave(); if (tdLobbyOpen()) tdCloseLobby(); tdOpenShip('sala3'); }"); pg.wait_for_timeout(700)
        toca("npc:baga"); parla(t); pg.wait_for_selector("#td-mini"); cap("a quatre mans"); enrere = False
        for _ in range(60):
            q = ev("tdMini?.feta ? null : tdMini?.quants()")
            if not q: break
            if q["n"] > 9 and not enrere and q["enrere"]: enrere = True; foto("mans")
            if q["torn"]: pg.click("[data-mans]")
            pg.wait_for_timeout(120 if q["torn"] else 200)
        ok(f"{qui}: quatre mans, amb un pas enrere", enrere and ev("!tdMini || tdMini.feta")); pg.wait_for_function("!tdMini", timeout=6000); parla(); comic("bagafi"); parla(); pg.wait_for_timeout(300); fet(3, "bagafi")
        ok(f"{qui}: el jersei, estés amb els altres", ev("tdCasaCanvis('baga').length") > 100)
        # xarrades i còmics
        ok(f"{qui}: xarra en qualsevol moment", ev("() => { for (let c = 0; c <= 15; c++) { td.npc.amis.baga = c * 10; for (let i = 0; i < 200; i++) { td.npc.rec.baga = []; td.npc.dia.n = {}; const F = tdXarraTria('baga').F; if (!F) return false; } } td.npc.amis.baga = 150; return true; }"))
        ok(f"{qui}: ningú parla de qui ja no hi és com si hi fora", ev("() => { for (const f of [[], [{ k: 'parlat', id: 'set', t: Date.now() }]]) { td.npc.fets = f; for (let i = 0; i < 1500; i++) { td.npc.rec.baga = []; const F = tdXarraTria('baga').F; if (!F.ido && Object.values(TD_ANOMENA).some(r => r.test(F.t))) return false; } } return true; }"))
        ok(f"{qui}: als còmics no ix Filomena, i Set només de lluny", ev("() => { const a = tdNpcSvg, R = {}; for (const k of ['bagaix', 'bagabufanda', 'bagajersei', 'bagafi']) { const S = new Set(); tdNpcSvg = (w, ...r) => { S.add(w); return a(w, ...r); }; for (const P of TD_COMICS[k].panels) P.draw(800, 500); R[k] = S; } tdNpcSvg = a; return Object.values(R).every(S => !S.has('filo')) && !R.bagaix.has('set') && !R.bagajersei.has('set') && !R.bagafi.has('set'); }"))
        ok(f"{qui}: al cine, els quatre", ev("() => tdComicKeys().filter(k => TD_COMICS[k].npc === 'baga' && td.comics[k]).length") == 4)
        ok(f"{qui}: es guarda tot", ev("() => { tdSave(); const a = JSON.stringify([td.npc, Object.keys(td.comics).filter(k => /^baga/.test(k)).length]); tdLoad(); return a === JSON.stringify([td.npc, 4]); }"))
        ok(f"{qui}: sense errors", not er, er[:3]); b.close()
    b, pg, er, _ = open_page(p, 800, 600)
    ok("les cares existixen", pg.evaluate("async () => { await tdAct2Load(); const mal = [], T = s => { for (const [, c] of tdXarraLin('baga', s)) if (!TD_BAGA_ART.every(A => A.car[c])) mal.push(c + ': ' + s.slice(0, 30)); }; for (const M of TD_MISSIONS.baga) for (const P of M.passos) { for (const l of P.lin || []) { const [q, c, , r] = P.qui ? l : ['baga', ...l]; if (!TD_ESTACIO_ART[q].car[c]) mal.push(q + c); if (r && !P.qui?.every(w => w === q || TD_ESTACIO_ART[w].car[r])) mal.push('r' + r); } for (const s of [...(P.o || []).map(o => o[2]), P.abans, ...(P.recorda || [])]) if (s) T(s); } const X = TD_XARRA.baga; for (const F of [...X.normal, ...X.prou, ...['festa', 'fet', 'altre'].flatMap(k => Object.values(X[k]).flat())]) { T(F.t); for (const o of F.o || []) T(o[2]); } for (const [w, F] of ['tofol', 'ona'].flatMap(w => TD_XARRA[w].altre.baga.map(F => [w, F]))) for (const [, c] of tdXarraLin(w, F.t)) if (!TD_ESTACIO_ART[w].car[c]) mal.push(w + c); return mal; }") == [])
    b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
