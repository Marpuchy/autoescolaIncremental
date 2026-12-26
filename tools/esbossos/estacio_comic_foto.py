# el còmic, tret del motor del joc: la pàgina ampla i l'alta, per a la pàgina d'esbossos, i fotogrames per a mirar-lo
from cg import obri
from playwright.sync_api import sync_playwright
from PIL import Image
import json
J="/home/claude/autoescolaIncremental/tools/esbossos/estacio_comic.js"; O={}
with sync_playwright() as p:
    for n,(w,h) in {"ample":(1280,964),"alt":(390,844)}.items():
        pg,er=obri(p,J,w,h);pg.evaluate("tdComicOpen('estacio1')")
        N=5;ts=(300,1500,2600,6000);G=pg.evaluate("n=>TD_COMICS.estacio1.pages[n].h/TD_COMICS.estacio1.pages[n].w",{"ample":"wide","alt":"tall"}[n])
        o=Image.new("RGB",(1240,3000))
        for i in range(N):
            pg.wait_for_timeout(700)
            for k,t in enumerate(ts):
                pg.evaluate("t=>document.querySelector('.cm-panel.now').getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=t})",t);pg.wait_for_timeout(80)
                pg.locator(".cm-panel.now").screenshot(path="/tmp/x.png");im=Image.open("/tmp/x.png").convert("RGB");s=min(305/im.width,330/im.height);o.paste(im.resize((int(im.width*s),int(im.height*s))),(310*k,(sum((160,160,335,130,110)[:i]) if n=="ample" else i*165)))
            pg.keyboard.press("ArrowRight")
        o.crop((0,0,1240,900)).save(f"/home/claude/rev/est/f_{n}.png");pg.wait_for_timeout(500)
        O[n]=pg.evaluate("document.querySelector('.cm-page').innerHTML");print(n,len(O[n]),er)
    O["css"]=pg.evaluate("document.getElementById('ce-css').textContent")
json.dump(O,open("/home/claude/rev/est/comic.json","w"))
