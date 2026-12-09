// Data sewa: tarif dan langkah cara sewa.
import { linkWhatsApp } from './kontak';

export const TARIF = [
  { paket: 'Harian', harga: 130000, satuan: 'hari' },
  { paket: 'Mingguan', harga: 890000, satuan: 'minggu' },
  { paket: 'Bulanan', harga: 2300000, satuan: 'bulan' },
];

export const CARA_SEWA = [
  { judul: 'Pilih paket', isi: 'Harian, mingguan, atau bulanan.' },
  { judul: 'Chat WhatsApp', isi: 'Sebutkan paket, tanggal sewa, dan alamat pengantaran.' },
  { judul: 'Unit diantar atau diambil', isi: 'Antar gratis hingga 7 km.' },
  { judul: 'Jaminkan 2 dokumen', isi: '2 dari 4 dokumen: KTP, SIM, NPWP, atau Paspor.' },
  { judul: 'Tanda tangan perjanjian', isi: 'Surat perjanjian sewa ditandatangani bersama.' },
  { judul: 'Pembayaran', isi: 'Bayar sesuai paket yang dipilih.' },
];

export const DOKUMEN_JAMINAN = ['KTP', 'SIM', 'NPWP', 'Paspor'];
export const JUMLAH_DOKUMEN_WAJIB = 2;
export const DENDA_PER_JAM = 10000;

export const ANTAR_JEMPUT = [
  { judul: 'Hingga 7 km', isi: 'Gratis antar jemput.' },
  { judul: 'Di atas 7 km', isi: 'Ongkir mengikuti tarif Grab.' },
  {
    judul: 'Sewa banyak unit, lebih dari 2 hari',
    isi: 'Ongkir bisa didiskon atau digratiskan. Konfirmasi lewat WhatsApp.',
  },
];

export function linkSewaPaket(paket: string): string {
  return linkWhatsApp(`Halo BRZTechnology, saya ingin sewa laptop paket ${paket}.`);
}
