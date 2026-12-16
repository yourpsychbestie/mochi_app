import sys,os,io,json,base64; REC='-r' in sys.argv; sys.argv=['x']
R='/Users/johanafragosoblendl/.verdent/verdent-projects/Mochi/'; os.chdir(R); sys.path.insert(0,'/private/tmp/claude-501/s/439879323508/scratchpad')
from obj1 import *
from multiprocessing import Pool
C='prototipos/casita/'
HOJAS=[['chimenea','butaca','tele','planta','tocadiscos','reloj','cuadro','canasta'],['fregadero','comedor','silla','repisa','carrito','frutas','ollas','tapete_cocina'],
 ['ropero','tocador','buro','puf','comoda','luces','maceta','tapete_nube'],['tina','lavabo','wc','espejo','toallero','cesto','banquito','tapete_bano']]
SIN={'fregadero','tina','chimenea','luces'}   # tienen blancos propios que no son hueco
def corta(a):
    h,i=a; n=HOJAS[h][i]; q=Image.open(S+'muebles32.png').convert('RGB'); ox,oy=(h%2)*1680,(h//2)*944
    x0,x1=(i%4)*420,(i%4+1)*420
    if h==3 and i<2: x0,x1=[(0,438),(438,840)][i]
    recorta(q.crop((ox+x0,oy+(i//4)*472,ox+x1,oy+(i//4+1)*472)),n not in SIN,False).save(C+n+'.png')
if __name__=='__main__':
    if REC or not os.path.exists(C+'tina.png'):
        with Pool(6) as P: P.map(corta,[(h,i) for h in range(4) for i in range(8)])
        q=Image.open(S+'cuartos3.png').convert('RGB')
        for n,(x,y) in dict(cocina=(0,0),recamara=(1920,0),bano=(0,1080)).items(): q.crop((x+3,y+3,x+1917,y+1077)).resize((1920,1080),Image.LANCZOS).save(C+n+'.png')
        Image.open(C+'cuarto.png').save(C+'sala.png')
    H=1069
    # nombre, precio, x, y (piso), alto, capa (None = según y; 1 = tapete; 0 = pared)
    CASA=[dict(id='cocina',t='Cocina',w=1500,px=300,py=985,abre='Terminen 2 semillas entre los dos',m=dict(
      refri=('Refri',90,165,655,400,None),estufa=('Estufa',80,432,662,320,None),fregadero=('Fregadero',70,745,664,330,None),ollas=('Ollas de cobre',35,405,222,170,0),repisa=('Repisa',45,1210,330,200,0),
      carrito=('Carrito de café',60,1160,700,300,None),frutas=('Caja de frutas',25,1390,720,190,None),tapete_cocina=('Tapete trenzado',30,860,1030,215,1),silla=('Sillas',40,[640,1090],[905,905],320,880),comedor=('Comedor',75,865,990,330,None))),
     dict(id='sala',t='Sala',w=1900,px=959,py=920,abre='',m=dict(
      chimenea=('Chimenea',110,170,655,430,None),planta=('Monstera',35,425,690,330,None),librero=('Librero',60,668,640,335,None),reloj=('Reloj',20,668,255,165,0),cuadro=('Cuadro',20,1228,320,185,0),lampara=('Lámpara',40,1300,705,350,None),
      tocadiscos=('Tocadiscos',65,1500,680,300,None),tele=('Tele retro',85,1755,690,300,None),sillon=('Sillón',80,585,915,290,None),butaca=('Butaca',55,1600,945,290,None),canasta=('Canasta de cobijas',30,290,965,195,None),
      tapete=('Tapete rosa',35,960,1010,290,1),mesita=('Mesita de té',45,1265,975,215,None))),
     dict(id='recamara',t='Recámara',w=1500,px=245,py=985,abre='Junten una racha de 7 días',m=dict(
      ropero=('Ropero',85,180,665,500,None),comoda=('Cómoda',60,425,672,330,None),maceta=('Maceta colgante',30,480,325,315,0),luces=('Lucecitas',35,1190,215,135,0),tocador=('Tocador',75,1325,690,400,None),
      cama=('Cama',100,750,880,430,None),buro=('Buró con hongo',50,1085,835,290,None),puf=('Puf',45,1300,985,245,None),tapete_nube=('Tapete de nube',35,740,1045,250,1))),
     dict(id='bano',t='Baño',w=1300,px=930,py=985,abre='Terminen 8 semillas entre los dos',m=dict(
      toallero=('Toallero',35,130,665,400,None),tina=('Tina',120,440,850,370,None),espejo=('Espejo',35,965,335,270,0),lavabo=('Lavabo',70,965,672,330,None),wc=('WC',60,1195,690,310,None),
      banquito=('Banquito',25,715,905,205,None),cesto=('Cesto de ropa',30,1195,940,225,None),tapete_bano=('Tapete azul',25,455,1030,190,1)))]
    def b64(im,k=86): f=io.BytesIO(); im.save(f,'WEBP',quality=k,method=6); return 'data:image/webp;base64,'+base64.b64encode(f.getvalue()).decode()
    def nit(im,a): im=im.resize((round(im.width*a/im.height),a),Image.LANCZOS); al=im.getchannel('A'); im=im.filter(ImageFilter.UnsharpMask(2,45,3)); im.putalpha(al); return im
    src={}; data=[]; X=0
    for c in CASA:
        f=Image.open(C+c['id']+'.png').convert('RGB').resize((1900,H),Image.LANCZOS); o=(1900-c['w'])//2; f=f.crop((o,0,o+c['w'],H)); src[c['id']]=b64(f.resize((round(c['w']*1.5),round(H*1.5)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(3,150,2)),80)
        ms=[]
        for n,(t,p,x,y,h,z) in c['m'].items():
            im=Image.open(C+n+'.png').convert('RGBA'); src[n]=b64(nit(im,min(round(h*1.8),round(im.height*1.9)))); w=round(im.width*h/im.height)
            for j,(xx,yy) in enumerate(zip(x,y) if isinstance(x,list) else [(x,y)]): ms.append(dict(n=n,t=t,p=p,x=X+xx,y=yy,w=w,h=h,z=yy if z is None else z,f=j))
        data.append(dict(id=c['id'],t=c['t'],x=X,w=c['w'],px=X+c['px'],py=c['py'],abre=c['abre'],m=ms)); X+=c['w']
    for k,r in (('a',['traje_pijama_nube']),('b',['sueter','lentes'])):
        p=Image.open(D+f'panda-{k}.png')
        for t in r: p.alpha_composite(Image.open(D+t+'.png'))
        src['panda'+k]=b64(p.resize((440,680),Image.LANCZOS))
    t=open('prototipos/casa.src.html').read().replace('__SRC__',json.dumps(src)).replace('__CASA__',json.dumps(data,ensure_ascii=False)).replace('__W__',str(X)).replace('__H__',str(H))
    open('prototipos/casa.html','w').write(t); open(S+'../casita-mochi.html','w').write(t); print(len(t)//1024,'KB',X,sum(len({m['n'] for m in d['m']}) for d in data),'muebles')
    W=Image.new('RGB',(X,H))
    for d in data:
        W.paste(Image.open(io.BytesIO(base64.b64decode(src[d['id']].split(',')[1]))).resize((d['w'],H)),(d['x'],0))
        for m in sorted(d['m'],key=lambda m:m['z']):
            im=Image.open(io.BytesIO(base64.b64decode(src[m['n']].split(',')[1]))).resize((m['w'],m['h']),Image.LANCZOS)
            if m['f']: im=im.transpose(Image.FLIP_LEFT_RIGHT)
            W.paste(im,(m['x']-m['w']//2,m['y']-m['h']),im)
    W.crop((0,0,3400,H)).resize((1900,597)).save(S+'casa1.png'); W.crop((3400,0,X,H)).resize((1900,round(H*1900/(X-3400)))).save(S+'casa2.png')
