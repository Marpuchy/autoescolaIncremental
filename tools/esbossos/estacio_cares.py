import json,re
src=open('estacio_personatges.py').read().split('if __name__')[0]
def cut(a,b): 
    global src
    assert src.count(a)==1,(src.count(a),a[:60]); src=src.replace(a,b)
cut('+ull(94,84,18,2)+ull(147,84,20,-2)','+"@@U@@"')
cut(''' +l("M108 131Q120 138 132 129","#3a2d38",2.6)+p("M116 134.500h8v6.500a2 2 0 0 1 -8 0Z","#fff6ea")\n''',' +"@@B@@"\n')
i=src.index(' +E(97,80,7.500,8.500,"#22161a")');j=src.index(' +E(108,97,15,11,"#fbeeda")'); src=src[:i]+' +"@@U@@"\n'+src[j:]
i=src.index(' +p("M106 104Q120 111');j=src.index(' +"".join(l(d,"#fff8ec"'); src=src[:i]+' +"@@B@@"\n'+src[j:]
i=src.index('+p("M90 68h16v14h-16Z",NEO)');j=src.index('+"".join(l(f"M74 {y}H162"'); src=src[:i]+'+"@@U@@@@B@@"'+src[j:]
exec(src)
EX=["normal","content","sorpres","preocupat","enfadat","trist"]
D="#3a2d38"
# boques generiques: (tancada, oberta) segons l'expressió. x,y centre; w mig ample; dins: color de la boca; ll: llengua
def boca(x,y,w,ex,dins,ll,lin,dent=""):
    s=2.6
    ob=lambda h,k=1:p(f"M{x-w*.8*k} {y}Q{x} {y+3} {x+w*.8*k} {y}Q{x+w*.75*k} {y+h} {x} {y+h}Q{x-w*.75*k} {y+h} {x-w*.8*k} {y}Z",dins)+p(f"M{x-w*.42*k} {y+h*.82}Q{x} {y+h*.42} {x+w*.42*k} {y+h*.82}Q{x} {y+h*1.06} {x-w*.42*k} {y+h*.82}Z",ll)
    return {"normal":(l(f"M{x-w*.75} {y}Q{x} {y+6} {x+w*.75} {y}",lin,s)+dent,ob(10,.8)+dent),
     "content":(ob(13)+dent,ob(18,1.05)+dent),
     "sorpres":(E(x,y+5,w*.34,6.5,dins),E(x,y+6,w*.42,9,dins)+E(x,y+10,w*.26,3.5,ll)),
     "preocupat":(l(f"M{x-w*.7} {y+4}Q{x-w*.35} {y-1} {x} {y+3}T{x+w*.7} {y+2}",lin,s),p(f"M{x-w*.6} {y+7}Q{x} {y-4} {x+w*.6} {y+7}Q{x} {y+12} {x-w*.6} {y+7}Z",dins)),
     "enfadat":(p(f"M{x-w*.7} {y+1}H{x+w*.7}V{y+9}H{x-w*.7}Z","#fff")+l(f"M{x-w*.7} {y+1}H{x+w*.7}V{y+9}H{x-w*.7}ZM{x-w*.7} {y+5}H{x+w*.7}M{x-w*.25} {y+1}V{y+9}M{x+w*.25} {y+1}V{y+9}",lin,1.6),p(f"M{x-w*.75} {y}Q{x} {y+2} {x+w*.75} {y}L{x+w*.6} {y+13}Q{x} {y+8} {x-w*.6} {y+13}Z",dins)+p(f"M{x-w*.6} {y+1}Q{x} {y+3} {x+w*.6} {y+1}L{x+w*.5} {y+4.5}Q{x} {y+6} {x-w*.5} {y+4.5}Z","#fff")),
     "trist":(l(f"M{x-w*.6} {y+7}Q{x} {y-2} {x+w*.6} {y+7}",lin,s),p(f"M{x-w*.5} {y+9}Q{x} {y-4} {x+w*.5} {y+9}Q{x} {y+7} {x-w*.5} {y+9}Z",dins))}
