import { describe, expect, it, vi } from 'vitest'
import { mountWithVuetify } from '../helpers/mount'
import BannerSlider from '../../app/components/feature/BannerSlider.vue'
import BannerSlide from '../../app/components/feature/BannerSlide.vue'
import type { HomeBanner } from '../../app/types/home'

const display = vi.hoisted(() => ({ width: { value: 390 }, smAndDown: { value: true } }))
vi.mock('vuetify', async (original) => ({ ...await original<typeof import('vuetify')>(), useDisplay: () => display }))
const banners: HomeBanner[] = [1, 2, 3].map((id) => ({
  id, store_id: null, name_ar: `بانر ${id}`, name_en: null, image_desktop: '/banner.jpg',
  image_mobile: null, link: '/products', is_active: true, sort_order: id,
}))
function mountSlider(width: number) {
  display.width.value = width
  return mountWithVuetify(BannerSlider, {
    props: { banners, contained: true },
    global: { components: { BannerSlide }, stubs: {
      NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' },
      BannerSlideMedia: true,
      VCarousel: { props: ['modelValue', 'height', 'showArrows'], template: '<div><slot /></div>' },
      VCarouselItem: { template: '<div><slot /></div>' },
    } },
  })
}

describe('BannerSlider hero', () => {
  it('passes every mobile slide with only the first eager, and lets dots change the active slide', async () => {
    const wrapper = mountSlider(390)
    const slides = wrapper.findAllComponents(BannerSlide)
    expect(slides).toHaveLength(3)
    expect(slides.map((slide) => slide.props('eager'))).toEqual([true, false, false])
    expect(slides.map((slide) => slide.props('height'))).toEqual([160, 160, 160])
    const dots = wrapper.findAll('.banner-dot')
    expect(dots).toHaveLength(3)
    await dots[1].trigger('click')
    expect(dots[1].attributes('aria-current')).toBe('true')
    expect(dots[0].classes()).not.toContain('banner-dot--active')
    wrapper.unmount()
  })

  it('keeps the first banner in the desktop center while the other banners are side tiles', () => {
    const wrapper = mountSlider(1024)
    expect(wrapper.findAllComponents(BannerSlide)).toHaveLength(1)
    expect(wrapper.find('.banner-dots').exists()).toBe(false)
    wrapper.unmount()
  })
})
