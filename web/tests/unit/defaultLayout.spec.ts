import { describe, expect, it, vi } from 'vitest'
import { shallowMount } from '@vue/test-utils'
import { reactive, ref } from 'vue'
import DefaultLayout from '../../app/layouts/default.vue'

const { auth } = vi.hoisted(() => ({ auth: { current: null as any } }))
vi.mock('~/stores/auth', () => ({ useAuthStore: () => auth.current }))
vi.mock('~/stores/cart', () => ({ useCartStore: () => ({ productsCount: 0, noticeText: '', refreshCount: async () => {} }) }))
vi.mock('~/composables/useDirection', () => ({ useDirection: () => ({ language: ref('ar') }) }))
vi.mock('~/composables/useConsent', () => ({ useConsent: () => ({ store: { fetchRequired: async () => {}, hasRequired: false } }) }))
vi.mock('vue-router', () => ({ useRouter: () => ({ push: vi.fn() }), useRoute: () => ({ path: '/', fullPath: '/' }) }))
vi.mock('vuetify', () => ({ useDisplay: () => ({ lgAndUp: ref(true) }) }))

describe('notification badge', () => {
  it.each([false, true])('has no fabricated count when authenticated=%s', async (isAuthenticated) => {
    auth.current = reactive({ isAuthenticated, user: isAuthenticated ? { name: 'Customer', role: 'customer' } : null, fetchMe: async () => {} })
    const wrapper = shallowMount(DefaultLayout, {
      global: {
        renderStubDefaultSlot: true,
        stubs: {
          ClientOnly: true, NuxtLink: true, TheFooter: true, ConsentDialog: true, CartDrawer: true,
          BaseButton: true, BaseTextField: true,
        },
      },
    })
    const badge = wrapper.findAllComponents({ name: 'VBadge' }).find((item) => item.props('color') === 'error')
    expect(badge).toBeDefined()
    expect(badge!.props('content')).toBe(0)
    expect(badge!.props('modelValue')).toBe(false)
    auth.current.isAuthenticated = !isAuthenticated
    await wrapper.vm.$nextTick()
    expect(badge!.props('modelValue')).toBe(false)
    wrapper.unmount()
  })
})
