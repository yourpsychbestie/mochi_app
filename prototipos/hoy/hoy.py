# Muestra de la tarjeta "Hoy" en el Jardín: arma hoy-1.png a hoy-4.png y hoy-todas.png
import pathlib, subprocess
A = pathlib.Path(__file__).resolve().parent
R = A.parent.parent
P, F = (R/'public').as_uri(), (R/'node_modules/@fontsource').as_uri()
L = '#3e3c3e'
K = .335
mx = 975
def img(src, x, y, w, h, z): return f'<img src="{P}/{src}" style="left:{x-w/2}px;top:{y-h}px;width:{w}px;height:{h}px;z-index:{z}">'
ph, pw = 250, 250*.647
OBJ = {'cherry': (1264,382,355,382), 'love_stone': (1240,800,106,88), 'heart': (1700,700,190,180)}
FLORES = [(1130,740),(1660,600),(1215,590),(1625,430)]
def mapa(objetos=(), flores=0, py=720, my=0, falta=False, amor=False):
    colores = sorted((R/'public/gratitud').glob('flor-*.webp'))
    s = f'<img src="{P}/jardin/fondo.webp" style="left:0;top:0;width:2160px;height:1214px">' + img('casa/casita.webp', 1880, 286, 287, 278, 2)
    s += ''.join(img(f'jardin/obj/{o}.webp', *OBJ[o], OBJ[o][1]) for o in objetos)
    s += ''.join(img(f'gratitud/{colores[i % len(colores)].name}', x, y, 62, 89, y) for i, (x, y) in enumerate(FLORES[:flores]))
    a, b = (img(f'jardin/panda-{l}.webp', 1475+d*ph*.246, py, pw, ph, 900) for l, d in (('a',-1),('b',1)))
    if falta: b = b.replace('z-index:900', 'z-index:899;opacity:.38')
    if amor: s += f'<svg style="position:absolute;left:1415px;top:{py-ph-125}px;z-index:950" width="120" height="118" viewBox="0 0 40 39"><path d="M20 2C31 2 38 8 38 16S31 30 24 30L20 37L16 30C9 30 2 24 2 16S9 2 20 2Z" fill="#fff" stroke="{L}" stroke-width="2.4" stroke-linejoin="round"/><path d="M20 24C8 16 13 9 17 9Q20 9 20 12Q20 9 23 9C27 9 32 16 20 24Z" fill="#ee8fa8"/></svg>'
    return f'<div class="mapa"><div style="transform:scale({K}) translate({-mx}px,{-my}px)">{s}{a}{b}</div></div>'
