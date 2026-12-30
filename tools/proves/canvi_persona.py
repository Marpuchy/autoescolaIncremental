# Canviar de persona al mateix dispositiu (29/12: la partida d'Alba va substituir la de Marc). Un núvol de mentida, mai el de veres.
import json, pathlib, mimetypes, datetime
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright
ARREL = pathlib.Path(__file__).resolve().parents[2]; WEB = "https://marpuchy.github.io/autoescolaIncremental/"; mal = []
def ok(n, v, x=""):
    print("OK " if v else "MAL", n, "" if v else x); v or mal.append(n)
def part(mons, saber): return {"saber": saber, "pulls": 50, "owned": {k: {"copies": 1, "level": 5, "stars": 1} for k in ("pi", "vector", "tesla", "rellotge", "turing", "fractal", "satelit", "grua", "escala", "nautil")}, "worlds": {str(m): {"best": 100, "clears": 1} for m in mons}, "team": [], "log": []}
def nova(p, nuvol, local=None, falla=None):
    rel = [datetime.datetime(2026, 12, 29, 12, 0, 0)]; pujades = []
    def api(r):
        u = urlparse(r.request.url); q = parse_qs(u.query); h = {"access-control-allow-origin": "*", "access-control-allow-headers": "*"}
        if r.request.method == "OPTIONS": return r.fulfill(status=200, headers=h)
        if falla and falla[0]: return r.abort()
        if "save_game" in u.path:
            d = json.loads(r.request.post_data); rel[0] += datetime.timedelta(seconds=1); t = rel[0].isoformat() + "+00:00"
            nuvol[(d["p_player"], d["p_game"])] = {"data": d["p_data"], "updated_at": t}; pujades.append((d["p_player"], d["p_game"], d["p_data"].get("saber"))); return r.fulfill(status=200, headers=h, json=t)
        if u.path.endswith("/saves"):
            k = (q.get("player", ["eq."])[0][3:], q.get("game", ["eq."])[0][3:]); return r.fulfill(status=200, headers=h, json=[nuvol[k]] if k in nuvol else [])
        return r.fulfill(status=200, headers=h, json=[])
    def web(r):
        f = ARREL / (urlparse(r.request.url).path.replace("/autoescolaIncremental/", "") or "index.html")
        return r.fulfill(status=200, body=f.read_bytes(), content_type=mimetypes.guess_type(f.name)[0] or "text/plain") if f.is_file() else r.fulfill(status=404, body="")
    b = p.chromium.launch(); c = b.new_context(viewport={"width": 1200, "height": 760}, service_workers="block"); c.route("**/*", lambda r: r.abort()); c.route(WEB + "**", web); c.route("**/*supabase*/**", api)
    pg = c.new_page()
    if local: pg.goto(WEB + "manifest.json"); pg.evaluate("o => { for (const k in o) localStorage.setItem(k, o[k]); }", local)
    obri(pg); return b, c, pg, pujades
