import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Mock } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

vi.mock('~/utils/http', () => ({
  api: vi.fn(),
  mapFetchError: (error: unknown) => error,
  ShkHttpError: class ShkHttpError extends Error {
    code = 'request_failed'
    details: Record<string, string[]> = {}
    status = 0
  },
}))

import { api } from '~/utils/http'
import { useHomeStore } from '~/stores/home'
import type { HomePromoStrip, HomeSection } from '~/types/home'

const mockedApi = vi.mocked(api)

const sections: HomeSection[] = [
  {
    slug: 'categories',
    title: 'تسوّق حسب التصنيف',
    type: 'categories',
    order: 1,
    is_visible: true,
    content: null,
    items: [
      {
        type: 'category',
        order: 0,
        category: { id: 1, slug: 'electronics', name: 'إلكترونيات', icon: 'mdi-laptop' },
      },
    ],
  },
  {
    slug: 'popular-products',
    title: 'المنتجات الرائجة',
    type: 'popular_products',
    order: 2,
    is_visible: true,
    content: null,
    items: [
      {
        type: 'product',
        order: 0,
        product: { id: 1, slug: 'headphones', name: 'سماعة برو', price: 899, stock: 10, store: null },
      },
    ],
  },
]

function envelope(data: HomeSection[], meta: Record<string, unknown> = {}) {
  return { data, meta, errors: [] }
}

const promoStrips: HomePromoStrip[] = [
  {
    id: 1,
    store_id: null,
    text_ar: 'توصيل مجاني للطلبات فوق 500 ج.م',
    text_en: 'Free shipping over 500',
    icon: 'mdi-truck-fast-outline',
    link: '/products',
    is_active: true,
    sort_order: 1,
    starts_at: '2026-09-20T09:00:00+03:00',
    ends_at: '2026-10-20T09:00:00+03:00',
    created_at: '2026-09-20T09:00:00+03:00',
    updated_at: '2026-09-20T09:00:00+03:00',
  },
]

describe('home store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    mockedApi.mockReset()
  })

  it('fetchHome stores the sections list', async () => {
    mockedApi.mockResolvedValueOnce(envelope(sections))
    const store = useHomeStore()

    await store.fetchHome()

    expect(mockedApi).toHaveBeenCalledWith('/api/v1/home')
    expect(store.sections).toEqual(sections)
    expect(store.hasSections).toBe(true)
    expect(store.error).toBe('')
  })

  it('fetchHome records the error on failure and keeps sections empty', async () => {
    mockedApi.mockRejectedValueOnce(new Error('Network error'))
    const store = useHomeStore()

    await expect(store.fetchHome()).rejects.toThrow('Network error')

    expect(store.sections).toEqual([])
    expect(store.hasSections).toBe(false)
    expect(store.error).toBe('Network error')
  })

  it('fetchHome stores the promo strips from meta', async () => {
    mockedApi.mockResolvedValueOnce(envelope(sections, { promo_strips: promoStrips }))
    const store = useHomeStore()

    await store.fetchHome()

    expect(store.promoStrips).toEqual(promoStrips)
    expect(store.hasPromoStrips).toBe(true)
  })

  it('fetchHome defaults promo strips to an empty list when meta omits them', async () => {
    mockedApi.mockResolvedValueOnce(envelope(sections))
    const store = useHomeStore()

    await store.fetchHome()

    expect(store.promoStrips).toEqual([])
    expect(store.hasPromoStrips).toBe(false)
  })

  it('reset clears state and loading flag', async () => {
    mockedApi.mockResolvedValueOnce(envelope(sections, { promo_strips: promoStrips }))
    const store = useHomeStore()
    await store.fetchHome()

    store.reset()

    expect(store.sections).toEqual([])
    expect(store.hasSections).toBe(false)
    expect(store.promoStrips).toEqual([])
    expect(store.hasPromoStrips).toBe(false)
    expect(store.loading).toBe(false)
    expect(store.error).toBe('')
  })
})