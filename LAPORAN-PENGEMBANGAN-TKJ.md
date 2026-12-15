# Laporan pengembangan NICO.TKJ

## Tahap 1 — Audit dan perapian
- Proyek tetap Vite, React, Three.js; `index.html`, halaman Sahabat, simulator PC dan portofolio lama dipertahankan.
- Menu utama disederhanakan dengan akses Fiber Lab, Network Lab dan Materi. Menu tablet menggunakan tombol navigasi. Warna tambahan mengikuti navy/slate/cyan dan lampu indikator dibuat lebih tenang.
- Banner utama dioptimalkan dari 2,4 MB PNG ke sekitar 269 KB WebP. File asli tetap disimpan.
- Pemeriksaan awal: build berhasil, 14 tes awal lulus, dua halaman mengembalikan HTTP 200. Browser otomatis tidak tersedia; console dan tampilan mobile belum diverifikasi di browser.

## Tahap 2 — Network Laboratory
- Ditambahkan simulasi topologi dengan dua PC, switch, router, pemasangan dan pelepasan kabel, konfigurasi IPv4/mask/gateway, dan ping virtual. Progres disimpan di localStorage browser.
- Cakupan model hanya komunikasi satu subnet; gateway dapat dikonfigurasi dan divalidasi, tetapi routing antar-subnet, DHCP dan VLAN belum disimulasikan. Ping bukan perintah jaringan sungguhan.
- Tes unit mencakup validasi IPv4, mask, gateway, kabel, ping, sambungan putus, duplikasi IP, dan keterbatasan router. Ini bukan pengujian browser.

## Tahap 3 — Learning Center
- Tujuh materi memiliki penjelasan, ikon ilustratif, tiga langkah praktik, satu soal dan penjelasan jawaban. Pencarian dan progres jawaban benar menggunakan localStorage.
- Konten merupakan pengantar, bukan kurikulum mendalam. Ilustrasi berupa ikon, bukan diagram rinci. Interaksi dan layout mobile belum diuji di browser.

## YouTube
Nama NickzzzOfficial ditampilkan tanpa membuat URL, foto, atau video yang tidak terverifikasi. URL channel masih diperlukan untuk tautan dan video.

## Masih perlu dilakukan
- Uji interaksi seluruh tombol, error console, dan layout HP/tablet menggunakan browser.
- Kembangkan routing multi-subnet, beberapa antarmuka router, dan validasi topologi yang lebih mendalam bila dibutuhkan.
- Lanjutkan pengembangan dan pengujian browser Fiber Optic Lab dan PC Building Simulator; keterbatasan PC dicatat di `AUDIT-SIMULATOR.md`.
- Perluas materi dan ilustrasi, serta lengkapi galeri dengan sumber dan dokumentasi nyata.
- Tambahkan URL YouTube dan foto profil asli setelah pengguna mengonfirmasi tautan.

## Checklist uji browser manual
1. Buka portofolio di HP, tablet dan desktop; periksa menu, layout, dan console.
2. Pilih PC 01 dan Switch lalu pasang kabel; hubungkan Switch dan PC 02. Jalankan ping dan periksa hasil berhasil.
3. Lepas satu kabel, jalankan ping, dan periksa pesan gagal. Ubah mask dan gateway ke nilai tidak valid, pastikan muncul pesan.
4. Refresh halaman dan pastikan topologi tersimpan; uji reset.
5. Cari tujuh materi, buka satu per satu, jawab salah dan benar, lalu refresh untuk memeriksa progres.
6. Uji Fiber Optic Lab, PC Building Simulator, halaman Sahabat, tautan dokumentasi dan portofolio lama.
