Taruh file musik latar Anda di folder ini dengan nama:
- wedding-music.mp3 (rekomendasi: 128 kbps agar ringan dimuat di smartphone)

Setelah file diletakkan di sini, buka js/config.js dan ubah:
  audio: {
    enableMp3File: true,
    ...
  }

Jika enableMp3File bernilai false, website otomatis memutar musik ambient lembut bawaan (Web Audio API) tanpa perlu file eksternal.
