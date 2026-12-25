# Muestra de "Nuestro alebrije": arma muestra-alebrije.png
import pathlib, subprocess
A = pathlib.Path(__file__).resolve().parent
L = '#3e3c3e'
flor = lambda x, y, c, k=1: f'<g transform="translate({x} {y}) scale({k})">' + ''.join(f'<circle cx="0" cy="-6" r="4.6" fill="{c}" transform="rotate({a})"/>' for a in range(0, 360, 72)) + '<circle r="3.6" fill="#fbdc7c"/></g>'
pts = lambda ps, c, r=3.4: ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>' for x, y in ps)
picado = ''.join(f'<g transform="translate({4+i*64} 104)"><path d="M0 0H58V30L52 38L46 30L40 38L34 30L29 38L24 30L18 38L12 30L6 38L0 30Z" fill="{c}" stroke="{L}" stroke-width="2.2" stroke-linejoin="round"/>{flor(29,16,"#fffaf0",1)}<circle cx="11" cy="15" r="3" fill="#fffaf0"/><circle cx="47" cy="15" r="3" fill="#fffaf0"/></g>' for i, c in enumerate(['#f48ca5','#fbdc7c','#7fcfbd','#c9b3ec','#f9ae6b','#a9d3ee'])) + f'<path d="M0 104H390" stroke="{L}" stroke-width="2.6"/>'
# Figuritas de la repisa
gato = f'''<g stroke="{L}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M172 224C186 222 186 206 178 202" fill="none" stroke-width="7.5"/><path d="M172 224C186 222 186 206 178 202" fill="none" stroke="#f9ae6b" stroke-width="3.4"/>
<path d="M142 232V206Q142 192 156 192Q172 192 172 210V232H163V224H151V232Z" fill="#7fcfbd"/><path d="M136 176L138 160L147 168H157L166 160L168 176Q170 194 152 194T136 176Z" fill="#f48ca5"/></g>
{pts([(148,204),(157,201),(165,206),(149,214),(159,212),(167,217)],'#fbdc7c',2.3)}{pts([(146,178),(158,178)],L,2.4)}{pts([(152,170),(145,187),(159,187)],'#fffaf0',1.8)}<path d="M149 184q3 3 6 0" fill="none" stroke="{L}" stroke-width="1.8" stroke-linecap="round"/>'''
pajaro = f'''<g stroke="{L}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M222 224V232M231 224V232"/><path d="M243 208L262 196L258 210L264 218L244 220Z" fill="#fbdc7c"/>
<path d="M208 190Q208 174 222 174Q234 174 236 190Q250 196 246 212Q240 226 226 226Q208 224 208 204Z" fill="#c9b3ec"/><path d="M208 186L197 191L208 196Z" fill="#f9ae6b"/><path d="M224 200Q242 198 240 210Q232 218 222 212Z" fill="#7fcfbd"/><path d="M219 174L215 164M224 174L226 163" /></g>{pts([(215,163),(226,162)],'#ee7566',3)}{pts([(217,187)],L,2.6)}{pts([(228,206),(234,206)],'#fffaf0',1.9)}{pts([(215,204),(217,213),(226,220),(235,219),(227,184)],'#f48ca5',2.1)}'''
repisa = f'<rect x="124" y="232" width="146" height="12" rx="5" fill="#c9985a" stroke="{L}" stroke-width="2.4"/>'
# Lo que va dibujando Dani: trazos gruesos, como de dedo
M = '#7a4fb5'
dib = f'''<g stroke-linecap="round" stroke-linejoin="round">
<path d="M266 520C330 540 356 486 330 454C314 436 292 452 304 468" fill="none" stroke="{M}" stroke-width="25"/><path d="M266 520C330 540 356 486 330 454C314 436 292 452 304 468" fill="none" stroke="#fbdc7c" stroke-width="13"/>
<path d="M266 520C330 540 356 486 330 454C314 436 292 452 304 468" fill="none" stroke="#e8608c" stroke-width="13" stroke-dasharray="1 21" stroke-linecap="butt" stroke-dashoffset="-6" style="stroke-dasharray:7 13"/>
<path d="M124 440C92 396 58 402 50 424C62 424 66 430 62 438C50 440 48 450 54 460C66 456 72 462 70 472C64 478 68 488 78 490C96 492 116 482 128 470Z" fill="#7fcfbd" stroke="{M}" stroke-width="6"/>
<path d="M76 420Q98 424 116 446M78 446Q96 444 116 456M86 474Q102 466 118 464" fill="none" stroke="#fffaf0" stroke-width="4.5"/>
<path d="M134 530L126 594H160L166 546M232 546L238 594H272L262 528" fill="#f9ae6b" stroke="{M}" stroke-width="6"/>
<path d="M131 562H162M129 578H160M236 562H266M238 578H269" stroke="#e8608c" stroke-width="5"/>
<path d="M162 374C164 404 122 412 118 462C114 522 142 552 198 552S284 520 278 460C274 412 226 406 230 374" fill="#f48ca5" stroke="{M}" stroke-width="6"/>
<path d="M158 408L172 420L185 408L198 420L211 408L224 420L236 410" fill="none" stroke="#fbdc7c" stroke-width="6"/>
<path d="M140 528Q198 548 256 526" fill="none" stroke="#fffaf0" stroke-width="5" stroke-dasharray="1 12"/></g>
{flor(198,470,'#fffaf0',2.5)}{flor(152,470,'#c9b3ec',1.35)}{flor(245,468,'#c9b3ec',1.35)}
{pts([(140,440),(136,498),(168,442),(166,502),(182,514),(230,440),(256,438),(232,502),(214,515),(258,498),(172,394),(196,392),(218,394)],'#4db3a2',4)}'''
marcas = f'<g stroke-linecap="round"><path d="M162 366V392M230 366V392" stroke="{L}" stroke-width="12"/><path d="M162 366V392M230 366V392" stroke="#fbdc7c" stroke-width="7"/></g>'
# Tela que tapa la cabeza
franjas = ''.join(f'<rect x="20" y="{y}" width="350" height="{h}" fill="{c}"/>' for y, h, c in [(256,112,'#e8608c'),(270,10,'#fbdc7c'),(288,16,'#7a4fb5'),(312,6,'#fffaf0'),(326,16,'#4db3a2'),(350,8,'#fbdc7c')])
rombos = ''.join(f'<path d="M{x} 290l6 6l-6 6l-6 -6z" fill="#fbdc7c"/><path d="M{x} 328l6 6l-6 6l-6 -6z" fill="#fffaf0"/>' for x in range(37, 370, 26))
flecos = ''.join(f'<path d="M{x} 368v9" stroke="{c}" stroke-width="5" stroke-linecap="round"/>' for x, c in zip(range(29, 366, 12), ['#e8608c','#fbdc7c','#4db3a2']*11))
tela = f'<g>{flecos}<clipPath id="t"><rect x="20" y="256" width="350" height="112" rx="10"/></clipPath><g clip-path="url(#t)">{franjas}{rombos}</g><rect x="20" y="256" width="350" height="112" rx="10" fill="none" stroke="{L}" stroke-width="2.8"/></g>'
def bote(x, c, on=False):
    aro = f'<circle cx="{x}" cy="662" r="25" fill="none" stroke="#3f2f5a" stroke-width="3.4"/>' if on else ''
    return f'{aro}<circle cx="{x}" cy="662" r="19" fill="#fff" stroke="{L}" stroke-width="2.5"/><circle cx="{x}" cy="662" r="13.5" fill="{c}"/><path d="M{x-8} 657q4 -6 10 -5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>'
