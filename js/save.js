// ===== GUARDAT =====
// IMPORTANT per a no perdre les partides dels jugadors en actualitzar el joc:
//  - SAVE_KEY no s'ha de canviar MAI.
//  - No canvies els noms dels camps de l'estat, els `id` de UPGRADES ni els noms dels enemics
//    (són claus de la partida guardada).
//  - Si canvies l'estructura de l'estat, puja SAVE_VERSION i afig una migració a MIGRATIONS.
//  - Els camps nous s'omplin sols amb els valors per defecte de newState().
const SAVE_KEY = "autoescuela-save-v2";
const SAVE_VERSION = 1;

// MIGRATIONS[n] converteix una partida de la versió n a la n+1
const MIGRATIONS = {
  // Partides d'abans de tindre versió: es donen per aprovats els escenaris ja superats
  0: data => ({ ...data, examsPassed: data.examsPassed ?? sceneIndex(data.best || 1) }),
};

// Enemics reanomenats: nom antic -> nom nou (s'aplica en carregar al compendi i a l'enemic guardat)
const RENAMED_ENEMIES = {
  "Bou embolat": "Torero feixista",
  "Torero fascista": "Torero feixista",
};

// Variants d'abans, amb estreles al nom ("Camió articulat ⭐⭐", "Camió articulat ⭐×6"): ja no existixen,
// són el mateix enemic (la força la posa el nivell)
function oldVariantName(name) {
  const m = /^(.*) (⭐+|⭐×\d+)$/u.exec(name);
  return m && ENEMY_TYPES.some(t => t.name === m[1]) ? m[1] : null;
}
const renamedEnemy = name => RENAMED_ENEMIES[name] || oldVariantName(name);

// Espais i objectes de l'inventari amb el nom de les primeres proves (abans de publicar-lo)
const RENAMED_SLOTS = { head: "skin", extra: "accessory", ally: "pet" };
function renamedSlots(equipped = {}) {
  const out = {};
  for (const [slot, id] of Object.entries(equipped)) if (ITEMS[id]) out[RENAMED_SLOTS[slot] || slot] = id;
  return out;
}

function applyRenames(data) {
  data.inventory.items = data.inventory.items.filter(id => ITEMS[id]); // objectes que ja no existixen
  const b = data.bestiary || {};
  for (const oldName of Object.keys(b)) {
    const newName = renamedEnemy(oldName);
    if (!newName) continue;
    const prev = b[newName];
    b[newName] = prev ? { seen: prev.seen + b[oldName].seen, defeated: prev.defeated + b[oldName].defeated,
      firstLevel: Math.min(prev.firstLevel, b[oldName].firstLevel) } : b[oldName];
    delete b[oldName];
  }
  const e = data.enemy;
  if (e && renamedEnemy(e.name)) {
    e.name = renamedEnemy(e.name);
    delete e.icon; // la icona es torna a traure del nom (enemyIcon)
    delete e.mech;
    delete e.mult;
  }
}

// Si la partida ve d'una versió més nova del joc (p. ex. una pestanya amb el codi antic en memòria cau),
// es conserva el seu número de versió perquè la versió nova no hi torne a aplicar migracions.
let loadedSaveVersion = SAVE_VERSION;
// La consola de desenvolupador el posa a true abans de substituir la partida i recarregar,
// perquè el guardat en tancar la pàgina no la sobreescriga
let savingSuspended = false;

function save() {
  if (savingSuspended) return;
  const saveVersion = Math.max(SAVE_VERSION, loadedSaveVersion);
  const json = JSON.stringify({ ...state, saveVersion });
  storeSave(SAVE_KEY, json);
  if (typeof cloudSaved === "function") cloudSaved("autoescola", json); // i al núvol (js/cloud.js)
}

// Les còpies de seguretat («…-backup-<motiu>-<data>», d'ací, del núvol i de la consola) s'acumulaven sense fi: si
// ompliren el localStorage (~5 MB), els guardats fallarien sense avisar. Es queden les BACKUPS_KEEP més noves de cada
// tipus (les partides de veritat no es toquen mai: només claus amb «-backup» i una data al final).
const BACKUPS_KEEP = 8;
function pruneBackups(keep = BACKUPS_KEEP) {
  try {
    const groups = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i), m = /^(.*-backup.*)-(\d{12,})$/.exec(k);
      if (m) (groups[m[1]] ||= []).push([Number(m[2]), k]);
    }
    for (const list of Object.values(groups)) list.sort((a, b) => b[0] - a[0]).slice(keep).forEach(([, k]) => localStorage.removeItem(k));
  } catch {}
}
// Guarda una partida; si el navegador no té lloc, primer aclarix còpies velles i, si encara no pot, avisa (una vegada)
let storeFullWarned = false;
function storeSave(key, json) {
  try { localStorage.setItem(key, json); return true; } catch {}
  pruneBackups(2);
  try { localStorage.setItem(key, json); return true; } catch {}
  if (!storeFullWarned && typeof toast === "function") { storeFullWarned = true; toast("⚠️ No s'ha pogut guardar en este dispositiu: la memòria del navegador està plena", "bad"); }
  return false;
}

// Guarda una còpia del text original abans de tocar res, per si alguna cosa isquera malament
function backupRawSave(raw, reason) {
  try { localStorage.setItem(`${SAVE_KEY}-backup-${reason}-${Date.now()}`, raw); } catch {}
}

function load() {
  let raw = null;
  // mode visita: la partida de l'altra persona (del núvol), sense guardar res
  const visit = typeof cloudViewRaw === "function" ? cloudViewRaw("autoescola") : null;
  if (visit) savingSuspended = true;
  try { raw = visit || localStorage.getItem(SAVE_KEY); } catch { return null; }
  if (!raw) return null;

  try {
    let data = JSON.parse(raw);
    if (!data || typeof data !== "object" || !data.player) throw new Error("partida no vàlida");

    let version = data.saveVersion || 0;
    if (version > SAVE_VERSION) {
      // Partida d'una versió més nova del joc: no la toquem
      backupRawSave(raw, "future");
      loadedSaveVersion = version;
    }
    if (version < SAVE_VERSION) backupRawSave(raw, `v${version}`);
    while (version < SAVE_VERSION) {
      if (MIGRATIONS[version]) data = MIGRATIONS[version](data);
      version++;
    }

    // Es mescla amb l'estat per defecte perquè els camps nous tinguen valor
    const base = newState();
    const merged = {
      ...base, ...data,
      upgrades: { ...base.upgrades, ...data.upgrades },
      expansions: { ...base.expansions, ...data.expansions },
      bestiary: { ...data.bestiary },
      inventory: { items: [...(data.inventory?.items || [])], equipped: renamedSlots(data.inventory?.equipped) },
      player: { ...base.player, hp: data.player.hp, maxHp: data.player.maxHp, timer: data.player.timer || 0 },
    };
    delete merged.saveVersion;
    applyRenames(merged);
    // Enemic guardat incomplet o antic: se'n genera un de nou
    const e = merged.enemy;
    if (!e || !isFinite(e.hp) || !isFinite(e.maxHp) || !isFinite(e.atk) || !e.name) merged.enemy = null;
    return merged;
  } catch (err) {
    // No es pot llegir: es guarda una còpia i es comença de zero
    console.error("No s'ha pogut carregar la partida", err);
    backupRawSave(raw, "error");
    return null;
  }
}
