<template>
  <Transition name="shk-overlay-fade">
    <div
      v-if="visible"
      class="shk-page-overlay"
      role="status"
      aria-live="polite"
      aria-busy="true"
      :aria-label="label || 'جارٍ التحميل'"
    >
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
        <span v-if="label" class="shk-overlay-label">{{ label }}</span>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
/**
 * لودنج يغطي الصفحة بالكامل، لكنه لا يظهر إلا عند تأخّر الرد فعليًا:
 * `delay` هو عتبة التأخير — ما لم يستغرق الطلب هذه المدة فلا يظهر شيء إطلاقًا،
 * و`minDuration` يمنع وميض اللودنج فور ظهوره.
 */
const props = withDefaults(
  defineProps<{
    loading: boolean
    label?: string
    /** عتبة التأخير بالمللي ثانية: لا يظهر اللودنج قبل انقضائها. */
    delay?: number
    /** أقل مدة يبقى فيها اللودنج ظاهرًا بعد ظهوره. */
    minDuration?: number
  }>(),
  { label: '', delay: 600, minDuration: 400 },
)

const visible = ref(false)
let showTimer: ReturnType<typeof setTimeout> | undefined
let hideTimer: ReturnType<typeof setTimeout> | undefined
let shownAt = 0

function clearShowTimer() {
  if (showTimer) {
    clearTimeout(showTimer)
    showTimer = undefined
  }
}

function clearHideTimer() {
  if (hideTimer) {
    clearTimeout(hideTimer)
    hideTimer = undefined
  }
}

watch(
  () => props.loading,
  (loading) => {
    if (loading) {
      clearHideTimer()
      clearShowTimer()

      if (props.delay > 0) {
        showTimer = setTimeout(() => {
          showTimer = undefined
          visible.value = true
          shownAt = Date.now()
        }, props.delay)
        return
      }

      visible.value = true
      shownAt = Date.now()

      return
    }

    clearShowTimer()

    if (!visible.value) {
      return
    }

    const remaining = props.minDuration - (Date.now() - shownAt)

    if (remaining <= 0) {
      visible.value = false
      return
    }

    clearHideTimer()
    hideTimer = setTimeout(() => {
      hideTimer = undefined
      visible.value = false
    }, remaining)
  },
  { immediate: true },
)

onUnmounted(() => {
  clearShowTimer()
  clearHideTimer()
})
</script>

<style scoped>
.shk-page-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--shk-z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--shk-color-surface);
}

.shk-overlay-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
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
  letter-spacing: 0.35em;
  color: var(--shk-color-slate-600);
}

.shk-overlay-spinner {
  margin-top: 1rem;
}

.shk-overlay-label {
  margin-top: 1rem;
  font-size: 0.9rem;
  color: var(--shk-color-slate-600);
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
