import { describe, expect, it } from 'vitest'

import { mountWithVuetify } from '../helpers/mount'
import HomeProductShelf from '../../app/components/feature/HomeProductShelf.vue'
import HomeWideBanner from '../../app/components/feature/HomeWideBanner.vue'
import BannerSlider from '../../app/components/feature/BannerSlider.vue'
import BannerSlide from '../../app/components/feature/BannerSlide.vue'
import BannerSlideMedia from '../../app/components/feature/BannerSlideMedia.vue'
import ProductCard from '../../app/components/feature/ProductCard.vue'
import SectionHeading from '../../app/components/feature/SectionHeading.vue'
import type { HomeBanner } from '../../app/types/home'
import type { Product } from '../../app/types/products'
import { productFromBrief } from '../../app/utils/minimal-product'

const HorizontalScroller = { name: 'HorizontalScroller', template: '<div class="shk-scroller"><slot /></div>' }

function product(id: number, name: string): Product {
  return productFromBrief({ id, public_id: `PRD${id}`, slug: `p-${id}`, name, price: 9.5, stock: 2 })
}

function banner(): HomeBanner {
  return {
    id: 4,
    store_id: null,
    name_ar: 'عرض الموسم',
    name_en: 'Season sale',
    image_desktop: '/banners/wide.png',
    image_mobile: null,
    link: '/products?sort=offers',
    is_active: true,
    sort_order: 4,
  }
}

describe('HomeProductShelf', () => {
  function mountShelf(props: { products?: Product[]; title?: string; badge?: string | null; to?: string } = {}) {
    return mountWithVuetify(HomeProductShelf, {
      props: {
        products: props.products ?? [product(1, 'منتج جديد'), product(2, 'منتج أحدث')],
        ...(props.title !== undefined ? { title: props.title } : {}),
        ...(props.badge !== undefined ? { badge: props.badge } : {}),
        ...(props.to !== undefined ? { to: props.to } : {}),
      },
      global: {
        components: { SectionHeading, ProductCard, HorizontalScroller },
        stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } },
      },
    })
  }

  it('defaults to the selections wording with no badge', () => {
    const wrapper = mountShelf()

    expect(wrapper.find('.section-heading-title').text()).toBe('مختارات لك')
    expect(wrapper.find('.section-heading-subtitle').text()).toBe('اختيارات بناءً على اهتماماتك')
    expect(wrapper.findAllComponents(ProductCard).map((card) => card.props('badge'))).toEqual([null, null])
  })

  it('accepts the new-arrivals wording, more-link and badge', () => {
    const wrapper = mountShelf({ title: 'وصل حديثًا', to: '/products?sort=newest', badge: 'جديد' })

    expect(wrapper.find('.section-heading-title').text()).toBe('وصل حديثًا')
    expect(wrapper.find('a[href="/products?sort=newest"]').exists()).toBe(true)
    const cards = wrapper.findAllComponents(ProductCard)
    expect(cards.map((card) => card.props('badge'))).toEqual(['جديد', 'جديد'])
    expect(cards.map((card) => card.props('badgeTone'))).toEqual(['accent', 'accent'])
  })

  it('renders one product card per product', () => {
    expect(mountShelf({ products: [product(3, 'منتج واحد')] }).findAllComponents(ProductCard)).toHaveLength(1)
  })
})

describe('HomeWideBanner', () => {
  function mountWide(props: { height?: number } = {}) {
    return mountWithVuetify(HomeWideBanner, {
      props: { banners: [banner()], ...(props.height !== undefined ? { height: props.height } : {}) },
      global: {
        components: { BannerSlider, BannerSlide, BannerSlideMedia },
        stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } },
      },
    })
  }

  it('renders the banner as a full-width slide', () => {
    const wrapper = mountWide()

    expect(wrapper.find('.home-wide-banner').exists()).toBe(true)
    expect(wrapper.find('.banner-slide').exists()).toBe(true)
    expect(wrapper.findComponent(BannerSlide).props('banner')).toEqual(banner())
  })

  it('uses the default height of 200 and honours an override', () => {
    expect(mountWide().findComponent(BannerSlide).props('height')).toBe(200)
    expect(mountWide({ height: 260 }).findComponent(BannerSlide).props('height')).toBe(260)
  })
})
