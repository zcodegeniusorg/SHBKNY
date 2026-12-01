import { defineStore } from 'pinia'
import type { Cart, CartCountEnvelope, CartEnvelope, CouponPreviewEnvelope, CouponPreviewPayload } from '~/types/cart'
import { api, mapFetchError } from '~/utils/http'
import { useAuthStore } from '~/stores/auth'
import { clearGuestCart, readGuestCart, writeGuestCart, type GuestCartLine, type UnavailableLine } from '~/utils/guest-cart'

/** مفتاح Idempotency جديد لآخر-كتابة على السلة [2.5.1] — UUID بمحارف مسموحة (A-Za-z0-9._~-). */
function idempotencyKey(): string {
  return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `shk-${Date.now()}-${Math.random().toString(36).slice(2, 14)}`
}

export const useCartStore = defineStore('cart', () => {
  const open = ref(false)
  const cart = ref<Cart | null>(null)
  const loading = ref(false)
  const countLoading = ref(false)
  const mutatingIds = ref<number[]>([])
  const error = ref('')
  const lastAddedAt = ref<number | null>(null)
  const unavailable = ref<UnavailableLine[]>([])
  const guestIds = new Map<string, number>()
  let nextGuestId = -1
  const guestKey = (productId: number, variantId: number | null) => `${productId}:${variantId ?? ''}`
  function guestId(productId: number, variantId: number | null): number {
    const key = guestKey(productId, variantId)
    if (!guestIds.has(key)) guestIds.set(key, nextGuestId--)
    return guestIds.get(key)!
  }

  const noticeText = ref('')
  const noticeType = ref<'success' | 'error'>('success')
  let noticeTimer: ReturnType<typeof setTimeout> | null = null

  /** توست/إشعار عام يظهر فوق أي طبقة (تتجاوز طبقة الدرج) — يُستدعى بعد كل إجراء بالسلة. */
  function flash(text: string, type: 'success' | 'error' = 'success'): void {
    noticeText.value = text
    noticeType.value = type
    if (noticeTimer) {
      clearTimeout(noticeTimer)
    }
    noticeTimer = setTimeout(() => {
      noticeText.value = ''
    }, 2600)
  }

  /** رسالة ودّية بدل نص 401 الخام ("Unauthenticated.") من الخادم. */
  function friendlyMessage(err: ReturnType<typeof mapFetchError>, addMessage: string): string {
    return err.status === 401 || err.code === 'unauthenticated' ? addMessage : err.message
  }

  const itemsCount = computed(() => cart.value?.items_count ?? 0)
  const productsCount = computed(() => cart.value?.products_count ?? 0)
  const stores = computed(() => cart.value?.stores ?? [])
  const total = computed(() => cart.value?.total ?? '0.000')
  const totalMinor = computed(() => cart.value?.total_minor ?? 0)
  const currency = computed(() => cart.value?.currency ?? 'KWD')

  const isEmpty = computed(() => itemsCount.value === 0)

  function openDrawer(): void {
    if (!cart.value) {
      void refresh()
    }
    open.value = true
  }

  function closeDrawer(): void {
    open.value = false
  }

  function isMutating(id: number): boolean {
    return mutatingIds.value.includes(id)
  }

  function reset(): void {
    open.value = false
    cart.value = null
    unavailable.value = []
    error.value = ''
  }

  async function refresh(): Promise<Cart | null> {
    loading.value = true
    error.value = ''
    try {
      if (!useAuthStore().isAuthenticated) {
        const items = readGuestCart()
        if (!items.length) {
          cart.value = null
          unavailable.value = []
          return null
        }
        const res = await api<CartEnvelope & { data: Cart & { unavailable?: UnavailableLine[] } }>('/api/v1/cart/preview', { method: 'POST', body: { items } })
        unavailable.value = res.data.unavailable ?? []
        const identify = (line: Cart['items'][number]) => ({ ...line, id: guestId(line.product.id, line.variant?.id ?? null) })
        cart.value = { ...res.data, items: res.data.items.map(identify), stores: res.data.stores.map(group => ({ ...group, items: group.items.map(identify) })) }
        return cart.value
      }
      const res = await api<CartEnvelope>('/api/v1/account/cart')
      cart.value = res.data
      unavailable.value = []
      return res.data
    } catch (e) {
      error.value = friendlyMessage(mapFetchError(e), 'انتهت الجلسة — سجّل دخولك للمتابعة.')
      throw e
    } finally {
      loading.value = false
    }
  }

  async function refreshCount(): Promise<void> {
    countLoading.value = true
    try {
      if (!useAuthStore().isAuthenticated) { await refresh(); return }
      const res = await api<CartCountEnvelope>('/api/v1/account/cart/count')
      if (cart.value) {
        cart.value = {
          ...cart.value,
          items_count: res.data.items_count,
          products_count: res.data.products_count,
        }
      }
    } finally {
      countLoading.value = false
    }
  }

  async function add(payload: {
    productId: number
    variantId?: number | null
    quantity?: number
  }): Promise<void> {
    error.value = ''
    const body: Record<string, number> = { product_id: payload.productId }
    if (payload.variantId != null) {
      body.variant_id = payload.variantId
    }
    body.quantity = payload.quantity ?? 1

    try {
      if (!useAuthStore().isAuthenticated) {
        const lines = readGuestCart()
        const variant = payload.variantId ?? null
        const existing = lines.find(line => line.product_id === payload.productId && line.variant_id === variant)
        if (!existing && lines.length >= 50) throw new Error('السلة ممتلئة')
        const quantity = payload.quantity ?? 1
        if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 10000) throw new Error('الكمية غير صالحة')
        if (existing) existing.quantity = Math.min(10000, existing.quantity + quantity)
        else lines.push({ product_id: payload.productId, variant_id: variant, quantity })
        writeGuestCart(lines)
        await refresh()
        flash('أُضيف إلى السلة ✓')
        lastAddedAt.value = Date.now()
        useAnalytics().track('add_to_cart', { product_id: payload.productId, variant_id: payload.variantId ?? null, quantity: payload.quantity ?? 1 })
        return
      }
      await api('/api/v1/account/cart/items', {
        method: 'POST',
        body,
        headers: { 'Idempotency-Key': idempotencyKey() },
      })
      await refresh()
      flash('أُضيف إلى السلة ✓')
      lastAddedAt.value = Date.now()
      useAnalytics().track('add_to_cart', { product_id: payload.productId, variant_id: payload.variantId ?? null, quantity: payload.quantity ?? 1 })
    } catch (e) {
      const err = mapFetchError(e)
      // رسالة الخادم الدقيقة (مثل: «هذا المنتج له خيارات — اختر من صفحة المنتج»)
      // قبل السطح العام «The given data was invalid».
      const message = err.details.variant_id?.[0]
        ?? friendlyMessage(err, 'سجّل دخولك أولًا لإضافة المنتج إلى السلة.')
      error.value = message
      flash(message, 'error')
      throw e
    }
  }

  async function updateQuantity(itemId: number, quantity: number): Promise<void> {
    mutatingIds.value = [...mutatingIds.value, itemId]
    error.value = ''
    try {
      if (!useAuthStore().isAuthenticated) {
        if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 10000) throw new Error('الكمية غير صالحة')
        const lines = readGuestCart()
        const line = lines.find(item => guestId(item.product_id, item.variant_id) === itemId)
        if (!line) throw new Error('المنتج غير موجود')
        line.quantity = quantity
        writeGuestCart(lines)
        await refresh()
        return
      }
      await api(`/api/v1/account/cart/items/${itemId}`, {
        method: 'PUT',
        body: { quantity },
        headers: { 'Idempotency-Key': idempotencyKey() },
      })
      await refresh()
    } catch (e) {
      const message = friendlyMessage(mapFetchError(e), 'انتهت الجلسة — سجّل دخولك للمتابعة.')
      error.value = message
      flash(message, 'error')
      throw e
    } finally {
      mutatingIds.value = mutatingIds.value.filter((id) => id !== itemId)
    }
  }

  async function remove(itemId: number): Promise<void> {
    mutatingIds.value = [...mutatingIds.value, itemId]
    error.value = ''
    try {
      if (!useAuthStore().isAuthenticated) {
        writeGuestCart(readGuestCart().filter(item => guestId(item.product_id, item.variant_id) !== itemId))
        await refresh()
        return
      }
      await api(`/api/v1/account/cart/items/${itemId}`, {
        method: 'DELETE',
        headers: { 'Idempotency-Key': idempotencyKey() },
      })
      await refresh()
      flash('أُزيل من السلة')
    } catch (e) {
      const message = friendlyMessage(mapFetchError(e), 'انتهت الجلسة — سجّل دخولك للمتابعة.')
      error.value = message
      flash(message, 'error')
      throw e
    } finally {
      mutatingIds.value = mutatingIds.value.filter((id) => id !== itemId)
    }
  }

  const couponBusy = ref(false)
  const couponError = ref('')

  /** S2 — معاينة كود كوبون على السلة الحالية (بلا تخزين). */
  async function previewCoupon(code: string): Promise<CouponPreviewPayload> {
    couponError.value = ''
    const res = await api<CouponPreviewEnvelope>(
      `/api/v1/account/cart/coupon/preview?code=${encodeURIComponent(code)}`,
    )
    return res.data
  }

  /** S2 — تطبيق كود كوبون على السلة (يُطبَّق تلقائيًا عند إتمام الطلب). */
  async function applyCoupon(code: string): Promise<void> {
    couponBusy.value = true
    couponError.value = ''
    try {
      await api('/api/v1/account/cart/coupon', {
        method: 'POST',
        body: { code },
        headers: { 'Idempotency-Key': idempotencyKey() },
      })
      await refresh()
      flash('طُبِّق الكوبون ✓')
    } catch (e) {
      const message = friendlyMessage(mapFetchError(e), 'انتهت الجلسة — سجّل دخولك للمتابعة.')
      couponError.value = message
      throw e
    } finally {
      couponBusy.value = false
    }
  }

  /** S2 — إزالة كوبون السلة المطبَّق. */
  async function removeCoupon(): Promise<void> {
    couponBusy.value = true
    couponError.value = ''
    try {
      await api('/api/v1/account/cart/coupon', {
        method: 'DELETE',
        headers: { 'Idempotency-Key': idempotencyKey() },
      })
      await refresh()
      flash('أُزيل الكوبون')
    } catch (e) {
      const message = friendlyMessage(mapFetchError(e), 'انتهت الجلسة — سجّل دخولك للمتابعة.')
      couponError.value = message
      throw e
    } finally {
      couponBusy.value = false
    }
  }

  async function clear(): Promise<void> {
    error.value = ''
    try {
      if (!useAuthStore().isAuthenticated) {
        clearGuestCart()
        await refresh()
        return
      }
      await api('/api/v1/account/cart', {
        method: 'DELETE',
        headers: { 'Idempotency-Key': idempotencyKey() },
      })
      cart.value = null
      flash('تم تفريغ السلة')
    } catch (e) {
      const message = friendlyMessage(mapFetchError(e), 'انتهت الجلسة — سجّل دخولك للمتابعة.')
      error.value = message
      flash(message, 'error')
      throw e
    }
  }

  async function removeUnavailable(line: UnavailableLine): Promise<void> {
    writeGuestCart(readGuestCart().filter(item => item.product_id !== line.product_id || item.variant_id !== line.variant_id))
    await refresh()
  }

  async function mergeGuestCart(): Promise<{ merged: GuestCartLine[]; failed: GuestCartLine[] }> {
    const merged: GuestCartLine[] = []
    const failed: GuestCartLine[] = []
    for (const line of readGuestCart()) {
      try {
        await api('/api/v1/account/cart/items', { method: 'POST', body: { product_id: line.product_id, ...(line.variant_id !== null ? { variant_id: line.variant_id } : {}), quantity: line.quantity }, headers: { 'Idempotency-Key': idempotencyKey() } })
        merged.push(line)
      } catch { failed.push(line) }
    }
    clearGuestCart()
    await refresh().catch(() => null)
    return { merged, failed }
  }

  return {
    open,
    cart,
    loading,
    countLoading,
    mutatingIds,
    error,
    lastAddedAt,
    unavailable,
    noticeText,
    noticeType,
    flash,
    itemsCount,
    productsCount,
    stores,
    total,
    totalMinor,
    currency,
    isEmpty,
    openDrawer,
    closeDrawer,
    isMutating,
    reset,
    refresh,
    refreshCount,
    add,
    updateQuantity,
    remove,
    clear,
    couponBusy,
    couponError,
    previewCoupon,
    applyCoupon,
    removeCoupon,
    removeUnavailable,
    mergeGuestCart,
  }
})
