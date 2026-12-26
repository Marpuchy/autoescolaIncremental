// ===== ESTUDI: els nivells secrets de l'Estació (26/12): mons, distraccions i caps =====
// Pla: docs/pendent-estacio.md. Un nivell secret és un món més de TD_WORLDS amb secret: n (la peça que guarda, 1-7). Té les onades
// escrites una a una (30) i no es pot jugar ni ix a cap llista fins que es descobrix (js/td/nivells.js).
// Id: 101n (Informàtica) i 111n (Forestal). mode: la sala del planeta on és; s'hi juga amb el seu equip.
//   silenci  el soroll dels tirs ompli una barra; plena, callen les que més n'han fet (js/td/battle/24-silenci.js)
//   hp i waveMana  s'hi arriba amb l'equip de la Glacera i són només 30 onades: calibrat amb tools/td-secret.py i les partides de veritat (26/12)
//   fons     el dibuix del mapa (TDB_FONS, js/td/battle/25-estacio-fons.js)

// n onades a partir de deu de mostra: cada vegada més distraccions; a la 10 i a la 20, una gegant; a l'última, el cap
function tdOnadesSecret(mostra, gegant, cap, n = 30) {
  return Array.from({ length: n }, (_, i) => {
    const k = 1 + 0.045 * i, W = mostra[i % mostra.length].map(([t, c, g]) => [t, Math.max(1, Math.round(c * k)), +(g / Math.sqrt(k)).toFixed(2), ""]);
    if (i === n - 1) W.push([cap.split(":")[0], 1, 1, cap.split(":")[1] || ""]); /* (cap:forma, si no ix com sempre) */ else if (i % 10 === 9) W.push([gegant, 1, 1, "giant"]);
    return W;
  });
}

