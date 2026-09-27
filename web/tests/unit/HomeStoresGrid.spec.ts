import { describe, expect, it } from 'vitest'

import { mountWithVuetify } from '../helpers/mount'
import HomeStoresGrid from '../../app/components/feature/HomeStoresGrid.vue'
import SectionHeading from '../../app/components/feature/SectionHeading.vue'
import StoreCard from '../../app/components/feature/StoreCard.vue'
import type { MerchantStore } from '../../app/types/merchant'

function store(id: number, name: string): MerchantStore {
  return { id, slug: `store-${id}`, name, public_id: `ST${id}` } as unknown as MerchantStore
}

function mountGrid(props: { stores?: MerchantStore[]; title?: string; to?: string } = {}) {
  return mountWithVuetify(HomeStoresGrid, {
    props: {
      stores: props.stores ?? [store(1, 'متجر gossip'), store(2, 'متجر الرياض'), store(3, 'متجر الكويت')],
      ...(props.title !== undefined ? { title: props.title } : {}),
      ...(props.to !== undefined ? { to: props.to } : {}),
    },
    global: {
      components: { SectionHeading, StoreCard },
      stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } },
    },
  })
}

describe('HomeStoresGrid', () => {
  it('renders the default heading and more-link', () => {
    const wrapper = mountGrid()

    expect(wrapper.find('.section-heading-title').text()).toBe('متاجر موثوقة')
    expect(wrapper.find('.section-heading-subtitle').text()).toBe('متاجر موثوقة ومقيّمة من مجتمع شبكني')
    expect(wrapper.find('a[href="/stores"]').exists()).toBe(true)
  })

  it('keeps the admin title', () => {
    expect(mountGrid({ title: 'متاجر مختارة' }).find('.section-heading-title').text()).toBe('متاجر مختارة')
  })

  it('lays the stores out in a responsive grid instead of a scroller', () => {
    const wrapper = mountGrid()

    expect(wrapper.find('.stores-grid').exists()).toBe(true)
    expect(wrapper.find('.shk-scroller').exists()).toBe(false)
    expect(wrapper.findAllComponents(StoreCard)).toHaveLength(3)
    expect(wrapper.findAll('.stores-grid-item')).toHaveLength(3)
  })

  it('renders nothing but the heading for an empty list', () => {
    const wrapper = mountGrid({ stores: [] })

    expect(wrapper.findAllComponents(StoreCard)).toHaveLength(0)
    expect(wrapper.find('.stores-grid').exists()).toBe(true)
  })
})
