from linea import *
from PIL import ImageDraw
Z=6
class Dib:  # dibujo en medidas del mapa, con la línea de los pandas
    def __init__(s,w,h,g=2.0): s.im=Image.new('RGBA',(round(w*Z),round(h*Z)),(62,60,62,0)); s.g=g/2
    def forma(s,f,col):  # f(draw,extra,color)
        for e,c in ((s.g,(62,60,62,255)),(-s.g,col+(255,))): f(ImageDraw.Draw(s.im),e,c)
def circ(d,x,y,r,c,ry=None): ry=ry or r; d.ellipse([v*Z for v in (x-r,y-ry,x+r,y+ry)],fill=c)
def hoja_(d,bx,by,tx,ty,an,e,c):
    t=np.linspace(0,1,40); v=np.array([tx-bx,ty-by],float); L=np.hypot(*v); u=v/L; n=np.array([-u[1],u[0]]); t0=-e/L; t1=1+e/L
    q=np.sin(np.pi*t**.8)**.75; s=t0+(t1-t0)*t; w=(an/2+e)*q
    P=[(bx+u[0]*L*a+n[0]*b,by+u[1]*L*a+n[1]*b) for a,b in list(zip(s,w))+list(zip(s[::-1],-w[::-1]))]
    d.polygon([(x*Z,y*Z) for x,y in P],fill=c)
VERDE,TALLO,ROSA,AMAR=(98,176,108),(84,158,94),(254,172,192),(252,222,138)
def flor(D,x,y,r,sx,sy,by=None,lh=1):
    an=r*.17
    def tallo(d,e,c): w=an+2*e; d.line([(x*Z,y*Z),(sx*Z,(sy+e)*Z)],fill=c,width=max(1,round(w*Z)))
    D.forma(tallo,TALLO)
    if by is not None:
        for l in (-1,1): D.forma(lambda d,e,c:hoja_(d,sx,by,sx+l*33*lh,by-29*lh,17*lh,e,c),VERDE)
    a=np.deg2rad(-90+72*np.arange(5)); R=r*.385; q=r*.6
    def pet(d,e,c):
        for t in a: circ(d,x+q*np.cos(t),y+q*np.sin(t),R+e,c)
        circ(d,x,y,r*.45,c)
    D.forma(pet,ROSA); D.forma(lambda d,e,c:circ(d,x,y,r*.31+e,c),AMAR)
def T(ox,oy,k,fs): return [(ox+x/k,oy+y/k,r,ox+sx/k,oy+sy/k,None if b is None else oy+b/k) for x,y,r,sx,sy,b in fs]
RAMOS=[T(250,320,3,[(110,137,26,115,388,345),(307,140,30,303,410,362),(505,185,27,490,440,395)]),
 T(1640,370,3.42,[(320,125,29,314,530,None),(193,278,27,207,558,510),(440,282,25,427,555,510)]),
 T(1930,660,3.42,[(415,165,30,420,585,None),(252,333,27,258,628,575),(587,282,26,562,570,515)]),
 T(300,880,3.42,[(203,172,34,190,512,445),(435,290,29,410,608,545)]),
 T(1590,1030,3.42,[(350,157,33,350,585,None),(180,314,29,190,615,560),(530,273,26,505,560,505)])]
def fondo():
    P='/Users/johanafragosoblendl/.verdent/verdent-projects/Mochi/prototipos/jardin/fondo.png'; k=3000/2160
    g=np.asarray(Image.open(P).convert('RGB').resize((3000,1688),Image.LANCZOS),float)
    L=g@[.3,.59,.11]; bh=nd.grey_closing(L,size=9)-L; sat=g.max(2)-g.min(2)
    w=sm(bh,16,50)*sm(175-L,0,40)*sm(85-sat,0,40); w=np.maximum(w,.75*nd.grey_dilation(w,size=3)); w=np.clip(nd.gaussian_filter(w,.5)*1.05,0,.95); g=g+(OSC-g)*w[...,None]
    # arbustos: cierra los contornos donde faltan (lila o verde oscuro contra lo que tengan al lado)
    q=nd.gaussian_filter(g,(1,1,0)); r_,g_,b_=q[...,0],q[...,1],q[...,2]; osc=q@[.3,.59,.11]<118
    ramo=np.zeros(osc.shape,bool)
    for r in RAMOS:
        for f in r: ramo[round((f[1]-44)*k):round((f[4]+14)*k),round((f[0]-46)*k):round((f[0]+46)*k)]=True
    for j,cl in enumerate(((b_>r_+5)&(b_>g_),(g_-r_>39)&(r_<149)&(g_>b_+25))):
        hay=sm(nd.distance_transform_edt(~nd.binary_opening(nd.gaussian_filter(g@[.3,.59,.11],1)<118,iterations=1))/k,2.4,5)
        if j: cl=cl&~ramo
        cl=nd.binary_opening(cl,iterations=3); l,n=nd.label(cl); t=np.bincount(l.ravel()); t[0]=0; cl=t[l]>2600*k*k
        l,n=nd.label(~cl); t=np.bincount(l.ravel()); cl|=t[l]<900*k*k
        m=nd.gaussian_filter(cl.astype(float),1.6*k)>.5; d=np.where(m,nd.distance_transform_edt(m)-.5,nd.distance_transform_edt(~m)-.5)
        d=nd.gaussian_filter(d,.6); w=np.clip(1.5*k-d+.5,0,1)*(hay>.5); l,n=nd.label(w>.3,np.ones((3,3))); t=np.bincount(l.ravel()); w*=(t[l]>110*k*k)&(l>0); w=nd.gaussian_filter(w,.7); g=g+(OSC-g)*w[...,None]
    D=Dib(2160,1214); sh=Image.new('L',D.im.size,0)
    for r in RAMOS:
        for f in r: circ(ImageDraw.Draw(sh),f[3],f[4]-1,15,255,4.5); flor(D,*f)
    cap=np.asarray(D.im.resize((3000,1688),Image.LANCZOS),float); al=cap[...,3]/255; sh=nd.gaussian_filter(np.asarray(sh.resize((3000,1688),Image.BOX),float)/255,2)
    ce=nd.binary_dilation(al>.1,iterations=round(9*k)); pasto=(np.abs(g-[170,205,120]).max(2)<24)&(g[...,1]-g[...,0]>22); pasto=nd.binary_erosion(pasto,iterations=3)
    lila=((g[...,2]>g[...,0]+6)&(g[...,2]>g[...,1]))|((g@[.3,.59,.11]>205)); bor=ce&~pasto&~nd.binary_dilation(lila,iterations=4)
    v=(pasto&~bor).astype(float); W=nd.gaussian_filter(v,16); F=np.stack([nd.gaussian_filter(g[...,j]*v,16) for j in range(3)],2)/np.maximum(W,1e-4)[...,None]
    b=nd.gaussian_filter(nd.binary_dilation(bor,iterations=2).astype(float),1.5)[...,None]; g=g+(F-g)*b
    g=g*(1-.16*sh[...,None]); g=g+(cap[...,:3]-g)*al[...,None]; return np.clip(g,0,255)
