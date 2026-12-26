import json,random
from math import *
J=json.load(open("cares.json"))
CX,CY=800,2600
def Q(r,a): a=radians(a-90); return f"{CX+r*cos(a):.1f} {CY+r*sin(a):.1f}"
def band(r1,r2,a0=-30,a1=30): return f"M{Q(r1,a0)}A{r1} {r1} 0 0 1 {Q(r1,a1)}L{Q(r2,a1)}A{r2} {r2} 0 0 0 {Q(r2,a0)}Z"
arc=lambda r,a0=-30,a1=30:f"M{Q(r,a0)}A{r} {r} 0 0 1 {Q(r,a1)}"
quad=lambda r1,r2,a0,a1:f"M{Q(r1,a0)}L{Q(r2,a0)}L{Q(r2,a1)}L{Q(r1,a1)}Z"
rnd=random.Random(4)
def moll():
    s=f'<rect width="1600" height="900" fill="#070b18"/>'
    s+="".join(f'<circle cx="{rnd.uniform(0,1600):.0f}" cy="{rnd.uniform(90,560):.0f}" r="{rnd.choice((1,1.4,2,2.6))}" fill="#fff" opacity="{rnd.uniform(.3,.9):.2f}"/>' for _ in range(110))
    # el planeta, davall: atmosfera, gel, llac
    for r,o in((2130,.05),(2112,.09),(2096,.14)): s+=f'<path d="{band(r,1800)}" fill="#7fe8ff" opacity="{o}"/>'
    s+=f'<path d="{band(2082,1800)}" fill="#bfe0f2"/><path d="{band(2070,1800)}" fill="#dff0fa"/>'
    for a,b,r1,r2,c in((-17,-9,2066,2040,"#b4d6ea"),(-6,1,2058,2020,"#a6cbe2"),(4,12,2064,2036,"#b4d6ea"),(13,20,2050,2010,"#a6cbe2"),(-14,-4,2030,1996,"#9cc4de")):
        s+=f'<path d="M{Q(r2,a)}Q{Q(r1+14,(a+b)/2)} {Q(r2,b)}Q{Q(r2-16,(a+b)/2)} {Q(r2,a)}Z" fill="{c}"/>'
    for k,(c,o) in enumerate((("#3dffa8",.34),("#7ff6e0",.26),("#a78bff",.22))):
        pts=[(2096+k*16+14*sin(i*.7+k*2),-19+i*1.05) for i in range(37)]; s+=f'<path d="M'+"L".join(Q(r,a) for r,a in pts)+"L"+"L".join(Q(r+46+14*sin(a*1.3+k),a) for r,a in pts[::-1])+f'Z" fill="{c}" opacity="{o}"/>'
    # el sol menut al seu carril
    x,y=Q(2236,7.2).split(); s+=f'<path d="{arc(2236)}" stroke="#5a6a92" stroke-width="5" fill="none"/>'+"".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#ffc23f" opacity="{o}"/>' for r,o in((120,.07),(84,.12),(56,.22)))+f'<circle cx="{x}" cy="{y}" r="34" fill="#ffd97a"/><circle cx="{x}" cy="{y}" r="23" fill="#fff6d6"/>'
    # paret: davall i damunt de la finestra, muntants radials
    s+=f'<path d="{band(1972,1862)}" fill="#2b3658"/><path d="{band(1972,1956)}" fill="#6f86b8"/><path d="{band(1888,1862)}" fill="#1f2842"/>'
    s+=f'<path d="{band(2620,2316)}" fill="#1c2440"/><path d="{band(2334,2310)}" fill="#6f86b8"/><path d="{band(2470,2350)}" fill="#273152"/><path d="{band(2420,2404)}" fill="#ffe2a0"/><path d="{band(2436,2388)}" fill="#ffe2a0" opacity=".14"/>'
    for a in(-20,-12,-4,4,12,20):
        s+=f'<path d="{quad(1960,2324,a-.42,a+.42)}" fill="#3a4870"/><path d="{quad(1960,2324,a-.42,a-.2)}" fill="#7d94c6"/>'+"".join(f'<circle cx="{Q(r,a+.1).split()[0]}" cy="{Q(r,a+.1).split()[1]}" r="4" fill="#1c2440"/>' for r in(1990,2290))
        s+=f'<path d="{quad(2350,2470,a-.12,a+.12)}" fill="#1c2440"/>'
    for a in range(-19,20,2): s+=f'<path d="{quad(1896,1948,a-.75,a+.75)}" fill="#33406a" opacity="{.9 if a%4==1 else .55}"/>'
    s+=f'<path d="{arc(1922)}" stroke="#6af0ff" stroke-width="4" fill="none" opacity=".8"/>'
    # terra corbat
    s+=f'<path d="{band(1866,1600)}" fill="#46527a"/>'+"".join(f'<path d="{band(r,r-w)}" fill="{c}"/>' for r,w,c in((1866,10,"#8296c8"),(1826,5,"#38436a"),(1776,6,"#38436a"),(1712,7,"#38436a")))
    s+="".join(f'<path d="M{Q(1856,a)}L{Q(1640,a*1.22)}" stroke="#38436a" stroke-width="5"/>' for a in range(-24,25,3))
    s+=f'<path d="{band(1800,1786,-30,30)}" fill="#ffd23f" opacity=".75"/>'+"".join(f'<path d="{quad(1786,1800,a,a+.5)}" fill="#2a3150"/>' for a in [x*.5*2 for x in range(-20,21)])
    # dreta: la porta redona cap a la nau
    s+=f'<g transform="translate(1290 640) rotate(13)"><circle r="136" fill="#1c2440"/><circle r="126" fill="#7d94c6"/><circle r="108" fill="#33406a"/><path d="M0 -108V108M-94 -54L94 54M-94 54L94 -54" stroke="#1c2440" stroke-width="8"/><circle r="40" fill="#7d94c6"/><circle r="28" fill="#9fe8f4"/><path d="M-16 -8L-4 -20" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'+"".join(f'<circle cx="{117*cos(k*pi/6):.0f}" cy="{117*sin(k*pi/6):.0f}" r="5" fill="#33406a"/>' for k in range(12))+'</g>'
    # esquerra: l'anell encara no està: obert, amb l'esquema de llum del tros següent
    s+=f'<path d="{band(2640,1590,-30,-14.6)}" fill="#070b18"/>'+"".join(f'<circle cx="{rnd.uniform(0,250):.0f}" cy="{rnd.uniform(60,860):.0f}" r="{rnd.choice((1,1.6,2.4))}" fill="#fff" opacity=".7"/>' for _ in range(36))
    s+=f'<path d="{quad(1600,2640,-14.9,-14.1)}" fill="#7d94c6"/><path d="{quad(1600,2640,-14.4,-14.1)}" fill="#3a4870"/>'+"".join(f'<path d="{quad(r,r+34,-15,-14)}" fill="#ffd23f"/>' for r in range(1680,2560,120))
    s+=f'<g stroke="#6af0ff" stroke-width="3.500" fill="none" stroke-dasharray="14 12" opacity=".7"><path d="{arc(1866,-30,-15.4)}"/><path d="{arc(1966,-30,-15.4)}"/><path d="{arc(2320,-30,-15.4)}"/><path d="M{Q(1866,-18)}L{Q(2320,-18)}M{Q(1866,-22)}L{Q(2320,-22)}"/></g>'
    # caixes, cable i consola
    s+='<g transform="translate(470 716) rotate(-7)"><path d="M0 -86H112V0H0Z" fill="#c98a3a"/><path d="M0 -86H112V-68H0Z" fill="#e8ab58"/><path d="M46 -86H66V0H46Z" fill="#8a5a20"/><path d="M118 -56H196V0H118Z" fill="#5a6a92"/><path d="M118 -56H196V-44H118Z" fill="#7d94c6"/><path d="M34 -142H98V-90H34Z" fill="#5a6a92"/><path d="M34 -142H98V-130H34Z" fill="#7d94c6"/></g>'
    s+='<g transform="translate(1010 722) rotate(5)"><path d="M-14 -70H14V6H-14Z" fill="#273152"/><path d="M-62 -128L62 -128L74 -66L-74 -66Z" fill="#3a4870"/><path d="M-52 -121H52L61 -74H-61Z" fill="#0f2438"/><circle cy="-97" r="15" fill="none" stroke="#6af0ff" stroke-width="3"/><path d="M0 -112A15 15 0 0 1 14 -92" stroke="#ffd23f" stroke-width="5" fill="none"/></g>'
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
    s+='<circle cx="500" cy="500" r="428" fill="none" stroke="#4a5a86" stroke-width="3" stroke-dasharray="3 11"/>'
    icon={1:'<circle r="19" fill="#bfeaf2"/><circle r="25" fill="none" stroke-width="5"/>',2:'<rect x="-20" y="-20" width="40" height="40" rx="6"/><path d="M-9 -9H9V9H-9Z" fill="#6af0ff" stroke="none"/>',3:'<path d="M-24 14A24 26 0 0 1 24 14Z"/><path d="M-13 6A13 14 0 0 1 13 6Z" fill="#9fe8f4" stroke="none"/>',4:'<path d="M-20 -14A26 26 0 0 0 14 20Z"/><path d="M-3 3L16 -16" fill="none"/><circle cx="18" cy="-18" r="5" fill="#ff6a5a" stroke="none"/>',5:'<path d="M-20 20L-8 -6L16 -14" fill="none"/><circle cx="-8" cy="-6" r="7"/><path d="M16 -14l12 -6M16 -14l10 8" fill="none"/>',6:'<path d="M0 24L-24 -10L-10 -22L0 -6L10 -22L24 -10Z" fill="#dff6ff"/>',7:'<circle r="17" fill="#ffd97a"/>'+"".join(f'<path d="M{24*cos(k*pi/4):.0f} {24*sin(k*pi/4):.0f}L{32*cos(k*pi/4):.0f} {32*sin(k*pi/4):.0f}"/>' for k in range(8))}
    for i in range(1,8):
        a0,a1=(i-1)*360/7+1.4,i*360/7-1.4;m=(a0+a1)/2;x,y=P(352,m).split()
        s+=f'<g class="tr" data-n="{i}"><path d="{seg(396,308,a0,a1)}" class="holo"/><g class="fet"><path d="{seg(396,308,a0,a1)}" fill="{"#6a5a34" if i==7 else "#4a5a86"}"/><path d="{seg(396,384,a0,a1)}" fill="{"#ffc23f" if i==7 else "#8fa6da"}"/><path d="{seg(322,308,a0,a1)}" fill="#33406a"/>'+"".join(f'<path d="{seg(376,330,a,a+3.4)}" fill="{"#ffe9a8" if i==7 else "#9fe8f4"}" opacity=".85"/>' for a in(a0+4,a0+9,a1-12.4,a1-7.4))+f'<g transform="translate({x} {y})" stroke="#1c2440" stroke-width="4" fill="#c3ccd8" stroke-linecap="round" stroke-linejoin="round">{icon[i]}</g></g><text class="inter" x="{x}" y="{float(y)+15:.0f}">?</text></g>'
    s+='<g class="solet"><circle cx="500" cy="72" r="54" fill="#ffc23f" opacity=".16"/><circle cx="500" cy="72" r="34" fill="#ffc23f" opacity=".3"/><circle cx="500" cy="72" r="20" fill="#ffe08a"/><circle cx="500" cy="72" r="13" fill="#fff8e0"/></g>'
    return s
