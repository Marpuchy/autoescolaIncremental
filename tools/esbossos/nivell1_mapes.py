# Nivell 1 de l'Estació (Terra): dos mapes per jugador, per a triar. Coordenades del joc (vista -700 -340 3000 1688)
from math import *
import random
V=(-700,-340,3000,1688)
MAPES={
"M_A":dict(mon="bib",nom="Els passadissos",paths=[[(-760,40),(-300,40),(-300,-180),(240,-180),(240,330),(760,330),(760,-180),(1280,-180),(1280,330),(1800,330),(1800,500),(2120,500)],[(-760,920),(-100,920),(-100,680),(500,680),(500,1180),(1020,1180),(1020,680),(1540,680),(1540,1180),(1960,1180),(1960,500),(2120,500)]],cr=(2120,500),st=(-520,500)),
"M_B":dict(mon="bib",nom="La rotonda",paths=[[(-760,500),(-420,500),(-420,60),(-60,-200),(1100,-200),(1480,60),(1480,200),(480,200),(480,500),(800,500)],[(2360,500),(2020,500),(2020,940),(1660,1200),(500,1200),(120,940),(120,800),(1120,800),(1120,500),(800,500)]],cr=(800,500),st=(-560,1130)),
"A_A":dict(mon="bosc",nom="El cercle de pedres",paths=[[(-760,980),(-120,980),(140,720),(140,420),(400,180),(860,180),(1120,420),(1120,760),(1400,1040),(1800,1040),(2060,780),(2060,490)],[(300,-420),(300,-100),(1240,-100),(1440,100),(1440,640),(1740,640),(1740,160),(2060,160),(2060,490)]],cr=(2060,480),st=(-480,560)),
"A_B":dict(mon="bosc",nom="El tronc buit",paths=[[(-760,60),(-200,60),(-200,-160),(420,-160),(420,200),(800,200),(800,820),(1200,820),(1200,1160),(1760,1160),(1760,640),(2120,500)],[(-760,960),(-160,960),(-160,500),(1440,500),(1440,20),(1820,20),(1820,340),(2120,500)]],cr=(2120,490),st=(-520,520)),
}
def dseg(p,a,b):
    (x,y),(x1,y1),(x2,y2)=p,a,b; L=(x2-x1)**2+(y2-y1)**2; t=max(0,min(1,((x-x1)*(x2-x1)+(y-y1)*(y2-y1))/L)) if L else 0
    return hypot(x-x1-t*(x2-x1),y-y1-t*(y2-y1))
dcam=lambda p,P:min(dseg(p,a,b) for q in P for a,b in zip(q,q[1:]))
def buits(m,n=26):
    r=random.Random(5);best=[]
    for _ in range(60):
        C=[(x+r.randint(-15,15),y+r.randint(-15,15)) for x in range(V[0]+120,V[0]+V[2]-100,55) for y in range(V[1]+120,V[1]+V[3]-90,55)];r.shuffle(C)
        C=[c for c in C if 118<=dcam(c,m["paths"])<=205 and dist(c,m["cr"])>210 and dist(c,m["st"])>200]; S=[]
        while C and len(S)<n: # el més atapeït primer: el que té més veïns prop i encara cap
            c=C.pop(0)
            if all(dist(c,q)>=226 for q in S): S.append(c)
        if len(S)>len(best): best=S
        if len(best)>=n: break
    return best
d=lambda q:"M"+"L".join(f"{x} {y}" for x,y in q)
def lliure(p,m,S,rc,rs): return dcam(p,m["paths"])>rc and all(dist(p,s)>rs for s in S) and dist(p,m["cr"])>190 and dist(p,m["st"])>170
LL=("#c9553f","#d8a23a","#4a8f7a","#5a6fc0","#8a5ab0","#c9b48a")
def prestatge(x,y,w,r):
    s=f'<g transform="translate({x} {y})"><rect x="{-w/2}" y="-46" width="{w}" height="98" rx="6" fill="#000" opacity=".35" transform="translate(7 10)"/><rect x="{-w/2}" y="-46" width="{w}" height="92" rx="6" fill="#4a3020"/><rect x="{-w/2}" y="-46" width="{w}" height="9" rx="4" fill="#7a5434"/>'
    for yy in(-30,8):
        s+=f'<rect x="{-w/2+8}" y="{yy}" width="{w-16}" height="32" fill="#1c120c"/>'; xx=-w/2+11
        while xx<w/2-16: b=r.randint(6,12);h=r.randint(20,29); s+=f'<rect x="{xx}" y="{yy+32-h}" width="{b}" height="{h}" fill="{r.choice(LL)}" opacity=".8"/>'; xx+=b+1.5
    return s+"</g>"
