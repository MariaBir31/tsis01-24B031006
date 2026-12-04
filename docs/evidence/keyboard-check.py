# T-16: keyboard-only walk-through (Playwright, Chromium). Presses Tab 120 times and
# checks that every visible focusable element receives focus, that the first stop is
# the skip link and that every focused element shows an outline or focus shadow.
from playwright.sync_api import sync_playwright
URL = 'file:///home/claude/work/tsis01-24B031006/src/index.html?lang=en'
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1440, 'height': 900})
    pg.goto(URL); pg.wait_for_timeout(400)
    pg.evaluate("""window.__f=[];document.addEventListener('focusin',e=>{const s=getComputedStyle(e.target);
      window.__f.push({el:e.target, vis:(s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>0)||s.boxShadow!=='none'})})""")
    for _ in range(120): pg.keyboard.press('Tab')
    print(pg.evaluate("""()=>{const all=[...document.querySelectorAll('a[href],button,select,input,textarea,[tabindex="0"]')]
      .filter(e=>{const s=getComputedStyle(e);return e.offsetParent!==null&&s.visibility!=='hidden'&&!e.closest('[hidden]')&&!e.disabled});
      const got=new Set(window.__f.map(x=>x.el));
      return {first:window.__f[0].el.textContent.trim(), focusable:all.length, reached:all.filter(e=>got.has(e)).length,
              withoutVisibleFocus:window.__f.filter(x=>!x.vis).length}}"""))
    b.close()
