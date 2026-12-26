from math import *
import random
f=lambda v:f"{v:.1f}"
P=lambda p:f"{p[0]:.1f} {p[1]:.1f}"
pol=lambda p,a,l:(p[0]+l*cos(radians(a)),p[1]+l*sin(radians(a)))
OR,ORL,FOSC,CEL="#ffc23f","#fff0b8","#1a1408","#12233c"
def bez(p0,p1,p2,p3,t):
    u=1-t;return tuple(u**3*a+3*u*u*t*b+3*u*t*t*c+t**3*d for a,b,c,d in zip(p0,p1,p2,p3))
# --- una ploma: placa solar amb vora d'or, nervi i cel·les
def ploma(b,a,l,w,k=0,cel=3,cols=None):
    fill,vora,ner=cols or (CEL,OR,"#4a7ab0")
    n=(cos(radians(a+90)),sin(radians(a+90)));d=(cos(radians(a)),sin(radians(a)))
    q=lambda x,y:(b[0]+d[0]*l*x+n[0]*w*y,b[1]+d[1]*l*x+n[1]*w*y)
    s=f'<path d="M{P(q(0,-.28))}C{P(q(.3,-.55))} {P(q(.75,-.6))} {P(q(1,-.05))}C{P(q(.92,.35))} {P(q(.5,.5))} {P(q(0,.3))}Z" fill="{fill}" stroke="{vora}" stroke-width="1.1" stroke-linejoin="round"/>'
    if cel:
        s+=f'<path d="M{P(q(.08,0))}L{P(q(.93,-.04))}'+"".join(f"M{P(q(x,-.42 if x>.3 else -.36))}L{P(q(x+.04,.36))}" for x in [(.28+i*.2) for i in range(cel)])+f'" stroke="{ner}" stroke-width=".6" fill="none"/>'
        s+=f'<path d="M{P(q(.72,-.5))}Q{P(q(.95,-.35))} {P(q(1,-.05))}Q{P(q(.93,.2))} {P(q(.78,.33))}Z" fill="{vora}" opacity=".85"/>'
    return s
def ala(sh,el,wr,prim,sec,cob,cel=3):
    s=""
    # secundàries (del cos cap a fora), primàries, i damunt les cobertores i l'os
    for (t,a,l,w) in sec:
        b=(el[0]+(wr[0]-el[0])*t,el[1]+(wr[1]-el[1])*t) if t>=0 else (el[0]+(sh[0]-el[0])*-t,el[1]+(sh[1]-el[1])*-t)
        s+=ploma(b,a,l,w,cel=max(0,cel-1))
    for (a,l,w) in prim: s+=ploma(wr,a,l,w,cel=cel)
    s+=cob
    return s
