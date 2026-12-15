# Audit PC Assembly Simulator — 10 Desember 2026

## Ruang lingkup
Proyek: `nico-tkj-portfolio`, halaman `pc-simulator.html`. Simulator baru ada di `src/pc-simulator/pages/Simulator.jsx`, dan simulator sebelumnya dipertahankan di `SimulatorLama.jsx`. Fiber Optic Lab, halaman portofolio, Learning Center, inventaris, quiz, challenge, tutorial, dan hasil tidak diganti.

## Temuan berdasarkan pemeriksaan kode
- **Model:** sebelum perubahan, hampir seluruh hardware berbentuk kotak dengan detail minimal. Casing berupa bidang geometris. Tidak ditemukan aset GLB/GLTF hardware di proyek. Foto adalah referensi, bukan model 3D. Gambar PSU dalam proyek adalah ilustrasi yang dibuat sebelumnya, bukan foto PSU yang diunggah pengguna.
- **Interaksi:** raycasting/drag, rotasi per 90 derajat, jarak snap, dua sekrup panel, dan pengait CPU/RAM skematis sudah ada. Pemasangan tidak memvalidasi spesifikasi; tidak ada collision detection. Drag dan hasil posisi belum teruji di browser pada audit ini. Komponen yang sudah dipasang tidak dapat dilepas. Motherboard dan perangkat yang dipasang padanya belum bergerak bersama sebagai satu rakitan.
- **Konektor dan kabel:** kabel menggunakan satu pasang titik awal dan tujuan generik. Belum ada konektor unik pada setiap perangkat, pengecekan jenis ujung kabel, ataupun jalur yang diperiksa terhadap tumbukan.
- **Kompatibilitas:** sebelum perubahan belum ada pemeriksaan spesifikasi. Identitas model sebenarnya pada gambar CPU, RAM, motherboard dan komponen lainnya tidak diketahui; tidak aman menganggapnya cocok.
- **Detail pemasangan:** baut motherboard/PSU/radiator, dudukan drive, sekrup GPU, thermal paste, radiator, dan pengunci fisik yang lengkap belum ada. Panel hanya berganti posisi, belum animasi pergerakan fisik.
- **Periferal dan boot:** monitor, keyboard, mouse, kabel listrik, tombol daya, POST, BIOS/UEFI, dan boot belum diimplementasikan pada laboratorium baru.
- **Penyimpanan:** state laboratorium menggunakan localStorage `nico-pc-lab-v2`; belum diuji fungsional dalam browser pada audit ini.
- **Pengujian:** build bukan pengganti pengujian interaksi 3D di browser. Tidak ditemukan executable Chromium/Chrome atau dependensi browser testing yang tersedia di lingkungan saat audit.

## Perubahan yang dilakukan
1. Menambahkan model geometri prosedural untuk CPU, RAM, motherboard, GPU, PSU, HDD, SSD, dan water block; terdapat beberapa representasi fisik konektor/slot. Ini tetap model sederhana, bukan model berukuran dan spesifikasi terverifikasi.
2. Menambahkan `lab/compatibility.js`: pemeriksaan socket, RAM, antarmuka penyimpanan, slot GPU, konektor daya, panjang GPU, radiator, dudukan cooler, dan header. Data yang tidak diketahui menghasilkan `NEEDS VERIFICATION`; tabel ditampilkan di simulator. Pemeriksaan adalah fungsi data; belum dihubungkan ke penolakan pemasangan dan belum ada editor pemilihan konfigurasi nyata.
3. Menambahkan lima pengujian unit pada `tests/compatibility.test.js`. `node --test tests/compatibility.test.js`: 5 lulus. `npm run build`: lulus.

## Fase belum selesai
Fase 1 belum lengkap: model casing, radiator, periferal, detail mounting dan model presisi belum selesai. Fase 2–7 belum lengkap: collision, penguncian, konektor individual, periferal, POST/BIOS, dan tes browser menyeluruh masih diperlukan. Tidak ada klaim bahwa simulator sudah menyerupai rakitan nyata atau aman digunakan sebagai panduan teknisi tanpa manual hardware sebenarnya.