botes = ''.join(bote(36 + i*53, c, i == 4) for i, c in enumerate(['#e8608c','#f9ae6b','#fbdc7c','#4db3a2','#7a4fb5','#a9d3ee','#3e3c3e']))
ic = {
 'Pincel': '<path d="M4 18Q9 18 9 13L18 3Q22 1 20 6L12 15Q11 21 4 18Z" fill="#f48ca5" stroke="#3e3c3e" stroke-width="2.2" stroke-linejoin="round"/>',
 'Puntos': '<g fill="#4db3a2"><circle cx="5" cy="6" r="3"/><circle cx="16" cy="5" r="3"/><circle cx="10" cy="13" r="3"/><circle cx="19" cy="16" r="3"/><circle cx="4" cy="19" r="3"/></g>',
 'Grecas': '<path d="M1 16L6 7L11 16L16 7L22 16" fill="none" stroke="#f0914a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
 'Flores': flor(11, 12, '#a98be0', 1.05)}
chips = ''.join(f'<div class="chip b{" on" if n=="Flores" else ""}"><svg width="22" height="23" viewBox="0 0 22 23">{g}</svg>{n}</div>' for n, g in ic.items())
html = f'''<!DOCTYPE html><html lang="es"><meta charset="utf-8"><style>
@font-face{{font-family:'Baloo 2';font-weight:800;src:url(../fuentes/baloo-2-latin-800-normal.woff2)}}
@font-face{{font-family:Nunito;font-weight:800;src:url(../fuentes/nunito-latin-800-normal.woff2)}}
*{{box-sizing:border-box;margin:0;padding:0}} body{{width:390px;height:844px;overflow:hidden;font:800 14px Nunito;color:#3f2f5a}}
.t{{position:relative;width:390px;height:844px;background:#ffe0d0;overflow:hidden}} .t>*{{position:absolute}} .b{{font-family:'Baloo 2';font-weight:800}} svg.e{{left:0;top:0}}
.panda{{width:106px;top:158px}} .chips{{left:12px;right:12px;top:697px;display:flex;gap:6px}}
.chip{{flex:1;height:42px;border:2.4px solid {L};border-radius:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:4px;font-size:14px}} .chip.on{{background:#fbdc7c}}
</style><body><div class="t">
<div style="inset:0 0 auto;height:104px;background:#cdbcf0"></div>
<div style="left:16px;top:44px;width:44px;height:44px;border-radius:50%;background:#fff;display:grid;place-items:center"><svg width="12" height="20" viewBox="0 0 12 20" fill="none"><path d="M10 2L2 10L10 18" stroke="#3f2f5a" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
<div style="left:60px;right:60px;top:38px;text-align:center"><div class="b" style="font-size:25px;line-height:32px">Dani, haz el cuerpo</div><div style="color:#5d4b7c;line-height:18px">Empieza en las dos rayitas amarillas</div></div>
<div style="right:16px;top:44px;width:44px;height:44px;border-radius:50%;background:#fff;display:grid;place-items:center"><svg width="24" height="22" viewBox="0 0 24 22" fill="none"><path d="M8 2L3 7L8 12M4 7H14Q21 7 21 13T14 19H9" stroke="#3f2f5a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
<svg class="e" width="390" height="844">{picado}{repisa}{gato}{pajaro}</svg>
<img class="panda" src="../../public/lessons/jacaranda/panda-a.webp" style="left:12px"><img class="panda" src="../../public/lessons/jacaranda/panda-b.webp" style="left:272px">
<svg class="e" width="390" height="844"><rect x="-4" y="282" width="398" height="360" fill="#e5b878" stroke="{L}" stroke-width="2.6"/><path d="M0 402H390M0 522H390" stroke="#cf9f5f" stroke-width="2.4"/>
<rect x="28" y="262" width="334" height="354" rx="10" fill="#fffaf0" stroke="{L}" stroke-width="2.8"/>{dib}{marcas}{tela}
<rect x="-4" y="628" width="398" height="230" fill="#fffaf0" stroke="{L}" stroke-width="2.6"/>{botes}</svg>
<div class="b" style="left:50%;transform:translateX(-50%);top:293px;background:#fffaf0;border:2.6px solid {L};border-radius:18px;padding:2px 16px;font-size:18px;line-height:30px;white-space:nowrap">Aquí está la cabeza de Ana</div>
<div class="chips">{chips}</div>
<div class="b" style="left:20px;right:20px;top:757px;height:52px;border-radius:18px;background:#e8608c;box-shadow:0 5px 0 #b8456c;color:#fff;font-size:21px;line-height:54px;text-align:center">¡Ya quedó!</div>
</div></body></html>'''
f = A/'alebrije.html'; f.write_text(html)
subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--headless','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files','--force-device-scale-factor=2','--window-size=390,844',f'--screenshot={A/"muestra-alebrije.png"}',f'file://{f}'],check=True,capture_output=True,timeout=60)
f.unlink()
