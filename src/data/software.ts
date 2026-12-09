// Data halaman Pembuatan Software.
// CATATAN: daftar CONTOH_KEBUTUHAN masih USULAN dari CLAUDE.md, wajib dicek pemilik sebelum online.
import { linkWhatsApp } from './kontak';

export const SASARAN = [
  {
    judul: 'UMKM',
    isi: 'Toko dan usaha kecil yang ingin pencatatan lebih rapi.',
    ikon: '<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M3 9h18"/><path d="M9 20v-6h6v6"/>',
  },
  {
    judul: 'Sekolah',
    isi: 'Pengelolaan data siswa, nilai, dan administrasi.',
    ikon: '<path d="M2 9l10-5 10 5-10 5-10-5z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
  },
  {
    judul: 'Instansi',
    isi: 'Sistem pendataan dan layanan internal.',
    ikon: '<path d="M3 21h18"/><path d="M5 21V10M9.5 21V10M14.5 21V10M19 21V10"/><path d="M2 10l10-6 10 6z"/>',
  },
  {
    judul: 'Perusahaan',
    isi: 'Aplikasi yang disesuaikan dengan alur kerja tim.',
    ikon: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/><path d="M10 21v-3h4v3"/>',
  },
];

export const CONTOH_KEBUTUHAN = [
  {
    judul: 'Website Profil',
    isi: 'Website untuk memperkenalkan usaha, sekolah, atau instansi Anda.',
    ikon: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M6.5 6.5h.01M9 6.5h.01"/>',
  },
  {
    judul: 'Aplikasi Kasir',
    isi: 'Mencatat penjualan dan transaksi harian.',
    ikon: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01"/>',
  },
  {
    judul: 'Sistem Stok',
    isi: 'Memantau barang masuk, barang keluar, dan sisa stok.',
    ikon: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
  },
  {
    judul: 'Sistem Informasi Sekolah',
    isi: 'Mengelola data siswa, guru, dan nilai.',
    ikon: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19a2 2 0 0 1 2-2h13"/><path d="M9 7h6M9 11h4"/>',
  },
];

export const ALUR_SOFTWARE = [
  { judul: 'Konsultasi', isi: 'Ceritakan kebutuhan Anda lewat WhatsApp.' },
  { judul: 'Penawaran', isi: 'Rincian pekerjaan dan biaya untuk Anda pertimbangkan.' },
  { judul: 'Pengerjaan', isi: 'Software dibuat sesuai kesepakatan.' },
  { judul: 'Uji coba', isi: 'Anda mencoba software dan memberi masukan.' },
  { judul: 'Serah terima', isi: 'Software diserahkan dan siap dipakai.' },
];

export const INFO_SAAT_KONSULTASI = [
  'Jenis usaha atau instansi',
  'Masalah yang ingin diselesaikan',
  'Fitur yang dibutuhkan',
  'Perkiraan waktu dan anggaran',
];

export const PESAN_SOFTWARE = 'Halo BRZTechnology, saya ingin konsultasi pembuatan software. Kebutuhan saya: ';

export function linkTanyaSoftware(kebutuhan: string): string {
  return linkWhatsApp(`Halo BRZTechnology, saya ingin konsultasi pembuatan ${kebutuhan}.`);
}

// Portfolio. Hanya isi dengan karya asli (desain oleh Yoristian Erdi Saputra / BRZTechnology).
// Semua gambar persegi (swaporia.webp 620x620, lainnya 1080x1080). Gambar pertama dipakai sebagai sampul.
// Keterangan disusun dari isi gambar; pemilik boleh memperbaikinya.
export interface GambarPortfolio {
  src: string;
  alt: string;
}

export interface KaryaPortfolio {
  judul: string;
  jenis: string; // contoh: 'Website', 'Aplikasi Mobile'
  keterangan: string;
  gambar: GambarPortfolio[]; // boleh kosong jika belum ada gambar
  link?: string; // tautan ke Behance / demo
}

// Jumlah karya per halaman portfolio. Tombol halaman muncul otomatis
// jika jumlah karya lebih dari angka ini.
export const PORTFOLIO_PER_HALAMAN = 6;

export const PORTFOLIO: KaryaPortfolio[] = [
  {
    judul: 'Candidax',
    jenis: 'Website',
    keterangan: 'Website profil perusahaan layanan pengembangan SDM: rekrutmen, mentoring, dan konsultasi karier.',
    gambar: [
      { src: '/foto/portfolio/candidax-1.webp', alt: 'Halaman utama website Candidax' },
      { src: '/foto/portfolio/candidax-2.webp', alt: 'Bagian testimoni, kontak, dan formulir kemitraan website Candidax' },
    ],
    link: 'https://www.behance.net/gallery/223563983/Candidax-Career-Consultant-Website',
  },
  {
    judul: 'Travellove',
    jenis: 'Website',
    keterangan: 'Website pemesanan perjalanan wisata ke berbagai destinasi di Indonesia.',
    gambar: [{ src: '/foto/portfolio/travellove.jpg', alt: 'Halaman utama website Travellove' }],
    link: 'https://www.behance.net/gallery/223536975/Travellove-Your-Travel-Solution-Website-UI-Design-',
  },
  {
    judul: "Ta'alum",
    jenis: 'Aplikasi Mobile',
    keterangan: 'Aplikasi belajar online dengan kursus, mentor, dan pemantauan progres belajar.',
    gambar: [
      { src: '/foto/portfolio/taalum-1.jpg', alt: "Tiga layar aplikasi Ta'alum: beranda, kursus, dan profil mentor" },
      { src: '/foto/portfolio/taalum-2.jpg', alt: "Aplikasi Ta'alum di layar HP" },
    ],
    link: 'https://www.behance.net/gallery/223562999/Taalum-Course-App-UI-Kit-',
  },
  {
    judul: 'Gawebroo',
    jenis: 'Aplikasi Mobile',
    keterangan: 'Aplikasi untuk mencari lowongan dan melamar pekerjaan langsung dari HP.',
    gambar: [
      { src: '/foto/portfolio/pencari-kerja-1.jpg', alt: 'Layar detail lowongan, formulir lamaran, dan konfirmasi lamaran terkirim' },
      { src: '/foto/portfolio/pencari-kerja-2.jpg', alt: 'Kumpulan layar aplikasi Gawebroo' },
    ],
    link: 'https://www.behance.net/gallery/223541357/Gawebroo-Job-Finder-App-UI-',
  },
  {
    judul: 'NFT Marketplace',
    jenis: 'Website',
    keterangan: 'Website marketplace untuk menjelajah dan mengoleksi karya digital NFT.',
    gambar: [{ src: '/foto/portfolio/nft.jpg', alt: 'Halaman utama website NFT Marketplace' }],
    link: 'https://www.behance.net/gallery/223538157/NFTs-NFT-Landing-Page-UI-',
  },
  {
    judul: 'Swaporia',
    jenis: 'Aplikasi Mobile',
    keterangan: 'Desain aplikasi untuk bertukar pakaian (fashion swap).',
    gambar: [{ src: '/foto/portfolio/swaporia.webp', alt: 'Dua layar aplikasi Swaporia di HP: halaman pembuka dan detail barang' }],
    link: 'https://www.behance.net/gallery/240541935/Swaporia-App-Fashion-Swap',
  },
];
