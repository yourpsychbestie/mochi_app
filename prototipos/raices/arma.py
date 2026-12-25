# Muestra de Raíces (PROPUESTA, 24 dic 2026). python3 prototipos/raices/arma.py → muestra-raices.html
import math, pathlib
L,TI,T2="#3E3C3E","#3F2F5A","#5D4C7A"
P="../../public/"
H=[("burbuja-corazon","Decirle algo que admiro","#F6A9BD","#E8608C",1,""),
   ("taza","Preguntarle cómo le fue","#FBE08A","#F5BE3B",1,""),
   ("musica","Compartirle una canción","#A9D3EE","#5BB0E3",1,""),
   ("reloj-corazon","Dedicarle un rato de atención","#B5D6A4","#74B95C",0,"Semilla no.2 · quedan 9 días"),
   ("luna","Darle las buenas noches","#C9B3EC","#A07FDD",0,"")]
G=452; TOP=G+72; RH=68; GAP=12; N=len(H)
fin=TOP+N*(RH+GAP)
def flor(x,y,r,c):
    pts="".join(f'<circle cx="{x+r*.72*math.cos(a):.1f}" cy="{y+r*.72*math.sin(a):.1f}" r="{r*.55:.1f}"/>' for a in [math.radians(-90+72*i) for i in range(5)])
    return f'<g fill="{c}" stroke="{L}" stroke-width="4.8">{pts}</g><g fill="{c}">{pts}<circle cx="{x}" cy="{y}" r="{r*.6}"/></g><circle cx="{x}" cy="{y}" r="{r*.34}" fill="#FFF3C4" stroke="{L}" stroke-width="2"/>'
def boton(x,y,c):
    return f'<path d="M{x} {y-15}C{x+15} {y-5} {x+12} {y+12} {x} {y+13}C{x-12} {y+12} {x-15} {y-5} {x} {y-15}Z" fill="{c}" stroke="{L}" stroke-width="2.4"/><path d="M{x-12} {y+3}Q{x-8} {y+16} {x} {y+16}Q{x+8} {y+16} {x+12} {y+3}Q{x+5} {y+8} {x} {y+2}Q{x-5} {y+8} {x-12} {y+3}Z" fill="#74B95C" stroke="{L}" stroke-width="2.2" stroke-linejoin="round"/>'
