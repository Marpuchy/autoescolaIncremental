# El que una versió no coneix no es perd (tdCalaix, state.js): una partida amb coses de la Forja passa per la web amb la Forja amagada i torna sencera. Ús: python3 tools/proves/calaix.py
from base import *
import mimetypes, pathlib, json
R = pathlib.Path(__file__).resolve().parents[2]; H = "https://marpuchy.github.io/autoescolaIncremental/"; mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
def obri(b, live):
    pg = b.new_context(service_workers="block").new_page(); er = []; pg.on("pageerror", lambda e: er.append(str(e)))
    def f(r):
        u = r.request.url
        if not u.startswith(H): return r.fulfill(status=200, body="[]", content_type="application/json") if "supabase" in u else r.abort()
        q = R / (u[len(H):].split("?")[0] or "index.html")
        if not q.is_file(): return r.fulfill(status=404, body="")
        d = q.read_bytes()
        if q.name == "data-forja.js": d = d.replace(b"TD_FORJA_LIVE = false", b"TD_FORJA_LIVE = true") if live else d.replace(b"TD_FORJA_LIVE = true", b"TD_FORJA_LIVE = false")
        r.fulfill(body=d, content_type=mimetypes.guess_type(q.name)[0] or "text/plain")
    pg.route("**/*", f); pg.goto(H); pg.wait_for_timeout(1200); return pg, er
FES = """sala => { const F = sala === 'forestal', m = F ? 'fjf' : 'fji', w = F ? 901 : 801, D = Object.keys(TD_DEFENDERS).filter(i => TD_DEFENDERS[i].mode === m && TD_DEFENDERS[i].rar !== 'mh').slice(0, 5), A = Object.keys(TD_ARTIFACTS).filter(i => TD_ARTIFACTS[i].world > 800 && TD_ARTIFACTS[i].world < 1000).slice(0, 2);
  localStorage.setItem('estudi-qui', F ? 'parella' : 'marc'); const o = F ? 700 : 600; for (let i = 1; i <= 6; i++) td.worlds[o + i] = { best: 100, clears: 1 }; const mh = Object.keys(TD_DEFENDERS).filter(i => TD_DEFENDERS[i].rar === 'mh' && TD_DEFENDERS[i].mode === (F ? 'glf' : 'gli'))[0]; td.owned[mh] = { copies: 1, level: 5, stars: 1 };
  td.a2 = { taken: { terra: {}, glacera: { [sala]: mh } }, arrived: {}, imbued: { [m]: true }, reached: { forja: { [sala]: true } }, last: 'forja' }; for (const d of D) { td.owned[d] = { copies: 3, level: 9, stars: 2 }; td.seenDef[d] = 1; } td.team.push(...D.slice(0, 4)); td.favs = [D[1]]; td.forge = Object.keys(TD_FORGE).filter(i => TD_DEFENDERS[i]?.mode === m).slice(0, 1);
  td.seen = Object.keys(TD_ENEMIES).filter(i => TD_ENEMIES[i].planet === 'forja' || TD_WORLDS.find(x => x.id === w).waves?.flat?.(3).includes?.(i)).slice(0, 3); td.artRoom = sala; for (const a of A) td.artifacts[a] = 2; td.equipped = A.slice(0, 1); td.metall = Object.fromEntries(Object.keys(TD_ARTIFACTS).filter(a => TD_ARTIFACTS[a].de).slice(0, 1).map(a => [a, 9])); td.look[sala] = { cap: Object.keys(TD_ARTIFACTS).find(a => TD_ARTIFACTS[a].world > 800 && TD_ARTIFACTS[a].slot === 'cap') || 'res' };
  td.upBank = { [sala]: { vida: 3, mana: 2, saber: 1 } }; td.upRoom = m; td.upgrades = { vida: 7, mana: 6, saber: 5 }; td.worlds[w] = { best: 44, clears: 0, run: { snap: { wave: 44, mana: 50, towers: [[3, D[0], 1, 100], [4, D[1], 2, 100]] }, speed: 1 } }; tdSave(); tdLoad(); tdSave(); return localStorage.getItem(TD_SAVE_KEY); }"""
PASSA = "s => { tdLoad(s); tdSave(); return localStorage.getItem(TD_SAVE_KEY); }"
def ordena(o): return {k: ordena(v) for k, v in sorted(o.items())} if isinstance(o, dict) else sorted(o, key=str) if isinstance(o, list) and all(isinstance(v, str) for v in o) else [ordena(v) for v in o] if isinstance(o, list) else o
def dif(a, b, p=""):
    if isinstance(a, dict) and isinstance(b, dict): return [x for k in {*a, *b} for x in dif(a.get(k), b.get(k), f"{p}.{k}")]
    return [] if a == b else [(p, str(a)[:80], str(b)[:80])]
with sync_playwright() as p:
    b = p.chromium.launch()
    for sala in ("informatic", "forestal"):
        nova, e1 = obri(b, True); vella, e2 = obri(b, False); S = nova.evaluate(FES, sala); D = json.loads(S)
        ok(f"{sala}: la partida de prova porta coses de la Forja", len(D["owned"]) > 6 and D["artifacts"] and D["a2"]["reached"].get("forja") and D["calaix"] == {}, D["a2"])
        V = vella.evaluate(PASSA, S); W = json.loads(V); ok(f"{sala}: amagada, no en queda cap a la vista", vella.evaluate("Object.keys(td.owned).every(i => TD_DEFENDERS[i]) && td.team.every(i => TD_DEFENDERS[i])") and len(W["calaix"]) >= 9, list(W["calaix"]))
        s2 = "informatic" if sala == "informatic" else "forestal"; ok(f"{sala}: el cristall de la carrera és el seu", W["upRoom"] == s2 and W["upgrades"] == {"vida": 3, "mana": 2, "saber": 1}, (W["upRoom"], W["upgrades"]))
        V = vella.evaluate("s => { tdLoad(s); td.saber = 777; tdSave(); tdLoad(); tdSave(); return localStorage.getItem(TD_SAVE_KEY); }", V) # (diverses vegades, i jugant)
        T = json.loads(nova.evaluate(PASSA, V)); d = [x for x in dif(ordena(D), ordena(T)) if not x[0].startswith((".saber", ".up", ".a2.last", ".log"))]; ok(f"{sala}: torna tot", not d, d); ok(f"{sala}: i el calaix queda buit", T["calaix"] == {}, T["calaix"])
        ups = lambda q: {q["upRoom"]: q["upgrades"], **q["upBank"]}; ok(f"{sala}: els cristalls, cada u amb els seus", {k: v for k, v in ups(D).items() if any(v.values())} == {k: v for k, v in ups(T).items() if any(v.values())}, (ups(D), ups(T))); ok(f"{sala}: el que s'ha jugat mentrestant, també", T["saber"] == 777)
        ok(f"{sala}: calaix trencat", vella.evaluate("['x', 3, null, [], { owned: 5 }, { owned: { a: null } }].every(c => { const s = JSON.parse(localStorage.getItem(TD_SAVE_KEY)); s.calaix = c; tdLoad(JSON.stringify(s)); return td.saber === 777; })")); ok(f"{sala}: cap error", not e1 and not e2, (e1, e2))
    b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
