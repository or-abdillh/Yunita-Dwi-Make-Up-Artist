<template>
  <div class="min-h-screen bg-brand-surface selection:bg-brand-beige selection:text-brand-charcoal overflow-x-hidden">
    <!-- Custom Cursor on Desktop -->
    <LayoutCustomCursor />

    <!-- Glassmorphism Navigation Bar -->
    <LayoutNavbar />

    <!-- Main Content Slot -->
    <main>
      <slot />
    </main>

    <!-- Footer -->
    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const route = useRoute()
const siteUrl = 'https://yunitadwi.com' // Production host URL
const canonicalUrl = computed(() => `${siteUrl}${route.path}`)

// Inject dynamic canonical link tags
useHead({
  link: [
    {
      rel: 'canonical',
      href: canonicalUrl
    }
  ]
})

// Set default fallback metadata and template
useSeoMeta({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} | Yunita Dwi MUA` : 'Yunita Dwi MUA | Professional Makeup Artist'
  },
  ogUrl: canonicalUrl,
  ogImage: '/poster.png',
  twitterCard: 'summary_large_image'
})
</script>
