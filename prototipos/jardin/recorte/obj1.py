import sys; sys.path.insert(0,'/private/tmp/claude-501/s/439879323508/scratchpad')
from prendas2 import *
import os
O=D+'objetos/'; os.makedirs(O,exist_ok=True)
sh=Image.open(S+'plantas.png').convert('RGB')
names=['bamboo1','bamboo2','willow','cherry','peony','lily','lotus1','lotus2']
import colorsys
def viva(p):
    r,g,b=[v/255 for v in p[:3]]; h,l,s=colorsys.rgb_to_hls(r,g,b)
    if 0.17<h<0.47 and s>0.06 and l<0.93:
        t=.27 if l>.5 else .31; h=h+(t-h)*.75; s=min(1,s*1.75+.04); l=min(1,l*1.05)
        r,g,b=colorsys.hls_to_rgb(h,l,s)
    return tuple(round(v*255) for v in (r,g,b))
def recorta(c,hueco,color=True):
    w,h=c.size; P=list(c.getdata()); osc=list(c.filter(ImageFilter.MinFilter(5)).getdata())
    claro=[min(p)>236 for p in P]; L,inf=etiquetas(claro,w,h)
    bg=[bool(l) and (inf[l][1] or (hueco and inf[l][0]>25)) for l in L]
    m=Image.new('L',(w,h)); m.putdata([255 if b else 0 for b in bg]); n=m.filter(ImageFilter.MaxFilter(5)).getdata(); px=[]
    for p,b,q,k0 in zip(P,bg,n,osc):
        if b: px.append((*p,0))
        elif q:
            a=max(0,min(255,int((246-sum(p)/3)/110*255))); px.append((*k0,a))
        else: px.append((*p,255))
    o=Image.new('RGBA',(w,h)); o.putdata(px)
    L,inf=etiquetas([q[3]>60 for q in px],w,h); big=max(range(1,len(inf)),key=lambda l:inf[l][0])
    o.putdata([q if l and (l==big or inf[l][0]>300) else (*q[:3],0 if not l and q[3]<60 else q[3] if not l else 0) for q,l in zip(px,L)])
    if color: o.putdata([(*viva(q),q[3]) for q in o.getdata()])
    return o.crop(o.getchannel('A').point(lambda v:255 if v>60 else 0).getbbox())
for i,n in enumerate(names): recorta(sh.crop(((i%4)*420,(i//4)*472,(i%4+1)*420,(i//4+1)*472)),n[:5]!='lotus').save(O+n+'.png')
def escena(puestos,ropa,salida,fondo=D+'fondo.png',px=(850,1060),py=800,ph=430):
    f=Image.open(fondo).convert('RGBA'); it=[(y,n,x,a,s) for n,(x,y,a,s) in puestos.items()]
    for k,x in zip('ab',px):
        p=Image.open(D+f'panda-{k}.png')
        for r in ropa[k]: p.alpha_composite(Image.open(D+r+'.png'))
        it.append((py,p,x,ph,'panda'))
    for y,n,x,a,s in sorted(it,key=lambda t:t[0]):
        im=n if s=='panda' else Image.open(O+n+'.png'); w=round(im.width*a/im.height); im=im.resize((w,a),Image.LANCZOS)
        if s:
            r=(w*.3 if s=='panda' else w*s); e=Image.new('RGBA',(f.width*2,f.height*2)); ImageDraw.Draw(e).ellipse([2*(x-r),2*(y-r*.2),2*(x+r),2*(y+r*.2)],fill=(134,171,88,255)); f.alpha_composite(e.resize(f.size,Image.LANCZOS))
        f.alpha_composite(im,(round(x-w/2),round(y-a+(a*.045 if s=='panda' else 6 if s else 0))))
    f.convert('RGB').save(salida)
if __name__=='__main__':
    escena({'willow':(600,430,350,.36),'bamboo2':(1110,330,240,.42),'cherry':(1370,470,350,.34),'bamboo1':(590,900,210,.4),'peony':(1290,830,150,.46),'lily':(1180,1000,170,.36),'lotus1':(135,600,92,0),'lotus2':(330,715,92,0)},
      {'a':['sueter','lazo_mono'],'b':['overol','sombrero_paja']},'prototipos/muestra-jardin-1-plantas.png')
