from math import *
import random
rnd=random.Random(4)
K=1/15000.
Y=lambda x,y:y+(x-800)**2*K*.5
def cinta(y0,y1,c,o=1,a=-40,b=1640):
    m=(a+b)/2;e2=2*Y(m,y0)-(Y(a,y0)+Y(b,y0))/2;d2=2*Y(m,y1)-(Y(a,y1)+Y(b,y1))/2
    return f'<path d="M{a} {Y(a,y0):.1f}Q{m} {e2:.1f} {b} {Y(b,y0):.1f}V{Y(b,y1):.1f}Q{m} {d2:.1f} {a} {Y(a,y1):.1f}Z" fill="{c}" opacity="{o}"/>'
def en(x,y,s): return f'<g transform="translate({x} {Y(x,y):.1f}) rotate({degrees((x-800)*K):.2f})">{s}</g>'
# ferro fosc, llautó, esmalt d'ivori i vidre fred
F1,F2,F3,F4="#1a1315","#33261f","#4f3c2b","#7d6440"; B1,B2,B3,B4="#f0cf86","#c99a45","#94692a","#5a3f1a"; I1,I2,I3="#f3ead6","#d9ccb0","#a99a7c"; LL="#b9a4ff";LC="#a8f0ff"
cx=lambda x,y,r,c,ex="":f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" {ex}/>'
def roda(n,m=11,forats=5,c=(B2,B3,B1),fase=0,t=30,sent=1,x=0,y=0):
    """engranatge de n dents i mòdul m; gira de debò si l'usuari no demana menys moviment"""
    R=n*m/2;a=R+m*.78;b=R-m*.95;d="";p=2*pi/n
    for i in range(n):
        for k,(da,r) in enumerate(((-.31,b),(-.17,a),(.17,a),(.31,b))): q=i*p+da*p+fase; d+=("L" if d else "M")+f"{r*cos(q):.1f} {r*sin(q):.1f}"
    k=b*.62; rad="".join(f'M{b*.30*cos(j*2*pi/forats):.1f} {b*.30*sin(j*2*pi/forats):.1f}L{b*.8*cos(j*2*pi/forats):.1f} {b*.8*sin(j*2*pi/forats):.1f}' for j in range(forats))
    s=f'<path d="{d}Z" fill="{c[0]}"/><circle r="{b*.86:.1f}" fill="{c[1]}"/><circle r="{b*.74:.1f}" fill="{F1}"/><path d="{rad}" stroke="{c[0]}" stroke-width="{max(5,b*.13):.1f}"/><circle r="{b*.34:.1f}" fill="{c[0]}"/><circle r="{b*.2:.1f}" fill="{c[2]}"/><circle r="{b*.09:.1f}" fill="{F1}"/>'
    return f'<g transform="translate({x:.1f} {y:.1f})"><g class="rd" style="--t:{t*n/18:.2f}s;--s:{"normal" if sent>0 else "reverse"}">{s}</g></g>'
def filera(dents,y0,y1,x,m,xf=1660):
    """rodes que engranen dins d'una franja (y0-y1, sense la corba): el rogle de dents es repetix fins a xf. Les que hi caben, van a la mitat de dalt o de baix; cap no en passa"""
    ps=[];ys=[];xs=[];i=0;prev=None
    while x<xf:
        n=dents[i%len(dents)];R=n*m/2+m*.78;lo,hi=y0+R,y1-R
        if lo>hi: lo=hi=(lo+hi)/2
        y=lo if (i%4==1) else hi if (i%4==3) else (lo+hi)/2
        if prev is not None:
            D=(prev[0]+n)*m/2;y=max(prev[2]-D*.8,min(prev[2]+D*.8,y));a=asin((y-prev[2])/D);ps.append((prev[0],degrees(a)));x=prev[1]+D*cos(a)
        prev=(n,x,y);xs.append((n,x,y));i+=1
    ps.append((prev[0],0))
    for a,b in zip(xs,xs[2:]): assert hypot(a[1]-b[1],a[2]-b[2])>(a[0]+b[0])*m/2+m*1.7,("es toquen",a,b)
    return tren(((xs[0][1],xs[0][2]),ps),m)
