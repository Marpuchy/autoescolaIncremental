// ===== ESTUDI: COMBAT · el contracte dels rols (un tros de js/td/battle/: l'ordre dels <script> importa) =====
// (26/12) Què sap fer cada tipus de criatura (def.role), en un sol registre: el que en C# seria una interfície (IWeapon). El motor (tdbFire0 i
// tdbHit, 05-atacs.js) no pregunta mai «eres d'este tipus?»: crida la part del contracte que hi haja. Un rol nou = una entrada nova, sense tocar el
// motor. El que no depén del rol sinó d'un camp solt de la fitxa (aim, sproutEvery, execute…) continua al motor: ho pot dur qualsevol.
/**
 * @typedef {Object} Rol  Tot és opcional: sense res, un tir normal a la primera.
 * @property {[number, string]} [objectius]  quantes en busca i com les tria: "first" (per defecte), "strong" o "smart"
 * @property {(t, e) => void} [pols]         ataca sense llançar cap peça: ni compta tirs ni espera que li torne a créixer
 * @property {(t, d, dt) => any} [viu]       cada pas del joc, dispare o no. Si torna true, no dispara mai (ja ho fa ací tot)
 * @property {(t) => boolean} [apunt]        fals: encara no pot tirar
 * @property {(t) => void} [cadaTir]         a cada tir, abans de disparar
 * @property {(t, e, objectius, part, d) => any} [dispara]  el tir. Torna TDB_SEGUIX (fes també el tir normal) o TDB_ESPERA (no ha tirat)
 * @property {(c: Colp) => any} [colp]       en tocar: canvia c.dmg, posa zones, marques… Si torna true, el colp s'acaba ací
 * @property {(c: Colp) => any} [estat]      just abans del mal: frenar, atordir, mal en zona. Si torna true, el mal ja està fet
 * @property {(c: Colp) => void} [despres]   després del mal: cadenes, divisions
 * @property {(t) => void} [treu]           ix del mapa (venuda, o fora de l'equip): lleva el que tenia solt pel camí
 * @property {boolean} [recte]               el projectil va recte i travessa
 * @property {boolean} [especialPropi]       l'habilitat no va cada N tirs: la llança ell quan toca
 * @typedef {{p, e, d, t, ab: number, dmg: number, color: string, big: boolean}} Colp  p: projectil, e: distracció, d: fitxa, t: criatura
 */
const TD_ROLS = {}, TD_ROL_BUIT = {}, TDB_SEGUIX = Symbol("seguix"), TDB_ESPERA = Symbol("espera");
const tdRolDe = d => TD_ROLS[d.role] || TD_ROL_BUIT;
const TD_ROL_PARTS = ["viu", "treu", "objectius", "pols", "apunt", "cadaTir", "dispara", "colp", "estat", "despres", "recte", "especialPropi"];
// Apunta rols al registre: { nom: { parts } }. Si el rol ja hi és, s'hi sumen les parts (una part repetida substituïx l'anterior)
function tdRols(defs) {
  for (const [rol, parts] of Object.entries(defs)) {
    const mala = Object.keys(parts).find(k => !TD_ROL_PARTS.includes(k)); if (mala) console.error(`Rol «${rol}»: «${mala}» no és del contracte (05b-contracte.js)`);
    Object.assign(TD_ROLS[rol] ||= {}, parts);
  }
}
// El més habitual: rols que només tenen el tir, { nom: (t, e, objectius) => … }
const tdRolsTir = defs => tdRols(Object.fromEntries(Object.entries(defs).map(([rol, dispara]) => [rol, { dispara }])));
// Afegix coses al voltant del tir que un rol ja té: fn(tirAnterior) → el nou
const tdRolEmbolcalla = (rol, fn) => { TD_ROLS[rol].dispara = fn(TD_ROLS[rol].dispara); };
