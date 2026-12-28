# Els bitxos dels nivells de la primavera (28/12; dibuixos aprovats per Marc). Ús, des d'esta carpeta: python3 primavera_bitxos.py → js/td/art/25-primavera.js
import math, random, re, os
def B(d,f,s,w=3.6,x=''): return f'<path d="{d}" fill="none" stroke="{s}" stroke-width="{w*2.6:.1f}" stroke-linejoin="round" opacity="0.2"/><path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
def P(d,f,o=1): return f'<path d="{d}" fill="{f}" opacity="{o}"/>'
def D(d,s,w,o=1): return f'<path d="{d}" stroke="{s}" stroke-width="{w}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="{o}"/>'
def C(x,y,r,f,o=1): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{f}" opacity="{o}"/>'
def ull(x,y,r,k): return C(x,y,r,'#fff')+C(x-r*.25,y+r*.15,r*.5,'#0a1a2a')+D(f'M{x-r*1.2} {y-r*(1.25 if k>0 else .75)}L{x+r*1.2} {y-r*(.75 if k>0 else 1.25)}','#ff5a4a',r*.55)
def ombra(w,c='#000'): return f'<ellipse cx="50" cy="96" rx="{w}" ry="4" fill="{c}" opacity="0.28"/>'
R=random.Random(4)
def pollen(): # un borrissol de dent de lleó: la llavor redona i peluda penja del seu paracaigudes blanc
    s=ombra(22)+D('M50 46V22','#fff3b8',4)
    a1=a2=''
    for i in range(13):
        a=math.radians(-172+i*164/12); x,y=50+44*math.cos(a),24+30*math.sin(a); a1+=f'M50 24Q{50+20*math.cos(a):.1f} {24+22*math.sin(a):.1f} {x:.1f} {y:.1f}'
        for k in(-.5,-.17,.17,.5): a2+=f'M{x:.1f} {y:.1f}L{x+8*math.cos(a+k*1.7):.1f} {y+8*math.sin(a+k*1.7):.1f}'
    s+=D(a1,'#fffdf0',2)+D(a2,'#fff',1.5)
    n=26; d=''
    for i in range(n*2):
        a=i/(n*2)*math.tau-1.57; q=(29 if i%2 else 24.5); d+=f'{"L" if i else "M"}{50+q*1.08*math.cos(a):.1f} {67+q*math.sin(a):.1f}'
    s+=B(d+'Z','#f0b429','#fff0b0',2.8)+P('M31 63C32 52 42 46 53 47C45 52 40 58 39 67C38 73 30 70 31 63Z','#ffe07a',.9)
    s+=ull(41,65,6.6,1)+ull(61,65,6.6,-1)+C(33,74,3.8,'#ff8a5a',.7)+C(69,74,3.8,'#ff8a5a',.7)+B('M45 78Q51 74 58 78Q57 85 51 85Q46 85 45 78Z','#6a3408','#fff0b0',1.6)
    for x,y,k in((2,56,.9),(96,50,1),(90,84,.7),(10,88,.7)): s+=f'<g transform="translate({x} {y}) scale({k})">{D("M0 8V0","#fff3b8",1.6)}{D("M0 0L-6 -6M0 0L-2 -8M0 0L3 -8M0 0L7 -5","#fff",1.4)}{C(0,9,2,"#f0b429")}</g>'
    return s
def mosq(x,y,k,a=0,cap=False,g=1):
    B=globals()['B'] if cap else lambda d,f,st,w=3.6: f'<path d="{d}" fill="{f}" stroke="{st}" stroke-width="{w}" stroke-linejoin="round"/>' # (les menudes, sense resplendor)
    return f'<g transform="translate({x} {y}) rotate({a}) scale({k*g} {k})">'+P('M2 -4C6 -26 26 -30 30 -20C28 -8 14 -2 6 0Z','#c8f0ff',.85)+P('M-2 -4C-4 -24 8 -34 14 -28C16 -16 8 -6 4 -2Z','#eafaff',.85)+D('M-4 6L-10 18L-7 25M3 7L3 20L8 26M8 6L15 16L19 24','#5a3450',2)+B('M4 -3C14 -4 30 4 36 14C28 16 12 10 4 6Z','#8a3a6a','#ffc0e0',2)+D('M14 0L12 9M21 3L19 11','#ffd0e8',2.4)+B('M-14 -8C-4 -11 6 -7 6 1C6 9 -4 11 -12 8C-20 5 -20 -5 -14 -8Z','#b04a86','#ffc0e0',2.2)+D('M-17 5L-31 14','#ffd27a',2.6)+(ull(-9,-1,5.2,1) if cap else C(-10,-1,3.6,'#fff')+C(-11,-.5,1.8,'#0a1a2a'))+'</g>'
def eixam():
    s=ombra(34); 
    for x,y,k,a in((22,20,.6,-8),(78,14,.62,10),(12,58,.55,6),(86,48,.66,-12),(32,86,.52,-4),(74,82,.6,14)): s+=D(f'M{x+22*k} {y+4}q{9} {R.choice([-7,7])} {17} {R.choice([-3,3])}','#ffc0e0',1.5,.55)+mosq(x,y,k,a)
    return s+mosq(48,50,1.12,0,True)
