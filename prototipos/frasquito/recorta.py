# Piezas de "Mi frasquito" (Canva DAHehSHV90g, páginas 2 y 3) -> public/frasquito/
import os, numpy as np
from PIL import Image
from scipy import ndimage as nd
D=os.path.dirname(os.path.abspath(__file__)); P=os.path.join(D,'..','..','public','frasquito'); OSC=np.array([62,60,62.])
# Repisa con frasco: la pared queda de un solo color para fundirse con el fondo de la pantalla
a=np.asarray(Image.open(D+'/frasco-vacio.png').convert('RGB')).astype(float)[560:1297]
pared=np.array([204,192,236.]); cerca=np.abs(a-pared).max(2)<9
l,_=nd.label(cerca); fondo=l==l[2,2]; a[fondo]=pared
Image.fromarray(a.astype('uint8')).save(P+'/repisa.webp',quality=90,method=6)
# Estrellitas: sin fondo blanco y con el contorno parejo
s=np.asarray(Image.open(D+'/estrellitas.png').convert('RGB')).astype(float)
lum=s.mean(2); l,n=nd.label(lum<240); t=np.bincount(l.ravel()); ids=[i for i in range(1,n+1) if t[i]>5000]; assert len(ids)==6
caja=nd.find_objects(l); ids.sort(key=lambda i:(caja[i-1][0].start//200,caja[i-1][1].start))
for i,nombre in zip(ids,['rosa','amarilla','verde','azul','lila','durazno']):
    y,x=caja[i-1]; q=(slice(y.start-4,y.stop+4),slice(x.start-4,x.stop+4)); c=s[q].copy(); L=c.mean(2)
    m=nd.binary_fill_holes(L<160); orilla=~m
    alfa=np.where(orilla,np.clip((255-L)/(255-62),0,1),1); alfa[nd.distance_transform_edt(orilla)>3]=0
    c[orilla]=OSC
    im=Image.fromarray(np.dstack([c,alfa*255]).astype('uint8'),'RGBA'); w=max(im.size); o=Image.new('RGBA',(w,w)); o.paste(im,((w-im.width)//2,(w-im.height)//2))
    o.resize((200,200),Image.LANCZOS).save(f'{P}/{nombre}.webp',quality=90,method=6)
