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
  it('cycles tile tones in category order and repeats after mint', () => {
    const wrapper = mountStrip({ categories: Array.from({ length: 6 }, (_, index) => ({ ...categories[0]!, id: index })) })
    expect(wrapper.findAll('.home-cat-icon').map(tile => tile.classes()[1])).toEqual(['home-cat-icon--coral', 'home-cat-icon--sky', 'home-cat-icon--sand', 'home-cat-icon--yellow', 'home-cat-icon--mint', 'home-cat-icon--coral'])
    wrapper.unmount()
  })
  it('renders category images and keeps the icon fallback', () => {
    const wrapper = mountWithVuetify(HomeCategoryStrip, {
      props: { categories: [{ ...categories[0], image_url: 'https://example.test/category.png' }, categories[1]] },
      global: { stubs: {
        NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' },
        HorizontalScroller: { template: '<div><slot /></div>' },
      } },
    })
    const cards = wrapper.findAll('.home-cat-card')
    expect(cards[0].findComponent({ name: 'VImg' }).props('src')).toBe('https://example.test/category.png')
    expect(cards[0].findComponent({ name: 'VImg' }).props('alt')).toBe(categories[0].name)
    expect(cards[0].findComponent({ name: 'VIcon' }).exists()).toBe(false)
    expect(cards[1].findComponent({ name: 'VIcon' }).props('icon')).toBe('mdi-shape-outline')
    wrapper.unmount()
  })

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
