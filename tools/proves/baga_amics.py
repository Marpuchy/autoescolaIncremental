# Baga amb els altres (js/td/baga-amics.js): les tres escenes, les cartes a Set jugades de veres i les postals. Ús: python3 tools/proves/baga_amics.py [carpeta de captures]
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *
D = sys.argv[1] if len(sys.argv) > 1 else None; mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
PARLA = "q => { for (let i = 0; i < 80 && tdlg; i++) { if (tdlg.estat === 'tria') { const o = tdlg.ops[q]; tdlgTria(null); o[1](); } else tdlgAvanca(); } }"
with sync_playwright() as p:
    for nom, vw, vh in (("PC", 1440, 860), ("tauleta", 820, 1100), ("mòbil", 390, 844)):
        b, pg, er, _ = open_page(p, vw, vh, mobile=nom == "mòbil"); ev = pg.evaluate; mob = vw < 700
        def foto(n):
            if D: pg.wait_for_timeout(350); ev("document.querySelectorAll('.toast').forEach(t => t.remove())"); pg.screenshot(path=f"{D}/{n}_{vw}.png")
        ev("async () => { await tdAct2Load(); localStorage.setItem('estudi-dev-tot', 'no'); tdFestes = () => []; for (const k in TD_COMICS) td.comics[k] = 1; tdDev.baga(1); setDevOpen(false); td.npc.amis.baga = 60; for (const k in TD_DIALEGS) if (!/^baga(car|ama|gua)/.test(k)) td.npc.vist[k] = 1; tdSave(); tdShipGo('sala3'); }"); pg.wait_for_timeout(900)
        # les escenes, cada una als seus cors
        r = ev("() => [5, 6, 9, 12].map(c => { const a = td.npc.amis.baga; td.npc.amis.baga = c * 10; const v = ['bagacargols', 'bagaamaga', 'bagaguants'].filter(tdDialegObert).length; td.npc.amis.baga = a; return v; })"); ok(f"{nom}: ixen als 6, 9 i 12 cors", r == [0, 1, 2, 3], r)
        for k, c, sala in (("bagacargols", 60, "sala5"), ("bagaamaga", 90, "sala3"), ("bagaguants", 120, "sala3")):
            ev("([k, c, s]) => { td.npc.amis.baga = c; td.npc.mis.baga = 20; td.npc.enc.cartes = 90; tdShipGo(s); }", [k, c, sala]); pg.wait_for_timeout(500); ev("q => tdXarraVa(q)", "tofol" if sala == "sala5" else "baga"); ok(f"{nom}: {k}", ev("tdlg?.id") == k, ev("tdlg?.id"))
            ok(f"{nom}: {k}, tots a la sala", ev("tdlg.D.qui.every(q => tdlg.viu[q]?.isConnected)")); ok(f"{nom}: {k}, i ningú damunt d'un altre", ev("(() => { const R = Object.values(tdlg.viu).map(n => n.getBoundingClientRect()).sort((a, b) => a.x - b.x); return R.every((q, i) => !i || q.x + q.width * 0.25 >= R[i - 1].x + R[i - 1].width * 0.55); })()"))
            for _ in range(2 if k != "bagaguants" else 12): ev("tdlgAvanca()")
            ev("tdlg.estat === 'escriu' && tdlgSencera()"); foto(k); ev(PARLA, 0); pg.wait_for_timeout(200); ok(f"{nom}: {k}, vista", ev("k => !!td.npc.vist[k] && !tdlg && !document.querySelector('.dl-visita')", k))
        ev("tdRegistreOpen()"); ok(f"{nom}: al registre, amb qui", "Amb Ona i Baga" in ev("document.querySelector('.tde-reg').textContent")); ev("$('ship-info').hidden = true")
        # les cartes
        ev("() => { td.npc.mis.baga = 10; td.npc.amis.baga = 60; delete td.npc.enc.cartes; }"); ok(f"{nom}: amb 6 cors, no", not ev("tdEncPot('cartes')")); ev("td.npc.amis.baga = 80; tdShipGo('sala3')"); ok(f"{nom}: amb 7, sí", ev("tdEncPot('cartes') && tdTeCosa('baga')")); n0 = 0; t = {"PC": 0, "tauleta": 1, "mòbil": 1}[nom]
        pg.wait_for_timeout(500); pg.click(f"#ship-{'actions' if mob else 'scene'} [data-shipspot='npc:baga']"); pg.wait_for_timeout(200); ok(f"{nom}: comença", ev("tdlg?.D.nom") == "Cartes a Set", ev("tdlg?.D.nom"))
        for n in range(3):
            for _ in range(4):
                ev(PARLA, 0); pg.wait_for_timeout(200)
                if ev("!!tdMini"): break
            pg.wait_for_selector(".mj-paper"); fals = ev("[...document.querySelectorAll('[data-paraula]')].map(b => b.dataset.paraula).find(q => q !== tdMini.busca())"); pg.click(f"[data-paraula='{fals}']"); ok(f"{nom}: carta {n + 1}, una paraula que no és no passa", ev("q => document.querySelector(`[data-paraula='${q}']`).disabled && !tdMini.feta", fals)); foto(f"carta{n + 1}")
            m = ev("(() => { const m = $('td-mini'); return [m.scrollHeight - m.clientHeight, m.scrollWidth - m.clientWidth]; })()"); ok(f"{nom}: carta {n + 1}, cap a la pantalla", m[0] <= 1 and m[1] <= 0, m)
            while ev("tdMini.busca()"): pg.click(f"[data-paraula='{ev('tdMini.busca()')}']")
            pg.click(f"[data-acaba='{t}']"); foto(f"carta{n + 1}fi"); pg.wait_for_function("!tdMini", timeout=5000); pg.wait_for_timeout(300)
            ok(f"{nom}: carta {n + 1} enviada", ev("td.npc.enc.cartes") == 2 + n * 2 and ev(f"td.npc.tria.carta{n + 1}") == t + 1); ok(f"{nom}: hui no contesta", ev("tdPostals().filter(i => TD_POSTAL_CARTA.includes(i)).length") == n0 + n)
            ev("tdXarraVa('baga')"); ok(f"{nom}: s'espera a demà", ev("tdlg?.D.nom") == "Cartes a Set" and ev("td.npc.enc.cartes") == 2 + n * 2); ev("tdDialegTanca()"); ev("tdDev.dia()"); ev("tdXarraVa('baga')")
            ev("for (let i = 0; i < 12 && tdlg.i < 1; i++) tdlgAvanca()"); ok(f"{nom}: llig la postal que toca", ev("([n, t]) => tdlg.D.lin[1][2].includes(TD_CARTES[n].fi[t][1][1])", [n, t])); ev("tdlgSencera()"); foto(f"llig{n + 1}")
        ev(PARLA, 0); pg.wait_for_timeout(300); ok(f"{nom}: encàrrec fet i guardat", ev("JSON.parse(localStorage.getItem(TD_SAVE_KEY)).npc.enc.cartes") == 90); ok(f"{nom}: tres postals més", ev("tdPostals().filter(i => TD_POSTAL_CARTA.includes(i)).length") == n0 + 3)
        ev("tdRegistreOpen()"); pg.click(f"[data-postal='{ev('TD_POSTAL_CARTA[2]')}']"); ok(f"{nom}: es pot tornar a llegir", ev("t => document.querySelector('.tde-carta p').textContent === TD_CARTES[2].fi[t][1][1]", t)); foto("postal"); ev("$('ship-info').hidden = true")
        ok(f"{nom}: sense desplaçament", ev("document.documentElement.scrollWidth <= innerWidth")); er = [e for e in er if "403" not in e and "Failed to load" not in e and "supabase" not in e.lower()]; ok(f"{nom}: sense errors", not er, er[:3])
        if nom == "PC":
            ok("les cares existixen", ev("""() => { const mal = [], cara = (q, c) => { if (!(q === 'baga' ? TD_BAGA_ART : [TD_ESTACIO_ART[q]]).every(A => A.car[c])) mal.push(q + ' ' + c); };
              for (const k of ['bagacargols', 'bagaamaga', 'bagaguants']) for (const [q, c, , r] of TD_DIALEGS[k].lin) { cara(q, c); if (r) for (const w of TD_DIALEGS[k].qui) if (w !== q) cara(w, r); }
              for (const t of [1, 2]) { for (const i of [1, 2, 3]) td.npc.tria['carta' + i] = t; for (const P of TD_ENCARRECS.cartes.passos) { for (const [c] of P.lin || []) cara('baga', c); for (const s of [...(P.o || []).map(o => o[2]), P.abans, ...(P.espera || [])]) if (s) for (const l of tdXarraLin('baga', s)) cara('baga', l[1]); } }
              for (const w of ['tofol', 'ona', 'baga']) for (const F of TD_XARRA[w].normal.slice(-4)) for (const l of tdXarraLin(w, F.t)) cara(w, l[1]); return mal; }""") == []); ok("cada buit té la seua paraula", ev("TD_CARTES.every(C => C.T.join('').split('_').length - 1 === C.B.length)"))
            ok("sense ella, cap rastre", ev("() => { delete td.npc.viu.baga; delete td.npc.vist.baga0; tdRegistreOpen(); const t = document.querySelector('.tde-reg').textContent; $('ship-info').hidden = true; return !/Baga|Cartes a Set|Quaranta|El manual/.test(t); }"))
        b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
