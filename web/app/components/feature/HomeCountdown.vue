<template>
  <div
    class="home-countdown"
    :class="{ 'home-countdown--expired': isExpired }"
    role="timer"
    :aria-label="ariaLabel"
  >
    <VIcon v-if="icon && !isExpired" :icon="icon" size="18" class="home-countdown-icon" />

    <span v-if="isExpired" class="home-countdown-expired">{{ expiredLabel }}</span>

    <template v-else-if="ready">
      <span
        v-for="unit in units"
        :key="unit.key"
        class="home-countdown-unit"
      >
        <span class="home-countdown-value">{{ unit.value }}</span>
        <span class="home-countdown-label">{{ unit.label }}</span>
      </span>
    </template>

    <!-- قبل التركيب (SSR) نعرض مكانًا محجوزًا فقط، فلا تختلف الأرقام بين الخادم والعميل. -->
    <span v-else class="home-countdown-placeholder" aria-hidden="true">—:—:—</span>
  </div>
</template>

<script setup lang="ts">
import { useDirection } from '~/composables/useDirection'

const props = withDefaults(
  defineProps<{
    /** نهاية العرض؛ إن تُرك فارغًا يكون نهاية اليوم الحالي. */
    endsAt?: string | number | Date | null
    icon?: string | null
    expiredLabel?: string
  }>(),
  {
    endsAt: null,
    icon: 'mdi-timer-sand',
    expiredLabel: 'انتهى العرض',
  },
)

const { language } = useDirection()

/** يبقى `null` قبل التركيب (SSR) حتى لا يختلف ناتج الخادم عن العميل. */
const remaining = ref<number | null>(null)
let timer: ReturnType<typeof setInterval> | null = null

function endOfToday(): number {
  const now = new Date()
  const end = new Date(now)
  end.setHours(23, 59, 59, 999)

  return end.getTime()
}

function targetTime(): number {
  if (props.endsAt === null || props.endsAt === undefined || props.endsAt === '') {
    return endOfToday()
  }

  const value = new Date(props.endsAt).getTime()

  return Number.isNaN(value) ? endOfToday() : value
}

function tick(): void {
  remaining.value = Math.max(0, targetTime() - Date.now())
}

onMounted(() => {
  tick()
  timer = setInterval(tick, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
  timer = null
})

const isExpired = computed(() => remaining.value !== null && remaining.value <= 0)

/** هل توفّرت الأرقام بعد التركيب؟ (قبلها يبقى العنصر SSR-safe). */
const ready = computed(() => remaining.value !== null)

const labels = computed(() =>
  language.value === 'en'
    ? { days: 'd', hours: 'h', minutes: 'm', seconds: 's' }
    : { days: 'يوم', hours: 'ساعة', minutes: 'دقيقة', seconds: 'ثانية' },
)

const units = computed(() => {
  const total = Math.floor((remaining.value ?? 0) / 1000)
  const days = Math.floor(total / 86400)
  const hours = Math.floor((total % 86400) / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const seconds = total % 60

  const list = [
    days > 0
      ? { key: 'days', value: String(days).padStart(2, '0'), label: labels.value.days }
      : null,
    { key: 'hours', value: String(hours).padStart(2, '0'), label: labels.value.hours },
    { key: 'minutes', value: String(minutes).padStart(2, '0'), label: labels.value.minutes },
    { key: 'seconds', value: String(seconds).padStart(2, '0'), label: labels.value.seconds },
  ]

  return list.filter((unit): unit is { key: string; value: string; label: string } => unit !== null)
})

const ariaLabel = computed(() => {
  if (isExpired.value) return props.expiredLabel
  if (!ready.value) return props.expiredLabel

  const text = units.value.map((unit) => `${unit.value} ${unit.label}`).join(' ')

  return text || props.expiredLabel
})
</script>

<style scoped>
.home-countdown {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-width: 148px;
  padding: 0.4rem 0.7rem;
  border-radius: var(--shk-radius-full);
  background: var(--shk-color-surface);
  border: 1px solid rgba(198, 40, 40, 0.22);
  box-shadow: var(--shk-shadow-sm);
}

.home-countdown-icon {
  color: #e53935;
}

.home-countdown-unit {
  display: inline-flex;
  align-items: baseline;
  gap: 2px;
}

.home-countdown-value {
  min-width: 1.55rem;
  text-align: center;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  font-size: 0.95rem;
  line-height: 1;
  color: #c62828;
  background: #fdecea;
  border-radius: var(--shk-radius-sm);
  padding: 3px 4px;
}

.home-countdown-placeholder {
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  font-size: 0.95rem;
  line-height: 1;
  color: #c62828;
  opacity: 0.45;
  padding: 3px 4px;
}

.home-countdown-label {
  font-size: 0.66rem;
  font-weight: 600;
  color: var(--shk-color-slate-600);
}

.home-countdown--expired {
  border-color: rgba(14, 24, 32, 0.12);
}

.home-countdown-expired {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--shk-color-slate-600);
}
</style>
