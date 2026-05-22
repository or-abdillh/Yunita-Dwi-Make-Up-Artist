Sebagai **Senior Design System Architect**, saya telah menerjemahkan visi _Artisanal Elegance_ dari konsep sebelumnya ke dalam **Design System Architecture** yang presisi. Sistem ini dirancang untuk diimplementasikan menggunakan **Nuxt JS 4**, **Vue 3 (Composition API)**, dan **Tailwind CSS** sebagai utilitas utamanya.

# 1. Foundation

### 1.1 Color System (The Radiant Palette)

Sistem warna ini dirancang untuk menciptakan kedalaman visual melalui kontras antara kelembutan _Beige_ dan ketegasan _Charcoal_.

| **Role**           | **Color Name** | **Hex Code** | **Logic / Usage**                                                      |
| ------------------ | -------------- | ------------ | ---------------------------------------------------------------------- |
| **Primary**        | Gold           | `#D4AF37`    | Digunakan secara eksklusif untuk CTA, aksen penting, dan status aktif. |
| **Secondary**      | Champagne      | `#F7E7CE`    | Warna dasar surface/kartu untuk memberikan kesan "kulit sehat".        |
| **Neutral-Max**    | Deep Charcoal  | `#1A1A1A`    | Warna teks utama dan background pada section dramatis.                 |
| **Neutral-Base**   | Off-White      | `#F9F6F0`    | Background utama website untuk menjaga kebersihan visual.              |
| **Neutral-Border** | Soft Sand      | `#E5DED0`    | Digunakan untuk garis tipis (hairline) dan divider.                    |

**Semantic Colors:**

- **Success:** `#2D5A27` (Deep Forest Green - agar tetap selaras dengan palet alam).
- **Error:** `#A52A2A` (Terracotta Red - menghindari merah neon yang merusak estetika).

### 1.2 Typography System (Editorial Serif)

Sistem ini menggunakan skala tipografi yang kontras untuk memperkuat kesan majalah fashion.

- **Headline (Display):** _Modern Serif (e.g., Playfair Display)_. Skala besar, _letter-spacing_ -2% untuk H1-H2.
- **Body & UI:** _Modern Sans-Serif (e.g., Montserrat/Inter)_. Fokus pada keterbacaan tinggi.
- **Accent:** _Italic Serif_. Digunakan untuk kutipan atau sub-heading kecil.

**Hierarchy Scale:**

- **H1 (Hero):** 64px - 80px | Bold | Leading 1.1
- **H2 (Section):** 40px - 48px | Semi-Bold | Leading 1.2
- **Body L:** 18px | Regular | Leading 1.6 (Untuk narasi filosofi)
- **Body S:** 14px | Medium | Leading 1.4 (Untuk label dan instruksi)

### 1.3 Spacing & Layout System

Menggunakan **8pt Grid System** untuk konsistensi, namun dengan aturan _whitespace_ yang longgar.

- **Section Padding:** 120px - 160px (Desktop) untuk menciptakan kesan _Airy Premium_.
- **Container Width:** 1280px (Centered) dengan sistem _asymmetrical columns_ untuk layout editorial.
- **Gutter:** 32px untuk menjaga jarak antar elemen visual.

# 2. Component System

### 2.1 Button (The Signature Call)

- **Primary:** Background Gold, Text Charcoal. Efek _shimmer_ halus saat hover.
- **Secondary/Outline:** Border Gold 1px, Text Gold. Tanpa background.
- **Behavior:** Hover memberikan _tracking-widest_ (teks merenggang) secara halus untuk kesan elegan.

### 2.2 Navigation (The Floating Bar)

- **Visual:** Latar belakang _blur_ (Glassmorphism) dengan opasitas rendah (Beige 70%).
- **Interaction:** Menghilang saat scroll ke bawah, muncul perlahan saat scroll ke atas.

### 2.3 Portfolio Card (The Canvas)

- **Structure:** Tanpa border, rasio foto 4:5 (Portrait).
- **Visual:** Judul layanan menggunakan tipografi Serif yang menumpuk tipis di atas foto.
- **State:** Saat hover, foto melakukan _slow-zoom_ (1.05x).

# 3. Interaction & Motion (Subtle Flow)

Sesuai filosofi **Elegant Subtle**, gerakan harus terasa seperti air yang mengalir.

- **Transition Speed:** 400ms - 600ms (Ease-in-out).
- **Micro-interactions:** Kursor kustom (lingkaran Gold tipis) yang membesar saat menyentuh elemen klik.
- **Scroll Reveal:** Menggunakan `IntersectionObserver` di Vue 3 untuk memicu animasi _fade-up_ per paragraf, bukan per section.

# 4. UX Consistency Rules

- **Mobile-First Approach:** Desain harus tetap mewah di layar kecil melalui tipografi yang kuat meskipun spasi dikurangi.
- **Contrast Baseline:** Rasio kontras minimal 4.5:1 untuk teks utama di atas background Champagne.
- **Accessibility:** Semua elemen interaktif memiliki area klik minimal 44px.

# 5. Design Tokens (Tailwind Integration)

Struktur ini siap digunakan dalam `tailwind.config.js`:

JavaScript

```
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          gold: '#D4AF37',
          beige: '#F7E7CE',
          charcoal: '#1A1A1A',
          surface: '#F9F6F0',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      spacing: {
        'section': '120px',
      },
      borderRadius: {
        'brand': '2px', // Menghindari rounded tajam, tapi tetap boxy-elegant
      }
    }
  }
}
```

# 6. Constraints & Guardrails

- **Hal yang Dilarang:**
  - Menggunakan _Drop Shadow_ yang terlihat jelas (gunakan _border_ tipis sebagai pengganti).
  - Menggunakan warna murni Putih (`#FFFFFF`) karena terlalu kontras/tajam bagi brand _warm_.
  - Menggunakan icon-set yang tebal (_bold/chunky_). Gunakan _line-icons_ dengan ketebalan 1px.
- **Risiko Inkonsistensi:** Penggunaan foto dengan _filter_ dingin (biru/cyan) akan merusak harmoni palet Gold/Beige. Semua media wajib melalui _color grading_ hangat.

**Status Dokumen:** _Final - Ready for Frontend Implementation._

Sistem ini memastikan bahwa saat aplikasi web Yunita Dwi MUA berkembang, identitas visualnya tetap terjaga secara presisi tanpa perlu perombakan desain mendasar.
