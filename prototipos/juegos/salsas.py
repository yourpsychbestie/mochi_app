# Muestra de "¿Qué tanto pica?": arma las 5 pantallas (pica-1.png a pica-5.png) y pica-todas.png
import math, pathlib, subprocess
A = pathlib.Path(__file__).resolve().parent
L = '#3e3c3e'
W, H, CX, CY, R = 390, 844, 195, 640, 160

def p(r, g):  # g: 180 = izquierda, 0 = derecha
    a = math.radians(g); return f'{CX + r*math.cos(a):.1f} {CY - r*math.sin(a):.1f}'

TONOS = ['#a9d596', '#dbe48c', '#fbdc7c', '#f9ae6b', '#ee7566']
OSC = ['#79b06c', '#b5c25f', '#e8b94a', '#dd8543', '#c94f48']
bandas = ''
for i, (c, o) in enumerate(zip(TONOS, OSC)):
    a, b = 180 - 36*i, 144 - 36*i
    bandas += f'<path d="M{CX} {CY}L{p(R-16, a)}A{R-16} {R-16} 0 0 1 {p(R-16, b)}Z" fill="{c}" stroke="{L}" stroke-width="2.5" stroke-linejoin="round"/>'
    for r, d in [(72, 18), (96, 8), (99, 27), (122, 15), (128, 29)]:
        x, y = p(r, a - d).split()
        bandas += f'<ellipse cx="{x}" cy="{y}" rx="4" ry="2.4" fill="{o}" transform="rotate({(r*7+d*11)%180} {x} {y})"/>'
plato = f'''<path d="M{p(R+4,180)}A{R+4} {R+4} 0 0 1 {p(R+4,0)}V{CY+10}Q{CX+R+4} {CY+20} {CX+R-8} {CY+20}H{CX-R+8}Q{CX-R-4} {CY+20} {CX-R-4} {CY+10}Z" fill="#fffaf0" stroke="{L}" stroke-width="2.8"/>{bandas}'''
# Chile aguja: se dibuja hacia arriba y se gira
chile = f'''<g transform="translate({CX} {CY-4}) rotate(38)">
<path d="M-13 -30C-17 -62 -13 -98 5 -128C8 -133 13 -130 12 -125C8 -103 15 -62 13 -30C12 -20 -12 -20 -13 -30Z" fill="#4fa565" stroke="{L}" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-6 -40C-8 -62 -5 -80 0 -94" fill="none" stroke="#9bd6a3" stroke-width="4" stroke-linecap="round"/></g>
<circle cx="{CX}" cy="{CY-4}" r="25" fill="#e8608c" stroke="{L}" stroke-width="2.8"/>
<path transform="translate({CX-11} {CY-13}) scale(1.57)" d="M7 13C2 9 0 6.5 0 4C0 1.5 1.8 0 3.7 0C5.2 0 6.3 .8 7 2C7.7 .8 8.8 0 10.3 0C12.2 0 14 1.5 14 4C14 6.5 12 9 7 13Z" fill="#fff"/>'''
# Toldo
n, w = 8, W/8
toldo = ''.join(f'<path d="M{i*w} 112H{(i+1)*w}V148A{w/2} 17 0 0 1 {i*w} 148Z" fill="{"#f48ca5" if i%2==0 else "#fffaf0"}" stroke="{L}" stroke-width="2.6" stroke-linejoin="round"/>' for i in range(n))
focos = f'<path d="M0 176Q98 200 195 180T390 176" fill="none" stroke="{L}" stroke-width="2.2"/>'
for x, y, c in [(40,184,'#fbdc7c'),(98,189,'#f9b3c3'),(154,185.5,'#a9d3ee'),(236,175.5,'#b5d6a4'),(292,171,'#fbdc7c'),(350,172.5,'#c9b3ec')]:
    focos += f'<rect x="{x-3}" y="{y-1}" width="6" height="6" fill="{L}"/><ellipse cx="{x}" cy="{y+12}" rx="6.5" ry="8" fill="{c}" stroke="{L}" stroke-width="2.2"/>'
