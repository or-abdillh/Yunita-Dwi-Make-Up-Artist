<script setup lang="ts">
const steps = [
  {
    num: '01',
    title: 'Individual Skin Preparation',
    desc: 'Kami melakukan analisis singkat kondisi dan jenis kulit Anda sebelum makeup dimulai. Aplikasi pelembap premium & primer hidrasi booster menjamin kosmetik menempel sempurna dan tidak retak.'
  },
  {
    num: '02',
    title: 'Strict Sanitization Protocol',
    desc: 'Higienitas adalah komitmen utama kami. Seluruh kuas disterilkan menggunakan UV sterilizer box sebelum digunakan. Kami menggunakan spatula pencampur stainless steel serta aplikator maskara & lipstik sekali pakai.'
  },
  {
    num: '03',
    title: 'Curated Luxury Products',
    desc: 'Hanya menggunakan kosmetik mewah bersertifikat BPOM (seperti Dior, Estée Lauder, Chanel, & Cle de Peau). Meminimalkan risiko alergi/iritasi kulit di tengah suhu tropis berkelembapan tinggi.'
  },
  {
    num: '04',
    title: 'High-Definition Precision Layering',
    desc: 'Teknik layering tipis dewy-finish namun memiliki daya tutup tinggi (high coverage). Memberikan tampilan mulus tanpa riasan dempul yang tebal ketika dipandang langsung maupun di kamera.'
  }
]
</script>

<template>
  <section 
    id="process" 
    class="bg-brand-surface py-24 md:py-36 border-t border-brand-sand/50 relative overflow-hidden"
  >
    <!-- Background textures/decorations -->
    <div class="absolute right-0 top-1/4 w-72 h-72 bg-brand-gold/3 blur-[90px] rounded-full pointer-events-none"></div>

    <div class="max-w-[1280px] mx-auto px-6 md:px-12 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <!-- Left Sticky Panel: Large narrative typography -->
        <div class="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
          <span class="reveal-text text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold block">
            04 // THE PROCESS
          </span>
          <h2 class="reveal-text font-display text-4xl md:text-5xl font-semibold tracking-tight text-brand-charcoal leading-[1.15]">
            Artisanal <span class="italic font-normal text-brand-gold">Craftsmanship</span> & Care
          </h2>
          <p class="reveal-text font-sans text-xs md:text-sm leading-relaxed text-brand-charcoal/70 max-w-sm">
            Dibalik riasan yang anggun terdapat serangkaian prosedur disiplin yang mengutamakan kesehatan kulit Anda. Kami memadukan sains kebersihan dan estetika seni rupa modern.
          </p>
          <div class="reveal-text pt-6 hidden lg:block">
            <div class="w-16 h-[1px] bg-brand-gold mb-4"></div>
            <p class="font-sans text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/50">
              Safe & Pristine Artistry
            </p>
          </div>
        </div>

        <!-- Right Panel: Step blocks -->
        <div class="lg:col-span-7 space-y-12">
          <div 
            v-for="(step, index) in steps" 
            :key="step.num"
            class="reveal-item flex gap-6 md:gap-8 pb-8 border-b border-brand-sand/65 last:border-0 last:pb-0"
          >
            <!-- Step Number with thin Gold font -->
            <div class="font-display text-4xl md:text-5xl font-semibold text-brand-gold leading-none">
              {{ step.num }}
            </div>
            
            <!-- Step Details -->
            <div class="space-y-3">
              <h3 class="font-display text-xl md:text-2xl font-medium tracking-tight text-brand-charcoal">
                {{ step.title }}
              </h3>
              <p class="font-sans text-xs leading-relaxed text-brand-charcoal/70 max-w-xl">
                {{ step.desc }}
              </p>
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
