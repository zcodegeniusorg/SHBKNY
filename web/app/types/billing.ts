export interface InvoiceItemLine {
  product_id: number | null
  product_name: string
  variant_attributes: Record<string, string> | null
  quantity: number
  unit_price_minor: number
  line_total_minor: number
  currency: string
}

export interface Invoice {
  id: number
  number: string
  order_id: number
  sub_order_id: number
  store: { id: number; name: string; slug: string } | null
  seller_name: string
  buyer_name: string | null
  buyer_phone: string | null
  buyer_address: Record<string, unknown> | null
  items: InvoiceItemLine[]
  subtotal_minor: number
  shipping_fee_minor: number
  discount_minor: number
  coupon_code: string | null
  total_minor: number
  total: string
  currency: string
  payment_method: string
  issued_at: string | null
  created_at: string | null
  credit_notes?: CreditNote[]
}

export interface ReturnRequestItem {
  order_item_id: number
  product_id: number | null
  quantity: number
  unit_price_minor: number
  line_total_minor: number
}

export interface ReturnRequest {
  id: number
  public_id: string
  order_id: number
  sub_order_id: number
  user: { id: number; name: string } | null
  store: { id: number; name: string; slug: string } | null
  type: 'return' | 'exchange'
  status: 'requested' | 'approved' | 'rejected' | 'completed' | 'cancelled'
  reason: string | null
  items: ReturnRequestItem[]
  exchange_items: unknown[] | null
  refund_amount_minor: number
  currency: string
  resolved_at: string | null
  resolution_note: string | null
  created_at: string | null
  updated_at: string | null
}

export interface CreditNote {
  id: number
  number: string
  invoice_id: number
  invoice_number: string | null
  sub_order_id: number
  amount_minor: number
  amount: string
  currency: string
  reason: string | null
  issued_at: string | null
  created_at: string | null
}
