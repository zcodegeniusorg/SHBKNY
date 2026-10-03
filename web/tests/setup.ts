import { ref } from 'vue'

class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}

globalThis.ResizeObserver ??= ResizeObserverStub as unknown as typeof ResizeObserver
globalThis.IntersectionObserver ??= IntersectionObserverStub as unknown as typeof IntersectionObserver

if (!window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })
}

if (!window.visualViewport) {
  Object.defineProperty(window, 'visualViewport', {
    writable: true,
    value: {
      width: 1024,
      height: 768,
      offsetLeft: 0,
      offsetTop: 0,
      scale: 1,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    },
  })
}

/*
 * Nuxt injects these as auto-imports in the app. Vitest can't resolve them,
 * so we expose minimal stubs globally for components that rely on them.
 */
const globals = globalThis as unknown as Record<string, unknown>

globals.useRuntimeConfig ??= () => ({
  public: {
    apiBase: 'https://api.shbkny.test/storage',
    siteUrl: 'https://shbkny.test',
  },
})

globals.useHead ??= () => undefined
globals.useSeoMeta ??= () => undefined
globals.useState ??= (_key: string, init?: () => unknown) => ref(init ? init() : undefined)
globals.navigateTo ??= () => Promise.resolve()
globals.useNuxtApp ??= () => ({ isHydrating: false })
globals.useAsyncData ??= async () => ({
  data: ref(null),
  pending: ref(false),
  status: ref('idle'),
  error: ref(null),
  refresh: vi.fn(),
  execute: vi.fn(),
  clear: vi.fn(),
})