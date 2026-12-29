# Les huit llegendàries de la tercera columna de la Forja: que cada habilitat faça el que diu la fitxa. Ús: python3 tools/proves/forja-llegendaries.py [carpeta per a les fotos]
import sys
from base import *
mal = []; FOTO = sys.argv[1] if len(sys.argv) > 1 else None
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
OBRI = """window.obri = (w, id, n = 1, prop) => { const W = TD_WORLDS.find(o => o.id === w); if (tdb) tdStopBattle(); tdRoom = W.mode; tdb = tdbNou(W, { idle: false, lives: 20, mana: 1e9 }); tdbBuildView(); tdbShow(); tdb.speed = 0; tdb.god = true; tdb.mana = 1e9; tdb.wave = 5;
  const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), P = tdb.paths[0]; let s = W.slots.map((q, i) => { let m = 1e9, d = 0; for (let k = 200; k < P.total - 300; k += 20) { const v = D(P.at(k), q); if (v < m) { m = v; d = k; } } return [m, i, d]; }).filter(q => !prop || prop(W, W.slots[q[1]])).sort((a, b) => a[0] - b[0])[0]; tdbPlace(s[1], id); window.T = tdb.towers[s[1]]; window.E = [];
  for (let i = 0; i < n; i++) { tdbSpawn(w < 900 ? 'avistemp' : 'volva', Math.max(10, s[2] - 60 - i * 34), false, P); const e = tdb.enemies.at(-1); e.hp = e.maxHp = 1e7; e.def = { ...e.def, weak: null, strong: null }; E.push(e); } return true; };
  window.pas = (s, fn) => { for (let i = 0; i < s * 20; i++) { tdbUpdate(0.05); if (fn && fn()) return true; } return !fn; };
  window.mal = e => 1e7 - e.hp; window.D2 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);"""
