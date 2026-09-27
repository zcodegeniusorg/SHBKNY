<template>
  <Transition name="shk-overlay-fade">
    <div v-if="visible" class="shk-global-overlay">
      <div class="shk-overlay-content">
        <div class="shk-overlay-logo">
          <span class="shk-overlay-brand">شبك<span>ني</span></span>
          <span class="shk-overlay-latin">SHBKNY</span>
        </div>
        <VProgressCircular
          indeterminate
          :size="44"
          :width="4"
          color="accent"
          class="shk-overlay-spinner"
        />
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { useLoadingStore } from '~/stores/loading'

const loadingStore = useLoadingStore()
const visible = ref(false)
let hideTimer: ReturnType<typeof setTimeout> | undefined

watch(
  () => loadingStore.showOverlay,
  (show) => {
    if (show) {
      if (hideTimer) {
        clearTimeout(hideTimer)
        hideTimer = undefined
      }
      visible.value = true
      return
    }

    hideTimer = setTimeout(() => {
      hideTimer = undefined
      visible.value = false
    }, 250)
  },
  { immediate: true },
)

onMounted(() => {
  nextTick(() => {
    loadingStore.setAppReady()
  })
})

onUnmounted(() => {
  if (hideTimer) clearTimeout(hideTimer)
})
</script>

<style scoped>
.shk-global-overlay {
  position: fixed;
  inset: 0;
  z-index: 999999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--shk-color-surface);
}

.shk-overlay-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.shk-overlay-logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
}

.shk-overlay-brand {
  font-size: 2rem;
  font-weight: 800;
  color: var(--shk-color-ink);
  line-height: 1;
}

.shk-overlay-brand span {
  color: var(--shk-color-accent);
}

.shk-overlay-latin {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing:0.35em;
  color: var(--shk-color-slate-600);
}

.shk-overlay-spinner {
  margin-top: 0.5rem;
}

.shk-overlay-fade-enter-active,
.shk-overlay-fade-leave-active {
  transition: opacity 0.25s ease;
}

.shk-overlay-fade-enter-from,
.shk-overlay-fade-leave-to {
  opacity: 0;
}
</style>
