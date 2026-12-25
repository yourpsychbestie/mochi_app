import math,json,base64
K="#3e3c3e";CR="#fffaf0";D="#3f2f5a";M="#6b5a87"
class Pag:
    def __init__(s,id,nombre): s.id=id;s.nombre=nombre;s.o=[];s.t=[];s.i=[];s.b=[]
    def a(s,x): s.o.append(x)
    def rr(s,x,y,w,h,r,f,sw=3,rot=0,st=K): s.a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{st}" stroke-width="{sw}" transform="rotate({rot} {x+w/2} {y+h/2})"/>')
    def c(s,x,y,r,f,w=2,st=K): s.a(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{f}" stroke="{st}" stroke-width="{w}"/>')
    def fondo(s,f,cl):
        s.a(f'<rect width="390" height="844" fill="{f}"/>')
        for x in range(12,400,36): s.a(f'<rect x="{x}" y="60" width="14" height="784" fill="{cl}" opacity=".6"/>')
    def toldo(s,col,y=0,plano=74,cur=24,x0=0,an=390,n=8):
        w=an/n
        for i in range(n): s.a(f'<path d="M{x0+i*w:.2f} {y}h{w:.2f}v{plano}a{w/2:.2f} {cur} 0 0 1 -{w:.2f} 0z" fill="{CR if i%2 else col}" stroke="{K}" stroke-width="2.6" stroke-linejoin="round"/>')
    def cab(s,texto,w=190):
        s.c(37,65,21,"#fff",2.4); s.a(f'<path d="M41 57l-8 8 8 8" fill="none" stroke="{D}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>')
        s.rr(195-w/2,48,w,34,17,"#fff",2.4); s.txt(texto,55,195-w/2,w,16)
    def mesa(s,y,h=26,x=-6,w=402): s.rr(x,y,w,h,8,"#e0a062"); s.a(f'<path d="M{x+14} {y+7}h{w-28}" stroke="#f3c48e" stroke-width="3" stroke-linecap="round"/>')
    def panel(s,y): s.a(f'<rect x="-4" y="{y}" width="398" height="{860-y}" fill="{CR}" stroke="{K}" stroke-width="3"/>')
    def marq(s,x,y,w,h,col,claro="#ffe9a8"):
        s.rr(x,y,w,h,24,col); s.rr(x+15,y+15,w-30,h-30,14,CR,2.4)
        n=round(w/27);m=round(h/27)
        P=[(x+20+(w-40)*i/(n-1),yy) for i in range(n) for yy in (y+7.5,y+h-7.5)]+[(xx,y+20+(h-40)*j/(m-1)) for j in range(m) for xx in (x+7.5,x+w-7.5)]
        for i,(p,q) in enumerate(P): s.c(p,q,3.8,claro if i%3 else "#fff",1.5)
    def boleto(s,x,y,w,h,col,sel=False):
        r=8;st="#e8608c" if sel else K
        s.a(f'<path d="M{x+10} {y}h{w-20}a10 10 0 0 1 10 10v{h/2-10-r}a{r} {r} 0 0 0 0 {2*r}v{h/2-10-r}a10 10 0 0 1 -10 10h-{w-20}a10 10 0 0 1 -10 -10v-{h/2-10-r}a{r} {r} 0 0 0 0 -{2*r}v-{h/2-10-r}a10 10 0 0 1 10 -10z" fill="{col}" stroke="{st}" stroke-width="{4 if sel else 2.6}"/>')
        for xx in (x+24,x+w-24): s.a(f'<path d="M{xx} {y+7}V{y+h-7}" stroke="{K}" stroke-width="2" stroke-dasharray="3 5" opacity=".45"/>')
    def focos(s,y,n,on):
        s.a(f'<path d="M18 {y-6}Q195 {y+10} 372 {y-6}" fill="none" stroke="{K}" stroke-width="2.4"/>')
        for i in range(n):
            x=30+330*i/(n-1); yy=y+3+7*(1-((x-195)/177)**2)
            if i<on: s.a(f'<circle cx="{x:.1f}" cy="{yy:.1f}" r="13" fill="#fff" opacity=".6"/>')
            s.a(f'<rect x="{x-3:.1f}" y="{yy-10:.1f}" width="6" height="5" fill="{K}"/>'); s.c(x,yy,6.5,["#ffd84a","#ff7fab","#8fd3f0"][i%3] if i<on else "#d8d2dd",2)
    def rayos(s,x,y,R,c):
        for i in range(12):
            t=i*math.pi/6; u=t+math.pi/12; s.a(f'<path d="M{x} {y}L{x+R*math.cos(t):.1f} {y+R*math.sin(t):.1f}L{x+R*math.cos(u):.1f} {y+R*math.sin(u):.1f}z" fill="{c}"/>')
    def confeti(s,pts):
        for i,(x,y) in enumerate(pts): s.a(f'<rect x="{x}" y="{y}" width="10" height="7" rx="2" transform="rotate({(i*47)%180} {x} {y})" fill="{["#e8608c","#8a68e0","#ffd166","#7fd0ee","#6cc06a"][i%5]}" stroke="{K}" stroke-width="1.6"/>')
    def cortina(s,x,y,w,h,col,osc,abierta=0):
        def tela(x0,w0,n):
            q=w0/n; s.a(f'<path d="M{x0} {y}h{w0}v{h}'+''.join(f'a{q/2:.2f} 7 0 0 1 -{q:.2f} 0' for _ in range(n))+f'z" fill="{col}" stroke="{K}" stroke-width="3" stroke-linejoin="round"/>')
            for i in range(1,n): s.a(f'<path d="M{x0+i*q:.1f} {y+4}v{h-4}" stroke="{osc}" stroke-width="3"/>')
        if abierta: tela(x,abierta,2); tela(x+w-abierta,abierta,2)
        else: tela(x,w/2,5); tela(x+w/2,w/2,5)
    def txt(s,t,y,x,w,f,col=D,letra="B",al="center",lh=1.12): s.t.append(dict(t=t,y=y,x=x,w=w,f=f,c=col,l=letra,al=al,lh=lh))
    def img(s,n,x,b,h): s.i.append((n,x,b,h))
    def btn(s,t,y,x=24,w=342): s.b.append((t,y,x,w))
    def svg(s): return f'<svg xmlns="http://www.w3.org/2000/svg" width="390" height="844" viewBox="0 0 390 844">{"".join(s.o)}</svg>'
