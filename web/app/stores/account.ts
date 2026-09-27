import { defineStore } from 'pinia'
import type { Address, AddressPayload, PaginationMeta, Profile, ProfilePayload } from '~/types/account'
import type { ApiEnvelope } from '~/types/auth'
import { useAuthStore } from '~/stores/auth'
import { api } from '~/utils/http'
import { writeStoredUser } from '~/utils/auth-storage'

export const useAccountStore = defineStore('account', () => {
  const auth = useAuthStore()

  const authHeaders = () => ({ Authorization: `Bearer ${auth.token}` })

  const profile = ref<Profile | null>(null)
  const profileLoading = ref(false)
  const profileError = ref('')
  const profileLoaded = ref(false)

  const addresses = ref<Address[]>([])
  const addressesMeta = ref<PaginationMeta | null>(null)
  const addressesLoading = ref(false)
  const addressesError = ref('')

  function syncAuthUser(next: Profile) {
    if (auth.user) {
      auth.user = { ...auth.user, name: next.name }
      writeStoredUser(auth.user)
    }
  }

  async function fetchProfile(): Promise<Profile> {
    profileLoading.value = true
    profileError.value = ''
    try {
      const res = await api<ApiEnvelope<Profile>>('/api/v1/profile', { headers: authHeaders() })
      profile.value = res.data
      profileLoaded.value = true
      return res.data
    } catch (error) {
      profileError.value = (error as Error).message
      throw error
    } finally {
      profileLoading.value = false
    }
  }

  async function updateProfile(payload: ProfilePayload): Promise<Profile> {
    const res = await api<ApiEnvelope<Profile>>('/api/v1/profile', {
      method: 'PUT',
      headers: authHeaders(),
      body: payload,
    })
    profile.value = res.data
    syncAuthUser(res.data)
    return res.data
  }

  async function uploadAvatar(file: File): Promise<Profile> {
    const formData = new FormData()
    formData.append('avatar', file)
    const res = await api<ApiEnvelope<Profile>>('/api/v1/profile/avatar', {
      method: 'POST',
      headers: authHeaders(),
      body: formData,
    })
    profile.value = res.data
    syncAuthUser(res.data)
    return res.data
  }

  async function deleteAvatar(): Promise<Profile> {
    const res = await api<ApiEnvelope<Profile>>('/api/v1/profile/avatar', {
      method: 'DELETE',
      headers: authHeaders(),
    })
    profile.value = res.data
    return res.data
  }

  async function fetchAddresses(page = 1): Promise<Address[]> {
    addressesLoading.value = true
    addressesError.value = ''
    try {
      const res = await api<ApiEnvelope<Address[]>>(
        `/api/v1/profile/addresses?page=${page}&per_page=10`,
        { headers: authHeaders() },
      )
      addresses.value = res.data
      addressesMeta.value = (res.meta as { pagination?: PaginationMeta }).pagination ?? null
      return res.data
    } catch (error) {
      addressesError.value = (error as Error).message
      throw error
    } finally {
      addressesLoading.value = false
    }
  }

  async function createAddress(payload: AddressPayload): Promise<Address> {
    const res = await api<ApiEnvelope<Address>>('/api/v1/profile/addresses', {
      method: 'POST',
      headers: authHeaders(),
      body: payload,
    })
    await fetchAddresses()
    return res.data
  }

  async function updateAddress(id: number, payload: AddressPayload): Promise<Address> {
    const res = await api<ApiEnvelope<Address>>(`/api/v1/profile/addresses/${id}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: payload,
    })
    await fetchAddresses()
    return res.data
  }

  async function deleteAddress(id: number): Promise<void> {
    await api(`/api/v1/profile/addresses/${id}`, { method: 'DELETE', headers: authHeaders() })
    await fetchAddresses()
  }

  return {
    profile,
    profileLoading,
    profileError,
    profileLoaded,
    addresses,
    addressesMeta,
    addressesLoading,
    addressesError,
    fetchProfile,
    updateProfile,
    uploadAvatar,
    deleteAvatar,
    fetchAddresses,
    createAddress,
    updateAddress,
    deleteAddress,
  }
})