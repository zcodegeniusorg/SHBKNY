import { describe, expect, it, vi } from 'vitest'

import { mountWithVuetify } from '../helpers/mount'
import HomeHero from '../../app/components/feature/HomeHero.vue'
import type { HomeBanner, HomeHeroTile } from '../../app/types/home'

function banner(overrides: Partial<HomeBanner> = {}): HomeBanner {
  return {
    id: 1,
    store_id: null,
    name_ar: 'بانر المنصة',
    name_en: 'Platform banner',
    image_desktop: '/banners/desktop.png',
    image_mobile: '/banners/mobile.png',
    link: '/products',
    is_active: true,
    sort_order: 1,
    ...overrides,
  }
}

function tile(overrides: Partial<HomeHeroTile> = {}): HomeHeroTile {
  return {
    key: 't1',
    title: 'توصيل مجاني',
    text: 'للطلبات فوق 500 ج.م',
    icon: 'mdi-truck-fast-outline',
    ...overrides,
  }
}

const categories = [
  { id: 1, name: 'إلكترونيات', slug: 'electronics', icon: 'mdi-laptop' },
  { id: 2, name: 'أزياء', slug: 'fashion', icon: null },
]

function mountHero(props: {
  banner?: HomeBanner | null
  banners?: HomeBanner[]
  tiles?: HomeHeroTile[]
  categories?: typeof categories
  canBecomeMerchant?: boolean
}) {
  return mountWithVuetify(HomeHero, {
    props: {
      banner: props.banner ?? null,
      banners: props.banners ?? [],
      tiles: props.tiles ?? [],
      categories: props.categories ?? categories,
      canBecomeMerchant: props.canBecomeMerchant ?? true,
    },
    global: {
      stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } },
    },
  })
}

describe('HomeHero', () => {
  it('renders the default brand composition from the design mockup', () => {
    const wrapper = mountHero({})

    expect(wrapper.find('.home-hero').exists()).toBe(true)
    expect(wrapper.find('.hero-title').text()).toBe('SHBKNY')
    expect(wrapper.text()).toContain('المنصة التجارية')
    expect(wrapper.text()).toContain('الشاملة')
    wrapper.unmount()
  })

  it('renders the three quick actions linking to shop, store creation and influencer pages', () => {
    const wrapper = mountHero({})

    const actions = wrapper.findAll('.hero-action')
    expect(actions).toHaveLength(3)
    expect(actions[0]!.text()).toContain('تسوّق')
    expect(actions[0]!.attributes('href')).toBe('/products')
    expect(actions[1]!.text()).toContain('أفتح متجرك')
    expect(actions[1]!.attributes('href')).toBe('/stores/create')
    expect(actions[2]!.text()).toContain('سوّق واربح')
    expect(actions[2]!.attributes('href')).toBe('/account/influencer')
    wrapper.unmount()
  })

  it('renders the primary call to action linking to the products page', () => {
    const wrapper = mountHero({})

    const cta = wrapper.find('.hero-cta')
    expect(cta.exists()).toBe(true)
    expect(cta.text()).toContain('ابدأ الآن')
    expect(cta.attributes('href')).toBe('/products')
    wrapper.unmount()
  })

  it('always shows the phone mockup, with or without an admin banner', () => {
    const withoutBanner = mountHero({})
    expect(withoutBanner.find('.hero-phone-frame').exists()).toBe(true)
    withoutBanner.unmount()

    const withBanner = mountHero({ banners: [banner()] })
    expect(withBanner.find('.hero-phone-frame').exists()).toBe(true)
    withBanner.unmount()
  })

  it('falls back to the static hero image when there is no banner', () => {
    const wrapper = mountHero({})

    expect(wrapper.find('.hero-bg').attributes('style')).toContain('/images/hero-skyline.jpg')
    wrapper.unmount()
  })

  it('uses the admin banner image as the hero background and keeps the brand title', () => {
    const wrapper = mountHero({ banners: [banner()] })

    const bg = wrapper.find('.hero-bg').attributes('style') ?? ''
    expect(bg).toContain('/banners/desktop.png')
    expect(wrapper.find('.hero-title').text()).toBe('SHBKNY')
    wrapper.unmount()
  })

  it('uses the single `banner` prop when the slider list is empty and skips inactive banners', () => {
    const single = mountHero({ banner: banner({ image_desktop: '/banners/single.png' }) })
    expect(single.find('.hero-bg').attributes('style')).toContain('/banners/single.png')
    single.unmount()

    const inactive = mountHero({ banners: [banner({ is_active: false, image_desktop: '/banners/off.png' })] })
    expect(inactive.find('.hero-bg').attributes('style')).toContain('/images/hero-skyline.jpg')
    inactive.unmount()
  })

  it('renders the slider arrows and at least four indicator dots', () => {
    const wrapper = mountHero({ banners: [banner(), banner({ id: 2, image_desktop: '/banners/second.png' })] })

    expect(wrapper.find('.hero-arrow--start').exists()).toBe(true)
    expect(wrapper.find('.hero-arrow--end').exists()).toBe(true)
    expect(wrapper.findAll('.hero-dot')).toHaveLength(4)
    wrapper.unmount()
  })

  it('moves to the next slide when the next arrow is clicked', async () => {
    const wrapper = mountHero({ banners: [banner(), banner({ id: 2, image_desktop: '/banners/second.png' })] })

    await wrapper.find('.hero-arrow--end').trigger('click')

    expect(wrapper.find('.hero-bg').attributes('style')).toContain('/banners/second.png')
    expect(wrapper.findAll('.hero-dot')[1]!.classes()).toContain('hero-dot--active')
    wrapper.unmount()
  })

  it('wraps to the last slide when the previous arrow is clicked on the first slide', async () => {
    const wrapper = mountHero({ banners: [banner(), banner({ id: 2, image_desktop: '/banners/second.png' })] })

    await wrapper.find('.hero-arrow--start').trigger('click')

    expect(wrapper.find('.hero-bg').attributes('style')).toContain('/banners/second.png')
    wrapper.unmount()
  })

  it('jumps to a slide when its dot is clicked', async () => {
    const wrapper = mountHero({ banners: [banner(), banner({ id: 2, image_desktop: '/banners/second.png' })] })

    await wrapper.findAll('.hero-dot')[1]!.trigger('click')

    expect(wrapper.find('.hero-bg').attributes('style')).toContain('/banners/second.png')
    wrapper.unmount()
  })

  it('shows the first slide by default and advances automatically', async () => {
    vi.useFakeTimers()
    try {
      const wrapper = mountHero({ banners: [banner(), banner({ id: 2, image_desktop: '/banners/second.png' })] })

      expect(wrapper.find('.hero-bg').attributes('style')).toContain('/banners/desktop.png')
      expect(wrapper.findAll('.hero-dot')[0]!.classes()).toContain('hero-dot--active')

      await vi.advanceTimersByTimeAsync(4500)

      expect(wrapper.find('.hero-bg').attributes('style')).toContain('/banners/second.png')
      wrapper.unmount()
    } finally {
      vi.useRealTimers()
    }
  })
})
