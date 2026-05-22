<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="bg-brand-charcoal text-brand-beige border-t border-brand-sand/10 pt-24 pb-12 relative overflow-hidden">
    <!-- Subtle golden glow element in background -->
    <div class="absolute -right-40 -bottom-40 w-96 h-96 bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
    
    <div class="max-w-[1280px] mx-auto px-6 md:px-12">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-16">
        <!-- Logo and Brand statement -->
        <div class="md:col-span-5 space-y-6">
          <h2 class="font-display text-3xl tracking-[0.2em] font-semibold text-white">
            YUNITA<span class="text-brand-gold">DWI</span>
          </h2>
          <p class="font-sans text-xs leading-relaxed text-brand-beige/65 max-w-sm">
            Digital Beauty Atelier memposisikan kecantikan Anda pada tingkat seni tertinggi. Menghadirkan riasan premium yang memancarkan kilau alami Anda di Kalimantan Selatan.
          </p>
          <!-- Social Icons -->
          <div class="flex items-center space-x-6 pt-2">
            <a 
              href="https://instagram.com/yunitadwi_makeup" 
              target="_blank" 
              class="w-9 h-9 border border-brand-beige/20 hover:border-brand-gold hover:text-brand-gold rounded-brand flex items-center justify-center transition-colors duration-300"
              aria-label="Instagram"
            >
              <Icon name="lucide:instagram" class="w-4 h-4" />
            </a>
            <a 
              href="https://wa.me/6282255799980?text=Halo%20Yunita%20Dwi%20MUA,%20saya%20ingin%20konsultasi%20booking%20makeup." 
              target="_blank" 
              class="w-9 h-9 border border-brand-beige/20 hover:border-brand-gold hover:text-brand-gold rounded-brand flex items-center justify-center transition-colors duration-300"
              aria-label="WhatsApp"
            >
              <Icon name="lucide:phone" class="w-4 h-4" />
            </a>
            <a 
              href="mailto:yunitadwi.mua@gmail.com" 
              class="w-9 h-9 border border-brand-beige/20 hover:border-brand-gold hover:text-brand-gold rounded-brand flex items-center justify-center transition-colors duration-300"
              aria-label="Email"
            >
              <Icon name="lucide:mail" class="w-4 h-4" />
            </a>
          </div>
        </div>

        <!-- Links -->
        <div class="md:col-span-3 space-y-4">
          <h3 class="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
            Navigation
          </h3>
          <ul class="space-y-2.5">
            <li>
              <a href="#home" class="font-sans text-xs text-brand-beige/70 hover:text-brand-gold transition-colors duration-300">
                Home
              </a>
            </li>
            <li>
              <a href="#portfolio" class="font-sans text-xs text-brand-beige/70 hover:text-brand-gold transition-colors duration-300">
                Portfolio Gallery
              </a>
            </li>
            <li>
              <a href="#services" class="font-sans text-xs text-brand-beige/70 hover:text-brand-gold transition-colors duration-300">
                Services & Pricing
              </a>
            </li>
            <li>
              <a href="#process" class="font-sans text-xs text-brand-beige/70 hover:text-brand-gold transition-colors duration-300">
                The Process (Trust)
              </a>
            </li>
            <li>
              <a href="#testimonials" class="font-sans text-xs text-brand-beige/70 hover:text-brand-gold transition-colors duration-300">
                Testimonials
              </a>
            </li>
          </ul>
        </div>

        <!-- Studio & Contact Information -->
        <div class="md:col-span-4 space-y-4">
          <h3 class="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
            Atelier Address
          </h3>
          <p class="font-sans text-xs leading-relaxed text-brand-beige/70">
            Jalan Veteran, Marabahan<br />
            Kabupaten Barito Kuala, Banjarmasin Metro Area<br />
            Kalimantan Selatan, Indonesia
          </p>
          <div class="pt-2 space-y-2">
            <div class="flex items-center text-xs text-brand-beige/70">
              <Icon name="lucide:clock" class="w-4 h-4 text-brand-gold mr-3" />
              <span>By Appointment Only</span>
            </div>
            <div class="flex items-center text-xs text-brand-beige/70">
              <Icon name="lucide:sparkles" class="w-4 h-4 text-brand-gold mr-3" />
              <span>Special Moment & Wedding Specialist</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Divider -->
      <hr class="border-brand-sand/10 my-8" />

      <!-- Bottom Credits -->
      <div class="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 text-[10px] text-brand-beige/40 uppercase tracking-widest font-medium">
        <div>
          &copy; {{ currentYear }} Yunita Dwi MUA. All Rights Reserved.
        </div>
        <div class="flex items-center space-x-1">
          <span>Crafted with</span>
          <Icon name="lucide:heart" class="w-3.5 h-3.5 text-brand-gold fill-brand-gold/20" />
          <span>for The Radiance.</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* Follows editorial layout system guidelines */
</style>
