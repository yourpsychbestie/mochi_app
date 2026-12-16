from prendas import *
from collections import deque
def etiquetas(m,w,h):
    L=[0]*(w*h); info=[None]; k=0
    for s in range(w*h):
        if m[s] and not L[s]:
            k+=1; L[s]=k; q=[s]; n=0; borde=False; y1=0
            while q:
                i=q.pop(); n+=1; x=i%w
                if x<3 or x>w-4 or i<w or i>=w*(h-1): borde=True
                for j,ok in ((i-1,x>0),(i+1,x<w-1),(i-w,i>=w),(i+w,i<w*(h-1))):
                    if ok and m[j] and not L[j]: L[j]=k; q.append(j)
            info.append((n,borde))
    return L,info
def disco(m,w,h,r):
    im=Image.new('L',(w,h)); im.putdata([255 if v else 0 for v in m])
    # dilatacion redonda: union de desplazamientos
    out=im.copy()
    for dy in range(-r,r+1):
        dx=int((r*r-dy*dy)**.5); t=im.filter(ImageFilter.MaxFilter(1)) if False else im
        fila=ImageChops.offset(t,0,dy)
        for x in {0,dx,-dx,dx//2,-dx//2}: out=ImageChops.lighter(out,ImageChops.offset(fila,x,0))
    return out
def limpia(ves,v_cut,ymax=400,y0=0,r=9,luz=True,extra=None,min_color=60,luz_max=5000,umbral=18,fuera=lambda x,y:False,nuevo=None):
    w,h=ves.size; P=list(ves.getdata()); A=list(v_cut.getchannel('A').getdata())
    c=[y0<=i//w<ymax and not fuera(i%w,i//w) and max(p)-min(p)>umbral and max(p)>110 and A[i]>200 for i,p in enumerate(P)]
    L,inf=etiquetas(c,w,h); c=[bool(l) and inf[l][0]>=min_color and not inf[l][1] for l in L]
    if luz:
        cerca=list(disco(c,w,h,24).getdata())
        b=[y0<=i//w<ymax and not fuera(i%w,i//w) and min(p)>200 and not c[i] and A[i]>200 for i,p in enumerate(P)]
        L,inf=etiquetas(b,w,h); ok={l for l,x,v in zip(L,cerca,b) if v and x and not inf[l][1] and 40<inf[l][0]<luz_max}
        c=[a or l in ok for a,l in zip(c,L)]
    if nuevo: c=[a or n for a,n in zip(c,nuevo)]
    if extra:
        (ex,ey,er)=extra; c=[a or ((i%w-ex)**2+(i//w-ey)**2<er*er) for i,a in enumerate(c)]
    band=list(disco(c,w,h,r).getdata())
    m=[a or (b and sum(p)/3<84) for a,b,p in zip(c,band,P)]
    im=Image.new('L',(w,h)); im.putdata([255 if v else 0 for v in m])
    im=im.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))
    m=[v>0 for v in im.getdata()]
    L,inf=etiquetas([not v for v in m],w,h); m=[v or inf[l][0]<1500 for v,l in zip(m,L)]
    L,inf=etiquetas(m,w,h); m=[v and inf[l][0]>400 for v,l in zip(m,L)]
    im.putdata([255 if v else 0 for v in m]); im=im.filter(ImageFilter.GaussianBlur(.9))
    out=v_cut.copy(); out.putalpha(ImageChops.multiply(v_cut.getchannel('A'),im)); return out
def lentes(ves,v_cut,ox,oy):
    w,h=ves.size; m=Image.new('L',(w,h)); d=ImageDraw.Draw(m); f=lambda *b:tuple(v+(ox,oy)[i%2] for i,v in enumerate(b))
    for b in ((108,13,268,160),(312,10,472,157)):
        d.ellipse(f(*b),fill=255)
    for b in ((121,26,255,147),(325,23,459,144)): d.ellipse(f(*b),fill=0)
    d.rectangle(f(258,56,322,84),fill=255); d.line(f(80,58,112,68),fill=255,width=14); d.line(f(468,62,510,46),fill=255,width=14)
    osc=Image.new('L',(w,h)); osc.putdata([max(0,min(255,int((105-sum(p)/3)*7))) for p in ves.getdata()])
    out=Image.new('RGBA',(w,h),(62,60,62,255)); out.putalpha(ImageChops.multiply(m,osc)); return out
