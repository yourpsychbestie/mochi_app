import sys; sys.path.insert(0,'/private/tmp/claude-501/s/439879323508/scratchpad')
from prendas2 import *
from multiprocessing import Pool
T=1264
names=[('sudadera','rayas'),('happi','china'),('abeja','abrigo'),('calabaza','santa'),('pijama_luna','pijama_nube'),('chef','granjero'),('explorador','apicultor'),('bombero','vaquero'),('pirata','astronauta')]
cara=lambda x,y:(112<x<503 and 425<y<522) or (125<x<492 and 318<y<=425)
def extra(nm,c):
    if nm!='astronauta': return c
    k=3; g=Image.new('RGBA',(615*k,951*k),(255,255,255,0)); d=ImageDraw.Draw(g); ink=(62,60,62,255)
    if nm=='astronauta':
        d.ellipse([22*k,18*k,593*k,575*k],fill=(205,228,245,60),outline=ink,width=7*k); d.arc([62*k,58*k,553*k,535*k],200,235,fill=(255,255,255,230),width=13*k)
        g=g.resize((615,951),Image.LANCZOS); g.alpha_composite(c); return g
    d.polygon([(60*k,270*k),(555*k,270*k),(578*k,560*k),(37*k,560*k)],fill=(255,255,255,70),outline=ink,width=4*k)
    g=g.resize((615,951),Image.LANCZOS); g.alpha_composite(c); return g
def uno(i):
    sh=Image.open(S+'g3hoja.png').convert('RGB'); x0,y0=(i%5)*T,(i//5)*T
    v=lienzo(sh.crop((x0,y0,x0+T,y0+T))); vc=recorte(v)
    for j,nm in enumerate(names[i]):
        k='ab'[j]; a,b=v.crop(BX[k]),vc.crop(BX[k]); p=Image.open(D+f'panda-{k}.png'); w,h=a.size
        ba=list(p.getchannel('A').filter(ImageFilter.MaxFilter(21)).getdata()); va=b.getchannel('A').getdata()
        nv=[i//w<330 and x>150 and y<40 for i,(x,y) in enumerate(zip(va,ba))]
        L,inf=etiquetas(nv,w,h); nv=[bool(l) and not inf[l][1] and inf[l][0]>150 for l in L]
        conos=names[i][j] not in ('sudadera','rayas','happi','china','astronauta')
        l=limpia(a,b,ymax=545,y0=0 if conos else 500,umbral=14,fuera=cara,nuevo=nv if names[i][j]=='abeja' else None)
        c=b.copy(); c.paste((0,0,0,0),(0,0,w,537)); c.alpha_composite(l); (k=='b' and c.paste((0,0,0,0),(0,537,36,h))); c=extra(names[i][j],c); c.save(D+f'traje_{nm}.png')
        b.save(S+f'ref_{nm}.png')
if __name__=='__main__':
    with Pool(6) as P: P.map(uno,range(9))
    pa,pb=Image.open(D+'panda-a.png'),Image.open(D+'panda-b.png'); f=Image.new('RGBA',(615*6+80,990*3+40),(171,203,120,255)); dr=ImageDraw.Draw(f)
    for i,n in enumerate(n for q in names for n in q):
        x,y=40+(i%6)*615,20+(i//6)*990; p=(pa if i%2==0 else pb).copy(); p.alpha_composite(Image.open(D+f'traje_{n}.png'))
        dr.ellipse((x+175,y+870,x+440,y+940),fill=(134,171,88,255)); f.alpha_composite(p,(x,y))
    f.convert('RGB').resize((f.width*11//20,f.height*11//20),Image.LANCZOS).save('prototipos/muestra-ropa-3-trajes.png')
