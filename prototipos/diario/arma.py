# Muestra del Diario: "Mi cajita de mochis". Uso: python3 prototipos/diario/arma.py
import base64
def uri(p,m): return 'data:%s;base64,'%m+base64.b64encode(open(p,'rb').read()).decode()
F='prototipos/fuentes/'
INK='#3D2A55'
BODY="M100 12 C150 12 186 58 190 108 C193 142 172 158 100 158 C28 158 7 142 10 108 C14 58 50 12 100 12 Z"
L=f'fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"'
def ojos(d=''): return ''.join(f'<circle cx="{x}" cy="100" r="8.5" fill="{INK}"/><circle cx="{x+2.5}" cy="97" r="3" fill="#fff"/>' for x in (70,130))+d
SON=f'<path d="M87 111 Q100 127 113 111" {L}/>'
CARA={
 'alegria': f'<path d="M60 104 Q70 91 80 104 M120 104 Q130 91 140 104" {L}/>'+SON,
 'calma': f'<path d="M60 98 Q70 109 80 98 M120 98 Q130 109 140 98" {L}/>'+SON,
 'tristeza': ojos(f'<path d="M89 124 Q100 112 111 124 M58 86 L76 80 M142 86 L124 80" {L}/><path d="M146 110 q-9 13 0 17 q9 -4 0 -17Z" fill="#fff" stroke="{INK}" stroke-width="3"/>'),
 'enojo': ojos(f'<path d="M57 80 L79 89 M143 80 L121 89 M90 121 H110" {L}/>'),
 'ansiedad': ojos(f'<path d="M58 82 L76 78 M142 82 L124 78 M84 120 q5 -8 10 0 t10 0 t10 0" {L}/>'),
 'cansancio': f'<path d="M60 101 H80 M120 101 H140" {L}/><ellipse cx="100" cy="119" rx="6" ry="7" fill="{INK}"/>',
}
COL={'alegria':'#FFDF85','calma':'#A8D8B0','tristeza':'#A9C4F0','enojo':'#F7A08C','ansiedad':'#C9B0F0','cansancio':'#DAD6E4'}
def mochi(k,w):
    return f'<svg viewBox="-2 6 204 158" width="{w}"><path d="{BODY}" fill="{COL[k]}"/><ellipse cx="53" cy="58" rx="12" ry="6.5" fill="#fff" opacity=".6" transform="rotate(-32 53 58)"/><ellipse cx="48" cy="118" rx="11" ry="6" fill="#F4A9B8"/><ellipse cx="152" cy="118" rx="11" ry="6" fill="#F4A9B8"/>{CARA[k]}<path d="{BODY}" fill="none" stroke="{INK}" stroke-width="7"/></svg>'
fila=['alegria','cansancio','calma','ansiedad','enojo','calma','alegria','tristeza','alegria','calma','ansiedad']
cel=''.join(f'<div class="c{" sel" if i==10 else ""}">{mochi(k,60)}</div>' for i,k in enumerate(fila))+'<div class="c"></div>'
est=''.join(f'<i style="left:{x}%;top:{y}px;width:{s}px;height:{s}px"></i>' for x,y,s in((7,128,5),(17,176,4),(29,142,4),(70,134,4),(94,196,5),(8,226,4)))
html=f'''<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Diario · propuesta</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>
@font-face{{font-family:B;src:url({uri(F+'baloo-2-latin-800-normal.woff2','font/woff2')})}}
@font-face{{font-family:N;font-weight:700;src:url({uri(F+'nunito-latin-700-normal.woff2','font/woff2')})}}
@font-face{{font-family:N;font-weight:800;src:url({uri(F+'nunito-latin-800-normal.woff2','font/woff2')})}}
*{{box-sizing:border-box;margin:0;padding:0}}svg,img{{display:block}}
body{{font-family:N;font-weight:700;background:#ece4f6;color:#3a2a52;display:flex;justify-content:center;padding:28px 0}}.b{{font-family:B}}
.tel{{width:375px;height:812px;border-radius:44px;overflow:hidden;position:relative;background:#4b4585;box-shadow:0 0 0 10px #2b2140}}
.tel>i{{position:absolute;background:#fff3c4;border-radius:50%}}
.back{{position:absolute;left:18px;top:46px;background:#fff;border-radius:50px;padding:6px 14px;font-size:14px;font-weight:800;color:#3f2f5a}}
.solo{{position:absolute;right:18px;top:46px;display:flex;gap:6px;align-items:center;background:#ffffff26;border-radius:50px;padding:6px 13px;font-size:14px;font-weight:800;color:#fff}}
h1{{position:absolute;left:0;right:0;top:86px;text-align:center;font:30px/1.2 B;color:#fff}}
.luna{{position:absolute;right:34px;top:136px}}
.panda{{position:absolute;width:148px;left:50%;margin-left:-74px;top:156px}}
.mesa{{position:absolute;left:0;right:0;top:430px;bottom:0;background:#e5b777;border-top:2.5px solid #3e3c3e}}
.caja{{position:absolute;left:20px;right:20px;top:238px;background:#c9524f;border:2.5px solid #3e3c3e;border-radius:24px;padding:11px 11px 34px;box-shadow:0 7px 0 #9c3b3d,0 9px 0 #3e3c3e}}
.in{{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}}
.c{{height:61px;border-radius:14px;background:#fff3dc;border:2.5px solid #3e3c3e;display:grid;place-items:center}}
.c.sel{{background:#fff;box-shadow:0 0 0 3px #ffdf85}}
.mes{{position:absolute;left:0;right:0;bottom:6px;text-align:center;color:#fff;font-size:15px;line-height:1.4}}
.nota{{position:absolute;left:20px;right:20px;top:520px;background:#fffaf0;border:2.5px solid #3e3c3e;border-radius:20px;padding:13px 15px 15px}}
.k{{display:flex;justify-content:space-between;font-size:13px;font-weight:800;color:#6b5a87}}.t{{font-size:16px;line-height:1.35;margin:6px 0 10px}}
.ch{{display:inline-block;background:#e4d7fa;border-radius:50px;padding:5px 12px;font-size:13px;font-weight:800;color:#4d3482}}
.cta{{position:absolute;left:20px;right:20px;top:694px;background:#e8608c;color:#fff;border-radius:20px;box-shadow:0 5px 0 #b8456c;padding:12px;text-align:center;font-size:20px}}
</style></head><body><div class="tel">{est}
<svg class="luna" width="46" viewBox="0 0 48 48"><path d="M31 5A20 20 0 1 0 43 32 17 17 0 0 1 31 5Z" fill="#ffe28a" stroke="#3e3c3e" stroke-width="2.6" stroke-linejoin="round"/></svg>
<span class="back">← Nosotros</span><span class="solo"><svg width="12" height="14" viewBox="0 0 12 14"><path d="M3 6V4a3 3 0 0 1 6 0v2" fill="none" stroke="#fff" stroke-width="2"/><rect y="6" width="12" height="8" rx="2" fill="#fff"/></svg>Solo tú</span>
<h1>Mi cajita de mochis</h1><div class="mesa"></div><img class="panda" src="{uri('public/raices/panda-asomado.webp','image/webp')}" alt="">
<div class="caja"><div class="in">{cel}</div><div class="mes b">Diciembre · 11 mochis</div></div>
<div class="nota"><div class="k"><span>Mi día</span><span>Ayer</span></div><div class="t">No me contestó en toda la tarde y me hice mil historias.</div><span class="ch">Sentí ansiedad</span></div>
<div class="cta b">¿Cómo llego hoy?</div></div></body></html>'''
open('prototipos/diario.html','w').write(html)
