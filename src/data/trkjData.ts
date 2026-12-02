export type LabId = 'hardware' | 'network' | 'protocols' | 'security' | 'cloud';

export interface CityLayer {
  id: LabId;
  badge: string;
  title: string;
  cityMetaphor: string;
  plainExplanation: string;
  realExample: string;
  colorClass: string;
  accentHex: string;
}

export const SMART_CITY_LAYERS: CityLayer[] = [
  {
    id: 'hardware',
    badge: 'Pilar 1',
    title: 'Hardware & Sistem Operasi',
    cityMetaphor: 'Pembangkit Listrik & Dapur Kota',
    plainExplanation:
      'Semua aplikasi butuh "mesin fisik" (otak CPU, meja kerja RAM, gudang SSD) dan "manajer dapur" (OS seperti Linux/Windows) agar perintahmu bisa diproses tanpa macet.',
    realExample: 'Kenapa laptop RAM 4GB suka nge-hang saat buka 20 tab Chrome sekaligus? Itu meja dapurnya kekecilan!',
    colorClass: 'from-amber-500 to-orange-500',
    accentHex: '#f59e0b',
  },
  {
    id: 'network',
    badge: 'Pilar 2',
    title: 'Jaringan, IP, DNS & Router',
    cityMetaphor: 'Alamat Rumah, Buku Kontak & Jalan Tol',
    plainExplanation:
      'Supaya HP kamu bisa kirim pesan ke server Instagram, data harus tahu alamat rumah (IP Address), cari di buku kontak (DNS), dan lewat persimpangan jalan tol (Switch & Router).',
    realExample: 'Saat ketik youtube.com, HP-mu sebenarnya tanya buku kontak DNS dulu buat dapat nomor IP-nya!',
    colorClass: 'from-indigo-500 to-cyan-500',
    accentHex: '#6366f1',
  },
  {
    id: 'protocols',
    badge: 'Pilar 3',
    title: 'Protokol, Bandwidth & Ping',
    cityMetaphor: 'Aturan Kurir Paket vs Teleponan',
    plainExplanation:
      'Ada data yang wajib utuh 100% walau agak lambat (TCP, seperti transfer bank), dan ada yang wajib cepat real-time walau sedikit buram (UDP, seperti main game online & video call).',
    realExample: 'Wi-Fi 100 Mbps tapi main game tetap nge-lag? Itu jalan tolnya lebar (Bandwidth), tapi jaraknya macet (Ping tinggi)!',
    colorClass: 'from-sky-500 to-blue-600',
    accentHex: '#0ea5e9',
  },
  {
    id: 'security',
    badge: 'Pilar 4',
    title: 'Keamanan Siber (Cybersecurity)',
    cityMetaphor: 'Satpam Gerbang, Brankas & Anti-Penipu',
    plainExplanation:
      'Kota pintar butuh satpam gerbang yang memeriksa tamu (Firewall), brankas kode agar surat tak bisa diintip di Wi-Fi kafe (Enkripsi HTTPS), serta jaga-jaga dari serangan banjir bot (DDoS).',
    realExample: 'Ikon gembok HTTPS di browser artinya password kamu diubah jadi kode acak sebelum melewati Wi-Fi umum.',
    colorClass: 'from-rose-500 to-pink-600',
    accentHex: '#f43f5e',
  },
  {
    id: 'cloud',
    badge: 'Pilar 5',
    title: 'Server, Linux CLI & Cloud',
    cityMetaphor: 'Gedung Perkantoran 24 Jam & Listrik PLN',
    plainExplanation:
      'Website & aplikasi jalan di komputer super kuat bernama Server yang menyala 24 jam nonstop. Di TRKJ, kamu belajar mengendalikannya lewat perintah teks (Linux) dan menyewa daya otomatis di Cloud.',
    realExample: 'Saat Shopee Flash Sale diserbu jutaan orang, Cloud otomatis menambah gedung server cadangan dalam hitungan detik.',
    colorClass: 'from-emerald-500 to-teal-600',
    accentHex: '#10b981',
  },
];

export interface MajorComparison {
  id: string;
  name: string;
  level: string;
  tagline: string;
  analogy: string;
  focus: string;
  practiceRatio: number; // percentage of hands-on practice
  codingPortion: string;
  sampleProject: string;
  idealFor: string;
  highlight?: boolean;
}

