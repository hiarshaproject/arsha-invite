/* =========================================================================
   KONFIGURASI UTAMA UNDANGAN
   Cukup ubah data di dalam INVITATION_CONFIG ini untuk menyesuaikan nama,
   tanggal, acara, cerita, galeri, rekening, dan lagu latar.
   ========================================================================= */

const INVITATION_CONFIG = {
  brideShort: "Nadia",
  brideFull: "Nadia Putri Larasati",
  brideParents: "Bapak Hendra Larasati & Ibu Dewi Kartika",
  brideInstagram: "@arshaproject.id",
  brideInstagramUrl: "https://www.instagram.com/arshaproject.id?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==",

  groomShort: "Raka",
  groomFull: "Raka Pratama Wijaya",
  groomParents: "Bapak Surya Wijaya & Ibu Ratna Kusuma",
  groomInstagram: "@arshaproject.id",
  groomInstagramUrl: "https://www.instagram.com/rakapratama?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==",

  monogram: "N & R",
  dateFull: "Sabtu, 14 Agustus 2027",
  dateShort: "14 · 08 · 2027",
  city: "Ubud, Bali",

  // Format ISO dengan zona waktu (+07:00 WIB, +08:00 WITA, +09:00 WIT)
  countdownTarget: "2027-08-14T08:30:00+08:00",

  // Detail untuk file kalender (.ics)
  calendarEvent: {
    title: "Pernikahan Nadia & Raka",
    startUtc: "20270814T003000Z", // 08:30 WITA
    endUtc: "20270814T130000Z",   // 21:00 WITA
    location: "Villa Svara Heritage, Jl. Raya Campuhan No. 18, Ubud, Gianyar, Bali",
    description: "Dengan penuh rasa syukur kami mengundang Anda menghadiri pernikahan Nadia Putri Larasati & Raka Pratama Wijaya.",
  },

  quoteText:
    "“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram di sampingnya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”",
  quoteSource: "QS. Ar-Rum : 21",

  // Lagu latar (backsound). File MP3 ada di folder assets.
  // Jika dikosongkan "", undangan memutar alunan piano ambient lembut.
  audioUrl: "assets/Perfect.mp3",

  events: [
    {
      tag: "Ceremony",
      title: "Akad Nikah",
      date: "Sabtu, 14 Agustus 2027",
      time: "08.30 – 10.00 WITA",
      venue: "The Pavilion, Villa Svara Heritage",
      address: "Jl. Raya Campuhan No. 18, Sayan, Ubud, Gianyar, Bali 80571",
      mapsUrl: "https://maps.google.com/?q=Ubud+Gianyar+Bali",
    },
    {
      tag: "Celebration",
      title: "Resepsi Pernikahan",
      date: "Sabtu, 14 Agustus 2027",
      time: "18.00 – 21.00 WITA",
      venue: "Courtyard Terrace, Villa Svara Heritage",
      address: "Jl. Raya Campuhan No. 18, Sayan, Ubud, Gianyar, Bali 80571",
      mapsUrl: "https://maps.google.com/?q=Ubud+Gianyar+Bali",
    },
  ],

  stories: [
    {
      year: "2021",
      title: "Pertemuan Pertama",
      text: "Kami dipertemukan dalam sebuah pameran arsitektur di Jakarta. Obrolan singkat tentang kopi dan ruang terbuka menjadi awal dari banyak cerita panjang.",
    },
    {
      year: "2022",
      title: "Mulai Berkomitmen",
      text: "Setelah setahun saling mengenal lebih dekat, kami sepakat berjalan bersama dan saling mendukung impian masing-masing dengan penuh kepercayaan.",
    },
    {
      year: "2026",
      title: "Lamaran",
      text: "Dikelilingi doa hangat kedua keluarga besar, kami mengikat niat baik dalam sebuah pertemuan sederhana yang penuh haru dan rasa syukur.",
    },
    {
      year: "2027",
      title: "Menuju Pelaminan",
      text: "Dengan restu orang tua dan orang-orang tercinta, kami melangkah menuju babak baru kehidupan bersama sebagai suami dan istri.",
    },
  ],

  // Opsi layout: "" (portrait 3:4), "wide" (lebar 2 kolom 4:3), "square" (1:1)
  gallery: [
    {
      src: "assets/desktop-panel.jpg",
      alt: "Nadia dan Raka berjalan bergandengan tangan di teras vila Bali",
      caption: "Pagi yang tenang di teras batu kapur Ubud",
      layout: "wide",
    },
    {
      src: "assets/bride.jpg",
      alt: "Potret mempelai wanita Nadia memegang buket mawar putih",
      caption: "Nadia — dalam balutan sutra ivory",
      layout: "",
    },
    {
      src: "assets/groom.jpg",
      alt: "Potret mempelai pria Raka di bawah lengkungan vila",
      caption: "Raka — menanti hari bahagia",
      layout: "",
    },
    {
      src: "assets/rings.jpg",
      alt: "Dua cincin pernikahan emas di atas kertas katun dengan daun zaitun",
      caption: "Simbol ikatan suci yang abadi",
      layout: "square",
    },
    {
      src: "assets/table.jpg",
      alt: "Meja resepsi taman dihiasi lilin dan bunga putih saat senja",
      caption: "Malam hangat di bawah cahaya lilin",
      layout: "square",
    },
    {
      src: "assets/cover.jpg",
      alt: "Nadia dan Raka berdiri di bawah lengkungan batu kapur",
      caption: "Langkah awal menuju selamanya",
      layout: "wide",
    },
  ],

  gifts: {
    banks: [
      {
        bank: "BCA",
        badge: "Transfer Bank",
        accountNumber: "1234 5678 9012",
        accountHolder: "a.n. Nadia Putri Larasati",
      },
      {
        bank: "Mandiri",
        badge: "Transfer Bank",
        accountNumber: "1400 0987 6543 210",
        accountHolder: "a.n. Raka Pratama Wijaya",
      },
    ],
    address: {
      recipient: "Nadia Putri Larasati / Raka Pratama Wijaya",
      street:
        "Jl. Kemang Selatan Raya No. 45, RT 04 / RW 03, Cilandak Timur, Jakarta Selatan 12560 (contoh alamat — silakan ubah)",
      phone: "0812-3456-7890",
    },
  },

  initialWishes: [
    {
      name: "Keluarga Hendrawan & Maya",
      status: "Hadir",
      count: 2,
      message:
        "Selamat menempuh hidup baru Nadia & Raka. Semoga selalu diberkahi kebahagiaan, kesehatan, dan cinta yang tumbuh setiap hari.",
      createdAt: "2 jam lalu",
    },
    {
      name: "Dina & Arif Santoso",
      status: "Hadir",
      count: 2,
      message:
        "MasyaAllah, akhirnya tiba hari bahagianya! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Sampai bertemu di Ubud.",
      createdAt: "5 jam lalu",
    },
    {
      name: "Bimo Mahendra",
      status: "Ragu-ragu",
      count: 1,
      message:
        "Turut berbahagia untuk kalian berdua! Semoga lancar segala persiapannya, insyaAllah usahakan hadir.",
      createdAt: "1 hari lalu",
    },
    {
      name: "Clara Wijaya",
      status: "Berhalangan",
      count: 1,
      message:
        "Mohon maaf belum bisa hadir langsung karena tugas luar kota. Doa terbaik selalu menyertai Nadia dan Raka!",
      createdAt: "2 hari lalu",
    },
  ],
};

