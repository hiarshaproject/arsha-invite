# Modern Balinese Luxury — Online Wedding Invitation Website

Website undangan pernikahan digital dengan konsep **Modern Balinese Luxury**: perpaduan arsitektur & ornamen ukiran Bali minimalis (*Patra Punggel* & bunga kamboja) dengan palet warna **ivory, champagne gold, warm beige, dan olive green**.

Dibangun menggunakan **HTML5, CSS3 (Vanilla CSS), dan JavaScript modular** tanpa ketergantungan framework berat maupun build step — siap langsung dibuka, diedit, dan dijalankan di **Visual Studio Code**.

---

## Struktur Folder

```text
balinese-luxury-wedding/
├── index.html                   # Halaman utama undangan (SEO & Open Graph ready)
├── admin.html                   # Admin Dashboard (RSVP, Export Excel/CSV & QR Generator)
├── css/
│   ├── variables.css            # Design tokens: warna, font, spacing, shadow
│   ├── base.css                 # Reset, tipografi, tombol, form, toast notification
│   ├── ornaments.css            # Ornamen ukiran Bali, corner frame, monogram, floating dust
│   ├── sections.css             # Styling seluruh 9 section + lightbox + QR modal
│   ├── animations.css           # Keyframes, Ken Burns hero, scroll reveal, photo curtain reveal
│   ├── admin.css                # Styling editorial untuk Admin Dashboard
│   └── responsive.css           # Breakpoint desktop, tablet, dan smartphone (iOS/Android)
├── js/
│   ├── config.js                # PUSAT KONFIGURASI — ubah semua teks/media/acara di sini
│   ├── ornaments.js             # Komponen reusable SVG ukiran Bali & mandala watermark
│   ├── storage.js               # Adapter penyimpanan (localStorage & siap switch ke REST API)
│   ├── qrcode.js                # Generator QR Code SVG murni JavaScript (tanpa CDN)
│   ├── audio.js                 # Controller musik latar (MP3 lokal + ambient synth bawaan)
│   ├── calendar.js              # Generator Add to Calendar (Google Calendar & file .ics)
│   ├── animations.js            # Scroll reveal, parallax, dan floating ornaments
│   ├── gallery.js               # Gallery switcher, slider, touch swipe & lightbox
│   ├── app.js                   # Logika utama undangan (personalisasi URL, countdown, RSVP)
│   └── admin.js                 # Logika dashboard (KPI, filter, export Excel/CSV, QR studio)
├── assets/
│   ├── images/                  # Koleksi foto editorial Modern Balinese Luxury
│   ├── video/                   # Tempat meletakkan prewedding.mp4 / .webm
│   ├── audio/                   # Tempat meletakkan wedding-music.mp3
│   └── ornaments/               # Aset SVG divider Bali standalone
├── backend/
│   ├── schema.sql               # Skema database (PostgreSQL / Supabase / MySQL)
│   ├── api-example-node.js      # Contoh REST API Node.js + Express
│   ├── api-example.php          # Contoh REST API PHP + MySQL (cPanel)
│   └── CUSTOM-DOMAIN-GUIDE.md   # Panduan custom domain & wildcard subdomain
└── .vscode/
    ├── settings.json            # Pengaturan Live Server & indentasi VS Code
    └── extensions.json          # Rekomendasi ekstensi VS Code
```

---

## Cara Menjalankan di Visual Studio Code

1. Buka folder `balinese-luxury-wedding` di **Visual Studio Code**.
2. Install ekstensi **Live Server** (sudah direkomendasikan di `.vscode/extensions.json`).
3. Klik kanan pada `index.html` → pilih **Open with Live Server**.
4. Browser akan terbuka di `http://127.0.0.1:5500/index.html`.
5. Untuk mencoba **personalisasi nama tamu**, buka URL:
   ```text
   http://127.0.0.1:5500/index.html?to=Bapak+%26+Ibu+Wayan+Sudirman
   ```
6. Untuk membuka **Admin Dashboard & QR Code Generator**, buka:
   ```text
   http://127.0.0.1:5500/admin.html
   ```