export const MAJOR_COMPARISONS: MajorComparison[] = [
  {
    id: 'trkj',
    name: 'TRKJ (Teknologi Rekayasa Komputer & Jaringan)',
    level: 'D4 / Sarjana Terapan',
    tagline: 'Arsitek & Insinyur Infrastruktur Digital',
    analogy: 'Membangun jalan tol kota, mengatur lampu lalu lintas data, memasang pos satpam anti-hacker, dan mengelola gedung server 24 jam.',
    focus: 'Jaringan komputer skala besar, sistem operasi Linux, server, Cloud Computing, keamanan siber, dan integrasi hardware/IoT.',
    practiceRatio: 70,
    codingPortion: 'Menengah (Scripting otomatisasi Python/Bash, konfigurasi jaringan & sistem, bukan fokus bikin game/UI aplikasi).',
    sampleProject: 'Merancang jaringan kampus anti-down, membangun server web aman dengan Firewall & Docker, atau sistem monitoring jaringan otomatis.',
    idealFor: 'Kamu yang suka ngulik cara kerja internet di balik layar, suka praktek langsung (70% lab!), tertarik infrastruktur, server, atau cybersecurity.',
    highlight: true,
  },
  {
    id: 'ti',
    name: 'Teknik Informatika / Ilmu Komputer',
    level: 'S1',
    tagline: 'Pencipta Aplikasi, AI & Software',
    analogy: 'Arsitek & tukang bangunan yang merancang toko, mall, dan aplikasi di dalam kota (seperti Gojek, TikTok, atau game).',
    focus: 'Algoritma pemrograman, struktur data, pengembangan web/mobile, kecerdasan buatan (AI), dan matematika komputasi.',
    practiceRatio: 50,
    codingPortion: 'Sangat Tinggi (Hampir setiap hari menulis kode program dan logika algoritma kompleks).',
    sampleProject: 'Membuat aplikasi mobile Android/iOS, melatih model AI pengenal wajah, atau membangun platform e-commerce.',
    idealFor: 'Kamu yang betah berjam-jam menulis kode aplikasi, menyukai logika matematika mendalam, dan ingin jadi Software Engineer.',
  },
  {
    id: 'si',
    name: 'Sistem Informasi',
    level: 'S1',
    tagline: 'Jembatan Bisnis & Teknologi',
    analogy: 'Manajer bisnis yang menentukan toko apa yang harus dibangun supaya perusahaan untung dan karyawan kerjanya rapi.',
    focus: 'Analisis proses bisnis perusahaan, manajemen database, UI/UX produk digital, dan tata kelola sistem informasi.',
    practiceRatio: 45,
    codingPortion: 'Ringan–Menengah (Lebih banyak analisis sistem, diagram alur bisnis, database, dan manajemen proyek).',
    sampleProject: 'Merancang sistem pencatatan kasir & stok gudang rumah sakit agar antrean pasien lebih cepat.',
    idealFor: 'Kamu yang tertarik teknologi sekaligus manajemen bisnis, komunikasi tim, dan perancangan produk.',
  },
  {
    id: 'tkj',
    name: 'TKJ (Teknik Komputer & Jaringan)',
    level: 'SMK (Menengah)',
    tagline: 'Fondasi Teknisi Lapangan',
    analogy: 'Teknisi handal yang memasang kabel listrik rumah, merakit komputer, dan mengatur Wi-Fi kantor kecil.',
    focus: 'Perakitan PC, crimping kabel LAN, instalasi OS dasar, konfigurasi router mikrotik tingkat pemula.',
    practiceRatio: 75,
    codingPortion: 'Minim (Fokus keterampilan teknis operasional dasar).',
    sampleProject: 'Memasang jaringan lab komputer sekolah dan merakit ulang PC yang rusak.',
    idealFor: 'Siswa SMK yang ingin bekal teknisi awal. Nah, TRKJ adalah versi kuliah D4 tingkat lanjut & rekayasa sistem skalanya!',
  },
];

export interface MythFact {
  id: number;
  myth: string;
  fact: string;
  analogy: string;
}

