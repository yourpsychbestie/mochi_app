# Muestra de la Sala en trazo vectorial (nítida a cualquier tamaño). Mismas medidas y lugares que src/content/casa.js.
# Uso: python3 sala.py  -> sala.svg (mapa de 1330x748)
import math, os
AQ=os.path.dirname(os.path.abspath(__file__)); R=os.path.abspath(AQ+'/../../..')
K='#3e3c3e'; CR='#fffaf0'; MA='#e3a868'; MO='#c98a4e'; MC='#f3c894'
ROSA='#f79ab8'; ROSO='#e8608c'; ROCL='#fcc3d5'; AM='#fbdc7c'; TE='#7ccdbd'; TEO='#54ae9f'; LI='#c6b0ee'; LIO='#a68bdc'; AZ='#a6d4f2'; NA='#f8a26c'; VE='#93c97c'; VEO='#6cab5c'
def P(d,f='none',w=3.4,s=K,x=''): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {x}/>'
def L(d,f,o=1): return f'<path d="{d}" fill="{f}" opacity="{o}"/>'
def B(x,y,w,h,r,f,sw=3.4,x_=''): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{K}" stroke-width="{sw}" {x_}/>'
def b(x,y,w,h,r,f,o=1): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" opacity="{o}"/>'
def E(x,y,a,c,f,sw=3.4): return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{c}" fill="{f}" stroke="{K}" stroke-width="{sw}"/>'
def e(x,y,a,c,f,o=1): return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{c}" fill="{f}" opacity="{o}"/>'
def cor(x,y,t,f,sw=0,g=0): return f'<path transform="translate({x} {y}) rotate({g}) scale({t/20})" d="M0 9C-13 0-11-10-5-10-2-10 0-8 0-5 0-8 2-10 5-10 11-10 13 0 0 9Z" fill="{f}" stroke="{K}" stroke-width="{sw*20/t}" stroke-linejoin="round"/>'
def flor(x,y,r,f,c=AM): return ''.join(e(round(x+r*.62*math.cos(i*1.2566-1.57),1),round(y+r*.62*math.sin(i*1.2566-1.57),1),r*.5,r*.5,f) for i in range(5))+e(x,y,r*.36,r*.36,c)

