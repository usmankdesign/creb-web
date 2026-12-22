import json,subprocess,sys,os,numpy as np,cv2
REPO='/home/claude/creb-web/assets/demo/'
T=json.load(open(REPO+'tour/tour.json')); LOG=json.load(open('rec/log.json'))
FPS=30; SR=48000; XF=0.4
SIZE={'web':(1920,1080),'mobile':(1080,1920)}
def dur(p): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]))
def pcm(p): return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-']),dtype=np.float32)
def card(key,view):
    im=cv2.imread(f'cards/{key}_{view}.png'); return cv2.resize(im,SIZE[view],interpolation=cv2.INTER_AREA)
def crop_fn(view,part):
    shots=LOG[f'{view}_{part}']
    if view=='mobile': return lambda im: cv2.resize(im,SIZE[view],interpolation=cv2.INTER_AREA)
    rs=[r for s in shots for r in s['r']]
    x0=min(r[0] for r in rs)-48; y0=min(r[1] for r in rs)-40; x1=max(r[2] for r in rs)+48; y1=max(r[3] for r in rs)+40
    w=x1-x0; h=y1-y0
    if w/h<16/9: nw=h*16/9; x0-=(nw-w)/2; w=nw
    else: nh=w*9/16; y0-=(nh-h)/2; h=nh
    x0=max(0,min(x0,1920-w)); y0=max(0,min(y0,1080-h)); s=2
    box=[int(x0*s),int(y0*s),int((x0+w)*s),int((y0+h)*s)]
    return lambda im: cv2.resize(im[box[1]:box[3],box[0]:box[2]],SIZE['web'],interpolation=cv2.INTER_AREA)
def voice_of(st,view):
    v=st.get('voiceM') if view=='mobile' and st.get('voiceM') else st.get('voice')
    return REPO+v.replace('tour/','tour/',1) if v else None
def part_segments(part,view,with_card=True):
    steps=T['tours'][part]['steps']; shots=LOG[f'{view}_{part}']; cf=crop_fn(view,part)
    segs=[]
    if with_card:
        v=voice_of(steps[0],view); segs.append(dict(img=card(part,view),audio=v,dur=dur(v)+0.9,lead=0.35,chapter=('Intro',None)))
    for k,sh in enumerate(shots):
        st=steps[k+1]; v=voice_of(st,view); d=(dur(v) if v else 2.5)+0.7
        if k==len(shots)-1: d+=1.2
        segs.append(dict(img=cf(cv2.imread(sh['f'])),audio=v,dur=max(d,2.4),lead=0.25,chapter=(T['chapters'].get(st.get('chapter')),st.get('chapter'))))
    return segs
def build(name,view,segs):
    W,H=SIZE[view]; intro=card('intro',view)
    bg=intro[5,5].copy(); solid=np.full_like(intro,bg)
    seq=[dict(img=intro,dur=2.6,audio=None,lead=0,chapter=(None,None),fadein=0.7)]+segs
    # timeline
    t=0; starts=[]
    for i,s in enumerate(seq):
        starts.append(t); t+=s['dur']-(XF if i<len(seq)-1 else 0)
    total=t; n=int(round(total*FPS))
    audio=np.zeros(int(total*SR)+SR,dtype=np.float32)
    for s,st in zip(seq,starts):
        if s['audio']:
            a=pcm(s['audio']); o=int((st+s['lead'])*SR); audio[o:o+len(a)]+=a[:len(audio)-o]
    wav=f'out/{name}.wav'; import wave
    with wave.open(wav,'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(audio[:int(total*SR)],-1,1)*32767).astype('<i2').tobytes())
    mp4=f'out/{name}.mp4'
    ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',wav,'-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart','-shortest',mp4],stdin=subprocess.PIPE)
    idx=0
    for f in range(n):
        tt=f/FPS
        while idx+1<len(seq) and tt>=starts[idx+1]: idx+=1
        s=seq[idx]; fr=s['img']; lt=tt-starts[idx]
        if s.get('fadein') and lt<s['fadein']:
            a=lt/s['fadein']; a=a*a*(3-2*a); sc=0.97+0.03*a
            M=cv2.getRotationMatrix2D((W/2,H/2),0,sc); z=cv2.warpAffine(fr,M,(W,H),borderMode=cv2.BORDER_REPLICATE)
            fr=cv2.addWeighted(z,a,solid,1-a,0)
        nxt=idx+1<len(seq) and tt>=starts[idx]+s['dur']-XF
        if nxt:
            a=(tt-(starts[idx]+s['dur']-XF))/XF; a=a*a*(3-2*a); fr=cv2.addWeighted(seq[idx+1]['img'],a,fr,1-a,0)
        ff.stdin.write(fr.tobytes())
    ff.stdin.close(); ff.wait(); os.remove(wav)
    chapters=[]; last=None
    for s,st in zip(seq,starts):
        lab,cid=s['chapter']
        if lab and lab!=last: chapters.append({'id':cid or 'intro','label':lab,'t':round(st,2)}); last=lab
    return {'duration':round(total,2),'chapters':chapters}
if __name__=='__main__':
    os.makedirs('out',exist_ok=True); meta=json.load(open('out/meta.json')) if os.path.exists('out/meta.json') else {}
    for job in sys.argv[1:]:
        part,view=job.split('_')
        if part=='full':
            segs=[dict(img=card('full',view),audio=None,dur=3.6,lead=0,chapter=('Intro',None))]
            for p in ('onboarding','invest','withdraw'):
                ps=part_segments(p,view); ps[0]['chapter']=(T['tours'][p]['label'],p); segs+=ps
            m=build(job,view,segs)
        else: m=build(job,view,part_segments(part,view))
        meta[job]=m; print(job,m['duration'],len(m['chapters']),flush=True)
        json.dump(meta,open('out/meta.json','w'),indent=1)
