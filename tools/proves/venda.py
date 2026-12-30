# Vendre una criatura i posar-la en un altre lloc: no ha de quedar res del que tenia al mapa, i la nova ha d'anar (Marc, 30/12: l'eruga d'expedició es quedava on era). Ús: python3 tools/proves/venda.py [id…]
from base import *
import sys
ids = sys.argv[1:]; mal = []
with sync_playwright() as p:
    b, pg, er, _ = open_page(p, 1280, 800); ev = pg.evaluate
    ev("async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.planets(); setDevOpen(false); closeRoom(); tdFestes = () => []; tdSave = () => {}; for (const k of tdComicKeys()) td.comics[k] = 1; }")
    L = ev("ids => Object.entries(TD_DEFENDERS).filter(([k, d]) => (!ids.length || ids.includes(k)) && !d.token && TD_WORLDS.some(w => w.mode === d.mode && !w.soon)).map(([k]) => k)", ids); n = 0
    for k in L:
        try:
            r = ev("""async k => { const M = TD_DEFENDERS[k].mode, W = TD_WORLDS.find(o => o.mode === M && !o.soon), D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
              if (tdb) tdStopBattle(); tdRoom = M; td.owned[k] ||= { copies: 1, level: 1, stars: 5 }; td.team = [k]; delete td.worlds[W.id]?.run; tdOpenBattle(W.id); if (!tdb) return null; tdb.god = true; tdb.mana = 1e7; tdb.wave = 5; tdb.last = 0; const B = tdb; B.stopUntil = 1e15;
              const P = tdb.paths[0], prop = W.slots.map((s, i) => { let m = 1e9; for (let d = 0; d < P.total; d += 20) m = Math.min(m, D(P.at(d), s)); return [m, i]; }).sort((a, b) => a[0] - b[0]).map(q => q[1]), A = prop[0], C = prop.find(i => D(W.slots[i], W.slots[A]) > 500) ?? prop.at(-1);
              const tipus = W.waves.flat().map(q => q[0]).find(t => !TD_ENEMIES[t].boss), corre = s => { for (let i = 0; i < s * 20; i++) { while (tdb.enemies.length < 6) { tdbSpawn(tipus, Math.random() * P.total * 0.8, false, P); } for (const e of tdb.enemies) { e.hp = e.maxHp = 1e9; if (e.dist > P.total - 200) e.dist = 200; } tdbUpdate(0.05); } };
              const neteja = () => { for (const e of [...tdb.enemies]) { e.el?.remove(); } tdb.enemies = []; for (let i = 0; i < 1000; i++) { tdbUpdate(0.05); if (tdb.enemies.length) { for (const e of tdb.enemies) e.el?.remove(); tdb.enemies = []; } } }, caixes = ["tdb-fx", "tdb-lines", "tdb-towers", "tdb-enemies", "tdb-proj"].map(i => $(i)).filter(Boolean), nodes = () => caixes.flatMap(c => [...c.children]);
              corre(1); neteja(); const abans = new Set(nodes()); if (!tdbPlace(A, k)) return null; corre(12); const t = tdb.towers[A]; if (!t) return null; tdbSell(t); for (const e of [...tdb.enemies]) e.el?.remove(); tdb.enemies = []; neteja(); await new Promise(r => setTimeout(r, 6000)); const queda = nodes().filter(x => !abans.has(x)).map(x => x.getAttribute("class") || x.tagName).filter(c => !c.includes("tdb-zone coral")); // (els coralls de la Gran Barrera duren 45 s: és el seu efecte)
             
              tdb.dmg = {}; tdb.mana = 1e7; const pot = tdbPlace(C, k); corre(14); const fa = !(TD_DEFENDERS[k].dmg > 0) || tdb.dmg[k] > 0, x = tdb.towers[C]; tdStopBattle(); return { queda: [...new Set(queda)], pot, fa, m: Math.min(...Array.from({ length: P.total / 20 | 0 }, (_, i) => D(P.at(i * 20), W.slots[C]))) | 0 }; }""", k)
        except Exception as e: r = {"queda": [], "pot": 0, "fa": 0, "x": str(e)[:200]}
        if r is None: print("--", k); continue
        n += 1
        if r["queda"] or not r["pot"] or not r["fa"]: mal.append(k); print("MAL", k, r)
    print(n, "criatures", er[:3]); b.close()
print("TOT BÉ" if not mal and not er else f"{len(mal)} MAL"); sys.exit(bool(mal or er))
