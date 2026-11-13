export interface GuestCartLine { product_id: number; variant_id: number | null; quantity: number }
export type UnavailableReason = 'not_found' | 'inactive' | 'variant_required' | 'variant_invalid' | 'out_of_stock'
export interface UnavailableLine { product_id: number; variant_id: number | null; reason: UnavailableReason }

const KEY = 'shbkny.guest.cart'

function normalize(value: unknown): GuestCartLine[] {
  if (!Array.isArray(value)) return []
  const lines: GuestCartLine[] = []
  for (const item of value) {
    if (!item || !Number.isSafeInteger(item.product_id) || item.product_id < 1 ||
      !(item.variant_id === null || (Number.isSafeInteger(item.variant_id) && item.variant_id > 0)) ||
      !Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 10000) continue
    const existing = lines.find(line => line.product_id === item.product_id && line.variant_id === item.variant_id)
    if (existing) existing.quantity = Math.min(10000, existing.quantity + item.quantity)
    else if (lines.length < 50) lines.push({ product_id: item.product_id, variant_id: item.variant_id, quantity: item.quantity })
  }
  return lines
}

export function readGuestCart(): GuestCartLine[] {
  try { return normalize(JSON.parse(localStorage.getItem(KEY) ?? '[]')) } catch { return [] }
}

export function writeGuestCart(lines: GuestCartLine[]): void {
  try { localStorage.setItem(KEY, JSON.stringify(normalize(lines))) } catch { /* Storage may be disabled. */ }
}

export function clearGuestCart(): void {
  try { localStorage.removeItem(KEY) } catch { /* Storage may be disabled. */ }
}

export function unavailableReason(reason: UnavailableReason): string {
  return ({ not_found: 'المنتج غير موجود', inactive: 'المنتج غير متاح حاليًا', variant_required: 'يرجى اختيار أحد خيارات المنتج', variant_invalid: 'خيار المنتج غير متاح', out_of_stock: 'المنتج نفد من المخزون' })[reason] ?? 'المنتج غير متاح'
}
