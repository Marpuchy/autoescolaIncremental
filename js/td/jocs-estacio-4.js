// ===== ESTUDI: els minijocs de les missions de només Marc (27/12): el manual, els cables i el senyal =====
// ---------------------------------------------------------------- el manual (Set): posar instruccions en orde i vore com les fa. No hi ha un únic orde bo:
// cada regla [abans, després, el que passa si no] diu què ha d'anar davant de què
const TD_MANUAL = [
  { nom: "Obrir una porta", L: ["Gira la clau", "Espera el clic", "Espenta la porta", "Passa"], ordre: [2, 0, 3, 1], regles: [[0, 1, "Espere el clic… No fa clic. No he girat res."], [1, 2, "He espentat massa prompte. La porta diu que no."], [2, 3, "Pum. La porta estava tancada. La meua cara, també."]] },
  { nom: "Regar el cactus", L: ["Ompli el got", "Mira si la terra està seca", "Tira'n un raget", "Digues-li «fins demà»"], ordre: [3, 2, 1, 0], regles: [[0, 2, "Raget… Raget… No ix res. El got està buit."], [1, 2, "L'he regat i ja estava moll. Ara el cactus sap nadar."], [2, 3, "Li he dit fins demà i encara no l'havia regat. M'ha mirat malament."]] },
  { nom: "Acabar un torn", L: ["Mira si queda algú", "Digues bona nit", "Apaga els llums", "Seu", "Prou per hui"], ordre: [4, 2, 0, 3, 1], regles: [[0, 1, "Bona nit! …A qui? Encara no he mirat si hi ha algú."], [0, 2, "He apagat els llums i ara no veig si queda algú!"], [1, 2, "A les fosques, dir bona nit fa por. Millor abans."], [2, 3, "Ja estic assegut. Però el llum és allà. M'he d'alçar."], [3, 4, "Prou per hui… i encara estic dret. Així no es descansa."]] },
];
const tdManualVa = (M, O) => { for (let i = 0; i < O.length; i++) { const r = M.regles.find(([a, b]) => b === O[i] && !O.slice(0, i).includes(a)); if (r) return { i, diu: r[2] }; } return null; }; // la primera que falla
TD_MINI.manual = { titol: "Pàgina 214", rondes: TD_MANUAL.length, ajuda: "Toca les instruccions en l'orde que les ha de fer Set. Per a llevar-ne una, torna a tocar-la. Després, que ho prove.",
  pinta(J) {
    const M = TD_MANUAL[J.ronda], O = []; let fent = -1, mal = -1, cara = "normal", T = []; J.M = M; J.O = O;
    const pinta = () => { J.cos.innerHTML = `<div class="mj-manual"><div class="mj-com">${tdNpcSvg("set", cara, "44 4 152 160")}</div><ol class="mj-full"><li class="cap">${M.nom}</li>${M.L.map((_, i) => `<li class="${i === fent ? "fent" : ""}${i === mal ? " mal" : ""}">${O[i] == null ? "" : M.L[O[i]]}</li>`).join("")}</ol></div><div class="mj-instr">${M.ordre.map(k => `<button class="secondary${O.includes(k) ? " tria" : ""}" data-instr="${k}" aria-pressed="${O.includes(k)}">${M.L[k]}${O.includes(k) ? ` <small>${O.indexOf(k) + 1}</small>` : ""}</button>`).join("")}</div><button class="mj-prova" data-prova="1"${O.length < M.L.length ? " disabled" : ""}>Que ho prove Set</button>`; };
    J.cos.onclick = ev => { if (J.feta || fent >= 0) return; const b = ev.target.closest("button"); if (!b) return;
      if (b.dataset.instr) { const k = +b.dataset.instr, i = O.indexOf(k); if (i >= 0) O.splice(i, 1); else O.push(k); mal = -1; cara = "normal"; J.diu(""); pinta(); return J.cos.querySelector(`[data-instr="${k}"]`).focus({ preventScroll: true }); }
      const f = tdManualVa(M, O), pas = i => { fent = i; if (f && f.i === i) { fent = -1; mal = i; cara = "sorpres"; pinta(); return J.diu(`Set: «${f.diu}»`); }
        if (i >= O.length) { fent = -1; cara = "content"; pinta(); return J.guanya(["Oberta! I sense colp!", "El cactus està content. Es nota perquè no diu res.", "Ja està. Ja s'ha acabat. I no ha passat res roí."][J.ronda]); }
        pinta(); J.diu(`${M.L[O[i]]}…`); T.push(setTimeout(() => pas(i + 1), 520)); }; pas(0); };
    J.net = () => T.forEach(clearTimeout); pinta();
  } };

