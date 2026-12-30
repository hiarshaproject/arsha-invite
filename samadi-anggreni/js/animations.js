/**
 * ============================================================================
 * ANIMATIONS, PARALLAX & SUBTLE FLOATING BALINESE ELEMENTS
 * ============================================================================
 */

window.WeddingAnimations = (function () {
  function initScrollReveals() {
    const targets = document.querySelectorAll('[data-reveal], .photo-reveal');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -48px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initParallax() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const parallaxNodes = document.querySelectorAll('[data-parallax]');
    if (!parallaxNodes.length) return;

    let ticking = false;
    function update() {
      const vh = window.innerHeight;
      parallaxNodes.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0.14;
        const rect = el.parentElement.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
        const shift = progress * vh * speed;
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.06)`;
      });
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  function initFloatingElements() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const container = document.getElementById('floatingOrnaments');
    if (!container) return;

    const totalGold = 9;
    const totalPetals = 4;

    for (let i = 0; i < totalGold; i++) {
      const dot = document.createElement('span');
      dot.className = 'floating-particle floating-particle--gold';
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 90}px`);
      dot.style.animationDuration = `${16 + Math.random() * 14}s`;
      dot.style.animationDelay = `${Math.random() * 12}s`;
      container.appendChild(dot);
    }

    for (let i = 0; i < totalPetals; i++) {
      const petal = document.createElement('span');
      petal.className = 'floating-particle floating-particle--petal';
      petal.innerHTML = window.BalineseOrnaments.petalSvg;
      petal.style.left = `${8 + Math.random() * 84}%`;
      petal.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 140}px`);
      petal.style.setProperty('--drift-rot', `${160 + Math.random() * 200}deg`);
      petal.style.animationDuration = `${22 + Math.random() * 14}s`;
      petal.style.animationDelay = `${Math.random() * 14}s`;
      container.appendChild(petal);
    }
  }

  return {
    init() {
      initScrollReveals();
      initParallax();
      initFloatingElements();
    }
  };
})();
