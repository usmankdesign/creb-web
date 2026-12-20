"""Fit one fluid CSS expression per role from sampled artifact values.
Anchors: exact at 390 and 1440 (linear between), the artifact's own slope
below 390 and above 1440, and its cap above 1440.
usage: python3 fit_fluid.py roles.json out.json"""
import json,sys
d={int(k):v for k,v in json.load(open(sys.argv[1])).items()}
def n(x,p=4):
  s=f'{x:.{p}f}'.rstrip('0').rstrip('.'); return '0' if s in('-0','') else s
def ev(e,w):
  import re
  x=e.replace('100vw',f'{w}px')
  x=re.sub(r'([\d.]+)vw',lambda m:f'{float(m.group(1))*w/100}px',x)
  x=x.replace('px','').replace('calc','')
  return eval(x,{'min':min,'max':max,'clamp':lambda a,b,c:max(a,min(b,c))})
def fit(r):
  v=lambda w:d[w][r]
  if any(v(w) is None for w in (360,390,1440,1460,1920)): return None
  s1=(v(1440)-v(390))/1050; s0=(v(390)-v(360))/30; s2=(v(1460)-v(1440))/20
  cap=max(v(w) for w in d if w>=1440)
  A=v(390)-s1*390; B=s1*100
  if abs(s1)<1e-9 and abs(s0)<1e-9 and abs(s2)<1e-9: return f'{n(v(390),3)}px'
  # preferred: a plain clamp (exact at 390 and 1440); used when it also
  # reproduces the artifact outside that range within 0.1px
  lo,hi=sorted((v(390),cap))
  c=f'clamp({n(lo,3)}px, calc({n(A,3)}px + {n(B)}vw), {n(hi,3)}px)'.replace('+ -','- ')
  if all(abs(ev(c,w)-d[w][r])<=0.1 for w in d if w>=360 and (w<=390 or w>=1440)): return c
  parts=[f'{n(A,3)}px']
  if abs(B)>1e-6: parts.append(f'{n(B)}vw')
  if abs(s0-s1)>1e-5: parts.append(f'{n(s0-s1)} * min(0px, 100vw - 390px)')
  if abs(s2-s1)>1e-5: parts.append(f'{n(s2-s1)} * max(0px, 100vw - 1440px)')
  e='calc('+' + '.join(parts).replace('+ -','- ')+')'
  # cap only when the post-1440 slope would overshoot the artifact's plateau
  if s2>1e-6 and v(1920)<v(1440)+s2*480-0.01: e=f'min({n(cap,3)}px, {e})'
  return e
out={}
SKIP={'container/lead','section-head/gap'}  # layout values, stay stepped
for r in d[1440]:
  if r in SKIP: continue
  e=fit(r)
  if not e: continue
  err={w:round(ev(e,w)-d[w][r],3) for w in d if 360<=w<=390 or w>=1440}
  out[r]={'expr':e,'anchors':{w:d[w][r] for w in (320,360,390,1440,1920)},'err':{w:x for w,x in err.items() if abs(x)>0.05}}
json.dump(out,open(sys.argv[2],'w'),indent=1)
for r,o in out.items(): print(r.ljust(18),o['expr'],'  ERR' if o['err'] else '',o['err'] or '')
