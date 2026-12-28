import subprocess,sys,os,io
import numpy as np
from PIL import Image,ImageFilter
from concurrent.futures import ThreadPoolExecutor
R=os.getcwd();S=sys.argv[1];O=R+"/prototipos/tarjetas/nuevas"
BODY,TIT,BUB,PILL="body","tit","bub","pill"
D,P,F="de_escalation","repair_attempts","emotional_flooding"
# cajas en coordenadas de miniatura de 536 px: (tipo, cajas a borrar, caja del texto, lineas)
C={
(D,1):[(TIT,[(60,36,480,187)],(50,36,486,184),["Parar a tiempo"]),(PILL,[(170,191,365,214)],(170,190,365,215),["Gottman · EFT"]),
  (BODY,[(42,446,496,634)],(52,440,484,640),["Los desacuerdos son normales. El problema es cuando se convierten en discusiones o peleas llenas de gritos y acusaciones. Casi siempre hay señales antes de que eso pase. Si aprenden a notarlas, pueden parar antes de decir algo que lastime."])],
(D,2):[(TIT,[(40,74,500,132)],(36,72,500,140),["Empezar suavemente"]),
  (BODY,[(34,468,502,660)],(44,466,492,658),["Una plática que empieza con un ataque casi siempre termina mal, porque el otro se defiende. Di cómo te sientes y qué necesitas: “Ya no puedo con todo lo de la casa, ¿me ayudas con la cena hoy?”"])],
(D,3):[(TIT,[(18,94,522,150)],(20,92,520,152),["Un tema a la vez"]),
  (BODY,[(40,484,490,646)],(36,484,504,652),["Cuando hay enojo, dan ganas de sacar todo: “y además aquella vez…”. Elijan de qué van a hablar hoy y quédense ahí. Lo demás lo platican otro día."])],
(D,4):[(TIT,[(45,64,490,112),(104,130,122,171),(122,130,440,178)],(40,70,496,168),["Escuchar antes<br>de contestar"]),(BUB,[(254,208,379,241),(254,241,382,257),(264,257,390,270),(264,268,377,274)],(256,206,402,276),["“O sea que te<br>dolió que llegara<br>tarde, ¿es eso?”"]),
  (BODY,[(40,494,492,656)],(44,492,492,656),["Antes de contestar, di lo que entendiste: “O sea que te dolió que llegara tarde, ¿es eso?”. Cuando alguien siente que le escuchan, le baja al enojo."])],
(D,5):[(TIT,[(68,64,470,112),(68,130,475,178)],(24,70,512,172),["Reconocer cuando<br>el cuerpo ya no puede"]),
  (BODY,[(26,468,506,652)],(34,468,502,654),["Se te acelera el corazón, te da calor y ya no piensas bien. Avísale a tu pareja: “Me estoy alterando y no quiero lastimarte, ¿le seguimos en un rato?”"])],
(D,6):[(TIT,[(32,64,506,112),(60,130,475,178)],(30,70,506,172),["Otra vez<br>el mismo pleito"]),(BUB,[(222,203,312,237)],(218,202,316,238),["Una persona<br>reclama"]),(BUB,[(218,281,316,314)],(218,280,316,316),["La otra<br>se cierra"]),
  (BODY,[(28,476,500,654)],(30,474,506,658),["Muchas parejas repiten la misma pelea: una persona reclama, la otra se cierra, y entre más se cierra una, más reclama la otra. Cuando lo noten, díganlo: “Ya estamos otra vez en lo mismo”. Así pueden buscar juntos cómo salir de ahí."])],
(D,7):[(TIT,[(145,68,390,118)],(100,64,440,122),["Reflexionen"]),
  (BODY,[(60,480,475,634)],(40,480,500,646),["¿Cómo empiezan casi siempre sus discusiones?","¿Qué sienten en el cuerpo antes de que se salga de control?","¿Con qué palabra o seña podrían avisarse que hay que bajarle?"])],
(P,1):[(TIT,[(125,46,392,188)],(40,46,498,188),["Reconciliarse"]),
  (BODY,[(75,476,450,640)],(48,474,490,640),["Todas las parejas pelean. A las que les va bien también, pero después buscan cómo arreglarlo."])],
(P,2):[(TIT,[(150,96,392,200)],(60,96,476,200),["Pausar a tiempo"]),
  (BODY,[(45,464,480,632)],(44,460,494,646),["Si sienten el corazón a mil, paren. Dense 20 o 30 minutos para que el cuerpo se calme y luego retomen la plática."])],
(P,3):[(TIT,[(110,94,415,192)],(60,94,476,192),["Asumir tu parte"]),
  (BODY,[(42,494,484,642)],(44,490,494,650),["Piensa qué parte te toca, aunque sea chiquita, y dila. Es más fácil hablar cuando nadie tiene que defenderse."])],
(P,4):[(TIT,[(110,92,430,200)],(60,92,480,200),["Intentar reparar"]),
  (BODY,[(110,494,420,632)],(44,486,494,646),["Puede ser algo muy sencillo: “Perdón, me pasé”, “Te escucho”, “¿Paramos tantito?”. Para Gottman, estos intentos son de lo que más cuida a una pareja."])],
(P,5):[(TIT,[(145,90,395,146)],(30,88,508,148),["Volver a acercarse"]),
  (BODY,[(50,450,475,640)],(44,446,494,642),["Ya que lo hablaron, búsquense: un abrazo largo, unas palabras lindas o hacer algo juntos. Ayuda a sentir que siguen bien."])],
(P,6):[(TIT,[(150,76,375,126)],(100,74,440,128),["Reflexionen"]),
  ("pills",[(112,143,426,381)],(60,150,476,366),["¿Qué hacen ustedes<br>para contentarse?","¿Qué les funciona?"])],
(F,1):[(TIT,[(110,68,426,172)],(40,64,496,176),["Cuando todo<br>te rebasa"]),(BODY,[(50,578,486,706)],(48,572,488,710),["A veces una pelea explota porque el cuerpo ya no puede más, aunque se quieran mucho. Se pone en alerta y pensar con calma se vuelve muy difícil."])],
(F,3):[(TIT,[(150,92,385,152)],(40,90,496,154),["Seguirle no ayuda"]),(BODY,[(50,558,486,688)],(48,540,488,706),["Si le siguen así, van a decir cosas que lastiman y casi nada se va a entender. Es como querer platicar con la alarma sonando."])],
(F,4):[(BODY,[(46,558,490,688)],(48,540,488,706),["A veces, cuando alguien pide una pausa, parece que se está yendo. Por eso digan cuándo regresan: “Dame 20 minutos para calmarme y lo hablamos bien”."])],
(F,5):[(BODY,[(50,556,486,690)],(48,530,488,706),["Sal a caminar o respira lento. Deja el celular y no sigas ensayando lo que le vas a contestar, porque así el enojo no baja."])],
(F,6):[(BODY,[(46,588,492,654)],(48,530,488,706),["¿Cómo notan que ya no pueden más?","¿Qué palabra o seña quieren usar para pedir una pausa?"])],
}
MAX={BODY:46,TIT:88,BUB:26,PILL:30,"pills":44}
def blur(a,r):
    a=a.astype("float64")
    for ax in (0,1):
        q=np.pad(a,[(r+1,r) if i==ax else (0,0) for i in (0,1)],mode="edge").cumsum(ax);n=a.shape[ax];k=2*r+1
        a=(np.take(q,range(k,k+n),ax)-np.take(q,range(0,n),ax))/k
    return a
