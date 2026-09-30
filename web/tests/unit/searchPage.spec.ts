import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, ref, Suspense } from 'vue'
import SearchPage from '../../app/pages/search.vue'
import { displayPrice } from '../../app/utils/money'
import { mountWithVuetify } from '../helpers/mount'

vi.mock('vue-router', () => ({ useRoute: () => ({ query: { q: 'sale' } }), useRouter: () => ({ push: vi.fn() }) }))
vi.mock('~/composables/useSearch', () => ({ useSearch: () => ({ search: vi.fn() }) }))
vi.mock('~/composables/useAnalytics', () => ({ useAnalytics: () => ({ track: vi.fn() }) }))

afterEach(() => vi.unstubAllGlobals())

async function mountSearch(items: Record<string, unknown>[] = [], failed = false) {
  const data = ref<any>({ data: {
    products: { count: items.length, items },
    stores: { count: 0, items: [] }, categories: { count: 0, items: [] }, brands: { count: 0, items: [] },
  } })
  vi.stubGlobal('useAsyncData', () => ({ data, pending: ref(false), error: ref(failed ? new Error('Network failed') : null), refresh: vi.fn() }))
  const root = defineComponent({ components: { SearchPage, Suspense }, template: '<Suspense><SearchPage /></Suspense>' })
  const wrapper = mountWithVuetify(root, { global: { stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } } } })
  await flushPromises()
  return { wrapper, data }
}

describe('search page', () => {
  it.each([undefined, 'KWD', 'USD'])('formats both result layouts with currency %s', async (currency) => {
    const items = [{ id: 1, public_id: 'PRD1', slug: 'sale', name: 'Sale', price: 37.5, currency }]
    const { wrapper, data } = await mountSearch(items)
    expect(wrapper.find('.result-price').text()).toBe(displayPrice(37.5, currency ?? 'KWD'))
    data.value = { data: items }
    await wrapper.findAll('.search-tab')[1].trigger('click')
    expect(wrapper.find('.result-price').text()).toBe(displayPrice(37.5, currency ?? 'KWD'))
    wrapper.unmount()
  })

  it('renders a zero product price in grouped results', async () => {
    const { wrapper } = await mountSearch([{ id: 1, slug: 'free', name: 'Free', price: 0 }])
    expect(wrapper.find('.result-price').text()).toBe(displayPrice(0, 'KWD'))
    wrapper.unmount()
  })

  it('shows a request error instead of an empty-results message in the hero', async () => {
    const { wrapper } = await mountSearch([], true)
    expect(wrapper.find('.search-hero-sub').text()).toBe('تعذّر الاتصال بالخادم، حاول مجددًا.')
    expect(wrapper.find('.search-hero-sub').text()).not.toContain('لم نعثر')
    wrapper.unmount()
  })
})