> **Alternatif tanpa ekstensi:** Anda juga dapat menjalankan `python3 -m http.server 8000` di terminal dalam folder proyek, lalu buka `http://localhost:8000`.

---

## Cara Mengubah Konten & Desain

### 1. Mengganti Teks, Tanggal, Lokasi, Rekening & Foto
Cukup edit **`js/config.js`**:
- `couple` — Nama lengkap, bio, orang tua, Instagram, dan path foto kedua mempelai.
- `weddingDateISO` — Target tanggal & jam untuk live countdown (format ISO `+08:00` WITA).
- `events` — Detail acara, dress code, dan teks untuk tombol *Add to Calendar*.
- `loveStory` — Perjalanan cinta (tambah/ubah item timeline dengan mudah).
- `gallery` — Daftar foto galeri, judul, kategori, dan focal point (`position`).
- `location` — URL embed Google Maps & link navigasi.
- `gifts` — Nomor rekening bank dan alamat pengiriman kado fisik.

### 2. Mengganti Warna & Font
Cukup edit **`css/variables.css`**:
- Warna utama: `--color-ivory`, `--color-gold`, `--color-beige`, `--color-olive`.
- Font: `--font-serif` (`Cormorant Garamond`) dan `--font-sans` (`Plus Jakarta Sans`).

### 3. Menambahkan Video Prewedding
1. Kompres video Anda (disarankan `1080p`, codec H.264, `< 8 MB`, tanpa audio).
2. Simpan sebagai `assets/video/prewedding.mp4` (dan opsional `prewedding.webm`).
3. Di `js/config.js`, ubah:
   ```js
   media: {
     enableVideoFile: true,
     ...
   }
   ```
Selama `enableVideoFile: false`, halaman pembuka menampilkan foto hero beresolusi tinggi dengan animasi sinematik *Ken Burns* yang ringan dan mulus.

### 4. Mengganti Musik Latar
1. Simpan file MP3 (`128 kbps` agar cepat dimuat) sebagai `assets/audio/wedding-music.mp3`.
2. Di `js/config.js`, ubah `audio.enableMp3File: true`.
Jika `false`, website memutar musik ambient lembut bernuansa Bali menggunakan Web Audio API bawaan browser.

---

## Fitur Utama & Tambahan

- **Opening Page Sinematik**: Mendukung video prewedding full-screen, nama tamu personal dari URL (`?to=`), dan tombol *Open Invitation* yang otomatis memutar musik (kompatibel Chrome, Safari, iOS & Android).
- **QR Code Digital Pass**: Dihasilkan secara lokal dalam format SVG tajam (ISO/IEC 18004) melalui `js/qrcode.js` tanpa API eksternal.
- **Admin Dashboard (`admin.html`)**:
  - Statistik RSVP real-time (Total, Hadir, Estimasi Kursi, Tidak Hadir).
  - Pencarian, filter status, dan hapus data.
  - **Export Excel (`.xls`)** & **Export CSV (UTF-8 BOM)**.
  - Generator Link Personal, Template Pesan WhatsApp, dan Download QR SVG.
- **Integrasi Database Backend**: Lihat `backend/schema.sql`, `backend/api-example-node.js`, dan `backend/api-example.php`. Untuk mengaktifkan mode database nyata, ubah `storage.mode` di `js/config.js` dari `'local'` menjadi `'api'` dan isi `storage.apiBaseUrl`.
- **SEO & Social Media Preview**: Dilengkapi meta tags Open Graph (`og:title`, `og:description`, `og:image`) dan Twitter Card pada `index.html`.
- **Custom Domain**: Lihat panduan lengkap di `backend/CUSTOM-DOMAIN-GUIDE.md`.

---

## Tips Optimasi Performa

- Gunakan gambar format **JPEG/WebP** dengan lebar maksimal `1600px–1920px` untuk banner dan `1000px` untuk potret (`< 400 KB` idealnya).
- Semua foto di bawah lipatan layar sudah menggunakan `loading="lazy"`.
- Gunakan video muted dengan bitrate `1.5–3 Mbps` agar cepat dimuat di jaringan 4G/5G smartphone.
- Animasi menghormati preferensi aksesibilitas `prefers-reduced-motion`.
