import json,subprocess,os,time
from PIL import Image
from pags import P
F="file:///Users/johanafragosoblendl/.verdent/verdent-projects/Mochi/node_modules/@fontsource/"
css=f"<style>@font-face{{font-family:B;src:url({F}baloo-2/files/baloo-2-latin-800-normal.woff2)}}@font-face{{font-family:N;src:url({F}nunito/files/nunito-latin-700-normal.woff2)}}*{{margin:0;box-sizing:border-box}}body{{width:4000px;background:#f3ecfb}}.p{{position:absolute;width:390px;height:844px;overflow:hidden}}.p>*{{position:absolute}}</style>"
h=css
for k,p in enumerate(P):
    h+=f'<div class="p" style="left:{(k%5)*410+10}px;top:{(k//5)*864+10}px">{p.svg()}'
    antes=getattr(p,'antes',[])
    for n,x,b,al in p.i:h+=f'<img src="{n}.png" style="left:{x}px;top:{b-al}px;height:{al}px">'
    for t,y,x,w in p.b:h+=f'<div style="left:{x}px;top:{y+5}px;width:{w}px;height:52px;border-radius:18px;background:#b8456c"></div><div style="left:{x}px;top:{y}px;width:{w}px;height:52px;border-radius:18px;background:#e8608c;color:#fff;font:20px/52px B;text-align:center">{t}</div>'
    for t in p.t:h+=f'<div style="left:{t["x"]}px;top:{t["y"]}px;width:{t["w"]}px;font:{t["f"]}px/{t["lh"]} {t["l"]};color:{t["c"]};text-align:{t["al"]}">{t["t"]}</div>'
    h+='</div>'
    open(f'bg-{p.id}.svg','w').write(p.svg().replace('width="390" height="844"','width="1170" height="2532"',1))
open('hoja.html','w').write('<meta charset=utf-8>'+h)
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
def foto(src,dst,w,hh,perfil):
    if os.path.exists(dst):os.remove(dst)
    return subprocess.Popen([C,"--headless","--disable-gpu","--allow-file-access-from-files",f"--user-data-dir={os.getcwd()}/perfil{perfil}","--hide-scrollbars",f"--window-size={w},{hh}",f"--screenshot={os.getcwd()}/{dst}",f"file://{os.getcwd()}/{src}"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL),dst
def espera(L):
    t=time.time()
    while time.time()-t<40 and not all(os.path.exists(d) and os.path.getsize(d) for _,d in L):time.sleep(.4)
    time.sleep(.8);[q.kill() for q,_ in L];print([d for _,d in L if not os.path.exists(d)] or 'ok')
espera([foto('hoja.html','todas.png',2060,1738,0)])
import sys
if len(sys.argv)>1:
    for g in (P[:4],P[4:8],P[8:]+[type("H",(),{"id":"hub"})]): espera([foto(f'bg-{p.id}.svg',f'bg-{p.id}.png',1170,2532,j+1) for j,p in enumerate(g)])