// ---------------------------------------------------------------- els cables (Tòfol): girar els trossos fins que la llum arribe a la bombeta
// una peça és la llista de costats per on ix (0 dalt, 1 dreta, 2 baix, 3 esquerra). El camí bo es fa a l'atzar, i la resta de caselles són de farcit
const TD_CABLES = [{ n: 4, llarg: 7 }, { n: 5, llarg: 11 }, { n: 5, llarg: 15 }], TD_CD = [[0, -1], [1, 0], [0, 1], [-1, 0]];
function tdCablesFes({ n, llarg }) { // un camí de dalt a l'esquerra fins a baix a la dreta, sense repetir casella
  for (let v = 0; v < 4000; v++) { const P = [[0, 0]], S = new Set(["0,0"]); while (P.length < n * n) { const [x, y] = P.at(-1); if (x === n - 1 && y === n - 1) break; const O = TD_CD.map(([a, b]) => [x + a, y + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < n && b < n && !S.has(`${a},${b}`)); if (!O.length) break; const q = O[Math.floor(Math.random() * O.length)]; P.push(q); S.add(q.join()); }
    if (P.at(-1).join() !== `${n - 1},${n - 1}` || P.length < llarg) continue;
    const G = Array.from({ length: n * n }, () => [[0, 2], [0, 1], [0, 1], [0, 1, 2]][Math.floor(Math.random() * 4)]), cap = (a, b) => TD_CD.findIndex(([x, y]) => a[0] + x === b[0] && a[1] + y === b[1]);
    P.forEach((p, i) => { G[p[1] * n + p[0]] = [i ? cap(p, P[i - 1]) : 3, i < P.length - 1 ? cap(p, P[i + 1]) : 1]; }); return { n, bo: G.map(g => [...g]), cami: P.map(([x, y]) => y * n + x) }; }
  return { n, bo: Array.from({ length: n * n }, () => [0, 1, 2]), cami: [] }; // (no hauria d'arribar mai ací)
}
const tdCablesLlum = (n, G) => { const on = new Set(), Q = G[0].includes(3) ? [0] : []; while (Q.length) { const i = Q.pop(); if (on.has(i)) continue; on.add(i); const x = i % n, y = Math.floor(i / n); for (const d of G[i]) { const a = x + TD_CD[d][0], b = y + TD_CD[d][1], j = b * n + a; if (a >= 0 && b >= 0 && a < n && b < n && G[j].includes((d + 2) % 4)) Q.push(j); } } return on; }; // les caselles on arriba el corrent
TD_MINI.cables = { titol: "La llum del taller", rondes: TD_CABLES.length, ajuda: "Toca un tros de cable per a girar-lo. El corrent entra per dalt a l'esquerra i ha d'arribar a la bombeta, baix a la dreta.",
  pinta(J) {
    const T = tdCablesFes(TD_CABLES[J.ronda]), n = T.n, w = 340 / n, col = tdTriaMeua("llumtaller") === 2 ? "#b8ff9a" : "#ffd98a", gira = Array(n * n).fill(0); let G; J.T = T; J.gira = gira;
    const fes = () => { G = T.bo.map((g, i) => g.map(d => (d + gira[i]) % 4)); return tdCablesLlum(n, G); }, arriba = on => on.has(n * n - 1) && G[n * n - 1].includes(1);
    do for (let i = 0; i < n * n; i++) gira[i] = Math.floor(Math.random() * 4); while (arriba(fes()));
    const pinta = () => { const on = fes(), ok = arriba(on); J.on = on;
      J.cos.innerHTML = `<svg class="mj-tauler" viewBox="0 0 400 360" role="group" aria-label="Els cables"><rect width="400" height="360" rx="18" fill="#24160e"/><path d="M0 ${10 + w / 2}H30" stroke="${col}" stroke-width="11"/><path d="M6 ${w / 2 - 16}l9 0l-6 12h9l-13 20l3 -14h-8Z" fill="${col}" stroke="#24160e" stroke-width="2"/><g transform="translate(385 ${10 + (n - 0.5) * w})">${ok ? `<circle r="48" fill="${col}" opacity="0.35"/>` : ""}<circle r="13" fill="${ok ? col : "#4a3a30"}" stroke="#d9a441" stroke-width="4"/></g><g transform="translate(30 10)">${G.map((_, i) => { const x = i % n, y = Math.floor(i / n), c = on.has(i) ? col : "#7a6a5c"; return `<g class="mj-cable" data-cable="${i}" tabindex="0" role="button" aria-label="Cable, fila ${y + 1}, columna ${x + 1}${on.has(i) ? ", amb corrent" : ""}" transform="translate(${((x + 0.5) * w).toFixed(1)} ${((y + 0.5) * w).toFixed(1)})"><rect x="${-w / 2 + 2}" y="${-w / 2 + 2}" width="${w - 4}" height="${w - 4}" rx="9" fill="${on.has(i) ? "#4a3018" : "#3a2618"}"/><path d="${G[i].map(d => `M0 0L${(TD_CD[d][0] * w / 2).toFixed(1)} ${(TD_CD[d][1] * w / 2).toFixed(1)}`).join("")}" stroke="${c}" stroke-width="11" stroke-linecap="round"/><circle r="8" fill="${c}"/></g>`; }).join("")}</g></svg>`;
      if (ok) J.guanya(["Una espurna! Bona, eh? De les bones.", "Fa llum! Un poc. Tira a més.", "Ara sí. Ja la pots penjar."][J.ronda]); };
    const toca = i => { if (J.feta) return; gira[i] = (gira[i] + 1) % 4; pinta(); J.cos.querySelector(`[data-cable="${i}"]`)?.focus({ preventScroll: true }); };
    J.cos.onclick = ev => { const e = ev.target.closest("[data-cable]"); if (e) toca(+e.dataset.cable); };
    J.cos.onkeydown = ev => { const e = ev.target.closest?.("[data-cable]"); if (e && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); toca(+e.dataset.cable); } }; pinta();
  } };

