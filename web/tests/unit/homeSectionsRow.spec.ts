import { describe, expect, it } from 'vitest'

import { mountWithVuetify } from '../helpers/mount'
import HomeBrandsRow from '../../app/components/feature/HomeBrandsRow.vue'
import HomeFeatures from '../../app/components/feature/HomeFeatures.vue'
import BaseCard from '../../app/components/base/BaseCard.vue'
import SectionHeading from '../../app/components/feature/SectionHeading.vue'
import type { HomeBrand, HomeFeature } from '../../app/types/home'

function brand(id: number, name: string, logo: string | null = null): HomeBrand {
  return { id, store_id: null, name, slug: `brand-${id}`, logo_url: logo, is_active: true }
}

function mountBrands(props: { brands?: HomeBrand[]; title?: string } = {}) {
  return mountWithVuetify(HomeBrandsRow, {
    props: { brands: props.brands ?? [brand(1, 'سامسونج'), brand(2, 'أنكر', '/logos/anker.png')] },
    global: {
      components: { SectionHeading, BaseCard },
      stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } },
    },
  })
}

describe('HomeBrandsRow', () => {
  it('renders the default heading and one chip per brand', () => {
    const wrapper = mountBrands()

    expect(wrapper.find('.section-heading-title').text()).toBe('تسوّق حسب العلامات التجارية')
    expect(wrapper.findAll('.brand-chip')).toHaveLength(2)
  })

  it('links every brand to its filtered catalogue page', () => {
    const wrapper = mountBrands()

    expect(wrapper.find('a[href="/products?brand=brand-1"]').exists()).toBe(true)
    expect(wrapper.find('a[href="/products?brand=brand-2"]').exists()).toBe(true)
  })

  it('falls back to an icon when the brand has no logo', () => {
    const wrapper = mountBrands()

    expect(wrapper.findAll('.brand-fallback')).toHaveLength(1)
  })

  it('renders nothing for an empty brand list', () => {
    const wrapper = mountBrands({ brands: [] })

    expect(wrapper.find('.section-heading').exists()).toBe(false)
  })
})

describe('HomeFeatures', () => {
  const features: HomeFeature[] = [
    { key: 'a', icon: 'mdi-truck-fast-outline', title: 'توصيل سريع', text: 'خلال 24 ساعة' },
    { key: 'b', icon: 'mdi-shield-check-outline', title: 'دفع آمن' },
  ]

  function mountFeatures(props: { features?: HomeFeature[]; title?: string } = {}) {
    return mountWithVuetify(HomeFeatures, {
      props: {
        features: props.features ?? features,
        ...(props.title !== undefined ? { title: props.title } : {}),
      },
      global: { components: { SectionHeading, BaseCard } },
    })
  }

  it('renders the default heading and every feature', () => {
    const wrapper = mountFeatures()

    expect(wrapper.find('.section-heading-title').text()).toBe('مميزات شبكني')
    expect(wrapper.findAll('.features-item')).toHaveLength(2)
    expect(wrapper.text()).toContain('توصيل سريع')
    expect(wrapper.text()).toContain('دفع آمن')
  })

  it('keeps the admin title', () => {
    expect(mountFeatures({ title: 'مزايا المنصة' }).find('.section-heading-title').text()).toBe('مزايا المنصة')
  })

  it('omits the description when a feature has no text', () => {
    const wrapper = mountFeatures()

    expect(wrapper.findAll('.feature-text')).toHaveLength(1)
  })

  it('renders an empty grid for no features', () => {
    const wrapper = mountFeatures({ features: [] })

    expect(wrapper.findAll('.features-item')).toHaveLength(0)
  })
})
