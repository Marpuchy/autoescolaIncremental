"""Dos habilitats amb el mateix nom: la segona es menja la primera (29/12: l'estampida del Parc del Cretaci va trencar la dels bous mesquers).
Mira cada Object.assign damunt de TD_SPECIAL_FX i que cap habilitat repetida arribe a la consola. Ús: python3 tools/proves/habilitats.py"""
from base import *
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); er = []
    pg.on("console", lambda m: m.type == "error" and "repetida" in m.text and er.append(m.text))
    pg.route("**/*supabase*/**", lambda r: r.fulfill(status=200, body="[]", content_type="application/json"))
    pg.add_init_script(INIT + """const oa = Object.assign, L = window.__as = []; Object.assign = (o, ...s) => { if (o && typeof o === 'object' && s[0] && typeof Object.values(s[0])[0] === 'function') L.push([o, s.flatMap(q => Object.keys(q || {}).filter(k => o[k]))]); return oa(o, ...s); };""")
    pg.goto(ROOT + "index.html"); pg.wait_for_timeout(1200); pg.evaluate("async () => { await tdAct2Load(); }")
    rep, n, fx = pg.evaluate("""() => { const A = __as.filter(([o]) => o === TD_SPECIAL_FX), T = [...new Set(Object.values(TD_DEFENDERS).map(d => d.special?.type).filter(Boolean))]; return [A.flatMap(a => a[1]), A.length, T.length]; }""")
    print("blocs", n, "habilitats de criatures", fx, "repetides", rep, er); b.close()
print("TOT BÉ" if n >= 5 and not rep and not er else "MAL"); sys.exit(bool(rep or er or n < 5))
