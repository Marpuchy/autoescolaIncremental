// ===== ESTUDI: COMBAT · les celebracions (un tros de js/td/battle/: l'ordre dels <script> importa) =====
// · Quan cau un cap: càmera lenta un moment i, si dona una peça que encara no tenies, la peça ix del cap, brilla i vola
//   cap a l'estudiant.
// · Quan acabes un món (l'última distracció de l'última onada): com al Plants vs. Zombies 2, l'última deixa caure el premi
//   del món, que bota i brilla; el toques (o espera un moment) i vola al centre, creix amb raigs darrere, la pantalla es
//   torna blanca i ix el final amb el premi.

// d'un punt del mapa (unitats de tdbS) a un punt de la capa del mapa (px dins de #tdb-map)
function tdbMapPx(x, y) {
  const svg = $("tdb-svg"), map = $("tdb-map"), m = svg?.getScreenCTM(); if (!m) return [0, 0];
  const p = new DOMPoint(x, y).matrixTransform(m), r = map.getBoundingClientRect();
  return [p.x - r.left, p.y - r.top];
}
// càmera lenta: el joc va a «k» durant «ms» mil·lisegons de rellotge (tdbLoop ho aplica) i el mapa es destenyix un poc
function tdbSlowmo(ms = 1500, k = 0.25) {
  if (!tdbJuiceOn() || !tdb) return;
  tdb.slowUntil = performance.now() + ms; tdb.slowK = k;
  const m = $("tdb-map"); m?.classList.remove("slowmo"); void m?.offsetWidth; m?.classList.add("slowmo");
  setTimeout(() => { if (performance.now() >= (tdb?.slowUntil || 0)) m?.classList.remove("slowmo"); }, ms);
}
// un cap ha caigut (des de tdbKill): càmera lenta i, si n'hi ha, la peça nova que vola a l'estudiant
function tdbBossCelebrate(e, newArt) {
  if (!tdbJuiceOn()) return;
  tdbSlowmo(newArt ? 1800 : 1300, 0.22);
  if (!newArt) return;
  const A = TD_ARTIFACTS[newArt], [sx, sy] = tdbS(...tdbPos(e)), [px, py] = tdbMapPx(sx, sy - e.size * 0.5);
  const st = $("tdb-student")?.getBoundingClientRect(), mr = $("tdb-map").getBoundingClientRect();
  const card = document.createElement("div");
  card.className = "tdb-loot";
  card.innerHTML = `<div class="tdb-loot-rays"></div><div class="tdb-loot-icon">${A.icon}</div><div class="tdb-loot-name">Peça nova<br><b>${A.name}</b></div>`;
  card.style.left = `${px}px`; card.style.top = `${py}px`;
  $("tdb-map").appendChild(card);
  const tx = st ? st.left + st.width / 2 - mr.left : px, ty = st ? st.top + st.height / 3 - mr.top : py;
  card.animate([
    { transform: "translate(-50%, -50%) scale(0.2)", opacity: 0 },
    { transform: "translate(-50%, -120%) scale(1.25)", opacity: 1, offset: 0.18 },
    { transform: "translate(-50%, -110%) scale(1)", opacity: 1, offset: 0.7 },
    { transform: `translate(calc(-50% + ${tx - px}px), calc(-50% + ${ty - py}px)) scale(0.25)`, opacity: 0.2 },
  ], { duration: 2400, easing: "ease-in-out", fill: "forwards" }).finished.then(() => card.remove(), () => card.remove());
}

// el premi d'acabar el món: el que dona (la recepta o la pedra de Matrícula d'Honor) o, si no en té, el trofeu
function tdbLevelPrize(id) {
  const F = Object.values(TD_FORGE).find(f => f.world === id);
  if (F) { const icon = [...F.key][0] === "🎓" || /\p{Extended_Pictographic}/u.test([...F.key][0]) ? [...F.key][0] : "🎓"; return { icon, name: F.key.replace(/^\S+\s*/, "") }; }
  return { icon: "🏆", name: `${tdb.world.name}, superat` };
}
// l'última distracció ha caigut: el premi ix d'on era, bota i espera que el toquen (o 2,5 s); després, al centre i blanc
function tdbLevelCelebrate(done) {
  if (!tdbJuiceOn() || !tdb.lastKill) { done(); return; }
  const B = tdb, id = (B.world.base || B.world).id, P = tdbLevelPrize(id), [px, py] = tdbMapPx(...B.lastKill), map = $("tdb-map");
  tdbSlowmo(900, 0.2);
  const prize = document.createElement("button");
  prize.className = "tdb-prize"; prize.type = "button"; prize.setAttribute("aria-label", `Arreplegar el premi: ${P.name}`);
  prize.innerHTML = `<span class="tdb-prize-rays"></span><span class="tdb-prize-icon">${P.icon}</span>`;
  prize.style.left = `${px}px`; prize.style.top = `${py}px`;
  map.appendChild(prize);
  let taken = false;
  const take = () => {
    if (taken) return; taken = true; clearTimeout(auto);
    const r = map.getBoundingClientRect(), cx = r.width / 2, cy = r.height / 2;
    prize.classList.add("taken");
    prize.animate([{ transform: "translate(-50%, -50%) scale(1)" }, { transform: `translate(calc(-50% + ${cx - px}px), calc(-50% + ${cy - py}px)) scale(3.2)` }],
      { duration: 1100, easing: "cubic-bezier(.5,0,.3,1)", fill: "forwards" });
    const white = document.createElement("div"); white.className = "tdb-whiteout"; map.appendChild(white);
    setTimeout(() => {
      if (tdb !== B) { prize.remove(); white.remove(); return; }
      done(P);
      setTimeout(() => { prize.remove(); white.classList.add("out"); setTimeout(() => white.remove(), 700); }, 250);
    }, 1700);
  };
  prize.addEventListener("click", take);
  const auto = setTimeout(take, 2500);
}
