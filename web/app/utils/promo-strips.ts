import type { PromoStrip } from '~/types/store-content'

const DISMISSED_KEY = 'shbkny.promo_strips.dismissed'
const STORE_DISMISSED_KEY = 'shbkny.promo_strips.store'

function storage(): Storage | null {
  if (typeof window === 'undefined') return null

  return window.localStorage
}

/** مفتاح الإغلاقات: افتراضي للمنصة، ومفصول لكل متجر حتى لا تتداخل الإغلاقات. */
export function dismissedStripsKey(scope?: number | string | null): string {
  return scope ? `${STORE_DISMISSED_KEY}.${scope}` : DISMISSED_KEY
}

/** معرّفات الشرائط التي أغلقها الزائر — تبقى مخفية له حتى لو نشر التاجر شرائط جديدة. */
export function readDismissedStrips(scope?: number | string | null): number[] {
  const value = storage()?.getItem(dismissedStripsKey(scope))
  if (!value) return []

  try {
    const parsed: unknown = JSON.parse(value)
    if (!Array.isArray(parsed)) return []

    return parsed.filter((item): item is number => typeof item === 'number')
  } catch {
    return []
  }
}

export function writeDismissedStrips(ids: number[], scope?: number | string | null): void {
  const store = storage()
  if (!store) return

  const key = dismissedStripsKey(scope)

  if (ids.length === 0) {
    store.removeItem(key)
    return
  }

  store.setItem(key, JSON.stringify(ids))
}

/** شريط حسب لغة الواجهة مع الرجوع للعربي. */
export function promoStripText(strip: PromoStrip, language: 'ar' | 'en'): string {
  if (language === 'en' && strip.text_en?.trim()) return strip.text_en.trim()

  return strip.text_ar
}

export type PromoStripState = 'active' | 'inactive' | 'scheduled' | 'expired'

export interface PromoStripSchedule {
  state: PromoStripState
  label: string
  badge: { label: string; color: string }
}

const STATES: Record<PromoStripState, PromoStripSchedule['badge']> = {
  active: { label: 'ظاهر الآن', color: 'success' },
  inactive: { label: 'مخفي', color: 'info' },
  scheduled: { label: 'مجدول', color: 'warning' },
  expired: { label: 'منتهي', color: 'error' },
}

function formatStamp(value: string): string {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat('ar-KW', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(date)
}

/** حالة الشريط ونافذته الزمنية عند لحظة معيّنة (مرساة زمنية للاختبار). */
export function promoStripSchedule(strip: PromoStrip, now: Date): PromoStripSchedule {
  if (!strip.is_active) {
    return { state: 'inactive', label: 'مخفي', badge: STATES.inactive }
  }

  const startsAt = strip.starts_at ? new Date(strip.starts_at) : null
  const endsAt = strip.ends_at ? new Date(strip.ends_at) : null

  if (startsAt && !Number.isNaN(startsAt.getTime()) && startsAt > now) {
    return {
      state: 'scheduled',
      label: `يبدأ ${formatStamp(strip.starts_at as string)}`,
      badge: STATES.scheduled,
    }
  }

  if (endsAt && !Number.isNaN(endsAt.getTime()) && endsAt < now) {
    return {
      state: 'expired',
      label: `انتهى ${formatStamp(strip.ends_at as string)}`,
      badge: STATES.expired,
    }
  }

  return { state: 'active', label: 'دائم', badge: STATES.active }
}

/** ISO القادم من الـBackend إلى صيغة حقل `datetime-local` (توقيت المتصفح). */
export function toDateTimeLocal(value: string | null | undefined): string {
  if (!value) return ''

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''

  const pad = (part: number): string => String(part).padStart(2, '0')

  return [
    date.getFullYear(),
    '-',
    pad(date.getMonth() + 1),
    '-',
    pad(date.getDate()),
    'T',
    pad(date.getHours()),
    ':',
    pad(date.getMinutes()),
  ].join('')
}

/** حقل `datetime-local` إلى ISO صريح مع الإزاحة الزمنية — يحفظ اللحظة نفسها مهما كانت لغة المتصفح. */
export function fromDateTimeLocal(value: string): string | null {
  if (!value) return null

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null

  return date.toISOString()
}
