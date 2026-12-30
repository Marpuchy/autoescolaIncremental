# Les missions dels 15 cors (js/td/missions-3.js) de principi a fi, amb els minijocs jugats de veres, i el que queda després.
# Ús: python3 tools/proves/missions15.py [carpeta de captures]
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
        ev("async q => { await tdAct2Load(); tdDev.unlockAll(); tdDev.planets(); setDevOpen(false); tdFestes = () => []; for (const k in TD_COMICS) if (!/^fi/.test(k)) td.comics[k] = 1; localStorage.setItem(CLOUD_WHO_KEY, q); tdShareOther = { data: { glac6: true, metro6: true, abyss6: true, npc: { amis: {}, mis: {}, enc: {}, tria: {} } }, at: Date.now() + 9e6, ok: true }; td.estacio = tdEstacioNet({ nota: 1, fetes: 7 }); for (const id in TD_DIALEGS) td.npc.vist[id] = 1; for (const w in TD_NPCS) { td.npc.mis[w] = 20; td.npc.viu[w] = 1; td.npc.amis[w] = 100; } for (const k in TD_ENCARRECS) if (!TD_ENCARRECS[k].sala || TD_ENCARRECS[k].sala === tdA2Room()) td.npc.enc[k] = 90; for (const k of TD_TRIES) td.npc.tria[k] = 1; tdSave(); }", qui); pg.wait_for_timeout(500)
        F = lambda w: ev("w => tdMissioFalta(w)", w)
        ev("td.npc.amis.tofol = td.npc.amis.ona = td.npc.amis.set = td.npc.amis.filo = 150; td.npc.amis.set = 99"); ok(f"{qui}: a Tòfol li falta Set", F("tofol") == "set"); ev("td.npc.amis.set = 150")
        ok(f"{qui}: cada cosa que falta té frase", ev("() => { const r = []; for (const w in TD_NPCS) { for (const q in TD_MISSIONS[w][2].cal) if (!TD_MISSIO_FALTA_3[w][q]) r.push(w + q); if (TD_SEN_VAN.includes(w)) for (const q of ['encs', 'clau', 'altre']) if (!TD_MISSIO_FALTA_3[w][q]) r.push(w + q); } return r; }") == [])
        for w, k in (("set", "senyal"), ("filo", "flor")):
            ev("delete td.npc.enc.cactus; delete td.npc.enc.sopar"); r = [F(w)]; ev("td.npc.enc.cactus = td.npc.enc.sopar = 90"); r.append(F(w)); ev("k => { tdShareOther.data.npc.enc[k] = 90; }", k); r.append(F(w)); ev("w => { tdShareOther.data.npc.amis[w] = 150; }", w); r.append(F(w)); meu = ev("k => tdEncMeu(k)", k)
            ok(f"{qui}/{w}: el que falta, per orde", r == ["encs", "altre" if meu else "clau", "altre", None], r)
        ok(f"{qui}: amb una escena de Filomena per vore, encara no", ev("() => { const v = td.npc.vist.peucs; delete td.npc.vist.peucs; const r = tdMissioFalta('filo'); td.npc.vist.peucs = v; return r === 'encs' && tdMissioFalta('filo') === null; }"))
        def nau(n): ev("n => { if (tdLobbyOpen()) tdCloseLobby(); $('ship-info').hidden = true; tdOpenShip(`sala${n}`); }", n); pg.wait_for_timeout(700)
        def toca(w): pg.click(f"#ship-{'actions' if mob else 'scene'} [data-shipspot='npc:{w}']"); pg.wait_for_timeout(150); w == "set" and ev("(() => { while (tdlg.estat !== 'tria') tdlgAvanca(); const o = tdlg.ops[0]; tdlgTria(null); o[1](); })()")
        def parla(q=0):
            for _ in range(8):
                ev(PARLA, q); pg.wait_for_timeout(250)
                if not ev("!!tdlg"): return
        def cap(n): r = ev("(() => { const m = $('td-mini'); return [m.scrollHeight - m.clientHeight, m.scrollWidth - innerWidth]; })()"); ok(f"{qui}: {n} cap a la pantalla", r[0] <= 1 and r[1] <= 0, r)
        def final(w): pg.wait_for_function("!!tdComic", timeout=12000); ok(f"{qui}/{w}: el còmic", ev("tdComic.pl") == "fi" + w); ev("(() => { for (let i = 0; i < 30; i++) tdComicNext(); tdComicClose(); })()"); pg.wait_for_timeout(500)
        def fet(w): r = ev("w => [td.npc.mis[w], !!td.comics['fi' + w], JSON.parse(localStorage.getItem(TD_SAVE_KEY)).npc.mis[w], !!tdViewingOf]", w); ok(f"{qui}/{w}: feta i guardada", r == [30, True, 30, False], r); ok(f"{qui}/{w}: sense desplaçament", ev("document.documentElement.scrollWidth <= innerWidth")); foto(f"fi_{w}")
        # Tòfol
        nau(5); toca("tofol"); ok(f"{qui}: comença", ev("tdlg?.D.nom") == "L'hora del planeta"); parla(t); ok(f"{qui}: la trapa", ev("tdMissioBusca('tofol')") == "trapa")
        ev("() => { tdCloseShip(false); tdOpenLobby('forestal'); }"); pg.wait_for_timeout(1000); foto("trapa"); pg.click("[data-td='obj:trapa']"); pg.wait_for_timeout(200); ok(f"{qui}: trobada", ev("td.npc.mis.tofol") == 22); ev("() => { if (tdViewingOf) cloudTdLeave(); }")
        nau(5); toca("tofol"); parla(); pg.wait_for_selector("#td-mini"); ok(f"{qui}: el rellotge gran", ev("tdMini.nom") == "planeta")
        for i, s in enumerate(ev("TD_RODA_GRAN[0].sol")):
            for _ in range(8):
                if ev(f"tdMini.S[{i}]") == s: break
                pg.click(f"[data-eix='{i}'] circle >> nth=0", force=True)
        cap("les rodes"); foto("gran0"); ok(f"{qui}: les rodes", ev("tdMini.feta"), ev("tdMini.S")); pg.wait_for_function("tdMini?.part === 1", timeout=5000); pg.wait_for_timeout(100); foto("gran1"); cap("els cables")
        ev("() => { const J = tdMini; for (const i of J.T.cami) while (!J.feta && J.gira[i]) document.querySelector(`[data-cable='${i}']`).dispatchEvent(new MouseEvent('click', { bubbles: true })); }"); ok(f"{qui}: els cables", ev("tdMini.feta"))
        pg.wait_for_function("tdMini?.part === 2", timeout=5000); pg.wait_for_timeout(100); foto("gran2"); cap("la corda")
        for f in ev("tdMini.F"):
            pg.click("[data-punt='ja']")
            for c in f: pg.click(f"[data-punt='{c}']")
        ok(f"{qui}: la corda", ev("tdMini.feta")); pg.wait_for_function("tdMini?.part === 3", timeout=5000); pg.wait_for_timeout(100); foto("gran3"); cap("la lent")
        ev("() => { const J = tdMini, I = J.cos.querySelectorAll('input'); [J.E.a, J.E.b].forEach((v, i) => { I[i].value = v; I[i].dispatchEvent(new Event('input', { bubbles: true })); I[i].dispatchEvent(new Event('change', { bubbles: true })); }); }"); ok(f"{qui}: la lent", ev("tdMini.feta")); final("tofol"); parla(); pg.wait_for_timeout(300); fet("tofol")
        nau(7); ok(f"{qui}: el rellotge del planeta, a la sala del sol", ev("document.querySelectorAll('#ship-scene .ms-pla').length") == 2); foto("sol")
        # Ona: la immersió, nadant amb el teclat o amb el dit
        nau(3); toca("ona"); parla(t); pg.wait_for_selector("#td-mini"); cap("la immersió"); foto("im0")
        for i in range(5):
            for _ in range(60):
                if ev("tdMini?.on().n") != i: break
                S = ev(f"(() => {{ const o = tdMini.on(), c = TD_FONS.coses[{i}], cam = Math.max(0, Math.min(TD_FONS.h - 440, o.y - 200)); return [Math.max(10, Math.min(390, c.x)), Math.max(10, Math.min(430, c.y - cam))]; }})()")
                B = pg.locator("#td-mini svg.mj-mar").bounding_box(); pg.mouse.click(B["x"] + S[0] * B["width"] / 400, B["y"] + S[1] * B["height"] / 440); pg.wait_for_timeout(260)
            ok(f"{qui}: cosa {i + 1} trobada", ev("tdMini?.on().n") == i + 1); i == 2 and foto("im3")
        cap("la immersió, al final"); pg.wait_for_function("!tdMini", timeout=9000); parla(t); final("ona"); parla(); pg.wait_for_timeout(300); fet("ona")
        # el far: una cosa al dia
        pg.click(f"#ship-{'actions' if mob else 'scene'} [data-shipspot='far']"); pg.wait_for_timeout(200); foto("far"); ok(f"{qui}: el far dona una cosa", ev("[tdFarQuines().length, tdFarTe()].join()") == "1,false"); ev("tdFarObri()"); ok(f"{qui}: i només una al dia", ev("tdFarQuines().length") == 1); ev("tdDev.dia(); tdFarObri()"); ok(f"{qui}: l'endemà, una altra", ev("tdFarQuines().length") == 2); ev("$('ship-info').hidden = true"); ok(f"{qui}: el far, al mapa", "tdsp-far" in ev("tdEstacioMapa('')"))
        # Set: si no hi són els dos, s'espera
        nau(1); toca("set"); parla(t); pas = ev("td.npc.mis.set"); t == 0 and ok(f"{qui}: es queda esperant o seguix", pas in (21, 22), pas)
        if ev("td.npc.mis.set") == 21 and not ev("!!tdComic"): toca("set"); parla(0)
        final("set"); pg.wait_for_timeout(300); fet("set"); ok(f"{qui}: Set ja no hi és", ev("tdNpcIdo('set') && !document.querySelector('[data-shipspot=\"npc:set\"]') && !tdPlanolCap('set')"))
        pg.click(f"#ship-{'actions' if mob else 'scene'} [data-shipspot='record:set']"); ok(f"{qui}: la pantalla obri el registre, sense postals encara", ev("!!document.querySelector('.tde-reg') && !document.querySelector('[data-postal]')"))
        ev("td.npc.dit.idoset -= 7 * 864e5; tdRegistreOpen()"); ok(f"{qui}: als set dies, dues postals", ev("document.querySelectorAll('[data-postal]').length") == 2); pg.click("[data-postal='0']"); foto("postal"); ok(f"{qui}: es llig i queda llegida", ev("tdPostalNoves()") == 1); pg.click("[data-registre]"); ev("document.querySelectorAll('#tde-caixa, #ship-info').forEach(e => { e.hidden = true; })")
        # Filomena
        nau(3); toca("filo"); parla(t); pg.wait_for_selector("#td-mini"); cap("el cabdell"); [pg.click("[data-cab]") for _ in range(40)]; ok(f"{qui}: el cabdell, gastat", ev("tdMini.feta")); foto("cab"); pg.wait_for_function("!tdMini", timeout=5000); parla(0); pg.wait_for_timeout(200)
        final("filo"); pg.wait_for_timeout(300); fet("filo"); ok(f"{qui}: el seu lloc, buit", ev("tdNpcIdo('filo') && !document.querySelector('[data-shipspot=\"npc:filo\"]')")); pg.click(f"#ship-{'actions' if mob else 'scene'} [data-shipspot='record:filo']"); foto("agulles"); ok(f"{qui}: les agulles", ev("$('ship-info').textContent.includes('agulles') || $('ship-info').textContent.includes('Agulles')")); ev("$('ship-info').hidden = true")
        # després
        ok(f"{qui}: ningú en parla com si encara hi foren", ev("() => ['tofol', 'ona'].every(w => { td.npc.dia.n = {}; for (const f of [[], [{ k: 'parlat', id: 'set', t: Date.now() }], [{ k: 'peca', id: '', t: Date.now() }]]) { td.npc.fets = f; for (let i = 0; i < 1500; i++) { td.npc.rec[w] = []; const F = tdXarraTria(w).F; if (!F || (!F.ido && Object.values(TD_ANOMENA).some(r => r.test(F.t)))) return false; } } return true; })"))
        ok(f"{qui}: i sí que en parlen", ev("() => { td.npc.fets = []; const S = new Set(); for (let i = 0; i < 3000; i++) { td.npc.rec.ona = []; const F = tdXarraTria('ona').F; if (F.ido) S.add(F.ido); } return S.size; }") == 2)
        ok(f"{qui}: en festa, sopa amb Ona", ev("() => { tdFestes = () => ['nadal']; for (const k in TD_ENCARRECS) td.npc.enc[k] = 90; const r = tdSopem(); const q = tdlg?.D.qui[0]; tdDialegTanca(); tdFestes = () => []; return r && q === 'ona'; }"))
        ok(f"{qui}: en els còmics de després no ixen ni Set ni Filomena", ev("() => { const a = tdNpcSvg, S = new Set(), c = td.comics.fitofol; tdNpcSvg = (w, ...r) => { S.add(w); return a(w, ...r); }; delete td.comics.fitofol; tdComicOpen('fitofol'); const B = [...S].sort().join(); S.clear(); tdComicClose(); td.comics.fitofol = 1; tdComicOpen('fitofol'); const A = S.size; S.clear(); tdComicClose(); td.comics.fitofol = c; tdNpcSvg = a; return B === 'ona,tofol' && A === 4; }"))
        ok(f"{qui}: ni queden escenes seues al registre per vore", ev("() => { const v = td.npc.vist.peucs; delete td.npc.vist.peucs; tdRegistreOpen(); const r = !document.querySelector('.tde-reg [data-escena=\"peucs\"], .tde-reg [data-dialeg=\"peucs\"]'); td.npc.vist.peucs = v; document.querySelectorAll('#tde-caixa, #ship-info').forEach(e => { e.hidden = true; }); return r; }"))
        ok(f"{qui}: es guarda tot", ev("() => { tdSave(); const a = JSON.stringify([td.npc, Object.keys(td.comics).filter(k => /^fi/.test(k))]); tdLoad(); return a === JSON.stringify([td.npc, Object.keys(td.comics).filter(k => /^fi/.test(k))]); }"))
        ok(f"{qui}: a l'altra persona, Set i Filomena encara hi són", ev("() => { const s = JSON.parse(JSON.stringify(td.npc)), a = tdShareOther; tdShareOther = { data: { ...a.data, npc: s } }; for (const w in TD_NPCS) td.npc.mis[w] = 20; const r = !tdNpcIdo('set') && !tdNpcIdo('filo') && tdMissio3('ona') && !!tdFarMapa(); td.npc = s; tdShareOther = a; return r; }"))
        ok(f"{qui}: sense errors", not er, er[:3]); b.close()
    b, pg, er, _ = open_page(p, 800, 600)
    ok("les cares de les missions existixen", pg.evaluate("async () => { await tdAct2Load(); const mal = []; for (const w in TD_MISSIONS) { const M = TD_MISSIONS[w][2]; for (const P of M.passos) { if (P.lin) { const L = typeof P.lin === 'function' ? P.lin() : P.lin; for (const l of L) { const [q, c] = P.qui ? l : [w, l[0]]; if (!TD_ESTACIO_ART[q].car[c]) mal.push(q + c); } } for (const s of [...(P.o || []).map(o => o[2]), P.abans, P.junts, ...(P.recorda || [])]) if (s) for (const [, c] of tdXarraLin(w, s)) if (!TD_ESTACIO_ART[w].car[c]) mal.push(w + c); } for (const F of TD_XARRA[w].normal) for (const [, c] of tdXarraLin(w, F.t)) if (!TD_ESTACIO_ART[w].car[c]) mal.push(w + ':' + c); } return mal; }") == [])
    b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