def clean(a,m):
    # rellena lo borrado con el color de papel que lo rodea
    out=a.copy();known=(~m)&(a.mean(2)>205);todo=m.copy()
    for r in (5,9,16,30,60,120,200):
        w=blur(known.astype("float32"),r)
        ok=todo&(w>(.12 if r<120 else .005))
        if ok.any():
            for c in range(3):
                v=blur(np.where(known,a[...,c],0),r)
                out[...,c][ok]=(v[ok]/w[ok])
            todo&=~ok
    for c in range(3):
        s=blur(blur(out[...,c],4),4);out[...,c][m]=s[m]
    return out
def one(k):
    d,n=k;im=Image.open(io.BytesIO(subprocess.run(["git","show",f"dc90504:public/lessons/{d}_cards/{n}.jpg"],capture_output=True,check=True).stdout)).convert("RGB");W,H=im.size;z=W/536
    a=np.asarray(im).astype("float32");lum=a.mean(2);m=np.zeros((H,W),bool);js=[]
    for t,er,box,txt in C[k]:
        for e in er:
            x0,y0,x1,y1=[int(v*z) for v in e];q=lum[y0:y1,x0:x1]
            if t=="pills": mm=np.ones_like(q,bool)
            else:
                th=150 if t in(TIT,BUB) else np.percentile(q,90)-((12 if d==D else 5) if t==BODY else 14)
                mm=q<th
                if t==TIT:mm&=a[y0:y1,x0:x1,2]>a[y0:y1,x0:x1,0]+8
                if t==TIT:mm=np.asarray(Image.fromarray((mm*255).astype("uint8")).filter(ImageFilter.MaxFilter(21)))>0
                else:mm=np.asarray(Image.fromarray((mm*255).astype("uint8")).filter(ImageFilter.MaxFilter(13 if t==BODY else 9)))>0
            m[y0:y1,x0:x1]|=mm
        js.append((t,[v*z for v in box],txt))
    b=clean(a,m)
    for t,er,box,txt in C[k]:
        if d==F:
            for e in er:
                x0,y0,x1,y1=[int(v*z) for v in e];b[y0-6:y1+6,x0-6:x1+6]=(252,250,255)
            continue
        if t!="pills" and not(k==(D,1) and t==TIT):continue
        x0,y0,x1,y1=[int(v*z) for v in er[0]]
        l=np.median(a[y0:y1,x0-14:x0],(0,1));r=np.median(a[y0:y1,x1:x1+14],(0,1));u=np.linspace(0,1,x1-x0)[None,:,None]
        b[y0:y1,x0:x1]=l*(1-u)+r*u
    base=f"{S}/base_{d}_{n}.png";Image.fromarray(b.clip(0,255).astype("uint8")).save(base)
    h=""
    for t,(x0,y0,x1,y1),txt in js:
        h+=f'<div class="b {t}" data-m={MAX[t]} style="left:{x0}px;top:{y0}px;width:{x1-x0}px;height:{y1-y0}px"><section>'+"".join(f"<p>{p}</p>" for p in txt)+"</section></div>"
    fn=R+"/node_modules/@fontsource/";ff="".join(f"@font-face{{font-family:{f};font-weight:{w};src:url(file://{fn}{p})}}" for f,w,p in(("N",600,"nunito/files/nunito-latin-600-normal.woff2"),("N",700,"nunito/files/nunito-latin-700-normal.woff2"),("B",800,"baloo-2/files/baloo-2-latin-800-normal.woff2")))
    html=f'''<meta charset=utf8><style>{ff}body{{margin:0;width:{W}px;height:{H}px;background:url(file://{base});position:relative}}
.b{{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;color:#44345f;font:600 46px/1.32 N}}p{{margin:0;text-wrap:balance}}p+p{{margin-top:.35em}}
.tit{{font:800 88px/1.08 B;color:#412f5c}}.bub{{font-weight:700;line-height:1.2}}.pill{{font-weight:700;color:#7a5cb8;line-height:1}}
.pills p{{background:#e4dcf1;border-radius:44px;padding:.45em 1.1em}}.pills p+p{{margin-top:.6em}}</style>{h}
<script>document.fonts.ready.then(async()=>{{await Promise.all([...document.fonts].map(f=>f.load()));let r=[];for(const b of document.querySelectorAll('.b')){{let s=+b.dataset.m,c=b.firstChild;b.style.fontSize=s+'px';while((c.scrollHeight>b.clientHeight||c.scrollWidth>b.clientWidth||c.offsetWidth>b.clientWidth)&&s>18)b.style.fontSize=--s+'px';r.push(b.className+' '+s)}}document.title=r.join(' | ')}})</script>'''
    p=f"{S}/c_{d}_{n}";open(p+".html","w").write(html)
    cmd=["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome","--headless=new",f"--user-data-dir={S}/chr_{d}_{n}","--allow-file-access-from-files","--hide-scrollbars",f"--window-size={W},{H}","--virtual-time-budget=4000"]
    subprocess.run(cmd+[f"--screenshot={p}.png",f"file://{p}.html"],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL,timeout=90)
    os.makedirs(f"{O}/{d}",exist_ok=True);Image.open(p+".png").convert("RGB").save(f"{O}/{d}/{n}.jpg",quality=94)
    return d,n
if __name__=="__main__":
    with ThreadPoolExecutor(6) as ex:
        for r in ex.map(one,[(D,1)] if len(sys.argv)>2 else C):print(*r)
    import shutil;shutil.copy(R+"/prototipos/tarjetas/muestra-cuerpo-en-alerta.jpg",f"{O}/{F}/2.jpg")
    for d,n in((D,7),(P,6),(F,6)):
        M=Image.new("RGB",(4*540,2*756),"white")
        for i in range(n):
            im=Image.open(f"{O}/{d}/{i+1}.jpg");im.thumbnail((536,752));M.paste(im,(i%4*540,i//4*756))
        M.save(f"{S}/n_{d}.png")
