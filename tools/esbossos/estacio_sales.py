# Les sales 2-7 de l'Estació (26/12), amb les peces del moll (estacio_moll.py). Sense personatges. El cel va a banda (@@CEL@@): és el mateix a totes.
# Els mobles (…_mobles) van a banda: les sales d'un personatge estan buides fins que hi arriba amb el seu equipatge (Marc, 26/12).
# Les portes les posa el joc (js/td/estacio.js): deixar lliure x < 185 i x > 1415, entre y 330 i 660.
from math import *
import random
from estacio_moll import *
import estacio_moll as M
r1=random.Random(11)
C=lambda a:cos(radians(a)); S=lambda a:sin(radians(a))
p=lambda d,c,ex="":f'<path d="{d}" fill="{c}" {ex}/>'
l=lambda d,c,w=4,ex="":f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="none" stroke-linecap="round" stroke-linejoin="round" {ex}/>'
R=lambda x,y,w,h,c,ex="":f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}" {ex}/>'
G=lambda x,y,s,ex="":f'<g transform="translate({x} {y}) {ex}">{s}</g>'
def terra(c="#6b5337",g=F2,llum=LL,vores=True):
    s=cinta(644,960,c)+cinta(644,652,B2)+cinta(644,647,B1)+cinta(684,688,g)+cinta(752,757,g)
    for k in range(-14,15): s+=l(f"M{800+k*120} {Y(800+k*120,654):.0f}L{800+k*190} 960",g,5)
    s+="".join(rebl([(800+(k+.5)*(120+q)+d,Y(800+(k+.5)*(120+q),yy)) for d in(-40-q*.3,40+q*.3)],3.2) for k in range(-9,9) for yy,q in((666,4),(740,24)))
    if vores: s+=cinta(700,734,F1)+cinta(706,728,llum,.55)+"".join(en(x,0,R(-3,700,6,34,F3)) for x in range(-30,1650,19))+cinta(699,703,B3)+cinta(731,735,B3)
    return s
def socol(c=I2,c2=I1): return cinta(556,646,F2)+cinta(550,566,B3)+cinta(550,555,B1)+cinta(576,594,c)+cinta(576,581,c2)+cinta(615,626,B2)+cinta(622,626,B3)+cinta(634,646,F1)
def sostre(): return cinta(-20,34,F3)+cinta(28,40,B3)+cinta(28,32,B1)+"".join(en(x,0,rebl([(0,14)],3)) for x in range(-20,1640,40))
def paret(forats,c=F2): return f'<path fill-rule="evenodd" d="M-40 -20H1640V700H-40Z{"".join(forats)}" fill="{c}"/>'
def pilar(x,y0=40,llum=LL): return en(x,0,R(-27,y0,54,606-y0+34,F3)+R(-27,y0,8,640-y0,F4)+R(-13,y0+14,26,590-y0,"#1c1830")+R(-9,y0+14,18,590-y0,llum,'opacity=".5"')+R(-5,y0+14,6,590-y0,"#fff",'opacity=".6"')+"".join(f'<circle class="bb" cx="{(-1)**k*3}" cy="{600-k*62}" r="{3+k%3}" fill="#fff" opacity=".6"/>' for k in range(int((560-y0)/62)))+"".join(R(-33,y,66,20,B3)+R(-33,y,66,6,B1)+rebl([(-26,y+13),(26,y+13)],2.8) for y in range(y0+10,610,118)))
def vora(d,dins=True): return l(d,I2,19)+l(d,I1,11)+(l(d,B2,3.5) if dins else "")
arc=lambda x,w,t,b:f"M{x-w} {b}V{t+w}A{w} {w} 0 0 1 {x+w} {t+w}V{b}Z"
hal=lambda x,y,r,c,o=.12:cx(x,y,r,c,f'opacity="{o}"')+cx(x,y,r*.66,c,f'opacity="{o*1.6:.2f}"')
def corona(rr,w,c,c2,n=0,tall=None): # un anell pla amb marques
    s=f'<circle r="{rr}" fill="none" stroke="{c2}" stroke-width="{w}"/><circle r="{rr+w*.22:.1f}" fill="none" stroke="{c}" stroke-width="{w*.42:.1f}"/>'
    return s+(f'<path d="{"".join(f"M{(rr-w*.4)*C(i*360/n):.1f} {(rr-w*.4)*S(i*360/n):.1f}L{(rr+w*.4)*C(i*360/n):.1f} {(rr+w*.4)*S(i*360/n):.1f}" for i in range(n))}" stroke="{F2}" stroke-width="3"/>' if n else "")

