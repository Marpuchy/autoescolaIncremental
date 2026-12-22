# Mapa de què respon cada punt de cada escena (js/zones.js), i clics de veritat a tots els easter eggs.
# Ús: python3 tools/proves/zones.py CARPETA [AMPLE ALT]
import sys, os, colorsys
sys.path.insert(0, os.environ.get("REV", "/home/claude/rev"))
from base import *
from PIL import Image, ImageDraw
out = sys.argv[1]; W, H = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (1440, 900)
os.makedirs(out, exist_ok=True)
SC = [("room", "openRoom()", "room-scene")] + [(m, f"tdOpenLobby('{m}')", "td-lobby-scene") for m in ("informatic", "forestal", "abi", "abf", "mti", "mtf")] + [(r, f"tdOpenShip('{r}')", "ship-scene") for r in ("control", "servidors", "hivernacle", "trofeus", "abisme", "metropoli")]
RST = "()=>{$('ship').hidden=true;$('space').hidden=true;tdCloseLobby();closeRoom();if(!tdNotesBox().hidden)tdNotesClose();}"
with sync_playwright() as p:
    b, pg, e, t = open_page(p, W, H)
    pg.evaluate("()=>{tdDev.unlockAll(); tdDev.act2(); setDevOpen(false); $('space').hidden=true;}"); pg.wait_for_timeout(2500)
    for n, js, sc in SC:
        pg.evaluate(RST); pg.evaluate("()=>{" + js + "}"); pg.wait_for_timeout(700)
        pg.add_style_tag(content=".toast{display:none!important}")
        pg.screenshot(path=f"{out}/{n}.jpg", type="jpeg", quality=88)
        st = max(4, W // 180)
        r = pg.evaluate("""([sc,st])=>{const B=$(sc),q=B.getBoundingClientRect(),o=[];for(let y=q.top+st/2;y<q.bottom;y+=st)for(let x=q.left+st/2;x<q.right;x+=st){const p=hubPick(B,x,y);if(p)o.push([x,y,p.egg?'*'+p.egg:p.spot])}
          const hits=[...B.querySelectorAll('.hub-hit')].map(r=>[hubKey(r),['x','y','width','height'].map(k=>+r.getAttribute(k))]); return {o,hits,over:document.documentElement.scrollWidth>innerWidth}}""", [sc, st])
        im = Image.open(f"{out}/{n}.jpg").convert("RGB"); ov = im.copy(); d = ImageDraw.Draw(ov); names = sorted({x[2] for x in r["o"]}); cnt = {}
        for x, y, k in r["o"]:
            c = (255, 255, 255) if k[0] == "*" else tuple(int(v * 255) for v in colorsys.hsv_to_rgb((names.index(k) * 0.381) % 1, 0.9, 1)); cnt[k] = cnt.get(k, 0) + 1
            d.rectangle([x - st / 2, y - st / 2, x + st / 2, y + st / 2], fill=c)
        Image.blend(im, ov, 0.45).save(f"{out}/{n}_map.jpg", quality=85)
        miss = [k for k, _ in r["hits"] if k not in cnt]
        eggs = pg.evaluate("sc=>[...$(sc).querySelectorAll('.td-egg')].map(g=>{const m=$(sc).querySelector('svg').getScreenCTM(),e=TD_EGG[g.dataset.egg];return [e.id,m.a*e.x+m.e,m.d*e.y+m.f]})", sc)
        bad = []
        for i, x, y in eggs:
            pg.mouse.click(x, y); pg.wait_for_timeout(120)
            if not pg.evaluate("i=>!!td.notes[i]&&!$('notes-dialog').hidden", i): bad.append(i)
            pg.keyboard.press("Escape"); pg.wait_for_timeout(60)
        pg.screenshot(path=f"{out}/{n}_fi.jpg", type="jpeg", quality=88)
        print(n, "| punts sense zona:", miss, "| ous:", len(eggs), "mal:", bad, "| desborda:", r["over"], "| px:", cnt)
    pg.evaluate(RST); pg.evaluate("()=>{tdOpenLobby('mti')}"); pg.wait_for_timeout(300); pg.evaluate("()=>tdNotesOpen()"); pg.wait_for_timeout(400); pg.screenshot(path=f"{out}/quadern.png")
    pg.evaluate("()=>{delete td.notes['mti-lluna'];tdNotesClose();tdRenderLobby();tdEggFind('mti-lluna')}"); pg.wait_for_timeout(600); pg.screenshot(path=f"{out}/nota.png")
    print(pg.evaluate("()=>[tdNotesCount(),TD_EGGS.length,JSON.parse(localStorage.getItem(TD_SAVE_KEY)).notes['nau-placa']]"), "errors:", e)
    b.close()
