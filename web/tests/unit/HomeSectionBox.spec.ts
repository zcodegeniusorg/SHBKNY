import { describe, expect, it } from 'vitest'
import HomeSectionBox from '../../app/components/feature/HomeSectionBox.vue'
import HomeDealsSection from '../../app/components/feature/HomeDealsSection.vue'
import HomeStoresGrid from '../../app/components/feature/HomeStoresGrid.vue'
import { mountWithVuetify } from '../helpers/mount'

describe('HomeSectionBox', () => {
  it('wraps the content in one untoned box with the shared heading', () => {
    const wrapper = mountWithVuetify(HomeSectionBox, {
      props: { title: 'قسم', subtitle: 'وصف القسم' },
      slots: { default: '<p class="content">محتوى</p>' },
    })
    expect(wrapper.find('section').classes()).toEqual(['home-box'])
    expect(wrapper.find('h2').text()).toBe('قسم')
    expect(wrapper.find('.section-heading-subtitle').text()).toBe('وصف القسم')
    expect(wrapper.find('section .content').exists()).toBe(true)
    wrapper.unmount()
  })

  it('renders no header without a title', () => {
    const wrapper = mountWithVuetify(HomeSectionBox, { slots: { default: '<p class="content">محتوى</p>' } })
    expect(wrapper.find('.home-box-head').exists()).toBe(false)
    expect(wrapper.find('.content').exists()).toBe(true)
    wrapper.unmount()
  })

  it('renders the icon slot inside the heading row and the aside slot beside it', () => {
    const wrapper = mountWithVuetify(HomeSectionBox, {
      props: { title: 'قسم' },
      slots: { icon: '<i class="custom-icon" />', aside: '<b class="custom-aside" />' },
    })
    expect(wrapper.find('.section-heading-label-row .custom-icon').exists()).toBe(true)
    expect(wrapper.find('.home-box-aside .custom-aside').exists()).toBe(true)
    wrapper.unmount()
  })

  it('shows the more-link only when `to` is set, with the default label', () => {
    const noLink = mountWithVuetify(HomeSectionBox, { props: { title: 'قسم' } })
    expect(noLink.find('.section-heading-link').exists()).toBe(false)
    noLink.unmount()

    const withLink = mountWithVuetify(HomeSectionBox, {
      props: { title: 'قسم', to: '/products' },
      global: { stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } } },
    })
    expect(withLink.find('a[href="/products"]').text()).toContain('عرض الكل')
    withLink.unmount()
  })

  it('is the shared home-box wrapper for the deals section; the stores grid has its own section', () => {
    const deals = mountWithVuetify(HomeDealsSection, { props: { products: [] } })
    const stores = mountWithVuetify(HomeStoresGrid, { props: { stores: [] } })
    expect(deals.find('section.home-box').exists()).toBe(true)
    expect(deals.find('.section-heading-title').text()).toBe('عروض اليوم')
    expect(stores.find('section.home-stores-section').exists()).toBe(true)
    deals.unmount()
    stores.unmount()
  })
})
