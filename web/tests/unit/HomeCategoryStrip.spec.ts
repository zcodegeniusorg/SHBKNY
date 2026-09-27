import { describe, expect, it } from 'vitest'

import { mountWithVuetify } from '../helpers/mount'
import HomeCategoryStrip from '../../app/components/feature/HomeCategoryStrip.vue'

const categories = [
  { id: 1, name: 'إلكترونيات', slug: 'electronics', icon: 'mdi-laptop' },
  { id: 2, name: 'أزياء', slug: 'fashion', icon: null },
]

function mountStrip(props: { categories?: typeof categories; title?: string; subtitle?: string }) {
  return mountWithVuetify(HomeCategoryStrip, {
    props: { categories: props.categories ?? categories, ...(props.title ? { title: props.title } : {}), ...(props.subtitle ? { subtitle: props.subtitle } : {}) },
    global: {
      stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } },
    },
  })
}

describe('HomeCategoryStrip', () => {
  it('renders nothing without categories', () => {
    const wrapper = mountStrip({ categories: [] })

    expect(wrapper.find('.home-section').exists()).toBe(false)
  })

  it('renders a linked tile per category', () => {
    const wrapper = mountStrip({})

    const tiles = wrapper.findAll('.home-cat-card')
    expect(tiles).toHaveLength(2)
    expect(wrapper.find('a[href="/categories/electronics"]').exists()).toBe(true)
    expect(wrapper.find('a[href="/categories/fashion"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('إلكترونيات')
  })

  /* الترويسة موحّدة مع بقية الأقسام عبر `HomeSectionBox` + `SectionHeading`. */
  it('uses the admin title in the shared section heading and links to all categories', () => {
    const wrapper = mountStrip({ title: 'تسوّق حسب أقسامنا', subtitle: 'كل ما يهمك' })

    expect(wrapper.find('.section-heading-title').text()).toContain('تسوّق حسب أقسامنا')
    expect(wrapper.find('.section-heading-subtitle').text()).toBe('كل ما يهمك')
    expect(wrapper.find('a[href="/categories"]').exists()).toBe(true)
  })

  it('falls back to a default title', () => {
    const wrapper = mountStrip({})

    expect(wrapper.find('.section-heading-title').text()).toContain('تسوّق حسب التصنيف')
  })

  it('keeps its own tile width instead of the 210px product card width', () => {
    const wrapper = mountStrip({})

    expect(wrapper.findAll('.home-box-item')).toHaveLength(0)
    expect(wrapper.findAll('.home-cat-item')).toHaveLength(2)
  })
})