def hoja(x,y,a,s=1): return f'<path transform="translate({x} {y}) rotate({a}) scale({s})" d="M0 0C8 -17 28 -17 38 0C28 15 8 14 0 0Z" fill="#8CCB74" stroke="{L}" stroke-width="2.4"/>'
F=[(195,268,30),(129,316,25),(261,316,25),(152,386,0),(238,386,0)]
tallos="".join(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>' for c,w in((L,13),("#74B95C",8)) for d in("M195 456V280","M195 424C192 368 140 380 129 328","M195 424C198 368 250 380 261 328","M195 446C190 420 156 428 152 400","M195 446C200 420 234 428 238 400"))
flores="".join(flor(x,y,r,H[i][3]) if H[i][4] else boton(x,y,H[i][2]) for i,(x,y,r) in enumerate(F))
raices=""
def curva(q0,q1,q2,n=10): return [((1-t)**2*q0[0]+2*t*(1-t)*q1[0]+t*t*q2[0],(1-t)**2*q0[1]+2*t*(1-t)*q1[1]+t*t*q2[1]) for t in [k/n for k in range(n+1)]]
def recta(p,q): n=max(1,int(math.dist(p,q)/6)); return [(p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n) for k in range(1,n)]
def ondula(pts): # todas ondulan igual, así nunca se cruzan
    r=[]
    for x,y in pts:
        f=min(1,max(0,(66-x)/14)) if y>TOP else 1
        r.append((x+2.6*math.sin(y/17)*f,y+3.4*math.sin(x/19)*(1 if y<TOP-4 else 0)))
    return "M"+"L".join(f"{x:.1f} {y:.1f}" for x,y in r)
def raiz(d,c,w=5): return f'<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="{d}" stroke="{L}" stroke-width="{w+4}"/><path d="{d}" stroke="{c}" stroke-width="{w}"/></g>'
for d in (f"M206 {G}C214 {G+34} 262 {G+22} 292 {G+44}",f"M250 {G+27}C262 {G+30} 262 {G+40} 272 {G+52}"): raices+=raiz(d,"#F3DCC3",4)
for i in reversed(range(N)):
    x=49-i*8.4; sx=195+(N/2-i)*7; y0=G+14+(N-1-i)*7.6; yc=TOP+i*(RH+GAP)+RH/2; c=H[i][3] if H[i][4] else "#F3DCC3"
    pts=[(sx,G-2)]+curva((sx,y0-10),(sx,y0),(sx-14,y0))+recta((sx-14,y0),(x+26,y0))+curva((x+26,y0),(x,y0),(x,y0+26))+recta((x,y0+26),(x,yc-18))+curva((x,yc-18),(x,yc),(x+18,yc))+[(74,yc)]
    raices+=raiz(ondula(pts),c)
ALTO=fin+300
piedras="".join(f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="#C98B66"/>' for x,y,a,b in[(330,G+36,13,8),(362,G+48,7,5),(300,G+50,6,4),(376,TOP+70,8,6),(377,TOP+230,7,9)])
nube='<path transform="translate(%s %s) scale(%s)" d="M14 34C2 34 0 20 11 18C11 6 28 2 34 11C42 2 60 6 58 18C72 18 72 34 60 34Z" fill="#fff"/>'
pasto="".join(f'<path d="M{x} {G+1}l3 -13l4 11l5 -15l3 17Z" fill="#74B95C"/>' for x in(12,92,286,352))
svg=f'''<svg width="390" height="{ALTO}" viewBox="0 0 390 {ALTO}" style="position:absolute;inset:0">
<rect width="390" height="{G}" fill="#BFE8E0"/>
<circle cx="338" cy="250" r="22" fill="#FBD65B" stroke="{L}" stroke-width="2.4"/>{nube%(14,232,.95)}{nube%(318,262,.8)}
<rect y="{G}" width="390" height="{ALTO-G}" fill="#E0A67F"/>
<path d="M-4 {fin+18}Q50 {fin+2} 100 {fin+16}T200 {fin+16}T300 {fin+16}T400 {fin+12}V{ALTO}H-4Z" fill="#DCCFF5" stroke="{L}" stroke-width="2.4"/>
{piedras}{raices}
{tallos}{hoja(200,352,-32,.8)}{hoja(190,352,212,.8)}{flores}
<path d="M-4 {G-10}Q195 {G-26} 394 {G-10}V{G+8}q-12 11 -24 0t-24 0t-24 0t-24 0t-24 0t-24 0t-24 0t-24 0t-24 0t-24 0t-24 0t-24 0t-24 0t-24 0t-24 0t-24 0t-14 0Z" fill="#9FD388" stroke="{L}" stroke-width="2.4"/>{pasto}</svg>'''
pal='<svg viewBox="0 0 18 14" width="19"><path d="M0 7L3 4L7 8L15 0L18 3L7 14Z" fill="#fff"/></svg>'
cards=""
for i,(ic,t,c,f,on,sem) in enumerate(H):
    cards+=f'''<div class="card" style="top:{TOP+i*(RH+GAP)}px;background:{c if on else "#FFFAF0"}"><span class="ic" style="background:{"#FFFAF0" if on else c}"><img src="{P}raices/iconos/{ic}.webp"></span><span style="flex:1"><b>{t}</b>{f"<small>{sem}</small>" if sem else ""}</span><span class="ck" style="background:{"#E8608C" if on else "#fff"}">{pal if on else ""}</span></div>'''
nav="".join(f'<span class="{"on" if n=="Raíces" else ""}"><img src="{P}menu/{i}.webp" height="{h}">{n}</span>' for i,n,h in(("jardin","Jardín",30),("raices","Raíces",30),("camino","Camino",30),("nosotros","Nosotros",24)))
pathlib.Path(__file__).with_name("muestra-raices.html").write_text(f'''<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Muestra Raíces</title><style>
@font-face{{font-family:B;src:url(../fuentes/baloo-2-latin-800-normal.woff2)}}@font-face{{font-family:N;src:url(../fuentes/nunito-latin-700-normal.woff2)}}
*{{box-sizing:border-box}}body{{margin:0;background:#BFE8E0}}.p{{position:relative;width:390px;height:{ALTO}px;margin:0 auto;overflow:hidden;color:{TI};font-family:B}}
.p>*{{position:absolute}}h1{{left:0;right:0;top:46px;margin:0;text-align:center;font-size:31px;line-height:1.15}}
.sub{{left:0;right:0;top:84px;text-align:center;font:700 15.5px N;color:{T2}}}
.bam{{right:14px;top:50px;background:#fff;border-radius:20px;padding:4px 10px;font-size:15px;display:flex;gap:4px;align-items:center}}
.sel{{left:16px;right:16px;top:118px;height:52px;display:flex;border:2.4px solid {L};border-radius:18px;background:#fff;overflow:hidden}}.sel span{{flex:1;display:grid;place-items:center;font-size:18px}}.sel .on{{background:#E8608C;color:#fff;border-left:2.4px solid {L}}}
.dias{{left:50%;transform:translateX(-50%);top:184px;white-space:nowrap;background:#FBE08A;border:2.2px solid {L};border-radius:14px;padding:3px 14px;font-size:15.5px}}
.card{{left:70px;right:14px;height:{RH}px;border:2.4px solid {L};border-radius:18px;display:flex;align-items:center;gap:10px;padding:0 11px 0 9px;box-shadow:0 4px 0 rgba(94,54,34,.28)}}.card b{{display:block;font-size:16.5px;line-height:1.15}}.card small{{display:block;font:700 13px N;color:#9A3057;margin-top:2px}}
.ic{{width:46px;height:46px;flex-shrink:0;border-radius:50%;border:2.2px solid {L};display:grid;place-items:center}}.ic img{{width:42px}}.ck{{width:36px;height:36px;flex-shrink:0;border-radius:50%;border:2.4px solid {L};display:grid;place-items:center}}
.ded{{left:16px;right:16px;top:{fin+36}px;text-align:center;font-size:19px}}.ded .c{{margin-top:8px;height:68px;border:2.4px solid {L};border-radius:18px;background:#fff;display:flex;align-items:center;gap:10px;padding:0 10px;text-align:left;font-size:16px;line-height:1.15}}.ded i{{font-style:normal;background:#E8608C;color:#fff;border-radius:14px;padding:8px 14px;box-shadow:0 4px 0 #B84570}}
.camb{{left:16px;right:16px;top:{fin+156}px;height:50px;display:grid;place-items:center;border:2.4px solid {L};border-radius:18px;background:#FBE08A;font-size:17.5px}}
.nav{{left:0;right:0;bottom:0;height:78px;background:#fff;border-top:2.4px solid {L};display:flex;padding-top:8px}}.nav span{{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:13px;height:54px;color:{T2}}}.nav .on{{color:#B8406A;background:#FDE3EA;border-radius:16px}}
</style><div class="p">{svg}<h1>Raíces</h1><div class="bam">48 <img src="{P}jardin/obj/bamboo1.webp" height="20"></div><div class="sub">Toca lo que ya hiciste hoy por su relación</div>
<div class="sel"><span>Yo</span><span class="on">Nosotros</span></div><div class="dias">12 días cuidándonos este mes</div>
<img src="{P}lessons/jacaranda/panda-a.webp" style="left:14px;top:{G-134}px;width:80px"><img src="{P}lessons/jacaranda/panda-b.webp" style="right:14px;top:{G-134}px;width:80px">
{cards}<div class="ded">Hoy Dani te dedicó<div class="c"><span class="ic" style="background:#F7B9A4"><img src="{P}raices/iconos/regalo.webp"></span><span style="flex:1">Ayudarte sin que lo pidas</span><i>Lo noté</i></div></div>
<div class="camb">Cambiar mi rutina</div><div class="nav">{nav}</div></div></html>''')
print(ALTO)
