import { onMounted, onUnmounted, nextTick } from 'vue'

export function useScrollReveal() {
  let observer: IntersectionObserver | null = null

  const observeElements = () => {
    const elements = document.querySelectorAll('.reveal-text, .reveal-item')
    
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer?.unobserve(entry.target) // Animate only once
        }
      })
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px -80px 0px'
    })

    elements.forEach((el) => {
      observer?.observe(el)
    })
  }

  onMounted(() => {
    nextTick(() => {
      observeElements()
    })
  })

  onUnmounted(() => {
    if (observer) {
      observer.disconnect()
    }
  })

  // Expose a method to re-observe (useful after dynamic changes, e.g. filtering gallery)
  const refreshReveal = () => {
    if (observer) {
      observer.disconnect()
    }
    nextTick(() => {
      observeElements()
    })
  }

  return {
    refreshReveal
  }
}
