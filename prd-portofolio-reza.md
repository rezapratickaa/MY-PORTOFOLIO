# PRD — Web Portofolio Reza Practika

Versi 1.0, 24 Desember 2026. Dokumen keputusan terkunci; eksplorasi ada di
brainstorm-portofolio.md, prompt eksekusi di prompt-design-final-portofolio.md.

## 1. Ringkasan
Website portofolio pribadi satu halaman untuk Moch. Reza Practika (Ghogo),
mahasiswa Informatika Politeknik Negeri Jember. Dua fungsi dalam satu situs:
(1) portofolio developer dengan project nyata, (2) halaman jasa pembuatan
website untuk calon klien UMKM/bisnis. Pengganti company profile terpisah:
company profile menjadi produk yang dijual lewat situs ini, bukan situs
kedua yang dibangun tanpa klien.

## 2. Masalah dan tujuan
Masalah: Reza punya bukti kerja nyata (KasirWarung live dan terverifikasi,
GitHub aktif) tetapi belum punya satu alamat publik yang merangkum siapa dia,
apa yang bisa dia bangun, dan bagaimana klien menghubunginya. Tanpa itu,
setiap tawaran jasa harus dijelaskan dari nol.
Tujuan:
- Calon klien memahami posisi dan bukti kerja Reza dalam 5 detik pertama.
- KasirWarung bisa didemokan dari situs dalam maksimal 2 klik.
- Calon klien bisa menghubungi via WhatsApp dari seksi mana pun.
- Situs menjadi aset portofolio untuk magang/kerja sekaligus alat jualan.

## 3. Pengguna
1. Pemilik UMKM/warung dan bisnis kecil (calon klien jasa website/aplikasi).
2. Perekrut magang/kerja dan sesama developer.
3. Reza sendiri sebagai pemilik konten.
Mayoritas pengunjung diasumsikan dari HP Android layar kecil.

## 4. Ruang lingkup
### Masuk (MVP)
- Satu halaman, 7 seksi: Hero, Project Unggulan (KasirWarung), Project
  Lainnya, Tech Stack & Keahlian, Tentang, Jasa Pembuatan Website, Kontak.
- Navbar sticky brand "GHOGO." + menu anchor + CTA WhatsApp.
- Komponen React Bits gratis: Lanyard (hero), Arc List (project lainnya),
  Text Loop (pemisah dekoratif), Click Spark (tombol utama).
- SEO dasar: meta title/description Indonesia, Open Graph, favicon,
  heading semantik, Person structured data, sitemap, robots.txt.
- Deploy statis gratis (Vercel/Netlify/GitHub Pages), kode di GitHub Reza.
### Tidak masuk (ditunda dengan sengaja)
- Blog/CMS, multi-bahasa, form kontak backend, analytics berbayar.
- Domain berbayar (menunggu klien pertama).
- Testimoni (belum ada; dilarang mengarang).
- Company profile sebagai situs terpisah.

## 5. Konten dan integritas data
- Posisi: "Mahasiswa Informatika Polije yang membangun aplikasi web untuk
  masalah nyata UMKM."
- Project unggulan KasirWarung, status "Live, MVP selesai", demo
  https://kasirwarung.ai.studio, stack React/TypeScript/Tailwind/Express/
  Firebase/PostgreSQL. Repo GitHub-nya private, dilarang dilink.
- Project lain dengan status jujur: Virtual AI Office (Live/demo, tanpa
  link publik), OAuth Hub (Milestone 1 selesai, lokal, tanpa link publik),
  TEFA Bakery (Selesai), Pungut Sampah (Konsep & riset pasar).
- Keahlian hanya yang benar-benar dipakai; tanpa persentase karangan.
- Angka yang boleh tampil hanya yang terbukti: 50 contoh barang di demo,
  7 fitur MVP, 5 hari ide ke aplikasi terverifikasi.
- Aset belum tersedia memakai penanda [ISI: ...]: foto profil (sementara
  inisial "RP"), screenshot KasirWarung, nomor WhatsApp publik, email,
  harga mulai-dari 3 paket jasa.
- Seluruh teks tampil Bahasa Indonesia kecuali nama teknologi.

## 6. Desain
- Arah: dua dunia. Hero dan seksi utama gelap charcoal; jasa dan kontak
  terang off-white. Editorial, modern, minimalis, profesional.
- Palet terkunci: #0A0C09 latar utama, #1B1F1A permukaan, #2D3F0E hijau
  tua, #8CB31D aksen lime. Teks gelap #F5F5F0 / sekunder #A8ADA3 atau
  lebih terang; seksi terang latar #F5F5F0, kartu #FFFFFF/#EDEEE6,
  teks #141712. Tanpa warna aksen lain (ungu/biru/pink dilarang).
