# El que es posa al camí (TD_STRUCTS), a tots els mons i buits: damunt del camí, ben de través, i una cosa per tram tort. També quan el Batec canvia les criatures de lloc. Ús: python3 tools/proves/camins.py
from base import *
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
with sync_playwright() as p:
    b, pg, er, _ = open_page(p, 1280, 800); ev = pg.evaluate
    ev("async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.allCreatures(1); tdDev.planets(); setDevOpen(false); closeRoom(); tdFestes = () => []; tdSave = () => {}; for (const k of tdComicKeys()) td.comics[k] = 1; }")
    r = ev("""() => { const mal = {}; let n = 0; for (const W of TD_WORLDS) { if (!W.paths || !W.slots?.length) continue; const E = [];
      for (const ext of [false, true]) { if (ext && !W.ext) continue; tdb = { world: { ...W, base: W, extended: ext, slots: ext ? [...W.slots, ...(W.ext.slots || [])] : W.slots } }; tdb.paths = tdbWorldPaths(ext ? { ...W, paths: W.paths.map((q, i) => [...(W.ext.pres?.[i] || []), ...q]) } : W).map(tdbPath);
        tdb.world.slots.forEach((_, i) => { const L = tdbFireSpots(i, 300), trams = new Set(); for (const f of L) { n++; let best = null; for (const P of tdb.paths) for (const s of P.segs) { const dx = (s.x1 - s.x0) / s.len, dy = (s.y1 - s.y0) / s.len, u = Math.max(0, Math.min(s.len, (f.x - s.x0) * dx + (f.y - s.y0) * dy)), d = Math.hypot(s.x0 + dx * u - f.x, s.y0 + dy * u - f.y), c = Math.abs(Math.cos(f.ang) * dx + Math.sin(f.ang) * dy); if (!best || d < best.d - 0.5 || (d < best.d + 0.5 && c < best.c)) best = { d, c, s }; }
            if (best.d > 2) E.push(`buit ${i}: fora del camí ${best.d.toFixed(0)}`); if (best.c > 0.03) E.push(`buit ${i}: tort ${best.c.toFixed(2)}`); if (f.dist > 301) E.push(`buit ${i}: lluny`);
            if (tdbTort(best.s)) { const k = [best.s.x0, best.s.y0, best.s.x1, best.s.y1].join(); if (trams.has(k)) E.push(`buit ${i}: dos al mateix tram`); trams.add(k); } } }); }
      if (E.length) mal[W.id] = E.slice(0, 3); } tdb = null; return [n, mal]; }""")
    ok(f"{r[0]} llocs: damunt del camí i de través", not r[1], r[1])
    r = ev("""() => { const W = TD_WORLDS.find(o => o.id === 906), mal = []; tdRoom = 'fjf'; tdb = tdbNou(W, { idle: false, lives: 20, mana: 1e9 }); tdbBuildView(); tdbShow(); tdb.god = true; tdb.mana = 1e9; tdb.wave = 100; const I = Object.keys(TD_DEFENDERS).filter(k => Object.values(TD_STRUCTS).some(s => s.match(TD_DEFENDERS[k]))); I.forEach((c, i) => tdbPlace(i, c));
      const pas = n => { for (let i = 0; i < n; i++) { if (!tdb.enemies.length) tdbSpawn('volva', 0, false, null); for (const e of tdb.enemies) { e.hp = e.maxHp = 1e9; e.dist = Math.min(e.dist, 500); } tdbUpdate(0.05); } }; const b = tdb.batecs || 0; let k = 0; while ((tdb.batecs || 0) < b + 2 && k++ < 1500) pas(1); pas(3);
      for (const t of Object.values(tdb.towers)) { const F = tdbFireSpots(t.slot, t.stats.range), a = o => F.some(f => Math.hypot(f.x - o.x, f.y - o.y) < 3); for (const o of [...(t.lines || []), t.bridge, t.tape, ...(t.zones || []), ...(t.smart || []), ...(tdb.tanques || []).filter(q => q.t === t)].filter(Boolean)) if (!a(o)) mal.push(t.id); if (F.length && ['line'].includes(TD_DEFENDERS[t.id].role) && t.lines.length !== F.length) mal.push(t.id + ': línies'); }
      tdStopBattle(); return [...new Set(mal)]; }"""); ok("després de dos batecs, tot és on toca", not r, r)
    ok("sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
