<script setup lang="ts">
// Initialize the editorial scroll reveal animations
useScrollReveal()

// SEO Best Practices - Custom Title & Meta tags for the Landing Page
useSeoMeta({
  title: 'Professional Makeup Artist Banjarmasin & Marabahan',
  ogTitle: 'Yunita Dwi MUA | Professional Makeup Artist Kalsel',
  description: 'Digital Beauty Atelier oleh Yunita Dwi MUA. Menyediakan jasa tata rias premium, higienis, dan tahan lama untuk Pernikahan (Wedding), Wisuda (Graduation), dan Event Formal di Marabahan & Banjarmasin.',
  ogDescription: 'Temukan kemewahan riasan professional dengan standar higienitas tertinggi oleh Yunita Dwi MUA.',
  ogImage: '/poster.png',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Yunita Dwi MUA | Professional Makeup Artist Kalsel',
  twitterDescription: 'Digital Beauty Atelier oleh Yunita Dwi MUA. Spesialis wedding, graduation, dan formal event.',
  twitterImage: '/poster.png'
})

// Set native HTML properties like lang
useHead({
  htmlAttrs: {
    lang: 'id'
  },
  link: [
    {
      rel: 'icon',
      type: 'image/png',
      href: '/logo.png'
    }
  ]
})
</script>

<template>
  <div class="relative min-h-screen">
    <!-- Hero Section -->
    <SectionsHero />

    <!-- Portfolio Section -->
    <SectionsPortfolio />

    <!-- Services & Pricing Section -->
    <SectionsServices />

    <!-- Process & Sanitization Section -->
    <SectionsProcess />

    <!-- Testimonials Section -->
    <SectionsTestimonials />
  </div>
</template>

<style scoped>
/* Page transition and editorial space settings */
</style>
