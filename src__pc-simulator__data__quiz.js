// Bank soal Quiz Hardware — Bahasa Indonesia

export const QUIZ_QUESTIONS = [
  {
    question: 'Komponen apa yang disebut sebagai "otak" komputer karena memproses instruksi dan data?',
    options: ['Motherboard', 'Processor (CPU)', 'RAM', 'PSU'],
    answer: 1,
    explanation: 'CPU (Central Processing Unit) adalah unit pemrosesan utama yang menjalankan instruksi, mengolah data, dan melakukan perhitungan — sehingga disebut otak komputer.'
  },
  {
    question: 'Apa fungsi utama RAM?',
    options: [
      'Menyimpan data secara permanen',
      'Mendinginkan processor',
      'Menyimpan data sementara yang sedang digunakan',
      'Menampilkan gambar ke layar'
    ],
    answer: 2,
    explanation: 'RAM adalah memori sementara untuk menyimpan data dan program yang sedang dijalankan. Data di RAM hilang saat komputer dimatikan.'
  },
  {
    question: 'Perangkat penyimpanan yang menggunakan memori flash dan tidak memiliki bagian bergerak adalah...',
    options: ['HDD', 'SSD', 'CD-ROM', 'Floppy disk'],
    answer: 1,
    explanation: 'SSD (Solid State Drive) menggunakan memori flash tanpa bagian bergerak, sehingga jauh lebih cepat dan tahan guncangan dibanding HDD.'
  },
  {
    question: 'Komponen yang bertugas memproses grafis, gambar, dan video adalah...',
    options: ['CPU', 'RAM', 'GPU', 'PSU'],
    answer: 2,
    explanation: 'GPU (Graphics Processing Unit) memproses grafis secara paralel menggunakan ribuan core, sehingga sangat baik untuk game dan grafis 3D.'
  },
  {
    question: 'PSU berfungsi untuk...',
    options: [
      'Menyimpan sistem operasi',
      'Mengubah listrik AC menjadi DC dan menyalurkan daya ke komponen',
      'Mendinginkan CPU',
      'Menampilkan gambar'
    ],
    answer: 1,
    explanation: 'PSU mengubah listrik AC dari stop kontak menjadi DC (12V, 5V, 3,3V) dan menyalurkannya ke motherboard, GPU, dan perangkat lainnya.'
  },
  {
    question: 'Di mana CPU dipasang?',
    options: ['Slot PCIe', 'Socket CPU pada motherboard', 'Drive bay', 'Slot DIMM'],
    answer: 1,
    explanation: 'CPU dipasang pada socket CPU di motherboard. Socket harus sesuai dengan tipe CPU (mis. LGA 1700 untuk Intel, AM5 untuk AMD).'
  },
  {
    question: 'Apa perbedaan utama HDD dan SSD?',
    options: [
      'SSD lebih lambat dari HDD',
      'HDD menggunakan piringan magnetik berputar, SSD menggunakan memori flash',
      'HDD lebih mahal dari SSD',
      'Tidak ada perbedaan'
    ],
    answer: 1,
    explanation: 'HDD menyimpan data pada piringan magnetik yang berputar (5.400–7.200 RPM), sedangkan SSD menggunakan memori flash tanpa gerakan mekanis sehingga jauh lebih cepat.'
  },
  {
    question: 'Thermal paste dipasang di antara...',
    options: ['GPU dan motherboard', 'CPU dan CPU cooler', 'RAM dan slot', 'PSU dan casing'],
    answer: 1,
    explanation: 'Thermal paste dioleskan di permukaan CPU sebelum cooler dipasang, untuk mengisi celah mikroskopis dan menghantarkan panas ke heatsink.'
  },
  {
    question: 'Slot DIMM pada motherboard digunakan untuk memasang...',
    options: ['GPU', 'SSD NVMe', 'RAM', 'HDD'],
    answer: 2,
    explanation: 'Slot DIMM adalah slot memori untuk memasang RAM (DDR4/DDR5). Untuk dual-channel, RAM dipasang pada slot 2 dan 4.'
  },
  {
    question: 'Komponen yang berfungsi sebagai perangkat output untuk menampilkan informasi visual adalah...',
    options: ['Keyboard', 'Mouse', 'Monitor', 'Printer'],
    answer: 2,
    explanation: 'Monitor adalah perangkat output yang menerima sinyal grafis dari GPU dan menampilkannya sebagai gambar di layar.'
  },
  {
    question: 'Jika RAM tidak terpasang penuh (tidak terkunci), gejala yang paling mungkin terjadi adalah...',
    options: [
      'Komputer menyala normal',
      'Komputer gagal POST / tidak menampilkan gambar',
      'Kipas berputar lebih kencang',
      'SSD tidak terdeteksi'
    ],
    answer: 1,
    explanation: 'RAM yang tidak terkunci sempurna menyebabkan komputer gagal POST (Power-On Self Test) dan tidak menampilkan gambar.'
  },
  {
    question: 'Urutan perakitan yang benar adalah...',
    options: [
      'GPU → CPU → RAM → Motherboard',
      'Casing → Motherboard → CPU → Cooler → RAM → SSD → HDD → GPU → PSU → Periferal',
      'PSU → Monitor → Keyboard → Mouse',
      'RAM → CPU → Motherboard → Casing'
    ],
    answer: 1,
    explanation: 'Urutan yang benar: siapkan casing, pasang motherboard, lalu CPU, cooler, RAM, SSD, HDD, GPU, PSU, dan terakhir periferal (monitor, keyboard, mouse).'
  },
  {
    question: 'Apa fungsi CPU cooler?',
    options: [
      'Menambah kecepatan CPU',
      'Mengurangi panas processor dan menjaga kestabilan kinerja',
      'Menyimpan data',
      'Menyalurkan daya listrik'
    ],
    answer: 1,
    explanation: 'CPU cooler (air cooling atau liquid cooling) membuang panas dari CPU agar suhu tetap aman dan kinerja stabil.'
  },
  {
    question: 'Kabel 24-pin pada PSU dihubungkan ke...',
    options: ['GPU', 'Motherboard', 'SSD', 'Monitor'],
    answer: 1,
    explanation: 'Kabel 24-pin ATX dari PSU dihubungkan ke konektor daya utama pada motherboard.'
  },
  {
    question: 'Perangkat input yang digunakan untuk menggerakkan kursor dan memilih objek pada layar adalah...',
    options: ['Keyboard', 'Mouse', 'Monitor', 'Speaker'],
    answer: 1,
    explanation: 'Mouse menerjemahkan gerakan tangan menjadi gerakan kursor, dan kliknya digunakan untuk memilih objek pada layar.'
  }
];
