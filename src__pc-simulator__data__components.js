// Data materi 12 komponen komputer untuk PC Building Simulator
// Bahasa Indonesia — disesuaikan untuk siswa SMK TKJ / RPL

export const COMPONENTS = [
  {
    id: 'casing',
    name: 'Casing PC',
    subtitle: 'Wadah Komputer',
    image: '/pc-assets/casing.jpg',
    category: 'Komponen Pendukung',
    order: 1,
    difficulty: 1,
    pengertian:
      'Casing adalah wadah atau kotak utama tempat seluruh komponen komputer dipasang dan dilindungi. Casing biasanya terbuat dari logam (steel) atau plastik berkualitas dengan desain yang memungkinkan aliran udara untuk pendinginan.',
    fungsi: [
      'Melindungi seluruh hardware dari benturan, debu, dan gangguan luar.',
      'Menjadi tempat pemasangan motherboard, PSU, dan drive penyimpanan.',
      'Membantu mengatur aliran udara pendinginan di dalam komputer.',
      'Menampung kabel-kabel agar rapi dan aman.'
    ],
    caraKerja:
      'Casing bekerja secara pasif: ia menyediakan ruang dan dudukan (mounting point) untuk setiap komponen, serta jalur aliran udara. Kipas casing menghisap udara dingin dari luar dan membuang udara panas, sehingga suhu komponen tetap terjaga.',
    letak: 'Komponen pertama yang disiapkan. Motherboard, PSU, dan drive dipasang di dalam casing.',
    caraPasang:
      'Siapkan casing dalam posisi terbuka (lepas panel samping). Pasang standoff (penyangga) sesuai lubang motherboard, lalu pasang PSU di bagian bawah atau atas casing, dan drive di drive bay.',
    hubungan:
      'Casing berhubungan dengan semua komponen karena menjadi rumah bagi motherboard, PSU, drive, dan kipas pendingin. Tanpa casing, komponen tidak memiliki perlindungan dan aliran udara yang baik.',
    masalah:
      'Jika casing rusak atau ventilasi tertutup, suhu di dalam komputer naik dan komponen bisa overheat (kepanasan berlebih) sehingga kinerja menurun atau komputer mati mendadak.',
    spesifikasi: [
      { label: 'Bahan', value: 'Steel / plastik ABS' },
      { label: 'Form Factor', value: 'ATX, Micro-ATX, Mini-ITX' },
      { label: 'Drive Bay', value: '2,5" (SSD) & 3,5" (HDD)' },
      { label: 'Kipas', value: 'Front, rear, top, bottom' }
    ],
    tips: 'Pilih casing dengan saringan debu dan ruang kabel (cable management) agar rapi dan mudah dirawat.'
  },
  {
    id: 'motherboard',
    name: 'Motherboard',
    subtitle: 'Papan Induk',
    image: '/pc-assets/motherboard.jpg',
    category: 'Komponen Utama',
    order: 2,
    difficulty: 2,
    pengertian:
      'Motherboard adalah papan sirkuit utama (PCB) yang menjadi tempat terhubungnya berbagai komponen komputer. Di atasnya terdapat socket CPU, slot RAM, slot ekspansi (PCIe), konektor penyimpanan, dan berbagai port.',
    fungsi: [
      'Menghubungkan seluruh komponen komputer satu sama lain.',
      'Menyediakan socket untuk CPU dan slot untuk RAM.',
      'Menyediakan slot ekspansi untuk GPU dan kartu tambahan.',
      'Mengatur komunikasi dan aliran data antarperangkat.',
      'Menyalurkan daya dari PSU ke setiap komponen.'
    ],
    caraKerja:
      'Motherboard bekerja melalui jalur sirkuit (trace) yang menghubungkan semua komponen. Pada sistem modern, sebagian pengendali berada di CPU dan chipset membantu menghubungkan perangkat tambahan dan penyimpanan. BIOS/UEFI berfungsi sebagai firmware pengatur awal sebelum sistem operasi berjalan.',
    letak: 'Dipasang di dalam casing dengan baut pada standoff. Posisi CPU socket biasanya di bagian atas-tengah motherboard.',
    caraPasang:
      'Pasang standoff pada casing sesuai lubang motherboard. Letakkan motherboard di atas standoff, sejajarkan dengan I/O shield di belakang casing, lalu kencangkan baut secara silang agar tidak melengkung.',
    hubungan:
      'Motherboard adalah pusat dari semua komponen: CPU, RAM, GPU, SSD/HDD, dan PSU semuanya terhubung langsung ke motherboard. Tanpa motherboard, komponen tidak dapat saling berkomunikasi.',
    masalah:
      'Jika motherboard tidak terpasang dengan benar (baut kurang kencang atau short circuit), komputer bisa gagal POST (Power-On Self Test), tidak menyala sama sekali, atau komponen tidak terdeteksi.',
    spesifikasi: [
      { label: 'Socket CPU', value: 'LGA 1700 / AM5 (tergantung merek)' },
      { label: 'Slot RAM', value: 'DIMM DDR4 / DDR5' },
      { label: 'Slot Ekspansi', value: 'PCIe x16, PCIe x1' },
      { label: 'Konektor Storage', value: 'SATA III, M.2 NVMe' },
      { label: 'Konektor Daya', value: '24-pin ATX, 4/8-pin CPU' }
    ],
    tips: 'Selalu samakan socket CPU dan chipset motherboard sebelum membeli agar kompatibel.'
  },
  {
    id: 'cpu',
    name: 'Processor (CPU)',
    subtitle: 'Unit Pemrosesan Utama',
    image: '/pc-assets/cpu.jpg',
    category: 'Komponen Utama',
    order: 3,
    difficulty: 3,
    pengertian:
      'CPU (Central Processing Unit) adalah unit pemrosesan utama yang menjalankan instruksi, mengolah data, dan melakukan perhitungan. CPU sering disebut sebagai "otak" komputer.',
    fungsi: [
      'Memproses perintah dari sistem dan pengguna.',
      'Melakukan perhitungan dan logika (ALU).',
      'Menjalankan aplikasi dan sistem operasi.',
      'Mengatur jalannya seluruh proses di komputer.'
    ],
    caraKerja:
      'CPU bekerja dalam siklus fetch–decode–execute: mengambil instruksi dari RAM, menerjemahkannya, lalu menjalankannya. Kecepatan CPU diukur dalam GHz (miliar siklus per detik). Kecepatan juga bergantung pada arsitektur, jumlah core, dan jenis pekerjaan.',
    letak: 'Dipasang pada socket CPU di motherboard, di bawah CPU cooler.',
    caraPasang:
      'Buka tuas pengunci socket, sejajarkan tanda segitiga pada CPU dengan tanda pada socket, letakkan CPU perlahan tanpa menyentuh pin, lalu tutup tuas pengunci hingga terkunci.',
    hubungan:
      'CPU terhubung ke motherboard melalui socket, bekerja sama dengan RAM (sumber instruksi), dan menghasilkan sinyal untuk GPU dan perangkat lainnya. CPU juga bergantung pada CPU cooler untuk pendinginan.',
    masalah:
      'Jika CPU tidak terpasang dengan benar atau pin bengkok, komputer gagal menyala (no POST). Jika pendinginan tidak cukup, CPU akan throttle (menurunkan kecepatan) atau shutdown untuk melindungi diri dari kerusakan.',
    spesifikasi: [
      { label: 'Kecepatan', value: 'GHz (base & boost)' },
      { label: 'Core / Thread', value: 'Contoh: 6 core / 12 thread' },
      { label: 'Cache', value: 'L1, L2, L3' },
      { label: 'TDP', value: '65W – 125W (tergantung model)' },
      { label: 'Socket', value: 'Harus sesuai motherboard' }
    ],
    tips: 'Jangan menyentuh pin CPU dengan tangan. Pegang CPU dari tepinya dan pasang di permukaan yang bersih.'
  },
  {
    id: 'cooler',
    name: 'CPU Cooler',
    subtitle: 'Sistem Pendingin Processor',
    image: '/pc-assets/cooler.png',
    category: 'Komponen Utama',
    order: 4,
    difficulty: 2,
    pengertian:
      'CPU Cooler adalah sistem pendingin yang membantu menjaga suhu processor tetap aman. Ada dua jenis utama: Air Cooling (menggunakan heatsink dan kipas) dan Liquid Cooling (menggunakan cairan pendingin yang bersirkulasi).',
    fungsi: [
      'Mengurangi panas yang dihasilkan processor.',
      'Menjaga kestabilan kinerja CPU.',
      'Mencegah suhu berlebihan yang merusak CPU.',
      'Memperpanjang usia processor.'
    ],
    caraKerja:
      'Air Cooling: heatsink logam menyerap panas dari CPU, lalu kipas meniupkan udara untuk membuang panas. Liquid Cooling: cairan di dalam water block menyerap panas, dipompa ke radiator, lalu dibuang oleh kipas radiator. Kinerja dan kebisingan keduanya bergantung pada desain, ukuran, dan beban.',
    letak: 'Dipasang tepat di atas CPU pada motherboard.',
    caraPasang:
      'Oleskan thermal paste sebesar biji beras di tengah CPU, pasang heatsink/cooler di atasnya, kencangkan baut secara silang, lalu hubungkan kabel kipas ke header CPU_FAN pada motherboard.',
    hubungan:
      'CPU cooler bekerja langsung dengan CPU. Kinerjanya juga dipengaruhi aliran udara casing. Cooler yang baik memungkinkan CPU bekerja pada kecepatan maksimal tanpa overheat.',
    masalah:
      'Jika thermal paste tidak merata atau cooler tidak terpasang kencang, suhu CPU naik drastis, komputer sering mati sendiri (thermal shutdown), dan dalam jangka panjang CPU bisa rusak permanen.',
    spesifikasi: [
      { label: 'Jenis', value: 'Air Cooling / Liquid Cooling (AIO)' },
      { label: 'TDP Maks', value: '150W – 360W' },
      { label: 'Radiator', value: '120mm / 240mm / 360mm' },
      { label: 'Konektor', value: '4-pin PWM ke CPU_FAN' }
    ],
    tips: 'Jangan terlalu banyak thermal paste — cukup sebesar biji beras. Lebih banyak tidak berarti lebih dingin.'
  },
  {
    id: 'ram',
    name: 'RAM',
    subtitle: 'Memori Akses Acak',
    image: '/pc-assets/ram.png',
    category: 'Komponen Utama',
    order: 5,
    difficulty: 2,
    pengertian:
      'RAM (Random Access Memory) adalah memori sementara yang digunakan komputer untuk menyimpan data dan program yang sedang dijalankan. Data di RAM akan hilang saat komputer dimatikan.',
    fungsi: [
      'Menyimpan data sementara yang sedang digunakan.',
      'Membantu multitasking (banyak aplikasi berjalan bersamaan).',
      'Mempercepat akses data yang sedang dipakai.',
      'Menampung instruksi yang akan diproses CPU.'
    ],
    caraKerja:
      'CPU mengambil data dari RAM untuk diproses. Semakin besar kapasitas RAM, semakin banyak data yang bisa disimpan sementara. Kecepatan RAM diukur dalam MHz (mis. DDR4 3200MHz). RAM bekerja dengan listrik yang terus mengalir — saat daya mati, data hilang.',
    letak: 'Dipasang pada slot DIMM di motherboard, biasanya di samping socket CPU.',
    caraPasang:
      'Buka klip pengunci di kedua ujung slot, sejajarkan takik pada RAM dengan tonjolan pada slot, tekan kedua ujung RAM hingga klip terkunci dengan bunyi "klik".',
    hubungan:
      'RAM terhubung ke motherboard dan bekerja erat dengan CPU. CPU mengambil instruksi dari RAM, dan sistem operasi menggunakan RAM untuk menjalankan aplikasi. Kapasitas RAM memengaruhi kelancaran multitasking.',
    masalah:
      'Jika RAM tidak terpasang penuh (tidak terkunci), komputer bisa gagal POST atau menampilkan layar biru (blue screen). RAM yang rusak menyebabkan aplikasi sering crash dan data korup.',
    spesifikasi: [
      { label: 'Jenis', value: 'DDR4 / DDR5' },
      { label: 'Kapasitas', value: '8GB, 16GB, 32GB per keping' },
      { label: 'Kecepatan', value: '3200MHz – 6000MHz+' },
      { label: 'Slot', value: 'DIMM 288-pin (desktop)' }
    ],
    tips: 'Untuk dual-channel, ikuti manual motherboard; slot A2/B2 sering direkomendasikan.'
  },
  {
    id: 'ssd',
    name: 'SSD',
    subtitle: 'Solid State Drive',
    image: '/pc-assets/ssd.jpg',
    category: 'Penyimpanan',
    order: 6,
    difficulty: 2,
    pengertian:
      'SSD (Solid State Drive) adalah perangkat penyimpanan data yang menggunakan memori flash (chip NAND). SSD tidak memiliki bagian yang bergerak, sehingga jauh lebih cepat dan tahan guncangan dibanding HDD.',
    fungsi: [
      'Menyimpan sistem operasi.',
      'Menyimpan aplikasi dan file pengguna.',
      'Mempercepat proses membaca dan menulis data.',
      'Mempercepat waktu booting komputer.'
    ],
    caraKerja:
      'SSD menyimpan data dalam sel-sel memori flash yang dikendalikan secara elektronik. Data dibaca dan ditulis tanpa gerakan mekanis, sehingga kecepatannya bisa 10–20 kali lebih cepat dari HDD. SSD SATA memiliki kecepatan ±550MB/s, sedangkan NVMe bisa mencapai 3.500MB/s ke atas.',
    letak: 'Dipasang pada slot M.2 di motherboard (NVMe) atau pada drive bay 2,5" di casing (SATA).',
    caraPasang:
      'Untuk M.2: masukkan SSD ke slot dengan sudut 30°, tekan hingga rata, lalu kencangkan baut kecil di ujungnya. Untuk SATA: pasang pada drive bay, hubungkan kabel data SATA dan kabel daya dari PSU.',
    hubungan:
      'SSD terhubung ke motherboard melalui slot M.2 atau kabel SATA, dan mendapat daya dari PSU. Sistem operasi yang terpasang di SSD akan membuat komputer menyala jauh lebih cepat.',
    masalah:
      'Jika SSD tidak terpasang dengan benar atau kabel SATA longgar, komputer tidak akan mendeteksi drive dan gagal booting ke sistem operasi. SSD yang penuh (100%) juga dapat menurunkan kinerjanya.',
    spesifikasi: [
      { label: 'Interface', value: 'SATA III / NVMe PCIe' },
      { label: 'Kapasitas', value: '256GB – 2TB' },
      { label: 'Kecepatan Baca', value: '±550MB/s (SATA) / 3.500MB/s+ (NVMe)' },
      { label: 'Form Factor', value: '2,5" / M.2 2280' }
    ],
    tips: 'Pasang sistem operasi di SSD agar booting dan membuka aplikasi terasa jauh lebih cepat.'
  },
  {
    id: 'hdd',
    name: 'HDD',
    subtitle: 'Hard Disk Drive',
    image: '/pc-assets/hdd.webp',
    category: 'Penyimpanan',
    order: 7,
    difficulty: 1,
    pengertian:
      'HDD (Hard Disk Drive) adalah media penyimpanan yang menggunakan piringan magnetik (platter) yang berputar. HDD digunakan untuk menyimpan sistem operasi, aplikasi, dokumen, foto, video, dan berbagai data lainnya dalam kapasitas besar dengan harga lebih murah.',
    fungsi: [
      'Menyimpan data dalam kapasitas besar.',
      'Menyimpan sistem operasi dan aplikasi.',
      'Menyimpan dokumen, foto, dan video.',
      'Sebagai penyimpanan cadangan (backup).'
    ],
    caraKerja:
      'Di dalam HDD terdapat piringan magnetik yang berputar dengan kecepatan 5.400–7.200 RPM. Sebuah lengan baca/tulis (actuator) bergerak di atas piringan untuk membaca dan menulis data dalam bentuk pola magnetik. Karena ada gerakan mekanis, HDD lebih lambat dan lebih rentan terhadap guncangan dibanding SSD.',
    letak: 'Dipasang pada drive bay 3,5" di casing, dihubungkan dengan kabel SATA ke motherboard dan kabel daya dari PSU.',
    caraPasang:
      'Masukkan HDD ke drive bay 3,5" dan kencangkan dengan baut. Hubungkan kabel data SATA ke motherboard dan kabel daya SATA dari PSU. Pastikan kabel terpasang kuat.',
    hubungan:
      'HDD terhubung ke motherboard melalui kabel SATA dan mendapat daya dari PSU. Sering dipasang berdampingan dengan SSD: SSD untuk sistem operasi, HDD untuk data besar.',
    masalah:
      'Jika HDD rusak (bad sector) atau terkena guncangan, data bisa hilang permanen. Kabel SATA yang longgar membuat HDD tidak terdeteksi. Suara "klik" berulang dari HDD adalah tanda kerusakan mekanis.',
    spesifikasi: [
      { label: 'Kapasitas', value: '500GB – 8TB+' },
      { label: 'Kecepatan Putar', value: '5.400 / 7.200 RPM' },
      { label: 'Interface', value: 'SATA III' },
      { label: 'Form Factor', value: '3,5" (desktop)' }
    ],
    tips: 'Hindari memindahkan komputer saat HDD sedang bekerja. Backup data penting secara berkala.'
  },
  {
    id: 'gpu',
    name: 'Graphics Card (GPU)',
    subtitle: 'Unit Pemroses Grafis',
    image: '/pc-assets/gpu.jpg',
    category: 'Komponen Utama',
    order: 8,
    difficulty: 3,
    pengertian:
      'GPU (Graphics Processing Unit) adalah komponen yang bertugas memproses dan menghasilkan tampilan grafis. GPU memiliki ribuan core kecil yang sangat baik untuk memproses banyak data secara paralel.',
    fungsi: [
      'Mengolah gambar dan video.',
      'Membantu menjalankan game dengan lancar.',
      'Memproses grafis 3D dan animasi.',
      'Menampilkan output visual ke monitor.'
    ],
    caraKerja:
      'GPU menerima data grafis dari CPU dan memprosesnya secara paralel menggunakan ribuan core-nya (CUDA core / Stream processor). Hasilnya dikirim ke monitor melalui port HDMI/DisplayPort. GPU juga memiliki VRAM untuk menyimpan data grafis sementara.',
    letak: 'Dipasang pada slot PCIe x16 utama di motherboard, biasanya di bawah slot RAM.',
    caraPasang:
      'Buka klip pengunci slot PCIe, sejajarkan GPU dengan slot, tekan hingga terkunci, kencangkan bracket ke casing, lalu hubungkan kabel daya PCIe dari PSU jika diperlukan.',
    hubungan:
      'GPU terhubung ke motherboard melalui slot PCIe dan mendapat daya tambahan dari PSU. GPU bekerja sama dengan CPU: CPU memproses logika, GPU memproses grafis. Output GPU dikirim ke monitor.',
    masalah:
      'Jika GPU tidak terpasang penuh atau kabel daya kurang, komputer bisa tidak menampilkan gambar (no display), crash saat bermain game, atau GPU tidak terdeteksi. GPU yang overheat akan menurunkan kecepatan (thermal throttling).',
    spesifikasi: [
      { label: 'Slot', value: 'PCIe x16' },
      { label: 'VRAM', value: '4GB – 24GB GDDR6' },
      { label: 'Output', value: 'HDMI, DisplayPort' },
      { label: 'Daya', value: '75W (slot) + kabel PCIe dari PSU' }
    ],
    tips: 'Pastikan PSU memiliki watt yang cukup untuk GPU. Periksa rekomendasi daya produsen GPU dan kebutuhan seluruh sistem.'
  },
  {
    id: 'psu',
    name: 'Power Supply (PSU)',
    subtitle: 'Unit Penyuplai Daya',
    image: '/pc-assets/psu.jpg',
    category: 'Komponen Pendukung',
    order: 9,
    difficulty: 2,
    pengertian:
      'PSU (Power Supply Unit) adalah perangkat yang menyediakan daya listrik untuk seluruh komponen komputer. PSU mengubah listrik AC dari stop kontak menjadi listrik DC dengan tegangan yang sesuai untuk setiap komponen.',
    fungsi: [
      'Mengubah listrik AC menjadi DC.',
      'Menyalurkan daya ke motherboard, GPU, dan perangkat lainnya.',
      'Menjaga suplai daya sesuai kebutuhan komponen.',
      'Melindungi komponen dari lonjakan tegangan.'
    ],
    caraKerja:
      'PSU menerima listrik AC 220V, mengubahnya menjadi DC 12V, 5V, dan 3,3V melalui rangkaian penyearah dan regulator. Daya disalurkan melalui kabel-kabel khusus: 24-pin ke motherboard, 4/8-pin ke CPU, 6/8-pin ke GPU, dan SATA ke drive. Kipas PSU mendinginkan komponen internalnya.',
    letak: 'Dipasang di bagian bawah (atau atas) casing, biasanya di sudut belakang.',
    caraPasang:
      'Pasang PSU pada tempatnya di casing dan kencangkan baut. Hubungkan kabel 24-pin ke motherboard, kabel 4/8-pin ke CPU, kabel PCIe ke GPU, dan kabel SATA ke SSD/HDD. Terakhir, hubungkan kabel AC dari stop kontak ke PSU.',
    hubungan:
      'PSU adalah sumber daya untuk semua komponen. Tanpa PSU, tidak ada komponen yang bisa bekerja. Kualitas PSU sangat memengaruhi stabilitas dan keamanan seluruh sistem.',
    masalah:
      'PSU yang watt-nya kurang menyebabkan komputer mati mendadak saat beban tinggi. PSU berkualitas buruk dapat menghasilkan tegangan tidak stabil dan merusak komponen. PSU yang rusak membuat komputer tidak menyala sama sekali.',
    spesifikasi: [
      { label: 'Daya', value: '450W – 1000W+' },
      { label: 'Sertifikasi', value: '80 Plus Bronze/Silver/Gold' },
      { label: 'Kabel Utama', value: '24-pin, 4/8-pin CPU, PCIe, SATA' },
      { label: 'Input', value: 'AC 220V → DC 12V/5V/3,3V' }
    ],
    tips: 'Pilih PSU dengan sertifikasi 80 Plus dan watt 20–30% lebih besar dari total kebutuhan komponen.'
  },
  {
    id: 'monitor',
    name: 'Monitor',
    subtitle: 'Perangkat Output Visual',
    image: '/pc-assets/monitor.jpg',
    category: 'Periferal',
    order: 10,
    difficulty: 1,
    pengertian:
      'Monitor adalah perangkat output yang menampilkan informasi visual dari komputer. Monitor menerima sinyal grafis dari GPU dan menampilkannya dalam bentuk gambar.',
    fungsi: [
      'Menampilkan gambar dan antarmuka sistem operasi.',
      'Menampilkan video dan konten multimedia.',
      'Menampilkan hasil kerja aplikasi dan game.'
    ],
    caraKerja:
      'GPU mengirim sinyal video melalui kabel HDMI/DisplayPort/VGA. Di dalam monitor, sinyal tersebut diubah menjadi cahaya pada panel LCD/LED. Setiap piksel menyala dengan warna dan tingkat kecerahan tertentu untuk membentuk gambar. Resolusi (mis. 1920×1080) menentukan jumlah piksel, dan refresh rate (Hz) menentukan kecepatan pergantian gambar.',
    letak: 'Berada di luar casing, dihubungkan ke port output GPU (atau motherboard jika menggunakan grafis internal).',
    caraPasang:
      'Hubungkan kabel HDMI/DisplayPort dari port GPU ke monitor. Hubungkan kabel daya monitor ke stop kontak, lalu nyalakan monitor dan pilih input yang sesuai.',
    hubungan:
      'Monitor terhubung ke GPU melalui kabel video. Tanpa monitor, pengguna tidak dapat melihat hasil kerja komputer. Kualitas monitor (resolusi, refresh rate) memengaruhi pengalaman visual.',
    masalah:
      'Jika kabel video tidak terpasang dengan benar, monitor menampilkan "No Signal". Kabel yang rusak menyebabkan gambar berkedip atau berwarna tidak normal. Monitor yang tidak menyala biasanya karena kabel daya belum terhubung.',
    spesifikasi: [
      { label: 'Ukuran', value: '21,5" – 32"' },
      { label: 'Resolusi', value: '1920×1080 (Full HD) / 2560×1440' },
      { label: 'Refresh Rate', value: '60Hz – 240Hz' },
      { label: 'Panel', value: 'IPS / VA / TN' },
      { label: 'Input', value: 'HDMI, DisplayPort, VGA' }
    ],
    tips: 'Gunakan kabel DisplayPort untuk refresh rate tinggi dan resolusi besar, karena HDMI kadang terbatas.'
  },
  {
    id: 'keyboard',
    name: 'Keyboard',
    subtitle: 'Perangkat Input Teks',
    image: '/pc-assets/keyboard.jpg',
    category: 'Periferal',
    order: 11,
    difficulty: 1,
    pengertian:
      'Keyboard adalah perangkat input untuk memasukkan teks dan perintah ke komputer. Keyboard terdiri dari susunan tombol (key) yang setiap tekanannya menghasilkan sinyal karakter atau perintah.',
    fungsi: [
      'Mengetik teks dan dokumen.',
      'Memasukkan perintah dan shortcut.',
      'Mengontrol komputer dan aplikasi.',
      'Memasukkan data ke berbagai program.'
    ],
    caraKerja:
      'Saat tombol ditekan, rangkaian kontak di bawahnya terhubung dan menghasilkan sinyal listrik yang dikirim melalui kabel USB/Bluetooth ke komputer. Sistem operasi menerjemahkan sinyal tersebut menjadi karakter atau perintah. Keyboard mekanikal menggunakan switch per tombol, sedangkan membran menggunakan lapisan karet konduktif.',
    letak: 'Berada di luar casing, dihubungkan ke port USB pada motherboard (panel belakang) atau casing (panel depan).',
    caraPasang:
      'Colokkan konektor USB keyboard ke port USB yang tersedia. Sistem operasi akan mendeteksi dan menginstalnya secara otomatis (plug and play).',
    hubungan:
      'Keyboard terhubung ke motherboard melalui port USB. Keyboard bekerja sama dengan sistem operasi untuk menerima input pengguna, dan sangat penting untuk mengetik serta mengendalikan komputer.',
    masalah:
      'Jika keyboard tidak terdeteksi, coba port USB lain. Tombol yang tidak berfungsi biasanya karena kotoran atau kerusakan switch. Keyboard wireless yang baterainya habis akan berhenti merespons.',
    spesifikasi: [
      { label: 'Koneksi', value: 'USB kabel / Bluetooth / 2,4GHz' },
      { label: 'Switch', value: 'Membran / Mekanikal' },
      { label: 'Layout', value: 'Full-size / TKL / 60%' },
      { label: 'Fitur', value: 'Backlight RGB, macro key' }
    ],
    tips: 'Untuk mengetik lama, pilih keyboard mekanikal dengan switch yang nyaman dan tidak terlalu keras.'
  },
  {
    id: 'mouse',
    name: 'Mouse',
    subtitle: 'Perangkat Input Pointer',
    image: '/pc-assets/mouse.jpg',
    category: 'Periferal',
    order: 12,
    difficulty: 1,
    pengertian:
      'Mouse adalah perangkat input untuk menggerakkan pointer (kursor) dan memilih objek pada layar. Mouse menerjemahkan gerakan tangan menjadi gerakan kursor di layar.',
    fungsi: [
      'Menggerakkan kursor pada layar.',
      'Memilih menu dan objek dengan klik.',
      'Melakukan drag (seret) dan drop.',
      'Mengontrol aplikasi dan game.'
    ],
    caraKerja:
      'Mouse optikal menggunakan sensor LED/laser untuk mendeteksi gerakan pada permukaan, sedangkan mouse wireless mengirim sinyal melalui Bluetooth atau receiver 2,4GHz. Gerakan diterjemahkan menjadi pergerakan kursor. Tombol klik menghasilkan sinyal pilihan, dan scroll wheel digunakan untuk menggulir halaman.',
    letak: 'Berada di luar casing, dihubungkan ke port USB pada motherboard atau casing.',
    caraPasang:
      'Colokkan konektor USB mouse ke port yang tersedia. Untuk mouse wireless, pasang receiver USB atau aktifkan Bluetooth. Sistem operasi akan mendeteksinya secara otomatis.',
    hubungan:
      'Mouse terhubung ke motherboard melalui USB dan bekerja sama dengan sistem operasi untuk mengendalikan kursor. Mouse sangat penting untuk navigasi antarmuka grafis.',
    masalah:
      'Kursor yang bergerak tidak halus biasanya karena permukaan yang tidak rata atau sensor kotor. Mouse wireless yang lambat merespons biasanya karena baterai lemah atau interferensi sinyal.',
    spesifikasi: [
      { label: 'Sensor', value: 'Optikal / Laser' },
      { label: 'DPI', value: '800 – 26.000 DPI' },
      { label: 'Koneksi', value: 'USB / Bluetooth / 2,4GHz' },
      { label: 'Tombol', value: '2 klik + scroll + tombol samping' }
    ],
    tips: 'Gunakan mousepad dengan permukaan halus agar sensor optikal bekerja optimal.'
  }
];

// Urutan pemasangan yang benar (untuk tutorial & simulator)
export const ASSEMBLY_ORDER = [...COMPONENTS]
  .sort((a, b) => a.order - b.order)
  .map((c) => c.id);

export const getComponent = (id) => COMPONENTS.find((c) => c.id === id);
