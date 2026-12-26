# Petjada del FLUX del combat: començar, guanyar i perdre onades, parar, eixir a mitges, tornar a carregar, ampliar el mapa, acabar un món…
# Mou el bucle de veritat (tdbLoop) amb un rellotge fals i apunta a cada pas l'estat, els botons i el que es guarda.
# Ús: python3 tools/proves/onades.py abans.json · (canviar el codi) · python3 tools/proves/onades.py despres.json abans.json
import sys, json
from base import *
JS = r"""([nom, room, W]) => {
  let r = 777, tm = 1e6, cua = [], nid = 1; const log = [], errs = [], real = [Math.random, window.setTimeout, performance.now, Date.now, window.clearTimeout, console.error];
  Math.random = () => (r = (r * 16807) % 2147483647) / 2147483647; window.setTimeout = (f, ms = 0) => { cua.push([tm + ms, nid, f]); return nid++; }; window.clearTimeout = i => { cua = cua.filter(q => q[1] !== i); };
  performance.now = () => tm; Date.now = () => 1.7e12 + tm; console.error = (...a) => errs.push(a.join(" ").slice(0, 200));
  const vis = id => { const n = $(id); return n ? (n.hidden ? "-" : n.textContent.trim().replace(/\s+/g, " ").slice(0, 60)) : "∅"; };
  let ult = "";
  const foto = tag => { const s = tdb ? [!!tdb.over, !!tdb.won, !!tdb.lost, !!tdb.waveRunning && !tdb.over, !!tdb.started, !!tdb.hold, Math.ceil(tdb.pause), tdb.wave, tdb.lives, Math.floor(tdb.mana), Object.keys(tdb.towers).length, tdb.world.slots.length, tdb.world.layoutI | 0].map(x => x === true ? 1 : x === false ? 0 : x).join(",") : "cap";
    const o = [s, vis("tdb-next"), vis("tdb-hold"), vis("tdb-lost"), vis("tdb-end"), $("td-battle").hidden ? "amagat" : "", JSON.stringify(td.idle?.world), JSON.stringify(Object.fromEntries(Object.entries(td.worlds).map(([k, w]) => [k, [w.best, w.clears, w.run?.snap?.wave, w.run?.tens?.wave, w.run?.snap?.towers?.length]]))), Math.floor(td.saber)].join(" | ");
    if (tag || o !== ult) log.push((tag ? "#" + tag + " " : "") + o); ult = o; };
  const corre = (seg, fi) => { for (let k = 0; k < seg * 20; k++) { tm += 50; const ara = cua.filter(q => q[0] <= tm).sort((a, b) => a[0] - b[0] || a[1] - b[1]); cua = cua.filter(q => q[0] > tm); for (const q of ara) try { q[2](); } catch (e) { errs.push("t:" + e.message); }
      if (tdb) tdbLoop(tm); foto(); if (fi?.()) break; } };
  const mata = () => { tdb.spawnQueue = []; for (const e of [...tdb.enemies]) if (e.hp > 0) tdbKill(e); };
  const clic = id => { if ($(id).hidden) log.push("(" + id + " amagat)"); else $(id).click(); foto("clic " + id); };
  const guanya = n => { for (let i = 0; i < n && tdb && !tdb.over; i++) { corre(8, () => tdb.waveRunning); corre(0.5); const n0 = tdb.wave; for (let q = 0; q < 40 && tdb && tdb.waveRunning && tdb.wave === n0; q++) { mata(); corre(0.1); } } };
  const perd = () => { corre(8, () => tdb.waveRunning); corre(3, () => tdb.enemies.length); if (!tdb.enemies.length) tdbSpawn("notificacio", 10); tdb.lives = 1; { const e = tdb.enemies.find(o => o.hp > 0) || tdbSpawn("notificacio", 10) || tdb.enemies.at(-1); e.dist = 1e6; } corre(0.2); foto("perduda"); };
  const posa = () => { tdb.mana = 9999; const ids = tdDeck(room); let k = 0; tdb.world.slots.forEach((_, i) => { if (k < 2 && !tdb.towers[i] && tdbPlace(i, ids[k % ids.length]) !== false && tdb.towers[i]) k++; }); };
  const salta = n => { const s = tdRun(W).run.snap; tdStopBattle(); tdRun(W).run = { snap: { ...s, wave: n }, speed: 1 }; tdOpenBattle(W); foto("salta " + n); };
  const recarrega = () => { tdSave(); tdb = null; $("td-battle").hidden = true; tdResumeActive(); foto("recarrega"); };
  try {
    if (tdb) tdStopBattle(); td.worlds = {}; td.idle = { world: 0, at: 0 }; td.saber = 0; td.forge = []; tdRoom = room; tdMhApply(); td.equipped = []; td.suits.on = {}; for (const k in TD_COMICS) td.comics[k] = 1;
    for (const w of TD_WORLDS) if (w.mode === room && w.id < W) td.worlds[w.id] = { best: 100, clears: 1 };
    if (!tdDeck(room).length) { const ids = Object.keys(TD_DEFENDERS).filter(k => tdModeOf(k) === room && !tdUniq(k)).slice(0, 4); for (const k of ids) td.owned[k] ||= { copies: 1, level: 1, stars: 1 }; td.team.push(...ids); }
    const F = {
      normal() { tdOpenBattle(W); foto("obri"); corre(2); posa(); clic("tdb-next"); corre(1); clic("tdb-hold"); mata(); corre(6); clic("tdb-next"); corre(1); mata(); corre(1); clic("tdb-next"); guanya(3); clic("tdb-hold"); clic("tdb-hold"); guanya(1); },
      perdre() { tdOpenBattle(W); posa(); clic("tdb-next"); guanya(2); perd(); corre(1); clic("tdb-next"); corre(6); perd(); corre(3); guanya(1); clic("tdb-hold"); clic("tdb-next"); corre(1); clic("tdb-hold"); perd(); corre(5); clic("tdb-next"); guanya(2); },
      eixir() { tdOpenBattle(W); foto("obri"); tdCloseBattle(false); foto("eixida sense començar"); corre(2); tdOpenBattle(W); posa(); clic("tdb-next"); tdCloseBattle(false); corre(3); guanya(2); foto("amagat"); tdOpenBattle(W); foto("torna"); perd(); tdCloseBattle(false); corre(4); tdOpenBattle(W); foto("torna perduda"); corre(4); },
      recarrega() { tdOpenBattle(W); recarrega(); tdOpenBattle(W); posa(); clic("tdb-next"); recarrega(); corre(6); guanya(2); perd(); recarrega(); corre(6); guanya(1); clic("tdb-hold"); mata(); corre(1); recarrega(); corre(6); tdStopBattle(); foto("parat"); tdOpenBattle(W); foto("reobri"); corre(5); tdResetWorld(W, false); foto("reset"); tdOpenBattle(W); corre(1); },
      canvis() { tdOpenBattle(W); posa(); clic("tdb-next"); guanya(1); salta(9); guanya(4); salta(29); guanya(3); salta(49); guanya(4); perd(); corre(6); guanya(1); },
      final() { tdOpenBattle(W); posa(); clic("tdb-next"); guanya(1); salta(99); guanya(1); perd(); corre(5); guanya(1); foto("acabat"); corre(3); foto("premi"); if (!$("tdb-end").hidden) { $("tdb-end-lobby").click(); corre(5); foto("premi obert"); } if (!$("tdb-end-retry").hidden && !$("tdb-end").hidden) clic("tdb-end-retry"); corre(2); if (tdb) { clic("tdb-next"); corre(2); } },
      finalamagat() { tdOpenBattle(W); posa(); clic("tdb-next"); guanya(1); salta(100); tdCloseBattle(false); guanya(1); corre(3); foto("acabat amagat"); tdOpenBattle(W); foto("torna"); corre(2); },
      dev() { tdOpenBattle(W); posa(); tdDev.gotoWave(20); foto("goto 20"); corre(1); tdDev.gotoWave(51); foto("goto 51"); corre(1); tdDev.winWave(); corre(5); tdDev.gotoWave(100); corre(1); tdDev.winWave(); corre(3); tdDev.gotoWave(5); foto("goto acabat"); corre(1); },
      curt() { const w0 = TD_WORLDS.find(w => w.id === W), w = { ...w0, id: 997, demo: true, needs: undefined, waves: w0.waves.slice(0, 3) }; TD_WORLDS.push(w);
        try { tdOpenBattle(997); foto("obri"); posa(); clic("tdb-next"); guanya(2); perd(); corre(3); tdCloseBattle(false); foto("tancat"); tdOpenBattle(997); posa(); clic("tdb-next"); guanya(3); corre(3); foto("guanyat"); tdCloseBattle(false);
          tdOpenBattle(997); posa(); clic("tdb-next"); corre(3); const cap = Object.keys(TD_ENEMIES).find(k => TD_ENEMIES[k].boss); tdbSpawn(cap, 1e6); corre(0.2); foto("trencat"); corre(3); foto("després"); tdCloseBattle(false);
          tdOpenBattle(997); posa(); clic("tdb-next"); corre(3); tdbSpawn(cap, 1e6); corre(0.2); tdCloseBattle(false); foto("tancat trencant-se"); corre(3); tdOpenBattle(997); clic("tdb-next"); corre(1); tdCloseBattle(false); foto("tancat a mitges"); }
        finally { TD_WORLDS.splice(TD_WORLDS.indexOf(w), 1); } },
    };
    F[nom]();
  } catch (e) { errs.push("ERR " + e.message + (e.stack || "").split("\n")[1]); }
  finally { cua = []; try { if (tdb) tdStopBattle(); } catch (e) {} [Math.random, window.setTimeout, performance.now, Date.now, window.clearTimeout, console.error] = real; }
  return { log, errs }; }"""