flor = lambda x, y: f'<g transform="translate({x} {y})" fill="#8f73d6">' + ''.join(f'<circle cy="-4" r="3" transform="rotate({a})"/>' for a in range(0,360,72)) + '</g>'
liston = lambda x, y, c: f'<path d="M{x} {y-9}V{y}" stroke="{L}" stroke-width="2"/><path d="M{x-7} {y}H{x+7}V{y+27}L{x} {y+20}L{x-7} {y+27}Z" fill="{c}" stroke="{L}" stroke-width="2.4" stroke-linejoin="round"/>'
arbol = f'''<svg width="112" height="118" viewBox="0 0 112 118"><path d="M48 112Q53 90 50 72L34 60M60 72L78 60M64 112Q59 90 60 70" fill="none" stroke="{L}" stroke-width="2.4"/><path d="M46 112Q52 92 49 70L34 58H78L62 70Q59 92 66 112Z" fill="#b98f6c" stroke="{L}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M18 66A15 15 0 0 1 9 41A16 16 0 0 1 24 18A19 19 0 0 1 56 9A19 19 0 0 1 88 18A16 16 0 0 1 103 41A15 15 0 0 1 94 66A17 17 0 0 1 69 69A18 18 0 0 1 43 69A17 17 0 0 1 18 66Z" fill="#d5c8f1" stroke="{L}" stroke-width="2.4" stroke-linejoin="round"/>
{flor(24,34)}{flor(56,19)}{flor(88,34)}{flor(92,55)}{flor(20,55)}{liston(38,37,"#f2a9bd")}{liston(56,43,"#fbdf86")}{liston(74,37,"#a9cdea")}</svg>'''
nav = ''.join(f'<div class="{"on" if i==0 else ""}"><img src="{P}/menu/{a}.webp" style="height:{h}px;margin:{(30-h)/2}px auto"><b>{n}</b></div>' for i,(a,n,h) in enumerate([('jardin','Jardín',30),('raices','Raíces',30),('camino','Camino',30),('nosotros','Nosotros',24)]))
CSS = f'''
@font-face{{font-family:B;src:url({F}/baloo-2/files/baloo-2-latin-800-normal.woff2)}}
@font-face{{font-family:N;src:url({F}/nunito/files/nunito-latin-800-normal.woff2)}}
*{{box-sizing:border-box;margin:0}} body{{width:390px;height:844px;overflow:hidden;position:relative;background:#e4dbf8;font-family:N;color:#3f2f5a}}
h1,h2,h3,b,.btn{{font-family:B;font-weight:400}}
.top{{height:104px;padding:50px 18px 0;display:flex;justify-content:space-between;align-items:center}} h1{{font-size:30px}}
.bam{{background:#fff;border-radius:30px;padding:4px 10px 4px 16px;display:flex;align-items:center;gap:5px;font:19px B}} .bam img{{height:28px}}
.mapa{{position:absolute;top:104px;left:0;width:390px;height:330px;overflow:hidden;border-top:2.4px solid {L}}}
.mapa>div{{position:absolute;transform-origin:0 0;transform:scale({K})}} .mapa img{{position:absolute}}
.hoja{{position:absolute;top:382px;left:0;right:0;bottom:0;background:#f3ecfb}}
.hoy{{position:absolute;top:372px;left:16px;right:16px;background:#fffaf0;border:2.4px solid {L};border-radius:26px;padding:18px 18px 20px}}
.et{{position:absolute;top:-17px;left:20px;background:#fbdf86;border:2.4px solid {L};border-radius:20px;padding:0 18px;font:19px/30px B}}
.f{{display:flex;gap:12px;align-items:center;margin-top:4px}} h2{{font-size:25px;line-height:1.12}} p{{font-size:15px;color:#6b5a87;margin-top:7px}}
.btn{{margin-top:14px;height:54px;border-radius:19px;background:#d9628a;box-shadow:0 5px 0 #a9486a;color:#fff;font-size:22px;display:grid;place-items:center}}
.dos{{position:absolute;top:642px;left:16px;right:16px;display:flex;gap:12px}} .dos div{{flex:1;height:78px;background:#fff;border:2.4px solid {L};border-radius:22px;display:flex;align-items:center;justify-content:center;gap:9px;font:20px B}} .dos img{{height:46px}}
.nav{{position:absolute;bottom:0;left:0;right:0;height:92px;background:#faf7fc;border-top:1.5px solid #3a2a5229;display:flex;padding-top:9px}} .nav div{{flex:1;text-align:center;opacity:.55}} .nav .on{{opacity:1}} .nav img{{display:block;margin:0 auto;object-fit:contain}} .nav b{{font-size:13.5px}} .nav .on::after{{content:"";display:block;width:18px;height:3px;border-radius:9px;background:#3f2f5a;margin:0 auto}}

.ic{{width:112px;height:118px;object-fit:contain}} .otra{{margin-top:12px;height:46px;display:grid;place-items:center;font:18px B;color:#6b4fb0}}
.inv{{position:absolute;left:16px;right:16px;height:78px;background:#fff;border:2.4px solid {L};border-radius:22px;display:flex;align-items:center;gap:10px;padding:0 12px}} .inv img{{height:50px}} .inv h3{{flex:1;font-size:19px;line-height:1.15}} .inv span{{background:#3f2f5a;color:#fff;border-radius:15px;padding:0 18px;font:18px/46px B}}
'''
def pantalla(n, bambu, m, titulo, sub, dibujo, accion, y=372, extra=''):
    html = f'''<!doctype html><meta charset="utf-8"><style>{CSS}</style><div class="top"><h1>Su jardín</h1><div class="bam">{bambu}<img src="{P}/jardin/mini/bamboo1.webp"></div></div>
{m}<div class="hoja" style="top:{y+10}px"></div>
<div class="hoy" style="top:{y}px"><div class="et">Hoy</div><div class="f"><div style="flex:1"><h2>{titulo}</h2><p>{sub}</p></div>{dibujo}</div>{accion}</div>{extra}
<div class="dos"><div><img src="{P}/jardin/mini/cherry.webp">Decorar</div><div><img src="{P}/raices/iconos/control.webp" style="height:62px;margin:0 -6px">Juegos</div></div>
<div class="nav">{nav}</div>'''
    foto(html, f'hoy-{n}', 390, 844)
def foto(html, nombre, w, h):
    t = A/'_tmp.html'; t.write_text(html)
    subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--headless=new','--hide-scrollbars','--allow-file-access-from-files','--force-device-scale-factor=2',f'--window-size={w},{h}',f'--screenshot={A}/{nombre}.png',t.as_uri()],check=True,capture_output=True,timeout=60)
    t.unlink()
icono = lambda src: f'<img class="ic" src="{P}/{src}">'
btn = lambda t: f'<div class="btn">{t}</div>'
pantalla(1, 0, mapa(), 'Dile a Dani algo que te encanta', 'Unos 5 minutos', arbol, btn('Empezar'))
pantalla(2, 45, mapa(['cherry'], 4), 'Pregúntale a Dani cómo le fue', 'Un ratito, sin celular', icono('raices/iconos/taza.webp').replace('class="ic"','class="ic" style="transform:scale(1.25)"'), btn('Ya lo hice'))
pantalla(3, 50, mapa(['cherry'], 4, amor=True), 'Listo por hoy', 'Regaste su jardín. Nos vemos mañana.', icono('menu/raices.webp').replace('class="ic"','class="ic" style="padding:8px"'), '<div class="otra">Quiero hacer algo más</div>')
pantalla(4, 0, mapa(py=590, my=20, falta=True), 'Dile a Dani algo que te encanta', 'Unos 5 minutos', arbol, btn('Empezar'), y=302,
  extra=f'<div class="inv" style="top:550px"><img src="{P}/raices/iconos/sobre-corazon.webp"><h3>Falta Dani</h3><span>Invitar</span></div>')
tit = ['Primer día', 'Un día normal', 'Al terminar', 'Si tu pareja no se ha unido']
foto(f'<!doctype html><meta charset="utf-8"><style>{CSS} body{{width:1740px;height:960px;background:#fff;display:flex;gap:36px;padding:30px 36px}} figure{{margin:0;width:390px}} figcaption{{font:24px B;text-align:center;margin-bottom:14px}} figure img{{width:390px;border-radius:34px;border:2px solid #d9cdef}}</style>'
  + ''.join(f'<figure><figcaption>{t}</figcaption><img src="hoy-{i+1}.png"></figure>' for i, t in enumerate(tit)), 'hoy-todas', 1740, 960)
