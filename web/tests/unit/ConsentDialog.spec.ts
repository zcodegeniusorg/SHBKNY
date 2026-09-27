import { DOMWrapper, flushPromises } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { mountWithVuetify } from '../helpers/mount'
import ConsentDialog from '../../app/components/feature/ConsentDialog.vue'
import type { RequiredConsent } from '../../app/types/legal'

vi.mock('~/utils/http', () => ({
  api: vi.fn(),
  mapFetchError: (error: unknown) => error,
  ShkHttpError: class ShkHttpError extends Error {
    code = 'request_failed'
    details: Record<string, string[]> = {}
    status = 0
  },
}))

import { api } from '~/utils/http'
import { useConsentStore } from '~/stores/consent'

const mockedApi = vi.mocked(api)

const terms: RequiredConsent = { key: 'terms', title: 'الشروط والأحكام', version: 2 }
const privacy: RequiredConsent = { key: 'privacy-policy', title: 'سياسة الخصوصية', version: 1 }

function envelope(data: unknown) {
  return { data, meta: {}, errors: [] }
}

function mountDialog() {
  return mountWithVuetify(ConsentDialog, {
    props: { modelValue: true },
    global: {
      stubs: { NuxtLink: { template: '<a><slot /></a>' } },
    },
  })
}

function acceptButton() {
  const buttons = document.body.querySelectorAll('button')
  return Array.from(buttons).find((button) => button.textContent?.includes('الموافقة على الجميع'))
}

describe('ConsentDialog', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    mockedApi.mockReset()
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('renders the pending required policies with links', async () => {
    const store = useConsentStore()
    store.required.push(terms, privacy)

    const wrapper = mountDialog()
    await flushPromises()
    await nextTick()

    const body = document.body.textContent ?? ''
    expect(body).toContain('تحديث الموافقات')
    expect(body).toContain('الشروط والأحكام')
    expect(body).toContain('سياسة الخصوصية')
    expect(document.body.querySelectorAll('a')).toHaveLength(4)

    wrapper.unmount()
  })

  it('signs all required policies on accept and closes the dialog', async () => {
    mockedApi.mockResolvedValue(envelope(null))
    const store = useConsentStore()
    store.required.push(terms, privacy)

    const wrapper = mountDialog()
    await flushPromises()
    await nextTick()

    const accept = acceptButton()
    expect(accept).toBeTruthy()
    await new DOMWrapper(accept as Element).trigger('click')

    await vi.waitFor(() => {
      expect(wrapper.emitted('accepted')).toBeTruthy()
    })

    expect(store.hasRequired).toBe(false)
    expect(mockedApi).toHaveBeenNthCalledWith(
      1,
      '/api/v1/profile/consents',
      expect.objectContaining({ method: 'POST', body: { policy_key: 'terms', policy_version: '2', consent_type: 'agreement' } }),
    )
    expect(mockedApi).toHaveBeenNthCalledWith(
      2,
      '/api/v1/profile/consents',
      expect.objectContaining({ method: 'POST', body: { policy_key: 'privacy-policy', policy_version: '1', consent_type: 'agreement' } }),
    )

    const emitted = wrapper.emitted('update:modelValue') as unknown as boolean[][]
    expect(emitted.at(-1)?.[0]).toBe(false)

    wrapper.unmount()
  })

  it('keeps the dialog open and surfaces the error when signing fails', async () => {
    mockedApi.mockRejectedValue(new Error('stale version'))
    const store = useConsentStore()
    store.required.push(terms)

    const wrapper = mountDialog()
    await flushPromises()
    await nextTick()

    const accept = acceptButton()
    expect(accept).toBeTruthy()
    await new DOMWrapper(accept as Element).trigger('click')
    await vi.waitFor(() => {
      expect(store.error).toBe('stale version')
    })
    await vi.waitFor(() => {
      expect(mockedApi).toHaveBeenCalledTimes(1)
    })

    expect(document.body.textContent ?? '').toContain('stale version')
    expect(wrapper.emitted('accepted')).toBeUndefined()
    expect((wrapper.emitted('update:modelValue') as unknown as boolean[][] | undefined)?.length ?? 0).toBe(0)

    wrapper.unmount()
  })
})