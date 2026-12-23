# Muestra 2 del Diario: elegir mochi y escribir. Uso: python3 prototipos/diario/escribir.py
from arma import *
base=html.split('</style>')[0]
luna=html[html.index('<svg class="luna"'):html.index('<span class="back">')]
nom=['alegria','calma','cansancio','tristeza','ansiedad','enojo']
lab={'alegria':'Alegría','calma':'Calma','cansancio':'Cansancio','tristeza':'Tristeza','ansiedad':'Ansiedad','enojo':'Enojo'}
g=''.join(f'<div class="e{" on" if k=="ansiedad" else ""}">{mochi(k,82)}<span>{lab[k]}</span></div>' for k in nom)
candado=html[html.index('<span class="solo">'):html.index('<h1>')]
css='''
body{gap:44px;padding:28px 38px}
.x{position:absolute;left:18px;top:46px;background:#fff;border-radius:50px;padding:6px 14px;font-size:14px;font-weight:800;color:#3f2f5a}
.ban{position:absolute;left:20px;right:20px;top:152px;background:#c9524f;border:2.5px solid #3e3c3e;border-radius:24px;padding:12px;box-shadow:0 7px 0 #9c3b3d,0 9px 0 #3e3c3e;display:grid;grid-template-columns:1fr 1fr;gap:9px}
.e{height:116px;background:#fff3dc;border:2.5px solid #3e3c3e;border-radius:17px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font:16px/1.2 B;color:#3f2f5a}
.e.on{background:#fff;box-shadow:0 0 0 4px #ffdf85}
.otro{grid-column:1/3;background:#fff3dc;border:2.5px dashed #3e3c3e;border-radius:15px;text-align:center;padding:7px;font-size:16px;color:#3f2f5a}
.sub{position:absolute;left:0;right:0;text-align:center;font-size:16px;font-weight:800;color:#4a2f14}
.hoja{position:absolute;left:20px;right:20px;top:266px;height:398px;background:#fffaf0;border:2.5px solid #3e3c3e;border-radius:22px;padding:20px 18px;box-shadow:0 7px 0 #d9cdb4,0 9px 0 #3e3c3e}
.gr{position:absolute;left:50%;margin-left:-68px;top:158px}
.chs{display:flex;gap:5px;margin-bottom:20px}.chs span{white-space:nowrap;border:2px solid #ddd3ea;background:#fff;border-radius:50px;padding:5px 10px;font-size:13px;font-weight:800;color:#6b5a87}.chs .on{background:#3f2f5a;border-color:#3f2f5a;color:#fff}
.q{font-size:22px;line-height:1.2;color:#3f2f5a}
.ren{margin-top:12px;font-size:17px;line-height:36px;height:180px;background:repeating-linear-gradient(#0000 0 34px,#e2d6c3 34px 36px)}
.cur{display:inline-block;width:2px;height:20px;background:#e8608c;vertical-align:-4px;margin-left:2px}
.pt{position:absolute;bottom:16px;left:0;right:0;display:flex;justify-content:center;gap:7px}.pt b{width:9px;height:9px;border-radius:9px;background:#ddd3ea}.pt b.on{width:24px;background:#e8608c}
'''
A=f'''<div class="tel">{candado}<span class="x">← Mi cajita</span><h1>¿Cómo llegas hoy?</h1><div class="mesa" style="top:470px"></div>
<div class="ban">{g}<div class="otro b">+ Otra emoción</div></div>
<div class="cta b" style="top:640px">Escribir un poco</div><div class="sub" style="top:718px">Guardar solo mi mochi</div></div>'''
B=f'''<div class="tel">{est}{luna}{candado}<span class="x">← Emoción</span><h1>Llegas con ansiedad</h1><div class="mesa" style="top:430px"></div>
<div class="hoja"><div class="chs"><span class="on">Mi día</span><span>ABCD</span><span>Discusión</span><span>Más</span></div>
<div class="q b">Mi día en una oración</div><div class="ren">No me contestó en toda la tarde y me hice mil historias.<i class="cur"></i></div><div class="pt"><b class="on"></b><b></b><b></b></div></div>
<div class="gr">{mochi('ansiedad',136)}</div>
<div class="cta b">Siguiente</div><div class="sub" style="top:764px">Guardar así</div></div>'''
open('prototipos/diario-escribir.html','w').write(base+css+'</style></head><body>'+A+B+'</body></html>')
