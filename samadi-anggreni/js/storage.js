/**
 * ============================================================================
 * DATA & STORAGE LAYER — Siap localStorage & REST API Database Backend
 * ============================================================================
 * Secara default menyimpan ke localStorage agar bisa langsung dicoba tanpa server.
 * Ubah WEDDING_CONFIG.storage.mode = 'api' untuk terhubung ke database nyata.
 */

window.WeddingStorage = (function () {
  const cfg = () => window.WEDDING_CONFIG.storage;

  function readLocal() {
    try {
      const raw = localStorage.getItem(cfg().storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (err) {
      console.warn('Gagal membaca localStorage:', err);
    }
    const seed = [...(window.WEDDING_CONFIG.initialWishes || [])];
    writeLocal(seed);
    return seed;
  }

  function writeLocal(items) {
    try {
      localStorage.setItem(cfg().storageKey, JSON.stringify(items));
    } catch (err) {
      console.warn('Gagal menyimpan localStorage:', err);
    }
  }

  function generateCode(indexSeed) {
    const prefix = window.WEDDING_CONFIG.site.guestCodePrefix || 'RA-2027';
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `${prefix}-${indexSeed ? String(indexSeed).padStart(2, '0') : rand}`;
  }

  return {
    async list() {
      if (cfg().mode === 'api') {
        const res = await fetch(`${cfg().apiBaseUrl}/rsvps`, {
          headers: { Accept: 'application/json' }
        });
        if (!res.ok) throw new Error('Gagal memuat data RSVP dari server.');
        return res.json();
      }
      return readLocal().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },

    async add(entry) {
      const record = {
        id: 'rsvp-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        name: String(entry.name || '').trim(),
        attendance: entry.attendance === 'Tidak Hadir' ? 'Tidak Hadir' : 'Hadir',
        guests: entry.attendance === 'Tidak Hadir' ? 0 : Math.max(1, Number(entry.guests) || 1),
        message: String(entry.message || '').trim(),
        code: entry.code || generateCode(),
        createdAt: new Date().toISOString()
      };

      if (cfg().mode === 'api') {
        const res = await fetch(`${cfg().apiBaseUrl}/rsvps`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(record)
        });
        if (!res.ok) throw new Error('Gagal menyimpan RSVP ke server.');
        return res.json();
      }

      const items = readLocal();
      items.unshift(record);
      writeLocal(items);
      return record;
    },

    async remove(id) {
      if (cfg().mode === 'api') {
        const res = await fetch(`${cfg().apiBaseUrl}/rsvps/${encodeURIComponent(id)}`, {
          method: 'DELETE'
        });
        if (!res.ok) throw new Error('Gagal menghapus data RSVP.');
        return true;
      }

      const next = readLocal().filter((item) => item.id !== id);
      writeLocal(next);
      return true;
    },

    resetDemo() {
      const seed = [...(window.WEDDING_CONFIG.initialWishes || [])];
      writeLocal(seed);
      return seed;
    },

    generateGuestCode(name) {
      const prefix = window.WEDDING_CONFIG.site.guestCodePrefix || 'RA-2027';
      const clean = String(name || 'GUEST').toUpperCase().replace(/[^A-Z0-9]/g, '');
      let hash = 0;
      for (let i = 0; i < clean.length; i++) {
        hash = (hash * 31 + clean.charCodeAt(i)) % 9999;
      }
      return `${prefix}-${String(hash).padStart(4, '0')}`;
    }
  };
})();