def obri(pg): pg.goto(WEB + "index.html", wait_until="load"); pg.wait_for_timeout(2500)
def tria(pg, qui): pg.evaluate("q => cloudSetWho(q)", qui); pg.wait_for_timeout(3500)
def juga(pg, n): pg.evaluate("n => { td.saber += n; tdSave(); }", n)
saber = lambda pg: pg.evaluate("Math.round(td.saber)"); mons = lambda pg: pg.evaluate("Object.keys(td.worlds).length")
M, A = part([1, 2, 3, 4], 1000), part([101, 102, 103], 7000)
base = lambda: {("marc", "estudi"): {"data": json.loads(json.dumps(M)), "updated_at": "2026-12-29T01:00:00+00:00"}, ("parella", "estudi"): {"data": json.loads(json.dumps(A)), "updated_at": "2026-12-29T02:00:00+00:00"}}
with sync_playwright() as p:
    N = base(); b, c, pg, pu = nova(p, N, {"estudi-qui": "parella"}); ok("Alba carrega la seua", mons(pg) == 3 and saber(pg) >= 7000, (mons(pg), saber(pg)))
    juga(pg, 500); tria(pg, "marc") # (canvia sense esperar que es puge)
    ok("en triar Marc es veu la de Marc", mons(pg) == 4, mons(pg)); ok("el que Alba acabava de jugar puja com a Alba", N[("parella", "estudi")]["data"]["saber"] >= 7500, N[("parella", "estudi")]["data"]["saber"])
    juga(pg, 10); pg.wait_for_timeout(5000); ok("al núvol, la de Marc continua sent de Marc", list(N[("marc", "estudi")]["data"]["worlds"]) == ["1", "2", "3", "4"], pu)
    ok("i el que juga Marc es guarda", N[("marc", "estudi")]["data"]["saber"] >= 1010, pu); tria(pg, "parella"); ok("Alba torna i ho té tot", mons(pg) == 3 and saber(pg) >= 7500, (mons(pg), saber(pg)))
    pg2 = c.new_page(); obri(pg2); tria(pg2, "marc"); pg.wait_for_timeout(3000); ok("l'altra pestanya també canvia", mons(pg) == 4, mons(pg)); juga(pg, 1); juga(pg2, 1); pg.wait_for_timeout(5000)
    ok("amb dues pestanyes no es barregen", len(N[("marc", "estudi")]["data"]["worlds"]) == 4 and len(N[("parella", "estudi")]["data"]["worlds"]) == 3); b.close()
    # el cas de veres, amb la versió d'abans: el dispositiu diu Marc i té la d'Alba, amb una data més nova que la del núvol
    N = base(); b, c, pg, pu = nova(p, N, {"estudi-qui": "marc", "estudi-save-v1": json.dumps(A), "estudi-nuvol-estudi": "1900000000000"}); pg.wait_for_timeout(2500); juga(pg, 5); pg.wait_for_timeout(5000)
    ok("un dispositiu que ja estava malament es cura sol", mons(pg) == 4 and len(N[("marc", "estudi")]["data"]["worlds"]) == 4, (mons(pg), pu)); ok("i la d'Alba queda guardada a part", pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('estudi-save-v1-de-parella')).worlds).length") == 3); b.close()
    # sense connexió en obrir, en un dispositiu nou
    N = base(); F = [True]; b, c, pg, pu = nova(p, N, {"estudi-qui": "marc"}, F); juga(pg, 5); pg.wait_for_timeout(5000); F[0] = False; pg.evaluate("cloudProva = 0"); juga(pg, 1); pg.wait_for_timeout(5000)
    ok("sense connexió, una partida buida no xafa la del núvol", len(N[("marc", "estudi")]["data"]["worlds"]) == 4 and mons(pg) == 4, (mons(pg), pu)); b.close()
    # (30/12) entrar de visita i eixir abans que arribe la partida de l'altre: no ha de tapar la teua
    N = base(); b, c, pg, pu = nova(p, N, {"estudi-qui": "marc"}); pg.evaluate("() => { const g = cloudGet; cloudGet = async (...a) => { const r = await g(...a); await new Promise(k => setTimeout(k, 900)); return r; }; tdOpenLobby('forestal'); setTimeout(() => tdCloseLobby(), 150); }"); pg.wait_for_timeout(700); pg.evaluate("tdViewingOf && cloudTdLeave()"); pg.wait_for_timeout(2500); juga(pg, 5); pg.wait_for_timeout(5000)
    ok("eixir d'una visita abans que carregue no tapa la teua", mons(pg) == 4 and len(N[("marc", "estudi")]["data"]["worlds"]) == 4, (mons(pg), pu)); b.close()
    # (30/12) la pujada d'Alba acaba quan ja s'ha triat Marc: la data no ha de quedar com si fora la de Marc
    N = base(); b, c, pg, pu = nova(p, N, {"estudi-qui": "parella"}); juga(pg, 500)
    d = pg.evaluate("async () => { const j = cloudPending.estudi, P = cloudPush('estudi', j, true); delete cloudPending.estudi; cloudCanviaAmo('parella', 'marc'); localStorage.setItem(CLOUD_WHO_KEY, 'marc'); savingSuspended = tdSavingSuspended = true; await P; return [localStorage.getItem('estudi-nuvol-estudi'), !!localStorage.getItem('estudi-nuvol-estudi-de-parella')]; }")
    ok("la data de la pujada va amb qui l'ha jugada", d == [None, True], d); pg.evaluate("sessionStorage.removeItem('estudi-sincronitzat')"); obri(pg); ok("i Marc té la seua", mons(pg) == 4, mons(pg)); b.close()
    # un dispositiu que ja hi havia quedat: sense partida i amb una data nova
    N = base(); b, c, pg, pu = nova(p, N, {"estudi-qui": "marc", "estudi-nuvol-estudi": "1900000000000"}); pg.wait_for_timeout(1500); juga(pg, 5); pg.wait_for_timeout(5000)
    ok("sense partida ací, sempre la del núvol", mons(pg) == 4 and len(N[("marc", "estudi")]["data"]["worlds"]) == 4, (mons(pg), pu)); b.close()
    # el de sempre: el mateix dispositiu, tancar i obrir
    N = base(); b, c, pg, pu = nova(p, N, {"estudi-qui": "marc"}); juga(pg, 50); pg.wait_for_timeout(5500); pg.close(); pg = c.new_page(); obri(pg); ok("tancar i obrir: tot igual i es continua guardant", mons(pg) == 4 and saber(pg) >= 1050, saber(pg)); b.close()
print("\nTOT BÉ" if not mal else f"\n{len(mal)} MAL")
