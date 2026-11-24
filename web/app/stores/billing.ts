import { defineStore } from 'pinia'
import type { Invoice, ReturnRequest } from '~/types/billing'
import { api } from '~/utils/http'
import { readStoredToken } from '~/utils/auth-storage'

export const useBillingStore = defineStore('billing', () => {
  const invoices = ref<Invoice[]>([])
  const loading = ref(false)
  const error = ref('')

  async function fetchInvoices(params: Record<string, string | number> = {}): Promise<void> {
    loading.value = true
    error.value = ''
    try {
      const query = new URLSearchParams()
      for (const [k, v] of Object.entries(params)) query.set(k, String(v))
      const qs = query.toString()
      const res = await api<{ data: Invoice[] }>(`/api/v1/account/invoices${qs ? `?${qs}` : ''}`)
      invoices.value = res.data
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  async function fetchMerchantInvoices(): Promise<void> {
    loading.value = true
    error.value = ''
    try {
      const res = await api<{ data: Invoice[] }>('/api/v1/account/store/invoices')
      invoices.value = res.data
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  async function downloadPdf(path: string, filename: string): Promise<void> {
    const token = readStoredToken()
    const res = await fetch(path, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
    if (!res.ok) throw new Error('تعذّر تنزيل الملف')
    const blob = await res.blob()
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const returns = ref<ReturnRequest[]>([])

  async function fetchReturns(): Promise<void> {
    loading.value = true
    error.value = ''
    try {
      const res = await api<{ data: ReturnRequest[] }>('/api/v1/account/returns')
      returns.value = res.data
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  async function fetchMerchantReturns(): Promise<void> {
    loading.value = true
    error.value = ''
    try {
      const res = await api<{ data: ReturnRequest[] }>('/api/v1/account/store/returns')
      returns.value = res.data
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  async function createReturn(payload: Record<string, unknown>): Promise<ReturnRequest> {
    const res = await api<{ data: ReturnRequest }>('/api/v1/account/returns', {
      method: 'POST',
      body: payload,
    })
    returns.value.unshift(res.data)
    return res.data
  }

  async function cancelReturn(id: number): Promise<void> {
    await api(`/api/v1/account/returns/${id}/cancel`, { method: 'POST' })
    const idx = returns.value.findIndex((r) => r.id === id)
    const item = idx >= 0 ? returns.value[idx] : undefined
    if (item) item.status = 'cancelled'
  }

  async function approveReturn(id: number, amount: number, note?: string): Promise<void> {
    await api(`/api/v1/account/store/returns/${id}/approve`, {
      method: 'POST',
      body: { refund_amount_minor: amount, note: note ?? null },
    })
    const idx = returns.value.findIndex((r) => r.id === id)
    const item = idx >= 0 ? returns.value[idx] : undefined
    if (item) item.status = 'completed'
  }

  async function rejectReturn(id: number, note?: string): Promise<void> {
    await api(`/api/v1/account/store/returns/${id}/reject`, {
      method: 'POST',
      body: { note: note ?? null },
    })
    const idx = returns.value.findIndex((r) => r.id === id)
    const item = idx >= 0 ? returns.value[idx] : undefined
    if (item) item.status = 'rejected'
  }

  return {
    invoices,
    returns,
    loading,
    error,
    fetchInvoices,
    fetchMerchantInvoices,
    downloadPdf,
    fetchReturns,
    fetchMerchantReturns,
    createReturn,
    cancelReturn,
    approveReturn,
    rejectReturn,
  }
})