/* =========================================================================
   UTILITAS UMUM
   ========================================================================= */

const STORAGE_KEY = "undangan_elegant_wishes_v1";

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

async function copyText(text, successLabel = "Berhasil disalin") {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    showToast(successLabel);
  } catch {
    showToast("Gagal menyalin teks");
  }
}

/* =========================================================================
   1. RENDER DATA DARI INVITATION_CONFIG
   ========================================================================= */

function hydrateBindings() {
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.dataset.bind;
    if (Object.prototype.hasOwnProperty.call(INVITATION_CONFIG, key)) {
      el.textContent = INVITATION_CONFIG[key];
    }
  });

  const brideIg = document.getElementById("bride-ig-link");
  const groomIg = document.getElementById("groom-ig-link");
  if (brideIg) brideIg.href = INVITATION_CONFIG.brideInstagramUrl;
  if (groomIg) groomIg.href = INVITATION_CONFIG.groomInstagramUrl;

  document.title = `The Wedding of ${INVITATION_CONFIG.brideShort} & ${INVITATION_CONFIG.groomShort} — Undangan Pernikahan`;
}

function hydrateGuestFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const rawGuest = params.get("to") || params.get("kepada");
  const guestName = rawGuest ? rawGuest.trim().slice(0, 80) : "Tamu Undangan";

  const guestEl = document.getElementById("guest-name");
  if (guestEl) guestEl.textContent = guestName;

  const rsvpNameInput = document.getElementById("rsvp-name");
  if (rsvpNameInput && rawGuest) {
    rsvpNameInput.value = guestName;
  }
}

