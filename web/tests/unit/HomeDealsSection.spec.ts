import { describe, expect, it } from 'vitest'

import { mountWithVuetify } from '../helpers/mount'
import HomeDealsSection from '../../app/components/feature/HomeDealsSection.vue'
import HomeCountdown from '../../app/components/feature/HomeCountdown.vue'
import ProductCard from '../../app/components/feature/ProductCard.vue'
import SectionHeading from '../../app/components/feature/SectionHeading.vue'
import type { Product } from '../../app/types/products'
import { productFromBrief } from '../../app/utils/minimal-product'

/** السكروشر الأفقي يُستبدل في الاختبار (يقيس العرض فعليًا). */
const HorizontalScroller = { name: 'HorizontalScroller', template: '<div class="shk-scroller"><slot /></div>' }

function product(id: number, name: string): Product {
  return productFromBrief({
    id,
    public_id: `PRD${id}`,
    slug: `product-${id}`,
    name,
    price: 12.5,
    stock: 3,
    store: { id: 1, name: 'متجر تجريبي', slug: 'test-store' },
  })
}

function mountDeals(props: { products?: Product[]; title?: string; subtitle?: string; to?: string; badge?: string | null }) {
  return mountWithVuetify(HomeDealsSection, {
    props: {
      products: props.products ?? [product(1, 'سماعات لاسلكية'), product(2, 'ساعة ذكية')],
      ...(props.title !== undefined ? { title: props.title } : {}),
      ...(props.subtitle !== undefined ? { subtitle: props.subtitle } : {}),
      ...(props.to !== undefined ? { to: props.to } : {}),
      ...(props.badge !== undefined ? { badge: props.badge } : {}),
    },
    global: {
      components: { HomeCountdown, ProductCard, SectionHeading, HorizontalScroller },
      stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } },
    },
  })
}

describe('HomeDealsSection', () => {
  it('renders the default heading and subtitle', () => {
    const wrapper = mountDeals({})

    expect(wrapper.find('.section-heading-title').text()).toBe('عروض اليوم')
    expect(wrapper.find('.section-heading-subtitle').text()).toBe('خصومات محدودة بوقت — بادر بالشراء')
  })

  it('uses the admin title, subtitle and more-link when provided', () => {
    const wrapper = mountDeals({ title: 'تخفيضاتاستثنائية', subtitle: 'لفترة محدودة', to: '/products?sort=offers' })

    expect(wrapper.find('.section-heading-title').text()).toBe('تخفيضاتاستثنائية')
    expect(wrapper.find('.section-heading-subtitle').text()).toBe('لفترة محدودة')
    expect(wrapper.find('a[href="/products?sort=offers"]').exists()).toBe(true)
  })

  it('renders a countdown that ends at the end of the day by default', () => {
    const wrapper = mountDeals({})

    const countdown = wrapper.findComponent(HomeCountdown)
    expect(countdown.exists()).toBe(true)
    expect(countdown.props('endsAt')).toBeNull()
  })

  it('renders one product card per product with the deal badge', () => {
    const wrapper = mountDeals({})

    expect(wrapper.findAllComponents(ProductCard)).toHaveLength(2)
    expect(wrapper.findAll('.product-badge--section')).toHaveLength(2)
    expect(wrapper.find('.product-badge--section').text()).toContain('عرض اليوم')
    expect(wrapper.find('.home-box-item').exists()).toBe(true)
  })

  it('allows a custom badge and none at all', () => {
    expect(mountDeals({ badge: 'خصم 25%' }).find('.product-badge--section').text()).toContain('خصم 25%')
    expect(mountDeals({ badge: null }).find('.product-badge--section').exists()).toBe(false)
  })
})