DIAL={
"tofol":[["tofol","normal","Qui hi ha? Acosta't. Més. Més. Ah, ets tu."],["tofol","pensa","Una lent per a aguantar un sol… Fa trenta anys que no en faig cap de tan grossa."],["tofol","enfadat","I no, no la tinc! La va dur algú a la biblioteca i no me l'ha tornada!"],["tofol","preocupat","Està al prestatge que no troba ningú. Només s'obri quan ningú crida."],["tofol","content","Si la trobes, porta-la'm. Però a poc a poc, eh? Que és de vidre."]],
"ona":[["ona","riu","Tu! Mira què acabe de traure! Encara fa llum!"],["ona","normal","Ací baix ho perd tot el món. Jo ho torne. És un bon tracte."],["ona","sorpres","Un casc per a una estació? A l'espai? Sense aigua?"],["ona","preocupat","N'hi havia un. Va caure a la fosa, on no es busca amb llum. S'apaga i s'escolta."],["ona","content","Va, que t'espere ací. I no t'ofegues, que després t'he de traure jo."]],
"set":[["set","normal","Identifique's. Error: ja t'he identificat. Bon dia."],["set","sorpres","Necessites braços. Jo en tinc dos. No són negociables."],["set","preocupat","Al desballestament n'hi ha més. És on amague… on no amague res."],["set","error","He dit massa. Reiniciant conversa."],["set","trist","No s'ha reiniciat. Ningú mira el que no brilla. Això és tot el que puc dir."]],
"filo":[["filo","compta","Trenta-dos, trenta-tres, trenta-q… No. No digues res. Trenta-tres…"],["filo","enfadat","…Ja m'he descomptat. Vuit ulls i no n'hi ha ni un que sàpia comptar."],["filo","content","Ai, però si ets tu! Acosta't, que et prenga mides. Tu creixes o ho fa la llana?"],["filo","preocupat","Una bufanda per a un sol. És el més gran que he teixit mai… i no pot cremar-se."],["filo","normal","Dos agulles, un sol fil. Primer l'una i després l'altra. Si no, es desfà tot."]]}
html='''<!DOCTYPE html><html lang="ca"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>L'Estació: esbossos</title><style>
:root{--or:#ffc23f;--fons:#0b1120;--card:#141d33;--tx:#e8eefb;--tx2:#a9b6d2}
*{box-sizing:border-box}body{margin:0;background:var(--fons);color:var(--tx);font:16px/1.5 system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
main{max-width:760px;margin:auto;padding:20px 14px 60px}h1{font-size:1.5rem;margin:0 0 4px}h2{font-size:1.15rem;margin:36px 0 4px}p{color:var(--tx2);margin:0 0 12px}
button{font:inherit;font-weight:600;color:var(--tx);background:var(--card);border:1px solid #2c3a60;border-radius:10px;min-height:44px;padding:8px 12px;cursor:pointer}button[aria-pressed=true]{background:var(--or);color:#2a1c00;border-color:var(--or)}button:focus-visible{outline:3px solid #6af0ff;outline-offset:2px}
.fila{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
#esc{position:relative;height:min(74vh,600px);border-radius:16px;overflow:hidden;background:#070b18;cursor:pointer;user-select:none}
#esc>svg{position:absolute;inset:0;width:100%;height:100%}
#cos{position:absolute;left:50%;bottom:27%;width:210px;height:220px;margin-left:-105px;transform-origin:50% 100%}
#dl{position:absolute;left:10px;right:10px;bottom:10px;min-height:132px;background:rgba(12,18,36,.94);border:2px solid #4a5a86;border-radius:16px;padding:14px 14px 14px 118px}
#ret{position:absolute;left:12px;top:-22px;width:94px;height:112px;border-radius:14px;overflow:hidden;border:3px solid var(--or)}#ret svg{width:100%;height:100%;display:block}
#nom{font-weight:700;color:var(--or)}#txt{font-size:1.02rem;min-height:3em;color:var(--tx)}#seg{position:absolute;right:16px;bottom:8px;color:var(--or);opacity:0}#dl.llest #seg{opacity:1}
#bot{position:absolute;right:10px;top:10px;background:rgba(12,18,36,.8);z-index:2}
.o{display:none}.parla .o{display:inline}.parla .t{display:none}
@media (prefers-reduced-motion:no-preference){#dl.llest #seg{animation:b .8s infinite alternate}@keyframes b{to{transform:translateY(4px)}}.pop{animation:pop .28s ease-out}@keyframes pop{0%{transform:scale(.94,1.05)}50%{transform:scale(1.03,.97)}100%{transform:none}}#cos svg{animation:re 2.6s ease-in-out infinite alternate;transform-origin:50% 100%}@keyframes re{to{transform:scaleY(1.018)}}.solet{animation:gi 26s linear infinite;transform-origin:500px 500px}@keyframes gi{to{transform:rotate(360deg)}}}
#an{display:block;width:100%;max-width:560px;margin:auto}.f,.fet{opacity:0;transition:opacity .7s}.f.on,.on>.fet{opacity:1}.holo{fill:#6af0ff;fill-opacity:.05;stroke:#6af0ff;stroke-width:3;stroke-dasharray:12 9;opacity:.45;transition:opacity .7s}.on>.holo{opacity:0}.seg>.holo{opacity:1;fill-opacity:.16}.inter{fill:#6af0ff;font:700 44px system-ui;text-anchor:middle;opacity:.5}.seg>.inter{opacity:1}.on>.inter{opacity:0}.fosc{transition:opacity .7s}
input[type=range]{width:100%;accent-color:var(--or);height:44px}#pe{text-align:center;font-weight:600;color:var(--tx);min-height:3em}
</style></head><body><main><h1>L'Estació: esbossos</h1><p>Toca l'escena per a avançar. El fons és el moll, corbat, amb la Glacera davall.</p>
<div class="fila" id="qui"></div><div id="esc" role="button" tabindex="0" aria-label="Diàleg: toca per a avançar"><button id="bot">Botar ⏭</button><svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">MOLL</svg><div id="cos"></div><div id="dl"><div id="ret"></div><div id="nom"></div><div id="txt" aria-live="polite"></div><div id="seg">▼</div></div></div>
<h2>Totes les cares</h2><p>Tria'n una per a vore-la parlar.</p><div class="fila" id="cares"></div>
<h2>El plànol de la nau</h2><p>Mou la barra: cada peça és un tros de l'anell, i el planeta canvia.</p><svg id="an" viewBox="0 0 1000 1000" role="img" aria-label="L'anell al voltant de la Glacera">ANELL</svg><label for="n" style="display:block;text-align:center;color:var(--tx2)">Peces construïdes</label><input id="n" type="range" min="0" max="7" value="1"><div id="pe"></div>
</main><script>
const J=DADES,DI=DIALEGS,NE={normal:"Normal",content:"Content",sorpres:"Sorprés",preocupat:"Preocupat",enfadat:"Enfadat",trist:"Trist",pensa:"Pensatiu",riu:"Es parteix",error:"Error",compta:"Comptant punts"};
const $=i=>document.getElementById(i),calm=matchMedia("(prefers-reduced-motion: reduce)").matches;let q="tofol",i=0,tt=0,k=0,u=0,ara=null;
const dib=(w,e,vb,p)=>{const c=J[w].car[e],id="d"+(++u);return `<svg viewBox="${vb}" class="${p||""}" aria-hidden="true">${J[w].cos.replace("@@U@@",c[0]).replace("@@B@@",`<g class="t">${c[1]}</g><g class="o">${c[2]}</g>`).replace(/(id="|url\\(#)/g,"$1"+id)}</svg>`};
function pinta(w,e){$("cos").innerHTML=dib(w,e,"0 0 240 256");$("ret").innerHTML=dib(w,e,"54 14 132 157");$("ret").style.background=J[w].fons[1];$("nom").textContent=J[w].nom;for(const n of[$("cos"),$("ret")]){n.classList.remove("pop");void n.offsetWidth;n.classList.add("pop")}}
const parla=on=>{for(const n of[$("cos"),$("ret")])n.classList.toggle("parla",on)};
function diu(w,e,t){clearInterval(tt);pinta(w,e);ara=t;k=0;$("dl").classList.remove("llest");if(calm){k=t.length;$("txt").textContent=t;$("dl").classList.add("llest");return}$("txt").textContent="";tt=setInterval(()=>{k++;$("txt").textContent=t.slice(0,k);parla(/[\\p{L}]/u.test(t[k-1]||"")&&k%6<3);if(k>=t.length)acaba()},30)}
function acaba(){clearInterval(tt);k=ara.length;$("txt").textContent=ara;parla(false);$("dl").classList.add("llest")}
function ves(n){i=n;diu(...DI[q][i])}
function avança(){if(k<ara.length)return acaba();ves((i+1)%DI[q].length)}
$("esc").addEventListener("click",avança);$("esc").addEventListener("keydown",e=>{if(e.target===$("esc")&&(e.key==="Enter"||e.key===" ")){e.preventDefault();avança()}});$("bot").addEventListener("click",e=>{e.stopPropagation();ves(DI[q].length-1);acaba()});
function tria(w){q=w;[...$("qui").children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.w===w));$("cares").innerHTML=Object.keys(J[w].car).map(e=>`<button data-e="${e}">${NE[e]}</button>`).join("");ves(0)}
$("qui").innerHTML=Object.keys(J).map(w=>`<button data-w="${w}">${J[w].nom}</button>`).join("");$("qui").addEventListener("click",e=>e.target.dataset.w&&tria(e.target.dataset.w));
$("cares").addEventListener("click",e=>{const c=e.target.dataset.e;if(c){diu(q,c,"Esta és la meua cara de «"+NE[c].toLowerCase()+"». Què et sembla?");$("esc").scrollIntoView({behavior:calm?"auto":"smooth",block:"center"})}});
const PE=["El sol menut, a soles. Neu i nit.","El moll. Un cercle de llum damunt de la neu.","La sala de control. Terra fosca enmig del blanc.","El mirador. El llac respira.","Comunicacions. El primer riu.","El taller i l'hivernacle. Brots verds.","La galeria dels espills. Les primeres flors.","La sala del sol. L'anell es tanca i es fa de dia."];
function peces(n){document.querySelectorAll(".f").forEach((g,j)=>g.classList.toggle("on",j<n));document.querySelectorAll(".tr").forEach(g=>{const m=+g.dataset.n;g.classList.toggle("on",m<=n);g.classList.toggle("seg",m===n+1)});document.querySelector(".fosc").style.opacity=(.62*(1-n/7)).toFixed(2);$("pe").textContent=n+" de 7 · "+PE[n]}
$("n").addEventListener("input",e=>peces(+e.target.value));tria("tofol");peces(1);
</script></body></html>'''
import re
net=lambda s:re.sub(r'(\d+\.\d)\d+',r'\1',s)
open("/mnt/user-data/outputs/estacio-esbossos.html","w").write(html.replace("MOLL",net(moll())).replace("ANELL",net(anell())).replace("DADES",json.dumps(J,ensure_ascii=False)).replace("DIALEGS",json.dumps(DIAL,ensure_ascii=False)))
