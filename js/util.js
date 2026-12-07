// ===== UTILITATS =====
const $ = id => document.getElementById(id);
const L_ICON = `<span class="lplate sm">L</span>`;

// Números: a partir de 100.000 s'abreugen (K, M, B, T...) i, més enllà, notació científica
const SUFFIXES = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"];
function abbreviate(n) {
  if (!isFinite(n)) return "∞";
  const tier = Math.floor(Math.log10(Math.abs(n)) / 3);
  if (tier >= SUFFIXES.length) return n.toExponential(2).replace(".", ",");
  const v = n / Math.pow(1000, tier);
  return NF[v < 10 ? 2 : v < 100 ? 1 : 0].format(v) + " " + SUFFIXES[tier];
}
// formats de número guardats: toLocaleString amb opcions en crea un de nou a cada crida (i el marcador en fa cada fotograma)
const NF = [0, 1, 2].map(d => new Intl.NumberFormat("ca-ES", { maximumFractionDigits: d }));
const fmt = n => Math.abs(n) >= 1e5 ? abbreviate(n) : NF[0].format(Math.floor(n));
const fmtPct = n => NF[1].format(n);
const fmtNum = n => Math.abs(n) >= 1e5 ? abbreviate(n) : NF[2].format(n);

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Suma dels costos d'una sèrie lineal: base, base + growth, base + 2·growth... (n termes)
const linearCostSum = (n, base, growth) =>
  Array.from({ length: n }, (_, k) => base + k * growth).reduce((a, b) => a + b, 0);

// Moviment reduït (preferència del sistema): els bucles infinits, que són decoració (criatures que suren, brillen o
// giren en repòs, la sala, la DGT), es queden quiets en el primer fotograma. El que avisa d'alguna cosa (cops, danys,
// aparicions, curacions, el creixement de les peces) no és infinit i continua. Es repassa cada segon i mig perquè van
// naixent elements nous (combat, finestres).
(() => {
  if (typeof matchMedia !== "function" || !document.getAnimations) return;
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  let id = null;
  const calm = () => { for (const a of document.getAnimations()) {
    const t = a.effect?.getTiming?.(); if (t && t.iterations === Infinity && a.playState === "running") { a.pause(); a.currentTime = 0; } } };
  const set = () => { clearInterval(id); id = null;
    if (mq.matches) { calm(); id = setInterval(calm, 1500); }
    else for (const a of document.getAnimations()) if (a.playState === "paused" && a.effect?.getTiming?.().iterations === Infinity) a.play(); };
  mq.addEventListener?.("change", set);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", set); else set();
})();