export const MYTHS_AND_FACTS: MythFact[] = [
  {
    id: 1,
    myth: '"Harus sudah jago coding & ngerti IT sejak SMA sebelum masuk TRKJ."',
    fact: 'Semua mahasiswa mulai dari semester 1 dengan materi dasar! Yang paling dibutuhkan adalah rasa ingin tahu, sabar mengulik masalah, dan mau praktek.',
    analogy: 'Masuk sekolah nyetir bukan berarti harus sudah jago balapan F1 dulu—di kampus kamu diajari dari cara pegang setir sampai masuk jalan tol.',
  },
  {
    id: 2,
    myth: '"Kuliah TRKJ kerjaannya cuma narik kabel LAN dan benerin printer rusak."',
    fact: 'Crimping kabel cuma materi minggu awal! Semester selanjutnya kamu merancang arsitektur routing internet, mengelola Linux Server, Docker, Cloud, dan pertahanan siber.',
    analogy: 'Dokter bedah juga belajar cara pasang perban di minggu awal, tapi bukan berarti kerjaannya cuma masang plester seumur hidup.',
  },
  {
    id: 3,
    myth: '"Lulusan D4 (Sarjana Terapan) kalah gengsi atau susah kerja dibanding S1."',
    fact: 'Di bidang jaringan, server, dan cybersecurity, perusahaan justru mengincar lulusan yang tangannya sudah terbiasa pegang sistem nyata. D4 punya porsi lab praktik ~60-70%!',
    analogy: 'Saat gedung mengalami mati lampu, perusahaan mencari teknisi ahli yang langsung bisa menghidupkan panel listrik, bukan yang cuma hafal teori tegangan.',
  },
  {
    id: 4,
    myth: '"Harus beli laptop gaming harga Rp 20 jutaan biar kuat kuliah TRKJ."',
    fact: 'Laptop standar RAM 8GB–16GB dengan SSD sudah sangat cukup untuk simulasi jaringan (Cisco Packet Tracer/GNS3 ringan), Linux, dan terminal! Lab kampus juga punya server/PC.',
    analogy: 'Untuk belajar navigasi kapal, kamu nggak perlu langsung beli kapal pesiar pribadi—cukup peralatan latihan yang nyaman dan stabil.',
  },
  {
    id: 5,
    myth: '"Matematikanya seseram jurusan teknik murni sampai pusing tujuh keliling."',
    fact: 'Ada matematika dasar dan logika biner/subnetting (hitung-hitungan pembagian alamat IP), tapi jauh lebih terapan dan pakai logika pola, bukan kalkulus abstrak terus-menerus.',
    analogy: 'Hitungan di jaringan itu mirip membagi kavling tanah di perumahan biar tiap rumah punya nomor urut rapi—bisa dikuasai cepat dengan latihan.',
  },
  {
    id: 6,
    myth: '"Kalau salah ketik perintah di server/router, komputernya langsung meledak rusak."',
    fact: 'Selama kuliah kamu belajar di simulator virtual dan mesin lab khusus! Salah konfigurasi itu hal biasa dan justru cara terbaik memahami bagaimana sistem bekerja.',
    analogy: 'Pilot latihan di simulator kokpit dulu—kalau menabrak saat latihan, tinggal pencet tombol Reset tanpa ada pesawat yang hancur!',
  },
];

export interface CareerPath {
  title: string;
  badge: string;
  analogy: string;
  dailyWork: string;
  keySkills: string[];
  color: string;
}

