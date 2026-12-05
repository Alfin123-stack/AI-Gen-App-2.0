# 🎨 DESIGN: Batik Tulis Digital

Identitas visual AIGen terinspirasi dari **batik tulis**: canting adalah pena, lilin malam adalah tinta. Metafora ini cocok untuk produk menulis dan
membuat tampilan punya ciri sendiri dan tidak generik (bukan krem + serif, hitam + hijau neon, atau gradien ungu). Garis dan pola dibuat sendiri
(geometri awan bergulung dan kawung), bukan menyalin karya batik tertentu.

## Dua tema
Tema mengikuti sistem dan bisa diganti lewat tombol di navigasi. Nilai ada di `app/globals.css` (`:root` untuk light, `.dark` untuk dark).

| Token | Dark "Nila Malam" | Light "Biru Luntur" |
|---|---|---|
| Kanvas | `#0A1B2B` | `#EAF0F6` |
| Panel / tepi / chip | `#102536` / `#1D3650` / `#22405D` | `#F5F8FB` / `#D2DCE7` / `#DDE6EF` |
| Teks | `#E9EFF5` (15,1:1) | `#0E2036` (14,3:1) |
| Teks sekunder | `#A3B5C8` (8,3:1) | `#4B6078` (5,6:1) |
| Kunyit (CTA, sorotan) | `#F2B33D` | `#F2B33D`, teks kecil `#8A5A00` (5,2:1) |
| Hijau (selesai) | `#49C7AE` | `#0B7A68` |
| Merah (error) | `#F26D6D` | `#B83A3A` |
| Biru luntur (grafik) | `#8FB0D8` | `#2D5A8C` |

Angka kontras diukur terhadap kanvas (WCAG). Warna `--ink-3` hanya untuk label dekoratif karena kontrasnya di bawah 4,5:1 di mode terang.
Skala `gray-*` dan `indigo-*` bawaan Tailwind dipetakan ke palet ini, sehingga komponen lama ikut berganti tema.

## Tipografi
| Peran | Font | Catatan |
|---|---|---|
| Judul dan kutipan | Cabinet Grotesk (Fontshare) | Berat 400/500, tracking sekitar -0,025em |
| Isi dan antarmuka | Satoshi (Fontshare) | Berat 400/500 |
| Label mini | Martian Mono (`next/font`) | 10px (11px di ponsel), huruf kapital |

Skala ukuran ada sebagai utilitas `type-*` (`type-display`, `type-heading`, `type-body`, `type-caption`, dst.) di `app/globals.css`.

## Ilustrasi
Semua ilustrasi SVG orisinal di `components/landing/illustrations.tsx`, tanpa foto. Logikanya **wax-resist**: garis terang di atas warna celup.
- **Awan mega mendung:** lengkungan bertingkat dengan gradasi warna, matahari kunyit bercincin, dasar awan memudar lewat mask.
- **Kawung dan isen-isen:** ornamen di sudut band dan tekstur titik pada lapisan terdepan.
- **Ilustrasi kecil:** buku, pesawat kertas, dan tetesan malam untuk riwayat kosong, 404, dan loading.
- Warna memakai CSS variable `--art-*`, sehingga satu SVG melayani dua tema.
- Bentuk dibuat deterministik (tanpa `Math.random`) agar sama di server dan client.

## Simbol dan ikon
Simbol AIGen adalah gulungan awan dengan setetes malam di pusatnya (`components/ui/CurlMark.tsx`). Ikon aplikasi memakai simbol yang sama dengan warna kunyit di atas nila:
`app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, dan `public/icon-192.png`, `public/icon-512.png` (PWA).

## Animasi
Memakai `motion` (`motion/react`). Kurva easing ada di `lib/motion.ts`.
- **Hero:** parallax berlapis saat scroll, judul "tertulis" kata per kata, demo yang berulang (kartu → picker → ketik → draf tertulis).
- **Kemunculan:** elemen masuk sedikit miring lalu menegak; judul memakai `SplitWords` dengan sorotan kunyit pada kata bertanda `*kata*`.
- **Angka:** count-up pada bagian "Kenapa AIGen"; bar cakupan terisi seperti goresan.
- **Pinned:** simbol "ditulis" mengikuti scroll di bagian "Say hello", dengan orbit pengguna di zona yang tidak menimpa teks.
- **Garis canting:** gelombang tipis di tepi kanan layar lebar yang tergambar mengikuti progres scroll.
- Semua mengikuti `prefers-reduced-motion`.

## Tata letak dan responsif
- Kontainer utama 1032 px dengan gutter 24 px, band lebar dengan inset 8 px dan radius 8 px. Garis tepi 1 px, tanpa bayangan tebal.
- Mobile-first: navigasi menjadi tombol menu di ponsel, footer dan grid menumpuk, padding section lebih rapat, dashboard memakai `100dvh`.
- Target sentuh minimal 36 sampai 44 px.

## Copy
Teks ditulis untuk pengguna: apa yang bisa dilakukan dan kenapa berguna, bukan teknologi di baliknya. Semua teks landing ada di `app/_utils/landingCopy.ts` (EN dan ID).
Hindari kata hiperbolis dan janji yang tidak bisa dipenuhi (mis. "viral", "melewati detektor AI").

## Peta file
| Hal | Lokasi |
|---|---|
| Token warna, skala tipografi, permukaan | `app/globals.css` |
| Ilustrasi dan ornamen | `components/landing/illustrations.tsx`, `components/ui/Ornaments.tsx` |
| Bagian landing | `components/landing/*` |
| Animasi kemunculan | `components/ui/Reveal.tsx`, `lib/motion.ts` |
| Tema terang/gelap | `components/ui/ModeToggle.tsx`, `components/ui/theme-provider.tsx` |
