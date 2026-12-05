# ✍️ AIGen
_Penulis AI untuk konten sehari-hari: artikel blog, caption Instagram, balasan email, deskripsi produk, dan bantuan kode. Pilih alat, ketik beberapa kata, dapatkan draf jadi. Dibangun dengan **Next.js**, **React**, dan **MongoDB**._

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-green?logo=mongodb)
![Clerk](https://img.shields.io/badge/Auth-Clerk-6c47ff?logo=clerk)
![Stripe](https://img.shields.io/badge/Payments-Stripe-635bff?logo=stripe)

---

## 📖 Gambaran Umum

**AIGen** dibuat untuk orang yang menulis sedikit setiap hari tetapi sering macet di halaman kosong: blogger, pemilik toko online,
pengelola media sosial, freelancer yang membalas pesan klien, pelajar, dan developer. Setiap alat hanyalah **satu form singkat**.
Pengguna mengetik beberapa kata, lalu AIGen mengembalikan draf yang bisa diedit, disalin, dan ditemukan lagi di riwayat.
Pengguna tidak perlu belajar menyusun instruksi untuk AI.

Pengguna bisa mencoba lebih dulu lewat **playground tanpa akun**, lalu membuat akun untuk memakai semua alat dan menyimpan riwayat.
Paket **Gratis** memberi jatah kata untuk mencoba, sedangkan **Pro** (langganan bulanan) menghilangkan batas kata.

Tampilan visual dijelaskan di [DESIGN.md](./DESIGN.md).

---

## ✨ Fitur

- 🧰 **18 alat siap pakai** → Blog (ide dan isi artikel), Instagram (caption, hashtag, ide postingan/reel), balasan email dan SMS, deskripsi produk dan tagline, cek tata bahasa dan tulis ulang artikel, bantuan kode (tulis, jelaskan, cari bug), serta alat dapur. Daftar lengkap ada di `app/_utils/template.ts`.
- ⚡ **Playground tanpa akun** → Ketik kebutuhan, dapatkan teks dalam hitungan detik.
- 📝 **Editor dan riwayat** → Hasil terbuka di editor teks, bisa diedit sebelum disalin, dan tersimpan di riwayat (bisa dicari, dibuka ulang, dan dihapus).
- 🌐 **Dua bahasa dengan URL terpisah** → Inggris (`/`) dan Indonesia (`/id`) untuk halaman publik, sehingga kedua versi bisa diindeks mesin pencari.
- 💳 **Paket Gratis dan Pro** → Checkout dan portal pelanggan lewat Stripe. Status Pro dicek ke Stripe.
- 🔎 **Halaman alat publik dan SEO** → `/tools` dan `/tools/[slug]` (18 alat × 2 bahasa), metadata per halaman, canonical + hreflang, data terstruktur, `sitemap.xml`, `robots.txt`, gambar Open Graph dinamis.
- 🌗 **Tema terang dan gelap** → Mengikuti sistem atau dipilih lewat tombol di navigasi.
- 📱 **Responsif** → Dari ponsel (360 px) sampai layar lebar. Animasi menghormati `prefers-reduced-motion`.

---

## 🏗 Teknologi

**Frontend**
- Next.js 15 (App Router) dan React 19
- Tailwind CSS 4 (token tema lewat CSS variable)
- `motion` (animasi scroll dan kemunculan), `next-themes`, `lucide-react`, `react-hot-toast`
- Toast UI Editor (editor hasil)
- Font: Cabinet Grotesk dan Satoshi (Fontshare), Martian Mono (`next/font`)

**Backend**
- Route Handlers Next.js (`app/api/*`)
- MongoDB dengan Mongoose (riwayat, kredit kata, transaksi)
- Clerk (autentikasi)
- Stripe (langganan Pro)

**AI**
- Google Gemini lewat `@google/genai` (model `gemini-2.5-flash`)

---

## ⚡ Memulai

### ✅ Prasyarat
- Node.js `>= 20`
- Akun [Clerk](https://dashboard.clerk.com)
- Database MongoDB (mis. MongoDB Atlas gratis)
- Kunci API Gemini dari [Google AI Studio](https://aistudio.google.com/apikey)
- Akun Stripe (opsional, hanya untuk langganan Pro)

### 📥 Instalasi
```bash
git clone <url-repo-kamu>
cd AI-Gen-App-main
npm install
```

> `@toast-ui/react-editor` masih mendeklarasikan peer dependency React 17, sedangkan project memakai React 19.
> File `.npmrc` berisi `legacy-peer-deps=true` agar `npm install` tidak gagal dengan `ERESOLVE`.

### 🔐 Variabel lingkungan
Salin `.env.example` menjadi `.env.local`, lalu isi.

| Variabel | Keterangan |
|---|---|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | Wajib. Clerk Dashboard → API Keys |
| `DATABASE` | Wajib. Connection string MongoDB, mis. `mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/ai-gen-app` |
| `GEMINI_API_KEY` | Wajib. Kunci dari Google AI Studio |
| `STRIPE_SECRET_KEY` | Untuk langganan. Stripe → Developers → API keys |
| `STRIPE_WEBHOOK_SECRET` | Untuk langganan. Rahasia penanda tangan webhook (`whsec_...`) |
| `STRIPE_MONTLY_PLAN_ID` | Untuk langganan. **Price ID** produk bulanan (`price_...`). Penulisan "MONTLY" memang begitu di kode |
| `NEXT_PUBLIC_URL` | URL aplikasi tanpa garis miring di akhir. Dipakai untuk redirect Stripe, canonical, sitemap, dan Open Graph. **Wajib diisi domain produksi saat deploy** |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Opsional. Kode verifikasi Google Search Console |

> Jangan pernah meng-commit `.env.local`. Kunci rahasia hanya boleh ada di server.

### ▶️ Jalankan
```bash
npm run dev      # http://localhost:3000
```

Tanpa Stripe, landing, playground, dan pembuatan draf di dashboard tetap berjalan. Hanya checkout dan tagihan yang membutuhkannya.

---

## 🧩 Menyiapkan layanan

### Clerk
1. Buat aplikasi di dashboard Clerk dan pilih metode masuk (email, Google, dll.).
2. Salin **Publishable key** dan **Secret key** dari menu **Configure → API Keys** (atau **Developer → API keys**) ke `.env.local`.
3. Rute `/dashboard` dilindungi oleh `middleware.ts`.

### MongoDB
1. Buat cluster (Atlas gratis cukup), buat user database, dan izinkan alamat IP-mu (atau `0.0.0.0/0` untuk uji coba).
2. Isi `DATABASE` dengan connection string. Koleksi dibuat otomatis oleh Mongoose.

### Gemini
Buat API key di Google AI Studio dan isi `GEMINI_API_KEY`.

### Stripe (opsional)
1. Buat produk dengan harga **berulang bulanan**, lalu salin Price ID ke `STRIPE_MONTLY_PLAN_ID`.
2. Aktifkan **Customer portal** di Stripe (Settings → Billing → Customer portal) karena tombol kelola langganan membukanya.
3. Uji webhook secara lokal:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhook
   ```
   Salin `whsec_...` yang muncul ke `STRIPE_WEBHOOK_SECRET`. Webhook memproses event `checkout.session.completed`.
4. Produksi: tambahkan endpoint `https://DOMAIN-KAMU/api/webhook` dengan event yang sama, lalu pakai kunci mode live.

---

## 💳 Paket dan kuota kata

| | Gratis | Pro |
|---|---|---|
| Alat menulis | Semua | Semua |
| Jatah kata | 1.000 kata | Tanpa batas |
| Riwayat draf | ✅ | ✅ |
| Dukungan prioritas | ❌ | ✅ |

- Jatah gratis diberikan saat pengguna pertama kali dibuat di `app/api/credit/route.ts` (`wordCredits: 1000`). **Tidak ada reset bulanan otomatis** di kode.
- Teks paket ada di `app/_hooks/useBilling.ts` dan `app/membership/_components/Membership.tsx`. Harga untuk data terstruktur SEO ada di `lib/seo.ts`. Jika kamu mengubah jatah atau harga, ubah semuanya agar konsisten.

---

## 🔁 Alur kerja

```
Browser ─► halaman (React) ──► /api/generate ──► Gemini
   │             │
   │             ├──► /api/mongo  ──► MongoDB (riwayat draf)
   │             └──► /api/credit ──► MongoDB (kuota kata)
   │
   ├──► Clerk (masuk / daftar)
   └──► Stripe Checkout ──► /api/webhook ──► MongoDB (transaksi) ──► status Pro
```

1. Pengguna memilih alat dan mengisi form.
2. `/api/generate` meminta draf ke Gemini dengan instruksi bawaan setiap alat.
3. Hasil dihitung jumlah katanya, disimpan ke riwayat, dan mengurangi kuota (kecuali Pro).

---

## 🌐 Rute dan bahasa

| Rute | Keterangan |
|---|---|
| `/` dan `/id` | Beranda (Inggris dan Indonesia) |
| `/tools`, `/tools/[slug]` (+ `/id/...`) | Daftar dan halaman publik tiap alat |
| `/gen-ai` (+ `/id/gen-ai`) | Playground tanpa akun |
| `/membership` (+ `/id/membership`) | Halaman harga |
| `/dashboard/*` | Area privat (alat, riwayat, tagihan, pengaturan). Tidak diindeks |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Dibuat otomatis |

Bahasa halaman publik ditentukan oleh URL. Bahasa di dashboard disimpan di browser.

---

## 🧱 Struktur Proyek

```
app/
  _contexts/      Bahasa (berbasis URL) dan kredit kata
  _hooks/         Logika tiap halaman (template, riwayat, tagihan, playground, ...)
  _models/        Skema Mongoose: query (riwayat), userCredit, transaction
  _services/      Pemanggil API: ai, credit, mongo, stripe
  _utils/         template.ts (18 alat) dan landingCopy.ts (teks landing EN/ID)
  api/            generate, credit, mongo, webhook
  dashboard/      Area privat: template/[slug], history, billing, settings
  gen-ai/ membership/ tools/   Halaman publik (Inggris)
  id/                          Versi Indonesia dari halaman publik
  sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.svg apple-icon.png favicon.ico
components/
  landing/        Bagian landing (hero, carousel, bar cakupan, bab, footer, ilustrasi SVG)
  nav/ plan-card/ seo/ ui/
lib/              seo.ts, locale.ts, og.tsx, motion.ts, db.ts, stripe.ts, types.ts, utils.ts
public/           Ikon PWA
```

---

## 🚀 Deploy

1. Push ke GitHub dan impor repo ke hosting (mis. Vercel).
2. Isi semua variabel lingkungan, dengan `NEXT_PUBLIC_URL` berisi domain produksi.
3. Clerk: pakai kunci produksi dan tambahkan domainmu. MongoDB: izinkan IP hosting.
4. Stripe: kunci live, Price ID live, dan endpoint webhook `https://DOMAIN/api/webhook`.
5. Setelah online, kirim `https://DOMAIN/sitemap.xml` ke Google Search Console dan uji halaman dengan Rich Results Test.
6. Buat satu draf dari tiap jenis alat, lalu uji alur Gratis → Pro → kelola langganan.

---

## 📝 Catatan

- Fontshare (Cabinet Grotesk dan Satoshi) dimuat lewat CSS resmi di `app/layout.tsx`. Lisensinya mengizinkan pemakaian komersial tetapi tidak mengizinkan redistribusi file font, jadi jangan menyalin file font ke repo.
- Harga di halaman membership adalah tampilan. Harga sebenarnya mengikuti Price ID di Stripe.
- Dependensi `next-i18next`, `next-intl`, `i18next`, `react-i18next`, dan `@clerk/astro` kemungkinan tidak terpakai dan bisa dihapus.
- **Sebelum dipublikasikan, perkuat keamanan server:** endpoint `/api/credit` dan `/api/mongo` saat ini mempercayai email dari request dan belum memverifikasi sesi Clerk, `/api/generate` belum punya rate limit, dan pengecekan kuota kata terjadi di sisi klien. Pindahkan identitas ke `auth()` Clerk di server dan cek kuota di `/api/generate`.
- Tampilan baru, SEO, dan tema belum diuji end-to-end. Jalankan `npm run build` dan uji satu alur per fitur setelah dipasang.

---

## 📜 Skrip

| Perintah | Keterangan |
|---|---|
| `npm run dev` | Menjalankan server pengembangan (Turbopack) |
| `npm run build` | Build produksi |
| `npm start` | Menjalankan hasil build |
| `npm run lint` | Menjalankan ESLint |

Pemeriksaan tipe: `npx tsc --noEmit`.
