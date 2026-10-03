import { describe, expect, it, vi } from 'vitest'
import ProductCard from '../../app/components/feature/ProductCard.vue'
import { productFromBrief } from '../../app/utils/minimal-product'
import { displayPrice } from '../../app/utils/money'
import { mountWithVuetify } from '../helpers/mount'

vi.mock('vue-router', () => ({ useRouter: () => ({ push: vi.fn() }) }))
const global = { stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } } }

describe('ProductCard prices', () => {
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
