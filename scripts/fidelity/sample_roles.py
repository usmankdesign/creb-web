"""Sample the artifact's computed values per design role across viewport widths.
usage: python3 sample_roles.py <artifact.html> <out.json>
Roles are located by selector, optionally narrowed by leading text."""
import json,sys
from playwright.sync_api import sync_playwright
W=[320,360,390,420,1000,1440,1460,1520,1600,1760,1920]
# role: (selector, text-prefix or None, css property, axis)
ROLES={
 # type
 'size/display':('h1',None,'fontSize'),
 'size/h2':('.v3t','How 8.50','fontSize'),
 'size/h3':('h2, h3','Put your money','fontSize'),
 'size/h3-alt':('.ivh',None,'fontSize'),
 'size/h4':('.hw-tih',None,'fontSize'),
 'size/h5':('h3, h4','No management fees','fontSize'),
 'size/title-sm':('*','Bond snapshot','fontSize'),
 'size/numeral':('.fv',None,'fontSize'),
 'size/stat':('*','Daily','fontSize'),
 'size/lead':('.hsub',None,'fontSize'),
 'size/subhead':('details.fq > summary *','What am I','fontSize'),
 'size/body':('.ivp',None,'fontSize'),
 'size/intro':('.k-wsub',None,'fontSize'),
 'size/eyebrow':('.gl-ey','How it works','fontSize'),
 'size/button':('.btn.fill',None,'fontSize'),
 'size/ui-lg':('nav a, nav span, nav div','Who we are','fontSize'),
 'size/stat-label':('*','Total bond offer','fontSize'),
 'size/label':('*','Target return','fontSize'),
 'size/caption':('footer p, footer div, .ft p','Compound Real','fontSize'),
 'size/fine':('.lgl',None,'fontSize'),
 # space
 'gutter':('.v3sec .wrap',None,'paddingLeft'),
 'section/y':('section.v3sec',None,'paddingTop'),
 'section-head/mb':('.v3head.sh, .hw-head.sh, .sh.hw2-hd',None,'marginBottom'),
 'section-head/gap':('.v3head.sh, .hw-head.sh, .sh.hw2-hd',None,'columnGap'),
 'button/h':('.btn.fill',None,'height'),
 'button/px':('.btn.fill',None,'paddingLeft'),
 'faq/py':('details.fq > summary',None,'paddingTop'),
 'faq/gap':('details.fq > summary',None,'columnGap'),
 'faq/icon':('details.fq > summary > *:last-child',None,'width'),
 'button/gap':('.btn.fill',None,'columnGap'),
 'faq/answer-pr':('.fq-a',None,'paddingRight'),
 'faq/answer-pb':('.fq-a',None,'paddingBottom'),
 'container/lead':('.sh > p:last-child',None,'maxWidth'),
}
JS=r'''(R)=>{const o={};for(const[k,[s,t,prop]]of Object.entries(R)){
 let els=[...document.querySelectorAll(s)].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0});
 if(t) els=els.filter(e=>(e.textContent||'').trim().startsWith(t)&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()));
 const e=els[0]; if(!e){o[k]=null;continue}
 const c=getComputedStyle(e); let v;
 if(prop==='height') v=e.getBoundingClientRect().height; else if(prop==='width') v=e.getBoundingClientRect().width; else v=parseFloat(c[prop]);
 o[k]=isNaN(v)?null:+v.toFixed(3);}return o}'''
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); res={}
  for w in W:
    pg=b.new_page(viewport={'width':w,'height':900}); pg.goto('file://'+sys.argv[1]); pg.wait_for_timeout(1200)
    res[w]=pg.evaluate(JS,ROLES); pg.close()
  b.close()
json.dump(res,open(sys.argv[2],'w'),indent=1)
