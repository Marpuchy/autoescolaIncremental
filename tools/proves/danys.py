# Prova de danys: cada criatura sola (Nv. 1, ★1) contra distraccions immortals i neutres (cap element feble ni fort),
# en 4 situacions, mitjana de 2 llavors:
#   molts: 40 per tot el camí · grup: 3 a la meitat de l'abast · lluny: 3 a la vora · equip: el que afig a 4 companyes
# Ús: python3 tools/proves/danys.py eixida.json [sales, p. ex. mti,mtf] [ids separats per comes]
import sys, os, json
sys.path.insert(0, os.environ.get("REV", "/home/claude/rev"))
from base import *
OUT = sys.argv[1]; ROOMS = (sys.argv[2] if len(sys.argv) > 2 else "mti,mtf").split(","); ONLY = sys.argv[3].split(",") if len(sys.argv) > 3 else None
JS = """([id, room, sc, seed]) => {
  let r = seed; Math.random = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const d = TD_DEFENDERS[id], W = TD_WORLDS.find(w => w.mode === room && !w.soon && !w.event);
  // companyes sense control (les que ajunten o paren distraccions immortals inflen molt les de zona)
  const refs = ({ mti: ["transformador", "bracrobot", "radarvel", "drondebug"], mtf: ["dentlleo", "colom", "puntverd", "mapatxe"] }[room]
    || Object.keys(TD_DEFENDERS).filter(k => tdModeOf(k) === room && TD_DEFENDERS[k].role === "single" && !tdUniq(k) && ["comu", "rar", "epic", "llegendari"].includes(TD_DEFENDERS[k].rar))).filter(k => k !== id).slice(0, 4);
  for (const k of [id, ...refs]) td.owned[k] = { copies: 1, level: 1, stars: 1 };
  tdRoom = room; if (tdb) tdStopBattle(); td.worlds = {}; td.suits.on = {}; td.equipped = [];
  td.team = td.team.filter(k => tdModeOf(k) !== room).concat(tdUniq(id) ? [] : [id], refs); td.uniqTeam[room] = tdUniq(id) ? [id] : [];
  tdOpenBattle(W.id); if (!tdb) return null; tdb.speed = 0; tdb.god = true; tdb.mana = 1e6;
  const P = tdb.paths[0], dmin = sl => { let m = 1e9; for (let s = 0; s <= P.total; s += 10) { const [x, y] = P.at(s); m = Math.min(m, Math.hypot(x - sl[0], y - sl[1])); } return m; };
  const ord = tdb.world.slots.map((sl, i) => [dmin(sl), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]), si = ord[0], team = sc === "equip" || sc === "base";
  if (sc !== "base") { tdbPlace(si, id); if (!tdb.towers[si]) return null; }
  if (team) refs.forEach((k, i) => tdbPlace(ord.slice(1).sort((a, b) => Math.hypot(tdb.world.slots[a][0] - tdb.world.slots[si][0], tdb.world.slots[a][1] - tdb.world.slots[si][1]) - Math.hypot(tdb.world.slots[b][0] - tdb.world.slots[si][0], tdb.world.slots[b][1] - tdb.world.slots[si][1]))[i], k));
  const [tx, ty] = tdb.world.slots[si], R = tdStats(id, 0, tdbPl()).range;
  let lo = 0, hi = P.total - 30;
  if (sc === "grup" || sc === "lluny") { const want = sc === "grup" ? [0, 0.5] : [0.7, 1], ok = [];
    for (let s = 0; s <= P.total; s += 5) { const [x, y] = P.at(s), q = Math.hypot(x - tx, y - ty) / Math.min(R, 600); if (q >= want[0] && q <= want[1]) ok.push(s); }
    if (!ok.length) { tdStopBattle(); return null; }
    let best = [ok[0], ok[0]], cur = [ok[0], ok[0]]; for (const s of ok.slice(1)) { if (s - cur[1] <= 10) cur[1] = s; else cur = [s, s]; if (cur[1] - cur[0] > best[1] - best[0]) best = [...cur]; }
    [lo, hi] = best; if (hi - lo < 40) { lo = Math.max(0, lo - 20); hi += 20; } }
  const few = sc === "grup" || sc === "lluny", n = few ? 3 : 40, gap = few ? Math.max(10, (hi - lo) / 3) : Math.min(28, hi / 40);
  for (let k = 0; k < n; k++) tdbSpawn("notificacio", lo + k * gap);
  for (const e of tdb.enemies) { e.hp = e.maxHp = 1e9; e.def = { ...e.def, speed: 60, sleep: null, weak: null, strong: null }; }
  const T = 40;
  for (let s = 0; s < T; s += 0.05) { for (const e of tdb.enemies) { if (e.dist > hi) e.dist = lo; if (few && e.dist < lo) e.dist = lo; } tdbUpdate(0.05); }
  const dmg = tdb.enemies.reduce((s, e) => s + (1e9 - Math.max(0, e.hp)), 0); tdStopBattle(); return dmg / T; }"""
with sync_playwright() as p:
    b, pg, e, t = open_page(p, 1440, 900)
    pg.evaluate("()=>{tdDev.unlockAll(); tdDev.allCreatures(1); tdDev.act2(); setDevOpen(false); closeRoom();}"); pg.wait_for_timeout(1500)
    info = pg.evaluate("()=>Object.fromEntries(Object.entries(TD_DEFENDERS).map(([k,d])=>[k,{name:d.name,rar:d.rar,mode:tdUniq(k)?'*':tdModeOf(k),cost:d.cost,el:d.el,range:d.range,dmg:d.dmg}]))")
    res = []
    for room in ROOMS:
        for i, d in info.items():
            if ONLY and i not in ONLY or not ONLY and d["mode"] not in (room, "*"): continue
            if ONLY and d["mode"] not in (room, "*"): continue
            o = dict(id=i, room=room, **d)
            for sc in ("molts", "grup", "lluny", "equip", "base"):
                v = [x for x in (pg.evaluate(JS, [i, room, sc, s]) for s in (11, 222)) if x is not None]
                o[sc] = sum(v) / len(v) if v else None
            o["equip"] = o["equip"] - o["base"] if o["equip"] is not None and o["base"] else None
            res.append(o)
            print(f"{room} {d['name'][:26]:26} {d['rar']:10} {d['el']:9}", *(f"{sc} {o[sc]:7.1f}" if o[sc] is not None else f"{sc}      —" for sc in ("molts", "grup", "lluny", "equip")), flush=True)
    # el que troba cada element als mons del planeta (vida × quantitat de cada distracció a les onades): multiplicador mitjà
    mult = pg.evaluate("""rooms => Object.fromEntries(rooms.map(room => { const M = {}, tot = {}; for (const w of TD_WORLDS.filter(w => w.mode === room && !w.soon && !w.event && !w.secret)) for (const wv of w.waves) for (const [t, n] of wv) { const E = tdEnemy(t); if (E.boss) continue; for (const el of Object.keys(TD_ELEMENTS)) { M[el] = (M[el] || 0) + E.hp * n * tdElemMult(E, el); tot[el] = (tot[el] || 0) + E.hp * n; } } return [room, Object.fromEntries(Object.keys(M).map(k => [k, +(M[k] / tot[k]).toFixed(2)]))]; }))""", ROOMS)
    print("multiplicador mitjà per element:", mult)
    json.dump({"res": res, "mult": mult}, open(OUT, "w")); print("errors:", e[:3]); b.close()
