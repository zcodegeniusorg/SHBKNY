<template>
  <div v-if="visible.length" class="shk-promo-strip">
    <VContainer :max-width="'var(--shk-container-max-width)'">
      <div
        class="promo-strip d-flex align-center ga-3 px-4 py-2"
        role="region"
        :aria-label="labels.region"
        @mouseenter="pause"
        @mouseleave="resume"
        @focusin="pause"
        @focusout="resume"
      >
        <VIcon v-if="current?.icon" :icon="current.icon" size="18" class="promo-strip-icon" />

        <div class="promo-strip-body flex-grow-1" aria-live="polite">
          <component
            :is="current?.link ? resolveLink(current.link) : 'span'"
            v-bind="current?.link ? { to: current.link } : {}"
            class="promo-strip-text text-body-2 font-weight-semibold text-decoration-none"
            @click="onClick"
          >
            {{ text }}
          </component>
        </div>

        <div v-if="visible.length > 1" class="promo-strip-dots d-flex align-center ga-1">
          <button
            v-for="(item, index) in visible"
            :key="item.id"
            type="button"
            class="promo-strip-dot"
            :class="{ 'promo-strip-dot--active': index === activeIndex }"
            :aria-label="`${labels.message} ${index + 1}`"
            :aria-current="index === activeIndex"
            @click="goTo(index)"
          />
        </div>

        <VBtn
          icon="mdi-close"
          variant="text"
          size="x-small"
          density="comfortable"
          :aria-label="labels.dismiss"
          @click="dismiss"
        />
      </div>
    </VContainer>
  </div>

  <div v-else-if="dismissedCount" class="shk-promo-strip">
    <VContainer :max-width="'var(--shk-container-max-width)'">
      <div class="promo-strip promo-strip--muted d-flex align-center justify-end ga-2 px-4 py-1">
        <VBtn variant="text" size="x-small" :prepend-icon="'mdi-refresh'" @click="restore">
          {{ labels.restore }}
        </VBtn>
      </div>
    </VContainer>
  </div>
</template>

<script setup lang="ts">
import type { HomePromoStrip } from '~/types/home'
import { useDirection } from '~/composables/useDirection'
import { useAnalytics } from '~/composables/useAnalytics'
import {
  promoStripText,
  readDismissedStrips,
  writeDismissedStrips,
} from '~/utils/promo-strips'

const props = withDefaults(
  defineProps<{
    strips: HomePromoStrip[]
    /** معرّف المتجر/الصفحة لفصل مفاتيح الإغلاق عن شريط المنصة. */
    scope?: number | string | null
  }>(),
  { scope: null },
)

const ROTATE_MS = 4000

const { language } = useDirection()
const analytics = useAnalytics()

const labels = computed(() =>
  language.value === 'en'
    ? { region: 'Store announcements', message: 'Announcement', dismiss: 'Dismiss announcement', restore: 'Show announcements' }
    : { region: 'إعلانات المتجر', message: 'إعلان', dismiss: 'إخفاء الشريط', restore: 'إظهار الإعلانات' },
)

const dismissed = ref<number[]>([])
const mounted = ref(false)
const activeIndex = ref(0)
const paused = ref(false)
const reduceMotion = ref(false)
let timer: ReturnType<typeof setInterval> | null = null

const visible = computed<HomePromoStrip[]>(() =>
  mounted.value ? props.strips.filter((strip) => !dismissed.value.includes(strip.id)) : props.strips,
)

const current = computed<HomePromoStrip | null>(() => visible.value[activeIndex.value] ?? null)
const text = computed(() => (current.value ? promoStripText(current.value, language.value) : ''))
const dismissedCount = computed(() => dismissed.value.length)

function resolveLink(link: string): string {
  return link.startsWith('/') ? 'NuxtLink' : 'a'
}

function stop(): void {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

function play(): void {
  stop()
  if (reduceMotion.value || paused.value || visible.value.length < 2) return

  timer = setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % visible.value.length
  }, ROTATE_MS)
}

function pause(): void {
  paused.value = true
  stop()
}

function resume(): void {
  paused.value = false
  play()
}

function goTo(index: number): void {
  activeIndex.value = index
  play()
}

function dismiss(): void {
  const id = current.value?.id
  if (!id) return

  dismissed.value = [...dismissed.value, id]
  writeDismissedStrips(dismissed.value, props.scope)
  activeIndex.value = 0
  play()

  analytics.track('banner_impression', { position: 'promo_strip_dismiss', strip_id: id, scope: props.scope ?? 'platform' })
}

function restore(): void {
  dismissed.value = []
  writeDismissedStrips([], props.scope)
  activeIndex.value = 0
  play()
}

function onClick(): void {
  analytics.track('banner_click', {
    position: 'promo_strip',
    strip_id: current.value?.id ?? 0,
    scope: props.scope ?? 'platform',
  })
}

watch(visible, () => {
  if (activeIndex.value >= visible.value.length) activeIndex.value = 0
  play()
})

onMounted(() => {
  dismissed.value = readDismissedStrips(props.scope)
  mounted.value = true

  reduceMotion.value =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false

  analytics.track('banner_impression', {
    position: 'promo_strip',
    strip_id: visible.value[0]?.id ?? 0,
    scope: props.scope ?? 'platform',
  })

  play()
})

onBeforeUnmount(stop)
</script>

<style scoped>
.shk-promo-strip {
  padding-top: var(--shk-space-xs);
}

.promo-strip {
  min-height: 44px;
  background: var(--shk-color-surface);
  border: 1px solid rgba(0, 160, 187, 0.18);
  border-radius: var(--shk-radius-lg);
  box-shadow: var(--shk-shadow-sm);
}

.promo-strip--muted {
  min-height: 32px;
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}

.promo-strip-icon {
  color: var(--shk-color-accent);
}

.promo-strip-body {
  min-width: 0;
  overflow: hidden;
}

.promo-strip-text {
  color: var(--shk-color-ink);
}

.promo-strip-dot {
  width: 6px;
  height: 6px;
  padding: 0;
  border: none;
  border-radius: var(--shk-radius-full);
  background: rgba(0, 36, 60, 0.18);
  cursor: pointer;
  transition: background var(--shk-duration-fast) ease, width var(--shk-duration-fast) ease;
}

.promo-strip-dot--active {
  width: 16px;
  background: var(--shk-color-accent);
}
</style>
