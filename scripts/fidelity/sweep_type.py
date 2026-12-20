import json,sys
from playwright.sync_api import sync_playwright
JS='''()=>{const g=s=>{const e=document.querySelector(s);if(!e)return null;const c=getComputedStyle(e);return c.fontSize+'/'+c.lineHeight};return {h1:g('h1'),h2:g('.v3t'),eyebrow:g('.gl-ey'),gut:getComputedStyle(document.querySelector('.v3sec .wrap')).paddingLeft}}'''
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  for w in [360,393,430,479,480,560,640,700,767,768,820,991,992,1100,1280,1440,1600,1920]:
    pg=b.new_page(viewport={'width':w,'height':900}); pg.goto('file://'+sys.argv[1]+''); pg.wait_for_timeout(1200)
    print(w,pg.evaluate(JS)); pg.close()
  b.close()
