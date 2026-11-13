import { describe, expect, it, vi } from 'vitest'
import ProductCard from '../../app/components/feature/ProductCard.vue'
import { productFromBrief } from '../../app/utils/minimal-product'
import { displayPrice } from '../../app/utils/money'
import { mountWithVuetify } from '../helpers/mount'

vi.mock('vue-router', () => ({ useRouter: () => ({ push: vi.fn() }) }))
const global = { stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } } }

describe('ProductCard prices', () => {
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
