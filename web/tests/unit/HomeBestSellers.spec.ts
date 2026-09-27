import { describe, expect, it } from 'vitest'

import { mountWithVuetify } from '../helpers/mount'
import HomeBestSellers from '../../app/components/feature/HomeBestSellers.vue'
import SectionHeading from '../../app/components/feature/SectionHeading.vue'
import type { Product } from '../../app/types/products'
import { productFromBrief } from '../../app/utils/minimal-product'

function product(id: number, name: string, price = 20): Product {
  return productFromBrief({
    id,
    public_id: `PRD${id}`,
    slug: `product-${id}`,
    name,
    price,
    stock: 5,
    store: { id: 1, name: 'متجر تجريبي', slug: 'test-store' },
  })
}

function mountBest(props: { products?: Product[]; columns?: 1 | 2; title?: string }) {
  return mountWithVuetify(HomeBestSellers, {
    props: {
      products: props.products ?? [
        product(1, 'المنتج الأول'),
        product(2, 'المنتج الثاني'),
        product(3, 'المنتج الثالث', 35.75),
      ],
      ...(props.columns !== undefined ? { columns: props.columns } : {}),
      ...(props.title !== undefined ? { title: props.title } : {}),
    },
    global: {
      components: { SectionHeading },
      stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } },
    },
  })
}

describe('HomeBestSellers', () => {
  it('renders the default heading', () => {
    const wrapper = mountBest({})

    expect(wrapper.find('.section-heading-title').text()).toBe('الأكثر مبيعًا')
    expect(wrapper.find('.section-heading-subtitle').text()).toBe('اختارها عملاؤنا أكثر من غيرها')
  })

  it('keeps the admin title when provided', () => {
    expect(mountBest({ title: 'الأكثر طلبًا' }).find('.section-heading-title').text()).toBe('الأكثر طلبًا')
  })

  it('numbers the items in order with amazon-style rank tones', () => {
    const wrapper = mountBest({})

    const ranks = wrapper.findAll('.best-rank')
    expect(ranks.map((rank) => rank.text())).toEqual(['1', '2', '3'])
    expect(ranks[0].classes()).toContain('best-rank--gold')
    expect(ranks[1].classes()).toContain('best-rank--silver')
    expect(ranks[2].classes()).toContain('best-rank--bronze')
  })

  it('falls back to a neutral tone from the fourth rank', () => {
    const wrapper = mountBest({ products: [product(1, 'أ'), product(2, 'ب'), product(3, 'ج'), product(4, 'د')] })

    expect(wrapper.findAll('.best-rank')[3].classes()).toContain('best-rank--default')
  })

  it('links each item to its product and shows store and price', () => {
    const wrapper = mountBest({ products: [product(7, 'ساعة ذكية', 42.5)] })

    expect(wrapper.find('a[href="/products/PRD7"]').exists()).toBe(true)
    expect(wrapper.find('.best-name').text()).toBe('ساعة ذكية')
    expect(wrapper.find('.best-store').text()).toBe('متجر تجريبي')
    expect(wrapper.find('.best-price').text()).not.toBe('')
  })

  it('supports a single column layout', () => {
    expect(mountBest({ columns: 1 }).find('.best-list--1').exists()).toBe(true)
  })

  it('shows a no-sales empty state instead of an empty list', () => {
    const wrapper = mountBest({ products: [] })

    expect(wrapper.find('.best-list').exists()).toBe(false)
    expect(wrapper.find('.best-empty-text').text()).toBe('لا توجد مبيعات حتى الآن')
  })

  it('hides the empty state as soon as one product ranks', () => {
    const wrapper = mountBest({ products: [product(1, 'وحيد')] })

    expect(wrapper.find('.best-empty').exists()).toBe(false)
    expect(wrapper.findAll('.best-item')).toHaveLength(1)
  })
})
