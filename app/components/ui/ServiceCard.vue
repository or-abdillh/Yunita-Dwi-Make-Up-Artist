<script setup lang="ts">
interface Props {
  title: string
  price: string
  description: string
  icon: string
  features?: string[]
}

defineProps<Props>()
</script>

<template>
  <div 
    class="flex flex-col bg-brand-surface border border-brand-sand/60 rounded-brand p-8 transition-all duration-500 hover:border-brand-gold hover:-translate-y-1 hover:shadow-lg group"
  >
    <!-- Icon & Header -->
    <div class="flex items-start justify-between mb-8">
      <div class="w-12 h-12 rounded-brand border border-brand-sand flex items-center justify-center text-brand-gold bg-white group-hover:bg-brand-charcoal group-hover:text-brand-beige group-hover:border-brand-charcoal transition-all duration-500">
        <Icon :name="icon" class="w-6 h-6 stroke-[1.25]" />
      </div>
      <div class="text-right">
        <span class="text-[9px] uppercase tracking-[0.2em] text-brand-charcoal/50 block font-bold mb-1">
          Price Starts From
        </span>
        <span class="font-display text-2xl font-semibold text-brand-charcoal group-hover:text-brand-gold transition-colors duration-300">
          {{ price }}
        </span>
      </div>
    </div>

    <!-- Title -->
    <h3 class="font-display text-2xl font-medium tracking-tight text-brand-charcoal mb-3">
      {{ title }}
    </h3>

    <!-- Description -->
    <p class="font-sans text-xs leading-relaxed text-brand-charcoal/70 mb-6">
      {{ description }}
    </p>

    <!-- Divider -->
    <hr class="border-brand-sand/40 my-2" />

    <!-- Features -->
    <ul v-if="features && features.length" class="space-y-3.5 my-6 flex-grow">
      <li 
        v-for="(feature, index) in features" 
        :key="index"
        class="flex items-center text-xs text-brand-charcoal/80"
      >
        <Icon name="lucide:check" class="w-4 h-4 text-brand-gold mr-3 flex-shrink-0 stroke-[2]" />
        <span>{{ feature }}</span>
      </li>
    </ul>

    <!-- Book Service CTA -->
    <div class="mt-auto pt-4">
      <a 
        :href="`https://wa.me/6282255799980?text=Halo%20Yunita%20Dwi%20MUA,%20saya%20tertarik%20untuk%20booking%20layanan%20${encodeURIComponent(title)}.`"
        target="_blank"
        class="inline-flex items-center text-xs font-semibold tracking-widest uppercase text-brand-charcoal group-hover:text-brand-gold transition-colors duration-300"
      >
        <span>Secure Session</span>
        <Icon name="lucide:arrow-right" class="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-2" />
      </a>
    </div>
  </div>
</template>

<style scoped>
/* Follows editorial layout system guidelines */
</style>