export const CAREER_PATHS: CareerPath[] = [
  {
    title: 'Network Engineer',
    badge: 'Arsitek Jalan Tol Data',
    analogy: 'Merancang jalan tol, jembatan, dan rambu lalu lintas digital agar data antar cabang kantor seluruh Indonesia selalu sampai tanpa macet.',
    dailyWork: 'Mengatur Router, Switch, Wi-Fi perusahaan besar, memantau kestabilan internet, dan mencegah jaringan putus.',
    keySkills: ['IP & Subnetting', 'Routing & Switching', 'Cisco / MikroTik', 'Troubleshooting'],
    color: 'indigo',
  },
  {
    title: 'Cyber Security Analyst',
    badge: 'Detektif & Penjaga Gerbang',
    analogy: 'Komandan satpam & detektif yang berjaga 24 jam memantau CCTV digital agar data nasabah atau perusahaan tidak dicuri hacker.',
    dailyWork: 'Memeriksa log mencurigakan, menutup celah keamanan server, mengatur Firewall, dan merespons serangan siber.',
    keySkills: ['Firewall & IDS', 'Enkripsi', 'Analisis Trafik', 'Linux Security'],
    color: 'rose',
  },
  {
    title: 'Cloud & DevOps Engineer',
    badge: 'Pengelola Listrik & Pabrik Otomatis',
    analogy: 'Mengatur pasokan daya server raksasa di awan (AWS/GCP) serta membangun ban berjalan otomatis agar aplikasi baru bisa rilis tanpa downtime.',
    dailyWork: 'Mengelola container Docker/Kubernetes, otomatisasi deploy server, dan menjaga website tetap hidup meski pengunjung membludak.',
    keySkills: ['Linux CLI', 'Docker & Cloud', 'Automation Script', 'Monitoring'],
    color: 'emerald',
  },
  {
    title: 'System Administrator (SysAdmin)',
    badge: 'Dokter & Kepala Gedung Server',
    analogy: 'Memastikan seluruh AC, listrik, mesin, dan izin akses di gedung server perusahaan selalu sehat dan siap dipakai semua karyawan.',
    dailyWork: 'Mengatur akun pengguna, update sistem server Linux/Windows, backup data rutin agar aman bila ada musibah.',
    keySkills: ['Linux Server', 'Windows Server', 'Backup & Storage', 'Virtualisasi'],
    color: 'amber',
  },
  {
    title: 'IoT & Smart Infra Engineer',
    badge: 'Penghubung Benda Fisik ke Internet',
    analogy: 'Memasang sensor pintar pada lampu jalan, kebun hidroponik, atau pabrik agar alat-alat fisik bisa "melapor" lewat internet secara otomatis.',
    dailyWork: 'Menghubungkan mikrokontroler & sensor ke jaringan Wi-Fi/LoRa, mengirim data ke server cloud untuk ditampilkan di dashboard.',
    keySkills: ['Jaringan Nirkabel', 'Protokol MQTT', 'Dasar Hardware', 'Linux Embedded'],
    color: 'sky',
  },
  {
    title: 'IT Infrastructure / NOC Specialist',
    badge: 'Menara Pengawas Bandara Digital',
    analogy: 'Petugas ruang kendali lalu lintas udara (ATC) yang mengawasi layar radar besar untuk mendeteksi gangguan sinyal sebelum pengguna sadar.',
    dailyWork: 'Memantau kesehatan ratusan server dan jalur internet secara real-time, lalu cepat melakukan tindakan pemulihan bila ada gangguan.',
    keySkills: ['Network Monitoring', 'SLA & Incident', 'Analisis Paket', 'Komunikasi Tim'],
    color: 'violet',
  },
];

