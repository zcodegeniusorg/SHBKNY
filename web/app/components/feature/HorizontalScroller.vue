<template>
  <div class="shk-scroller position-relative">
    <div ref="trackEl" class="shk-scroller-track d-flex gap-3 overflow-x-auto">
      <slot />
    </div>

    <VBtn
      v-if="canScroll"
      icon
      variant="tonal"
      size="small"
      class="shk-scroller-btn"
      :class="prevBtnClass"
      :aria-label="'السابق'"
      @click="scrollBy(-1)"
    >
      <VIcon :icon="prevIcon" size="18" />
    </VBtn>
    <VBtn
      v-if="canScroll"
      icon
      variant="tonal"
      size="small"
      class="shk-scroller-btn"
      :class="nextBtnClass"
      :aria-label="'التالي'"
      @click="scrollBy(1)"
    >
      <VIcon :icon="nextIcon" size="18" />
    </VBtn>
  </div>
</template>

<script setup lang="ts">
import { useDisplay } from 'vuetify'

const trackEl = ref<HTMLElement | null>(null)
const canScroll = ref(false)

const { language } = useDirection()
const { smAndDown } = useDisplay()

// في العربية (RTL) القيم تُعكس تلقائيًا.
const prevIcon = computed(() => (language.value === 'en' ? 'mdi-chevron-left' : 'mdi-chevron-right'))
const nextIcon = computed(() => (language.value === 'en' ? 'mdi-chevron-right' : 'mdi-chevron-left'))

// RTL: scrollLeft سالب، لذا نصعّد المنطق حسب اتجاه اللغة.
const isRTL = computed(() => language.value === 'ar')

const prevBtnClass = computed(() => (isRTL.value ? 'right-0' : 'left-0'))
const nextBtnClass = computed(() => (isRTL.value ? 'left-0' : 'right-0'))

function measure(): void {
  const el = trackEl.value
  if (!el) return
  canScroll.value = el.scrollWidth > el.clientWidth + 4
}

function scrollBy(direction: number): void {
  const el = trackEl.value
  if (!el) return
  const amount = el.clientWidth * 0.8
  const delta = isRTL.value ? -direction * amount : direction * amount
  el.scrollBy({ left: delta, behavior: 'smooth' })
}

onMounted(() => {
  measure()
  window.addEventListener('resize', measure)
})

onUnmounted(() => {
  window.removeEventListener('resize', measure)
})

watch(smAndDown, () => measure())
</script>

<style scoped>
.shk-scroller {
  margin-inline: 0;
}

.shk-scroller-track {
  scroll-behavior: smooth;
  scrollbar-width: none;
  -ms-overflow-style: none;
  padding-block: 8px;
  padding-inline: 2px;
}

.shk-scroller-track::-webkit-scrollbar {
  display: none;
}

.shk-scroller-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
  background: rgba(255, 255, 255, 0.95) !important;
  backdrop-filter: blur(8px);
  box-shadow: var(--shk-shadow-md) !important;
  border: 1px solid rgba(0, 36, 60, 0.1) !important;
  transition:
    background var(--shk-duration-fast) ease,
    box-shadow var(--shk-duration-fast) ease,
    transform var(--shk-duration-fast) var(--shk-ease-spring) !important;
}

.shk-scroller-btn:hover {
  background: #fff !important;
  box-shadow: var(--shk-shadow-lg) !important;
  transform: translateY(-50%) scale(1.06) !important;
}

.right-0 { right: -4px; }
.left-0 { left: -4px; }
</style>