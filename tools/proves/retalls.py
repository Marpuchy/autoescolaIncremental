# Els dibuixos amb retalls (clip-path) no es repetixen l'id: si no, amb una còpia amagada, ixen quadrats. Ús: python3 tools/proves/retalls.py
from base import *
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
with sync_playwright() as p:
    b, pg, er, _ = open_page(p, 1440, 860); ev = pg.evaluate
    ev("async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.allCreatures(1); tdDev.planets(); setDevOpen(false); closeRoom(); tdFestes = () => []; for (const w of TD_WORLDS) td.worlds[w.id] = { best: 100, clears: 1 }; }")
    ok("dues còpies de cada criatura i distracció, cap id repetit", not (L := ev("""() => { const mal = [], ids = s => [...s.matchAll(/\\sid="([^"]+)"/g)].map(m => m[1]);
      const mira = (n, f) => { const a = ids(f()), b = new Set(ids(f())); if (a.some(i => b.has(i))) mal.push(n); };
      for (const id of Object.keys(TD_DEFENDERS)) { mira(id, () => tdCreatureSvg(id)); if (TD_DEFENDERS[id].rar === "mh") for (let k = 0; k < 5; k++) try { mira(id + k, () => tdFormSvg(id, k)); } catch (e) { mal.push(id + k + e); } }
      for (const id of Object.keys(TD_ENEMIES)) mira(id, () => tdEnemySvg(id)); return mal; }""")), L)
    # el cas de Marc: una còpia amagada davant, i l'Iceberg al combat
    ev("""() => { const d = document.createElement("div"); d.style.display = "none"; d.innerHTML = tdCreatureSvg("iceberg"); document.body.prepend(d);
      const w = TD_WORLDS.find(w => w.id === 601); tdRoom = w.mode; tdOpenBattle(w.id); tdb.mana = 1e6; tdb.god = true; tdbPlace(0, "iceberg"); const t = Object.values(tdb.towers)[0]; t.svg.style.setProperty("--fons", 0.9); }"""); pg.wait_for_timeout(1200)
    ok("l'Iceberg és al mapa i el seu retall és el seu", ev("(() => { const s = Object.values(tdb.towers)[0].svg, g = s.querySelector('[clip-path]'), id = g.getAttribute('clip-path').slice(5, -1); return document.querySelectorAll('#' + id).length === 1 && s.contains(document.getElementById(id)); })()"))
    q = ev("(() => { const r = Object.values(tdb.towers)[0].svg.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; })()"); pg.screenshot(path="/tmp/iceberg.png", clip=dict(x=q[0] - 20, y=q[1] - 20, width=q[2] + 40, height=q[3] + 40))
    ok("sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
