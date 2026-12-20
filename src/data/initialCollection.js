/**
 * =========================================================================
 * DATA AWAL KOLEKSI FILM & MUSIK (MUDAH DIGANTI)
 * -------------------------------------------------------------------------
 * Edit array INITIAL_ITEMS untuk menambah, menghapus, atau mengubah
 * ulasan, rating, warna sampul, hingga URL poster asli.
 *
 * Panduan properti tiap item:
 * - id          : teks unik tanpa spasi
 * - type        : 'film' atau 'music'
 * - title       : judul film atau lagu/album
 * - creator     : sutradara (film) atau musisi/band (music)
 * - year        : tahun rilis (angka)
 * - genre       : genre utama (sesuaikan dengan FILM_GENRES / MUSIC_GENRES)
 * - rating      : 0.5 sampai 5.0 (bisa kelipatan 0.5)
 * - dateLogged  : format 'YYYY-MM-DD' (dipakai oleh filter & Recap Bulanan)
 * - runtime     : durasi film atau nama album/format trek
 * - pullQuote   : kutipan pendek / baris favorit yang tampil menonjol
 * - review      : ulasan singkat bergaya editorial
 * - palette     : [warnaDasar, warnaAksen, warnaTeks] untuk sampul prosedural
 * - pattern     : 'swiss' | 'sun' | 'frame' | 'stripe' | 'split' | 'minimal'
 * - coverUrl    : opsional — URL gambar atau '/covers/nama-file.jpg'
 * - featured    : true untuk satu item utama di Hero Spotlight
 * =========================================================================
 */

