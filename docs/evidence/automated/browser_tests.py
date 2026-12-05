import json,sys
from playwright.sync_api import sync_playwright
U="http://localhost:8765/"
R={}
with sync_playwright() as p:
    b=p.chromium.launch()
    pg=b.new_page(viewport={"width":1280,"height":800})
    pg.goto(U)
    # AC-02 persist
    pg.click('[data-testid=lang-ru]'); pg.reload(); R['AC-02']=pg.evaluate("document.documentElement.lang")
    # AC-04 subjects + education
    for l in ['kk','ru','en']:
        pg.click(f'[data-testid=lang-{l}]')
        R[f'AC-04-{l}']=pg.evaluate("""({cards:document.querySelectorAll('[data-section=subjects] .card').length,
          codes:[...document.querySelectorAll('.course-code')].map(e=>e.textContent).join(' '),
          edu:[...document.querySelectorAll('[data-section=education] h3')].map(e=>e.textContent)})""")
    # AC-05 GitHub
    a=pg.locator('[data-section=projects] a[href*=github]')
    R['AC-05']={'href':a.get_attribute('href'),'target':a.get_attribute('target'),'rel':a.get_attribute('rel')}
    with pg.expect_popup() as pop: a.click()
    R['AC-05-popup']=pop.value.url; pop.value.close()
    # AC-08 contact
    R['AC-08']=pg.evaluate("""({tel:document.querySelectorAll('a[href^="tel:"]').length,mail:document.querySelectorAll('a[href^="mailto:"]').length,
      forms:document.forms.length, privacy:!!document.querySelector('[data-section=privacy] p').textContent.trim(),
      digits:/\\+?\\d[\\d\\s\\-()]{8,}\\d/.test(document.body.innerText)})""")
    # FR-11 theme
    pg.click('.theme-toggle'); t1=pg.evaluate("document.documentElement.dataset.theme"); pg.reload(); R['FR-11']=[t1,pg.evaluate("document.documentElement.dataset.theme")]
    pg.click('.theme-toggle')
    # AC-10 keyboard
    pg.goto(U); pg.keyboard.press('Tab')
    R['AC-10-first']=pg.evaluate("[document.activeElement.className,document.activeElement.textContent.trim()]")
    focus=[]
    for i in range(14):
        pg.keyboard.press('Tab')
        focus.append(pg.evaluate("(()=>{const e=document.activeElement;const s=getComputedStyle(e);return (e.dataset.testid||e.textContent.trim().slice(0,12))+'|'+(s.outlineStyle!=='none'&&s.outlineWidth!=='0px' || s.boxShadow!=='none')})()"))
    R['AC-10-focus']=focus
    pg.focus('[data-testid=lang-en]'); pg.keyboard.press('Enter'); R['AC-10-enter']=pg.evaluate("document.documentElement.lang")
    b.close()
    # storage blocked + no JS
    b=p.chromium.launch(); ctx=b.new_context(java_script_enabled=False); pg=ctx.new_page(); pg.goto(U)
    R['noJS']=pg.evaluate("1") if False else pg.locator('h1').inner_text()+' | '+pg.locator('[data-section=subjects] h2').inner_text()
    ctx=b.new_context(); pg=ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
    pg.goto(U); pg.click('[data-testid=lang-en]'); R['storageBlocked']=[pg.evaluate("document.documentElement.lang"),errs]
    # 404
    r=pg.goto(U+'does-not-exist'); R['404']=r.status
    b.close()
    for name,bt in (('firefox',p.firefox),('webkit',p.webkit)):
        try:
            bb=bt.launch(); pg=bb.new_page(viewport={'width':375,'height':812}); pg.goto(U); pg.click('[data-testid=lang-en]')
            R[name]=[pg.evaluate("document.documentElement.lang"),pg.evaluate("document.documentElement.scrollWidth<=innerWidth")]; bb.close()
        except Exception as e: R[name]='n/a '+str(e)[:80]
print(json.dumps(R,ensure_ascii=False,indent=1))
