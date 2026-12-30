/**
 * ============================================================================
 * MAIN WEDDING INVITATION APP
 * Mengatur personalisasi URL (?to=), Opening Cover, Countdown, Dynamic Content,
 * RSVP & Guest Wishes, Wedding Gift Copy, QR Guest Pass, & Navigation.
 * ============================================================================
 */

(function () {
  const cfg = window.WEDDING_CONFIG;
  let currentGuestName = cfg.site.defaultGuestName || 'Tamu Undangan';
  let currentGuestCode = '';

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (m) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])
    );
  }

  function showToast(message, isError = false) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.toggle('toast--error', isError);
    toast.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('is-visible'), 2900);
  }

  function formatRelativeDate(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch {
      return '';
    }
  }

  /* ---------- Personalized Guest from URL (?to= / ?guest= / ?code=) ---------- */
  function parseGuestFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const rawName = params.get('to') || params.get('guest') || params.get('nama');
    const rawCode = params.get('code');

    if (rawName && rawName.trim()) {
      currentGuestName = decodeURIComponent(rawName.replace(/\+/g, ' ')).trim();
    }
    currentGuestCode = rawCode
      ? rawCode.trim().toUpperCase()
      : window.WeddingStorage.generateGuestCode(currentGuestName);

    const coverGuest = document.getElementById('openingGuestName');
    const rsvpName = document.getElementById('rsvpName');
    const qrGuestName = document.getElementById('qrGuestName');
    const qrGuestCode = document.getElementById('qrGuestCode');

    if (coverGuest) coverGuest.textContent = currentGuestName;
    if (rsvpName && rawName) rsvpName.value = currentGuestName;
    if (qrGuestName) qrGuestName.textContent = currentGuestName;
    if (qrGuestCode) qrGuestCode.textContent = currentGuestCode;
  }

  /* ---------- Hydrate All Dynamic Content from config.js ---------- */
  function hydrateContent() {
    document.title = cfg.site.title;

    // Opening & Hero Backgrounds
    const openingPoster = document.getElementById('openingPoster');
    const heroBg = document.getElementById('heroBg');
    const closingBg = document.getElementById('closingBg');
    if (openingPoster) openingPoster.src = cfg.media.heroPoster;
    if (heroBg) heroBg.style.backgroundImage = `url('${cfg.media.heroPoster}')`;
    if (closingBg) closingBg.style.backgroundImage = `url('${cfg.media.closingPhoto}')`;

    // Optional Prewedding Video (only loads if enabled in config.js)
    const videoEl = document.getElementById('openingVideo');
    if (videoEl && cfg.media.enableVideoFile) {
      if (cfg.media.openingVideoWebm) {
        const sWebm = document.createElement('source');
        sWebm.src = cfg.media.openingVideoWebm;
        sWebm.type = 'video/webm';
        videoEl.appendChild(sWebm);
      }
      if (cfg.media.openingVideoMp4) {
        const sMp4 = document.createElement('source');
        sMp4.src = cfg.media.openingVideoMp4;
        sMp4.type = 'video/mp4';
        videoEl.appendChild(sMp4);
      }
      videoEl.addEventListener('canplay', () => videoEl.classList.add('is-ready'), { once: true });
      videoEl.load();
      videoEl.play().catch(() => {});
    }

    // Names & Dates
    document.querySelectorAll('[data-bind="monogram"]').forEach((el) => (el.textContent = cfg.couple.monogram));
    document.querySelectorAll('[data-bind="shortNames"]').forEach((el) => (el.textContent = cfg.couple.shortNames));
    document.querySelectorAll('[data-bind="groomFirst"]').forEach((el) => (el.textContent = cfg.couple.groom.firstName));
    document.querySelectorAll('[data-bind="brideFirst"]').forEach((el) => (el.textContent = cfg.couple.bride.firstName));
    document.querySelectorAll('[data-bind="displayDate"]').forEach((el) => (el.textContent = cfg.displayDate));
    document.querySelectorAll('[data-bind="displayDateShort"]').forEach((el) => (el.textContent = cfg.displayDateShort));
    document.querySelectorAll('[data-bind="displayLocationShort"]').forEach((el) => (el.textContent = cfg.displayLocationShort));
    document.querySelectorAll('[data-bind="hashtags"]').forEach((el) => (el.textContent = cfg.site.hashtags));

    // Quote
    const qGreet = document.getElementById('quoteGreeting');
    const qText = document.getElementById('quoteText');
    const qSource = document.getElementById('quoteSource');
    if (qGreet) qGreet.textContent = cfg.quote.greeting;
    if (qText) qText.textContent = cfg.quote.text;
    if (qSource) qSource.textContent = cfg.quote.source;

    // Couple Profiles
    renderCoupleProfile('groomCard', cfg.couple.groom, 'left');
    renderCoupleProfile('brideCard', cfg.couple.bride, 'right');

    // Love Story Timeline
    const timeline = document.getElementById('loveStoryTimeline');
    if (timeline) {
      timeline.innerHTML = cfg.loveStory
        .map(
          (item, i) => `
          <article class="timeline-item ${i % 2 === 1 ? 'timeline-item--reverse' : ''}" data-reveal>
            <span class="timeline-item__dot" aria-hidden="true"></span>
            <div class="timeline-item__media">
              <img class="timeline-item__img" src="${item.image}" alt="${escapeHtml(item.title)}" decoding="async" style="object-position:${item.position || 'center'}">
            </div>
            <div class="timeline-item__body">
              <span class="timeline-item__date">${escapeHtml(item.date)}</span>
              <h3 class="timeline-item__title">${escapeHtml(item.title)}</h3>
              <p class="timeline-item__text">${escapeHtml(item.description)}</p>
            </div>
          </article>`
        )
        .join('');
    }

    // Wedding Events
    const eventsGrid = document.getElementById('eventsGrid');
    if (eventsGrid) {
      eventsGrid.innerHTML = cfg.events
        .map(
          (ev, i) => `
          <article class="event-card balinese-frame" data-ornament="corners" data-reveal style="--reveal-delay:${i * 120}ms">
            <span class="event-card__tag">${escapeHtml(ev.tag)}</span>
            <h3 class="event-card__title">${escapeHtml(ev.title)}</h3>
            <div class="event-card__details">
              <div class="event-card__date">${escapeHtml(ev.dateText)}</div>
              <div class="event-card__time">${escapeHtml(ev.timeText)}</div>
            </div>
            <div class="event-card__venue">${escapeHtml(ev.venue)}</div>
            <p class="event-card__address">${escapeHtml(ev.address)}</p>
            <p class="event-card__dress">${escapeHtml(ev.dressCode)}</p>
            <div class="event-card__actions">
              <a class="btn btn--primary btn--sm" href="${window.WeddingCalendar.buildGoogleUrl(ev)}" target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                Google Calendar
              </a>
              <button type="button" class="btn btn--outline btn--sm" data-ics-event="${ev.id}">
                Save .ICS
              </button>
            </div>
          </article>`
        )
        .join('');

      eventsGrid.querySelectorAll('[data-ics-event]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ev = cfg.events.find((e) => e.id === btn.dataset.icsEvent);
          if (ev) {
            window.WeddingCalendar.downloadIcs(ev);
            showToast('File kalender (.ics) telah diunduh');
          }
        });
      });
    }

    // Location & Maps
    const mapFrame = document.getElementById('googleMapFrame');
    const locVenue = document.getElementById('locationVenue');
    const locAddr = document.getElementById('locationAddress');
    const locBtn = document.getElementById('locationNavBtn');
    const locTips = document.getElementById('locationTips');
    if (mapFrame) mapFrame.src = cfg.location.mapsEmbedUrl;
    if (locVenue) locVenue.textContent = cfg.location.venueName;
    if (locAddr) locAddr.textContent = cfg.location.address;
    if (locBtn) locBtn.href = cfg.location.mapsNavigateUrl;
    if (locTips) {
      locTips.innerHTML = `
        <div class="location-card__tip"><strong>Valet & Parkir:</strong> ${escapeHtml(cfg.location.parkingInfo)}</div>
        <div class="location-card__tip"><strong>Akses Bandara:</strong> ${escapeHtml(cfg.location.airportInfo)}</div>
        <div class="location-card__tip"><strong>Akomodasi:</strong> ${escapeHtml(cfg.location.stayInfo)}</div>
      `;
    }

    // Wedding Gifts
    const giftGrid = document.getElementById('giftGrid');
    if (giftGrid) {
      giftGrid.innerHTML = cfg.gifts
        .map((g, i) => {
          if (g.type === 'address') {
            return `
              <article class="gift-card balinese-frame" data-ornament="corners" data-reveal style="--reveal-delay:${i * 100}ms">
                <span class="gift-card__bank">${escapeHtml(g.bank)}</span>
                <p class="gift-card__address">${escapeHtml(g.address)}</p>
                <p class="gift-card__holder">${escapeHtml(g.holder)}</p>
                <button type="button" class="btn btn--outline btn--sm" data-copy="${escapeHtml(g.copyValue)}" data-copy-label="Alamat berhasil disalin">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                  Copy Address
                </button>
              </article>`;
          }
          return `
            <article class="gift-card balinese-frame" data-ornament="corners" data-reveal style="--reveal-delay:${i * 100}ms">
              <span class="gift-card__bank">${escapeHtml(g.bank)}</span>
              <div class="gift-card__number">${escapeHtml(g.displayNumber || g.number)}</div>
              <p class="gift-card__holder">${escapeHtml(g.holder)}</p>
              <button type="button" class="btn btn--primary btn--sm" data-copy="${escapeHtml(g.number)}" data-copy-label="Nomor rekening ${escapeHtml(g.bank)} disalin">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                Copy Account Number
              </button>
            </article>`;
        })
        .join('');

      giftGrid.querySelectorAll('[data-copy]').forEach((btn) => {
        btn.addEventListener('click', () => copyText(btn.dataset.copy, btn.dataset.copyLabel));
      });
    }

    // Closing Text
    const closingText = document.getElementById('closingText');
    const closingSalutation = document.getElementById('closingSalutation');
    if (closingText) closingText.textContent = cfg.closing.text;
    if (closingSalutation) closingSalutation.textContent = cfg.closing.salutation;
  }

  function renderCoupleProfile(containerId, person, revealDir) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = `
      <div class="couple-card__media-wrap" data-reveal="${revealDir}">
        <div class="couple-card__media photo-reveal">
          <img class="couple-card__img" src="${person.photo}" alt="${escapeHtml(person.fullName)}" decoding="async">
        </div>
      </div>
      <div data-reveal style="--reveal-delay:120ms">
        <span class="couple-card__role">${escapeHtml(person.role)}</span>
        <h3 class="couple-card__name">${escapeHtml(person.fullName)}</h3>
        <p class="couple-card__bio">${escapeHtml(person.bio)}</p>
        <div class="couple-card__parents">
          <span>${escapeHtml(person.parentsPrefix)}</span>
          <strong>${escapeHtml(person.fatherName)}</strong>
          <span>&amp;</span>
          <strong>${escapeHtml(person.motherName)}</strong>
        </div>
        <a class="couple-card__social" href="${person.instagramUrl}" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
          ${escapeHtml(person.instagram)}
        </a>
      </div>
    `;
  }

  /* ---------- Copy Helper with Fallback ---------- */
  async function copyText(text, successMsg = 'Berhasil disalin') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
        showToast(successMsg);
      } catch {
        showToast('Gagal menyalin teks', true);
      }
      temp.remove();
    }
  }

  /* ---------- Opening Cover Interaction ---------- */
  function initOpeningCover() {
    const cover = document.getElementById('openingCover');
    const openBtn = document.getElementById('openInvitationBtn');
    const nav = document.getElementById('siteNav');
    const controls = document.getElementById('floatingControls');

    document.body.classList.add('cover-locked');

    function openInvitation() {
      cover?.classList.add('is-opened');
      document.body.classList.remove('cover-locked');
      nav?.classList.add('is-visible');
      controls?.classList.add('is-visible');
      // Start music seamlessly upon user click (allowed by Safari/Chrome/iOS)
      window.WeddingAudio.play();
      // Reveal above-the-fold hero elements immediately
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
        document.querySelectorAll('.hero [data-reveal]').forEach((el) => el.classList.add('is-visible'));
      }, 150);
    }

    openBtn?.addEventListener('click', openInvitation);
  }

  /* ---------- Live Wedding Countdown ---------- */
  function initCountdown() {
    const target = new Date(cfg.weddingDateISO).getTime();
    const els = {
      d: document.getElementById('cdDays'),
      h: document.getElementById('cdHours'),
      m: document.getElementById('cdMinutes'),
      s: document.getElementById('cdSeconds')
    };

    function tick() {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      if (els.d) els.d.textContent = String(days).padStart(2, '0');
      if (els.h) els.h.textContent = String(hours).padStart(2, '0');
      if (els.m) els.m.textContent = String(mins).padStart(2, '0');
      if (els.s) els.s.textContent = String(secs).padStart(2, '0');
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- RSVP Form & Guest Wishes Feed ---------- */
  async function renderWishes() {
    const list = document.getElementById('wishesList');
    const count = document.getElementById('wishesCount');
    if (!list) return;

    try {
      const items = await window.WeddingStorage.list();
      if (count) count.textContent = `${items.length} Ucapan & Konfirmasi`;

      if (!items.length) {
        list.innerHTML = `<div class="muted-text" style="text-align:center;padding:2rem;">Jadilah tamu pertama yang mengirimkan ucapan & doa restu.</div>`;
        return;
      }

      list.innerHTML = items
        .map(
          (w) => `
          <article class="wish-card">
            <div class="wish-card__top">
              <span class="wish-card__name">${escapeHtml(w.name)}</span>
              <span class="wish-badge ${w.attendance === 'Hadir' ? 'wish-badge--hadir' : 'wish-badge--tidak'}">
                ${escapeHtml(w.attendance)}${w.attendance === 'Hadir' && w.guests ? ` · ${w.guests} Tamu` : ''}
              </span>
            </div>
            <p class="wish-card__msg">${escapeHtml(w.message)}</p>
            <div class="wish-card__time">${formatRelativeDate(w.createdAt)}</div>
          </article>`
        )
        .join('');
    } catch (err) {
      list.innerHTML = `<div class="muted-text">Tidak dapat memuat ucapan saat ini.</div>`;
    }
  }

  function initRsvpForm() {
    const form = document.getElementById('rsvpForm');
    const guestCountWrap = document.getElementById('rsvpGuestWrap');
    const successEl = document.getElementById('rsvpSuccess');

    form?.querySelectorAll('input[name="attendance"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        if (guestCountWrap) {
          guestCountWrap.style.opacity = radio.value === 'Tidak Hadir' && radio.checked ? '0.45' : '1';
        }
      });
    });

    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('rsvpName').value.trim();
      const attendance = form.querySelector('input[name="attendance"]:checked')?.value || 'Hadir';
      const guests = document.getElementById('rsvpGuests').value;
      const message = document.getElementById('rsvpMessage').value.trim();

      if (!name || !message) {
        showToast('Mohon lengkapi nama dan ucapan Anda', true);
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        await window.WeddingStorage.add({
          name,
          attendance,
          guests,
          message,
          code: currentGuestCode
        });
        await renderWishes();
        form.reset();
        if (successEl) successEl.classList.add('is-visible');
        showToast('Terima kasih! RSVP & ucapan Anda telah tersimpan');
        setTimeout(() => successEl?.classList.remove('is-visible'), 5500);
      } catch (err) {
        showToast(err.message || 'Gagal mengirim RSVP', true);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* ---------- Digital QR Guest Pass Modal ---------- */
  function initQrModal() {
    const modal = document.getElementById('qrModal');
    const preview = document.getElementById('qrModalPreview');
    const openBtns = document.querySelectorAll('[data-open-qr]');
    const closeBtn = document.getElementById('qrModalClose');
    const copyLinkBtn = document.getElementById('copyPersonalLinkBtn');

    function buildPersonalUrl() {
      const base = cfg.site.baseUrl || `${window.location.origin}${window.location.pathname}`;
      const url = new URL(base);
      url.searchParams.set('to', currentGuestName);
      url.searchParams.set('code', currentGuestCode);
      return url.toString();
    }

    function openQr() {
      if (!modal || !preview) return;
      const payload = buildPersonalUrl();
      preview.innerHTML = window.WeddingQR.renderSvg(payload, { fg: '#2D3425', bg: '#FFFFFF', quiet: 2 });
      modal.classList.add('is-open');
    }

    function closeQr() {
      modal?.classList.remove('is-open');
    }

    openBtns.forEach((b) => b.addEventListener('click', openQr));
    closeBtn?.addEventListener('click', closeQr);
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeQr();
    });
    copyLinkBtn?.addEventListener('click', () => {
      copyText(buildPersonalUrl(), 'Link undangan personal berhasil disalin');
    });
  }

  /* ---------- Sticky Nav & Scroll Top ---------- */
  function initScrollChrome() {
    const nav = document.getElementById('siteNav');
    const topBtn = document.getElementById('scrollTopBtn');
    const audioBtn = document.getElementById('audioToggleBtn');

    audioBtn?.addEventListener('click', () => {
      const playing = window.WeddingAudio.toggle();
      showToast(playing ? 'Musik latar diputar' : 'Musik latar dijeda');
    });

    topBtn?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        nav?.classList.toggle('is-scrolled', y > 60);
        topBtn?.classList.toggle('is-visible', y > 500);
      },
      { passive: true }
    );
  }

  /* ---------- Bootstrap ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    parseGuestFromUrl();
    hydrateContent();
    window.WeddingGallery.init();
    window.BalineseOrnaments.hydrateAll();
    window.WeddingAnimations.init();
    initOpeningCover();
    initCountdown();
    initRsvpForm();
    renderWishes();
    initQrModal();
    initScrollChrome();
  });
})();
