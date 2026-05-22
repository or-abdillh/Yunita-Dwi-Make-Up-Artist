<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isVisible = ref(true)
const isScrolled = ref(false)
const isDarkNav = ref(false)
const lastScrollPosition = ref(0)
const isMobileMenuOpen = ref(false)

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Services', href: '#services' },
  { name: 'The Process', href: '#process' },
  { name: 'Testimonials', href: '#testimonials' }
]

const handleScroll = () => {
  const currentScroll = window.scrollY
  
  // Scrolled style
  isScrolled.value = currentScroll > 20

  // Hide/Show navbar based on scroll direction
  if (currentScroll < 100) {
    isVisible.value = true
  } else if (currentScroll > lastScrollPosition.value) {
    // Scrolling down - hide navbar
    isVisible.value = false
    isMobileMenuOpen.value = false
  } else {
    // Scrolling up - show navbar
    isVisible.value = true
  }

  // Check if we are in the dark section (#portfolio)
  const portfolioSection = document.getElementById('portfolio')
  if (portfolioSection) {
    const rect = portfolioSection.getBoundingClientRect()
    // If portfolio section is active in the top half of the screen
    if (rect.top <= 80 && rect.bottom >= 80) {
      isDarkNav.value = true
    } else {
      isDarkNav.value = false
    }
  }

  lastScrollPosition.value = currentScroll
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    class="fixed top-0 left-0 w-full z-50 transition-all duration-500"
    :class="[
      isVisible ? 'translate-y-0' : '-translate-y-full',
      isScrolled 
        ? (isDarkNav ? 'nav-glassmorphism-dark py-4 shadow-lg' : 'nav-glassmorphism py-4 shadow-sm') 
        : 'bg-transparent py-6'
    ]"
  >
    <div class="max-w-[1280px] mx-auto px-6 md:px-12 flex items-center justify-between">
      <!-- Logo -->
      <a 
        href="#home" 
        class="font-display text-xl tracking-[0.2em] font-semibold transition-colors duration-300"
        :class="isDarkNav ? 'text-brand-beige' : 'text-brand-charcoal'"
      >
        YUNITA<span class="text-brand-gold">DWI</span>
      </a>

      <!-- Desktop Links -->
      <nav class="hidden md:flex items-center space-x-10">
        <a
          v-for="link in navLinks"
          :key="link.name"
          :href="link.href"
          class="font-sans text-[11px] font-semibold uppercase tracking-widest transition-colors duration-300 hover:text-brand-gold"
          :class="isDarkNav ? 'text-brand-beige/80' : 'text-brand-charcoal/80'"
        >
          {{ link.name }}
        </a>
      </nav>

      <!-- CTA Button Desktop -->
      <div class="hidden md:block">
        <a 
          href="https://wa.me/6282255799980?text=Halo%20Yunita%20Dwi%20MUA,%20saya%20ingin%20konsultasi%20booking%20makeup." 
          target="_blank"
        >
          <ui-base-button :variant="isDarkNav ? 'outline' : 'primary'">
            Book Now
          </ui-base-button>
        </a>
      </div>

      <!-- Hamburger Button (Mobile) -->
      <button
        @click="toggleMobileMenu"
        class="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none"
        aria-label="Toggle Navigation Menu"
      >
        <span 
          class="block w-6 h-0.5 transition-all duration-300"
          :class="[
            isDarkNav ? 'bg-brand-beige' : 'bg-brand-charcoal',
            isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
          ]"
        ></span>
        <span 
          class="block w-6 h-0.5 transition-all duration-300"
          :class="[
            isDarkNav ? 'bg-brand-beige' : 'bg-brand-charcoal',
            isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
          ]"
        ></span>
        <span 
          class="block w-6 h-0.5 transition-all duration-300"
          :class="[
            isDarkNav ? 'bg-brand-beige' : 'bg-brand-charcoal',
            isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
          ]"
        ></span>
      </button>
    </div>

    <!-- Mobile Navigation Drawer -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div 
        v-if="isMobileMenuOpen"
        class="absolute top-full left-0 w-full md:hidden flex flex-col p-6 shadow-xl space-y-4"
        :class="isDarkNav ? 'bg-brand-charcoal border-b border-brand-sand/10' : 'bg-brand-surface border-b border-brand-sand'"
      >
        <a
          v-for="link in navLinks"
          :key="link.name"
          :href="link.href"
          @click="isMobileMenuOpen = false"
          class="font-sans text-xs font-semibold uppercase tracking-widest py-2 transition-colors duration-300"
          :class="isDarkNav ? 'text-brand-beige/90 border-b border-brand-beige/5' : 'text-brand-charcoal/90 border-b border-brand-sand/40'"
        >
          {{ link.name }}
        </a>
        <div class="pt-4">
          <a 
            href="https://wa.me/6282255799980?text=Halo%20Yunita%20Dwi%20MUA,%20saya%20ingin%20konsultasi%20booking%20makeup." 
            target="_blank"
            class="block w-full text-center"
            @click="isMobileMenuOpen = false"
          >
            <ui-base-button variant="primary" class="w-full">
              Book Now
            </ui-base-button>
          </a>
        </div>
      </div>
    </transition>
  </header>
</template>

<style scoped>
/* Individual styles are defined in main.css */
</style>
