import { describe, expect, it } from 'vitest'
import HomeSectionBox from '../../app/components/feature/HomeSectionBox.vue'
import HomeDealsSection from '../../app/components/feature/HomeDealsSection.vue'
import HomeStoresGrid from '../../app/components/feature/HomeStoresGrid.vue'
import { mountWithVuetify } from '../helpers/mount'

describe('Home section tones', () => {
  it.each(['coral', 'sky', 'yellow', 'sand', 'mint'] as const)('renders the %s band and title icon', (tone) => {
    const wrapper = mountWithVuetify(HomeSectionBox, { props: { title: 'قسم', tone } })
    expect(wrapper.find('section').classes()).toContain(`home-box--${tone}`)
    expect(wrapper.find('h2 .section-heading-icon').exists()).toBe(true)
    expect(wrapper.find('h2').text()).toBe('قسم')
    wrapper.unmount()
  })

  it('keeps the default section untoned without a title icon', () => {
    const wrapper = mountWithVuetify(HomeSectionBox, { props: { title: 'قسم' } })
    expect(wrapper.find('section').classes()).toEqual(['home-box'])
    expect(wrapper.find('.section-heading-icon').exists()).toBe(false)
    wrapper.unmount()
  })

  it('uses coral for deals and sky for stores', () => {
    const deals = mountWithVuetify(HomeDealsSection, { props: { products: [] } })
    const stores = mountWithVuetify(HomeStoresGrid, { props: { stores: [] } })
    expect(deals.find('section').classes()).toContain('home-box--coral')
    expect(stores.find('section').classes()).toContain('home-box--sky')
    deals.unmount()
    stores.unmount()
  })
})
