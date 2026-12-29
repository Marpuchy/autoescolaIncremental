// ===== DEMOSTRACIÓ DEL GRIMORI: el combat de veritat, en petit =====
// El grimori obri tddemo.html?d=<criatura> en un iframe. Ací corre el mateix codi del combat (battle.js) amb un món
// fet a mida perquè es veja bé l'arma: el camí, on va la criatura, quines amigues té al costat i quines distraccions
// passen. No guarda res (ni l'estudi ni l'autoescola): tot és una partida nova en memòria.

let tdRoom = "informatic";
let tdDevSpeed = 1;                       // (de la consola dev, que ací no es carrega)
function toast() {}                       // a la demostració no hi ha avisos
tdSave = () => {};                        // ni es guarda res
const TD_DEMO_ID = new URLSearchParams(location.search).get("d");
const TD_DEMO_PHASE = new URLSearchParams(location.search).has("w") ? Math.max(0, Math.min(4, Number(new URLSearchParams(location.search).get("w")) | 0)) : null; // (la Matrícula a l'Abisme: la seua fase)

// Camins (coordenades del mapa 1600×900). view: el tros que es veu (proporció ~1,4, com el requadre del llibre),
// centrat en la criatura; les distraccions entren per la dreta
const TD_DEMO_ROAD = [[1400, 470], [-160, 470]];                                   // un camí recte de dreta a esquerra
const TD_DEMO_U = [[1640, 300], [330, 300], [330, 640], [1760, 640]];              // dos trams, un damunt de l'altre