# ---------------------------------------------------------------- 2 · la sala de control: un astrolabi que seguix el planeta
def control():
    ab=[arc(300,74,150,540),arc(1300,74,150,540)]
    s="@@CEL@@"+paret(ab)+sostre()
    for a in ab: s+=vora(a)+l(a.replace("Z",""),F3,2)
    for x in(300,1300): s+=R(x-4,150,8,390,F4)+R(x-74,330,148,8,F4)+cx(x,334,13,B3)+cx(x,334,9,B1)
    # tubs i cables que ixen de la màquina cap a les parets
    for k,(y,c) in enumerate(((96,B2),(118,I2),(140,B3))): s+=cinta(y,y+14,c)+cinta(y,y+4,B1 if c!=I2 else I1)
    for x in range(60,1600,140): s+=en(x,0,R(-8,90,16,70,F3)+R(-8,90,5,70,F4))
    s+=pilar(420)+pilar(1180)
    # l'astrolabi: corones que giren a velocitats distintes, el planeta al centre i els set trossos
    s+=cx(800,336,262,F1)+G(800,336,cx(0,0,250,F3)+cx(0,0,238,"#120e22")+"".join(f'<circle r="{r}" fill="none" stroke="{LL}" stroke-width="1.5" opacity=".3"/>' for r in(80,118,156,194))
      +f'<g class="rd" style="--t:140s;--s:normal">{corona(224,22,B1,B2,72)}</g>'
      +f'<g class="rd" style="--t:90s;--s:reverse">{corona(176,13,I1,I2,36)}'+"".join(G(f"{176*C(a):.1f}",f"{176*S(a):.1f}",cx(0,0,11,B3)+cx(0,0,8,"#ffe27a")) for a in(20,150,255))+'</g>'
      +f'<g class="rd" style="--t:50s;--s:normal"><ellipse rx="140" ry="52" fill="none" stroke="{B2}" stroke-width="8"/><ellipse rx="140" ry="52" fill="none" stroke="{B1}" stroke-width="2.500"/>{cx(140,0,13,B3)}{cx(140,0,9,"#fff3c0")}</g>'
      +f'<g class="rd" style="--t:36s;--s:reverse"><ellipse rx="46" ry="126" fill="none" stroke="{LL}" stroke-width="5" opacity=".9"/>{cx(0,-126,8,LC)}</g>'
      +cx(0,0,66,LC,'opacity=".14" class="bat"')+cx(0,0,50,"#e2f1fa",'style="fill:var(--gb,#e2f1fa)"')+p("M-49 -8Q-20 -30 4 -14T49 -10Q44 20 10 16T-49 -8Z","#a6cbe2",'style="fill:var(--gc,#a6cbe2)"')+p("M-30 30Q-6 18 18 32Q4 48 -12 48Z","#94bcd6",'style="fill:var(--ge,#94bcd6)"')
      +p("M0 -262L-15 -232H15Z","#d8503a")+"".join(rebl([(256*C(a),256*S(a))],5) for a in range(0,360,30)))
    # quadres de comandament a banda i banda: manòmetres i pantalles
    for x,sg in((520,-1),(1080,1)):
        s+=R(x-46,132,92,410,F3,'rx="6"')+R(x-46,132,92,7,F4)+mano(x,184,33,(210,320)[sg>0])+mano(x,262,24,(290,200)[sg>0])
        s+=R(x-36,300,72,56,"#0d1a33",'rx="4"')+l(f"M{x-32} 330q8 -22 16 0t16 0t16 0t16 0",LC,3,'class="pk"')+R(x-36,366,72,56,"#0d1a33",'rx="4"')+"".join(R(x-30+i*13,412-h,8,h,(LL,"#ffcf5a")[i%2]) for i,h in enumerate((18,32,24,40,12)))
        s+="".join(cx(x-27+i*18,444+j*20,5.5,("#7dffb0","#ffcf5a","#d8503a",LC)[(i+j*3)%4],'class="pk"' if (i+j)%3==0 else "") for i in range(4) for j in range(2))+rebl([(x-39,140),(x+39,140),(x-39,534),(x+39,534)],3)+R(x-30,484,60,42,F2,'rx="3"')+"".join(l(f"M{x-20+i*13} 516V{498-(i%2)*6}",I2,5)+cx(x-20+i*13,494-(i%2)*6,5.5,B1) for i in range(4))
    s+=socol()+terra(llum="#7fb8ff")
    # la consola corba, davant, amb palanques i un tauler il·luminat
    s+='<ellipse cx="800" cy="716" rx="330" ry="22" fill="#000" opacity=".3"/>'+p("M490 712L520 604Q800 566 1080 604L1110 712Q800 676 490 712Z",F3)+p("M490 712L494 698Q800 662 1106 698L1110 712Q800 676 490 712Z",B3)+p("M506 604L540 552Q800 520 1060 552L1094 604Q800 566 506 604Z",I2)+p("M536 558L540 552Q800 520 1060 552L1064 558Q800 526 536 558Z",I1)+p("M506 604L509 599Q800 561 1091 599L1094 604Q800 566 506 604Z",B2)
    s+=p("M700 577L712 539Q800 530 888 539L900 577Q800 562 700 577Z","#0d1a33")+"".join(f'<ellipse cx="800" cy="553" rx="{r}" ry="{r*.2:.0f}" fill="none" stroke="{LC}" stroke-width="2.500" class="pk"/>' for r in(26,48,70))
    for i,x in enumerate((560,592,624,656,944,976,1008,1040)): y=573+((x-800)/280)**2*17; s+=R(x-5,y-8,10,15,F1,'rx="3"')+l(f"M{x} {y}l{(-6,5,-3,7)[i%4]} -{30+i%3*6}",I3,5)+cx(x+(-6,5,-3,7)[i%4],y-32-i%3*6,7,("#d8503a",B1)[i%2])
    s+="".join(R(540+i*52,628+((540+i*52-800)/280)**2*14,30,38,F2,'rx="4"')+R(545+i*52,634+((540+i*52-800)/280)**2*14,20,5,("#7dffb0","#ffcf5a",LL)[i%3]) for i in range(11))
    return s