export interface GlossaryItem {
  term: string;
  category: 'Hardware' | 'Jaringan' | 'Keamanan' | 'Cloud & Server';
  analogy: string;
  definition: string;
  example: string;
}

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'CPU (Processor)',
    category: 'Hardware',
    analogy: 'Koki kepala di dapur restoran.',
    definition: 'Otak utama komputer yang menghitung dan menjalankan setiap perintah aplikasi.',
    example: 'CPU 8 Core berarti ada 8 koki yang bisa memasak tugas secara bersamaan.',
  },
  {
    term: 'RAM',
    category: 'Hardware',
    analogy: 'Meja racik sementara tempat menaruh bahan yang sedang dimasak.',
    definition: 'Memori super cepat sementara untuk aplikasi yang sedang aktif berjalan. Kosong lagi saat komputer mati.',
    example: 'RAM 16GB bikin kamu lancar buka browser banyak tab sambil ikut Zoom meeting.',
  },
  {
    term: 'IP Address',
    category: 'Jaringan',
    analogy: 'Alamat rumah tempat tinggalmu sekarang.',
    definition: 'Deretan angka unik (seperti 192.168.1.10) agar perangkat bisa saling menemukan dan berkirim data di jaringan.',
    example: 'Saat pindah Wi-Fi dari rumah ke kafe, alamat IP HP-mu ikut berganti.',
  },
  {
    term: 'MAC Address',
    category: 'Jaringan',
    analogy: 'NIK KTP fisik yang melekat sejak lahir dari pabrik.',
    definition: 'Identitas unik kartu jaringan perangkat yang permanen dan membedakan satu perangkat dengan perangkat lain.',
    example: 'Wi-Fi kampus bisa mengenali laptop spesifikmu lewat MAC Address-nya.',
  },
  {
    term: 'DNS (Domain Name System)',
    category: 'Jaringan',
    analogy: 'Buku kontak HP yang mengubah nama teman jadi nomor telepon.',
    definition: 'Sistem penerjemah nama website yang mudah diingat manusia (google.com) menjadi angka IP Address komputer.',
    example: 'Kamu ketik instagram.com, DNS menerjemahkannya ke alamat server Meta.',
  },
  {
    term: 'Router vs Switch',
    category: 'Jaringan',
    analogy: 'Switch = resepsionis satu gedung; Router = kantor pos antar kota & GPS.',
    definition: 'Switch menghubungkan perangkat dalam satu jaringan lokal (LAN); Router menghubungkan antar jaringan berbeda menuju internet.',
    example: 'Router menentukan jalur tercepat agar data dari laptopmu sampai ke server di Singapura.',
  },
  {
    term: 'Bandwidth vs Ping (Latency)',
    category: 'Jaringan',
    analogy: 'Bandwidth = lebar jalan tol; Ping = lama waktu mobil sampai tujuan.',
    definition: 'Bandwidth adalah kapasitas maksimal data per detik (Mbps); Ping adalah waktu respons bolak-balik paket (milidetik).',
    example: 'Nonton 4K butuh Bandwidth besar; main game online kompetitif butuh Ping kecil.',
  },
  {
    term: 'TCP vs UDP',
    category: 'Jaringan',
    analogy: 'TCP = kirim dokumen pakai resi & tanda tangan; UDP = teriak di stadion live.',
    definition: 'TCP menjamin semua paket data sampai lengkap berurutan; UDP mengirim secepat mungkin tanpa menunggu konfirmasi ulang.',
    example: 'Transfer M-Banking wajib pakai TCP; Call WhatsApp & game FPS pakai UDP.',
  },
  {
    term: 'Firewall',
    category: 'Keamanan',
    analogy: 'Satpam gerbang komplek dengan daftar tamu ketat.',
    definition: 'Sistem penyaring lalu lintas jaringan yang mengizinkan akses aman dan memblokir koneksi mencurigakan.',
    example: 'Memblokir pintu administrasi server (Port 22) dari orang asing di internet.',
  },
  {
    term: 'Enkripsi (HTTPS)',
    category: 'Keamanan',
    analogy: 'Memasukkan surat rahasia ke brankas ber-sandi sebelum dikirim lewat kurir.',
    definition: 'Mengubah data asli menjadi kode acak agar hanya pengirim dan penerima sah yang dapat membacanya.',
    example: 'Saat login di Wi-Fi kafe lewat HTTPS, penyadap hanya melihat teks acak.',
  },
  {
    term: 'Linux & CLI (Terminal)',
    category: 'Cloud & Server',
    analogy: 'Kokpit pesawat dengan tombol presisi untuk mengendalikan mesin langsung.',
    definition: 'Sistem operasi andalan server dunia yang paling stabil, dikendalikan lewat perintah teks (Command Line Interface).',
    example: 'Mengetik `ping google.com` di terminal untuk mengecek koneksi dalam 1 detik.',
  },
  {
    term: 'Docker / Container',
    category: 'Cloud & Server',
    analogy: 'Kontainer kargo pelabuhan berstandar seragam.',
    definition: 'Membungkus aplikasi beserta semua kebutuhannya dalam satu paket agar bisa berjalan konsisten di laptop maupun server Cloud manapun.',
    example: 'Menghindari drama klasik IT: "Tapi di laptopku jalan kok, kenapa di server error?"',
  },
];

