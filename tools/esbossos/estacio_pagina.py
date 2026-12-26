import json,random
from math import *
J=json.load(open("cares.json"))
K=1/15000. # la corba, a penes
rnd=random.Random(4)
Y=lambda x,y:y+(x-800)**2*K/1.0*.5
def cinta(y0,y1,c,o=1,a=-40,b=1640):
    f=lambda y,r=0:(a,Y(a,y),(a+b)/2,2*Y((a+b)/2,y)-(Y(a,y)+Y(b,y))/2,b,Y(b,y))
    e=f(y0);d=f(y1);e2=2*Y((a+b)/2,y0)-(Y(a,y0)+Y(b,y0))/2;d2=2*Y((a+b)/2,y1)-(Y(a,y1)+Y(b,y1))/2
    return f'<path d="M{a} {Y(a,y0):.1f}Q{(a+b)/2} {e2:.1f} {b} {Y(b,y0):.1f}V{Y(b,y1):.1f}Q{(a+b)/2} {d2:.1f} {a} {Y(a,y1):.1f}Z" fill="{c}" opacity="{o}"/>'
def en(x,y,s): return f'<g transform="translate({x} {Y(x,y):.1f}) rotate({degrees((x-800)*K):.2f})">{s}</g>'
O1,O2,O3,O4,O5,O6="#ffdf8c","#e8b04a","#c08a30","#8a5e20","#54380f","#2a1b0c"; LL="#bfa8ff"; LC="#a8f0ff"
def moll():
    s='<rect width="1600" height="900" fill="#0c0a1c"/>'
    s+="".join(f'<circle cx="{rnd.uniform(0,1600):.0f}" cy="{rnd.uniform(40,560):.0f}" r="{rnd.choice((1,1.4,2,2.6))}" fill="#fff" opacity="{rnd.uniform(.3,.9):.2f}"/>' for _ in range(130))
    # la Glacera, davall
    G=lambda r:f'M-60 900V{560-r}Q800 {392-r} 1660 {560-r}V900Z'
    for r,o in((52,.06),(34,.1),(18,.16)): s+=f'<path d="{G(r)}" fill="#7fe8ff" opacity="{o}"/>'
    for k,(c,o) in enumerate((("#3dffa8",.32),("#7ff6e0",.24),("#a78bff",.24))):
        pts=[(x,560-168*.5*(1-((x-800)/860)**2)-14-k*20+13*sin(x*.012+k*2)) for x in range(-40,1660,40)]
        s+='<path d="M'+"L".join(f"{x} {y:.0f}" for x,y in pts)+"L"+"L".join(f"{x} {y-52-18*sin(x*.02+k):.0f}" for x,y in pts[::-1])+f'Z" fill="{c}" opacity="{o}"/>'
    s+=f'<path d="{G(0)}" fill="#c6e2f2"/><path d="{G(-12)}" fill="#e2f1fa"/>'
    for x,y,w,c in((150,552,170,"#b4d6ea"),(470,520,150,"#a6cbe2"),(760,506,190,"#b9d9ec"),(1090,524,170,"#a6cbe2"),(1400,550,160,"#b4d6ea")): s+=f'<path d="M{x-w} {y+18}Q{x-w*.3} {y-16} {x+w*.2} {y-4}T{x+w} {y+14}Q{x} {y+30} {x-w} {y+18}Z" fill="{c}"/>'
    # el sol menut al seu carril
    s+=f'<path d="M-40 352Q800 296 1640 352" stroke="{O3}" stroke-width="7" fill="none"/><path d="M-40 349Q800 293 1640 349" stroke="{O1}" stroke-width="2" fill="none"/>'+"".join(f'<circle cx="858" cy="324" r="{r}" fill="#ffc23f" opacity="{o}"/>' for r,o in((130,.08),(92,.14),(62,.26)))+'<circle cx="858" cy="324" r="38" fill="#ffd97a"/><circle cx="858" cy="324" r="26" fill="#fff8e0"/>'
    # la paret: un pla d'or amb els arcs retallats
    A=[-100,200,500,800,1100,1400,1700]; w=122; top=250; bot=556
    arcs="".join(f'M{x-w} {Y(x,bot):.0f}V{Y(x,top):.0f}C{x-w} {Y(x,top)-92:.0f} {x-w*.42} {Y(x,top)-150:.0f} {x} {Y(x,top)-182:.0f}C{x+w*.42} {Y(x,top)-150:.0f} {x+w} {Y(x,top)-92:.0f} {x+w} {Y(x,top):.0f}V{Y(x,bot):.0f}Z' for x in A)
    s+=f'<path fill-rule="evenodd" d="M-40 -20H1640V760H-40Z{arcs}" fill="{O4}"/>'
    s+="".join(f'<path d="{q}Z" fill="none" stroke="{O2}" stroke-width="17"/><path d="{q}Z" fill="none" stroke="{O1}" stroke-width="4"/>' for q in arcs.split("Z")[:-1])
    for x in A: # travessers fins i clau de l'arc
        s+=en(x,0,f'<path d="M-4 86V556H4V86Z" fill="{O3}"/><path d="M{-w} 330H{w}V339H{-w}Z" fill="{O3}"/><path d="M{-w} 330H{w}V333H{-w}Z" fill="{O1}"/><path d="M0 40L22 66L0 98L-22 66Z" fill="{O2}" stroke="{O5}" stroke-width="3"/><path d="M0 52L11 67L0 84L-11 67Z" fill="{LC}"/>')
    # carcanyols: línies incrustades
    for x in [a+150 for a in A[:-1]]:
        s+=en(x,0,f'<path d="M0 60V176M-46 78Q-8 96 0 176Q8 96 46 78M-72 44Q-20 52 0 60Q20 52 72 44" stroke="{O2}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cy="60" r="9" fill="{O1}"/>')
        # pilar alt, amb capitell i peu
        s+=en(x,0,f'<path d="M-21 214H21V568H-21Z" fill="{O3}"/><path d="M-21 214H-9V568H-21Z" fill="{O1}"/><path d="M9 214H21V568H9Z" fill="{O4}"/><path d="M-34 178H34L22 220H-22Z" fill="{O2}"/><path d="M-34 178H34V187H-34Z" fill="{O1}"/><path d="M-36 568H36L28 532H-28Z" fill="{O2}"/><path d="M-3 250H3V518H-3Z" fill="{LL}"/><path d="M-10 250H10V518H-10Z" fill="{LL}" opacity=".22"/>')
    # sostre: biga i llums penjats
    s+=cinta(-30,26,O5)+cinta(20,32,O2)+cinta(20,24,O1)
    for x in(350,650,950,1250): s+=en(x,0,f'<path d="M0 28V112" stroke="{O5}" stroke-width="4"/><circle cy="132" r="46" fill="{LC}" opacity=".1"/><circle cy="132" r="29" fill="{LC}" opacity=".2"/><circle cy="132" r="17" fill="#e8fcff"/><path d="M-22 126A22 22 0 0 1 22 126L16 112H-16Z" fill="{O2}"/><path d="M-20 140A22 22 0 0 0 20 140" stroke="{O2}" stroke-width="5" fill="none"/>')
    # sòcol
    s+=cinta(554,644,O4)+cinta(554,568,O2)+cinta(554,559,O1)+cinta(628,644,O5)
    for x in range(-60,1660,60): s+=en(x+30,0,f'<path d="M-23 580H23V618H-23Z" fill="{O5}" opacity=".55"/><path d="M-23 580H23V584H-23Z" fill="{O6}" opacity=".6"/><path d="M0 588l9 11l-9 11l-9 -11Z" fill="{O3}"/>')
    # terra de pedra daurada, amb la llum que entra
    s+=cinta(642,960,"#a47a3c")+cinta(642,650,O1)+cinta(684,689,O5,.6)+cinta(750,757,O5,.6)
    for k in range(-14,15): s+=f'<path d="M{800+k*120} {Y(800+k*120,650):.0f}L{800+k*190} 960" stroke="{O5}" stroke-width="5" opacity=".6"/>'
    for x in A: s+=f'<path d="M{x-w} {Y(x,650):.0f}H{x+w}L{800+(x+w-800)*1.5:.0f} 900H{800+(x-w-800)*1.5:.0f}Z" fill="#fff0c0" opacity=".13"/>'
    s+=cinta(714,722,LL)+cinta(706,730,LL,.2)
    # dreta: la porta cap a la nau
    s+=en(1330,500,f'<circle r="176" fill="{O5}"/><circle r="166" fill="{O2}"/><circle r="152" fill="{O4}"/><circle r="140" fill="{O3}"/>'+"".join(f'<path d="M0 0L{138*cos(k*2*pi/3-pi/2):.0f} {138*sin(k*2*pi/3-pi/2):.0f}" stroke="{O5}" stroke-width="7"/><circle cx="{88*cos(k*2*pi/3+pi/6):.0f}" cy="{88*sin(k*2*pi/3+pi/6):.0f}" r="27" fill="none" stroke="{O1}" stroke-width="6"/>' for k in range(3))+f'<circle r="38" fill="{O5}"/><circle r="29" fill="{LC}"/><circle cx="-8" cy="-9" r="9" fill="#fff"/>'+"".join(f'<circle cx="{159*cos(k*pi/6):.0f}" cy="{159*sin(k*pi/6):.0f}" r="6" fill="{O5}"/>' for k in range(12)))
    # esquerra: l'anell encara no està tancat
    s+='<path d="M-10 -10H182V910H-10Z" fill="#0c0a1c"/>'+"".join(f'<circle cx="{rnd.uniform(0,176):.0f}" cy="{rnd.uniform(20,880):.0f}" r="{rnd.choice((1,1.6,2.4))}" fill="#fff" opacity=".7"/>' for _ in range(34))
    s+=f'<g stroke="{LL}" stroke-width="4" fill="none" stroke-dasharray="15 12" opacity=".8"><path d="M0 {Y(0,30):.0f}H182M0 {Y(0,556):.0f}H182M0 {Y(0,644):.0f}H182M0 {Y(0,880):.0f}H182M52 {Y(50,30):.0f}V{Y(50,644):.0f}M52 250C52 160 96 100 182 68"/></g>'
    s+=f'<path d="M176 -10H206V910H176Z" fill="{O3}"/><path d="M176 -10H184V910H176Z" fill="{O1}"/><path d="M198 -10H206V910H198Z" fill="{O5}"/>'+"".join(f'<path d="M168 {y}H214V{y+26}H168Z" fill="{O2}"/><path d="M168 {y}H214V{y+6}H168Z" fill="{O1}"/>' for y in range(60,900,150))
    # taula del plànol i un telescopi xicotet
    s+=en(1085,662,f'<path d="M-12 -78H12V4H-12Z" fill="{O4}"/><path d="M-34 4H34V-8H-34Z" fill="{O2}"/><path d="M-70 -96L70 -96L82 -74H-82Z" fill="{O2}"/><path d="M-82 -74H82V-66H-82Z" fill="{O5}"/><ellipse cy="-128" rx="44" ry="15" fill="none" stroke="{LL}" stroke-width="4"/><circle cy="-128" r="15" fill="{LC}" opacity=".8"/><path d="M-30 -96L-44 -128M30 -96L44 -128" stroke="{LL}" stroke-width="2" opacity=".5"/>')
    s+=en(505,662,f'<path d="M0 -60L-34 4M0 -60L34 4M0 -60V4" stroke="{O5}" stroke-width="8" stroke-linecap="round"/><path d="M-62 -74L50 -122L62 -94L-50 -46Z" fill="{O2}"/><path d="M-62 -74L50 -122L54 -113L-58 -65Z" fill="{O1}"/><path d="M46 -128L64 -88L76 -93L58 -133Z" fill="{O4}"/><circle cy="-66" r="10" fill="{O5}"/>')
    return s
