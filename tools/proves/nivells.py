# Els nivells secrets de l'Estació (js/td/nivells.js): la nota, descobrir-lo, jugar-lo, guanyar la peça i muntar-la; i la barra del soroll.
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
with sync_playwright() as p:
    for vw, vh in ((1440, 900), (390, 844)):
        b, pg, errs, _ = open_page(p, vw, vh); ev = pg.evaluate
        ev("async () => { tdDev.unlockAll(); tdDev.allCreatures(1); setDevOpen(false); await tdAct2Load(); for (const k in TD_COMICS) td.comics[k] = 1; }"); pg.wait_for_timeout(500)
        for sala, mon, sec, _g in QUI:
            N = f"{sala} {vw}"; ample = lambda q: ok(f"{N}: sense desplaçament horitzontal ({q})", ev("document.documentElement.scrollWidth <= innerWidth"))
            ev("s => { localStorage.setItem(CLOUD_WHO_KEY, s === 'forestal' ? 'parella' : 'comu'); tdShareOther = { data: { glac6: true, metro6: true, abyss6: true } }; if (tdb) tdStopBattle(); $('td-battle').hidden = true; $('td-lobby').hidden = true; tdRoom = s; tdDev.estacio(0); td.saber = 100000; }", sala)
            meu = ev("tdA2Room()"); ok(f"{N}: la sala de qui juga", meu == sala, meu)
            ok(f"{N}: abans de parlar amb Tòfol, cap nota", ev("tdNivellEstat(1) === 'res' && !tdMissatges().includes('pista1') && /parla amb ell/.test(tdPlanolText('p0', 0)[1])"))
            ev("tdDialegObri('tofol0')"); pg.wait_for_timeout(200); t = ev("tdlg.D.lin.map(l => l[2]).join(' ')"); ok(f"{N}: el que li diu Tòfol", ("terra viva" in t) == (sala == "forestal"), t[:80])
            ev("tdlg.D.lin.forEach(() => tdlgSencera()); tdlgUltima(); tdDialegTanca()"); pg.wait_for_timeout(200)
            ok(f"{N}: ha arribat la nota", ev("tdNivellEstat(1) === 'pista' && tdMissatges()[0] === 'pista1' && !tdMissatgeLlegit('pista1')"))
            ev("tdPlanolOpen()"); pg.click("[data-missatge='pista1']"); pg.wait_for_timeout(400); foto(pg, f"nota_{sala}_{vw}"); ample("nota")
            ok(f"{N}: nota llegida i sense ajuda", ev("tdMissatgeLlegit('pista1') && !document.querySelector('.tdn-mes')"))
            aj = ev("() => { const r = [0, 3, 6].map(f => { td.estacio.falla = f; return tdPistaAjuda(1); }); td.estacio.falla = 0; const v = td.npc.vist.tofol0; td.npc.vist.tofol0 = Date.now() - 1.2 * 864e5; r.push(tdPistaAjuda(1)); td.npc.vist.tofol0 = v; return r; }"); ok(f"{N}: l'ajuda, amb els intents i els dies", aj == [0, 1, 2, 1], aj)
            ok(f"{N}: el nivell, tancat fins que es descobrix", ev("id => { tdOpenBattle(id, true); return !tdb; }", sec))
            # descobrir-lo: posar criatures, acabar una onada
            prova = lambda ids, onada: ev("""([m, ids, o]) => { if (tdb) tdStopBattle(); delete td.worlds[m].run; tdCloseShip(false); tdOpenLobby(tdRoom); tdOpenBattle(m); tdb.speed = 0; tdb.mana = 1e6; tdb.nolim = true; ids.forEach((id, i) => tdbPlace(i, id)); tdb.wave = o - 1; tdb.estat = 'descans'; tdbStartWave(); tdb.spawnQueue = []; tdb.enemies = [];
              tdbWaveDone(); return [Object.keys(tdb.towers).length, td.estacio.obert, td.estacio.falla, !!$('tdn-clivell')]; }""", [mon, ids, onada])
            cr = ev("s => { const F = tdFieldsOf(s), un = f => Object.keys(TD_DEFENDERS).find(k => TD_DEFENDERS[k].subj === f && !tdUniq(k) && tdModeOf(k) === s && td.owned[k]); td.team = F.map(un); return td.team; }", sala)
            be = cr[:3] if sala == "informatic" else cr; no = cr if sala == "informatic" else [cr[0], cr[0], cr[1], cr[2]]
            r = prova(no, 15); ok(f"{N}: amb unes altres criatures, un intent", r[1:] == [0, 1, False], r)
            r = prova(be, 14); ok(f"{N}: a l'onada 14 encara no", r[1:] == [0, 1, False], r)
            r = prova(be, 15); ok(f"{N}: a la 15, es descobrix", r[1:] == [1, 0, True], r); pg.wait_for_timeout(1500); foto(pg, f"clivell_{sala}_{vw}"); ample("clavill")
            pg.click("[data-tdn='no']"); ev("tdStopBattle(); tdCloseBattle()"); pg.wait_for_timeout(300); ok(f"{N}: ix a la llista de mons", ev("id => !!document.querySelector(`[data-play='${id}']`) || (tdOpenLobby(tdRoom), tdWorldsHtml().includes(`data-play=\"${id}\"`))", sec))
            ev("$('td-lobby').hidden = true; tdOpenShip('control'); tdPlanolOpen()"); pg.wait_for_timeout(300); foto(pg, f"obert_{sala}_{vw}"); pg.click("[data-nivell='entra']"); pg.wait_for_timeout(500)
            ok(f"{N}: s'hi entra del plànol", ev("id => tdb?.world.id === id && !$('td-battle').hidden && $('ship').hidden && tdbWaveCount() === 30", sec))
            # el soroll
            s = ev("""() => { tdb.speed = 0; tdb.god = true; tdb.mana = 1e6; tdb.nolim = true; const E = td.team; for (let i = 0; i < 14; i++) tdbPlace(i, E[i % E.length]); if (!tdb.waveRunning) { tdb.wave = 20; tdbStartWave(); } let c = 0, mx = 0, n0 = tdbCallen; tdbCallen = () => { n0(); c++; mx = Math.max(mx, Object.values(tdb.towers).filter(t => t.callT > 0).length); };
              let tir = 0; for (let i = 0; i < 2400 && tdb.waveRunning; i++) { const Q = Object.values(tdb.towers).filter(t => t.callT > 0.06).map(t => [t, t.sorollN]); tdbUpdate(0.05); for (const [t, k] of Q) if (t.sorollN > k) tir++; } tdbCallen = n0; return [c, mx, tir]; }""")
            ok(f"{N}: es callen, tres com a molt i sense disparar", s[0] > 0 and s[1] <= 3 and s[2] == 0, s)
            ev("() => { tdbRender(); }"); ok(f"{N}: es veu la barra", ev("$('tdb-soroll').getBoundingClientRect().width > 100"))
            # guanyar-lo: l'última onada, amb el cap
            w = ev("""() => { if (tdb.waveRunning) { tdb.spawnQueue = []; tdb.enemies.forEach(e => e.el.remove()); tdb.enemies = []; tdbWaveDone(); } tdb.wave = 29; tdb.pause = 0; tdbStartWave(); const caps = tdb.spawnQueue.filter(q => TD_ENEMIES[q[0]].boss).length; tdb.spawnQueue = []; tdb.enemies = []; tdb.lastKill = null; const s0 = td.pergamins ? JSON.stringify(td.pergamins) : ''; tdbWaveDone(); return [caps, tdb.won, td.estacio.peca, tdb.end.prize.name, s0 === JSON.stringify(td.pergamins)]; }""")
            ok(f"{N}: a la 30, el cap i la peça", w == [1, True, 1, "La lent" if sala == "informatic" else "Terra viva", True], w); pg.wait_for_timeout(1500); foto(pg, f"final_{sala}_{vw}")
            pg.click("#tdb-end-lobby"); pg.wait_for_timeout(700); ok(f"{N}: del final, al plànol", ev("!$('ship').hidden && !$('ship-info').hidden && !!document.querySelector(\"[data-nivell='munta']\")")); foto(pg, f"munta_{sala}_{vw}")
            ev("td.saber = 10"); pg.click("[data-nivell='munta']"); ok(f"{N}: sense saber no es munta", ev("td.estacio.fetes === 0 && td.saber === 10"))
            ev("td.saber = 50000; tdSave()"); pg.click("[data-nivell='munta']"); pg.wait_for_timeout(1100); foto(pg, f"muntada_{sala}_{vw}"); ample("plànol")
            ok(f"{N}: muntada, pagada, i un cor més", ev("td.estacio.fetes === 1 && td.saber === 10000 && tdAmistat('tofol') === 2 && !tdSecretObert(TD_WORLDS.find(w => w.secret))"), ev("[td.estacio, td.saber, tdAmistat('tofol')]"))
            ok(f"{N}: es guarda", ev("() => { const r = JSON.parse(localStorage.getItem(TD_SAVE_KEY)).estacio; return r.fetes === 1 && r.peca === 1 && r.obert === 1; }"))
        # partides velles i trencades, i la web
        ok(f"{vw}: partida d'abans o trencada", ev("""() => { const k = localStorage.getItem(TD_SAVE_KEY), R = [undefined, { fetes: 2 }, { fetes: 'x', obert: -4, peca: 99, falla: null }].map(e => { const r = JSON.parse(k); if (e) r.estacio = e; else delete r.estacio; localStorage.setItem(TD_SAVE_KEY, JSON.stringify(r)); td.estacio = { fetes: 0 }; tdLoad(); return JSON.stringify(td.estacio); }); localStorage.setItem(TD_SAVE_KEY, k); tdLoad(); return window.RR = R, R[0] === '{"fetes":0,"obert":0,"peca":0,"llegida":0,"falla":0}' && R[1] === '{"fetes":2,"obert":0,"peca":0,"llegida":0,"falla":0}' && R[2] === '{"fetes":0,"obert":0,"peca":7,"llegida":0,"falla":0}'; }"""), ev("window.RR"))
        ok(f"{vw}: sense errors", not errs, errs[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL: {mal}")
