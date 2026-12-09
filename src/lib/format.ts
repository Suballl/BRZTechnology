// Alat bantu untuk menampilkan angka dan tanggal dalam format Indonesia.

// 2500000 -> "Rp2.500.000"
export function formatRupiah(angka: number): string {
  return 'Rp' + new Intl.NumberFormat('id-ID').format(angka);
}

// "2026-12-15" -> "15 Desember 2026"
export function formatTanggal(iso: string | null): string {
  if (!iso) return 'segera';
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso + 'T00:00:00Z'));
}
