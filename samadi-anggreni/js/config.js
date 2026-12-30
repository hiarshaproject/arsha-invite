/**
 * ============================================================================
 * WEDDING CONFIGURATION — SATU FILE UNTUK MENGUBAH SELURUH KONTEN UNDANGAN
 * ============================================================================
 * Ubah nama mempelai, tanggal, lokasi, foto, video, musik, cerita cinta,
 * galeri, rekening hadiah, dan pengaturan backend cukup dari file ini.
 */

window.WEDDING_CONFIG = {
  // Identitas & URL dasar (ubah ke custom domain Anda saat online)
  site: {
    baseUrl: '', // Kosong = otomatis memakai origin/path halaman saat ini
    title: 'Samadi & Anggreni — The Wedding',
    description:
      'Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam perayaan pernikahan kami di Denpasar, Bali.',
    hashtags: '#SamadiAanggreniInBali',
    defaultGuestName: 'Tamu Undangan',
    guestCodePrefix: 'SA-2027'
  },

  // Informasi Mempelai
  couple: {
    monogram: 'S & A',
    shortNames: 'Samadi & Anggreni',
    groom: {
      firstName: 'Samadi',
      fullName: 'Made Samadi Wicaksana ',
      role: 'The Groom',
      bio: 'Seorang arsitek yang menemukan ketenangan dalam cahaya senja Denpasar, kayu alami, dan setiap tawa kecil bersama Anggreni.',
      parentsPrefix: 'Putra kedua dari',
      fatherName: 'Bapak I Ketut Sidarta',
      motherName: 'Ibu Ni Luh Putu Sari',
      instagram: '@arshaproject.id',
      instagramUrl: 'https://arshaproject.id/',
      photo: 'assets/images/groom-portrait.jpg'
    },
    bride: {
      firstName: 'Anggreni',
      fullName: 'Ni Luh Anggreni ',
      role: 'The Bride',
      bio: 'Kurator seni dan pencinta bunga kamboja yang percaya bahwa keindahan sejati hadir dalam kesederhanaan yang hangat dan tulus.',
      parentsPrefix: 'Putri pertama dari',
      fatherName: 'Bapak I Wayan Suarya',
      motherName: 'Ibu Putu Erna',
      instagram: '@arshaproject.id',
      instagramUrl: 'https://arshaproject.id/',
      photo: 'assets/images/bride-portrait.jpg'
    }
  },

  // Media Opening, Hero & Closing
  media: {
    // Masukkan file MP4/WebM ke folder assets/video/ untuk video latar belakang penuh.
    // Jika file belum ada, poster hero dengan efek sinematik Ken Burns tampil otomatis.
    openingVideoMp4: 'assets/video/prewedding.mp4',
    openingVideoWebm: 'assets/video/prewedding.webm',
    enableVideoFile: false, // Ubah ke true setelah Anda menaruh file prewedding.mp4
    heroPoster: 'assets/images/hero-prewedding.jpg',
    closingPhoto: 'assets/images/closing-couple.jpg'
  },

  // Musik Latar (Play / Pause)
  audio: {
    // Jika Anda memiliki file MP3 sendiri, taruh di assets/audio/wedding-music.mp3
    // lalu ubah enableMp3File ke true. Jika false, audio ambient lembut bawaan akan berputar.
    enableMp3File: true,
    src: 'assets/audio/wedding-music.mp3',
    volume: 0.42
  },

  // Kutipan / Doa Pembuka
  quote: {
    greeting: 'Om Swastiastu',
    text: '“Ihaiva stam ma vi yaustam, visvam ayur vyasnutam, kridantau putrair naptrbhih, modamanau sve grhe.” — Semoga kalian berdua senantiasa hidup bersama dalam cinta kasih, tak terpisahkan sepanjang masa.',
    source: 'Rgveda X.85.42'
  },

  // Tanggal Utama untuk Countdown (Format ISO dengan zona waktu Bali WITA +08:00)
  weddingDateISO: '2027-08-14T16:00:00+08:00',
  displayDate: 'Saturday, 14 October 2027',
  displayDateShort: '14 . 08 . 2027',
  displayLocationShort: 'Denpasar, Bali',

  // Daftar Acara Pernikahan
  events: [
    {
      id: 'ceremony',
      tag: 'Ceremony',
      title: 'Blessing & Vows',
      dateText: 'Sabtu, 14 October 2027',
      timeText: '15:30 — 17:00 WITA',
      venue: 'Amandari Limestone Pavilion',
      address: 'Jl. Kedewatan, Sayan, Kecamatan Denpasar, Kabupaten Gianyar, Bali 80571',
      dressCode: 'Dress Code: Ivory, Warm Beige & Olive Earth Tones',
      startISO: '2027-08-14T15:30:00+08:00',
      endISO: '2027-08-14T17:00:00+08:00',
      calendarTitle: 'Wedding Ceremony — Samadi & Anggreni',
      calendarDetails: 'Blessing & Vows Ceremony of Made Samadi Wicaksana & Ni Luh Anggreni in Denpasar, Bali.'
    },
    {
      id: 'reception',
      tag: 'Reception',
      title: 'Sunset Intimate Dinner',
      dateText: 'Sabtu, 14 October 2027',
      timeText: '18:00 — 21:30 WITA',
      venue: 'Sayan Valley Glass Terrace',
      address: 'Jl. Raya Sanggingan, Sayan, Kecamatan Denpasar, Kabupaten Gianyar, Bali 80571',
      dressCode: 'Dress Code: Modern Tropical Black Tie / Resort Formal',
      startISO: '2027-08-14T18:00:00+08:00',
      endISO: '2027-08-14T21:30:00+08:00',
      calendarTitle: 'Wedding Reception — Samadi & Ayunda',
      calendarDetails: 'Sunset Intimate Dinner & Celebration of Samadi & Ayunda at Sayan Valley Glass Terrace, Gianyar, Bali.'
    }
  ],

  // Perjalanan Cinta (Timeline)
  loveStory: [
    {
      date: 'March 2022',
      title: 'Pertemuan Pertama di Denpasar',
      description:
        'Berawal dari sebuah pameran arsitektur dan dua cangkir kopi di teras batu kapur Denpasar. Percakapan singkat selama dua puluh menit berubah menjadi sore panjang penuh tawa yang tak pernah kami lupakan.',
      image: 'assets/images/story-first-meet.jpg',
      position: 'center center'
    },
    {
      date: 'October 2025',
      title: 'Sebuah Janji di Bawah Langit Senja',
      description:
        'Tepat saat cahaya keemasan menyentuh lembah hijau Bali, diiringi aroma bunga kamboja yang lembut, Samadi berlutut dengan sebuah cincin sederhana dan bertanya apakah Ni Luh Anggreni bersedia berjalan bersama selamanya.',
      image: 'assets/images/story-proposal.jpg',
      position: 'center center'
    },
    {
      date: 'August 2027',
      title: 'Menuju Babak Baru Bersama',
      description:
        'Kini, dengan restu kedua keluarga dan doa sahabat terdekat, kami siap melangkah ke awal kehidupan rumah tangga—membawa kehangatan Bali sebagai saksi janji suci kami.',
      image: 'assets/images/hero-prewedding.jpg',
      position: '50% 34%'
    }
  ],

  // Galeri Foto Prewedding (6 frame editorial harmonis)
  gallery: [
    {
      src: 'assets/images/hero-prewedding.jpg',
      title: 'Golden Hour at The Pavilion',
      category: 'Prewedding • Denpasar',
      position: '50% 38%'
    },
    {
      src: 'assets/images/bride-portrait.jpg',
      title: 'Grace in Ivory Silk',
      category: 'Bridal Portrait',
      position: '50% 22%'
    },
    {
      src: 'assets/images/groom-portrait.jpg',
      title: 'Timeless Balinese Silhouette',
      category: 'Groom Portrait',
      position: '50% 20%'
    },
    {
      src: 'assets/images/story-first-meet.jpg',
      title: 'Quiet Mornings & Frangipani',
      category: 'Our Moments',
      position: 'center center'
    },
    {
      src: 'assets/images/story-proposal.jpg',
      title: 'The Promise',
      category: 'Engagement Detail',
      position: 'center center'
    },
    {
      src: 'assets/images/closing-couple.jpg',
      title: 'Walking Toward Forever',
      category: 'Sunset Terrace • Bali',
      position: '50% 52%'
    }
  ],

  // Lokasi & Integrasi Google Maps
  location: {
    venueName: 'Sayan Valley Pavilion, Denpasar',
    address: 'Jl. Kedewatan, Sayan, Kecamatan Denpasar, Kabupaten Gianyar, Bali 80571, Indonesia',
    // Ganti URL embed ini dengan Share > Embed a map dari Google Maps venue asli Anda
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Denpasar%2C%20Gianyar%2C%20Bali%2C%20Indonesia&t=&z=13&ie=UTF8&iwloc=&output=embed',
    mapsNavigateUrl: 'https://www.google.com/maps/search/?api=1&query=Sayan+Denpasar+Bali+Indonesia',
    parkingInfo: 'Tersedia layanan valet gratis di pintu gerbang utama pavilion.',
    airportInfo: 'Sekitar 75 menit perjalanan dari Bandara Internasional Ngurah Rai (DPS).',
    stayInfo: 'Rekomendasi penginapan terdekat tersedia di area Sayan & Sanggingan, Denpasar.'
  },

  // Wedding Gift / Rekening & Alamat Kado
  gifts: [
    {
      type: 'bank',
      bank: 'Bank Central Asia (BCA)',
      number: '7720891456',
      displayNumber: '7720 8914 56',
      holder: 'a.n. Made Samadi Wicaksana'
    },
    {
      type: 'bank',
      bank: 'Bank Mandiri',
      number: '1450019283746',
      displayNumber: '145 0019 2837 46',
      holder: 'a.n. Ni Luh Anggreni'
    },
    {
      type: 'address',
      bank: 'Kirim Hadiah Fisik',
      address: 'Villa Tirta Sari No. 18, Jl. Raya Sayan, Denpasar, Denpasar, Bali 80571',
      copyValue: 'Villa Tirta Sari No. 18, Jl. Raya Sayan, Denpasar, Denpasar, Bali 80571',
      holder: 'Penerima: Made Samadi Wicaksana & Ni Luh Anggreni (+62 812-3456-7890)'
    }
  ],

  // Kalimat Penutup
  closing: {
    text: 'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu bagi perjalanan baru kami. Terima kasih atas segala cinta dan perhatian yang tulus.',
    salutation: 'With love & gratitude,'
  },

  // Pengaturan Backend / Database RSVP
  storage: {
    // 'local' = simpan di browser (localStorage, cocok untuk preview & demo langsung)
    // 'api'   = kirim & ambil data dari server database (lihat folder backend/)
    mode: 'local',
    apiBaseUrl: '/api', // Contoh: 'https://api.domainanda.com/api'
    storageKey: 'balinese_luxury_wedding_rsvp_v1'
  },

  // Ucapan Awal (Seed data agar bagian Guest Wishes langsung terasa hidup)
  initialWishes: [
    {
      id: 'seed-1',
      name: 'Nadia & Pratama',
      attendance: 'Hadir',
      guests: 2,
      message:
        'Selamat menempuh hidup baru Samadi & Ayunda. Semoga rumah tangga kalian selalu dipenuhi cahaya hangat, kedamaian, dan tawa seperti senja di Denpasar.',
      code: 'RA-2027-01',
      createdAt: '2026-12-20T09:15:00+08:00'
    },
    {
      id: 'seed-2',
      name: 'Keluarga Dr. Surya Dharma',
      attendance: 'Hadir',
      guests: 2,
      message:
        'Rahajeng nyanggra galah sane becik. Doa terbaik untuk kebahagiaan, kesehatan, dan cinta yang langgeng selamanya.',
      code: 'RA-2027-02',
      createdAt: '2026-12-22T14:40:00+08:00'
    },
    {
      id: 'seed-3',
      name: 'Clara Santoso',
      attendance: 'Tidak Hadir',
      guests: 0,
      message:
        'Mohon maaf belum bisa terbang ke Bali di bulan Agustus karena jadwal di luar negeri. Sending both of you the warmest love and endless blessings!',
      code: 'RA-2027-03',
      createdAt: '2026-12-25T19:05:00+08:00'
    }
  ]
};