# ---------------------------------------------------------------- 3 · el mirador: quasi tot és vidre
def mirador():
    d="M196 602V380C196 190 470 78 800 78S1404 190 1404 380V602Z"
    s="@@CEL@@"+paret([d],"#241d2c")+sostre().replace(F3,"#3a3146")
    # reflexos del vidre i nervis que s'obrin com un ventall
    s+=p("M300 560L520 130L600 110L392 560Z","#fff",'opacity=".05"')+p("M430 560L640 104L668 100L470 560Z","#fff",'opacity=".05"')
    for x0,x1,y1 in((470,380,166),(640,590,100),(800,800,78),(960,1010,100),(1130,1220,166)): s+=l(f"M{x0} 602Q{(x0*.65+x1*.35):.0f} 300 {x1} {y1}",B3,13)+l(f"M{x0} 602Q{(x0*.65+x1*.35):.0f} 300 {x1} {y1}",B1,3.5)
    for y,b in((232,60),(414,34)): s+=l(f"M{214 if y>300 else 268} {y+b*.55:.0f}Q800 {y-b} {1386 if y>300 else 1332} {y+b*.55:.0f}",B3,9)+l(f"M{214 if y>300 else 268} {y+b*.55:.0f}Q800 {y-b} {1386 if y>300 else 1332} {y+b*.55:.0f}",B1,2.500)
    s+=l(d,B3,34)+l(d,B2,24)+l(d,B1,5)+l(d,F2,2)
    s+="".join(rebl([(196,y) for y in range(400,600,38)]+[(1404,y) for y in range(400,600,38)],4.500))
    # la clau de l'arc: una roda amb una llum freda
    s+=G(800,84,roda(16,8,4,(B2,B3,B1),0,40)+cx(0,0,20,F1)+cx(0,0,14,LC,'class="pk"'))
    s+=terra("#4a4054","#241d2c",LC)
    # barana corba amb la llum del planeta
    s+=l("M150 610Q800 540 1450 610",F1,16)+l("M150 604Q800 534 1450 604",B2,13)+l("M150 600Q800 530 1450 600",B1,4)+l("M160 650Q800 588 1440 650",B3,7)
    for x in range(200,1420,86): y=604-70*(1-((x-800)/650)**2)*.5; s+=R(x-5,y,10,56+(y-570)*.35,B3)+R(x-5,y,4,56+(y-570)*.35,B1)+cx(x,y-2,9,B2)+cx(x-2,y-4,3.500,"#fff3c8")
    return s
def mirador_mobles():
    # banc corb, a l'esquerra
    s='<ellipse cx="452" cy="806" rx="196" ry="20" fill="#000" opacity=".3"/>'+p("M262 760Q452 700 642 760L634 806Q452 752 270 806Z","#5a2f48")+p("M262 760Q452 700 642 760L640 772Q452 714 264 772Z","#8a4a6a")+p("M256 700Q452 634 648 700L642 762Q452 700 262 762Z","#7a3f5c")+p("M256 700Q452 634 648 700L647 712Q452 648 257 712Z","#a8607f")+"".join(l(f"M{x} {700-(1-((x-452)/196)**2)*30:.0f}V{750-(1-((x-452)/196)**2)*28:.0f}","#5a2f48",4) for x in(324,388,452,516,580))+l("M256 700Q452 634 648 700",B2,7)+"".join(R(x-6,790,12,28,B3) for x in(290,614))
    # el telescopi gran, vist de darrere: mira cap a fora, pel finestral
    s+='<ellipse cx="1130" cy="822" rx="150" ry="20" fill="#000" opacity=".32"/>'+p("M1042 816L1084 706H1176L1218 816Q1130 836 1042 816Z",F3)+p("M1042 816L1084 706H1102L1072 820Z",F4)+p("M1030 812Q1130 836 1230 812V824Q1130 850 1030 824Z",B3)
    tub=f'<ellipse cy="-232" rx="66" ry="19" fill="{B4}"/>'+p("M-36 56L-54 -226H54L36 56Z",I2)+p("M-36 56L-54 -226H-22L-14 56Z",I1)+p("M-66 -236V-206Q0 -184 66 -206V-236Q0 -214 -66 -236Z",B2)+p("M-66 -236V-227Q0 -205 66 -227V-236Q0 -214 -66 -236Z",B1)+p("M-48 -120Q0 -106 48 -120L46 -92Q0 -78 -46 -92Z",B2)+p("M-48 -120Q0 -106 48 -120L47 -112Q0 -98 -47 -112Z",B1)+p("M-40 -6Q0 6 40 -6L38 14Q0 26 -38 14Z",B3)
    tub+=p("M56 -10L50 -118H70L70 -10Z",F3)+cx(63,-4,11,B2)+cx(63,-4,6,F1)+f'<ellipse cx="60" cy="-119" rx="12" ry="4" fill="{B1}"/>'+cx(0,70,36,B3)+cx(0,70,28,B2)+cx(-3,67,20,B1)+cx(0,70,17,F1)+cx(0,70,11,LC,'class="pk"')
    s+=p("M1062 742V632Q1062 606 1080 606H1092V742Z",F4)+p("M1168 742V606H1180Q1198 606 1198 632V742Z",F3)+G(1130,652,f'<g transform="rotate(-12)">{tub}</g>')+G(1064,650,roda(12,6,4,(B2,B3,B1),0,40))+G(1196,650,roda(16,6,4,(B2,B3,B1),0,40,-1))+mano(1130,790,20,250)
    return s