def cuarto():
    o=[b(0,0,1330,310,0,'#ddd0f7')]
    for j,y in enumerate(range(70,300,46)):
        for x in range(20+(j%2)*38,1330,76): o.append(cor(x,y,9,'#cdbcf0'))
    # zoclo de madera pintada
    o+=[b(0,306,1330,97,0,'#fff3dc')]+[P(f'M{x} 318V392',w=2.4,s='#ecd6ae') for x in range(24,1330,48)]
    o+=[B(-10,298,1350,15,4,CR),B(-10,389,1350,15,4,CR)]
    # piso
    o+=[b(0,404,1330,344,0,'#f0c08a')]
    ys=[404,440,482,530,584,644,710,790]
    for i in range(7):
        if i%2: o.append(b(0,ys[i],1330,ys[i+1]-ys[i],0,'#ecb97f'))
        o.append(P(f'M0 {ys[i+1]}H1330',w=2.4,s='#d49b60'))
        for x in range(90+(i*197)%330,1330,330): o.append(P(f'M{x} {ys[i]}V{ys[i+1]}',w=2.4,s='#d49b60'))
    o.append(b(0,404,1330,10,0,'#c98a4e',.35))
    # papel picado
    o.append(P('M0 8H1330',w=3))
    for i,x in enumerate(range(6,1330,66)):
        f=[ROSO,AM,LIO,NA,TE][i%5]
        o+=[P(f'M{x} 8H{x+56}V50L{x+46.7:.1f} 42 {x+37.3:.1f} 50 {x+28} 42 {x+18.7:.1f} 50 {x+9.3:.1f} 42 {x} 50Z',f,2.8),cor(x+28,25,17,CR),e(x+9,17,2.4,2.4,CR),e(x+47,17,2.4,2.4,CR)]
    # ventanas
    for i,x in enumerate((175,943)):
        d=f'M{x+20} 262V146C{x+20} 104 {x+52} 82 {x+106} 82S{x+192} 104 {x+192} 146V262Z'
        o+=[f'<clipPath id="v{i}"><path d="{d}"/></clipPath>',P(f'M{x+6} 268V146C{x+6} 94 {x+44} 68 {x+106} 68S{x+206} 94 {x+206} 146V268Z',CR),
            f'<g clip-path="url(#v{i})">',b(x,70,212,200,0,'#a9dcf6'),e(x+60,122,20,9,'#fff'),e(x+74,115,14,10,'#fff'),e(x+150,140,18,8,'#fff'),e(x+30,250,70,48,'#8fcb86'),e(x+170,256,84,50,'#7cbd76'),
            e(x+150,190,22,24,'#b79be8'),e(x+168,200,18,18,'#c9b2f0'),P(f'M{x+154} 212V236',w=5,s=MO),flor(x+48,226,13,ROSA),flor(x+80,240,11,CR),'</g>',
            P(f'M{x+106} 88V256M{x+26} 172H{x+186}',w=11),P(d),P(f'M{x+106} 84V260M{x+22} 172H{x+190}',w=5,s=CR)]
        for s in (1,-1): # cortinas
            X=lambda v:round(x+106+s*v*.87,1)
            o+=[P(f'M{X(-108)} 64H{X(-34)}C{X(-40)} 120 {X(-66)} 160 {X(-90)} 184C{X(-84)} 214 {X(-82)} 246 {X(-80)} 272H{X(-114)}Z',ROSA),P(f'M{X(-88)} 70C{X(-88)} 110 {X(-94)} 150 {X(-101)} 176M{X(-62)} 70C{X(-66)} 104 {X(-78)} 142 {X(-92)} 172',w=2.6,s=ROSO),P(f'M{X(-111)} 180L{X(-86)} 190',w=12),P(f'M{X(-111)} 180L{X(-86)} 190',w=6,s=AM)]
        o+=[B(x+2,56,208,13,6.5,MA),E(x,62,8,8,AM),E(x+212,62,8,8,AM),B(x-6,264,224,15,6,CR)]
    # puerta al jardín
    o+=[P('M547 402V196C547 118 598 76 666 76S785 118 785 196V402Z',CR),P('M565 402V198C565 130 608 94 666 94S767 130 767 198V402Z',ROSO),
        L('M571 402V198C571 134 612 100 666 100L666 112C618 112 583 142 583 198V402Z','#f58cae')]
    o+=[P(f'M{x} {y}V400',w=2.8,s='#c23f6e') for x,y in ((616,250),(666,250),(716,250))]
    o+=[E(666,176,48,48,CR),E(666,176,37,37,'#a9dcf6'),L('M630 184A37 37 0 0 0 702 184C690 172 676 178 666 186 654 176 640 176 630 184Z','#8fcb86'),P('M666 143V209M633 176H699',w=8),P('M666 141V211M631 176H701',w=3.4,s=CR),E(742,288,9,9,AM),b(565,388,202,6,0,'#c23f6e',.5)]
    return ''.join(o)

