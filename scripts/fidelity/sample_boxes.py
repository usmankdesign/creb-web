"""Sample box metrics (size, padding, gap, type, colour) for selectors across widths.
usage: python3 sample_boxes.py <artifact.html> <out.json> <spec.json>
spec: {"name": "css selector", ...}"""
import json,sys
from playwright.sync_api import sync_playwright
W=[360,390,768,1024,1440,1460,1920]
SPEC=json.load(open(sys.argv[3]))
JS=r'''(S)=>{const o={};for(const[k,s]of Object.entries(S)){const e=[...document.querySelectorAll(s)].find(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(x).visibility!=='hidden'});
if(!e){o[k]=null;continue}const c=getComputedStyle(e),r=e.getBoundingClientRect();
o[k]={x:+r.left.toFixed(1),y:+(r.top+scrollY).toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1),pt:c.paddingTop,pr:c.paddingRight,pb:c.paddingBottom,pl:c.paddingLeft,mt:c.marginTop,mb:c.marginBottom,gap:c.columnGap+'/'+c.rowGap,fs:c.fontSize,lh:c.lineHeight,ls:c.letterSpacing,ff:c.fontFamily.split(',')[0].replace(/"/g,''),fw:c.fontWeight,col:c.color,bg:c.backgroundColor,bt:c.borderTopWidth+' '+c.borderTopColor,bb:c.borderBottomWidth+' '+c.borderBottomColor,rad:c.borderTopLeftRadius,disp:c.display,gtc:c.gridTemplateColumns,pos:c.position,z:c.zIndex,op:c.opacity,td:c.textDecorationLine,mw:c.maxWidth,ai:c.alignItems,jc:c.justifyContent,shadow:c.boxShadow}}return o}'''
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); res={}
  for w in W:
    pg=b.new_page(viewport={'width':w,'height':900}); pg.goto('file://'+sys.argv[1]); pg.wait_for_timeout(1200)
    pg.evaluate("document.getElementById('review')&&document.getElementById('review').remove()")
    res[w]=pg.evaluate(JS,SPEC); pg.close()
  b.close()
json.dump(res,open(sys.argv[2],'w'),indent=1)
