import { describe, expect, it } from 'vitest'

import { mountWithVuetify } from '../helpers/mount'
import HomeHero from '../../app/components/feature/HomeHero.vue'
import BannerSlider from '../../app/components/feature/BannerSlider.vue'
import BannerSlide from '../../app/components/feature/BannerSlide.vue'
import BannerSlideMedia from '../../app/components/feature/BannerSlideMedia.vue'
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
  tiles?: HomeHeroTile[]
  categories?: typeof categories
  canBecomeMerchant?: boolean
}) {
  return mountWithVuetify(HomeHero, {
    props: {
      banner: props.banner ?? null,
      tiles: props.tiles ?? [],
      categories: props.categories ?? categories,
      canBecomeMerchant: props.canBecomeMerchant ?? true,
    },
    global: {
      components: { BannerSlider, BannerSlide, BannerSlideMedia },
      stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } },
    },
  })
}

describe('HomeHero', () => {
  it('uses the same title band for image and fallback tiles without decorative icons', () => {
    const wrapper = mountHero({ tiles: [tile({ image: '/cover.png', link: '/products' }), tile({ key: 'plain' })] })
    const tiles = wrapper.findAll('.hero-tile')
    expect(tiles[0].classes()).toContain('hero-tile--image')
    expect(tiles[0].find('.hero-tile-body').exists()).toBe(true)
    expect(tiles[0].find('.hero-tile-cta').text()).toBe('تسوّق الآن')
    expect(tiles[0].find('.hero-tile-icon').exists()).toBe(false)
    expect(tiles[1].find('.hero-tile-scrim').exists()).toBe(false)
    wrapper.unmount()
  })

  it('shows the category side navigation with a link per category', () => {
    const wrapper = mountHero({})

    expect(wrapper.find('.home-hero-nav').exists()).toBe(true)
    const links = wrapper.findAll('.home-hero-nav-item')
    expect(links).toHaveLength(2)
    expect(links[0].attributes('href')).toBe('/categories/electronics')
    expect(links[1].text()).toContain('أزياء')
  })

  it('falls back to a value panel with CTAs when there is no banner', () => {
    const wrapper = mountHero({ banner: null })

    expect(wrapper.find('.home-hero-fallback').exists()).toBe(true)
    expect(wrapper.find('.shk-banner-slider').exists()).toBe(false)
    expect(wrapper.findComponent({ name: 'VBtn' }).exists()).toBe(true)
    expect(wrapper.findAllComponents({ name: 'VBtn' })).toHaveLength(2)
    expect(wrapper.text()).toContain('تسوّق')
  })

  it('hides the merchant CTA for a store owner', () => {
    const wrapper = mountHero({ banner: null, canBecomeMerchant: false })

    const ctas = wrapper.findAllComponents({ name: 'VBtn' })
    expect(ctas).toHaveLength(1)
  })

  it('renders the main banner inside the slider', () => {
    const wrapper = mountHero({ banner: banner() })

    expect(wrapper.find('.home-hero-fallback').exists()).toBe(false)
    expect(wrapper.find('.shk-banner-slider').exists()).toBe(true)
    expect(wrapper.find('.banner-slide').exists()).toBe(true)
    expect(wrapper.text()).toContain('بانر المنصة')
  })

  it('renders the side tiles with their text', () => {
    const wrapper = mountHero({ tiles: [tile(), tile({ key: 't2', title: 'نقاط SHBKNY' })] })

    const tiles = wrapper.findAll('.hero-tile')
    expect(tiles).toHaveLength(2)
    expect(tiles[0].text()).toContain('توصيل مجاني')
    expect(tiles[1].text()).toContain('نقاط SHBKNY')
  })

  it('does not render the tiles container when there are no tiles', () => {
    const wrapper = mountHero({ tiles: [] })

    expect(wrapper.find('.home-hero-tiles').exists()).toBe(false)
  })
})