- Kontras: lime berteks putih di latar terang dilarang; tombol seksi
  terang memakai #2D3F0E berteks #F5F5F0 atau lime berteks #0A0C09.
  Target WCAG AA; builder melaporkan rasio kontras tiap tahap.
- Tipografi: Space Grotesk (heading), Inter (body). Label seksi uppercase
  kecil. Design tokens warna/tipografi/spacing/radius/shadow/breakpoint
  didefinisikan di satu tempat.
- Hindari gradient berlebihan, glassmorphism berlebihan, dekorasi tanpa
  fungsi, kartu terlalu membulat, tampilan template portofolio generik.

## 7. Interaksi dan animasi
- React Bits hanya versi gratis/open source, varian TS-TW, via shadcn CLI
  atau salin source. React Bits Pro dilarang.
- Lanyard: lazy-load/dynamic import; fallback kartu statis wajib di layar
  kecil/perangkat lemah; hero menampilkan nama + CTA tanpa menunggu Lanyard.
- Arc List: navigasi lengkung berupa tombol sungguhan, bisa keyboard,
  fokus terlihat, project aktif berubah saat fokus/klik/hover, terbaca
  screen reader; di mobile menjadi kartu bertumpuk yang mudah ditap.
- Text Loop: dekoratif saja (aria-hidden); daftar keahlian statis wajib ada.
- Click Spark: hanya tombol CTA utama, halus.
- Semua animasi berhenti/statis saat prefers-reduced-motion; tidak boleh
  menghalangi navigasi, pembacaan, atau tap tombol.

## 8. Teknis
- Stack: React + Vite + Tailwind CSS + TypeScript. Statis, tanpa backend,
  database, atau login.
- Data project/keahlian/layanan terpisah dari komponen UI; komponen
  reusable; komponen animasi React Bits terpisah dari komponen utama.
- Semantic HTML, tanpa error console, semua tautan/CTA berfungsi.
- Gambar dioptimalkan (WebP/AVIF bila sesuai); aset bawah lipatan dan kode
  animasi berat di-lazy-load; teks hero tidak di-lazy-load.
- Target performa: responsif di Android kelas bawah, Core Web Vitals dan
  aksesibilitas diperiksa di tahap poles.
- GitHub terhubung sejak awal bila integrasi tersedia; klaim integrasi
  hanya setelah terverifikasi. Kompatibel deploy statis Vercel/Netlify/
  GitHub Pages, termasuk konfigurasi base path bila perlu.

## 9. Tahapan dan persetujuan
Pola kerja sama seperti KasirWarung: Lilsy menulis prompt, Ghogo menempel
ke builder, klaim builder diverifikasi di situs live yang sudah publish
sebelum dinyatakan beres.
- Tahap 1: design tokens, navbar, hero + Lanyard, project unggulan.
- Tahap 2: project lainnya (Arc List), keahlian, tentang.
- Tahap 3: jasa, kontak, SEO dasar.
- Tahap 4: poles mobile, aksesibilitas, performa.
Setiap tahap builder melaporkan komponen selesai, keputusan desain
termasuk warna dan rasio kontras, cara memeriksa, kendala/aset yang
dibutuhkan, lalu berhenti menunggu persetujuan eksplisit Ghogo.

## 10. Kriteria selesai (acceptance)
- Situs live di subdomain gratis, terbuka nyaman dari HP Android kecil,
  tanpa overflow horizontal.
- Nama, posisi, dan CTA terbaca dalam 5 detik; KasirWarung terdemo dalam
  maksimal 2 klik dari hero.
- Semua tombol/tautan berfungsi, termasuk WhatsApp ke nomor yang benar
  setelah [ISI: nomor WhatsApp] terisi.
- Tidak ada placeholder selain penanda [ISI: ...] yang disengaja, tidak
  ada statistik/testimoni/foto karangan, tidak ada error console.
- Kontras teks memenuhi WCAG AA pada kombinasi yang dipakai.
- Kode tersimpan di repo GitHub Reza dan sinkron dengan versi live.

## 11. Risiko dan mitigasi
- Animasi berat memperlambat HP kelas bawah → lazy-load, fallback statis,
  batas 4 komponen, uji di perangkat nyata.
- Builder mengarang isi → aturan integritas data di prompt, verifikasi
  live per tahap, penanda [ISI: ...] wajib.
- Klaim builder mendahului publish → verifikasi hanya di situs live.
- Harga jasa belum diputuskan → penanda [ISI: harga mulai dari] sampai
  Ghogo memutuskan; kandidat awal Landing Rp750rb, Company Profile
  Rp1,5jt, Web Aplikasi UMKM Rp3jt (belum keputusan).

## 12. Keputusan terbuka (menunggu Ghogo)
- Foto asli untuk Lanyard dan Tentang.
- Nomor WhatsApp publik dan email kontak.
- Harga mulai-dari 3 paket jasa.
- Screenshot KasirWarung yang dipakai.
