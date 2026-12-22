# Muestra 3: Semilla no.11 en el estanque. La escala 1 a 5 es la distancia: el pensamiento flota en una hoja.
import base64, io, pathlib
from PIL import Image
R = pathlib.Path(__file__).resolve().parents[2]
b64 = lambda b, m: f"data:{m};base64," + base64.b64encode(b).decode()
u = lambda p, m="image/webp": b64((R / p).read_bytes(), m)
def recorte(p, caja=None):
    a = Image.open(R / p).convert("RGBA")
    if caja: a = a.crop(tuple(int(v * d) for v, d in zip(caja, a.size * 2)))
    a = a.crop(a.getchannel("A").point(lambda v: 255 * (v > 20)).getbbox()); f = io.BytesIO(); a.save(f, "PNG"); return b64(f.getvalue(), "image/png")
o = lambda n: u(f"public/jardin/obj/{n}.webp")
font = "".join(f"@font-face{{font-family:'{n}';font-weight:{w};src:url({u('prototipos/fuentes/'+f, 'font/woff2')})}}" for n, w, f in [
    ("Baloo 2", 800, "baloo-2-latin-800-normal.woff2"), ("Nunito", 700, "nunito-latin-700-normal.woff2"), ("Nunito", 800, "nunito-latin-800-normal.woff2")])
# (n, x, y, ancho): la 1 lejos y chiquita, la 5 a la orilla y grande
pads = [(1, 292, 322, 52), (2, 206, 366, 66), (3, 116, 412, 78), (4, 186, 482, 94), (5, 128, 572, 116)]
def hojita(w):  # calca la hoja de loto del jardin, con linea pareja a cualquier tamano
    k = 100 / w
    return f'<svg width="{w}" viewBox="0 0 100 62" style="display:block;overflow:visible"><path d="M97 22C90 9 71 2 50 2C22 2 2 14 2 31C2 48 22 60 50 60C76 60 95 50 98 36C98 33 95 32 92 32L68 29C65 28 65 26 68 25L95 25C97 25 98 24 97 22Z" fill="#7cb274" stroke="#3e3c3e" stroke-width="{2.4*k}" stroke-linejoin="round"/></svg>'
g = ""
for n, x, y, w in pads:
    on = n == 2
    g += f'<div style="position:absolute;left:{x-w/2}px;top:{y-w*.3}px{";filter:drop-shadow(0 0 4px #fff) drop-shadow(0 0 5px #fff)" if on else ""}">{hojita(w)}</div>'
    if on: g += f'<div style="position:absolute;width:64px;left:{x-32}px;top:{y-44}px;z-index:3"><img src="{o("clouds")}" style="width:64px;display:block;filter:brightness(1.12) saturate(.6)"><i style="position:absolute;left:19px;top:18px;width:6px;height:6px;border-radius:50%;background:#3f2f5a;box-shadow:10px 0 #3f2f5a,20px 0 #3f2f5a"></i></div>'
    g += f'<span class="n b{" on" if on else ""}" style="left:{x-(0 if on else w*.1)}px;top:{y+(13 if on else -13)}px">{n}</span>'