// Escenaris: per criatura i, si no n'hi ha, per rol. slots: on va cada criatura (la primera és la que es mostra);
// allies: les amigues; spawn: [distraccions que ixen juntes, segons entre grups]; gap: segons entre les d'un grup.
const TD_DEMO_SCENES = {
  default:   { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio"], 1.3] },
  // (29/12) la Forja
  parabola:  { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[720, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio"], 2.2], gap: 0.4 },
  compcalent:{ view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[720, 330]], spawn: [["procrastinacio", "notificacio"], 2.4], gap: 0.8 },
  soldador:  { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[720, 330]], spawn: [["procrastinacio", "notificacio", "notificacio"], 2.4], gap: 0.6 },
  portanot:  { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[720, 330]], spawn: [["procrastinacio"], 3] },
  violeta:   { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[720, 330]], spawn: [["notificacio", "procrastinacio", "notificacio"], 2.2], gap: 0.5 },
  mostracendra: { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[720, 330]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 2.2], gap: 0.3 },
  sarglava:  { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[720, 330]], spawn: [["notificacio", "procrastinacio", "notificacio"], 2.2], gap: 0.6 },
  lliri:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[720, 330]], spawn: [["notificacio", "procrastinacio", "notificacio"], 5], gap: 0.6 }, // (amb una pausa: es veu com es torna a tancar)
  fourier: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "procrastinacio"], 3.6], gap: 0.4 },
  bucleforja: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.6], gap: 0.6 },
  valvula: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330], [450, 330]], allies: ["soldador"], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.6], gap: 0.4 },
  arbredec: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["procrastinacio", "notificacio", "procrastinacio", "notificacio"], 3.6], gap: 0.5 },
  tajinaste: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[760, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.6], gap: 0.35 },
  drontermic: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330], [860, 330]], allies: ["milafoc"], spawn: [["notificacio", "procrastinacio", "notificacio", "procrastinacio"], 3.6], gap: 0.6 }, // (el Milà encén el camí: es veu com tria les que cremen)
  caragolvolc: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330], [450, 330]], allies: ["violeta"], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.6], gap: 0.5 },
  lorenz: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  recollector: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330], [450, 330]], allies: ["compcalent"], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  martellpilo: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  markov: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  sequoia: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330], [860, 330]], allies: ["lliri"], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  guaita: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  iguanarosa: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  espasaplata: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  fenix: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  drackernel: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  altforn: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330], [860, 330]], allies: ["martellpilo"], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  maxwell: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  drago: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  mapacolades: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  salamandra: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  primerbosc: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  tempestafoc: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  golemferralla: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  grancampana: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  esfinxfoc: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  bocalava: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  zepeli: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  basilisc: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  jardinectar: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.45 },
  milafoc: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.6], gap: 0.5 },
  // (23/12) la Glacera
  flockoch:  { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[720, 330]], spawn: [["procrastinacio", "notificacio", "procrastinacio"], 2.4], gap: 0.6 },
  dissipador:{ view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[720, 330], [560, 330], [880, 330]], allies: ["pingui", "flockoch"], spawn: [["notificacio", "procrastinacio", "notificacio"], 2.2], gap: 0.5 }, // (les dues del costat, refredades)
  termometre:{ view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[840, 330], [600, 330]], allies: ["pingui"], spawn: [["procrastinacio", "notificacio", "notificacio"], 2.6], gap: 0.6 },
  avetnevat: { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[720, 330]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 1.8], gap: 0.3 },
  guineuaurora: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.4 },
  llopgel: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.4 },
  canorails: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.4 },
  granarxivera: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.4 },
  drachivern: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.4 },
  fenrir: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.4 },
  parcgel: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.4 },
  erugaexp: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330], [450, 330]], allies: ["avetnevat"], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.6 },
  mamut: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.35 },
  ieti: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.35 },
  aurora: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.35 },
  oracle: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.35 },
  esperit: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.35 },
  globus: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.35 },
  osblanc: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.35 },
  llavors: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330], [450, 330], [860, 330]], allies: ["avetnevat", "raquetes"], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.35 },
  iceberg:   { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["procrastinacio", "notificacio", "procrastinacio", "notificacio", "notificacio"], 2.6], gap: 0.5 },
  commitgel: { view: [340, 130, 840, 582], path: [[1300, 470], [340, 470], [340, 1200]], slots: [[600, 330]], spawn: [["procrastinacio", "notificacio", "procrastinacio"], 3], gap: 0.8 },
  maglev:    { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.6], gap: 0.5 },
  testimoni: { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330], [440, 330], [860, 330]], allies: ["gossos", "superconductor"], spawn: [["procrastinacio", "procrastinacio", "notificacio", "procrastinacio"], 2.2], gap: 0.6 }, // (les capes agafen el color de les altres dues)
  bedolls:   { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.4 },
  cabana:    { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330], [450, 330], [850, 330]], allies: ["avetnevat", "raquetes"], spawn: [["notificacio", "procrastinacio", "notificacio", "procrastinacio"], 2.2], gap: 0.5 }, // (les dues del costat, amb el caliu)
  llops:     { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330], [450, 330], [850, 330]], allies: ["raquetes", "llebreartica"], spawn: [["procrastinacio", "notificacio", "procrastinacio"], 2.4], gap: 0.8 }, // (amb dues a prop, quatre llops)
  mesquers:  { view: [340, 130, 840, 582], path: TD_DEMO_ROAD, slots: [[640, 330], [840, 330]], allies: ["avetnevat"], spawn: [["notificacio", "procrastinacio", "notificacio", "procrastinacio", "notificacio"], 2.4], gap: 0.4 },
  guineu:    { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.4 },
  gossos:    { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.6], gap: 0.6 },
  superconductor: { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.4 },
  mussol:    { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330], [860, 330]], allies: ["termometre"], spawn: [["procrastinacio", "notificacio", "procrastinacio", "notificacio"], 2.6], gap: 0.6 }, // (el Termòmetre marca: es veu quan la XOR es complix i quan no)
  barrerallaus: { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.6], gap: 0.4 },
  sondaneu:  { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[720, 330], [540, 330]], allies: ["raquetes"], spawn: [["procrastinacio", "procrastinacio", "notificacio"], 3], gap: 0.7 },
  linx:      { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.6], gap: 0.5 },
  ren:       { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.4 },
  raquetes:  { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[720, 330]], spawn: [["procrastinacio"], 3.4] },
  llebreartica: { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[720, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio"], 2.2], gap: 0.6 },
  // (20/12) les Úniques: la Granoteta reina amb dues amigues (l'aura i el decret), el Tió amb un grup atapeït (el confeti)
  granreina: { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330], [480, 330], [800, 330]], allies: ["vector", "vector"], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio", "notificacio"], 2.4], gap: 0.35 },
  estrellareis: { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "procrastinacio", "notificacio"], 2.4], gap: 0.4 },
  tioreis:   { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "notificacio", "notificacio", "procrastinacio", "notificacio", "notificacio"], 2.2], gap: 0.22 },
  tio:       { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "notificacio", "notificacio", "procrastinacio", "notificacio", "notificacio"], 2.2], gap: 0.22 },
  // (28/12) les de l'Estació: aire damunt per al picat del Falcó, i camí per davant per a la Manta, que plana cap a l'entrada
  falcosolar: { view: [300, 60, 880, 610], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.45 },
  mantalba:  { room: "forestal", view: [440, 90, 960, 665], path: TD_DEMO_ROAD, slots: [[700, 330]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio", "notificacio", "notificacio"], 2.2], gap: 0.3 },
  // Matrícules d'Honor de l'Abisme
  espiral:     { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["procrastinacio", "notificacio", "notificacio", "procrastinacio", "notificacio"], 3], gap: 0.5 },
  // (15/12) el Cranc del camió del fem: les de metall deixen ferralla a terra; l'arreplega i, amb 5, fa la recollida
  observatoriMetro: { view: [380, 150, 780, 540], path: [[1400, 470], [300, 470]], slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.2], gap: 0.35 },
  tonyinesMetro: { view: [380, 150, 780, 540], path: [[1400, 470], [300, 470]], slots: [[640, 330]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio", "notificacio", "notificacio"], 2], gap: 0.3 },
  crancreialMetro: { view: [380, 150, 780, 540], path: [[1400, 470], [300, 470]], slots: [[600, 320]], spawn: [["patinet", "robotferralla", "lladre", "patinet", "robotferralla", "patinet"], 1.8], gap: 0.3 },
  // (15/12) les Matrícules noves de la Metròpoli: la Nau entre hologrames (holo: cada quants segons en salten dos)
  nauping:     { view: [380, 150, 780, 540], path: [[1400, 470], [300, 470]], slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.4, holo: 3 },
  gratacel:    { view: [380, 150, 780, 540], path: [[1400, 470], [300, 470]], slots: [[640, 330]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio", "notificacio", "notificacio"], 2.2], gap: 0.3 },
  mecha:       { view: [380, 150, 780, 540], path: [[1400, 470], [300, 470]], slots: [[640, 330]], spawn: [["patinet", "notificacio", "robotferralla", "notificacio", "patinet", "notificacio"], 2.2], gap: 0.3 },
  parallamps:  { view: [380, 150, 780, 540], path: [[1400, 470], [300, 470]], slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "notificacio"], 2.2], gap: 0.35 },
  riurenat:    { view: [380, 150, 780, 540], path: [[1400, 470], [300, 470]], slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "notificacio"], 2.2], gap: 0.35 },
  gatscarrer:  { view: [380, 150, 780, 540], path: [[1400, 470], [300, 470]], slots: [[640, 330]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio", "notificacio", "notificacio"], 2.2], gap: 0.35 },
  crancreial:  { view: [380, 150, 780, 540], path: [[1400, 470], [300, 470]], slots: [[600, 320]], spawn: [["notificacio", "notificacio", "notificacio", "procrastinacio", "notificacio"], 2.4], gap: 0.3 },
  dijkstra:    { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[600, 340]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio", "notificacio", "notificacio"], 2.6], gap: 0.3, dark: [[0.1, 0.9]] },
  observatori: { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 2.6], gap: 0.5, dark: [[0.1, 0.9]] },
  tonyines:    { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio", "procrastinacio"], 2.6], gap: 0.3 },
  anell:       { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330], [500, 330]], allies: ["coralgit"], spawn: [["notificacio", "notificacio", "notificacio", "notificacio", "procrastinacio"], 2.6], gap: 0.3 },
  geotermica:  { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330], [500, 330]], allies: ["coralgit"], spawn: [["notificacio", "notificacio", "notificacio", "notificacio", "procrastinacio"], 2.6], gap: 0.3,
                 vents: { at: [[470, 230], [810, 230], [900, 300]], every: 6, on: 2, r: 200 } }, // (08/12: amb fumaroles, perquè es veja que el mal s'acumula)
  hidra:       { view: [400, 130, 760, 540], path: [[1260, 470], [-160, 470]], slots: [[640, 330]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio", "notificacio"], 2.2], gap: 0.3, dark: [[0.1, 0.9]],
                 vents: { at: [[500, 600], [800, 600]], every: 6, on: 2, r: 220 } }, // (amb fumaroles: en erupció, dispara doble)
  balenaremoli:{ view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.4 },
  clinica:     { view: [400, 120, 720, 500], path: [[1260, 470], [-160, 470]], slots: [[720, 330], [540, 330]], allies: ["bancpeixos"], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 2.4], gap: 0.45 },
  boscsubmari: { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio", "procrastinacio"], 2.8], gap: 0.4 },
  fib:       { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 2.4], gap: 0.4 },
  taylor:    { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 2.4], gap: 0.35 },
  limit:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["procrastinacio", "notificacio", "notificacio"], 4], gap: 0.8 },
  catch:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["procrastinacio", "procrastinacio"], 3], gap: 0.8 },
  gc:        { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320], [820, 320]], allies: ["coralgit"], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 2], gap: 0.3 },
  async:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["procrastinacio", "notificacio"], 3], gap: 0.8 },
  ac:        { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["procrastinacio", "notificacio", "notificacio"], 3], gap: 0.4 },
  tidal:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "procrastinacio", "notificacio"], 2.6], gap: 0.6, currents: [[200, 1400, 1.4]] }, // amb corrent: més força
  sonar:     { view: [380, 150, 800, 560], path: TD_DEMO_ROAD, slots: [[520, 320]], spawn: [["notificacio", "notificacio", "procrastinacio"], 2.4], gap: 0.9 },
  kmeans:    { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio", "notificacio"], 3], gap: 0.25 },
  bigdata:   { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320], [820, 320]], allies: ["estrellagraf"], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 2.4], gap: 0.3 },
  learn:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "scroll"], 2.6], gap: 0.5 },
  seedbed:   { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "procrastinacio"], 3], gap: 0.6 },
  escorpora: { view: [420, 150, 720, 500], path: [[1260, 470], [-160, 470]], slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio"], 2.2], gap: 0.5 },
  taurobalena: { view: [400, 130, 760, 540], path: [[1260, 470], [-160, 470]], slots: [[640, 330]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio", "notificacio"], 2.2], gap: 0.35 },
  gambapistola: { view: [420, 150, 720, 500], path: [[1260, 470], [-160, 470]], slots: [[640, 330]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 2.2], gap: 0.4 },
  biorock:   { view: [420, 150, 720, 500], path: [[1260, 470], [-160, 470]], slots: [[640, 330]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio", "notificacio"], 2.2], gap: 0.3 },
  corredor:  { view: [400, 120, 720, 500], path: [[1260, 470], [-160, 470]], slots: [[720, 330], [540, 330]], allies: ["bancpeixos"], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 2.4], gap: 0.45 },
  santuari:  { view: [360, 130, 820, 560], path: [[1300, 470], [-160, 470]], slots: [[640, 320]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio", "notificacio"], 2.2], gap: 0.35 },
  secchi:    { dark: [[0.32, 0.62]], view: [420, 150, 720, 500], path: [[1260, 470], [-160, 470]], slots: [[640, 320]], spawn: [["notificacio", "procrastinacio", "notificacio"], 2.4], gap: 0.6 },
  ctd:       { view: [420, 150, 720, 500], path: [[1260, 470], [-160, 470]], slots: [[640, 320]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 2.4], gap: 0.45 },
  walker:    { view: [380, 150, 800, 560], path: [[1300, 470], [-160, 470]], slots: [[600, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio"], 2.6], gap: 0.5 },
  reef:      { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 3], gap: 0.5 },
  kelpnet:   { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio", "procrastinacio"], 2.8], gap: 0.4 },
  coral:     { view: [380, 150, 800, 560], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio", "procrastinacio", "notificacio"], 2.6], gap: 0.35 },
  transect:  { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[820, 330], [600, 330]], allies: ["bancpeixos"], spawn: [["notificacio", "notificacio", "notificacio"], 2.8], gap: 0.5 },
  crowd:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio", "notificacio", "notificacio"], 2.2], gap: 0.3 },
  reserve:   { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[820, 330], [600, 330]], allies: ["posidonia"], spawn: [["notificacio", "procrastinacio", "notificacio"], 3], gap: 0.6 },
  amp:       { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[600, 320], [790, 320]], allies: ["hipocamp"], spawn: [["notificacio", "notificacio", "procrastinacio"], 3], gap: 0.6 }, // el cable fins a la del costat
  graph:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[620, 320]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio", "notificacio"], 3.2], gap: 0.25 },
  fractal:   { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 340]], spawn: [["notificacio", "notificacio", "notificacio", "procrastinacio", "notificacio"], 3.4], gap: 0.4 }, // (el Fractal de neó: en grup, perquè es dividisca)
  torre:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 340]], spawn: [["procrastinacio", "notificacio", "notificacio", "procrastinacio"], 2.6], gap: 0.6 }, // (el Rellotge: que n'hi haja moltes passant quan rebobina)
  debug:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 340]], spawn: [["notificacio", "notificacio", "notificacio"], 2.6], gap: 0.8 }, // (el Dron depurador: en fila, perquè la de darrere caiga al breakpoint)
  ping:      { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 300]], spawn: [["procrastinacio", "notificacio"], 2.4], gap: 1 }, // (el Satèl·lit de ping)
  git:       { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 340]], spawn: [["procrastinacio", "notificacio", "notificacio"], 2.4], gap: 0.5 }, // (el Git: n'hi ha d'haver de dos en dos per al merge)
  escala:    { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 340]], spawn: [["notificacio", "notificacio", "notificacio"], 2.4], gap: 0.5 }, // (l'Escala mecànica)
  grua:      { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 340]], spawn: [["notificacio", "notificacio", "notificacio", "procrastinacio"], 2.6], gap: 0.4 }, // (la Grua torre: en grup, perquè la biga en pille moltes)
  accel:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 340]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 2.6], gap: 0.4 }, // (l'Accelerador: en grup, per a la col·lisió)
  semafor:   { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 340]], spawn: [["patinet", "notificacio", "procrastinacio", "patinet"], 2.4], gap: 0.6 }, // (14/12) patinets: ràpids i febles, el roig els para // (el Semàfor lògic)
  radar:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 340]], spawn: [["patinet", "procrastinacio", "notificacio", "patinet"], 2.4], gap: 0.5 }, // (14/12) patinets ràpids: la multa // (el Radar: de velocitats diferents)
  heat:      { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 340]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 1.6], gap: 0.3 }, // (el Mapa de calor: molt de trànsit, que s'escalfe)
  // (14/12) el parc: les distraccions que calen perquè es veja l'habilitat; les que afeblixen (marquen, alenteixen) van
  // abans (també a la Boia del transecte, la Reserva i l'Àguila) (a la dreta: el camí va de dreta a esquerra) i l'aliada que en trau profit, després
  qualitat:  { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[820, 330], [560, 330]], allies: ["colom"], spawn: [["notificacio", "notificacio", "notificacio", "notificacio", "notificacio", "notificacio", "notificacio", "notificacio", "notificacio", "notificacio", "procrastinacio"], 3.4], gap: 0.2 }, // (moltes alhora: l'índex puja al roig i salta l'alerta)
  trampa:    { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[840, 330], [560, 330]], allies: ["colom"], spawn: [["procrastinacio", "notificacio", "notificacio"], 3], gap: 0.6 }, // (el flaix marca la forta; el colom, després, hi pega més)
  sismograf: { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["procrastinacio", "procrastinacio", "notificacio", "notificacio", "notificacio", "procrastinacio"], 3.4], gap: 0.3 }, // (molta vida junta: la sacsejada fa més mal)
  cervolciutat: { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio", "notificacio", "notificacio", "notificacio"], 3], gap: 0.25 }, // (moltes a prop: es posa nerviós)
  hotel:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio", "notificacio"], 2.8], gap: 0.22 }, // (en grup: la picada en zona)
  mapatxe:   { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[720, 330], [540, 330]], allies: ["colom"], spawn: [["procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3], gap: 0.5 }, // (roba a la forta; el colom, després, hi pega més)
  ratpenat:  { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio", "notificacio"], 3], gap: 0.35 }, // (l'eco salta d'una a l'altra)
  compactadora: { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[600, 330], [840, 330]], allies: ["dentlleo"], spawn: [["patinet", "robotferralla", "lladre", "patinet", "robotferralla"], 2.2], gap: 0.35 }, // (15/12) les de metall deixen peces de ferralla a terra: la premsa les arreplega i, amb 5, fa la ulti
  horta:     { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330], [470, 330], [810, 330]], allies: ["dentlleo", "colom"], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 3], gap: 0.45 }, // (les del costat reben la millora de la collita)
  heura:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 3], gap: 0.4 },
  arrel:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 3], gap: 0.4 },
  ailant:    { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "notificacio", "notificacio", "procrastinacio", "notificacio"], 3], gap: 0.4 },
  selvaurbana: { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "notificacio", "notificacio", "procrastinacio", "notificacio"], 3], gap: 0.35 },
  ciutatintel: { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio", "notificacio"], 2.4], gap: 0.3 },
  besso:     { view: [380, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 330], [500, 330]], allies: ["engranatge"], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 2.4], gap: 0.4 }, // (el Bessó: clona l'Engranatge del costat)
  gear:      { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 360]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 3], gap: 0.35 }, // (l'Engranatge π: en grups, perquè la ràfega de la volta en pille moltes)
  integral:  { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["procrastinacio", "notificacio"], 3.6], gap: 0.9 }, // les lentes acumulen més àrea
  split:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[620, 320]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 3.4], gap: 0.3 },
  pierce:    { view: [200, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[380, 330]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 3.6], gap: 0.3 },
  aoe:       { view: [440, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[680, 320]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 3.4], gap: 0.22 },
  pulse:     { view: [460, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[700, 320]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 3], gap: 0.25 },
  smart:     { path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "procrastinacio", "notificacio"], 3.4], gap: 0.5 },
  execute:   { path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["procrastinacio"], 3.5] },
  stacks:    { path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio"], 2.6], gap: 0.4 },
  line:      { view: [560, 180, 760, 540], path: TD_DEMO_U, slots: [[980, 470]], spawn: [["notificacio", "notificacio"], 1.8], gap: 0.6 },
  mark:      { view: [400, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[560, 320], [880, 320]], allies: ["pi"], spawn: [["procrastinacio", "notificacio", "notificacio"], 3.6], gap: 0.6 },
  lambda:    { path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 3.6], gap: 0.4 },
  chain:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[600, 320]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 4], gap: 0.4 }, // onades de 4 juntes
  slow:      { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio"], 3.4], gap: 0.8 },
  clock:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 300]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 3.6], gap: 0.55 },
  hook:      { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["son", "meme"], 5], gap: 1.4 },
  swarm:     { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["meme", "son", "meme"], 3.6], gap: 0.9 },
  bellow:    { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 330]], spawn: [["son", "meme", "son", "meme"], 3.2], gap: 0.7 },
  capacitor: { view: [420, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 5], gap: 0.3 },
  samara:    { view: [40, 120, 1000, 700], path: TD_DEMO_ROAD, slots: [[180, 320]], spawn: [["notificacio"], 1.6] },
  carrasca:  { view: [400, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[560, 320], [880, 320]], allies: ["pi"], spawn: [["notificacio", "notificacio", "notificacio"], 3], gap: 0.25 },
  // Matrícula d'Honor: el dron ix a volar damunt de les distraccions; el Pi Mare amb una Carrasca i un Contrafoc al costat
  // (les arrels arriben a la Carrasca, que és de natura); el processador i el spaghetti, amb grups per a saltar i rebotar
  dron:      { view: [300, 110, 1120, 800], path: TD_DEMO_ROAD, slots: [[640, 300]], spawn: [["notificacio", "notificacio", "procrastinacio"], 3.2], gap: 0.6 },
  pimare:    { view: [440, 170, 760, 530], path: TD_DEMO_ROAD, slots: [[640, 320], [960, 320]], allies: ["carrasca"], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 3.2], gap: 0.3 },
  quantic:   { view: [420, 170, 720, 500], path: TD_DEMO_ROAD, slots: [[620, 320]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio", "notificacio"], 4], gap: 0.35 },
  spaghetti: { view: [420, 170, 720, 500], path: TD_DEMO_ROAD, slots: [[620, 320]], spawn: [["notificacio", "procrastinacio", "notificacio", "notificacio"], 3.6], gap: 0.45 },
  projecte:  { view: [260, 110, 1060, 740], path: TD_DEMO_ROAD, slots: [[640, 320], [380, 320], [900, 320], [1160, 320]], allies: ["carrasca", "contrafoc", "anells"],
               spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 3.2], gap: 0.35 },
  // Lògica i dades: la llei, contra una de molta vida (es veu créixer l'histograma); els quantificadors, amb un grup
  // escampat (el ∀ els toca a totes); el Montecarlo, amb dues amigues per a repartir-los les millores
  veritat:   { path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio"], 3], gap: 0.7 },
  grans:     { path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["procrastinacio"], 4.5] },
  quantif:   { view: [380, 150, 760, 530], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio", "notificacio", "notificacio"], 4], gap: 0.5 },
  montecarlo:{ view: [360, 150, 780, 540], path: TD_DEMO_ROAD, slots: [[640, 320], [440, 320], [840, 320]], allies: ["sumador", "puntcoma"], spawn: [["notificacio", "notificacio", "notificacio", "notificacio"], 3], gap: 0.4 },
  // Conservació: la gla rebota en grups; la micorriza, connectada a dues amigues; el pont, damunt del camí; les flors, al camí
  gla:       { path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio"], 3], gap: 0.35 },
  micorriza: { view: [380, 150, 760, 530], path: TD_DEMO_ROAD, slots: [[640, 320], [440, 320], [840, 320]], allies: ["pi", "prismatics"], spawn: [["notificacio", "notificacio", "notificacio"], 3], gap: 0.5 },
  ecoducte:  { path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 2.6], gap: 0.5 },
  // Matrícules del món 3: la Turing escriu bits a un grup; l'ós ix del cau i corre pel camí
  turing:    { view: [380, 150, 760, 530], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 3.4], gap: 0.5 },
  os:        { view: [300, 120, 900, 630], path: TD_DEMO_ROAD, slots: [[560, 300]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 3.2], gap: 0.6 },
  matriu:    { view: [200, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[380, 330]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio"], 3.6], gap: 0.3 },
  vm:        { view: [200, 150, 720, 500], path: TD_DEMO_ROAD, slots: [[380, 330]], spawn: [["notificacio", "notificacio", "notificacio", "procrastinacio", "notificacio"], 3], gap: 0.35 },
  sumatori:  { view: [600, 150, 760, 540], path: TD_DEMO_ROAD, slots: [[1000, 340]], spawn: [["procrastinacio", "procrastinacio", "notificacio"], 3.4], gap: 0.9 },
  brigada:   { view: [120, 120, 1100, 760], path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "procrastinacio", "notificacio", "notificacio"], 3], gap: 0.5 },
  aguila:    { view: [220, 60, 1180, 843], path: TD_DEMO_ROAD, slots: [[700, 320], [440, 320]], allies: ["pi"], spawn: [["procrastinacio", "notificacio", "notificacio", "procrastinacio"], 3.4], gap: 0.6 },
  xarxa:     { view: [300, 130, 900, 620], path: TD_DEMO_ROAD, slots: [[640, 320], [400, 320], [880, 320]], allies: ["pi", "prismatics"], spawn: [["notificacio", "notificacio", "notificacio", "procrastinacio"], 3], gap: 0.5 },
  microreserva: { path: TD_DEMO_ROAD, slots: [[640, 320]], spawn: [["notificacio", "notificacio", "notificacio"], 3], gap: 0.6 },
};

