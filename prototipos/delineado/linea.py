# Redelinea los recortes: contorno liso, oscuro y parejo como el de los pandas, y líneas de adentro reforzadas.
import numpy as np, json, os, sys
from PIL import Image
from scipy import ndimage as nd
S=os.path.dirname(os.path.abspath(__file__))+'/'; OSC=np.array([62,60,62.])
def sm(x,a,b): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def linea(im,h,suav=.9,fuera=.75,dentro=1.35,huecos=False,interno=.9,relleno=0,abre=0,feston=0,zona=1,tapa=0):
    """h = alto en el mapa; medidas en pixeles del mapa"""
    im=im.convert('RGBA'); k=im.height/h; p=int(np.ceil(3*k))
    a=np.pad(np.asarray(im,float),((p,p),(p,p),(0,0))); rgb=a[...,:3]; m=a[...,3]>128
    if huecos:  # blancos puros que eran fondo
        b=(rgb.min(2)>huecos)&m; b[int(zona*b.shape[0]):]=False; l,n=nd.label(b); t=np.bincount(l.ravel()); b=b&(t[l]>max(6,1.2*k*k)); m&=~nd.binary_dilation(b,iterations=max(1,round(.5*k)))
    if tapa:  # blanquitos entre hojas: toman el color de al lado
        b=nd.binary_dilation((rgb.min(2)>tapa)&m,iterations=max(1,round(.5*k))); b[int(zona*b.shape[0]):]=False
        i=nd.distance_transform_edt(b|~m,return_indices=True)[1]; rgb=np.where(b[...,None],rgb[i[0],i[1]],rgb)
    # fuera migajas
    l,n=nd.label(m); t=np.bincount(l.ravel()); m&=t[l]>12*k*k
    if relleno:  # huequitos diminutos dentro del dibujo
        l,n=nd.label(~m); t=np.bincount(l.ravel()); m|=(t[l]<relleno*k*k)
    if abre:  # quita pelitos
        r=abre*k; m=nd.distance_transform_edt(nd.distance_transform_edt(m)<=r)<=0 if 0 else (nd.distance_transform_edt(~(nd.distance_transform_edt(m)>r))<=r)
    if feston:  # olán parejo: elipse con ondas
        ys,xs=np.where(m); x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max(); cx,cy=(x0+x1)/2,(y0+y1)/2; A0,B0=(x1-x0)/2,(y1-y0)/2
        Y,X=np.mgrid[:m.shape[0],:m.shape[1]]; rho=np.hypot((X-cx)/A0,(Y-cy)/B0)
        t=np.linspace(0,2*np.pi,4000); R=np.pi*(3*(A0+B0)-np.sqrt((3*A0+B0)*(A0+3*B0)))/feston*.56; a1,b1=A0-R,B0-R*.8
        L=np.r_[0,np.cumsum(np.hypot(np.diff(a1*np.cos(t)),np.diff(b1*np.sin(t))))]; T=np.interp((np.arange(feston)+.5)/feston*L[-1],L,t)
        m=np.hypot((X-cx)/a1,(Y-cy)/b1)<=1
        for q in T: m|=np.hypot((X-cx-a1*np.cos(q)),(Y-cy-b1*np.sin(q))/.8)<=R
        an=(rho>.87)&(rho<.91); col=np.median(rgb[an],0); g=sm(rho,.895,.91)[...,None]; rgb=rgb+(col-rgb)*g
    f=nd.gaussian_filter(m.astype(float),suav*k)
    F=nd.zoom(f,2,order=1); M=F>.5
    d=(np.where(M,-nd.distance_transform_edt(M),nd.distance_transform_edt(~M))+np.where(M,.5,-.5))/(2*k)
    d=nd.gaussian_filter(d,.5)
    # color de adentro, sin la orilla vieja
    ok=nd.binary_erosion(m,iterations=max(1,round(.8*k))) if not feston else np.ones_like(m); i=nd.distance_transform_edt(~ok,return_indices=True)[1]; c=rgb[i[0],i[1]]
    # la orilla vieja y la nueva se funden en una sola línea (se van los brillitos entre las dos)
    dm=nd.distance_transform_edt(m)/k; v=max(3,int(2.4*k)|1); Lc=c@[.3,.59,.11]; Lo=nd.grey_opening(Lc,size=v); w=(sm(Lc-Lo,10,30)*sm(3.1-dm,0,.8))[...,None]
    if not feston: c=c+(OSC-c)*w*sm(135-Lo,0,45)[...,None]
    if interno:
        L=c@[.3,.59,.11]; bh=nd.grey_closing(L,size=int(4.5*k)|1)-L; sat=c.max(2)-c.min(2)
        w=sm(bh,14,48)*sm(170-L,0,45)*sm(95-sat,0,40)
        w=np.maximum(w,.8*nd.grey_dilation(w,size=max(1,int(.55*k))|1)); w=nd.gaussian_filter(w,.22*k)*interno
        c=c+(OSC-c)*np.clip(w,0,1)[...,None]
    C=np.stack([nd.zoom(c[...,j],2,order=1) for j in range(3)],2)
    aa=.5/k
    s=np.clip((d+dentro)/aa+.5,0,1)[...,None]; C=C+(OSC-C)*s; A=np.clip((fuera-d)/aa+.5,0,1)
    out=np.dstack([np.clip(C,0,255),A*255]).astype('uint8')
    o=Image.fromarray(out,'RGBA').resize((a.shape[1],a.shape[0]),Image.BOX); q=int(p-np.ceil(1.1*k)) ; return o.crop((q,q,o.width-q,o.height-q))

FINO=dict(suav=.55); L=lambda v:dict(suav=v)
OP={'j/lily':dict(suav=.6,tapa=215),'j/koi1':dict(abre=1.6),'j/koi2':dict(abre=1.6),'c/planta':dict(suav=.6,tapa=234,zona=.64),'c/estufa':dict(suav=.7,huecos=238,zona=.13),
 'c/tapete':dict(feston=34),'c/tapete_cocina':dict(feston=38),'c/tapete_bano':dict(feston=30),'c/luces':dict(suav=.55,dentro=1.75,tapa=215),'c/maceta':dict(suav=.5),'j/lantern2':dict(suav=.55,dentro=1.6),
 'j/wishing_tree':dict(suav=.6,tapa=240),'j/bamboo1':dict(suav=.6,tapa=180),'j/bamboo2':dict(suav=.6,tapa=180),'j/willow':dict(suav=.8,tapa=185),'c/tapete_nube':L(2.4),'c/puf':L(2),'c/butaca':L(1.4),'c/sillon':L(1.4),'c/wc':L(1.5),'j/cherry':L(1.4),
 'c/ropero':L(1.3),'c/refri':L(1.3),'c/comoda':L(1.2),'c/lampara':L(1.2),'j/pond':dict(suav=1.5,interno=.6),'j/sun':L(.5),'j/moongate':L(.5),'j/swallow1':L(.5)}
def hazlo(n,im,h): return linea(im,h,**OP.get(n,{}))
