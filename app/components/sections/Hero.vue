<script setup lang="ts">
import { onMounted } from 'vue'

// Custom hover state for the circular button
const isBtnHovered = ref(false)
</script>

<template>
  <section 
    id="home" 
    class="min-h-screen relative flex items-center justify-between pt-24 pb-16 overflow-hidden bg-brand-surface"
  >
    <!-- Background Editorial Lettering -->
    <div class="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
      <span class="font-display text-[15vw] font-bold text-brand-sand/15 tracking-[0.25em] leading-none uppercase">
        YUNITADWI
      </span>
    </div>

    <!-- Fine hair-line border decorations -->
    <div class="absolute left-12 top-0 bottom-0 w-[1px] bg-brand-sand/30 hidden lg:block"></div>
    <div class="absolute right-12 top-0 bottom-0 w-[1px] bg-brand-sand/30 hidden lg:block"></div>

    <div class="max-w-[1280px] mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
      <!-- Left Column: Editorial Headline & Copy -->
      <div class="lg:col-span-5 space-y-8 text-left">
        <!-- Section label -->
        <span class="reveal-text text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold block">
          01 // DIGITAL BEAUTY ATELIER
        </span>

        <!-- Giant Headline -->
        <h1 class="reveal-text font-display text-5xl md:text-7xl font-semibold tracking-tight text-brand-charcoal leading-[1.1] select-none">
          Transformative<br />
          <span class="italic font-normal text-brand-gold">Beauty.</span>
        </h1>

        <!-- Narrative Philosophy -->
        <p class="reveal-text font-sans text-xs md:text-sm leading-relaxed text-brand-charcoal/75 max-w-md">
          Menerjemahkan karakter unik Anda menjadi riasan artistik berkelas dunia. Keanggunan lokal yang disempurnakan dengan presisi teknik kelas atas untuk momen tak terlupakan Anda di wilayah Marabahan dan Banjarmasin.
        </p>

        <!-- CTA Buttons -->
        <div class="reveal-text flex flex-wrap gap-4 pt-4">
          <a 
            href="https://wa.me/6282255799980?text=Halo%20Yunita%20Dwi%20MUA,%20saya%20ingin%20konsultasi%20booking%20makeup." 
            target="_blank"
            class="relative"
            @mouseenter="isBtnHovered = true"
            @mouseleave="isBtnHovered = false"
          >
            <ui-base-button variant="primary">
              Secure Your Date
            </ui-base-button>
          </a>
          <a href="#portfolio">
            <ui-base-button variant="outline">
              Explore Gallery
            </ui-base-button>
          </a>
        </div>
      </div>

      <!-- Right Column: Asymmetrical Hero Photo -->
      <div class="lg:col-span-7 flex justify-center lg:justify-end relative">
        <!-- Subtle backplate grid lines for photography -->
        <div class="absolute -inset-4 border border-brand-gold/10 pointer-events-none rounded-brand"></div>
        
        <!-- Main Portrait Image (4:5 Ratio) -->
        <div class="relative w-full max-w-[480px] aspect-[4/5] overflow-hidden rounded-brand shadow-2xl border border-brand-sand/50">
          <NuxtImg 
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1200&auto=format&fit=crop" 
            alt="Yunita Dwi MUA - Transformative Beauty Showcase" 
            class="w-full h-full object-cover transform hover:scale-105 transition-transform duration-[2000ms] ease-out"
            priority
          />
          <!-- Elegant warm visual overlay -->
          <div class="absolute inset-0 bg-brand-gold/5 mix-blend-overlay pointer-events-none"></div>
        </div>

        <!-- Float Badge/Signature Info Card -->
        <div 
          class="absolute -left-6 bottom-12 bg-brand-charcoal text-brand-beige p-6 rounded-brand shadow-xl border border-brand-beige/5 max-w-[200px] hidden md:block"
        >
          <div class="space-y-2">
            <div class="flex items-center space-x-1">
              <Icon name="lucide:star" class="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
              <Icon name="lucide:star" class="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
              <Icon name="lucide:star" class="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
              <Icon name="lucide:star" class="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
              <Icon name="lucide:star" class="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
            </div>
            <p class="font-sans text-[10px] font-semibold tracking-wider text-brand-gold uppercase">
              Flawless Glow Look
            </p>
            <p class="font-sans text-[10px] text-brand-beige/60 leading-relaxed">
              Standardized luxury beauty experience locally.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll Down Indicator -->
    <a 
      href="#portfolio" 
      class="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2 group"
    >
      <span class="font-sans text-[9px] font-bold uppercase tracking-[0.2em] text-brand-charcoal/50 group-hover:text-brand-gold transition-colors duration-300">
        Scroll Down
      </span>
      <Icon 
        name="lucide:chevron-down" 
        class="w-4 h-4 text-brand-charcoal/40 group-hover:text-brand-gold transition-colors duration-300 animate-bounce" 
      />
    </a>
  </section>
</template>

<style scoped>
/* Scoped keyframes for float */
@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}
</style>
