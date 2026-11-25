import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { mountWithVuetify } from '../helpers/mount'
import PromoStripBar from '../../app/components/feature/PromoStripBar.vue'
import type { HomePromoStrip } from '../../app/types/home'

const track = vi.fn()

vi.mock('~/composables/useAnalytics', () => ({
  useAnalytics: () => ({ track }),
}))

function strip(overrides: Partial<HomePromoStrip> = {}): HomePromoStrip {
  return {
    id: 1,
    store_id: null,
    text_ar: 'خصم 20% هذا الأسبوع',
    text_en: '20% off this week',
    icon: 'mdi-sale-outline',
    link: '/products',
    is_active: true,
    sort_order: 1,
    starts_at: null,
    ends_at: null,
    created_at: null,
    updated_at: null,
    ...overrides,
  }
}

function mountBar(props: { strips: HomePromoStrip[]; scope?: number | string | null }) {
  return mountWithVuetify(PromoStripBar, {
    props,
    global: {
      stubs: {
        NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' },
      },
    },
  })
}

describe('PromoStripBar', () => {
  beforeEach(() => {
    track.mockClear()
    window.localStorage.clear()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders nothing when there are no strips', () => {
    const wrapper = mountBar({ strips: [] })

    expect(wrapper.find('.shk-promo-strip').exists()).toBe(false)
  })

  it('renders the arabic text by default', () => {
    const wrapper = mountBar({ strips: [strip()] })

    expect(wrapper.text()).toContain('خصم 20% هذا الأسبوع')
  })

  it('renders an internal link through NuxtLink', () => {
    const wrapper = mountBar({ strips: [strip()] })

    expect(wrapper.find('.promo-strip-text').attributes('href')).toBe('/products')
  })

  it('renders an external link as a real anchor pointing at the URL', () => {
    const wrapper = mountBar({ strips: [strip({ link: 'https://example.com' })] })

    expect(wrapper.find('.promo-strip-text').element.tagName).toBe('A')
    expect(wrapper.find('.promo-strip-text').attributes('href')).toBe('https://example.com')
  })

  it.each([null, 'javascript:alert(1)', '//unapproved.example'])('renders a strip without a usable link as plain text (%s)', (link) => {
    const wrapper = mountBar({ strips: [strip({ link })] })

    expect(wrapper.find('.promo-strip-text').element.tagName).toBe('SPAN')
    wrapper.unmount()
  })

  it('rotates the active strip every four seconds', async () => {
    const wrapper = mountBar({
      strips: [strip({ id: 1 }), strip({ id: 2, text_ar: 'شحن مجاني' })],
    })

    expect(wrapper.find('.promo-strip-item--active').text()).toContain('خصم 20% هذا الأسبوع')

    vi.advanceTimersByTime(4000)
    await wrapper.vm.$nextTick()

    expect(wrapper.find('.promo-strip-item--active').text()).toContain('شحن مجاني')
  })

  it('moves to the next strip when the next arrow is clicked', async () => {
    const wrapper = mountBar({
      strips: [strip({ id: 1 }), strip({ id: 2, text_ar: 'شحن مجاني' })],
    })

    await wrapper.find('button[aria-label="الإعلان التالي"]').trigger('click')

    expect(wrapper.find('.promo-strip-item--active').text()).toContain('شحن مجاني')
  })

  it('does not rotate a single strip', async () => {
    const wrapper = mountBar({ strips: [strip()] })

    vi.advanceTimersByTime(12000)
    await wrapper.vm.$nextTick()

    expect(wrapper.find('.promo-strip-item--active').text()).toContain('خصم 20% هذا الأسبوع')
    expect(vi.getTimerCount()).toBe(0)
  })

  it('hides a dismissed strip and persists it in localStorage', async () => {
    const wrapper = mountBar({
      strips: [strip({ id: 1 }), strip({ id: 2, text_ar: 'شحن مجاني' })],
    })

    await wrapper.find('button[aria-label="إخفاء الشريط"]').trigger('click')
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).not.toContain('خصم 20% هذا الأسبوع')
    expect(wrapper.text()).toContain('شحن مجاني')
    expect(window.localStorage.getItem('shbkny.promo_strips.dismissed')).toBe('[1]')
  })

  it('skips strips dismissed in a previous visit', async () => {
    window.localStorage.setItem('shbkny.promo_strips.dismissed', '[1]')

    const wrapper = mountBar({
      strips: [strip({ id: 1 }), strip({ id: 2, text_ar: 'شحن مجاني' })],
    })
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).not.toContain('خصم 20% هذا الأسبوع')
    expect(wrapper.text()).toContain('شحن مجاني')
  })

  it('offers a restore action when every strip was dismissed', async () => {
    window.localStorage.setItem('shbkny.promo_strips.dismissed', '[1,2]')

    const wrapper = mountBar({ strips: [strip({ id: 1 }), strip({ id: 2 })] })
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('إظهار الإعلانات')

    await wrapper.find('.promo-strip--muted button').trigger('click')
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('خصم 20% هذا الأسبوع')
    expect(window.localStorage.getItem('shbkny.promo_strips.dismissed')).toBeNull()
  })

  it('keeps dismissal of a store strip separate from the platform strip', async () => {
    window.localStorage.setItem('shbkny.promo_strips.dismissed', '[1]')

    const wrapper = mountBar({ strips: [strip({ id: 1 })], scope: 7 })
    await wrapper.vm.$nextTick()

    // المفتاح الافتراضي (المنصة) مُغلق، لكن نطاق المتجر 7 مستقل عنه
    expect(wrapper.text()).toContain('خصم 20% هذا الأسبوع')

    await wrapper.find('button[aria-label="إخفاء الشريط"]').trigger('click')
    await wrapper.vm.$nextTick()

    expect(window.localStorage.getItem('shbkny.promo_strips.store.7')).toBe('[1]')
    expect(window.localStorage.getItem('shbkny.promo_strips.dismissed')).toBe('[1]')
  })

  it('tracks an impression on mount and a click on the message', async () => {
    const wrapper = mountBar({ strips: [strip()] })

    expect(track).toHaveBeenCalledWith('banner_impression', { position: 'promo_strip', strip_id: 1, scope: 'platform' })

    await wrapper.find('.promo-strip-text').trigger('click')

    expect(track).toHaveBeenCalledWith('banner_click', { position: 'promo_strip', strip_id: 1, scope: 'platform' })
  })
})
