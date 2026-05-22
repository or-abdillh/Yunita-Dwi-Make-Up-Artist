# Product Requirements Document (PRD): Yunita Dwi MUA Digital Studio

**Version:** 1.0

**Status:** Ready for Development

**Tech Stack:** Nuxt JS 4, Vue 3, Tailwind CSS

## 1. Product Overview

- **Tujuan:** Membangun platform digital "High-End Artisan" yang berfungsi sebagai galeri portofolio eksklusif dan kanal pemesanan terpusat.
- **Value Proposition:** Memberikan pengalaman "The Radiance" sejak interaksi pertama, membangun kredibilitas profesional, dan mempermudah konversi pelanggan melalui alur yang intuitif.
- **Ruang Lingkup:** Website portofolio satu halaman (_Landing Page_) dengan sistem navigasi _editorial_ dan integrasi pemesanan langsung ke WhatsApp.

## 2. Goals & Success Metrics

- **Business Goals:** Meningkatkan konversi _booking_ dan memperluas jangkauan pasar di area Banjarmasin - Marabahan.
- **User Goals:** Menemukan referensi riasan yang sesuai dengan karakter mereka dan mendapatkan informasi ketersediaan jasa dengan cepat.
- **Success Metrics:**
  - **Kuantitatif:** _Click-through rate_ (CTR) pada tombol CTA Gold > 5%.
  - **Kualitatif:** Sentimen positif pengguna terhadap kemudahan navigasi dan kesan mewah (UX Testing).

## 3. Target Users & Use Cases

- **Primary User:** Wanita (Calon Pengantin/Wisudawan) usia 18–35 tahun yang mengutamakan kualitas dan estetika visual.
- **Core Use Cases:**
  1. Melihat portofolio berdasarkan kategori layanan (Wedding, Graduation, dll).
  2. Memvalidasi kualitas produk dan higienitas layanan.
  3. Melakukan konsultasi/reservasi jadwal via WhatsApp.

## 4. Feature Requirements

| **Feature Name**          | **Description**                                                         | **Priority**     | **Ref. Doc**  |
| ------------------------- | ----------------------------------------------------------------------- | ---------------- | ------------- |
| **Hero Radiance Section** | Area pertama dengan foto resolusi tinggi dan tipografi dramatis.        | **Must**         | Concept       |
| **Editorial Gallery**     | Grid portofolio asimetris dengan kategori filter (Wedding, Party, dll). | **Must**         | Concept       |
| **Service Cards**         | Kartu detail layanan dengan harga "Start From" dan deskripsi singkat.   | **Must**         | Brand         |
| **The Process (Trust)**   | Section edukasi mengenai produk premium & standar higienitas.           | **Should**       | PRD           |
| **Floating Gold CTA**     | Tombol booking yang selalu tersedia atau muncul di momen krusial.       | **Must**         | Design System |
| **Testimonial Slider**    | Bukti sosial dari pelanggan lokal untuk membangun kepercayaan.          | **Should**       | Concept       |
| **Instagram Feed API**    | Integrasi untuk menampilkan update riasan terbaru secara otomatis.      | **Nice to Have** | Brand         |

## 5. User Flow & Interaction Notes

1. **Entry:** Pengunjung mendarat di Hero Section $\rightarrow$ Animasi _Fade-in_ teks "Transformative Beauty".
2. **Discovery:** Scroll ke bawah $\rightarrow$ Transisi dari _Light Mode_ (Beige) ke _Dark Mode_ (Charcoal) saat masuk ke bagian Portfolio.
3. **Validation:** Membaca detail layanan dan melihat testimoni.
4. **Conversion:** Klik tombol Gold CTA $\rightarrow$ Membuka WhatsApp dengan pesan _template_ otomatis.

_Note: Interaksi harus halus (Ease-in-out) sesuai Motion Philosophy di Design System._

## 6. Non-Functional Requirements

- **Responsiveness:** Wajib _Mobile-First_. Tipografi besar di desktop harus menyesuaikan skala dengan presisi di mobile tanpa kehilangan kesan editorial.
- **Performance:** LCP (Largest Contentful Paint) < 2.5 detik. Penggunaan _image optimization_ (WebP/AVIF) sangat kritikal mengingat konten dominan foto.
- **Accessibility:** Level AA WCAG. Kontras teks Charcoal di atas Beige harus memenuhi standar keterbacaan.

## 7. Design & UI Constraints

- **Warna:** Terikat pada palet Gold (`#D4AF37`), Beige (`#F7E7CE`), dan Charcoal (`#1A1A1A`).
- **Typography:** Wajib menggunakan _Serif_ untuk Headings dan _Sans-serif_ untuk Body.
- **Spacing:** Konsistensi pada 8pt grid, namun wajib menjaga _whitespace_ luas (Airy Premium).
- **Constraint:** Dilarang menggunakan elemen visual "murah" seperti gradasi pelangi atau ikon dekoratif yang ramai.

## 8. Technical Considerations (High-Level)

- **Frontend:** Nuxt JS 4 dengan Vue 3 (Composition API). Pemanfaatan _Server Side Rendering_ (SSR) untuk SEO yang optimal.
- **Styling:** Tailwind CSS dengan konfigurasi _Custom Theme_ berdasarkan Design System.
- **Assets:** Cloudinary atau Unpic untuk manajemen gambar agar performa galeri tetap ringan.
- **Deployment:** Vercel atau Netlify dengan integrasi CI/CD dari GitHub.

## 9. Out of Scope

- Sistem pembayaran otomatis di website (Payment Gateway).
- Sistem akun pengguna/login bagi pelanggan.
- Fitur penjadwalan kalender interaktif (Booking engine kompleks).

## 10. Open Questions & Assumptions

- **Pertanyaan:** Apakah owner memiliki aset foto resolusi tinggi (RAW/HQ) untuk section Hero? (Kualitas visual sangat bergantung pada hal ini).
- **Asumsi:** Integrasi awal cukup menggunakan link WhatsApp langsung (_Direct Link_) untuk meminimalkan kompleksitas teknis di fase pertama.
