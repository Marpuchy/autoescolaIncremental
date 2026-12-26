# Petjada del combat: per a reordenar codi sense canviar res. Cada criatura (i cada forma de les Matrícules) lluita amb la mateixa llavor,
# amb els temporitzadors en temps de joc, i s'apunta cada colp, projectil i estat. Dues petjades iguals = el combat és idèntic.
# Ús: python3 tools/proves/petjada.py abans.json · (canviar el codi) · python3 tools/proves/petjada.py despres.json abans.json
import sys, json
from base import *
JS = r"""([ids, room, fase, stars, lvl, mon, onada]) => {
  const out = {};
  const real = [Math.random, window.setTimeout, performance.now, Date.now, window.clearTimeout];
  for (const id of ids) {
    let r = 4242, tm = 1e6, cua = [], nid = 1, h = 2166136261, n = 0, err = ""; const s = v => { v = String(v); for (let i = 0; i < v.length; i++) h = Math.imul(h ^ v.charCodeAt(i), 16777619); n++; };
    Math.random = () => (r = (r * 16807) % 2147483647) / 2147483647;
    window.setTimeout = (f, ms = 0) => { cua.push([tm + ms, nid, f]); return nid++; }; window.clearTimeout = i => { cua = cua.filter(q => q[1] !== i); };
    performance.now = () => tm; Date.now = () => 1.7e12 + tm;
    const d0 = tdbDamage, d1 = tdbKill;
    try {
      const W = mon ? TD_WORLDS.find(w => w.id === mon) : TD_WORLDS.find(w => w.mode === room && !w.soon && !w.event), base = tdBase(room);
      if (tdb) tdStopBattle(); td.worlds = {}; td.suits.on = {}; td.equipped = []; tdRoom = room; const pl = tdPlanetOf(room);
      if (fase) for (const w of TD_WORLDS) if (w.mode === room && !w.event) td.worlds[w.id] = { best: 100, clears: 1, scrolls: [] };
      td.a2.imbued = fase === 2 ? { [room]: true } : {};
      const mia = TD_DEFENDERS[id], forana = !tdUniq(id) && tdModeOf(id) !== room;
      if (forana) (td.a2.taken[TD_A2_PLANETS[pl].prev] ||= {})[base] = id;
      tdMhApply();
      td.owned[id] = { copies: 11, level: lvl, stars }; const refs = Object.keys(TD_DEFENDERS).filter(k => tdModeOf(k) === room && !tdUniq(k) && k !== id && ["single", "pcs"].includes(TD_DEFENDERS[k].role)).slice(0, 2);
      for (const k of refs) td.owned[k] = { copies: 1, level: 1, stars: 1 };
      td.team = tdUniq(id) || forana ? refs : [id, ...refs]; td.uniqTeam[room] = tdUniq(id) ? [id] : [];
      tdOpenBattle(W.id); if (!tdb) { out[id] = "no obri"; continue; } tdb.speed = 0; tdb.god = true; tdb.mana = 1e6;
      const P = tdb.paths[0], dmin = sl => { let m = 1e9; for (let q = 0; q <= P.total; q += 10) { const [x, y] = P.at(q); m = Math.min(m, Math.hypot(x - sl[0], y - sl[1])); } return m; };
      const ord = tdb.world.slots.map((sl, i) => [dmin(sl), i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[1]);
      [id, ...refs].forEach((k, i) => tdbPlace(ord[i], k)); if (!tdb.towers[ord[0]]) { out[id] = "no es posa"; continue; }
      const rol = TD_DEFENDERS[id].role;
      tdbDamage = (e, dmg, ...a) => { s(e?.uid + ":" + (+dmg).toFixed(6) + (a[1] ? "!" : "")); return d0(e, dmg, ...a); };
      tdbKill = (e, ...a) => { s("k" + e?.uid); return d1(e, ...a); };
      const tipus = [...new Set(W.waves.flat().map(w => w[0]))].filter(t => !tdEnemy(t).boss).slice(0, 5); tipus.push("notificacio");
      if (mon) { const S = tdb.world.slots.length, eq = Object.keys(TD_DEFENDERS).filter(k => tdModeOf(k) === room && !tdUniq(k) && td.owned[k]); tdb.nolim = true; for (let i = 3; i < 12; i++) if (ord[i] != null) tdbPlace(ord[i], eq[(i * 7 + onada) % eq.length]); tdDev.gotoWave(onada); }
      const poll = () => { if (mon) return; for (let k = 0; k < 14; k++) tdbSpawn(tipus[k % tipus.length], (0.1 + 0.055 * k) * P.total); };
      poll();
      for (let k = 0; k < (mon ? 900 : 600) && tdb; k++) {
        tm += 50; const ara = cua.filter(q => q[0] <= tm).sort((a, b) => a[0] - b[0] || a[1] - b[1]); cua = cua.filter(q => q[0] > tm); for (const q of ara) try { q[2](); } catch (e) { err ||= "t:" + e.message; }
        if (k === 200 && !mon) for (const e of tdb.enemies) e.hp = e.maxHp = Math.max(e.maxHp, 5000);
        if (k % 200 === 199) poll();
        tdbUpdate(0.05);
        if (k % 10 === 0 && tdb) s(k + "|" + tdb.mana.toFixed(3) + "|" + tdb.projs.length + "|" + tdb.zones.length + "|" + tdb.enemies.map(e => e.uid + "," + e.hp.toFixed(3) + "," + e.dist.toFixed(2) + "," + (e.stunT || 0).toFixed(2) + "," + (e.slowMult || 1).toFixed(3) + "," + (e.vuln || 0).toFixed(2) + (e.onIce ? "g" : "") + (e.revealT > 0 ? "r" : "")).join(";") + "|" + Object.values(tdb.towers).map(t => [t.shots, t.side, (t.cd || 0).toFixed(3), t.stacks, t.ramp, t.svg?.getAttribute("class")]).join(";") + "|" + $("tdb-fx").childElementCount + "," + $("tdb-proj").childElementCount + "," + $("tdb-lines").childElementCount);
      }
      out[id] = [(h >>> 0).toString(16), n, rol, err];
    } catch (e) { out[id] = "ERR " + e.message + " " + (e.stack || "").split("\n")[1]; }
    finally { tdbDamage = d0; tdbKill = d1; try { cua = []; if (tdb) tdStopBattle(); } catch (e) {} [Math.random, window.setTimeout, performance.now, Date.now, window.clearTimeout] = real; }
  }
  return out; }"""
