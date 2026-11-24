import type { ApiEnvelope } from '~/types/auth'

export interface CartProductBrief {
  id: number
  public_id: string
  name: string
  slug: string
  main_image: string | null
}

export interface CartVariantBrief {
  id: number
  attributes: Record<string, string> | null
  sku: string | null
  price: string
  price_minor: number
  image: string | null
  is_active: boolean
}

export interface CartLine {
  id: number
  product: CartProductBrief
  variant: CartVariantBrief | null
  quantity: number
  unit_price_minor: number
  unit_price: string
  line_total_minor: number
  line_total: string
}

export interface CartStoreGroup {
  id: number
  name: string
  slug: string
  items_count: number
  total_minor: number
  total: string
  items: CartLine[]
}

/** كوبون مطبَّق على السلة (S2) — أو كائن «غير صالح» عند انتهاء صلاحيته. */
export interface CartCouponView {
  code: string
  invalid?: boolean
  type?: 'percentage' | 'fixed' | 'free_shipping'
  value?: number | null
  value_label?: string
  discount_minor?: number
  discount?: string
  free_shipping?: boolean
  free_shipping_stores?: number[]
}

export interface Cart {
  id: number
  items_count: number
  products_count: number
  total_minor: number
  total: string
  currency: string
  coupon: CartCouponView | null
  stores: CartStoreGroup[]
  items: CartLine[]
}

export interface CouponPreviewPayload {
  coupon: { code: string; type: string; value: number | null; value_label: string }
  discount_minor: number
  discount: string
  free_shipping: boolean
  free_shipping_stores: number[]
}

export type CartEnvelope = ApiEnvelope<Cart>
export type CartCountEnvelope = ApiEnvelope<{ items_count: number; products_count: number }>
export type CouponPreviewEnvelope = ApiEnvelope<CouponPreviewPayload>