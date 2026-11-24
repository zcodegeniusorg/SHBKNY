import { describe, expect, it } from 'vitest'

import {
  excludeSections,
  findSection,
  productFromHomeItem,
  productListFromSection,
  REDESIGNED_SECTION_TYPES,
} from '../../app/utils/home-items'
import type { HomeItem, HomeSection, HomeSectionType } from '../../app/types/home'

function section(type: HomeSectionType, items: HomeItem[] = [], overrides: Partial<HomeSection> = {}): HomeSection {
  return {
    slug: `${type}-slug`,
    title: type,
    type,
    order: 1,
    is_visible: true,
    content: null,
    items,
    ...overrides,
  }
}

function productItem(id: number | null, name = `منتج ${id}`): HomeItem {
  return {
    type: 'product',
    order: 1,
    product: {
      id: id ?? 0,
      public_id: `PRD${id}`,
      slug: `p-${id}`,
      name,
      price: 15,
      price_prev: '20.000',
      price_minor: 15000,
      price_prev_minor: 20000,
      discount_percent: 25,
      currency: 'KWD',
      stock: 4,
      main_image: null,
      store: { id: 1, name: 'متجر', slug: 'store' },
    },
  }
}

describe('home-items utils', () => {
  it('finds the first section that has items', () => {
    const sections = [section('offers', []), section('featured_stores', [{ type: 'store', order: 1 }])]

    expect(findSection(sections, 'offers')?.type).toBeUndefined()
    expect(findSection(sections, 'offers', 'featured_stores')?.type).toBe('featured_stores')
  })

  it('falls back to the next requested type', () => {
    const sections = [section('popular_products', [productItem(1)])]

    expect(findSection(sections, 'best_sellers', 'popular_products')?.type).toBe('popular_products')
  })

  it('drops redesigned sections but keeps empty ones for the empty state', () => {
    const sections = [
      section('categories', [{ type: 'category', order: 1 }]),
      section('offers', [productItem(1)]),
      section('best_sellers', [productItem(2)]),
      section('popular_products', [productItem(3)]),
      section('featured_stores', [{ type: 'store', order: 1 }]),
      section('new_products', [productItem(4)]),
      section('recommended', [productItem(5)]),
      section('features', [{ type: 'custom', order: 1 }]),
      section('offers', [], { slug: 'empty-offers' }),
    ]

    const remaining = excludeSections(sections, REDESIGNED_SECTION_TYPES)

    expect(remaining.map((item) => item.type)).toEqual(['offers'])
  })

  it('converts a home product reference into a full product', () => {
    const product = productFromHomeItem(productItem(12, 'ساعة ذكية'))

    expect(product?.price_prev).toBe('20.000')
    expect(product?.public_id).toBe('PRD12')
    expect(product?.name).toBe('ساعة ذكية')
    expect(product?.store?.slug).toBe('store')
  })

  it('preserves a null previous major price even when minor units exist', () => {
    const item = productItem(1)
    item.product!.price_prev = null
    expect(productFromHomeItem(item)?.price_prev).toBeNull()
  })

  it('returns null for items without a product reference', () => {
    expect(productFromHomeItem({ type: 'custom', order: 1 })).toBeNull()
    expect(productFromHomeItem(productItem(null))).toBeNull()
  })

  it('lists products of a section and tolerates a missing section', () => {
    const list = productListFromSection(section('offers', [productItem(1), { type: 'custom', order: 2 }]))

    expect(list).toHaveLength(1)
    expect(productListFromSection(undefined)).toEqual([])
  })
})
