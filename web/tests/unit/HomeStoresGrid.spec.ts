import { describe, expect, it } from 'vitest'

import { mountWithVuetify } from '../helpers/mount'
import HomeStoresGrid from '../../app/components/feature/HomeStoresGrid.vue'
import type { StoreCardData } from '../../app/types/merchant'

function store(id: number, name: string, extra: Partial<StoreCardData> = {}): StoreCardData {
  return {
    id,
    slug: `store-${id}`,
    name,
    description: null,
    logo_path: null,
    cover_path: null,
    logo_url: null,
    cover_url: null,
    products_count: 12,
    ...extra,
  }
}

function mountGrid(props: { stores?: StoreCardData[]; title?: string; to?: string } = {}) {
  return mountWithVuetify(HomeStoresGrid, {
    props: {
      stores: props.stores ?? [store(1, 'متجر gossip'), store(2, 'متجر الرياض'), store(3, 'متجر الكويت')],
      ...(props.title !== undefined ? { title: props.title } : {}),
      ...(props.to !== undefined ? { to: props.to } : {}),
    },
    global: {
      stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } },
    },
  })
}

describe('HomeStoresGrid', () => {
  it('renders the default heading and the view-all link to /stores', () => {
    const wrapper = mountGrid()

    expect(wrapper.find('.section-head-title').text()).toBe('أبرز المتاجر')
    expect(wrapper.find('a.section-view-all').attributes('href')).toBe('/stores')
  })

  it('keeps the admin title and the custom more-link', () => {
    const wrapper = mountGrid({ title: 'متاجر مختارة', to: '/stores?featured=1' })

    expect(wrapper.find('.section-head-title').text()).toBe('متاجر مختارة')
    expect(wrapper.find('a.section-view-all').attributes('href')).toBe('/stores?featured=1')
  })

  it('renders one linked store card per store inside the grid', () => {
    const wrapper = mountGrid()

    const cards = wrapper.findAll('.stores-row a.store-card')
    expect(cards).toHaveLength(3)
    expect(cards.map((card) => card.attributes('href'))).toEqual(['/stores/store-1', '/stores/store-2', '/stores/store-3'])
    expect(cards[0]!.find('.store-name').text()).toBe('متجر gossip')
    expect(cards[0]!.find('.store-count').text()).toBe('12 منتج')
  })

  it('abbreviates large product counts in thousands', () => {
    const wrapper = mountGrid({ stores: [store(1, 'متجر كبير', { products_count: 2000 })] })

    expect(wrapper.find('.store-count').text()).toBe('2K منتج')
  })

  it('shows the store logo when present and an icon fallback otherwise', () => {
    const wrapper = mountGrid({
      stores: [store(1, 'بشعار', { logo_url: 'https://cdn.test/logo.png' }), store(2, 'بلا شعار')],
    })

    const cards = wrapper.findAll('a.store-card')
    expect(cards[0]!.find('.store-logo').exists()).toBe(true)
    expect(cards[0]!.find('.store-logo-fallback').exists()).toBe(false)
    expect(cards[1]!.find('.store-logo').exists()).toBe(false)
    expect(cards[1]!.find('.store-logo-fallback').exists()).toBe(true)
  })

  it('shows verification only when the returned store is verified', () => {
    const wrapper = mountGrid({ stores: [store(1, 'موثّق', { is_verified: true }), store(2, 'متجر جديد')] })
    const [verified, ordinary] = wrapper.findAll('a.store-card')
    expect(verified!.find('.store-verified').exists()).toBe(true)
    expect(ordinary!.find('.store-verified').exists()).toBe(false)
    expect(mountGrid({ stores: [] }).findAll('a.store-card')).toHaveLength(0)
  })
})
