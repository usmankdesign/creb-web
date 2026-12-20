import json,sys
from playwright.sync_api import sync_playwright
SEL={
 'eyebrow':'.v3head .gl-ey, .sh .gl-ey', 'h2':'.v3t', 'head':'.v3head.sh, .hw-head.sh, .sh.hw2-hd',
 'head_lead':'.sh > p:last-child', 'btn_fill':'.btn.fill', 'btn_line':'.btn:not(.fill)',
 'fq_list':'.fq-l','fq_item':'details.fq','fq_sum':'details.fq > summary','fq_icon':'details.fq > summary > *:last-child','fq_ans':'.fq-a','fq_ans_p':'.fq-a p',
 'tile':'.hw-tiles > *','section':'section.v3sec','wrap':'.v3sec .wrap',
}
JS=r'''(SEL)=>{const P=(el)=>{const c=getComputedStyle(el),r=el.getBoundingClientRect();return {cls:(el.className||'').toString().slice(0,36),t:(el.innerText||'').trim().slice(0,24).replace(/\n/g,' '),w:+r.width.toFixed(1),h:+r.height.toFixed(1),ff:c.fontFamily.split(',')[0].replace(/"/g,''),fs:c.fontSize,lh:c.lineHeight,ls:c.letterSpacing,fw:c.fontWeight,col:c.color,bg:c.backgroundColor,pad:c.padding,mar:c.margin,rad:c.borderTopLeftRadius,bt:c.borderTopWidth+' '+c.borderTopStyle+' '+c.borderTopColor,bb:c.borderBottomWidth+' '+c.borderBottomColor,gtc:c.gridTemplateColumns,gap:c.rowGap+' / '+c.columnGap,ai:c.alignItems,disp:c.display,mw:c.maxWidth}};
const o={};for(const[k,s]of Object.entries(SEL)){o[k]=[...document.querySelectorAll(s)].filter(e=>e.getBoundingClientRect().width>0).slice(0,3).map(P)}return o}'''
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); res={}
  for w in [int(x) for x in sys.argv[3].split(",")]:
    pg=b.new_page(viewport={'width':w,'height':900}); pg.goto('file://'+sys.argv[1]); pg.wait_for_timeout(2000)
    res[w]=pg.evaluate(JS,SEL); pg.close()
  b.close(); json.dump(res,open(sys.argv[2],'w'),indent=1)