# ulls de punt (Ona i Bruc)
def ulls(L,R,y,rx,ry,ex,cb,wb=3,c="#22161a",cella=17,pell="#8a5a3c"):
    s=""
    for sg,x in((-1,L),(1,R)):
        dn=-sg # cap a dins
        if ex=="content": s+=l(f"M{x-rx-1} {y+3}Q{x} {y-9} {x+rx+1} {y+3}",c,3.6)
        elif ex=="xulo" and sg==1: s+=l(f"M{x-rx-1} {y}Q{x} {y+6} {x+rx+1} {y-1}",c,3.6)
        elif ex=="riu": s+=l(f"M{x+sg*(rx+1)} {y-6}L{x-sg*(rx-1)} {y}L{x+sg*(rx+1)} {y+6}",c,3.6)
        else:
            k=1.22 if ex=="sorpres" else 1; s+=E(x,y,rx*k,ry*k,c)+E(x-2.4,y-3,2.6*k,2.6*k,"#fff")+(E(x+2.6,y+3.4,1.5,1.5,"#fff",0,.8) if ex in("trist","preocupat") else "")
            if ex=="trist": s+=E(x+dn*0,y+ry+3,3,4.4,"#7fd8ff") if sg==1 else ""
        by=y-cella+(-4 if ex=="sorpres" else 0)
        dy={"normal":1,"content":-1,"sorpres":-1,"preocupat":-5,"enfadat":6,"trist":-5,"riu":-1,"xulo":(3 if sg==-1 else -5)}[ex]
        # de fora (x+sg*9) a dins (x-sg*8)
        s+=l(f"M{x+sg*10} {by+2+(5 if ex in('preocupat','trist') else 0)}Q{x} {by-3} {x-sg*8} {by+dy+(1 if ex!='enfadat' else 2)}",cb,wb)
    return s
def cara_tofol():
    o={}
    for ex in EX+["pensa"]:
        s=""
        for sg,x,r,ox in((-1,94,18,2),(1,147,20,-2)):
            y=84; pu={"sorpres":(.22,0,0),"preocupat":(.34,0,3),"trist":(.4,0,4),"pensa":(.34,3 if 1 else 0,-6)}.get(ex,(.36,0,0)); 
            s+=E(x,y,r+5.5,r+5.5,LLA2)+E(x-.8,y-1.2,r+4.6,r+4.6,LLA)+E(x,y,r,r,"#cfe9ec")
            if ex=="content": s+=E(x,y,r*.8,r*.8,"#fff",0,.55)+l(f"M{x-r*.55} {y+5}Q{x} {y-r*.75} {x+r*.55} {y+5}","#2a2028",4.4)
            else:
                k=1.14 if ex=="sorpres" else 1
                s+=E(x+ox,y+1.5,r*.62*k,r*.66*k,"#fff")+E(x+ox*1.9+pu[1],y+2.5+pu[2],r*pu[0],r*(pu[0]+.04),"#2a2028")+E(x+ox*1.9+pu[1]-2.2,y-.4+pu[2],r*.12,r*.12,"#fff")
                if ex in("enfadat","trist"):
                    a,b=((-2,9) if ex=="enfadat" else (5,-9)); xo,xi=x+sg*r,x-sg*r
                    s+=f'<clipPath id="tl{ex}{sg}"><circle cx="{x}" cy="{y}" r="{r}"/></clipPath><path clip-path="url(#tl{ex}{sg})" d="M{xo} {y-r-3}L{xi} {y-r-3}L{xi} {y-7+b}L{xo} {y-7+a}Z" fill="{PEL2}"/>'
                if ex=="trist" and sg==1: s+=E(x,y+13,3.2,4.6,"#6fc8f0")
            s+=p(f"M{x-r*.75} {y-r*.35}A{r*.83} {r*.83} 0 0 1 {x-r*.1} {y-r*.83}L{x+r*.12} {y-r*.62}A{r*.65} {r*.65} 0 0 0 {x-r*.52} {y-r*.18}Z","#fff",.7)
            by=y-r-10+(-5 if ex=="sorpres" else 0); d={"enfadat":9,"preocupat":-6,"trist":-6,"pensa":(4 if sg==-1 else -6)}.get(ex,0)
            if ex!="normal": s+=l(f"M{x+sg*13} {by+2+(5 if d<0 else 0)}Q{x} {by-3+max(0,d)*.3} {x-sg*11} {by+d+3}",PEL3,5)
        dent=p("M116 134.5h8v6.5a2 2 0 0 1 -8 0Z","#fff6ea")
        b=boca(120,131,15,ex,"#3a1e2a","#c9707c",D,dent)
        b=b[ex] if ex!="pensa" else (l("M111 134Q117 130 128 133",D,2.6),l("M111 134Q117 130 128 133",D,2.6)+E(124,137,5,4,"#3a1e2a"))
        o[ex]=(s,)+b
    return o
