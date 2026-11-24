import { afterEach, describe, expect, it, vi } from 'vitest'
import ProductCard from '../../app/components/feature/ProductCard.vue'
import { productFromBrief } from '../../app/utils/minimal-product'
import { displayPrice } from '../../app/utils/money'
import { mountWithVuetify } from '../helpers/mount'

vi.mock('vue-router', () => ({ useRouter: () => ({ push: vi.fn() }) }))
const global = { stubs: { NuxtLink: { props: ['to'], template: '<a :href="to" @click.prevent><slot /></a>' } } }
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks() })

describe('ProductCard', () => {
  it('links the whole card to the product page', () => {
    const product = { ...productFromBrief({ id: 1, name: 'منتج', slug: 'sale', price: 30, stock: 1 }), public_id: 'p-1' }
    const wrapper = mountWithVuetify(ProductCard, { props: { product }, global })
    expect(wrapper.find('a').attributes('href')).toBe('/products/p-1')
    expect(wrapper.find('a').attributes('aria-label')).toBe('منتج')
    wrapper.unmount()
  })

  it('shows the discount percentage badge only for discounted products', () => {
    const discounted = productFromBrief({ id: 1, name: 'Sale', slug: 'sale', price: 30, stock: 1, discount_percent: 20 })
    const sale = mountWithVuetify(ProductCard, { props: { product: discounted }, global })
    expect(sale.find('.product-badge--discount').text()).toBe('-20%')
    sale.unmount()

    const regular = mountWithVuetify(ProductCard, { props: { product: { ...discounted, discount_percent: 0 } }, global })
    expect(regular.find('.product-badge--discount').exists()).toBe(false)
    regular.unmount()
  })

  it.each(['KWD', 'USD'])('renders the current and the API previous major price in %s', (currency) => {
    const product = {
      ...productFromBrief({ id: 1, name: 'Sale', slug: 'sale', price: '30.000', stock: 1, currency }),
      price_prev: '37.500', price_prev_minor: 37500, discount_percent: 20,
    }
    const wrapper = mountWithVuetify(ProductCard, { props: { product }, global })
    expect(wrapper.find('.product-price-current').text()).toBe(displayPrice(product.price, currency))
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

  it('shows the current price of a product that has no rating and no discount', () => {
    // Products built from the home/category briefs (`productFromBrief`) carry neither.
    const product = productFromBrief({ id: 1, name: 'منتج', slug: 'plain', price: '30.000', stock: 1 })
    const wrapper = mountWithVuetify(ProductCard, { props: { product }, global })
    expect(wrapper.find('.product-price-current').text()).toBe(displayPrice('30.000', 'KWD'))
    wrapper.unmount()
  })
})
