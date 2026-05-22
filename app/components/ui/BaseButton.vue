<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'outline'
  type?: 'button' | 'submit'
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  type: 'button',
  disabled: false
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    class="relative inline-flex items-center justify-center px-8 py-3.5 font-sans text-xs font-semibold uppercase tracking-wider transition-all duration-500 ease-out rounded-brand min-h-[44px] min-w-[44px] select-none disabled:opacity-50 disabled:pointer-events-none"
    :class="[
      variant === 'primary' 
        ? 'bg-brand-gold text-brand-charcoal hover:bg-[#c29f2e] hover:tracking-widest animate-shimmer' 
        : '',
      variant === 'outline' 
        ? 'border border-brand-gold text-brand-gold bg-transparent hover:bg-brand-gold hover:text-brand-charcoal hover:tracking-widest' 
        : '',
      variant === 'secondary'
        ? 'bg-brand-charcoal text-brand-beige border border-brand-charcoal hover:bg-transparent hover:text-brand-charcoal hover:border-brand-charcoal hover:tracking-widest'
        : ''
    ]"
  >
    <span>
      <slot />
    </span>
  </button>
</template>

<style scoped>
/* Shimmer styling is inherited from main.css */
</style>
