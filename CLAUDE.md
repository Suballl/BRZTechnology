# CLAUDE.md - Website BRZTechnology

Acuan proyek. Ikuti isi file ini. Jika ada yang tidak jelas atau belum tercantum, tanyakan dulu.

## Instruksi untuk Claude
- Buat website statis dengan Astro dan Tailwind CSS, tanpa backend dan tanpa database untuk saat ini.
- Bahasa Indonesia, utamakan tampilan HP.
- Kerjakan bertahap, satu halaman per langkah, lalu tunggu saya cek.
- Jelaskan dengan bahasa sederhana karena saya masih belajar.
- Setelah tiap langkah, pastikan `npm run build` berhasil, beri tahu cara melihat hasilnya, lalu sarankan commit Git.
- Data bertanda CONTOH harus diberi label "Contoh" di tampilan.
- Simpan data unit di `src/data/laptop.json`, terpisah dari tampilan, agar mudah dipindah ke database nanti.
- Jangan mengarang testimoni, jumlah pelanggan, garansi, atau portfolio. Kosongkan sampai saya isi.

## Identitas
- Nama: BRZTechnology
- Lokasi: Tangerang
- WhatsApp: 088212306330 (link: https://wa.me/6288212306330)
- Jam operasional: Senin-Minggu, 08.00-23.00 WIB
- Warna: biru dan oren diambil dari logo. Kode lengkap ada di bagian Arah UI dan `src/styles/global.css`.
- Logo: `public/logo.png`

## Tech stack
- Astro (komponen untuk header, footer, kartu laptop)
- Tailwind CSS (warna brand diatur di satu tempat)
- Pemesanan lewat link WhatsApp
- Kode disimpan di GitHub
- Hosting: Vercel. Website usaha memerlukan paket Pro, bukan Hobby.

## Rencana pengembangan (jangan dikerjakan sekarang)
- Tahap 2: Supabase untuk data unit, halaman admin dengan login, ubah status dari HP.
- Jangan menyimpan dokumen identitas penyewa sebelum pengamanan akses disiapkan.

## Arah UI
- Kesan: bersih, terpercaya, cepat dipesan.
- Gaya mengikuti contoh desain dari pemilik: header putih bergaris bawah tipis, menu aktif oren bergaris bawah, tombol WhatsApp biru logo di header.
- Hero berlatar putih kertas, label kecil berbentuk pil oren muda, judul besar biru tinta.
- Kartu putih dengan sudut membulat, garis tipis, bayangan sangat halus. Harga ditulis dengan font monospace.
- Footer biru tinta, judul kolom oren.

**Palet warna** (nama kelas Tailwind dalam kurung):
| Peran | Kode | Dipakai untuk |
|---|---|---|
| Biru tinta (`dongker`) | #0E1E36 | Judul, teks penting, footer |
| Biru logo (`biru`) | #1D4370 | Tombol WA header, link, ikon |
| Oren logo (`oren`) | #F28A27 | Hanya tombol utama dan label penting, dengan teks biru tinta |
| Oren tua (`oren-tua`) | #D97316 | Oren saat tombol disentuh |
| Oren muda (`oren-muda`) | #FEF1E4 | Latar label kecil |
| Oren teks (`oren-teks`) | #A44F08 | Tulisan oren di atas latar terang |
| Putih kertas (`kertas`) | #F7F6F3 | Latar bagian yang berselang-seling dengan putih |
| Garis (`garis`) | #E7E4DE | Garis tepi kartu dan pemisah |
| Teks isi (`teks`) | #4A4F57 | Paragraf biasa |
| Status: tersedia / disewa / terjual | #1F7A4D / #B45309 / #6B7280 | Label status di katalog |

**Aturan warna:** tanpa gradasi (kecuali logo), tanpa ungu, neon, atau efek cahaya. Satu bagian halaman cukup satu tombol oren. Hijau WhatsApp hanya untuk tombol melayang.
- Font: Plus Jakarta Sans.
- Tombol WhatsApp melayang di kanan bawah.
- Tanpa animasi berlebihan, slider otomatis, atau foto stok.

## Layanan (urutan prioritas)
1. Sewa laptop (paling ditonjolkan)
2. Jual beli laptop
3. Servis laptop (software dan hardware)
4. Pembuatan software untuk UMKM, sekolah, instansi, dan perusahaan

## Halaman
1. Beranda
2. Katalog Laptop (sewa dan beli)
3. Syarat dan Cara Sewa
4. Servis
5. Pembuatan Software
6. Tentang dan Kontak

## Beranda
- Headline: Sewa Laptop Fleksibel, Amanah dan Terpercaya
- Subheadline: Untuk kuliah, sekolah, kantor, hingga interview kerja. Bisa diantar ke tempat Anda.
- Urutan: hero, tarif, unit tersedia, cocok untuk (mahasiswa dan siswa, kantor, pencari kerja), cara sewa, layanan lain, kontak.

## Sewa
Tarif sama untuk semua unit. Semua unit sudah SSD dengan RAM minimal 4GB.

| Paket | Harga |
|---|---|
| Harian | Rp130.000 |
| Mingguan | Rp890.000 |
| Bulanan | Rp2.300.000 |

**Syarat**
- Jaminan wajib 2 dari 4 dokumen: KTP, SIM, NPWP, Paspor.
- Menandatangani surat perjanjian sewa.
- Denda keterlambatan Rp10.000 per jam.
- Kerusakan diganti sesuai tingkat kerusakan. Kehilangan diganti sesuai harga laptop yang berlaku saat itu.

**Antar jemput**
- Gratis hingga 7 km.
- Di atas 7 km, ongkir mengikuti tarif Grab.
- Sewa banyak unit lebih dari 2 hari: ongkir bisa didiskon atau digratiskan (konfirmasi via WhatsApp).

**Cara sewa:** pilih paket, chat WhatsApp, unit diantar atau diambil, jaminkan 2 dokumen, tanda tangan perjanjian, pembayaran.

Website tidak menyediakan unggah dokumen identitas.

## Stok dan katalog
Satu stok dipakai untuk sewa dan jual.

| Status | Tombol Sewa | Tombol Beli |
|---|---|---|
| tersedia | aktif | aktif |
| disewa | tampilkan tanggal tersedia lagi | bisa dipesan |
| terjual | disembunyikan | disembunyikan |

Isi tiap unit: nama, foto, prosesor, RAM, penyimpanan, layar, kondisi, minus, harga jual, status, tanggal tersedia, bisaDisewa, bisaDibeli.

**Tampilan katalog dipisah dua** (stok tetap satu):
- `/katalog` (Sewa): tampil tarif sewa, tanpa harga jual. Unit dengan `bisaDisewa: false` tidak muncul.
- `/katalog/beli` (Beli): tampil harga jual, kondisi, minus, tanpa tarif sewa. Unit dengan `bisaDibeli: false` tidak muncul.
- Unit terjual tidak tampil di kedua katalog.

### Data CONTOH (wajib diganti sebelum online)
| Unit | Spesifikasi | Kondisi | Harga jual |
|---|---|---|---|
| Contoh A | Core i3, 4GB, SSD 128GB, 14" | Bekas | Rp2.500.000 |
| Contoh B | Core i5, 8GB, SSD 256GB, 14" | Bekas | Rp3.800.000 |
| Contoh C | Core i7, 8GB, SSD 512GB, 14" | Bekas | Rp5.500.000 |

## Servis
- Software (usulan, cek ulang): instal ulang, instal aplikasi, pembersihan virus, perbaikan sistem lambat atau error.
- Hardware (usulan, cek ulang): ganti LCD, keyboard, baterai, upgrade RAM/SSD, perbaikan mati total, pembersihan dan ganti thermal paste.
- Harga: konsultasi via WhatsApp.

## Pembuatan Software
- Sasaran: UMKM, sekolah, instansi, perusahaan.
- Contoh kebutuhan (usulan, cek ulang): website profil, aplikasi kasir, sistem stok, sistem informasi sekolah.
- Alur: konsultasi, penawaran, pengerjaan, uji coba, serah terima.
- Harga: sesuai kebutuhan, konsultasi via WhatsApp.
- Portfolio: menyusul.

## Tentang dan Kontak
- Usaha jual beli, sewa, servis laptop, dan pembuatan software di Tangerang.
- Tampilkan WhatsApp, jam operasional, dan area layanan. Alamat lengkap dan peta menyusul.

## Urutan pengerjaan
1. Setup Astro dan Tailwind, layout, header, footer, tombol WhatsApp
2. Beranda
3. Katalog Laptop
4. Syarat dan Cara Sewa
5. Servis
6. Pembuatan Software
7. Tentang dan Kontak
8. Cek tampilan HP, SEO dasar (judul, deskripsi, kata kunci "sewa laptop Tangerang")
9. Deploy ke Vercel

## Wajib dicek pemilik sebelum online
- [ ] Data dan harga jual laptop asli beserta foto
- [ ] Daftar layanan servis
- [ ] Daftar jenis software
- [ ] Logo dan kode warna