# ---------------------------------------------------------------- 4 · comunicacions: l'antena fora i les veus dels planetes
def comunicacions():
    d="M430 510V250Q430 130 560 130H1040Q1170 130 1170 250V510Z"
    fora=G(800,470,p("M-46 60L-20 -60H20L46 60Z",F3)+p("M-46 60L-20 -60H-8L-28 60Z",F4)+R(-60,46,120,16,B3)+f'<g class="bal" style="--g:9deg"><g transform="translate(0 -86) rotate(-24)">'
      +"".join(f'<circle class="ona" style="--i:{i}" r="92" fill="none" stroke="{LC}" stroke-width="5"/>' for i in range(3)).join(('<g transform="translate(0 -140)">',"</g>"))
      +p("M-176 -66Q0 118 176 -66Q0 -24 -176 -66Z",I2)+f'<ellipse cy="-66" rx="176" ry="34" fill="{I3}"/><ellipse cy="-66" rx="162" ry="28" fill="#c9bc9e"/>'+"".join(l(f"M0 -44L{x} {-66+y}",I3,3) for x,y in((-150,-8),(-90,18),(0,27),(90,18),(150,-8),(-70,-25),(70,-25)))
      +l("M-118 -52L0 -136M118 -52L0 -136M0 -40V-136",B2,6)+cx(0,-140,17,B3)+cx(0,-140,12,"#ff7a5a",'class="pk"')+'</g></g>')
    s="@@CEL@@"+fora+paret([d],"#33221f")+sostre()
    s+=vora(d)+R(796,130,8,40,F4)
    # una fila de rodetes damunt de la finestra
    s+=cinta(52,112,F1)+tren(((-40,82),[(8,10),(12,-10)]*17),6,(B2,B3,B1))+cinta(108,118,B3)+cinta(108,111,B1)
    # quatre estacions, una per planeta: trompa, llum i ona pròpia
    for x,y,c,k in((300,140,"#7dd86a",0),(300,350,"#4ab8ff",1),(1300,140,"#ff6ad0",2),(1300,350,"#9af0ff",3)):
        f=1 if x<800 else -1
        s+=R(x-96,y,192,192,F3,'rx="12"')+R(x-96,y,192,9,F4,'rx="4"')+R(x-88,y+8,176,176,"#44302a",'rx="8"')+rebl([(x-84,y+12),(x+84,y+12),(x-84,y+180),(x+84,y+180)],3.500)
        t=p("M-10 -9L34 -40Q62 -54 66 -58V58Q62 54 34 40L-10 9Z",B2)+p("M-10 -9L34 -40Q62 -54 66 -58V-20L-10 -2Z",B1)+f'<ellipse cx="66" rx="17" ry="58" fill="{B3}"/><ellipse cx="67" rx="12" ry="48" fill="{F1}"/><ellipse cx="68" rx="6" ry="26" fill="{c}" opacity=".5" class="pk"/>'+R(-26,-13,20,26,F4,'rx="4"')
        s+=G(x-34*f,y+72,t,f"scale({f} 1)")+cx(x-62*f,y+34,12,F1)+cx(x-62*f,y+34,8.500,c,'class="pk"')+hal(x-62*f,y+34,26,c)
        s+=R(x-76,y+134,152,40,"#0d1420",'rx="5"')+f'<clipPath id="mlc4{k}"><rect x="{x-74}" y="{y+136}" width="148" height="36"/></clipPath><g clip-path="url(#mlc4{k})"><g class="mou" style="--x:-{(40,64,24,80)[k]}px;--t:{(1.8,3.2,1,4.200)[k]}s">'+l(f"M{x-76} {y+154}"+"".join(f"q{q/4} -{h} {q/2} 0t{q/2} 0" for q,h in [((40,64,24,80)[k],(22,14,26,10)[k])]*int(260/(40,64,24,80)[k]+2)),c,3.500)+"</g></g>"
    s+=pilar(424,120,"#ffb07a")+pilar(1176,120,"#ffb07a")+socol()+terra("#63463a",F2,"#ffb07a")
    # la centraleta: clavilles i cables de colors
    s+='<ellipse cx="800" cy="742" rx="300" ry="20" fill="#000" opacity=".3"/>'+R(530,520,540,214,F3,'rx="10"')+R(530,520,540,10,F4,'rx="5"')+R(546,538,508,112,"#241a18",'rx="6"')
    for j in range(3):
        for i in range(16): s+=cx(572+i*30.4,560+j*32,8,B3)+cx(572+i*30.4,560+j*32,4.500,F1)
    for a,b,c,j0,j1 in((1,5,"#7dd86a",0,1),(3,10,"#4ab8ff",1,2),(8,14,"#ff6ad0",0,2),(6,12,"#9af0ff",2,0),(0,8,B1,2,1)):
        xa,xb,ya,yb=572+a*30.4,572+b*30.4,560+j0*32,560+j1*32; s+=l(f"M{xa:.0f} {ya}C{xa:.0f} {max(ya,yb)+78} {xb:.0f} {max(ya,yb)+78} {xb:.0f} {yb}",c,6)+cx(f"{xa:.0f}",ya,8,I1)+cx(f"{xb:.0f}",yb,8,I1)
    s+=p("M506 662H1094L1112 700H488Z",I2)+p("M506 662H1094L1097 669H503Z",I1)+p("M488 700H1112V712H488Z",B2)+R(520,712,24,74,B3)+R(1056,712,24,74,B3)
    s+="".join(cx(610+i*26,683,7,("#7dffb0","#ffcf5a","#d8503a")[i%3],'class="pk"' if i%2 else "") for i in range(5))+R(760,672,90,20,F1,'rx="4"')+l("M770 682H838",LC,3,'class="pk"')+G(960,680,R(-34,2,68,10,F3,'rx="4"')+R(-6,-10,12,14,B2)+l("M-26 -10L22 -14",B1,7)+cx(26,-15,9,"#d8503a"))
    # uns auriculars, penjats
    s+=G(1040,640,l("M-26 40Q-26 0 0 0T26 40",F1,9)+R(-36,34,20,32,"#d8503a",'rx="8"')+R(16,34,20,32,"#d8503a",'rx="8"'))
    return s

# ---------------------------------------------------------------- 5 · mig taller, mig hivernacle
def planta(x,y,k,h,q):
    v=("#4f9a4a","#6fbf5a","#3f8050","#8fd070"); s=""
    if k==0: s+="".join(p(f"M0 0Q{a*h*.5:.0f} {-h*.7:.0f} {a*h:.0f} {-h*(1-abs(a)*.35):.0f}Q{a*h*.2:.0f} {-h*.45:.0f} 0 0Z",v[i%4]) for i,a in enumerate((-.7,.7,-.4,.45,-.12,.15)))
    elif k==1: s+=l(f"M0 0Q-6 {-h*.5:.0f} 2 {-h}",v[2],5)+"".join(f'<ellipse transform="translate({(-1)**i*13} {-h*(.2+.16*i):.0f}) rotate({(-1)**i*-28})" rx="17" ry="8" fill="{v[i%4]}"/>' for i in range(5))+cx(2,-h,9,("#ff9ad0","#ffe27a","#c98aff")[q%3])+cx(2,-h,4,"#fff")
    elif k==2: s+="".join(cx(a*h*.42,-h*b,h*.27,v[i%4]) for i,(a,b) in enumerate(((-.6,.35),(.6,.38),(0,.3),(-.3,.68),(.34,.7),(0,.9))))+"".join(cx(a*h*.42,-h*b,5,"#ff7a5a") for a,b in((-.5,.5),(.3,.4),(.1,.85),(-.2,.75),(.55,.65)))
    else: s+="".join(l(f"M0 0Q{a*.4:.0f} {-h*.8:.0f} {a} {-h*.55:.0f}",v[i%4],7) for i,a in enumerate((-44,44,-26,28,-8,10)))
    return G(x,y,f'<g class="bal" style="--g:{1.5+q%3}deg;--t:{4+q%4}s">{s}</g>')
