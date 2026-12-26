from playwright.sync_api import sync_playwright
import sys
def obri(p,extra=None,vw=1240,vh=830):
    b=p.chromium.launch();pg=b.new_page(viewport={"width":vw,"height":vh},device_scale_factor=2);er=[];pg.on("pageerror",lambda e:er.append(str(e)));pg.on("dialog",lambda d:d.accept());pg.goto("file:///home/claude/autoescolaIncremental/index.html");pg.wait_for_timeout(1200)
    pg.click("text=Comú (proves)");pg.wait_for_timeout(1500)
    if extra: pg.add_script_tag(path=extra)
    return pg,er
if __name__=="__main__":
    with sync_playwright() as p:
        pg,er=obri(p);pg.evaluate("tdDev.comic('glacera')");pg.wait_for_timeout(1000)
        for i in range(9):pg.keyboard.press("ArrowRight");pg.wait_for_timeout(900)
        pg.screenshot(path="/home/claude/rev/est/cg.png");print(er)
