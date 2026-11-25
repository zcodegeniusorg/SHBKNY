import { describe, expect, it } from 'vitest'
import BannerSlide from '../../app/components/feature/BannerSlide.vue'
import { mountWithVuetify } from '../helpers/mount'

describe('Banner offer pill', () => {
  it.each(['/products', 'https://example.test'])('places the pill before the title for %s', (link) => {
    const wrapper = mountWithVuetify(BannerSlide, {
      props: { banner: { id: 1, store_id: null, name_ar: 'متاجر الكويت', name_en: null, image_desktop: null, image_mobile: null, is_active: true, sort_order: 0, link }, height: 150 },
      global: { stubs: { BannerSlideMedia: true, NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } } },
    })
    expect(wrapper.find('.banner-overlay').element.firstElementChild?.textContent).toBe('عرض')
    expect(wrapper.find('.banner-offer + .banner-title').text()).toBe('متاجر الكويت')
    wrapper.unmount()
  })

  it('shows an announcement without a clickable destination when one is missing', () => {
    const wrapper = mountWithVuetify(BannerSlide, {
      props: { banner: { id: 1, store_id: null, name_ar: 'إعلان', name_en: null, image_desktop: null, image_mobile: null, is_active: true, sort_order: 0, link: null }, height: 150 },
      global: { stubs: { BannerSlideMedia: true } },
    })
    expect(wrapper.text()).toContain('إعلان')
    expect(wrapper.find('a').exists()).toBe(false)
    expect(wrapper.find('.banner-cta').exists()).toBe(false)
    wrapper.unmount()
  })
})