export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    label: string;
    trait: 'network' | 'security' | 'cloud' | 'curious';
  }[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Kalau Wi-Fi rumah tiba-tiba lemot padahal kuota masih banyak, reaksi pertamamu biasanya...',
    options: [
      { label: 'Penasaran cek router, siapa yang pakai, atau coba pindah posisi/kabel.', trait: 'network' },
      { label: 'Curiga jangan-jangan ada tetangga numpang atau ada yang aneh di jaringan.', trait: 'security' },
      { label: 'Pengin punya alat/aplikasi yang otomatis ngasih tahu kenapa dan langsung benerin.', trait: 'cloud' },
      { label: 'Nggak ngerti teknisnya, tapi pengin banget tahu "sebenernya di dalam sana terjadi apa sih?"', trait: 'curious' },
    ],
  },
  {
    id: 2,
    question: 'Di sebuah acara kampus atau proyek kelompok besar, peran mana yang paling bikin kamu betah?',
    options: [
      { label: 'Mengatur jalur komunikasi, koordinasi HT/walkie-talkie, dan alur tamu biar nggak macet.', trait: 'network' },
      { label: 'Jadi tim keamanan & pemeriksa izin masuk supaya acara aman dari penyusup.', trait: 'security' },
      { label: 'Mengurus perlengkapan logistik di belakang layar, listrik, sound system agar acara jalan mulus.', trait: 'cloud' },
      { label: 'Ikut bantu di mana saja sambil belajar cara kerja alat-alat baru yang keren.', trait: 'curious' },
    ],
  },
  {
    id: 3,
    question: 'Masalah seperti apa yang paling memuaskan waktu berhasil kamu pecahkan?',
    options: [
      { label: 'Menghubungkan dua hal yang awalnya terputus sampai akhirnya nyambung dan lancar.', trait: 'network' },
      { label: 'Menemukan celah atau teka-teki tersembunyi dan menutupnya rapat-rapat.', trait: 'security' },
      { label: 'Merapikan proses yang ribet dan manual menjadi otomatis sekali klik.', trait: 'cloud' },
      { label: 'Membongkar atau merakit sesuatu dari nol lalu melihatnya hidup pertama kali.', trait: 'curious' },
    ],
  },
  {
    id: 4,
    question: 'Saat melihat orang mengetik perintah di layar hitam Terminal seperti di film hacker, perasaanmu...',
    options: [
      { label: 'Keren! Jadi pengin tahu perintah apa yang bisa ngecek arah rute internet.', trait: 'network' },
      { label: 'Tertarik banget belajar gimana cara melindungi sistem dari serangan nyata.', trait: 'security' },
      { label: 'Kebayang asyiknya ngendaliin puluhan komputer server dari jarak jauh pakai teks!', trait: 'cloud' },
      { label: 'Jujur agak minder dikit, tapi kalau dijelaskan pelan-pelan pakai analogi kayaknya seru!', trait: 'curious' },
    ],
  },
  {
    id: 5,
    question: 'Lima tahun lagi, suasana kerja impianmu di dunia teknologi itu seperti apa?',
    options: [
      { label: 'Merancang jaringan internet cepat untuk kantor, bandara, atau kota pintar.', trait: 'network' },
      { label: 'Menjadi penjaga keamanan data bank, startup, atau lembaga penting.', trait: 'security' },
      { label: 'Mengelola server raksasa di Cloud supaya jutaan user bisa pakai aplikasi tanpa error.', trait: 'cloud' },
      { label: 'Yang penting punya skill praktik kuat yang bikin aku nggak tergantikan dan terus berkembang.', trait: 'curious' },
    ],
  },
];

export interface QuizProfile {
  key: 'network' | 'security' | 'cloud' | 'curious';
  title: string;
  subtitle: string;
  description: string;
  analogy: string;
  recommendedLab: string;
  starterTips: string[];
}