# ---- el plànol: l'anell i el planeta segons les peces (0..7)
def anell():
    c=500; P=lambda r,a:f"{c+r*cos(radians(a-90)):.1f} {c+r*sin(radians(a-90)):.1f}"
    seg=lambda r1,r2,a0,a1:f"M{P(r1,a0)}A{r1} {r1} 0 0 1 {P(r1,a1)}L{P(r2,a1)}A{r2} {r2} 0 0 0 {P(r2,a0)}Z"
    s='<defs><clipPath id="pl"><circle cx="500" cy="500" r="222"/></clipPath></defs>'
    s+='<g class="nit"><circle cx="500" cy="500" r="246" fill="#7fe8ff" opacity=".10"/><circle cx="500" cy="500" r="234" fill="#7fe8ff" opacity=".16"/></g><circle cx="500" cy="500" r="222" fill="#dbeaf5"/><g clip-path="url(#pl)">'
    blob=lambda x,y,rx,ry,col,k=0:f'<path d="M{x-rx} {y}C{x-rx} {y-ry*1.2} {x-rx*.2} {y-ry} {x+rx*.1} {y-ry*.9}S{x+rx*1.1} {y-ry*.5} {x+rx} {y+ry*.1}S{x+rx*.3} {y+ry} {x-rx*.1} {y+ry*.9}S{x-rx} {y+ry*.7} {x-rx} {y}Z" fill="{col}"/>'
    s+=blob(400,420,110,60,"#c4dbeb")+blob(610,560,120,70,"#c4dbeb")+blob(470,640,90,40,"#cfe2ef")
    s+='<g class="f f1"><circle cx="520" cy="470" r="70" fill="#fff6cf"/></g>'
    s+='<g class="f f2">'+blob(520,470,96,60,"#8a7660")+blob(380,590,60,34,"#8a7660")+'</g>'
    s+='<g class="f f3">'+blob(520,474,58,32,"#3fb4d8")+'</g>'
    s+='<g class="f f4"><path d="M562 488C620 510 600 560 650 580S690 640 740 640M470 480C420 500 440 560 390 590S330 660 280 660" stroke="#3fb4d8" stroke-width="15" fill="none" stroke-linecap="round"/></g>'
    s+='<g class="f f5">'+blob(430,430,120,66,"#6fae55")+blob(620,560,100,60,"#7dbb5e")+blob(390,620,90,50,"#6fae55")+blob(520,474,58,32,"#3fb4d8")+'<path d="M562 488C620 510 600 560 650 580S690 640 740 640M470 480C420 500 440 560 390 590S330 660 280 660" stroke="#3fb4d8" stroke-width="15" fill="none" stroke-linecap="round"/></g>'
    r=random.Random(3); s+='<g class="f f6">'+"".join(f'<circle cx="{r.uniform(330,690):.0f}" cy="{r.uniform(370,660):.0f}" r="{r.choice((4,5,7))}" fill="{r.choice(("#ff9ad0","#ffe27a","#fff","#c98aff"))}"/>' for _ in range(34))+'</g>'
    s+='<g class="f f7">'+blob(480,390,170,80,"#5fa84c")+blob(600,560,150,100,"#76b858")+blob(400,610,140,80,"#5fa84c")+blob(520,474,74,40,"#2fa4d0")+'<path d="M580 492C630 510 610 560 660 580S700 640 750 640M460 480C410 500 430 560 380 590S320 660 270 660" stroke="#2fa4d0" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M330 300Q500 230 670 300Q600 330 560 306T450 318T330 300Z" fill="#fff"/><path d="M380 712Q500 680 620 712V760H380Z" fill="#fff"/>'+"".join(f'<circle cx="{r.uniform(330,690):.0f}" cy="{r.uniform(350,650):.0f}" r="{r.choice((4,5,7))}" fill="{r.choice(("#ff9ad0","#ffe27a","#fff","#c98aff"))}"/>' for _ in range(40))+'</g>'
    s+='<g class="ombra"><path d="M500 278A222 222 0 0 0 500 722A300 300 0 0 1 500 278Z" fill="#081022" opacity=".0"/><rect x="270" y="270" width="460" height="460" fill="#0a1430" class="fosc"/></g></g>'
    s+='<circle cx="500" cy="500" r="428" fill="none" stroke="#c08a30" stroke-width="3" stroke-dasharray="3 11"/>'
    icon={1:'<circle r="19" fill="#bfeaf2"/><circle r="25" fill="none" stroke-width="5"/>',2:'<rect x="-20" y="-20" width="40" height="40" rx="6"/><path d="M-9 -9H9V9H-9Z" fill="#6af0ff" stroke="none"/>',3:'<path d="M-24 14A24 26 0 0 1 24 14Z"/><path d="M-13 6A13 14 0 0 1 13 6Z" fill="#9fe8f4" stroke="none"/>',4:'<path d="M-20 -14A26 26 0 0 0 14 20Z"/><path d="M-3 3L16 -16" fill="none"/><circle cx="18" cy="-18" r="5" fill="#ff6a5a" stroke="none"/>',5:'<path d="M-20 20L-8 -6L16 -14" fill="none"/><circle cx="-8" cy="-6" r="7"/><path d="M16 -14l12 -6M16 -14l10 8" fill="none"/>',6:'<path d="M0 24L-24 -10L-10 -22L0 -6L10 -22L24 -10Z" fill="#dff6ff"/>',7:'<circle r="17" fill="#ffd97a"/>'+"".join(f'<path d="M{24*cos(k*pi/4):.0f} {24*sin(k*pi/4):.0f}L{32*cos(k*pi/4):.0f} {32*sin(k*pi/4):.0f}"/>' for k in range(8))}
    for i in range(1,8):
        a0,a1=(i-1)*360/7+1.4,i*360/7-1.4;m=(a0+a1)/2;x,y=P(352,m).split()
        s+=f'<g class="tr" data-n="{i}"><path d="{seg(396,308,a0,a1)}" class="holo"/><g class="fet"><path d="{seg(396,308,a0,a1)}" fill="{"#b98322" if i==7 else "#8a5e20"}"/><path d="{seg(396,384,a0,a1)}" fill="{"#fff0b8" if i==7 else "#ffd27a"}"/><path d="{seg(322,308,a0,a1)}" fill="#54380f"/>'+"".join(f'<path d="{seg(376,330,a,a+3.4)}" fill="{"#fffbe6" if i==7 else "#bfa8ff"}" opacity=".85"/>' for a in(a0+4,a0+9,a1-12.4,a1-7.4))+f'<g transform="translate({x} {y})" stroke="#2a1b0c" stroke-width="4" fill="#ffdf8c" stroke-linecap="round" stroke-linejoin="round">{icon[i]}</g></g><text class="inter" x="{x}" y="{float(y)+15:.0f}">?</text></g>'
    for w,m,n in(("tofol",51.4,1),("ona",154.3,3),("set",257.1,5),("filo",334.3,7)):
        x,y=map(float,P(492,m).split()); c1=J[w]["car"]["normal"]; b=J[w]["cos"].replace("@@U@@",c1[0]).replace("@@B@@",c1[1]); import re as _r; b=_r.sub(r'(id="|url[(]#)',lambda k:k.group(1)+"cap"+w,b)
        vb={"tofol":"52 28 136 136","ona":"52 8 136 136","set":"50 0 140 140","filo":"48 0 144 144"}[w]; x2,y2=P(404,m).split()
        s+=f'<g class="cap" data-n="{n}" data-w="{w}" tabindex="0" role="button" aria-label="{J[w]["nom"]}"><path d="M{x} {y}L{x2} {y2}" stroke="#ffd27a" stroke-width="4"/><circle cx="{x}" cy="{y}" r="60" fill="{J[w]["fons"][1]}" stroke="#ffd27a" stroke-width="6"/><clipPath id="cc{w}"><circle cx="{x}" cy="{y}" r="57"/></clipPath><g clip-path="url(#cc{w})"><svg x="{x-57}" y="{y-57}" width="114" height="114" viewBox="{vb}">{b}</svg></g></g>'
    s+='<g class="solet"><circle cx="500" cy="72" r="54" fill="#ffc23f" opacity=".16"/><circle cx="500" cy="72" r="34" fill="#ffc23f" opacity=".3"/><circle cx="500" cy="72" r="20" fill="#ffe08a"/><circle cx="500" cy="72" r="13" fill="#fff8e0"/></g>'
    return s
