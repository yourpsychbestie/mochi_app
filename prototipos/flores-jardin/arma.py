# Muestra: jardín sin flores pintadas + una flor por cada gracias. Uso: python3 prototipos/flores-jardin/arma.py
import json, re, subprocess, numpy as np
from pathlib import Path
from PIL import Image
from scipy import ndimage as nd
R = Path(__file__).resolve().parents[2]; OUT = R / "prototipos/flores-jardin"; J = R / "public/jardin"
K = 3000 / 1400
CAJAS = [(155,208,300,310),(1072,236,1172,354),(1268,430,1388,556),(200,572,302,692),(1038,668,1156,787)]

def borrar(img):
    a = np.asarray(img.convert("RGB")).astype(float); out = a.copy()
    for n, c in enumerate(CAJAS):
        x0,y0,x1,y1 = [int(v*K) for v in c]; y1 = min(y1, a.shape[0])
        r = a[y0:y1, x0:x1]; pasto = np.median(r.reshape(-1,3), 0)
        m = np.abs(r - pasto).max(2) > 14
        m = nd.binary_closing(m, iterations=3)
        lab, k = nd.label(m); tam = nd.sum(m, lab, range(1, k+1))
        # lo que toca la orilla (piedra, arbusto) no es flor
        arbusto = set(np.unique(lab[:, :6])) | set(np.unique(lab[:, -6:])) | set(np.unique(lab[:6]))
        if n != 4: arbusto |= set(np.unique(lab[-6:]))
        m = np.isin(lab, [i+1 for i,t in enumerate(tam) if t > 900 and i+1 not in arbusto])
        m = nd.binary_dilation(nd.binary_fill_holes(m), iterations=13)
        m &= ~nd.binary_dilation(np.isin(lab, [i for i in arbusto if i]), iterations=4)
        # relleno suave desde el pasto de alrededor + su mismo grano
        limpio = ~m & (np.abs(r - pasto).max(2) < 14)
        f = np.zeros_like(r); peso = np.zeros(m.shape)
        for s in (12, 30, 70):
            w = nd.gaussian_filter(limpio.astype(float), s)
            v = np.stack([nd.gaussian_filter(r[...,i]*limpio, s) for i in range(3)], 2) / np.maximum(w, 1e-6)[...,None]
            f += v * w[...,None]; peso += w
        f /= peso[...,None]
        g = a[900:900+m.shape[0], 1100:1100+m.shape[1]]
        grano = g - np.stack([nd.gaussian_filter(g[...,i], 6) for i in range(3)], 2)
        borde = nd.gaussian_filter(m.astype(float), 3)[...,None]
        borde = np.maximum(borde, nd.binary_erosion(m, iterations=5)[...,None])
        out[y0:y1, x0:x1] = r*(1-borde) + (f + np.clip(grano, -6, 6))*borde
    return Image.fromarray(np.clip(out, 0, 255).astype("uint8"))

fondos = {n: borrar(Image.open(J/f"{n}.webp")) for n in ("fondo","fondo-sediento","fondo-seco")}
for n, im in fondos.items(): im.save(OUT/f"{n}.webp", quality=92)

cfg = json.loads(subprocess.check_output(["node","--input-type=module","-e",
  "import * as c from './src/components/jardinMapa.config.js';console.log(JSON.stringify(c))"], cwd=R))
W, H = 2160, 1214; FW, FH = 52, 75
f = np.asarray(fondos["fondo"].resize((W, H))).astype(float)
pasto = np.median(f[500:700, 600:1000].reshape(-1,3), 0)
ok = np.abs(f - pasto).max(2) < 26
lab, _ = nd.label(nd.binary_opening(ok, iterations=2)); prado = lab == lab[600, 1000]
hoyos = ~prado; hl, hk = nd.label(hoyos); ht = nd.sum(hoyos, hl, range(1, hk+1))
prado |= np.isin(hl, [i+1 for i,t in enumerate(ht) if t < 2600])  # las matitas de pasto no estorban
tapado = ~prado
def tapa(x, y, w, h, m=6):
    tapado[max(0,int(y-h-m)):int(y+m), max(0,int(x-w/2-m)):int(x+w/2+m)] = True
for id, o in cfg["OBJETOS"].items():
    if o.get("aparte"): continue
    tapa(o["x"], o["y"], o["w"], o["h"])
    if "tina" in o: tapa(o["tina"]["x"], o["tina"]["y"], o["w"], o["h"])
