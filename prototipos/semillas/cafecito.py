# Muestra 2: Semilla no.13 en la cocina ("El cafecito para platicar"). Las tazas calcan las de la repisa de la casita.
import base64, pathlib
R = pathlib.Path(__file__).resolve().parents[2]
u = lambda p, m="image/webp": f"data:{m};base64," + base64.b64encode((R / p).read_bytes()).decode()
font = "".join(f"@font-face{{font-family:'{n}';font-weight:{w};src:url({u('prototipos/fuentes/'+f, 'font/woff2')})}}" for n, w, f in [
    ("Baloo 2", 800, "baloo-2-latin-800-normal.woff2"), ("Nunito", 700, "nunito-latin-700-normal.woff2"), ("Nunito", 800, "nunito-latin-800-normal.woff2")])
C = {"rosa":("#f9cdd6","#f2b3c1"),"lila":("#d5c7e8","#bfacd9"),"verde":("#b5cfae","#99b991"),"crema":("#fbe9a6","#efd57e"),"coral":("#f7b9a4","#ea9c84"),"azul":("#bcdcf0","#9cc7e2")}
def taza(c, w=63, lleno=False, s=2.6):
    a, b = C[c]
    vapor = '<g fill="none" stroke="#b08a6c" stroke-width="3.4" stroke-linecap="round"><path d="M22 -6c-5-6 5-9 0-16"/><path d="M39 -6c-5-6 5-9 0-16"/></g>' if lleno else ""
    return f'''<svg width="{w}" viewBox="-2 -2 78 70" style="overflow:visible;display:block"><path d="M56 22h5c14 0 14 25 0 25h-5" fill="none" stroke="#3e3c3e" stroke-width="{8+s}"/><path d="M55 22h6c14 0 14 25 0 25h-6" fill="none" stroke="{a}" stroke-width="{8-s}"/>
<path d="M4 9C4 1 58 1 58 9V50C58 60 50 65 42 65H20C12 65 4 60 4 50Z" fill="{a}" stroke="#3e3c3e" stroke-width="{s}"/><ellipse cx="31" cy="10" rx="24" ry="4.6" fill="{'#a8704c' if lleno else b}"/>{vapor}</svg>'''
filas = [[("tristeza","azul"),("soledad","lila"),("cansancio","crema")],[("frustración","coral"),("preocupación","verde"),("miedo","rosa")],[("enojo","crema"),("confusión","azul"),("Otro",None)]]
rep = ""
for i, f in enumerate(filas):
    y = 246 + i * 92
    rep += f'<div class="tabla" style="top:{y}px"></div><div class="men" style="left:46px;top:{y+20}px"></div><div class="men" style="left:317px;top:{y+20}px"></div>'
    for x, (n, c) in zip((74, 187, 301), f):
        sel = n == "frustración"
        t = '<b class="mas">+</b>' if c is None else taza(c)
        rep += f'<div class="tz{" sel" if sel else ""}" style="left:{x}px;top:{y-56}px">{t}</div><span class="et2{" on" if sel else ""}" style="left:{x}px;top:{y+1}px">{n}</span>'
