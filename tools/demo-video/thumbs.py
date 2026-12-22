from playwright.sync_api import sync_playwright
S='file:///home/claude/creb-web/assets/demo/tour/screens/'
OUT='/home/claude/creb-web/assets/demo/img/'
SETS={'full':('01_dashboard','01_dashboard'),'onboarding':('o01_signup','o05_idv_intro'),'invest':('03_purchase_50','03_purchase_50_bonds'),'withdraw':('09_withdraw_20','09_withdraw_20_bonds')}
PLAY='''<div class="play"><div class="halo"></div><div class="btn"><svg viewBox="0 0 24 24" width="38" height="38"><path d="M8 5.5v13l10.5-6.5z" fill="#0b1210"/></svg></div></div>'''
CSS='''*{margin:0;box-sizing:border-box}body{width:1600px;height:900px;overflow:hidden;background:linear-gradient(180deg,#eeece9,#e9e7e3)}
.web{position:absolute;left:120px;top:90px;width:1200px;height:675px;border-radius:14px;overflow:hidden;box-shadow:0 30px 80px rgba(0,20,16,.18),0 2px 8px rgba(0,20,16,.08);background:#fff}
.web img,.ph img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.ph{position:absolute;left:1180px;top:140px;width:320px;height:672px;border-radius:52px;background:#0d1714;padding:11px;box-shadow:0 30px 70px rgba(0,20,16,.28)}
.ph img{border-radius:42px}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,36,30,0) 40%,rgba(18,36,30,.42) 72%,rgba(18,36,30,.78) 100%)}
.play{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%)}.halo{position:absolute;left:50%;top:50%;width:176px;height:176px;margin:-88px 0 0 -88px;border-radius:50%;background:rgba(255,255,255,.22);box-shadow:0 0 0 1px rgba(255,255,255,.35)}
.btn{position:relative;width:128px;height:128px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 12px 34px rgba(0,20,16,.25)}.btn svg{margin-left:6px}'''
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1600,'height':900})
    for k,(w,m) in SETS.items():
        open('th/p.html','w').write(f'<style>{CSS}</style><div class="web"><img src="{S}web/{w}.webp"></div><div class="ph"><img src="{S}mobile/{m}.webp"></div><div class="shade"></div>{PLAY}'); pg.goto('file:///home/claude/vid/th/p.html')
        pg.wait_for_timeout(500); pg.screenshot(path=f'th/{k}.png')
    pg.set_viewport_size({'width':1280,'height':1160})
    open('th/p.html','w').write(f'<style>{CSS} body{{width:1280px;height:1160px}} .z{{position:absolute;left:-60px;top:140px;width:1900px;height:1069px;border-radius:0;overflow:hidden}} .z img{{width:100%;height:100%;object-fit:cover;object-position:top}} .shade{{background:linear-gradient(180deg,rgba(18,36,30,0) 45%,rgba(18,36,30,.5) 78%,rgba(18,36,30,.85) 100%)}} .play{{top:44%}}</style><div class="z"><img src="{S}web/03_purchase_50.webp"></div><div class="shade"></div>{PLAY}'); pg.goto('file:///home/claude/vid/th/p.html')
    pg.wait_for_timeout(500); pg.screenshot(path='th/video.png'); b.close()
import cv2
for k in list(SETS)+['video']:
    cv2.imwrite(f'{OUT}thumb-{k}.webp',cv2.imread(f'th/{k}.png'),[cv2.IMWRITE_WEBP_QUALITY,86])
print('ok')
