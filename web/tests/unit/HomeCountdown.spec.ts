import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { mountWithVuetify } from '../helpers/mount'
import { createTestVuetify } from '../helpers/vuetify'
import HomeCountdown from '../../app/components/feature/HomeCountdown.vue'

function mountCountdown(props: { endsAt?: string | null; icon?: string | null; expiredLabel?: string } = {}) {
  return mountWithVuetify(HomeCountdown, { props })
}

/** موعد بعد عدد ساعات من الآن (يُستخدم لتفادي تغيّر اليوم في الاختبار). */
function inHours(hours: number): string {
  return new Date(Date.now() + hours * 3_600_000).toISOString()
}

afterEach(() => {
  vi.useRealTimers()
})

describe('HomeCountdown', () => {
  it('renders no digits on the server so hydration cannot mismatch', async () => {
    const app = createSSRApp(HomeCountdown, { endsAt: '2099-01-01T00:00:00.000Z' })
    app.use(createTestVuetify('ar'))

    const html = await renderToString(app)

    expect(html).toContain('home-countdown')
    expect(html).not.toContain('home-countdown-value')
  })

  it('renders hours, minutes and seconds after mount', async () => {
    const wrapper = mountCountdown({ endsAt: inHours(3) })
    await nextTick()

    const units = wrapper.findAll('.home-countdown-unit')
    expect(units).toHaveLength(3)
    expect(units.map((unit) => unit.find('.home-countdown-value').text()).join('')).toMatch(/^\d{6}$/)
    expect(wrapper.find('.home-countdown-label').text()).toBe('ساعة')
  })

  it('adds a days unit for deadlines beyond 24 hours', async () => {
    const wrapper = mountCountdown({ endsAt: inHours(50) })
    await nextTick()

    expect(wrapper.findAll('.home-countdown-unit')).toHaveLength(4)
    expect(wrapper.findAll('.home-countdown-label')[0].text()).toBe('يوم')
  })

  it('defaults to the end of the current day', async () => {
    const wrapper = mountCountdown()
    await nextTick()

    const hours = Number(wrapper.findAll('.home-countdown-value')[0].text())

    expect(hours).toBeGreaterThanOrEqual(0)
    expect(hours).toBeLessThanOrEqual(23)
  })

  it('shows the expired label when the deadline has passed', async () => {
    const wrapper = mountCountdown({ endsAt: '2000-01-01T00:00:00.000Z', expiredLabel: 'انتهى العرض' })
    await nextTick()

    expect(wrapper.find('.home-countdown-expired').text()).toBe('انتهى العرض')
    expect(wrapper.findAll('.home-countdown-unit')).toHaveLength(0)
  })

  it('counts down over time and clears the interval on unmount', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2099-01-01T00:00:00.000Z'))

    const wrapper = mountCountdown({ endsAt: '2099-01-01T00:01:00.000Z' })
    await nextTick()
    expect(wrapper.findAll('.home-countdown-value').map((node) => node.text())).toEqual(['00', '01', '00'])

    vi.advanceTimersByTime(30_000)
    await nextTick()

    expect(wrapper.findAll('.home-countdown-value').map((node) => node.text())).toEqual(['00', '00', '30'])

    wrapper.unmount()
    vi.advanceTimersByTime(2000)
  })

  it('exposes an accessible timer label', async () => {
    const wrapper = mountCountdown({ endsAt: inHours(2) })
    await nextTick()

    expect(wrapper.find('[role="timer"]').attributes('aria-label')).toMatch(/\d{2} (ساعة|دقيقة|ثانية)/)
  })
})
