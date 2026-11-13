<template>
  <div class="shk-scroller position-relative">
    <div 
      ref="trackEl" 
      class="shk-scroller-track d-flex overflow-x-auto"
      @mousedown="onMouseDown"
      @mouseleave="onMouseLeave"
      @mouseup="onMouseUp"
      @mousemove="onMouseMove"
    >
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

const props = withDefaults(defineProps<{
  to?: string
  label?: string
}>(), {
  to: undefined,
  label: 'عرض الكل',
})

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

// --- Drag to Scroll ---
let isDown = false
let startX = 0
let scrollLeftPos = 0
let hasMoved = false // للتمييز بين السحب والنقر
const DRAG_THRESHOLD = 8 // بكسل

function onMouseDown(e: MouseEvent) {
  if (!trackEl.value) return
  isDown = true
  hasMoved = false
  startX = e.pageX - trackEl.value.offsetLeft
  scrollLeftPos = trackEl.value.scrollLeft
}

function onMouseLeave() {
  isDown = false
  hasMoved = false
  if (trackEl.value) trackEl.value.classList.remove('is-dragging')
}

function onMouseUp() {
  isDown = false
  hasMoved = false
  if (trackEl.value) trackEl.value.classList.remove('is-dragging')
}

function onMouseMove(e: MouseEvent) {
  if (!isDown || !trackEl.value) return
  const x = e.pageX - trackEl.value.offsetLeft
  const walk = x - startX
  // فقط ابدأ السحب بعد تجاوز الحد الأدنى
  if (!hasMoved && Math.abs(walk) < DRAG_THRESHOLD) return
  e.preventDefault()
  hasMoved = true
  trackEl.value.classList.add('is-dragging')
  trackEl.value.scrollLeft = scrollLeftPos - walk * 1.5
}

watch(smAndDown, () => measure())
</script>

<style scoped>
.shk-scroller {
  margin-inline: -4px;
}

.shk-scroller-track {
  /* `gap-6` ليست صنفًا في Vuetify (يوجد `ga-*` فقط)، فالمسافة تُعرَّف هنا
     وإلا التصقت الكروت ببعضها في كل الأقسام الأفقية. */
  gap: var(--shk-space-2xl);
  scroll-behavior: smooth;
  scrollbar-width: none;
  -ms-overflow-style: none;
  padding-block: 14px;
  padding-inline: 4px;
  cursor: grab;
}

.shk-scroller-track.is-dragging {
  cursor: grabbing;
  scroll-behavior: auto; /* لتعطيل الانزلاق الناعم أثناء السحب ليكون سريعاً */
  user-select: none;
}

.shk-scroller-track.is-dragging > * {
  pointer-events: none; /* لمنع النقر على الكروت أثناء السحب */
}

.shk-scroller-track::-webkit-scrollbar {
  display: none;
}

@media (max-width: 600px) {
  .shk-scroller-track {
    gap: var(--shk-space-lg);
  }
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

/* ─── View All Card ─── */
.scroller-view-all-card {
  flex-shrink: 0;
  width: 140px;
  min-height: 200px;
  border-radius: 20px;
  border: 2px dashed rgba(0, 160, 187, 0.25);
  background: rgba(0, 160, 187, 0.03);
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  cursor: pointer;
}

.scroller-view-all-card:hover {
  background: rgba(0, 160, 187, 0.08);
  border-color: rgba(0, 160, 187, 0.5);
  transform: scale(1.03);
  box-shadow: 0 8px 20px rgba(0, 160, 187, 0.12);
}

.scroller-view-all-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.scroller-view-all-icon {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(0, 160, 187, 0.1);
  border: 1.5px solid rgba(0, 160, 187, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--shk-color-accent);
  transition: all 0.3s ease;
}

.scroller-view-all-card:hover .scroller-view-all-icon {
  background: var(--shk-color-accent, #007F91);
  color: #fff;
  border-color: transparent;
  box-shadow: 0 4px 12px rgba(0, 160, 187, 0.3);
}

.scroller-view-all-text {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--shk-color-accent);
  text-align: center;
}
@media (max-width: 839.98px) {
  .shk-scroller-btn { display: none; }
}
</style>
