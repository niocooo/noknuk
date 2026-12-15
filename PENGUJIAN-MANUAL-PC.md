# Daftar pengujian manual PC Building Simulator

Pengujian browser belum dijalankan. Gunakan portofolio → Simulator PC → 3D PC Simulator. Jangan anggap item berikut lulus sebelum benar-benar diperiksa.

1. Buka kembali portofolio, halaman Sahabat, Fiber Optic Lab, dan menu-menu simulator; pastikan fitur lama tidak rusak.
2. Periksa model 3D di browser, putar kamera dan zoom; uji tampilan desktop dan laptop.
3. Checklist keselamatan, pilih profil latihan hipotetis, buka dua sekrup lalu panel.
4. CPU: coba pengunci tertutup, posisi jauh, rotasi salah, lalu posisi dan rotasi benar. Ulangi pada RAM. Periksa peringatan dan tidak ada pemasangan saat salah.
5. Pilih profil foto referensi sebelum pemasangan: periksa bahwa CPU tidak dapat dipasang karena spesifikasinya belum diverifikasi. Reset lalu pilih profil latihan.
6. Pasang seluruh delapan komponen. Perhatikan adanya objek yang saling menembus saat drag: pengecekan saat ini hanya AABB pada posisi akhir dan tidak mencegah penembusan selama gerak.
7. Pilih setiap kabel. Coba sumber salah dan tujuan salah; pastikan ditolak, lalu sambungkan sumber dan tujuan yang sesuai. Periksa visualnya, dan bahwa kabel lain tidak tersambung otomatis.
8. Uji checklist akhir, tampilan hasil, menu reset, refresh halaman dan penyimpanan lokal. Periksa console browser untuk error.
9. Uji ulang simulator lama melalui tombol yang tersedia.
10. Sekrup motherboard/PSU/radiator, periferal, penutupan panel, POST/BIOS belum diimplementasikan lengkap; jangan menandainya lulus.

## Tambahan untuk tahap terbaru — belum diuji di browser
- Saat menyeret komponen, tekan R dan uji indikator merah/hijau/kuning serta gerakan di dekat batas casing; pastikan arah yang salah ditolak. Objek diangkat pada bidang tetap; bukan fisika bebas.
- Hubungkan kabel monitor ke output GPU, daya monitor, keyboard, mouse, dan daya PSU menggunakan terminal 3D. Coba sumber dan tujuan keliru terlebih dahulu.
- Pada tahap mekanis, klik sembilan titik pengunci satu per satu; cek hasil bertahan setelah refresh. Radiator dan kipas belum memiliki tahapan pemasangan tersendiri.
- Centang pemeriksaan, klik panel untuk menutup, lalu klik tombol power casing. Periksa diagnosis POST dan buka layar BIOS simulasi. Coba kembali dari data awal dan cek bahwa casing tidak dapat ditutup sebelum persyaratan terpenuhi.
- Penghalang fisik kabel dan komponen saat panel ditutup belum dideteksi: penutupan hanya memeriksa status checklist dan apakah ada drag aktif.
