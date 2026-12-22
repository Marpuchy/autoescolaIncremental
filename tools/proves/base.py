import sys, json, time
from playwright.sync_api import sync_playwright
import pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2].as_uri() + "/"
INIT = """localStorage.setItem('estudi-qui','comu');localStorage.setItem('estudi-proves-copiat','1');"""
def open_page(p, w=1440, h=900, page_url="index.html", mobile=False):
    b = p.chromium.launch(args=["--enable-precise-memory-info"])
    ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1, is_mobile=mobile, has_touch=mobile)
    ctx.add_init_script(INIT)
    pg = ctx.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
    pg.on("console", lambda m: m.type == "error" and errs.append(m.text[:200]))
    pg.route("**/*supabase*/**", lambda r: r.fulfill(status=200, body="[]", content_type="application/json"))
    t0 = time.time()
    pg.goto(ROOT + page_url, wait_until="load")
    pg.wait_for_timeout(800)
    return b, pg, errs, time.time() - t0
