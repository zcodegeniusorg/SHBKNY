import { describe, expect, it } from 'vitest'
import BannerSlideMedia from '../../app/components/feature/BannerSlideMedia.vue'
import type { HomeBanner } from '../../app/types/home'
import { mountWithVuetify } from '../helpers/mount'

describe('BannerSlideMedia responsive fallback', () => {
  it.each([
    ['desktop.jpg', null, 'desktop.jpg'],
    [null, 'mobile.jpg', 'mobile.jpg'],
    [null, null, null],
  ])('uses either available image (%s, %s)', (desktop, mobile, expected) => {
    const banner: HomeBanner = {
      id: 1, store_id: null, name_ar: 'بانر', name_en: null,
      image_desktop: desktop, image_mobile: mobile, link: null, is_active: true, sort_order: 0,
    }
    const wrapper = mountWithVuetify(BannerSlideMedia, { props: { banner } })
    const images = wrapper.findAllComponents({ name: 'VImg' })
    expect(images).toHaveLength(expected ? 2 : 0)
    for (const image of images) expect(image.props('src')).toBe(expected)
    expect(wrapper.find('.banner-fallback').exists()).toBe(!expected)
    wrapper.unmount()
  })
})
