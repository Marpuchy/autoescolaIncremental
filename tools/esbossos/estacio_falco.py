from estacio_manta import *
BR,BR2="#5a3f16","#3a2a10"
def ala2(sh,el,wr,a_p,l_p,a_s,l_s,np=8,ns=8,w=11,cel=3,llu=1.0,k=0):
    """primàries: de a_p[0] a a_p[1]; secundàries: d'a_s[0] (canell) a a_s[1] (muscle); tres files de cobertores"""
    c1=(CEL,OR,"#4a7ab0") if llu==1 else ("#0c1828","#b8862a","#30507a")
    c2=("#8a6420",OR,OR) if llu==1 else ("#4a3512","#a07424","#a07424")
    c3=("#c8922c",ORL,ORL) if llu==1 else ("#6a4c18","#b8862a","#b8862a")
    def os(t): # 0 canell, 1 muscle
        q=.55
        A,B,u=(wr,el,t/q) if t<q else (el,sh,(t-q)/(1-q)); return (A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u)
    mix=lambda r,t:r[0]+(r[1]-r[0])*t
    s=""
    for i in range(ns-1,-1,-1):
        t=(i+.6)/ns; s+=ploma(os(t),mix(a_s,t),mix(l_s,t),w,cel=max(0,cel-1),cols=c1)
    for i in range(np-1,-1,-1):
        t=i/(np-1); s+=ploma(pol(wr,a_p[0]+90,(-.5+t)*4),mix(a_p,t),mix(l_p,t**1.2)*(1-.12*(t<.12)),w*(.92+.1*t),cel=cel,cols=c1)
    for fila,(kl,c,n) in enumerate(((.6,c2,ns+2),(.36,c3,ns+3))):
        for i in range(n-1,-1,-1):
            t=(i+.3)/n; s+=ploma(os(t),mix(a_s,t),mix(l_s,t)*kl,w*(.95-.18*fila),cel=0,cols=c)
        for i in range(4,-1,-1):
            t=i/4; s+=ploma(wr,mix(a_p,t*.9+.05),mix(l_p,t)*kl*.62,w*(.85-.15*fila),cel=0,cols=c)
    b=lambda p,q:f'<path d="M{P(p)}L{P(q)}" stroke="{OR if llu==1 else "#b8862a"}" stroke-width="5.400" stroke-linecap="round"/><path d="M{P(p)}L{P(q)}" stroke="{BR if llu==1 else BR2}" stroke-width="3" stroke-linecap="round"/>'
    s+=b(sh,el)+b(el,wr)
    for p,r in((el,2.6),(wr,2.6)): s+=f'<circle cx="{f(p[0])}" cy="{f(p[1])}" r="{r}" fill="{ORL if llu==1 else "#c89a40"}" stroke="{OR}" stroke-width="1"/>'
    return s
def cinta(ps,ang,l,cel,llu=1):
    pts=[]
    for a,b,c,d in ps: pts+=[bez(a,b,c,d,i/14) for i in range(14)]
    pts.append(ps[-1][3]);L,R=[],[];n=len(pts)
    for i,p in enumerate(pts):
        a=pts[max(0,i-1)];b=pts[min(n-1,i+1)];h=hypot(b[0]-a[0],b[1]-a[1]) or 1;w=4.6*(1-i/n)**.7+1
        nx,ny=-(b[1]-a[1])/h*w,(b[0]-a[0])/h*w;L.append((p[0]+nx,p[1]+ny));R.append((p[0]-nx,p[1]-ny))
    s=f'<path d="M'+"L".join(P(x) for x in L+R[::-1])+f'Z" fill="{BR if llu==1 else BR2}" stroke="{OR if llu==1 else "#b8862a"}" stroke-width="1.300" stroke-linejoin="round"/>'
    s+="".join(f'<path d="M{P(L[i])}L{P(R[i])}" stroke="{ORL}" stroke-width=".8" opacity=".55"/>' for i in range(3,n-4,3))
    e=pts[-1];c=(CEL,OR,"#4a7ab0")
    return s+ploma(pol(e,ang+180,4),ang-13,l*.8,12,cel=0,cols=("#8a6420",OR,OR))+ploma(pol(e,ang+180,4),ang+9,l,14,cel=cel,cols=c)
