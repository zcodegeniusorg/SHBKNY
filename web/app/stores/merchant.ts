import { defineStore } from 'pinia'
import type { ApiEnvelope } from '~/types/auth'
import type { MerchantStore, StoreApplicationPayload, UpdateStorePayload } from '~/types/merchant'
import { api } from '~/utils/http'

export const useMerchantStoreState = defineStore('merchant', () => {
  const store = ref<MerchantStore | null>(null)
  const loading = ref(false)
  const error = ref('')
  const loaded = ref(false)

  async function fetchStore(): Promise<MerchantStore | null> {
    loading.value = true
    error.value = ''
    try {
      const res = await api<ApiEnvelope<MerchantStore>>('/api/v1/account/store')
      store.value = res.data
      loaded.value = true
      return res.data
    } catch (err: unknown) {
      const status = (err as { response?: { status?: number } }).response?.status
      // 404 = user has no store yet — not an error, just empty state
      if (status === 404) {
        store.value = null
        loaded.value = true
        return null
      }
      error.value = (err as Error).message
      throw err
    } finally {
      loading.value = false
    }
  }

  function toFormData(payload: object): FormData | null {
    const values = Object.entries(payload)
    const hasFile = values.some(([, v]) => v instanceof File)

    if (!hasFile) {
      return null
    }

    const fd = new FormData()
    for (const [key, value] of values) {
      if (value === undefined || value === null) {
        continue
      }
      fd.append(key, value instanceof File ? value : String(value))
    }

    return fd
  }

  async function applyForStore(payload: StoreApplicationPayload): Promise<MerchantStore> {
    const fd = toFormData(payload)
    const body: object = fd ?? payload

    const res = await api<ApiEnvelope<MerchantStore>>('/api/v1/account/store', {
      method: 'POST',
      body,
    })
    store.value = res.data
    loaded.value = true
    return res.data
  }

  async function updateStore(storeId: number, payload: UpdateStorePayload): Promise<MerchantStore> {
    const fd = toFormData(payload)
    let body: object = payload
    let method = 'PUT'
    if (fd) {
      // PHP لا يقرأ multipart مع PUT — نرسل POST مع _method=PUT.
      fd.append('_method', 'PUT')
      body = fd
      method = 'POST'
    }

    const res = await api<ApiEnvelope<MerchantStore>>(`/api/v1/account/store/${storeId}`, {
      method,
      body,
    })
    store.value = res.data
    return res.data
  }

  function $reset() {
    store.value = null
    loading.value = false
    error.value = ''
    loaded.value = false
  }

  return {
    store,
    loading,
    error,
    loaded,
    fetchStore,
    applyForStore,
    updateStore,
    $reset,
  }
})
