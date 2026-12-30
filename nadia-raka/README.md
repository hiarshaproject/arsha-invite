# Template Undangan Pernikahan Online — Tema Elegant

Template undangan pernikahan digital yang bersih, responsif (*split-screen* elegan di desktop dan layar penuh di mobile), dan mudah dikembangkan menggunakan **HTML, CSS, dan JavaScript murni** tanpa *framework* tambahan.

## Struktur File

```text
undangan-elegant/
├── index.html          # Struktur halaman & semua section undangan
├── style.css           # Tema warna, tipografi, layout & animasi
├── script.js           # Konfigurasi data & semua fitur interaktif
├── assets/             # Foto-foto editorial (ganti dengan foto Anda)
│   ├── cover.jpg
│   ├── desktop-panel.jpg
│   ├── bride.jpg
│   ├── groom.jpg
│   ├── rings.jpg
│   └── table.jpg
└── README.md           # Panduan kustomisasi
```

## Cara Mengubah Data Undangan

Hampir seluruh informasi dapat diubah langsung dari objek `INVITATION_CONFIG` di bagian paling atas file `script.js`:
- Nama lengkap & panggilan mempelai, nama orang tua, dan tautan Instagram
- Tanggal acara & target hitung mundur (`countdownTarget`)
- Jadwal & lokasi acara (`events`) beserta link Google Maps
- Cerita cinta (`stories`)
- Daftar foto galeri (`gallery`) dan *caption*
- Nomor rekening bank & alamat pengiriman kado (`gifts`)
- Lagu latar (`audioUrl`): biarkan kosong `""` untuk alunan piano ambient bawaan, atau isi dengan `"assets/music.mp3"` jika ingin memakai file MP3 sendiri.

## Cara Mengubah Nama Tamu Otomatis

Tambahkan parameter `?to=Nama%20Tamu` di belakang URL undangan, contoh:

```text
index.html?to=Keluarga%20Kevin%20Halim
```

Nama tamu akan tampil otomatis di layar sampul dan langsung terisi pada kolom nama di formulir RSVP.

## Cara Mengubah Warna & Font

Edit variabel CSS pada blok `:root` di bagian atas file `style.css` (misalnya `--bg-ivory`, `--bg-linen`, `--bg-dark`, `--accent-bronze`, `--font-serif`, `--font-script`, `--font-sans`).

## Menjalankan Secara Lokal

Cukup buka `index.html` di browser, atau jalankan server lokal sederhana agar fitur clipboard & font berjalan optimal:

```bash
python3 -m http.server 8000
```

> Catatan: Fitur RSVP & Ucapan saat ini tersimpan di `localStorage` browser agar mudah diuji tanpa backend. Untuk penggunaan produksi (data tersimpan di server bersama untuk semua tamu), hubungkan fungsi submit di `initRsvp()` pada `script.js` ke Google Sheets API, Supabase, Firebase, atau backend pilihan Anda.
