// Membaca data unit dari laptop.json dan menyiapkan link WhatsApp per unit.
// Data unit diubah di laptop.json, bukan di sini.
import data from './laptop.json';
import { linkWhatsApp } from './kontak';
import { formatRupiah, formatTanggal } from '../lib/format';

export type StatusUnit = 'tersedia' | 'disewa' | 'terjual';

export interface Laptop {
  id: string;
  nama: string;
  foto: string[]; // foto pertama = sampul; lebih dari satu tampil sebagai slide
  prosesor: string;
  ram: string;
  penyimpanan: string;
  layar: string;
  fitur?: string[]; // fitur tambahan, mis. keyboard backlight, fingerprint
  kondisi: string;
  minus: string;
  hargaJual: number;
  status: StatusUnit;
  tanggalTersedia: string | null; // diisi jika status "disewa", format: 2026-12-31
  bisaDisewa: boolean; // false = unit tidak muncul di katalog Sewa
  bisaDibeli: boolean; // false = unit tidak muncul di katalog Beli
  contoh: boolean; // true = data contoh, tampil label "Contoh"
}

export const LAPTOP = data as Laptop[];

// Unit terjual tidak tampil di mana pun. Yang tersedia tampil lebih dulu.
const urutkan = (daftar: Laptop[]) =>
  daftar.sort((a, b) => Number(a.status === 'disewa') - Number(b.status === 'disewa'));

export const UNIT_SEWA = urutkan(LAPTOP.filter((u) => u.status !== 'terjual' && u.bisaDisewa));
export const UNIT_BELI = urutkan(LAPTOP.filter((u) => u.status !== 'terjual' && u.bisaDibeli));

export function linkSewaUnit(unit: Laptop): string {
  if (unit.status === 'disewa') {
    return linkWhatsApp(
      `Halo BRZTechnology, saya ingin sewa laptop ${unit.nama} mulai ${formatTanggal(unit.tanggalTersedia)}.`,
    );
  }
  return linkWhatsApp(`Halo BRZTechnology, saya ingin sewa laptop ${unit.nama}.`);
}

export function linkBeliUnit(unit: Laptop): string {
  return linkWhatsApp(
    `Halo BRZTechnology, saya ingin beli laptop ${unit.nama} (${formatRupiah(unit.hargaJual)}).`,
  );
}
