import sys; sys.path.insert(0,'/private/tmp/claude-501/s/439879323508/scratchpad')
from obj1 import *
sh=Image.open(S+'deco.png').convert('RGB')
for i,n in enumerate(['koi1','koi2','tina','lantern','lantern2','heart','bridge','pagoda']):
    recorta(sh.crop(((i%4)*420,(i//4)*472,(i%4+1)*420,(i//4+1)*472)),n in('lantern2','bridge','lantern')).save(O+n+'.png')
# estanque: sale del fondo aprobado
X,Y=560,460; bx=(0,360,X,360+Y)
v=Image.open(S+'limpio.png').convert('RGB').crop(bx); nu=Image.open(D+'fondo.png').convert('RGB').crop(bx)
r,g,b=ImageChops.difference(v,nu).split(); d=ImageChops.lighter(ImageChops.lighter(r,g),b).point(lambda t:255 if t>13 else 0).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.MinFilter(7))
L,inf=etiquetas([t>0 for t in d.getdata()],X,Y); big=max(range(1,len(inf)),key=lambda l:inf[l][0]); m=[l==big for l in L]
L,inf=etiquetas([not t for t in m],X,Y); m=[t or (inf[l][0]<9000 and not inf[l][1]) for t,l in zip(m,L)]
ma=Image.new('L',(X,Y)); ma.putdata([255 if t else 0 for t in m]); ma=ma.filter(ImageFilter.GaussianBlur(1.2))
agua=v.copy(); hoja=Image.new('RGBA',(X,Y)); 
for bb in ((62,146,208,246),(198,226,306,298)):
    q=v.crop(bb); az=v.getpixel((bb[2]+12,bb[1]+20)) if bb[0]<100 else v.getpixel((330,250)); fl=Image.new('RGB',q.size,az)
    dd=[max(abs(a-c) for a,c in zip(p,az)) for p in q.getdata()]; k=[t>26 for t in dd]
    L,inf=etiquetas(k,*q.size); bg=max((l for l in range(1,len(inf)) if not inf[l][1]),key=lambda l:inf[l][0])
    mk=Image.new('L',q.size); mk.putdata([255 if l==bg else 0 for l in L]); 
    h=q.convert('RGBA'); h.putalpha(mk.filter(ImageFilter.GaussianBlur(.8))); hoja.paste(h,bb[:2])
    mk=mk.filter(ImageFilter.MaxFilter(17)).filter(ImageFilter.GaussianBlur(2)); agua.paste(fl,bb[:2],mk)
p=agua.convert('RGBA'); p.putalpha(ma); p.save(O+'pond.png'); hoja.save(O+'lotus_pad.png')
f=Image.open(D+'fondo.png').convert('RGBA'); f.alpha_composite(p,(0,360)); f.alpha_composite(hoja,(0,360)); f.save(S+'_f.png')
import obj1
src=open(S+'../obj1.py').read()
P={'willow':(620,430,350,.36),'bamboo2':(1130,330,240,.42),'cherry':(1370,470,350,.34),'bamboo1':(625,975,200,.4),'peony':(1290,830,150,.46),'lily':(1180,1000,170,.36),
 'koi1':(345,548,92,0),'koi2':(215,748,88,0),'lotus1':(400,640,80,0),'lantern':(590,640,150,.34),'lantern2':(915,1035,190,0),'heart':(1440,690,185,.28),'bridge':(452,806,180,0),'pagoda':(908,425,235,.42)}
escena(P,{'a':['traje_happi'],'b':['traje_china']},'prototipos/muestra-jardin-2-agua-deco.png',fondo=S+'_f.png')
# sin estanque: lotos en la tinita
t=Image.open(O+'tina.png').convert('RGBA'); print('tina',t.size)
