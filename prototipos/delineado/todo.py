
from linea import *; import hoja, pickle
from multiprocessing import Pool
def g(n):
    f,h=hoja.D[n]; return n,hazlo(n,Image.open(S+'orig/'+f[7:]),h)
if __name__=='__main__':
    ns=[n for n in hoja.D if not n.startswith('panda') and n!='j/flores']
    with Pool(6) as P: R=dict(P.map(g,ns))
    os.makedirs('nuevo',exist_ok=True)
    for n,i in R.items(): i.save('nuevo/'+n.replace('/','_')+'.png')
    def H(ns,sal,fondo,k=2.1,W=1900):
        x=y=al=0; C=Image.new('RGB',(W,4000),fondo)
        for n in ns:
            h=hoja.D[n][1]; j=R[n].resize((round(R[n].width*h*k/R[n].height),round(h*k)),Image.LANCZOS)
            if x+j.width>W: x=0; y+=al+8; al=0
            C.paste(j,(x,y),j); x+=j.width+10; al=max(al,j.height)
        C.crop((0,0,W,y+al)).save(sal)
    H(['j/heart_gate','j/cherry','j/willow','j/wishing_tree','j/bamboo1','j/bamboo2','j/lantern2','j/lily','j/tina','j/sun','j/moongate','j/swallow1','j/clouds'],'n1.png',(171,203,120))
    H(['c/estufa','c/maceta','c/planta','c/luces','c/tapete_nube','c/ropero','c/ollas','c/cama','j/pond'],'n2.png',(228,199,154))
