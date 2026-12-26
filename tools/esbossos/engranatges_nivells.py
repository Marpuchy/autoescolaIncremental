# Busca taulers per al joc dels engranatges (js/td/joc-engranatges.js) amb una sola manera de resoldre'ls. Ús: python3 tools/esbossos/engranatges_nivells.py
import random, math, itertools, json
R=[0,26,38,52]; W,H=400,400; M=(56,336); MR=TR=38
def ok(P,S): # P: eixos, S: mides (0: buit) -> gira l'últim, i en quin sentit
    N=[(M,MR)]+[(p,R[s]) for p,s in zip(P,S) if s]+[(T,TR)]; n=len(N); E=[[] for _ in N]
    for i in range(n):
        for j in range(i):
            d=math.dist(N[i][0],N[j][0])-N[i][1]-N[j][1]
            if d<-2.5: return None
            if abs(d)<=2.5: E[i].append(j);E[j].append(i)
    c={0:1};q=[0]
    while q:
        a=q.pop()
        for b in E[a]:
            if b in c:
                if c[b]==c[a]: return None
            else: c[b]=-c[a];q.append(b)
    return c.get(n-1)
def cerca(k,decoys,seed,fi):
    global T; T=fi
    rnd=random.Random(seed)
    while 1:
        s=[rnd.randint(1,3) for _ in range(k)]; p=M;r=MR;P=[];a=-math.pi/4
        for x in s:
            a2=a+rnd.uniform(-1.15,1.15); d=r+R[x]; p=(p[0]+d*math.cos(a2),p[1]+d*math.sin(a2)); P.append(p); r=R[x]
            if not(R[x]+4<p[0]<W-R[x]-4 and R[x]+4<p[1]<H-R[x]-4): break
        else:
            e=math.dist(P[-1],T)-R[s[-1]]-TR
            if abs(e)>9: continue
            # ajust: l'últim, a la intersecció exacta dels dos cercles
            q=P[-2] if k>1 else M; r1=(R[s[-2]] if k>1 else MR)+R[s[-1]]; r2=TR+R[s[-1]]; d=math.dist(q,T)
            if d>r1+r2 or d<abs(r1-r2): continue
            m=(r1*r1-r2*r2+d*d)/(2*d); h=math.sqrt(max(0,r1*r1-m*m)); ux,uy=(T[0]-q[0])/d,(T[1]-q[1])/d; c=[(q[0]+m*ux+g*h*uy,q[1]+m*uy-g*h*ux) for g in(1,-1)]; P[-1]=min(c,key=lambda z:math.dist(z,P[-1]))
            P=[(round(x,1),round(y,1)) for x,y in P]; g=ok(P,s)
            if not g: continue
            D=[]; t=0
            while len(D)<decoys and t<900:
                t+=1; z=(round(rnd.uniform(40,360),1),round(rnd.uniform(40,360),1))
                if all(math.dist(z,o)>46 for o in P+D+[M,T]): D.append(z)
            if len(D)<decoys: continue
            A=P+D; order=list(range(len(A))); rnd.shuffle(order); A2=[A[i] for i in order]; sol=[(s+[0]*decoys)[i] for i in order]; stock=[s.count(1),s.count(2),s.count(3)]; stock[rnd.randint(0,2)]+=1
            C=[] # totes les cadenes possibles, amb les peces que hi ha
            def va(pos,r,us,st):
                if us and abs(math.dist(pos,T)-r-TR)<=2.5:
                    S=[0]*len(A2)
                    for a,b in us: S[a]=b
                    if ok(A2,S)==g: C.append(len(us))
                for a,z in enumerate(A2):
                    if any(a==u for u,_ in us): continue
                    for b in(1,2,3):
                        if st[b-1] and abs(math.dist(pos,z)-r-R[b])<=2.5: st[b-1]-=1; va(z,R[b],us+[(a,b)],st); st[b-1]+=1
            va(M,MR,[],stock[:])
            if C and min(C)==k and len(C)<=2: return dict(fi=list(T),eixos=[list(x) for x in A2],peces=stock,gir=g,sol=sol)
for k,d,s,t in((3,2,5,(262,140)),(4,2,11,(306,100)),(5,3,8,(344,64)),(6,3,21,(344,90))): print(json.dumps(cerca(k,d,s,t)),",",flush=True)
