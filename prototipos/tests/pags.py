from base import *
Y,Yc="#ffd166","#ffe08f";G,Gc="#a5dc8f","#bfe9ad";Z,Zc="#7fd0ee","#a4e0f6"
PK,VI,NA="#f26d9b","#8a68e0","#ff9455"
P=[]
def nueva(i,n): p=Pag(i,n);P.append(p);return p
def portada(i,n,f,c,t,titulo,intro,b1,b2):
    p=nueva(i,n);p.fondo(f,c);return p,lambda:(p.panel(484),p.txt(titulo,520,16,358,31),p.txt(intro,562,28,334,15,M,"N",lh=1.3),
      p.rr(24,650,342,84,18,"#fff",2.4),p.txt(b1,662,38,314,15),p.txt(b2,684,40,310,13,M,"N",lh=1.25),p.btn("Empezar",752))
# 1 pandas portada
p,fin=portada("p1","Pandas · portada",Y,Yc,PK,"¿Qué panda eres?","Hay 16. Lee cada frase y toca qué tanto se parece a ti. Piensa en cómo eres casi siempre.","40 frases, unos 5 minutos","Puedes salir y seguir después. Tu pareja verá tu panda, no lo que contestaste.")
p.rayos(195,330,420,"#ffe9ad");p.toldo(PK);p.cab("Feria",96)
p.confeti([(40,150),(92,196),(330,146),(300,210),(200,128),(28,250),(352,268),(140,140),(250,150)])
p.mesa(456,30);p.rr(116,428,158,30,8,"#f0b87c")
p.img("luna",18,458,168);p.img("astronauta",134,430,192);p.img("abeja",272,458,164)
p.a('');fin()
# 2 pandas pregunta
def pregunta(i,n,f,c,t,etq,frase,encima,ops,sel,on,panda):
    p=nueva(i,n);p.fondo(f,c);p.toldo(t);p.cab(etq,110);p.focos(120,10,on)
    p.marq(18,152,354,190,t)
    if encima:p.txt(encima,206,44,302,15,M,"N");p.txt(frase,236,44,302,27)
    else:p.txt(frase,215,44,302,29)
    p.mesa(452,26)
    for x,b,h,nm in panda:p.img(nm,x,b,h)
    p.a(f'<rect x="-4" y="478" width="398" height="380" fill="{CR}" stroke="{K}" stroke-width="3"/>')
    for j,(o,col) in enumerate(zip(ops,["#a5dc8f","#c9ebb8","#fff3cf","#ffd0b0","#ffb3c8"])):
        y=496+j*66;p.boleto(24,y,342,54,col,j==sel);p.txt(o,y+15,54,282,19)
        if j==sel:p.c(350,y+4,14,"#e8608c",2.4);p.a(f'<path d="M343 {y+4}l5 5 9-10" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>')
    return p
pregunta("p2","Pandas · pregunta",Y,Yc,PK,"9 de 40","Soy el alma de la fiesta.",None,["Totalmente yo","Bastante","Más o menos","Poco","Nada que ver conmigo"],1,2,[(38,454,104,"abeja"),(164,454,104,"pirata"),(280,454,110,"astronauta")])
# 3 pandas resultado
p=nueva("p3","Pandas · resultado");p.fondo("#ffc0d3","#ffd3e0");p.rayos(195,250,430,"#ffdbe6");p.toldo(PK);p.cab("Tu panda",120)
p.confeti([(40,140),(84,200),(330,140),(306,220),(28,280),(352,300),(66,330),(318,350)])
p.a('<ellipse cx="195" cy="372" rx="92" ry="15" fill="#e58fae"/>');p.img("festival",120,374,240)
p.rr(38,376,314,82,20,"#fff",3);p.txt("Panda Festival",386,46,298,31);p.txt("Junta a todos y se acuerda del pastel.",428,46,298,14.5,D,"N")
for j,(a,b,c) in enumerate([("Lo que aportas","Haces que los demás se sientan parte. Imaginas el plan y te fijas en que nadie se quede fuera.",G),("Lo que te puede costar","Por atender a todo el mundo, a veces llegas sin energía a tu relación.","#ffd0b0"),("Prueba esto","Aparta una hora con tu pareja antes de decirle que sí a otro plan.",Y)]):
    y=474+j*94;p.rr(20,y,350,84,18,c,2.6);p.txt(a,y+9,36,318,18,al="start");p.txt(b,y+34,36,318,14,D,"N","start",1.25)