// ---------------------------------------------------------------- el senyal (Set i Ona): fer que la teua ona siga com la de la veu. Com més s'hi assembla, menys soroll
const TD_SENYAL = [{ v: { f: 62, a: 38 }, diu: "Una cadira, una porta, una vela…" }, { v: { f: 34, a: 71, p: 58 }, diu: "Darrere hi ha ones. I una campana." }, { v: { f: 78, a: 52, p: 26 }, diu: "«…encara compte, Set.»" }];
const TD_SENYAL_L = { f: ["To", "Quantes ones hi caben"], a: ["Força", "Com són d'altes"], p: ["Moment", "Més avant o més arrere"] };
const tdOna = (v, x) => (18 + (v.a ?? 50) * 0.72) * Math.sin(x / 400 * Math.PI * (3 + (v.f ?? 50) * 0.09) + ((v.p ?? 50) - 50) * 0.062);
TD_MINI.senyal = { titol: "Una veu entre el soroll", rondes: TD_SENYAL.length, ajuda: "L'ona groga és la veu. Mou els controls fins que la teua, la verda, vaja per damunt. Quan un control està al seu lloc, es queda quiet.",
  pinta(J) {
    const S = TD_SENYAL[J.ronda], K = Object.keys(S.v), v = Object.fromEntries(K.map(k => [k, S.v[k] > 50 ? S.v[k] - 38 : S.v[k] + 38])); J.S = S; J.v = v; const r = cmRnd(70 + J.ronda), soroll = Array.from({ length: 101 }, () => r() - 0.5);
    J.cos.innerHTML = `<svg class="mj-tauler" viewBox="0 0 400 260" role="img" aria-label="La pantalla de la ràdio"><rect width="400" height="260" rx="18" fill="#08131f"/><path d="M0 65H400M0 130H400M0 195H400M100 0V260M200 0V260M300 0V260" stroke="#1a3448" stroke-width="2"/><path class="mj-veu" fill="none" stroke="#ffd23f" stroke-width="5" stroke-linejoin="round"/><path class="mj-meua" fill="none" stroke="#7dffb0" stroke-width="4" stroke-linejoin="round" opacity="0.9"/></svg><div class="mj-lents">${K.map(k => `<label>${TD_SENYAL_L[k][0]}<input type="range" min="0" max="100" value="${v[k]}" data-ona="${k}" title="${TD_SENYAL_L[k][1]}"></label>`).join("")}</div>`;
    const [veu, meua] = [".mj-veu", ".mj-meua"].map(q => J.cos.querySelector(q)), linia = (o, s) => `M${Array.from({ length: 101 }, (_, i) => `${i * 4} ${(130 - tdOna(o, i * 4) + soroll[i] * s).toFixed(1)}`).join("L")}`;
    // (Marc, 28/12: «no es pot passar») Abans calia encertar-los tots alhora amb un marge de 3 sobre 100, que a la vista no es nota, i el soroll tapava la veu.
    // Ara cada control es para a soles quan se solta prop del seu lloc, i el soroll baixa amb cada un
    const fet = new Set(), D = 8, prop = k => Math.abs(v[k] - S.v[k]) <= D, bons = () => K.filter(prop).length, pinta = () => { veu.setAttribute("d", linia(S.v, bons() === K.length ? 0 : 8 + 26 * (1 - bons() / K.length))); meua.setAttribute("d", linia(v, 0));
      for (const k of K) { const e = J.cos.querySelector(`[data-ona="${k}"]`).parentElement; e.classList.toggle("prop", prop(k)); e.classList.toggle("fet", fet.has(k)); } };
    J.cos.oninput = ev => { const k = ev.target.dataset?.ona; if (!k || J.feta || fet.has(k)) return; v[k] = +ev.target.value; pinta(); const d = Math.abs(v[k] - S.v[k]); J.diu(prop(k) ? "Ara! Solta!" : d < 20 ? "Quasi…" : "Xxxxx…"); };
    J.cos.onchange = ev => { const k = ev.target.dataset?.ona; if (!k || J.feta || fet.has(k) || !prop(k)) return; v[k] = S.v[k]; fet.add(k); ev.target.value = v[k]; ev.target.disabled = true; pinta();
      if (fet.size === K.length) J.guanya(S.diu); else J.diu(`${TD_SENYAL_L[k][0]}: ja està. ${fet.size} de ${K.length}.`); };
    J.net = () => { J.cos.oninput = J.cos.onchange = null; }; pinta();
  } };