pal = '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M4 13l5 5L20 6" stroke="#4f8a5b" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
html = f"""<!DOCTYPE html><html lang="es"><meta charset="utf-8"><title>Semilla 13 · cafecito</title><style>{font}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{font-family:Nunito;font-weight:700;background:#ece4f6;color:#3f2f5a;display:flex;justify-content:center;padding:28px 0}}
.b{{font-family:'Baloo 2';font-weight:800}}
.tel{{width:375px;height:812px;border-radius:44px;overflow:hidden;position:relative;background:#f8ecc6;box-shadow:0 0 0 10px #2b2140}}
.top{{position:absolute;top:44px;left:16px;right:16px;display:flex;justify-content:space-between;align-items:center}}
.r{{width:40px;height:40px;border-radius:50%;background:#fff;display:grid;place-items:center}}
.et{{background:#fff;border-radius:50px;padding:5px 16px;font-size:15px}}
.tit{{position:absolute;top:96px;left:0;right:0;text-align:center}}.tit .b{{font-size:29px;line-height:1.15}}
.tit small{{font-size:13.5px;font-weight:800;color:#6b5a87;display:flex;gap:5px;justify-content:center;align-items:center}}
.tabla{{position:absolute;left:14px;right:14px;height:26px;background:#e5b878;border:2.5px solid #3e3c3e;border-radius:9px;z-index:1}}
.men{{position:absolute;width:12px;height:16px;background:#c9985a;border:2.5px solid #3e3c3e;border-radius:0 0 6px 6px}}
.tz{{position:absolute;width:58px;height:53px;margin-left:-26px;z-index:2}}
.tz.sel svg{{opacity:.28}}
.mas{{display:grid;place-items:center;width:48px;height:46px;margin:9px 0 0 2px;border:2.5px dashed #3e3c3e;border-radius:8px 8px 16px 16px;font:800 26px/1 'Baloo 2';background:#fffaf0}}
.et2{{position:absolute;transform:translateX(-50%);z-index:3;background:#fffaf0;border-radius:50px;padding:1px 10px;font-size:14px;font-weight:800;line-height:17px;margin-top:2.5px;white-space:nowrap}}
.et2.on{{background:#3f2f5a;color:#fff}}
.azu{{position:absolute;left:0;right:0;top:474px;height:120px;border-top:2px solid #b9ae93;background:repeating-linear-gradient(90deg,#f5eee0 0 30px,#cfc6b0 30px 32px)}}
.panda{{position:absolute;width:118px;left:250px;top:470px}}
.barra{{position:absolute;left:-6px;right:-6px;top:586px;height:22px;background:#e5b878;border:2.5px solid #3e3c3e;border-radius:9px;z-index:2}}
.mueble{{position:absolute;left:0;right:0;top:600px;bottom:0;background:#9dbb93}}
.mia{{position:absolute;left:190px;top:533px;z-index:3}}
.com{{position:absolute;left:16px;top:486px;width:166px;background:#fffaf0;border:2.5px solid #3e3c3e;border-radius:12px;padding:8px 11px 9px;z-index:4;transform:rotate(-2deg)}}
.com .b{{font-size:15px;line-height:1.2;margin-bottom:4px}}
.li{{display:flex;align-items:center;gap:7px;font-size:13.5px;line-height:1;padding:5px 0;border-top:2px dotted #cdbfa6;color:#6b5a87;font-weight:800}}
.li i{{width:16px;height:16px;border-radius:50%;border:2.5px solid #cdbfa6;flex:none}}.li.ya{{color:#3f2f5a}}.li.hoy{{color:#b8406a}}.li.hoy i{{border-color:#e8608c;background:#e8608c}}
.cta{{position:absolute;left:16px;right:16px;top:684px;background:#e8608c;color:#fff;border-radius:20px;box-shadow:0 5px 0 #b8456c;padding:11px;text-align:center;font-size:20px}}
.sal{{position:absolute;left:0;right:0;top:760px;text-align:center;font-size:15px;font-weight:800;color:#2c4427}}
</style><body><div class="tel">
<div class="azu"></div>
<div class="top"><div class="r"><svg width="18" height="18" viewBox="0 0 18 18"><path d="M11.5 3L5.5 9l6 6" stroke="#3f2f5a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
<div class="et b">Semilla no.13</div>
<div class="r"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13" stroke="#3f2f5a" stroke-width="3" stroke-linecap="round"/></svg></div></div>
<div class="tit"><div class="b">Cómo me siento</div><small><svg width="13" height="13" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="12" rx="3" fill="#6b5a87"/><path d="M8 10V7a4 4 0 018 0v3" stroke="#6b5a87" stroke-width="2.6" fill="none"/></svg>Esto solo lo verás tú</small></div>
{rep}
<img class="panda" src="{u('public/onboarding/jardin-panda-b.webp')}">
<div class="mueble"></div><div class="barra"></div>
<div class="mia">{taza('coral', 62, True)}</div>
<div class="com"><div class="b">Mi mensaje</div>
<div class="li ya">{pal}Lo que pasó</div><div class="li hoy"><i></i>Siento frustración</div><div class="li"><i></i>Lo que necesito</div><div class="li"><i></i>Lo que pido</div></div>
<div class="cta b">Continuar</div><div class="sal">Saltar</div></div></body></html>"""
(R / "prototipos/semilla13-cafecito.html").write_text(html)
