import json,sys,os,time
from playwright.sync_api import sync_playwright
OUT='/home/claude/vid/rec'; os.makedirs(OUT,exist_ok=True)
HIDE='.c-tour-bar,.c-launch,.c-voice-btn,.c-tour-note,.c-panel-tour{display:none!important} html.is-tour-page body{--tour-bar-h:0px} .c-tour-main{padding-top:var(--_co-spacing---space--32)!important;height:100vh!important} *{caret-color:transparent!important}'
log={}
with sync_playwright() as p:
    b=p.chromium.launch()
    VIEWS=[v for v in (('web',(1920,1080),2),('mobile',(360,640),3)) if v[0] in sys.argv[1:]]
    for view,vp,dsf in VIEWS:
        ctx=b.new_context(viewport={'width':vp[0],'height':vp[1]},device_scale_factor=dsf)
        ctx.add_init_script("localStorage.setItem('creb_tour_voice','false');localStorage.setItem('creb_tour_view','\"%s\"');" % view)
        pg=ctx.new_page()
        pg.goto('https://crebonds.webflow.io/explore-platform',wait_until='load',timeout=90000)
        pg.wait_for_selector('.c-gate__input',timeout=30000)
        pg.fill('.c-gate__input','tour-recording@example.com'); pg.evaluate("document.querySelector('.c-gate__form').requestSubmit()")
        pg.wait_for_selector('.c-tour-card [data-act="next"]',timeout=30000)
        pg.add_style_tag(content=HIDE); pg.evaluate("window.dispatchEvent(new Event('resize'))"); pg.wait_for_timeout(800)
        for part in ('onboarding','invest','withdraw'):
            pg.evaluate("p=>document.querySelector('[data-set-tour=\"'+p+'\"]').click()", part); pg.wait_for_timeout(1200)
            # intro modal -> start
            pg.evaluate("document.querySelector('.c-tour-card [data-act=next]').click()"); pg.wait_for_timeout(1300)
            i=1; shots=[]
            while True:
                pg.evaluate("window.dispatchEvent(new Event('resize'))"); pg.wait_for_timeout(700)
                f=f'{OUT}/{view}_{part}_{i:02d}.png'; pg.screenshot(path=f)
                r=pg.evaluate("[...document.querySelectorAll('.c-tour-frame,.c-tip.is-shown,.c-tour-modal:not([hidden]) .c-tour-card')].filter(e=>e.offsetParent!==null||getComputedStyle(e).position=='fixed').map(e=>{const b=e.getBoundingClientRect();return [b.left,b.top,b.right,b.bottom]})")
                shots.append({'f':f,'r':r})
                end=pg.evaluate("!!document.querySelector('.c-tour-modal:not([hidden]) .c-tour-card')")
                if end: break
                pg.evaluate("document.querySelector('.c-tip [data-act=next]').click()"); pg.wait_for_timeout(900); i+=1
                if i>40: break
            log[f'{view}_{part}']=shots
            print(view,part,len(shots),flush=True)
        ctx.close()
    b.close()
old=json.load(open(f'{OUT}/log.json')) if os.path.exists(f'{OUT}/log.json') else {}
old.update(log); json.dump(old,open(f'{OUT}/log.json','w'),indent=1)
