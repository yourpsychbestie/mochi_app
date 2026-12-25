import math
K="#3e3c3e";CR="#fffaf0";o=[]
a=o.append
def el(x,y,rx,ry,f,s=K,w=2): a(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx}" ry="{ry}" fill="{f}" stroke="{s}" stroke-width="{w}"/>')
def rr(x,y,w,h,r,f,sw=3,rot=0): a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{K}" stroke-width="{sw}" transform="rotate({rot} {x+w/2} {y+h/2})"/>')
a('<svg xmlns="http://www.w3.org/2000/svg" width="1170" height="2532" viewBox="0 0 390 844">')
a('<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3fb5"/><stop offset=".55" stop-color="#8a5fd6"/><stop offset="1" stop-color="#f08bb6"/></linearGradient></defs><rect width="390" height="844" fill="url(#c)"/>')
for x,y,r in [(30,20,2),(90,30,1.6),(150,18,2),(205,34,1.6),(14,104,1.6),(236,16,1.6)]: a(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#ffe9a8"/>')
# rueda de la fortuna
cx,cy,R=322,74,58
a(f'<path d="M{cx} {cy} L{cx-34} 150 M{cx} {cy} L{cx+34} 150" stroke="#a78bea" stroke-width="5" stroke-linecap="round"/>')
a(f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="#a78bea" stroke-width="4.5"/><circle cx="{cx}" cy="{cy}" r="{R-18}" fill="none" stroke="#a78bea" stroke-width="2.5"/>')
G=["#ffd166","#ff8fb3","#8fd3f0","#a5dc8f"]
for i in range(8):
    t=i*math.pi/4+.2;x,y=cx+R*math.cos(t),cy+R*math.sin(t)
    a(f'<path d="M{cx} {cy}L{x:.1f} {y:.1f}" stroke="#a78bea" stroke-width="2.5"/>')
for i in range(8):
    t=i*math.pi/4+.2;x,y=cx+R*math.cos(t),cy+R*math.sin(t)
    a(f'<path d="M{x-9:.1f} {y+1:.1f}h18v3a9 8 0 0 1 -18 0z" fill="{G[i%4]}" stroke="{K}" stroke-width="1.8"/><path d="M{x-10:.1f} {y+1:.1f}a10 9 0 0 1 20 0z" fill="{CR}" stroke="{K}" stroke-width="1.8"/>')
el(cx,cy,7,7,"#ffd166")
# foquitos
a(f'<path d="M0 126Q65 154 130 130Q195 154 260 130Q325 154 390 126" fill="none" stroke="{K}" stroke-width="2.4"/>')
for i,(x,y) in enumerate([(20,133),(62,140),(104,136),(152,136),(195,141),(238,136),(284,136),(326,140),(370,133)]):
    a(f'<circle cx="{x}" cy="{y+7}" r="13" fill="#ffe9a8" opacity=".28"/>'); a(f'<rect x="{x-3}" y="{y-3}" width="6" height="5" fill="{K}"/>'); el(x,y+7,5.6,6.6,["#ffd166","#ff8fb3","#fffaf0"][i%3],K,1.8)
def puesto(t,cuerpo,claro,toldo):
    rr(18,t+16,354,196,14,cuerpo)
    for x in range(34,364,24): a(f'<path d="M{x} {t+44}V{t+184}" stroke="{claro}" stroke-width="9" opacity=".55"/>')
    w=374/8
    for i in range(8):
        x=8+i*w; a(f'<path d="M{x:.1f} {t}h{w:.2f}v22a{w/2:.2f} 18 0 0 1 -{w:.2f} 0z" fill="{CR if i%2 else toldo}" stroke="{K}" stroke-width="2.4" stroke-linejoin="round"/>')
    a(f'<rect x="8" y="{t+5}" width="374" height="5" fill="#fff" opacity=".28"/>')
    rr(11,t+186,368,26,8,"#e0a062"); a(f'<path d="M20 {t+193}H370" stroke="#f3c48e" stroke-width="3" stroke-linecap="round"/>')
puesto(166,"#ffd166","#ffe08f","#f26d9b"); puesto(392,"#a5dc8f","#bfe9ad","#8a68e0"); puesto(618,"#7fd0ee","#a4e0f6","#ff9455")
# globo de duda entre los pandas del puesto 2 y letreros del 3
a(f'<path d="M279 452l-3 11 11-7z" fill="{CR}" stroke="{K}" stroke-width="2.2"/>'); el(281,444,15,14,CR,K,2.4); a(f'<path d="M281 452c-9-6-11-10-7-14 3-3 6-1 7 2 1-3 4-5 7-2 4 4 2 8-7 14z" fill="#e8608c"/>')
rr(24,722,56,32,10,"#ff8fb3",2.6,-7); rr(151,722,72,32,10,"#a5dc8f",2.6,6)
a('</svg>'); open('escena.svg','w').write(''.join(o))
