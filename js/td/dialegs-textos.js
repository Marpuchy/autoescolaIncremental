// ===== ESTUDI: els diàlegs de l'Estació, les fitxes (26/12) =====
// Regla (Marc): cap diàleg «perquè sí». Cada un demana, conta, dona una pista o canvia alguna cosa (camp «per»).
// lin: [qui, cara, text, cara de qui escolta]. Les cares: normal, content, sorpres, preocupat, enfadat, trist, i una de pròpia
// (pensa, riu, error, compta). canvi: el que canvia per a sempre (TD_ESTACIO_ART[qui].canvi), i es veu a les dues partides.
// Els id es guarden a la partida (td.npc.vist): no es canvien mai.
tdDialegs({
  tofol0: { qui: ["tofol"], niv: 0, nom: "Falta una lent", per: "Et demana una cosa", lin: [
    ["tofol", "normal", "Qui hi ha? Acosta't. Més. Més. Ah, ets tu."],
    ["tofol", "pensa", "Un sol menut… Cal una lent que l'aguante sense cremar-se. En vaig fer una fa trenta anys."],
    ["tofol", "enfadat", "I la vaig deixar a la Biblioteca. Mai més l'he vista! Cinc cartes els he enviat!"],
    ["tofol", "preocupat", "Està en un prestatge que no troba ningú. L'Elna deia que només s'obri quan ningú crida."],
    ["tofol", "normal", "Porta-me-la i et munte el primer tros. I no la toques amb els dits!"],
  ], linF: [ // Forestal: la seua peça és una altra
    ["tofol", "normal", "Qui hi ha? Acosta't. Més. Més. Ah, ets tu."],
    ["tofol", "pensa", "Un sol menut, sí. I a baix, què? Neu damunt de pedra. Ahí no agarra ni una mala herba."],
    ["tofol", "enfadat", "Fa falta terra viva, de la de veres. De la que venen en sac no em parles!"],
    ["tofol", "preocupat", "L'Elna en va trobar, en una clariana on no canta res. Mai em va dir com s'hi entrava."],
    ["tofol", "normal", "Em va deixar una nota, això sí. Te l'envie. I no me la taques de fang, que ens coneixem!"],
  ] },
  tofol3: { qui: ["tofol"], niv: 3, nom: "El rellotge parat", per: "Et conta un secret", lin: [
    ["tofol", "pensa", "Veus este rellotge? El que duc a la butxaca. Està parat des que el tinc."],
    ["tofol", "trist", "El va fer ma mare. Li falta una roda, i sé fer-la. En tinc una de feta, al calaix."],
    ["tofol", "preocupat", "Però si el pose en marxa, ja no serà el que ella va deixar. Serà el meu."],
    ["tofol", "normal", "No em digues res. Només… si un dia te la demane, me la dones."],
  ] },
  ona0: { qui: ["ona"], niv: 0, nom: "El casc de la fosa", per: "Et dona una pista", lin: [
    ["ona", "riu", "Tu! Mira què acabe de traure! Encara fa llum!"],
    ["ona", "normal", "Tòfol diu que busques un casc. En sé d'un. Va caure a la fosa la nit que el Silenci va arribar."],
    ["ona", "preocupat", "He baixat set vegades i no l'he trobat. Amb el fanal no es veu res: la llum rebota."],
    ["ona", "sorpres", "Però l'última vegada se'm va apagar… i vaig sentir com sonava. Buit. Com una campana!"],
    ["ona", "content", "Baixa tu sense llum. I si sona, és ell!"],
  ] },
  ona3: { qui: ["ona"], niv: 3, nom: "La caixa sense amo", per: "T'obri un encàrrec", lin: [
    ["ona", "normal", "Tot el que trac, ho torne. Menys una cosa."],
    ["ona", "preocupat", "Una caixa. Dins hi ha un telegrama sense firma. Diu «encara soc ací». Res més."],
    ["ona", "trist", "Fa un any que pregunte de qui és. I si és d'algú que encara espera resposta?"],
    ["ona", "content", "Tu vas a llocs on jo no arribe. Si veus on enviaven telegrames… m'ho dius?"],
  ] },
  set0: { qui: ["set"], niv: 0, nom: "Els braços amagats", per: "T'ensenya a jugar", joc: "set", lin: [
    ["set", "sorpres", "Hala! Has vingut! Has vingut de veritat!"],
    ["set", "normal", "Els braços els tinc amagats. És que un amagatall no es diu. Si es diu, ja no és amagatall."],
    ["set", "content", "Però si jugues amb mi, te'n dic un tros! Es diu «Qui diu set». El vaig inventar jo!"],
    ["set", "normal", "Comptem junts des de l'u. En cada torn dius un número o dos. Tu tries."],
    ["set", "content", "I qui diu set… perd! Perquè set soc jo, i si em dius, m'has trobat i et toca parar!"],
  ] },
  set3: { qui: ["set"], niv: 3, nom: "Cent", per: "Et conta qui era", lin: [
    ["set", "content", "Saps per què sé comptar tan bé? Perquè ell comptava i jo m'amagava."],
    ["set", "normal", "Biel. Es deia Biel. Comptava fins a cent, amb la cara a la paret. No feia trampes."],
    ["set", "trist", "L'última vegada va arribar a huitanta-quatre. Van cridar-lo per a sopar."],
    ["set", "preocupat", "Jo encara estic amagat. Si isc… s'acaba la partida. No?"],
  ] },
  filo0: { qui: ["filo"], niv: 0, nom: "Mides per a un sol", per: "Et dona una pista", lin: [
    ["filo", "content", "Ai, fill meu, quina alegria! Passa, que et gelaràs. Has menjat?"],
    ["filo", "normal", "Tòfol m'ha enviat les mides. Set metres de volta, i que no es creme. Quin encàrrec!"],
    ["filo", "compta", "Llana no pot ser. Fil de llum, potser. Se'n fa un de molt bo de l'aurora, però s'ha de fer a dos."],
    ["filo", "preocupat", "Una agulla a dins de la mina i l'altra al bosc. El mateix dia, que si no el fil es refreda."],
    ["filo", "normal", "Primer l'una i després l'altra. Digues-li-ho a l'altra persona, que jo no puc estar a dos llocs."],
  ] },
  filo3: { qui: ["filo"], niv: 3, nom: "El cabdell roig", per: "T'obri un encàrrec", lin: [
    ["filo", "normal", "Este cabdell és l'últim que em queda. És de llana d'abans, d'abans de tot este gel."],
    ["filo", "compta", "Cada nit en faig una volta. I cada matí la desfaig, perquè no s'acabe."],
    ["filo", "trist", "El color ja no es fa. Ixia d'una flor que hi havia ací, quan hi havia flors."],
    ["filo", "content", "Però diuen que tornareu el sol… Si veus una flor roja, menudeta, me'n guardes les llavors, rei?"],
  ] },
  peucs: { qui: ["tofol", "filo"], niv: 2, nom: "Els peücs", per: "Canvia Tòfol per a sempre", canvi: "peucs", avis: "Ara Tòfol porta peücs. Per a sempre.", lin: [
    ["filo", "preocupat", "Tòfol, rei, eixos peus! Vas descalç damunt del ferro gelat.", "sorpres"],
    ["tofol", "enfadat", "Els talps no portem sabates. Em cal sentir el terra!", "normal"],
    ["filo", "normal", "I per això tremoles. I per això has trencat tres rodes esta setmana.", "sorpres"],
    ["tofol", "trist", "…Qui t'ho ha dit?", "normal"],
    ["filo", "content", "Ningú. T'he fet uns peücs. Sis cabdells, que tens bon peu. Va, posa-te'ls.", "sorpres"],
    ["tofol", "sorpres", "Però… si ja no tremole! I el terra encara el sent. Un poc més blanet.", "content"],
    ["tofol", "content", "No te'ls torne. T'ho dic ja.", "content"],
  ] },
  coll: { qui: ["set", "filo"], niv: 2, nom: "Els cables freds", per: "Canvia Set per a sempre", canvi: "coll", avis: "Ara Set porta un coll de llana. Per a sempre.", lin: [
    ["set", "error", "Ho-ho-hola, ia-ia-iaia.", "preocupat"],
    ["filo", "preocupat", "I esta tartamudesa, fill? Quan t'ha començat?", "normal"],
    ["set", "normal", "Quan bufa. Em falta una tapa al coll i se'm gelen els cables. No fa mal! Només em bote paraules.", "preocupat"],
    ["filo", "enfadat", "I ningú t'ha tapat això en tots estos anys?!", "preocupat"],
    ["set", "trist", "Biel hi posava la mà.", "trist"],
    ["filo", "normal", "Vine ací. Acosta el cap. …Ja està. Este no se'l lleva el vent.", "sorpres"],
    ["set", "content", "Iaia! Puc dir «esternocleidomastoidal» sencer!", "content"],
  ] },
  fanal: { qui: ["ona", "tofol"], niv: 2, nom: "La llum que rebota", per: "Canvia Ona per a sempre", canvi: "fanal", avis: "Ara el fanal d'Ona fa llum lila, que no rebota. Per a sempre.", lin: [
    ["ona", "preocupat", "Tòfol, el meu fanal m'encega a mi i no als peixos. Què li passa?", "pensa"],
    ["tofol", "pensa", "Que és groc. La llum groga, davall de l'aigua, rebota en tot. Cal un vidre lila.", "normal"],
    ["ona", "sorpres", "I on trobe jo un vidre lila?", "normal"],
    ["tofol", "normal", "El tens a la butxaca. Eixe que gastes de pedra per a obrir cloïsses.", "sorpres"],
    ["ona", "riu", "Porte dos anys pegant-li colps a una lent?!", "enfadat"],
    ["tofol", "enfadat", "Dos anys! Una lent del segle passat! Dona'm això!", "riu"],
    ["tofol", "content", "…I ni una ratlla. Són bones, les meues lents. Té. Ja pots baixar.", "content"],
  ] },
  buscar: { qui: ["ona", "set"], niv: 4, nom: "Buscar o trobar", per: "Prepara la secundària de Set", lin: [
    ["set", "preocupat", "Ona, tu que trobes coses… també trobes persones?", "sorpres"],
    ["ona", "normal", "A vegades. Depén. Volen que les troben?", "normal"],
    ["set", "trist", "No ho sé. Jo estic amagat, però és ell qui falta.", "preocupat"],
    ["ona", "preocupat", "Llavors no està amagat, Set. Està perdut. No és el mateix.", "sorpres"],
    ["set", "sorpres", "I què es fa, quan algú està perdut?", "normal"],
    ["ona", "content", "S'ix de l'amagatall i es va a buscar-lo. Quan vulgues. Jo porte el fanal.", "content"],
  ] },
});
