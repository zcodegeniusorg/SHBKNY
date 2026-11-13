import { defineComponent, h, ref, Suspense } from 'vue'
import { flushPromises } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import ProductPage from '../../app/pages/products/[public_id].vue'
import { mountWithVuetify } from '../helpers/mount'

const { add } = vi.hoisted(() => ({ add: vi.fn().mockResolvedValue(undefined) }))
vi.mock('~/stores/auth', () => ({ useAuthStore: () => ({ isAuthenticated: true }) }))
vi.mock('~/stores/cart', () => ({ useCartStore: () => ({ add }) }))
vi.mock('vue-router', () => ({
  useRoute: () => ({ params: { public_id: 'product-1' }, fullPath: '/products/product-1' }),
  useRouter: () => ({ push: vi.fn() }),
}))

afterEach(() => { vi.unstubAllGlobals(); add.mockClear() })

describe('Product page options and purchase', () => {
  it('keeps inherited pricing, changes sale styling with the selected option, and blocks unavailable options', async () => {
    const pricing = { price: '13.250', price_minor: 13250, price_prev: '15.250', price_prev_minor: 15250, discount_percent: 13 }
    const option = { ...pricing, price_prev: null, price_prev_minor: null, discount_percent: 0, is_active: true, has_stock: true, stock: 5 }
    vi.stubGlobal('useAsyncData', async () => ({
      data: ref({ id: 1, public_id: 'product-1', name: 'منتج', currency: 'KWD', ...pricing, stock: 5, variants: [
        { ...option, id: 1 },
        { ...option, id: 2, price: '14.000', price_minor: 14000 },
        { ...option, id: 3, has_stock: false, stock: 0 },
      ] }), status: ref('success'), error: ref(null),
    }))
    const Host = defineComponent({ setup: () => () => h(Suspense, null, { default: () => h(ProductPage) }) })
    const wrapper = mountWithVuetify(Host, { global: { stubs: {
      ProductRelatedSection: true, InfluencerCard: true,
      NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' },
    } } })
    await flushPromises()
    expect(wrapper.find('.discount-pill').text()).toBe('خصم 13%')
    expect(wrapper.findAll('.purchase-price--sale')).toHaveLength(2)
    const options = wrapper.findAll('.option-chip')
    expect(options[0].attributes('aria-pressed')).toBe('true')
    expect(options[2].attributes('disabled')).toBeDefined()
    expect(options[2].classes()).toContain('option-chip--unavailable')
    await options[2].trigger('click')
    expect(options[0].attributes('aria-pressed')).toBe('true')
    await options[1].trigger('click')
    expect(wrapper.find('.discount-pill').exists()).toBe(false)
    expect(wrapper.find('.purchase-price--sale').exists()).toBe(false)
    await wrapper.find('.product-cta').trigger('click')
    await flushPromises()
    expect(add).toHaveBeenCalledWith({ productId: 1, variantId: 2, quantity: 1 })
    wrapper.unmount()
  })
})
