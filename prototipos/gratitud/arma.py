from PIL import Image
import colorsys,base64,io
# flor aprobada del menu, solo se cambia el color de los petalos
im=Image.open('prototipos/menu/jardin.png').convert('RGBA'); im=im.crop(im.getbbox()); im.thumbnail((400,400))
def tinte(rgb):
    o=im.copy();p=o.load()
    for y in range(o.height):
        for x in range(o.width):
            r,g,b,a=p[x,y]
            if not a: continue
            h,s,v=colorsys.rgb_to_hsv(r/255,g/255,b/255)
            if (h>.88 or h<.03) and s>.12 and v>.3:
                k=min(1,v/0.97); m=min(1,s/.36)
                p[x,y]=tuple(int((c*m+255*(1-m))*k) for c in rgb)+(a,)
    return o
def uri(i,fmt='WEBP'):
    b=io.BytesIO(); i.save(b,fmt,quality=90); return 'data:image/%s;base64,'%fmt.lower()+base64.b64encode(b.getvalue()).decode()
col={'rosa':(250,164,190),'amarilla':(252,212,92),'lila':(190,162,236),'azul':(150,186,244),'coral':(250,150,120)}
F={k:uri(tinte(c)) for k,c in col.items()}
f=Image.open('public/raices/fondo.webp').convert('RGB'); F['fondo']=uri(f)
F['mochi']=open('prototipos/gratitud/mochi.svg').read()
for k,p in (('panda','public/raices/panda-asomado.webp'),): F[k]=uri(Image.open(p).convert('RGBA'))
for src,out in (('gratitud','gratitud'),('escribir','gratitud-escribir')):
    h=open('prototipos/gratitud/%s.src.html'%src).read()
    for k,v in F.items(): h=h.replace('{{%s}}'%k,v)
    open('prototipos/%s.html'%out,'w').write(h)
