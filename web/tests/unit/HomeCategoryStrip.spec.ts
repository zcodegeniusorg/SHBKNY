import { describe, expect, it } from 'vitest'
import { mountWithVuetify } from '../helpers/mount'
import HomeCategoryStrip from '../../app/components/feature/HomeCategoryStrip.vue'

const categories = [
  { id: 1, name: 'إلكترونيات', slug: 'electronics', icon: 'mdi-laptop' },
  { id: 2, name: 'أزياء', slug: 'fashion', icon: null },
]

function mountStrip(props: { categories?: typeof categories; limit?: number }) {
  return mountWithVuetify(HomeCategoryStrip, {
    props: { categories: props.categories ?? categories, ...(props.limit !== undefined ? { limit: props.limit } : {}) },
    global: {
      stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } },
    },
  })
}

describe('HomeCategoryStrip', () => {
  it('renders the all-categories tile first, then a linked tile per category', () => {
    const wrapper = mountStrip({})

    const items = wrapper.findAll('a.home-cat-item')
    expect(items).toHaveLength(3)
    expect(items[0]!.attributes('href')).toBe('/categories')
    expect(items[0]!.classes()).toContain('home-cat-item--all')
    expect(items[0]!.text()).toBe('كل الأقسام')
    expect(items[1]!.attributes('href')).toBe('/categories/electronics')
    expect(items[2]!.attributes('href')).toBe('/categories/fashion')
    expect(wrapper.text()).toContain('إلكترونيات')
    wrapper.unmount()
  })

  it('renders category images and keeps the icon fallback', () => {
    const wrapper = mountWithVuetify(HomeCategoryStrip, {
      props: { categories: [{ ...categories[0], image_url: 'https://example.test/category.png' }, categories[1]] },
      global: { stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } } },
    })

    const cards = wrapper.findAll('a.home-cat-item:not(.home-cat-item--all) .home-cat-card')
    expect(cards[0]!.findComponent({ name: 'VImg' }).props('src')).toBe('https://example.test/category.png')
    expect(cards[0]!.findComponent({ name: 'VImg' }).props('alt')).toBe(categories[0]!.name)
    expect(cards[0]!.findComponent({ name: 'VIcon' }).exists()).toBe(false)
    expect(cards[1]!.findComponent({ name: 'VImg' }).exists()).toBe(false)
    expect(cards[1]!.findComponent({ name: 'VIcon' }).props('icon')).toBe('mdi-shape-outline')
    wrapper.unmount()
  })

  it('uses the category icon when there is no image', () => {
    const wrapper = mountStrip({})

    const first = wrapper.findAll('a.home-cat-item:not(.home-cat-item--all) .home-cat-card')[0]!
    expect(first.findComponent({ name: 'VIcon' }).props('icon')).toBe('mdi-laptop')
    wrapper.unmount()
  })

  it('keeps only the all-categories tile when there are no categories', () => {
    const wrapper = mountStrip({ categories: [] })

    const items = wrapper.findAll('a.home-cat-item')
    expect(items).toHaveLength(1)
    expect(items[0]!.attributes('href')).toBe('/categories')
    wrapper.unmount()
  })

  it('caps the category tiles at the limit (nine by default) without counting the all tile', () => {
    const many = Array.from({ length: 12 }, (_, index) => ({ id: index + 1, name: `قسم ${index + 1}`, slug: `c-${index + 1}`, icon: null }))

    const byDefault = mountStrip({ categories: many })
    expect(byDefault.findAll('a.home-cat-item:not(.home-cat-item--all)')).toHaveLength(9)
    byDefault.unmount()

    const limited = mountStrip({ categories: many, limit: 4 })
    expect(limited.findAll('a.home-cat-item:not(.home-cat-item--all)')).toHaveLength(4)
    limited.unmount()
  })

  it('keeps its own tile width instead of the 210px product card width', () => {
    const wrapper = mountStrip({})

    expect(wrapper.findAll('.home-box-item')).toHaveLength(0)
    expect(wrapper.findAll('.home-cat-item')).toHaveLength(3)
    wrapper.unmount()
  })
})
