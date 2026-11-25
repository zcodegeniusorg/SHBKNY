<template>
  <div v-if="visible.length" class="shk-promo-strip">
    <div
      class="promo-strip"
      role="region"
      :aria-label="labels.region"
      @mouseenter="pause"
      @mouseleave="resume"
      @focusin="pause"
      @focusout="resume"
    >
      <!-- شارة «إعلانات متحركة» -->
      <span class="promo-strip-badge">
        <VIcon icon="mdi-bullhorn" size="13" class="me-1" />
        {{ labels.badge }}
        <button
          type="button"
          class="promo-strip-close"
          :aria-label="labels.dismiss"
          @click="dismiss"
        >
          <VIcon icon="mdi-close" size="13" />
        </button>
      </span>

      <!-- شريط الرسائل المتحرك -->
      <div class="promo-strip-body">
        <div class="promo-strip-track">
          <template v-for="(group, gi) in trackGroups" :key="gi">
            <span
              v-for="item in group"
              :key="`${gi}-${item.id}`"
              class="promo-strip-item"
              :class="{ 'promo-strip-item--active': item.id === current?.id }"
              :aria-hidden="gi ? 'true' : undefined"
            >
              <VIcon v-if="item.icon" :icon="item.icon" size="15" class="promo-strip-icon" />
              <component
                :is="resolveLink(item.link)"
                v-bind="linkAttrs(item.link, gi > 0)"
                class="promo-strip-text"
                @click="publicLink(item.link) && onClick(item)"
              >
                <b class="promo-strip-lead">{{ splitText(textOf(item)).lead }}</b>
                <span>{{ splitText(textOf(item)).rest }}</span>
              </component>
              <span class="promo-strip-sep" aria-hidden="true">|</span>
            </span>
          </template>
        </div>
      </div>

      <!-- سهم التقدّم -->
      <button type="button" class="promo-strip-nav" :aria-label="labels.next" @click="next">
        <VIcon icon="mdi-chevron-double-left" size="20" />
      </button>
    </div>
  </div>

  <div v-else-if="dismissedCount" class="shk-promo-strip">
    <div class="promo-strip promo-strip--muted d-flex align-center justify-end ga-2 px-3 py-1">
      <VBtn variant="text" size="x-small" :prepend-icon="'mdi-refresh'" @click="restore">
        {{ labels.restore }}
      </VBtn>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { HomePromoStrip } from '~/types/home'
import { useDirection } from '~/composables/useDirection'
import { useAnalytics } from '~/composables/useAnalytics'
import { publicLink } from '~/utils/public-link'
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
    ? {
        region: 'Store announcements',
        badge: 'Moving ads',
        dismiss: 'Dismiss announcement',
        restore: 'Show announcements',
        next: 'Next announcement',
      }
    : {
        region: 'إعلانات المتجر',
        badge: 'إعلانات متحركة',
        dismiss: 'إخفاء الشريط',
        restore: 'إظهار الإعلانات',
        next: 'الإعلان التالي',
      },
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
const dismissedCount = computed(() => dismissed.value.length)

/** القائمة مُكرَّرة مرتين ليتمرّ الشريط بلا انقطاع. */
const trackGroups = computed<HomePromoStrip[][]>(() =>
  visible.value.length ? [visible.value, visible.value] : [],
)

function textOf(strip: HomePromoStrip): string {
  return promoStripText(strip, language.value)
}

/** يفصل اسم العلامة/المتجر (ذهبي) عن باقي النص (أبيض). */
function splitText(value: string): { lead: string; rest: string } {
  const match = value.match(/^(.+?)\s*(?:[-—–:]|،)\s*(.*)$/)
  if (!match) return { lead: value, rest: '' }
  return { lead: match[1] ?? '', rest: match[2] ?? '' }
}

function resolveLink(value: string | null): string {
  const link = publicLink(value)
  return link ? (link.startsWith('/') ? 'NuxtLink' : 'a') : 'span'
}

function linkAttrs(value: string | null, duplicate: boolean) {
  const link = publicLink(value)
  if (!link) return undefined
  const tabindex = duplicate ? -1 : undefined
  return link.startsWith('/') ? { to: link, tabindex } : { href: link, tabindex, rel: 'noopener' }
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

function next(): void {
  if (!visible.value.length) return
  activeIndex.value = (activeIndex.value + 1) % visible.value.length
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

function onClick(strip: HomePromoStrip): void {
  analytics.track('banner_click', {
    position: 'promo_strip',
    strip_id: strip.id,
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
/* ═══ الشريط ═══ */
.shk-promo-strip {
  padding: .45rem 1rem 0;
  background: transparent;
}

.promo-strip {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 34px;
  background: var(--shk-color-navy-900);
  border-radius: var(--shk-radius-full);
  padding-inline: 0.5rem 0.75rem;
  overflow: hidden;
  max-width: var(--shk-container-max-width);
  margin-inline: auto;
}

.promo-strip--muted {
  min-height: 32px;
  background: var(--shk-color-surface);
  border-radius: var(--shk-radius-md);
}

/* شارة حمراء «إعلانات متحركة» */
.promo-strip-badge {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  background: #9E0A0A;
  color: #fff;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.22rem 0.7rem;
  border-radius: var(--shk-radius-full);
  white-space: nowrap;
}

.promo-strip-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  margin-inline-start: 0.3rem;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.18);
  color: #fff;
  cursor: pointer;
  padding: 0;
  transition: background 0.15s ease;
}

.promo-strip-close:hover {
  background: rgba(255, 255, 255, 0.35);
}

/* الرسائل */
.promo-strip-body {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  mask-image: linear-gradient(to left, transparent 0, #000 18px);
}

.promo-strip-track {
  display: flex;
  align-items: center;
  gap: 0;
  width: max-content;
  animation: shk-marquee 38s linear infinite;
}

.promo-strip:hover .promo-strip-track,
.promo-strip:focus-within .promo-strip-track {
  animation-play-state: paused;
}

.promo-strip-item {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.9);
  white-space: nowrap;
}

.promo-strip-icon {
  color: var(--shk-color-gold-300);
}

.promo-strip-text {
  color: rgba(255, 255, 255, 0.92);
  font-weight: 500;
  text-decoration: none;
  display: inline-flex;
  align-items: baseline;
  gap: 0.35rem;
}

.promo-strip-lead {
  color: var(--shk-color-gold-200);
  font-weight: 800;
}

.promo-strip-item--active .promo-strip-text {
  color: #fff;
}

.promo-strip-sep {
  color: rgba(255, 255, 255, 0.28);
  margin-inline: 0.7rem;
  font-size: 0.9rem;
}

/* سهم التقدّم */
.promo-strip-nav {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 50%;
  background: rgba(223, 170, 89, 0.16);
  color: var(--shk-color-gold-200);
  cursor: pointer;
  transition: background 0.15s ease;
}

.promo-strip-nav:hover {
  background: rgba(223, 170, 89, 0.35);
  color: #fff;
}

@media (prefers-reduced-motion: reduce) {
  .promo-strip-track {
    animation: none;
  }
}
</style>