P, C = cfg["PANDAS"], cfg["CASITA"]
tapa(P["x"], P["y"], P["h"]*1.139, P["h"]); tapa(C["x"], C["y"], C["w"], C["h"])
suma = np.pad(tapado.astype(int).cumsum(0).cumsum(1), ((1,0),(1,0)))
libres = []
for y in range(FH+8, H-8, 4):
    for x in range(FW//2+8, W-FW//2-8, 4):
        a,b,c,d = y-FH, y, x-FW//2, x+FW//2
        if suma[b,d]-suma[a,d]-suma[b,c]+suma[a,c] == 0: libres.append((x,y))
rng = np.random.default_rng(5); mejor = []
for sep in (100, 92, 84, 76, 70, 64, 60):
    for _ in range(15):
        el = []
        for i in rng.permutation(len(libres)):
            x, y = libres[i]
            if all(np.hypot(x-u, (y-v)*.8) >= sep for u, v in el): el.append((x, y))
        if len(el) > len(mejor): mejor = el
    if len(mejor) >= 40: break
print("libres", len(libres), "lugares", len(mejor), "sep", sep)
mejor.sort(key=lambda p: np.hypot(p[0]-P["x"], p[1]-P["y"]))  # las primeras, cerca de los pandas
L = [[int(x), int(y)] for x, y in mejor[:40]]
json.dump(L, open(OUT/"lugares.json","w"))

col = ["amarilla","coral","rosa","azul","lila"]
def pinta(n, objetos, nombre):
    im = fondos["fondo"].resize((W, H), Image.LANCZOS).convert("RGBA"); capas = []
    def pon(ruta, x, y, w, h, z): capas.append((z, ruta, x, y, w, h))
    for id in objetos:
        o = cfg["OBJETOS"][id]; pon(J/f"obj/{id}.webp", o["x"], o["y"], o["w"], o["h"], o.get("capa", o["y"]))
    pon(R/"public/casa/casita.webp", C["x"], C["y"], C["w"], C["h"], C["y"])
    for l, d in (("a",-1),("b",1)): pon(J/f"panda-{l}.webp", P["x"]+d*P["h"]*.246, P["y"], P["h"]*.647, P["h"], P["y"]-10)
    for i, (x, y) in enumerate(L[:n]): pon(R/f"public/gratitud/flor-{col[(i*3+i//5)%5]}.webp", x, y, FW, FH, y)
    for z, r, x, y, w, h in sorted(capas, key=lambda c: c[0]):
        s = Image.open(r).convert("RGBA").resize((round(w), round(h)), Image.LANCZOS)
        im.alpha_composite(s, (max(0, round(x-w/2)), max(0, round(y-h))))
    im.convert("RGB").save(OUT/nombre)
pinta(14, ["cherry","pond","bridge"], "muestra-jardin.png")
pinta(40, [i for i,o in cfg["OBJETOS"].items() if not o.get("aparte") and i != "tina"], "prueba-lleno.png")

# Muestra en pantalla de celular: se recorre con el dedo y se plantan flores
import base64, io
def b64(im, **k):
    b = io.BytesIO(); im.save(b, "WEBP", **k); return "data:image/webp;base64," + base64.b64encode(b.getvalue()).decode()
pinta(0, ["cherry","pond","bridge"], "base.png")
base = b64(Image.open(OUT/"base.png"), quality=88); (OUT/"base.png").unlink()
fl = {c: b64(Image.open(R/f"public/gratitud/flor-{c}.webp"), quality=90) for c in col}
html = """<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Flores en el Jardín</title>
<style>*{box-sizing:border-box}body{margin:0;background:#efe8f8;display:grid;place-items:center;min-height:100vh;font-family:'Baloo 2','Nunito',ui-rounded,sans-serif;font-weight:800;color:#3e3c3e}
.cel{width:min(390px,100vw);background:#fffaf0;border-radius:28px;overflow:hidden;border:2.5px solid #3e3c3e}
.v{height:520px;overflow:auto;cursor:grab;scrollbar-width:none;touch-action:pan-x pan-y}.v::-webkit-scrollbar{display:none}
.m{position:relative;width:1296px;height:728px}.m>img{position:absolute;user-select:none;-webkit-user-drag:none}
.f{transform-origin:50% 100%}.b{animation:b .7s ease .55s both}@keyframes b{0%{transform:scale(0)}65%{transform:scale(1.18)}100%{transform:scale(1)}}
@media(prefers-reduced-motion:reduce){.b{animation:none}}
.p{padding:14px 16px 18px;text-align:center}button{width:100%;border:0;border-radius:20px;padding:13px;font:inherit;font-size:1.15rem;color:#fff;background:#e8608c;box-shadow:0 5px 0 #b8456c;cursor:pointer}button:disabled{background:#e4daf0;color:#6b5c80;box-shadow:none}#n{margin-bottom:10px}</style>
<div class="cel"><div class="v" id="v"><div class="m" id="m"><img src="@@BASE" alt="" style="inset:0;width:100%;height:100%"></div></div>
<div class="p"><div id="n" role="status"></div><button id="p">Dar las gracias</button></div></div>
<script>const L=@@LUG,F=@@FLO,C=Object.keys(F),K=.6,v=document.getElementById('v'),m=document.getElementById('m'),n=document.getElementById('n'),p=document.getElementById('p');let i=0;
const ir=(x,y,s)=>v.scrollTo({left:x*K-v.clientWidth/2,top:y*K-v.clientHeight/2,behavior:s?'smooth':'auto'});
function planta(nueva){const[x,y]=L[i],e=new Image();e.src=F[C[(i*3+Math.floor(i/5))%5]];e.alt='';e.className='f'+(nueva?' b':'');e.style.cssText=`left:${(x-26)*K}px;top:${(y-75)*K}px;width:${52*K}px;height:${75*K}px`;m.append(e);i++;n.textContent=i+(i===1?' flor':' flores')+' de gracias';if(nueva)ir(x,y-37,true);p.disabled=i>=L.length}
for(let k=0;k<6;k++)planta(false);ir(1320,712);p.onclick=()=>planta(true);
let d=null;v.onpointerdown=e=>{if(e.pointerType==='mouse')d=[e.clientX+v.scrollLeft,e.clientY+v.scrollTop]};onpointermove=e=>{if(d){v.scrollLeft=d[0]-e.clientX;v.scrollTop=d[1]-e.clientY}};onpointerup=()=>d=null</script></html>"""
(OUT/"muestra.html").write_text(html.replace("@@BASE", base).replace("@@LUG", json.dumps(L)).replace("@@FLO", json.dumps(fl)))
