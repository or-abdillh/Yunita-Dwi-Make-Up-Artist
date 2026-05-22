<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const dotX = ref(-100)
const dotY = ref(-100)
const ringX = ref(-100)
const ringY = ref(-100)
const isHovering = ref(false)
const isMobile = ref(true)

const updateCursor = (e: MouseEvent) => {
  dotX.value = e.clientX
  dotY.value = e.clientY
  
  // Custom delayed lag effect for the outer ring
  ringX.value = e.clientX
  ringY.value = e.clientY
}

const checkHover = (e: MouseEvent) => {
  const target = e.target as HTMLElement | null
  if (!target) return

  const isInteractive = 
    target.tagName === 'A' || 
    target.tagName === 'BUTTON' || 
    target.closest('a') || 
    target.closest('button') || 
    target.closest('[role="button"]') ||
    target.classList.contains('cursor-pointer') ||
    window.getComputedStyle(target).cursor === 'pointer'

  isHovering.value = !!isInteractive
}

onMounted(() => {
  // Simple check for touch screen / mobile screen
  isMobile.value = window.matchMedia('(max-width: 1023px)').matches || ('ontouchstart' in window)

  if (!isMobile.value) {
    window.addEventListener('mousemove', updateCursor)
    window.addEventListener('mouseover', checkHover)
  }
})

onUnmounted(() => {
  if (!isMobile.value) {
    window.removeEventListener('mousemove', updateCursor)
    window.removeEventListener('mouseover', checkHover)
  }
})
</script>

<template>
  <ClientOnly>
    <div v-if="!isMobile" class="pointer-events-none select-none">
      <div 
        class="custom-cursor" 
        :class="{ 'custom-cursor-hover': isHovering }"
        :style="{ transform: `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)` }"
      ></div>
      <div 
        class="custom-cursor-ring" 
        :class="{ 'custom-cursor-ring-hover': isHovering }"
        :style="{ transform: `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)` }"
      ></div>
    </div>
  </ClientOnly>
</template>

<style scoped>
/* Individual styles are defined in main.css */
</style>
