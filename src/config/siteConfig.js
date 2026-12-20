/**
 * =========================================================================
 * KONFIGURASI UTAMA SITUS (MUDAH DIGANTI)
 * -------------------------------------------------------------------------
 * Ubah nama majalah, edisi, teks pengantar, opsi genre, dan tema kartu
 * recap media sosial cukup dari file ini.
 * =========================================================================
 */

export const SITE_CONFIG = {
  brandName: 'Digital Shelf',
  brandTagline: 'Catatan Film, Album & Resonansi Personal',
  issueLabel: 'EDISI NO. 012',
  issueYear: 2026,
  curatorName: 'Abgan', // <-- Ganti dengan namamu
  curatorHandle: '@abgan.archive', // <-- Muncul di footer kartu recap
  footerNote: 'Dicatat perlahan, dibaca ulang sesekali.',
  storageKey: 'digital_shelf_v2',
};

/**
 * Label & teks tab navigasi utama.
 */
export const NAV_TABS = [
  { id: 'shelf', label: 'Rak Koleksi', shortLabel: 'Rak' },
  { id: 'top5', label: 'Top 5 Tahun Ini', shortLabel: 'Top 5' },
  { id: 'recap', label: 'Recap Bulanan', shortLabel: 'Recap' },
];

/**
 * Daftar genre / tag yang tampil di filter & form tambah item.
 * Kamu bebas menambah atau menghapus genre di array ini.
 */
export const FILM_GENRES = [
  'Drama',
  'Sci-Fi',
  'Romansa',
  'Animasi',
  'Klasik',
  'Thriller',
  'Dokumenter',
];

export const MUSIC_GENRES = [
  'Hip-Hop',
  'Indie Pop',
  'Alternatif',
  'R&B / Soul',
  'Jazz-Hop',
  'Rock',
  'Elektronik',
];

/**
 * Daftar layout poster/sampul prosedural (dipakai bila coverUrl kosong).
 */
export const COVER_PATTERNS = [
  { id: 'swiss', label: 'Tipografi Swiss' },
  { id: 'sun', label: 'Lingkaran Sunburst' },
  { id: 'frame', label: 'Bingkai Arsip' },
  { id: 'stripe', label: 'Garis Majalah' },
  { id: 'split', label: 'Dua Bidang' },
  { id: 'minimal', label: 'Monolog Minimal' },
];

/**
 * Tema warna untuk generator kartu Recap Bulanan (HTML5 Canvas).
 * Mengubah hex di sini langsung mengubah hasil render PNG & pratinjau.
 */
export const RECAP_THEMES = [
  {
    id: 'paper',
    name: 'Kertas Hangat',
    bg: '#F5EFE4',
    surface: '#EBE3D3',
    ink: '#1E1B18',
    muted: '#6B6258',
    filmAccent: '#B5442A',
    musicAccent: '#14365D',
    rule: '#CFC4B2',
  },
  {
    id: 'midnight',
    name: 'Tinta Malam',
    bg: '#14365D',
    surface: '#1B4372',
    ink: '#F5EFE4',
    muted: '#BCC9D8',
    filmAccent: '#E38F69',
    musicAccent: '#E7C878',
    rule: '#2D5584',
  },
  {
    id: 'terracotta',
    name: 'Zine Terakota',
    bg: '#9E3A24',
    surface: '#8C321E',
    ink: '#F7F1E6',
    muted: '#E6CEC5',
    filmAccent: '#F3D29B',
    musicAccent: '#F7F1E6',
    rule: '#B9543D',
  },
  {
    id: 'sage',
    name: 'Arsip Sage',
    bg: '#23382E',
    surface: '#2C4639',
    ink: '#F3EDE1',
    muted: '#B7C7BE',
    filmAccent: '#E09A60',
    musicAccent: '#D8C794',
    rule: '#3D5C4C',
  },
];

/**
 * Rasio kanvas untuk ekspor media sosial.
 */
export const RECAP_RATIOS = [
  { id: 'feed', label: '4:5 Feed', width: 1080, height: 1350 },
  { id: 'story', label: '9:16 Story', width: 1080, height: 1920 },
];

/**
 * Nama bulan dalam Bahasa Indonesia.
 */
export const MONTHS_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];
