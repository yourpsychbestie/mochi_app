# Dibuja los cuatro cuartos y sus muebles y los deja en public/casa/nueva (WebP). Uso: python3 arma.py [ids a rehacer; sin nada, todo]
import os, sys, json, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
import sala, cuartos
A=os.path.dirname(os.path.abspath(__file__)); R=os.path.abspath(A+'/../../..'); T=tempfile.mkdtemp(); F=R+'/public/casa/nueva/'
CH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
D=json.loads(subprocess.check_output(['node','--input-type=module','-e',f'import {{CUARTOS}} from "{R}/src/content/casa.js"; console.log(JSON.stringify(CUARTOS))']))
def foto(svg,w,h,k,out):  # cada foto con su propio archivo y perfil, para ir de 4 en 4
    open(f'{T}/{out}.html','w').write(f'<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="display:block">{svg}</svg></body>')
    subprocess.run([CH,'--headless','--allow-file-access-from-files',f'--user-data-dir={T}/c-{out}','--default-background-color=00000000','--hide-scrollbars',f'--force-device-scale-factor={k}',f'--window-size={w},{h}',f'--screenshot={T}/{out}.png',f'file://{T}/{out}.html'],check=True,capture_output=True)
    return Image.open(f'{T}/{out}.png').convert('RGBA')
for d in ('obj','mini'): os.makedirs(F+d,exist_ok=True)
g=16; solo=set(sys.argv[1:])
def fondo(c): foto(getattr(cuartos,'c_'+c['id'],sala.cuarto)(),1330,748,2,'c-'+c['id']).convert('RGB').save(F+c['id']+'.webp',quality=90,method=6)
def mueble(m):
    f=getattr(sala,m['id'],None) or getattr(cuartos,m['id'])
    z=foto(f'<g transform="translate({g} {g})">{f(m["w"],m["h"])}</g>',m['w']+2*g,m['h']+2*g,4,m['id']); w,h=m['w']*4,m['h']*4
    a,s,b,t=z.getchannel('A').point(lambda v:255*(v>8)).getbbox()
    if a<g*4 or s<g*4 or b>g*4+w or t>g*4+h or (m.get('capa')!=0 and t<g*4+h-24):  # se sale de su caja o no toca el piso: se ajusta sin deformar
        k=min(w/(b-a),h/(t-s),1); p=z.crop((a,s,b,t)).resize((round((b-a)*k),round((t-s)*k)),Image.LANCZOS); im=Image.new('RGBA',(w,h)); im.paste(p,((w-p.width)//2,h-p.height)); print('ajuste',m['id'],round(k,3))
    else: im=z.crop((g*4,g*4,g*4+w,g*4+h))
    im.resize((m['w']*3,m['h']*3),Image.LANCZOS).save(F+f'obj/{m["id"]}.webp',quality=90,method=6)
    r=im.crop(im.getbbox()); r.thumbnail((200,200),Image.LANCZOS); r.save(F+f'mini/{m["id"]}.webp',quality=90,method=6)
with ThreadPoolExecutor(4) as p:
    list(p.map(fondo,[c for c in D if not solo or c['id'] in solo]))
    list(p.map(mueble,[m for c in D for m in c['muebles'] if m['id']!='cochinito' and (not solo or m['id'] in solo)]))
for d in ('obj','mini'): Image.open(R+f'/public/casa/{d}/cochinito.webp').save(F+d+'/cochinito.webp',quality=92,method=6)
