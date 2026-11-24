import { describe, expect, it, vi } from 'vitest'
import { shallowMount } from '@vue/test-utils'
import MobileBottomNav from '../../app/components/feature/MobileBottomNav.vue'

const { route } = vi.hoisted(() => ({ route: { path: '/' } }))
vi.mock('vue-router', () => ({ useRoute: () => route }))

describe('mobile bottom navigation', () => {
  const mountNav = (cartCount = 0) => shallowMount(MobileBottomNav, {
    props: { cartCount },
    global: { stubs: { NuxtLink: { template: '<a><slot /></a>', props: ['to'] }, VIcon: true } },
  })

  it('renders tabs and marks the matching route', () => {
    route.path = '/categories/example'
    const wrapper = mountNav()
    expect(wrapper.findAll('.tab')).toHaveLength(5)
    expect(wrapper.findAll('a').map(link => link.attributes('aria-label'))).toEqual(['الرئيسية', 'التصنيفات', 'المتاجر'])
    expect(wrapper.find('[aria-current="page"]').attributes('aria-label')).toBe('التصنيفات')
    route.path = '/'
    expect(mountNav().find('[aria-current="page"]').attributes('aria-label')).toBe('الرئيسية')
  })

  it.each(['/products/123', '/checkout', '/checkout/payment'])('hides on %s', (path) => {
    route.path = path
    expect(mountNav().find('nav').exists()).toBe(false)
  })

  it('shows on the products index and emits button actions with a count badge', async () => {
    route.path = '/products'
    const wrapper = mountNav(3)
    expect(wrapper.find('.badge').text()).toBe('3')
    await wrapper.find('[aria-label="السلة"]').trigger('click')
    await wrapper.find('[aria-label="حسابي"]').trigger('click')
    expect(wrapper.emitted('openCart')).toHaveLength(1)
    expect(wrapper.emitted('openAccount')).toHaveLength(1)
    expect(mountNav().find('.badge').exists()).toBe(false)
  })

  it('restarts the badge pulse when the pulse key changes', async () => {
    route.path = '/'
    const wrapper = mountNav(3)
    expect(wrapper.get('.badge').classes()).not.toContain('badge--pulse')
    await wrapper.setProps({ pulseKey: 1 })
    const badge = wrapper.get('.badge').element
    expect(wrapper.get('.badge').classes()).toContain('badge--pulse')
    await wrapper.setProps({ pulseKey: 2 })
    expect(wrapper.get('.badge').element).not.toBe(badge)
  })
})
