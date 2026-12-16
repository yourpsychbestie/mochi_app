from PIL import Image, ImageDraw, ImageFilter, ImageChops
S='/private/tmp/claude-501/s/439879323508/scratchpad/plano/'; D='prototipos/jardin/'
BX={'a':(540,100,1155,1051),'b':(1087,100,1702,1051)}
def lienzo(t):
    c=Image.new('RGB',(2240,1259),(255,255,255)); c.paste(t.resize((1259,1259),Image.LANCZOS),(491,0)); return c
def recorte(im):
    t=im.copy()
    for p in ((2,2),(im.width-3,2)): ImageDraw.floodfill(t,p,(255,0,255),thresh=30)
    out=Image.new('L',im.size); out.putdata([255 if p==(255,0,255) else 0 for p in t.getdata()])
    near=out.filter(ImageFilter.MaxFilter(7)); px=[]
    for (r,g,b),o,n in zip(im.getdata(),out.getdata(),near.getdata()):
        if n:
            a=max(0,min(255,int((248-min(r,g,b))/185*255)))
            if o and a<40: a=0
            px.append((62,60,62,a) if a<250 else (r,g,b,255))
        else: px.append((r,g,b,255))
    c=Image.new('RGBA',im.size); c.putdata(px); return c
def pieza(base,ves,b_cut,v_cut):
    d=ImageChops.difference(base,ves); r,g,b=d.split(); d=ImageChops.lighter(ImageChops.lighter(r,g),b).point(lambda v:255 if v>38 else 0)
    ba=b_cut.getchannel('A'); va=v_cut.getchannel('A')
    nuevo=ImageChops.subtract(va,ba).point(lambda v:255 if v>128 else 0)
    m=ImageChops.lighter(d,nuevo).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(17))
    f=m.copy(); ImageDraw.floodfill(f,(1,1),128); m=f.point(lambda v:0 if v==128 else 255)
    # solo la mancha mas grande
    best=None; t=m.copy(); w,h=t.size
    while True:
        bb=t.getbbox()
        if not bb: break
        x=next(x for x in range(bb[0],bb[2]) if t.getpixel((x,bb[1]))==255)
        ImageDraw.floodfill(t,(x,bb[1]),100); c=t.point(lambda v:255 if v==100 else 0); n=c.histogram()[255]
        if not best or n>best[0]: best=(n,c)
        t=t.point(lambda v:0 if v==100 else v)
    m=best[1].filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1))
    out=v_cut.copy(); out.putalpha(ImageChops.multiply(va,m)); return out

def comps(m):
    """manchas de una mascara 0/255 -> lista (area, bbox, semilla)"""
    t=m.copy(); r=[]; w,h=t.size; px=t.load()
    for y in range(h):
        for x in range(w):
            if px[x,y]==255:
                before=t.histogram()[100]; ImageDraw.floodfill(t,(x,y),100); px=t.load()
                r.append((t.histogram()[100]-before,(x,y)))
    return r
def pieza_color(ves,v_cut,ymax,grosor=21,min_color=250,luz_max=6000):
    w,h=ves.size; P=list(ves.getdata()); A=list(v_cut.getchannel('A').getdata())
    lim=lambda i:i//w<ymax
    color=Image.new('L',(w,h)); color.putdata([255 if lim(i) and max(p)-min(p)>24 and max(p)>110 and A[i]>200 else 0 for i,p in enumerate(P)])
    color=color.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
    keep=color.copy()
    for n,s in comps(color):
        if n<min_color: ImageDraw.floodfill(keep,s,0)
    cerca=keep.filter(ImageFilter.MaxFilter(61))
    luz=Image.new('L',(w,h)); luz.putdata([255 if lim(i) and min(p)>205 else 0 for i,p in enumerate(P)])
    blancos=Image.new('L',(w,h))
    ca=cerca.load()
    for n,s in comps(luz):
        if 60<n<luz_max and ca[s]: 
            t=luz.copy(); ImageDraw.floodfill(t,s,100); blancos=ImageChops.lighter(blancos,t.point(lambda v:255 if v==100 else 0))
    nucleo=ImageChops.lighter(keep,blancos)
    linea=Image.new('L',(w,h)); linea.putdata([255 if sum(p)/3<78 else 0 for p in P])
    borde=ImageChops.multiply(nucleo.filter(ImageFilter.MaxFilter(grosor)),linea)
    m=ImageChops.lighter(nucleo,borde).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(3))
    f=m.copy(); ImageDraw.floodfill(f,(1,h-1),128); m=f.point(lambda v:0 if v==128 else 255) if False else m
    m=m.filter(ImageFilter.GaussianBlur(.8)); out=v_cut.copy(); out.putalpha(ImageChops.multiply(v_cut.getchannel('A'),m)); return out
