<script setup lang="ts">
interface Props {
  image: string
  title: string
  category: string
  description?: string
}

defineProps<Props>()
</script>

<template>
  <div class="relative overflow-hidden group aspect-[4/5] rounded-brand bg-brand-charcoal cursor-pointer">
    <!-- Image -->
    <NuxtImg
      :src="image"
      :alt="title"
      loading="lazy"
      class="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
      placeholder
    />
    
    <!-- Gradient Overlay (Editorial style - subtle dark overlay for readability) -->
    <div class="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>

    <!-- Content (Stacked Serif Typography) -->
    <div class="absolute inset-0 flex flex-col justify-end p-6 md:p-8 text-brand-beige">
      <!-- Section / Category tag with micro-size -->
      <span class="text-[9px] uppercase tracking-[0.25em] font-sans text-brand-gold mb-2 block font-bold">
        {{ category }}
      </span>
      
      <!-- Title in modern Serif -->
      <h3 class="font-display text-2xl md:text-3xl leading-tight font-medium tracking-tight mb-2 group-hover:text-white transition-colors duration-300">
        {{ title }}
      </h3>
      
      <!-- Short description showing on hover -->
      <p 
        v-if="description" 
        class="font-sans text-xs text-brand-beige/70 max-h-0 opacity-0 overflow-hidden transition-all duration-700 ease-in-out group-hover:max-h-16 group-hover:opacity-100 group-hover:mt-1"
      >
        {{ description }}
      </p>
    </div>
  </div>
</template>

<style scoped>
/* Styling matches Design System guidelines */
</style>
