# 🎂 Website Ulang Tahun Interaktif (ke-23)

React + Vite + Tailwind CSS + Framer Motion. Tanpa backend/database. Siap deploy ke Netlify.

## Alur 5 Halaman

1. **Birthday Welcome** – ucapan + slider geser (geser lingkaran ke kanan) menuju page 2. Musik mulai saat digeser.
2. **Make a Wish** – 23 lilin interaktif, counter `x/23 candles blown out`, tombol `Turn Off All` & `Light All Again`.
   Tombol lanjut **terkunci** sampai 23/23 padam, dan terkunci lagi kalau lilin dinyalakan ulang.
3. **Our Memories** – carousel foto horizontal; klik foto → modal (latar blur) berisi foto + cerita lengkap.
4. **The Last Gift** – klik kado → amplop muncul → klik amplop → surat di atas latar sunset & lavender.
   Tombol lanjut aktif setelah surat dibuka.
5. **Final Moment** – penutup + confetti hati; tombol `Ulangi dari Awal` mereset semua (termasuk lilin).

## Cara Edit Konten (tanpa menyentuh komponen)

| Yang mau diubah | File |
|---|---|
| Nama, usia, tanggal, lagu | `src/data/config.js` |
| Teks tiap halaman (judul, tombol, ucapan) | `src/data/content.js` |
| Isi surat | `src/data/letter.js` |
| Foto kenangan + caption + cerita | `src/data/photos.js` (file foto di `public/photos/`) |
| Warna latar surat & background utama | `src/data/theme.js` |
| Warna utama (pink/rose gold/champagne) | `tailwind.config.js` |

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di folder dist/
```

## Deploy ke Netlify

- **Via Git:** push project ke GitHub → New site from Git. Build command & publish dir sudah di `netlify.toml` (`npm run build`, `dist`).
- **Drag & drop:** `npm run build`, lalu seret folder `dist` ke https://app.netlify.com/drop
