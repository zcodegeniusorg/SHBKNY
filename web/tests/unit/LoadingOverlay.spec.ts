import { describe, expect, it, vi } from 'vitest'

import { mountWithVuetify } from '../helpers/mount'
import LoadingOverlay from '../../app/components/base/LoadingOverlay.vue'

function mountOverlay(props: Record<string, unknown> = {}) {
  return mountWithVuetify(LoadingOverlay, {
    props: { loading: false, delay: 600, minDuration: 400, ...props },
    global: { stubs: { Transition: false } },
  })
}

describe('LoadingOverlay', () => {
  it('stays hidden while the response is still within the delay threshold', async () => {
    vi.useFakeTimers()

    try {
      const wrapper = mountOverlay({ loading: true })

      await vi.advanceTimersByTimeAsync(599)
      expect(wrapper.find('.shk-page-overlay').exists()).toBe(false)

      await vi.advanceTimersByTimeAsync(1)
      expect(wrapper.find('.shk-page-overlay').exists()).toBe(true)
      expect(wrapper.find('.shk-overlay-brand').text()).toBe('شبكني')
      expect(wrapper.find('.shk-page-overlay').attributes('aria-busy')).toBe('true')
    } finally {
      vi.useRealTimers()
    }
  })

  it('never appears when the response arrives before the threshold', async () => {
    vi.useFakeTimers()

    try {
      const wrapper = mountOverlay({ loading: true })

      await vi.advanceTimersByTimeAsync(200)
      await wrapper.setProps({ loading: false })
      await vi.advanceTimersByTimeAsync(1000)

      expect(wrapper.find('.shk-page-overlay').exists()).toBe(false)
    } finally {
      vi.useRealTimers()
    }
  })

  it('keeps the overlay for at least `minDuration` once it has appeared', async () => {
    vi.useFakeTimers()

    try {
      const wrapper = mountOverlay({ loading: true })

      await vi.advanceTimersByTimeAsync(600)
      expect(wrapper.find('.shk-page-overlay').exists()).toBe(true)

      await wrapper.setProps({ loading: false })
      expect(wrapper.find('.shk-page-overlay').exists()).toBe(true)

      await vi.advanceTimersByTimeAsync(400)
      expect(wrapper.find('.shk-page-overlay').exists()).toBe(false)
    } finally {
      vi.useRealTimers()
    }
  })

  it('shows nothing and no label while idle', () => {
    const wrapper = mountOverlay()

    expect(wrapper.find('.shk-page-overlay').exists()).toBe(false)
    expect(wrapper.find('.shk-overlay-label').exists()).toBe(false)
  })

  it('renders the label when one is provided', async () => {
    vi.useFakeTimers()

    try {
      const wrapper = mountOverlay({ loading: true, label: 'جارٍ تحميل البانر…' })

      await vi.advanceTimersByTimeAsync(600)
      expect(wrapper.find('.shk-overlay-label').text()).toBe('جارٍ تحميل البانر…')
    } finally {
      vi.useRealTimers()
    }
  })
})
