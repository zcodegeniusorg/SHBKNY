import { defineComponent, h, ref, Suspense } from 'vue'
import { flushPromises } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import ProductPage from '../../app/pages/products/[public_id].vue'
import BaseBadge from '../../app/components/base/BaseBadge.vue'
import BaseButton from '../../app/components/base/BaseButton.vue'
import { displayPrice } from '../../app/utils/money'
import { mountWithVuetify } from '../helpers/mount'

const { add, openDrawer, push, auth } = vi.hoisted(() => ({
  add: vi.fn().mockResolvedValue(undefined),
  openDrawer: vi.fn(),
  push: vi.fn(),
  auth: { isAuthenticated: true },
}))
vi.mock('~/stores/auth', () => ({ useAuthStore: () => auth }))
vi.mock('~/stores/cart', () => ({ useCartStore: () => ({ add, openDrawer }) }))
vi.mock('vue-router', () => ({
  useRoute: () => ({ params: { public_id: 'product-1' }, fullPath: '/products/product-1' }),
  useRouter: () => ({ push }),
}))

afterEach(() => {
  vi.unstubAllGlobals()
  add.mockClear()
  openDrawer.mockClear()
  push.mockClear()
  auth.isAuthenticated = true
})

const pricing = { price: '13.250', price_minor: 13250, price_prev: '15.250', price_prev_minor: 15250, discount_percent: 13 }
// A variant that does not override the previous price inherits the product one.
const option = { ...pricing, price_prev: null, price_prev_minor: null, is_active: true, has_stock: true, stock: 5 }

function mountPage(product: Record<string, unknown>) {
  vi.stubGlobal('useAsyncData', async () => ({ data: ref(product), status: ref('success'), error: ref(null) }))
  const Host = defineComponent({ setup: () => () => h(Suspense, null, { default: () => h(ProductPage) }) })
  return mountWithVuetify(Host, { global: { stubs: {
    ProductRelatedSection: true, InfluencerCard: true,
    NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' },
  } } })
}

function variantButtons(wrapper: ReturnType<typeof mountPage>) {
  return wrapper.findAllComponents(BaseButton).filter((button) => button.props('label') !== '')
}

describe('Product page options and purchase', () => {
  it('keeps inherited pricing, changes the sale display with the selected option, and blocks unavailable options', async () => {
    const wrapper = mountPage({
      id: 1, public_id: 'product-1', name: 'منتج', currency: 'KWD', ...pricing, stock: 5,
      variants: [
        { ...option, id: 1 },
        { ...option, id: 2, price: '14.000', price_minor: 14000, discount_percent: 0 },
        { ...option, id: 3, has_stock: false, stock: 0 },
      ],
    })
    await flushPromises()

    const badgeLabels = () => wrapper.findAllComponents(BaseBadge).map((badge) => badge.props('label'))
    const price = () => wrapper.find('span.text-h4.text-primary').text()

    // The first in-stock option is preselected and inherits the product sale.
    expect(badgeLabels()).toContain('خصم 13%')
    expect(price()).toBe(displayPrice('13.250', 'KWD'))
    expect(wrapper.find('.text-decoration-line-through').text()).toBe(displayPrice('15.250', 'KWD'))

    const options = variantButtons(wrapper)
    expect(options).toHaveLength(3)
    expect(options[0]!.props('variant')).toBe('solid')
    expect(options[1]!.props('variant')).toBe('outline')
    expect(options[2]!.props('disabled')).toBe(true)

    // An out-of-stock option cannot be selected.
    await options[2]!.trigger('click')
    expect(variantButtons(wrapper)[0]!.props('variant')).toBe('solid')

    // Selecting the second option switches to its own price and drops the sale.
    await options[1]!.trigger('click')
    expect(variantButtons(wrapper)[1]!.props('variant')).toBe('solid')
    expect(price()).toBe(displayPrice('14.000', 'KWD'))
    expect(badgeLabels().some((label) => label.startsWith('خصم'))).toBe(false)
    expect(wrapper.find('.text-decoration-line-through').exists()).toBe(false)

    wrapper.unmount()
  })

  it('adds the selected option to the cart and opens the drawer', async () => {
    const wrapper = mountPage({
      id: 1, public_id: 'product-1', name: 'منتج', currency: 'KWD', ...pricing, stock: 5,
      variants: [{ ...option, id: 1 }, { ...option, id: 2, price: '14.000', price_minor: 14000, discount_percent: 0 }],
    })
    await flushPromises()
    await variantButtons(wrapper)[1]!.trigger('click')

    const [, addButton] = wrapper.findAll('.product-cta')
    await addButton!.trigger('click')
    await flushPromises()

    expect(add).toHaveBeenCalledWith({ productId: 1, variantId: 2, quantity: 1 })
    expect(openDrawer).toHaveBeenCalledOnce()
    expect(push).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('buys now by adding the product and going straight to checkout', async () => {
    const wrapper = mountPage({ id: 1, public_id: 'product-1', name: 'منتج', currency: 'KWD', ...pricing, stock: 5, variants: [] })
    await flushPromises()

    const [buyButton] = wrapper.findAll('.product-cta')
    await buyButton!.trigger('click')
    await flushPromises()

    expect(add).toHaveBeenCalledWith({ productId: 1, variantId: null, quantity: 1 })
    expect(push).toHaveBeenCalledWith('/checkout')
    wrapper.unmount()
  })

  it('sends a guest to login with the product as redirect instead of adding to the cart', async () => {
    auth.isAuthenticated = false
    const wrapper = mountPage({ id: 1, public_id: 'product-1', name: 'منتج', currency: 'KWD', ...pricing, stock: 5, variants: [] })
    await flushPromises()

    await wrapper.findAll('.product-cta')[1]!.trigger('click')
    await flushPromises()

    expect(add).not.toHaveBeenCalled()
    expect(push).toHaveBeenCalledWith({ path: '/login', query: { redirect: '/products/product-1' } })
    wrapper.unmount()
  })

  it('disables both purchase buttons when the product is out of stock', async () => {
    const wrapper = mountPage({ id: 1, public_id: 'product-1', name: 'منتج', currency: 'KWD', price: '10.000', stock: 0, variants: [] })
    await flushPromises()

    const buttons = wrapper.findAllComponents(BaseButton).filter((button) => button.classes().includes('product-cta'))
    expect(buttons).toHaveLength(2)
    expect(buttons.every((button) => button.props('disabled'))).toBe(true)
    wrapper.unmount()
  })
})