// ---------------------------------------------------------------- el que diuen després (xarrada.js), quan ja està fet
const tdFetMeu = id => () => tdEncMeu(id);
TD_XARRA.set.normal.push(
  { c: [9, 15], quan: tdFetMeu("manual"), t: "normal: Pàgina 214, línia 5: «Prou per hui». ¶ content: Hui l'he llegida tres vegades. M'agrada com acaba." },
  { c: [9, 15], quan: tdFetMeu("manual"), t: "preocupat: He dit bona nit i no hi havia ningú. ¶ content: Però havia mirat abans! Com diu la pàgina!", o: [["Molt ben fet", 3, "content: Ho has escrit tu. Així que molt ben fet tu."], ["Bona nit, Set", 3, "sorpres: Bona nit! ¶ content: Ara sí que hi havia algú!"]] },
  { c: [11, 15], quan: tdFetMeu("senyal"), t: "normal: La llumeta de la ràdio encara fa llum. ¶ content: No l'he tocada. Només comprove que hi és. Cada dotze minuts." });
TD_XARRA.ona.normal.push({ c: [11, 15], quan: tdFetMeu("senyal"), t: "content: Saps que ara sent campanes per tot arreu? ¶ riu: I ahir n'era una de veres! D'una vaca!" });
TD_XARRA.tofol.normal.push(
  { c: [9, 15], quan: tdFetMeu("llum"), tria: ["llumtaller", 1], t: "content: La llum groga fa que tot semble recent fet. ¶ pensa: Fins i tot jo." },
  { c: [9, 15], quan: tdFetMeu("llum"), tria: ["llumtaller", 2], t: "normal: Ahir vaig apagar tot menys la llum verda. ¶ content: Per un moment, estava davall de l'alzina." });