export const INITIAL_ITEMS = [
  // ===================== FILM (5) =====================
  {
    id: 'film-dead-poets-society',
    type: 'film',
    title: 'Dead Poets Society',
    creator: 'Peter Weir',
    year: 1989,
    genre: 'Drama',
    rating: 5.0,
    dateLogged: '2026-12-08',
    runtime: '128 mnt',
    pullQuote: 'Bahasa tidak diciptakan semata untuk berhitung, melainkan untuk hidup.',
    review:
      'Setiap adegan di ruang kelas Pak Keating terasa hangat sekaligus getir. Film yang paling pas ditonton ulang saat mulai terlalu sibuk mengejar target sampai lupa menikmati proses belajar itu sendiri.',
    palette: ['#2B332A', '#D9A15B', '#F4EDE1'],
    pattern: 'frame',
    coverUrl: '/covers/dead-poets-society.jpg',
    featured: true,
  },
  {
    id: 'film-memento',
    type: 'film',
    title: 'Memento',
    creator: 'Christopher Nolan',
    year: 2000,
    genre: 'Thriller',
    rating: 4.5,
    dateLogged: '2026-12-14',
    runtime: '113 mnt',
    pullQuote: 'Saat ingatan tak lagi bisa dipercaya, potongan catatan kecil jadi satu-satunya pegangan.',
    review:
      'Alur mundur-maju yang disusun Christopher Nolan bukan sekadar gimik teknis, melainkan cara cerdas membuat penonton ikut merasakan kebingungan Leonard. Satu film yang justru makin seru saat ditonton ulang.',
    palette: ['#1D2835', '#C8B8A2', '#F2EEE7'],
    pattern: 'split',
    coverUrl: '/covers/memento.jpg',
    featured: false,
  },
  {
    id: 'film-the-pursuit-of-happyness',
    type: 'film',
    title: 'The Pursuit of Happyness',
    creator: 'Gabriele Muccino',
    year: 2006,
    genre: 'Drama',
    rating: 4.5,
    dateLogged: '2026-12-02',
    runtime: '117 mnt',
    pullQuote: 'Tidak ada jaminan jalan akan mulus, tapi konsistensi kecil selalu layak dijaga.',
    review:
      'Kisah nyata Chris Gardner terasa membumi tanpa harus berlebihan memeras emosi. Cara Will Smith memerankan ayah yang tetap tenang di bawah tekanan hidup membuat akhir filmnya terasa begitu melegakan.',
    palette: ['#2C3E50', '#E09F5A', '#F7F1E5'],
    pattern: 'sun',
    coverUrl: '/covers/the-pursuit-of-happyness.jpg',
    featured: false,
  },
  {
    id: 'film-no-country-for-old-men',
    type: 'film',
    title: 'No Country for Old Men',
    creator: 'Joel & Ethan Coen',
    year: 2007,
    genre: 'Thriller',
    rating: 5.0,
    dateLogged: '2026-12-20',
    runtime: '122 mnt',
    pullQuote: 'Ketegangan yang dibangun dari keheningan justru jauh lebih membekas daripada musik latar.',
    review:
      'Hampir tanpa musik pengiring, Coen bersaudara menyulap lanskap gurun Texas jadi terasa dingin dan tak tertebak. Penampilan Javier Bardem sebagai Anton Chigurh sukses jadi salah satu antagonis paling ikonik.',
    palette: ['#2C241E', '#D1823C', '#F4EDE1'],
    pattern: 'swiss',
    coverUrl: '/covers/no-country-for-old-men.jpg',
    featured: false,
  },
  {
    id: 'film-good-will-hunting',
    type: 'film',
    title: 'Good Will Hunting',
    creator: 'Gus Van Sant',
    year: 1997,
    genre: 'Drama',
    rating: 5.0,
    dateLogged: '2026-11-27',
    runtime: '126 mnt',
    pullQuote: 'Kecerdasan saja tidak cukup kalau seseorang masih takut membuka diri pada masa depan.',
    review:
      'Percakapan di bangku taman dan ruang terapi terasa hangat, jujur, dan manusiawi. Film tentang potensi, rasa takut gagal, serta pentingnya punya mentor yang mau mendengar tanpa menghakimi.',
    palette: ['#243B4A', '#D6B17C', '#F5EFE4'],
    pattern: 'minimal',
    coverUrl: '/covers/good-will-hunting.jpg',
    featured: false,
  },

  // ===================== MUSIK (4) =====================
  {
    id: 'music-taking-whats-not-yours',
    type: 'music',
    title: "Taking What's Not Yours",
    creator: 'TV Girl',
    year: 2016,
    genre: 'Indie Pop',
    rating: 4.5,
    dateLogged: '2026-12-18',
    runtime: 'Who Really Cares · Trek',
    pullQuote: 'Nuansa retro yang santai, catchy, dan menyimpan ironi ringan di balik beat-nya.',
    review:
      'Loop drum dan potongan vokal khas TV Girl membuat lagu ini langsung nempel sejak putaran pertama. Cocok diputar malam hari saat butuh suasana santai namun tetap hidup.',
    palette: ['#2B2D5C', '#D84E8A', '#F6EDF2'],
    pattern: 'stripe',
    coverUrl: '/covers/taking-whats-not-yours.jpg',
    featured: false,
  },
  {
    id: 'music-louise',
    type: 'music',
    title: 'Louise',
    creator: 'TV Girl',
    year: 2014,
    genre: 'Indie Pop',
    rating: 4.5,
    dateLogged: '2026-12-11',
    runtime: 'French Exit · Trek',
    pullQuote: 'Melodi pop lembut yang terdengar nostalgia sekaligus getir di waktu bersamaan.',
    review:
      'Salah satu nomor paling mengena dari album French Exit. Beat-nya sederhana tapi atmosfernya hangat, pas untuk menemani waktu luang atau sekadar bengong di depan layar.',
    palette: ['#4D263E', '#DF7599', '#F7EFF3'],
    pattern: 'sun',
    coverUrl: '/covers/louise.jpg',
    featured: false,
  },
  {
    id: 'music-champagne-supernova',
    type: 'music',
    title: 'Champagne Supernova',
    creator: 'Oasis',
    year: 1995,
    genre: 'Rock',
    rating: 5.0,
    dateLogged: '2026-11-22',
    runtime: "(What's the Story) Morning Glory? · Trek",
    pullQuote: 'Tujuh menit yang terasa seperti perjalanan panjang dari tenang sampai meledak lega.',
    review:
      'Penutup album yang megah dengan lapisan gitar berlapis dan klimaks yang selalu bikin merinding. Tipe lagu yang rasanya tidak pernah terlalu panjang seberapa pun sering diputar ulang.',
    palette: ['#22384A', '#D9C49B', '#F4EFE4'],
    pattern: 'frame',
    coverUrl: '/covers/champagne-supernova.jpg',
    featured: false,
  },
  {
    id: 'music-doomsday',
    type: 'music',
    title: 'Doomsday',
    creator: 'MF DOOM',
    year: 1999,
    genre: 'Hip-Hop',
    rating: 5.0,
    dateLogged: '2026-12-05',
    runtime: 'Operation: Doomsday · Trek',
    pullQuote: 'Sample soul lembut berpadu rima rapat tanpa usaha berlebih.',
    review:
      'Salah satu trek pengantar paling ikonik dari katalog MF DOOM. Alur vokal santainya yang kontras dengan beat nostalgia membuat lagu ini nyaman diputar kapan saja.',
    palette: ['#2A2B26', '#D46A2E', '#F3ECDF'],
    pattern: 'split',
    coverUrl: '/covers/doomsday.jpg',
    featured: false,
  },
];

/**
 * Daftar awal Top 5 tahun ini (berisi id dari INITIAL_ITEMS + catatan kurator).
 */
export const INITIAL_TOP_FIVE = [
  {
    itemId: 'film-dead-poets-society',
    note: 'Tontonan wajib ulang saat mulai merasa terlalu kaku mengejar target.',
  },
  {
    itemId: 'film-good-will-hunting',
    note: 'Paling kena soal potensi, rasa takut gagal, dan pentingnya mentor yang tepat.',
  },
  {
    itemId: 'film-no-country-for-old-men',
    note: 'Standar tinggi untuk ketegangan visual tanpa bergantung pada musik latar.',
  },
  {
    itemId: 'music-champagne-supernova',
    note: 'Lagu penutup paling megah untuk diputar saat pikiran lagi penuh.',
  },
  {
    itemId: 'music-doomsday',
    note: 'Beat soul santai dan rima rapat yang tidak pernah bosan diulang.',
  },
];