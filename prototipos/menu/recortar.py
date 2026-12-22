# Recorta los íconos del menú del export de Canva (DAHeZwqWg7o): python3 recortar.py export.png
import sys, os, numpy as np
from PIL import Image
from scipy import ndimage as nd
O=os.path.dirname(os.path.abspath(__file__)); a=np.asarray(Image.open(sys.argv[1]).convert('RGB'),float)
claro=a.min(2)>215; l,_=nd.label(claro); fondo=np.isin(l,np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]])[1:] if (l[0]==0).any() else np.unique(l[0]))
orilla=nd.binary_dilation(fondo,iterations=5); L=a.mean(2)
al=np.where(orilla,np.clip((235-L)/(235-75),0,1),1); al[fondo]=0
rgb=np.where((orilla&(L>62))[...,None],[62,60,62],a)
im=np.dstack([rgb,al*255]).astype('uint8')
for n,(x0,x1) in dict(jardin=(0,650),raices=(650,1250),camino=(1250,1920)).items():
    p=Image.fromarray(im[:,x0:x1]); p=p.crop(p.getchannel('A').point(lambda v:255*(v>20)).getbbox()); p.save(f'{O}/{n}.png'); print(n,p.size)
p=Image.open(f'{O}/../logo/pandas-asomados-liso.png').convert('RGBA'); p.thumbnail((900,900),Image.LANCZOS); p.save(f'{O}/nosotros.png'); print(p.size,p.getpixel((0,0)))