def corre(filtre=None):
    with sync_playwright() as p:
        b, pg, e, t = open_page(p, 1000, 700)
        pg.evaluate("()=>{tdDev.unlockAll(); tdDev.allCreatures(1); tdDev.act2(); setDevOpen(false); closeRoom(); for(const k in TD_COMICS) td.comics[k]=1}"); pg.wait_for_timeout(2500)
        plan = pg.evaluate("""()=>{ const o=[]; for (const room of [...new Set(TD_WORLDS.filter(w=>!w.soon&&!w.event).map(w=>w.mode))]) { const pl=tdPlanetOf(room), base=tdBase(room);
          const nat=Object.keys(TD_DEFENDERS).filter(k=>tdUniq(k)||tdModeOf(k)===room); const prev=TD_A2_PLANETS[pl]?.prev;
          const mh=prev?Object.keys(TD_DEFENDERS).filter(k=>TD_DEFENDERS[k].rar==='mh'&&!tdUniq(k)&&tdPlanetOf(tdModeOf(k))===prev&&tdBase(tdModeOf(k))===base):[];
          o.push([room,nat,mh]); } return o; }""")
        pg.evaluate("()=>{ window.__cob={}; for (const [r,R] of Object.entries(typeof TD_ROLS==='undefined'?{}:TD_ROLS)) for (const k in R) if (typeof R[k]==='function') { const f=R[k], n=r+'.'+k; __cob[n]=0; R[k]=(...a)=>{ __cob[n]++; return f(...a); }; } }")
        res = {}
        for room, nat, mh in plan:
            if filtre and room not in filtre: continue
            for nom, ids, fase, st, lv in (("n1", nat, 0, 1, 1), ("n5", nat, 0, 5, 25), ("f0", mh, 0, 3, 10), ("f1", mh, 1, 3, 10), ("f2", mh, 2, 5, 25)):
                for i in range(0, len(ids), 6):
                    for k, v in pg.evaluate(JS, [ids[i:i+6], room, fase, st, lv]).items(): res[f"{room}/{nom}/{k}"] = v
            print(room, len(res), flush=True)
        # cada món, amb les seues mecàniques i els seus caps, a quatre onades (la resta de la sala, d'equip)
        for room, w, id in pg.evaluate("()=>TD_WORLDS.filter(w=>!w.soon&&!w.event&&!w.secret&&w.id<900).map(w=>[w.mode,w.id,Object.keys(TD_DEFENDERS).find(k=>tdModeOf(k)===w.mode&&!tdUniq(k)&&TD_DEFENDERS[k].role)])"):
            if filtre and room not in filtre: continue
            for n in (6, 30, 55, 100): res[f"{room}/mon{w}/onada{n}"] = pg.evaluate(JS, [[id], room, 1, 3, 15, w, n])[id]
        print("mons", len(res), flush=True)
        print("parts del contracte que no s'han arribat a provar:", pg.evaluate("()=>Object.keys(__cob).filter(k=>!__cob[k])"))
        print("errors de pàgina:", e[:3]); b.close(); return res
if __name__ == "__main__":
    r = corre(sys.argv[3].split(",") if len(sys.argv) > 3 else None); json.dump(r, open(sys.argv[1], "w"), indent=0)
    mals = {k: v for k, v in r.items() if isinstance(v, str) or v[3]}; print("combats:", len(r), "· amb avisos:", len(mals), dict(list(mals.items())[:8]))
    if len(sys.argv) > 2:
        a = json.load(open(sys.argv[2])); dif = [k for k in r if a.get(k) != r[k]]; print("DIFERENTS:", len(dif), [(k, a.get(k), r[k]) for k in dif[:12]])
