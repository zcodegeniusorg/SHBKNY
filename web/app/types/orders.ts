import type { ApiEnvelope } from '~/types/auth'
import type { PaginationMeta } from '~/types/account'

export type OrderStatus =
  | 'draft'
  | 'pending_payment'
  | 'paid'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'completed'
  | 'cancelled'
  | 'refunded'
  | 'partially_refunded'
  | 'disputed'

export type PaymentStatus = 'unpaid' | 'paid' | 'failed' | 'refunded' | 'partially_refunded'

export type PaymentMethod = 'card' | 'cod' | 'wallet'

/** دور الفاعل فقط — لا يُكشف أي معرّف أو اسم شخص. */
export type OrderStatusActor = 'customer' | 'merchant' | 'admin' | 'system'

export interface OrderStatusHistoryEntry {
  id: number
  /** null لسجل الطلب الأب. */
  sub_order_id: number | null
  from_status: OrderStatus | null
  to_status: OrderStatus
  actor: OrderStatusActor
  note: string | null
  created_at: string
}

export interface SubOrderStoreBrief {
  public_id: string
  id: number
  name: string
  slug: string
}

export interface OrderItemView {
  id: number
  store_id: number
  product_id: number
  product_variant_id: number | null
  product_name: string
  variant_attributes: Record<string, string> | null
  unit_price: string
  unit_price_minor: number
  quantity: number
  line_total: string
  line_total_minor: number
  currency: string
}

export interface OrderItemBrief {
  id: number
  store_id: number
  product_id: number
  product_name: string
  unit_price: string
  unit_price_minor: number
  quantity: number
  line_total: string
  line_total_minor: number
}

export interface SubOrder {
  public_id: string
  id: number
  order_id: number
  store: SubOrderStoreBrief | null
  status: OrderStatus
  payment_status: PaymentStatus
  currency: string
  subtotal: string
  subtotal_minor: number
  shipping_fee: string
  shipping_fee_minor: number
  discount: string
  discount_minor: number
  total: string
  total_minor: number
  notes: string | null
  order_public_id?: string | null
  customer?: { name: string | null; phone: string | null } | null
  shipping_address?: Record<string, unknown> | null
  items?: OrderItemView[]
  status_history?: OrderStatusHistoryEntry[]
  created_at: string | null
  updated_at: string | null
}

export interface Order {
  public_id: string
  id: number
  order_number: string
  status: OrderStatus
  payment_method: PaymentMethod
  payment_status: PaymentStatus
  currency: string
  subtotal: string
  subtotal_minor: number
  shipping_fee: string
  shipping_fee_minor: number
  discount: string
  discount_minor: number
  total: string
  total_minor: number
  shipping_address: Record<string, unknown> | null
  notes: string | null
  sub_orders?: SubOrder[]
  items?: OrderItemBrief[] | null
  status_history?: OrderStatusHistoryEntry[]
  created_at: string | null
  updated_at: string | null
}

export interface PlaceOrderPayload {
  address_id: number
  payment_method: PaymentMethod
  notes?: string | null
}

export type OrderEnvelope = ApiEnvelope<Order>
export type OrderListEnvelope = ApiEnvelope<Order[]> & { meta: { pagination: PaginationMeta } }
export type SubOrderEnvelope = ApiEnvelope<SubOrder>
export type SubOrderListEnvelope = ApiEnvelope<SubOrder[]> & { meta: { pagination: PaginationMeta } }