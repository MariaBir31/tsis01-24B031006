import asyncio, json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        bad=0
        for lang in ['kk','ru','en']:
            for w in (360,375,390,412,768,1024,1440):
                pg=await b.new_page(viewport={'width':w,'height':900})
                await pg.goto(f'file:///home/claude/work/tsis01-24B031006/src/index.html?lang={lang}')
                await pg.wait_for_timeout(300)
                r=await pg.evaluate("""()=>[...document.querySelectorAll('.book__spine')].map(s=>{
                  const sr=s.getBoundingClientRect(); let out=0;
                  s.querySelectorAll('span').forEach(t=>{const r=t.getBoundingClientRect();
                    out=Math.max(out, sr.top-r.top+4, r.bottom-sr.bottom+4, sr.left-r.left, r.right-sr.right)});
                  return [s.querySelector('.book__title').textContent, Math.round(out)]}).filter(x=>x[1]>0)""")
                if r: bad+=1; print(lang,w,r)
                await pg.close()
        print('cases with overflow:',bad)
        await b.close()
asyncio.run(main())
