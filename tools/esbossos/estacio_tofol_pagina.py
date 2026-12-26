import re,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
F="/mnt/user-data/outputs/estacio-esbossos.html"; h=open(F).read(); h=re.sub(r"<!--T1-->.*?<!--/T1-->\n?","",h,flags=re.S)
def im(f,crop=None):
    i=Image.open(f).convert("RGB"); i=i.crop(crop) if crop else i; o=io.BytesIO(); i.save(o,"WEBP",quality=84); return "data:image/webp;base64,"+base64.b64encode(o.getvalue()).decode()
def op(k,n,l,t): return f'<figure class="t1f"><img src="{im(f"/tmp/am_{k}_tot.png",(0,52,1440,860))}" alt="La sala sencera, amb Tòfol amagat"><div><img src="{im(f"/tmp/am_{k}_0.png")}" alt="Amagat"><img src="{im(f"/tmp/am_{k}_1.png")}" alt="En tocar-lo"></div><figcaption><b>{n} · {l}</b> {t}</figcaption></figure>'
D=[("preocupat","No, no, no! No mires ací! …Massa tard. Ja has mirat."),("pensa","Un moment. Ets una cadira? …No. Les cadires no respiren."),("normal","Tòfol. Talp i rellotger. I no estic amagat, eh? Estic treballant en un lloc menut."),
("trist","Bé. Amagat sí. Quan va vindre l'Oblit em vaig ficar ací, i després ningú em va dir que ja podia eixir."),("sorpres","I tu qui eres? …Que has portat els llibres de tornada? Tot tu? Amb eixes mans?"),("normal","I ara busques set peces. Per a què, si es pot saber?"),
("sorpres","Per a un SOL?! Però quin cap teniu els menuts!"),("enfadat","Un sol no s'aguanta amb cola i cartó! Es crema tot! Cal una lent, i de les bones."),("pensa","…En vaig fer una. Fa trenta anys. La millor que he fet mai."),
("preocupat","Me la va guardar l'Elna, la bibliotecària, en una secció que no ix a cap plànol. I la porta fa el que vol."),("normal","Em va deixar esta nota de com s'hi entra. Jo no la puc llegir: vaig fer la lent, però no em vaig fer ulleres. Té, tu que hi veus."),("content","Porta-me-la i et munte el primer tros. Tracte fet? Digues que sí en veu alta, que si mous el cap no ho veig.")]
C={"preocupat":"😟","pensa":"🤔","normal":"🙂","trist":"😢","sorpres":"😮","enfadat":"😠","content":"😄"}
S=f'''<!--T1--><style>.t1f{{margin:0 0 16px;background:var(--card);border-radius:14px;overflow:hidden}}.t1f img{{display:block;width:100%;height:auto}}.t1f div{{display:grid;grid-template-columns:1fr 1fr;gap:3px;margin-top:3px}}.t1f figcaption{{padding:10px 12px;color:var(--tx2)}}.t1f b{{display:block;color:var(--or)}}.t1d{{list-style:none;margin:0;padding:0}}.t1d li{{background:var(--card);border-radius:12px;padding:10px 12px;margin:0 0 6px;display:flex;gap:10px}}.t1p{{background:#efe2c2;color:#3b2a18;border-radius:4px 10px 5px 12px;padding:16px;font:italic 1.1rem/1.4 Georgia,serif;rotate:-1deg;margin:0 4px 14px}}</style>
<section class="t1"><h2>Trobar Tòfol: tria</h2><h3>Primer, una nota al plànol</h3><figure class="t1f"><img src="{im("/tmp/np_z.png")}" alt="Un paper doblegat damunt del pedestal de l'holograma"><figcaption><b>Algú l'ha deixada ací</b> Un paper damunt del pedestal, davant de l'holograma. No és un missatge: la pantalla només guarda els que arriben per holograma.</figcaption></figure><p class="t1p">«Set peces, i cap és ací. Es van quedar als planetes on ja heu estat. Torneu-hi i busqueu bé: hi ha qui encara està amagat.»</p><p>En llegir-la, cada personatge es posa al seu lloc. Esta i la de Tòfol es guarden al registre de notes (📔).</p>
<h3>1. On està amagat (a la teua sala)</h3><p>Dalt, la sala com la veus. Davall, de prop: amagat i quan el toques.</p>{op("llibres","1A","Entre els llibres","Dues ulleres entre els lloms de la prestatgeria. És el més amagat.")}{op("taulell","1B","Davall d'una rajola","Un talp, com toca. La rajola es mou i brillen dos ulls.")}{op("pedestal","1C","Darrere del pedestal","S'amaga mal: se li veu mig cos.")}
<h3>2. La presentació</h3><p>Dotze frases. No us coneixeu, i al final et dona la nota.</p><ol class="t1d">{"".join(f'<li><span aria-hidden="true">{C[c]}</span><span>{t}</span></li>' for c,t in D)}</ol></section><!--/T1-->
'''
j=h.index("</h1>")+5; h=h[:j]+S+h[j:]; open(F,"w").write(h)
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in(390,1200):
        pg=b.new_page(viewport={"width":w,"height":900});er=[];pg.on("pageerror",lambda e:er.append(str(e)));pg.goto("file://"+F);pg.wait_for_timeout(500);print(w,er,pg.evaluate("document.documentElement.scrollWidth<=innerWidth"));pg.locator(".t1").screenshot(path=f"/tmp/t1_{w}.png")
i=Image.open("/tmp/t1_390.png").convert("RGB");n=-(-i.height//1500);o=Image.new("RGB",(400*n,1500))
for k in range(n):o.paste(i.crop((0,k*1500,390,min(i.height,(k+1)*1500))),(k*400,0))
o.save("/tmp/t1.png")