def tren(ps,m=11,c=(B2,B3,B1)):
    """una fila de rodes que engranen: [(n, angle fins a la següent)], des de (x0,y0)"""
    (x,y),L=ps; out="";fase=0;sent=1
    for i,(n,ang) in enumerate(L):
        out+=roda(n,m,3+n//7,c,fase,30,sent,x,Y(x,y))
        if i+1<len(L):
            n2=L[i+1][0];a=radians(ang);p1,p2=2*pi/n,2*pi/n2;u=((a-fase)/p1)%1;fase=a+pi-p2*(.5-u);D=(n+n2)*m/2;x+=D*cos(a);y+=D*sin(a);sent=-sent
    return out
rebl=lambda pts,r=3.2:"".join(cx(x,y,r,F1)+cx(x-.8,y-.9,r*.5,B1) for x,y in pts)
def mano(x,y,r,v): return f'<g transform="translate({x} {y})">{cx(0,0,r,B3)}{cx(0,0,r*.86,B1)}{cx(0,0,r*.74,I1)}<path d="{"".join(f"M{r*.56*cos(radians(a)):.1f} {r*.56*sin(radians(a)):.1f}L{r*.68*cos(radians(a)):.1f} {r*.68*sin(radians(a)):.1f}" for a in range(135,406,45))}" stroke="{F2}" stroke-width="2"/><path d="M{r*.68*cos(radians(340)):.1f} {r*.68*sin(radians(340)):.1f}A{r*.68:.1f} {r*.68:.1f} 0 0 1 {r*.68*cos(radians(45)):.1f} {r*.68*sin(radians(45)):.1f}" stroke="#d8503a" stroke-width="3.5" fill="none"/><path class="ag" d="M0 0L{r*.58*cos(radians(v)):.1f} {r*.58*sin(radians(v)):.1f}" stroke="#d8503a" stroke-width="3" stroke-linecap="round"/>{cx(0,0,r*.12,F2)}</g>'
PC,PR=4878,4402 # el centre i el radi del planeta (la corba que es veu per les finestres)
def cel():
    est=lambda n,f:"".join(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="#fff" opacity="{o:.2f}"/><circle cx="{x+1700:.0f}" cy="{y:.0f}" r="{r}" fill="#fff" opacity="{o:.2f}"/>' for x,y,r,o in ((rnd.uniform(0,1700),rnd.uniform(140,500),rnd.choice(f),rnd.uniform(.35,.95)) for _ in range(n)))
    # les estrelles passen a poc a poc: l'anell dona la volta (dues capes, i les grosses parpellegen)
    s=f'<rect width="1600" height="900" fill="#0b0a18"/><g class="mou" style="--x:-1700px;--t:320s">{est(70,(1,1.4))}</g><g class="mou" style="--x:-1700px;--t:210s"><g class="pk">{est(22,(2,2.6))}</g><g class="pk" style="animation-delay:-1.7s">{est(20,(1.8,2.4))}</g></g>'
    s+='<g class="fug"><path d="M0 0L-120 -46" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><circle r="3.500" fill="#fff"/></g>'
    for r,o in((52,.06),(34,.1),(18,.16)): s+=f'<circle cx="800" cy="{PC}" r="{PR+r}" fill="#7fe8ff" opacity="{o}"/>'
    # l'aurora: tres cortines que onegen cada una al seu ritme
    for k,(c,o) in enumerate((("#3dffa8",.32),("#7ff6e0",.24),("#a78bff",.24))):
        pts=[(x,560-84*(1-((x-800)/860)**2)-14-k*20+13*sin(x*.012+k*2)) for x in range(-240,1860,40)]
        s+=f'<g class="aur" style="--t:{(9,13,17)[k]}s;--x:{(46,-60,38)[k]}px;animation-delay:-{k*3}s"><path d="M'+"L".join(f"{x} {y:.0f}" for x,y in pts)+"L"+"L".join(f"{x} {y-52-18*sin(x*.02+k):.0f}" for x,y in pts[::-1])+f'Z" fill="{c}" opacity="{o}"/></g>'
    s+=f'<circle cx="800" cy="{PC}" r="{PR}" fill="#c6e2f2"/><circle cx="800" cy="{PC}" r="{PR-13}" fill="#e2f1fa"/>'
    # el gel i les serres, que giren amb el planeta: el dibuix es repetix cada 24 graus
    pg=lambda a,d:f"{800+(PR-d)*sin(radians(a)):.0f} {PC-(PR-d)*cos(radians(a)):.0f}"
    taca=lambda a,d,w,h,c:f'<path d="M{pg(a-w,d)}Q{pg(a-w*.4,d-h)} {pg(a+w*.2,d-h*.35)}T{pg(a+w,d)}Q{pg(a,d+h*.8)} {pg(a-w,d)}Z" fill="{c}"/>'
    serra=lambda a,k:"".join(f'<path d="M{pg(a+q-.5*z,0)}L{pg(a+q,-34*z)}L{pg(a+q+.55*z,0)}Z" fill="#a6c4dc"/><path d="M{pg(a+q-.17*z,-22*z)}L{pg(a+q,-34*z)}L{pg(a+q+.2*z,-21*z)}L{pg(a+q+.03*z,-15*z)}Z" fill="#f4fbff"/>' for q,z in ((-.8,.7),(0,1),(.7,.6)))
    un=lambda g:serra(g+3,0)+serra(g+15.5,1)+"".join(taca(g+a,d,w,h,c) for a,d,w,h,c in((1.5,42,2.2,16,"#a6cbe2"),(5,30,2.6,12,"#b9d9ec"),(8.5,60,2.9,20,"#a6cbe2"),(12,34,2.3,13,"#b4d6ea"),(15.5,66,3,22,"#a0c6de"),(19,38,2.6,14,"#b9d9ec"),(22.5,56,2.4,18,"#a6cbe2"),(3.5,82,3,22,"#94bcd6"),(17,92,3.200,22,"#94bcd6"),(10.5,96,2.8,22,"#9cc4de")))
    s+=f'<g class="plan" style="transform-origin:800px {PC}px">{un(-12)}{un(12)}</g>'
    # el sol menut passa a poc a poc i batega
    s+='<g class="sol">'+f'<g class="bat">{"".join(cx(0,0,r,"#ffc23f",f"""opacity="{o}" """) for r,o in((126,.08),(90,.14),(60,.26)))}</g>'+cx(0,0,37,"#ffd97a")+cx(0,0,25,"#fff8e0")+'</g>'
    return s
def moll():
    s=cel(); A=[-100,200,500,800,1100,1400,1700]; w=120; top=206; bot=556; h=46
    # la paret, de ferro, amb els finestrals xamfranats
    fin=lambda x,w,t,b,h:f'M{x-w} {Y(x,b):.0f}V{Y(x,t+h):.0f}L{x-w+h} {Y(x,t):.0f}H{x+w-h}L{x+w} {Y(x,t+h):.0f}V{Y(x,b):.0f}Z'
    s+=f'<path fill-rule="evenodd" d="M-40 -20H1640V700H-40Z{"".join(fin(x,w,top,bot,h) for x in A)}" fill="{F2}"/>'
    # el fris de dalt: un buit amb la maquinària que es mou
    s+=cinta(30,176,F1)+filera((13,7,12,8,13,6,11,8),34,178,-60,11)
    s+="".join(en(x,0,f'<path d="M-46 30L-34 176M46 30L34 176" stroke="{F3}" stroke-width="9"/><path d="M-46 30L-34 176M46 30L34 176" stroke="{F4}" stroke-width="2.5"/>') for x in A)
    s+=cinta(168,186,B3)+cinta(168,173,B1)+cinta(-20,34,F3)+cinta(28,40,B3)+cinta(28,32,B1)
    for x in range(-20,1640,40): s+=en(x,0,rebl([(0,177),(0,14)],3))
    # marcs d'esmalt amb reblons, i travessers amb junta
    for x in A:
        for i,(c,a) in enumerate(((I2,19),(I1,11),(B2,3.5))): s+=f'<path d="{fin(x,w+(2 if i<2 else -7),top-(2 if i<2 else -7),bot,h)}" fill="none" stroke="{c}" stroke-width="{a}" stroke-linejoin="round"/>'
        s+=en(x,0,rebl([(-w-2,y) for y in range(300,540,60)]+[(w+2,y) for y in range(300,540,60)]+[(k,top-2) for k in(-50,0,50)],3.2)+f'<path d="M-4 {top+8}H4V556H-4Z" fill="{F4}"/><path d="M{-w+6} 386H{w-6}V394H{-w+6}Z" fill="{F4}"/><path d="M{-w+6} 386H{w-6}V388.500H{-w+6}Z" fill="{I3}"/>{cx(0,390,15,B3)}{cx(0,390,11,B1)}{cx(0,390,5,F2)}')
    # pilars: carcassa, tub de vidre amb llum, abraçadores; alguns amb manòmetre
    for i,x in enumerate([a+150 for a in A[:-1]]):
        s+=en(x,0,f'<path d="M-27 186H27V640H-27Z" fill="{F3}"/><path d="M-27 186H-19V640H-27Z" fill="{F4}"/><path d="M-13 200H13V612H-13Z" fill="#1c1830"/><path d="M-9 200H9V612H-9Z" fill="{LL}" opacity=".5"/><path d="M-5 200H1V612H-5Z" fill="#e6dcff" opacity=".85"/>'
          +"".join(f'<circle class="bb" cx="{(-1)**k*3}" cy="{600-k*58}" r="{3+k%3}" fill="#fff" opacity=".6"/>' for k in range(7))
          +"".join(f'<path d="M-33 {y}H33V{y+20}H-33Z" fill="{B3}"/><path d="M-33 {y}H33V{y+6}H-33Z" fill="{B1}"/>'+rebl([(-26,y+13),(26,y+13)],2.8) for y in(188,300,412,524,604))+(mano(0,356,29,(200,300,250)[i%3]) if i%2 else f'<path d="M-24 336H24V380H-24Z" fill="{I2}"/><path d="M-24 336H24V341H-24Z" fill="{I1}"/>'+"".join(cx(k,360,5,("#7dffb0","#ffcf5a","#d8503a")[j]) for j,k in enumerate((-13,0,13)))))
    # llums de taller, penjats del carril
    for x in(500,800,1100): s+=en(x,0,f'<path d="M0 176V214" stroke="{F4}" stroke-width="5"/>{cx(0,246,44,LC,'opacity=".1"')}{cx(0,246,28,LC,'opacity=".2"')}<path d="M-15 236A15 15 0 0 1 15 236V252A15 15 0 0 1 -15 252Z" fill="#e8fcff"/><path d="M-21 214H21L17 232H-17Z" fill="{B2}"/><path d="M-21 214H21V218H-21Z" fill="{B1}"/><path d="M-15 244H15M-7 232V266M7 232V266" stroke="{F3}" stroke-width="2.500"/>')
    # sòcol: canonada, cremallera i rodetes
    s+=cinta(556,646,F2)+cinta(550,566,B3)+cinta(550,555,B1)+cinta(574,592,I2)+cinta(574,579,I1)
    for x in range(-60,1660,100): s+=en(x+50,0,f'<path d="M-7 570H7V596H-7Z" fill="{B2}"/><path d="M-7 570H7V574H-7Z" fill="{B1}"/>')
    PAS=25;m=PAS/pi;N=9;T=7.2 # la mateixa dent per a cremallera, pinyons i comporta
    s+=f'<g class="crem" style="--x:{PAS*7}px;--t:{T*7/N:.3f}s">'+"".join(f'<path d="M{x-9} {Y(x,617):.1f}L{x-4.5} {Y(x,602):.1f}H{x+4.5}L{x+9} {Y(x,617):.1f}Z" fill="{B2}"/>' for x in range(-40-PAS*8,1650,PAS))+"</g>"
    for x in(PAS*27+22.5,PAS*38+22.5): s+=f'<g transform="translate({x} {Y(x,610)-N*m/2:.1f})"><g class="rd" style="--t:{T}s;--s:reverse">{roda(N,m,4,(B2,B3,B1),pi/2,0).split(">",2)[2][:-8]}</g></g>'
    s+=cinta(615,626,B2)+cinta(622,626,B3)+cinta(634,646,F1)
    # terra: planxes, reixeta amb llum davall
    s+=cinta(644,960,"#6b5337")+cinta(644,652,B2)+cinta(644,647,B1)+cinta(684,688,F2)+cinta(752,757,F2)
    for k in range(-14,15): s+=f'<path d="M{800+k*120} {Y(800+k*120,652):.0f}L{800+k*190} 960" stroke="{F2}" stroke-width="5"/>'
    s+="".join(rebl([(800+(k+.5)*(120+q)+d,Y(800+(k+.5)*(120+q),yy)) for d in(-40-q*.3,40+q*.3)],3.2) for k in range(-9,9) for yy,q in((666,4),(740,24)))
    for x in A: s+=f'<path d="M{x-w} {Y(x,652):.0f}H{x+w}L{800+(x+w-800)*1.5:.0f} 900H{800+(x-w-800)*1.5:.0f}Z" fill="#cfeaff" opacity=".07"/>'
    s+=cinta(700,734,F1)+cinta(706,728,LL,.55)+"".join(en(x,0,f'<path d="M-3 700H3V734H-3Z" fill="{F3}"/>') for x in range(-30,1650,19))+cinta(699,703,B3)+cinta(731,735,B3)
    # dreta: comporta amb corona dentada i diafragma
    ir="".join(f'<path d="M0 0L{118*cos(radians(k*60)):.0f} {118*sin(radians(k*60)):.0f}A118 118 0 0 1 {118*cos(radians(k*60+60)):.0f} {118*sin(radians(k*60+60)):.0f}L{44*cos(radians(k*60+92)):.0f} {44*sin(radians(k*60+92)):.0f}Z" fill="{(I2,I1)[k%2]}" stroke="{F2}" stroke-width="4" stroke-linejoin="round"/>' for k in range(6))
    # la comporta roda damunt de la cremallera, tota davant de la paret i per damunt del terra
    ND=42;xd=PAS*52+22.5;R=ND*m/2
    s+=f'<g transform="translate({xd} {Y(xd,610)-R:.1f})">'+cx(0,0,150,F1)+f'<g class="rd" style="--t:{T*ND/N:.1f}s;--s:reverse">{roda(ND,m,6,(B2,B3,B1),pi/2,0).split(">",2)[2][:-8]}</g>'+cx(0,0,136,F3)+cx(0,0,126,B3)+ir+cx(0,0,46,F2)+cx(0,0,38,B2)+cx(0,0,28,LC)+cx(-8,-9,8,"#fff")+rebl([(131*cos(radians(a)),131*sin(radians(a))) for a in range(0,360,30)],4)+"</g>"
    return s
def bastida(): # a l'esquerra del moll, fins que l'anell es tanca (va a banda: després, la sala continua)
    s='<path d="M-10 -10H182V910H-10Z" fill="#0b0a18"/>'+"".join(f'<circle cx="{rnd.uniform(0,176):.0f}" cy="{rnd.uniform(20,880):.0f}" r="{rnd.choice((1,1.6,2.4))}" fill="#fff" opacity=".7"/>' for _ in range(34))
    s+=f'<g stroke="{LL}" stroke-width="4" fill="none" stroke-dasharray="15 12" opacity=".8"><path d="M0 {Y(0,34):.0f}H182M0 {Y(0,176):.0f}H182M0 {Y(0,556):.0f}H182M0 {Y(0,646):.0f}H182M40 {Y(50,34):.0f}V{Y(50,646):.0f}"/><circle cx="96" cy="{Y(90,104):.0f}" r="56"/></g>'
    s+=f'<path d="M170 -10H210V910H170Z" fill="{F3}"/><path d="M170 -10H177V910H170Z" fill="{F4}"/><path d="M174 0'+"".join(f"L{206 if k%2 else 174} {k*46}" for k in range(1,21))+f'" stroke="{B3}" stroke-width="6" fill="none"/>'+"".join(f'<path d="M162 {y}H218V{y+24}H162Z" fill="{B2}"/><path d="M162 {y}H218V{y+6}H162Z" fill="{B1}"/>'+rebl([(170,y+15),(210,y+15)],3) for y in range(60,900,150))
    return s
def tub_fora(x,y,dx,dy,r0,r1,gid):
    """un tub que s'allunya de qui mira: des del disc de darrere (x,y, radi r0) fins a la boca, a (dx,dy) i radi r1"""
    s=f'<linearGradient id="{gid}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="{I1}"/><stop offset=".45" stop-color="{I2}"/><stop offset="1" stop-color="#8f8264"/></linearGradient><linearGradient id="{gid}b" x1="0" y1="0" x2="1" y2="1"><stop stop-color="{B1}"/><stop offset=".5" stop-color="{B2}"/><stop offset="1" stop-color="{B4}"/></linearGradient>'
    N=max(24,int(hypot(dx,dy)/2))
    for i in range(N+1):
        t=1-i/N; r=r0+(r1-r0)*t; boca=t>.86; banda=.42<t<.54
        s+=cx(f"{x+dx*t:.1f}",f"{y+dy*t:.1f}",f"{r*(1.16 if boca else 1.06 if banda else 1):.1f}",f"url(#{gid}{'b' if boca or banda else ''})")
    q=lambda k,r,c,ex="":cx(f"{x-dx*k:.1f}",f"{y-dy*k:.1f}",f"{r0*r:.1f}",c,ex)
    s+=q(0,1.08,B3)+q(0,.98,B2)+q(0,.8,B3)+q(0,.74,F3)+"".join(cx(f"{x+r0*.88*cos(radians(a)):.1f}",f"{y+r0*.88*sin(radians(a)):.1f}",f"{r0*.06:.1f}",F1) for a in range(0,360,45))
    return s+q(.04,.5,B4)+q(.09,.5,B3)+q(.14,.48,B2)+q(.14,.42,B1)+q(.14,.32,F1)+q(.14,.21,LC,'class="pk"')
def moll_mobles():
    # taula del plànol i telescopi: ve amb qui hi viurà
    s=en(1085,662,f'<path d="M-9 -78H9V4H-9Z" fill="{F4}"/><path d="M-36 4H36V-8H-36Z" fill="{B3}"/><path d="M-72 -96H72V-66H-72Z" fill="{I2}"/><path d="M-72 -96H72V-90H-72Z" fill="{I1}"/>{rebl([(-62,-76),(62,-76)])}{"".join(cx(k,-77,4,c) for k,c in((-20,"#7dffb0"),(-6,"#ffcf5a"),(8,"#d8503a")))}<ellipse cy="-128" rx="44" ry="15" fill="none" stroke="{LL}" stroke-width="4"/>{cx(0,-128,15,LC,'opacity=".8"')}<path d="M-30 -96L-44 -128M30 -96L44 -128" stroke="{LL}" stroke-width="2" opacity=".5"/>')
    # el telescopi, vist de darrere: el tub s'allunya cap a la finestra (cap al punt de fuga de la sala)
    s+=en(505,662,f'<path d="M4 -66L-32 4M4 -66L40 4M8 -66L12 -2" stroke="{F4}" stroke-width="7" stroke-linecap="round"/><path d="M-10 -52H20V-40H-10Z" fill="{B3}"/><g transform="translate(26 -58) scale(.34)">{roda(12,6,3,(B2,B3,B1),0,14)}</g>'+tub_fora(0,-78,24,-24,19,27,"ml1g"))
    return s
if __name__=="__main__":
    open("moll.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">{moll()+moll_mobles()}</svg>')
