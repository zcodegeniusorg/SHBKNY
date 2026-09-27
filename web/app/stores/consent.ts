import { defineStore } from 'pinia'
import type { ConsentPayload, RequiredConsent, RequiredConsentEnvelope } from '~/types/legal'
import { api } from '~/utils/http'

export const useConsentStore = defineStore('consent', () => {
  const required = ref<RequiredConsent[]>([])
  const loading = ref(false)
  const saving = ref(false)
  const error = ref('')
  const fetched = ref(false)

  const hasRequired = computed(() => required.value.length > 0)

  async function fetchRequired(): Promise<RequiredConsent[]> {
    loading.value = true
    error.value = ''
    try {
      const res = await api<RequiredConsentEnvelope>('/api/v1/profile/consents/required')
      required.value = res.data
      fetched.value = true
      return res.data
    } catch (cause) {
      error.value = (cause as Error).message
      throw cause
    } finally {
      loading.value = false
    }
  }

  async function sign(items: ConsentPayload[]): Promise<void> {
    saving.value = true
    error.value = ''
    const signed = new Set<string>()
    try {
      for (const item of items) {
        await api('/api/v1/profile/consents', { method: 'POST', body: item })
        signed.add(item.policy_key)
      }
      required.value = required.value.filter((entry) => !signed.has(entry.key))
    } catch (cause) {
      if (signed.size > 0) {
        required.value = required.value.filter((entry) => !signed.has(entry.key))
      }
      error.value = (cause as Error).message
      throw cause
    } finally {
      saving.value = false
    }
  }

  function reset() {
    required.value = []
    loading.value = false
    saving.value = false
    error.value = ''
    fetched.value = false
  }

  return {
    required,
    loading,
    saving,
    error,
    fetched,
    hasRequired,
    fetchRequired,
    sign,
    reset,
  }
})