export const QUIZ_PROFILES: Record<'network' | 'security' | 'cloud' | 'curious', QuizProfile> = {
  network: {
    key: 'network',
    title: 'Calon Arsitek Jalan Tol Digital (Network Specialist)',
    subtitle: 'Cocok banget di TRKJ!',
    description:
      'Kamu punya insting menghubungkan dan melancarkan alur! Di TRKJ nanti kamu bakal paling menikmati mata kuliah Jaringan Komputer, Routing & Switching, hingga merancang arsitektur internet perusahaan.',
    analogy: 'Kamu ibarat perancang sistem jalan tol & lampu lalu lintas pintar supaya kota nggak pernah macet.',
    recommendedLab: 'Coba lagi Lab 2 (Jaringan & Router) dan Lab 3 (TCP vs UDP)!',
    starterTips: [
      'Mulai biasakan lihat cara kerja Wi-Fi di rumah: bedakan nama Wi-Fi, IP lokal, dan router.',
      'Tidak perlu hafal angka IP sekarang—cukup pahami analogi alamat rumah & buku kontak DNS.',
      'Nanti di kuliah, game favoritmu adalah simulator jaringan seperti Cisco Packet Tracer!',
    ],
  },
  security: {
    key: 'security',
    title: 'Calon Penjaga Gerbang Siber (Cyber Guardian)',
    subtitle: 'TRKJ adalah pintu masuk paling pas!',
    description:
      'Kamu peka terhadap risiko dan suka memikirkan "bagaimana cara mencegah masalah sebelum terjadi". Banyak praktisi Cybersecurity berawal dari TRKJ karena wajib paham cara kerja jaringan dan server dulu sebelum bisa mengamankannya!',
    analogy: 'Kamu ibarat kepala satpam & detektif kota yang memastikan semua brankas terkunci dan penyusup dicegat di gerbang.',
    recommendedLab: 'Jangan lewatkan Lab 4 (Pos Jaga Firewall & Enkripsi HTTPS)!',
    starterTips: [
      'Mulai kebiasaan keamanan dasar: aktifkan 2FA dan perhatikan gembok HTTPS sebelum login.',
      'Pahami konsep dasar jaringan dulu (IP & Port)—karena keamanan siber berdiri di atas jaringan.',
      'Siap-siap ketagihan main tantangan Capture The Flag (CTF) di kampus!',
    ],
  },
  cloud: {
    key: 'cloud',
    title: 'Calon Pengendali Server & Cloud (Cloud/DevOps Builder)',
    subtitle: 'DNA rekayasa sistem kamu kuat banget!',
    description:
      'Kamu suka melihat sistem berjalan rapi, otomatis, dan tahan banting meski dipakai banyak orang sekaligus. Di TRKJ kamu bakal senang ngulik Linux Server, Docker, hingga Cloud Computing.',
    analogy: 'Kamu ibarat manajer pembangkit listrik & gedung pusat kota yang membuat semuanya jalan otomatis 24 jam.',
    recommendedLab: 'Coba eksplorasi Lab 1 (Hardware/RAM) dan Lab 5 (Terminal Linux & Cloud)!',
    starterTips: [
      'Coba kenal-kenalan santai sama Linux (Ubuntu) lewat tutorial pemula—nggak seseram kelihatannya!',
      'Biasakan berpikir "kalau kerjaan ini diulang 100 kali, bisa diotomatisasi nggak ya?"',
      'Pelajari cara kerja CPU, RAM, dan penyimpanan karena server butuh efisiensi maksimal.',
    ],
  },
  curious: {
    key: 'curious',
    title: 'Penjelajah Pemula yang Siap Berkembang (Curious Starter)',
    subtitle: 'Tenang, semua ahli juga mulai dari posisi kamu!',
    description:
      'Rasa penasaran dan sikap terbuka untuk belajar pelan-pelan justru modal terbaik masuk TRKJ! Jurusan vokasi/terapan dirancang membimbing dari nol lewat praktik lab langsung, bukan cuma hafalan buku tebal.',
    analogy: 'Kamu ibarat penjelajah kota yang mulai menyalakan satu per satu saklar lampu hingga paham isi seluruh kota.',
    recommendedLab: 'Coba sentuh semua 5 Lab Interaktif di atas sampai progress bar kamu mencapai 5/5!',
    starterTips: [
      'Jangan takut istilah bahasa Inggris seperti IP, DNS, Server, atau CLI—di balik itu konsepnya sesederhana kehidupan sehari-hari.',
      'Mulai dari membaca halaman ini dan mencoba-coba semua simulatornya sampai klik di kepala.',
      'Saat masuk kuliah nanti, jangan malu bertanya saat praktikum lab—semua temanmu juga sama-sama belajar dari dasar.',
    ],
  },
};