test=lambda x,y,w,h,c="#b5603a":p(f"M{x-w/2} {y-h}H{x+w/2}L{x+w*.38:.0f} {y}H{x-w*.38:.0f}Z",c)+R(x-w/2-3,y-h-3,w+6,9,"#d07a4c",'rx="3"')
def taller():
    d="M846 556V190L1120 84L1394 190V556Z"
    s="@@CEL@@"+paret([d],"#3a2a22")+sostre()
    # panells de ferro a la mitat del taller i, al sostre, els ganxos on es penja el carril
    s+="".join(R(x,120,166,400,"#443228",'rx="5"')+R(x,120,166,7,"#5a4230",'rx="3"')+rebl([(x+12,134),(x+154,134),(x+12,508),(x+154,508)],3.500)+l(f"M{x+22} 320H{x+144}","#33251d",4) for x in(200,384,568))
    # --- dreta: l'hivernacle
    for x in(983,1120,1257): s+=l(f"M{x} 556V{190-(1-abs(x-1120)/274)*106:.0f}",B3,9)+l(f"M{x-1} 556V{190-(1-abs(x-1120)/274)*106:.0f}",B1,2.500)
    for y in(210,330,440): s+=l(f"M846 {y}H1394",B3,7)+l(f"M846 {y-1}H1394",B1,2)
    s+=p("M866 540L1000 150L1040 134L920 540Z","#fff",'opacity=".06"')+l(d,I2,19)+l(d,I1,11)+l(d,B2,3.500)+cx(1120,84,17,B3)+cx(1120,84,11,B1)
    s+=pilar(780,40,"#8fe06a")+socol()+terra("#5f4a34",F2,"#9fe07a")
    return s
def taller_mobles():
    s=''
    # --- esquerra: la fornal, el tauler de ferramentes i els braços
    s+=R(196,120,520,250,F3,'rx="6"')+R(206,130,500,230,"#5a4230",'rx="4"')+"".join(cx(x,y,2.500,F2) for x in range(222,700,24) for y in range(144,356,24))
    s+=G(258,176,l("M0 0V94",I3,11)+p("M-26 -16H20Q34 -16 34 2H-26Z",F4)+p("M-26 -16H20Q34 -16 34 -9H-26Z",I3))+G(336,170,l("M0 26V112",B2,12)+p("M-17 0A20 20 0 1 0 17 0L12 14H-12Z",I2,'transform="translate(0 6)"')+cx(0,102,5,F2))+G(404,166,l("M-12 0L14 112M12 0L-14 112","#8a94a4",9)+l("M-8 62L-14 112M8 62L14 112","#d8503a",13)+cx(0,54,7,F2))
    s+=G(494,216,roda(14,7,4,(B2,B3,B1),0,26))+G(494+77,216+0,roda(8,7,3,(I2,I3,B1),pi/8,26,-1))+G(646,176,R(-32,0,64,116,F2,'rx="4"')+"".join(R(-25+i*17,10,11,60+i*9,(I2,B2,"#d8503a")[i],'rx="2"') for i in range(3)))
    s+=R(196,392,150,164,F2,'rx="8"')+p("M214 548V470A57 57 0 0 1 328 470V548Z",F1)+p("M224 548V474A47 47 0 0 1 318 474V548Z","#d8502a",'class="pk"')+G(271,548,'<g class="bal" style="--g:3deg;--t:.7s">'+p("M-35 0Q-31 -48 -13 -36Q-9 -76 9 -52Q27 -64 33 0Z","#ffb03a")+"</g>")+p("M254 548Q260 522 271 528Q282 518 290 548Z","#fff3b0")+hal(271,510,96,"#ff9a3a",.1)
    s+=R(180,52,640,20,B3)+R(180,52,640,6,B1)+"".join(R(x,46,10,34,F3) for x in range(200,820,60))
    def brac(x,g,t,c):
        return G(x,78,R(-28,-12,56,26,F4,'rx="5"')+cx(0,14,17,B3)+f'<g class="bal" style="--g:{g}deg;--t:{t}s"><g transform="rotate({g*1.2})">'+R(-11,10,22,150,c,'rx="8"')+R(-11,10,8,150,I1,'rx="4"')+cx(0,164,19,B3)+cx(0,164,11,B1)+f'<g transform="translate(0 164) rotate({-g*5})">'+R(-9,8,18,112,c,'rx="7"')+cx(0,124,14,B3)+l("M-4 130Q-26 146 -16 170M4 130Q26 146 16 170",I3,8)+"</g></g></g>")
    s+=brac(430,7,5,I2)+brac(610,-8,6.500,I2)
    s+=l("M870 246H1370",F4,9)+"".join(cx(x,246,8,B2)+l(f"M{x} 254V272","#7fd8ff",3,f'class="pk" style="animation-delay:-{i*.5}s"') for i,x in enumerate(range(900,1360,70)))
    for i,x in enumerate((920,1052,1188,1320)): h=(60,96,74,52)[i]; s+=l(f"M{x} 250V{250+h}",F2,3)+G(0,0,"")+"".join(planta(x+a,250+h+6,3,(66,84)[i%2],i+j) for j,a in enumerate((-8,10)))+test(x,250+h+34,54,34,"#8a5a7a")
    # el banc de treball
    s+='<ellipse cx="450" cy="752" rx="280" ry="18" fill="#000" opacity=".3"/>'+R(196,600,508,24,"#9a6a3a",'rx="4"')+R(196,600,508,8,"#c08a50",'rx="4"')+R(214,624,472,16,"#6a4526")+"".join(R(x,640,26,108,"#7a5230")+R(x,640,9,108,"#9a6a3a") for x in(222,654))+R(270,646,170,80,F3,'rx="5"')+R(280,656,150,28,F2)+R(280,690,150,28,F2)+R(340,666,30,7,B1)+R(340,700,30,7,B1)
    s+=G(268,600,R(-34,-14,68,14,F3)+R(-26,-44,18,32,F4)+R(12,-44,18,32,F4)+l("M30 -28H62",I3,7)+l("M62 -42V-14",I3,6))+G(398,570,roda(11,6,3,(B2,B3,B1),0,18))+G(398+57,570+3,roda(8,6,3,(I2,I3,B1),pi/8+.05,18,-1))
    s+=G(560,600,R(-52,-62,104,62,"#2b4a5a",'rx="6"')+R(-44,-54,88,46,"#0d2a3a",'rx="4"')+l("M-34 -20L-14 -40L2 -28L18 -44L34 -22",LC,3.500,'class="pk"'))+G(656,600,R(-18,-34,36,34,"#d8503a",'rx="5"')+R(-18,-34,36,8,"#ff8a6a",'rx="4"')+l("M-6 -34V-52M6 -34V-46M0 -34V-58",I2,4))
    # les taules de cultiu
    for y,x0,x1,k0 in((560,872,1372,0),(640,850,1396,2)):
        for i in range(9 if y<600 else 7): xx=x0+30+i*(x1-x0-60)/(8 if y<600 else 6); s+=planta(f"{xx:.0f}",y-18,(i*2+k0)%4 if (i+k0)%4!=3 else 1,(54,72,48,64)[(i+k0)%4]*(1 if y<600 else 1.25),i+k0)
        s+=R(x0,y-22,x1-x0,36 if y<600 else 48,"#7a5230",'rx="5"')+R(x0,y-22,x1-x0,9,"#a8764a",'rx="4"')+R(x0+8,y-24,x1-x0-16,7,"#3a2418",'rx="3"')+"".join(R(x,y-10,5,20,B2) for x in range(x0+40,x1-20,96))
    s+="".join(R(x,688,18,70,B3)+R(x,688,6,70,B1) for x in(874,1112,1352))+G(1010,770,p("M-34 0L-28 -44H28L34 0Z","#4a94b8")+p("M-34 0L-28 -44H-14L-18 0Z","#7fc4e0")+l("M26 -34L62 -62M62 -72L74 -56","#4a94b8",8)+l("M-28 -36Q-60 -30 -30 -8","#4a94b8",7))
    return s