M={'fondo-seco':None,'fondo-sediento':None}
def lago():
    i=Image.open(S+'orig/jardin/obj/pond.webp').convert('RGBA').resize((992,1568),Image.LANCZOS); a=np.asarray(i,float); r,gg,b=a[...,0],a[...,1],a[...,2]
    agua=(b>r+45)&(a[...,3]>128); pi=[(670,1255,30,52),(1060,1182,26,35),(1057,1260,38,60),(632,2105,33,55),(660,2161,27,33),(1011,2177,30,45)]
    pi=[((x-597)/540*496,(y-1010)/1354*784,rx*.92,ry*.58) for x,y,rx,ry in pi]
    Y,X=np.mgrid[:1568,:992]/2; st=np.zeros_like(agua)
    for x,y,rx,ry in pi: st|=((X-x)/(rx+2))**2+((Y-y)/(ry+2))**2<=1
    m=a[...,3]>128; agua|=st&nd.binary_erosion(m,iterations=26); l,n=nd.label(agua); agua=l==np.bincount(l.ravel())[1:].argmax()+1; agua=nd.binary_fill_holes(agua)
    m=nd.gaussian_filter(nd.binary_dilation(agua,iterations=2).astype(float),9)>.5
    d=np.where(m,-nd.distance_transform_edt(m),nd.distance_transform_edt(~m))/2; d=nd.gaussian_filter(d,1.2)
    c=np.zeros((1568,992,3))+[194,217,143]; c=np.where((d<0)[...,None],[140,195,232.],c); p=nd.gaussian_filter((d<-11).astype(float),3)>.5; c=np.where(p[...,None],[158,207,239.],c)
    c=nd.gaussian_filter(c,(.7,.7,0)); s=np.clip((1.05-np.abs(d))*2+.5,0,1)[...,None]; c=c+(OSC-c)*s
    s=np.clip((1.05-np.abs(d-9.5))*2+.5,0,1)[...,None]; c=c+(OSC-c)*s; A=np.clip((10.5-d)*2+.5,0,1)
    o=Image.fromarray(np.dstack([c,A*255]).clip(0,255).astype('uint8'),'RGBA'); D=Dib(496,784,2.1)
    for x,y,rx,ry in pi:
        D.forma(lambda q,e,c:circ(q,x,y,rx+e,c,ry+e),(186,184,187))
        circ(ImageDraw.Draw(D.im),x-rx*.25,y-ry*.35,rx*.35,(206,204,207,255),ry*.22)
    o.alpha_composite(D.im.resize(o.size,Image.LANCZOS)); return o
if __name__=='__main__':
    D=Dib(96,68,1.8)
    for f in [(15,16,12.5,16,55,49),(47,16,14,47,59,52),(79,23,12.5,78,65,58)]: flor(D,*f,lh=.47)
    D.im.resize((384,272),Image.LANCZOS).save('nuevo/j_flores.png')
    lago().save('nuevo/j_pond.png')
    viejo=np.asarray(Image.open(S+'orig/jardin/fondo.webp').convert('RGB').resize((1080,607)),float).reshape(-1,3); V=np.c_[viejo,np.ones(len(viejo))]
    F=fondo(); Image.fromarray(F.astype('uint8')).save('nuevo/fondo.png')
    for n in M:
        b=np.asarray(Image.open(S+f'orig/jardin/{n}.webp').convert('RGB').resize((1080,607)),float).reshape(-1,3); m=np.linalg.lstsq(V,b,rcond=None)[0]
        Image.fromarray(np.clip(np.c_[F.reshape(-1,3),np.ones(F.shape[0]*F.shape[1])]@m,0,255).reshape(F.shape).astype('uint8')).save(f'nuevo/{n}.png')
