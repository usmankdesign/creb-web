import json,sys
from playwright.sync_api import sync_playwright
CDN='https://cdn.prod.website-files.com/6b2790e4b0b917cbaa455535/'
DARK=CDN+'6b2ad8bc1b2872a494498089_compound-reb-wordmark-dark.svg'
WHITE=CDN+'6b27cb31d5543979ef990bc4_compound-reb-wordmark-white.svg'
STRIPES=CDN+'6b286b0bbf3d8b8ae472f9f0_contact-hero-stripes.webp'
CARDS={
 'onboarding':('Part 1 of 3 · About 2 minutes','Onboarding','Create your account, verify your identity with Plaid and link your bank. No sign-up needed. Everything here uses sample data.'),
 'invest':('Part 2 of 3 · Under 2 minutes','Invest','A short guided tour of your dashboard and your first bond purchase. No sign-up needed. Everything here uses sample data.'),
 'withdraw':('Part 3 of 3 · Under 1 minute','Withdraw','See how to take money out: check what is available, choose an amount and confirm. Everything here uses sample data.'),
 'full':('Start here · Under 5 minutes','The full walkthrough','Open your account, verify your identity, link your bank, buy bonds and withdraw. Narrated step by step, with sample data.'),
}
def html(kind,eb='',ti='',tx=''):
    if kind=='intro':
        return f'''<section class="u-theme-dark" style="position:fixed;inset:0;display:grid;place-items:center;background:var(--_co-theme---surface--subtle);overflow:hidden">
<img src="{STRIPES}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.10;filter:invert(1)">
<img src="{WHITE}" alt="" style="position:relative;width:var(--iw);height:auto"></section>'''
    return f'''<section class="c-page-hero is-subtle" style="position:fixed;inset:0;padding:0;min-height:0;display:block">
<img src="{STRIPES}" alt="" class="c-page-hero__bg">
<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 8vw;zoom:var(--z)">
<p class="t-eyebrow u-color-accent" style="margin:0">{eb}</p>
<h1 class="t-display u-color-primary" style="margin:var(--_co-spacing---space--16) 0 0">{ti}</h1>
<p class="t-lead u-color-secondary" style="margin:var(--_co-spacing---space--20) 0 0;max-width:var(--_co-spacing---container--narrow)">{tx}</p></div></section>'''
out=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch()
    for view,vp,dsf in (('web',(1920,1080),1),('mobile',(360,640),3)):
        pg=b.new_page(viewport={'width':vp[0],'height':vp[1]},device_scale_factor=dsf)
        pg.goto('https://crebonds.webflow.io/404',wait_until='load',timeout=60000); pg.wait_for_timeout(1200)
        pg.evaluate("v=>{const r=document.documentElement.style;r.setProperty('--z',v=='web'?'1.55':'1');r.setProperty('--lw',v=='web'?'260px':'190px');r.setProperty('--iw',v=='web'?'560px':'250px')}", view)
        for key,(eb,ti,tx) in [('intro',('','',''))]+list(CARDS.items()):
            k='intro' if key=='intro' else 'card'
            pg.evaluate("h=>{document.body.innerHTML=h;document.body.style.overflow='hidden'}", html(k,eb,ti,tx))
            pg.wait_for_timeout(900)
            pg.screenshot(path=f'{out}/{key}_{view}.png')
        pg.close()
    b.close()
