# La llum de veres (prova; js/td/llum-viva.js): el botó, que els tocs cauen on toca amb la càmera moguda, un sol context i tornar a la llum pintada. Ús: python3 tools/proves/llumviva.py [carpeta]
# (Sense targeta gràfica va molt a poc a poc: ací no es mesura com de fluid va)
import sys
from base import *
mal = []; out = sys.argv[1] if len(sys.argv) > 1 else None
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
with sync_playwright() as p:
    for vw, vh in ((1440, 860), (390, 844)):
        b, pg, er, _ = open_page(p, vw, vh, mobile=vw < 500); ev = pg.evaluate; pg.set_default_timeout(120000); foto = lambda n: out and pg.screenshot(path=f"{out}/lv_{n}{vw}.png")
        ev("async () => { await tdAct2Load(); tdDev.unlockAll(); setDevOpen(false); tdFestes = () => []; for (const k in TD_COMICS) td.comics[k] = 1; td.notes = {}; Object.defineProperty(tdLV.fi, 'k', { get: () => 0.35, set() {} }); tdOpenLobby('informatic'); }"); pg.wait_for_timeout(900)
        ok(f"{vw}: de sèrie, la llum pintada, i el botó hi és", ev("!tdLV.on && !document.querySelector('.lv') && !!document.getElementById('lv-boto')"))
        ev("() => { window.n0 = 0; const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { if (t === 'webgl2') n0++; return g.call(this, t, ...a); }; }")
        ev("document.getElementById('lv-boto').click()"); pg.wait_for_function("document.querySelector('#td-lobby-scene.lv .lv-llenc')"); pg.wait_for_timeout(1500)
        ok(f"{vw}: es veu el llenç, i no està buit", ev("(() => { tdLV.sala.pinta(3); const c = tdLV.sala.M.c, d = document.createElement('canvas'); d.width = d.height = 16; const x = d.getContext('2d'); x.drawImage(c, 0, 0, 16, 16); return [...x.getImageData(0, 0, 16, 16).data].filter((v, i) => i % 4 < 3 && v > 25).length; })()") > 60)
        ev("() => { tdLV.quiet; tdLV.sala.cap = [0.25, -0.1]; tdLV.sala.cam = [0.25, -0.1]; tdLV.sala.pinta(3); document.querySelectorAll('.toast').forEach(t => t.remove()); }"); foto("sala")
        r = ev("""() => { const mal = [], svg = document.querySelector('#td-lobby-scene svg'); for (const g of svg.querySelectorAll('.td-egg')) { const e = TD_EGG[g.dataset.egg], m = svg.getScreenCTM(), x = m.a * (e.x + g._dx) + m.e, y = m.d * (e.y + g._dy) + m.f; if (tdEggAt(svg, x, y, true) !== e.id) mal.push(e.id); }
          for (const h of svg.querySelectorAll('.hub-hit')) { const q = h.getBoundingClientRect(); if (!hubPick(document.getElementById('td-lobby-scene'), q.x + q.width / 2, q.y + q.height / 2)) mal.push(h.dataset.td); } return mal; }"""); ok(f"{vw}: amb la càmera moguda, tot es pot tocar", not r, r)
        for _ in range(20): ev("() => { tdSpot('upgrades'); tdClosePanel(); }")
        pg.wait_for_timeout(1200); ok(f"{vw}: després de 20 finestres, un sol llenç i un sol context", ev("[document.querySelectorAll('#td-lobby-scene .lv-llenc').length, n0]") == [1, 1], ev("n0"))
        ev("() => { tdOpenBattle(1); tdb.mana = 99999; tdDeck('informatic').slice(0, 5).forEach((c, i) => tdbPlace(i, c)); document.getElementById('tdb-next').click(); }"); pg.wait_for_function("document.querySelector('#tdb-map.lv .lv-llenc')"); pg.wait_for_timeout(4000)
        ok(f"{vw}: el món 1, amb el llenç davall de les criatures", ev("document.querySelector('#tdb-map .lv-llenc').nextElementSibling.id") == "tdb-svg"); ev("document.querySelectorAll('.toast').forEach(t => t.remove())"); foto("mon")
        ev("document.getElementById('lv-boto').click()"); ok(f"{vw}: i es pot tornar a la pintada", ev("!tdLV.on && !document.querySelector('.lv') && getComputedStyle(document.getElementById('tdb-bgsvg')).visibility === 'visible' && !!document.querySelector('.tdb-ll')"))
        ok(f"{vw}: la tria no va a la partida", ev("!JSON.stringify(td).includes('llum-viva') && localStorage.getItem('estudi-llum-viva') === '0'")); ev("tdOpenBattle(2)"); pg.wait_for_timeout(300); ok(f"{vw}: a la resta de mons no hi ha botó", ev("(() => { return new Promise(r => setTimeout(() => r(!document.getElementById('lv-boto')), 1300)); })()"))
        ok(f"{vw}: sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