def falco(cel=3):
    R=""
    # ales de baix (darrere)
    sh,el,wr=(129,124),(150,128),(170,121)
    R+=ala(sh,el,wr,[(66,24,9),(50,29,9),(34,33,9),(18,36,9),(3,37,8.5)],[(-.6,88,20,10),(-.1,82,24,10),(.4,76,26,10),(.8,70,25,9.5)],
      f'<path d="M{P(sh)}L{P((149,122))}L{P((171,115))}L{P((178,120))}L{P((168,129))}L{P((150,137))}L{P((130,136))}Z" fill="#3a2a10" stroke="{OR}" stroke-width="1.4" stroke-linejoin="round"/><path d="M134 128L150 128.500L170 121" stroke="{ORL}" stroke-width="1" fill="none" opacity=".7"/>',cel)
    # ales de dalt
    sh,el,wr=(130,100),(158,92),(176,58)
    R+=ala(sh,el,wr,[(28,40,11),(10,46,11),(-8,51,11.5),(-26,55,11.5),(-44,57,11.5),(-62,57,11),(-79,54,10)],[(-.75,78,26,12),(-.3,68,31,12),(.12,58,35,12),(.45,49,37,12),(.75,39,39,11.5)],
      f'<path d="M{P(sh)}L{P((153,82))}L{P((169,54))}L{P((178,49))}L{P((184,60))}L{P((170,86))}L{P((160,101))}L{P((133,116))}Z" fill="#4a3412" stroke="{OR}" stroke-width="1.6" stroke-linejoin="round"/><path d="M136 105L157 92L176 57M147 101L150 88M163 88L158 77" stroke="{ORL}" stroke-width="1.1" fill="none" opacity=".75"/><circle cx="177" cy="57" r="3.200" fill="{ORL}" stroke="{OR}" stroke-width="1"/>',cel)
    # cues: dues cintes amb el cap en fulla
    def cua(p0,p1,p2,p3,q1,q2,q3,ang,m=1):
        pts=[bez(p0,p1,p2,p3,i/14) for i in range(15)]+[bez(p3,q1,q2,q3,i/14) for i in range(1,15)]
        L,Rr=[],[]
        for i,p in enumerate(pts):
            a=pts[max(0,i-1)];b=pts[min(len(pts)-1,i+1)];h=hypot(b[0]-a[0],b[1]-a[1]) or 1;nx,ny=-(b[1]-a[1])/h,(b[0]-a[0])/h
            w=4.2*(1-i/len(pts))**.8+1.1
            L.append((p[0]+nx*w,p[1]+ny*w));Rr.append((p[0]-nx*w,p[1]-ny*w))
        e=pts[-1]
        s=f'<path d="M'+"L".join(P(x) for x in L+Rr[::-1])+f'Z" fill="#4a3412" stroke="{OR}" stroke-width="1.3" stroke-linejoin="round"/>'
        s+="".join(f'<path d="M{P(L[i])}L{P(Rr[i])}" stroke="{ORL}" stroke-width=".8" opacity=".6"/>' for i in range(2,26,3))
        return s+ploma(pol(e,ang+180,3),ang,34,15,cel=cel)
    C=cua((114,158),(104,188),(66,176),(58,200),(50,224),(84,232),(100,216),-32)
    C2=cua((126,158),(136,196),(178,176),(186,204),(192,226),(160,236),(146,224),205)
    mir=f'<g transform="translate(240 0) scale(-1 1)">{R}</g>'
    # potes
    pota=lambda x,s:f'<g transform="translate({x} 156) scale({s} 1)"><path d="M0 -8L3 6L-1 13" stroke="{OR}" stroke-width="3.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-1 13l-7 5M-1 13l-1 8M-1 13l6 6" stroke="{ORL}" stroke-width="2" fill="none" stroke-linecap="round"/></g>'
    cos=f'''<path d="M120 78C136 82 140 98 137 118C134 140 127 154 120 166C113 154 106 140 103 118C100 98 104 82 120 78Z" fill="#33240c" stroke="{OR}" stroke-width="2" stroke-linejoin="round"/>
<path d="M104 112Q120 124 136 112M106 128Q120 139 134 128M111 143Q120 150 129 143" stroke="{OR}" stroke-width="1.300" fill="none" opacity=".8"/>
<circle cx="120" cy="101" r="9.500" fill="#fff6d0"/><circle cx="120" cy="101" r="9.500" fill="none" stroke="{OR}" stroke-width="2"/><path d="{"".join(f"M{P(pol((120,101),a,12.5))}L{P(pol((120,101),a,15.5))}" for a in range(0,360,45))}" stroke="{OR}" stroke-width="1.600" stroke-linecap="round"/>'''
    # cap de perfil (mira a la dreta), dues plomes d'orella, visera
    cap=f'''{ploma((113,60),-122,26,9,cel=0,cols=("#4a3412",OR,OR))}{ploma((119,56),-104,24,8,cel=0,cols=("#5a4016",OR,OR))}
<path d="M106 84C102 70 106 56 119 53C131 50 141 56 144 64L139 70C137 76 134 82 133 88Z" fill="#4a3412" stroke="{OR}" stroke-width="1.800" stroke-linejoin="round"/>
<path d="M139 58C149 58 156 64 156 76C151 71 146 71 138 71Z" fill="{OR}" stroke="#7a5210" stroke-width="1" stroke-linejoin="round"/><path d="M139 66.500L150 67" stroke="#7a5210" stroke-width="1"/>
<path d="M121 60L139 61.500L136 67L124 66Z" fill="#0c1220" stroke="{ORL}" stroke-width="1"/><circle cx="132" cy="63.800" r="2.200" fill="#fff"/>
<path d="M109 76Q120 84 133 80M112 68Q117 74 123 74" stroke="{OR}" stroke-width="1.100" fill="none" opacity=".7"/>'''
    return C+C2+mir+R+pota(112,-1)+pota(128,1)+cos+cap
