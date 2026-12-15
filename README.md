# NICO.TKJ — versi semua file di root

Semua file sumber, halaman, dan gambar berada langsung di root. Nama berawalan `src__`, `tests__`, dan `asset__` menunjukkan asal file; jangan ubah nama file. `flat-assets-map.json` dan `flat-assets-runtime.js` menjaga referensi gambar. Konfigurasi build disesuaikan untuk struktur tanpa folder.

## Jalankan
Dengan Node.js 20+: `npm ci`, `npm test`, lalu `npm run dev`. Gunakan `npm run build` untuk produksi. `node_modules` dan `dist` dibuat otomatis; jangan unggah ke GitHub.

## GitHub dan Vercel
Ekstrak ZIP. Unggah SEMUA file secara langsung ke root repositori, termasuk file `.gitignore`, `package.json`, `package-lock.json`, `vite.config.js`, `flat-assets-map.json`, `flat-assets-runtime.js`, `vercel.json`, semua gambar `asset__...`, dan semua file `.html`. Jangan unggah ZIP saja.

Impor repositori di Vercel, preset Vite, Root Directory `./`. Konfigurasi `vercel.json` menggunakan `npm ci`, `npm run build`, output `dist`. File sumber berada di root tanpa folder; hasil build dan dependensi otomatis boleh berisi folder.

Video YouTube adalah snapshot. `npm run youtube:update` memperbarui `src__tkj__youtube-videos.json` (Python 3, curl, dan internet diperlukan). Dokumen historis lain mungkin masih menyebut nama path sebelum file diratakan.
