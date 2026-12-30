/**
 * ============================================================================
 * GALLERY MODULE — Editorial Grid, Auto-Sliding Carousel & Lightbox Modal
 * Mendukung keyboard navigation & touch swipe pada mobile/tablet.
 * ============================================================================
 */

window.WeddingGallery = (function () {
  let photos = [];
  let slideIdx = 0;
  let lightboxIdx = 0;
  let autoTimer = null;

  function render() {
    photos = window.WEDDING_CONFIG.gallery || [];
    const track = document.getElementById('galleryTrack');
    const dots = document.getElementById('galleryDots');
    const grid = document.getElementById('galleryGrid');
    if (!track || !dots || !grid) return;

    track.innerHTML = photos
      .map(
        (item, i) => `
        <div class="gallery-slider__slide" data-index="${i}">
          <img src="${item.src}" alt="${item.title}" decoding="async" style="object-position:${item.position || 'center'}">
          <div class="gallery-slider__caption">
            <div>
              <div class="gallery-slider__title">${item.title}</div>
              <small style="letter-spacing:0.18em;text-transform:uppercase;opacity:0.82;font-size:0.68rem;">${item.category}</small>
            </div>
            <span class="gallery-slider__count">${String(i + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}</span>
          </div>
        </div>`
      )
      .join('');

    dots.innerHTML = photos
      .map(
        (_, i) =>
          `<button type="button" class="slider-dot ${i === 0 ? 'is-active' : ''}" aria-label="Slide ${i + 1}" data-slide="${i}"></button>`
      )
      .join('');

    grid.innerHTML = photos
      .map(
        (item, i) => `
        <figure class="gallery-tile" data-reveal="scale" style="--reveal-delay:${i * 70}ms" data-index="${i}">
          <img src="${item.src}" alt="${item.title}" decoding="async" style="object-position:${item.position || 'center'}">
          <figcaption class="gallery-tile__hover">
            <span>${item.title}</span>
            <small>${item.category}</small>
          </figcaption>
        </figure>`
      )
      .join('');

    bindEvents();
    startAuto();
  }

  function goToSlide(index) {
    if (!photos.length) return;
    slideIdx = (index + photos.length) % photos.length;
    const track = document.getElementById('galleryTrack');
    if (track) track.style.transform = `translateX(-${slideIdx * 100}%)`;
    document.querySelectorAll('.slider-dot').forEach((d, i) => {
      d.classList.toggle('is-active', i === slideIdx);
    });
  }

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(() => goToSlide(slideIdx + 1), 5200);
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function openLightbox(index) {
    const lb = document.getElementById('lightbox');
    if (!lb || !photos.length) return;
    lightboxIdx = (index + photos.length) % photos.length;
    updateLightbox();
    lb.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    stopAuto();
  }

  function updateLightbox() {
    const item = photos[lightboxIdx];
    if (!item) return;
    const img = document.getElementById('lightboxImg');
    const title = document.getElementById('lightboxTitle');
    const count = document.getElementById('lightboxCount');
    if (img) {
      img.src = item.src;
      img.alt = item.title;
    }
    if (title) title.textContent = item.title;
    if (count) count.textContent = `${lightboxIdx + 1} / ${photos.length}`;
  }

  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    lb.classList.remove('is-open');
    if (!document.body.classList.contains('cover-locked')) {
      document.body.style.overflow = '';
    }
    startAuto();
  }

  function bindEvents() {
    document.getElementById('sliderPrev')?.addEventListener('click', () => {
      goToSlide(slideIdx - 1);
      startAuto();
    });
    document.getElementById('sliderNext')?.addEventListener('click', () => {
      goToSlide(slideIdx + 1);
      startAuto();
    });

    document.querySelectorAll('.slider-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        goToSlide(Number(dot.dataset.slide));
        startAuto();
      });
    });

    document.querySelectorAll('.gallery-slider__slide, .gallery-tile').forEach((el) => {
      el.addEventListener('click', () => openLightbox(Number(el.dataset.index)));
    });

    // View mode tabs (All / Slider / Grid)
    const sliderWrap = document.getElementById('gallerySliderWrap');
    const dotsWrap = document.getElementById('galleryDots');
    const gridWrap = document.getElementById('galleryGrid');
    document.querySelectorAll('[data-gallery-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const mode = tab.dataset.galleryTab;
        document.querySelectorAll('[data-gallery-tab]').forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        sliderWrap?.classList.toggle('gallery-view-hidden', mode === 'grid');
        dotsWrap?.classList.toggle('gallery-view-hidden', mode === 'grid');
        gridWrap?.classList.toggle('gallery-view-hidden', mode === 'slider');
      });
    });

    // Lightbox controls
    document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
    document.getElementById('lightboxPrev')?.addEventListener('click', () => {
      lightboxIdx = (lightboxIdx - 1 + photos.length) % photos.length;
      updateLightbox();
    });
    document.getElementById('lightboxNext')?.addEventListener('click', () => {
      lightboxIdx = (lightboxIdx + 1) % photos.length;
      updateLightbox();
    });
    document.getElementById('lightbox')?.addEventListener('click', (e) => {
      if (e.target.id === 'lightbox') closeLightbox();
    });

    // Keyboard nav
    document.addEventListener('keydown', (e) => {
      const lbOpen = document.getElementById('lightbox')?.classList.contains('is-open');
      if (!lbOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') {
        lightboxIdx = (lightboxIdx + 1) % photos.length;
        updateLightbox();
      }
      if (e.key === 'ArrowLeft') {
        lightboxIdx = (lightboxIdx - 1 + photos.length) % photos.length;
        updateLightbox();
      }
    });

    // Touch swipe on slider
    const slider = document.getElementById('gallerySliderWrap');
    let touchStartX = 0;
    slider?.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    slider?.addEventListener(
      'touchend',
      (e) => {
        const delta = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(delta) > 45) {
          goToSlide(delta < 0 ? slideIdx + 1 : slideIdx - 1);
          startAuto();
        }
      },
      { passive: true }
    );
  }

  return { init: render };
})();