# ---------------------------------------------------------------- 6 · la galeria dels espills: plegats, passant-se un raig de llum
def espills():
    V1,V2,V3="#1d1730","#2c2348","#40336a"
    s=R(-40,-20,1680,730,V1)+cinta(-20,96,V2)+cinta(88,98,B3)+cinta(88,91,B1)
    # finestretes altes per on es veu el cel
    s="@@CEL@@"+paret([f"M{x-52} 236V168L{x} 122L{x+52} 168V236Z" for x in range(200,1500,240)],V1)+cinta(-20,60,V2)+cinta(54,64,B3)+cinta(54,57,B1)
    for x in range(200,1500,240): s+=l(f"M{x-52} 236V168L{x} 122L{x+52} 168V236Z",B3,11)+l(f"M{x-52} 236V168L{x} 122L{x+52} 168V236Z",B1,3.500)
    for x in range(80,1600,240): s+=en(x,0,R(-16,60,32,586,V2)+R(-16,60,9,586,V3)+R(-22,250,44,14,B3)+R(-22,250,44,5,B1)+R(-22,540,44,14,B3)+R(-22,540,44,5,B1))
    defs='<linearGradient id="ml6a" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e8f4ff"/><stop offset=".35" stop-color="#9fb8e8"/><stop offset=".62" stop-color="#6a78c0"/><stop offset="1" stop-color="#cfe4ff"/></linearGradient><linearGradient id="ml6b" x1="1" y1="0" x2="0" y2="1"><stop stop-color="#fff3d0"/><stop offset=".4" stop-color="#c9a8e8"/><stop offset="1" stop-color="#7a86d0"/></linearGradient>'
    s+=defs
    E=[(330,470,-13),(565,430,10),(800,405,0),(1035,430,-10),(1270,470,13)]
    # els raigs, de l'un a l'altre, per darrere
    for i,(x,y,g) in enumerate(E):
        h=(300,330,360,330,300)[i]; w=(84,92,100,92,84)[i]; dd=f"M0 {-h/2}L{w} {-h*.26:.0f}V{h*.26:.0f}L0 {h/2}L{-w} {h*.26:.0f}V{-h*.26:.0f}Z"
        id=f"ml6c{i}"
        refl=p(f"M{-w} {h*.12:.0f}Q{-w*.3:.0f} {h*.02:.0f} 0 {h*.1:.0f}T{w} {h*.06:.0f}V{h/2}H{-w}Z","#3dffa8",'opacity=".25"')+p(f"M{-w} {h*.2:.0f}Q0 {h*.1:.0f} {w} {h*.2:.0f}V{h/2}H{-w}Z","#e2f1fa",'opacity=".45"')
        s+=G(x,y+h/2+26,p(f"M{-w*.7:.0f} 40L-14 -30H14L{w*.7:.0f} 40Z",F3)+R(-w*.8,34,w*1.6,14,B3,'rx="5"')+R(-w*.8,34,w*1.6,5,B1,'rx="3"')+roda(14,5.500,4,(B2,B3,B1),0,(40,34,46,34,40)[i],(1,-1)[i%2]))
        s+=G(x,y,f'<g class="bal" style="--g:{(2.500,2,1.500,2,2.500)[i]}deg;--t:{(7,8,9,8,7)[i]}s"><g transform="rotate({g})">'+p(dd,F1,'transform="translate(7 9)" opacity=".5"')+p(dd,f"url(#ml6{'ab'[i%2]})")+f'<clipPath id="{id}"><path d="{dd}"/></clipPath><g clip-path="url(#{id})">{refl}<g class="lli" style="--i:{i}">'+p(f"M{-w*2.6:.0f} {h*.6:.0f}L{-w*1.5:.0f} {-h*.6:.0f}H{-w*1.1:.0f}L{-w*2.2:.0f} {h*.6:.0f}Z","#fff",'opacity=".5"')+"</g></g>"
           +l(f"M0 {-h/2}V{h/2}M{-w} {-h*.26:.0f}L0 {-h*.08:.0f}L{w} {-h*.26:.0f}M{-w} {h*.26:.0f}L0 {h*.08:.0f}L{w} {h*.26:.0f}","#fff",2,'opacity=".45"')+l(dd,B3,15)+l(dd,B1,5)+"".join(cx(a,b,9,B3)+cx(a,b,5.500,B1) for a,b in((0,-h/2),(w,-h*.26),(w,h*.26),(0,h/2),(-w,h*.26),(-w,-h*.26)))+"</g></g>")
    pts=[(150,300)]+[(x,y+(-40,46,-30,46,-40)[i]) for i,(x,y,g) in enumerate(E)]+[(1450,300)]
    ruta="M"+"L".join(f"{a} {b}" for a,b in pts); s+=l(ruta,"#ffe9a8",22,'opacity=".16"')+l(ruta,"#ffe27a",8,'opacity=".6" class="pk"')+l(ruta,"#fffbe6",3)+"".join(hal(a,b,30,"#ffe27a",.2)+cx(a,b,7,"#fff") for a,b in pts[1:-1])
    s+=cinta(600,646,V2)+cinta(596,604,B3)+cinta(596,599,B1)+terra("#3a3160",V1,"#ffe27a",False)
    # el terra polit: els espills i el raig, del revés i apagats
    s+='<g opacity=".22">'+"".join(p(f"M{x-w} 690L{x} {690-24}L{x+w} 690L{x+w*1.15:.0f} 800L{x+w*.1:.0f} 850L{x-w*1.05:.0f} 800Z","#b8c8ff") for x,w in((300,80),(548,90),(800,100),(1052,90),(1300,80)))+l("M120 800L300 740L548 800L800 744L1052 800L1300 740L1480 800","#ffe27a",9)+"</g>"
    # al mig, un prisma damunt d'un peu
    s+='<ellipse cx="800" cy="806" rx="86" ry="14" fill="#000" opacity=".35"/>'+p("M744 802L772 732H828L856 802Q800 818 744 802Z",F3)+p("M744 802L772 732H784L766 806Z",F4)+R(760,724,80,12,B2,'rx="5"')+R(760,724,80,4,B1,'rx="2"')+G(800,676,'<g class="bat">'+p("M0 -48L34 8L0 40L-34 8Z","#e6dcff")+p("M0 -48L34 8L0 16Z","#b9a4ff")+p("M0 40L34 8L0 16Z","#8f7ae0")+p("M0 -48L-34 8L0 16Z","#fff")+"</g>")+hal(800,676,74,"#ffe27a",.12)
    return s

