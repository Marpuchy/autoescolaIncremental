// ===== ESTUDI: qui ix a les vinyetes de grup (Marc, 30/12) =====
// Cap vinyeta de colla no porta els noms escrits: els demana ací. Ixen els personatges que ja tens (trobats i mudats a l'Estació, i que no
// se n'han anat); si en són més de `max`, uns quants a l'atzar. L'atzar és fix per còmic i sala: totes les vinyetes, i el cine, trauen els
// mateixos. Un personatge nou hi entra tot sol: només li cal estar a TD_NPCS i TD_MISSIONS (docs/estudi.md, «Quan es crea un personatge nou»).
const TD_COLLA_MAX = 4;
// el moment que es conta: al cine, quan es va llegir (els de després encara no hi eren); si no, ara. Un sopar que es repetix és d'ara (tdComic.ara)
const caQuan = () => (tdComic && !tdComic.ara && td.comics[tdComic.pl]) || 0; // (0: ara; 1: llegit, però no se sap quan)
const caHiEra = (w, lluny = false) => { const N = tdMeu().npc, t = caQuan(); if (!tdNpcConegut(w) || !(lluny || (tdNpcViu(w) && (t <= 1e6 || (N.viu[w] || 0) <= t)))) return false; return !tdNpcIdo(w) || (t > 0 && t < (N.dit[`ido${w}`] || 0)); };
// fixos: els que la història necessita (sempre ixen i van primers) · no: els que ja estan dibuixats a banda · lluny: val haver-los trobat, encara que no s'hagen mudat
function caColla({ fixos = [], no = [], max = TD_COLLA_MAX, lluny = false } = {}) {
  let L = tdNpcTots().filter(w => !fixos.includes(w) && !no.includes(w) && caHiEra(w, lluny)); const hi = [...L, ...fixos, ...no];
  L = L.filter(w => !(hi.includes("baga") && ([...fixos, ...no].includes("baga") ? TD_SEN_VAN.includes(w) : w === "baga" && TD_SEN_VAN.some(q => hi.includes(q))))); // (Baga ve quan Set i Filomena ja no hi són: mai es troben)
  const n = Math.max(0, max - fixos.length); if (L.length > n) {
    const q = cmRnd([...`${tdComic?.pl || ""}${tdA2Room()}${tdComic?.ara || ""}`].reduce((s, c) => (s * 31 + c.charCodeAt(0)) % 2147483646, 7) + 1); q(); q();
    const tria = new Set(L.map(w => [q(), w]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1])); L = L.filter(w => tria.has(w)); }
  return [...fixos, ...L];
}
// un de la colla, amb la postura de la vinyeta. La cara, la que té cadascú per a eixa emoció; Baga, a la seua mida
const CA_CARA = { content: { ona: "riu", baga: "riu" } }, CA_ALT = { baga: [0.5, 0.62, 0.74, 0.86], carme: 1.04 };
const caDeColla = (w, cara, x, y, h, cls = "") => { const k = CA_ALT[w] || 1; return caNpc(w, CA_CARA[cara]?.[w] || cara, x, y, h * (Array.isArray(k) ? k[tdBagaEtapa()] : k), cls); };
// els que s'afigen a una vinyeta que ja té els seus al davant: a darrere, en els llocs que els dona [[x, y], …]
const caDarrere = (L, llocs, cara, h, cls = "cb-respira") => L.slice(0, llocs.length).map((w, i) => caDeColla(w, cara, llocs[i][0], llocs[i][1], h, cls)).join("");
