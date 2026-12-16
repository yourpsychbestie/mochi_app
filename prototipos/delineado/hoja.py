import sys,json,os
from PIL import Image
# recortes a la misma escala del mapa ×3
S='/private/tmp/claude-501/s/439879323508/scratchpad'; d=json.load(open(S+'/d.json')); D={}
for n,o in d['OBJETOS'].items():
    if not o.get('aparte'): D['j/'+n]=(f'public/jardin/obj/{n}.webp',o['h'])
for n,a in dict(clouds=140,swallow1=71,sun=58,moongate=58).items(): D['j/'+n]=(f'public/jardin/obj/{n}.webp',a)
D['j/flores']=('public/jardin/obj/flores.webp',64); D['casita']=('public/casa/casita.webp',278); D['panda']=('public/jardin/panda-a.webp',228); D['panda_c']=('public/jardin/panda-a.webp',182)
for c in d['CUARTOS']:
    for m in c['muebles']: D['c/'+m['id']]=(f"public/casa/obj/{m['id']}.webp",m['h'])
def hoja(ns,sal,k=3,W=1900,fondo=(171,203,120)):
    x=y=al=0; H=Image.new('RGB',(W,2400),fondo)
    for n in ns:
        f,h=D[n]; i=Image.open(f).convert('RGBA'); i=i.resize((round(i.width*h*k/i.height),round(h*k)),Image.LANCZOS)
        if x+i.width>W: x=0; y+=al+8; al=0
        H.paste(i,(x,y),i); x+=i.width+8; al=max(al,i.height)
    H.crop((0,0,W,min(2400,y+al))).save(sal)
if __name__=='__main__': hoja(sys.argv[3:],sys.argv[1],float(sys.argv[2]))
