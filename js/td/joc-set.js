// ===== ESTUDI: «Qui diu set», el joc de Set (26/12) =====
// Es compta junts des de l'u, un número o dos per torn, i qui diu set perd. Es guanya dient el 3 i el 6: qui comença, perd si l'altre ho
// fa bé. Amb poca amistat, Set juga sense pensar (li agrada dir el seu nom); amb 3 cors ja en sap. Si perds, et pots picar i que comence ell.
// No dona res: és només per jugar.
const TD_SET_FI = 7;
/** el que diu Set quan ja s'ha arribat a n (1 o 2 números) */
function tdSetTorn(n, llest) {
  const be = (TD_SET_FI - 1 - n) % 3, s = llest ? be || 1 : n <= 3 || n === 5 ? 2 : 1;
  return Math.min(s, TD_SET_FI - n);
}
{
  let n = 0; const nums = q => Array.from({ length: q }, (_, i) => n + i + 1), diu = (cara, text, post) => tdlgDiu("set", cara, text, { post });
  const meu = () => tdlgTria([1, 2].filter(q => n + q <= TD_SET_FI).map(q => [nums(q).join(", "), () => { n += q; n >= TD_SET_FI ? fi(true) : seu(); }]));
  function seu() {
    const q = tdSetTorn(n, tdAmistat("set") >= 3), d = nums(q); n += q;
    if (n >= TD_SET_FI) tdlgDiu("set", "sorpres", `${d.join("… ")}! …Ai.`, { segueix: () => fi(false) });
    else diu(n === 6 ? "content" : "normal", d.join(", ") + (n === 6 ? "! Et toca, et toca!" : "."), meu);
  }
  function comenca() { n = 0; tdlg.jugant = true; diu("content", "Comences tu! Un número o dos?", meu); }
  const pic = () => { n = 0; diu("sorpres", "T'has picat! T'has picat! Val, val… comence jo.", () => tdlgTria([["Va, comença!", seu]])); };
  function prou(perds) {
    tdlg.sortida = true;
    diu(perds ? "content" : "normal", tdAmistat("set") >= 3 ? "El truc és dir el tres i el sis. Però si comences tu i jo ho faig bé… no pots! Per això sempre et deixe començar." : "Demà en fem cent més. Per cert: els braços estan on ningú mira. On res no brilla.");
  }
  function fi(perds) {
    diu("content", perds ? "Has dit set! M'has trobat! Et toca parar!" : "He dit set! Sempre se m'escapa! És que és el meu nom!", () => tdlgTria([...(perds ? [["Comença tu!", pic]] : []), ["Una altra!", comenca], ["Prou", () => prou(perds)]]));
  }
  TD_JOCS.set = { nom: "Qui diu set", comenca };
}