def falco2(cel=3,rot=14,n=8):
    s='<g class="ad">'+ala2((150,112),(153,82),(178,56),(-62,-138),(62,48),(-140,-160),(44,30),n-1,n-2,10.5,cel,.6)
    s+=ala2((122,124),(128,146),(148,166),(62,128),(44,34),(130,160),(32,22),n-2,n-3,9.5,cel,.6)+'</g><g class="cues">'
    s+=cinta([((88,128),(64,112),(50,128),(36,120)),((36,120),(20,110),(12,86),(26,70))],-52,32,cel,.6)
    s+=cinta([((86,132),(62,142),(56,168),(38,176)),((38,176),(18,184),(4,166),(10,148))],-70,34,cel)+'</g>'
    pota=f'<path d="M108 138L98 147L88 146" stroke="{OR}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M88 146l-9 -3M88 146l-9 2M88 146l-7 6" stroke="{ORL}" stroke-width="2" stroke-linecap="round"/>'
    cos=f'''<path d="M80 131C96 116 120 98 146 98C160 98 170 104 170 114C170 126 152 138 128 142C108 145 92 140 80 131Z" fill="{BR2}" stroke="{OR}" stroke-width="2" stroke-linejoin="round"/>
<path d="M148 137C158 130 164 122 166 112M134 141C144 134 150 124 151 113M118 142.500C127 136 132 128 133 119M103 140C110 136 115 130 116 124" stroke="{OR}" stroke-width="1.300" fill="none" opacity=".75"/>
<circle cx="157" cy="120" r="7" fill="#fff6d0" stroke="{OR}" stroke-width="1.800"/><circle cx="157" cy="120" r="10.500" fill="none" stroke="{ORL}" stroke-width="1.300" stroke-dasharray="2.200 3.300"/>'''
    coll=''.join(ploma((150+x,112-y),a,l,10,cel=0,cols=k) for x,y,a,l,k in ((14,12,168,26,('#8a6420',OR,OR)),(8,6,160,24,('#8a6420',OR,OR)),(4,-2,150,24,('#8a6420',OR,OR)),(18,6,172,24,('#c8922c',ORL,ORL)),(14,-1,160,22,('#c8922c',ORL,ORL)),(10,-8,146,20,('#c8922c',ORL,ORL))))
    cap=f'''<g transform="translate(0 -7)">{ploma((168,90),-146,34,10,cel=0,cols=("#8a6420",OR,OR))}{ploma((166,95),-160,30,9,cel=0,cols=("#c8922c",ORL,ORL))}
<path d="M152 104C156 92 168 85 181 86C193 87 201 93 203 100L198 108C190 113 180 116 168 117C160 117 154 112 152 104Z" fill="{BR}" stroke="{OR}" stroke-width="1.800" stroke-linejoin="round"/>
<path d="M196 91C208 91 217 98 217 112C211 106 205 107 197 108.500C199 103 199 97 196 91Z" fill="{OR}" stroke="#7a5210" stroke-width="1.100" stroke-linejoin="round"/><path d="M198 101.500L209 102" stroke="#7a5210" stroke-width="1.100"/>
<path d="M176 92L196 96L191 102L179 99.500Z" fill="#0c1220" stroke="{ORL}" stroke-width="1.100" stroke-linejoin="round"/><circle cx="188" cy="97.500" r="2.200" fill="#fff"/>
<path d="M158 108Q168 113 180 108M164 98Q169 102 175 102" stroke="{OR}" stroke-width="1.100" fill="none" opacity=".7"/></g>'''
    sol=f'<circle cx="151" cy="124" r="11" fill="{BR2}" stroke="{OR}" stroke-width="1.6"/><circle cx="151" cy="124" r="6.400" fill="#fff6d0" stroke="{OR}" stroke-width="1.4"/><circle cx="151" cy="124" r="8.800" fill="none" stroke="{ORL}" stroke-width="1.200" stroke-dasharray="1.800 2.800"/>'
    prop='<g class="ap">'+ala2((112,130),(96,150),(108,176),(74,150),(48,40),(152,176),(36,24),n-1,n-2,10,cel)
    prop+=ala2((138,110),(112,86),(118,46),(-84,-160),(76,58),(-164,-190),(54,34),n,n,11.5,cel)+'</g>'
    return f'<g transform="rotate({rot} 120 120)">{s}{pota}{cos}{prop}{coll}{sol}{cap}</g>'
if __name__=="__main__":
    M=lambda ver,d,x,y,s,r=22:f'<g transform="translate({x} {y}) rotate({r}) scale({s})">{manta(ver,d)}</g>'
    F=lambda x,y,s,c=3,n=8:f'<g transform="translate({x} {y}) scale({s})">{falco2(c,14,n)}</g>'
    T=lambda x,y,t,c="#cfd8e6",z=20:f'<text x="{x}" y="{y}" font-family="system-ui,sans-serif" font-size="{z}" font-weight="600" fill="{c}" text-anchor="middle">{t}</text>'
    fons=lambda x,y,c:f'<rect x="{x}" y="{y}" width="170" height="170" rx="14" fill="{c}"/>'
    o=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1500" width="1080" height="1500"><rect width="1080" height="1500" fill="#0e1524"/>'
    o+=T(270,56,"Falcó solar · Marc","#ffd27a",28)+F(14,130,2.1,3)+T(810,56,"Manta de l'alba · Alba","#ffd27a",28)+M("or",1,790,320,2.05)
    o+=T(270,730,"Dins del joc")+T(810,730,"Dins del joc")
    for k,c in enumerate(("#16223a","#dfeaf2","#24402c")):
        o+=fons(10+k*178,750,c)+F(24+k*178,776,.58,1,6)+fons(546+k*178,750,c)+M("or",.5,628+k*178,815,.6)
    o+=T(810,985,"Color: A, tot or  ·  B, amb punts verds de primavera")+M("or",.7,680,1200,1.25)+M("verd",.7,945,1200,1.25)+T(650,1450,"A","#ffd27a",26)+T(915,1450,"B","#8dffb0",26)
    # el falcó, detall del cap
    o+=T(270,985,"De prop")+f'<svg x="20" y="1010" width="500" height="450" viewBox="112 62 118 106">{falco2(3,14,8)}</svg></svg>'
    open("uniques-estacio.svg","w").write(o)
