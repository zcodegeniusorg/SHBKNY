import { describe, expect, it } from 'vitest'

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

  it('renders the three feature chips with their icons', () => {
    const wrapper = mountHero({})

    const features = wrapper.findAll('.hero-feature')
    expect(features).toHaveLength(3)
    expect(features[0].text()).toContain('تسوّق')
    expect(features[1].text()).toContain('أفتح متجرك')
    expect(features[2].text()).toContain('سوّق واربح')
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

  it('shows the phone mockup only when there is no admin banner', () => {
    const withoutBanner = mountHero({})
    expect(withoutBanner.find('.hero-phone').exists()).toBe(true)
    withoutBanner.unmount()

    const withBanner = mountHero({ banners: [banner()] })
    expect(withBanner.find('.hero-phone').exists()).toBe(false)
    withBanner.unmount()
  })

  it('uses the admin banner image as the hero background', () => {
    const wrapper = mountHero({ banners: [banner()] })

    const bg = wrapper.find('.hero-bg').attributes('style') ?? ''
    expect(bg).toContain('/banners/desktop.png')
    expect(wrapper.find('.hero-title').text()).toBe('بانر المنصة')
    wrapper.unmount()
  })

  it('renders the slider arrows and the indicator dots', () => {
    const wrapper = mountHero({ banners: [banner(), banner({ id: 2, name_ar: 'بانر ثانٍ' })] })

    expect(wrapper.find('.hero-arrow--start').exists()).toBe(true)
    expect(wrapper.find('.hero-arrow--end').exists()).toBe(true)
    expect(wrapper.findAll('.hero-dot')).toHaveLength(2)
    wrapper.unmount()
  })

  it('moves to the next slide when the next arrow is clicked', async () => {
    const wrapper = mountHero({ banners: [banner(), banner({ id: 2, name_ar: 'بانر ثانٍ' })] })

    await wrapper.find('.hero-arrow--end').trigger('click')

    expect(wrapper.find('.hero-title').text()).toBe('بانر ثانٍ')
    wrapper.unmount()
  })

  it('keeps the title of the first slide by default', () => {
    const wrapper = mountHero({ banners: [banner(), banner({ id: 2, name_ar: 'بانر ثانٍ' })] })

    expect(wrapper.find('.hero-title').text()).toBe('بانر المنصة')
    expect(wrapper.findAll('.hero-dot')[0].classes()).toContain('hero-dot--active')
    wrapper.unmount()
  })
})