p.btn("Adivinar el panda de Dani",766)
# 4 conoces portada
p,fin=portada("c1","Conoces · portada",G,Gc,VI,"¿Qué tanto conoces a Dani?","Toca qué tanto se parece cada frase a Dani. Contesta como crees que es, no como te gustaría.","16 frases, unos 2 minutos","Dani verá el panda que imaginaste, no lo que contestaste en cada frase.")
p.cortina(176,92,190,364,"#b79cf0","#8a68e0");p.toldo(VI);p.cab("Feria",96);p.mesa(456,30)
p.c(271,250,42,CR,3.4);p.txt("?",218,241,60,58,"#8a68e0")
p.img("lentes",30,458,212);p.a(f'<path d="M150 196l-10 20 22-10z" fill="{CR}" stroke="{K}" stroke-width="2.6"/>');p.rr(96,140,88,58,22,CR,2.8);p.txt("¿Será…?",158,98,84,18)
fin();p.t[[t["t"][:9] for t in p.t].index("¿Qué tant")]["f"]=25
# 5 conoces pregunta
p=pregunta("c2","Conoces · pregunta",G,Gc,VI,"5 de 16","Es el alma de la fiesta.","¿Qué tanto se parece a Dani?",["Así es","Bastante","Más o menos","Poco","Nada que ver"],0,3,[(36,454,104,"lentes")])
k=p.o.pop
p.o.insert(-12,'')
q=Pag("","");q.cortina(236,350,120,94,"#b79cf0","#8a68e0");q.c(296,398,20,CR,2.6);
i0=[j for j,s in enumerate(p.o) if 'y="478"' in s][0];p.o[i0:i0]=q.o;p.txt("?",383,276,40,28,"#8a68e0");p.txt("¿Quién saldrá?",390,112,118,14,D,"N")
# 6 conoces resultado
p=nueva("c3","Conoces · resultado");p.fondo(G,Gc);p.rayos(195,230,420,"#c9edb9");p.cortina(-4,60,398,300,"#b79cf0","#8a68e0",44);p.toldo(VI);p.cab("Se abrió el telón",168)
p.confeti([(60,140),(120,126),(250,130),(320,142),(190,190),(70,240),(312,236)])
for x,e,nm,n in [(50,"Imaginaste","chef","Panda Chef"),(202,"Le salió","miel","Panda Miel")]:
    p.rr(x,320,138,56,14,"#fff",2.8);p.txt(e,325,x,138,13,M,"N");p.txt(n,344,x,138,19)
p.img("chef",74,320,168);p.img("miel",212,320,168)
p.panel(392);p.txt("¿Qué tanto conoces a Dani?",404,16,358,22)
for cx,f,t,w in [(66,VI,"Cómo se ve Dani",126),(222,CR,"Lo que imaginaste",126)]:
    p.c(cx,447,6.5,f,3,VI if f==CR else K);p.txt(t,439,cx+12,130,13,D,"N","start")
for j,(a,b,col,r,g,nota) in enumerate([("Calma","Fiesta","#e8925a",16,80,"Aquí hay algo que descubrir."),("Pies en la tierra","Imaginación","#8b6fc9",60,38,"Por ahí andabas."),("Cabeza fría","Corazón","#dd6f95",78,69,"Muy cerca de como se ve.")]):
    y=464+j*66;p.txt(a,y,28,160,14.5,al="start");p.txt(b,y,202,160,14.5,al="end")
    p.a(f'<rect x="28" y="{y+22}" width="334" height="12" rx="6" fill="{col}" opacity=".35"/>')
    p.c(28+3.34*g,y+28,10,CR,4.5,col);p.c(28+3.34*r,y+28,11,col,2.6);p.txt(nota,y+42,28,334,12.5,M,"N","start")
p.rr(20,666,350,86,18,Y,2.6);p.txt("Pregúntale",676,36,318,17);p.txt("“¿Con quién te sientes más a gusto y con quién te cansas?”",700,36,318,14.5,D,"N",lh=1.25);p.btn("Ya platicamos",766)
# 7 mito portada
p,fin=portada("m1","Mito · portada",Z,Zc,NA,"¿Mito o realidad?","Cosas que todo mundo dice del amor. Tú decides si son ciertas y luego ves qué encontraron los estudios.","12 frases, unos 4 minutos","Cuando terminen, los dos verán en cuáles pensaron distinto.")
p.rayos(195,320,420,"#b4e6f8");p.toldo(NA);p.cab("Feria",96);p.mesa(456,30)
def carta(p,x,y,w,h,c,rot,t,f):
    p.rr(x,y,w,h,16,c,3,rot)
