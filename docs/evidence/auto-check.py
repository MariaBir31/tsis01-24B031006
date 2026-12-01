import sys, json
from playwright.sync_api import sync_playwright
root=sys.argv[1]; out=sys.argv[2]
url='file://'+root+'/index.html'
res=[]
def rec(id,ok,note): res.append((id,'PASS' if ok else 'FAIL',note)); print(id,'PASS' if ok else 'FAIL',note)
with sync_playwright() as p:
    b=p.chromium.launch()
    errs=[]
    pg=b.new_page(viewport={'width':1440,'height':900})
    pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(url); pg.wait_for_timeout(800)
    pg.screenshot(path=out+'/desktop-en-hero.png')
    pg.screenshot(path=out+'/desktop-en-full.png', full_page=True)
    for lang,word in [('ru','Образование'),('kk','Білім'),('en','Education')]:
        pg.click(f'[data-testid=lang-{lang}]'); pg.wait_for_timeout(300)
        hl=pg.evaluate('document.documentElement.lang'); nav=pg.inner_text('.nav')
        rec(f'lang-{lang}', hl==lang and word in nav, f'html lang={hl}, nav has "{word}"')
        if lang!='en': pg.screenshot(path=out+f'/desktop-{lang}-full.png', full_page=True)
    secs=pg.evaluate("[...document.querySelectorAll('[data-section]')].map(s=>s.dataset.section)")
    rec('sections', all(s in secs for s in ['intro','education','subjects','activities','projects','plans','contact','privacy']), str(secs))
    noalt=pg.evaluate("[...document.images].filter(i=>!i.getAttribute('alt')).length")
    rec('alt', noalt==0, f'images without alt: {noalt}')
    broken=pg.evaluate("[...document.images].filter(i=>i.complete && i.naturalWidth===0 && i.loading!=='lazy').map(i=>i.src)")
    rec('images', len(broken)==0, str(broken))
    meta=pg.evaluate("[!!document.querySelector('meta[charset]'),!!document.querySelector('meta[name=viewport]'),document.title]")
    rec('meta', meta[0] and meta[1] and len(meta[2])>10, str(meta))
    insecure=pg.evaluate("[...document.querySelectorAll('[src],[href]')].map(e=>e.getAttribute('src')||e.getAttribute('href')).filter(u=>u&&u.startsWith('http:'))")
    rec('https-assets', len(insecure)==0, str(insecure))
    # player
    pg.click('#play-btn'); pg.wait_for_timeout(1500)
    playing=pg.evaluate("document.body.classList.contains('is-playing')"); st=pg.inner_text('#status')
    pg.screenshot(path=out+'/desktop-playing.png')
    rec('player', playing and 'Now playing' in st, st)
    pg.click('#play-btn')
    # reload keeps language
    pg.click('[data-testid=lang-ru]'); pg.reload(); pg.wait_for_timeout(400)
    rec('lang-persist', pg.evaluate('document.documentElement.lang')=='ru', 'after reload')
    rec('console', not errs, str(errs[:3]))
    # mobile
    m=b.new_page(viewport={'width':375,'height':812}, device_scale_factor=2, is_mobile=True, has_touch=True)
    m.goto(url+'?lang=kk'); m.wait_for_timeout(800)
    sw=m.evaluate('[document.documentElement.scrollWidth, window.innerWidth]')
    rec('mobile-375', sw[0]<=sw[1], f'scrollWidth={sw[0]} innerWidth={sw[1]}')
    m.screenshot(path=out+'/mobile-kk-hero.png')
    m.click('[data-testid=menu]'); m.wait_for_timeout(300)
    vis=m.is_visible('.nav a[href="#plans"]'); m.screenshot(path=out+'/mobile-menu.png')
    rec('mobile-menu', vis, 'nav visible after menu click')
    m.click('.nav a[href="#plans"]'); m.wait_for_timeout(2500)
    rec('nav-anchor', m.evaluate("Math.abs(document.getElementById('plans').getBoundingClientRect().top)<120"), 'scrolled to plans')
    m.screenshot(path=out+'/mobile-kk-full.png', full_page=True)
    b.close()
json.dump(res, open(out+'/auto-results.json','w'), ensure_ascii=False, indent=1)
