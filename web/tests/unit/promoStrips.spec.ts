import { describe, expect, it } from 'vitest'

import {
  fromDateTimeLocal,
  promoStripSchedule,
  toDateTimeLocal,
} from '~/utils/promo-strips'
import type { PromoStrip } from '~/types/store-content'

function strip(overrides: Partial<PromoStrip> = {}): PromoStrip {
  return {
    id: 1,
    store_id: null,
    text_ar: 'رسالة',
    text_en: null,
    icon: null,
    link: null,
    is_active: true,
    sort_order: 0,
    starts_at: null,
    ends_at: null,
    ...overrides,
  }
}

const now = new Date('2026-09-27T12:00:00+03:00')

describe('promoStripSchedule', () => {
  it('marks an active strip without window as always visible', () => {
    expect(promoStripSchedule(strip(), now).state).toBe('active')
  })

  it('marks an inactive strip as hidden', () => {
    expect(promoStripSchedule(strip({ is_active: false }), now).state).toBe('inactive')
  })

  it('marks a strip whose window starts later as scheduled', () => {
    const result = promoStripSchedule(
      strip({ starts_at: '2026-09-30T09:00:00+03:00' }),
      now,
    )

    expect(result.state).toBe('scheduled')
    expect(result.label).toContain('يبدأ')
  })

  it('marks a strip whose window already ended as expired', () => {
    const result = promoStripSchedule(
      strip({ ends_at: '2026-09-20T09:00:00+03:00' }),
      now,
    )

    expect(result.state).toBe('expired')
    expect(result.label).toContain('انتهى')
  })

  it('marks a strip inside its window as active', () => {
    const result = promoStripSchedule(
      strip({
        starts_at: '2026-09-20T09:00:00+03:00',
        ends_at: '2026-10-20T09:00:00+03:00',
      }),
      now,
    )

    expect(result.state).toBe('active')
  })

  it('ignores unparsable dates instead of throwing', () => {
    expect(promoStripSchedule(strip({ starts_at: 'غير-تاريخ' }), now).state).toBe('active')
    expect(promoStripSchedule(strip({ ends_at: '' }), now).state).toBe('active')
  })
})

describe('date helpers', () => {
  it('toDateTimeLocal renders an empty string for empty or invalid values', () => {
    expect(toDateTimeLocal(null)).toBe('')
    expect(toDateTimeLocal('')).toBe('')
    expect(toDateTimeLocal('غير-تاريخ')).toBe('')
  })

  it('toDateTimeLocal converts an ISO string to the local datetime-local format', () => {
    const value = toDateTimeLocal('2026-09-27T12:00:00+03:00')

    expect(value).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/)

    const [datePart, timePart] = value.split('T')
    const [year, month, day] = datePart.split('-').map(Number)
    const expected = new Date('2026-09-27T12:00:00+03:00')
    expect(year).toBe(expected.getFullYear())
    expect(month).toBe(expected.getMonth() + 1)
    expect(day).toBe(expected.getDate())
    expect(timePart).toBe(
      `${String(expected.getHours()).padStart(2, '0')}:${String(expected.getMinutes()).padStart(2, '0')}`,
    )
  })

  it('fromDateTimeLocal returns null for empty or invalid values', () => {
    expect(fromDateTimeLocal('')).toBeNull()
    expect(fromDateTimeLocal('غير-تاريخ')).toBeNull()
  })

  it('fromDateTimeLocal keeps the same instant picked in the picker', () => {
    const local = toDateTimeLocal('2026-09-27T12:00:00+03:00')
    const back = fromDateTimeLocal(local)

    expect(back).toBe(new Date('2026-09-27T12:00:00+03:00').toISOString())
  })
})
