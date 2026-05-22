<script setup lang="ts">
import { ref, computed } from 'vue'

const categories = ['All', 'Wedding', 'Graduation', 'Party']
const activeCategory = ref('All')

const portfolioItems = [
  {
    title: 'Traditional Banjarese Bride',
    category: 'Wedding',
    image: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?q=80&w=800&auto=format&fit=crop',
    description: 'Riasan pengantin tradisional Banjar dengan aksen emas berpadu dewy makeup yang tahan lama.'
  },
  {
    title: 'Modern Glam Graduation',
    category: 'Graduation',
    image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=800&auto=format&fit=crop',
    description: 'Tampilan segar nan elegan untuk wisuda dengan penegasan riasan mata dan lipstik satin.'
  },
  {
    title: 'Flawless Soft Wedding Look',
    category: 'Wedding',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop',
    description: 'Tampilan flawless dengan skin-like finish yang natural untuk upacara akad nikah.'
  },
  {
    title: 'Gala Night Classic Red Lip',
    category: 'Party',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop',
    description: 'Eyeliner tegas bernuansa klasik yang dipadukan dengan bibir merah merona nan glamor.'
  },
  {
    title: 'Rustic Intimate Wedding',
    category: 'Wedding',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
    description: 'Riasan pengantin dewy look yang ringan, cocok untuk konsep resepsi outdoor.'
  },
  {
    title: 'Chic Formal Event',
    category: 'Party',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800&auto=format&fit=crop',
    description: 'Gaya riasan elegan bernuansa rosewood hangat untuk pesta pertunangan.'
  }
]

const filteredItems = computed(() => {
  if (activeCategory.value === 'All') {
    return portfolioItems
  }
  return portfolioItems.filter(item => item.category === activeCategory.value)
})

const { refreshReveal } = useScrollReveal()

const setCategory = (cat: string) => {
  activeCategory.value = cat
  // Re-observe animations after grid re-renders
  setTimeout(() => {
    refreshReveal()
  }, 100)
}
</script>

<template>
  <section 
    id="portfolio" 
    class="bg-brand-charcoal text-brand-beige py-24 md:py-36 relative overflow-hidden"
  >
    <!-- Background grid texture to enhance look -->
    <div class="absolute inset-0 opacity-[0.03] pointer-events-none select-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-gold via-transparent to-transparent"></div>
    
    <div class="max-w-[1280px] mx-auto px-6 md:px-12 relative z-10">
      <!-- Section Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div class="space-y-4">
          <span class="reveal-text text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold block">
            02 // THE CANVAS
          </span>
          <h2 class="reveal-text font-display text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
            Editorial <span class="italic font-normal text-brand-gold">Portfolio</span>
          </h2>
        </div>

        <!-- Filter Navigation -->
        <div class="reveal-text flex flex-wrap gap-2 md:gap-4 border-b border-brand-sand/15 pb-2">
          <button
            v-for="cat in categories"
            :key="cat"
            @click="setCategory(cat)"
            class="font-sans text-[10px] md:text-xs font-semibold uppercase tracking-widest px-4 py-2.5 transition-all duration-300 relative"
            :class="activeCategory === cat ? 'text-brand-gold' : 'text-brand-beige/50 hover:text-white'"
          >
            {{ cat }}
            <!-- Active indicator border -->
            <span 
              v-if="activeCategory === cat" 
              class="absolute bottom-0 left-0 w-full h-[1.5px] bg-brand-gold"
            ></span>
          </button>
        </div>
      </div>

      <!-- Asymmetrical Portfolio Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
        <div 
          v-for="(item, index) in filteredItems" 
          :key="item.title"
          class="reveal-item"
          :class="[
            // Asymmetrical heights via grid offset logic for an editorial layout
            index % 3 === 1 ? 'lg:translate-y-8' : '',
            index % 3 === 2 ? 'lg:translate-y-16' : ''
          ]"
        >
          <ui-portfolio-card
            :image="item.image"
            :title="item.title"
            :category="item.category"
            :description="item.description"
          />
        </div>
      </div>

      <!-- Subtle bottom callout for Instagram link -->
      <div class="reveal-text text-center mt-24 lg:mt-32">
        <p class="font-sans text-xs text-brand-beige/50 mb-4 uppercase tracking-[0.15em]">
          Looking for real-time updates?
        </p>
        <a 
          href="https://instagram.com/yunitadwi_makeup" 
          target="_blank" 
          class="inline-flex items-center space-x-3 group"
        >
          <span class="font-display text-lg text-brand-beige group-hover:text-brand-gold transition-colors duration-300">
            @yunitadwi_makeup
          </span>
          <div class="w-8 h-8 rounded-full border border-brand-sand/20 flex items-center justify-center text-brand-beige group-hover:border-brand-gold group-hover:text-brand-gold transition-colors duration-300">
            <Icon name="lucide:arrow-up-right" class="w-4 h-4" />
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Scoped adjustments if any */
</style>
