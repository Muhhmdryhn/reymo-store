# Reymo Store

Prototype frontend untuk **Reymo Store** — One-Stop Gaming Services (Top-Up Game, Jasa Joki, Jual Beli Akun, Gift Item).

Ini adalah aplikasi frontend murni (React 19 + Vite 6 + Tailwind CSS 4). Tidak ada backend/server dan tidak memerlukan API key apa pun untuk dijalankan.

## Menjalankan secara lokal

**Prasyarat:** Node.js (versi 18 ke atas disarankan)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Jalankan development server:
   ```bash
   npm run dev
   ```
3. Buka `http://localhost:5173` di browser.

## Build untuk production

```bash
npm run build
```

Hasil build akan berada di folder `dist/`.

## Deploy ke Vercel

1. Push project ini ke repository GitHub.
2. Import repository tersebut di [vercel.com](https://vercel.com).
3. Vercel akan otomatis mendeteksi framework **Vite** dengan konfigurasi:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
4. Tidak ada Environment Variable yang perlu diatur.
5. Klik Deploy.
