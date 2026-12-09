// Daftar layanan servis.
// CATATAN: daftar ini masih USULAN dari CLAUDE.md, wajib dicek pemilik sebelum online.
import { linkWhatsApp } from './kontak';

export interface LayananServis {
  judul: string;
  isi: string;
  ikon: string; // isi <svg> garis 24x24
}

export const SERVIS_SOFTWARE: LayananServis[] = [
  {
    judul: 'Instal Ulang',
    isi: 'Instal ulang sistem operasi untuk laptop yang bermasalah atau ingin kembali bersih.',
    ikon: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  },
  {
    judul: 'Instal Aplikasi',
    isi: 'Pemasangan aplikasi yang Anda butuhkan untuk kerja atau belajar.',
    ikon: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><path d="M16.5 13v7M13 16.5h7"/>',
  },
  {
    judul: 'Pembersihan Virus',
    isi: 'Membersihkan virus dan program pengganggu dari laptop.',
    ikon: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>',
  },
  {
    judul: 'Sistem Lambat atau Error',
    isi: 'Untuk laptop yang lemot, sering hang, atau muncul pesan error.',
    ikon: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-5"/>',
  },
];

export const SERVIS_HARDWARE: LayananServis[] = [
  {
    judul: 'Ganti LCD',
    isi: 'Untuk layar pecah, bergaris, atau tidak menyala.',
    ikon: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  },
  {
    judul: 'Ganti Keyboard',
    isi: 'Untuk tombol yang rusak, macet, atau tidak berfungsi.',
    ikon: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  },
  {
    judul: 'Ganti Baterai',
    isi: 'Untuk baterai yang cepat habis atau tidak mau mengisi.',
    ikon: '<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',
  },
  {
    judul: 'Upgrade RAM / SSD',
    isi: 'Menambah RAM atau mengganti ke SSD agar laptop lebih cepat.',
    ikon: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  },
  {
    judul: 'Perbaikan Mati Total',
    isi: 'Untuk laptop yang tidak mau menyala sama sekali.',
    ikon: '<path d="M12 3v9"/><path d="M6.3 7.5a8 8 0 1 0 11.4 0"/>',
  },
  {
    judul: 'Cleaning & Ganti Thermal Paste',
    isi: 'Membersihkan debu dan mengganti thermal paste agar laptop tidak cepat panas.',
    ikon: '<path d="M3 8h10a3 3 0 1 0-3-3"/><path d="M3 12h15a3 3 0 1 1-3 3"/><path d="M3 16h6"/>',
  },
];

export const INFO_SAAT_CHAT = [
  'Merek dan tipe laptop',
  'Keluhan yang dialami',
  'Sejak kapan masalahnya muncul',
  'Foto atau video keluhan, jika ada',
];

export const PESAN_SERVIS = 'Halo BRZTechnology, saya ingin servis laptop. Keluhannya: ';

export function linkTanyaServis(layanan: string): string {
  return linkWhatsApp(`Halo BRZTechnology, saya ingin tanya harga servis: ${layanan}.`);
}
