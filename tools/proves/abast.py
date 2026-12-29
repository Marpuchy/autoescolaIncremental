# Danys per situació: cada criatura sola (Nv. 1, ★1) contra distraccions immortals i neutres. Dany per segon.
#   c1, c3: 1 i 3 a prop (fins a 170) · l1, l3: 1 i 3 lluny (260-400) · g8: un grup de 8 junt, a prop · m40: 40 per tot el camí · cap: un cap, a prop
# Ús: python3 tools/proves/abast.py eixida.json sala [ids separats per comes] [món]
import sys, json
from base import *
OUT, ROOM = sys.argv[1], sys.argv[2]; ONLY = sys.argv[3].split(",") if len(sys.argv) > 3 and sys.argv[3] else None; MON = int(sys.argv[4]) if len(sys.argv) > 4 else 0
JS = """([id, room, sc, seed, mon]) => { let r = seed; Math.random = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const W = TD_WORLDS.find(w => mon ? w.id === mon : w.mode === room && !w.soon && !w.event); td.owned[id] = { copies: 1, level: 1, stars: 1 }; tdRoom = room; if (tdb) tdStopBattle(); td.suits.on = {}; td.equipped = [];
  tdb = tdbNou(W, { idle: false, lives: 20, mana: 1e9 }); tdbBuildView(); tdbShow(); tdb.speed = 0; tdb.god = true; tdb.mana = 1e9; tdb.wave = 5;
  const banda = sc[0] === "l" ? [260, 400] : [0, 170], P0 = tdb.paths, trams = (sl, [a, b]) => { let best = null; for (const P of P0) { let cur = null; for (let s = 0; s <= P.total; s += 5) { const [x, y] = P.at(s), q = Math.hypot(x - sl[0], y - sl[1]); if (q >= a && q <= b) { cur ? cur.hi = s : cur = { P, lo: s, hi: s }; if (!best || cur.hi - cur.lo > best.hi - best.lo) best = { ...cur }; } else cur = null; } } return best; };
  const punt = W.slots.map((s, i) => { const a = trams(s, [0, 170]), b = trams(s, [260, 400]); return a && b ? [Math.min(a.hi - a.lo, 260) + Math.min(b.hi - b.lo, 260), i] : [0, i]; }).sort((a, b) => b[0] - a[0]), si = punt[0][1];
  tdbPlace(si, id); const t = tdb.towers[si]; if (!t) return null; const T0 = trams(W.slots[si], banda), n = { c1: 1, c3: 3, l1: 1, l3: 3, g8: 8, m40: 40, cap: 1 }[sc], tot = sc === "m40", P = tot ? P0[0] : T0.P, lo = tot ? 0 : T0.lo, hi = tot ? P.total - 30 : T0.hi, gap = tot ? hi / 40 : sc === "g8" ? Math.min(22, (hi - lo) / 8) : Math.min(45, (hi - lo) / n);
  for (let k = 0; k < n; k++) { tdbSpawn("notificacio", lo + k * gap, false, P); const e = tdb.enemies.at(-1); e.hp = e.maxHp = 1e9; e.def = { ...e.def, speed: 45, sleep: null, weak: null, strong: null, boss: sc === "cap" }; e.dir = 1; }
  const T = 60; for (let s = 0; s < T; s += 0.05) { for (const e of tdb.enemies) if (e.dist > hi || e.dist < lo) e.dist = e.dist > hi ? lo : lo + 1; tdbUpdate(0.05); }
  const d = tdb.enemies.reduce((s, e) => s + (1e9 - Math.max(0, e.hp)), 0); tdStopBattle(); return d / T; }"""
SC = ("c1", "c3", "g8", "l1", "l3", "m40", "cap")
with sync_playwright() as p:
    b, pg, er, _ = open_page(p, 1440, 900)
    pg.evaluate("async room => { await tdAct2Load(); tdDev.unlockAll(); tdDev.allCreatures(1); tdDev.uniques?.(); tdDev.planets(); setDevOpen(false); closeRoom(); tdFestes = () => []; tdSave = () => {}; for (const w of TD_WORLDS) td.worlds[w.id] = { best: 100, clears: 1 }; const f = tdWoundOf; tdWoundOf = id => tdPlanetOf(tdModeOf(id)) === 'metropoli' && TD_MH_ORIG(id)?.rar === 'mh' ? 4 : null; tdRoom = room; tdMhApply(); }", ROOM)
    info = pg.evaluate("room => Object.fromEntries(Object.entries(TD_DEFENDERS).map(([k, d]) => [k, { name: d.name, rar: d.rar, mode: tdUniq(k) ? '*' : tdModeOf(k), range: d.range, cost: d.cost, el: d.el }]))", ROOM); res = []
    for i, d in info.items():
        if (ONLY and i not in ONLY) or (not ONLY and d["mode"] != ROOM): continue
        o = dict(id=i, **d)
        for sc in SC:
            v = [x for x in (pg.evaluate(JS, [i, ROOM, sc, s, MON]) for s in (11, 222)) if x is not None]; o[sc] = round(sum(v) / len(v), 1) if v else None
        res.append(o); print(f"{d['name'][:26]:26} {d['rar']:10} R{d['range']:<5}", *(f"{sc} {o[sc] if o[sc] is not None else 0:6.0f}" for sc in SC), flush=True)
    json.dump(res, open(OUT, "w")); print("errors:", er[:3]); b.close()
