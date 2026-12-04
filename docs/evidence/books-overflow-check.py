import asyncio, glob, os
from playwright.async_api import async_playwright
F='/tmp/fnt/package/files/'
css=''
for sub in ['latin','cyrillic','cyrillic-ext','latin-ext']:
    for wt in ['500','700']:
        f=f'cormorant-garamond-{sub}-{wt}-normal.woff2'
        if os.path.exists(F+f):
            css+=f"@font-face{{font-family:'Cormorant Garamond';font-weight:{wt};src:url(https://fonts.gstatic.com/x/{f}) format('woff2');}}\n"
async def fonts_css(route): await route.fulfill(status=200, content_type='text/css', body=css)
async def font_file(route):
    name=route.request.url.rsplit('/',1)[1]
    await route.fulfill(status=200, content_type='font/woff2', body=open(F+name,'rb').read())
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); bad=0
        for lang in ['kk','ru','en']:
            for w in (360,375,390,412,768,1024,1440):
                pg=await b.new_page(viewport={'width':w,'height':900})
                await pg.route('https://fonts.googleapis.com/**', fonts_css)
                await pg.route('https://fonts.gstatic.com/**', font_file)
                await pg.goto(f'file:///home/claude/work/tsis01-24B031006/src/index.html?lang={lang}')
                await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(300)
                fam=await pg.evaluate("document.fonts.check('700 16px \"Cormorant Garamond\"')")
                r=await pg.evaluate("""()=>[...document.querySelectorAll('.book__spine')].map(s=>{
                  const sr=s.getBoundingClientRect(); let out=0;
                  s.querySelectorAll('span').forEach(t=>{const r=t.getBoundingClientRect();
                    out=Math.max(out, sr.top+18-r.top, r.bottom-(sr.bottom-18), sr.left-r.left, r.right-sr.right)});
                  return [s.querySelector('.book__title').textContent, Math.round(out)]}).filter(x=>x[1]>0)""")
                if r: bad+=1; print(lang,w,r)
                if lang=='kk' and w==390: print('cormorant loaded:',fam)
                await pg.close()
        print('cases with overflow:',bad); await b.close()
asyncio.run(main())
