# Arma la muestra "La semilla crece" (Semilla no.13, "Cómo me siento") con piezas oficiales de la app.
import base64, pathlib
R = pathlib.Path(__file__).resolve().parents[2]
u = lambda p, m="image/webp": f"data:{m};base64," + base64.b64encode((R / p).read_bytes()).decode()
fl = {c: u(f"public/gratitud/flor-{c}.webp") for c in ("rosa", "lila", "azul", "amarilla", "coral")}
font = "".join(f"@font-face{{font-family:'{n}';font-weight:{w};src:url({u('prototipos/fuentes/'+f, 'font/woff2')})}}" for n, w, f in [
    ("Baloo 2", 800, "baloo-2-latin-800-normal.woff2"), ("Nunito", 700, "nunito-latin-700-normal.woff2"), ("Nunito", 800, "nunito-latin-800-normal.woff2")])
ops = [("tristeza","azul",-3),("soledad","lila",2),("cansancio","amarilla",3),("frustración","coral",0),("preocupación","rosa",-2),("miedo","lila",3),("enojo","coral",-3),("confusión","azul",2)]
# columnas con un poco de desorden, para que se sienta campo y no cuadrícula
pos = [(66,352),(188,340),(309,352),(66,466),(188,454),(309,464),(66,576),(188,566)]
g = ""
for (n, c, r), (x, y) in zip(ops, pos):
    s = " sel" if n == "frustración" else ""
    g += f'<div class="op{s}" style="left:{x}px;top:{y}px"><img src="{fl[c]}" style="transform:rotate({r}deg)"><span>{n}</span></div>'
g += '<div class="op" style="left:309px;top:576px"><i class="b">+</i><span>Otro</span></div>'
html = f"""<!DOCTYPE html><html lang="es"><meta charset="utf-8"><title>Semillas · propuesta</title><style>{font}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{font-family:Nunito;font-weight:700;background:#ece4f6;color:#3f2f5a;display:flex;justify-content:center;padding:28px 0}}
.b{{font-family:'Baloo 2';font-weight:800}}
.tel{{width:375px;height:812px;border-radius:44px;overflow:hidden;position:relative;background:#c4abec;box-shadow:0 0 0 10px #2b2140}}
.top{{position:absolute;top:44px;left:16px;right:16px;display:flex;justify-content:space-between;align-items:center;z-index:3}}
.r{{width:40px;height:40px;border-radius:50%;background:#fff;display:grid;place-items:center}}
.et{{background:#fff;border-radius:50px;padding:5px 16px;font-size:15px}}
.nota{{position:absolute;top:98px;left:36px;right:36px;background:#fffaf0;border:2.5px solid #3e3c3e;border-radius:22px;padding:10px 14px 11px;text-align:center;z-index:3}}
.nota:after{{content:"";position:absolute;bottom:-11px;left:50%;margin-left:-9px;width:18px;height:18px;background:#fffaf0;border:solid #3e3c3e;border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}}
.nota .b{{font-size:25px;line-height:1.15}}.nota small{{font-size:13px;font-weight:800;color:#6b5a87;display:flex;gap:5px;justify-content:center;align-items:center;margin-top:2px}}
.panda{{position:absolute;width:166px;left:50%;margin-left:-83px;top:203px}}
.pasto{{position:absolute;left:-14%;width:128%;top:288px;height:640px;background:#a9d68c;border:2.5px solid #3e3c3e;border-radius:50% 50% 0 0/9% 9% 0 0}}
.planta{{position:absolute;left:290px;top:228px;width:62px;height:92px}}
.planta .h{{position:absolute;left:0;bottom:0;width:62px;height:32px;overflow:hidden}}.planta .h img{{position:absolute;bottom:0;width:62px}}
.planta svg{{position:absolute;left:0;top:0;overflow:visible}}
.op{{position:absolute;width:112px;margin-left:-56px;text-align:center}}
.op img{{height:74px;display:block;margin:0 auto -3px;transform-origin:50% 100%}}
.op span{{display:inline-block;position:relative;background:#fff;border-radius:50px;padding:3px 11px;font-size:14px;font-weight:800;white-space:nowrap}}
.op i{{display:grid;place-items:center;width:50px;height:50px;margin:16px auto 5px;border-radius:50%;border:2.5px dashed #3e3c3e;background:#d3ebc3;font-style:normal;font-size:28px;line-height:1}}
.sel img{{height:80px;margin-top:-6px;filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 4px #fff)}}
.sel span{{background:#3f2f5a;color:#fff}}
.cta{{position:absolute;left:16px;right:16px;top:695px;background:#e8608c;color:#fff;border-radius:20px;box-shadow:0 5px 0 #b8456c;padding:11px;text-align:center;font-size:20px}}
.sal{{position:absolute;left:0;right:0;top:767px;text-align:center;font-size:15px;font-weight:800;color:#2f4a24}}
</style><body><div class="tel">
<div class="top"><div class="r"><svg width="18" height="18" viewBox="0 0 18 18"><path d="M11.5 3L5.5 9l6 6" stroke="#3f2f5a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
<div class="et b">Semilla no.13</div>
<div class="r"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13" stroke="#3f2f5a" stroke-width="3" stroke-linecap="round"/></svg></div></div>
<div class="nota"><div class="b">Cómo me siento</div><small><svg width="13" height="13" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="12" rx="3" fill="#6b5a87"/><path d="M8 10V7a4 4 0 018 0v3" stroke="#6b5a87" stroke-width="2.6" fill="none"/></svg>Esto solo lo verás tú</small></div>
<img class="panda" src="{u('public/raices/panda-asomado.webp')}">
<div class="pasto"></div>
<div class="planta"><svg width="62" height="92" viewBox="0 0 62 92"><path d="M31 74V34" stroke="#3e3c3e" stroke-width="9.5"/><path d="M31 76V32" stroke="#7fba78" stroke-width="5"/>
<path d="M31 4C41 12 44 21 41 29C39 35 35 37 31 37C27 37 23 35 21 29C18 21 21 12 31 4Z" fill="#fbb0c8" stroke="#3e3c3e" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M20 26C21 35 25 40 31 40C37 40 41 35 42 26C37 27 34 30 31 34C28 30 25 27 20 26Z" fill="#7fba78" stroke="#3e3c3e" stroke-width="2.5" stroke-linejoin="round"/></svg><div class="h"><img src="{fl['rosa']}"></div></div>
{g}
<div class="cta b">Continuar</div><div class="sal">Saltar</div></div></body></html>"""
(R / "prototipos/semillas.html").write_text(html)