carta(p,20,190,122,84,"#ff8fb3",-8,"",0);carta(p,246,190,126,84,G,8,"",0);p.txt("Mito",214,20,122,27);p.txt("Realidad",217,246,126,23)
p.a(f'<path d="M96 276L116 356M300 276L276 356" stroke="{K}" stroke-width="9" stroke-linecap="round"/><path d="M96 276L116 356M300 276L276 356" stroke="#e0a062" stroke-width="4.5" stroke-linecap="round"/>')
p.img("boina",138,458,200);fin()
# 8 mito pregunta
p=nueva("m2","Mito · pregunta");p.fondo(Z,Zc);p.rayos(195,470,480,"#a4e0f6");p.toldo(NA);p.cab("3 de 12",110);p.focos(120,12,2);p.marq(18,152,354,206,NA)
p.txt("Para que se te baje el coraje hay que sacarlo: gritar o pegarle a un costal.",216,44,302,23,lh=1.15)
p.img("boina",140,566,190);p.mesa(564,26);p.panel(590);p.txt("¿Tú qué dices?",602,16,358,20)
for x,t,c,o in [(20,"Mito","#ff8fb3","#c95a82"),(202,"Realidad",G,"#6aa856")]:
    p.rr(x,650,168,132,26,o);p.rr(x,642,168,132,26,c);p.c(x+84,684,24,CR,2.8);p.txt(t,722,x,168,26)
    p.a(f'<path d="M{x+75} 675l18 18M{x+93} 675l-18 18" stroke="#c95a82" stroke-width="5.5" stroke-linecap="round"/>' if t=="Mito" else f'<path d="M{x+73} 685l8 9 15-18" fill="none" stroke="#4f8f3f" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>')
# 9 mito respuesta
p=nueva("m3","Mito · respuesta");p.fondo("#ffb3c8","#ffc6d6");p.rayos(195,250,460,"#ffd0dd");p.toldo(NA);p.cab("3 de 12",110);p.focos(120,12,3)
p.confeti([(150,150),(262,146),(346,152),(200,316),(280,308),(350,322)])
p.img("boina",26,356,190);p.rr(166,176,200,116,24,"#fff",3);p.a(f'<path d="M172 246l-22 14 26 6z" fill="#fff"/><path d="M168 246l-20 14 22 6" fill="none" stroke="{K}" stroke-width="3" stroke-linejoin="round"/>')
p.txt("Le atinaste",192,170,192,16,M,"N");p.txt("¡Es mito!",218,170,192,38,"#d14478")
p.mesa(354,24);p.panel(378)
p.txt("Para que se te baje el coraje hay que sacarlo: gritar o pegarle a un costal.",390,28,334,16)
p.rr(20,440,350,162,18,"#fff",2.6);p.txt("Qué encontraron",452,36,318,18,al="start");p.txt("Al juntar 154 estudios, lo que bajó el enojo fue calmar el cuerpo, como respirar lento o meditar. Lo que lo acelera casi no ayudó.",478,36,318,14.5,D,"N","start",1.28);p.txt("Kjærvik y Bushman, 2024. Clinical Psychology Review",562,36,318,11.5,M,"N","start",1.2)
p.rr(20,614,350,98,18,Y,2.6);p.txt("Prueben esto",626,36,318,18,al="start");p.txt("Antes de contestar ese mensaje, saca el aire despacio diez veces.",652,36,318,14.5,D,"N","start",1.28);p.btn("Siguiente",738)
# 10 mito resultado
p=nueva("m4","Mito · resultado");p.fondo(Z,Zc);p.rayos(195,230,430,"#b4e6f8");p.toldo(NA);p.cab("Cómo te fue",140);p.focos(120,12,7)
p.confeti([(40,160),(330,166),(196,160),(60,300),(330,300)])
p.img("lentes",92,354,166);p.img("bufanda",196,354,166);p.mesa(352,24);p.panel(376)
p.txt("Le atinaste a 7 de 12",388,16,358,29);p.txt("Aquí no gana nadie: pregunten de dónde viene cada idea.",426,28,334,14.5,M,"N",lh=1.25)
for j,(f,a,b,q,c) in enumerate([("Los polos opuestos se atraen.","Tú: mito","Dani: realidad","¿En qué nos parecemos más de lo que creíamos?",G),("Amor de lejos siempre es peor que amor de cerca.","Tú: realidad","Dani: mito","¿Qué te hace sentir cerca de mí cuando no nos vemos?","#d9ccfa")]):
    y=476+j*138;p.rr(20,y,350,128,18,c,2.6);p.txt(f,y+10,32,326,16)
    for x,t in [(44,a),(200,b)]: p.rr(x,y+50,146,25,12.5,"#fff",2);p.txt(t,y+54,x,146,13,D,"N")
    p.txt(q,y+83,34,322,14,D,"N",lh=1.22)
p.btn("Ver las 12 respuestas",766)
