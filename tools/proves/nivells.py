# Els nivells secrets de l'Estació (js/td/nivells.js): la nota, descobrir-lo, jugar-lo, guanyar la peça i muntar-la; i la barra del soroll.
import json
# Ús: python3 tools/proves/nivells.py [carpeta de captures]
import sys
from base import *
D = sys.argv[1] if len(sys.argv) > 1 else None
mal = []
def ok(nom, v, extra=""):
    print("OK " if v else "MAL", nom, "" if v else extra)
    if not v: mal.append(nom)
def foto(pg, nom):
    if D: pg.screenshot(path=f"{D}/{nom}.png")
QUI = [("informatic", 1, 1011, 606), ("forestal", 101, 1111, 706)]
def difr(a, ev): # (què ha canviat, si canvia)
    b = json.loads(ev("JSON.stringify(((S) => [S.owned, S.team, S.artifacts, Object.entries(S.worlds).map(([k, w]) => [k, w.best, w.clears])])(JSON.parse(localStorage.getItem(TD_SAVE_KEY))))")); a = json.loads(a)
    D = lambda x, y: {k: [x.get(k), y.get(k)] for k in {*x, *y} if x.get(k) != y.get(k)} if isinstance(x, dict) else [x, y]
    return str([[["owned", "team", "artifacts", "worlds"][n], D(a[n], b[n])] for n in range(4) if a[n] != b[n]])[:700]
