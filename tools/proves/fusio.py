# La fusió de l'Estrella dels Reis i el Tió les gasta, i una partida que encara té els tres es corregix en carregar. Ús: python3 tools/proves/fusio.py
from base import *
mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
with sync_playwright() as p:
    b, pg, er, _ = open_page(p); ev = pg.evaluate; ev("async () => { await tdAct2Load(); setDevOpen(false); }")
    U = "{ level: 25, stars: 5, copies: 11 }"
    r = ev("""() => { const S = tdNewState(); Object.assign(S.owned, { tio: %s, estrellareis: { level: 14, stars: 5, copies: 11 }, tioreis: { level: 9, stars: 5, copies: 11 }, granreina: %s, hidra: { level: 5, stars: 1, copies: 0 } }); S.team = ['hidra']; S.saber = 123456; S.favs = ['tio', 'granreina'];
      S.uniqTeam = { abf: ['granreina', 'tioreis', 'tio'], glf: ['estrellareis', 'tioreis'], mtf: ['granreina', 'tio', 'estrellareis'], forestal: [] }; S.worlds = { 306: { best: 60, clears: 0, run: { snap: { wave: 61, mana: 100, towers: [[0, 'hidra', 2, 300], [3, 'tio', 1, 260], [5, 'tioreis', 1, 270], [7, 'estrellareis', 0, 150]] }, speed: 1 } } };
      const abans = JSON.stringify([S.saber, S.owned.hidra.level, 25]); td.owned = {}; tdLoad(JSON.stringify(S)); const T = td.worlds[306].run.snap;
      return { owned: Object.keys(td.owned).filter(tdUniq).sort(), nivell: td.owned.tioreis.level, uniq: td.uniqTeam, favs: td.favs, torres: T.towers.map(t => t[1]), mana: T.mana, val: JSON.stringify([td.saber, td.owned.hidra?.level, td.owned.granreina.level]), abans }; }""" % (U, U))
    ok("amb els tres: només queda el Tió dels Reis", r["owned"] == ["granreina", "tioreis"], r); ok("amb el nivell més alt dels tres", r["nivell"] == 25, r); ok("als equips, ell on estaven les altres", r["uniq"]["abf"] == ["granreina", "tioreis"] and r["uniq"]["glf"] == ["tioreis"] and r["uniq"]["mtf"] == ["granreina", "tioreis"], r)
    ok("als combats guardats, una i el maná de les altres", r["torres"] == ["hidra", "tioreis"] and r["mana"] == 510, r); ok("la resta de la partida, igual", r["val"] == r["abans"] and r["favs"] == ["granreina"], r)
    r = ev("() => { tdGiftCreature('tio'); tdGiftCreature('estrellareis'); const a = !td.owned.tio && !td.owned.estrellareis; delete td.owned.tioreis; tdGiftCreature('tio'); tdGiftCreature('estrellareis'); const c = !!td.owned.tio && !!td.owned.estrellareis; tdSave(); tdLoad(); return [a, c, !!td.owned.tio && !!td.owned.estrellareis]; }"); ok("ja no se les pot tornar a donar; sense fusionar, es queden", all(r), r)
    r = ev("() => { td.worlds[971] = { best: 50, clears: 1 }; td.worlds[961] = { best: 50, clears: 1 }; td.uniqTeam = { informatic: ['tio', 'estrellareis'] }; const f = tdFusioFes(); return [f, Object.keys(td.owned).filter(tdUniq).sort().join(), td.uniqTeam.informatic.join()]; }"); ok("en fusionar, es gasten", r[0] is True and "tio" not in r[1].split(",") and "estrellareis" not in r[1] and r[2] == "tioreis", r)
    ok("sense errors", not er, er[:3]); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
