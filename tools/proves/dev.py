# La finestra del mode desenvolupador (js/td/dev-panell.js): totes les pestanyes, el buscador, els valors i el «desbloquejar-ho tot». Ús: python3 tools/proves/dev.py [carpeta]
import sys
from base import *
D = sys.argv[1] if len(sys.argv) > 1 else None
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
with sync_playwright() as p:
    for vw, vh in ((1440, 860), (390, 844)):
        b, pg, er, _ = open_page(p, vw, vh); ev = pg.evaluate; mob = vw < 700
        pg.on("dialog", lambda d: d.accept())
        def foto(n):
            if D: pg.wait_for_timeout(250); ev("document.querySelectorAll('.toast').forEach(t => t.remove())"); pg.screenshot(path=f"{D}/{n}_{vw}.png")
        def obri(tab=None):
            if not ev("!!tdPanell"): ev("setDevOpen(true)"); pg.wait_for_timeout(100)
            if tab: pg.click(f".dp-nav [data-ptab='{tab}']"); pg.wait_for_timeout(120)
        ev("async () => { await tdAct2Load(); localStorage.setItem(CLOUD_WHO_KEY, 'marc'); cloudGet = () => Promise.reject(new Error('')); setDevOpen(false); for (const k in TD_COMICS) td.comics[k] = 1; tdOpenLobby('informatic'); }"); pg.wait_for_timeout(700)
        ok(f"{vw}: el botó de la sala l'obri", (pg.click("#td-lobby-top >> text=🛠"), ev("!!tdPanell && $('dev-console').hidden"))[1])
        for t in ev("Object.keys(TDP_TABS)"): obri(t); foto(t); r = ev("(() => { const c = tdPanell.querySelector('.dp-cos'); return [c.scrollWidth - c.clientWidth, c.children.length, /undefined|NaN|\\[object/.test(c.textContent)]; })()"); ok(f"{vw}: pestanya {t}", r[0] <= 0 and r[1] > 0 and not r[2], r)
        # desbloquejar-ho tot
        obri("inici"); pg.click("[data-pa='inici:Desbloquejar-ho tot']"); pg.wait_for_timeout(300)
        r = ev("[tdPecesFetes(), Object.keys(TD_NPCS).every(w => tdNpcViu(w) && tdCor(w) === 15 && !tdNpcIdo(w) && tdMisFetes(w) === (TD_SEN_VAN.includes(w) ? 2 : 3)), Object.keys(TD_ENCARRECS).every(tdEncFet), Object.keys(TD_DIALEGS).every(tdDialegVist), TD_WORLDS.filter(w => w.secret).every(w => td.worlds[w.id]?.clears), !!td.owned.falcosolar && !!td.owned.mantalba, Object.keys(TD_COMICS).every(k => td.comics[k]), tdA2Arrived('glacera')]"); ok(f"{vw}: desbloquejar-ho tot, amb l'Estació i les missions", r == [7, True, True, True, True, True, True, True], r)
        r2 = ev("(() => { const K = o => Object.keys(o).sort().map(k => o[k] && typeof o[k] === 'object' ? k + '{' + K(o[k]) + '}' : k + ':' + o[k]).join(), a = [K(td.npc), K(td.estacio)]; tdLoad(); const b = [K(td.npc), K(td.estacio)]; return a.join() === b.join() ? '' : a.join('|') + ' ### ' + b.join('|'); })()"); ok(f"{vw}: i en recarregar, igual", not r2, r2)
        # buscador i preferides
        obri(); pg.fill("[data-pq]", "jersei"); ok(f"{vw}: el buscador", ev("tdPanell.querySelectorAll('.dp-cos [data-pa]').length") >= 2 and ev("document.activeElement.dataset.pq") == "1"); foto("buscar"); pg.fill("[data-pq]", "gratacel frac"); ok(f"{vw}: el buscador troba criatures", ev("tdPanell.querySelectorAll('.dp-cos [data-pcrsi]').length") == 1); pg.fill("[data-pq]", "")
        obri("estacio"); pg.click("[data-pfav='estacio:Passa un dia']"); obri("inici"); ok(f"{vw}: preferides", ev("!![...tdPanell.querySelectorAll('section')][0].querySelector(\"[data-pa='estacio:Passa un dia']\")"))
        # valors
        obri("partida"); pg.fill("[data-pnum='saber']", "777"); pg.press("[data-pnum='saber']", "Tab"); ok(f"{vw}: el saber, escrit", ev("td.saber") == 777)
        obri("criatures"); pg.fill("[data-pf='cq']", "gratacel"); ok(f"{vw}: escriure el nom no perd el cursor", ev("document.activeElement.dataset.pf") == "cq"); id = ev("tdPanell.querySelector('[data-pcrno]').dataset.pcrno"); pg.click(f"[data-pcrno='{id}']"); ok(f"{vw}: llevar una criatura", not ev("i => !!td.owned[i]", id)); pg.click(f"[data-pcrsi='{id}']"); pg.fill(f"[data-pcr='{id}:level']", "7"); pg.press(f"[data-pcr='{id}:level']", "Tab"); ok(f"{vw}: donar-la i posar-li nivell", ev("i => td.owned[i].level", id) == 7)
        obri("estacio"); pg.select_option("[data-ptria='peca.3']", "1"); ok(f"{vw}: una peça, amb pista", ev("td.estacio.niv[3].e") == 1); pg.select_option("[data-ptria='peca.3']", "3"); pg.select_option("[data-ptria='enc.sabata']", "3"); ok(f"{vw}: un encàrrec, al pas 4", ev("tdEncN('sabata')") == 3); pg.select_option("[data-ptria='mis.ona']", "11"); ok(f"{vw}: una missió, al pas 2", ev("[tdMisFetes('ona'), tdMisPas('ona')].join()") == "1,1"); pg.select_option("[data-ptria='tria.rellotge']", "2"); ok(f"{vw}: una tria", ev("tdTriaMeua('rellotge')") == 2)
        ev("(() => { const e = tdPanell.querySelector(\"[data-pamis='set']\"); e.value = 60; e.dispatchEvent(new Event('change', { bubbles: true })); })()"); ok(f"{vw}: l'amistat", ev("tdCor('set')") == 6)
        obri("simular"); pg.select_option("[data-ptria='festa']", "reis"); ok(f"{vw}: una festa", ev("tdFestes().join()") == "reis"); pg.select_option("[data-ptria='festa']", ""); ok(f"{vw}: i la data de veres", ev("tdFestes === tdDevFesta0")); pg.click("text=Ha acabat la Metròpoli"); ok(f"{vw}: l'altra persona", ev("tdShareOther.data.metro6") is True)
        obri("eines"); pg.click("[data-pa='eines:Guardar un punt']"); ok(f"{vw}: un punt guardat", ev("tdDev.punts().length") == 1 and pg.locator("[data-ppunt='0']").count() == 1); pg.fill("[data-pf='cami']", "npc.amis.set"); pg.click("[data-pllig]"); ok(f"{vw}: llegir un valor", ev("$('dp-valor').value") == "60"); pg.fill("#dp-valor", "90"); pg.click("[data-pescriu]"); ok(f"{vw}: escriure'l", ev("td.npc.amis.set") == 90); pg.fill("#dp-valor", "{mal"); pg.click("[data-pescriu]"); ok(f"{vw}: un JSON dolent no toca res", ev("td.npc.amis.set") == 90)
        # combat
        obri("mons"); pg.select_option("[data-ptria='sala']", "informatic"); pg.fill("[data-ponada='1']", "4"); pg.click("[data-pentra='1']"); pg.wait_for_timeout(1200); ok(f"{vw}: entrar a un món per una onada", ev("!!tdb && !$('td-battle').hidden && tdb.world.id === 1 && tdb.wave >= 3"), ev("tdb && [tdb.world.id, tdb.wave]"))
        obri("combat"); foto("combat_viu"); n = ev("tdb.enemies.length + 0"); pg.fill("#dp-quants", "3"); pg.click("[data-ptrau]"); pg.wait_for_timeout(1000); ok(f"{vw}: traure enemics", ev("tdb.enemies.length") >= 2, [n, ev("tdb.enemies.length")]); pg.click("[data-pvel='0']"); d = ev("tdb.enemies[0]?.dist"); pg.wait_for_timeout(400); ok(f"{vw}: pausa", ev("tdb.enemies[0]?.dist") == d); pg.click("[data-pvel='1']"); pg.click("text=Cristall invencible"); ok(f"{vw}: invencible", ev("tdb.god") is True); ok(f"{vw}: estat en directe", "Onada" in ev("tdPanell.querySelector('.dp-cos .dp-viu').textContent")); ev("tdCloseBattle(false); tdOpenLobby('informatic')")
        # moure-la, tecla i persistència
        if not mob: B = pg.locator(".dp-cap b").bounding_box(); pg.mouse.move(B["x"] + 5, B["y"] + 5); pg.mouse.down(); pg.mouse.move(300, 200); pg.mouse.up(); ok("moure la finestra", abs(ev("tdPanell.getBoundingClientRect().left") - 280) < 30, ev("tdPanell.getBoundingClientRect().left"))
        ev("setDevOpen(false)"); pg.keyboard.press("º") if False else ev("document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'º', bubbles: true }))"); ok(f"{vw}: la tecla º", ev("!!tdPanell")); ev("setDevOpen(false)")
        ev("for (const k in TD_COMICS) td.comics[k] ||= 1; tdComic && tdComicClose(); tdCloseLobby(); tdOpenShip('control')"); pg.wait_for_timeout(300); pg.click("#dp-boto"); ok(f"{vw}: a la nau, el botó flotant", ev("!!tdPanell")); ok(f"{vw}: sense desplaçament de costat", ev("document.documentElement.scrollWidth <= innerWidth"))
        # cada acció, una a una (menys les que recarreguen)
        L = ev("tdpAccions().map(x => x.id).filter(i => !/partida d'abans|Recarregar|Copiar/.test(i))"); mals = []
        for i in L:
            e = ev("i => { tdpErr.length = 0; if (tdlg) { tdlg.D = { ...tdlg.D, despres: () => {} }; tdDialegTanca(); } if (tdMini) tdMiniTanca(false); if (tdComic) tdComicClose(); tdpA = tdpAccions(); try { tdpFes(i); } catch (x) { return x.message; } return tdpErr[0]?.m || ''; }", i); pg.wait_for_timeout(30)
            if e: mals.append((i, e))
        ok(f"{vw}: les {len(L)} accions, sense errors", not mals, mals[:6]); ok(f"{vw}: sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