agua = "M250 268 C330 268 372 296 352 330 C332 364 250 366 246 410 C243 446 300 460 288 520 C278 570 232 590 214 628 C200 662 168 684 112 684 C60 684 20 668 -30 676 L-30 480 C10 470 20 440 34 404 C52 356 110 340 146 312 C176 288 204 268 250 268Z"
html = f"""<!DOCTYPE html><html lang="es"><meta charset="utf-8"><title>Semilla 11 · estanque</title><style>{font}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{font-family:Nunito;font-weight:700;background:#ece4f6;color:#3f2f5a;display:flex;justify-content:center;padding:28px 0}}
.b{{font-family:'Baloo 2';font-weight:800}}
.tel{{width:375px;height:812px;border-radius:44px;overflow:hidden;position:relative;background:#aecd7c;box-shadow:0 0 0 10px #2b2140}}
.top{{position:absolute;top:44px;left:16px;right:16px;display:flex;justify-content:space-between;align-items:center;z-index:5}}
.r{{width:40px;height:40px;border-radius:50%;background:#fff;display:grid;place-items:center}}
.et{{background:#fff;border-radius:50px;padding:5px 16px;font-size:15px}}
.nota{{position:absolute;top:96px;left:16px;right:16px;background:#fffaf0;border:2.5px solid #3e3c3e;border-radius:20px;padding:11px 14px;text-align:center;z-index:4}}
.nota p{{font-size:15px;color:#6b5a87;font-weight:800}}.nota .b{{font-size:23px;line-height:1.2;margin:1px 0 3px}}.nota small{{font-size:13px;color:#6b5a87}}
.preg{{position:absolute;left:18px;top:222px;font-size:27px;line-height:1;z-index:4}}
.an{{position:absolute;z-index:1}}
.n{{position:absolute;transform:translateX(-50%);min-width:26px;height:26px;border-radius:50px;background:#fffaf0;font-size:16px;line-height:27px;text-align:center;z-index:3}}
.n.on{{background:#3f2f5a;color:#fff}}
.ex{{position:absolute;background:#fffaf0;border-radius:50px;padding:3px 11px;font-size:13.5px;font-weight:800;z-index:3;white-space:nowrap}}
.cta{{position:absolute;left:16px;right:16px;top:708px;background:#e8608c;color:#fff;border-radius:20px;box-shadow:0 5px 0 #b8456c;padding:11px;text-align:center;font-size:20px;z-index:5}}
.pr{{position:absolute;left:0;right:0;top:775px;font-size:13px;font-weight:800;color:#2f4a24;display:flex;gap:5px;justify-content:center;align-items:center;z-index:5}}
</style><body><div class="tel">
<svg width="375" height="812" style="position:absolute;left:0;top:0"><path d="{agua}" fill="#dfe9b4" stroke="#dfe9b4" stroke-width="20" stroke-linejoin="round"/><path d="{agua}" fill="#9fd0f0" stroke="#3e3c3e" stroke-width="2.5"/>
<g fill="none" stroke="#c9e6f8" stroke-width="3.5" stroke-linecap="round"><path d="M258 352q8-5 16 0"/><path d="M70 452q10-6 20 0"/><path d="M206 428q8-5 16 0"/><path d="M22 510q10-6 20 0"/><path d="M196 300q8-5 16 0"/></g>
<g stroke="#7da659" stroke-width="3" stroke-linecap="round" fill="none"><path d="M330 420l-3-8M336 420v-10M342 420l3-8"/><path d="M40 330l-3-8M46 330v-10M52 330l3-8"/><path d="M286 470"/></g></svg>
<img class="an" src="{o('willow')}" style="width:118px;left:-34px;top:262px">
<img class="an" src="{o('lily')}" style="width:58px;left:312px;top:424px">
<img class="an" src="{o('koi1')}" style="width:34px;left:44px;top:474px;transform:rotate(18deg)">
{g}
<span class="ex" style="left:236px;top:277px">Casi no me jala</span><span class="ex" style="left:66px;top:616px">Me jala mucho</span>
<img class="an" src="{u('public/lessons/dbt/dbt_respira.png','image/png')}" style="width:172px;left:212px;top:526px">
<div class="top"><div class="r"><svg width="18" height="18" viewBox="0 0 18 18"><path d="M11.5 3L5.5 9l6 6" stroke="#3f2f5a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
<div class="et b">Semilla no.11</div>
<div class="r"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13" stroke="#3f2f5a" stroke-width="3" stroke-linecap="round"/></svg></div></div>
<div class="nota"><p>Estoy teniendo el pensamiento de que</p><div class="b">mi pareja no me quiere</div><small>Léelo despacio, en voz alta o en tu mente.</small></div>
<div class="preg b">¿Y ahora?</div>
<div class="cta b">Continuar</div><div class="pr"><svg width="13" height="13" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="12" rx="3" fill="#2f4a24"/><path d="M8 10V7a4 4 0 018 0v3" stroke="#2f4a24" stroke-width="2.6" fill="none"/></svg>Esto solo lo verás tú</div>
</div></body></html>"""
(R / "prototipos/semilla11-estanque.html").write_text(html)