P = {
  "lorenz": ("crema les que creua i no repetix el camí", "() => { obri(801, 'lorenz', 4); const v = new Set(); let n = 0, f = false; pas(8, () => { f ||= T.svg.classList.contains('fora'); if (T.lz?.rastre.length) { n++; v.add(T.lz.rastre.at(-1).map(q => Math.round(q)).join()); } }); return n > 60 && v.size > n * 0.9 && E.filter(e => mal(e) > 0).length >= 3 && f; }"),
  "recollector": ("es menja les de poca vida (els caps no) i carrega el tir", "() => { obri(801, 'recollector', 3); T.cd = 9; E[0].hp = 5e5; E[1].hp = 5e5; E[1].def = { ...E[1].def, boss: true }; const a = pas(3, () => E[0].hp <= 0); return a && E[1].hp > 0 && T.brossa === 1; }"),
  "martellpilo": ("les para, i al costat de l'enclusa pega el doble", "() => { const f = pr => { obri(803, 'martellpilo', 3, pr); let st = 0; tdb.enc = tdb.world.encluses.map(() => 0); pas(2.4, () => { st = Math.max(st, E[0].stunT); return mal(E[0]) > 0; }); return [mal(E[0]) / tdbAuraMult(T), st]; }, a = f((W, q) => W.encluses.some(e => D2(e, q) <= 200)), b = f((W, q) => W.encluses.every(e => D2(e, q) > 230)); return a[1] > 0.3 && a[0] / b[0] > 1.7 && a[0] / b[0] < 2.3; }"),
  "markov": ("passa pels tres estats amb les seues probabilitats", "() => { obri(801, 'markov', 3); const n = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; let s = T.shots, a = 0; pas(400, () => { E.forEach(e => { e.hp = 1e7; e.dist = e.d0 ??= e.dist; }); if (T.shots !== s) { s = T.shots; n[a][T.mk]++; a = T.mk; } }); const K = TD_DEFENDERS.markov.markov.P; return n.every((f, i) => { const t = f.reduce((x, y) => x + y); return t > 20 && f.every((v, j) => Math.abs(v / t - K[i][j]) < 0.16); }) || JSON.stringify(n); }"),
  "sequoia": ("amb foc prop planta una fila d'arbres que les para; sense foc, no", "() => { const f = foc => { obri(903, 'sequoia', 4); let hi = 0, st = 0; pas(11, () => { E.forEach(e => { e.dist = Math.min(e.dist, 1e9); if (foc) { e.dotT = 1; e.dot = 1; e.dotEl = 'foc'; } }); hi = Math.max(hi, tdb.plantes?.length || 0); st += E.some(e => e.stunT > 0); }); return [hi, st]; }, a = f(false), b = f(true); return a[0] === 0 && b[0] > 0 && b[1] > 5 || JSON.stringify([a, b]); }"),
  "guaita": ("marca la més forta de tot el mapa", "() => { obri(901, 'guaita', 3); tdbSpawn('volva', 20, false, tdb.paths.at(-1)); const g = tdb.enemies.at(-1); g.hp = g.maxHp = 5e7; pas(4); return T.gu.o === g && g.vuln > 0.2 && g.vulnT > 0 && g.hp < 5e7 && !(E[0].vulnT > 0); }"),
  "iguanarosa": ("es beu la calor i mossega més fort", "() => { const f = c => { obri(903, 'iguanarosa', 1); T.brasa = c; pas(2, () => mal(E[0]) > 0); return mal(E[0]); }, a = f(0), b = f(1); obri(901, 'iguanarosa', 0); T.cal = 0.6; pas(2); return b > a * 2 && T.brasa > 0.2 && !(T.calPara > 0) || JSON.stringify([a, b, T.brasa, T.cal]); }"),
  "espasaplata": ("florix una vegada per onada, damunt de tot el mapa", "() => { obri(901, 'espasaplata', 9); tdbSpawn('volva', 20, false, tdb.paths.at(-1)); const g = tdb.enemies.at(-1); g.hp = g.maxHp = 1e7; g.speedMult = 0; T.plOna = tdb.wave; T.plata = 0.99; const viu = () => tdb.enemies.forEach(e => e.dist = Math.min(e.dist, 900)); pas(3, () => { viu(); }); const a = mal(g); T.cd = 1e9; const b0 = mal(g); pas(20, () => { viu(); }); const una = T.plFet && mal(g) === b0; tdb.wave++; pas(1, () => { viu(); }); return a > 0 && una && !T.plFet && T.plata < 0.2 || JSON.stringify([a, b0, mal(g), T.plata]); }"),
}
with sync_playwright() as p:
    b, pg, er, _ = open_page(p, 1200, 760); ev = pg.evaluate
    ev("async () => { await tdAct2Load(); tdDev.unlockAll(); tdDev.allCreatures(1); tdDev.planets(); setDevOpen(false); closeRoom(); tdFestes = () => []; tdSave = () => {}; for (const w of TD_WORLDS) td.worlds[w.id] = { best: 100, clears: 1 }; }"); ev("() => {" + OBRI + "}")
    for k, (n, js) in P.items():
        try: r = ev(js)
        except Exception as x: r = str(x)[:300]
        ok(f"{k}: {n}", r is True, r)
    if FOTO:
        for k, w, js in (("sequoia", 903, "() => { obri(903, 'sequoia', 5); pas(14, () => { E.forEach(e => { e.dotT = 1; e.dot = 1; e.dotEl = 'foc'; }); return tdb.plantes?.length && E.some(e => e.stunT > 0); }); }"), ("sequoia2", 904, "() => { obri(904, 'sequoia', 5); pas(14, () => { E.forEach(e => { e.dotT = 1; e.dot = 1; e.dotEl = 'foc'; }); return tdb.plantes?.length && E.some(e => e.stunT > 0); }); }"), ("guaita", 901, "() => { obri(901, 'guaita', 4); E[2].hp = 5e7; pas(1.2); }"), ("espasaplata", 902, "() => { obri(902, 'espasaplata', 12); T.plOna = 5; T.plata = 0.99; pas(0.62); }"), ("lorenz", 803, "() => { obri(803, 'lorenz', 7); pas(3.6); }")):
            ev(js); ev("() => { tdbRender(); }"); pg.wait_for_timeout(330 if k == "espasaplata" else 700); pg.screenshot(path=f"{FOTO}/fl_{k}.png")
    ok("sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
