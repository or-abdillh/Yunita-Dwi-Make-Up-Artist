<script setup lang="ts">
const services = [
  {
    title: 'Special Moment Wedding',
    price: 'Rp 3.500.000',
    description: 'Riasan pengantin premium dengan teknik high-definition (HD) flawless finish. Dirancang tahan hingga 12 jam di iklim tropis Kalimantan Selatan.',
    icon: 'lucide:crown',
    features: [
      '1x Sesi Makeup & Hairdo Pengantin Utama',
      '1x Sesi Trial Makeup (Uji Coba Rias)',
      'Touch-up On-Site (2 jam pendampingan)',
      'Bulu Mata 3D Premium & Lensa Kontak Eksklusif',
      'Standard Higienitas Alat Tertinggi (Disinfeksi UV)'
    ]
  },
  {
    title: 'Premium Graduation Glam',
    price: 'Rp 650.000',
    description: 'Riasan wisuda flawless-glow yang menyesuaikan warna kebaya dan karakter wajah. Tampil sempurna di depan kamera maupun pandangan mata langsung.',
    icon: 'lucide:award',
    features: [
      '1x Sesi Makeup & Hairdo / Hijab Styling',
      'Bulu Mata Ultra-Natural',
      'Shading & Highlighting Presisi',
      'Setting Spray Anti-Luntur Premium',
      'Higienitas Kuas & Spons Sekali Pakai'
    ]
  },
  {
    title: 'Formal Event / Party Look',
    price: 'Rp 800.000',
    description: 'Tata rias khusus untuk acara gala dinner, pertunangan, pre-wedding, maupun pesta formal. Tampil elegan tanpa kesan berlebihan.',
    icon: 'lucide:sparkles',
    features: [
      '1x Sesi Makeup & Simple Styling',
      'Custom Eyelash Application',
      'Skin Preparation Menyeluruh (Hydration Booster)',
      'Luxury Brand Cosmetics Only (Chanel, Dior, Estee)',
      'By Appointment Only'
    ]
  }
]
</script>

<template>
  <section 
    id="services" 
    class="bg-brand-surface py-24 md:py-36 relative overflow-hidden"
  >
    <!-- Asymmetric background lines for editorial styling -->
    <div class="absolute left-1/3 top-0 bottom-0 w-[1px] bg-brand-sand/35 hidden lg:block"></div>
    <div class="absolute right-1/4 top-0 bottom-0 w-[1px] bg-brand-sand/35 hidden lg:block"></div>

    <div class="max-w-[1280px] mx-auto px-6 md:px-12 relative z-10">
      <!-- Section Title & Narrative -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-start">
        <div class="lg:col-span-5 space-y-4">
          <span class="reveal-text text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold block">
            03 // SERVICES & PRICING
          </span>
          <h2 class="reveal-text font-display text-4xl md:text-5xl font-semibold tracking-tight text-brand-charcoal leading-tight">
            Curated Beauty <span class="italic font-normal text-brand-gold">Menu</span>
          </h2>
        </div>
        <div class="lg:col-span-7 lg:pl-12">
          <p class="reveal-text font-sans text-xs md:text-sm leading-relaxed text-brand-charcoal/70 max-w-xl">
            Setiap paket dirancang secara personal demi mengedepankan keunikan kontur wajah Anda. Kami menggunakan perpaduan kosmetik jenama mewah internasional dan teknik terkini untuk menjamin hasil riasan yang anggun, awet, dan tetap terasa ringan di kulit.
          </p>
        </div>
      </div>

      <!-- Services Grid with Asymmetric alignment -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div 
          v-for="(service, index) in services" 
          :key="service.title"
          class="reveal-item"
          :class="[
            // Middle card slightly offset for editorial layout
            index === 1 ? 'lg:-translate-y-4 lg:shadow-md' : ''
          ]"
        >
          <ui-service-card
            :title="service.title"
            :price="service.price"
            :description="service.description"
            :icon="service.icon"
            :features="service.features"
          />
        </div>
      </div>

      <!-- Direct Booking Callout -->
      <div class="reveal-text mt-20 p-8 md:p-12 border border-brand-sand/50 rounded-brand bg-white/50 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-8">
        <div class="space-y-2 text-center md:text-left">
          <h4 class="font-display text-xl md:text-2xl font-medium text-brand-charcoal">
            Butuh konsultasi untuk konsep riasan kustom?
          </h4>
          <p class="font-sans text-xs text-brand-charcoal/65">
            Komunikasikan kebutuhan acara, dress code, dan tipe kulit Anda kepada kami via WhatsApp.
          </p>
        </div>
        <a 
          href="https://wa.me/6282255799980?text=Halo%20Yunita%20Dwi%20MUA,%20saya%20ingin%20berkonsultasi%20mengenai%20konsep%20rias%20kustom%20saya."
          target="_blank"
          class="flex-shrink-0"
        >
          <ui-base-button variant="secondary">
            Hubungi via WhatsApp
          </ui-base-button>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Follows editorial layout system guidelines */
</style>
