import cv2,numpy as np,sys
sys.argv=['x']; import compose as C
R='/home/claude/creb-web/assets/demo/'
def play(im,r):
    h,w=im.shape[:2]; cx,cy=w//2,h//2; S=4
    big=cv2.resize(im,(w*S,h*S),interpolation=cv2.INTER_LINEAR) if False else None
    ov=im.copy()
    sh=np.zeros_like(im); cv2.circle(sh,(cx,cy+6),r+6,(0,0,0),-1,cv2.LINE_AA); sh=cv2.GaussianBlur(sh,(0,0),18)
    im=cv2.subtract(im,(sh*0.35).astype(np.uint8))
    cv2.circle(im,(cx,cy),r,(255,255,255),-1,cv2.LINE_AA)
    t=r*0.42; pts=np.array([[cx-t*0.7,cy-t],[cx-t*0.7,cy+t],[cx+t*1.05,cy]],np.float32)
    cv2.fillPoly(im,[np.round(pts*16).astype(np.int32)],(16,20,0),cv2.LINE_AA,shift=4)
    return im
def web(part,idx):
    cf=C.crop_fn('web',part); return cf(cv2.imread(C.LOG[f'web_{part}'][idx]['f']))
for name,(part,idx) in {'full':('invest',0),'onboarding':('onboarding',0),'invest':('invest',5),'withdraw':('withdraw',2)}.items():
    im=cv2.resize(web(part,idx),(1600,900),interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'{R}img/thumb-{name}.webp',play(im,58),[cv2.IMWRITE_WEBP_QUALITY,86])
im=web('onboarding',0); h,w=im.shape[:2]; tw=int(h*1280/1160); x=max(0,min(w-tw,1110-tw//2))
im=cv2.resize(im[:,x:x+tw],(1280,1160),interpolation=cv2.INTER_AREA)
cv2.imwrite(f'{R}img/thumb-video.webp',play(im,54),[cv2.IMWRITE_WEBP_QUALITY,86])
for part in ('onboarding','invest','withdraw'):
    for v in ('web','mobile'):
        cv2.imwrite(f'{R}tour/posters/{part}_{v}_poster.jpg',C.card(part,v),[cv2.IMWRITE_JPEG_QUALITY,84])
print('ok')
