# Cada distracció i cada cap, al seu món: la vida sempre és un número i cap dibuix es queda al mapa quan ja no hi és
# (Marc, 28/12: el Disc ple es quedava plantat a l'entrada; compartia el nom d'una habilitat amb l'Embós de l'Estació). Ús: python3 tools/proves/enemics.py
import sys
from base import *
mal = []
with sync_playwright() as p:
    b, pg, er, _ = open_page(p, 1440, 860); ev = pg.evaluate; pg.set_default_timeout(600000)
    ev("async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.allCreatures(1); tdDev.planets(); setDevOpen(false); closeRoom(); tdFestes = () => []; for (const k in TD_COMICS) td.comics[k] = 1; tdDev.estacioTot(); tdPrimForca = { dia: 30, hora: 12 }; }")
    for w in ev("TD_WORLDS.filter(w => !w.soon && !w.event && w.waves).map(w => w.id)"):
        r = ev("""async w => { const W = TD_WORLDS.find(o => o.id === w), mal = []; for (let n = 1; n < 8; n++) tdNiv(n).e = W.secret ? 1 : 3; tdRoom = W.mode; tdOpenBattle(w); if (!tdb) return tdWorldShut(W) ? ["tancat"] : ["no s'obri"]; tdb.god = true;
          const T = [...new Set(W.waves.flat().map(o => o[0]))]; tdb.wave = 5; for (const t of T) for (const d of TD_ENEMIES[t].boss ? [120] : [40, 90, 150]) tdbSpawn(t, d);
          for (let i = 0; i < 400; i++) { try { tdbUpdate(0.05); } catch (e) { mal.push(String(e.stack || e).slice(0, 200)); break; } for (const e of tdb.enemies) if (!Number.isFinite(e.hp) || !Number.isFinite(e.dist)) mal.push(e.type); if (mal.length) break; }
          tdbRender(); await new Promise(r => setTimeout(r, 30)); for (const g of document.querySelectorAll("#tdb-enemies > .tdb-enemy:not(.dying):not(.holo-off)")) if (!tdb.enemies.some(e => e.el === g)) mal.push("dibuix orfe: " + g.querySelector("svg")?.getAttribute("class"));
          tdStopBattle(); return [...new Set(mal)]; }""", w)
        if r: mal.append((w, r)); print("MAL", w, r)
    e2 = [e for e in er if "supabase" not in e]
    if e2: mal.append(e2[:5]); print("MAL errors", e2[:5])
    b.close()
print("TOT BÉ" if not mal else f"{len(mal)} MAL"); sys.exit(bool(mal))
