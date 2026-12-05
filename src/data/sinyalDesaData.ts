export interface PackageTier {
  id: 'hemat' | 'keluarga' | 'usaha';
  name: string;
  priceDisplay: string;
  pricePerMonthLabel: string;
  deviceSummary: string;
  everydayDescription: string;
  highlights: string[];
  featured?: boolean;
  featuredLabel?: string;
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  iconName: 'wallet' | 'signal' | 'wrench' | 'shield';
}

export interface HowItWorksStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_ADMIN_NUMBER = '6281328711835';
export const WHATSAPP_DISPLAY_NUMBER = '+62 813-2871-1835';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_keluarga_desa_faceless_1796462383871.jpg';

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'harga-merakyat',
    title: 'Harga Merakyat',
    description:
      'Mulai Rp 99 ribu sebulan untuk sekeluarga. Jauh lebih hemat daripada terus membeli kuota HP yang cepat habis.',
    iconName: 'wallet',
  },
  {
    id: 'sinyal-kuat',
    title: 'Sinyal Kuat Sampai Pelosok',
    description:
      'Menjangkau rumah di pedesaan, kebun, dan daerah terpencil yang belum dilalui kabel internet biasa.',
    iconName: 'signal',
  },
  {
    id: 'pasang-mudah',
    title: 'Pemasangan Mudah & Dibantu Teknisi',
    description:
      'Anda tidak perlu repot pasang sendiri. Petugas kami datang langsung ke rumah sampai semua HP tersambung.',
    iconName: 'wrench',
  },
  {
    id: 'tanpa-biaya-tersembunyi',
    title: 'Tanpa Biaya Tersembunyi',
    description:
      'Tagihan bulanan selalu jelas dan tetap sama. Tidak ada potongan mendadak atau biaya tambahan yang membingungkan.',
    iconName: 'shield',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    stepNumber: 'Langkah 1',
    title: 'Klik tombol pesan & isi lokasi Anda',
    description:
      'Tekan tombol "Pesan Internetmu Sekarang!" lalu tuliskan nama, nomor WhatsApp, dan alamat desa Anda pada formulir singkat.',
  },
  {
    stepNumber: 'Langkah 2',
    title: 'Tim kami cek sinyal & pasang di rumah',
    description:
      'Petugas kami menghubungi Anda lewat WhatsApp, memeriksa sinyal di sekitar rumah, lalu datang memasang alatnya sampai beres.',
  },
  {
    stepNumber: 'Langkah 3',
    title: 'Langsung bisa internetan sepuasnya!',
    description:
      'Begitu alat menyala, seluruh HP di rumah langsung terhubung. Siap untuk WhatsApp, video call keluarga, dan nonton tanpa putus.',
  },
];

export const PACKAGE_TIERS: PackageTier[] = [
  {
    id: 'hemat',
    name: 'Paket Hemat Rumah',
    priceDisplay: 'Rp 99.000',
    pricePerMonthLabel: 'per bulan',
    deviceSummary: 'Untuk 1–3 HP di rumah',
    everydayDescription:
      'Lancar untuk berkirim pesan WhatsApp, telepon suara keluarga, membaca berita, dan membantu tugas sekolah anak.',
    highlights: [
      'Nyaman dipakai 1 sampai 3 HP bersamaan',
      'Pakai sepuasnya tanpa takut kuota habis',
      'Harga tetap sama setiap bulan',
    ],
  },
  {
    id: 'keluarga',
    name: 'Paket Keluarga Ramai',
    priceDisplay: 'Rp 149.000',
    pricePerMonthLabel: 'per bulan',
    deviceSummary: 'Untuk 4–7 HP sekeluarga',
    everydayDescription:
      'Lancar untuk video call jernih dengan anak di perantauan, nonton YouTube tanpa putus, dan sekolah online bersamaan.',
    highlights: [
      'Nyaman dipakai 4 sampai 7 HP sekaligus',
      'Nonton video dan video call lancar tanpa macet',
      'Sudah termasuk bantuan pengecekan ke rumah',
    ],
    featured: true,
    featuredLabel: 'Paling Banyak Dipilih Warga',
  },
  {
    id: 'usaha',
    name: 'Paket Usaha & Warung',
    priceDisplay: 'Rp 219.000',
    pricePerMonthLabel: 'per bulan',
    deviceSummary: 'Untuk 8+ HP & tempat usaha',
    everydayDescription:
      'Sangat lancar untuk ramai-ramai di warung kopi, toko desa, jualan online dari rumah, atau kumpul keluarga besar.',
    highlights: [
      'Bisa dipakai 8 HP atau lebih secara bersamaan',
      'Cocok untuk jualan online & tarik pelanggan warung',
      'Prioritas bantuan cepat jika ada kendala',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'jauh-dari-kota',
    question: 'Apakah rumah saya yang jauh dari kota bisa pasang?',
    answer:
      'Bisa! SinyalDesa memang dibuat khusus untuk menjangkau kampung, perkebunan, dan daerah pelosok yang belum terjangkau kabel internet biasa. Setelah Anda mengisi formulir, petugas kami akan mengecek kondisi sinyal di sekitar rumah Anda terlebih dahulu tanpa dipungut biaya.',
  },
  {
    id: 'cara-bayar',
    question: 'Bagaimana cara bayarnya?',
    answer:
      'Cara bayarnya sangat mudah. Anda bisa membayar lewat transfer bank, dompet digital di HP, atau titip bayar di agen pembayaran terdekat di desa dan minimarket. Tagihan hanya dibayar satu kali setiap bulan dengan nominal yang selalu sama.',
  },
  {
    id: 'saat-hujan',
    question: 'Kalau hujan apakah sinyalnya hilang?',
    answer:
      'Alat penerima sinyal di rumah Anda dipasang dengan pelindung khusus yang tahan panas dan hujan. Saat hujan biasa, WhatsApp, telepon, dan nonton YouTube tetap bisa berjalan normal. Hanya ketika badai petir yang sangat besar saja sinyal bisa sedikit melambat sebentar dan segera normal kembali.',
  },
  {
    id: 'beli-kuota-lagi',
    question: 'Apakah harus beli kuota lagi setiap minggu?',
    answer:
      'Tidak perlu sama sekali! Begitu internet SinyalDesa terpasang di rumah, seluruh keluarga bisa internetan sepuasnya tanpa perlu membeli paket kuota tambahan setiap minggu.',
  },
  {
    id: 'gaptek-pemasangan',
    question: 'Kalau saya tidak paham cara menyambungkan ke HP bagaimana?',
    answer:
      'Anda tidak perlu bingung. Petugas kami akan datang langsung ke rumah, memasang alatnya sampai rapi, dan membantu menyambungkan langsung ke HP Anda serta anggota keluarga lainnya sebelum pulang.',
  },
];