def cara_ona():
    o={}
    for ex in EX+["riu"]:
        b=boca(120,104,17,ex,"#6a2730","#f08a92","#4a2a22")
        if ex in("normal",): b={"normal":(l("M120 97V102M107 103Q113 109 120 103Q127 109 133 103","#4a2a22",2.4),b["normal"][1])}
        bb=b[ex] if ex!="riu" else tuple(p(f"M103 102Q120 110 137 102Q136 {118+k} 120 {119+k}Q104 {118+k} 103 102Z","#6a2730")+p(f"M111 {114+k*.8}Q120 107 129 {114+k*.8}Q126 {119+k} 120 {119+k}Q114 {119+k} 111 {114+k*.8}Z","#f08a92")+p("M113 105.4h14v3.8h-14Z","#fff") for k in(0,3))
        if ex=="content": bb=tuple(x+p("M114 105.4h12v3.4h-12Z","#fff") for x in bb)
        o[ex]=(ulls(97,143,80,7.5,8.5,ex,M2,3.2,cella=14),)+bb
    return o
def cara_set():
    r=lambda x,y,w,h:p(f"M{x-w/2} {y-h/2}h{w}v{h}h{-w}Z",NEO); ln=lambda d,w=4:l(d,NEO,w,1,"butt"); V="#ff6a5a"
    U={"normal":r(98,76,17,19)+r(138,76,17,19)+p("M92 69h5v5h-5ZM132 69h5v5h-5Z","#eaffff"),"content":ln("M89 81V73H107V81M129 81V73H147V81",5),"sorpres":ln("M88 65H108V86H88ZM128 65H148V86H128Z",4)+r(98,76,6,6)+r(138,76,6,6),
     "preocupat":r(98,79,15,9)+r(138,79,15,9)+ln("M90 71L105 66M146 71L131 66",3.5),"enfadat":p("M89 68L107 77V84H89ZM147 68L129 77V84H147Z",V),"trist":ln("M90 78H106M130 78H146",5)+p("M136 84h5v5h-5ZM136 91h5v4h-5Z","#4ab8ff"),
     "error":l("M91 69L105 83M105 69L91 83M131 69L145 83M145 69L131 83",V,4.5)}
    B={"normal":("M108 91H128","M108 88H128V94H108Z"),"content":("M106 88V92H130V88","M106 87H130V95H106Z"),"sorpres":("M114 88H122V95H114Z","M112 87H124V96H112Z"),"preocupat":("M106 92H112V89H118V92H124V89H130","M108 90H128V94H108Z"),"enfadat":("M106 94V90H130V94","M106 88H130V95H106Z"),"trist":("M108 94V91H128V94","M110 90H126V94H110Z"),"error":("M104 91H110L113 87L118 95L123 87L126 91H132","M104 90H110L113 86L118 97L123 86L126 90H132")}
    f=lambda ex,i:l(B[ex][i],V if ex in("enfadat","error") else NEO,3,1,"butt")
    return {ex:(U[ex],f(ex,0),f(ex,1)) for ex in EX+["error"]}
def cara_filo():
    o={}; DK="#1f1836"
    for ex in EX+["compta"]:
        s=""
        for sg,x in((-1,99),(1,141)):
            y=86; k={"sorpres":1.12}.get(ex,1); r=15*k
            # els ulls menuts del costat i de dalt (vuit en total)
            for dx,dy,q in((25,-3,6.2),(17,-20,4.4),(8,-22,3.2)):
                X,Yy=x+sg*dx,y+dy
                if ex in("content",): s+=l(f"M{X-q} {Yy+1.5}Q{X} {Yy-q} {X+q} {Yy+1.5}",DK,2.4)
                else: s+=E(X,Yy,q*k,q*k,DK)+E(X-q*.3,Yy-q*.35,q*.32,q*.32,"#fff")
            if ex=="content": s+=l(f"M{x-13} {y+4}Q{x} {y-15} {x+13} {y+4}",DK,4.6)
            else:
                px,py={"compta":(sg*-4,6),"preocupat":(0,2),"trist":(0,3)}.get(ex,(0,0))
                s+=E(x,y,r,r,DK)+E(x+px*.5,y+py*.6,r*.66,r*.66,"#4b3d86")+E(x+px*.5,y+py*.6,r*.4,r*.4,"#0f0a20")+E(x-4.5+px*.6,y-5+py*.5,4.6*k,4.6*k,"#fff")+E(x+5+px*.5,y+5+py*.3,2.2,2.2,"#fff",0,.85)
                if ex in("enfadat","trist","compta","preocupat"):
                    a,b={"enfadat":(-9,8),"trist":(7,-8),"compta":(-3,-3),"preocupat":(3,-9)}[ex]; xo,xi=x+sg*(r+2),x-sg*(r+2)
                    s+=f'<clipPath id="fl{ex}{sg}"><circle cx="{x}" cy="{y}" r="{r+1}"/></clipPath><path clip-path="url(#fl{ex}{sg})" d="M{xo} {y-r-4}H{xi}L{xi} {y-6+b}L{xo} {y-6+a}Z" fill="{FA2}"/>'
                if ex=="trist" and sg==1: s+=E(x+3,y+18,3.4,5,"#7fd8ff")
        b=boca(120,113,13,ex,"#4a2350","#e27aa8",DK) if ex!="compta" else {"compta":(l("M113 115H127",DK,2.6),E(120,116,4.5,3.6,"#4a2350"))}
        s+=l("M83 95A16 14 0 0 0 114 95M126 95A16 14 0 0 0 157 95M114 96Q120 91 126 96M83 95L70 90M157 95L170 90","#d9a441",2.4)+p("M85 96A14 12 0 0 0 112 96ZM128 96A14 12 0 0 0 155 96Z","#fff",.22)
        ull="".join(f'<path d="M{x} 112.5h6l-2.200 7q-.8 1.500 -1.600 0Z" fill="#fff" stroke="#8c7fb8" stroke-width="1"/>' for x in(112.5,121.5))
        o[ex]=(s,b[ex][0]+(ull if ex in("normal","sorpres") else ""),b[ex][1])
    return o
