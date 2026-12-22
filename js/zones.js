// ===== Zones de toc de les escenes (habitació, sales d'estudi i nau) =====
// Abans, cada punt es tocava per un rectangle fet a mà damunt del dibuix: on se'n trepitjaven dos, en responia un que no
// era el que es veia (l'arbre de l'hivernacle obria la farigola). Ara mana el dibuix: es mira què hi ha pintat davall del
// punter, de dalt cap a baix, i respon l'objecte que es veu. Els rectangles queden per al teclat, i per als buits.
// Un objecte de l'escena és un <g> amb data-spot (el mateix nom que porta el seu rectangle a data-td, data-room o
// data-shipspot). Més d'un <g> pot portar el mateix data-spot (la pantalla gran i la taula són també l'ordinador).
const HUB_FIT = {};               // "escena/punt" → rectangle ajustat al dibuix (només es calcula una vegada)
const HUB_HALO = new WeakMap();   // element → és un halo o un vidre? (no compta com a dibuix)
const HUB_KEYS = ["td", "room", "shipspot"];
const hubKey = r => { for (const k of HUB_KEYS) if (r?.dataset?.[k]) return r.dataset[k]; return null; };

// Halos, resplendors i vidres: es veu el que hi ha darrere, i el que es toca és el que hi ha darrere
function hubIsHalo(el, root) {
  if (HUB_HALO.has(el)) return HUB_HALO.get(el);
  let o = 1;
  const cs = getComputedStyle(el), none = cs.fill === "none";
  for (let n = el; n && n !== root; n = n.parentElement) o *= n.hasAttribute("opacity") ? +n.getAttribute("opacity") : 1;
  if (!none) o *= +cs.fillOpacity;
  const g = !none && /url\("?#([^")]+)/.exec(cs.fill);
  if (g) { // un degradat que acaba transparent és un resplendor
    const stops = document.getElementById(g[1])?.querySelectorAll("stop");
    if (stops?.length && [...stops].some(s => +getComputedStyle(s).stopOpacity < 0.1)) o = 0;
  }
  const halo = o < 0.45;
  HUB_HALO.set(el, halo);
  return halo;
}
// Quin punt hi ha a (x, y) de la pantalla: primer els easter eggs, després el dibuix, després el rectangle més menut
function hubPick(box, x, y, touch = false) {
  const svg = box.querySelector("svg");
  if (!svg) return null;
  const egg = typeof tdEggAt === "function" && tdEggAt(svg, x, y, touch);
  if (egg) return { egg };
  let halo = null, rect = null, area = Infinity;
  for (const el of document.elementsFromPoint(x, y)) {
    if (!svg.contains(el)) { if (el === box) break; if (!box.contains(el)) return null; continue; }
    if (el.classList.contains("hub-hit")) {
      const a = el.width.baseVal.value * el.height.baseVal.value;
      if (a < area) { area = a; rect = el; }
      continue;
    }
    const art = el.closest("[data-spot]");
    if (!art || !svg.contains(art)) continue;
    if (!hubIsHalo(el, art)) return { spot: art.dataset.spot };
    halo ||= art.dataset.spot;
  }
  const spot = hubKey(rect) || halo;
  return spot ? { spot } : null;
}
// El rectangle de cada punt (el marc del teclat i el nom que ix en passar-hi), ajustat al que es veu del dibuix
function hubFit(box, scene) {
  const svg = box.querySelector("svg");
  if (!svg) return;
  const go = () => {
    if (!svg.isConnected || !svg.clientWidth) return;
    const m = svg.getScreenCTM()?.inverse(), set = [];
    if (!m) return;
    for (const r of svg.querySelectorAll(".hub-hit")) {
      const spot = hubKey(r), id = scene + "/" + spot;
      if (!HUB_FIT[id]) {
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        for (const art of svg.querySelectorAll(`[data-spot="${CSS.escape(spot)}"]:not([data-also])`))
          for (const el of art.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")) {
            if (el.closest("defs,clipPath,.sfx") || hubIsHalo(el, art)) continue;
            const b = el.getBoundingClientRect();
            if (!b.width && !b.height) continue;
            x0 = Math.min(x0, b.left); y0 = Math.min(y0, b.top); x1 = Math.max(x1, b.right); y1 = Math.max(y1, b.bottom);
          }
        if (x1 < x0) continue;
        const p = (x, y) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f];
        const vb = svg.viewBox.baseVal, [ax, ay] = p(x0, y0), [bx, by] = p(x1, y1);
        const X0 = Math.max(vb.x + 4, ax - 6), Y0 = Math.max(vb.y + 4, ay - 6), X1 = Math.min(vb.x + vb.width - 4, bx + 6), Y1 = Math.min(vb.y + vb.height - 4, by + 6);
        if (X1 - X0 < 10 || Y1 - Y0 < 10) continue;
        HUB_FIT[id] = [X0, Y0, X1 - X0, Y1 - Y0].map(Math.round);
      }
      set.push([r, HUB_FIT[id]]);
    }
    for (const [r, f] of set) ["x", "y", "width", "height"].forEach((k, i) => r.setAttribute(k, f[i]));
  };
  requestAnimationFrame(go);
}
// Ratolí, dit i teclat d'una escena. go(punt): què fa cada punt
function hubBind(box, go) {
  let hot = null, raf = 0, last = null;
  const light = p => {
    const key = p?.egg ? "egg:" + p.egg : p?.spot || null;
    if (key === hot) return;
    hot = key;
    box.querySelectorAll(".hot").forEach(e => e.classList.remove("hot"));
    if (p?.spot) box.querySelectorAll(`[data-spot="${CSS.escape(p.spot)}"]:not([data-also])`).forEach(e => e.classList.add("hot"));
    const r = p?.spot && [...box.querySelectorAll(".hub-hit")].find(e => hubKey(e) === p.spot);
    box.style.cursor = !p ? "" : r?.classList.contains("locked") ? "not-allowed" : "pointer";
    box.title = p?.spot ? r?.getAttribute("aria-label") || "" : "";
  };
  box.addEventListener("pointermove", ev => {
    if (ev.pointerType === "touch") return;
    last = ev;
    raf ||= requestAnimationFrame(() => { raf = 0; if (last) light(hubPick(box, last.clientX, last.clientY)); });
  });
  box.addEventListener("pointerleave", () => { last = null; light(null); });
  box.addEventListener("click", ev => {
    const p = hubPick(box, ev.clientX, ev.clientY, ev.pointerType === "touch");
    if (!p) return;
    if (p.egg) tdEggFind(p.egg); else go(p.spot);
  });
  box.addEventListener("keydown", ev => {
    if (ev.key !== "Enter" && ev.key !== " ") return;
    const egg = ev.target.closest(".td-egg"), k = egg ? null : hubKey(ev.target.closest(".hub-hit"));
    if (!egg && !k) return;
    ev.preventDefault(); ev.stopPropagation();
    if (egg) tdEggFind(egg.dataset.egg); else go(k);
  });
  box.addEventListener("focusin", ev => { const k = hubKey(ev.target.closest(".hub-hit")); if (k) light({ spot: k }); });
  box.addEventListener("focusout", () => light(null));
}
