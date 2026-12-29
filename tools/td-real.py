"""Prova de dificultat «com es juga de veres» (24/12, Marc: «tin en compte que es pot posar el doble d'armes pagant 10k i pujar-les»).
Un equip com el que porta una persona quan arriba a cada món: la Matrícula que l'acompanya, les Matrícules dels mons que ja ha passat, mítiques i una
Única, amb el cristall i les peces que toquen. Compra com una persona: posa una de cada als buits que més camí cobrixen, les puja a ◆◆◆, compra el
◆5 (5.000), les puja a ◆◆◆◆◆, compra el ×2 (10.000), posa les segones i les puja. td-progres.py (sense compres ni Matrícules) enganya: fa pareixer-ho difícil.

Ús: python3 tools/td-real.py mti,mtf [--mons=1,2,3] [--perfil=real|fort] [--hp=1.5] [--temps=9000]
  --var=sense,res,equip,senseequip,peca,foc (món 6 de la Glacera): sense els efectes del llac · com vinga · amb les cinc del llac a l'equip · les mateixes cinc sense els efectes · i, a més, la peça de la mà · amb tres de foc
  real: Matrícules Nv. 5 ★1 (com la partida de Marc, 24/12) · fort: Nv. 15 ★3 · --hp: multiplica la vida dels enemics, per a provar abans de canviar-la
"""
import pathlib, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
arg = lambda k, d: next((a.split("=")[1] for a in sys.argv if a.startswith(f"--{k}=")), d)
ROOMS = (sys.argv[1] if len(sys.argv) > 1 and sys.argv[1][0] != "-" else "mti,mtf").split(",")
MONS = [int(x) for x in arg("mons", "1,2,3,4,5,6").split(",")]; PERFIL = arg("perfil", "real"); HP = [float(x) for x in arg("hp", "1").split(",")]; MAXT = int(arg("temps", "9000")); VAR = arg("var", "res").split(",")
JS = r"""([mode, n, perfil, hpK, maxT, va]) => {
  let sd = 77; Math.random = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const base = tdBase(mode), pl = tdPlanetOf(mode), W = TD_WORLDS.filter(w => w.mode === mode && !w.soon && !w.event)[n - 1], [lv, st] = perfil === "fort" ? [15, 3] : [5, 1];
  const offs = { informatic: 0, forestal: 100, abi: 200, abf: 300, mti: 400, mtf: 500, gli: 600, glf: 700, fji: 800, fjf: 900 }, ordre = ["terra", "abisme", "metropoli", "glacera", "forja"], salaDe = p => p === "terra" ? base : TD_A2_PLANETS[p].rooms[base];
  if (tdb) tdStopBattle(); td.worlds = {}; td.owned = {}; td.team = []; td.uniqTeam = {}; td.suits.on = {}; td.idle = { world: 0, at: 0 };
  td.a2 = { taken: {}, arrived: { [base]: true }, reached: {}, imbued: {}, last: pl };
  // els planetes d'abans, acabats; d'este, els mons anteriors
  for (const p of ordre.slice(0, ordre.indexOf(pl))) { for (let i = 1; i <= 6; i++) td.worlds[offs[salaDe(p)] + i] = { best: 100, clears: 1 }; td.a2.imbued[salaDe(p)] = true; }
  for (let i = 1; i < n; i++) td.worlds[offs[mode] + i] = { best: 100, clears: 1 };
  if (n > 5) td.a2.imbued[mode] = true; for (const p of ["metropoli", "glacera", "forja"]) if (ordre.indexOf(p) <= ordre.indexOf(pl)) td.a2.reached[p] = { [base]: true };
  // les Matrícules que t'emportes: la del món 6 de cada planeta (o l'última que hi haja)
  const mhDe = m => Object.keys(TD_FORGE).filter(id => TD_DEFENDERS[id] && TD_MH_ORIG(id).rar === "mh" && TD_FORGE[id].world > offs[m] && TD_FORGE[id].world <= offs[m] + 6).sort((a, b) => TD_FORGE[a].world - TD_FORGE[b].world);
  const own = (id, l, s) => { td.owned[id] = { copies: 11, level: l, stars: s }; };
  for (const p of ordre.slice(0, ordre.indexOf(pl))) { const c = mhDe(salaDe(p)).at(-1); if (c) { own(c, 15, 3); (td.a2.taken[p] ||= {})[base] = c; } }
  tdRoom = mode; tdMhApply();
  const max = tdTeamMax(mode), carry = pl === "terra" ? null : tdA2Carry(base), rar = r => Object.keys(TD_DEFENDERS).filter(k => !tdUniq(k) && tdModeOf(k) === mode && TD_DEFENDERS[k].rar === r).sort((a, b) => TD_DEFENDERS[b].dmg * TD_DEFENDERS[b].rate - TD_DEFENDERS[a].dmg * TD_DEFENDERS[a].rate);
  const mh = mhDe(mode).filter(id => TD_FORGE[id].world < offs[mode] + n).reverse(), T = [...(carry ? [carry] : [])];
  for (const id of mh) if (T.length < max) { own(id, lv, st); T.push(id); }
  const mit = Math.min(2 + (perfil === "fort" ? 1 : 0), 4), resta = [...rar("mitic").slice(0, mit), ...rar("llegendari").slice(0, 1), ...rar("epic").slice(0, 2), ...rar("rar").slice(0, 1), ...rar("comu").slice(0, 1)];
  for (const id of resta) if (T.length < max) { const r = TD_DEFENDERS[id].rar; own(id, ...(r === "mitic" ? [5, 1] : r === "llegendari" ? [10, 2] : [15, 3])); T.push(id); }
  for (const id in TD_DEFENDERS) { const D = TD_DEFENDERS[id]; if (D.llac) D._ll = D.llac; delete D.llac; if (!va.startsWith("sense") && D._ll) D.llac = D._ll; }
  if (["equip", "peca", "senseequip"].includes(va)) { const L = Object.keys(TD_DEFENDERS).filter(k => tdModeOf(k) === mode && TD_DEFENDERS[k]._ll && !T.includes(k)); for (const id of L) { const i = T.findLastIndex(k => !TD_DEFENDERS[k]._ll && TD_MH_ORIG(k).rar !== "mh"), rr = TD_DEFENDERS[id].rar; if (T.length < max) T.push(id); else if (i >= 0) T[i] = id; else T[T.findLastIndex(k => !TD_DEFENDERS[k]._ll)] = id; own(id, ...(rr === "mitic" ? [5, 1] : rr === "llegendari" ? [10, 2] : [15, 3])); } }
  if (va === "foc") { const L = Object.keys(TD_DEFENDERS).filter(k => !tdUniq(k) && tdModeOf(k) === mode && !T.includes(k) && [TD_DEFENDERS[k].el, TD_DEFENDERS[k].el2].includes("foc")).sort((a, b) => TD_DEFENDERS[b].dmg * TD_DEFENDERS[b].rate - TD_DEFENDERS[a].dmg * TD_DEFENDERS[a].rate).slice(0, 3); // (com una persona que mira a què és feble el cap)
    for (const id of L) { const i = T.findLastIndex(k => TD_MH_ORIG(k).rar !== "mh" && !L.includes(k)), rr = TD_DEFENDERS[id].rar; if (rr === "mh") continue; if (T.length < max) T.push(id); else T[i] = id; own(id, ...(rr === "mitic" ? [5, 1] : rr === "llegendari" ? [10, 2] : [15, 3])); } }
  if (T.length === max && !["epic", "rar", "comu"].some(r => T.some(id => TD_DEFENDERS[id].rar === r))) { /* tot car: com l'equip de veres */ }
  td.team = T.filter(id => id !== carry || tdModeOf(id) === mode); if (carry) td.team.push(...td.team.includes(carry) ? [] : [carry]); own("tio", 5, 5); td.uniqTeam[mode] = ["tio"];
  td.upRoom = mode; td.upBank = {}; td.upgrades = pl === "terra" ? { vida: 10, mana: 10, saber: 10 } : { vida: 18, mana: 21, saber: 25 }; td.artRoom = base; td.artBank = {}; td.artifacts = {}; td.equipped = []; if (va === "peca") { const a = mode === "gli" ? "pioletgel" : "remgel"; td.artifacts[a] = 1; td.equipped = [a]; }
  const hp0 = W.hp; W.hp = (hp0 || 1) * hpK; tdOpenBattle(W.id, true); if (!tdb) { W.hp = hp0; return { wave: -1 }; } tdb.speed = 0;
  const deck = tdDeck(mode), cobr = (id, i) => { const [x, y] = tdb.world.slots[i], R = Math.min(tdStats(id, 0, tdbPl()).range, 420); let c = 0; for (const P of tdb.paths) for (let d = 0; d < P.total; d += 40) { const [a, b] = P.at(d); if (Math.hypot(a - x, b - y) <= R) c++; } return c; };
  let ns = 0, cob = {}; const millor = id => { const s = tdb.world.slots.length; if (s !== ns) { ns = s; cob = {}; } const C = cob[id] ||= tdb.world.slots.map((_, i) => cobr(id, i)); let b = -1; for (let i = 0; i < s; i++) if (!tdb.towers[i] && !tdbSandShut(i) && (b < 0 || C[i] > C[b])) b = i; return b; };
  let fi = "", perd = [], fails = 0, fw = 0, t = 0, q = 0, up5 = 0, dbl = 0; const cares = [...deck].sort((a, b) => TD_DEFENDERS[a].cost - TD_DEFENDERS[b].cost); tdbStartWave();
  for (; t < maxT; t += 0.05) {
    if (tdb.lost) { perd.push(tdb.wave); if (tdb.wave === fw) fails++; else { fails = 1; fw = tdb.wave; } if (fails >= 2) { fi = tdb.enemies.filter(e => e.hp > 0 && e.def.boss).map(e => `${e.type} ${Math.round(100 * e.hp / e.maxHp)} %`).join(); break; } tdbRestore(tdRun(W.id).run.snap); }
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
  const clears = tdRun(W.id).clears, r = { wave: clears ? 100 : tdRun(W.id).best, min: Math.round(t / 60), up5, dbl, fi, perd: perd.join(" "), team: deck.map(k => TD_DEFENDERS[k].name).join(", ") }; tdStopBattle(); W.hp = hp0; return r; }"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1440, "height": 900}); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:160])); pg.route("**/*supabase*/**", lambda r: r.fulfill(status=200, body="[]", content_type="application/json"))
    pg.add_init_script("localStorage.setItem('estudi-qui','comu');localStorage.setItem('estudi-proves-copiat','1')"); pg.goto((ROOT / "index.html").as_uri()); pg.wait_for_timeout(1200)
    pg.evaluate("async()=>{ closeRoom && closeRoom(); tdDev.unlockAll(); tdDev.planets(); await tdAct2Load(); for (const k in TD_COMICS) td.comics[k] = 1; }")
    CAP = arg("cap", "")  # --cap=zeroabs:0.7: la vida d'un enemic, multiplicada (per a provar un cap)
    FORT = arg("fort", "")  # --fort=zeroabs:ombra: a què és fort un enemic
    if FORT: pg.evaluate("([k,v])=>{ TD_ENEMIES[k].strong=v; }", FORT.split(":"))
    GELOR = arg("gelor", "")  # --gelor=0.3: el fred del Zero Absolut
    if GELOR: pg.evaluate("v=>{ TD_ENEMIES.zeroabs.gelor.max=v; }", float(GELOR))
    if CAP: pg.evaluate("([k,v])=>{ TD_ENEMIES[k].hp*=v; }", [CAP.split(":")[0], float(CAP.split(":")[1])])
    for m in ROOMS:
        for n in MONS:
            for h, va in [(h, va) for h in HP for va in VAR]:
                r = pg.evaluate(JS, [m, n, PERFIL, h, MAXT, va]); print(f"{m} món {n} {PERFIL} {va} hp×{h}: onada {r['wave']} · {r.get('min')} min · ◆5 a la {r.get('up5')} · ×2 a la {r.get('dbl')} · perdudes: {r.get('perd')} · queda: {r.get('fi')} · {r.get('team')}", flush=True)
    if errs: print("ERRORS", set(errs))
    b.close()