def mapa(k):
    m=MAPES[k];S=buits(m);r=random.Random(9);x0,y0,w,h=V;bib=m["mon"]=="bib"; s=f'<svg viewBox="{x0} {y0} {w} {h}" xmlns="http://www.w3.org/2000/svg">'
    if bib:
        s+=f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}" fill="#1b1626"/>'+"".join(f'<path d="M{x0} {y}H{x0+w}" stroke="#251e34" stroke-width="5"/>' for y in range(y0,y0+h,70))+"".join(f'<path d="M{x0+(i*173)%w} {y0+70*(i%25)}v70" stroke="#251e34" stroke-width="5"/>' for i in range(150))
        if k=="M_B": s+="".join(f'<ellipse cx="800" cy="500" rx="{a}" ry="{a*.62}" fill="{c}"/>' for a,c in((1330,"#231c33"),(860,"#2a2140"),(430,"#3a2a52")))+'<ellipse cx="800" cy="500" rx="400" ry="246" fill="none" stroke="#c9a24a" stroke-width="7" opacity=".6"/>'+"".join(f'<path d="M800 500L{800+1330*cos(i*pi/8):.0f} {500+825*sin(i*pi/8):.0f}" stroke="#c9a24a" stroke-width="3" opacity=".16"/>' for i in range(16))
        else: s+="".join(f'<rect x="{x}" y="{y}" width="{ww}" height="{hh}" rx="14" fill="#3a2450" opacity=".5"/><rect x="{x+14}" y="{y+14}" width="{ww-28}" height="{hh-28}" rx="8" fill="none" stroke="#c9a24a" stroke-width="4" opacity=".45"/>' for x,y,ww,hh in((330,-150,340,400),(850,-90,340,420),(100,760,320,400),(640,740,300,360),(1130,760,320,400)))
        for q in m["paths"]: s+=f'<path d="{d(q)}" fill="none" stroke="#0e0a16" stroke-width="112" stroke-linejoin="round"/><path d="{d(q)}" fill="none" stroke="#6a2438" stroke-width="96" stroke-linejoin="round"/><path d="{d(q)}" fill="none" stroke="#8a3048" stroke-width="72" stroke-linejoin="round"/><path d="{d(q)}" fill="none" stroke="#e0b45a" stroke-width="3.5" stroke-linejoin="round" stroke-dasharray="16 20" opacity=".6"/>'
    else:
        s+=f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}" fill="#142219"/>'+"".join(f'<ellipse cx="{r.randint(x0,x0+w)}" cy="{r.randint(y0,y0+h)}" rx="{r.randint(120,320)}" ry="{r.randint(60,150)}" fill="{r.choice(("#1c3022","#18291d","#20382a"))}" opacity=".8"/>' for _ in range(40))
        if k=="A_A": s+='<ellipse cx="640" cy="560" rx="430" ry="330" fill="#2c4a34"/><ellipse cx="640" cy="560" rx="330" ry="250" fill="#38593c"/>'
        for q in m["paths"]: s+=f'<path d="{d(q)}" fill="none" stroke="#0c150f" stroke-width="112" stroke-linejoin="round"/><path d="{d(q)}" fill="none" stroke="#4a3826" stroke-width="96" stroke-linejoin="round"/><path d="{d(q)}" fill="none" stroke="#5e4830" stroke-width="66" stroke-linejoin="round"/>'
        if k=="A_B":
            s+='<rect x="-60" y="392" width="1400" height="216" rx="100" fill="#000" opacity=".4" transform="translate(10 16)"/><rect x="-60" y="392" width="1400" height="216" rx="60" fill="#5a4028"/><rect x="-60" y="392" width="1400" height="60" rx="30" fill="#7a5a38"/>'+"".join(f'<path d="M{r.randint(0,1150)} {r.randint(410,595)}h{r.randint(60,190)}" stroke="#3a2818" stroke-width="7" stroke-linecap="round"/>' for _ in range(38))+"".join(f'<ellipse cx="{r.randint(0,1280)}" cy="{r.randint(396,430)}" rx="{r.randint(40,90)}" ry="{r.randint(14,24)}" fill="#5f8f4a"/>' for _ in range(14))
            s+='<path d="M738 384V616M862 384V616" stroke="#3a2818" stroke-width="16"/><rect x="746" y="384" width="108" height="232" fill="#5e4830"/>'+"".join(f'<ellipse cx="{x}" cy="500" rx="42" ry="108" fill="#a88454"/><ellipse cx="{x}" cy="500" rx="30" ry="84" fill="#120c08"/>' for x in(-60,1340))
    for x,y in S: s+=f'<ellipse cx="{x}" cy="{y}" rx="58" ry="22" fill="#fff" fill-opacity=".06" stroke="{"#cdb8ff" if bib else "#bfe8a0"}" stroke-width="5" stroke-dasharray="13 9" opacity=".85"/>'
    n=0
    if bib:
        for _ in range(4000):
            if n>=26: break
            ww=r.choice((170,230,290));p=(r.randint(x0+100,x0+w-100),r.randint(y0+60,y0+h-60))
            if all(lliure((p[0]+dx,p[1]),m,S,112,104) for dx in(-ww/2,-ww/4,0,ww/4,ww/2)): s+=prestatge(*p,ww,r);S=S+[(p[0]+dx,p[1]) for dx in(-ww/2,0,ww/2)];n+=1
    else:
        if k=="A_A":
            for i in range(9):
                a=i*2*pi/9;p=(640+270*cos(a),590+185*sin(a))
                if lliure(p,m,S,84,74): s+=f'<g transform="translate({p[0]:.0f} {p[1]:.0f})"><ellipse cy="6" rx="44" ry="13" fill="#000" opacity=".35"/><path d="M-32 6L-26 -84Q-10 -108 14 -98L30 -70L34 6Z" fill="#8a94a0"/><path d="M-32 6L-26 -84Q-10 -108 14 -98L-4 -80L-8 6Z" fill="#aab4be"/><path d="M-20 -84q14 -12 28 -6" stroke="#6fae55" stroke-width="10" stroke-linecap="round"/></g>';S=S+[p]
        for _ in range(12000):
            if n>=46: break
            p=(r.randint(x0+20,x0+w-20),r.randint(y0+90,y0+h-10))
            if all(lliure((p[0],p[1]-q),m,S,c,g) for q,c,g in((0,104,84),(60,84,104),(130,72,92),(190,62,74))) and (k!="A_A" or dist(p,(640,570))>400) and (k!="A_B" or not(-150<p[0]<1430 and 330<p[1]<720)):
                z=r.uniform(.8,1.4);s+=f'<g transform="translate({p[0]} {p[1]}) scale({z:.2f})"><ellipse cy="4" rx="44" ry="12" fill="#000" opacity=".35"/><path d="M-9 4V-40H9V4Z" fill="#4a3322"/><path d="M0 -170L48 -92H24L62 -30H-62L-24 -92H-48Z" fill="{r.choice(("#2f6a48","#2a5f50","#3a7a44"))}"/><path d="M0 -170L-48 -92H-24L-62 -30H-22L-4 -92Z" fill="#fff" opacity=".07"/></g>';S=S+[p];n+=1
    cx,cy=m["cr"]; s+=f'<circle cx="{cx}" cy="{cy}" r="120" fill="{"#7fe8ff" if bib else "#8fe06a"}" opacity=".16"/>'+(f'<path d="M{cx} {cy-92}L{cx+42} {cy}L{cx} {cy+92}L{cx-42} {cy}Z" fill="#123a50" stroke="#7fe8ff" stroke-width="9" stroke-linejoin="round"/><path d="M{cx-42} {cy}H{cx+42}M{cx} {cy-92}V{cy+92}" stroke="#7fe8ff" stroke-width="4"/>' if bib else f'<ellipse cx="{cx}" cy="{cy}" rx="58" ry="82" fill="#1f6a3a" stroke="#a8f08a" stroke-width="9"/><ellipse cx="{cx-18}" cy="{cy-30}" rx="11" ry="20" fill="#d8ffc0" opacity=".7"/>')
    for q in m["paths"]:
        (a,b),(c,e)=q[0],q[1];ang=degrees(atan2(e-b,c-a));L=hypot(c-a,e-b);px,py=a+(c-a)/L*170,b+(e-b)/L*170; s+=f'<g transform="translate({px:.0f} {py:.0f}) rotate({ang:.0f})"><path d="M-34 -30L24 0L-34 30L-18 0Z" fill="#ff6a5a" stroke="#fff" stroke-width="6" stroke-linejoin="round"/></g>'
    nb=len(buits(m)); L=[round(sum(dist(a,b) for a,b in zip(q,q[1:]))) for q in m["paths"]]
    return s+"</svg>",nb,L
if __name__=="__main__":
    for k in MAPES: s,n,L=mapa(k);open(f"{k}.svg","w").write(s);print(k,n,L)