// (estacio: no ixen al bestiari fins que se n'ha vist una)
Object.assign(TD_ENEMIES, {
  // ---- nivell 1, el silenci. soroll: el que ompli la barra cada segon que és al mapa; crit i vibra: de colp, cada tant
  xiuxiueig:  { name: "Xiuxiueig", hp: 62, speed: 58, lives: 1, mana: 5, saber: 3, size: 78, estacio: true, soroll: 0.5, weak: "foc", strong: "arca",
                why: "És de paper: una espurna i avall. De màgia, en porta el llibre ple.",
                lore: "Només volia dir-te una coseta, molt fluixet. Fa tres quarts d'hora.",
                desc: "No ataca, però mentre és al mapa ompli la barra de soroll." },
  cotorra:    { name: "Cotorra", hp: 46, speed: 76, lives: 1, mana: 5, saber: 3, size: 74, estacio: true, crit: { every: 4, soroll: 1.6 }, weak: "gel", strong: "natura",
                why: "Ve de terres caloroses: una gelada la fa callar. A la natura, en canvi, s'hi ha fet l'ama.",
                lore: "Algú en va soltar dues. Ara són tres-centes i saben dir «hola, guapo».",
                desc: "Van en colla. De tant en tant criden, i la barra de soroll puja de colp." },
  mobilvib:   { name: "El Mòbil en vibració", hp: 1500, speed: 24, lives: 15, mana: 120, saber: 120, size: 176, boss: true, estacio: true, vibra: { every: 7, enfadat: 4.5, soroll: 28, radius: 230 }, weak: "electric", strong: "buit",
                why: "Un curtcircuit i es reinicia. Al buit no hi ha cobertura, i ell tan content.",
                lore: "En silenci, diu. Damunt d'una taula de fusta, en una sala on se sent passar pàgina.",
                desc: "Cada vibració ompli de colp un bon tros de la barra. Amb mitja vida, vibra més sovint." },
  motoserra:  { name: "La Motoserra", hp: 1600, speed: 25, lives: 15, mana: 120, saber: 120, size: 176, boss: true, estacio: true, soroll: 5, weak: "gel", strong: "fisic",
                why: "Gelada, el motor no arranca. A colps no hi ha res a fer: té més dents que tu.",
                lore: "Al bosc, el silenci és l'última cosa que talla.",
                desc: "Fa soroll tota l'estona mentre avança. Com més tarda a caure, més vegades calla la teua gent." },
});
TD_WORLDS.push(
  { id: 1011, secret: 1, mode: "informatic", name: "La secció prohibida", layout: "La rotonda", hp: 14, mana: 260, waveMana: 250, livesK: 5, silenci: true, fons: "seccio", view: [-700, -340, 3000, 1688],
    paths: [[[-760, 500], [-420, 500], [-420, 60], [-60, -200], [1100, -200], [1480, 60], [1480, 200], [480, 200], [480, 500], [800, 500]], [[2360, 500], [2020, 500], [2020, 940], [1660, 1200], [500, 1200], [120, 940], [120, 800], [1120, 800], [1120, 500], [800, 500]]],
    slots: [[1577, -112], [351, 171], [1244, 486], [582, 924], [1130, 1033], [1625, 1038], [1553, 329], [2164, 988], [176, 672], [810, -61], [2158, 663], [1849, 725], [-19, 828], [516, -42], [1892, 437], [783, 1056], [-36, 0], [-575, 261], [-24, 1059], [-536, 653], [-305, -227], [643, 656], [-294, 440], [294, 446], [1011, 64], [2173, 373]],
    crystal: [800, 500], student: [-560, 1130],
    waves: tdOnadesSecret([
      [["notificacio", 12, 0.6], ["xiuxiueig", 3, 1.6]],
      [["xiuxiueig", 6, 1.2], ["scroll", 6, 0.9]],
      [["meme", 9, 0.8], ["xiuxiueig", 4, 1.4]],
      [["procrastinacio", 5, 1.5], ["notificacio", 14, 0.4]],
      [["xiuxiueig", 10, 0.8], ["son", 4, 1.4]],
      [["scroll", 10, 0.7], ["meme", 8, 0.8]],
      [["xiuxiueig", 8, 0.8], ["procrastinacio", 6, 1.3]],
      [["notificacio", 20, 0.3], ["son", 6, 1.1], ["xiuxiueig", 5, 1]],
      [["meme", 12, 0.6], ["scroll", 9, 0.7]],
      [["xiuxiueig", 12, 0.6], ["procrastinacio", 6, 1.2]],
    ], "xiuxiueig", "mobilvib") },
  { id: 1111, secret: 1, mode: "forestal", name: "La clariana que calla", layout: "El cercle de pedres", hp: 26, mana: 260, waveMana: 250, livesK: 5, silenci: true, fons: "clariana", view: [-700, -340, 3000, 1688],
    paths: [[[-760, 980], [-120, 980], [140, 720], [140, 420], [400, 180], [860, 180], [1120, 420], [1120, 760], [1400, 1040], [1800, 1040], [2060, 780], [2060, 490]], [[300, -420], [300, -100], [1240, -100], [1440, 100], [1440, 640], [1740, 640], [1740, 160], [2060, 160], [2060, 490]]],
    slots: [[1663, 871], [1244, 486], [1552, 1160], [808, 373], [1130, 1033], [-429, 1114], [1952, 1089], [1186, -223], [177, 122], [1293, 234], [1849, 725], [782, -234], [2179, 722], [10, 612], [-320, 825], [1470, -62], [457, 387], [231, 825], [-24, 1059], [1960, -44], [-41, 379], [1011, 64], [1611, 325], [1286, 726], [180, -176], [469, -235]],
    crystal: [2060, 480], student: [-480, 560],
    waves: tdOnadesSecret([
      [["notificacio", 10, 0.6], ["cotorra", 5, 0.5]],
      [["cotorra", 9, 0.4], ["scroll", 5, 1]],
      [["meme", 8, 0.8], ["cotorra", 6, 0.4]],
      [["procrastinacio", 5, 1.5], ["notificacio", 14, 0.4]],
      [["cotorra", 14, 0.3], ["son", 4, 1.4]],
      [["scroll", 10, 0.7], ["meme", 8, 0.8]],
      [["cotorra", 12, 0.35], ["procrastinacio", 6, 1.3]],
      [["notificacio", 18, 0.3], ["son", 6, 1.1], ["cotorra", 7, 0.4]],
      [["meme", 12, 0.6], ["scroll", 9, 0.7]],
      [["cotorra", 18, 0.28], ["procrastinacio", 6, 1.2]],
    ], "cotorra", "motoserra") },
);
