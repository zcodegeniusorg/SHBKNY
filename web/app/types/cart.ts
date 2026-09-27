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

export interface Cart {
  id: number
  items_count: number
  products_count: number
  total_minor: number
  total: string
  currency: string
  stores: CartStoreGroup[]
  items: CartLine[]
}

export type CartEnvelope = ApiEnvelope<Cart>
export type CartCountEnvelope = ApiEnvelope<{ items_count: number; products_count: number }>