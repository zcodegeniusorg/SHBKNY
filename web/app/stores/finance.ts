import { defineStore } from 'pinia'
import type { Withdrawal } from '~/types/finance'
import { api } from '~/utils/http'

export const useFinanceStore = defineStore('finance', () => {
  const loading = ref(false)
  const error = ref('')

  const storeFinance = ref<{ currency: string; stores: Array<{ id: number; name: string; balance_minor: number; balance: string; commission_bps: number }>; withdrawals: Withdrawal[] } | null>(null)
  const storeBalance = computed(() => storeFinance.value?.stores?.[0]?.balance_minor ?? 0)
  const storeCurrency = computed(() => storeFinance.value?.currency ?? 'KWD')
  const storeWithdrawals = computed(() => storeFinance.value?.withdrawals ?? [])
  const storeList = computed(() => storeFinance.value?.stores ?? [])

  const influencerBalance = ref<number>(0)
  const influencerCurrency = ref('KWD')
  const influencerWithdrawals = ref<Withdrawal[]>([])
  const adminWithdrawals = ref<Withdrawal[]>([])

  async function fetchStoreFinance() {
    loading.value = true
    error.value = ''
    try {
      const res = await api<{ data: { currency: string; stores: Array<{ id: number; name: string; balance_minor: number; balance: string; commission_bps: number }>; withdrawals: Withdrawal[] } }>('/api/v1/account/finance/store')
      storeFinance.value = res.data
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  async function fetchInfluencerFinance() {
    loading.value = true
    error.value = ''
    try {
      const res = await api<{ data: { currency: string; balance_minor: number; balance: string; withdrawals: Withdrawal[] } }>(`/api/v1/account/finance/influencer`)
      influencerCurrency.value = res.data.currency
      influencerBalance.value = res.data.balance_minor
      influencerWithdrawals.value = res.data.withdrawals ?? []
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  async function requestStoreWithdrawal(storeId: number, amount: number, method: string, notes?: string) {
    await api(`/api/v1/account/finance/store/${storeId}/withdrawals`, {
      method: 'POST',
      body: { amount, method, notes: notes ?? null },
    })
    await fetchStoreFinance()
  }

  async function requestInfluencerWithdrawal(amount: number, method: string, notes?: string) {
    await api('/api/v1/account/finance/influencer/withdrawals', {
      method: 'POST',
      body: { amount, method, notes: notes ?? null },
    })
    await fetchInfluencerFinance()
  }

  async function fetchAdminWithdrawals(status?: string, account?: string) {
    loading.value = true
    error.value = ''
    try {
      const q = new URLSearchParams()
      if (status) q.set('status', status)
      if (account) q.set('account', account)
      const qs = q.toString()
      const res = await api<{ data: Withdrawal[] }>(`/api/v1/admin/withdrawals${qs ? `?${qs}` : ''}`)
      adminWithdrawals.value = res.data
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  async function approveWithdrawal(id: number, note?: string) {
    await api(`/api/v1/admin/withdrawals/${id}/approve`, { method: 'POST', body: { note: note ?? null } })
    const idx = adminWithdrawals.value.findIndex((w) => w.id === id)
    const item = idx >= 0 ? adminWithdrawals.value[idx] : undefined
    if (item) item.status = 'paid'
  }

  async function rejectWithdrawal(id: number, reason: string) {
    await api(`/api/v1/admin/withdrawals/${id}/reject`, { method: 'POST', body: { reason } })
    const idx = adminWithdrawals.value.findIndex((w) => w.id === id)
    const item = idx >= 0 ? adminWithdrawals.value[idx] : undefined
    if (item) item.status = 'rejected'
  }

  return {
    storeFinance,
    storeBalance,
    storeCurrency,
    storeWithdrawals,
    storeList,
    influencerBalance,
    influencerCurrency,
    influencerWithdrawals,
    adminWithdrawals,
    loading,
    error,
    fetchStoreFinance,
    fetchInfluencerFinance,
    requestStoreWithdrawal,
    requestInfluencerWithdrawal,
    fetchAdminWithdrawals,
    approveWithdrawal,
    rejectWithdrawal,
  }
})
