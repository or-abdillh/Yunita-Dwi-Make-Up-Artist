<script setup lang="ts">
import { ref } from 'vue'

const testimonials = [
  {
    name: 'Rania Wardani',
    role: 'Bride (Pengantin)',
    location: 'Banjarmasin',
    comment: 'Kak Yunita sangat sabar dan detail banget. Riasan akad aku bener-bener glowing dan dewy tanpa kelihatan tebal. Bertahan dari pagi sampai malam meskipun kena keringat saat acara resepsi outdoor! Sangat recommended!',
    rating: 5
  },
  {
    name: 'Dwi Lestari',
    role: 'Graduation Client (Wisuda)',
    location: 'Marabahan',
    comment: 'Kuasnya wangi dan sponsnya benar-benar baru dibuka dari plastik. Higienitasnya jempolan! Hasil makeup wisuda pas banget dengan warna kebaya saya, banyak yang memuji riasannya rapi dan sangat natural.',
    rating: 5
  },
  {
    name: 'Fitriah Ananda',
    role: 'Pre-wedding Client',
    location: 'Banjarbaru',
    comment: 'Suka sekali dengan kecermatan Kak Yunita pas skin prep. Kulit aku yang cenderung kering disulap jadi super lembap dan hasil foundation-nya nempel mulus seharian. Produk kosmetik yang dipakai bener-bener brand mewah.',
    rating: 5
  }
]

const activeIndex = ref(0)

const nextTestimonial = () => {
  activeIndex.value = (activeIndex.value + 1) % testimonials.length
}

const prevTestimonial = () => {
  activeIndex.value = (activeIndex.value - 1 + testimonials.length) % testimonials.length
}
</script>

<template>
  <section 
    id="testimonials" 
    class="bg-brand-surface py-24 md:py-36 border-t border-brand-sand/50 relative overflow-hidden"
  >
    <!-- Light glowing accent in background -->
    <div class="absolute left-10 bottom-10 w-80 h-80 bg-brand-gold/5 blur-[100px] rounded-full pointer-events-none"></div>

    <div class="max-w-[1280px] mx-auto px-6 md:px-12 relative z-10">
      <!-- Header -->
      <div class="space-y-4 mb-16 text-center">
        <span class="reveal-text text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold block">
          05 // SOCIAL PROOF
        </span>
        <h2 class="reveal-text font-display text-4xl md:text-5xl font-semibold tracking-tight text-brand-charcoal leading-tight">
          Trust & <span class="italic font-normal text-brand-gold">Radiance</span> Stories
        </h2>
      </div>

      <!-- Testimonial Interactive Slider Layout -->
      <div class="reveal-item max-w-4xl mx-auto">
        <div class="relative bg-white border border-brand-sand/50 rounded-brand p-8 md:p-16 shadow-xl min-h-[350px] flex flex-col justify-between">
          
          <!-- Decorative Quote Icon -->
          <div class="absolute right-8 top-8 opacity-[0.08] text-brand-charcoal pointer-events-none">
            <Icon name="lucide:quote" class="w-24 h-24 stroke-[1]" />
          </div>

          <!-- Content Area -->
          <div class="space-y-6">
            <!-- Stars Rating -->
            <div class="flex items-center space-x-1">
              <Icon 
                v-for="star in testimonials[activeIndex].rating" 
                :key="star"
                name="lucide:star" 
                class="w-4 h-4 text-brand-gold fill-brand-gold" 
              />
            </div>

            <!-- Review Text -->
            <p class="font-sans text-sm md:text-base leading-relaxed text-brand-charcoal/80 italic font-medium">
              "{{ testimonials[activeIndex].comment }}"
            </p>
          </div>

          <!-- Author Info & Navigation Controls -->
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-8 border-t border-brand-sand/30 mt-8">
            <!-- Author Profile Details -->
            <div>
              <h4 class="font-display text-lg font-semibold text-brand-charcoal">
                {{ testimonials[activeIndex].name }}
              </h4>
              <p class="font-sans text-[11px] font-bold text-brand-gold uppercase tracking-wider">
                {{ testimonials[activeIndex].role }} &mdash; <span class="text-brand-charcoal/50">{{ testimonials[activeIndex].location }}</span>
              </p>
            </div>

            <!-- Navigation Controls -->
            <div class="flex items-center space-x-4">
              <button 
                @click="prevTestimonial"
                class="w-10 h-10 rounded-brand border border-brand-sand/60 hover:border-brand-gold hover:text-brand-gold flex items-center justify-center transition-colors duration-300"
                aria-label="Previous Testimonial"
              >
                <Icon name="lucide:arrow-left" class="w-4 h-4" />
              </button>
              <span class="font-sans text-xs font-semibold text-brand-charcoal/50 uppercase tracking-widest">
                {{ activeIndex + 1 }} / {{ testimonials.length }}
              </span>
              <button 
                @click="nextTestimonial"
                class="w-10 h-10 rounded-brand border border-brand-sand/60 hover:border-brand-gold hover:text-brand-gold flex items-center justify-center transition-colors duration-300"
                aria-label="Next Testimonial"
              >
                <Icon name="lucide:arrow-right" class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Follows editorial layout system guidelines */
</style>
