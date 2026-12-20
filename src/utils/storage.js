/**
 * Helper aman untuk menyimpan & membaca state di localStorage.
 * Jika penyimpanan browser diblokir atau data rusak, otomatis kembali ke default.
 */

export function loadState(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.items)) return fallback;
    return parsed;
  } catch {
    return fallback;
  }
}

export function saveState(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan error quota penuh / mode privat browser
  }
}

export function clearState(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Abaikan
  }
}