def chimenea(w,h):
    o=[B(22,40,150,198,8,CR)]
    for j in range(6):
        y=48+j*31
        for i in range(5):
            x=26+i*33-(16 if j%2 else 0); x0=max(28,x); x1=min(166,x+28)
            if x1-x0>6: o.append(b(x0,y,x1-x0,24,6,[NA,'#f6b48a','#ee8f5a'][(i+j)%3]))
    o+=[P('M22 48V230M172 48V230'),P('M48 238V150C48 112 70 98 97 98S146 112 146 150V238Z',CR),P('M60 238V152C60 122 76 110 97 110S134 122 134 152V238Z','#55395c'),e(97,212,40,34,'#ff9d4d',.35),
        P('M97 146C100 162 122 172 120 198 119 214 110 222 97 222S75 214 74 198C73 184 82 180 84 168 90 172 92 176 93 180 98 170 98 158 97 146Z','#ff8a47',3),L('M98 178C100 188 110 192 109 204 108 213 104 217 97 217S86 212 86 204C86 196 92 194 93 190 96 192 98 186 98 178Z',AM),
        P('M70 226L124 216M70 216L124 226',w=13),P('M70 226L124 216',w=7,s=MA),P('M70 216L124 226',w=7,s=MA),B(6,22,182,22,8,MA),b(12,26,170,5,2.5,MC),B(8,230,178,13,5,CR),
        B(24,1,24,22,5,AM),cor(36,12,11,ROSO),B(146,5,14,17,4,LI),P('M153 5V-1',w=2.6),e(153,-3,3,5,NA),cor(97,72,24,ROSO,3)]
    return ''.join(o)
def planta(w,h):
    o=[P('M86 146C84 100 60 80 42 66M86 146C88 96 92 60 90 34M86 146C92 104 120 88 134 72M86 146C70 124 48 122 34 122M88 146C108 126 128 126 142 126',w=5,s=VEO)]
    def hoja(x,y,g,t,f): return f'<g transform="translate({x} {y}) rotate({g}) scale({t})">'+P('M0 30C-36 22-40-16-20-32-10-39-3-34 0-27 3-34 10-39 20-32 40-16 36 22 0 30Z',f,3.4/t)+P('M0 24V-18M0 6L-17-4M0 6L17-4M0-8L-13-17M0-8L13-17',w=2.6/t,s='#4f8f47')+'</g>'
    o+=[hoja(32,120,-78,.72,VE),hoja(142,124,78,.72,VEO),hoja(38,64,-42,.98,VEO),hoja(136,68,42,.98,VE),hoja(88,38,2,1.02,VE),hoja(88,98,-6,.8,'#a9d98e')]
    o+=[P('M50 142H122L114 188C113 193 110 194 106 194H66C62 194 59 193 58 188Z',AM),L('M108 146H119L111 187C110 191 107 191 104 191H100Z','#eec258'),B(45,132,82,17,8,AM),cor(82,170,19,ROSO)]
    return ''.join(o)
def librero(w,h):
    o=[P('M22 226V232M149 226V232',w=13),B(4,4,163,222,12,TE),b(152,12,9,206,4,TEO),b(12,9,140,5,2.5,'#b4e6da')]
    for y in (24,92,160): o.append(B(17,y,130,56,6,'#4c3a66'))
    def lib(y,xs):
        r=''
        for x,a,hh,f in xs: r+=B(x,y+54-hh,a,hh,3,f,2.8)+b(x+4,y+54-hh+9,a-8,4,2,CR,.85)
        return r
    o+=[lib(24,[(24,16,42,ROSA),(40,14,36,AM),(54,18,45,AZ),(72,13,38,NA)]),B(100,46,34,32,8,LI),P('M117 46C117 34 108 30 104 28M117 46C118 34 126 31 131 28',w=4,s=VEO),flor(104,34,11,ROSA),flor(130,34,11,CR),
        lib(92,[(92,14,40,LI),(106,17,45,ROSO),(123,16,37,TE)]),B(27,106,44,40,5,CR),cor(49,126,24,ROSA,2.6),
        lib(160,[(24,17,44,NA),(41,13,37,LI),(54,16,42,VE)]),B(84,184,54,30,8,AM),P('M84 196H138',w=2.6),cor(111,198,13,ROSO,2.4)]
    return ''.join(o)
def reloj(w,h):
    o=[E(58,58,54,53,AM),E(58,58,43,42,CR)]
    for i in range(12):
        t=i*math.pi/6; o.append(e(round(58+34*math.sin(t),1),round(58-33*math.cos(t),1),3.4 if i%3 else 0,3.4 if i%3 else 0,LIO))
    o+=[cor(58,25,11,ROSO),cor(58,91,11,ROSO),cor(25,58,11,ROSO),cor(91,58,11,ROSO),P('M58 58L43 46M58 58L74 38',w=5),E(58,58,5,5,ROSO,2.8)]
    return ''.join(o)