def bota(fang=True): # (sense fang: en perdre'l, corre)
    s=ombra(44)
    if fang: s+=f'<ellipse cx="50" cy="94" rx="48" ry="6" fill="#4a2f1c"/>'
    s+=B('M34 10Q52 4 72 10L74 52Q80 62 82 74V88H12Q4 88 6 76Q8 64 24 60Q34 56 34 46Z','#d8402e','#ffc4a8',3.6)+P('M39 16Q46 12 52 13L50 48Q48 60 34 64Q24 66 18 72Q18 64 28 62Q40 58 40 46Z','#ff8468',.85)
    s+=f'<ellipse cx="53" cy="10" rx="19.5" ry="5.4" fill="#5a1410" stroke="#ffc4a8" stroke-width="3"/>'+(P('M37 10Q42 1 50 5Q58 -3 69 9Q62 14 53 14Q44 14 37 10Z','#7a4a2c') if fang else '')
    if not fang: s+=B('M6 78H82V90Q82 93 78 93H50V88H40V93H10Q6 93 6 89Z','#5a1410','#ffc4a8',2.6)
    if fang:
        s+=B('M3 90V76Q8 70 14 77Q18 82 24 76Q31 68 38 77Q43 83 50 76Q57 69 64 77Q69 82 76 74Q84 70 87 78V90Q46 97 3 90Z','#7a4a2c','#d8a878',3)+D('M12 86H34M44 87H72','#a8744a',3)
        for x,y,l in((40,14,16),(58,15,24),(67,13,13)): s+=D(f'M{x} {y}V{y+l}','#7a4a2c',5)+C(x,y+l+1,3.4,'#7a4a2c')
    s+=ull(46,48,7.4,1)+ull(66,48,7.4,-1)+D('M47 64Q56 58 65 64','#4a0c0c',3.2)
    for x,y,r in () if not fang else ((22,83,4),(56,82,3.4),(80,84,3.6)): s+=f'<circle cx="{x}" cy="{y}" r="{r}" fill="#b4a8a4" stroke="#5a4c4a" stroke-width="1.6"/>'
    return s+P('M78 28q6 -12 14 -10q-1 10 -13 12Z','#7fb84a')+D('M76 34Q80 26 90 20','#3c6a24',1.6)
def bomba():
    s=ombra(48)+f'<ellipse cx="50" cy="94" rx="52" ry="6" fill="#2a8ac0" opacity=".55"/>'
    s+=B('M-6 34H16V52H-6Z','#5a6a7a','#c4e4f4',3)+B('M-10 29H-3V57H-10Z','#8a9aaa','#c4e4f4',2.6)+B('M84 60H104V78H84Z','#5a6a7a','#c4e4f4',3)+B('M101 55H108V83H101Z','#8a9aaa','#c4e4f4',2.6)
    s+=B('M20 82H80L88 93H12Z','#33404e','#c4e4f4',3)+B('M50 20C76 20 90 36 90 55C90 74 74 86 50 86C26 86 10 74 10 55C10 36 26 20 50 20Z','#c9702c','#ffd8a8',4)+P('M20 50C22 34 36 26 54 27C42 33 32 42 31 58C29 70 18 64 20 50Z','#f0a050',.9)
    for i in range(12): a=i/12*math.tau; s+=f'<circle cx="{50+34.5*math.cos(a):.1f}" cy="{53+27.5*math.sin(a):.1f}" r="2.5" fill="#ffe0b0" stroke="#7a3c14" stroke-width="1.2"/>'
    s+=B('M42 20V6H58V20Z','#5a6a7a','#c4e4f4',2.8)+f'<circle cx="50" cy="-2" r="12" fill="#f4f8fb" stroke="#33404e" stroke-width="3.4"/>'+D('M43 3A9 9 0 0 1 43 -7','#4ab06a',2.6)+D('M57 -7A9 9 0 0 1 57 3','#ff4a3a',2.6)+D('M50 -2L57 1','#e8302a',2.6)+C(50,-2,2,'#33404e')
    s+=ull(37,49,8.6,1)+ull(64,49,8.6,-1)+B('M30 66Q50 58 70 66Q68 80 50 80Q32 80 30 66Z','#1c2834','#ffd8a8',2.6)+D('M36 65V77M43 63V79M50 62.4V80M57 63V79M64 65V77','#8a9aaa',2.6)
    s+=D('M-12 38Q-24 42 -24 58M-12 46Q-20 50 -19 62','#6ad0ff',4)+D('M108 66Q120 68 121 84M108 74Q115 76 115 88','#6ad0ff',4)+D('M82 32Q92 22 98 28M84 37Q96 32 100 38','#6ad0ff',3)
    for x,y in((-26,66),(-17,70),(122,90),(103,33),(104,43)): s+=C(x,y,2.6,'#bff0ff')
    return s