DIAL={
"tofol":[["tofol","normal","Qui hi ha? Acosta't. Més. Més. Ah, ets tu."],["tofol","pensa","Una lent per a aguantar un sol… Fa trenta anys que no en faig cap de tan grossa."],["tofol","enfadat","I no, no la tinc! La va dur algú a la biblioteca i no me l'ha tornada!"],["tofol","preocupat","Està al prestatge que no troba ningú. Només s'obri quan ningú crida."],["tofol","content","Si la trobes, porta-la'm. Però a poc a poc, eh? Que és de vidre."]],
"ona":[["ona","riu","Tu! Mira què acabe de traure! Encara fa llum!"],["ona","normal","Ací baix ho perd tot el món. Jo ho torne. És un bon tracte."],["ona","sorpres","Un casc per a una estació? A l'espai? Sense aigua?"],["ona","preocupat","N'hi havia un. Va caure a la fosa, on no es busca amb llum. S'apaga i s'escolta."],["ona","content","Va, que t'espere ací. I no t'ofegues, que després t'he de traure jo."]],
"set":[["set","sorpres","Hala! Has vingut! Has vingut de veritat!"],["set","content","Jo sé jugar a cent dotze jocs. A cent onze em guanyen sempre. Vols jugar?"],["set","normal","Ah, els braços. Sí. En tinc un muntó, amagats. És un amagatall molt bo, eh?"],["set","trist","El vaig fer amb el meu amic. Ell comptava fins a cent… i jo encara espere que em trobe."],["set","error","Ai! No plore! És que… se m'ha posat un píxel a l'ull!"],["set","content","Si endevines on és, te'ls done tots! Però no val mirar on brilla!"]],
"filo":[["filo","content","Ai, fill meu, quina alegria! Passa, passa, que et gelaràs. Has menjat?"],["filo","compta","Espera, que acabe la volta. Trenta-dos, trenta-tres…"],["filo","preocupat","Un solet tan menut, allà dalt, sense res al damunt. A qui se li ocorre!"],["filo","enfadat","I l'Oblit eixe, tan gran i fent por a les criatures. Si l'enganxe, li pegue amb l'agulla!"],["filo","normal","Escolta la iaia: dos agulles, un sol fil. Primer l'una i després l'altra. Si no, es desfà tot."]],
"tofol+filo":[["filo","content","Tòfol, rei, t'he fet uns guants.","normal"],["tofol","sorpres","Guants? Però si tinc les mans com a pales!","content"],["filo","normal","Per això he gastat sis cabdells. Va, posa-te'ls.","preocupat"],["tofol","enfadat","No em fan falta. No tinc fred. Els talps no tenim fred.","compta"],["filo","compta","Clar que no, rei. Per això tremoles.","sorpres"],["tofol","content","…Són calentets.","content"]],
"set+filo":[["set","content","Iaia Filomena! Iaia Filomena! Mira què sé fer! Tinc vuit braços!","sorpres"],["filo","content","Ai, quina gràcia! I on tens els altres sis?","content"],["set","preocupat","Els estic fent en la ment.","normal"],["filo","normal","Molt bé, fill. Jo també en tenia només dos, a la teua edat.","sorpres"],["set","sorpres","De veritat?!","content"],["filo","compta","No.","error"]],
"ona+set":[["ona","riu","Set! Qui aguante més sense respirar!","content"],["set","content","Jo! Jo! Comence!","normal"],["ona","preocupat","…","normal"],["ona","sorpres","Porta quatre minuts! Està bé? Set?!","normal"],["set","content","Jo no respire! He guanyat! És el primer joc que guanye!","sorpres"],["ona","riu","Trampós! Una altra! Una altra!","content"]],
"tofol+ona":[["tofol","pensa","Este cargol és de mil huit-cents. On l'has trobat?","content"],["ona","content","Dins d'un peix!","sorpres"],["tofol","enfadat","I me'l dones així?! Damunt de la taula de treball?!","riu"],["ona","riu","L'he llepat i tot, per a netejar-lo!","enfadat"],["tofol","trist","…Trau-lo d'ací. No. Deixa'l. És molt bonic.","content"]]}
html='''<!DOCTYPE html><html lang="ca"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>L'Estació: esbossos</title><style>
:root{--or:#ffc23f;--fons:#120d18;--card:#261b20;--tx:#fbf3e2;--tx2:#cbb999}
*{box-sizing:border-box}body{margin:0;background:var(--fons);color:var(--tx);font:16px/1.5 system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
main{max-width:760px;margin:auto;padding:20px 14px 60px}h1{font-size:1.5rem;margin:0 0 4px}h2{font-size:1.15rem;margin:36px 0 4px}p{color:var(--tx2);margin:0 0 12px}
button{font:inherit;font-weight:600;color:var(--tx);background:var(--card);border:1px solid #5c4322;border-radius:10px;min-height:44px;padding:8px 12px;cursor:pointer}button[aria-pressed=true]{background:var(--or);color:#2a1c00;border-color:var(--or)}button:focus-visible{outline:3px solid #6af0ff;outline-offset:2px}
.fila{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
#esc{position:relative;height:min(74vh,600px);border-radius:16px;overflow:hidden;background:#070b18;cursor:pointer;user-select:none}
#esc>svg{position:absolute;inset:0;width:100%;height:100%}
.cs{position:absolute;left:50%;bottom:25.5%;width:min(46%,190px);aspect-ratio:240/256;translate:-50% 0;transform-origin:50% 100%;transition:filter .25s,left .3s}.dos #cos{left:27%}.dos #cos2{left:73%}#cos2{display:none}.dos #cos2{display:block}.dos .cs.calla{filter:brightness(.62) saturate(.8)}.dreta #ret{left:auto;right:12px}.dreta#dl{padding:14px 118px 30px 16px}.dreta #seg{right:auto;left:16px}
#dl{position:absolute;left:10px;right:10px;bottom:10px;min-height:132px;background:rgba(28,18,16,.95);border:2px solid #c08a30;border-radius:16px;padding:14px 14px 14px 118px}
#ret{position:absolute;left:12px;top:-22px;width:94px;height:112px;border-radius:14px;overflow:hidden;border:3px solid var(--or)}#ret svg{width:100%;height:100%;display:block}
#nom{font-weight:700;color:var(--or)}#txt{font-size:1.02rem;min-height:3em;color:var(--tx)}#seg{position:absolute;right:16px;bottom:8px;color:var(--or);opacity:0}#dl.llest #seg{opacity:1}
#bot{position:absolute;right:10px;top:10px;background:rgba(28,18,16,.82);z-index:2}
.o{display:none}.parla .o{display:inline}.parla .t{display:none}
@media (prefers-reduced-motion:no-preference){#dl.llest #seg{animation:b .8s infinite alternate}@keyframes b{to{transform:translateY(4px)}}.pop{animation:pop .28s ease-out}@keyframes pop{0%{transform:scale(.94,1.05)}50%{transform:scale(1.03,.97)}100%{transform:none}}.cs svg{animation:re 2.6s ease-in-out infinite alternate;transform-origin:50% 100%}@keyframes re{to{transform:scaleY(1.018)}}.solet{animation:gi 26s linear infinite;transform-origin:500px 500px}@keyframes gi{to{transform:rotate(360deg)}}}
#an{display:block;width:100%;max-width:560px;margin:auto}.f,.fet{opacity:0;transition:opacity .7s}.f.on,.on>.fet{opacity:1}.cap{opacity:.38;filter:saturate(.25);transition:opacity .5s,filter .5s;cursor:pointer}.cap.on{opacity:1;filter:none}.holo{fill:#bfa8ff;fill-opacity:.05;stroke:#bfa8ff;stroke-width:3;stroke-dasharray:12 9;opacity:.45;transition:opacity .7s}.on>.holo{opacity:0}.seg>.holo{opacity:1;fill-opacity:.16}.inter{fill:#bfa8ff;font:700 44px system-ui;text-anchor:middle;opacity:.5}.seg>.inter{opacity:1}.on>.inter{opacity:0}.fosc{transition:opacity .7s}
input[type=range]{width:100%;accent-color:var(--or);height:44px}#pe{text-align:center;font-weight:600;color:var(--tx);min-height:3em}
</style></head><body><main><h1>L'Estació: esbossos</h1><p>Toca l'escena per a avançar. El fons és el moll, amb la Glacera davall.</p>
<div class="fila" id="qui"></div><p style="margin:0">Entre ells:</p><div class="fila" id="dosq"></div><div id="esc" role="button" tabindex="0" aria-label="Diàleg: toca per a avançar"><button id="bot">Botar ⏭</button><svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">MOLL</svg><div id="cos" class="cs"></div><div id="cos2" class="cs"></div><div id="dl"><div id="ret"></div><div id="nom"></div><div id="txt" aria-live="polite"></div><div id="seg">▼</div></div></div>
<h2>Totes les cares</h2><p>Tria'n una per a vore-la parlar.</p><div id="cares"></div>
<h2>El plànol de la nau</h2><p>Mou la barra: cada peça és un tros de l'anell, i el planeta canvia.</p><svg id="an" viewBox="-70 -70 1140 1140" role="group" aria-label="L'anell al voltant de la Glacera">ANELL</svg><label for="n" style="display:block;text-align:center;color:var(--tx2)">Peces construïdes</label><input id="n" type="range" min="0" max="7" value="1"><div id="pe"></div>
</main><script>
const J=DADES,DI=DIALEGS,NE={normal:"Normal",content:"Content",sorpres:"Sorprés",preocupat:"Preocupat",enfadat:"Enfadat",trist:"Trist",pensa:"Pensatiu",riu:"Es parteix",error:"Error",compta:"Comptant punts"};
const $=i=>document.getElementById(i),calm=matchMedia("(prefers-reduced-motion: reduce)").matches;let q="tofol",i=0,tt=0,k=0,u=0,ara=null;
const dib=(w,e,vb,p)=>{const c=J[w].car[e],id="d"+(++u);return `<svg viewBox="${vb}" class="${p||""}" aria-hidden="true">${J[w].cos.replace("@@U@@",c[0]).replace("@@B@@",`<g class="t">${c[1]}</g><g class="o">${c[2]}</g>`).replace(/(id="|url\\(#)/g,"$1"+id)}</svg>`};
const nodes=()=>[$("cos"),$("cos2"),$("ret")];
function pop(n){n.classList.remove("pop");void n.offsetWidth;n.classList.add("pop")}
function pinta(w,e,re){const P=q.split("+"),d=P.length>1,m=d&&w===P[1];$("esc").classList.toggle("dos",d);$("dl").classList.toggle("dreta",m);const A=m?$("cos2"):$("cos"),B=m?$("cos"):$("cos2");A.innerHTML=dib(w,e,"0 0 240 256");if(d)B.innerHTML=dib(m?P[0]:P[1],re||"normal","0 0 240 256");A.classList.remove("calla");B.classList.toggle("calla",d);$("ret").innerHTML=dib(w,e,"54 14 132 157");$("ret").style.background=J[w].fons[1];$("nom").textContent=J[w].nom;parlant=[A,$("ret")];pop(A);pop($("ret"))}
let parlant=[];const parla=on=>{for(const n of nodes())n.classList.toggle("parla",on&&parlant.includes(n))};
function diu(w,e,t,re){clearInterval(tt);pinta(w,e,re);parla(false);ara=t;k=0;$("dl").classList.remove("llest");if(calm){k=t.length;$("txt").textContent=t;$("dl").classList.add("llest");return}$("txt").textContent="";tt=setInterval(()=>{k++;$("txt").textContent=t.slice(0,k);parla(/[\\p{L}]/u.test(t[k-1]||"")&&k%6<3);if(k>=t.length)acaba()},30)}
function acaba(){clearInterval(tt);k=ara.length;$("txt").textContent=ara;parla(false);$("dl").classList.add("llest")}
function ves(n){i=n;diu(...DI[q][i])}
function avança(){if(k<ara.length)return acaba();ves((i+1)%DI[q].length)}
$("esc").addEventListener("click",avança);$("esc").addEventListener("keydown",e=>{if(e.target===$("esc")&&(e.key==="Enter"||e.key===" ")){e.preventDefault();avança()}});$("bot").addEventListener("click",e=>{e.stopPropagation();ves(DI[q].length-1);acaba()});
function tria(w){q=w;document.querySelectorAll("[data-w]").forEach(b=>b.tagName==="BUTTON"&&b.setAttribute("aria-pressed",b.dataset.w===w));$("cares").innerHTML=w.split("+").map(p=>`<div class="fila"><b style="width:100%">${J[p].nom}</b>`+Object.keys(J[p].car).map(e=>`<button data-e="${e}" data-p="${p}">${NE[e]}</button>`).join("")+"</div>").join("");ves(0)}
$("qui").innerHTML=Object.keys(DI).filter(w=>!w.includes("+")).map(w=>`<button data-w="${w}">${J[w].nom}</button>`).join("");$("dosq").innerHTML=Object.keys(DI).filter(w=>w.includes("+")).map(w=>`<button data-w="${w}">${w.split("+").map(p=>J[p].nom).join(" i ")}</button>`).join("");for(const n of["qui","dosq"])$(n).addEventListener("click",e=>e.target.dataset.w&&tria(e.target.dataset.w));
$("cares").addEventListener("click",e=>{const c=e.target.dataset.e;if(c){diu(e.target.dataset.p,c,"Esta és la meua cara de «"+NE[c].toLowerCase()+"». Què et sembla?");$("esc").scrollIntoView({behavior:calm?"auto":"smooth",block:"center"})}});
const PE=["El sol menut, a soles. Neu i nit.","El moll. Un cercle de llum damunt de la neu.","La sala de control. Terra fosca enmig del blanc.","El mirador. El llac respira.","Comunicacions. El primer riu.","El taller i l'hivernacle. Brots verds.","La galeria dels espills. Les primeres flors.","La sala del sol. L'anell es tanca i es fa de dia."];
function peces(n){document.querySelectorAll(".f").forEach((g,j)=>g.classList.toggle("on",j<n));document.querySelectorAll(".tr").forEach(g=>{const m=+g.dataset.n;g.classList.toggle("on",m<=n);g.classList.toggle("seg",m===n+1)});document.querySelector(".fosc").style.opacity=(.62*(1-n/7)).toFixed(2);document.querySelectorAll(".cap").forEach(c=>c.classList.toggle("on",n+1>=+c.dataset.n));$("pe").textContent=n+" de 7 · "+PE[n]}
const QU={tofol:"Tòfol, a la Terra: guarda la lent i la memòria.",ona:"Ona, a l'Abisme: guarda el casc i l'antena.",set:"Set, a la Metròpoli: guarda els braços i els espills.",filo:"Filomena, a la Glacera: ajuda amb l'última peça, el sol."};document.querySelectorAll(".cap").forEach(c=>{const f=()=>$("pe").textContent=QU[c.dataset.w];c.addEventListener("click",f);c.addEventListener("keydown",e=>e.key==="Enter"&&f())});
$("n").addEventListener("input",e=>peces(+e.target.value));tria("tofol");peces(1);
</script></body></html>'''
import re
net=lambda s:re.sub(r'(\d+\.\d)\d+',r'\1',s)
open("/mnt/user-data/outputs/estacio-esbossos.html","w").write(html.replace("MOLL",net(moll())).replace("ANELL",net(anell())).replace("DADES",json.dumps(J,ensure_ascii=False)).replace("DIALEGS",json.dumps(DIAL,ensure_ascii=False)))