function renderEvents() {
  const container = document.getElementById("events-list");
  if (!container) return;

  container.innerHTML = INVITATION_CONFIG.events
    .map(
      (ev) => `
      <article class="event-card reveal">
        <p class="event-card__tag">${escapeHtml(ev.tag)}</p>
        <h3 class="event-card__title">${escapeHtml(ev.title)}</h3>
        <div class="event-card__rule" aria-hidden="true"></div>
        <p class="event-card__date">${escapeHtml(ev.date)}</p>
        <p class="event-card__time">${escapeHtml(ev.time)}</p>
        <h4 class="event-card__venue">${escapeHtml(ev.venue)}</h4>
        <p class="event-card__address">${escapeHtml(ev.address)}</p>
        <div class="event-card__actions">
          <a
            href="${escapeHtml(ev.mapsUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--primary btn--sm"
          >
            Buka Google Maps
          </a>
          <button
            type="button"
            class="btn btn--outline btn--sm js-copy"
            data-copy="${escapeHtml(`${ev.venue}, ${ev.address}`)}"
            data-label="Alamat acara disalin"
          >
            Salin Alamat
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function renderStories() {
  const container = document.getElementById("story-timeline");
  if (!container) return;

  container.innerHTML = INVITATION_CONFIG.stories
    .map(
      (item) => `
      <article class="timeline__item reveal">
        <span class="timeline__dot" aria-hidden="true"></span>
        <p class="timeline__year">${escapeHtml(item.year)}</p>
        <h3 class="timeline__title">${escapeHtml(item.title)}</h3>
        <p class="timeline__text">${escapeHtml(item.text)}</p>
      </article>
    `
    )
    .join("");
}

function renderGallery() {
  const container = document.getElementById("gallery-grid");
  if (!container) return;

  container.innerHTML = INVITATION_CONFIG.gallery
    .map((photo, index) => {
      const layoutClass =
        photo.layout === "wide"
          ? "gallery-item--wide"
          : photo.layout === "square"
            ? "gallery-item--square"
            : "";

      return `
        <button
          type="button"
          class="gallery-item ${layoutClass}"
          data-gallery-index="${index}"
          aria-label="Lihat foto: ${escapeHtml(photo.caption)}"
        >
          <img
            src="${escapeHtml(photo.src)}"
            alt="${escapeHtml(photo.alt)}"
            loading="lazy"
          />
        </button>
      `;
    })
    .join("");
}

function renderGifts() {
  const transferEl = document.getElementById("gift-tab-transfer");
  const addressEl = document.getElementById("gift-tab-address");

  if (transferEl) {
    transferEl.innerHTML = INVITATION_CONFIG.gifts.banks
      .map(
        (bank) => `
        <div class="bank-card">
          <div class="bank-card__top">
            <span class="bank-card__name">${escapeHtml(bank.bank)}</span>
            <span class="bank-card__badge">${escapeHtml(bank.badge)}</span>
          </div>
          <p class="bank-card__number">${escapeHtml(bank.accountNumber)}</p>
          <p class="bank-card__holder">${escapeHtml(bank.accountHolder)}</p>
          <div class="bank-card__footer">
            <button
              type="button"
              class="btn btn--outline btn--sm js-copy"
              data-copy="${escapeHtml(bank.accountNumber.replace(/\s+/g, ""))}"
              data-label="Nomor rekening ${escapeHtml(bank.bank)} disalin"
            >
              Salin Nomor
            </button>
          </div>
        </div>
      `
      )
      .join("");
  }

  if (addressEl) {
    const addr = INVITATION_CONFIG.gifts.address;
    const fullAddress = `${addr.recipient} — ${addr.street} (Telp: ${addr.phone})`;
    addressEl.innerHTML = `
      <div class="address-card">
        <p class="eyebrow">Alamat Pengiriman Kado</p>
        <p class="address-card__name">${escapeHtml(addr.recipient)}</p>
        <p class="address-card__text">${escapeHtml(addr.street)}</p>
        <p class="address-card__phone">${escapeHtml(addr.phone)}</p>
        <div class="address-card__actions">
          <button
            type="button"
            class="btn btn--outline btn--sm js-copy"
            data-copy="${escapeHtml(fullAddress)}"
            data-label="Alamat pengiriman disalin"
          >
            Salin Alamat Kado
          </button>
        </div>
      </div>
    `;
  }
}

/* =========================================================================
   2. MUSIK LATAR (MP3 dari audioUrl + Fallback Web Audio Ambient Piano)
   ========================================================================= */

const AmbientMusic = (() => {
  let audioEl = null;
  let audioCtx = null;
  let loopTimer = null;
  let playing = false;
  let chordIndex = 0;

  // Progresi akor hangat: Cmaj7 -> Am7 -> Fmaj7 -> G6
  const chords = [
    [261.63, 329.63, 392.0, 493.88],
    [220.0, 261.63, 329.63, 392.0],
    [174.61, 220.0, 261.63, 329.63],
    [196.0, 246.94, 293.66, 329.63],
  ];

  function playNote(freq, startTime, duration, gainPeak) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const oscHarm = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    oscHarm.type = "triangle";
    oscHarm.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1100, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(gainPeak, startTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const harmGain = audioCtx.createGain();
    harmGain.gain.value = 0.08;

    osc.connect(filter);
    oscHarm.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(startTime);
    oscHarm.start(startTime);
    osc.stop(startTime + duration + 0.05);
    oscHarm.stop(startTime + duration + 0.05);
  }

  function scheduleChord() {
    if (!playing || !audioCtx) return;
    const chord = chords[chordIndex % chords.length];
    const now = audioCtx.currentTime + 0.05;

    // Arpeggio lembut seperti dentingan piano di ruangan hangat
    chord.forEach((freq, i) => {
      playNote(freq, now + i * 0.42, 3.6, 0.045);
    });
    // Nada tinggi lembut sesekali
    playNote(chord[2] * 2, now + 1.8, 2.4, 0.02);

    chordIndex += 1;
    loopTimer = window.setTimeout(scheduleChord, 3400);
  }

  function syncButton() {
    const btn = document.getElementById("btn-music");
    if (!btn) return;
    btn.classList.toggle("is-playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
  }

  function start() {
    if (INVITATION_CONFIG.audioUrl) {
      audioEl = document.getElementById("bg-audio");
      if (!audioEl) return;
      if (audioEl.src !== new URL(INVITATION_CONFIG.audioUrl, window.location.href).href) {
        audioEl.src = INVITATION_CONFIG.audioUrl;
      }
      audioEl.loop = true;
      audioEl
        .play()
        .then(() => {
          playing = true;
          syncButton();
        })
        .catch(() => {
          playing = false;
          syncButton();
        });
      return;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    playing = true;
    syncButton();
    window.clearTimeout(loopTimer);
    scheduleChord();
  }

  function stop() {
    playing = false;
    syncButton();
    window.clearTimeout(loopTimer);

    if (audioEl) {
      audioEl.pause();
    }
    if (audioCtx && audioCtx.state === "running") {
      audioCtx.suspend();
    }
  }

  function toggle() {
    if (playing) {
      stop();
    } else {
      start();
    }
  }

  return { start, stop, toggle };
})();

/* =========================================================================
   3. SAMPUL / BUKA UNDANGAN
   ========================================================================= */

function initCover() {
  const cover = document.getElementById("cover");
  const openBtn = document.getElementById("btn-open-invitation");
  const musicBtn = document.getElementById("btn-music");
  const bottomNav = document.getElementById("bottom-nav");

  if (!cover || !openBtn) return;

  window.requestAnimationFrame(() => cover.classList.add("is-ready"));

  openBtn.addEventListener("click", () => {
    cover.classList.add("is-open");
    document.body.classList.remove("is-locked");

    if (musicBtn) musicBtn.hidden = false;
    if (bottomNav) bottomNav.hidden = false;

    // Pastikan scroll mulai dari paling atas
    window.scrollTo({ top: 0, behavior: "instant" });

    // Jalankan lagu latar setelah interaksi klik pengguna
    AmbientMusic.start();

    // Kelopak bunga mulai jatuh
    initPetals();

    // Tampilkan elemen hero segera
    initScrollReveal();
    initActiveNav();
  });

  if (musicBtn) {
    musicBtn.addEventListener("click", AmbientMusic.toggle);
  }
}

/* =========================================================================
   4. HITUNG MUNDUR & SIMPAN KE KALENDER (.ICS)
   ========================================================================= */

function initCountdown() {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-minutes");
  const secsEl = document.getElementById("cd-seconds");
  const statusEl = document.getElementById("countdown-status");

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const targetTime = new Date(INVITATION_CONFIG.countdownTarget).getTime();

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function update() {
    const now = Date.now();
    const diff = targetTime - now;

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      if (statusEl) statusEl.hidden = false;
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(mins);
    secsEl.textContent = pad(secs);
  }

  update();
  window.setInterval(update, 1000);
}

function initCalendarDownload() {
  const btn = document.getElementById("btn-save-calendar");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const cal = INVITATION_CONFIG.calendarEvent;
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Undangan Elegant//ID",
      "BEGIN:VEVENT",
      `DTSTART:${cal.startUtc}`,
      `DTEND:${cal.endUtc}`,
      `SUMMARY:${cal.title}`,
      `LOCATION:${cal.location}`,
      `DESCRIPTION:${cal.description}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `pernikahan-${INVITATION_CONFIG.brideShort.toLowerCase()}-${INVITATION_CONFIG.groomShort.toLowerCase()}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast("File kalender (.ics) diunduh");
  });
}

/* =========================================================================
   5. LIGHTBOX GALERI
   ========================================================================= */

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const imgEl = document.getElementById("lightbox-img");
  const captionEl = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const grid = document.getElementById("gallery-grid");

  if (!lightbox || !imgEl || !captionEl || !grid) return;

  let currentIndex = 0;

  function showSlide(index) {
    const total = INVITATION_CONFIG.gallery.length;
    currentIndex = (index + total) % total;
    const photo = INVITATION_CONFIG.gallery[currentIndex];
    imgEl.src = photo.src;
    imgEl.alt = photo.alt;
    captionEl.textContent = photo.caption;
  }

  function open(index) {
    showSlide(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  grid.addEventListener("click", (event) => {
    const item = event.target.closest("[data-gallery-index]");
    if (!item) return;
    open(Number(item.dataset.galleryIndex));
  });

  closeBtn?.addEventListener("click", close);
  prevBtn?.addEventListener("click", () => showSlide(currentIndex - 1));
  nextBtn?.addEventListener("click", () => showSlide(currentIndex + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) close();
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") showSlide(currentIndex - 1);
    if (event.key === "ArrowRight") showSlide(currentIndex + 1);
  });
}

/* =========================================================================
   6. AMPLOP DIGITAL (TOGGLE, TAB & SALIN)
   ========================================================================= */

function initGiftSection() {
  const toggleBtn = document.getElementById("btn-toggle-gift");
  const toggleLabel = document.getElementById("gift-toggle-label");
  const panel = document.getElementById("gift-panel");

  if (toggleBtn && panel) {
    toggleBtn.addEventListener("click", () => {
      const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
      if (toggleLabel) {
        toggleLabel.textContent = isExpanded ? "Kirim Hadiah" : "Tutup Amplop Digital";
      }
    });
  }

  const tabs = document.querySelectorAll("[data-gift-tab]");
  const transferContent = document.getElementById("gift-tab-transfer");
  const addressContent = document.getElementById("gift-tab-address");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.giftTab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      if (transferContent && addressContent) {
        transferContent.hidden = target !== "transfer";
        addressContent.hidden = target !== "address";
      }
    });
  });

  // Delegasi tombol salin (alamat acara, rekening, alamat kado)
  document.addEventListener("click", (event) => {
    const copyBtn = event.target.closest(".js-copy");
    if (!copyBtn) return;
    const value = copyBtn.dataset.copy || "";
    const label = copyBtn.dataset.label || "Berhasil disalin";
    if (value) copyText(value, label);
  });
}

/* =========================================================================
   7. RSVP & UCAPAN (Simpan di localStorage)
   ========================================================================= */

function loadWishes() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Abaikan jika localStorage tidak tersedia
  }
  return [...INVITATION_CONFIG.initialWishes];
}

function saveWishes(wishes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
  } catch {
    // Abaikan jika localStorage tidak tersedia
  }
}

function initRsvp() {
  const form = document.getElementById("rsvp-form");
  const nameInput = document.getElementById("rsvp-name");
  const statusSelect = document.getElementById("rsvp-status");
  const countGroup = document.getElementById("guest-count-group");
  const countSelect = document.getElementById("rsvp-count");
  const messageInput = document.getElementById("rsvp-message");
  const feedbackEl = document.getElementById("rsvp-feedback");
  const wishesList = document.getElementById("wishes-list");
  const wishesTotal = document.getElementById("wishes-total");

  const statAttending = document.getElementById("stat-attending");
  const statMaybe = document.getElementById("stat-maybe");
  const statAbsent = document.getElementById("stat-absent");

  if (!form || !wishesList) return;

  let wishes = loadWishes();

  function renderWishes() {
    const attending = wishes
      .filter((w) => w.status === "Hadir")
      .reduce((sum, w) => sum + Number(w.count || 1), 0);
    const maybe = wishes.filter((w) => w.status === "Ragu-ragu").length;
    const absent = wishes.filter((w) => w.status === "Berhalangan").length;

    if (statAttending) statAttending.textContent = String(attending);
    if (statMaybe) statMaybe.textContent = String(maybe);
    if (statAbsent) statAbsent.textContent = String(absent);
    if (wishesTotal) wishesTotal.textContent = `${wishes.length} ucapan`;

    wishesList.innerHTML = wishes
      .map((wish) => {
        const badgeClass =
          wish.status === "Hadir"
            ? "wish-badge--hadir"
            : wish.status === "Ragu-ragu"
              ? "wish-badge--ragu"
              : "wish-badge--tidak";

        const guestInfo =
          wish.status === "Hadir" && wish.count
            ? ` · ${escapeHtml(String(wish.count))} orang`
            : "";

        return `
          <article class="wish-item">
            <div class="wish-item__head">
              <h4 class="wish-item__name">${escapeHtml(wish.name)}</h4>
              <span class="wish-badge ${badgeClass}">${escapeHtml(wish.status)}</span>
            </div>
            <p class="wish-item__message">${escapeHtml(wish.message)}</p>
            <p class="wish-item__meta">${escapeHtml(wish.createdAt || "Baru saja")}${guestInfo}</p>
          </article>
        `;
      })
      .join("");
  }

  function showFeedback(text, type) {
    if (!feedbackEl) return;
    feedbackEl.textContent = text;
    feedbackEl.className = `form-feedback form-feedback--${type}`;
    feedbackEl.hidden = false;
  }

  if (statusSelect && countGroup) {
    statusSelect.addEventListener("change", () => {
      countGroup.style.opacity = statusSelect.value === "Berhalangan" ? "0.45" : "1";
      if (countSelect) countSelect.disabled = statusSelect.value === "Berhalangan";
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput?.value.trim() || "";
    const status = statusSelect?.value || "Hadir";
    const count = status === "Berhalangan" ? 0 : Number(countSelect?.value || 1);
    const message = messageInput?.value.trim() || "";

    if (!name || !message) {
      showFeedback("Mohon lengkapi nama dan ucapan doa terlebih dahulu.", "error");
      return;
    }

    const newWish = {
      name,
      status,
      count,
      message,
      createdAt: "Baru saja",
    };

    wishes = [newWish, ...wishes];
    saveWishes(wishes);
    renderWishes();

    if (messageInput) messageInput.value = "";
    showFeedback("Terima kasih atas konfirmasi dan doa baik yang diberikan.", "success");
    showToast("Ucapan Anda berhasil dikirim");
  });

  renderWishes();
}

/* =========================================================================
   8. SCROLL REVEAL & NAVIGASI AKTIF
   ========================================================================= */

function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -24px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
}

function initActiveNav() {
  const links = document.querySelectorAll(".bottom-nav__link");
  const sectionIds = ["home", "couple", "events", "gallery", "rsvp"];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((link) => {
          link.classList.toggle("is-active", link.dataset.nav === id);
        });
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* =========================================================================
   9. ANIMASI TAMBAHAN
   Foto mempelai, teks fade, kelopak jatuh, ornamen halus
   (Gerakannya diatur di CSS bagian 18, di sini pemicunya)
   ========================================================================= */

function initAnimations() {
  // Foto mempelai: yang pertama dari kiri, kedua dari kanan
  document.querySelectorAll(".arch-frame--profile").forEach((frame, i) => {
    frame.classList.add(i % 2 === 0 ? "anim-left" : "anim-right");
  });

  // Galeri ikut animasi fade, muncul bergantian kiri-kanan
  document.querySelectorAll(".gallery-item").forEach((item, i) => {
    item.classList.add("reveal");
    item.style.transitionDelay = `${(i % 2) * 0.12}s`;
  });

  // Teks dalam satu section muncul bergantian, tidak barengan
  document.querySelectorAll(".section, .hero").forEach((section) => {
    section.querySelectorAll(".reveal").forEach((el, i) => {
      if (!el.style.transitionDelay) {
        el.style.transitionDelay = `${Math.min(i, 5) * 0.1}s`;
      }
    });
  });

  // Pemicu animasi foto mempelai saat masuk layar
  const photoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          photoObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  document
    .querySelectorAll(".arch-frame--profile")
    .forEach((frame) => photoObserver.observe(frame));
}

function initPetals() {
  if (document.querySelector(".petals")) return;

  const box = document.createElement("div");
  box.className = "petals";
  box.setAttribute("aria-hidden", "true");

  const total = 10; // jumlah kelopak, naikkan kalau mau lebih ramai
  for (let i = 0; i < total; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";

    const size = 7 + Math.random() * 8;
    petal.style.left = Math.random() * 100 + "%";
    petal.style.width = size + "px";
    petal.style.height = size * 1.4 + "px";
    petal.style.opacity = 0.35 + Math.random() * 0.5;
    petal.style.animationDuration = 10 + Math.random() * 9 + "s";
    petal.style.animationDelay = -Math.random() * 14 + "s";

    box.appendChild(petal);
  }

  document.body.appendChild(box);
}

/* =========================================================================
   INISIALISASI SAAT HALAMAN SIAP
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  hydrateBindings();
  hydrateGuestFromUrl();
  renderEvents();
  renderStories();
  renderGallery();
  renderGifts();
  initCover();
  initCountdown();
  initCalendarDownload();
  initLightbox();
  initGiftSection();
  initRsvp();
  initAnimations();
});