# ---------------------------------------------------------------- 7 · la sala del sol: tot or; el carril travessa la sala i el sol s'hi queda
def sol():
    ab=[arc(300,84,110,540),arc(1300,84,110,540)]
    O1,O2,O3="#7a4a16","#a8701f","#d8a23a"
    s="@@CEL@@"+paret(ab,O1)+'<radialGradient id="ml7a"><stop stop-color="#fff3c0"/><stop offset=".3" stop-color="#ffd25a" stop-opacity=".85"/><stop offset="1" stop-color="#ffb03a" stop-opacity="0"/></radialGradient>'
    # raigs incrustats a la paret, des del sol
    for i in range(36):
        a=i*10
        s+=p(f"M{800+250*C(a-1.8):.0f} {330+250*S(a-1.8):.0f}L{800+(900 if i%2 else 620)*C(a-1.6):.0f} {330+(900 if i%2 else 620)*S(a-1.6):.0f}L{800+(900 if i%2 else 620)*C(a+1.6):.0f} {330+(900 if i%2 else 620)*S(a+1.6):.0f}L{800+250*C(a+1.8):.0f} {330+250*S(a+1.8):.0f}Z",(O2,O3)[i%2],'opacity=".55"')
    s=s.replace("@@CEL@@","")+f'<clipPath id="ml7f"><path d="{ab[0]}{ab[1]}"/></clipPath><g clip-path="url(#ml7f)">@@CEL@@</g>'
    s+="".join(vora(a) for a in ab)
    for x in(300,1300): s+=R(x-4,110,8,430,B4)+R(x-84,320,168,8,B4)+cx(x,324,14,B3)+cx(x,324,9,B1)
    s+=sostre()+cinta(40,62,O2)+"".join(en(x,0,p("M-22 62L0 96L22 62Z",O3)+cx(0,70,5,"#fff3c0",'class="pk"')) for x in range(20,1620,64))
    s+=pilar(424,60,"#ffd97a")+pilar(1176,60,"#ffd97a")
    # el carril: entra per una paret, passa pel mig i ix per l'altra
    for y,c,w in((330,F3,34),(330,B3,28),(324,B1,6)): s+=l(f"M-40 {y+14}Q800 {y-14} 1640 {y+14}",c,w)
    s+=f'<g class="mou" style="--x:28px;--t:2.4s">'+"".join(R(x-6,346+((x-800)/840)**2*13-7,12,15,B2,'rx="2"') for x in range(-80,1680,28))+"</g>"
    # la cambra: corona dentada, anells en gir i el sol
    s+=cx(800,330,262,F2)+G(800,330,roda(54,9.200,1,(B2,B3,B2),0,60).replace(f'fill="{F1}"','fill="#2a1608"'))+cx(800,330,212,"#2a1608")+cx(800,330,204,"#5a2c0a")+cx(800,330,204,"url(#ml7a)")
    s+=G(800,330,f'<g class="rd" style="--t:44s;--s:normal">{corona(186,16,B1,B2,48)}</g>'+"".join(f'<g transform="rotate({a})"><g class="{c}" style="--t:{t}s;--s:{z}"><ellipse rx="{rx}" ry="{ry}" fill="none" stroke="{B3}" stroke-width="12"/><ellipse rx="{rx}" ry="{ry}" fill="none" stroke="{B1}" stroke-width="4"/>{cx(rx,0,11,B3)}{cx(rx,0,7,"#fff8e0")}</g></g>' for a,rx,ry,c,t,z in((0,168,64,"rd",30,"normal"),(60,156,58,"rd",38,"reverse"),(120,162,40,"rd",26,"normal")))
       +f'<g class="bat">{cx(0,0,118,"#ffd25a",chr(111)+"pacity=\".25\"")}{cx(0,0,96,"#ffd97a",chr(111)+"pacity=\".5\"")}</g><g class="rd" style="--t:70s;--s:normal">'+"".join(f'<path transform="rotate({i*30})" d="M-13 -76L0 -116L13 -76Z" fill="#ffb03a"/>' for i in range(12))+f'</g>{cx(0,0,76,"#ffc83f")}{cx(0,0,64,"#ffe07a")}{cx(-8,-9,44,"#fff3b8")}')
    s+=G(800,330,"".join(rebl([(250*C(a),250*S(a))],5) for a in range(0,360,20)))
    # espills recol·lectors als costats, com pètals que miren al sol
    for sg in(-1,1):
        for i,(dx,dy,g) in enumerate(((292,-150,-32),(322,0,0),(292,150,32))): s+=G(800+sg*dx,330+dy,f'<g transform="scale({sg} 1) rotate({g})">'+p("M-20 -58Q26 0 -20 58Q-2 0 -20 -58Z",B3)+p("M-20 -54Q14 0 -20 54Q-6 0 -20 -54Z","#fff3c8")+R(0,-7,30,14,B3)+"</g>")
    s+=socol("#f3d48a","#fff0c0")+terra("#8a5a22",O1,"#ffe27a")
    # la llum que cau a terra i la rosassa
    s+=p("M600 652H1000L1230 900H370Z","#ffe27a",'opacity=".16" class="pk"')+'<g transform="translate(800 800) scale(1 .3)">'+cx(0,0,270,B3)+cx(0,0,256,O1)+f'<g class="rd" style="--t:90s;--s:reverse">'+"".join(f'<path transform="rotate({i*360/14:.2f})" d="M-24 -110L0 -244L24 -110Z" fill="{(B2,"#fff0b8")[i%2]}"/>' for i in range(14))+"</g>"+cx(0,0,104,B2)+cx(0,0,88,O1)+cx(0,0,70,"#ffd97a")+"</g>"
    return s
