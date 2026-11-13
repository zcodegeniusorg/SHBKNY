import { defineComponent, h, ref, Suspense } from 'vue'
import { flushPromises } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import ProductPage from '../../app/pages/products/[public_id].vue'
import { mountWithVuetify } from '../helpers/mount'

const { add, push } = vi.hoisted(() => ({ add: vi.fn().mockResolvedValue(undefined), push: vi.fn() }))
vi.mock('~/stores/auth', () => ({ useAuthStore: () => ({ isAuthenticated: false }) }))
vi.mock('~/stores/cart', () => ({ useCartStore: () => ({ add }) }))
vi.mock('vue-router', () => ({
  useRoute: () => ({ params: { public_id: 'product-1' }, fullPath: '/products/product-1' }),
  useRouter: () => ({ push }),
}))

afterEach(() => { vi.unstubAllGlobals(); add.mockClear() })

describe('Product page options and purchase', () => {
  it('shows the mobile bar only when the main purchase button leaves view and disconnects', async () => {
    const observers: Array<{ callback: IntersectionObserverCallback; observe: ReturnType<typeof vi.fn>; disconnect: ReturnType<typeof vi.fn> }> = []
    vi.stubGlobal('IntersectionObserver', class {
      constructor(public callback: IntersectionObserverCallback) { observers.push(this) }
      observe = vi.fn()
      disconnect = vi.fn()
      unobserve() {}
    })
    vi.stubGlobal('useAsyncData', async () => ({ data: ref({ id: 1, public_id: 'product-1', name: 'منتج', currency: 'KWD', price: '10.000', stock: 5 }), status: ref('success'), error: ref(null) }))
    const Host = defineComponent({ setup: () => () => h(Suspense, null, { default: () => h(ProductPage) }) })
    const wrapper = mountWithVuetify(Host, { global: { stubs: { ProductRelatedSection: true, InfluencerCard: true, NuxtLink: { template: '<a><slot /></a>' } } } })
    await flushPromises()
    const bar = wrapper.find('.mobile-purchase-bar')
    expect(bar.classes()).not.toContain('mobile-purchase-bar--visible')
    expect(bar.attributes('inert')).toBeDefined()
    const button = wrapper.find('.product-summary .product-cta').element
    const observer = observers.find(item => item.observe.mock.calls.some(([target]) => target === button))!
    expect(observer).toBeDefined()
    observer.callback([{ isIntersecting: false } as IntersectionObserverEntry], {} as IntersectionObserver)
    await flushPromises()
    expect(bar.classes()).toContain('mobile-purchase-bar--visible')
    expect(bar.attributes('inert')).toBeUndefined()
    observer.callback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver)
    await flushPromises()
    expect(bar.classes()).not.toContain('mobile-purchase-bar--visible')
    expect(wrapper.find('.gallery-main').attributes('style')).toContain('view-transition-name: product-70-72-6f-64-75-63-74-2d-31')
    wrapper.unmount()
    expect(observer.disconnect).toHaveBeenCalledOnce()
  })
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
    expect(push).not.toHaveBeenCalled()
    wrapper.unmount()
  })
})