def castor():
    s=ombra(50)+f'<ellipse cx="50" cy="95" rx="54" ry="6" fill="#2a8ac0" opacity=".55"/>'
    s+=f'<g transform="translate(88 62) rotate(28)">'+B('M-8 14C-16 0 -14 -26 0 -34C14 -26 16 0 8 14Z','#5a4038','#e0b898',3)+D('M-9 -14L6 -26M-11 -4L10 -19M-10 6L12 -9M9 6L-9 -20M11 -4L-3 -29','#8a6658',1.8)+'</g>'
    s+=B('M50 26C74 26 84 46 84 64C84 80 74 88 50 88C26 88 16 80 16 64C16 46 26 26 50 26Z','#8a5230','#ffd0a0',3.8)+P('M50 50C64 50 70 60 70 72C70 84 62 88 50 88C38 88 30 84 30 72C30 60 36 50 50 50Z','#c88c58')
    s+=B('M24 16C17 14 14 5 21 1C28 -2 33 4 32 11Z','#6a3c22','#ffd0a0',2.6)+B('M76 16C83 14 86 5 79 1C72 -2 67 4 68 11Z','#6a3c22','#ffd0a0',2.6)
    s+=B('M50 4C70 4 80 15 80 29C80 45 68 53 50 53C32 53 20 45 20 29C20 15 30 4 50 4Z','#9c6038','#ffd0a0',3.6)+P('M26 26C27 15 38 9 50 10C40 15 34 21 33 32C31 39 25 34 26 26Z','#c88450',.85)
    s+=ull(37,24,7.8,1)+ull(63,24,7.8,-1)+P('M34 42C34 35 42 33 50 36C58 33 66 35 66 42C66 49 58 50 50 48C42 50 34 49 34 42Z','#d8a878')+P('M44 34Q50 30 56 34Q55 39 50 40Q45 39 44 34Z','#2c1410')+f'<path d="M43 47H49.4V60Q46 62 43 59ZM50.6 47H57V59Q54 62 50.6 60Z" fill="#fff4d8" stroke="#8a5230" stroke-width="1.6"/>'+D('M22 38L8 34M22 43L8 45M78 38L92 34M78 43L92 45','#ffd0a0',1.6,.8)
    def tronc(x,y,l,a,r=7): return f'<g transform="translate({x} {y}) rotate({a})">'+B(f'M0 {-r}H{l}V{r}H0Z','#7a4a2c','#e8b888',2.6)+D(f'M8 -2H{l-16}M16 3H{l-8}','#54301a',1.8)+f'<ellipse cx="0" cy="0" rx="{r*.6}" ry="{r}" fill="#e0b078" stroke="#7a4a2c" stroke-width="2"/><ellipse cx="0" cy="0" rx="{r*.28}" ry="{r*.5}" fill="none" stroke="#a8744a" stroke-width="1.4"/></g>'
    s+=tronc(-6,88,68,-4)+tronc(40,92,70,-3)+tronc(4,75,46,5,6)+tronc(56,78,50,-7,6)
    s+=B('M15 66Q22 58 31 64Q35 72 27 77Q17 78 15 66Z','#6a3c22','#ffd0a0',2.4)+B('M85 66Q78 58 69 64Q65 72 73 77Q83 78 85 66Z','#6a3c22','#ffd0a0',2.4)
    return s+P('M88 80q3 -13 13 -14q1 11 -10 16Z','#7fb84a')+P('M0 71q-11 -3 -13 -12q10 0 15 9Z','#5a9a3c')+D('M-14 90q8 -5 14 0t14 0M84 97q8 -5 14 0t14 0','#c8f0ff',2.6)
def mou(s,cls): i=s.index('/>')+2; return s[:i]+f'<g class="{cls}">'+s[i:]+'</g>' # (l'ombra no es mou)
Z={"borrisso":mou(pollen(),"es-sura"),"eixam":mou(eixam(),"es-vola"),"mosquitet":mou(ombra(16)+mosq(48,50,1.12,0,True),"es-vola"),"bota":mou(bota(),"es-mou"),"botaneta":mou(bota(False),"es-mou"),"bombaaigua":mou(bomba(),"es-pressio"),"castor":mou(castor(),"es-mou")}
GLOW=dict(borrisso="#ffd76a",eixam="#ff9ad0",mosquitet="#ff9ad0",bota="#ff8a6a",botaneta="#ff8a6a",bombaaigua="#ffb05a",castor="#e8b070")
net=lambda s:re.sub(r"(\d+\.\d)\d+",r"\1",s)
if __name__=="__main__":
    out="// ===== ESTUDI: dibuixos de les distraccions dels nivells de la primavera (els fa tools/esbossos/primavera_bitxos.py) =====\nObject.assign(TD_ENEMY_ART, {\n"+"".join(f"  {k}: `{net(v)}`,\n" for k,v in Z.items())+"});\nObject.assign(TD_ENEMY_GLOW, { "+", ".join(f'{k}: "{c}"' for k,c in GLOW.items())+" });\n"
    open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"../../js/td/art/25-primavera.js"),"w").write(out); print({k:len(v) for k,v in Z.items()})
