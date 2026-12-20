import { MONTHS_ID } from '../config/siteConfig';

/**
 * Mengubah string tanggal 'YYYY-MM-DD' menjadi format majalah Indonesia,
 * contoh: '12 Des 2026' atau '12 Desember 2026'.
 */
export function formatDateID(dateStr, short = false) {
  if (!dateStr) return '—';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const monthName = MONTHS_ID[m - 1] || '';
  return `${d} ${short ? monthName.slice(0, 3) : monthName} ${y}`;
}

/**
 * Mengambil kunci bulan 'YYYY-MM' dari tanggal 'YYYY-MM-DD'.
 */
export function getMonthKey(dateStr) {
  if (!dateStr || dateStr.length < 7) return '';
  return dateStr.slice(0, 7);
}

/**
 * Mengubah kunci bulan '2026-12' menjadi label 'Desember 2026'.
 */
export function formatMonthLabel(monthKey) {
  if (!monthKey || monthKey === 'all') return 'Sepanjang 2026';
  const [y, m] = monthKey.split('-').map(Number);
  if (!y || !m) return monthKey;
  return `${MONTHS_ID[m - 1]} ${y}`;
}

/**
 * Menampilkan rating rapi, misalnya 4 -> '4.0', 4.5 -> '4.5'.
 */
export function formatRating(value) {
  const num = Number(value) || 0;
  return num.toFixed(1);
}

/**
 * Membuat id aman dari judul untuk item baru.
 */
export function createItemId(type, title) {
  const slug = String(title || 'item')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 32);
  return `${type}-${slug || 'entry'}-${Date.now().toString(36)}`;
}

/**
 * Mengembalikan tanggal hari ini dalam format 'YYYY-MM-DD' lokal.
 */
export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Menyaring dan mengurutkan koleksi sesuai kontrol filter bar.
 */
export function filterAndSortItems(items, { medium, genre, query, sortBy }) {
  const q = query.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (medium !== 'all' && item.type !== medium) return false;
    if (genre !== 'all' && item.genre !== genre) return false;
    if (q) {
      const hay = `${item.title} ${item.creator} ${item.genre} ${item.review} ${item.pullQuote}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating || b.dateLogged.localeCompare(a.dateLogged);
    if (sortBy === 'title') return a.title.localeCompare(b.title, 'id');
    if (sortBy === 'year') return b.year - a.year || a.title.localeCompare(b.title, 'id');
    // default: terbaru dicatat
    return (b.dateLogged || '').localeCompare(a.dateLogged || '');
  });

  return sorted;
}

/**
 * Mengambil rata-rata rating dengan 2 desimal (atau '0.0' bila kosong).
 */
export function calculateAverageRating(items) {
  if (!items.length) return '0.0';
  const total = items.reduce((sum, item) => sum + (Number(item.rating) || 0), 0);
  return (total / items.length).toFixed(2);
}
