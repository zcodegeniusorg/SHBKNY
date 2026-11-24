import { afterEach, describe, expect, it, vi } from 'vitest'
import ProductCard from '../../app/components/feature/ProductCard.vue'
import { productFromBrief } from '../../app/utils/minimal-product'
import { displayPrice } from '../../app/utils/money'
import { mountWithVuetify } from '../helpers/mount'

vi.mock('vue-router', () => ({ useRouter: () => ({ push: vi.fn() }) }))
const global = { stubs: { NuxtLink: { props: ['to'], template: '<a :href="to" @click.prevent><slot /></a>' } } }
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks() })

describe('ProductCard prices', () => {
  it('keeps normal navigation without view-transition support', async () => {
    const product = { ...productFromBrief({ id: 1, name: 'منتج', slug: 'sale', price: 30, stock: 1 }), public_id: 'p-1' }
    const wrapper = mountWithVuetify(ProductCard, { props: { product }, global })
    await wrapper.find('a').trigger('click', { ctrlKey: true })
    expect(wrapper.find('a').attributes('href')).toBe('/products/p-1')
    expect(wrapper.find('.product-image').attributes('data-product-transition')).toBeUndefined()
    await wrapper.find('a').trigger('click')
    expect(wrapper.find('.product-image').attributes('data-product-transition')).toBeUndefined()
    wrapper.unmount()
  })
  it('names only the clicked card even when a product appears in multiple rows', async () => {
    Object.defineProperty(document, 'startViewTransition', { configurable: true, value: vi.fn() })
    const product = { ...productFromBrief({ id: 1, name: 'منتج', slug: 'sale', price: 30, stock: 1 }), public_id: 'p-1' }
    const first = mountWithVuetify(ProductCard, { attachTo: document.body, props: { product }, global })
    const second = mountWithVuetify(ProductCard, { attachTo: document.body, props: { product }, global })
    expect(document.querySelectorAll('[data-product-transition]')).toHaveLength(0)
    await first.find('a').trigger('click')
    expect(first.find('.product-image').attributes('style')).toContain('view-transition-name: product-70-2d-31')
    await second.find('a').trigger('click')
    expect(document.querySelectorAll('[data-product-transition]')).toHaveLength(1)
    expect(first.find('.product-image').attributes('data-product-transition')).toBeUndefined()
    expect(second.find('.product-image').attributes('data-product-transition')).toBe('')
    first.unmount()
    second.unmount()
    Reflect.deleteProperty(document, 'startViewTransition')
  })
  it('shows only the discount badge for deals and preserves new-arrival badges', () => {
    const product = productFromBrief({ id: 1, name: 'Sale', slug: 'sale', price: 30, stock: 1, discount_percent: 20 })
    const wrapper = mountWithVuetify(ProductCard, { props: { product, badge: 'عرض اليوم' }, global })
    expect(wrapper.find('.product-badge--section').exists()).toBe(false)
    expect(wrapper.find('.product-badge--discount').text()).toContain('خصم 20%')
    expect(wrapper.find('.product-promoters').exists()).toBe(false)
    expect(wrapper.find('.product-details-btn').exists()).toBe(false)
    wrapper.unmount()
    const arrival = mountWithVuetify(ProductCard, { props: { product, badge: 'جديد', badgeTone: 'info' }, global })
    expect(arrival.find('.product-badge--section').text()).toContain('جديد')
    expect(arrival.find('.product-badge--discount').exists()).toBe(false)
    expect(arrival.find('.product-price').classes()).toContain('product-price--sale')
    arrival.unmount()
  })

  it.each(['KWD', 'USD'])('renders the API previous major price in %s', (currency) => {
    const product = {
      ...productFromBrief({ id: 1, name: 'Sale', slug: 'sale', price: '30.000', stock: 1, currency }),
      price_prev: '37.500', price_prev_minor: 37500, discount_percent: 20,
    }
    const wrapper = mountWithVuetify(ProductCard, { props: { product }, global })
    expect(wrapper.find('.product-price').text()).toBe(displayPrice(product.price, currency))
    expect(wrapper.find('.product-price-prev').text()).toBe(displayPrice('37.500', currency))
    wrapper.unmount()
  })

  it('hides a missing previous major price even if minor units are present', () => {
    const product = {
      ...productFromBrief({ id: 1, name: 'Sale', slug: 'sale', price: 30, stock: 1 }),
      price_prev_minor: 37500, discount_percent: 20,
    }
    const wrapper = mountWithVuetify(ProductCard, { props: { product }, global })
    expect(wrapper.find('.product-price-prev').exists()).toBe(false)
    wrapper.unmount()
  })
})
