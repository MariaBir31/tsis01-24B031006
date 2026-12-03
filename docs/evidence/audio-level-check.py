import sys
from playwright.sync_api import sync_playwright
url='file://'+sys.argv[1]+'/index.html'
JS="""async () => { let mx=0; for (let i=0;i<40;i++){ mx=Math.max(mx, window.Player.debug().peak); await new Promise(r=>setTimeout(r,50)); } return mx; }"""
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); pg.goto(url); pg.wait_for_timeout(300)
    pg.click('#play-btn'); pg.wait_for_timeout(600)
    for mood in ['lofi','rock','swing']:
        pg.select_option('#mood',mood); pg.wait_for_timeout(300)
        print(mood, 'max peak over 2s:', pg.evaluate(JS), '/127')
    pg.click('#play-btn'); pg.wait_for_timeout(300); pg.click('#play-btn'); pg.wait_for_timeout(600)
    print('after pause+play', pg.evaluate(JS), pg.evaluate('window.Player.debug().state'))
    b.close()