# ---------------------------------------------------------------- peces que posa el joc: les portes entre sales i el tros que tanca el moll
def porta(oberta):
    a="M-62 656V414A62 62 0 0 1 62 414V656Z"; b="M-46 656V414A46 46 0 0 1 46 414V656Z"
    s=p("M-74 660V412A74 74 0 0 1 74 412V660Z",B3)+p(a,B2)+l("M-68 656V412A68 68 0 0 1 68 412V656",B1,4)+p(b,F1)
    if oberta: s+=p("M-34 656L-20 640V420A20 20 0 0 1 20 420V640L34 656Z","#ffcf6a",'opacity=".35"')+p("M-20 640V424A20 20 0 0 1 20 424V640Z","#ffe9a8",'opacity=".75" class="pk"')+p("M-46 656L-20 640H20L46 656Z",F4)+l("M-46 414L-20 424M46 414L20 424M-46 530L-20 530M46 530L20 530",F3,3)+l("M-8 516L8 532L-8 548",F2,6)
    else: s+=p("M-44 656V414A44 44 0 0 1 -2 370V656Z",F4)+p("M44 656V414A44 44 0 0 0 2 370V656Z",F3)+"".join(R(-44,y,88,9,B3) for y in(440,530,620))+rebl([(x,y) for x in(-34,-14,14,34) for y in(444.5,534.5,624.5)],3)+cx(0,488,17,B2)+cx(0,488,10,F1)
    return s+cx(0,345,13,F1)+cx(0,345,9,("#ff8a6a","#7dffb0")[oberta])+rebl([(x,y) for x in(-68,68) for y in(450,520,590)],3.5)
def tancat(): # quan l'anell es tanca, on hi havia la bastida hi ha paret i una porta
    s=R(-40,-20,300,700,F2)+cinta(30,176,F1)+tren(((-40,110),[(14,14),(10,-20),(12,10)]))+cinta(168,186,B3)+cinta(168,173,B1)+sostre()+socol()+terra()+pilar(188,186)
    return f'<clipPath id="ml1t"><rect x="-40" y="-20" width="258" height="940"/></clipPath><g clip-path="url(#ml1t)">{s}</g>'
SALES={"control":control,"mirador":mirador,"comunicacions":comunicacions,"taller":taller,"espills":espills,"sol":sol}
