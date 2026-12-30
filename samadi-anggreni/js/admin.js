/**
 * ============================================================================
 * ADMIN DASHBOARD LOGIC — Kelola RSVP, Export Excel/CSV & QR Link Generator
 * ============================================================================
 */

(function () {
  const cfg = window.WEDDING_CONFIG;
  let allRecords = [];

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (m) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])
    );
  }

  function showToast(msg, isError = false) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.toggle('toast--error', isError);
    el.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('is-visible'), 2700);
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return iso;
    }
  }

  /* ---------- Render KPI Stats ---------- */
  function renderStats(items) {
    const attending = items.filter((i) => i.attendance === 'Hadir');
    const declined = items.filter((i) => i.attendance !== 'Hadir');
    const totalSeats = attending.reduce((acc, i) => acc + (Number(i.guests) || 1), 0);

    document.getElementById('kpiTotal').textContent = items.length;
    document.getElementById('kpiHadir').textContent = attending.length;
    document.getElementById('kpiSeats').textContent = totalSeats;
    document.getElementById('kpiTidak').textContent = declined.length;
  }

  /* ---------- Render Filtered Table ---------- */
  function renderTable() {
    const tbody = document.getElementById('rsvpTableBody');
    const q = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
    const filter = document.getElementById('statusFilter')?.value || 'all';

    const filtered = allRecords.filter((item) => {
      const matchStatus = filter === 'all' || item.attendance === filter;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q) ||
        String(item.code || '').toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });

    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="6" class="admin-empty">Tidak ada data RSVP yang cocok dengan pencarian Anda.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map(
        (item) => `
        <tr>
          <td>
            <div class="admin-table__name">${escapeHtml(item.name)}</div>
            <div style="font-size:0.72rem;letter-spacing:0.12em;color:var(--color-gold-dark);">${escapeHtml(item.code || '-')}</div>
          </td>
          <td>
            <span class="wish-badge ${item.attendance === 'Hadir' ? 'wish-badge--hadir' : 'wish-badge--tidak'}">
              ${escapeHtml(item.attendance)}
            </span>
          </td>
          <td>${item.attendance === 'Hadir' ? `${Number(item.guests) || 1} Tamu` : '—'}</td>
          <td class="admin-table__msg">${escapeHtml(item.message)}</td>
          <td style="white-space:nowrap;">${formatDate(item.createdAt)}</td>
          <td>
            <button type="button" class="btn-delete" data-delete-id="${escapeHtml(item.id)}">Hapus</button>
          </td>
        </tr>`
      )
      .join('');

    tbody.querySelectorAll('[data-delete-id]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!confirm('Hapus data RSVP ini?')) return;
        await window.WeddingStorage.remove(btn.dataset.deleteId);
        await loadData();
        showToast('Data RSVP berhasil dihapus');
      });
    });
  }

  async function loadData() {
    allRecords = await window.WeddingStorage.list();
    renderStats(allRecords);
    renderTable();
  }

  /* ---------- Export Excel (.xls HTML Spreadsheet) & CSV (UTF-8 BOM) ---------- */
  function exportExcel() {
    if (!allRecords.length) {
      showToast('Tidak ada data untuk diekspor', true);
      return;
    }

    const rows = allRecords
      .map(
        (r, i) => `
        <tr>
          <td>${i + 1}</td>
          <td>${escapeHtml(r.code || '')}</td>
          <td>${escapeHtml(r.name)}</td>
          <td>${escapeHtml(r.attendance)}</td>
          <td>${r.attendance === 'Hadir' ? Number(r.guests) || 1 : 0}</td>
          <td>${escapeHtml(r.message)}</td>
          <td>${escapeHtml(formatDate(r.createdAt))}</td>
        </tr>`
      )
      .join('');

    const html = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"><style>
        table { border-collapse: collapse; font-family: Arial, sans-serif; font-size: 12px; }
        th { background-color: #2D3425; color: #FAF7F2; font-weight: bold; border: 1px solid #B9975B; padding: 8px; }
        td { border: 1px solid #D8CCB8; padding: 6px 8px; vertical-align: top; }
      </style></head>
      <body>
        <h3>Rekap RSVP & Ucapan — ${escapeHtml(cfg.couple.shortNames)}</h3>
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Kode Tamu</th>
              <th>Nama Tamu</th>
              <th>Status Kehadiran</th>
              <th>Jumlah Tamu</th>
              <th>Ucapan & Doa</th>
              <th>Waktu Konfirmasi</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </body>
      </html>`;

    const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RSVP-Wedding-${new Date().toISOString().slice(0, 10)}.xls`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('File Excel (.xls) berhasil diunduh');
  }

  function exportCsv() {
    if (!allRecords.length) {
      showToast('Tidak ada data untuk diekspor', true);
      return;
    }

    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const headers = ['No', 'Kode Tamu', 'Nama Tamu', 'Status', 'Jumlah Tamu', 'Ucapan', 'Waktu'];
    const lines = [headers.join(',')];
    allRecords.forEach((r, i) => {
      lines.push(
        [
          i + 1,
          esc(r.code || ''),
          esc(r.name),
          esc(r.attendance),
          r.attendance === 'Hadir' ? Number(r.guests) || 1 : 0,
          esc(r.message),
          esc(formatDate(r.createdAt))
        ].join(',')
      );
    });

    // UTF-8 BOM agar Excel membaca karakter Indonesia dengan sempurna
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RSVP-Wedding-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('File CSV (UTF-8) berhasil diunduh');
  }

  /* ---------- Personalized URL & QR Generator ---------- */
  function initQrBuilder() {
    const domainInput = document.getElementById('qrBaseUrl');
    const nameInput = document.getElementById('qrGuestInput');
    const urlOutput = document.getElementById('generatedUrl');
    const svgBox = document.getElementById('adminQrSvgBox');
    const codeLabel = document.getElementById('adminQrCodeLabel');
    const copyUrlBtn = document.getElementById('copyGenUrlBtn');
    const copyWaBtn = document.getElementById('copyWaMsgBtn');
    const downloadSvgBtn = document.getElementById('downloadQrSvgBtn');

    // Default base URL pointing to index.html beside admin.html
    const defaultBase =
      cfg.site.baseUrl ||
      `${window.location.origin}${window.location.pathname.replace(/admin\.html.*$/, 'index.html')}`;
    if (domainInput) domainInput.value = defaultBase;

    let currentSvg = '';
    let currentUrl = defaultBase;

    function update() {
      const base = (domainInput?.value || defaultBase).trim();
      const guest = (nameInput?.value || 'Bapak & Ibu Tamu Undangan').trim();
      const code = window.WeddingStorage.generateGuestCode(guest);

      try {
        const u = new URL(base);
        u.searchParams.set('to', guest);
        u.searchParams.set('code', code);
        currentUrl = u.toString();
      } catch {
        currentUrl = `${base}?to=${encodeURIComponent(guest)}&code=${encodeURIComponent(code)}`;
      }

      if (urlOutput) urlOutput.textContent = currentUrl;
      if (codeLabel) codeLabel.textContent = code;
      currentSvg = window.WeddingQR.renderSvg(currentUrl, { fg: '#2D3425', bg: '#FFFFFF', quiet: 2 });
      if (svgBox) svgBox.innerHTML = currentSvg;
    }

    domainInput?.addEventListener('input', update);
    nameInput?.addEventListener('input', update);

    copyUrlBtn?.addEventListener('click', async () => {
      await navigator.clipboard.writeText(currentUrl);
      showToast('Link undangan personal berhasil disalin');
    });

    copyWaBtn?.addEventListener('click', async () => {
      const guest = (nameInput?.value || 'Bapak/Ibu/Saudara/i').trim();
      const waText = `Om Swastiastu,\n\nKepada Yth. *${guest}*,\n\nTanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir dalam perayaan pernikahan kami:\n*${cfg.couple.shortNames}*\n${cfg.displayDate} • ${cfg.displayLocationShort}\n\nBuka undangan digital Anda melalui tautan berikut:\n${currentUrl}\n\nMerupakan suatu kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.\n\nDengan penuh kasih,\n${cfg.couple.shortNames}`;
      await navigator.clipboard.writeText(waText);
      showToast('Pesan WhatsApp personal berhasil disalin');
    });

    downloadSvgBtn?.addEventListener('click', () => {
      const guest = (nameInput?.value || 'tamu').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const blob = new Blob([currentSvg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `qr-undangan-${guest}.svg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('QR Code (.svg) berhasil diunduh');
    });

    update();
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('searchInput')?.addEventListener('input', renderTable);
    document.getElementById('statusFilter')?.addEventListener('change', renderTable);
    document.getElementById('exportExcelBtn')?.addEventListener('click', exportExcel);
    document.getElementById('exportCsvBtn')?.addEventListener('click', exportCsv);
    document.getElementById('resetDemoBtn')?.addEventListener('click', async () => {
      if (!confirm('Reset data RSVP kembali ke contoh awal?')) return;
      window.WeddingStorage.resetDemo();
      await loadData();
      showToast('Data demo berhasil di-reset');
    });

    loadData();
    initQrBuilder();
  });
})();
