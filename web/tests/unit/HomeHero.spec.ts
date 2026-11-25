import { describe, expect, it, vi } from 'vitest'
import HomeHero from '../../app/components/feature/HomeHero.vue'
import type { HomeBanner } from '../../app/types/home'
import { mountWithVuetify } from '../helpers/mount'

function banner(overrides: Partial<HomeBanner> = {}): HomeBanner {
  return {
    id: 1, store_id: null, name_ar: 'عرض متجر فعلي', name_en: null,
    image_desktop: '/banners/desktop.png', image_mobile: '/banners/mobile.png',
    link: '/stores/example', is_active: true, sort_order: 1, ...overrides,
  }
}

function mountHero(props: { banners?: HomeBanner[]; canBecomeMerchant?: boolean } = {}) {
  return mountWithVuetify(HomeHero, {
    props,
    global: { stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } } },
  })
}

describe('HomeHero', () => {
  it('opens on the brand composition even when there is an active promotion', () => {
    const wrapper = mountHero({ banners: [banner()] })
    expect(wrapper.get('h1').text()).toBe('SHBKNY')
    expect(wrapper.get('img.hero-bg').attributes('src')).toBe('/images/hero-skyline.jpg')
    expect(wrapper.find('.hero-phone-frame').exists()).toBe(true)
    expect(wrapper.get('.hero-cta').attributes('href')).toBe('/products')
    expect(wrapper.findAll('a.hero-action').map(link => link.attributes('href')))
      .toEqual(['/products', '/store/create', '/account/influencer'])
    wrapper.unmount()
  })

  it('opens the actual offer destination and supplies the image for each viewport', async () => {
    const wrapper = mountHero({ banners: [banner()] })
    await wrapper.get('.hero-arrow--end').trigger('click')

    expect(wrapper.get('h2').text()).toBe('عرض متجر فعلي')
    expect(wrapper.get('img.hero-bg').attributes('src')).toContain('/banners/desktop.png')
    expect(wrapper.get('source').attributes('srcset')).toContain('/banners/mobile.png')
    expect(wrapper.get('.hero-cta').attributes('href')).toBe('/stores/example')
    expect(wrapper.find('.hero-phone-frame').exists()).toBe(false)
    expect(wrapper.findAll('.hero-dot')).toHaveLength(2)
    wrapper.unmount()
  })

  it('supports a mobile-only offer without adding controls for empty or inactive banners', async () => {
    const wrapper = mountHero({
      banners: [
        banner({ id: 1, image_desktop: null, link: null }),
        banner({ id: 2, is_active: false }),
        banner({ id: 3, image_desktop: null, image_mobile: null }),
      ],
    })
    expect(wrapper.findAll('.hero-dot')).toHaveLength(2)
    await wrapper.findAll('.hero-dot')[1]!.trigger('click')
    expect(wrapper.get('img.hero-bg').attributes('src')).toContain('/banners/mobile.png')
    expect(wrapper.find('.hero-cta').exists()).toBe(false)
    await wrapper.get('img.hero-bg').trigger('error')
    expect(wrapper.get('img.hero-bg').attributes('src')).toBe('/images/hero-skyline.jpg')
    wrapper.unmount()
  })

  it('does not show a store application link to an existing merchant', () => {
    const wrapper = mountHero({ canBecomeMerchant: false })
    expect(wrapper.find('a[href="/store/create"]').exists()).toBe(false)
    expect(wrapper.find('.hero-dots').exists()).toBe(false)
    wrapper.unmount()
  })

  it('pauses rotation when requested and can resume it', async () => {
    vi.useFakeTimers()
    const wrapper = mountHero({ banners: [banner()] })
    try {
      await wrapper.get('.hero-play').trigger('click')
      await vi.advanceTimersByTimeAsync(6500)
      expect(wrapper.get('img.hero-bg').attributes('src')).toBe('/images/hero-skyline.jpg')

      await wrapper.get('.hero-play').trigger('click')
      await vi.advanceTimersByTimeAsync(6500)
      expect(wrapper.get('img.hero-bg').attributes('src')).toContain('/banners/desktop.png')
    } finally {
      wrapper.unmount()
      vi.useRealTimers()
    }
  })
})