with sync_playwright() as p:
    for vw, vh in ((1440, 900), (390, 844)):
        b, pg, errs, _ = open_page(p, vw, vh); ev = pg.evaluate
        ev("async () => { tdDev.unlockAll(); tdDev.allCreatures(1); setDevOpen(false); await tdAct2Load(); for (const k in TD_COMICS) td.comics[k] = 1; delete td.owned.estrellareis; delete td.owned.tio; }"); pg.wait_for_timeout(500) # (amb la fusió feta, la partida les lleva)
        for sala, mon, sec, _g in QUI:
            N = f"{sala} {vw}"; ample = lambda q: ok(f"{N}: sense desplaçament horitzontal ({q})", ev("document.documentElement.scrollWidth <= innerWidth"))
            ev("s => { localStorage.setItem(CLOUD_WHO_KEY, s === 'forestal' ? 'parella' : 'comu'); tdShareOther = { data: { glac6: true, metro6: true, abyss6: true } }; if (tdb) tdStopBattle(); $('td-battle').hidden = true; $('td-lobby').hidden = true; tdRoom = s; if (tdViewingOf) cloudTdLeave(); tdDev.estacio(0); td.saber = 100000; }", sala)
            meu = ev("tdA2Room()"); ok(f"{N}: la sala de qui juga", meu == sala, meu)
            ev("td.comics.estacio1 = 1; tdShipGo('control')"); pg.wait_for_timeout(900)
            ok(f"{N}: hi ha un paper al pedestal i ningú a la sala", ev("!!document.querySelector('#ship-scene .tdn-paper') && !tdNpcAci('informatic').length && !tdPaperets().length && tdNivellEstat(1) === 'res' && !tdMissatges().some(k => /pista/.test(k))")); foto(pg, f"paper_{sala}_{vw}")
            ev("tdShipSpot('estacio')"); ok(f"{N}: primer, el paper", ev("!!document.querySelector('#ship-info [data-paper]')")); pg.wait_for_timeout(200); foto(pg, f"paperobert_{sala}_{vw}"); pg.click("[data-paper]"); pg.wait_for_timeout(400)
            ok(f"{N}: guardat, i el plànol sense cap interrogant", ev("tdPaperets().length === 1 && !document.querySelector('.tdn-paper') && !!document.querySelector('.tde-planol') && !document.querySelector('.tde-planol text, .tde-cap')")); foto(pg, f"planol_{sala}_{vw}"); ample("plànol buit")
            ev("tdCloseShip()"); pg.wait_for_timeout(500); ok(f"{N}: al mapa, interrogants on hi ha algú", ev("[...document.querySelectorAll('.tdsp-npc text')].length") == ev("tdPlanetsShown().filter(p => tdPlanetaNpc(p.id)).length")); foto(pg, f"mapa_{sala}_{vw}"); ample("mapa")
            # Tòfol, a la sala de Marc
            abans = ev("(tdSave(), JSON.stringify(((S) => [S.owned, S.team, S.artifacts, Object.entries(S.worlds).map(([k, w]) => [k, w.best, w.clears])])(JSON.parse(localStorage.getItem(TD_SAVE_KEY)))))")
            ev("$('space').hidden = true; document.body.classList.remove('space-open'); tdOpenLobby('informatic')"); pg.wait_for_timeout(900); foto(pg, f"amagat_{sala}_{vw}")
            if sala == "forestal": ok(f"{N}: està de visita a la sala de Marc", ev("tdViewingOf === 'marc' && td !== tdPropia"))
            pg.click("[data-td='npc:tofol']"); pg.wait_for_timeout(700); foto(pg, f"ix_{sala}_{vw}"); pg.wait_for_function("!!tdlg", timeout=5000); t = ev("tdlg.D.lin.map(l => l[2]).join(' ')"); ok(f"{N}: la presentació, llarga i la seua", ev("tdlg.D.lin.length") == 12 and ("terra viva" in t) == (sala == "forestal"), t[:80]); pg.wait_for_timeout(300); foto(pg, f"parla_{sala}_{vw}")
            for _ in range(60):
                if not ev("!!tdlg"): break
                ev("tdlgAvanca()")
            pg.wait_for_timeout(700); ok(f"{N}: us coneixeu i et dona la nota", ev("tdNpcConegut('tofol') && !$('notes-dialog').hidden && !!document.querySelector('.nt-note .tdn-nota')")); foto(pg, f"nota_{sala}_{vw}"); ample("nota"); pg.click("[data-notes='close']"); foto(pg, f"fora_{sala}_{vw}")
            ev("tdCloseLobby()"); ok(f"{N}: la resta de la partida, igual", ev("JSON.stringify(((S) => [S.owned, S.team, S.artifacts, Object.entries(S.worlds).map(([k, w]) => [k, w.best, w.clears])])(JSON.parse(localStorage.getItem(TD_SAVE_KEY))))") == abans, difr(abans, ev)); ok(f"{N}: es guarda, un cor i un sol diàleg", ev("() => { const S = JSON.parse(localStorage.getItem(TD_SAVE_KEY)); return !tdViewingOf && S.npc.vist.tofol0 > 0 && S.npc.amis.tofol === 10 && tdNivellEstat(1) === 'pista' && S.estacio.nota > 0; }"), ev("[tdViewingOf, JSON.parse(localStorage.getItem(TD_SAVE_KEY)).npc, tdNivellEstat(1)]"))
            ev("s => { tdRoom = s; tdOpenShip('control'); tdPlanolOpen(); }", sala); pg.click("[data-nota='1']"); ok(f"{N}: del plànol a la nota, al quadern", ev("!!document.querySelector('#nota-1 [data-ajuda]') && document.querySelectorAll('.nt-entry').length === 3")); pg.wait_for_timeout(200); foto(pg, f"quadern_{sala}_{vw}"); ample("quadern")
            # demanar ajuda
            def ajuda():
                pg.click("[data-ajuda='1']"); t = ev("tdlg.D.lin.map(l => l[2]).join(' ')"); ev("(() => { for (let i = 0; i < 30 && tdlg; i++) tdlgAvanca(); })()"); return [ev("td.estacio.niv[1]?.ajuda || 0"), "encara no ho has provat" in t, ev("!!document.querySelector('#nota-1')")]
            a = [ajuda()]; ev("tdNiv(1).falla = 1"); a += [ajuda(), ajuda()]; ev("tdNiv(1).falla = 3"); a += [ajuda(), ajuda()]; ok(f"{N}: l'ajuda, només si veu que ho has provat", a == [[0, True, True], [1, False, True], [1, True, True], [2, False, True], [2, False, True]], a); foto(pg, f"ajuda_{sala}_{vw}")
            ev("td.npc.vist.tofol0 = Date.now() - 2 * 864e5; tdNiv(1).falla = 0"); ok(f"{N}: o pel temps", ev("tdAjudaToca(1)") == 2); ev("tdNotesClose(); td.npc.vist.tofol0 = Date.now()")
            ok(f"{N}: el nivell, tancat fins que es descobrix", ev("id => { tdOpenBattle(id, true); return !tdb; }", sec))
            # descobrir-lo: posar criatures, acabar una onada
            prova = lambda ids, onada: ev("""([m, ids, o]) => { if (tdb) tdStopBattle(); delete td.worlds[m].run; tdCloseShip(false); tdOpenLobby(tdRoom); tdOpenBattle(m); tdb.speed = 0; tdb.mana = 1e6; tdb.nolim = true; ids.forEach((id, i) => tdbPlace(i, id)); tdb.wave = o - 1; tdb.estat = 'descans'; tdbStartWave(); tdb.spawnQueue = []; tdb.enemies = [];
              tdbWaveDone(); return [Object.keys(tdb.towers).length, tdNiv(1).e, tdNiv(1).falla, !!$('tdn-clivell')]; }""", [mon, ids, onada])
            cr = ev("s => { const F = tdFieldsOf(s), un = f => Object.keys(TD_DEFENDERS).find(k => TD_DEFENDERS[k].subj === f && !tdUniq(k) && tdModeOf(k) === s && td.owned[k]); td.team = F.map(un); return td.team; }", sala)
            be = cr[:3] if sala == "informatic" else cr; no = cr if sala == "informatic" else [cr[0], cr[0], cr[1], cr[2]]
            r = prova(no, 15); ok(f"{N}: amb unes altres criatures, un intent", r[1:] == [0, 1, False], r)
            r = prova(be, 14); ok(f"{N}: a l'onada 14 encara no", r[1:] == [0, 1, False], r)
            r = prova(be, 15); ok(f"{N}: a la 15, es descobrix", r[1:] == [1, 1, True], r); pg.wait_for_timeout(1500); foto(pg, f"clivell_{sala}_{vw}"); ample("clavill")
            pg.click("[data-tdn='no']"); ev("tdStopBattle(); tdCloseBattle()"); pg.wait_for_timeout(300); ok(f"{N}: ix a la llista de mons", ev("id => !!document.querySelector(`[data-play='${id}']`) || (tdOpenLobby(tdRoom), tdWorldsHtml().includes(`data-play=\"${id}\"`))", sec))
            ev("$('td-lobby').hidden = true; tdOpenShip('control'); tdPlanolOpen()"); pg.wait_for_timeout(300); foto(pg, f"obert_{sala}_{vw}"); pg.click("[data-nivell='entra']"); pg.wait_for_timeout(500)
            ok(f"{N}: s'hi entra del plànol", ev("id => tdb?.world.id === id && !$('td-battle').hidden && $('ship').hidden && tdbWaveCount() === 30", sec))
            # el soroll
            s = ev("""() => { tdb.speed = 0; tdb.god = true; tdb.mana = 1e6; tdb.nolim = true; const E = td.team; for (let i = 0; i < 14; i++) tdbPlace(i, E[i % E.length]); if (!tdb.waveRunning) { tdb.wave = 20; tdbStartWave(); } let c = 0, mx = 0, n0 = tdbCallen; tdbCallen = () => { n0(); c++; mx = Math.max(mx, Object.values(tdb.towers).filter(t => t.callT > 0).length); };
              let tir = 0; for (let i = 0; i < 2400 && tdb.waveRunning; i++) { const Q = Object.values(tdb.towers).filter(t => t.callT > 0.06).map(t => [t, t.sorollN]); tdbUpdate(0.05); for (const [t, k] of Q) if (t.sorollN > k) tir++; } tdbCallen = n0; return [c, mx, tir]; }""")
            ok(f"{N}: es callen, tres com a molt i sense disparar", s[0] > 0 and s[1] <= 3 and s[2] == 0, s)
            ev("() => { tdbRender(); }"); ok(f"{N}: es veu la barra", ev("$('tdb-soroll').getBoundingClientRect().width > 100"))
            # guanyar-lo: l'última onada, amb el cap
            w = ev("""() => { if (tdb.waveRunning) { tdb.spawnQueue = []; tdb.enemies.forEach(e => e.el.remove()); tdb.enemies = []; tdbWaveDone(); } tdb.wave = 29; tdb.pause = 0; tdbStartWave(); const caps = tdb.spawnQueue.filter(q => TD_ENEMIES[q[0]].boss).length; tdb.spawnQueue = []; tdb.enemies = []; tdb.lastKill = null; const s0 = td.pergamins ? JSON.stringify(td.pergamins) : ''; tdbWaveDone(); return [caps, tdb.won, tdNiv(1).e, tdb.end.prize.name, s0 === JSON.stringify(td.pergamins)]; }""")
            ok(f"{N}: a la 30, el cap i la peça", w == [1, True, 2, "La lent" if sala == "informatic" else "Terra viva", True], w); pg.wait_for_timeout(1500); foto(pg, f"final_{sala}_{vw}")
            pg.click("#tdb-end-lobby"); pg.wait_for_timeout(700); ok(f"{N}: del final, al plànol", ev("!$('ship').hidden && !$('ship-info').hidden && !!document.querySelector(\"[data-nivell='munta']\")")); foto(pg, f"munta_{sala}_{vw}")
            ev("td.saber = 10"); pg.click("[data-nivell='munta']"); ok(f"{N}: sense saber no es munta", ev("!tdPecaTe(0) && td.saber === 10"))
            ev("td.saber = TD_PECES_PREU[0] + 10000; tdSave()"); pg.click("[data-nivell='munta']"); pg.wait_for_timeout(1100); foto(pg, f"muntada_{sala}_{vw}"); ample("plànol")
            ok(f"{N}: muntada, pagada, i un cor més", ev("tdPecaTe(0) && td.saber === 10000 && tdAmistat('tofol') === 40 && !tdSecretObert(TD_WORLDS.find(w => w.secret))"), ev("[td.estacio, td.saber, tdAmistat('tofol')]"))
            ok(f"{N}: es guarda", ev("() => { const r = JSON.parse(localStorage.getItem(TD_SAVE_KEY)).estacio; return r.niv[1].e === 3; }"))
        # partides velles i trencades, i la web
        ok(f"{vw}: qui havia parlat amb Tòfol abans de la nota, encara no el coneix", ev("() => { const r = JSON.parse(localStorage.getItem(TD_SAVE_KEY)); r.estacio = { fetes: 0, obert: 0 }; r.npc = { amis: { tofol: 1 }, vist: { tofol0: 5 } }; td = tdNewState(); tdLoad(JSON.stringify(r)); return !tdNpcConegut('tofol') && !tdAmistat('tofol'); }"))
        ok(f"{vw}: partida d'abans o trencada", ev("() => JSON.stringify([undefined, { fetes: 1, obert: 2, peca: 2 }, { nota: 'x', niv: { 1: { e: 9, falla: -2 }, 9: { e: 1 }, 3: null } }, { nota: 5, niv: [] }].map(tdEstacioNet))") == '[{"nota":0,"niv":{}},{"nota":1,"niv":{"1":{"e":3,"falla":0,"ajuda":0,"llegida":0},"2":{"e":2,"falla":0,"ajuda":0,"llegida":0}}},{"nota":1,"niv":{"1":{"e":3,"falla":0,"ajuda":0,"llegida":0}}},{"nota":5,"niv":{}}]')
        ok(f"{vw}: sense errors", not errs, errs[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL: {mal}")
