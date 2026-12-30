/**
 * ============================================================================
 * REUSABLE BALINESE ORNAMENTS & MINIMAL ICONS (Inline SVG)
 * Terinspirasi dari ukiran halus Patra Punggel & bunga kamboja Bali.
 * ============================================================================
 */

window.BalineseOrnaments = {
  // Simbol pembatas horizontal lotus & ukiran simetris
  dividerSvg: `
    <svg viewBox="0 0 80 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M40 3C44 9 48 11 56 12C48 13 44 15 40 21C36 15 32 13 24 12C32 11 36 9 40 3Z"/>
      <circle cx="40" cy="12" r="2.2" fill="currentColor" stroke="none"/>
      <path d="M24 12C19 7.5 14 7.5 11 12C14 16.5 19 16.5 24 12Z" stroke-opacity="0.78"/>
      <path d="M56 12C61 7.5 66 7.5 69 12C66 16.5 61 16.5 56 12Z" stroke-opacity="0.78"/>
      <path d="M4 12H11M69 12H76" stroke-opacity="0.55"/>
    </svg>
  `,

  // Ornamen sudut kartu khas ukiran Bali minimalis (Patra Punggel)
  cornerSvg: `
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 46V14C2 7.37 7.37 2 14 2H46" stroke-opacity="0.75"/>
      <path d="M8 40V16C8 11.58 11.58 8 16 8H40" stroke-opacity="0.45"/>
      <path d="M2 2C9 2 12 6 12 11C12 14.5 9.5 16 7.5 14.5C5.5 13 6.5 9.5 9.5 9.5" stroke-opacity="0.88"/>
      <path d="M2 2C2 9 6 12 11 12" stroke-opacity="0.6"/>
      <circle cx="17" cy="17" r="1.4" fill="currentColor" stroke="none" opacity="0.7"/>
    </svg>
  `,

  // Watermark mandala/bunga Bali halus untuk latar belakang section
  mandalaWatermark: `
    <svg viewBox="0 0 240 240" fill="none" stroke="currentColor" stroke-width="0.9" aria-hidden="true">
      <circle cx="120" cy="120" r="108" stroke-opacity="0.5"/>
      <circle cx="120" cy="120" r="88" stroke-opacity="0.35" stroke-dasharray="3 5"/>
      <circle cx="120" cy="120" r="56" stroke-opacity="0.55"/>
      <g stroke-opacity="0.75">
        <path d="M120 12C134 44 134 76 120 108C106 76 106 44 120 12Z"/>
        <path d="M120 132C134 164 134 196 120 228C106 196 106 164 120 132Z"/>
        <path d="M12 120C44 106 76 106 108 120C76 134 44 134 12 120Z"/>
        <path d="M132 120C164 106 196 106 228 120C196 134 164 134 132 120Z"/>
      </g>
      <g transform="rotate(45 120 120)" stroke-opacity="0.5">
        <path d="M120 26C131 52 131 78 120 104C109 78 109 52 120 26Z"/>
        <path d="M120 136C131 162 131 188 120 214C109 188 109 162 120 136Z"/>
        <path d="M26 120C52 109 78 109 104 120C78 131 52 131 26 120Z"/>
        <path d="M136 120C162 109 188 109 214 120C188 131 162 131 136 120Z"/>
      </g>
      <circle cx="120" cy="120" r="8" stroke-opacity="0.8"/>
    </svg>
  `,

  // Kelopak kamboja halus untuk animasi floating element
  petalSvg: `
    <svg viewBox="0 0 20 24" fill="currentColor" aria-hidden="true">
      <path d="M10 1C15 5 18 11 16 17C14 21 10 23 10 23C10 23 6 21 4 17C2 11 5 5 10 1Z" opacity="0.62"/>
    </svg>
  `,

  // Helper untuk menyuntikkan 4 ornamen sudut ke dalam elemen frame
  mountCorners(container) {
    if (!container) return;
    const sides = ['tl', 'tr', 'bl', 'br'];
    sides.forEach((side) => {
      if (container.querySelector(`.balinese-corner--${side}`)) return;
      const corner = document.createElement('span');
      corner.className = `balinese-corner balinese-corner--${side}`;
      corner.innerHTML = this.cornerSvg;
      container.appendChild(corner);
    });
  },

  // Inisialisasi semua placeholder ornamen di DOM
  hydrateAll() {
    document.querySelectorAll('[data-ornament="divider"]').forEach((el) => {
      el.innerHTML = this.dividerSvg;
    });
    document.querySelectorAll('[data-ornament="corners"]').forEach((el) => {
      this.mountCorners(el);
    });
    document.querySelectorAll('[data-ornament="mandala"]').forEach((el) => {
      el.innerHTML = this.mandalaWatermark;
    });
  }
};
