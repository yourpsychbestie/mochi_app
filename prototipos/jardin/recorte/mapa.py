import sys,json,base64,io; sys.path.insert(0,'/private/tmp/claude-501/s/439879323508/scratchpad')
from obj1 import *
import os
if not os.path.exists(O+'lago.png') or '-r' in sys.argv:
    recorta(Image.open(S+'puente.png').convert('RGB'),True).save(O+'puente.png')
    l=Image.open(S+'lago.png').convert('RGB'); px=l.load()
    import colorsys
    Wl,Hl=l.size
    for cx,cy in [(75,85),(157,62),(245,77),(361,84),(505,90),(56,192),(119,238),(279,251),(374,257),(448,258),(533,232)]:
        X0,X1,Y0,Y1=int(cx*2.8)-50,int(cx*2.8)+50,int(cy*2.8)-46,int(cy*2.8)+46
        mal=set()
        for y in range(Y0,Y1):
            for x in range(X0,X1):
                r,g,b=px[x,y]
                if g>r+10 and g>b+10 and r<172: mal.add((x,y))
        mal|={(x+a,y+b) for x,y in mal for a in (-3,-1,1,3) for b in (-3,-1,1,3)}
        for x,y in sorted(mal):   # rellena con el color vecino de la misma franja, siguiendo la orilla
            for k in range(1,70):
                c=[q for q in ((x-k,y),(x+k,y)) if q not in mal and 0<=q[0]<Wl]
                if c: px[x,y]=px[c[0]]; break
        B=(X0-14,max(0,Y0-14),X1+14,Y1+14); z=l.crop(B)
        for _ in range(3): z=z.filter(ImageFilter.MedianFilter(13))
        l.paste(z,B[:2]); px=l.load()
    recorta(l,False,False).rotate(90,expand=True).save(O+'lago.png')
if not os.path.exists(O+'sun.png') or '-r' in sys.argv:
    q=Image.open(S+'cielo.png').convert('RGB')
    for i,n in enumerate(['sun','moongate','clouds','swallow','rainbow','love_stone','wishing_tree','heart_gate']):
        recorta(q.crop(((i%4)*420,(i//4)*472,(i%4+1)*420,(i//4+1)*472)),False,False).save(O+n+'.png')
W,H=2700,1518
# id, x (centro), y (donde toca el piso), alto, sombra (fracción del ancho)
COSAS=[('willow',770,500,430,.34),('bamboo2',165,740,330,.42),('pagoda',400,1000,390,.4),('cherry',1400,670,480,.32),('lantern',1290,945,205,.33),('wishing_tree',1055,425,385,.3),('heart_gate',1650,1036,560,0),('love_stone',1990,1295,115,.42),
 ('heart',2065,905,250,.27),('peony',1925,1160,200,.45),('lily',1380,1200,215,.34),('bamboo1',1330,1470,270,.38),('lantern2',1690,1440,280,0)]
PLANO=[('lago',940,1440,980,620)]
AGUA=[('koi1',900,690,135,'a'),('koi2',980,1270,130,'b'),('lotus1',1075,780,105,''),('lotus2',800,1330,105,''),('pads',830,820,150,'')]
h=Image.open(O+'lotus_pad.png'); h.crop(h.getbbox()).save(O+'pads.png')
def b64(im,q=88):
    f=io.BytesIO(); im.save(f,'WEBP',quality=q,method=6); return 'data:image/webp;base64,'+base64.b64encode(f.getvalue()).decode()
def img(n,alto,k=2):
    im=Image.open(O+n+'.png').convert('RGBA'); a=min(alto*k,round(im.height*1.9),900); im=im.resize((round(im.width*a/im.height),a),Image.LANCZOS)
    al=im.getchannel('A'); im=im.filter(ImageFilter.UnsharpMask(2,45,3)); im.putalpha(al); return im
src={}; el=[]
src['fondo']=b64(Image.open(D+'fondo.png').convert('RGB').resize((3600,2025),Image.LANCZOS).filter(ImageFilter.UnsharpMask(3,170,2)),84)
for n,x,y,a,w in PLANO:
    src[n]=b64(img(n,a)); el.append(dict(n=n,x=x,y=y,h=a,w=w,z=1))
for n,x,y,a,c in AGUA:
    im=img(n,a); src[n]=b64(im); el.append(dict(n=n,x=x,y=y,h=a,w=round(im.width*a/im.height),z=2,c=c))
im=img('puente',330); src['puente']=b64(im); el.append(dict(n='puente',x=945,y=1120,h=round(im.height*690/im.width),w=690,z=1120))
for n,x,y,a,s in COSAS:
    im=img(n,a); src[n]=b64(im); el.append(dict(n=n,x=x,y=y,h=a,w=round(im.width*a/im.height),z=y,s=s))
for k,x,r in (('a',1580,['sueter','lazo_mono']),('b',1720,['overol','sombrero_paja'])):
    p=Image.open(D+f'panda-{k}.png')
    for t in r: p.alpha_composite(Image.open(D+t+'.png'))
    src['panda'+k]=b64(p); el.append(dict(n='panda'+k,x=x,y=1050,h=285,w=round(615*285/951),z=1038,s=.3,p=1))
im=img('rainbow',335); src['rainbow']=b64(im); el.append(dict(n='rainbow',x=1800,y=440,h=335,w=round(im.width*335/im.height),z=3))
for n,a in (('sun',110),('moongate',110),('clouds',190),('swallow',100)): src[n]=b64(img(n,a))
t=open('prototipos/jardin-dedo.src.html').read().replace('__SRC__',json.dumps(src)).replace('__EL__',json.dumps(el)).replace('__W__',str(W)).replace('__H__',str(H))
open('prototipos/jardin-dedo.html','w').write(t); print(len(t)//1024,'KB')
