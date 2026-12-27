# La primavera de la Glacera (js/td/primavera.js): els dies de veres, l'hora, el poble i que res no canvia abans de tancar l'anell
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *
mal = []
def ok(c, t):
    print("  ✓" if c else "  ✗", t)
    if not c: mal.append(t)
with sync_playwright() as p:
    b, pg, er, _ = open_page(p, 1440, 860); ev = pg.evaluate
    ev("async()=>{await tdAct2Load(); tdDev.news(); setDevOpen(false)}")
    ev("()=>{for(const n in td.estacio.niv) td.estacio.niv[n].e=3; td.estacio.niv[7].e=2; for(const k of ['primavera','poble']) delete td.npc.dit[k]}")
    net = "s=>!/~[a-z][:~]/.test(s)&&!/%CASES%/.test(s)&&!/NaN|undefined/.test(s)"
    tot = "A=>{const R=tdPrimArt(A);return R.defs+R.layers.map(l=>l.svg).join('')}"
    ok(ev("tdPrimDia()") is None and not ev("td.npc.dit.primavera"), "amb sis peces encara no comença")
    ok(ev(f"[TD_GLAC_HALL_ART,TD_GLAC_I_ART,TD_GLAC_F_ART].every(A=>({net})(({tot})(A)))"), "sense primavera, cap marca queda per pintar")
    ok(ev("tdPrimArt(TD_GLAC_HALL_ART).layers.every(l=>!l.nou)"), "sense primavera, no hi ha res nou")
    ev("()=>{td.estacio.niv[7].e=2; tdPecaFeta(7)}")
    ok(ev("tdPrimDia()") == 0 and ev("td.npc.dit.primavera>0"), "en muntar la setena comença el dia 0, i es guarda")
    ok(ev("()=>{const s=JSON.parse(JSON.stringify(td.npc)); return tdNpcNet(s).dit.primavera===td.npc.dit.primavera}"), "la data sobreviu a tornar a llegir la partida")
    ev("tdDev.dia(); tdDev.dia(); tdDev.dia()")
    ok(ev("tdPrimDia()") == 3, "tres dies després és el dia 3")
    ok(ev("()=>{const o=tdShareOther; tdShareOther={data:{npc:{dit:{primavera:Date.now()-9*864e5}}},at:0}; const d=tdPrimDia(); tdShareOther=o; return d}") == 9, "si l'altra persona va tancar abans, val la seua data")
    vist = []
    for d in range(0, 32):
        ev(f"tdPrimForca={{dia:{d},hora:12}}")
        if not ev(f"[TD_GLAC_HALL_ART,TD_GLAC_I_ART,TD_GLAC_F_ART].every(A=>({net})(({tot})(A)))"): mal.append(f"marca sense pintar el dia {d}"); print("  ✗ marca", d)
        vist.append(ev(f"({tot})(TD_GLAC_HALL_ART)"))
    ok(all(vist[i] != vist[i + 1] for i in range(0, 30)), "cada dia, fins al 30, el vestíbul canvia")
    ok(vist[30] == vist[31], "a partir del 30 ja es queda")
    ok(ev("[3,8,12,19,23].map(h=>tdPrimLlum(h))") == [0, 0.5, 1, 0.6, 0], "el sol ix i se'n va amb l'hora")
    ev("()=>{for(const q in td.npc.mis) td.npc.mis[q]=0; tdShareOther=null; delete td.npc.dit.poble}")
    ok(ev("tdPrimCases()") == 0, "sense la missió de Filomena no hi ha cases")
    ev("td.npc.mis.filo=20"); ok(ev("tdPrimCases()") == 3, "amb la missió, tres cases"); ev("for(let i=0;i<6;i++) tdDev.dia()"); ok(ev("tdPrimCases()") == 5, "i sis dies després, cinc")
    ev("tdDev.primavera(14,12)")
    for w in [601, 602, 603, 604, 605, 606, 701, 702, 703, 704, 705, 706]:
        s = ev(f"tdbBackground(TD_WORLDS.find(w=>w.id==={w}))")
        if "NaN" in s or "undefined" in s: mal.append(f"mapa {w}"); print("  ✗ mapa", w)
    ok(True, "els dotze mapes es pinten")
    ms = ev("()=>{tdPrimGuardat.clear(); const t=performance.now(); tdPrimArt(TD_GLAC_HALL_ART); return performance.now()-t}"); ok(ms < 120, f"pintar el vestíbul costa {ms:.0f} ms (una vegada)")
    for w, h in ((1440, 860), (820, 1100), (390, 800)):
        pg.set_viewport_size(dict(width=w, height=h)); ev("tdOpenShip('glacera')"); pg.wait_for_timeout(300)
        ok(ev("document.documentElement.scrollWidth") <= w, f"sense desplaçament horitzontal a {w}")
    ok(not er, f"sense errors {er[:3]}")
    b.close()
print("TOT BÉ" if not mal else f"MAL: {mal}"); sys.exit(bool(mal))