def limon(x, y):
    g = ''.join(f'<path d="M{x} {y}L{x+11*math.cos(t):.1f} {y+11*math.sin(t):.1f}" stroke="#f4f9d8" stroke-width="2"/>' for t in [k*math.pi/3 for k in range(6)])
    return f'<circle cx="{x}" cy="{y}" r="15" fill="#8cc474" stroke="{L}" stroke-width="2.5"/><circle cx="{x}" cy="{y}" r="11" fill="#d5eaa0"/>{g}'
botella = lambda x, c: f'<path d="M{x-4} 352L{x-2} 338H{x+2}L{x+4} 352Z" fill="#fffaf0" stroke="{L}" stroke-width="2.4" stroke-linejoin="round"/><rect x="{x-12}" y="352" width="24" height="46" rx="7" fill="{c}" stroke="{L}" stroke-width="2.6"/><rect x="{x-12}" y="367" width="24" height="15" fill="#fffaf0" stroke="{L}" stroke-width="2.2"/>'
molca = f'''<path d="M176 392l-5 11M214 392l5 11" stroke="{L}" stroke-width="9" stroke-linecap="round"/>
<path d="M163 367H227C227 388 214 398 195 398S163 388 163 367Z" fill="#8f8a99" stroke="{L}" stroke-width="2.6"/>
<ellipse cx="195" cy="367" rx="32" ry="8" fill="#ee7566" stroke="{L}" stroke-width="2.6"/>
<path d="M211 364L221 341" stroke="{L}" stroke-width="12" stroke-linecap="round"/><path d="M211 364L221 341" stroke="#aaa5b4" stroke-width="7" stroke-linecap="round"/>'''
azulejo = ''.join(f'<path d="M{x} {y}l9 9l-9 9l-9 -9z" fill="#9adccb"/>' for y in range(432, 690, 44) for x in range(17 + (22 if ((y-432)//44)%2 else 0), 390, 44))


corte = chile.index('<circle'); aguja, centro = chile[:corte], chile[corte:]
def totopo(x, y, k=1, g=0):
    return f'<g transform="translate({x} {y}) rotate({g}) scale({k})"><path d="M-2 -17Q0 -20 3 -17L18 11Q19 15 15 15Q0 18 -15 15Q-19 14 -17 10Z" fill="#fbd27a" stroke="{L}" stroke-width="2.6" stroke-linejoin="round"/><circle cx="-5" cy="7" r="2" fill="#d99a45"/><circle cx="6" cy="8" r="2" fill="#d99a45"/><circle cx="1" cy="-4" r="2" fill="#d99a45"/></g>'
SECRETO = totopo(CX + 116*math.sin(math.radians(64)), CY - 116*math.cos(math.radians(64)), 1.15, 8)
polos = '<div class="pill b" style="left:18px;top:442px">Qué flojera</div><div class="pill b" style="right:18px;top:442px">¡Qué emoción!</div>'

def globo(chico, grande, lado='izq', campo=False):
    cola = {'izq': 'M112 254V256L106 270L130 256V254Z', 'der': 'M278 254V256L284 270L260 256V254Z'}
    linea = {'izq': 'M112 255.7L106 270L130 255.7', 'der': 'M278 255.7L284 270L260 255.7'}
    texto = f'<span style="font-size:12.5px;color:#6b5a87">{chico}</span>' if chico else ''
    raya = 'border-bottom:2.5px dashed #c9b3ec;padding:0 14px' if campo else ''
    piq = '' if not lado else ''.join(f'<path d="{cola[l]}" fill="#fff"/><path d="{linea[l]}" fill="none" stroke="{L}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>' for l in (['izq', 'der'] if lado == 'dos' else [lado]))
    cursor = '<i style="display:inline-block;width:2.5px;height:18px;background:#e8608c;margin-left:3px;vertical-align:-3px"></i>' if campo else ''
    return f'<div style="left:74px;top:205px;width:242px;height:52px;background:#fff;border:2.6px solid {L};border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1">{texto}<span class="b" style="font-size:20px;line-height:22px;{raya}">{grande}{cursor}</span></div>', piq

letrero = f'''<path d="M262 392L254 404M318 392L326 404" stroke="{L}" stroke-width="6" stroke-linecap="round"/><rect x="238" y="296" width="104" height="100" rx="14" fill="#c9985a" stroke="{L}" stroke-width="2.6"/><rect x="246" y="304" width="88" height="84" rx="9" fill="#4d4170" stroke="{L}" stroke-width="2.2"/>
<text x="290" y="340" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="19" fill="#fff">Dani,</text><text x="290" y="362" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="19" fill="#fbdc7c">no mires</text>'''

def pantalla(titulo, bocadillo, frente, panel, sub, boton, encima='', dani=True):
    caja, piq = bocadillo
    otro = '<img class="panda" src="../../public/lessons/jacaranda/panda-b.webp" style="left:230px">' if dani else ''
    return f'''<!DOCTYPE html><html lang="es"><meta charset="utf-8"><title>¿Qué tanto pica?</title><style>
@font-face{{font-family:'Baloo 2';font-weight:800;src:url(../fuentes/baloo-2-latin-800-normal.woff2)}}
@font-face{{font-family:Nunito;font-weight:800;src:url(../fuentes/nunito-latin-800-normal.woff2)}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{width:{W}px;height:{H}px;overflow:hidden;font:800 14px Nunito;color:#3f2f5a}}
.t{{position:relative;width:{W}px;height:{H}px;background:#ffefc4;overflow:hidden}}
.t>*{{position:absolute}} .b{{font-family:'Baloo 2';font-weight:800}} svg.e{{left:0;top:0}}
.panda{{width:118px;top:270px}}
.pill{{background:#fffaf0;border:2.5px solid {L};border-radius:16px;padding:1px 12px;font-size:17px;line-height:27px;white-space:nowrap}}
.paso{{left:20px;right:20px;height:68px;background:#fffaf0;border:2.6px solid {L};border-radius:18px;display:flex;align-items:center;gap:12px;padding:0 14px;font-size:18px;line-height:21px}}
.paso svg{{flex:none}}
.nota{{left:26px;right:26px;top:436px;height:236px;background:#fffaf0;border:2.6px solid {L};border-radius:16px;padding:11px 16px}}
.fila{{display:flex;align-items:center;gap:10px;height:45px;border-top:2px dotted #cdbfa6;line-height:17px}}
.fila i{{flex:none;width:22px;height:22px;border-radius:50%;border:2.4px solid {L}}}
.fila span{{color:#6b5a87;font-size:12.5px;display:block}} .fila b{{font-size:16.5px;line-height:19px;display:block}}
</style><body><div class="t">
<div style="inset:0 0 auto;height:130px;background:#cdbcf0"></div>
<svg class="e" width="{W}" height="{H}"><g transform="translate(0 -9)">{focos}</g>{toldo}</svg>
<div style="left:16px;top:46px;width:44px;height:44px;border-radius:50%;background:#fff;display:grid;place-items:center"><svg width="12" height="20" viewBox="0 0 12 20" fill="none"><path d="M10 2L2 10L10 18" stroke="#3f2f5a" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
<div class="b" style="left:60px;right:60px;top:47px;text-align:center;font-size:28px;line-height:42px">{titulo}</div>
<img class="panda" src="../../public/lessons/jacaranda/panda-a.webp" style="left:42px">{otro}
{caja}
<svg class="e" width="{W}" height="{H}">{piq}
<rect x="-4" y="410" width="398" height="300" fill="#7fcfbd"/>{azulejo}
<rect x="-6" y="396" width="402" height="24" rx="8" fill="#e5b878" stroke="{L}" stroke-width="2.6"/>
{botella(20,'#ee7566')}{botella(370,'#8cc474')}{molca}{'' if dani else letrero}{frente}</svg>
{encima}
<div style="left:-3px;right:-3px;top:688px;bottom:-3px;background:#fffaf0;border:2.6px solid {L}"></div>
<div style="left:14px;right:14px;top:698px;text-align:center"><div class="b" style="font-size:20px;line-height:25px">{panel}</div><div style="color:#6b5a87;line-height:20px">{sub}</div></div>
<div class="b" style="left:20px;right:20px;top:757px;height:52px;border-radius:18px;background:#e8608c;box-shadow:0 5px 0 #b8456c;color:#fff;font-size:21px;line-height:54px;text-align:center">{boton}</div>
</div></body></html>'''

ico_totopo = f'<svg width="44" height="44" viewBox="-22 -22 44 44">{totopo(0, 1, 1.05)}</svg>'
ico_pista = f'<svg width="44" height="44" viewBox="0 0 44 44"><path d="M12 5H32Q40 5 40 13V22Q40 30 32 30H22L13 39V30H12Q4 30 4 22V13Q4 5 12 5Z" fill="#c9b3ec" stroke="{L}" stroke-width="2.6" stroke-linejoin="round"/><path transform="translate(14 10) scale(1.15)" d="M7 13C2 9 0 6.5 0 4C0 1.5 1.8 0 3.7 0C5.2 0 6.3 .8 7 2C7.7 .8 8.8 0 10.3 0C12.2 0 14 1.5 14 4C14 6.5 12 9 7 13Z" fill="#fff"/></svg>'
ico_chile = f'<svg width="44" height="44" viewBox="-22 -22 44 44"><g transform="rotate(48) translate(0 27) scale(.35)"><path d="M0 -24Q-1 -10 7 -2" fill="none" stroke="{L}" stroke-width="9" stroke-linecap="round"/><path d="M-19 -30C-24 -62 -18 -98 5 -128C8 -133 13 -130 12 -125C8 -103 21 -62 19 -30C17 -16 -17 -16 -19 -30Z" fill="#4fa565" stroke="{L}" stroke-width="7.4" stroke-linejoin="round"/></g></svg>'
pasos = ''.join(f'<div class="paso b" style="top:{437+i*80}px">{ic}<span>{t}</span></div>' for i, (ic, t) in enumerate([
    (ico_totopo, 'Una persona ve dónde está el totopo escondido'),
    (ico_pista, 'Da una pista que vaya con ese lugar del plato'),
    (ico_chile, 'La otra mueve el chile para encontrarlo')]))
nota = '<div class="nota"><div class="b" style="font-size:19px;line-height:26px;text-align:center;margin-bottom:6px">Lo que descubrieron hoy</div>' + ''.join(
    f'<div class="fila"><i style="background:{c}"></i><div><span>{a}</span><b class="b">{b}</b></div></div>' for c, a, b in [
    (TONOS[4], 'A Ana le emociona mucho', 'Ir a una boda'), (TONOS[0], 'A Dani le da flojera', 'Levantarse temprano el domingo'),
    (TONOS[3], 'A Ana le da algo de nervios', 'Hablar en público'), (TONOS[1], 'A Dani casi no le gusta', 'La piña en los tacos')]) + '</div>'

PANTALLAS = [
    pantalla('¿Qué tanto pica?', globo('', '¡Pásenle, pásenle!', 'dos'), '', 'Adivinen cómo ve las cosas su pareja', 'Unos 10 minutos, por turnos', '¡Empezar!', pasos),
    pantalla('El totopo secreto', globo('Tu pista', 'Ir a una boda', 'izq', True), plato + SECRETO + centro, 'Ana, ¿qué te emociona así?', 'Escribe algo que vaya donde está el totopo', 'Dar mi pista', polos, dani=False),
    pantalla('¿Qué tanto pica?', globo('La pista de Ana', 'Ir a una boda'), plato + chile, 'Dani, ¿cuánto le emociona a Ana?', 'Mueve el chile a donde crees que va', '¡Ahí pica!', polos),
    pantalla('¡Casi, casi!', globo('Ana dijo', 'Ir a una boda'), plato + aguja + SECRETO + centro, 'Ana, ¿por qué te emociona así?', 'Platíquenlo un ratito, o sáltenla', 'Siguiente pista', polos),
    pantalla('¡Buen provecho!', globo('', '¡Gracias por venir!', 'dos'), '', '¿Cuál les sorprendió más?', 'Platíquenlo mientras cierran el puesto', 'Otra ronda', nota),
]
from PIL import Image
imgs = []
for k, h in enumerate(PANTALLAS, 1):
    f, png = A/f'pica-{k}.html', A/f'pica-{k}.png'
    f.write_text(h)
    subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--headless','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files','--force-device-scale-factor=2',f'--window-size={W},{H}',f'--screenshot={png}',f'file://{f}'],check=True,capture_output=True,timeout=60)
    f.unlink(); imgs.append(Image.open(png).convert('RGB'))
hoja = Image.new('RGB', (780*5 + 60*6, 1688 + 120), '#ece4f6')
for k, m in enumerate(imgs): hoja.paste(m, (60 + k*840, 60))
hoja.save(A/'pica-todas.png')