def cuadro(w,h): return P('M34 22L55 3 76 22',w=3)+B(4,20,102,107,9,MA)+b(10,25,90,5,2.5,MC)+B(16,33,78,81,5,'#ffe3ec',3)+L('M18 92C34 78 48 90 60 84S84 78 92 86V112H18Z',VE)+cor(55,64,38,ROSO,3)+flor(31,98,12,CR)+flor(78,99,12,AM,ROSO)
def lampara(w,h): return E(55,234,34,9,MA)+P('M55 228V92',w=11)+P('M55 228V92',w=4.6,s=MA)+P('M84 90V112',w=2.6)+E(84,116,4.5,4.5,ROSO,2.6)+P('M30 6H80C86 6 88 9 90 14L108 82C109 88 106 92 100 92H10C4 92 1 88 2 82L20 14C22 9 24 6 30 6Z',AM)+L('M86 12L104 83C105 87 103 89 99 89H88L74 9H80C84 9 85 9 86 12Z','#f2c35a')+''.join(cor(x,y,12,CR) for x,y in ((40,28),(64,28),(30,52),(54,52),(78,52)))+P('M3 80Q12 90 21 80T39 80T57 80T75 80T93 80T108 80',w=3)
def tocadiscos(w,h):
    return P('M26 186L20 194M129 186L135 194',w=11)+B(6,84,143,104,12,MA)+b(13,89,129,5,2.5,MC)+B(18,102,119,72,7,'#5a4478')+''.join(B(x,112+dy,12,58-dy,3,f,2.6) for x,dy,f in ((26,0,ROSA),(38,5,AM),(50,0,TE),(62,7,LI),(74,2,NA),(86,0,AZ),(98,6,ROSO),(110,1,VE)))+B(14,62,127,25,9,ROSA)+P('M20 62L14 12C13 6 16 3 22 3H122C128 3 131 6 130 12L132 62Z','#d8effb')+E(70,42,37,22,'#4b4450')+E(70,42,24,14,'none',1.8).replace(K,'#7a7082')+E(70,42,11,7,ROSO,2.6)+P('M118 22L112 40 96 50',w=4.5)+E(118,20,5,5,AM,2.8)+E(118,75,4.5,4.5,AM,2.6)+E(102,75,4.5,4.5,CR,2.6)
def tele(w,h):
    return P('M85 46L58 8M85 46L112 10',w=4)+E(57,8,6,6,ROSO,3)+E(113,9,6,6,ROSO,3)+B(14,146,143,38,8,MA)+b(20,150,131,5,2.5,MC)+P('M34 184L28 196M137 184L143 196',w=11)+P('M85 156V182',w=2.8)+E(74,170,3.6,3.6,AM,2.4)+E(97,170,3.6,3.6,AM,2.4)+B(5,42,161,105,22,NA)+b(18,47,134,6,3,'#fcc79f')+B(17,57,108,78,18,'#7fd0f0')+L('M20 112C40 92 58 104 74 100S108 92 122 106V118C122 128 116 132 108 132H34C26 132 20 128 20 118Z',VE)+e(98,78,10,10,AM)+e(46,80,14,7,'#fff')+cor(70,86,22,ROSO,2.6)+P('M28 74C30 68 34 66 40 66',w=4,s='#fff')+E(145,74,9,9,CR,3)+P('M145 74V67',w=2.8)+E(145,99,7,7,AM,3)+P('M137 118H153M137 126H153',w=2.8)
