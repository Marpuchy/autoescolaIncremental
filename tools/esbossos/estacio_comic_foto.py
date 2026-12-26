from cg import obri
from playwright.sync_api import sync_playwright
from PIL import Image
def foto(pg,n):
    # la pàgina sencera, a mida de veres i sense animacions a mitges
    pg.add_style_tag(content=".cm-title{display:none}.cm-page{transform:none!important;transition:none!important}.cm-view{overflow:visible!important}")
    pg.evaluate("document.getAnimations().forEach(a=>{try{a.pause();a.currentTime=0}catch(e){}})")
    w,h=(1200,764) if n=="ample" else (400,860)
    pg.set_viewport_size({"width":w+80,"height":h+200});pg.wait_for_timeout(400)
    pg.evaluate("document.querySelector('.cm-page').style.cssText+=';position:fixed;left:0;top:0;z-index:99999;margin:0'");pg.wait_for_timeout(300)
    pg.locator(".cm-page").screenshot(path=f"/home/claude/rev/est/comic_{n}.png")
J="/home/claude/autoescolaIncremental/tools/esbossos/estacio_comic.js"
with sync_playwright() as p:
    pg,er=obri(p,J);pg.evaluate("tdComicOpen('estacio1')")
    for i in range(7):pg.keyboard.press("ArrowRight");pg.wait_for_timeout(700)
    pg.wait_for_timeout(900);foto(pg,"ample");pg.screenshot(path="/home/claude/rev/est/c1.png");print(er)
with sync_playwright() as p:
    pg,er=obri(p,J,390,844);pg.evaluate("tdComicOpen('estacio1')")
    o=Image.new("RGB",(390*4,1688))
    for i in range(7):
        pg.wait_for_timeout(1500);pg.screenshot(path="/tmp/x.png");o.paste(Image.open("/tmp/x.png").resize((390,844)),(390*(i%4),844*(i//4)));pg.keyboard.press("ArrowRight")
    foto(pg,"alt");o.save("/home/claude/rev/est/c2.png");print(er)
