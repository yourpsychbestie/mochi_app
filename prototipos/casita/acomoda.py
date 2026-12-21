import re
from PIL import Image, ImageFilter
M='/Users/johanafragosoblendl/.verdent/verdent-projects/Mochi/prototipos/casita/'
for n in ('cocina','recamara','bano'):
    f=Image.open(M+n+'.png').convert('RGB').resize((2755,1550),Image.LANCZOS).filter(ImageFilter.UnsharpMask(3,150,2))
    f.save(f'public/casa/{n}.webp',quality=80,method=6)
# cuarto: pandas(x,y), muebles (x|[x..], y, alto) en medidas del cuarto (1330×748)
L=dict(
 cocina=((180,705),dict(refri=(115,460,280),estufa=(320,463,224),fregadero=(666,484,196),ollas=(320,158,119),repisa=(930,225,140),carrito=(930,470,210),frutas=(1200,690,133),tapete_cocina=(720,744,205),silla=([490,950],722,215),comedor=(720,718,222))),
 sala=((671,690),dict(chimenea=(102,458,244),planta=(298,478,196),librero=(474,448,234),reloj=(474,178,115),cuadro=(870,224,130),lampara=(862,490,245),tocadiscos=(1022,476,196),tele=(1225,480,200),sillon=(178,692,203),canasta=(428,690,130),tapete=(671,738,195),mesita=(905,690,150),butaca=(1180,702,203))),
 recamara=((220,704),dict(ropero=(128,465,350),comoda=(368,470,225),maceta=(368,227,215),luces=(985,160,94),tocador=(1215,483,280),cama=(668,618,301),buro=(925,588,203),puf=(1190,704,172),tapete_nube=(668,738,200))),
 bano=((950,704),dict(toallero=(120,465,280),tina=(440,600,259),espejo=(950,222,180),lavabo=(950,470,231),wc=(1190,483,217),banquito=(725,600,144),cesto=(1200,692,158),tapete_bano=(440,742,130))))
p='src/content/casa.js'; s=open(p).read(); s=s.replace('4340','5320')
for i,(c,(pa,ms)) in enumerate(L.items()):
    X=1330*i
    s,k=re.subn(r'(id: "%s", nombre: "[^"]+"), x: \d+, w: \d+, pandas: \{ x: \d+, y: \d+ \}'%c,rf'\1, x: {X}, w: 1330, pandas: {{ x: {X+pa[0]}, y: {pa[1]} }}',s); assert k==1,c
    for n,(x,y,h) in ms.items():
        def f(m):
            w0,h0=int(m[2]),int(m[3]); w=round(w0*h/h0); t=m[5]
            t=re.sub(r'luz: \[(-?\d+), (-?\d+), (\d+)\]',lambda q:'luz: [%s]'%', '.join(str(round(int(v)*h/h0)) for v in q.groups()),t)
            if n=='silla': t=', capa: 700 },'
            xs=x if isinstance(x,list) else [x]
            return f'{m[1]}w: {w}, h: {h}, en: [{", ".join(f"[{X+a}, {y}]" for a in xs)}]{t}'
        s,k=re.subn(r'(id: "%s", .*?)w: (\d+), h: (\d+), en: (\[\[.*?\]\])(.*)'%n,f,s); assert k==1,n
open(p,'w').write(s)
p='src/components/jardinMapa.config.js'; s=open(p).read()
G=dict(willow="x: 615, y: 362, w: 330, h: 344",wishing_tree="x: 950, y: 340, w: 269, h: 308",cherry="x: 1264, y: 382, w: 355, h: 382",rainbow="x: 1589, y: 332, w: 284, h: 180",bamboo2="x: 140, y: 560, w: 253, h: 264",pagoda="x: 290, y: 880, w: 291, h: 312",lily="x: 1122, y: 1002, w: 165, h: 172",bamboo1="x: 1110, y: 1208, w: 172, h: 200",lantern2="x: 1385, y: 1190, w: 318, h: 224",peony="x: 1632, y: 1050, w: 181, h: 160",love_stone="x: 1600, y: 862, w: 106, h: 88",heart="x: 1646, y: 735, w: 190, h: 180",lantern="x: 2095, y: 606, w: 123, h: 164",
 lotus_pad="x: 655, y: 602, w: 180, h: 110",koi1="x: 795, y: 530, w: 88, h: 108",lotus1="x: 880, y: 622, w: 119, h: 84")
for n,v in G.items():
    s,k=re.subn(r"(\n  %s: \{ )x: \d+, y: \d+, w: \d+, h: \d+"%n, lambda m:m[1]+v,s); assert k==1,n
open(p,'w').write(s)
p='src/components/CasaMapa.jsx'; s=open(p).read()
s=s.replace('x: 1050 + 665,','x: CUARTOS.find(c => c.id === "sala").x + 665,'); open(p,'w').write(s)