def cojin(x,y,t,g,f,c): return f'<g transform="translate({x} {y}) rotate({g}) scale({t/60})">'+P('M-28-26C-14-31 14-31 28-26 32-12 32 12 28 26 14 31-14 31-28 26-32 12-32-12-28-26Z',f,3.4*60/t)+cor(0,1,24,c)+'</g>'
def sillon(w,h):
    return P('M44 184V196M271 184V196',w=17)+P('M44 184V195M271 184V195',w=9.5,s=MA)+P('M34 120V52C34 20 52 6 84 6 112 6 140 10 157 16 175 10 203 6 231 6 263 6 281 20 281 52V120Z',LI)+L('M44 60C44 30 58 15 86 15L86 21C64 21 53 34 52 62Z','#e2d5fa')+P('M157 17V108',w=3)+P('M42 104H273V178H42Z',LI)+B(52,98,106,44,14,'#d7c6f6')+B(157,98,106,44,14,'#d7c6f6')+b(64,103,82,5,2.5,'#efe6fd')+b(169,103,82,5,2.5,'#efe6fd')+L('M52 150H263V175H52Z',LIO,.55)+cojin(88,78,56,-10,AM,ROSO)+cojin(228,78,56,10,ROSA,CR)+''.join(P(f'M{X(4)} 112C{X(4)} 84 {X(18)} 76 {X(34)} 76S{X(62)} 86 {X(62)} 112V172C{X(62)} 182 {X(58)} 187 {X(48)} 187H{X(20)}C{X(9)} 187 {X(4)} 182 {X(4)} 172Z',LI)+P(f'M{X(18)} 112C{X(18)} 96 {X(26)} 91 {X(34)} 91S{X(48)} 96 {X(48)} 112',w=2.8,s=LIO) for X in (lambda v:v,lambda v:315-v))
def butaca(w,h):
    return P('M52 184V196M179 184V196',w=17)+P('M52 184V195M179 184V195',w=9.5,s=MA)+P('M36 130V66C36 26 66 6 115 6S195 26 195 66V130Z',TE)+L('M47 72C47 38 72 17 110 16V23C78 24 56 42 55 72Z','#b4e6da')+P('M115 96C98 84 94 60 100 40M115 96C132 84 136 60 130 40',w=2.8,s=TEO)+B(46,110,139,70,10,TE)+B(54,106,123,42,15,'#a5dfd2')+b(68,111,95,5,2.5,'#d6f2eb')+L('M56 154H175V177H56Z',TEO,.55)+cojin(115,84,56,6,CR,ROSO)+''.join(P(f'M{X(4)} 116C{X(4)} 88 {X(18)} 80 {X(34)} 80S{X(62)} 90 {X(62)} 116V172C{X(62)} 182 {X(58)} 187 {X(48)} 187H{X(20)}C{X(9)} 187 {X(4)} 182 {X(4)} 172Z',TE)+P(f'M{X(18)} 116C{X(18)} 100 {X(26)} 95 {X(34)} 95S{X(48)} 100 {X(48)} 116',w=2.8,s=TEO) for X in (lambda v:v,lambda v:231-v))
def canasta(w,h):
    o=P('M22 62C16 34 34 14 62 18 74 2 112 4 120 24 142 24 148 44 138 62Z',ROSA)+P('M62 18C76 26 82 42 80 60M120 24C108 30 104 44 106 60',w=2.8,s=ROSO)+P('M96 62C96 40 112 34 130 40 146 46 146 60 142 70Z',AZ)+cor(50,40,13,CR)+cor(92,28,13,CR)
    o+='<clipPath id="ca"><path d="M12 58H147L136 118C135 125 131 127 125 127H34C28 127 24 125 23 118Z"/></clipPath>'+P('M12 58H147L136 118C135 125 131 127 125 127H34C28 127 24 125 23 118Z',MC)+'<g clip-path="url(#ca)">'
    for j in range(4):
        for i in range(8): o+=P(f'M{4+i*22+(j%2)*11} {74+j*17}q9 9 18 0',w=3,s=MO)
    return o+'</g>'+P('M12 58H147L136 118C135 125 131 127 125 127H34C28 127 24 125 23 118Z')+B(6,49,147,17,8.5,MA)
