// Data identitas dan kontak usaha.
// Ubah di sini saja, semua halaman ikut berubah.

export const KONTAK = {
  nama: 'BRZTechnology',
  lokasi: 'Tangerang',
  waTampil: '0882-1230-6330', // nomor yang ditampilkan ke pengunjung
  waNomor: '6288212306330', // format internasional untuk link wa.me (tanpa 0 di depan)
  jamOperasional: 'Senin–Minggu, 08.00–23.00 WIB',
  alamat: '', // MENYUSUL. Isi alamat lengkap di sini, nanti otomatis tampil di halaman Kontak.
  linkPeta: '', // MENYUSUL. Isi link Google Maps di sini.
};

export const PESAN_AWAL = 'Halo BRZTechnology, saya ingin bertanya tentang sewa laptop.';

// Membuat link WhatsApp lengkap dengan pesan awal.
export function linkWhatsApp(pesan: string = PESAN_AWAL): string {
  return `https://wa.me/${KONTAK.waNomor}?text=${encodeURIComponent(pesan)}`;
}
