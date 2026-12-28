"""Dificultat dels nivells secrets de l'Estació (js/td/data-estacio.js) amb un equip de veres i comprant com una persona (mateix bucle que td-real.py).
Ús: python3 tools/td-secret.py partides.json [--nivell=1; 99: els de la primavera] [--hp=1,2] [--max=100,60] [--fins=1: para en la primera que no passa]   (max: el que cap a la barra del soroll)
partides.json: { informatic: { owned: { id: [nivell, estreles, còpies] }, team: [], uniq: [], up: { mana, vida, saber } }, forestal: … }. No va al repositori."""
import pathlib, sys, json
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
arg = lambda k, d: next((a.split("=")[1] for a in sys.argv if a.startswith(f"--{k}=")), d)
JS = r"""([mode, n, S, hpK, max]) => {
  let sd = 77; Math.random = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const maxT = 14000, base = mode, W = TD_WORLDS.find(w => (n === 99 ? w.primavera : w.secret === n) && tdBase(w.mode) === mode), o6 = mode === "forestal" ? 106 : 6;
  if (tdb) tdStopBattle(); delete td.worlds[W.id]; for (let i = 0; i < 6; i++) td.worlds[o6 - i] = { best: 100, clears: 1 }; td.owned = {}; td.suits.on = {}; td.estacio = tdEstacioNet(n === 99 ? { nota: 1, fetes: 7 } : { nota: 1, obert: n }); if (n === 99) tdPrimForca = { dia: 14, hora: 12 };
  td.worlds[606] = td.worlds[706] = { best: 100, clears: 1 }; for (const k in S.owned) td.owned[k] = { level: S.owned[k][0], stars: S.owned[k][1], copies: S.owned[k][2] };
  tdRoom = W.mode; tdMhApply(); td.team = S.teams?.[W.mode] || S.team; td.uniqTeam = { [W.mode]: S.uniq }; td.upRoom = mode; td.upBank = {}; td.upgrades = { ...S.up }; td.artRoom = base; td.artBank = {}; td.artifacts = {}; td.equipped = [];
  TD_SOROLL.max = max; let calla = 0; const c0 = tdbCallen; tdbCallen = () => { calla++; c0(); }; const hp0 = W.hp; W.hp = hp0 * hpK; tdOpenBattle(W.id, true); if (!tdb) { W.hp = hp0; return { wave: -1 }; } tdb.speed = 0;
  const deck = tdDeck(W.mode), cobr = (id, i) => { const [x, y] = tdb.world.slots[i], R = Math.min(tdStats(id, 0, tdbPl()).range, 420); let c = 0; for (const P of tdb.paths) for (let d = 0; d < P.total; d += 40) { const [a, b] = P.at(d); if (Math.hypot(a - x, b - y) <= R) c++; } return c; };
  let ns = 0, cob = {}; const millor = id => { const s = tdb.world.slots.length; if (s !== ns) { ns = s; cob = {}; } const C = cob[id] ||= tdb.world.slots.map((_, i) => cobr(id, i)); let b = -1; for (let i = 0; i < s; i++) if (!tdb.towers[i] && !tdbSandShut(i) && (b < 0 || C[i] > C[b])) b = i; return b; };
  let perd = 0, fi = "", fails = 0, fw = 0, t = 0, q = 0, up5 = 0, dbl = 0; const cares = [...deck].sort((a, b) => TD_DEFENDERS[a].cost - TD_DEFENDERS[b].cost); tdbStartWave();
  for (; t < maxT; t += 0.05) {
    if (tdb.lost) { perd++; if (tdb.wave === fw) fails++; else { fails = 1; fw = tdb.wave; } if (fails >= 2) { fi = tdb.enemies.filter(e => e.hp > 0 && e.def.boss).map(e => `${e.type} ${Math.round(100 * e.hp / e.maxHp)} %`).join(); break; } tdbRestore(tdRun(W.id).run.snap); }
    if (tdb.over || tdRun(W.id).clears) break;
    if ((q -= 0.05) <= 0) { q = 0.4;
      const L = Object.values(tdb.towers), next = cares.find(id => tdbPlaced(id) === 0) || cares.filter(id => !tdbFull(id)).reverse()[0], sl = next ? millor(next) : -1;
      if (next && sl >= 0) { if (tdb.mana >= TD_DEFENDERS[next].cost) tdbPlace(sl, next); }
      else { const u = L.filter(o => tdbUpCost(o) != null).sort((a, b) => tdbUpCost(a) - tdbUpCost(b))[0];
        if (u) { if (tdb.mana >= tdbUpCost(u)) tdbUpgrade(u); }
        else if (!tdb.up5) { if (tdb.mana >= TD_UP5_COST) { tdbBuyUp5(); up5 = tdb.wave; } }
        else if (!tdb.dbl) { if (tdb.mana >= TD_LIMIT_DOUBLE_COST) { tdb.mana -= TD_LIMIT_DOUBLE_COST; tdb.dbl = true; dbl = tdb.wave; } } } }
    tdbUpdate(0.05);
  }
  const clears = tdRun(W.id).clears, r = { wave: clears ? W.waves.length : tdRun(W.id).best, min: Math.round(t / 60), up5, dbl, fi, team: deck.map(k => TD_DEFENDERS[k].name).join(", ") }; r.calla = calla; r.perd = perd; r.saber = Math.round(td.saber); tdStopBattle(); W.hp = hp0; return r; }"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1440, "height": 900}); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)[:160]))
    pg.route("**/*supabase*/**", lambda r: r.fulfill(status=200, body="[]", content_type="application/json"))
    pg.add_init_script("localStorage.setItem('estudi-qui','comu');localStorage.setItem('estudi-proves-copiat','1')"); pg.goto((ROOT / "index.html").as_uri()); pg.wait_for_timeout(1200)
    pg.evaluate("async()=>{ closeRoom && closeRoom(); tdDev.unlockAll(); tdDev.planets(); await tdAct2Load(); for (const k in TD_COMICS) td.comics[k] = 1; }")
    n = int(arg("nivell", "1"))
    for m, S in json.load(open(sys.argv[1])).items():
        if arg("sala", m) != m: continue
        for h in arg("hp", "1").split(","):
            for mx in arg("max", "100").split(","):
                r = pg.evaluate(JS, [m, n, S, float(h), float(mx)]); print(f"{m} hp×{h} barra {mx}: onada {r['wave']} · {r.get('min')} min · perdudes {r.get('perd')} · callades {r.get('calla')} · ◆5 a la {r.get('up5')} · ×2 a la {r.get('dbl')} · queda: {r.get('fi')} · {r.get('team')}", flush=True)
                if arg("fins", "") and r["wave"] < 30: break
            else: continue
            break
    if errs: print("ERRORS", set(errs))
    b.close()