// (24/12, Marc) les distraccions de la demostració són les del planeta de la criatura: cada grup, les d'un món. Només canvia el dibuix (i la
// grandària): les escenes estan ajustades a la vida i la velocitat de la Notificació i la Procrastinació, i els trucs de cada món taparien l'habilitat
function tdDemoSkins() {
  const seen = new Set(tdPlanetOf(tdRoom) === "terra" ? ["scroll"] : ["notificacio", "procrastinacio", "scroll"]), own = [];
  for (const w of TD_WORLDS) if (w.mode === tdRoom && !w.event && !w.secret && !w.primavera && w.waves) for (const [k] of w.waves.flat()) { const e = TD_ENEMIES[k]; if (seen.has(k) || !e || e.boss || e.xmas) continue; seen.add(k); own.push(k); }
  own.sort((a, b) => TD_ENEMIES[a].hp - TD_ENEMIES[b].hp); const m = Math.ceil(own.length / 2);
  return own.length ? { notificacio: own.slice(0, m), procrastinacio: own.slice(m).length ? own.slice(m) : own } : null;
}

function tdDemoBoot() {
  if (!TD_DEFENDERS[TD_DEMO_ID]) return;
  tdMhApply();
  const d = TD_DEFENDERS[TD_DEMO_ID];
  const mtMH = typeof TD_DEMO_PHASE === "number" && typeof TD_MH_METRO_DATA !== "undefined" && !!TD_MH_METRO_DATA[TD_DEMO_ID]; // (15/12) les de l'Abisme amb fase: a la Metròpoli
  const glMH = typeof TD_DEMO_PHASE === "number" && !mtMH && tdPlanetOf(tdModeOf(TD_DEMO_ID)) === "metropoli"; // (les de la Metròpoli amb fase: a la Glacera)
  const foMH = typeof TD_DEMO_PHASE === "number" && !!tdForjaForma(TD_DEMO_ID); // (les de la Glacera amb fase: a la Forja)
  tdRoom = foMH ? (tdModeOf(TD_DEMO_ID) === "gli" ? "fji" : "fjf") : mtMH ? (tdModeOf(TD_DEMO_ID) === "abi" ? "mti" : "mtf") : glMH ? (tdModeOf(TD_DEMO_ID) === "mti" ? "gli" : "glf") : tdModeOf(TD_DEMO_ID);
  const scene0 = (TD_DEMO_PHASE >= 3 && TD_DEMO_SCENES[TD_DEMO_ID + "Metro"]) || TD_DEMO_SCENES[TD_DEMO_ID] || // (15/12) les fases 3-4 a la Metròpoli poden tenir la seua
    TD_DEMO_SCENES[d.special?.type === "align" ? "lambda" : d.role] || TD_DEMO_SCENES.default;
  // (a la Metròpoli no hi ha corrents ni fumaroles de l'Abisme)
  if (scene0.room) tdRoom = scene0.room; // (una Única no és de cap sala: la seua demostració, on toca)
  const scene = mtMH ? (({ currents, vents, ...rest }) => rest)(scene0) : scene0;
  const ids = [TD_DEMO_ID, ...(scene.allies || [])];
  td = tdNewState();
  td.owned = Object.fromEntries(ids.map(id => [id, { copies: 1, level: 1, stars: 1 }]));
  td.team = ids.slice(); td.uniqTeam = { [tdRoom]: ids.filter(tdUniq) }; // (les Úniques van a part)
  if ((mtMH || glMH || foMH) && typeof tdA2Carry === "undefined") window.tdA2Carry = () => TD_DEMO_ID; // (la que t'has endut de l'Abisme: va al deck de la Metròpoli; la demostració no carrega act2.js)
  // el món de la demostració: el cristall i l'estudiant queden fora de la vista
  // (14/12) el fons del planeta de la criatura (l'Abisme, la Metròpoli), no sempre el de la Terra
  const PL = TD_MODE_PLANET[tdRoom], planet = PL === "forja" ? { forja: true, fons: tdRoom === "fjf" ? "pratcendra" : "moll" } : PL === "glacera" ? { glac: true } : PL === "metropoli" ? { metro: true } : PL === "abisme" ? { abyss: true } : {};
  const world = { id: 999, mode: tdRoom, name: "Demostració", ...planet, path: scene.path, slots: scene.slots, crystal: [-300, 470], student: [-420, 900], waves: [[]], ...(scene.currents ? { currents: scene.currents } : {}), ...(scene.vents ? { vents: scene.vents } : {}), ...(!mtMH && !glMH && !foMH && (scene.currents || d.mode === "abi" || d.mode === "abf" || typeof TD_DEMO_PHASE === "number") ? { abyss: true } : {}) }; // les de l'Abisme, al fons del mar
  // les que tenen a veure amb la llum (fan llum, veuen a fosques o hi pegen): la demostració és a fosques. Les d'ombra que
  // no hi veuen, no (08/12: a fosques no podien pegar a res i la demostració no ensenyava l'arma)
  // (una llum que només fa un flaix en disparar —l'Anell de corrent— no destapa res abans: a fosques no dispararia)
  if ((d.light && !(d.light.flash && !d.hitsDark)) || d.seesDark || d.hitsDark || d.secchi || d.obs || (d.abyss && d.el2 === "llum")) world.demoDark = scene.dark || [[0.15, 0.55]];
  world.roamBox = scene.view || TD_DEMO_SCENES.default.view; // (les que volen pel mapa —el Dron depurador, el Satèl·lit— no ixen del requadre)
  TD_WORLDS.push(world);
  tdOpenBattle(999);
  // la vista s'acosta a on passa tot (el combat sencer seria massa menut dins del llibre)
  const view = (scene.view || TD_DEMO_SCENES.default.view).join(" ");
  const fit = () => tdbSetView(view);
  fit();
  addEventListener("resize", () => setTimeout(fit, 0));
  tdb.god = true; tdb.mana = 1e9; tdb.wave = 1; tdb.demo = true;
  ids.forEach((id, i) => tdbPlace(i, id));
  // la demostració comença amb tot carregat a la meitat (l'habilitat especial, el tic doble del Rellotge, les piles de
  // l'Stack, la càrrega del Condensador) i després va al ritme de debò
  const main = Object.values(tdb.towers).find(t => t.id === TD_DEMO_ID);
  if (d.special) main.shots = Math.floor(d.special.every / 2);
  if (d.role === "clock") main.ticks = Math.floor(d.every / 2);
  if (d.role === "stacks") main.stacks = Math.floor(d.stacks / 2);
  if (d.role === "capacitor") main.charge = 0.5;
  if (d.role === "bridge") main.crossed = Math.floor(d.special.every / 2);
  if (d.role === "buffer") main.buffT = d.buff.every / 2;
  if (d.sigma) { main.sig = Math.floor(d.sigma.every / 2); main.svg?.style.setProperty("--ramp", main.sig); }
  // les distraccions passen en grups, una vegada i una altra (com a la primera onada)
  const [group, every] = scene.spawn, gap = scene.gap || 0.4;
  let next = 0, lot = -1; const skins = tdDemoSkins(), spawn0 = tdbSpawn;
  if (skins) tdbSpawn = (type, ...a) => { const base = TD_ENEMIES[type], L = skins[type] || (glMH ? skins[base.hp > 50 ? "procrastinacio" : "notificacio"] : null); if (!L) return spawn0(type, ...a);
    const art = L[lot % L.length], look = tdEnemy(art); TD_ENEMIES[type] = { ...base, art: TD_ENEMIES[art].art || art, size: look.size, name: look.name }; try { return spawn0(type, ...a); } finally { TD_ENEMIES[type] = base; } };
  const spawn = () => {
    if (!tdb) return;
    if (tdb.time >= next) {
      next = tdb.time + every; lot++;
      group.forEach((type, i) => tdb.spawnQueue.push([type, i ? gap : 0.01]));
    }
    if (scene.holo && typeof tdbHoloSpawn === "function" && tdb.time >= (tdb.demoHoloT ?? 1.5)) { tdb.demoHoloT = tdb.time + scene.holo; // (els hologrames, com al món 3)
      const P = tdb.paths[0]; for (const k of [0.22, 0.3]) tdbHoloSpawn("notificacio", P.total * k, P); }
    tdb.mana = 1e9;
    requestAnimationFrame(spawn);
  };
  requestAnimationFrame(spawn);
  try { parent !== window && parent.postMessage({ tdDemo: TD_DEMO_ID }, "*"); } catch (e) { /* (sense pare) */ } // (14/12) el grimori sap que ha arrancat
}
tdDemoBoot();