def tapete(w,h):
    o=''.join(f'<path d="M{217+205*math.cos(t):.1f} {97+86*math.sin(t):.1f}L{217+215*math.cos(t):.1f} {97+95*math.sin(t):.1f}" stroke="{ROSO}" stroke-width="4.5" stroke-linecap="round"/>' for t in [i*math.pi/36 for i in range(72)])
    return o+E(217,97,205,86,ROSA)+e(217,97,184,75,CR)+e(217,97,170,68,AM)+e(217,97,150,58,ROCL)+e(217,97,132,50,ROSA)+''.join(cor(round(217+160*math.cos(t),1),round(97+63*math.sin(t),1),12,ROSO) for t in [i*math.pi/8 for i in range(16)])
def mesita(w,h):
    o=''.join(P(f'M{a} 84L{c} 140',w=15)+P(f'M{a} 84L{c} 139',w=8,s=MA) for a,c in ((48,36),(170,182)))
    o+=E(109,84,102,27,MO)+E(109,76,102,27,MA)+e(109,73,90,20,MC)+E(109,74,42,11,CR,2.8)
    o+=P('M76 40C62 38 58 52 70 58 74 60 78 60 80 60',w=8)+P('M76 40C62 38 58 52 70 58 74 60 78 60 80 60',w=2.6,s=TE)+P('M126 58C138 56 138 42 148 38',w=10)+P('M126 58C138 56 138 42 148 38',w=4,s=TE)+P('M78 32H128C136 46 134 72 118 76H88C72 72 70 46 78 32Z',TE)+B(82,25,42,10,5,'#a5dfd2',3)+E(103,21,5,5,ROSO,3)+cor(103,54,20,CR)
    for x,f in ((30,ROSA),(160,AM)): o+=P(f'M{x+26} 62C{x+38} 60 {x+38} 76 {x+24} 76',w=3.4)+P(f'M{x} 56H{x+28}V72C{x+28} 80 {x+22} 84 {x+14} 84S{x} 80 {x} 72Z',f)+P(f'M{x+10} 48C{x+5} 42 {x+14} 38 {x+9} 31M{x+20} 48C{x+15} 42 {x+24} 38 {x+19} 31',w=2.6,s='#fff')
    return o

# id: (x, y, w, h, capa)
M=[('reloj',466,178,117,115,0),('cuadro',870,224,110,130,0),('cochinito',1243,266,154,136,0),('tapete',671,738,434,195,1),('librero',462,448,171,234,448),('chimenea',102,458,194,244,458),('tocadiscos',1022,476,155,196,476),('planta',298,478,173,196,478),('tele',1225,480,171,200,480),('lampara',862,490,111,245,490),('canasta',420,690,159,130,690),('mesita',932,690,218,150,690),('sillon',178,692,315,203,692),('butaca',1180,702,231,203,702)]
if __name__=='__main__':
    o=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1330 748" width="1330" height="748">',cuarto()]
    for n,x,y,w,h,c in M:
        if c>1: o.append(e(x,y-4,w*.49,w*.09,'#8a5530',.28))
        X,Y=x-w/2,y-h
        o.append(f'<image href="file://{R}/public/casa/obj/cochinito.webp" x="{X}" y="{Y}" width="{w}" height="{h}"/>' if n=='cochinito' else f'<g transform="translate({X} {Y})">{globals()[n](w,h)}</g>')
    # sin pandas, para meterla en la app (los pandas los pone CasaMapa)
    open(AQ+'/sala-app.svg','w').write((''.join(o)+'</svg>').replace(f'file://{R}/public',''))
    H=265;W=H*.647
    for l,s in (('a',-1),('b',1)):
        x=671+s*H*.246; o+=[e(x,724,W*.34,W*.08,'#8a5530',.3),f'<image href="file://{R}/public/jardin/panda-{l}.webp" x="{x-W/2}" y="{735-H}" width="{W}" height="{H}"/>']
    open(AQ+'/sala.svg','w').write(''.join(o)+'</svg>')
