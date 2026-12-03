import sys, json
from playwright.sync_api import sync_playwright
src=sys.argv[1]; AXE=open('/home/claude/axe/node_modules/axe-core/axe.min.js').read()
out=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,vp,lang,dim in [('desktop-en',(1280,900),'en',False),('mobile-kk',(375,812),'kk',False),('desktop-ru-dim',(1280,900),'ru',True)]:
        pg=b.new_page(viewport={'width':vp[0],'height':vp[1]}, bypass_csp=True)  # CSP blocks injecting axe itself
        pg.goto(f'file://{src}/index.html?lang={lang}'); pg.wait_for_timeout(600)
        pg.evaluate("document.getElementById('snow').hidden=true")
        if dim: pg.click('[data-testid=lamp-toggle]'); pg.wait_for_timeout(300)
        pg.add_script_tag(content=AXE)
        r=pg.evaluate("axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','best-practice']}})")
        print('==',name,'violations:',len(r['violations']),'passes:',len(r['passes']))
        for v in r['violations']:
            print(' -',v['id'],v['impact'],len(v['nodes']),'|',v['help'])
            for n in v['nodes'][:3]: print('     ',n['target'], (n.get('any') or [{}])[0].get('message','')[:140] if n.get('any') else '')
        out.append({'page':name,'violations':[{'id':v['id'],'impact':v['impact'],'nodes':len(v['nodes']),'help':v['help']} for v in r['violations']],'passes':len(r['passes'])})
    b.close()
json.dump(out,open(sys.argv[2],'w'),indent=1)
