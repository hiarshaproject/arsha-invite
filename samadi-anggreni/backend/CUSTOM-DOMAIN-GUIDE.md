# Panduan Custom Domain untuk Setiap Undangan

Project ini dirancang agar mudah digunakan untuk **1 undangan** maupun dikembangkan menjadi layanan **multi-undangan dengan custom domain**.

## 1. Custom Domain Tunggal (Misalnya `raka-ayunda.com`)
1. Deploy folder `balinese-luxury-wedding/` ke **Netlify**, **Vercel**, **Cloudflare Pages**, atau hosting cPanel.
2. Pada panel DNS domain Anda, arahkan:
   - `A Record` (`@`) atau `CNAME` (`www`) ke target hosting.
3. Aktifkan **HTTPS / SSL** otomatis.
4. Edit `js/config.js`:
   ```js
   site: {
     baseUrl: 'https://raka-ayunda.com/index.html',
   }
   ```
5. Perbarui tag `og:image` pada `index.html` menjadi URL absolut `https://raka-ayunda.com/assets/images/hero-prewedding.jpg` agar preview WhatsApp/Instagram tampil sempurna.

## 2. Subdomain per Undangan (`raka-ayunda.studioanda.com`)
- Gunakan **Wildcard DNS** (`*.studioanda.com`) pada Cloudflare / Netlify / Vercel.
- Baca `window.location.hostname` di backend atau server middleware untuk memuat `config_json` dari tabel `invitations` (lihat `backend/schema.sql`).

## 3. Personalisasi Nama Tamu
Gunakan parameter URL:
```
https://raka-ayunda.com/?to=Nadia+%26+Pratama&code=RA-2027-01
```
Atau buat langsung secara visual melalui **`admin.html`** (tombol *Salin Link*, *Salin Pesan WhatsApp*, dan *Download QR Code SVG*).
