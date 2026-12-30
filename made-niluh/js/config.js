/**
 * =====================================================================
 *  CONFIG.JS - FILE UTAMA UNTUK MENGUBAH DATA UNDANGAN
 * =====================================================================
 *  Cukup ubah nilai di bawah ini untuk mengganti:
 *  - Nama mempelai dan orang tua
 *  - Tanggal, waktu, dan alamat acara
 *  - Link Google Maps dan Instagram
 *  - Cerita cinta, galeri foto, nomor rekening / kado digital
 *  - Musik latar (file .mp3 lokal di assets/audio/)
 *
 *  Tip: untuk nama tamu dinamis, buka link dengan tambahan ?to=Nama+Tamu
 *  Contoh: index.html?to=Bapak+Putu+%26+Keluarga
 * =====================================================================
 */

const INVITATION_CONFIG = {
  // Pengaturan umum dan meta
  meta: {
    pageTitle: "The Wedding Of Made & Ni Luh",
    coverLabel: "The Wedding Of",
    guestGreeting: "Kepada Yth.",
    guestSubGreeting: "Bapak/Ibu/Saudara/i",
    defaultGuestName: "Tamu Undangan",
    buttonLabel: "Buka Undangan",
    scrollHint: "Gulir ke bawah",
    hashtag: "#MadeNiLuhForever",
  },

  // Saklar section (true = tampil, false = sembunyikan)
  sections: {
    opening: true,
    mempelai: true,
    countdown: true,
    acara: true,
    story: false,
    galeri: true,
    hadiah: true,
    rsvp: true,
    penutup: true,
    floatingNav: true,
    music: true,
    petals: true,
  },

  // Saklar elemen visual di cover depan
  coverElements: {
    heroArea: false,
    archPhoto: false,
    archCrest: false,
    archCurve: false,
    sideFlorals: false,
    cornerFlorals: true,
    borderFrame: true,
    subtitle: true,
    scrollHint: true,
  },

  // Data mempelai
  couple: {
    coverFirstName: "Made",
    coverSecondName: "Ni Luh",
    nicknameOrder: ["Made", "Ni Luh"],

    groom: {
      fullName: "Made, S.M.",
      childOrder: "Putra dari",
      parentsShort: "Putra dari Bapak I Ketut & Ibu Luh",
      father: "Bapak I Ketut",
      mother: "Ibu Luh",
      address: "Desa Tamblang, Buleleng, Bali",
      instagram: "arshaproject.id",
      photo: "assets/images/groom.jpg",
    },

    bride: {
      fullName: "Ni Luh, ST.Par.",
      childOrder: "Putri dari",
      parentsShort: "Putri dari Bapak I Wayan & Ibu Luh",
      father: "Bapak I Wayan",
      mother: "Ibu Luh",
      address: "Desa Panjer, Denpasar Selatan, Bali",
      instagram: "arshaproject.id",
      photo: "assets/images/bride.jpg",
    },

    heroPhoto: "assets/images/couple-hero.jpg",
  },

  // Salam pembuka dan kutipan suci
  opening: {
    greeting: "Om Swastiastu",
    introText:
      "Atas Asung Kertha Wara Nugraha Ida Sang Hyang Widhi Wasa / Tuhan Yang Maha Esa, kami bermaksud mengundang Bapak/Ibu/Saudara/i pada Upacara Manusa Yadnya Pawiwahan (Pernikahan) putra-putri kami.",
    quoteText:
      "Ihaiva stam ma vi yaustam, visvam ayur vyasnutam. Kridantau putrair naptrbhih, modamanau sve grhe.",
    quoteTranslation:
      "Ya Tuhan Yang Maha Pemurah, anugerahkanlah kepada pasangan pengantin ini agar tetap bersatu dan tidak pernah terpisahkan. Semoga mereka dikaruniai kebahagiaan, kesehatan, serta umur panjang di dalam rumah tangga mereka.",
    quoteSource: "Rg Veda X.85.42",
  },

  // Countdown (format ISO dengan timezone WITA +08:00)
  countdown: {
    targetDateISO: "2027-05-16T09:00:00+08:00",
    displayDate: "Minggu, 16 Mei 2027",
    calendarTitle: "Pernikahan Made & Ni Luh",
    calendarDetails: "Undangan Pernikahan Made, S.M. & Ni Luh, ST.Par.",
    calendarLocation: "Puri Tamblang, Buleleng, Bali",
    calendarStartUTC: "20270516T010000Z",
    calendarEndUTC: "20270516T090000Z",
  },

  // Rangkaian acara
  events: [
    {
      title: "Upacara Pawiwahan",
      day: "Minggu",
      date: "16",
      monthYear: "Mei 2027",
      time: "09.00 - 11.30 WITA",
      venue: "Kediaman Mempelai Pria",
      address: "Puri Tamblang, Buleleng, Bali",
      mapUrl: "https://maps.app.goo.gl/LN5VQYVR7w1tQG6G6",
    },
    {
      title: "Resepsi Pernikahan",
      day: "Minggu",
      date: "16",
      monthYear: "Mei 2027",
      time: "13.00 - 18.00 WITA",
      venue: "Puri Tamblang",
      address: "Puri Tamblang, Buleleng, Bali",
      mapUrl: "https://maps.app.goo.gl/LN5VQYVR7w1tQG6G6",
    },
  ],

  // Cerita cinta
  loveStory: [
    {
      year: "2022",
      title: "Pertama Bertemu",
      description:
        "Kami pertama kali dipertemukan pada sebuah acara komunitas budaya di Denpasar. Obrolan singkat tentang tradisi dan kopi sore menjadi awal cerita kami.",
    },
    {
      year: "2024",
      title: "Menjalin Kasih",
      description:
        "Setelah dua tahun saling mengenal dan mendukung impian masing-masing, kami sepakat melangkah bersama dalam sebuah komitmen yang tulus.",
    },
    {
      year: "2026",
      title: "Meminta Restu",
      description:
        "Dengan penuh rasa syukur, kedua keluarga bertemu untuk saling mengikat janji dan memohon restu menuju kehidupan rumah tangga.",
    },
    {
      year: "2027",
      title: "Hari Bahagia",
      description:
        "Atas restu Ida Sang Hyang Widhi Wasa dan kedua keluarga, kami siap memulai lembaran baru bersama selamanya.",
    },
  ],

  // Galeri foto
  gallery: [
    {
      src: "assets/images/couple-hero.jpg",
      caption: "Pawiwahan Made & Ni Luh",
    },
    {
      src: "assets/images/gallery-1.jpg",
      caption: "Langkah Bersama di Buleleng",
    },
    {
      src: "assets/images/groom.jpg",
      caption: "Made, S.M.",
    },
    {
      src: "assets/images/bride.jpg",
      caption: "Ni Luh, ST.Par.",
    },
  ],

  // Kado digital
  gifts: {
    subtitle:
      "Doa restu Anda merupakan karunia terindah bagi kami. Namun jika Bapak/Ibu/Saudara/i berkenan memberikan tanda kasih, dapat disalurkan melalui:",
    accounts: [
      {
        bank: "Bank BCA",
        accountNumber: "123456789",
        accountHolder: "Made",
      },
      {
        bank: "Bank Mandiri",
        accountNumber: "123456789",
        accountHolder: "Ni Luh",
      },
    ],
    shipping: {
      recipient: "Made & Ni Luh",
      phone: "0812-3456-7890",
      address: "Puri Tamblang, Buleleng, Bali",
    },
  },

  // Ucapan awal sebelum tamu mengisi form
  initialWishes: [
    {
      name: "Keluarga Besar Bapak Wayan",
      attendance: "Hadir",
      message:
        "Selamat menempuh hidup baru Made & Ni Luh. Semoga langgeng riwekasan dan selalu diberkahi kebahagiaan.",
      time: "2 jam lalu",
    },
    {
      name: "Ni Komang Sari & Suami",
      attendance: "Hadir",
      message:
        "Turut berbahagia untuk kalian berdua! Sampai jumpa di hari resepsi nanti ya.",
      time: "5 jam lalu",
    },
    {
      name: "Putu Adi Pratama",
      attendance: "Tidak Hadir",
      message:
        "Mohon maaf belum bisa hadir langsung karena tugas di luar pulau. Doa terbaik untuk Made & Ni Luh!",
      time: "1 hari lalu",
    },
  ],

  // Penutup
  closing: {
    thankYou:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.",
    farewellGreeting: "Om Shanti, Shanti, Shanti, Om",
    signatureNames: "Made & Ni Luh",
    footerCredit: "by A R S H A",
  },

  // Musik latar
  music: {
    enabled: true,
    audioSrc: "assets/audio/Ratihkamajaya.mp3",
    volume: 0.45,
  },
};