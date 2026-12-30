/**
 * ============================================================================
 * CONTOH BACKEND REST API — Node.js + Express + SQLite/PostgreSQL Ready
 * ============================================================================
 * Cara menjalankan (opsional saat ingin memakai database sungguhan):
 *   npm init -y && npm install express cors
 *   node backend/api-example-node.js
 * Kemudian ubah js/config.js -> storage.mode = 'api' dan apiBaseUrl = 'http://localhost:3000/api'
 */

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'rsvps-data.json');

app.use(cors());
app.use(express.json());

function readData() {
  if (!fs.existsSync(DATA_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function writeData(items) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2), 'utf8');
}

// GET /api/rsvps — Ambil semua RSVP & ucapan
app.get('/api/rsvps', (req, res) => {
  const items = readData().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(items);
});

// POST /api/rsvps — Simpan RSVP & ucapan baru
app.post('/api/rsvps', (req, res) => {
  const { name, attendance, guests, message, code } = req.body || {};
  if (!name || !message) {
    return res.status(400).json({ error: 'Nama dan ucapan wajib diisi.' });
  }
  const items = readData();
  const record = {
    id: 'rsvp-' + Date.now(),
    name: String(name).trim().slice(0, 160),
    attendance: attendance === 'Tidak Hadir' ? 'Tidak Hadir' : 'Hadir',
    guests: attendance === 'Tidak Hadir' ? 0 : Math.min(10, Math.max(1, Number(guests) || 1)),
    message: String(message).trim().slice(0, 1200),
    code: String(code || '').trim(),
    createdAt: new Date().toISOString()
  };
  items.unshift(record);
  writeData(items);
  res.status(201).json(record);
});

// DELETE /api/rsvps/:id — Hapus data RSVP (tambahkan autentikasi admin di produksi)
app.delete('/api/rsvps/:id', (req, res) => {
  const items = readData();
  const next = items.filter((item) => item.id !== req.params.id);
  writeData(next);
  res.json({ deleted: true });
});

app.listen(PORT, () => {
  console.log(`Wedding RSVP API berjalan di http://localhost:${PORT}`);
});