NOMS=dict(tofol="Tòfol",ona="Ona",set="Set",filo="Filomena")
COS=dict(tofol=tofol,ona=ona,set=seti,filo=filo); CAR=dict(tofol=cara_tofol(),ona=cara_ona(),set=cara_set(),filo=cara_filo())
if __name__=="__main__":
    net=lambda s:re.sub(r'(\d+\.\d)\d+',r'\1',s)
    J={k:dict(nom=NOMS[k],fons=FONS[k],cos=net(COS[k]),car={e:[net(x) for x in v] for e,v in CAR[k].items()}) for k in COS}
    json.dump(J,open("cares.json","w"),ensure_ascii=False); print({k:len(json.dumps(v)) for k,v in J.items()})
    o='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1190 700" width="1190" height="700"><rect width="1190" height="700" fill="#0e1524"/>'
    for i,k in enumerate(J):
        for n,(e,v) in enumerate(J[k]["car"].items()):
            s=J[k]["cos"].replace("@@U@@",v[0]).replace("@@B@@",v[2 if n%2 else 1]); s=re.sub(r'(id="|url\(#)',lambda m:m.group(1)+f"{k}{n}",s)
            o+=f'<g transform="translate({10+n*169} {8+i*172})"><rect width="160" height="162" rx="12" fill="{FONS[k][1]}"/><svg width="160" height="162" viewBox="44 8 154 156">{s}</svg></g>'
    open("cares.svg","w").write(o+"</svg>")
    T=lambda x,y,t,z,cc:f'<text x="{x}" y="{y}" font-family="system-ui,sans-serif" font-size="{z}" font-weight="600" fill="{cc}" text-anchor="middle">{t}</text>'
    o='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1500" width="1080" height="1500"><rect width="1080" height="1500" fill="#0e1524"/>'
    for i,k in enumerate(J):
        n,d,_=P[k];x,y=20+(i%2)*530,20+(i//2)*570;a,b=FONS[k];v=J[k]["car"]["normal"];s=J[k]["cos"].replace("@@U@@",v[0]).replace("@@B@@",v[1])
        o+=f'<g transform="translate({x} {y})"><rect width="510" height="550" rx="20" fill="{a}"/><path d="M0 430Q255 396 510 430V530Q510 550 490 550H20Q0 550 0 530Z" fill="{b}"/><g transform="translate(50 12) scale(1.720)">{re.sub(r'(id="|url[(]#)',lambda m:m.group(1)+"p"+k,s)}</g>{T(255,484,n,32,"#fff")}{T(255,518,d,20,"#b9c6da")}</g>'
    cs=open("cares.svg").read(); cs=cs[cs.index("<rect"):cs.rindex("</svg>")]
    o+=f'<svg x="20" y="1165" width="1040" height="612" viewBox="0 0 1190 700">{cs}</svg></svg>'
    open("personatges.svg","w").write(o.replace('0 0 1080 1500','0 0 1080 1790').replace('height="1500"','height="1790"'))
