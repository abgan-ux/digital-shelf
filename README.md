# Digital Shelf — Log Film & Musik Editorial

Website koleksi pribadi bergaya majalah digital (*editorial layout*) untuk mencatat film dan album favorit. Dibangun dengan **React + Vite** tanpa library UI berat sehingga ringan, rapi, dan mudah dimodifikasi untuk kebutuhan portofolio.

## Fitur Utama
- **Rak Koleksi & Indeks Majalah**: Filter medium (Film/Musik), genre, pencarian, pengurutan, serta toggle tampilan **Rak** (poster & sleeve album dengan animasi piringan vinyl) vs **Indeks** (tabel editorial).
- **Reading Spread Detail**: Modal ulasan lengkap dengan **stempel rating kustom kelipatan 0.5**, piringan vinyl berputar pada album, navigasi keyboard (`Esc`, `←`, `→`), serta tambah/edit/hapus catatan.
- **Top 5 Tahun Ini**: Daftar peringkat **HTML5 drag-and-drop**, tombol naik/turun untuk perangkat layar sentuh, catatan kurator inline, dan dropdown ganti karya.
- **Recap Bulanan**: Generator kartu **HTML5 Canvas** real-time (4 tema editorial, rasio `4:5 Feed` & `9:16 Story`), unduh PNG bebas CORS, dan salin caption media sosial.
- **Penyimpanan Otomatis**: Semua perubahan tersimpan di `localStorage` browser (dengan tombol *Reset Data Bawaan* di footer).

## Cara Menjalankan di Lokal
1. Ekstrak file ZIP lalu buka folder `digital-shelf` di VS Code.
2. Jalankan perintah berikut di terminal:
   ```bash
   npm install
   npm run dev
   ```
3. Buka URL yang muncul di terminal (biasanya `http://localhost:5173`).

## Panduan Mengubah Konten & Tampilan
Semua bagian yang paling sering diganti dipisahkan rapi dalam file khusus:

| Kebutuhan | File yang Diedit |
| --- | --- |
| Ganti nama situs, nama kurator, handle `@...`, genre, & tema kartu recap | `src/config/siteConfig.js` |
| Ganti daftar film & album bawaan atau daftar awal Top 5 | `src/data/initialCollection.js` |
| Ganti warna kertas, aksen film/musik, font, atau tekstur grain | `src/styles/tokens.css` |
| Pasang poster/cover gambar asli (lokal) | Taruh di `public/covers/` lalu isi `coverUrl` menjadi `'/covers/nama-file.jpg'` |
| Modifikasi desain kartu ekspor PNG | `src/utils/recapCanvas.js` |

## Struktur Folder
```text
digital-shelf/
├── index.html
├── package.json
├── vite.config.js
├── public/covers/                 # Folder opsional poster/album asli
└── src/
    ├── main.jsx                   # Entry point React & urutan CSS
    ├── App.jsx                    # State utama & koneksi antar komponen
    ├── config/siteConfig.js       # Konfigurasi teks, genre, & tema recap
    ├── data/initialCollection.js  # Data awal koleksi & Top 5
    ├── styles/                    # CSS modular (tokens, global, layout, shelf, modal, top5, recap)
    ├── utils/                     # Helper localStorage, formatter, & engine Canvas
    └── components/                # Komponen UI terpisah & mudah dirawat
```

## Build & Deploy ke Vercel
```bash
npm run build
```
Push folder ini ke GitHub, lalu hubungkan repository ke **Vercel** (framework preset otomatis terdeteksi sebagai **Vite**).
