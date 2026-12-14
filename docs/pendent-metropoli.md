# Pendent de la Metròpoli (llista del 10/12/2026)

Tot el que queda per a tancar el planeta 3. L'ordre és el de treball. Les regles i els plans decidits són a
`docs/acte2.md` (seccions «Planeta 3: la Metròpoli», «Criatures de la Metròpoli» i els plans del gratacel i del parc) i
els esbossos aprovats, a `tools/esbossos/esb1.js` (gratacel) i `tools/esbossos/esb2.js` (parc).

## Normes de les criatures (de l'usuari)

- Des d'èpica (inclosa), habilitat pròpia; comunes i rares, bàsiques o amb un toc propi.
- Des de llegendària (inclosa), animació pròpia (res d'efectes genèrics: dibuix animat i esclat propi).
- Totes d'un sol element (monotipus), excepte les Matrícules d'Honor.
- La peça que llancen és del seu cos (desapareix i torna a créixer).
- Estil de dibuix: el neó de la Terra (tub brillant damunt de fons fosc, color del camp), sense cares (els animals, un ull).
- Ids nous: comprovar que no existixen ja a `TD_DEFENDERS`, `TD_ART`, `TD_ENEMIES`, `TD_ARTIFACTS` ni als elements (el
  10/12 `rellotge` va xafar el Rellotge de CPU de la Terra).
- Les que posen coses al camí: fer servir `tdbFireSpots` i afegir la previsualització a `TD_STRUCTS` (05-atacs.js).
- Les que volen pel mapa: `roam` (`tdbRoam`), amb el grup `.fly`; a la demostració es queden dins de `world.roamBox`.

## 1. Criatures del gratacel que falten (Marc, mode `mti`, camp Dades `dad`)

- [x] **Semàfor lògic** (rara): portes AND/OR; en roig para les distraccions que complixen la condició (per exemple,
      ràpides I febles). Rara: tir bàsic amb el seu toc.
- [x] **Radar de velocitat** (èpica): multa les ràpides; més mal com més corren.
- [x] **Mapa de calor** (llegendària): els trams per on més distraccions han passat es tornen rojos i hi fa més mal.
- [x] **Bessó digital** (mítica): clona la criatura més pròxima que més mal fa, un poc més forta; cada onada canvia a una
      altra (l'anterior queda en espera). Si no en pot clonar cap, és el model normal disparant projectils normals fins
      que puga canviar.

## 2. Criatures del parc (Alba, mode `mtf`)

| Camp | Comuna / rara | Èpica | Llegendària | Mítica |
|---|---|---|---|---|
| mnt | **Dent de lleó** (comuna): llavors de vilà que planegen | **Arrel trencaasfalt**: arrels que trenquen l'asfalt davall del camí, frenen i fan mal; creixen cada onada | **Heura**: s'estén pel camí tram a tram i frena on cobrix; cada onada creix un tram | **Ailant, l'arbre del cel**: com l'Yggdrasil damunt d'una illa flotant; cada pocs tirs, núvol de fulles daurades sagrades que es repartixen pel mapa; on cauen, brollen i fan mal a les que passen durant l'onada |
| pin | **Trampa de càmera** (rara): el flaix marca la distracció i totes li peguen més | **Anemòmetre de terrat**: ràfegues que empenyen enrere | **Estació de qualitat de l'aire**: com més distraccions a l'abast, més puja l'índex (barra de colors); en roig, alerta que alenteix i fa mal a totes | **Sismògraf**: mal en zona que lleva més com més vida total hi ha dins de l'abast |
| fau | **Colom missatger** (comuna): arreplega ferralla i la llança | **Cérvol perdut a la ciutat**: llança les banyes; com més distraccions a prop, més ràpid (fins a ×2); cada pocs tirs, bot d'esglai i solta les dues banyes alhora | **Falcó pelegrí**: picat que travessa en línia totes les d'un tram | **Rat penat del pont** (home-rat-penat tecnològic): ecolocalització; l'eco rebota i salta en cadena, més mal a cada rebot |
| cns | **Punt verd** (comuna): llança envasos reciclats | **Hotel d'insectes**: abelles i marietes que piquen en zona | **Compactadora de ferralla**: arreplega la ferralla de les que moren, la premsa en un cub i el llança a la més forta (més ferralla, més mal) | **Horta urbana**: cultiva; cada onada cull i dona maná i millora les criatures del voltant (res de curar el cristall) |

- [x] **Fet el 14/12** (les 16; detall a `docs/acte2.md`, «Criatures del parc»).

Mateix procés que les del gratacel: dades a `js/td/data.js` (+ element), dibuix a `js/td/art/08-criatures-metropoli.js`
(a partir de l'esbós), rol/habilitat a `js/td/battle/`, CSS a `td/8-metropoli.css`, escena de demostració a
`js/td/demo.js`, balanç amb `W=301` (forestal), demostració comprovada, una entrada a `docs/acte2.md`.

## 3. Mons 2-6 de la Metròpoli (402-406 i 502-506, mateix traçat i enemics a les dues sales)

- [x] **Fets el 14/12** (els cinc, a les dues sales; detall a `docs/acte2.md`).

| # | Mecànica | Què passa |
|---|---|---|
| 2 | Semàfors | Trams amb semàfor: en roig els enemics es paren i s'amunteguen; en verd ixen de colp. |
| 3 | Hologrames | Anuncis hologràfics que fan enemics falsos: les criatures hi disparen i perden tirs. |
| 4 | Ferralla que es reconstruïx | Deixen ferralla en morir; si no la trenques amb mal en zona, es torna a muntar un enemic. |
| 5 | Apagons | Cada poques onades, apagada: les criatures que no estan al costat d'un generador es paren. |
| 6 | La Torre central | Món final: es puja planta a planta fins al nucli; totes les mecàniques juntes i el cap gran. |

Per a cada món: mapa propi (camí, buits, cristall a la punta del camí), la mecànica, un enemic nou temàtic (mai una
versió més forta d'un altre), dos caps amb nom (onades 30 i 50) i una peça d'equip per sala del cap de l'onada 50
(+12 % d'una estadística, com l'Antena de conill i la Corona de cables), fons (gratacel de neó / parc de ferralla, com
el món 1), `needs` del món anterior, entrades al bestiari i a `docs/acte2.md`. El 6 dona la Matrícula d'Honor del
planeta i desbloqueja el que toque (com el Cor de l'Abisme).

## 4. Al final

- [x] Matrícules d'Honor de la Metròpoli: Ciutat intel·ligent (406) i Selva urbana (506) (14/12; només la del món 6).
- [ ] Balanç de tots els mons amb `python tools/td-progres.py mti` / `mtf` i de les criatures amb `tools/td-bot.py`.
- [ ] `TD_METRO_LIVE` es queda `false` fins que l'usuari ho diga.
- [ ] Comprovacions: errors de pàgina 0, demostracions (`tools/td-demo-check.py`), sense scroll horitzontal a 1440 /
      820 / 390, el flux de la Metròpoli sencer.