FLUX = ["normal", "perdre", "eixir", "recarrega", "canvis", "final", "finalamagat", "dev", "curt"]
MONS = [("informatic", 1), ("informatic", 6), ("forestal", 101), ("abi", 204), ("mti", 406), ("glf", 701), ("gli", 606)]
if __name__ == "__main__":
    with sync_playwright() as p:
        b, pg, e, t = open_page(p, 1000, 700); res = {}
        pg.evaluate("()=>{tdDev.unlockAll(); tdDev.allCreatures(1); tdDev.act2(); setDevOpen(false); closeRoom()}"); pg.wait_for_timeout(2500)
        for room, w in MONS:
            for f in FLUX if w != 606 else FLUX[:-1]: res[f"{w}/{f}"] = pg.evaluate(JS, [f, room, w])
        print("errors de pàgina:", e[:3]); b.close()
    json.dump(res, open(sys.argv[1], "w"), ensure_ascii=False, indent=0)
    print("fluxos:", len(res), "· passos:", sum(len(v["log"]) for v in res.values()), "· amb errors:", {k: v["errs"][:2] for k, v in res.items() if v["errs"]})
    if len(sys.argv) > 2:
        a = json.load(open(sys.argv[2])); dif = [k for k in res if a.get(k) != res[k]]; print("DIFERENTS:", len(dif), dif)
        for k in dif[:3]:
            x, y = a[k]["log"], res[k]["log"]; i = next((i for i, (m, n) in enumerate(zip(x, y)) if m != n), min(len(x), len(y))); print(k, "pas", i, "\n  abans  ", x[i:i+1], "\n  després", y[i:i+1], res[k]["errs"][:2])