# --- la manta: superfície (u: del cos a la vora, v: del cap a la cua) i corbes de llum
def manta(ver="or",det=1.0,seed=5):
    rnd=random.Random(seed)
    A="#ffd27a";B="#ffb347";V="#8dffb0" if ver=="verd" else "#fff2c4"
    def E(v): # vora de l'ala dreta
        return bez((13,-50),(40,-52),(84,-40),(104,-4),v/.55) if v<=.55 else bez((104,-4),(74,2),(38,14),(13,46),(v-.55)/.45)
    S=lambda v:(9+4*sin(pi*v),-50+96*v)
    Q=lambda u,v:tuple(a+(b-a)*u for a,b in zip(S(v),E(v)))
    line=lambda ps:"M"+"L".join(P(p) for p in ps)
    out,fin,mig="","",""
    vora=line([E(i/40) for i in range(41)])
    # cel·les: talls en v (nervis corbats) i, dins d'algunes, corbes de nivell
    vs=[0,.16,.31,.44,.56,.68,.83,1]; us=[0,.36,.7,1]
    ner=lambda v,u:v+.05*sin(u*pi*1.3+v*7)*(1-abs(2*v-1))
    for v in vs[1:-1]: mig+=line([Q(u/12,ner(v,u/12)) for u in range(13)])
    for j,u in enumerate(us[1:-1]):
        for i in range(7):
            du=(-.07,.07)[(i+j)%2]; mig+=line([Q(u+du*sin(pi*k/8)+(.05 if (i+j)%3==0 else 0),ner(vs[i]+(vs[i+1]-vs[i])*k/8,u)) for k in range(9)])
    ple={(0,1),(0,3),(1,0),(1,4),(2,2),(2,5),(1,2),(0,5),(2,0)}
    for (j,i) in ple:
        n=int((us[j+1]-us[j])*19*det)
        for q in range(1,n):
            u=us[j]+(us[j+1]-us[j])*q/n; fin+=line([Q(u-.03*sin(pi*k/6),ner(vs[i]+(vs[i+1]-vs[i])*(.04+.92*k/6),u)) for k in range(7)])
    punts=[(Q(rnd.uniform(.2,.92),rnd.uniform(.08,.9)),rnd.uniform(.9,2.1)) for _ in range(int(15*det)+3)]
    nus=[Q(u,ner(v,u)) for v in vs[1:-1] for u in (.36,.7)]
    cam=line([Q(1,i/40) for i in range(41)])+"L"+"L".join(P(S(1-i/20)) for i in range(21))+"Z"
    glow=lambda d,c,w:f'<path d="{d}" stroke="{c}" stroke-width="{w*5:.1f}" fill="none" opacity=".1" stroke-linecap="round" stroke-linejoin="round"/><path d="{d}" stroke="{c}" stroke-width="{w*2.4:.1f}" fill="none" opacity=".22" stroke-linecap="round" stroke-linejoin="round"/><path d="{d}" stroke="{c}" stroke-width="{w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    ala=f'<path d="{cam}" fill="#2a2a38" fill-opacity=".86"/><path d="{fin}" stroke="{B}" stroke-width=".55" fill="none" opacity=".8"/><path d="{mig}" stroke="{A}" stroke-width=".9" fill="none"/>{glow(vora,A,1.5)}'+"".join(f'<circle cx="{f(p[0])}" cy="{f(p[1])}" r="{f(r*2.2)}" fill="{V}" opacity=".18"/><circle cx="{f(p[0])}" cy="{f(p[1])}" r="{f(r)}" fill="{V}"/>' for p,r in punts)+"".join(f'<circle cx="{f(p[0])}" cy="{f(p[1])}" r="1.3" fill="#fff6dc"/>' for p in nus)
    # aletes del cap (corn) i aletes de darrere, llargues
    corn=f'<path d="M15 -50C24 -58 27 -70 21 -80C17 -84 11 -80 13 -75C16 -69 11 -62 5 -55Z" fill="#33261a" stroke="{A}" stroke-width="1.4" stroke-linejoin="round"/><path d="M19 -76C22 -68 18 -60 11 -54" stroke="{B}" stroke-width=".8" fill="none"/>'
    dar=f'<path d="M13 40C28 46 30 62 24 76C22 88 26 98 34 112C22 104 14 92 14 78C16 64 10 56 8 48Z" fill="#33261a" fill-opacity=".9" stroke="{A}" stroke-width="1.3" stroke-linejoin="round"/><path d="M14 46C22 54 22 66 19 78C18 90 24 98 30 106M16 54L25 58M17 64L26 68M16 76L22 78" stroke="{B}" stroke-width=".7" fill="none"/>'
    fil=f'<path d="M22 60C44 74 34 96 50 112C56 120 50 130 44 128" stroke="{A}" stroke-width=".8" fill="none" opacity=".75"/>'
    mit=fil+dar+ala+corn
    # cos i cua (dins de coordenades locals, la cua fa corba)
    cs=line([(-9,-50)])+f'C-17 -30 -16 14 -8 50Q0 58 8 50C16 14 17 -30 9 -50Q0 -44 -9 -50Z'
    ones="".join(f'M{f(-12.5+abs(k-5)*.25)} {f(-38+k*8)}Q0 {f(-28+k*8)} {f(12.5-abs(k-5)*.25)} {f(-38+k*8)}' for k in range(int(10)))
    br="".join(f'M{s*5} {f(-20+k*6)}l{s*5} {f(3)}' for s in(-1,1) for k in range(4))
    pts=[bez((0,44),(4,84),(-22,112),(-8,146),i/22) for i in range(23)]+[bez((-8,146),(2,168),(30,166),(34,142),i/14) for i in range(1,15)]
    L,R=[],[]
    for i,p in enumerate(pts):
        a=pts[max(0,i-1)];b=pts[min(len(pts)-1,i+1)];h=hypot(b[0]-a[0],b[1]-a[1]) or 1;w=9*(1-i/(len(pts)-1))**1.7+.4
        nx,ny=-(b[1]-a[1])/h*w,(b[0]-a[0])/h*w;L.append((p[0]+nx,p[1]+ny));R.append((p[0]-nx,p[1]-ny))
    cua=f'<path d="{line(L+R[::-1])}Z" fill="#33261a" stroke="{A}" stroke-width="1.2" stroke-linejoin="round"/>'+"".join(f'<ellipse cx="{f(pts[i][0])}" cy="{f(pts[i][1])}" rx="{f(3.4*(1-i/40))}" ry="{f(1.7*(1-i/40))}" transform="rotate({f(degrees(atan2(pts[i+1][1]-pts[i][1],pts[i+1][0]-pts[i][0])))} {P(pts[i])})" fill="{V if i%4 else "#fff"}"/>' for i in range(3,33,2))
    ulls="".join(f'<ellipse cx="{s*10.5}" cy="-44" rx="2.600" ry="3.400" fill="#0c0c14" stroke="{A}" stroke-width="1"/><circle cx="{s*10.5}" cy="-45" r="1.200" fill="#fff"/>' for s in(-1,1))
    cos=f'<path d="{cs}" fill="#3a2a1a" stroke="{A}" stroke-width="1.500"/><path d="{ones}" stroke="{A}" stroke-width=".9" fill="none" opacity=".9"/><path d="{br}" stroke="#fff2c4" stroke-width="1.300" fill="none" stroke-linecap="round"/>{ulls}'
    return f'<g class="cua">{cua}</g><g transform="scale(-1 1)"><g class="al">{mit}</g></g><g class="al">{mit}</g><g class="cos">{cos}</g>'
if __name__=="__main__":
    M=lambda ver,d,x,y,s,r=22:f'<g transform="translate({x} {y}) rotate({r}) scale({s})">{manta(ver,d)}</g>'
    open("fulla.svg","w").write(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 860" width="1200" height="860"><rect width="1200" height="860" fill="#0e1524"/><rect x="600" width="600" height="860" fill="#101a2a"/>
<g transform="translate(20 20) scale(2.300)">{falco(4)}</g>{M("or",1,930,245,2.15)}
<g transform="translate(60 660) scale(.8)">{falco(2)}</g><rect x="300" y="640" width="260" height="200" fill="#dfeaf2" rx="10"/><g transform="translate(330 646) scale(.8)">{falco(2)}</g>
{M("or",.5,720,718,.62)}<rect x="830" y="640" width="160" height="200" fill="#dfeaf2" rx="10"/>{M("or",.5,915,718,.62)}{M("verd",.7,1095,718,.62)}</svg>''')
